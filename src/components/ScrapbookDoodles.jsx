// Hand-drawn Pinterest-inspired scrapbook doodles & stickers

export function DaisySticker({ className = 'w-12 h-12', petalColor = '#FFFDF9', centerColor = '#FFE17D' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-[0_4px_10px_rgba(91,68,82,0.12)]`}>
      {/* Soft white sticker outline */}
      <g stroke="#FFFDF9" strokeWidth="6" strokeLinejoin="round" fill="none">
        <ellipse cx="32" cy="14" rx="7" ry="11" />
        <ellipse cx="32" cy="50" rx="7" ry="11" />
        <ellipse cx="14" cy="32" rx="11" ry="7" />
        <ellipse cx="50" cy="32" rx="11" ry="7" />
        <ellipse cx="19" cy="19" rx="8" ry="8" />
        <ellipse cx="45" cy="19" rx="8" ry="8" />
        <ellipse cx="19" cy="45" rx="8" ry="8" />
        <ellipse cx="45" cy="45" rx="8" ry="8" />
      </g>
      <g fill={petalColor} stroke="#D8C2CE" strokeWidth="1.2">
        <ellipse cx="32" cy="14" rx="6.5" ry="10.5" />
        <ellipse cx="32" cy="50" rx="6.5" ry="10.5" />
        <ellipse cx="14" cy="32" rx="10.5" ry="6.5" />
        <ellipse cx="50" cy="32" rx="10.5" ry="6.5" />
        <ellipse cx="20" cy="20" rx="7.5" ry="7.5" />
        <ellipse cx="44" cy="20" rx="7.5" ry="7.5" />
        <ellipse cx="20" cy="44" rx="7.5" ry="7.5" />
        <ellipse cx="44" cy="44" rx="7.5" ry="7.5" />
      </g>
      <circle cx="32" cy="32" r="8.5" fill={centerColor} stroke="#D9B45A" strokeWidth="1.2" />
      <circle cx="29.5" cy="30" r="1.2" fill="#FFFDF9" opacity="0.7" />
    </svg>
  );
}

export function SmileySticker({ className = 'w-11 h-11', bgColor = '#FFF0B8' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-[0_5px_12px_rgba(91,68,82,0.12)]`}>
      {/* Die-cut sticker border */}
      <circle cx="32" cy="32" r="27" fill="#FFFDF9" />
      <circle cx="32" cy="32" r="23" fill={bgColor} stroke="#7A5C6B" strokeWidth="1.8" />
      {/* Rosy cheeks */}
      <ellipse cx="20.5" cy="35" rx="3.2" ry="2" fill="#F9B4C8" opacity="0.85" />
      <ellipse cx="43.5" cy="35" rx="3.2" ry="2" fill="#F9B4C8" opacity="0.85" />
      {/* Cute eyes */}
      <ellipse cx="24" cy="27.5" rx="2" ry="3" fill="#5D4452" />
      <ellipse cx="40" cy="27.5" rx="2" ry="3" fill="#5D4452" />
      {/* Gentle smile */}
      <path
        d="M23 36.5C25.8 41.2 38.2 41.2 41 36.5"
        fill="none"
        stroke="#5D4452"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ButterflyDoodle({ className = 'w-12 h-12', wingColor = '#E6D6FF', accentColor = '#CDE8FF' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-[0_4px_10px_rgba(91,68,82,0.1)]`}>
      {/* Upper wings */}
      <path
        d="M31 30C22 14 8 15 11 28C13 35 23 35 31 32Z"
        fill={wingColor}
        stroke="#8B7296"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M33 30C42 14 56 15 53 28C51 35 41 35 33 32Z"
        fill={wingColor}
        stroke="#8B7296"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Lower wings */}
      <path
        d="M31 33C22 36 14 44 19 50C24 54 30 45 31 35Z"
        fill={accentColor}
        stroke="#8B7296"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M33 33C42 36 50 44 45 50C40 54 34 45 33 35Z"
        fill={accentColor}
        stroke="#8B7296"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Wing dots */}
      <circle cx="19" cy="24" r="2.2" fill="#FFFDF9" opacity="0.85" />
      <circle cx="45" cy="24" r="2.2" fill="#FFFDF9" opacity="0.85" />
      {/* Body & antennae */}
      <path d="M32 23V44" stroke="#6E5768" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 23C29 17 26 15 24 16" fill="none" stroke="#6E5768" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M33 23C35 17 38 15 40 16" fill="none" stroke="#6E5768" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function RibbonBowDoodle({ className = 'w-14 h-10', color = '#FBCFE8' }) {
  return (
    <svg viewBox="0 0 80 54" className={`${className} drop-shadow-[0_4px_8px_rgba(91,68,82,0.1)]`}>
      {/* Tails */}
      <path
        d="M37 26C31 34 25 42 19 47C24 46 28 48 31 44C34 39 37 32 39 27"
        fill={color}
        stroke="#A47488"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M43 26C49 34 55 42 61 47C56 46 52 48 49 44C46 39 43 32 41 27"
        fill={color}
        stroke="#A47488"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Loops */}
      <path
        d="M38 23C24 10 10 14 14 26C17 34 31 29 38 25Z"
        fill={color}
        stroke="#A47488"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M42 23C56 10 70 14 66 26C63 34 49 29 42 25Z"
        fill={color}
        stroke="#A47488"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Center knot */}
      <ellipse cx="40" cy="24" rx="5.5" ry="5" fill="#FCE7F3" stroke="#A47488" strokeWidth="1.5" />
    </svg>
  );
}

export function SparkleStarDoodle({ className = 'w-8 h-8', color = '#FDE68A' }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <path
        d="M20 3C21.6 13.4 26.6 18.4 37 20C26.6 21.6 21.6 26.6 20 37C18.4 26.6 13.4 21.6 3 20C13.4 18.4 18.4 13.4 20 3Z"
        fill={color}
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SketchHeartDoodle({ className = 'w-8 h-8', color = '#F9A8D4' }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <path
        d="M20 33C11 26.5 6 21 6 14.5C6 10.2 9.4 7 13.5 7C16.2 7 18.6 8.5 20 10.8C21.4 8.5 23.8 7 26.5 7C30.6 7 34 10.2 34 14.5C34 21 29 26.5 20 33Z"
        fill={color}
        fillOpacity="0.45"
        stroke="#B77B89"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudSticker({ className = 'w-20 h-12', fill = '#FFFDF9' }) {
  return (
    <svg viewBox="0 0 96 56" className={`${className} drop-shadow-[0_6px_14px_rgba(91,68,82,0.08)]`}>
      <path
        d="M24 46H74C82.5 46 88 40 88 32.5C88 25.5 82.8 20 75.8 19.5C73.5 11.2 66 5.5 56.8 5.5C47.5 5.5 39.8 11.5 37.6 19.8C35.8 19 33.8 18.6 31.6 18.6C23.5 18.6 17 24.8 17 32.6C17 33.4 17.1 34.2 17.2 35C12.4 36.2 9 40.3 9 45C9 45.6 15.5 46 24 46Z"
        fill={fill}
        stroke="#DCE6F2"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BotanicalSprig({ className = 'w-14 h-20' }) {
  return (
    <svg viewBox="0 0 60 90" className={className}>
      <path
        d="M30 82C29 62 31 38 30 14"
        fill="none"
        stroke="#A48A99"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M30 62C20 58 14 50 14 44C21 45 27 52 30 60" fill="#E9DDFC" fillOpacity="0.6" stroke="#A48A99" strokeWidth="1.2" />
      <path d="M30 48C40 44 46 36 46 30C39 31 33 38 30 46" fill="#FCE7F3" fillOpacity="0.7" stroke="#A48A99" strokeWidth="1.2" />
      <path d="M30 34C21 30 17 23 18 18C24 20 28 26 30 32" fill="#FFF3C4" fillOpacity="0.75" stroke="#A48A99" strokeWidth="1.2" />
      <circle cx="30" cy="12" r="4.5" fill="#FDE68A" stroke="#A48A99" strokeWidth="1.2" />
    </svg>
  );
}

export function SwirlDoodle({ className = 'w-16 h-10', stroke = '#C9A86A' }) {
  return (
    <svg viewBox="0 0 90 44" className={className}>
      <path
        d="M6 26C16 12 26 34 38 22C48 12 50 32 62 24C71 18 76 14 84 18"
        fill="none"
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
    </svg>
  );
}

export function FriendshipMugsDoodle({ className = 'w-16 h-14' }) {
  return (
    <svg viewBox="0 0 80 68" className={`${className} drop-shadow-[0_5px_12px_rgba(91,68,82,0.12)]`}>
      {/* Left blush mug */}
      <g transform="rotate(-8 26 42)">
        <path d="M14 34C9 34 7 45 14 45" fill="none" stroke="#8C6B7E" strokeWidth="2" strokeLinecap="round" />
        <rect x="14" y="28" width="22" height="24" rx="5" fill="#FFDCE8" stroke="#8C6B7E" strokeWidth="1.8" />
        <path d="M21 39C21 37 23.5 36.5 25 38.2C26.5 36.5 29 37 29 39C29 41.5 25 44 25 44C25 44 21 41.5 21 39Z" fill="#FFFDF9" />
      </g>
      {/* Right baby-blue mug */}
      <g transform="rotate(8 54 42)">
        <path d="M64 34C69 34 71 45 64 45" fill="none" stroke="#6E7B91" strokeWidth="2" strokeLinecap="round" />
        <rect x="42" y="28" width="22" height="24" rx="5" fill="#DCF0FF" stroke="#6E7B91" strokeWidth="1.8" />
        <circle cx="53" cy="40" r="4" fill="#FFF3C4" stroke="#6E7B91" strokeWidth="1.2" />
      </g>
      {/* Little shared sparkle & steam */}
      <path d="M39 10L41 15L46 17L41 19L39 24L37 19L32 17L37 15Z" fill="#FFE17D" stroke="#D4AF37" strokeWidth="1" />
      <path d="M25 22C24 18 27 16 26 12" fill="none" stroke="#B79BA8" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M53 22C54 18 51 16 52 12" fill="none" stroke="#9BB2C9" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function FriendshipBraceletDoodle({ className = 'w-20 h-10' }) {
  return (
    <svg viewBox="0 0 110 48" className={`${className} drop-shadow-[0_4px_10px_rgba(91,68,82,0.1)]`}>
      <path d="M8 28C32 16 78 16 102 28" fill="none" stroke="#C9A86A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="22" r="5" fill="#FFDCE8" stroke="#A47488" strokeWidth="1.3" />
      <circle cx="38" cy="19.5" r="5" fill="#FFF3C4" stroke="#C9A86A" strokeWidth="1.3" />
      <circle cx="55" cy="18.5" r="6" fill="#E9DDFC" stroke="#8B7296" strokeWidth="1.3" />
      <circle cx="72" cy="19.5" r="5" fill="#DCF0FF" stroke="#6E7B91" strokeWidth="1.3" />
      <circle cx="86" cy="22" r="5" fill="#FFE3D3" stroke="#B7856E" strokeWidth="1.3" />
      <path d="M55 15.5L56.5 18L59 18.5L56.5 19.5L55 22L53.5 19.5L51 18.5L53.5 18Z" fill="#FFFDF9" />
    </svg>
  );
}
