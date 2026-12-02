import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Feather, Pencil, Check, RotateCcw } from 'lucide-react';
import { DEFAULT_LETTER, PREVIOUS_DEFAULT_LETTER } from '../data/content';
import SectionBackdrop from './SectionBackdrop';

const STORAGE_KEY = 'mahi_universe_letter';

export default function LetterForYou() {
  const [letter, setLetter] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved || saved === PREVIOUS_DEFAULT_LETTER) {
        return DEFAULT_LETTER;
      }
      return saved;
    } catch {
      return DEFAULT_LETTER;
    }
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(letter);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, letter);
    } catch {
      // ignore storage errors
    }
  }, [letter]);

  const handleSave = () => {
    setLetter(draft.trim() || DEFAULT_LETTER);
    setEditing(false);
  };

  const handleReset = () => {
    setLetter(DEFAULT_LETTER);
    setDraft(DEFAULT_LETTER);
    setEditing(false);
  };

  return (
    <section id="letter" className="relative py-24 px-6 z-10">
      <SectionBackdrop variant="letter" />
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#E2C6D7]/70 text-xs uppercase tracking-[0.2em] text-[#8D6E7E] mb-4">
            <Feather className="w-3.5 h-3.5 text-[#C9A86A]" />
            Chapter Four
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#3B2F37]">
            A Letter For You
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative letter-parchment rounded-2xl p-5 sm:p-8 border border-[#D4BA94] overflow-hidden"
        >
          {/* Vintage airmail trim on top & bottom edges */}
          <div className="absolute top-0 inset-x-0 h-1.5 postcard-airmail-edge" />
          <div className="absolute bottom-0 inset-x-0 h-1.5 postcard-airmail-edge" />

          {/* Vintage corner photo mounts */}
          <div className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#B69468]/70" />
          <div className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#B69468]/70" />
          <div className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#B69468]/70" />
          <div className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#B69468]/70" />

          {/* Inner framed postcard sheet */}
          <div className="relative rounded-xl border border-[#CBB089]/70 p-5 sm:p-9 md:p-11 bg-[#FAF0DC]/35">
            {/* Vintage Postmark + Postage Stamp header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-dashed border-[#C7A981]">
              <div className="flex items-center gap-3">
                {/* Circular ink postmark */}
                <div className="hidden sm:flex w-13 h-13 rounded-full border border-dashed border-[#8E6D4E]/65 items-center justify-center -rotate-12 select-none">
                  <div className="text-center leading-tight text-[8px] uppercase tracking-wider text-[#7A5B3E]/80 font-semibold">
                    <div>Mahi</div>
                    <div className="border-y border-[#8E6D4E]/40 my-0.5 px-1">Post</div>
                    <div>22</div>
                  </div>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-[#7D5D42] font-medium">
                    Friendship Postcard
                  </span>
                  <span className="font-serif-display italic text-sm text-[#6B4E35]">
                    To a wonderful friend
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Edit / Save controls */}
                {editing ? (
                  <>
                    <button
                      onClick={handleReset}
                      title="Reset to original letter"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF0DF] hover:bg-[#EFE0C5] border border-[#CDB28D] text-xs text-[#5A402A] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                    <button
                      onClick={handleSave}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#9E4752] hover:bg-[#873943] text-xs font-medium text-[#FFF8F0] shadow-xs cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save Letter
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setDraft(letter);
                      setEditing(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8EB]/85 hover:bg-[#FFF8EB] border border-[#C9AD87] text-xs text-[#5E432C] transition-colors cursor-pointer shadow-2xs"
                  >
                    <Pencil className="w-3 h-3 text-[#9E4752]" />
                    Edit Letter
                  </button>
                )}

                {/* Vintage Postage Stamp */}
                <div className="hidden sm:flex w-12 h-14 bg-[#FFFDF7] border border-dashed border-[#BFA077] p-1 shadow-xs rotate-3 flex-col items-center justify-between select-none">
                  <div className="w-full h-full bg-gradient-to-br from-[#EFE1CA] to-[#DFC5A0] border border-[#C6A77D]/60 flex flex-col items-center justify-center px-1">
                    <span className="text-[7px] uppercase tracking-widest text-[#6D4E34]">
                      22¢
                    </span>
                    <span className="text-sm leading-none my-0.5">🌼</span>
                    <span className="text-[6.5px] uppercase tracking-wider text-[#6D4E34]">
                      Friend
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {editing ? (
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={15}
                className="w-full p-4 rounded-xl bg-[#FFFDF8]/90 border border-[#CBB089] font-handwritten text-2xl leading-relaxed text-[#432E1E] focus:outline-none focus:border-[#9E4752] resize-y"
              />
            ) : (
              <div className="font-handwritten text-2xl sm:text-[27px] leading-[1.68] text-[#432E1E] whitespace-pre-line">
                {letter}
              </div>
            )}

            {/* Postcard footer with vintage wax seal */}
            <div className="mt-8 pt-4 border-t border-dashed border-[#C7A981]/70 flex items-center justify-between">
              <span className="font-serif-display italic text-xs sm:text-sm text-[#7D5D42]">
                Sent with gratitude &amp; friendship
              </span>

              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B5545E] via-[#9B3D47] to-[#782A33] border-2 border-[#E6C7A3] shadow-md flex items-center justify-center text-[#FDF3E7] text-base font-serif-display italic select-none">
                M
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
