/**
 * New York three-act BGM (P-009). All material is original.
 * - Act A (traditional): ragtime / stride piano in C major — oom-pah stride (low bass on beats 1
 *   and 3, chord stabs on 2 and 4) under a syncopated rag melody, 16 bars × 16 steps at 140 ms
 *   (~107 BPM) = 35.8 s, with soft brushes.
 * - Act B (modern): boom-bap hip-hop in A minor at ~90 BPM (165 ms per step), 16 bars × 16 steps
 *   = 42.2 s — dusty electric-piano seventh chords, a plucky synth bass and a laid-back kit.
 * - Act C (finale): Act A's rag melody a whole tone up (D major) on a big-band brass lead over a
 *   walking synth bass, stride stabs and a driving swing/breakbeat kit, 16 bars × 16 steps at
 *   120 ms = 30.7 s.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (ragtime / stride piano), 16 bars × 16 steps at 140 ms = 35.8 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: rag strain over C – C – G7 – G7 */
const A_P = seq(`
  E5  .  G5  .   C6  .  .   A5   .  G5  .   E5   G5  .  .  .  |
  C5  .  E5  .   G5  .  .   E5   .  C5  .   D5   E5  .  .  .  |
  D5  .  F5  .   B5  .  .   G5   .  F5  .   D5   F5  .  .  .  |
  B4  .  D5  .   G5  .  .   F5   .  D5  .   B4   D5  .  .  .  |
`);

/** Bars 5–8: answer over C – C7 – F – Fm */
const A_P2 = seq(`
  E5  .  G5  .   C6  .  .   E6   .  D6  .   C6   .   .  .  .  |
  Bb5 .  G5  .   E5  .  .   C5   .  Bb4 .   C5   E5  .  .  .  |
  A5  .  C6  .   F5  .  .   A5   .  G5  .   F5   C5  .  .  .  |
  Ab5 .  F5  .   C5  .  .   Ab4  .  C5  .   F5   Ab5 .  .  .  |
`);

/** Bars 9–12: chromatic rag turn over C – A7 – D7 – G7 */
const A_Q = seq(`
  G5  .  .   E5  .   C5 .   E5   G5  .  A5  .    G5  .  .  .  |
  C#5 .  E5  .   A5  .  .   G5   .  E5  .   C#5  E5  .  .  .  |
  F#5 .  A5  .   D6  .  .   C6   .  A5  .   F#5  A5  .  .  .  |
  F5  .  E5  .   D5  .  B4  .    G4  .  B4  .    D5  .  F5 .  |
`);

/** Bars 13–16: home strain over C – G7 – C – C, closing on the tonic */
const A_R = seq(`
  E5  .  G5  .   C6  .  .   A5   .  G5  .   E5   G5  .  .  .  |
  F5  .  D5  .   B4  .  .   D5   .  F5  .   A5   G5  .  .  .  |
  E5  .  C5  .   G4  .  .   C5   .  E5  .   G5   C6  .  .  .  |
  C5  .  .   .   G4  .  .   .    C5  .  .   .    .   .  .  .  |
`);

export const NEWYORK_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_R];

const A_CHORDS = [
  'C', 'C', 'G7', 'G7',
  'C', 'C7', 'F', 'Fm',
  'C', 'A7', 'D7', 'G7',
  'C', 'G7', 'C', 'C',
];

/** Stride left hand: low root on beat 1, fifth on beat 3 */
const STRIDE_BASS: Record<string, [string, string]> = {
  C: ['C3', 'G2'],
  C7: ['C3', 'G2'],
  G7: ['G2', 'D3'],
  F: ['F2', 'C3'],
  Fm: ['F2', 'C3'],
  A7: ['A2', 'E2'],
  D7: ['D3', 'A2'],
};

/** Mid-register chord stabs on beats 2 and 4 */
const STRIDE_CHORD: Record<string, number[]> = {
  C: [55, 60, 64],
  C7: [55, 58, 64],
  G7: [53, 59, 62],
  F: [53, 57, 60],
  Fm: [53, 56, 60],
  A7: [55, 61, 64],
  D7: [54, 57, 60],
};

const strideBassBar = (ch: string): Lane => {
  const [r, f] = STRIDE_BASS[ch].map(midi);
  return bar<number>(16, [[0, r], [8, f]]);
};
const strideChordBar = (ch: string): (number[] | null)[] =>
  bar<number[]>(16, [[4, STRIDE_CHORD[ch]], [12, STRIDE_CHORD[ch]]]);

/** Brushes: soft swing ticks with a light accent on the backbeat */
const BRUSH_PERC: ThemePattern['perc'] = [
  'H', null, null, 'H', 'T', null, 'H', null, 'H', null, null, 'H', 'T', null, 'H', null,
];

export const NEWYORK_ACT_A: ThemePattern = {
  tempoMs: 140,
  timbre: 'lounge',
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.32,
  melody: NEWYORK_ACT_A_MELODY,
  bass: bars(A_CHORDS, strideBassBar),
  chords: bars(A_CHORDS, strideChordBar),
  chordVoice: 'epiano',
  chordGain: 0.05,
  perc: BRUSH_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern boom-bap hip-hop (A minor), 16 bars × 16 steps at 165 ms = 42.2 s
// ---------------------------------------------------------------------------------------------

const B_CHORDS = [
  'Am7', 'Am7', 'Dm7', 'Dm7',
  'G7', 'G7', 'Cmaj7', 'E7',
  'Am7', 'Am7', 'Dm7', 'Dm7',
  'Fmaj7', 'E7', 'Am7', 'E7',
];

const B_ROOT: Record<string, number> = {
  Am7: midi('A2'),
  Dm7: midi('D2'),
  G7: midi('G2'),
  Cmaj7: midi('C3'),
  E7: midi('E2'),
  Fmaj7: midi('F2'),
};

/** Dusty electric-piano voicings (sevenths, no doubled roots) */
const B_EP: Record<string, number[]> = {
  Am7: [55, 60, 64, 67],
  Dm7: [53, 57, 60, 65],
  G7: [53, 59, 62, 65],
  Cmaj7: [55, 59, 64, 67],
  E7: [52, 56, 62, 64],
  Fmaj7: [53, 57, 60, 64],
};

/** Sparse electric-piano hook, laid back behind the beat */
const B_HOOK: Record<string, string> = {
  Am7: '. . . . . . E5 . . C5 . . . A4 . .',
  Dm7: '. . . . . . F5 . . D5 . . . A4 . .',
  G7: '. . . . . . D5 . . B4 . . . G4 . .',
  Cmaj7: '. . . . . . E5 . . G5 . . . B4 . .',
  E7: '. . . . . . G#4 . . B4 . . . D5 . .',
  Fmaj7: '. . . . . . A5 . . F5 . . . C5 . .',
};

/** Boom-bap bass: root on the one, a pickup into beat 3 */
const boomBassBar = (r: number): Lane => bar<number>(16, [[0, r], [7, r], [10, r + 7], [14, r + 12]]);

const B_KIT: DrumKit = {
  kick: hits('x.........x.....' + 'x......x..x.....'),
  snare: hits('....x.......x...'),
  hat: hits('x.x.x.x.x.x.x.xo'),
};

export const NEWYORK_ACT_B: ThemePattern = {
  tempoMs: 165,
  timbre: 'lounge',
  barSteps: 16,
  lead: 'epiano',
  leadGain: 0.2,
  melody: B_CHORDS.flatMap((ch) => seq(B_HOOK[ch])),
  bass: bars(B_CHORDS, (ch) => boomBassBar(B_ROOT[ch])),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, (ch) => bar<number[]>(16, [[0, B_EP[ch]], [11, B_EP[ch]]])),
  chordVoice: 'epiano',
  chordGain: 0.04,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (+2 semitones, D major) on big-band brass over a walking bass and
// a swing/breakbeat kit, 16 bars × 16 steps at 120 ms = 30.7 s
// ---------------------------------------------------------------------------------------------

/** Walking bass: four quarter notes per bar leading into the next chord */
const WALK: Record<string, [string, string, string, string]> = {
  C: ['C2', 'E2', 'G2', 'A2'],
  C7: ['C2', 'E2', 'G2', 'Bb2'],
  G7: ['G2', 'B2', 'D3', 'F2'],
  F: ['F2', 'A2', 'C3', 'D3'],
  Fm: ['F2', 'Ab2', 'C3', 'B2'],
  A7: ['A2', 'C#3', 'E2', 'G2'],
  D7: ['D2', 'F#2', 'A2', 'C3'],
};
const walkBar = (ch: string): Lane => {
  const ns = WALK[ch].map(midi);
  return bar<number>(16, [[0, ns[0]], [4, ns[1]], [8, ns[2]], [12, ns[3]]]);
};

export const NEWYORK_ACT_C: ThemePattern = {
  tempoMs: 120,
  timbre: 'brass',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.4,
  melody: NEWYORK_ACT_A_MELODY,
  bass: bars(A_CHORDS, walkBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, strideChordBar),
  chordVoice: 'epiano',
  chordGain: 0.045,
  kit: {
    kick: hits('x.....x...x.....'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('x..xx..xx..xx..x'),
  },
  targetRms: 0.105,
};
