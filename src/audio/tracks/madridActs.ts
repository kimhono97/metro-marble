/**
 * Madrid three-act BGM (P-009). All material is original.
 * - Act A (traditional): Spanish nylon-guitar rumba-flamenca in A minor / E Phrygian over the
 *   Andalusian cadence (Am – G – F – E7), 16 bars × 16 steps at 150 ms (100 BPM) = 38.4 s,
 *   with warm arpeggiated guitar harmony and a soft cajón/palmas groove.
 * - Act B (modern): Madrid late-night indie-electro groove in A minor at 120 BPM (125 ms),
 *   16 bars × 16 steps = 32.0 s, with syncopated synth bass, warm Rhodes-like pads and crisp kit.
 * - Act C (finale): Act A's Phrygian guitar melody lifted a whole tone (+2 semitones, B minor /
 *   F# Phrygian) over Act B's driving bass, pads and drum kit, 16 bars × 16 steps at 135 ms = 34.6 s.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (Spanish guitar & cajón rumba-flamenca), 16 bars × 16 steps at 150 ms = 38.4 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: Andalusian cadence (Am – G – F – E7) */
const A_P = seq(`
  E5  .  .  F5   E5  .  D5  C5   B4  .  C5  .    A4  .  .  .  |
  D5  .  .  E5   D5  .  C5  B4   A4  .  B4  .    G4  .  .  .  |
  C5  .  .  D5   C5  .  B4  A4   G4  .  A4  .    F4  .  .  .  |
  B4  .  .  C5   B4  .  A4  G#4  A4  .  B4  .    E4  .  .  .  |
`);

/** Bars 5–8: lyrical upper-register answer (Dm – Am – F – E7) */
const A_P2 = seq(`
  F5  .  .  G5   F5  .  E5  D5   C5  .  D5  .    A4  .  .  .  |
  E5  .  .  F5   E5  .  D5  C5   B4  .  C5  .    A4  .  .  .  |
  A4  .  .  C5   F5  .  E5  D5   C5  .  B4  A4   F4  .  .  .  |
  G#4 .  .  B4   E5  .  D5  C5   B4  .  .   .    E4  .  .  .  |
`);

/** Bars 9–12: bright C major / relative contrast turning back through E7 (C – G – Dm – E7) */
const A_Q = seq(`
  G5  .  .  A5   G5  .  F5  E5   D5  .  E5  .    C5  .  .  .  |
  D5  .  .  E5   D5  .  C5  B4   A4  .  B4  .    G4  .  .  .  |
  F5  .  .  E5   D5  .  C5  B4   A4  .  B4  C5   D5  .  .  .  |
  E5  .  .  F5   E5  .  D5  C5   B4  .  G#4 .    E4  .  .  .  |
`);

export const MADRID_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

const A_CHORDS = [
  'Am', 'G', 'F', 'E7',
  'Dm', 'Am', 'F', 'E7',
  'C', 'G', 'Dm', 'E7',
  'Am', 'G', 'F', 'E7',
];

const GUITAR_ARP: Record<string, string[]> = {
  Am: ['A3', 'E4', 'A4', 'C5'],
  G: ['G3', 'D4', 'G4', 'B4'],
  F: ['F3', 'C4', 'F4', 'A4'],
  E7: ['E3', 'B3', 'E4', 'G#4'],
  Dm: ['D3', 'A3', 'D4', 'F4'],
  C: ['C3', 'G3', 'C4', 'E4'],
};

const ARP_SLOTS = [2, 6, 10, 14];
const arpBar = (ch: string): Lane => {
  const ns = GUITAR_ARP[ch].map(midi);
  return bar<number>(16, ARP_SLOTS.map((s, k) => [s, ns[k]]));
};

const BASS_ROOT_A: Record<string, [string, string]> = {
  Am: ['A2', 'E2'],
  G: ['G2', 'D2'],
  F: ['F2', 'C2'],
  E7: ['E2', 'B2'],
  Dm: ['D2', 'A2'],
  C: ['C2', 'G2'],
};
const bassBarA = (ch: string): Lane => {
  const [r, f] = BASS_ROOT_A[ch].map(midi);
  return bar<number>(16, [[0, r], [6, f], [8, r], [14, f]]);
};

/** Rumba-flamenca cajón & palmas (3+3+2+3+3+2 lilt) */
const RUMBA_PERC: ThemePattern['perc'] = [
  'K', null, 'T', null, null, 'T', 'K', null, 'K', null, 'T', null, 'T', null, 'H', null,
];

export const MADRID_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'harp',
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.3,
  melody: MADRID_ACT_A_MELODY,
  harmony: bars(A_CHORDS, arpBar),
  bass: bars(A_CHORDS, bassBarA),
  perc: RUMBA_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern Madrid indie-electro (A minor), 16 bars × 16 steps at 125 ms (120 BPM) = 32.0 s
// ---------------------------------------------------------------------------------------------

const B_CHORDS = [
  'Am', 'Am', 'G', 'G',
  'F', 'F', 'E7', 'E7',
  'Am', 'G', 'F', 'E7',
  'Dm', 'Am', 'F', 'E7',
];

const B_ROOT: Record<string, number> = {
  Am: midi('A2'),
  G: midi('G2'),
  F: midi('F2'),
  E7: midi('E2'),
  Dm: midi('D2'),
};

const B_PAD: Record<string, number[]> = {
  Am: [57, 60, 64, 67],
  G: [55, 59, 62, 67],
  F: [53, 57, 60, 64],
  E7: [52, 56, 59, 62],
  Dm: [50, 53, 57, 60],
};

const B_MOTIF: Record<string, string> = {
  Am: 'E5 . . C5 . . A4 . . C5 . E5 . . G5 .',
  G: 'D5 . . B4 . . G4 . . B4 . D5 . . G5 .',
  F: 'C5 . . A4 . . F4 . . A4 . C5 . . E5 .',
  E7: 'B4 . . G#4 . . E4 . . G#4 . B4 . . D5 .',
  Dm: 'F5 . . D5 . . A4 . . D5 . F5 . . A5 .',
};

const syncBassBar = (r: number): Lane =>
  bar<number>(16, [[0, r], [3, r], [6, r], [10, r + 12], [12, r], [14, r]]);

const B_KIT: DrumKit = {
  kick: hits('x...x...x...x...'),
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.....x.x.x.'),
  hat: hits('..o...o...o...o.'.repeat(8) + '.xox.xox.xox.xox'.repeat(8)),
};

export const MADRID_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'lounge',
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.22,
  melody: B_CHORDS.flatMap((ch) => seq(B_MOTIF[ch])),
  bass: bars(B_CHORDS, (ch) => syncBassBar(B_ROOT[ch])),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, (ch) => bar<number[]>(16, [[0, B_PAD[ch]]])),
  chordVoice: 'pad',
  chordGain: 0.036,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (+2 semitones, B minor / F# Phrygian) over Act B's groove,
// 16 bars × 16 steps at 135 ms = 34.56 s
// ---------------------------------------------------------------------------------------------

const C_ROOT: Record<string, number> = {
  Am: midi('A2'),
  G: midi('G2'),
  F: midi('F2'),
  E7: midi('E2'),
  Dm: midi('D2'),
  C: midi('C2'),
};

const C_PAD: Record<string, number[]> = {
  Am: [57, 60, 64, 67],
  G: [55, 59, 62, 67],
  F: [53, 57, 60, 64],
  E7: [52, 56, 59, 62],
  Dm: [50, 53, 57, 60],
  C: [52, 55, 60, 64],
};

export const MADRID_ACT_C: ThemePattern = {
  tempoMs: 135,
  timbre: 'harp',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  melody: MADRID_ACT_A_MELODY,
  harmony: bars(A_CHORDS, arpBar),
  bass: bars(A_CHORDS, (ch) => syncBassBar(C_ROOT[ch])),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, (ch) => bar<number[]>(16, [[0, C_PAD[ch]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: RUMBA_PERC,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('.xox.xox.xox.xox'),
  },
  targetRms: 0.105,
};
