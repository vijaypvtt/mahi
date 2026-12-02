import { useEffect, useRef } from 'react';
import useInView from '../hooks/useInView';

export default function Finale({ name, onVisible }) {
  const calledRef = useRef(false);

  const heartRef = useInView();
  const textRef = useInView();

  // Trigger balloon launch when finale becomes visible
  const combinedHeartRef = (node) => {
    heartRef(node);
    if (!node) return;
    const observer = new MutationObserver(() => {
      if (node.classList.contains('visible') && !calledRef.current) {
        calledRef.current = true;
        onVisible();
      }
    });
    observer.observe(node, { attributes: true, attributeFilter: ['class'] });
  };

  return (
    <section className="finale-section">
      <div className="finale-heart" ref={combinedHeartRef}>💖</div>
      <div className="finale-text" ref={textRef}>
        Here's to you, {name}! 🎵 Just like every Darshan Raval song, your story is beautiful. May every moment be magical. 💕
      </div>
    </section>
  );
}
