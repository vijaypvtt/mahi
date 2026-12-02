import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import SectionBackdrop from './SectionBackdrop';

export default function FinalSurprise({ onReplay }) {
  const handleReplay = () => {
    soundEngine.playEnvelopeOpen();
    onReplay();
  };

  return (
    <section id="finale" className="relative py-28 px-6 text-center z-10">
      <SectionBackdrop variant="finale" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="max-w-2xl mx-auto rounded-3xl bg-white/75 backdrop-blur-md border border-[#E6D5C3] p-10 sm:p-14 shadow-[0_20px_60px_rgba(91,68,82,0.08)]"
      >
        {/* Gentle glowing emblem */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], rotate: [0, 6, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#FCE7F3] via-[#EDE9FE] to-[#FEF3C7] border border-[#E2C6D7] flex items-center justify-center shadow-sm"
        >
          <Sparkles className="w-6 h-6 text-[#C9A86A]" />
        </motion.div>

        <p className="font-serif-display text-2xl sm:text-4xl text-[#3B2F37] leading-relaxed mb-4">
          Some people are gifts in themselves.
        </p>
        <p className="font-serif-display text-xl sm:text-3xl text-[#6B5B65] leading-relaxed mb-6">
          And today, I just wanted to celebrate you.
        </p>
        <p className="font-handwritten text-4xl sm:text-5xl text-[#A8768C] mb-10">
          Happy Birthday, Mahi!
        </p>

        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleReplay}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FCE7F3] via-[#EDE9FE] to-[#FEF3C7] border border-[#E2C6D7] text-sm font-medium text-[#3B2F37] shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#C9A86A]" />
          Replay this little universe
        </motion.button>
      </motion.div>

      <p className="mt-10 text-xs text-[#9E7B8B]/90 tracking-wide">
        Mahi Qt ☘️ • precious • cutiepie
      </p>
    </section>
  );
}
