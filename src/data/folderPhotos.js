// Automatically imports every optimized photo from src/assets/photos (converted from the /photos folder)

const photoModules = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const KNOWN_META = {
  'IMG-20241224-WA0013': {
    caption: 'Pure joy & snack stash',
    date: 'Dec 24, 2024',
    note: 'That unfiltered smile makes every single snapshot priceless.',
  },
  'IMG-20241230-WA0067': {
    caption: 'Year-end warmth',
    date: 'Dec 30, 2024',
    note: 'Closing out the year with good vibes and bright smiles.',
  },
  'IMG-20250214-WA0590': {
    caption: 'Always smiling bright',
    date: 'Feb 14, 2025',
    note: 'Stay this cheerful, Mahi Qt.',
  },
  'IMG-20250227-WA0061': {
    caption: 'Favourite frame',
    date: 'Feb 27, 2025',
    note: 'A little reminder of how effortlessly radiant you are.',
  },
  'IMG_20250418_181248': {
    caption: 'Evening glow',
    date: 'Apr 18, 2025',
    note: 'Golden light and quiet conversations.',
  },
  'IMG-20250423-WA0021': {
    caption: 'Good times together',
    date: 'Apr 23, 2025',
    note: 'Proof that the best days are the ones spent laughing.',
  },
  'IMG_0015': {
    caption: 'Simply precious',
    date: 'Sweet Memories',
    note: 'One of those snapshots you always smile back at.',
  },
  'IMG_0743': {
    caption: 'Festive selfie time',
    date: 'Celebration',
    note: 'Dressed up, smiling, and making the moment unforgettable.',
  },
  'IMG_0745': {
    caption: 'Candid celebration',
    date: 'Celebration',
    note: 'Good company always makes celebrations brighter.',
  },
  'IMG_0754': {
    caption: 'Looking cute as ever',
    date: 'Celebration',
    note: 'Tiny details, cute charms, and Mahi being adorable.',
  },
  'IMG_2379': {
    caption: 'Picture-perfect smile',
    date: 'Special Day',
    note: 'A timeless frame for a wonderful friend.',
  },
};

const FALLBACK_CAPTIONS = [
  'A memory worth keeping',
  'Unfiltered smiles',
  'Warm moments',
  'Little joys together',
];

const ROTATIONS = [-2.4, 1.8, -1.5, 2.2, -1.9, 1.4, -2.1, 2.0];
const PALETTES = [
  ['#FFDCE8', '#E9DDFC'],
  ['#E9DDFC', '#FFF3C4'],
  ['#FFF3C4', '#FFDCE8'],
  ['#DCF0FF', '#FFDCE8'],
];

function parseFilenameDate(stem) {
  const match = stem.match(/(20\d{2})(\d{2})(\d{2})/);
  if (!match) return 'Memories';
  const [, year, month, day] = match;
  const dt = new Date(`${year}-${month}-${day}T12:00:00`);
  if (Number.isNaN(dt.getTime())) return 'Memories';
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export const FOLDER_MEMORIES = Object.entries(photoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url], index) => {
    const filename = path.split('/').pop() || `photo-${index + 1}`;
    const stem = filename.replace(/\.[^/.]+$/, '');
    const meta = KNOWN_META[stem];

    return {
      id: `folder-${stem}`,
      caption: meta?.caption || FALLBACK_CAPTIONS[index % FALLBACK_CAPTIONS.length],
      date: meta?.date || parseFilenameDate(stem),
      note: meta?.note || 'A cherished moment from our little universe.',
      image: url,
      palette: PALETTES[index % PALETTES.length],
      rotation: ROTATIONS[index % ROTATIONS.length],
      source: 'photos-folder',
    };
  });
