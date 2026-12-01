import { StarMoment } from '../types/moment';

/**
 * Clearly separated frontend preview mock dataset.
 * Replace or bypass by setting VITE_API_BASE_URL to connect your external backend.
 */
export const MOCK_PREVIEW_MOMENTS: StarMoment[] = [
  {
    id: 'star-01',
    title: 'First Morning Without Rain',
    story:
      'After three weeks of gray skies in Lisbon, the sun broke through while we drank warm espresso on the balcony. My daughter pointed at the harbor and whispered that the ocean looked like silver.',
    author: 'Clara M.',
    location: 'Lisbon, Portugal',
    category: 'Quiet Joy',
    timestamp: '12 mins ago',
    createdAtIso: '2026-12-01T06:50:00.000Z',
    starlightCount: 48,
    coords: { x: 22, y: 28 },
    magnitude: 3,
    reflections: [
      {
        id: 'ref-01',
        author: 'Tomas V.',
        message: 'Silver ocean mornings stay with you for years.',
        timestamp: '6 mins ago',
      },
    ],
  },
  {
    id: 'star-02',
    title: 'Keys to Our Own Door',
    story:
      'We sat on unpacked cardboard boxes eating takeout noodles off paper plates. Nothing is painted yet, and there are no curtains, but every echo in this room sounds like a beginning.',
    author: 'Daniel & Maya',
    location: 'Chicago, USA',
    category: 'Milestones',
    timestamp: '38 mins ago',
    createdAtIso: '2026-12-01T06:24:00.000Z',
    starlightCount: 92,
    coords: { x: 46, y: 20 },
    magnitude: 3,
    reflections: [
      {
        id: 'ref-02',
        author: 'Priya N.',
        message: 'Cardboard-box takeout dinners are always the sweetest meals.',
        timestamp: '18 mins ago',
      },
    ],
  },
  {
    id: 'star-03',
    title: 'A Stranger Returned My Sketchbook',
    story:
      'Left five years of travel drawings on the Kyoto train. A station attendant ran two platforms over before the doors closed, holding it above his head with the widest smile.',
    author: 'Kenji T.',
    location: 'Kyoto, Japan',
    category: 'Connection',
    timestamp: '1 hr ago',
    createdAtIso: '2026-12-01T06:00:00.000Z',
    starlightCount: 134,
    coords: { x: 74, y: 31 },
    magnitude: 3,
    reflections: [],
  },
  {
    id: 'star-04',
    title: 'Clear Scan Today',
    story:
      'Walked out of the hospital with my dad and stood in the parking lot just breathing cold November air. Neither of us said a word for five whole minutes. We did not need to.',
    author: 'Elena R.',
    location: 'Vancouver, Canada',
    category: 'Gratitude',
    timestamp: '2 hrs ago',
    createdAtIso: '2026-12-01T05:00:00.000Z',
    starlightCount: 215,
    coords: { x: 63, y: 58 },
    magnitude: 3,
    reflections: [
      {
        id: 'ref-03',
        author: 'Hannah B.',
        message: 'Sending warmth and deep relief to you and your dad.',
        timestamp: '1 hr ago',
      },
    ],
  },
  {
    id: 'star-05',
    title: 'The Bakery Still Had One Loaf',
    story:
      'Arrived five minutes before closing after a long shift. The baker slipped an extra warm cinnamon brioche into the paper bag and told me to rest well tonight.',
    author: 'Soren L.',
    location: 'Copenhagen, Denmark',
    category: 'Quiet Joy',
    timestamp: '4 hrs ago',
    createdAtIso: '2026-12-01T03:00:00.000Z',
    starlightCount: 64,
    coords: { x: 34, y: 66 },
    magnitude: 2,
    reflections: [],
  },
  {
    id: 'star-06',
    title: 'Midnight Phone Call From Home',
    story:
      'My younger brother called just to tell me he passed his driving test on the first try. Hearing him laugh across three time zones made this small apartment feel full.',
    author: 'Amina K.',
    location: 'London, UK',
    category: 'Connection',
    timestamp: '6 hrs ago',
    createdAtIso: '2026-12-01T01:00:00.000Z',
    starlightCount: 79,
    coords: { x: 83, y: 64 },
    magnitude: 2,
    reflections: [],
  },
  {
    id: 'star-07',
    title: 'Sent the Final Manuscript',
    story:
      'Four years of late nights after the kids fell asleep. Clicked send, closed the laptop, and watched the streetlight glow softly through the frosted window.',
    author: 'Nadia V.',
    location: 'Melbourne, Australia',
    category: 'Milestones',
    timestamp: '9 hrs ago',
    createdAtIso: '2026-11-30T22:00:00.000Z',
    starlightCount: 118,
    coords: { x: 16, y: 54 },
    magnitude: 2,
    reflections: [],
  },
  {
    id: 'star-08',
    title: 'Grandfather Remembered the Song',
    story:
      'Put on an old vinyl record from the sixties and watched his fingers start tapping the armrest in perfect time. Then he hummed the chorus word for word.',
    author: 'Mateo S.',
    location: 'Buenos Aires, Argentina',
    category: 'Gratitude',
    timestamp: '11 hrs ago',
    createdAtIso: '2026-11-30T20:00:00.000Z',
    starlightCount: 167,
    coords: { x: 52, y: 78 },
    magnitude: 3,
    reflections: [],
  },
];
