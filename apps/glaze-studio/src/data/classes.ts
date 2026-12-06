// Seeded studio data. Deterministic so the demo, tests and screenshots always match.

export type Discipline = 'wheel' | 'handbuilding' | 'glazing';
export type Level = 'Beginner' | 'Intermediate' | 'All levels';

export interface Session {
  id: string;
  /** ISO date, local studio time. */
  date: string;
  time: string;
  spotsLeft: number;
}

export interface StudioClass {
  id: string;
  title: string;
  discipline: Discipline;
  level: Level;
  teacher: string;
  durationMinutes: number;
  priceEur: number;
  blurb: string;
  /** Emoji-free illustration key, drawn by <ClassArt>. */
  art: 'bowl' | 'vase' | 'mug' | 'plate' | 'tile' | 'jar';
  sessions: Session[];
}

export const disciplines: Array<{ value: Discipline | 'all'; label: string }> = [
  { value: 'all', label: 'All classes' },
  { value: 'wheel', label: 'Wheel' },
  { value: 'handbuilding', label: 'Handbuilding' },
  { value: 'glazing', label: 'Glazing' },
];

export const classes: StudioClass[] = [
  {
    id: 'wheel-101',
    title: 'Wheel Throwing 101',
    discipline: 'wheel',
    level: 'Beginner',
    teacher: 'Mara Lind',
    durationMinutes: 150,
    priceEur: 68,
    blurb: 'Centre, open and pull your first cylinders. You leave with two bowls ready for firing.',
    art: 'bowl',
    sessions: [
      { id: 'w101-a', date: '2026-12-12', time: '10:00', spotsLeft: 4 },
      { id: 'w101-b', date: '2026-12-16', time: '18:30', spotsLeft: 1 },
      { id: 'w101-c', date: '2026-12-19', time: '10:00', spotsLeft: 0 },
    ],
  },
  {
    id: 'tall-forms',
    title: 'Tall Forms & Vases',
    discipline: 'wheel',
    level: 'Intermediate',
    teacher: 'Tomás Reyes',
    durationMinutes: 180,
    priceEur: 84,
    blurb: 'Collaring, ribs and patience. Throw taller walls without the wobble.',
    art: 'vase',
    sessions: [
      { id: 'tall-a', date: '2026-12-13', time: '14:00', spotsLeft: 6 },
      { id: 'tall-b', date: '2026-12-20', time: '14:00', spotsLeft: 3 },
    ],
  },
  {
    id: 'pinch-coil',
    title: 'Pinch, Coil & Slab',
    discipline: 'handbuilding',
    level: 'All levels',
    teacher: 'Ines Okafor',
    durationMinutes: 120,
    priceEur: 52,
    blurb: 'No wheel needed. Build a mug and a small planter with three classic techniques.',
    art: 'mug',
    sessions: [
      { id: 'pcs-a', date: '2026-12-11', time: '18:00', spotsLeft: 8 },
      { id: 'pcs-b', date: '2026-12-18', time: '18:00', spotsLeft: 5 },
    ],
  },
  {
    id: 'tiles',
    title: 'Carved Tiles',
    discipline: 'handbuilding',
    level: 'Beginner',
    teacher: 'Ines Okafor',
    durationMinutes: 120,
    priceEur: 48,
    blurb: 'Roll, cut and carve a set of four relief tiles. A calm, meditative evening.',
    art: 'tile',
    sessions: [{ id: 'tile-a', date: '2026-12-14', time: '17:00', spotsLeft: 2 }],
  },
  {
    id: 'glaze-lab',
    title: 'Glaze Lab',
    discipline: 'glazing',
    level: 'All levels',
    teacher: 'Mara Lind',
    durationMinutes: 90,
    priceEur: 38,
    blurb: 'Dip, layer and wax-resist. Pick a glaze palette and finish pieces from any class.',
    art: 'plate',
    sessions: [
      { id: 'lab-a', date: '2026-12-15', time: '19:00', spotsLeft: 10 },
      { id: 'lab-b', date: '2026-12-22', time: '19:00', spotsLeft: 7 },
    ],
  },
  {
    id: 'raku',
    title: 'Raku Firing Night',
    discipline: 'glazing',
    level: 'Intermediate',
    teacher: 'Tomás Reyes',
    durationMinutes: 210,
    priceEur: 96,
    blurb: 'Pull glowing pots from the kiln into sawdust. Smoky crackle, outdoors, unforgettable.',
    art: 'jar',
    sessions: [{ id: 'raku-a', date: '2026-12-21', time: '16:00', spotsLeft: 3 }],
  },
];

export interface GlazeColor {
  id: string;
  name: string;
  hex: string;
}

/** Glaze palette for the product-specific GlazeSwatchPicker (see ADR 0004). */
export const glazes: GlazeColor[] = [
  { id: 'celadon', name: 'Celadon', hex: '#9cc5b0' },
  { id: 'tenmoku', name: 'Tenmoku', hex: '#2b2523' },
  { id: 'chun', name: 'Chun blue', hex: '#a9bfd8' },
  { id: 'cobalt', name: 'Cobalt', hex: '#2546a8' },
  { id: 'oribe', name: 'Oribe', hex: '#3f7a4a' },
  { id: 'ash', name: 'Wood ash', hex: '#aab2a5' },
];

export const findClass = (id: string | undefined) => classes.find((c) => c.id === id);

const dateFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
export const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T12:00:00`));
export const formatPrice = (eur: number) =>
  new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(eur);
export const formatDuration = (minutes: number) =>
  minutes % 60 === 0 ? `${minutes / 60} h` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
