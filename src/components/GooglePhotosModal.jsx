import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image as ImageIcon, Link2, FolderHeart, ExternalLink, Loader2, CheckCircle2, Info } from 'lucide-react';
import { pickPhotosFromGoogle } from '../utils/googlePhotos';

const CLIENT_ID_STORAGE_KEY = 'mahi_universe_google_client_id';

export default function GooglePhotosModal({
  open,
  onClose,
  onImportPhotos,
  sharedAlbum,
  onSaveSharedAlbum,
}) {
  const envClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
  const [tab, setTab] = useState('picker'); // 'picker' | 'link' | 'album'
  const [clientId, setClientId] = useState(() => {
    try {
      return envClientId || localStorage.getItem(CLIENT_ID_STORAGE_KEY) || '';
    } catch {
      return envClientId;
    }
  });
  const [showSetup, setShowSetup] = useState(!envClientId);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [pickerUri, setPickerUri] = useState('');
  const [error, setError] = useState('');
  const abortRef = useRef(null);

  // Direct URL tab state
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoDate, setPhotoDate] = useState('');
  const [photoNote, setPhotoNote] = useState('');

  // Shared album tab state
  const [albumUrl, setAlbumUrl] = useState(sharedAlbum?.url || '');
  const [albumTitle, setAlbumTitle] = useState(sharedAlbum?.title || 'Our Shared Google Photos Album');

  const handleSaveClientId = (val) => {
    setClientId(val);
    try {
      localStorage.setItem(CLIENT_ID_STORAGE_KEY, val.trim());
    } catch {
      // ignore
    }
  };

  const handleStartPicker = async () => {
    setError('');
    setPickerUri('');
    const trimmedId = clientId.trim();
    if (!trimmedId) {
      setShowSetup(true);
      setError('Enter your Google OAuth Client ID below to connect Google Photos.');
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);

    try {
      const photos = await pickPhotosFromGoogle({
        clientId: trimmedId,
        onStatus: setStatus,
        onPickerUri: setPickerUri,
        signal: controller.signal,
      });
      onImportPhotos(photos);
      setStatus(`Added ${photos.length} Polaroid${photos.length > 1 ? 's' : ''} to the scrapbook!`);
      setTimeout(() => {
        setLoading(false);
        setStatus('');
        setPickerUri('');
        onClose();
      }, 900);
    } catch (err) {
      setError(err?.message || 'Could not import from Google Photos.');
      setLoading(false);
      setStatus('');
    }
  };

  const handleCancelPicker = () => {
    abortRef.current?.abort();
    setLoading(false);
    setStatus('');
    setPickerUri('');
  };

  const handleAddDirectUrl = (e) => {
    e.preventDefault();
    setError('');
    const url = photoUrl.trim();
    if (!url || !/^https?:\/\//i.test(url)) {
      setError('Please enter a valid image URL starting with https://');
      return;
    }
    onImportPhotos([
      {
        id: `url-${Date.now()}`,
        caption: photoCaption.trim() || 'A special moment',
        date: photoDate.trim() || 'Memories',
        note: photoNote.trim() || 'Captured forever in this little universe.',
        image: url,
        palette: ['#FCE7F3', '#EDE9FE'],
        rotation: Number(((Math.random() - 0.5) * 5).toFixed(2)),
        source: 'google-photos-url',
      },
    ]);
    setPhotoUrl('');
    setPhotoCaption('');
    setPhotoDate('');
    setPhotoNote('');
    onClose();
  };

  const handleSaveAlbum = (e) => {
    e.preventDefault();
    setError('');
    const url = albumUrl.trim();
    if (!url) {
      onSaveSharedAlbum(null);
      onClose();
      return;
    }
    if (!/^https?:\/\//i.test(url)) {
      setError('Please enter a valid Google Photos album link starting with https://');
      return;
    }
    onSaveSharedAlbum({
      url,
      title: albumTitle.trim() || 'Our Shared Google Photos Album',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => !loading && onClose()}
          className="fixed inset-0 z-50 bg-[#2B2027]/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#FFFDF9] border border-[#E6D5C3] p-5 sm:p-7 shadow-2xl text-[#3B2F37] max-h-[90dvh] overflow-y-auto"
          >
            <button
              onClick={() => (loading ? handleCancelPicker() : onClose())}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-[#FAF5EF] hover:bg-[#FCE7F3] flex items-center justify-center text-[#5C4754] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E7B8B] font-medium mb-1">
                Google Photos
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#3B2F37]">
                Add Memories from Google Photos
              </h3>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#FAF5EF] border border-[#EFE4D8] mb-5">
              <button
                type="button"
                onClick={() => { setTab('picker'); setError(''); }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  tab === 'picker'
                    ? 'bg-white text-[#3B2F37] shadow-xs'
                    : 'text-[#7D6673] hover:text-[#3B2F37]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Picker</span>
              </button>
              <button
                type="button"
                onClick={() => { setTab('link'); setError(''); }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  tab === 'link'
                    ? 'bg-white text-[#3B2F37] shadow-xs'
                    : 'text-[#7D6673] hover:text-[#3B2F37]'
                }`}
              >
                <Link2 className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Photo URL</span>
              </button>
              <button
                type="button"
                onClick={() => { setTab('album'); setError(''); }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  tab === 'album'
                    ? 'bg-white text-[#3B2F37] shadow-xs'
                    : 'text-[#7D6673] hover:text-[#3B2F37]'
                }`}
              >
                <FolderHeart className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Shared Album</span>
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-[#FEE2E2]/70 border border-[#FCA5A5] text-xs text-[#7F1D1D] leading-relaxed">
                {error}
              </div>
            )}

            {/* TAB 1: Official Google Photos Picker API */}
            {tab === 'picker' && (
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-[#6B5B65] leading-relaxed">
                  Sign in with Google and select photos directly from your Google Photos library. Selected photos are saved securely into Mahi’s scrapbook.
                </p>

                <div className="rounded-2xl bg-[#FAF5EF]/90 border border-[#EFE4D8] p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-[#5C4754]">
                      Google OAuth Client ID
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowSetup((s) => !s)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#9E7B8B] hover:text-[#3B2F37] cursor-pointer"
                    >
                      <Info className="w-3 h-3" />
                      {showSetup ? 'Hide setup guide' : 'Setup guide'}
                    </button>
                  </div>

                  <input
                    type="text"
                    value={clientId}
                    onChange={(e) => handleSaveClientId(e.target.value)}
                    placeholder="123456789-xxxx.apps.googleusercontent.com"
                    disabled={loading}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E2C6D7] text-xs text-[#3B2F37] focus:outline-none focus:border-[#C9A86A]"
                  />

                  {showSetup && (
                    <ol className="text-[11px] text-[#6B5B65] space-y-1.5 pl-4 list-decimal pt-1 leading-relaxed">
                      <li>
                        Open <strong>Google Cloud Console</strong> → Enable <strong>Google Photos Picker API</strong>.
                      </li>
                      <li>
                        In <strong>OAuth consent screen</strong>, add scope{' '}
                        <code className="bg-white px-1 py-0.5 rounded text-[10px]">
                          photospicker.mediaitems.readonly
                        </code>{' '}
                        and add your email under Test users.
                      </li>
                      <li>
                        Create an <strong>OAuth 2.0 Web Client ID</strong> and add{' '}
                        <code className="bg-white px-1 py-0.5 rounded text-[10px]">
                          {typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}
                        </code>{' '}
                        to Authorized JavaScript origins.
                      </li>
                      <li>Paste the Client ID above (or set <code className="bg-white px-1 rounded">VITE_GOOGLE_CLIENT_ID</code> in <code className="bg-white px-1 rounded">.env</code>).</li>
                    </ol>
                  )}
                </div>

                {status && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F3E8FF]/60 border border-[#D8B4FE]/60 text-xs text-[#4C1D95]">
                    {status.startsWith('Added') ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C9A86A]" />
                    ) : (
                      <Loader2 className="w-4 h-4 shrink-0 animate-spin text-[#9333EA]" />
                    )}
                    <div className="flex-1">
                      <p>{status}</p>
                      {pickerUri && (
                        <a
                          href={pickerUri}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 underline mt-1 font-medium"
                        >
                          Click here if popup didn’t open
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-1">
                  {loading && (
                    <button
                      type="button"
                      onClick={handleCancelPicker}
                      className="px-4 py-2.5 rounded-full text-xs text-[#7D6673] hover:bg-[#FAF5EF] cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleStartPicker}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FCE7F3] via-[#EDE9FE] to-[#FEF3C7] border border-[#E2C6D7] text-xs sm:text-sm font-medium text-[#3B2F37] shadow-sm hover:shadow-md transition-all cursor-pointer disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Importing...
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-4 h-4 text-[#C9A86A]" />
                        Choose from Google Photos
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: Direct Google Photos Image URL */}
            {tab === 'link' && (
              <form onSubmit={handleAddDirectUrl} className="space-y-3.5">
                <p className="text-xs sm:text-sm text-[#6B5B65] leading-relaxed">
                  Open a photo in Google Photos, right-click the image → <strong>Copy image address</strong> (<code className="text-[11px] bg-[#FAF5EF] px-1 rounded">lh3.googleusercontent.com/...</code>), and paste it here.
                </p>
                <input
                  type="url"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="https://lh3.googleusercontent.com/..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2C6D7] text-xs sm:text-sm focus:outline-none focus:border-[#C9A86A]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                    placeholder="Polaroid caption"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E2C6D7] text-xs sm:text-sm focus:outline-none focus:border-[#C9A86A]"
                  />
                  <input
                    type="text"
                    value={photoDate}
                    onChange={(e) => setPhotoDate(e.target.value)}
                    placeholder="Date (e.g. Oct 2026)"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E2C6D7] text-xs sm:text-sm focus:outline-none focus:border-[#C9A86A]"
                  />
                </div>
                <textarea
                  value={photoNote}
                  onChange={(e) => setPhotoNote(e.target.value)}
                  placeholder="Small handwritten note..."
                  rows={2}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E2C6D7] text-xs sm:text-sm focus:outline-none focus:border-[#C9A86A] resize-none"
                />
                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FCE7F3] to-[#EDE9FE] border border-[#E2C6D7] text-xs sm:text-sm font-medium text-[#3B2F37] shadow-xs hover:shadow-sm cursor-pointer"
                  >
                    Add Polaroid
                  </button>
                </div>
              </form>
            )}

            {/* TAB 3: Shared Album Link */}
            {tab === 'album' && (
              <form onSubmit={handleSaveAlbum} className="space-y-3.5">
                <p className="text-xs sm:text-sm text-[#6B5B65] leading-relaxed">
                  Paste a Google Photos Shared Album link (<code className="text-[11px] bg-[#FAF5EF] px-1 rounded">photos.app.goo.gl/...</code>) to display a keepsake album button right inside Mahi’s scrapbook.
                </p>
                <input
                  type="text"
                  value={albumTitle}
                  onChange={(e) => setAlbumTitle(e.target.value)}
                  placeholder="Album button label"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2C6D7] text-xs sm:text-sm focus:outline-none focus:border-[#C9A86A]"
                />
                <input
                  type="url"
                  value={albumUrl}
                  onChange={(e) => setAlbumUrl(e.target.value)}
                  placeholder="https://photos.app.goo.gl/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2C6D7] text-xs sm:text-sm focus:outline-none focus:border-[#C9A86A]"
                />
                <div className="flex items-center justify-between pt-1">
                  {sharedAlbum?.url ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAlbumUrl('');
                        onSaveSharedAlbum(null);
                        onClose();
                      }}
                      className="text-xs text-[#9E7B8B] hover:text-[#3B2F37] underline cursor-pointer"
                    >
                      Remove linked album
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FCE7F3] to-[#EDE9FE] border border-[#E2C6D7] text-xs sm:text-sm font-medium text-[#3B2F37] shadow-xs hover:shadow-sm cursor-pointer"
                  >
                    Save Album Link
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
