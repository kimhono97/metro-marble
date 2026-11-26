/**
 * Singapore three-act BGM (P-009).
 * - Act A (traditional): the original marimba theme (C major pentatonic over I–vi–IV–V) with the
 *   Malay kompang figure, grown to 16 bars: an answer over IV–V–iii–vi and a ii–V–iii–V contrast,
 *   every new bar on the onset grid of the matching original bar.
 * - Act B (modern): an original xinyao-style (80s Singapore campus folk) piece in C major —
 *   fingerpicked nylon-guitar arpeggios, a soft singing lead, warm bass and brushed percussion.
 * - Act C (finale): Act A's marimba melody over a held pad, driving synth bass and a pop kit with
 *   the kompang kept, a whole tone higher and faster.
 */
import { Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (marimba, C major pentatonic), 16 bars × 16 steps at 170 ms ≈ 43.5 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the original phrase (C – Am – F – G) */
const A_P = seq(`
  G4 .  A4 C5 A4 .  G4 E4  G4 .  C5 .   D5 C5 A4 .  |
  A4 .  C5 E5 D5 .  C5 A4  G4 A4 E4 .   A4 .  .  .  |
  C5 .  D5 E5 G5 .  E5 D5  C5 D5 E5 .   D5 .  C5 A4 |
  G4 .  A4 G4 E4 D4 E4 .   G4 .  D4 .   C4 .  .  .  |
`);
/** Bars 5–8: answer over F – G – Em – Am */
const A_P2 = seq(`
  A4 .  C5 D5 C5 .  A4 G4  A4 .  D5 .   E5 D5 C5 .  |
  D5 .  E5 G5 E5 .  D5 B4  A4 B4 G4 .   D5 .  .  .  |
  E5 .  G5 A5 G5 .  E5 D5  E5 G5 A5 .   G5 .  E5 D5 |
  C5 .  D5 C5 A4 G4 A4 .   C5 .  E4 .   A4 .  .  .  |
`);
/** Bars 9–12: contrast over Dm – G – Em – G, turning back home */
const A_Q = seq(`
  A4 .  C5 D5 C5 .  A4 F4  A4 .  D5 .   E5 D5 C5 .  |
  B4 .  D5 G5 F5 .  D5 B4  A4 B4 G4 .   B4 .  .  .  |
  G4 .  A4 B4 D5 .  E5 D5  B4 D5 E5 .   G5 .  E5 D5 |
  D5 .  E5 D5 B4 A4 G4 .   A4 .  B4 .   D5 .  .  .  |
`);

export const SINGAPORE_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

/** Off-beat chord plucks of the original (steps 2, 6, 10, 14; the last bar of a phrase stops at 10) */
const H_SLOTS = [[2, 6, 10, 14], [2, 6, 10, 14], [2, 6, 10, 14], [2, 6, 10]];
/** Root–fifth bass of the original (steps 0, 6, 8, 12) */
const B_SLOTS = [[0, 6, 8, 12], [0, 6, 8, 12], [0, 6, 8, 12], [0, 6, 8, 12]];
const phrase = (slots: number[][], notes: string[][]): Lane =>
  bars(notes, (barNotes, i) => bar<number>(16, slots[i].map((s, k) => [s, midi(barNotes[k])])));

const A_P_HARMONY = phrase(H_SLOTS, [['E4', 'G4', 'E4', 'G4'], ['C4', 'E4', 'C4', 'E4'], ['F4', 'A4', 'F4', 'A4'], ['D4', 'G4', 'D4']]);
const A_P_BASS = phrase(B_SLOTS, [['C3', 'G3', 'C3', 'G3'], ['A2', 'E3', 'A2', 'E3'], ['F2', 'C3', 'F2', 'C3'], ['G2', 'D3', 'G2', 'B2']]);

/** Kompang: open "tung" (K) and slapped "pak" (T) interlocking, with a shaker pickup */
const KOMPANG: ThemePattern['perc'] = ['K', null, 'T', 'T', null, 'T', 'K', null, 'K', null, 'T', 'T', null, 'T', null, 'H'];

export const SINGAPORE_ACT_A: ThemePattern = {
  tempoMs: 170,
  timbre: 'marimba',
  barSteps: 16,
  melody: SINGAPORE_ACT_A_MELODY,
  harmony: [
    ...A_P_HARMONY,
    ...phrase(H_SLOTS, [['F4', 'A4', 'F4', 'A4'], ['D4', 'G4', 'D4', 'G4'], ['E4', 'G4', 'E4', 'G4'], ['C4', 'E4', 'C4']]),
    ...phrase(H_SLOTS, [['F4', 'A4', 'F4', 'A4'], ['D4', 'G4', 'D4', 'G4'], ['E4', 'G4', 'E4', 'G4'], ['D4', 'G4', 'B3']]),
    ...A_P_HARMONY,
  ],
  bass: [
    ...A_P_BASS,
    ...phrase(B_SLOTS, [['F2', 'C3', 'F2', 'C3'], ['G2', 'D3', 'G2', 'D3'], ['E3', 'B2', 'E3', 'B2'], ['A2', 'E3', 'A2', 'E3']]),
    ...phrase(B_SLOTS, [['D3', 'A2', 'D3', 'A2'], ['G2', 'D3', 'G2', 'D3'], ['E3', 'B2', 'E3', 'B2'], ['G2', 'D3', 'G2', 'B2']]),
    ...A_P_BASS,
  ],
  perc: KOMPANG,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern xinyao folk (C major), 16 bars × 16 steps at 167 ms (≈90 BPM) ≈ 42.7 s
// ---------------------------------------------------------------------------------------------

/** Nylon-guitar voicings (G3–A4) for the fingerpicked arpeggios */
const GUITAR: Record<string, string[]> = {
  C: ['G3', 'C4', 'E4', 'G4'],
  G: ['G3', 'B3', 'D4', 'G4'],
  Am: ['A3', 'C4', 'E4', 'A4'],
  Em: ['G3', 'B3', 'E4', 'G4'],
  F: ['A3', 'C4', 'F4', 'A4'],
  Dm: ['A3', 'D4', 'F4', 'A4'],
};
const ROOT: Record<string, number> = {
  C: midi('C3'), G: midi('G2'), Am: midi('A2'), Em: midi('E2'), F: midi('F2'), Dm: midi('D3'),
};

const B_CHORDS = [
  'C', 'G', 'Am', 'Em',
  'F', 'C', 'Dm', 'G',
  'F', 'G', 'Em', 'Am',
  'Dm', 'G', 'C', 'C',
];

/** Travis-style picking between the bass notes: 2nd, 3rd, 2nd, 1st, 3rd, 4th, 3rd voice */
const pickBar = (chord: string): Lane => {
  const [n1, n2, n3, n4] = GUITAR[chord].map(midi);
  return bar<number>(16, [[2, n2], [4, n3], [6, n2], [8, n1], [10, n3], [12, n4], [14, n3]]);
};

const B_MELODY = seq(`
  E5  .  .  .   D5 .  C5  .   .  .  D5 .   E5 .  .  .  |
  D5  .  .  .   .  .  B4  .   .  .  .  .   G4 .  .  .  |
  C5  .  .  .   .  .  E5  .   .  .  D5 .   C5 .  .  .  |
  B4  .  .  .   .  .  .   .   G4 .  .  .   .  .  .  .  |
  A4  .  .  .   C5 .  .   .   F5 .  .  .   E5 .  .  .  |
  E5  .  .  .   .  .  D5  .   C5 .  .  .   G4 .  .  .  |
  A4  .  .  .   .  .  C5  .   D5 .  .  .   F5 .  .  .  |
  E5  .  .  .   D5 .  .   .   .  .  .  .   .  .  .  .  |
  C5  .  .  .   .  .  F5  .   .  .  E5 .   F5 .  .  .  |
  G5  .  .  .   .  .  F5  .   .  .  E5 .   D5 .  .  .  |
  E5  .  .  .   .  .  G5  .   .  .  .  .   B4 .  .  .  |
  C5  .  .  .   .  .  A4  .   .  .  C5 .   E5 .  .  .  |
  D5  .  .  .   .  .  F5  .   .  .  E5 .   D5 .  .  .  |
  B4  .  .  .   .  .  D5  .   .  .  G5 .   F5 .  .  .  |
  E5  .  .  .   .  .  .   .   C5 .  .  .   D5 .  .  .  |
  C5  .  .  .   .  .  .   .   .  .  .  .   .  .  .  .  |
`);

export const SINGAPORE_ACT_B: ThemePattern = {
  tempoMs: 167,
  timbre: 'harp', // nylon-guitar arpeggios in the harmony lane
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.13,
  melody: B_MELODY,
  harmony: bars(B_CHORDS, pickBar),
  bass: bars(B_CHORDS, (c) => bar<number>(16, [[0, ROOT[c]], [8, ROOT[c] + 7]])),
  // Brushed acoustic feel: soft low drum, wooden rim on the backbeat, brush ticks. The pop kit's
  // noise snare spiked far above this quiet mix once the loop was levelled to the target RMS.
  perc: ['K', null, 'H', null, 'T', null, 'H', null, 'K', null, 'H', null, 'T', null, 'H', 'H'],
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (marimba) over a held pad, driving synth bass and a pop kit,
// kompang kept, +2 semitones (D), 16 bars × 16 steps at 155 ms ≈ 39.7 s
// ---------------------------------------------------------------------------------------------

const PAD: Record<string, number[]> = {
  C: [52, 55, 60, 64],
  Am: [52, 57, 60, 64],
  F: [53, 57, 60, 65],
  G: [55, 59, 62, 67],
  Em: [52, 55, 59, 64],
  Dm: [53, 57, 62, 65],
};

const C_CHORDS = [
  'C', 'Am', 'F', 'G',
  'F', 'G', 'Em', 'Am',
  'Dm', 'G', 'Em', 'G',
  'C', 'Am', 'F', 'G',
];

/** Driving eighth-note bass with octave pops */
const driveBar = (chord: string): Lane => {
  const r = ROOT[chord];
  return bar<number>(16, [[0, r], [2, r], [4, r + 12], [6, r], [8, r], [10, r], [12, r + 12], [14, r + 7]]);
};

export const SINGAPORE_ACT_C: ThemePattern = {
  tempoMs: 155,
  timbre: 'marimba',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  melody: SINGAPORE_ACT_A_MELODY,
  bass: bars(C_CHORDS, driveBar),
  bassVoice: 'synth',
  chords: bars(C_CHORDS, (c) => bar<number[]>(16, [[0, PAD[c]]])),
  chordVoice: 'pad',
  chordGain: 0.04,
  perc: KOMPANG,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(7) + '....x...x.x.xxxx'),
    hat: hits('xxxxxxxxxxxxxxox'),
  },
  targetRms: 0.105,
};
