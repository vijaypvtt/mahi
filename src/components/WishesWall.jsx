import useInView from '../hooks/useInView';

const wishes = [
  { emoji: '🎵', getText: (n) => `"Tera zikr" hamesha dil mein rahega — you're unforgettable, ${n}!` },
  { emoji: '🌬️', getText: (n) => `"Hawa banke" main aa jaun tere paas — may love always find its way to you, ${n}.` },
  { emoji: '💥', getText: () => `"Dil mera blast" ho jaaye — may every moment of your life be this electrifying! 🎶` },
  { emoji: '🏔️', getText: () => `"Jannat ve" mil jaaye tujhe — wishing you a life that feels like paradise.` },
  { emoji: '🤲', getText: (n) => `"Rabba mehar kari" — may God shower endless blessings on you, ${n}. 🌟` },
  { emoji: '💫', getText: (n) => `"Asal mein tum" hi sabse khoobsurat ho — never forget how truly special you are, ${n}! ✨` },
];

function WishCard({ emoji, text, delay }) {
  const ref = useInView();

  return (
    <div
      className="wish-card"
      ref={ref}
      style={{ transitionDelay: delay + 's' }}
    >
      <span className="wish-emoji">{emoji}</span>
      <p>{text}</p>
    </div>
  );
}

export default function WishesWall({ name }) {
  const titleRef = useInView();

  return (
    <section className="wishes-section">
      <h2 ref={titleRef}>💫 Birthday Wishes 💫</h2>
      <div className="wishes-grid">
        {wishes.map((w, i) => (
          <WishCard
            key={i}
            emoji={w.emoji}
            text={w.getText(name)}
            delay={i * 0.15}
          />
        ))}
      </div>
    </section>
  );
}
