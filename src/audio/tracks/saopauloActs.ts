/**
 * São Paulo three-act BGM (P-009). All material is original — no samba-enredo, choro or bossa nova
 * standard is quoted.
 * - Act A (traditional): samba paulista / choro in G major — a cavaquinho-like lead (the bright
 *   `balalaika` pluck, the closest small-lute voice the engine has) over a 7-string-guitar walking
 *   bass ("baixaria": root on 1, fifth on 2, a chromatic pickup into each chord and scale runs at
 *   the phrase ends; played on the plucky synth bass, as the engine has no nylon-string bass),
 *   with soft electric-piano stabs standing in for the cavaquinho's partido-alto comping. Each
 *   16-step bar is two 2/4 measures with one chord each; the pandeiro, surdo and tamborim share the
 *   soft percussion lane (surdo 'K' / 'D' on the beats, the heavy one on beat 2, tamborim 'T' on
 *   the syncopations, pandeiro jingles 'H' between). A phrase (bars 1–4), its answer through G7 and
 *   the borrowed Cm (5–8), a turn to E minor (9–12) and the return with a G#°7 passing chord and an
 *   Am – D7 turnaround back to the top (13–16). 16 bars × 16 steps at 150 ms = 38.4 s.
 * - Act B (modern): São Paulo lounge nu-bossa in D major — Rhodes comping (`epiano`) on extended
 *   chords (Dmaj9, G13, Em9, A13, Bm9, the borrowed Gm9 and C13, F#m7, B7b9), the bossa bass
 *   (root on 1, fifth on the and-of-2 and on 3, root on the and-of-4), a sparse soft synth lead and
 *   a drum-machine groove: bossa kick, sixteenth hats, the bossa clave on the rim ('T') and a
 *   backbeat on 4 from bar 9. 16 bars × 16 steps at 125 ms (120 BPM) = 32 s.
 * - Act C (finale): Act A's tune a whole tone up (A major) and ~17% faster over Act B's palette
 *   — Act A's progression re-voiced as maj9 / m9 / 13 / 7b9 Rhodes chords, the bossa bass and kick
 *   — with an escola-de-samba bateria on top: surdo on beat 2 and tamborim / repinique strokes in
 *   the soft percussion lane, the caixa on the kit snare (the last sixteenth of every beat, a roll
 *   into the loop) and the ganzá on continuous sixteenth hats. 16 bars × 16 steps at 128 ms ≈ 33 s.
 */
import { DrumKit, Lane, PercHit, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (samba paulista / choro, G major), 16 bars × 16 steps at 150 ms = 38.4 s.
// Every bar is two 2/4 measures, one chord each.
// ---------------------------------------------------------------------------------------------

/** Bars 1–4 over G | E7 | Am | D7: the phrase, with a chromatic pickup (C#) back to the top */
const A_PHRASE = seq(`
  D5  .   G5  B5    .   A5  G5  .     F#5 G5  .   B5    D6  .   .   .   |
  C6  .   B5  .     G#5 .   B5  .     E6  .   D6  C6    B5  .   G#5 .   |
  A5  .   E5  .     A5  B5  C6  .     E6  .   C6  A5    .   E5  .   .   |
  F#5 .   A5  C6    .   D6  C6  .     A5  .   F#5 .     E5  .   C#5 .   |
`);
/** Bars 5–8 over G | G7 | C Cm | G B7: the answer, through the borrowed minor iv */
const A_ANSWER = seq(`
  D5  .   G5  B5    .   A5  G5  .     D6  .   B5  G5    .   D5  .   .   |
  F5  .   G5  B5    .   D6  F6  .     E6  .   D6  .     B5  .   G5  .   |
  E5  .   G5  C6    .   E6  .   D6    Eb6 .   C6  .     G5  .   Eb5 .   |
  D5  .   B4  D5    G5  .   .   .     F#5 .   A5  .     D#5 .   F#5 .   |
`);
/** Bars 9–12 over Em | B7 | Em E7 | Am D7: the turn to the relative minor */
const A_MINOR = seq(`
  G5  .   B5  .     E6  .   .   D#6   E6  .   B5  .     G5  .   E5  .   |
  F#5 .   A5  .     D#6 .   C6  B5    A5  .   F#5 .     D#5 .   B4  .   |
  E5  .   G5  B5    .   E6  .   .     D6  .   B5  G#5   .   E5  D5  .   |
  A5  B5  C6  .     E6  .   C6  A5    F#5 G5  A5  .     C6  .   A5  F#5 |
`);
/** Bars 13–16 over G G#°7 | Am D7 | G E7 | Am D7: the return and the turnaround */
const A_RETURN = seq(`
  G5  .   B5  D6    .   B5  G5  .     F6  .   D6  B5    .   G#5 .   .   |
  A5  .   .   E5    A5  B5  C6  .     C6  .   B5  A5    F#5 .   D5  .   |
  G5  .   B5  D6    .   G6  .   F#6   E6  .   D6  B5    G#5 .   E5  .   |
  A5  .   C6  B5    A5  .   E5  .     F#5 .   A5  C6    .   A5  F#5 C#5 |
`);

export const SAOPAULO_ACT_A_MELODY: Lane = [...A_PHRASE, ...A_ANSWER, ...A_MINOR, ...A_RETURN];

/** Two chords per bar, one per 2/4 measure */
const A_CHORDS: Array<[string, string]> = [
  ['G', 'G'], ['E7', 'E7'], ['Am', 'Am'], ['D7', 'D7'],
  ['G', 'G'], ['G7', 'G7'], ['C', 'Cm'], ['G', 'B7'],
  ['Em', 'Em'], ['B7', 'B7'], ['Em', 'E7'], ['Am', 'D7'],
  ['G', 'G#dim'], ['Am', 'D7'], ['G', 'E7'], ['Am', 'D7'],
];

/** 7-string bass register: root and the fifth it swings to on beat 2 */
const LOW: Record<string, [string, string]> = {
  G: ['G2', 'D2'],
  G7: ['G2', 'D2'],
  E7: ['E2', 'B1'],
  Em: ['E2', 'B1'],
  Am: ['A2', 'E2'],
  D7: ['D2', 'A1'],
  C: ['C3', 'G2'],
  Cm: ['C3', 'G2'],
  B7: ['B1', 'F#2'],
  'G#dim': ['G#2', 'D3'],
};

/** Cavaquinho chords (soft electric-piano stabs), middle register */
const CAVACO: Record<string, number[]> = {
  G: [55, 59, 62],
  G7: [53, 59, 62],
  E7: [56, 62, 64],
  Em: [55, 59, 64],
  Am: [57, 60, 64],
  D7: [54, 57, 60],
  C: [55, 60, 64],
  Cm: [55, 60, 63],
  B7: [54, 57, 63],
  'G#dim': [56, 62, 65],
};

/** Baixaria runs written out at the phrase ends (bars 4, 8, 12, 16) */
const BAIXARIA: Record<number, Lane> = {
  3: seq('D2 . . .   F#2 . A2 .    C3 . B2 .    A2 . F#2 .'),
  7: seq('G2 . . .   D2 . . G2     F#2 . A2 B2  A2 . F#2 D#2'),
  11: seq('A2 . . .  E2 . G2 A2    C3 . A2 F#2  D2 . E2 F#2'),
  15: seq('A2 . . .  E2 . . A2     D3 . C3 B2   A2 . F#2 .'),
};

/** One 2/4 measure of samba bass: root on 1, fifth on 2, a chromatic pickup into the next root */
const sambaMeasure = (ch: string, next: string): Array<[number, number]> => {
  const [r, f] = LOW[ch].map(midi);
  const n = midi(LOW[next][0]);
  const pickup = n === r ? n - 1 : n > f ? n - 1 : n + 1;
  return [[0, r], [4, f], [7, pickup]];
};

const chordAfter = (i: number, half: 0 | 1): string =>
  half === 0 ? A_CHORDS[i][1] : A_CHORDS[(i + 1) % A_CHORDS.length][0];

const sambaBassBar = ([c1, c2]: [string, string], i: number): Lane =>
  BAIXARIA[i] ??
  bar<number>(16, [
    ...sambaMeasure(c1, chordAfter(i, 0)),
    ...sambaMeasure(c2, chordAfter(i, 1)).map(([s, n]): [number, number] => [s + 8, n]),
  ]);

/** Cavaquinho comping on the partido-alto rhythm: x..x..x. .x.x..x. */
const partidoAltoBar = ([c1, c2]: [string, string]): (number[] | null)[] =>
  bar<number[]>(16, [[0, CAVACO[c1]], [3, CAVACO[c1]], [6, CAVACO[c1]], [9, CAVACO[c2]], [11, CAVACO[c2]], [14, CAVACO[c2]]]);

/**
 * Pandeiro, surdo and tamborim, one bar (two 2/4 measures): surdo on each beat ('K' light on 1,
 * 'D' heavy on 2 with the slap), tamborim on the syncopations, pandeiro jingles between.
 */
const SAMBA_PERC: PercHit[] = ['K', 'H', 'H', 'T', 'D', 'H', 'T', 'H', 'K', 'T', 'H', 'T', 'D', 'H', 'T', 'H'];

export const SAOPAULO_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'balalaika', // bright small-lute pluck: the cavaquinho / bandolim line
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.3,
  melody: SAOPAULO_ACT_A_MELODY,
  bass: bars(A_CHORDS, sambaBassBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, partidoAltoBar),
  chordVoice: 'epiano',
  chordGain: 0.03,
  perc: SAMBA_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern lounge nu-bossa (D major), 16 bars × 16 steps at 125 ms (120 BPM) = 32 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar */
const B_CHORDS = [
  'Dmaj9', 'Dmaj9', 'G13', 'G13', 'Em9', 'A13', 'Dmaj9', 'Bm9',
  'Em9', 'Em9', 'Gm9', 'C13', 'F#m7', 'B7b9', 'Em9', 'A13',
];
/** Rootless Rhodes voicings around G3–A4 */
const B_KEYS: Record<string, number[]> = {
  Dmaj9: [54, 57, 61, 64],
  G13: [53, 57, 59, 64],
  Em9: [55, 59, 62, 66],
  A13: [55, 59, 61, 66],
  Bm9: [57, 61, 62, 66],
  Gm9: [53, 57, 58, 62],
  C13: [58, 62, 64, 69],
  'F#m7': [57, 61, 64, 66],
  B7b9: [57, 60, 63, 66],
};
/** Bass root and fifth */
const B_LOW: Record<string, [string, string]> = {
  Dmaj9: ['D2', 'A2'],
  G13: ['G2', 'D3'],
  Em9: ['E2', 'B2'],
  A13: ['A2', 'E3'],
  Bm9: ['B1', 'F#2'],
  Gm9: ['G2', 'D3'],
  C13: ['C2', 'G2'],
  'F#m7': ['F#2', 'C#3'],
  B7b9: ['B1', 'F#2'],
};

/** Bossa bass: root on 1, the fifth on the and-of-2 and on 3, the root again on the and-of-4 */
const bossaBass = (ch: string): Lane => {
  const [r, f] = B_LOW[ch].map(midi);
  return bar<number>(16, [[0, r], [6, f], [8, f], [14, r]]);
};
/** Rhodes comping on 1, the and-of-2, the and-of-3 and the a-of-4 */
const bossaComp = (ch: string): (number[] | null)[] =>
  bar<number[]>(16, [[0, B_KEYS[ch]], [6, B_KEYS[ch]], [10, B_KEYS[ch]], [13, B_KEYS[ch]]]);

/** Bars 1–8: the lead, long notes on the colour tones (maj7, 9, #11, 13) */
const B_VERSE = seq(`
  .   .   .   .     F#5 .   E5  .     C#6 .   .   .     .   .   .   .   |
  .   .   B5  .     A5  .   .   .     E5  .   .   .     .   .   F#5 .   |
  E5  .   .   C#6   .   .   B5  .     .   .   .   .     A5  .   .   .   |
  .   .   F5  .     E5  .   .   .     D5  .   .   .     .   .   .   .   |
  .   .   F#5 .     G5  .   B5  .     D6  .   .   .     .   .   .   .   |
  C#6 .   .   B5    .   .   G5  .     .   .   F#5 .     .   .   .   .   |
  E5  .   .   .     .   .   F#5 .     A5  .   .   .     C#6 .   .   .   |
  .   .   .   .     B5  .   A5  .     F#5 .   .   .     C#5 .   .   .   |
`);
/** Bars 9–16: higher, through the borrowed Gm9 – C13 and back via F#m7 – B7b9 */
const B_BRIDGE = seq(`
  .   .   G5  .     B5  .   .   F#6   .   .   .   .     E6  .   .   .   |
  .   .   D6  .     B5  .   .   .     G5  .   F#5 .     .   .   .   .   |
  .   .   Bb5 .     A5  .   .   .     F5  .   .   .     D5  .   .   .   |
  .   .   E5  .     G5  .   A5  .     Bb5 .   .   .     .   .   .   .   |
  .   .   A5  .     C#6 .   .   E6    .   .   .   .     C#6 .   .   .   |
  .   .   D#6 .     C6  .   .   .     A5  .   F#5 .     .   .   .   .   |
  G5  .   .   .     F#5 .   .   .     B5  .   .   A5    .   .   G5  .   |
  F#5 .   .   .     E5  .   .   .     .   .   .   .     .   .   .   .   |
`);

const B_KIT: DrumKit = {
  // Bossa kick, doubling the bass
  kick: hits('x.....x.x.....x.'),
  // A soft backbeat on 4 from bar 9, a flam into the loop
  snare: hits('................'.repeat(8) + '............x...'.repeat(7) + '............x.xx'),
  // Drum-machine sixteenths with an open hat at the end of the bar
  hat: hits('x.xxx.xxx.xxx.xo'),
};

/** Bossa clave on the rim over two bars: 1, and-of-2, 4 | 2, and-of-3 */
const RIM_CLAVE: PercHit[] = bars([0, 1], (b) =>
  b === 0 ? bar<Exclude<PercHit, null>>(16, [[0, 'T'], [6, 'T'], [12, 'T']]) : bar<Exclude<PercHit, null>>(16, [[4, 'T'], [10, 'T']])
);

export const SAOPAULO_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'lounge', // unused by the synth lead, kept for the type
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.13,
  melody: [...B_VERSE, ...B_BRIDGE],
  bass: bars(B_CHORDS, bossaBass),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, bossaComp),
  chordVoice: 'epiano',
  chordGain: 0.04,
  perc: RIM_CLAVE,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's tune +2 semitones (A major) over Act B's Rhodes, bossa bass and kick,
// with the bateria on top, 16 bars × 16 steps at 128 ms ≈ 33 s
// ---------------------------------------------------------------------------------------------

/** Act A's progression (written in G) in Act B's extended voicings, low so the lead stays on top */
const C_KEYS: Record<string, number[]> = {
  G: [54, 57, 59, 62], // Gmaj9
  G7: [53, 57, 59, 64], // G13
  E7: [56, 59, 62, 65], // E7b9
  Em: [55, 59, 62, 66], // Em9
  Am: [55, 59, 60, 64], // Am9
  D7: [54, 59, 60, 64], // D13
  C: [52, 55, 59, 62], // Cmaj9
  Cm: [51, 55, 58, 62], // Cm9
  B7: [57, 60, 63, 66], // B7b9
  'G#dim': [56, 59, 62, 65], // G#°7
};

/** Act B's bossa bass, its second half following the bar's second chord */
const finaleBass = ([c1, c2]: [string, string]): Lane => {
  const [r1, f1] = LOW[c1].map(midi);
  const [r2, f2] = LOW[c2].map(midi);
  return c1 === c2
    ? bar<number>(16, [[0, r1], [6, f1], [8, f1], [14, r1]])
    : bar<number>(16, [[0, r1], [6, f1], [8, r2], [14, f2]]);
};
/** Act B's Rhodes comping rhythm over two chords a bar */
const finaleComp = ([c1, c2]: [string, string]): (number[] | null)[] =>
  bar<number[]>(16, [[0, C_KEYS[c1]], [6, C_KEYS[c1]], [10, C_KEYS[c2]], [13, C_KEYS[c2]]]);

/** Bateria groove: surdo on beat 2 of each 2/4 measure, tamborim and repinique strokes around it */
const BATERIA: PercHit[] = ['T', 'H', 'T', 'H', 'K', 'T', 'H', 'T', 'H', 'T', 'H', 'T', 'K', 'H', 'T', 'H'];
/** The repinique's call in the last bar, back into the top of the loop */
const REPIQUE_CALL: PercHit[] = ['D', null, 'T', 'T', 'D', null, 'T', 'T', 'D', 'T', 'D', 'T', 'K', 'T', 'K', 'T'];

export const SAOPAULO_ACT_C: ThemePattern = {
  tempoMs: 128,
  timbre: 'balalaika',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.32,
  melody: SAOPAULO_ACT_A_MELODY,
  bass: bars(A_CHORDS, finaleBass),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, finaleComp),
  chordVoice: 'epiano',
  chordGain: 0.035,
  perc: [...Array.from({ length: 15 }, () => BATERIA).flat(), ...REPIQUE_CALL],
  kit: {
    kick: hits('x.....x.x.....x.'),
    // Caixa: the last sixteenth of every beat, a roll into the loop
    snare: hits('...x...x...x...x'.repeat(15) + '...x...x..x.xxxx'),
    // Ganzá: continuous sixteenths
    hat: hits('xxxxxxxxxxxxxxxx'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the phrase alone (bars 1–4 of Act A) over the baixaria, comping and percussion
// ---------------------------------------------------------------------------------------------

export const SAOPAULO_THEME: ThemePattern = {
  tempoMs: 150,
  timbre: 'balalaika',
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.3,
  melody: A_PHRASE,
  bass: bars(A_CHORDS.slice(0, 4), sambaBassBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS.slice(0, 4), partidoAltoBar),
  chordVoice: 'epiano',
  chordGain: 0.03,
  perc: SAMBA_PERC,
  targetRms: 0.1,
};
