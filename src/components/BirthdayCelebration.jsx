import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, ChevronDown } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import SectionBackdrop from './SectionBackdrop';

const CANDLE_COUNT = 5;

export default function BirthdayCelebration() {
  const [blownCandles, setBlownCandles] = useState(Array(CANDLE_COUNT).fill(false));
  const [floatingHearts, setFloatingHearts] = useState([]);

  const blownCount = blownCandles.filter(Boolean).length;
  const allBlown = blownCount === CANDLE_COUNT;

  const firePastelConfetti = useCallback(() => {
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.55 },
      colors: ['#F9D5E5', '#D8B4FE', '#FDE68A', '#C9A86A', '#FBCFE8'],
      scalar: 0.9,
    });
  }, []);

  const spawnHearts = useCallback(() => {
    const newHearts = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      left: 35 + Math.random() * 30,
      delay: i * 0.08,
    }));
    setFloatingHearts((prev) => [...prev, ...newHearts]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.slice(8));
    }, 2600);
  }, []);

  const handleBlowCandle = (index) => {
    if (blownCandles[index]) return;
    soundEngine.playCandleBlow();

    const updated = [...blownCandles];
    updated[index] = true;
    setBlownCandles(updated);

    if (updated.every(Boolean)) {
      setTimeout(() => {
        soundEngine.playCelebrationChime();
        firePastelConfetti();
        spawnHearts();
      }, 280);
    }
  };

  const handleRelight = () => {
    setBlownCandles(Array(CANDLE_COUNT).fill(false));
  };

  return (
    <section
      id="celebration"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-5 sm:px-6 py-16 sm:py-20 text-center z-10"
    >
      <SectionBackdrop variant="celebration" />
      {/* Floating celebration hearts */}
      <AnimatePresence>
        {floatingHearts.map((h) => (
          <motion.span
            key={h.id}
            initial={{ opacity: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0], y: -180, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, delay: h.delay, ease: 'easeOut' }}
            style={{ left: `${h.left}%`, bottom: '42%' }}
            className="fixed pointer-events-none text-xl z-40"
          >
            🩷
          </motion.span>
        ))}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#E2C6D7]/70 text-xs uppercase tracking-[0.2em] text-[#8D6E7E] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
          Chapter One
        </span>

        <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-semibold text-[#3B2F37] tracking-tight mb-4">
          Happy Birthday, Mahi!
        </h1>

        <p className="font-handwritten text-2xl sm:text-3xl text-[#8D6A7D] mb-4">
          Another year of being wonderfully, uniquely YOU.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <span className="px-3.5 py-1 rounded-full bg-[#FFDCE8]/75 border border-white/80 text-xs font-medium text-[#5C4754] shadow-2xs">
            Mahi Qt ☘️
          </span>
          <span className="px-3.5 py-1 rounded-full bg-[#E9DDFC]/75 border border-white/80 text-xs font-medium text-[#5C4754] shadow-2xs">
            precious
          </span>
          <span className="px-3.5 py-1 rounded-full bg-[#FFF3C4]/80 border border-white/80 text-xs font-medium text-[#5C4754] shadow-2xs">
            cutiepie
          </span>
        </div>
      </motion.div>

      {/* Interactive Pastel Cake */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className="relative flex flex-col items-center mt-4 mb-8 w-full max-w-[360px]"
      >
        {/* Candles aligned strictly within Top Tier width */}
        <div className="grid grid-cols-5 items-end justify-items-center w-[164px] sm:w-[200px] mb-[-4px] z-20">
          {blownCandles.map((isBlown, idx) => (
            <button
              key={idx}
              onClick={() => handleBlowCandle(idx)}
              aria-label={`Blow out candle ${idx + 1}`}
              className="relative flex flex-col items-center justify-end w-9 sm:w-10 min-h-[48px] pt-1 group cursor-pointer focus:outline-none active:scale-95 transition-transform"
            >
              {/* Flame or gentle smoke */}
              <div className="h-8 flex items-end justify-center mb-0.5">
                {!isBlown ? (
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-7 h-7 rounded-full bg-[#FDE68A]/55 blur-md" />
                    <div className="w-3 h-5 rounded-full bg-gradient-to-t from-[#F59E0B] via-[#FDE68A] to-[#FFFBEB] animate-flicker shadow-sm" />
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0.8, y: 0, scale: 0.7 }}
                    animate={{ opacity: 0, y: -22, scale: 1.5 }}
                    transition={{ duration: 1 }}
                    className="w-2.5 h-2.5 rounded-full bg-[#D1C4CC]/60 blur-[2px]"
                  />
                )}
              </div>

              {/* Tiny wick */}
              <div className="w-[2px] h-1 bg-[#7D6673] rounded-full" />

              {/* Candle body */}
              <div className="w-2.5 h-11 rounded-t-sm bg-gradient-to-b from-[#FFFDF9] via-[#FCE7F3] to-[#E9D5FF] border border-[#E2C6D7] shadow-xs group-hover:scale-105 transition-transform" />
            </button>
          ))}
        </div>

        {/* Cake Tiers */}
        <div className="relative flex flex-col items-center">
          {/* Top Tier */}
          <div className="w-[184px] sm:w-[228px] h-14 rounded-t-2xl bg-gradient-to-b from-[#FFF9F2] to-[#FCE7F3] border border-[#EAD4DF] shadow-sm relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-3.5 bg-[#FFFDF9] rounded-b-full opacity-90" />
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-[164px] sm:w-[200px] grid grid-cols-5 justify-items-center">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]/70" />
              ))}
            </div>
          </div>

          {/* Middle Tier */}
          <div className="w-[216px] sm:w-[268px] h-16 -mt-1 rounded-t-xl bg-gradient-to-b from-[#F5E6FA] to-[#E9D5FF] border border-[#DEC9F2] shadow-sm relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-3 bg-[#FAF5FF] rounded-b-full opacity-80" />
          </div>

          {/* Bottom Tier */}
          <div className="w-[248px] sm:w-[312px] h-18 -mt-1 rounded-t-xl rounded-b-2xl bg-gradient-to-b from-[#FDE8F1] to-[#F5C6DA] border border-[#E6B5C9] shadow-md relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-3 bg-[#FFF5F9] rounded-b-full opacity-80" />
          </div>

          {/* Cake Plate */}
          <div className="w-[272px] sm:w-[344px] h-3.5 rounded-full bg-gradient-to-r from-[#E6D5C3] via-[#FFFDF9] to-[#E6D5C3] border border-[#D9C3AE] shadow-md mt-0.5" />
        </div>
      </motion.div>

      {/* Hint / Celebration Status */}
      <div className="min-h-[52px] flex flex-col items-center justify-center">
        {!allBlown ? (
          <p className="text-sm text-[#7D6673]">
            Tap each candle to make a wish ({CANDLE_COUNT - blownCount} left) ✨
          </p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2"
          >
            <p className="font-handwritten text-2xl text-[#A8768C]">
              Every wish is yours today, Mahi ✨
            </p>
            <button
              onClick={handleRelight}
              className="text-xs text-[#9E7B8B] underline underline-offset-4 hover:text-[#3B2F37] cursor-pointer"
            >
              Relight candles
            </button>
          </motion.div>
        )}
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#little-book"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-10 inline-flex flex-col items-center gap-1 text-xs text-[#9E7B8B] hover:text-[#3B2F37] transition-colors"
      >
        <span>Keep exploring</span>
        <ChevronDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}
