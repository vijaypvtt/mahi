import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  X,
  Upload,
  Pencil,
  Check,
  Plus,
  Trash2,
  Images,
  ExternalLink,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { DEFAULT_MEMORIES } from '../data/content';
import { soundEngine } from '../utils/sound';
import {
  loadMemoriesFromDb,
  saveMemoriesToDb,
  compressImageToDataUrl,
} from '../utils/memoriesDb';
import GooglePhotosModal from './GooglePhotosModal';
import SectionBackdrop from './SectionBackdrop';

const SHARED_ALBUM_KEY = 'mahi_universe_shared_album';
const FOLDER_SIG_KEY = 'mahi_universe_folder_sig';

function PlaceholderArt({ palette, index }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${palette[0]}, ${palette[1]})`,
      }}
    >
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/30 blur-xl" />
      <div className="absolute -bottom-8 -left-6 w-28 h-28 rounded-full bg-white/25 blur-xl" />
      <Camera className="w-8 h-8 text-[#5C4754]/50 mb-2" />
      <span className="font-handwritten text-lg text-[#5C4754]/70">
        Memory #{index + 1}
      </span>
      <span className="text-[11px] text-[#5C4754]/50 mt-0.5">
        Click to upload or import
      </span>
    </div>
  );
}

export default function MemoriesScrapbook() {
  const [memories, setMemories] = useState(DEFAULT_MEMORIES);
  const [loaded, setLoaded] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [editingMeta, setEditingMeta] = useState(false);
  const [draftCaption, setDraftCaption] = useState('');
  const [draftDate, setDraftDate] = useState('');
  const [draftNote, setDraftNote] = useState('');
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [folderLoading, setFolderLoading] = useState(false);
  const [sharedAlbum, setSharedAlbum] = useState(() => {
    try {
      const saved = localStorage.getItem(SHARED_ALBUM_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);

  useEffect(() => {
    if (folderInputRef.current) {
      folderInputRef.current.webkitdirectory = true;
    }
  }, []);

  useEffect(() => {
    let active = true;
    loadMemoriesFromDb(DEFAULT_MEMORIES).then((items) => {
      if (!active) return;
      const currentSig = DEFAULT_MEMORIES.map((m) => m.id).join('|');
      const savedSig = localStorage.getItem(FOLDER_SIG_KEY);
      const hasOnlyPlaceholders = items.every((m) => !m.image);
      const savedMap = new Map(items.map((m) => [m.id, m]));
      const folderMap = new Map(DEFAULT_MEMORIES.map((m) => [m.id, m]));

      if (savedSig !== currentSig || hasOnlyPlaceholders) {
        // Folder contents changed on disk: sync folder photos while preserving edits & custom uploads
        const syncedFolder = DEFAULT_MEMORIES.map((fm) => {
          const prev = savedMap.get(fm.id);
          return prev
            ? { ...fm, caption: prev.caption, date: prev.date, note: prev.note, rotation: prev.rotation }
            : fm;
        });
        const customPhotos = items.filter((m) => m.image && m.source !== 'photos-folder');
        localStorage.setItem(FOLDER_SIG_KEY, currentSig);
        setMemories([...syncedFolder, ...customPhotos]);
      } else {
        // Keep current order/deletions and refresh bundled Vite image URLs for folder items
        const refreshed = items.map((m) => {
          const fm = folderMap.get(m.id);
          return fm ? { ...m, image: fm.image } : m;
        });
        setMemories(refreshed);
      }
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveMemoriesToDb(memories);
  }, [memories, loaded]);

  useEffect(() => {
    try {
      if (sharedAlbum) {
        localStorage.setItem(SHARED_ALBUM_KEY, JSON.stringify(sharedAlbum));
      } else {
        localStorage.removeItem(SHARED_ALBUM_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [sharedAlbum]);

  const activeIndex = memories.findIndex((m) => m.id === activeId);
  const activeMemory = activeIndex >= 0 ? memories[activeIndex] : null;

  const openLightbox = (mem) => {
    soundEngine.playCardFlip();
    setActiveId(mem.id);
    setDraftCaption(mem.caption);
    setDraftDate(mem.date);
    setDraftNote(mem.note);
    setEditingMeta(false);
  };

  const navigateLightbox = (dir) => {
    if (memories.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + dir + memories.length) % memories.length;
    openLightbox(memories[nextIdx]);
  };

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!activeId || editingMeta) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') navigateLightbox(1);
      else if (e.key === 'ArrowLeft') navigateLightbox(-1);
      else if (e.key === 'Escape') setActiveId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeMemory) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 1200, 0.86);
      setMemories((prev) =>
        prev.map((m) => (m.id === activeMemory.id ? { ...m, image: dataUrl } : m))
      );
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        setMemories((prev) =>
          prev.map((m) => (m.id === activeMemory.id ? { ...m, image: reader.result } : m))
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFolderImport = async (e) => {
    const files = Array.from(e.target.files || []).filter((f) =>
      f.type.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif)$/i.test(f.name)
    );
    if (files.length === 0) return;

    setFolderLoading(true);
    const imported = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const dataUrl = await compressImageToDataUrl(file, 1200, 0.84);
        const stem = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
        const isGeneric = /^(IMG|DSC|PXL|MVIMG|Screenshot)/i.test(stem);
        imported.push({
          id: `local-folder-${Date.now()}-${i}`,
          caption: isGeneric || !stem ? 'A memory worth keeping' : stem,
          date: file.lastModified
            ? new Date(file.lastModified).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : 'Memories',
          note: 'Added from photos folder ✨',
          image: dataUrl,
          palette: ['#FCE7F3', '#EDE9FE'],
          rotation: Number(((Math.random() - 0.5) * 4.5).toFixed(2)),
          source: 'local-folder',
        });
      } catch {
        // skip unsupported format files
      }
    }

    if (imported.length > 0) {
      soundEngine.playCelebrationChime();
      setMemories((prev) => {
        const hasOnlyPlaceholders = prev.every((m) => !m.image);
        return hasOnlyPlaceholders ? imported : [...prev, ...imported];
      });
    }
    setFolderLoading(false);
    e.target.value = '';
  };

  const saveMetadata = () => {
    if (!activeMemory) return;
    setMemories((prev) =>
      prev.map((m) =>
        m.id === activeMemory.id
          ? {
              ...m,
              caption: draftCaption.trim() || m.caption,
              date: draftDate.trim() || m.date,
              note: draftNote.trim() || m.note,
            }
          : m
      )
    );
    setEditingMeta(false);
  };

  const handleDeleteMemory = (id) => {
    setMemories((prev) => {
      const remaining = prev.filter((m) => m.id !== id);
      return remaining.length > 0 ? remaining : DEFAULT_MEMORIES;
    });
    setActiveId(null);
  };

  const handleAddMemory = () => {
    const newMem = {
      id: `mem-${Date.now()}`,
      caption: 'A new memory to cherish',
      date: 'Today',
      note: 'Add a little note about this moment.',
      image: '',
      palette: ['#FCE7F3', '#EDE9FE'],
      rotation: Number(((Math.random() - 0.5) * 5).toFixed(2)),
    };
    setMemories((prev) => [...prev, newMem]);
    openLightbox(newMem);
  };

  const handleImportGooglePhotos = (importedPhotos) => {
    soundEngine.playCelebrationChime();
    setMemories((prev) => {
      const hasOnlyPlaceholders = prev.every((m) => !m.image);
      return hasOnlyPlaceholders ? importedPhotos : [...prev, ...importedPhotos];
    });
  };

  return (
    <section id="memories" className="relative py-24 px-4 sm:px-6 z-10">
      <SectionBackdrop variant="memories" />
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#E2C6D7]/70 text-xs uppercase tracking-[0.2em] text-[#8D6E7E] mb-4">
            <Camera className="w-3.5 h-3.5 text-[#C9A86A]" />
            Chapter Three
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#3B2F37] mb-3">
            Our Little Memories
          </h2>
          <p className="text-sm sm:text-base text-[#7D6673] max-w-lg mx-auto">
            Click any Polaroid to view it full-screen, upload photos, or import directly from Google Photos.
          </p>
        </motion.div>

        {/* Polaroid Grid (2-col Pinterest board on Android mobile, 3-4 cols on tablet/desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-7 items-start px-1 sm:px-0">
          {memories.map((mem, idx) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: Math.min((idx % 4) * 0.07, 0.25) }}
              whileTap={{ scale: 0.97 }}
              style={{ rotate: `${mem.rotation}deg` }}
              onClick={() => openLightbox(mem)}
              className="relative bg-white p-2.5 sm:p-3.5 pb-4 sm:pb-6 rounded-sm shadow-[0_12px_30px_rgba(59,47,55,0.1)] border border-[#F0E6DC] cursor-pointer group sm:hover:-translate-y-1.5 sm:hover:rotate-0 sm:hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Washi tape accent */}
              <div className="absolute -top-2.5 sm:-top-3 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-4 sm:h-5 bg-[#F9D5E5]/75 rotate-[-2deg] shadow-2xs" />

              <div className="aspect-square w-full overflow-hidden bg-[#FAF5EF] mb-2.5 sm:mb-3.5">
                {mem.image ? (
                  <img
                    src={mem.image}
                    alt={mem.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <PlaceholderArt palette={mem.palette || ['#F9D5E5', '#EDE9FE']} index={idx} />
                )}
              </div>

              <p className="font-handwritten text-lg sm:text-xl text-[#3B2F37] leading-snug line-clamp-1">
                {mem.caption}
              </p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#9E7B8B] mt-0.5 sm:mt-1 truncate">
                {mem.date}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Optional Linked Google Photos Shared Album Card */}
        {sharedAlbum?.url && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 max-w-md mx-auto rounded-2xl bg-white/80 backdrop-blur-md border border-[#E6D5C3] p-5 shadow-sm flex items-center justify-between gap-4"
          >
            <div className="text-left">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E7B8B]">
                Google Photos Album
              </p>
              <p className="font-serif-display text-xl font-semibold text-[#3B2F37]">
                {sharedAlbum.title}
              </p>
            </div>
            <a
              href={sharedAlbum.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#FCE7F3] to-[#EDE9FE] border border-[#E2C6D7] text-xs font-medium text-[#3B2F37] shrink-0 hover:shadow-sm transition-all"
            >
              <span>Open Album</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C9A86A]" />
            </a>
          </motion.div>
        )}

        {/* Scrapbook Action Buttons */}
        <input
          ref={folderInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFolderImport}
          className="hidden"
        />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => folderInputRef.current?.click()}
            disabled={folderLoading}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-white/90 hover:bg-white border border-[#E2C6D7] text-xs font-medium text-[#3B2F37] shadow-xs transition-all cursor-pointer active:scale-95"
          >
            <FolderOpen className="w-4 h-4 text-[#C9A86A]" />
            {folderLoading ? 'Importing folder...' : 'Add from Folder'}
          </button>

          <button
            onClick={() => setGoogleModalOpen(true)}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FCE7F3] via-[#EDE9FE] to-[#FEF3C7] border border-[#E2C6D7] text-xs font-medium text-[#3B2F37] shadow-xs hover:shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <Images className="w-4 h-4 text-[#C9A86A]" />
            Import from Google Photos
          </button>

          <button
            onClick={handleAddMemory}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-white/85 hover:bg-white border border-[#E2C6D7] text-xs font-medium text-[#5C4754] shadow-xs transition-all cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 text-[#C9A86A]" />
            Add another Polaroid
          </button>
        </div>
      </div>

      {/* Google Photos Import / Album Modal */}
      <GooglePhotosModal
        open={googleModalOpen}
        onClose={() => setGoogleModalOpen(false)}
        onImportPhotos={handleImportGooglePhotos}
        sharedAlbum={sharedAlbum}
        onSaveSharedAlbum={setSharedAlbum}
      />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-50 bg-[#2B2027]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white max-w-lg w-full rounded-2xl p-4 sm:p-6 shadow-2xl border border-[#F0E6DC] max-h-[90dvh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveId(null)}
                aria-label="Close lightbox"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-[#FAF5EF]/95 hover:bg-[#FCE7F3] flex items-center justify-center text-[#5C4754] transition-colors cursor-pointer z-20 shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FAF5EF] mb-5 relative">
                {activeMemory.image ? (
                  <img
                    src={activeMemory.image}
                    alt={activeMemory.caption}
                    className="w-full h-full object-contain bg-[#FAF5EF]"
                  />
                ) : (
                  <PlaceholderArt
                    palette={activeMemory.palette || ['#F9D5E5', '#EDE9FE']}
                    index={activeIndex}
                  />
                )}

                {memories.length > 1 && (
                  <>
                    <button
                      onClick={() => navigateLightbox(-1)}
                      aria-label="Previous photo"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white flex items-center justify-center text-[#3B2F37] shadow-md cursor-pointer active:scale-95"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => navigateLightbox(1)}
                      aria-label="Next photo"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white flex items-center justify-center text-[#3B2F37] shadow-md cursor-pointer active:scale-95"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveId(null);
                      setGoogleModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 rounded-full bg-white/95 hover:bg-white text-xs font-medium text-[#3B2F37] shadow-md cursor-pointer transition-all active:scale-95"
                  >
                    <Images className="w-3.5 h-3.5 text-[#C9A86A]" />
                    Google Photos
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-xs font-medium text-[#3B2F37] shadow-md cursor-pointer transition-all active:scale-95"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#C9A86A]" />
                    {activeMemory.image ? 'Replace' : 'Upload'}
                  </button>
                </div>
              </div>

              {!editingMeta ? (
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-handwritten text-2xl sm:text-3xl text-[#3B2F37]">
                        {activeMemory.caption}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-[#9E7B8B] mt-0.5">
                        {activeMemory.date} • {activeIndex + 1} / {memories.length}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setEditingMeta(true)}
                        className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-full bg-[#FAF5EF] hover:bg-[#FCE7F3] text-xs text-[#5C4754] cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteMemory(activeMemory.id)}
                        title="Remove Polaroid"
                        className="w-9 h-9 rounded-full bg-[#FAF5EF] hover:bg-[#FEE2E2] flex items-center justify-center text-[#9E7B8B] hover:text-[#991B1B] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#5C4754] leading-relaxed italic border-l-2 border-[#E2C6D7] pl-3">
                    {activeMemory.note}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <input
                    value={draftCaption}
                    onChange={(e) => setDraftCaption(e.target.value)}
                    placeholder="Caption"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E2C6D7] focus:outline-none focus:border-[#C9A86A]"
                  />
                  <input
                    value={draftDate}
                    onChange={(e) => setDraftDate(e.target.value)}
                    placeholder="Date or season"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E2C6D7] focus:outline-none focus:border-[#C9A86A]"
                  />
                  <textarea
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="Handwritten note"
                    rows={2}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E2C6D7] focus:outline-none focus:border-[#C9A86A] resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={saveMetadata}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FCE7F3] hover:bg-[#F9D5E5] text-xs font-medium text-[#3B2F37] cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save Note
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
