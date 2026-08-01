/**
 * Configuration for all memory photos.
 * Checks multiple common image extensions for files 1 through 7 in /photos/
 */

const EXTENSIONS = ['jpg', 'png', 'jpeg', 'JPG', 'PNG', 'JPEG', 'webp'];

export const getPhotoCandidates = (id) => {
  return EXTENSIONS.map(ext => `/photos/${id}.${ext}`);
};

export const DEFAULT_PHOTOS = [
  {
    id: 1,
    candidates: getPhotoCandidates(1),
    fallbackText: "Sunflowers & Hard Goodbyes",
    fallbackIcon: "🌻",
  },
  {
    id: 2,
    candidates: getPhotoCandidates(2),
    fallbackText: "Watching You Smile Between Songs",
    fallbackIcon: "🎵",
  },
  {
    id: 3,
    candidates: getPhotoCandidates(3),
    fallbackText: "Our OG Black Ant Memory",
    fallbackIcon: "🪔",
  },
  {
    id: 4,
    candidates: getPhotoCandidates(4),
    fallbackText: "Mystery Rooms & Self Care",
    fallbackIcon: "🎂",
  },
  {
    id: 5,
    candidates: getPhotoCandidates(5),
    fallbackText: "Zudio Adventures & Laughs",
    fallbackIcon: "🛍",
  },
  {
    id: 6,
    candidates: getPhotoCandidates(6),
    fallbackText: "Quiet Rooftop & Endless Conversations",
    fallbackIcon: "🌙",
  },
  {
    id: 7,
    candidates: getPhotoCandidates(7),
    fallbackText: "Hijacking Sautan's Car",
    fallbackIcon: "🚗",
  },
];
export const COLLAGE_CANDIDATES = EXTENSIONS.map(ext => `/photos/sample.${ext}`);
