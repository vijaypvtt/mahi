// IndexedDB persistence for scrapbook Polaroids so imported Google Photos & uploads persist reliably

const DB_NAME = 'mahi_universe_db';
const DB_VERSION = 1;
const STORE_NAME = 'memories';
const LEGACY_LOCAL_KEY = 'mahi_universe_memories';

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadMemoriesFromDb(fallback) {
  try {
    const db = await openDb();
    const data = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get('items');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }

    // Migrate legacy localStorage data if present
    const legacy = localStorage.getItem(LEGACY_LOCAL_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length > 0) {
        await saveMemoriesToDb(parsed);
        return parsed;
      }
    }
    return fallback;
  } catch {
    try {
      const legacy = localStorage.getItem(LEGACY_LOCAL_KEY);
      return legacy ? JSON.parse(legacy) : fallback;
    } catch {
      return fallback;
    }
  }
}

export async function saveMemoriesToDb(memories) {
  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(memories, 'items');
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(LEGACY_LOCAL_KEY, JSON.stringify(memories));
    } catch {
      // ignore storage quota failure
    }
  }
}

export async function compressImageToDataUrl(blobOrFile, maxDimension = 1200, quality = 0.86) {
  // Prefer createImageBitmap on Android Chrome for low-RAM decoding & EXIF orientation support
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blobOrFile, { imageOrientation: 'from-image' });
      let { width, height } = bitmap;
      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(bitmap, 0, 0, width, height);
      bitmap.close?.();
      return canvas.toDataURL('image/jpeg', quality);
    } catch {
      // fall through to HTMLImageElement fallback
    }
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blobOrFile);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}
