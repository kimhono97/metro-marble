/**
 * Seoul three-act BGM (P-009).
 * - Act A (traditional): the original gayageum theme in Semachi-jangdan (9/8 = 3+3+3) over the
 *   Pyeongjo pentatonic (C D E G A), grown to 20 bars. New phrases reuse the onset grid of the
 *   original bars so the groove never changes inside the loop.
 * - Act B (modern): an original 90s gayo / city-pop-revival piece in C major — Rhodes-style lead,
 *   held synth-pad chords (IV–iii–ii–V colours), synth bass and a light 4/4 kit. Quotes no song.
 * - Act C (finale): Act A's gayageum melody over Act B's pad and synth bass in a driving 9/8,
 *   with the janggu kept under a light kit, a whole tone higher and faster.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (gayageum, Semachi 9/8), 20 bars × 9 steps at 185 ms ≈ 33.3 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the original phrase */
const A_P = seq(`
  C4 .  D4 E4 .  G4 A4 G4 E4 |
  G4 .  E4 D4 .  C4 D4 .  .  |
  E4 .  G4 A4 .  C5 A4 G4 E4 |
  G4 E4 D4 C4 .  .  .  .  .  |
`);
/** Bars 5–8: the original answer */
const A_P2 = seq(`
  A4 .  C5 D5 .  C5 A4 G4 E4 |
  G4 .  A4 G4 E4 D4 E4 .  .  |
  C5 .  A4 G4 .  E4 D4 E4 G4 |
  C4 .  E4 C4 .  .  .  .  .  |
`);
/** Bars 9–12: contrast around A and G, on the onset grid of bars 5–8 */
const A_Q = seq(`
  A4 .  G4 E4 .  D4 E4 G4 A4 |
  G4 .  E4 D4 C4 D4 E4 .  .  |
  A4 .  C5 D5 .  C5 A4 G4 A4 |
  G4 .  E4 D4 .  .  .  .  .  |
`);
/** Bars 13–16: climbing answer on the onset grid of bars 1–4, leading back home */
const A_Q2 = seq(`
  D5 .  C5 A4 .  G4 A4 C5 D5 |
  E5 .  D5 C5 .  A4 C5 .  .  |
  D5 .  C5 A4 .  G4 E4 G4 A4 |
  G4 E4 D4 E4 .  .  .  .  .  |
`);

export const SEOUL_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_Q2, ...A_P];

/** Harmony keeps the original slot (beat 2 of every bar) */
const harmonyBars = (notes: string[]): Lane => bars(notes, (n) => bar<number>(9, [[3, midi(n)]]));

/** Bass keeps the original slots: beats 1 and 3, last bar of a phrase on beat 1 (or 1 and 2) */
const A_P_BASS = seq(`
  C3 .  .  .  .  .  G3 .  .  |
  A2 .  .  .  .  .  D3 .  .  |
  C3 .  .  .  .  .  E3 .  .  |
  G3 .  .  C3 .  .  .  .  .  |
`);
const A_P2_BASS = seq(`
  D3 .  .  .  .  .  G3 .  .  |
  A2 .  .  .  .  .  E3 .  .  |
  C3 .  .  .  .  .  G3 .  .  |
  C3 .  .  .  .  .  .  .  .  |
`);
const A_Q_BASS = seq(`
  A2 .  .  .  .  .  E3 .  .  |
  G3 .  .  .  .  .  D3 .  .  |
  A2 .  .  .  .  .  E3 .  .  |
  D3 .  .  .  .  .  .  .  .  |
`);
const A_Q2_BASS = seq(`
  D3 .  .  .  .  .  A3 .  .  |
  C3 .  .  .  .  .  G3 .  .  |
  D3 .  .  .  .  .  G3 .  .  |
  E3 .  .  G3 .  .  .  .  .  |
`);

/** Semachi janggu: Deong(1) - Deok(4) - Kung(6) - Kung(7) - Deok(9) */
const SEMACHI: ThemePattern['perc'] = ['D', null, null, 'T', null, 'K', 'K', null, 'T'];

export const SEOUL_ACT_A: ThemePattern = {
  tempoMs: 185,
  timbre: 'gayageum',
  barSteps: 9,
  melody: SEOUL_ACT_A_MELODY,
  harmony: [
    ...harmonyBars(['G3', 'G3', 'C4', 'G3']),
    ...harmonyBars(['G3', 'G3', 'C4', 'G3']),
    ...harmonyBars(['A3', 'G3', 'A3', 'G3']),
    ...harmonyBars(['C4', 'E4', 'C4', 'G3']),
    ...harmonyBars(['G3', 'G3', 'C4', 'G3']),
  ],
  bass: [...A_P_BASS, ...A_P2_BASS, ...A_Q_BASS, ...A_Q2_BASS, ...A_P_BASS],
  perc: SEMACHI,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern 90s gayo / city pop (C major), 16 bars × 16 steps at 143 ms (≈105 BPM) ≈ 36.6 s
// ---------------------------------------------------------------------------------------------

/** Pad voicings around E3–E4 */
const V: Record<string, number[]> = {
  Fmaj7: [53, 57, 60, 64],
  Em7: [52, 55, 59, 62],
  Dm7: [53, 57, 60, 62],
  G7sus4: [53, 55, 60, 62],
  G7: [53, 55, 59, 62],
  A7: [55, 57, 61, 64],
  Am7: [55, 57, 60, 64],
  Gsus4: [55, 60, 62, 67],
  G: [55, 59, 62, 67],
  Cadd9: [55, 60, 62, 64],
};

const ROOT: Record<string, number> = {
  Fmaj7: midi('F2'), Em7: midi('E2'), Dm7: midi('D2'), G7sus4: midi('G2'), G7: midi('G2'),
  A7: midi('A2'), Am7: midi('A2'), Gsus4: midi('G2'), G: midi('G2'), Cadd9: midi('C3'),
};

type BarHarmony = [string, string | null];

const B_PROGRESSION: BarHarmony[] = [
  ['Fmaj7', null], ['Em7', null], ['Dm7', null], ['G7sus4', 'G7'],
  ['Fmaj7', null], ['Em7', 'A7'], ['Dm7', null], ['G7sus4', 'G'],
  ['Am7', null], ['Em7', null], ['Fmaj7', null], ['Gsus4', 'G'],
  ['Am7', null], ['Em7', null], ['Fmaj7', 'G'], ['Cadd9', null],
];

/** Held pad: one chord per half bar when the harmony changes mid-bar */
const padBar = ([c1, c2]: BarHarmony) =>
  bar<number[]>(16, c2 ? [[0, V[c1]], [8, V[c2]]] : [[0, V[c1]]]);

/** 90s groove bass: root, the "a" of beat 1, octave pop on the "and" of 2, then the second chord */
const bassBar = ([c1, c2]: BarHarmony): Lane => {
  const r1 = ROOT[c1];
  const r2 = c2 ? ROOT[c2] : r1;
  return bar<number>(16, [[0, r1], [3, r1], [7, r1 + 12], [8, r2], [10, r2], [13, r2 + 12], [14, r2 + 7]]);
};

const B_MELODY = seq(`
  A4  .  .  C5  .  .  E5  .   .  .  D5 .   C5 .  .  .  |
  B4  .  .  .   .  .  G4  .   .  .  B4 .   D5 .  .  .  |
  C5  .  .  A4  .  .  F4  .   .  .  A4 .   C5 .  D5 .  |
  C5  .  .  .   .  .  .   .   B4 .  .  .   G4 .  .  .  |
  A4  .  .  C5  .  .  E5  .   .  .  G5 .   E5 .  .  .  |
  D5  .  .  .   B4 .  .   .   C#5 . .  .   E5 .  .  .  |
  F5  .  .  .   E5 .  D5  .   .  .  C5 .   A4 .  .  .  |
  C5  .  .  .   D5 .  .   .   B4 .  .  .   .  .  .  .  |
  E5  .  .  .   .  .  C5  .   .  .  E5 .   G5 .  .  .  |
  G5  .  .  .   E5 .  .   .   D5 .  .  .   B4 .  .  .  |
  C5  .  .  A4  .  .  C5  .   .  .  E5 .   F5 .  .  .  |
  D5  .  .  .   C5 .  .   .   B4 .  .  .   D5 .  .  .  |
  E5  .  .  .   .  .  G5  .   A5 .  .  .   G5 .  E5 .  |
  D5  .  .  .   .  .  B4  .   .  .  D5 .   E5 .  .  .  |
  C5  .  .  .   A4 .  .   .   B4 .  .  .   D5 .  .  .  |
  C5  .  .  .   .  .  .   .   .  .  .  .   .  .  .  .  |
`);

const B_KIT: DrumKit = {
  kick: hits('x..x...x..x.....'),
  snare: hits('....x.......x...'.repeat(7) + '....x.......x.xx' + '....x.......x...'.repeat(7) + '....x.....x.x.xx'),
  hat: hits('x.x.x.o.x.x.x.x.'),
};

export const SEOUL_ACT_B: ThemePattern = {
  tempoMs: 143,
  timbre: 'gayageum', // unused by the electric-piano lead, kept for the type
  barSteps: 16,
  lead: 'epiano',
  leadGain: 0.2,
  melody: B_MELODY,
  bass: bars(B_PROGRESSION, bassBar),
  bassVoice: 'synth',
  chords: bars(B_PROGRESSION, padBar),
  chordVoice: 'pad',
  chordGain: 0.045,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (gayageum) over Act B's pad and synth bass in a driving 9/8,
// janggu kept, +2 semitones (D), 20 bars × 9 steps at 160 ms = 28.8 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar under the Act A phrases (P, P2, Q, Q2, P) */
const C_CHORDS = [
  'Cadd9', 'G7sus4', 'Am7', 'G7sus4',
  'Dm7', 'Em7', 'Am7', 'Cadd9',
  'Am7', 'Cadd9', 'Dm7', 'G7sus4',
  'Dm7', 'Am7', 'Fmaj7', 'G7sus4',
  'Cadd9', 'G7sus4', 'Am7', 'G7sus4',
];

/** Driving triple-meter bass: every beat, octave pop on beat 2, fifth before the bar line */
const driveBar = (chord: string): Lane => {
  const r = ROOT[chord];
  return bar<number>(9, [[0, r], [2, r], [3, r + 12], [5, r], [6, r], [8, r + 7]]);
};

export const SEOUL_ACT_C: ThemePattern = {
  tempoMs: 160,
  timbre: 'gayageum',
  barSteps: 9,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  melody: SEOUL_ACT_A_MELODY,
  bass: bars(C_CHORDS, driveBar),
  bassVoice: 'synth',
  chords: bars(C_CHORDS, (c) => bar<number[]>(9, [[0, V[c]]])),
  chordVoice: 'pad',
  chordGain: 0.04,
  perc: SEMACHI,
  kit: {
    kick: hits('x........'),
    // Backbeat on beat 2 with a fill every fourth bar
    snare: hits('...x.....'.repeat(3) + '...x..xxx'),
    hat: hits('xxxxxxxxo'),
  },
  targetRms: 0.105,
};
