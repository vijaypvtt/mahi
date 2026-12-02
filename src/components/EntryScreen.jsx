import { useState, useEffect, useRef } from 'react';

export default function EntryScreen({ onStart }) {
  const [nameValue, setNameValue] = useState('Mahi');
  const [hiding, setHiding] = useState(false);
  const screenRef = useRef(null);

  // Entry sparkles
  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const sparkles = [];
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('div');
      s.className = 'entry-sparkle';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = 60 + Math.random() * 40 + '%';
      s.style.animationDelay = Math.random() * 4 + 's';
      s.style.animationDuration = 3 + Math.random() * 3 + 's';
      const size = 2 + Math.random() * 4 + 'px';
      s.style.width = size;
      s.style.height = size;
      screen.appendChild(s);
      sparkles.push(s);
    }
    return () => sparkles.forEach((s) => s.remove());
  }, []);

  const handleGo = () => {
    setHiding(true);
    setTimeout(() => onStart(nameValue.trim()), 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleGo();
  };

  return (
    <div
      ref={screenRef}
      id="entry-screen"
      className={hiding ? 'hide' : ''}
    >
      <h2>✨ Someone Special Has a Birthday ✨</h2>
      <p style={{
        color: 'rgba(255,255,255,.45)',
        fontStyle: 'italic',
        fontSize: '0.9rem',
        marginBottom: '1rem',
        maxWidth: '320px',
        textAlign: 'center',
        lineHeight: 1.6,
      }}>
        🎵 "Hawa banke, main toh aa gayi..." 🎵
      </p>
      <input
        type="text"
        id="name-input"
        placeholder="Enter her name..."
        autoComplete="off"
        value={nameValue}
        onChange={(e) => setNameValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button id="go-btn" onClick={handleGo}>
        🎉 Celebrate!
      </button>
    </div>
  );
}
