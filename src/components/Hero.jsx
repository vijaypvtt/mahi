import { useEffect, useState } from 'react';

export default function Hero({ name }) {
  const [visible, setVisible] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [ringVisible, setRingVisible] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 300);
    const t2 = setTimeout(() => setSubtitleVisible(true), 800);
    const t3 = setTimeout(() => setRingVisible(true), 1200);
    const t4 = setTimeout(() => setHintVisible(true), 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  return (
    <section className="hero">
      <div className={`hero-name ${visible ? 'visible' : ''}`}>{name}</div>
      <div className={`hero-subtitle ${subtitleVisible ? 'visible' : ''}`}>
        🎂 Happy Birthday! 🎂
      </div>
      <div className={`hero-lyric ${subtitleVisible ? 'visible' : ''}`}
        style={{
          marginTop: '0.8rem',
          fontStyle: 'italic',
          color: 'rgba(255,215,0,.6)',
          fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'opacity 1s 1.4s, transform 1s 1.4s',
        }}
      >
        🎵 Tera zikr hai... ya teri picture hai... 🎵
      </div>
      <div className={`hero-emoji-ring ${ringVisible ? 'visible' : ''}`}>
        🎈🎁🎊🎀🎈🎁🎊🎀
      </div>
      <div className={`scroll-hint ${hintVisible ? 'visible' : ''}`}>
        ↓ Scroll down for surprises ↓
      </div>
    </section>
  );
}
