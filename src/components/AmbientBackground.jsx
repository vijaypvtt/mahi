import { useEffect, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  DaisySticker,
  SmileySticker,
  ButterflyDoodle,
  RibbonBowDoodle,
  SparkleStarDoodle,
  SketchHeartDoodle,
  CloudSticker,
} from './ScrapbookDoodles';

export default function AmbientBackground() {
  // Smooth pointer tracking for subtle interactive parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  const layer1X = useTransform(smoothX, [-1, 1], [-18, 18]);
  const layer1Y = useTransform(smoothY, [-1, 1], [-14, 14]);
  const layer2X = useTransform(smoothX, [-1, 1], [14, -14]);
  const layer2Y = useTransform(smoothY, [-1, 1], [12, -12]);
  const layer3X = useTransform(smoothX, [-1, 1], [-9, 9]);
  const layer3Y = useTransform(smoothY, [-1, 1], [9, -9]);

  useEffect(() => {
    // Only enable pointer parallax on devices with a fine pointer (skip Android touch drags)
    if (typeof window === 'undefined' || !window.matchMedia?.('(pointer: fine)').matches) {
      return;
    }
    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mouseX, mouseY]);

  const twinklingStars = useMemo(
    () => [
      { id: 1, x: 8, y: 14, delay: 0, dur: 4.2, size: 'w-4 h-4', color: '#FDE68A' },
      { id: 2, x: 91, y: 18, delay: 1.1, dur: 5.0, size: 'w-5 h-5', color: '#FFDCE8' },
      { id: 3, x: 16, y: 52, delay: 0.7, dur: 4.6, size: 'w-3.5 h-3.5', color: '#DCF0FF' },
      { id: 4, x: 87, y: 56, delay: 2.0, dur: 4.8, size: 'w-4 h-4', color: '#FFF3C4' },
      { id: 5, x: 11, y: 84, delay: 1.4, dur: 5.2, size: 'w-5 h-5', color: '#E9DDFC' },
      { id: 6, x: 93, y: 82, delay: 0.4, dur: 4.4, size: 'w-4 h-4', color: '#FFE3D3' },
      { id: 7, x: 52, y: 9, delay: 1.8, dur: 5.5, size: 'w-3.5 h-3.5', color: '#FDE68A' },
    ],
    []
  );

  const subtleDrifters = useMemo(
    () => [
      { id: 'd1', x: 19, y: 24, delay: 0.4, dur: 11, type: 'sparkle' },
      { id: 'd2', x: 80, y: 31, delay: 2.2, dur: 12, type: 'heart' },
      { id: 'd3', x: 24, y: 74, delay: 1.5, dur: 13, type: 'sparkle' },
      { id: 'd4', x: 77, y: 72, delay: 3.1, dur: 10, type: 'heart' },
    ],
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Moving soft pastel base wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFFBF4] via-[#FFF0F6] to-[#EEF6FF] animate-gradient-slow opacity-90" />

      {/* Subtle Pinterest paper grain & faint dot texture */}
      <div className="absolute inset-0 scrapbook-grain opacity-85" />

      {/* Soft organic floating pastel blobs (lighter blur budget on mobile Android GPUs) */}
      <div className="absolute -top-28 -left-24 w-[24rem] sm:w-[28rem] h-[24rem] sm:h-[28rem] bg-[#FFDCE8]/45 blur-2xl sm:blur-3xl animate-blob-slow" />
      <div className="absolute top-[16%] -right-28 w-[24rem] sm:w-[30rem] h-[24rem] sm:h-[30rem] bg-[#E9DDFC]/50 blur-2xl sm:blur-3xl animate-blob-reverse" />
      <div className="hidden sm:block absolute top-[48%] -left-24 w-[26rem] h-[26rem] bg-[#FFF3C4]/45 blur-3xl animate-blob-slow" />
      <div className="hidden sm:block absolute top-[62%] right-[6%] w-[24rem] h-[24rem] bg-[#DCF0FF]/50 blur-3xl animate-blob-reverse" />
      <div className="absolute -bottom-28 left-[22%] sm:left-[28%] w-[24rem] sm:w-[28rem] h-[24rem] sm:h-[28rem] bg-[#FFE3D3]/50 blur-2xl sm:blur-3xl animate-blob-slow" />

      {/* Mouse-reactive layer 1: Edge scrapbook stickers */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute inset-0"
      >
        {/* Top-left Daisy sticker */}
        <motion.div
          animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[11%] left-[4%] sm:left-[6%] opacity-80"
        >
          <DaisySticker className="w-10 h-10 sm:w-12 sm:h-12" petalColor="#FFFDF9" centerColor="#FFE58F" />
        </motion.div>

        {/* Top-right Ribbon bow doodle */}
        <motion.div
          animate={{ y: [5, -6, 5], rotate: [6, -3, 6] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block absolute top-[15%] right-[6%] opacity-75"
        >
          <RibbonBowDoodle className="w-14 h-10" color="#FFDCE8" />
        </motion.div>

        {/* Mid-left Pastel Butterfly */}
        <motion.div
          animate={{ y: [-8, 8, -8], x: [-4, 5, -4], rotate: [-6, 6, -6] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute top-[44%] left-[4.5%] opacity-75"
        >
          <ButterflyDoodle className="w-12 h-12" wingColor="#E9DDFC" accentColor="#DCF0FF" />
        </motion.div>

        {/* Bottom-right Smiley sticker */}
        <motion.div
          animate={{ y: [6, -6, 6], rotate: [-8, 6, -8] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-[14%] right-[5.5%] opacity-80"
        >
          <SmileySticker className="w-11 h-11" bgColor="#FFF3C4" />
        </motion.div>
      </motion.div>

      {/* Mouse-reactive layer 2: Soft clouds & secondary stickers */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute inset-0"
      >
        <motion.div
          animate={{ x: [-8, 8, -8] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-[28%] right-[4%] opacity-70"
        >
          <CloudSticker className="w-20 h-12" fill="#FFFDF9" />
        </motion.div>

        <motion.div
          animate={{ y: [-5, 7, -5], rotate: [5, -5, 5] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-[22%] left-[5%] opacity-75"
        >
          <DaisySticker className="w-9 h-9" petalColor="#E9DDFC" centerColor="#FFE17D" />
        </motion.div>
      </motion.div>

      {/* Mouse-reactive layer 3: Twinkling stars & gentle drifting doodles */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        className="absolute inset-0"
      >
        {twinklingStars.map((star) => (
          <motion.div
            key={star.id}
            animate={{
              opacity: [0.35, 0.9, 0.35],
              scale: [0.88, 1.12, 0.88],
              rotate: [0, 12, 0],
            }}
            transition={{
              duration: star.dur,
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut',
            }}
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
            className="absolute"
          >
            <SparkleStarDoodle className={star.size} color={star.color} />
          </motion.div>
        ))}

        {/* Occasional gentle floating hearts & sparkles */}
        {subtleDrifters.map((item) => (
          <motion.div
            key={item.id}
            animate={{
              opacity: [0, 0.65, 0],
              y: [16, -34, -56],
              rotate: item.type === 'heart' ? [-8, 10, -4] : [0, 25, 0],
            }}
            transition={{
              duration: item.dur,
              repeat: Infinity,
              delay: item.delay,
              ease: 'easeInOut',
            }}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            className="hidden sm:block absolute"
          >
            {item.type === 'heart' ? (
              <SketchHeartDoodle className="w-6 h-6" color="#F9B4C8" />
            ) : (
              <SparkleStarDoodle className="w-4 h-4" color="#FFE58F" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
