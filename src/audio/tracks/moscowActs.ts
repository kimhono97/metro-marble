/**
 * Moscow three-act BGM (P-009).
 * - Act A (traditional): the original A-minor balalaika theme with its oom-pah dance pulse, grown
 *   to 16 bars: an answer in the relative major and a D harmonic-minor contrast, every new bar
 *   on the onset grid of the matching original bar so the groove never changes.
 * - Act B (modern): an original 80s Soviet synth-pop piece in A minor — bright synth lead, brassy
 *   held pad, pumping eighth-note synth bass, drum-machine backbeat. Quotes no existing song.
 * - Act C (finale): Act A's balalaika melody over Act B's pad and pumping bass, the dance pulse
 *   kept under a four-on-the-floor kit, a whole tone higher and faster.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (balalaika, A minor), 16 bars × 16 steps at 175 ms = 44.8 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the original phrase */
const A_P = seq(`
  A3 .  C4 E4 D4 .  C4 B3  A3 .  G#3 A3 C4 .  .  .  |
  E4 .  F4 E4 D4 .  C4 B3  C4 B3 A3  .  A3 .  .  .  |
  F4 .  A4 C5 B4 .  A4 G4  A4 B4 C5  .  D5 .  C5 B4 |
  A4 G#4 A4 . E4 .  C4 D4  E4 .  B3  .  A3 .  .  .  |
`);
/** Bars 5–8: answer in the relative major, ending on the dominant */
const A_P2 = seq(`
  C4 .  E4 G4 F4 .  E4 D4  C4 .  B3 C4  E4 .  .  .  |
  G4 .  A4 G4 F4 .  E4 D4  E4 D4 C4 .   E4 .  .  .  |
  A4 .  C5 E5 D5 .  C5 B4  C5 D5 E5 .   F5 .  E5 D5 |
  C5 B4 C5 .  G4 .  E4 F4  G4 .  D4 .   E4 .  .  .  |
`);
/** Bars 9–12: D harmonic-minor contrast, turning back to the dominant */
const A_Q = seq(`
  D4 .  F4 A4 G4 .  F4 E4  D4 .  C#4 D4 F4 .  .  .  |
  A4 .  A#4 A4 G4 . F4 E4  F4 E4 D4  .  D4 .  .  .  |
  G4 .  A#4 D5 C5 . A#4 A4 A#4 C5 D5 .  E5 .  D5 C#5 |
  E4 D4 E4 .  B3 .  G#3 A3 B3 .  D4  .  E4 .  .  .  |
`);

export const MOSCOW_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

/** Harmony and bass keep the original slots of each bar position in a phrase */
const H_SLOTS = [[3, 7, 11], [3, 7, 11], [3, 7, 11, 14], [3, 7, 11]];
const B_SLOTS = [[0, 4, 8, 12], [0, 4, 8, 12], [0, 4, 8, 12], [0, 4, 8]];
const phrase = (slots: number[][], notes: string[][]): Lane =>
  bars(notes, (barNotes, i) => bar<number>(16, slots[i].map((s, k) => [s, midi(barNotes[k])])));

const A_P_HARMONY = phrase(H_SLOTS, [['C4', 'E4', 'C4'], ['D4', 'F4', 'B3'], ['F4', 'A4', 'D4', 'G4'], ['E4', 'B3', 'C4']]);
const A_P_BASS = phrase(B_SLOTS, [['A2', 'E3', 'G#2', 'A2'], ['C3', 'D3', 'E3', 'A2'], ['F2', 'C3', 'G2', 'D3'], ['E2', 'B2', 'A2']]);

/** Strummed oom-pah: low drum on the beat, rim ticks on the off-beats */
const OOM_PAH: ThemePattern['perc'] = ['K', null, 'T', null, 'K', null, 'T', 'T', 'K', null, 'T', null, 'K', 'T', 'T', null];

export const MOSCOW_ACT_A: ThemePattern = {
  tempoMs: 175,
  timbre: 'balalaika',
  barSteps: 16,
  melody: MOSCOW_ACT_A_MELODY,
  harmony: [
    ...A_P_HARMONY,
    ...phrase(H_SLOTS, [['E4', 'G4', 'E4'], ['D4', 'G4', 'B3'], ['E4', 'A4', 'F4', 'G4'], ['B3', 'E4', 'B3']]),
    ...phrase(H_SLOTS, [['D4', 'F4', 'D4'], ['A#3', 'D4', 'A3'], ['A#3', 'D4', 'G4', 'E4'], ['G#3', 'B3', 'E4']]),
    ...A_P_HARMONY,
  ],
  bass: [
    ...A_P_BASS,
    ...phrase(B_SLOTS, [['C3', 'G3', 'E3', 'C3'], ['G2', 'D3', 'B2', 'G2'], ['A2', 'E3', 'D3', 'G2'], ['C3', 'G2', 'E2']]),
    ...phrase(B_SLOTS, [['D3', 'A2', 'C#3', 'D3'], ['A#2', 'F3', 'A2', 'D3'], ['G2', 'D3', 'A2', 'E3'], ['E2', 'B2', 'E3']]),
    ...A_P_BASS,
  ],
  perc: OOM_PAH,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern 80s Soviet synth-pop (A minor), 16 bars × 16 steps at 125 ms (120 BPM) = 32 s
// ---------------------------------------------------------------------------------------------

/** Brassy pad voicings around E3–F4 */
const V: Record<string, number[]> = {
  Am: [52, 57, 60, 64],
  F: [53, 57, 60, 65],
  C: [52, 55, 60, 64],
  G: [55, 59, 62, 67],
  E: [52, 56, 59, 64],
  Dm: [53, 57, 62, 65],
  Gm: [55, 58, 62, 67],
};

const ROOT: Record<string, number> = {
  Am: midi('A2'), F: midi('F2'), C: midi('C3'), G: midi('G2'), E: midi('E2'), Dm: midi('D3'), Gm: midi('G2'),
};

const B_CHORDS = [
  'Am', 'F', 'C', 'G',
  'Am', 'F', 'C', 'E',
  'Dm', 'Am', 'Dm', 'E',
  'F', 'G', 'Am', 'E',
];

const B_MELODY = seq(`
  E5  .  .  .   .  .  C5  .   .  .  D5 .   E5 .  .  .  |
  F5  .  .  .   E5 .  .   .   C5 .  .  .   A4 .  .  .  |
  G4  .  .  .   .  .  C5  .   .  .  E5 .   D5 .  C5 .  |
  D5  .  .  .   .  .  .   .   B4 .  .  .   G4 .  .  .  |
  E5  .  .  .   .  .  C5  .   .  .  D5 .   E5 .  G5 .  |
  A5  .  .  .   G5 .  .   .   F5 .  .  .   E5 .  .  .  |
  G5  .  .  .   E5 .  .   .   C5 .  .  .   E5 .  .  .  |
  B4  .  .  .   .  .  .   .   G#4 . .  .   B4 .  .  .  |
  F5  .  .  .   .  .  E5  .   D5 .  .  .   A4 .  .  .  |
  C5  .  .  .   .  .  B4  .   A4 .  .  .   E5 .  .  .  |
  D5  .  .  .   F5 .  .   .   A5 .  .  .   G5 .  F5 .  |
  E5  .  .  .   .  .  .   .   G#5 . .  .   E5 .  .  .  |
  A5  .  .  .   G5 .  F5  .   E5 .  .  .   C5 .  .  .  |
  D5  .  .  .   B4 .  .   .   G4 .  .  .   B4 .  D5 .  |
  C5  .  .  .   .  .  A4  .   .  .  C5 .   E5 .  .  .  |
  G#4 .  .  .   .  .  .   .   B4 .  .  .   .  .  .  .  |
`);

/** Pumping eighth-note synth-pop bass with octave jumps */
const pumpBar = (chord: string): Lane => {
  const r = ROOT[chord];
  return bar<number>(16, [[0, r], [2, r], [4, r + 12], [6, r], [8, r], [10, r], [12, r + 12], [14, r]]);
};

const B_KIT: DrumKit = {
  kick: hits('x.......x.x.....'),
  snare: hits('....x.......x...'.repeat(7) + '....x.......xxxx'),
  hat: hits('x.x.x.x.x.x.x.x.'),
};

export const MOSCOW_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'balalaika', // unused by the synth lead, kept for the type
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.15,
  melody: B_MELODY,
  bass: bars(B_CHORDS, pumpBar),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, (c) => bar<number[]>(16, [[0, V[c]]])),
  chordVoice: 'pad',
  chordGain: 0.045,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (balalaika) over Act B's pad and pumping bass, oom-pah kept,
// +2 semitones (B minor), 16 bars × 16 steps at 160 ms ≈ 41 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar under the Act A phrases (P, P2, Q, P) */
const C_CHORDS = [
  'Am', 'E', 'F', 'E',
  'C', 'G', 'Am', 'E',
  'Dm', 'Dm', 'Gm', 'E',
  'Am', 'E', 'F', 'E',
];

export const MOSCOW_ACT_C: ThemePattern = {
  tempoMs: 160,
  timbre: 'balalaika',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  melody: MOSCOW_ACT_A_MELODY,
  bass: bars(C_CHORDS, pumpBar),
  bassVoice: 'synth',
  chords: bars(C_CHORDS, (c) => bar<number[]>(16, [[0, V[c]]])),
  chordVoice: 'pad',
  chordGain: 0.04,
  perc: OOM_PAH,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(7) + '....x...x.x.xxxx'),
    hat: hits('xxxxxxxxxxxxxxox'),
  },
  targetRms: 0.105,
};
