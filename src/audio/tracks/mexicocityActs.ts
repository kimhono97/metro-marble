/**
 * Mexico City three-act BGM (P-009). All material is original — no son, huapango or cumbia
 * standard is quoted.
 * - Act A (traditional): son jarocho / huapango in D major — an arpa jarocha lead over a leona-style
 *   bass, 12-step bars that swing between 6/8 and 3/4 (sesquialtera) with zapateado heel taps,
 *   16 bars × 12 steps at 150 ms = 28.8 s.
 * - Act B (modern): cumbia sonidera in A minor at ~94 BPM (160 ms per step), 16 bars × 16 steps =
 *   41.0 s — an accordion-like synth lead, off-beat keyboard chucks, a two-step bass and a güiro
 *   scrape on the hats.
 * - Act C (finale): Act A's melody a whole tone up (E major) on mariachi trumpets over a synth bass,
 *   jarana stabs and a cumbia-huapango kit, 16 bars × 12 steps at 135 ms = 25.9 s.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (son jarocho / huapango), 16 bars × 12 steps at 150 ms = 28.8 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: call over D – G – A7 – D */
const A_P = seq(`
  A5  .  F#5 .  D5  .  F#5 A5  .  D6  .  .   |
  B5  .  G5  .  D5  .  G5  B5  .  D6  .  B5  |
  C#6 .  A5  .  G5  .  E5  .   G5 .   A5 .   |
  F#5 .  E5  .  D5  .  .   .   .  .   A4 .   |
`);

/** Bars 5–8: answer over D – G – A7 – D, the 6/8 bars on dotted beats */
const A_Q = seq(`
  D5  .  F#5 .  A5  .  D6  .   C#6 .  B5  .  |
  B5  .  .   G5 .   .  D6  .   .   B5 .   .  |
  A5  .  G5  .  E5  .  C#5 .   E5  .  G5  .  |
  F#5 .  .   D5 .   .  D5  .   .   .  .   .  |
`);

/** Bars 9–12: verse over G – D – A7 – D */
const A_R = seq(`
  G5  .  B5  .  D6  .  B5  .   G5  .  D5  .  |
  F#5 .  A5  .  D6  .  A5  .   F#5 .  D5  .  |
  E5  .  G5  .  A5  .  C#6 .   A5  .  E5  .  |
  D5  .  .   F#5 .  .  A5  .   .   .  .   .  |
`);

/** Bars 13–16: turn through Bm – G – A7 – D, closing on the tonic */
const A_S = seq(`
  B5  .  .   A5 .   .  F#5 .   .   D5 .   .  |
  G5  .  A5  .  B5  .  D6  .   .   B5 .   .  |
  C#6 .  .   E6 .   .  C#6 .   A5  .  G5  .  |
  F#5 .  E5  .  D5  .  .   .   .   .  .   .  |
`);

export const MEXICOCITY_ACT_A_MELODY: Lane = [...A_P, ...A_Q, ...A_R, ...A_S];

const A_CHORDS = [
  'D', 'G', 'A7', 'D',
  'D', 'G', 'A7', 'D',
  'G', 'D', 'A7', 'D',
  'Bm', 'G', 'A7', 'D',
];

/** Leona-style bass: root on the one, fifth halfway through the bar */
const LEONA: Record<string, [string, string]> = {
  D: ['D3', 'A2'],
  G: ['G2', 'D3'],
  A7: ['A2', 'E3'],
  Bm: ['B2', 'F#3'],
};

/** Jarana strums (mid register) */
const JARANA: Record<string, number[]> = {
  D: [62, 66, 69],
  G: [62, 67, 71],
  A7: [61, 64, 67],
  Bm: [62, 66, 71],
};

const leonaBar = (ch: string): Lane => {
  const [r, f] = LEONA[ch].map(midi);
  return bar<number>(12, [[0, r], [6, f]]);
};
/** Strums on the off-beats of each 6/8 half */
const jaranaBar = (ch: string): (number[] | null)[] =>
  bar<number[]>(12, [[2, JARANA[ch]], [4, JARANA[ch]], [8, JARANA[ch]], [10, JARANA[ch]]]);

/** Zapateado: low stamp on each half, heel taps in between */
const ZAPATEADO: ThemePattern['perc'] = ['K', null, 'T', 'T', null, 'T', 'K', null, 'T', null, 'T', null];

export const MEXICOCITY_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'harp',
  barSteps: 12,
  lead: 'pluck',
  leadGain: 0.34,
  melody: MEXICOCITY_ACT_A_MELODY,
  bass: bars(A_CHORDS, leonaBar),
  chords: bars(A_CHORDS, jaranaBar),
  chordVoice: 'epiano',
  chordGain: 0.04,
  perc: ZAPATEADO,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern cumbia sonidera (A minor), 16 bars × 16 steps at 160 ms = 41.0 s
// ---------------------------------------------------------------------------------------------

const B_CHORDS = [
  'Am', 'G', 'F', 'E7',
  'Am', 'G', 'F', 'E7',
  'Dm', 'Am', 'Dm', 'Am',
  'F', 'G', 'E7', 'E7',
];

const B_ROOT: Record<string, number> = {
  Am: midi('A2'),
  G: midi('G2'),
  F: midi('F2'),
  E7: midi('E2'),
  Dm: midi('D2'),
};

/** Keyboard chucks */
const B_KEYS: Record<string, number[]> = {
  Am: [57, 60, 64],
  G: [55, 59, 62],
  F: [57, 60, 65],
  E7: [56, 59, 62],
  Dm: [57, 62, 65],
};

/** Accordion-like riff answering itself across each bar */
const B_RIFF: Record<string, string> = {
  Am: '. . A5 . C6 . B5 A5 . . E5 . A5 . . .',
  G: '. . G5 . B5 . A5 G5 . . D5 . G5 . . .',
  F: '. . F5 . A5 . G5 F5 . . C5 . F5 . . .',
  E7: '. . E5 . G#5 . B5 . D6 . C6 . B5 . G#5 .',
  Dm: '. . D5 . F5 . E5 D5 . . A4 . D5 . . .',
};

/** Two-step cumbia bass: root, fifth, root pickup */
const cumbiaBassBar = (r: number): Lane => bar<number>(16, [[0, r], [8, r + 7], [12, r]]);

const B_KIT: DrumKit = {
  kick: hits('x.......x.......'),
  snare: hits('....x.......x...'),
  // Güiro: a long scrape and two short ones per beat
  hat: hits('x.xxx.xxx.xxx.xo'),
};

export const MEXICOCITY_ACT_B: ThemePattern = {
  tempoMs: 160,
  timbre: 'harp',
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.2,
  melody: B_CHORDS.flatMap((ch) => seq(B_RIFF[ch])),
  bass: bars(B_CHORDS, (ch) => cumbiaBassBar(B_ROOT[ch])),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, (ch) => bar<number[]>(16, [[2, B_KEYS[ch]], [6, B_KEYS[ch]], [10, B_KEYS[ch]], [14, B_KEYS[ch]]])),
  chordVoice: 'epiano',
  chordGain: 0.035,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (+2 semitones, E major) on mariachi trumpets over a synth bass,
// jarana stabs and a cumbia-huapango kit, 16 bars × 12 steps at 135 ms = 25.9 s
// ---------------------------------------------------------------------------------------------

/** Bass walks root – fifth – octave through each bar */
const finaleBassBar = (ch: string): Lane => {
  const [r, f] = LEONA[ch].map(midi);
  return bar<number>(12, [[0, r - 12], [4, f - 12], [8, r]]);
};

export const MEXICOCITY_ACT_C: ThemePattern = {
  tempoMs: 135,
  timbre: 'brass',
  barSteps: 12,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.4,
  melody: MEXICOCITY_ACT_A_MELODY,
  bass: bars(A_CHORDS, finaleBassBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, jaranaBar),
  chordVoice: 'epiano',
  chordGain: 0.04,
  kit: {
    kick: hits('x.....x.....'),
    snare: hits('...x.....x..'.repeat(15) + '...x..x.xxxx'),
    hat: hits('x.xx.xx.xx.x'),
  },
  targetRms: 0.105,
};
