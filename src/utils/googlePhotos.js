// Google Photos Picker API integration (https://photospicker.googleapis.com/v1)
import { compressImageToDataUrl } from './memoriesDb';

const PICKER_SCOPE = 'https://www.googleapis.com/auth/photospicker.mediaitems.readonly';
const PICKER_API_BASE = 'https://photospicker.googleapis.com/v1';

let gsiLoadPromise = null;

export function loadGoogleIdentityScript() {
  if (typeof window !== 'undefined' && window.google?.accounts?.oauth2) {
    return Promise.resolve();
  }
  if (gsiLoadPromise) return gsiLoadPromise;

  gsiLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Google Sign-In script')));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      gsiLoadPromise = null;
      reject(new Error('Could not load Google Identity Services. Check your internet connection.'));
    };
    document.head.appendChild(script);
  });

  return gsiLoadPromise;
}

function requestOAuthToken(clientId) {
  return new Promise((resolve, reject) => {
    try {
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: PICKER_SCOPE,
        callback: (response) => {
          if (response.error) {
            reject(new Error(response.error_description || response.error));
            return;
          }
          if (!response.access_token) {
            reject(new Error('No access token returned by Google.'));
            return;
          }
          resolve(response.access_token);
        },
        error_callback: (err) => {
          reject(new Error(err?.message || 'Google sign-in popup was closed or blocked.'));
        },
      });
      tokenClient.requestAccessToken({ prompt: '' });
    } catch (err) {
      reject(err);
    }
  });
}

function parseDurationMs(durationStr, fallbackMs = 3000) {
  if (!durationStr || typeof durationStr !== 'string') return fallbackMs;
  const seconds = parseFloat(durationStr.replace('s', ''));
  return Number.isFinite(seconds) && seconds > 0 ? Math.max(1500, seconds * 1000) : fallbackMs;
}

function formatPhotoDate(createTime) {
  if (!createTime) return 'Google Photos';
  const date = new Date(createTime);
  if (Number.isNaN(date.getTime())) return 'Google Photos';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function cleanCaption(filename) {
  if (!filename) return 'A memory from Google Photos';
  const base = filename.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
  if (!base || /^(IMG|DSC|PXL|MVIMG|Screenshot)/i.test(base)) {
    return 'A memory worth keeping';
  }
  return base;
}

export async function pickPhotosFromGoogle({ clientId, onStatus, onPickerUri, signal }) {
  if (!clientId) {
    throw new Error('Please enter your Google OAuth Client ID first.');
  }

  onStatus?.('Loading Google Sign-In...');
  await loadGoogleIdentityScript();

  onStatus?.('Waiting for Google sign-in...');
  const accessToken = await requestOAuthToken(clientId);

  onStatus?.('Starting Google Photos picker session...');
  const createRes = await fetch(`${PICKER_API_BASE}/sessions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({}),
  });

  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Could not start Google Photos session (${createRes.status}): ${errText}`);
  }

  const session = await createRes.json();
  const sessionId = session.id;
  const pickerUrl = `${session.pickerUri}/autoclose`;
  onPickerUri?.(pickerUrl);

  const popup = window.open(pickerUrl, 'GooglePhotosPicker', 'width=920,height=700,noopener=no');
  onStatus?.('Select photos in the Google Photos window, then click Done...');

  // Poll until mediaItemsSet is true or cancelled/timed out
  let pollIntervalMs = parseDurationMs(session.pollingConfig?.pollInterval, 3000);
  const maxAttempts = 120; // ~6 minutes max
  let isSet = Boolean(session.mediaItemsSet);

  try {
    for (let attempt = 0; attempt < maxAttempts && !isSet; attempt++) {
      if (signal?.aborted) {
        throw new Error('Import cancelled.');
      }

      await new Promise((r) => setTimeout(r, pollIntervalMs));

      const statusRes = await fetch(`${PICKER_API_BASE}/sessions/${encodeURIComponent(sessionId)}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!statusRes.ok) {
        throw new Error(`Session check failed (${statusRes.status}).`);
      }

      const statusData = await statusRes.json();
      isSet = Boolean(statusData.mediaItemsSet);
      pollIntervalMs = parseDurationMs(statusData.pollingConfig?.pollInterval, pollIntervalMs);

      if (!isSet && popup && popup.closed && attempt > 1) {
        // Give one last check in case user just clicked Done and window auto-closed
        const finalCheck = await fetch(`${PICKER_API_BASE}/sessions/${encodeURIComponent(sessionId)}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (finalCheck.ok) {
          const finalData = await finalCheck.json();
          if (finalData.mediaItemsSet) {
            isSet = true;
            break;
          }
        }
        throw new Error('Google Photos picker window was closed before finishing selection.');
      }
    }

    if (!isSet) {
      throw new Error('Timed out waiting for photo selection.');
    }

    onStatus?.('Fetching selected photos...');
    const allItems = [];
    let pageToken = '';

    do {
      const url = new URL(`${PICKER_API_BASE}/mediaItems`);
      url.searchParams.set('sessionId', sessionId);
      url.searchParams.set('pageSize', '25');
      if (pageToken) url.searchParams.set('pageToken', pageToken);

      const listRes = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!listRes.ok) {
        throw new Error(`Could not list selected photos (${listRes.status}).`);
      }
      const listData = await listRes.json();
      if (Array.isArray(listData.mediaItems)) {
        allItems.push(...listData.mediaItems);
      }
      pageToken = listData.nextPageToken || '';
    } while (pageToken);

    const photos = allItems.filter((item) => item.type === 'PHOTO' && item.mediaFile?.baseUrl);
    if (photos.length === 0) {
      throw new Error('No photos were selected (videos are not supported in Polaroids).');
    }

    onStatus?.(`Downloading ${photos.length} photo${photos.length > 1 ? 's' : ''} into scrapbook...`);

    const imported = [];
    for (let i = 0; i < photos.length; i++) {
      const item = photos[i];
      onStatus?.(`Saving photo ${i + 1} of ${photos.length}...`);

      // Must pass Authorization Bearer header to fetch Picker baseUrl
      const imgRes = await fetch(`${item.mediaFile.baseUrl}=w1200-h1200`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!imgRes.ok) continue;

      const blob = await imgRes.blob();
      const dataUrl = await compressImageToDataUrl(blob, 1200, 0.86);

      imported.push({
        id: `gphoto-${item.id}-${Date.now()}-${i}`,
        caption: cleanCaption(item.mediaFile.filename),
        date: formatPhotoDate(item.createTime),
        note: 'Added from Google Photos ✨',
        image: dataUrl,
        palette: ['#FCE7F3', '#EDE9FE'],
        rotation: Number(((Math.random() - 0.5) * 5).toFixed(2)),
        source: 'google-photos',
      });
    }

    if (imported.length === 0) {
      throw new Error('Selected photos could not be downloaded.');
    }

    return imported;
  } finally {
    // Clean up Picker session per Google best practices
    fetch(`${PICKER_API_BASE}/sessions/${encodeURIComponent(sessionId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${accessToken}` },
    }).catch(() => {});
  }
}
