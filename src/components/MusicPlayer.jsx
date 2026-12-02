import { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);

  useEffect(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const gain = ctx.createGain();
      gain.gain.value = 0.12;
      gain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      gainRef.current = gain;

      // "Tera Zikr" inspired melody (approximation)
      const notes = [
        [329.63, 0.4], [349.23, 0.4], [392.00, 0.6], [349.23, 0.3], [329.63, 0.5],
        [293.66, 0.4], [329.63, 0.4], [349.23, 0.8],
        [349.23, 0.4], [392.00, 0.4], [440.00, 0.6], [392.00, 0.3], [349.23, 0.5],
        [329.63, 0.4], [293.66, 0.4], [329.63, 0.8],
        [440.00, 0.4], [493.88, 0.4], [523.25, 0.6], [493.88, 0.3], [440.00, 0.5],
        [392.00, 0.4], [349.23, 0.4], [392.00, 0.8],
        [392.00, 0.4], [349.23, 0.4], [329.63, 0.6], [293.66, 0.3], [329.63, 0.9],
      ];

      let time = ctx.currentTime + 0.5;
      function playMelody() {
        notes.forEach(([freq, dur]) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          noteGain.gain.setValueAtTime(0, time);
          noteGain.gain.linearRampToValueAtTime(0.3, time + 0.05);
          noteGain.gain.exponentialRampToValueAtTime(0.001, time + dur);
          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(time);
          osc.stop(time + dur + 0.05);
          time += dur;
        });
      }
      playMelody();
      time += 1;
      playMelody();
      setPlaying(true);
    } catch (e) {
      // Audio not supported
    }
  }, []);

  const toggle = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (playing) {
      ctx.suspend();
      setPlaying(false);
    } else {
      ctx.resume();
      setPlaying(true);
    }
  };

  return (
    <button id="music-toggle" className="show" onClick={toggle}>
      {playing ? '🎵' : '🔇'}
    </button>
  );
}
