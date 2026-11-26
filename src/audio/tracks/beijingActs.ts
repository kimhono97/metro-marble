/**
 * Beijing three-act BGM (P-009).
 * - Act A (traditional): the original guzheng theme in the Gong-mode pentatonic (G A B D E),
 *   Jiangnan Sizhu phrasing, grown to 16 bars. The original bass and muyu ran in 12- and 6-step
 *   cycles against the 16-step bar; here they keep that dotted 3-step feel but restart every bar,
 *   and new phrases reuse the original onset grid, so the groove never shifts inside the loop.
 * - Act B (modern): an original guofeng-pop piece in G major — breathy synth lead over the
 *   Em–C–G–D family, guzheng cascades between phrases, held pad, synth bass, slow R&B kit.
 * - Act C (finale): Act A's guzheng melody over Act B's pad and a driving synth bass, muyu kept
 *   under a four-on-the-floor kit, a whole tone higher and faster.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (guzheng, G gong mode), 16 bars × 16 steps at 170 ms ≈ 43.5 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the original phrase */
const A_P = seq(`
  G4 .  A4 B4 D5 .  B4 A4  G4 A4 B4 .   A4 .  G4 .  |
  E4 .  G4 A4 G4 .  E4 D4  E4 .  G4 .   D4 .  .  .  |
  G4 A4 B4 D5 E5 .  D5 B4  D5 .  E5 G5  E5 .  D5 B4 |
  A4 .  B4 A4 G4 E4 D4 E4  G4 .  .  .   .  .  .  .  |
`);
/** Bars 5–8: answer a fourth higher, same onset grid as bars 1–4 */
const A_P2 = seq(`
  D5 .  E5 G5 E5 .  D5 B4  A4 B4 D5 .   B4 .  A4 .  |
  B4 .  D5 E5 D5 .  B4 A4  G4 .  A4 .   E4 .  .  .  |
  E4 G4 A4 B4 D5 .  B4 A4  B4 .  D5 E5  D5 .  B4 A4 |
  G4 .  A4 G4 E4 D4 E4 D4  G4 .  .  .   .  .  .  .  |
`);
/** Bars 9–12: contrast leaning on E (the yu degree), same onset grid */
const A_Q = seq(`
  E4 .  G4 A4 B4 .  A4 G4  E4 G4 A4 .   G4 .  E4 .  |
  D4 .  E4 G4 E4 .  D4 B3  D4 .  E4 .   B3 .  .  .  |
  A4 B4 D5 E5 G5 .  E5 D5  E5 .  G5 A5  G5 .  E5 D5 |
  B4 .  A4 G4 E4 D4 E4 D4  E4 .  .  .   .  .  .  .  |
`);

export const BEIJING_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

/** Harmony slots of the original four bars, reused for every phrase */
const HARMONY_SLOTS = [
  [1, 5, 10, 13],
  [1, 5, 9],
  [1, 5, 9, 13],
  [1, 5],
];
const harmonyPhrase = (notes: string[][]): Lane =>
  bars(notes, (barNotes, i) => bar<number>(16, HARMONY_SLOTS[i].map((s, k) => [s, midi(barNotes[k])])));

/** Dotted 3-step bass pulse restarting every bar: root, fifth, octave, fifth, root */
const DOTTED: Record<string, string[]> = {
  G: ['G2', 'D3', 'G3', 'D3', 'G2'],
  Em: ['E3', 'B2', 'E3', 'B2', 'E3'],
  C: ['C3', 'G3', 'C3', 'G3', 'C3'],
  D: ['D3', 'A3', 'D3', 'A3', 'D3'],
};
const dottedBass = (chord: string): Lane =>
  bar<number>(16, [0, 3, 6, 9, 12].map((s, k) => [s, midi(DOTTED[chord][k])]));

const A_CHORDS = ['G', 'Em', 'G', 'D', 'G', 'Em', 'C', 'G', 'Em', 'D', 'C', 'D', 'G', 'Em', 'G', 'D'];

/** Muyu / tanggu figure of the original, restarting every bar */
const A_PERC: ThemePattern['perc'] = [
  'K', null, 'T', 'K', null, 'T', 'K', null, 'T', 'K', null, 'T', 'K', null, 'T', null,
];

export const BEIJING_ACT_A: ThemePattern = {
  tempoMs: 170,
  timbre: 'guzheng',
  barSteps: 16,
  melody: BEIJING_ACT_A_MELODY,
  harmony: [
    ...harmonyPhrase([['D4', 'D4', 'D4', 'D4'], ['B3', 'D4', 'B3'], ['D4', 'G4', 'G4', 'E4'], ['D4', 'B3']]),
    ...harmonyPhrase([['B3', 'D4', 'B3', 'D4'], ['G3', 'B3', 'G3'], ['D4', 'G4', 'G4', 'E4'], ['D4', 'B3']]),
    ...harmonyPhrase([['B3', 'E4', 'B3', 'E4'], ['A3', 'D4', 'A3'], ['E4', 'A4', 'A4', 'G4'], ['D4', 'B3']]),
    ...harmonyPhrase([['D4', 'D4', 'D4', 'D4'], ['B3', 'D4', 'B3'], ['D4', 'G4', 'G4', 'E4'], ['D4', 'B3']]),
  ],
  bass: bars(A_CHORDS, dottedBass),
  perc: A_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern guofeng pop (G major), 16 bars × 16 steps at 187 ms (≈80 BPM) ≈ 47.9 s
// ---------------------------------------------------------------------------------------------

const V: Record<string, number[]> = {
  Em7: [52, 55, 59, 62],
  Cadd9: [55, 60, 62, 64],
  Gadd9: [55, 57, 59, 62],
  D: [54, 57, 62, 66],
  Bm7: [54, 57, 59, 62],
  Gsus4: [55, 60, 62, 67],
  G: [55, 59, 62, 67],
};

const ROOT: Record<string, number> = {
  Em7: midi('E2'), Cadd9: midi('C3'), Gadd9: midi('G2'), D: midi('D3'), Bm7: midi('B2'),
  Gsus4: midi('G2'), G: midi('G2'),
};

/** Guzheng cascade at the end of each bar, falling through the pentatonic from a chord tone */
const CASCADE: Record<string, string[]> = {
  Em7: ['E5', 'D5', 'B4', 'G4'],
  Cadd9: ['G5', 'E5', 'D5', 'B4'],
  Gadd9: ['D5', 'B4', 'A4', 'G4'],
  D: ['E5', 'D5', 'A4', 'F#4'],
  Bm7: ['D5', 'B4', 'A4', 'F#4'],
  Gsus4: ['D5', 'C5', 'A4', 'G4'],
  G: ['B4', 'A4', 'G4', 'D4'],
};

const B_CHORDS = [
  'Em7', 'Cadd9', 'Gadd9', 'D',
  'Em7', 'Cadd9', 'Gadd9', 'D',
  'Cadd9', 'D', 'Bm7', 'Em7',
  'Cadd9', 'D', 'Gsus4', 'G',
];

const B_MELODY = seq(`
  B4  .  .  .   .  .  D5  .   E5 .  .  .   D5 .  B4 .  |
  A4  .  .  .   .  .  G4  .   E4 .  .  .   G4 .  .  .  |
  B4  .  .  .   D5 .  .   .   G5 .  .  .   E5 .  D5 .  |
  E5  .  .  .   .  .  D5  .   .  .  .  .   A4 .  .  .  |
  B4  .  .  .   .  .  D5  .   E5 .  .  .   G5 .  E5 .  |
  D5  .  .  .   .  .  E5  .   G5 .  .  .   A5 .  .  .  |
  G5  .  .  .   E5 .  D5  .   B4 .  .  .   D5 .  .  .  |
  A4  .  .  .   .  .  .   .   .  .  .  .   .  .  .  .  |
  E5  .  .  .   .  .  G5  .   A5 .  .  .   G5 .  E5 .  |
  D5  .  .  .   .  .  E5  .   F#5 . .  .   E5 .  D5 .  |
  D5  .  .  .   B4 .  .   .   A4 .  .  .   B4 .  D5 .  |
  E5  .  .  .   .  .  .   .   .  .  .  .   D5 .  E5 .  |
  G5  .  .  .   .  .  E5  .   D5 .  .  .   E5 .  G5 .  |
  A5  .  .  .   .  .  G5  .   E5 .  .  .   D5 .  E5 .  |
  D5  .  .  .   .  .  .   .   E5 .  .  .   D5 .  .  .  |
  B4  .  .  .   .  .  .   .   G4 .  .  .   .  .  .  .  |
`);

/** Slow R&B bass: root, pickup, root and fifth on beat 3, octave lead-in */
const rnbBass = (chord: string): Lane => {
  const r = ROOT[chord];
  return bar<number>(16, [[0, r], [6, r], [8, r], [11, r + 7], [14, r + 12]]);
};

const B_KIT: DrumKit = {
  kick: hits('x......x..x.....'),
  snare: hits('....x.......x...'.repeat(3) + '....x.......x.xx'),
  hat: hits('x.x.x.x.x.x.x.o.'),
};

export const BEIJING_ACT_B: ThemePattern = {
  tempoMs: 187,
  timbre: 'guzheng', // the cascades in the harmony lane
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.14,
  melody: B_MELODY,
  harmony: bars(B_CHORDS, (c) => bar<number>(16, CASCADE[c].map((n, k) => [12 + k, midi(n)]))),
  bass: bars(B_CHORDS, rnbBass),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, (c) => bar<number[]>(16, [[0, V[c]]])),
  chordVoice: 'pad',
  chordGain: 0.045,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (guzheng) over Act B's pad and a driving synth bass,
// muyu kept, +2 semitones (A), 16 bars × 16 steps at 155 ms ≈ 39.7 s
// ---------------------------------------------------------------------------------------------

const C_VOICING: Record<string, string> = { G: 'Gadd9', Em: 'Em7', C: 'Cadd9', D: 'D' };

/** Driving eighth-note bass with octave pops */
const driveBar = (chord: string): Lane => {
  const r = ROOT[C_VOICING[chord]];
  return bar<number>(16, [[0, r], [2, r], [4, r + 12], [6, r], [8, r], [10, r], [12, r + 12], [14, r + 7]]);
};

export const BEIJING_ACT_C: ThemePattern = {
  tempoMs: 155,
  timbre: 'guzheng',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  melody: BEIJING_ACT_A_MELODY,
  bass: bars(A_CHORDS, driveBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, (c) => bar<number[]>(16, [[0, V[C_VOICING[c]]]])),
  chordVoice: 'pad',
  chordGain: 0.04,
  perc: A_PERC,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(7) + '....x...x.x.xxxx'),
    hat: hits('xxxxxxxxxxxxxxox'),
  },
  targetRms: 0.105,
};
