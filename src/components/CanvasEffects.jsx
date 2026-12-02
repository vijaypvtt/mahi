import { useEffect, useRef } from 'react';

// ═══════ STARS ═══════
function StarsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    const stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        a: Math.random(),
        da: (Math.random() - 0.5) * 0.02,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.a += s.da;
        if (s.a > 1 || s.a < 0) s.da *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.a})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="stars-canvas" />;
}

// ═══════ CONFETTI ═══════
function ConfettiCanvas({ trigger }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (trigger === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff6b9d', '#c44dff', '#ffd700', '#ff4081', '#7c4dff', '#00e5ff', '#ff9100', '#69f0ae'];
    const particles = [];
    const startTime = Date.now();

    for (let i = 0; i < 200; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 2,
        angle: Math.random() * 360,
        va: (Math.random() - 0.5) * 10,
      });
    }

    let animId;
    function animate() {
      if (Date.now() - startTime > 6000) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.angle += p.va;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      animId = requestAnimationFrame(animate);
    }
    animate();

    return () => cancelAnimationFrame(animId);
  }, [trigger]);

  return <canvas ref={canvasRef} id="confetti-canvas" />;
}

// ═══════ FIREWORKS ═══════
function FireworksCanvas({ trigger }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (trigger === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff6b9d', '#ffd700', '#c44dff', '#00e5ff', '#ff4081', '#69f0ae'];
    let sparks = [];
    let rounds = 0;
    const maxRounds = 6;

    function burst(cx, cy) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 80; i++) {
        const angle = (Math.PI * 2 * i) / 80;
        const speed = 2 + Math.random() * 4;
        sparks.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.01 + Math.random() * 0.015,
          color,
          r: 2 + Math.random() * 2,
        });
      }
    }

    function fireworkRound() {
      if (rounds >= maxRounds) return;
      rounds++;
      const count = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          burst(
            canvas.width * 0.2 + Math.random() * canvas.width * 0.6,
            canvas.height * 0.1 + Math.random() * canvas.height * 0.4
          );
        }, i * 300);
      }
      setTimeout(fireworkRound, 1200);
    }
    fireworkRound();

    let animId;
    function animate() {
      ctx.fillStyle = 'rgba(10,0,21,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      sparks = sparks.filter((s) => s.life > 0);
      sparks.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03;
        s.vx *= 0.99;
        s.life -= s.decay;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      if (sparks.length > 0 || rounds < maxRounds) {
        animId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    animate();

    return () => cancelAnimationFrame(animId);
  }, [trigger]);

  return <canvas ref={canvasRef} id="fireworks-canvas" />;
}

// ═══════ COMBINED ═══════
export default function CanvasEffects({ started, triggerConfetti, triggerFireworks }) {
  return (
    <>
      {started && <StarsCanvas />}
      <ConfettiCanvas trigger={triggerConfetti} />
      <FireworksCanvas trigger={triggerFireworks} />
    </>
  );
}
