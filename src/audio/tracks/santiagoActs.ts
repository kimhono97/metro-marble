/**
 * Santiago three-act BGM (P-009). All material is original.
 * - Act A (traditional): Andean charango & zampoña (panpipe) cueca/huayno lilt in D minor
 *   (Dm – F – C – A7), 16 bars × 16 steps at 150 ms (100 BPM) = 38.4 s, with brisk charango
 *   arpeggios and a soft bombo legüero groove.
 * - Act B (modern): Santiago indie synth-pop groove in D minor at 125 ms (120 BPM) = 32.0 s,
 *   with warm electric-piano chords, bouncy synth bass and crisp kit.
 * - Act C (finale): Act A's Andean melody lifted a whole tone (+2 semitones, E minor) over
 *   Act B's driving synth bass, pads and drum kit, 16 bars × 16 steps at 135 ms = 34.56 s.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (Andean charango & zampoña), 16 bars × 16 steps at 150 ms = 38.4 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: Andean minor pentatonic statement (Dm – F – C – A7) */
const A_P = seq(`
  A5  .  G5  F5   A5  .  F5  D5   F5  .  E5  .    D5  .  .  .  |
  C6  .  A5  F5   A5  .  G5  F5   G5  .  A5  .    F5  .  .  .  |
  G5  .  F5  E5   G5  .  E5  C5   E5  .  D5  .    C5  .  .  .  |
  A5  .  G5  E5   C#5 .  E5  G5   A5  .  E5  .    A4  .  .  .  |
`);

/** Bars 5–8: soaring zampoña answer (Gm – Dm – Bb – A7) */
const A_P2 = seq(`
  Bb5 .  A5  G5   Bb5 .  G5  D5   G5  .  F5  .    G5  .  .  .  |
  A5  .  G5  F5   A5  .  F5  D5   F5  .  E5  .    D5  .  .  .  |
  F5  .  D5  Bb4  D5  .  F5  G5   A5  .  G5  F5   D5  .  .  .  |
  E5  .  C#5 A4   C#5 .  E5  G5   A5  .  .   .    E5  .  .  .  |
`);

/** Bars 9–12: bright F major contrast turning back through A7 (F – C – Gm – A7) */
const A_Q = seq(`
  A5  .  C6  A5   G5  .  F5  .    A5  .  G5  F5   C5  .  .  .  |
  G5  .  A5  G5   F5  .  E5  .    G5  .  F5  E5   C5  .  .  .  |
  D5  .  F5  G5   Bb5 .  A5  G5   F5  .  E5  D5   G5  .  .  .  |
  A5  .  G5  E5   C#5 .  E5  G5   F5  .  E5  .    A4  .  .  .  |
`);

export const SANTIAGO_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

const A_CHORDS = [
  'Dm', 'F', 'C', 'A7',
  'Gm', 'Dm', 'Bb', 'A7',
  'F', 'C', 'Gm', 'A7',
  'Dm', 'F', 'C', 'A7',
];

const CHARANGO_ARP: Record<string, string[]> = {
  Dm: ['D4', 'A4', 'D5', 'F5'],
  F: ['F4', 'C5', 'F5', 'A5'],
  C: ['C4', 'G4', 'C5', 'E5'],
  A7: ['A3', 'E4', 'G4', 'C#5'],
  Gm: ['G3', 'D4', 'G4', 'Bb4'],
  Bb: ['Bb3', 'F4', 'Bb4', 'D5'],
};

const ARP_SLOTS = [2, 6, 10, 14];
const arpBar = (ch: string): Lane => {
  const ns = CHARANGO_ARP[ch].map(midi);
  return bar<number>(16, ARP_SLOTS.map((s, k) => [s, ns[k]]));
};

const BASS_ROOT_A: Record<string, [string, string]> = {
  Dm: ['D2', 'A2'],
  F: ['F2', 'C3'],
  C: ['C2', 'G2'],
  A7: ['A2', 'E2'],
  Gm: ['G2', 'D2'],
  Bb: ['Bb2', 'F2'],
};
const bassBarA = (ch: string): Lane => {
  const [r, f] = BASS_ROOT_A[ch].map(midi);
  return bar<number>(16, [[0, r], [6, f], [8, r], [14, f]]);
};

/** Bombo legüero huayno-cueca pulse */
const ANDEAN_PERC: ThemePattern['perc'] = [
  'K', null, 'H', null, 'T', null, 'K', null, 'K', null, 'H', null, 'T', null, 'H', null,
];

export const SANTIAGO_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'harp',
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.28,
  melody: SANTIAGO_ACT_A_MELODY,
  harmony: bars(A_CHORDS, arpBar),
  bass: bars(A_CHORDS, bassBarA),
  perc: ANDEAN_PERC,
  targetRms: 0.1,
};

export const SANTIAGO_THEME: ThemePattern = SANTIAGO_ACT_A;

// ---------------------------------------------------------------------------------------------
// Act B — modern (Santiago indie synth-pop in D minor), 16 bars × 16 steps at 125 ms = 32.0 s
// ---------------------------------------------------------------------------------------------

const B_P = seq(`
  .   .  F5  .    A5  .  G5  F5   .   .  D5  .    F5  .  .   .  |
  .   .  G5  .    A5  .  F5  .    C5  .  .   .    .   .  .   .  |
  .   .  E5  .    G5  .  F5  E5   .   .  C5  .    E5  .  .   .  |
  .   .  D5  .    E5  .  G5  .    A5  .  .   .    .   .  .   .  |
`);

const B_P2 = seq(`
  .   .  Bb5 .    A5  .  G5  F5   .   .  G5  .    .   .  .   .  |
  .   .  A5  .    G5  .  F5  D5   .   .  F5  .    .   .  .   .  |
  .   .  F5  .    G5  .  A5  G5   .   .  F5  .    D5  .  .   .  |
  .   .  E5  .    G5  .  A5  .    E5  .  .   .    .   .  .   .  |
`);

const B_Q = seq(`
  C6  .  .   A5   G5  .  F5  .    A5  .  .   G5   F5  .  .   .  |
  G5  .  .   E5   D5  .  C5  .    E5  .  .   D5   C5  .  .   .  |
  Bb5 .  .   A5   G5  .  F5  .    D5  .  F5  G5   A5  .  .   .  |
  A5  .  .   G5   E5  .  C#5 .    E5  .  G5  .    A5  .  .   .  |
`);

const B_CHORDS = [
  'Dm', 'F', 'C', 'A7',
  'Gm', 'Dm', 'Bb', 'A7',
  'F', 'C', 'Gm', 'A7',
  'Dm', 'F', 'C', 'A7',
];

const PAD_CHORDS: Record<string, string[]> = {
  Dm: ['D4', 'F4', 'A4'],
  F: ['C4', 'F4', 'A4'],
  C: ['C4', 'E4', 'G4'],
  A7: ['C#4', 'E4', 'G4'],
  Gm: ['D4', 'G4', 'Bb4'],
  Bb: ['D4', 'F4', 'Bb4'],
};

const padBar = (ch: string): number[][] | (number[] | null)[] =>
  bar<number[]>(16, [
    [0, PAD_CHORDS[ch].map(midi)],
    [8, PAD_CHORDS[ch].map(midi)],
  ]);

const bassBarB = (ch: string): Lane => {
  const [r, f] = BASS_ROOT_A[ch].map(midi);
  return bar<number>(16, [[0, r], [3, r], [6, f], [8, r], [11, r], [14, f]]);
};

const B_DRUMS: DrumKit = {
  kick: hits('x... x... x... x...'),
  snare: hits('.... x... .... x...'),
  hat: hits('..x. ..x. ..x. ..x.'),
};

export const SANTIAGO_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'lounge',
  barSteps: 16,
  lead: 'epiano',
  leadGain: 0.24,
  melody: [...B_P, ...B_P2, ...B_Q, ...B_P],
  chords: bars(B_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.04,
  bass: bars(B_CHORDS, bassBarB),
  bassVoice: 'synth',
  kit: B_DRUMS,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale (Andean melody +2 semitones over modern synth-pop groove), 16 bars × 16 steps = 34.56 s
// ---------------------------------------------------------------------------------------------

export const SANTIAGO_ACT_C: ThemePattern = {
  tempoMs: 135,
  timbre: 'harp',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  // Keeps exact melody reference for tests/bgm.test.ts Act C identity check
  melody: SANTIAGO_ACT_A_MELODY,
  harmony: bars(A_CHORDS, arpBar),
  chords: bars(B_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.036,
  bass: bars(B_CHORDS, bassBarB),
  bassVoice: 'synth',
  perc: ANDEAN_PERC,
  kit: {
    kick: hits('x... x... x... x.x.'),
    snare: hits('.... x... .... x...'),
    hat: hits('x.x. x.x. x.x. x.x.'),
  },
  targetRms: 0.105,
};
