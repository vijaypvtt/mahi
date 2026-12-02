import { FOLDER_MEMORIES } from './folderPhotos';

export const DEFAULT_BOOK_CARDS = [
  {
    id: 'appreciate',
    title: 'Things I appreciate about you.',
    subtitle: 'Card 01',
    accent: 'from-[#FCE7F3] to-[#F9D5E5]',
    message:
      'I appreciate the way you listen without rushing, the quiet warmth you bring into a room, and how you always make people around you feel genuinely seen and comfortable.',
  },
  {
    id: 'special',
    title: 'Things that make you special.',
    subtitle: 'Card 02',
    accent: 'from-[#EDE9FE] to-[#DDD6FE]',
    message:
      'Your laughter, your honesty, and the way you care deeply about the little things. You have a softness and strength that rarely exist together so effortlessly.',
  },
  {
    id: 'unnoticed',
    title: "Little things you probably don't notice about yourself.",
    subtitle: 'Card 03',
    accent: 'from-[#FEF3C7] to-[#FDE68A]',
    message:
      'How your eyes light up when you talk about something you love, how thoughtful your small check-ins are, and how your presence alone makes an ordinary day feel lighter.',
  },
  {
    id: 'happiness',
    title: 'Reasons you deserve happiness.',
    subtitle: 'Card 04',
    accent: 'from-[#FCE7F3] to-[#EDE9FE]',
    message:
      'Because you give so much kindness without keeping score, because you keep going even on quiet, heavy days, and because simply being you makes the world gentler.',
  },
  {
    id: 'never-change',
    title: 'Things I hope never change about you.',
    subtitle: 'Card 05',
    accent: 'from-[#FAF5EF] to-[#F3E8FF]',
    message:
      'Your genuine heart, your playful sense of humour, your curiosity for little joys, and the way you stay true to yourself no matter what.',
  },
];

export const DEFAULT_MEMORIES =
  FOLDER_MEMORIES.length > 0
    ? FOLDER_MEMORIES
    : [
        {
          id: 'mem-1',
          caption: 'A golden afternoon worth keeping',
          date: 'Spring Memories',
          note: 'Some moments feel ordinary while they happen, then turn into your favourite ones later.',
          image: '',
          palette: ['#F9D5E5', '#EDE9FE'],
          rotation: -2.5,
        },
      ];

export const PREVIOUS_DEFAULT_LETTER = `Dear Mahi,

I don't know if birthdays have always been your favourite thing, but I hope this little surprise gives you at least one reason to smile today.

I just want you to know that you are appreciated, more than you probably realise.

You don't always have to be happy, you don't always have to have everything figured out, and you certainly don't have to be anything other than yourself.

I hope this year brings you peace, unexpected happiness, beautiful experiences and people who make life feel a little lighter.

And whenever life gets a little difficult, I hope you remember that you matter, your feelings matter, and you deserve all the good things life has to offer.

Stay the way you are, Mahi.

Happy Birthday!`;

export const DEFAULT_LETTER = `Dear Mahi,

Having a friend like you is honestly one of the best gifts life can give. Whether we're laughing over random little things, having endless conversations, or just sitting comfortably in silence, you always make ordinary moments feel warmer.

I hope this little surprise gives you at least one big reason to smile today, because you are appreciated far more than you probably realise.

With good friendship, you never have to pretend — you don't always have to have everything figured out, and you never have to be anything other than your real, wonderful self.

Thank you for every shared laugh, every honest talk, and simply for being the kind of friend everyone wishes they had in their corner.

I hope 22 brings you peace, unexpected adventures, soft mornings, and people who celebrate you the way you deserve. No matter where life takes us, I'm always rooting for you.

Stay the way you are, Mahi.

Happy Birthday, my friend!`;

export const SKY_WISHES = [
  {
    id: 1,
    x: 18,
    y: 28,
    size: 'lg',
    wish: 'May you find happiness in unexpected places.',
  },
  {
    id: 2,
    x: 40,
    y: 18,
    size: 'md',
    wish: 'May your worries become lighter.',
  },
  {
    id: 3,
    x: 72,
    y: 24,
    size: 'lg',
    wish: 'May you never run out of reasons to smile.',
  },
  {
    id: 4,
    x: 26,
    y: 62,
    size: 'md',
    wish: 'May life surprise you in beautiful ways.',
  },
  {
    id: 5,
    x: 56,
    y: 52,
    size: 'lg',
    wish: 'May you always find people who understand you.',
  },
  {
    id: 6,
    x: 82,
    y: 64,
    size: 'md',
    wish: 'May you never forget how special you are.',
  },
];
