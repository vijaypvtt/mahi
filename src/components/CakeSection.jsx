import { useState, useCallback } from 'react';
import useInView from '../hooks/useInView';

const TOTAL_CANDLES = 5;

function Candle({ onBlow }) {
  const [blown, setBlown] = useState(false);
  const [puff, setPuff] = useState(false);

  const handleClick = () => {
    if (blown) return;
    setBlown(true);
    setPuff(true);
    onBlow();
  };

  return (
    <div className="candle" onClick={handleClick}>
      <div className={`flame-wrap ${blown ? 'blown' : ''}`}>
        <div className="flame-glow" />
        <div className="flame" />
      </div>
      <div className={`smoke ${puff ? 'puff' : ''}`} />
    </div>
  );
}

export default function CakeSection({ onAllBlown }) {
  const [blownCount, setBlownCount] = useState(0);
  const [allBlown, setAllBlown] = useState(false);
  const titleRef = useInView();
  const cakeRef = useInView();

  const handleBlow = useCallback(() => {
    setBlownCount((prev) => {
      const next = prev + 1;
      if (next === TOTAL_CANDLES) {
        setTimeout(() => {
          setAllBlown(true);
          onAllBlown();
        }, 600);
      }
      return next;
    });
  }, [onAllBlown]);

  return (
    <section className="cake-section">
      <h2 ref={titleRef}>🎂 Make a Wish & Blow the Candles 🎂</h2>
      <div className="cake-container" ref={cakeRef}>
        <div className="candles-row">
          {Array.from({ length: TOTAL_CANDLES }).map((_, i) => (
            <Candle key={i} onBlow={handleBlow} />
          ))}
        </div>
        <div className="cake-top" />
        <div className="cake-mid" />
        <div className="cake-base" />
      </div>
      {!allBlown && (
        <p className="blow-hint">✨ Tap each candle to blow it out ✨</p>
      )}
      {allBlown && (
        <div className="cake-blown-msg show">🎉 Wish Granted! 🎉</div>
      )}
    </section>
  );
}
