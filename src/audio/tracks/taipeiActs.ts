/**
 * Taipei three-act BGM (P-009). All material is original.
 * - Act A (traditional): an erhu-style sustained lead over guzheng arpeggios in G major pentatonic
 *   (G – Em – C – D), 16 bars × 16 steps at 160 ms (94 BPM) = 40.96 s, with a temple drum and
 *   muyu woodblock pulse.
 * - Act B (modern): night-market city pop in G major at 125 ms (120 BPM) = 32.0 s — syncopated
 *   electric-piano lead over major-seventh pads (ii – V – I turns), plucky synth bass and kit.
 * - Act C (finale): Act A's melody lifted a whole tone (+2 semitones, A major) over Act B's pads,
 *   synth bass and kit with the temple percussion kept, 16 bars × 16 steps at 140 ms = 35.84 s.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (erhu & guzheng), 16 bars × 16 steps at 160 ms = 40.96 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: pentatonic statement (G – Em – C – D) */
const A_P = seq(`
  D5  .  E5  G5   A5  .  G5  E5   D5  .  B4  .    D5  .  .  .  |
  E5  .  G5  A5   B5  .  A5  G5   E5  .  D5  .    E5  .  .  .  |
  G5  .  E5  D5   C5  .  D5  E5   G5  .  A5  .    G5  .  .  .  |
  A5  .  G5  E5   D5  .  E5  A4   D5  .  .   .    .   .  .  .  |
`);

/** Bars 5–8: rising answer (Am – Em – C – D) */
const A_P2 = seq(`
  C6  .  A5  G5   E5  .  G5  A5   C6  .  D6  .    A5  .  .  .  |
  B5  .  A5  G5   E5  .  D5  E5   G5  .  E5  .    B4  .  .  .  |
  E5  .  G5  A5   G5  .  E5  D5   C5  .  D5  E5   G5  .  .  .  |
  A5  .  B5  A5   G5  .  E5  .    D5  .  E5  .    D5  .  .  .  |
`);

/** Bars 9–12: high lantern-lit contrast (C – G – Am – D) */
const A_Q = seq(`
  E6  .  D6  C6   A5  .  G5  .    E5  .  G5  A5   C6  .  .  .  |
  D6  .  B5  A5   G5  .  A5  .    B5  .  D6  .    G5  .  .  .  |
  A5  .  C6  A5   G5  .  E5  .    D5  .  E5  G5   A5  .  .  .  |
  D6  .  C6  A5   G5  .  E5  D5   E5  .  A4  .    D5  .  .  .  |
`);

/** Bars 13–16: statement again, closing on the tonic (G – Em – C – D → G) */
const A_END = seq(`
  D5  .  E5  G5   A5  .  G5  E5   D5  .  B4  .    D5  .  .  .  |
  E5  .  G5  A5   B5  .  A5  G5   E5  .  D5  .    E5  .  .  .  |
  G5  .  E5  D5   C5  .  D5  E5   G5  .  A5  .    G5  .  .  .  |
  A5  .  G5  E5   D5  .  B4  A4   G4  .  .   .    .   .  .  .  |
`);

export const TAIPEI_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_END];

const A_CHORDS = [
  'G', 'Em', 'C', 'D',
  'Am', 'Em', 'C', 'D',
  'C', 'G', 'Am', 'D',
  'G', 'Em', 'C', 'D',
];

const GUZHENG_ARP: Record<string, string[]> = {
  G: ['G3', 'D4', 'G4', 'B4'],
  Em: ['E3', 'B3', 'E4', 'G4'],
  C: ['C4', 'G4', 'C5', 'E5'],
  D: ['D4', 'A4', 'D5', 'F#5'],
  Am: ['A3', 'E4', 'A4', 'C5'],
};

const ARP_SLOTS = [0, 4, 8, 12];
const arpBar = (ch: string): Lane => {
  const ns = GUZHENG_ARP[ch].map(midi);
  return bar<number>(16, ARP_SLOTS.map((s, k) => [s, ns[k]]));
};

const BASS_ROOT: Record<string, [string, string]> = {
  G: ['G2', 'D3'],
  Em: ['E2', 'B2'],
  C: ['C3', 'G2'],
  D: ['D2', 'A2'],
  Am: ['A2', 'E2'],
  Cmaj7: ['C3', 'G2'],
  Bm7: ['B2', 'F#2'],
  Em7: ['E2', 'B2'],
  Am7: ['A2', 'E2'],
  D7: ['D2', 'A2'],
  Gmaj7: ['G2', 'D3'],
};
const bassBarA = (ch: string): Lane => {
  const [r, f] = BASS_ROOT[ch].map(midi);
  return bar<number>(16, [[0, r], [8, f]]);
};

/** Temple drum with muyu woodblock ticks */
const TEMPLE_PERC: ThemePattern['perc'] = [
  'K', null, 'W', null, 'T', null, 'W', null, 'K', null, 'W', 'W', 'T', null, 'W', null,
];

export const TAIPEI_ACT_A: ThemePattern = {
  tempoMs: 160,
  timbre: 'guzheng',
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.22,
  melody: TAIPEI_ACT_A_MELODY,
  harmony: bars(A_CHORDS, arpBar),
  bass: bars(A_CHORDS, bassBarA),
  perc: TEMPLE_PERC,
  targetRms: 0.1,
};

export const TAIPEI_THEME: ThemePattern = TAIPEI_ACT_A;

// ---------------------------------------------------------------------------------------------
// Act B — modern (night-market city pop in G major), 16 bars × 16 steps at 125 ms = 32.0 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4 (Cmaj7 – Bm7 – Em7 – Am7) */
const B_P = seq(`
  .   .  E5  .    G5  .  B5  A5   .   .  G5  .    E5  .  .   .  |
  .   .  D5  .    F#5 .  A5  .    B5  .  .   .    .   .  .   .  |
  .   .  G5  .    B5  .  D6  B5   .   .  A5  .    G5  .  E5  .  |
  .   .  C5  .    E5  .  G5  .    A5  .  .   .    .   .  .   .  |
`);

/** Bars 5–8 (Am7 – D7 – Gmaj7 – Em7) */
const B_P2 = seq(`
  .   .  A5  .    C6  .  B5  A5   .   .  G5  .    E5  .  .   .  |
  .   .  F#5 .    A5  .  C6  .    D6  .  .   .    .   .  .   .  |
  .   .  B5  .    A5  .  G5  F#5  .   .  D5  .    G5  .  .   .  |
  .   .  E5  .    G5  .  B5  .    A5  .  G5  .    E5  .  .   .  |
`);

/** Bars 9–12 (Cmaj7 – D7 – Bm7 – Em7) */
const B_Q = seq(`
  E6  .  .   D6   B5  .  G5  .    A5  .  .   G5   E5  .  .   .  |
  F#5 .  .   A5   D6  .  C6  .    A5  .  .   F#5  D5  .  .   .  |
  D6  .  .   B5   A5  .  F#5 .    B5  .  D6  .    F#5 .  .   .  |
  G5  .  .   B5   E6  .  D6  .    B5  .  G5  .    E5  .  .   .  |
`);

/** Bars 13–16 (Am7 – D7 – Gmaj7 – Gmaj7) */
const B_END = seq(`
  .   .  A5  .    C6  .  B5  A5   .   .  G5  .    E5  .  .   .  |
  .   .  F#5 .    A5  .  C6  .    D6  .  .   .    .   .  .   .  |
  .   .  B5  .    D6  .  B5  A5   G5  .  D5  .    B4  .  .   .  |
  G5  .  .   .    .   .  .   .    .   .  .   .    .   .  .   .  |
`);

const B_CHORDS = [
  'Cmaj7', 'Bm7', 'Em7', 'Am7',
  'Am7', 'D7', 'Gmaj7', 'Em7',
  'Cmaj7', 'D7', 'Bm7', 'Em7',
  'Am7', 'D7', 'Gmaj7', 'Gmaj7',
];

const PAD_CHORDS: Record<string, string[]> = {
  // Act B city-pop sevenths
  Cmaj7: ['B3', 'E4', 'G4'],
  Bm7: ['A3', 'D4', 'F#4'],
  Em7: ['G3', 'B3', 'D4'],
  Am7: ['G3', 'C4', 'E4'],
  D7: ['F#3', 'C4', 'D4'],
  Gmaj7: ['F#3', 'B3', 'D4'],
  // Act C pads under the Act A melody
  G: ['B3', 'D4', 'G4'],
  Em: ['B3', 'E4', 'G4'],
  C: ['C4', 'E4', 'G4'],
  D: ['A3', 'D4', 'F#4'],
  Am: ['A3', 'C4', 'E4'],
};

const padBar = (ch: string): (number[] | null)[] =>
  bar<number[]>(16, [
    [0, PAD_CHORDS[ch].map(midi)],
    [8, PAD_CHORDS[ch].map(midi)],
  ]);

const bassBarB = (ch: string): Lane => {
  const [r, f] = BASS_ROOT[ch].map(midi);
  return bar<number>(16, [[0, r], [3, r], [6, f], [8, r], [11, r], [14, f]]);
};

const B_DRUMS: DrumKit = {
  kick: hits('x..x ..x. x... ..x.'),
  snare: hits('.... x... .... x...'),
  hat: hits('x.x. x.x. x.x. x.x.'),
};

export const TAIPEI_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'lounge',
  barSteps: 16,
  lead: 'epiano',
  leadGain: 0.24,
  melody: [...B_P, ...B_P2, ...B_Q, ...B_END],
  chords: bars(B_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.04,
  bass: bars(B_CHORDS, bassBarB),
  bassVoice: 'synth',
  kit: B_DRUMS,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale (Act A melody +2 semitones over the city-pop groove), 16 bars × 16 steps = 35.84 s
// ---------------------------------------------------------------------------------------------

export const TAIPEI_ACT_C: ThemePattern = {
  tempoMs: 140,
  timbre: 'guzheng',
  barSteps: 16,
  transpose: 2,
  lead: 'synthLead',
  leadGain: 0.26,
  // Keeps exact melody reference for tests/bgm.test.ts Act C identity check
  melody: TAIPEI_ACT_A_MELODY,
  harmony: bars(A_CHORDS, arpBar),
  chords: bars(A_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.036,
  bass: bars(A_CHORDS, bassBarB),
  bassVoice: 'synth',
  perc: TEMPLE_PERC,
  kit: {
    kick: hits('x... x... x... x.x.'),
    snare: hits('.... x... .... x...'),
    hat: hits('x.x. x.x. x.x. x.x.'),
  },
  targetRms: 0.105,
};
