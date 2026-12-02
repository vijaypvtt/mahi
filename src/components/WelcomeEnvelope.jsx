import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import SectionBackdrop from './SectionBackdrop';

export default function WelcomeEnvelope({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    soundEngine.playEnvelopeOpen();
    soundEngine.startMusic();
    setTimeout(() => {
      onOpen();
    }, 1100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7 }}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-5 sm:px-6 py-12 text-center z-10"
    >
      <SectionBackdrop variant="welcome" />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="mb-8 flex flex-col items-center gap-2"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#9E7B8B] font-medium">
          A Little Universe Called Mahi
        </p>
        <p className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/75 border border-[#E6D5C3]/80 text-xs sm:text-sm font-medium text-[#7A5B6B] shadow-2xs">
          <span>Mahi Qt ☘️</span>
          <span className="text-[#C9A86A]">•</span>
          <span>precious</span>
          <span className="text-[#C9A86A]">•</span>
          <span>cutiepie</span>
        </p>
      </motion.div>

      {/* Animated Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: 'easeOut' }}
        onClick={handleOpen}
        className="relative w-72 h-48 sm:w-80 sm:h-52 cursor-pointer group mb-10"
      >
        {/* Soft aura glow */}
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#F9D5E5]/60 via-[#EDE9FE]/50 to-[#FEF3C7]/60 blur-2xl group-hover:blur-3xl transition-all duration-500" />

        {/* Envelope back */}
        <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#FFF9F2] to-[#F7ECE1] border border-[#E6D5C3] shadow-[0_20px_50px_rgba(91,68,82,0.12)] overflow-hidden">
          {/* Peeking letter inside */}
          <motion.div
            animate={isOpening ? { y: -62, opacity: 1 } : { y: 8, opacity: 0.9 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="absolute inset-x-4 top-4 h-36 rounded-xl bg-white border border-[#EFE4D8] shadow-sm flex flex-col items-center justify-center px-4"
          >
            <Sparkles className="w-4 h-4 text-[#C9A86A] mb-1.5" />
            <p className="font-handwritten text-xl text-[#5C4754]">For Mahi ✨</p>
          </motion.div>

          {/* Left & Right envelope folds */}
          <div
            className="absolute inset-0 bg-[#FAF0E6]/95"
            style={{ clipPath: 'polygon(0 0, 52% 52%, 0 100%)' }}
          />
          <div
            className="absolute inset-0 bg-[#F3E5D8]/95"
            style={{ clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)' }}
          />
          {/* Bottom fold */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#F5E6DC] to-[#FBF3EC] border-t border-[#E6D5C3]"
            style={{ clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)' }}
          />
        </div>

        {/* Top Flap */}
        <motion.div
          animate={isOpening ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 20 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            transformOrigin: 'top center',
            clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
          }}
          className="absolute inset-x-0 top-0 h-full rounded-t-2xl bg-gradient-to-b from-[#FCE7F3] to-[#F6DCE8] border-t border-[#E6D5C3] shadow-sm"
        />

        {/* Wax Seal */}
        <motion.div
          animate={
            isOpening
              ? { scale: 0, opacity: 0 }
              : { scale: [1, 1.06, 1], opacity: 1 }
          }
          transition={
            isOpening
              ? { duration: 0.25 }
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-gradient-to-br from-[#D9A7B0] to-[#B77B89] border-2 border-[#FFF8F0]/80 shadow-md flex items-center justify-center"
        >
          <Heart className="w-5 h-5 text-[#FFFDF9] fill-[#FFFDF9]/90" />
        </motion.div>
      </motion.div>

      {/* Copy & CTA */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#3B2F37] font-medium max-w-lg leading-snug mb-8"
      >
        Hey Mahi, I made a little something for you.
      </motion.h1>

      <motion.button
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleOpen}
        disabled={isOpening}
        className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E8A5C0] via-[#D8B4FE] to-[#D4AF37]/80 text-[#3B2F37] font-medium text-sm sm:text-base shadow-[0_10px_30px_rgba(216,180,254,0.35)] hover:shadow-[0_14px_34px_rgba(232,165,192,0.45)] transition-all cursor-pointer border border-white/60"
      >
        {isOpening ? 'Opening your universe...' : 'Open your little surprise'}
      </motion.button>
    </motion.div>
  );
}
