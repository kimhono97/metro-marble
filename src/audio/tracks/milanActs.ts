/**
 * Milan three-act BGM (P-009). All material is original.
 * - Act A (traditional): an opera-house overture cantabile in A minor (Am – Dm – E7 – Am, with a C
 *   major middle), a mandolin-like tremolo pluck over rippling harp arpeggios and a soft timpani
 *   pulse, 16 bars × 16 steps at 150 ms (100 BPM) = 38.4 s.
 * - Act B (modern): Milanese Italo disco in A minor at 125 ms (120 BPM) = 32.0 s, with an octave-
 *   bouncing synth bass, held pads, a bright synth lead and a four-on-the-floor kit.
 * - Act C (finale): Act A's cantabile lifted a whole tone (+2 semitones, B minor) over Act B's
 *   octave bass, pads and kit, 16 bars × 16 steps at 135 ms = 34.56 s.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (opera overture cantabile), 16 bars × 16 steps at 150 ms = 38.4 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the cantabile statement (Am – Dm – E7 – Am) */
const A_P = seq(`
  E5  .  .   .    A5  .  .   G#5  A5  .  B5  .    C6  .  .  .  |
  D6  .  C6  B5   A5  .  F5  .    A5  .  .   .    D5  .  .  .  |
  B4  .  D5  .    G#5 .  .   F5   E5  .  D5  .    B4  .  .  .  |
  C5  .  E5  .    A5  .  .   .    E5  .  C5  .    A4  .  .  .  |
`);

/** Bars 5–8: the answer rising through the relative major (F – C – Dm – E7) */
const A_P2 = seq(`
  A5  .  .   .    C6  .  A5  .    F5  .  .   .    A5  .  C6  .  |
  G5  .  .   .    E5  .  G5  .    C6  .  .   .    G5  .  E5  .  |
  F5  .  .   .    D5  .  F5  .    A5  .  .   G5   F5  .  D5  .  |
  E5  .  .   .    G#5 .  .   .    B5  .  .   .    E5  .  .  .  |
`);

/** Bars 9–12: C major aria turning back to the dominant (C – G – Am – E7) */
const A_Q = seq(`
  G5  .  E5  .    C5  .  E5  .    G5  .  .   .    C6  .  .  .  |
  B5  .  G5  .    D5  .  G5  .    B5  .  .   .    D6  .  .  .  |
  C6  .  B5  .    A5  .  E5  .    C5  .  E5  .    A5  .  .  .  |
  G#5 .  B5  .    D6  .  B5  .    G#5 .  E5  .    E5  .  .  .  |
`);

export const MILAN_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

/** Shared by all three acts so the finale's transposed cantabile sits on the disco harmony */
const CHORDS = [
  'Am', 'Dm', 'E7', 'Am',
  'F', 'C', 'Dm', 'E7',
  'C', 'G', 'Am', 'E7',
  'Am', 'Dm', 'E7', 'Am',
];

const HARP_ARP: Record<string, string[]> = {
  Am: ['A3', 'E4', 'A4', 'C5'],
  Dm: ['D4', 'A4', 'D5', 'F5'],
  E7: ['E4', 'G#4', 'B4', 'D5'],
  F: ['F3', 'C4', 'F4', 'A4'],
  C: ['C4', 'G4', 'C5', 'E5'],
  G: ['G3', 'D4', 'G4', 'B4'],
};

/** Up-and-down harp ripple on the off-eighths */
const ARP_ORDER = [0, 1, 2, 3, 2, 1, 2, 3];
const arpBar = (ch: string): Lane => {
  const ns = HARP_ARP[ch].map(midi);
  return bar<number>(16, ARP_ORDER.map((k, i) => [i * 2 + 1, ns[k]]));
};

const BASS_ROOT: Record<string, [string, string]> = {
  Am: ['A2', 'E2'],
  Dm: ['D2', 'A2'],
  E7: ['E2', 'B2'],
  F: ['F2', 'C3'],
  C: ['C2', 'G2'],
  G: ['G2', 'D2'],
};
const bassBarA = (ch: string): Lane => {
  const [r, f] = BASS_ROOT[ch].map(midi);
  return bar<number>(16, [[0, r], [8, f]]);
};

/** Soft timpani on the strong beats with a brushed tick between */
const OVERTURE_PERC: ThemePattern['perc'] = [
  'K', null, null, null, 'H', null, null, null, 'K', null, null, null, 'H', null, 'T', null,
];

export const MILAN_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'balalaika',
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.28,
  melody: MILAN_ACT_A_MELODY,
  harmony: bars(CHORDS, arpBar),
  bass: bars(CHORDS, bassBarA),
  perc: OVERTURE_PERC,
  targetRms: 0.1,
};

export const MILAN_THEME: ThemePattern = MILAN_ACT_A;

// ---------------------------------------------------------------------------------------------
// Act B — modern (Italo disco in A minor), 16 bars × 16 steps at 125 ms = 32.0 s
// ---------------------------------------------------------------------------------------------

const B_P = seq(`
  A5  .  A5  .    .   .  C6  .    .   .  B5  .    A5  .  E5  .  |
  F5  .  F5  .    .   .  A5  .    .   .  G5  .    F5  .  D5  .  |
  E5  .  G#5 .    .   .  B5  .    .   .  A5  .    G#5 .  E5  .  |
  A5  .  .   .    .   .  E5  .    A5  .  .   .    .   .  .   .  |
`);

const B_P2 = seq(`
  C6  .  C6  .    .   .  A5  .    .   .  F5  .    A5  .  C6  .  |
  G5  .  G5  .    .   .  E5  .    .   .  C5  .    E5  .  G5  .  |
  F5  .  F5  .    .   .  D5  .    .   .  F5  .    A5  .  D6  .  |
  B5  .  .   .    G#5 .  .   .    E5  .  .   .    .   .  .   .  |
`);

const B_Q = seq(`
  E6  .  .   .    D6  .  C6  .    .   .  G5  .    .   .  .   .  |
  D6  .  .   .    C6  .  B5  .    .   .  G5  .    .   .  .   .  |
  C6  .  .   .    B5  .  A5  .    .   .  E5  .    A5  .  C6  .  |
  B5  .  .   .    G#5 .  E5  .    B5  .  .   .    E5  .  .   .  |
`);

const PAD_CHORDS: Record<string, string[]> = {
  Am: ['A3', 'C4', 'E4'],
  Dm: ['A3', 'D4', 'F4'],
  E7: ['G#3', 'D4', 'E4'],
  F: ['A3', 'C4', 'F4'],
  C: ['G3', 'C4', 'E4'],
  G: ['G3', 'B3', 'D4'],
};

const padBar = (ch: string): (number[] | null)[] =>
  bar<number[]>(16, [
    [0, PAD_CHORDS[ch].map(midi)],
    [8, PAD_CHORDS[ch].map(midi)],
  ]);

/** The Italo octave bounce: root low, root an octave up, on every eighth */
const bassBarB = (ch: string): Lane => {
  const r = midi(BASS_ROOT[ch][0]);
  return bar<number>(16, [0, 2, 4, 6, 8, 10, 12, 14].map((s, i) => [s, i % 2 === 0 ? r : r + 12]));
};

const B_DRUMS: DrumKit = {
  kick: hits('x... x... x... x...'),
  snare: hits('.... x... .... x...'),
  hat: hits('..o. ..o. ..o. ..o.'),
};

export const MILAN_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'lounge',
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.22,
  melody: [...B_P, ...B_P2, ...B_Q, ...B_P],
  chords: bars(CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.04,
  bass: bars(CHORDS, bassBarB),
  bassVoice: 'synth',
  kit: B_DRUMS,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale (the cantabile +2 semitones over the Italo groove), 16 bars × 16 steps = 34.56 s
// ---------------------------------------------------------------------------------------------

export const MILAN_ACT_C: ThemePattern = {
  tempoMs: 135,
  timbre: 'balalaika',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  // Keeps exact melody reference for tests/bgm.test.ts Act C identity check
  melody: MILAN_ACT_A_MELODY,
  harmony: bars(CHORDS, arpBar),
  chords: bars(CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.036,
  bass: bars(CHORDS, bassBarB),
  bassVoice: 'synth',
  perc: OVERTURE_PERC,
  kit: {
    kick: hits('x... x... x... x.x.'),
    snare: hits('.... x... .... x...'),
    hat: hits('x.o. x.o. x.o. x.o.'),
  },
  targetRms: 0.105,
};
