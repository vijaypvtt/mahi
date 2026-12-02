import { motion } from 'framer-motion';
import {
  DaisySticker,
  SmileySticker,
  ButterflyDoodle,
  RibbonBowDoodle,
  SparkleStarDoodle,
  SketchHeartDoodle,
  CloudSticker,
  BotanicalSprig,
  SwirlDoodle,
  FriendshipMugsDoodle,
  FriendshipBraceletDoodle,
} from './ScrapbookDoodles';

const SECTION_THEMES = {
  welcome: 'from-[#FFF9F2]/75 via-[#FFF0F6]/80 to-[#F3ECFF]/75',
  celebration: 'from-[#FFF5ED]/70 via-[#FFF0F6]/80 to-[#FFF9E4]/85',
  book: 'from-[#FFF9E4]/85 via-[#EDF7FF]/85 to-[#F2ECFF]/85',
  memories: 'from-[#F2ECFF]/85 via-[#FFF8F1]/85 to-[#FFF0F5]/85',
  letter: 'from-[#FFF0F5]/85 via-[#FFF6E5]/90 to-[#EAF5FF]/85',
  sky: 'from-[#EAF5FF]/85 via-[#EFEBFF]/85 to-[#EAF4FF]/85',
  finale: 'from-[#EAF4FF]/85 via-[#FCF0F7]/85 to-[#FFFDF5]/90',
};

export default function SectionBackdrop({ variant = 'welcome' }) {
  const gradientClass = SECTION_THEMES[variant] || SECTION_THEMES.welcome;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      {/* Smooth section-specific pastel wash */}
      <div className={`absolute inset-0 bg-gradient-to-b ${gradientClass}`} />

      {/* Variant-specific scrapbook textures, blobs & stickers */}
      {variant === 'welcome' && (
        <>
          <div className="absolute inset-0 scrapbook-grid-faint opacity-60" />
          <div className="absolute top-[12%] left-[8%] w-64 h-64 rounded-full bg-[#FFE3D3]/45 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute bottom-[10%] right-[10%] w-72 h-72 rounded-full bg-[#DCF0FF]/50 blur-2xl sm:blur-3xl animate-blob-reverse" />

          <motion.div
            animate={{ y: [-5, 5, -5], rotate: [-6, -2, -6] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[16%] left-[10%] sm:left-[16%] opacity-80"
          >
            <RibbonBowDoodle className="w-12 h-9 sm:w-16 sm:h-11" color="#FFDCE8" />
          </motion.div>

          <motion.div
            animate={{ y: [5, -6, 5], rotate: [4, -4, 4] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[18%] left-[9%] sm:left-[18%] opacity-80"
          >
            <SmileySticker className="w-10 h-10 sm:w-12 sm:h-12" bgColor="#FFF3C4" />
          </motion.div>

          <motion.div
            animate={{ y: [-6, 6, -6], rotate: [6, 12, 6] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[22%] right-[10%] sm:right-[17%] opacity-75"
          >
            <ButterflyDoodle className="w-11 h-11 sm:w-13 sm:h-13" wingColor="#E9DDFC" accentColor="#DCF0FF" />
          </motion.div>

          <motion.div
            animate={{ y: [4, -5, 4] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[20%] right-[11%] sm:right-[18%] opacity-85"
          >
            <DaisySticker className="w-10 h-10 sm:w-12 sm:h-12" petalColor="#FFFDF9" centerColor="#FFE17D" />
          </motion.div>
        </>
      )}

      {variant === 'celebration' && (
        <>
          <div className="absolute top-[10%] right-[12%] w-72 h-72 rounded-full bg-[#FFF3C4]/55 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute bottom-[12%] left-[10%] w-80 h-80 rounded-full bg-[#FFDCE8]/50 blur-2xl sm:blur-3xl animate-blob-reverse" />

          {/* Pastel washi tape strips */}
          <div className="hidden sm:block absolute top-10 left-12 w-24 h-6 washi-checkered-pink rotate-[-14deg] rounded-xs opacity-70" />
          <div className="hidden sm:block absolute top-12 right-14 w-24 h-6 washi-checkered-blue rotate-[12deg] rounded-xs opacity-70" />

          <motion.div
            animate={{ y: [-6, 5, -6], rotate: [-5, 5, -5] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[18%] left-[7%] sm:left-[14%] opacity-80"
          >
            <SmileySticker className="w-10 h-10 sm:w-12 sm:h-12" bgColor="#FFE3D3" />
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6], rotate: [0, 18, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[20%] right-[8%] sm:right-[15%] opacity-80"
          >
            <DaisySticker className="w-11 h-11 sm:w-14 sm:h-14" petalColor="#FFF8DC" centerColor="#FFB8D0" />
          </motion.div>

          <motion.div
            animate={{ y: [-5, 6, -5], x: [-3, 4, -3] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-[16%] left-[13%] opacity-75"
          >
            <ButterflyDoodle className="w-12 h-12" wingColor="#FFDCE8" accentColor="#FFF3C4" />
          </motion.div>

          <div className="hidden sm:block absolute bottom-[18%] right-[14%] opacity-75">
            <SwirlDoodle className="w-20 h-12 -rotate-12" stroke="#D4AF37" />
          </div>
        </>
      )}

      {variant === 'book' && (
        <>
          <div className="absolute inset-0 scrapbook-grid-faint opacity-75" />
          <div className="absolute top-[18%] left-[6%] w-72 h-72 rounded-full bg-[#DCF0FF]/55 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute bottom-[10%] right-[8%] w-80 h-80 rounded-full bg-[#E9DDFC]/55 blur-2xl sm:blur-3xl animate-blob-reverse" />

          <div className="hidden md:block absolute top-14 left-10 w-28 h-6 washi-checkered-blue -rotate-6 opacity-75" />

          <motion.div
            animate={{ y: [-5, 5, -5], rotate: [-4, 4, -4] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-16 right-[10%] opacity-80"
          >
            <SketchHeartDoodle className="w-9 h-9" color="#DCF0FF" />
          </motion.div>

          <motion.div
            animate={{ y: [4, -6, 4] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute bottom-14 left-[5%] opacity-75"
          >
            <BotanicalSprig className="w-14 h-20 -rotate-12" />
          </motion.div>

          <motion.div
            animate={{ x: [-6, 6, -6] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-12 right-[8%] opacity-75"
          >
            <CloudSticker className="w-20 h-12" fill="#FFFDF9" />
          </motion.div>
        </>
      )}

      {variant === 'memories' && (
        <>
          <div className="absolute inset-0 scrapbook-grain opacity-90" />
          <div className="absolute top-[12%] right-[10%] w-80 h-80 rounded-full bg-[#FFE3D3]/55 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute bottom-[14%] left-[8%] w-72 h-72 rounded-full bg-[#FFDCE8]/50 blur-2xl sm:blur-3xl animate-blob-reverse" />

          <div className="hidden md:block absolute top-10 right-16 w-28 h-6 washi-checkered-pink rotate-6 opacity-75" />

          <motion.div
            animate={{ y: [-5, 6, -5], rotate: [-8, 4, -8] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-16 left-[8%] opacity-80"
          >
            <DaisySticker className="w-11 h-11" petalColor="#FFFDF9" centerColor="#FFE17D" />
          </motion.div>

          <motion.div
            animate={{ y: [5, -5, 5], rotate: [4, -6, 4] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute bottom-16 right-[7%] opacity-80"
          >
            <SmileySticker className="w-11 h-11" bgColor="#FFF3C4" />
          </motion.div>

          <div className="hidden sm:block absolute bottom-14 left-[10%] opacity-70">
            <SwirlDoodle className="w-20 h-12 rotate-6" stroke="#C79CB0" />
          </div>
        </>
      )}

      {variant === 'letter' && (
        <>
          <div className="absolute inset-0 scrapbook-grid-faint opacity-55" />
          <div className="absolute top-[12%] left-[10%] w-80 h-80 rounded-full bg-[#FFF3C4]/55 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute top-[38%] right-[8%] w-72 h-72 rounded-full bg-[#FFDCE8]/50 blur-2xl sm:blur-3xl animate-blob-reverse" />
          <div className="absolute bottom-[10%] left-[16%] w-72 h-72 rounded-full bg-[#DCF0FF]/55 blur-2xl sm:blur-3xl animate-blob-slow" />

          <motion.div
            animate={{ y: [-5, 5, -5], rotate: [-4, 3, -4] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute top-20 left-[6%] opacity-85"
          >
            <FriendshipMugsDoodle className="w-16 h-14" />
          </motion.div>

          <motion.div
            animate={{ y: [4, -5, 4], rotate: [6, -3, 6] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-16 right-[7%] opacity-85"
          >
            <FriendshipBraceletDoodle className="w-22 h-11 rotate-6" />
          </motion.div>

          <motion.div
            animate={{ y: [-4, 5, -4], rotate: [-3, 3, -3] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute bottom-20 left-[7%] opacity-80"
          >
            <BotanicalSprig className="w-14 h-20 -rotate-12" />
          </motion.div>

          <motion.div
            animate={{ y: [-4, 4, -4], rotate: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute bottom-18 right-[7%] opacity-85"
          >
            <DaisySticker className="w-11 h-11" petalColor="#FFFDF9" centerColor="#FFE17D" />
          </motion.div>
        </>
      )}

      {variant === 'sky' && (
        <>
          <div className="absolute top-[12%] left-[10%] w-72 h-72 rounded-full bg-[#DCF0FF]/60 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute bottom-[10%] right-[10%] w-72 h-72 rounded-full bg-[#E9DDFC]/60 blur-2xl sm:blur-3xl animate-blob-reverse" />

          <motion.div
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-14 left-[7%] opacity-85"
          >
            <CloudSticker className="w-24 h-14" fill="#FFFDF9" />
          </motion.div>

          <motion.div
            animate={{ y: [-5, 5, -5], rotate: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-20 right-[10%] opacity-80"
          >
            <SparkleStarDoodle className="w-8 h-8" color="#FFF3C4" />
          </motion.div>

          <motion.div
            animate={{ x: [8, -8, 8] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute bottom-12 right-[6%] opacity-85"
          >
            <CloudSticker className="w-22 h-13" fill="#FFFDF9" />
          </motion.div>
        </>
      )}

      {variant === 'finale' && (
        <>
          <div className="absolute inset-0 scrapbook-grain opacity-75" />
          <div className="absolute top-[15%] left-[18%] w-64 h-64 rounded-full bg-[#FFDCE8]/45 blur-2xl sm:blur-3xl animate-blob-slow" />
          <div className="absolute bottom-[15%] right-[18%] w-64 h-64 rounded-full bg-[#FFF3C4]/55 blur-2xl sm:blur-3xl animate-blob-reverse" />

          <motion.div
            animate={{ y: [-5, 5, -5], rotate: [-6, 4, -6] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-16 left-[12%] opacity-85"
          >
            <RibbonBowDoodle className="w-14 h-10" color="#FFDCE8" />
          </motion.div>

          <motion.div
            animate={{ y: [5, -5, 5], rotate: [4, -6, 4] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute top-20 right-[12%] opacity-85"
          >
            <ButterflyDoodle className="w-12 h-12" wingColor="#DCF0FF" accentColor="#E9DDFC" />
          </motion.div>

          <motion.div
            animate={{ y: [-4, 6, -4] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-16 left-[15%] opacity-85"
          >
            <DaisySticker className="w-11 h-11" petalColor="#FFFDF9" centerColor="#FFE17D" />
          </motion.div>

          <motion.div
            animate={{ y: [4, -5, 4], rotate: [-6, 6, -6] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-16 right-[15%] opacity-85"
          >
            <SmileySticker className="w-11 h-11" bgColor="#FFF3C4" />
          </motion.div>
        </>
      )}
    </div>
  );
}
