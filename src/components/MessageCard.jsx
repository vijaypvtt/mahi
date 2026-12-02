import { useEffect, useRef, useState } from 'react';
import useInView from '../hooks/useInView';

export default function MessageCard({ name }) {
  const cardRef = useInView({ threshold: 0.2 });
  const [typedHTML, setTypedHTML] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const startedRef = useRef(false);
  const containerRef = useRef(null);

  const message = `Today is all about you, ${name}! 🎉\n\nJust like Darshan Raval sings — "Asal mein tum nazar aao toh duniya chhod doon main" — that's the kind of magic you carry wherever you go. ✨\n\nYour smile is like a Darshan Raval melody — once it starts, everyone falls in love. Your heart is pure gold, your laughter is the sweetest song, and your vibe? Absolute "Dil Mera Blast"! 💥🎵\n\nMay this birthday be your "Jannat Ve" — filled with all the love, happiness, and dreams coming true. And may every chapter of your life be more beautiful than the last. 🌟\n\n"Rabba mehar kari" — may God bless you endlessly, ${name}! Happy Birthday, superstar! 💖`;

  // Combined ref callback
  const setRefs = (node) => {
    containerRef.current = node;
    cardRef(node);
  };

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const node = containerRef.current;
      if (node && node.classList.contains('visible') && !startedRef.current) {
        startedRef.current = true;
        let i = 0;
        let result = '';
        const type = () => {
          if (i < message.length) {
            const char = message[i];
            result += char === '\n' ? '<br/>' : char;
            setTypedHTML(result);
            i++;
            setTimeout(type, 25 + Math.random() * 25);
          } else {
            setTimeout(() => setShowCursor(false), 2000);
          }
        };
        type();
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current, { attributes: true, attributeFilter: ['class'] });
      // Check if already visible
      if (containerRef.current.classList.contains('visible') && !startedRef.current) {
        startedRef.current = true;
        let i = 0;
        let result = '';
        const type = () => {
          if (i < message.length) {
            const char = message[i];
            result += char === '\n' ? '<br/>' : char;
            setTypedHTML(result);
            i++;
            setTimeout(type, 25 + Math.random() * 25);
          } else {
            setTimeout(() => setShowCursor(false), 2000);
          }
        };
        type();
      }
    }

    return () => observer.disconnect();
  }, [message]);

  return (
    <section className="message-section">
      <div className="message-card" ref={setRefs}>
        <div className="quote-mark">❝</div>
        <div className="typewriter">
          <span dangerouslySetInnerHTML={{ __html: typedHTML }} />
          {showCursor && <span className="cursor" />}
        </div>
      </div>
    </section>
  );
}
