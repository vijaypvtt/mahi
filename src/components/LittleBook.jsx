import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Check, RotateCw, BookOpen } from 'lucide-react';
import { DEFAULT_BOOK_CARDS } from '../data/content';
import { soundEngine } from '../utils/sound';
import SectionBackdrop from './SectionBackdrop';

const STORAGE_KEY = 'mahi_universe_book_cards';

function BookCard({ card, onUpdate }) {
  const [flipped, setFlipped] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(card.message);

  const handleFlip = () => {
    if (editing) return;
    soundEngine.playCardFlip();
    setFlipped((f) => !f);
  };

  const handleSave = (e) => {
    e.stopPropagation();
    onUpdate(card.id, draft.trim() || card.message);
    setEditing(false);
  };

  return (
    <div className="perspective-1000 h-72 sm:h-80 w-full">
      <div
        onClick={handleFlip}
        className={`relative w-full h-full transition-transform duration-700 preserve-3d cursor-pointer active:scale-[0.99] ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face */}
        <div
          className={`absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br ${card.accent} p-6 sm:p-7 border border-white/80 shadow-[0_14px_40px_rgba(91,68,82,0.08)] flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8D6E7E] font-medium">
              {card.subtitle}
            </span>
            <span className="w-7 h-7 rounded-full bg-white/60 flex items-center justify-center text-[#C9A86A]">
              ✦
            </span>
          </div>

          <h3 className="font-serif-display text-2xl sm:text-[26px] font-semibold text-[#3B2F37] leading-snug">
            {card.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-[#7D6673]">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Tap to open</span>
          </div>
        </div>

        {/* Back Face (solid translucent surface avoids Android 3D backface blur glitches) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#FFFDFB]/98 p-6 sm:p-7 border border-[#E6D5C3] shadow-[0_14px_40px_rgba(91,68,82,0.1)] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#F3E7EE] pb-2.5">
            <span className="font-serif-display text-sm font-semibold text-[#8D6A7D] truncate pr-2">
              {card.title}
            </span>
            {!editing ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setDraft(card.message);
                  setEditing(true);
                }}
                title="Edit this message"
                className="p-1.5 rounded-full hover:bg-[#FCE7F3]/60 text-[#9E7B8B] hover:text-[#3B2F37] transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSave}
                title="Save message"
                className="p-1.5 rounded-full bg-[#FCE7F3] text-[#3B2F37] hover:bg-[#F9D5E5] transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {editing ? (
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              rows={5}
              className="w-full my-2 p-2.5 text-sm rounded-xl bg-[#FFFDF9] border border-[#E2C6D7] text-[#3B2F37] focus:outline-none focus:border-[#C9A86A] resize-none"
            />
          ) : (
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4E3F48] my-auto overflow-y-auto pr-1">
              {card.message}
            </p>
          )}

          <div className="flex items-center justify-between pt-2 text-[11px] text-[#9E7B8B]">
            <span>For Mahi</span>
            <span>Tap to flip back</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LittleBook() {
  const [cards, setCards] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_BOOK_CARDS;
    } catch {
      return DEFAULT_BOOK_CARDS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    } catch {
      // ignore storage errors
    }
  }, [cards]);

  const handleUpdate = (id, newMessage) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, message: newMessage } : c))
    );
  };

  return (
    <section id="little-book" className="relative py-24 px-6 z-10">
      <SectionBackdrop variant="book" />
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#E2C6D7]/70 text-xs uppercase tracking-[0.2em] text-[#8D6E7E] mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#C9A86A]" />
            Chapter Two
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#3B2F37] mb-3">
            A Little Book About You
          </h2>
          <p className="text-sm sm:text-base text-[#7D6673] max-w-md mx-auto">
            Click any card to read what’s inside — and feel free to edit any note to make it yours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <BookCard card={card} onUpdate={handleUpdate} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
