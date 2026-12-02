import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Moon } from 'lucide-react';
import { SKY_WISHES } from '../data/content';
import { soundEngine } from '../utils/sound';
import SectionBackdrop from './SectionBackdrop';

export default function SkyFullOfWishes() {
  const [selectedWish, setSelectedWish] = useState(null);
  const [discovered, setDiscovered] = useState([]);

  const bgStars = useMemo(() => {
    return Array.from({ length: 48 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 2,
      delay: Math.random() * 3,
      duration: 2.5 + Math.random() * 3,
    }));
  }, []);

  const handleStarClick = (star) => {
    soundEngine.playStarTwinkle();
    setSelectedWish(star);
    if (!discovered.includes(star.id)) {
      setDiscovered((prev) => [...prev, star.id]);
    }
  };

  return (
    <section id="sky-wishes" className="relative py-24 px-6 z-10">
      <SectionBackdrop variant="sky" />
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#E2C6D7]/70 text-xs uppercase tracking-[0.2em] text-[#8D6E7E] mb-4">
            <Moon className="w-3.5 h-3.5 text-[#C9A86A]" />
            Chapter Five
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#3B2F37] mb-3">
            A Sky Full of Wishes
          </h2>
          <p className="text-sm sm:text-base text-[#7D6673] max-w-md mx-auto">
            Tap the glowing stars in the night sky to reveal each birthday wish ({discovered.length}/{SKY_WISHES.length} discovered).
          </p>
        </motion.div>

        {/* Interactive Night Sky Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[390px] sm:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#231934] via-[#2F2347] to-[#412E56] border border-[#D8B4FE]/30 shadow-[0_24px_60px_rgba(35,25,52,0.28)]"
        >
          {/* Ambient background twinkling stars */}
          {bgStars.map((s) => (
            <motion.div
              key={s.id}
              animate={{ opacity: [0.25, 0.9, 0.25] }}
              transition={{ duration: s.duration, repeat: Infinity, delay: s.delay }}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.size,
                height: s.size,
              }}
              className="absolute rounded-full bg-[#FFFDF9]"
            />
          ))}

          {/* Crescent Moon */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-8 right-8 sm:top-10 sm:right-12 pointer-events-none"
          >
            <div className="relative w-14 h-14 sm:w-16 sm:h-16">
              <div className="absolute inset-0 rounded-full bg-[#FDE68A]/25 blur-xl" />
              <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-[0_0_12px_rgba(253,230,138,0.5)]">
                <path
                  d="M36 8C22.7 8 12 18.7 12 32s10.7 24 24 24c5.4 0 10.4-1.8 14.4-4.8-10.8-1.4-19.2-10.6-19.2-21.8 0-9.6 6.2-17.8 14.8-20.7C42.9 8.2 39.5 8 36 8z"
                  fill="#FEF3C7"
                />
              </svg>
            </div>
          </motion.div>

          {/* Clickable Wish Stars */}
          {SKY_WISHES.map((star) => {
            const isDiscovered = discovered.includes(star.id);
            const isSelected = selectedWish?.id === star.id;

            return (
              <motion.button
                key={star.id}
                onClick={() => handleStarClick(star)}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.92 }}
                aria-label={`Reveal wish ${star.id}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[48px] min-h-[48px] flex items-center justify-center p-3 cursor-pointer focus:outline-none group"
              >
                {/* Halo */}
                <motion.div
                  animate={{
                    scale: isSelected ? [1.2, 1.5, 1.2] : [1, 1.35, 1],
                    opacity: isDiscovered ? [0.4, 0.75, 0.4] : [0.25, 0.6, 0.25],
                  }}
                  transition={{ duration: 2.6, repeat: Infinity }}
                  className={`absolute inset-1 rounded-full blur-md ${
                    isDiscovered ? 'bg-[#F9D5E5]/60' : 'bg-[#FDE68A]/50'
                  }`}
                />

                {/* 4-point Star */}
                <svg
                  width={star.size === 'lg' ? 28 : 22}
                  height={star.size === 'lg' ? 28 : 22}
                  viewBox="0 0 24 24"
                  className={`relative z-10 transition-colors duration-300 ${
                    isSelected
                      ? 'text-[#F9D5E5] drop-shadow-[0_0_10px_rgba(249,213,229,0.9)]'
                      : isDiscovered
                      ? 'text-[#FDE68A] drop-shadow-[0_0_8px_rgba(253,230,138,0.7)]'
                      : 'text-[#FFFDF9] group-hover:text-[#FDE68A]'
                  }`}
                >
                  <path
                    fill="currentColor"
                    d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"
                  />
                </svg>
              </motion.button>
            );
          })}

          {/* Revealed Wish Card */}
          <div className="absolute inset-x-4 bottom-5 sm:inset-x-8 sm:bottom-6 flex justify-center pointer-events-none">
            <AnimatePresence mode="wait">
              {selectedWish ? (
                <motion.div
                  key={selectedWish.id}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-auto max-w-md w-full rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 px-6 py-4 text-center shadow-lg"
                >
                  <div className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#FDE68A] mb-1">
                    <Sparkles className="w-3 h-3" />
                    Wish #{selectedWish.id}
                  </div>
                  <p className="font-serif-display text-xl sm:text-2xl text-[#FFFDF9] leading-snug">
                    “{selectedWish.wish}”
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-5 py-2 text-xs text-[#E9D5FF]"
                >
                  ✨ Click any star above to read a wish for Mahi
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
