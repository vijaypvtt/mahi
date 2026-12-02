import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import AudioControls from './components/AudioControls';
import WelcomeEnvelope from './components/WelcomeEnvelope';
import BirthdayCelebration from './components/BirthdayCelebration';
import LittleBook from './components/LittleBook';
import MemoriesScrapbook from './components/MemoriesScrapbook';
import LetterForYou from './components/LetterForYou';
import SkyFullOfWishes from './components/SkyFullOfWishes';
import FinalSurprise from './components/FinalSurprise';
import { soundEngine } from './utils/sound';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [universeKey, setUniverseKey] = useState(0);
  const [musicOn, setMusicOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(true);

  const handleToggleMusic = () => {
    const next = soundEngine.toggleMusic();
    setMusicOn(next);
  };

  const handleToggleSfx = () => {
    const next = soundEngine.toggleSfx();
    setSfxOn(next);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setOpened(false);
      setUniverseKey((k) => k + 1);
    }, 350);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-[#FFFBF4] text-[#3B2F37] overflow-x-clip">
        <AmbientBackground />

        <AudioControls
          musicOn={musicOn}
          sfxOn={sfxOn}
          onToggleMusic={handleToggleMusic}
          onToggleSfx={handleToggleSfx}
        />

        <AnimatePresence mode="wait">
          {!opened ? (
            <WelcomeEnvelope
              key={`envelope-${universeKey}`}
              onOpen={() => setOpened(true)}
            />
          ) : (
            <motion.main
              key={`universe-${universeKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9 }}
              className="relative z-10"
            >
              <BirthdayCelebration />
              <LittleBook />
              <MemoriesScrapbook />
              <LetterForYou />
              <SkyFullOfWishes />
              <FinalSurprise onReplay={handleReplay} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
