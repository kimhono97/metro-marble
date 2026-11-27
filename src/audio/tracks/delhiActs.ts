/**
 * Delhi three-act BGM (P-009). All material is original — no film song, bhajan or composed gat is
 * quoted. Pitch centre Sa = D throughout; the melodies stay in raga Yaman (D E F# G# A B C#, the
 * evening raga with the sharp fourth), with its pakad N R G R S / P M G R S as the opening idea.
 * - Act A (traditional): a sitar-style gat (bright plucked lead) over a tanpura (Pa – Sa – Sa –
 *   low Sa plucks every bar) and a soft Sa drone, with the tabla playing teentaal (16 beats, one
 *   cycle per 4 bars: dha dhin dhin dha | dha dhin dhin dha | dha tin tin ta | ta dhin dhin dha).
 *   Form: sthayi (bars 1–4), a variation rising to the upper Sa (5–8), the antara in the upper
 *   register (9–12), then the sthayi's opening and a three-fold tihai that falls onto sam.
 * - Act B (modern): a filmi-pop tune — a held synth lead over a pad (D – E – Bm – A, the major II
 *   giving Yaman's sharp fourth), a syncopated synth bass on the 3-3-2 dhol grid, kick and clap,
 *   and a dholak pattern. A four-bar intro, the hook, a higher answer and the hook again.
 * - Act C (finale): Act A's gat over Act B's bass, pads and dhol kit with the teentaal tabla kept,
 *   a whole tone higher (Sa = E) and about 15% faster than Act A.
 */
import { DrumKit, Lane, PercHit, ThemePattern, midi, seq, hits } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (sitar gat in Yaman, teentaal), 16 bars × 16 steps at 160 ms ≈ 41 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the sthayi, opening on the pakad (N R G R S, P M G R G M P) */
const A_STHAYI = seq(`
  C#4 .  E4  .   F#4 .  .   .    E4  .  .   D4   .   .  .   .  |
  A4  .  G#4 .   F#4 .  E4  .    F#4 .  G#4 .    A4  .  .   .  |
  B4  .  A4  .   G#4 .  A4  .    C#5 .  B4  .    A4  .  G#4 .  |
  F#4 .  E4  .   .   .  C#4 .    E4  .  .   .    D4  .  .   .  |
`);
/** Bars 5–8: the variation, climbing G M D N to the upper Sa and back down to Sa */
const A_VARIATION = seq(`
  F#4 .  G#4 .   B4  .  C#5 .    D5  .  .   .    C#5 .  B4  .  |
  C#5 .  D5  .   E5  .  D5  .    C#5 .  B4  .    A4  .  .   .  |
  G#4 .  A4  .   B4  .  A4  .    G#4 .  F#4 .    E4  .  F#4 .  |
  E4  .  .   .   C#4 .  E4  .    F#4 .  E4  .    D4  .  .   .  |
`);
/** Bars 9–12: the antara, in the upper register around the upper Sa, resting on Pa */
const A_ANTARA = seq(`
  F#4 .  A4  .   C#5 .  .   .    D5  .  .   .    D5  .  .   .  |
  D5  .  E5  .   F#5 .  E5  .    D5  .  C#5 .    D5  .  .   .  |
  E5  .  F#5 .   G#5 .  F#5 .    E5  .  D5  .    C#5 .  B4  .  |
  C#5 .  B4  .   A4  .  G#4 .    A4  .  .   .    A4  .  .   .  |
`);
/** Bars 15–16: a run down to Re, then the tihai (R S, three times) that falls onto sam */
const A_TIHAI = seq(`
  B4  .  A4  .   G#4 .  A4  .    F#4 .  G#4 .    E4  .  F#4 .  |
  E4  .  D4  .   .   .  E4  .    D4  .  .   .    E4  .  D4  .  |
`);

export const DELHI_ACT_A_MELODY: Lane = [
  ...A_STHAYI,
  ...A_VARIATION,
  ...A_ANTARA,
  ...A_STHAYI.slice(0, 32),
  ...A_TIHAI,
];

/** Tanpura: Pa, upper Sa twice and the low Sa, once per bar */
const TANPURA: Lane = bar<number>(16, [[0, midi('A3')], [4, midi('D4')], [8, midi('D4')], [12, midi('D3')]]);
/** Soft Sa drone under everything */
const DRONE: Lane = bar<number>(16, [[0, midi('D2')]]);

/**
 * Teentaal theka, one 16-beat cycle per 4 bars (a beat every 4 steps): dha and dhin are
 * bass + treble strokes, the khali tin / ta treble only, with light "na" ticks between beats.
 */
const TEENTAAL: PercHit[] = [
  'D', null, 'H', null, 'K', null, null, null, 'K', null, 'H', null, 'D', null, null, null,
  'D', null, 'H', null, 'K', null, null, null, 'K', null, 'H', null, 'D', null, null, null,
  'D', null, 'H', null, 'T', null, null, null, 'T', null, 'H', null, 'T', null, null, null,
  'T', null, 'H', null, 'K', null, null, null, 'K', null, 'H', null, 'D', null, 'H', null,
];

export const DELHI_ACT_A: ThemePattern = {
  tempoMs: 160,
  timbre: 'koto', // bright twangy pluck with an octave partial: the sitar's jawari buzz
  barSteps: 16,
  lead: 'pluck',
  melody: DELHI_ACT_A_MELODY,
  harmony: TANPURA,
  bass: DRONE,
  perc: TEENTAAL,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern filmi pop (D, Yaman colour), 16 bars × 16 steps at 128 ms (≈117 BPM) ≈ 33 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: D – E – Bm – A, four times */
const B_ROOTS = ['D', 'E', 'Bm', 'A', 'D', 'E', 'Bm', 'A', 'D', 'E', 'Bm', 'A', 'D', 'E', 'Bm', 'A'];
const B_PAD: Record<string, number[]> = {
  D: [54, 57, 62, 66],
  E: [56, 59, 64, 68],
  Bm: [54, 59, 62, 66],
  A: [52, 57, 61, 64],
};
const B_BASS_ROOT: Record<string, number> = { D: midi('D2'), E: midi('E2'), Bm: midi('B1'), A: midi('A1') };

/** Syncopated bass on the 3-3-2 dhol grid (steps 0, 3, 6, 8, 11, 14) with an octave pop */
const dholBass = (r: number): Lane => bar<number>(16, [[0, r], [3, r], [6, r + 12], [8, r], [11, r], [14, r + 12]]);

const B_INTRO = seq(`
  D5  .  .   .   .   .  A4  .    .   .  F#4 .    A4  .  .   .  |
  E5  .  .   .   .   .  B4  .    .   .  G#4 .    B4  .  .   .  |
  D5  .  .   .   .   .  B4  .    .   .  F#4 .    B4  .  .   .  |
  C#5 .  .   .   .   .  A4  .    .   .  E4  .    A4  .  .   .  |
`);
const B_HOOK = seq(`
  F#5 .  .   E5  .   .  D5  .    E5  .  F#5 .    A5  .  .   .  |
  G#5 .  .   F#5 .   .  E5  .    F#5 .  E5  .    B4  .  .   .  |
  D5  .  .   C#5 .   .  B4  .    C#5 .  D5  .    F#5 .  .   .  |
  E5  .  .   .   C#5 .  .   .    A4  .  .   .    .   .  .   .  |
`);
const B_ANSWER = seq(`
  A5  .  .   F#5 .   .  D5  .    F#5 .  A5  .    D6  .  .   .  |
  B5  .  .   G#5 .   .  E5  .    G#5 .  B5  .    E6  .  .   .  |
  F#5 .  .   D5  .   .  B4  .    D5  .  F#5 .    B5  .  .   .  |
  A5  .  G#5 .   F#5 .  E5  .    C#5 .  .   .    A4  .  .   .  |
`);

const B_KIT: DrumKit = {
  // Dhol "dha – ge – na" on the 3-3-2 grid
  kick: hits('x..x..x.x..x..x.'),
  // The clap enters with the hook (after the four-bar intro)
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.......x.xx'),
  hat: hits('..x...x...x...x.'.repeat(4) + '.xx..xx..xx..xx.'.repeat(12)),
};

/** Dholak: a bass stroke on the grid, treble slaps between */
const DHOLAK: PercHit[] = ['K', null, 'T', 'K', null, 'T', 'K', null, 'T', null, 'T', 'K', null, 'T', null, 'T'];

export const DELHI_ACT_B: ThemePattern = {
  tempoMs: 128,
  timbre: 'harp', // santoor-like shimmer for the dholak bar's plucked colour
  barSteps: 16,
  lead: 'synthLead', // a held, bending lead in the filmi strings / shehnai register
  leadGain: 0.13,
  melody: [...B_INTRO, ...B_HOOK, ...B_ANSWER, ...B_HOOK],
  bass: bars(B_ROOTS, (r) => dholBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(B_ROOTS, (r) => bar<number[]>(16, [[0, B_PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: DHOLAK,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's gat over Act B's dhol bass, pads and kit, teentaal kept, +2 semitones
// (Sa = E), 16 bars × 16 steps at 140 ms (≈107 BPM) ≈ 36 s
// ---------------------------------------------------------------------------------------------

/** Two chords per bar (written with Sa = D) under the sthayi, variation, antara and tihai */
const HALF_CHORDS: Array<[string, string]> = [
  ['A', 'D'], ['D', 'E'], ['E', 'E'], ['A', 'D'],
  ['E', 'Bm'], ['D', 'A'], ['E', 'E'], ['A', 'D'],
  ['F#m', 'D'], ['D', 'D'], ['E', 'E'], ['A', 'A'],
  ['A', 'D'], ['D', 'E'], ['E', 'E'], ['D', 'D'],
];
/** Low pads (A2–A3) so the gat, which starts at the low Ni, stays on top */
const C_PAD: Record<string, number[]> = {
  D: [50, 54, 57],
  E: [52, 56, 59],
  A: [49, 52, 57],
  Bm: [47, 50, 54],
  'F#m': [49, 54, 57],
};
const C_ROOT: Record<string, number> = {
  D: midi('D2'), E: midi('E2'), A: midi('A1'), Bm: midi('B1'), 'F#m': midi('F#2'),
};
const halfDholBass = (r1: number, r2: number): Lane =>
  bar<number>(16, [[0, r1], [3, r1], [6, r1 + 12], [8, r2], [11, r2], [14, r2 + 12]]);
const padBar = ([first, second]: [string, string]): (number[] | null)[] =>
  bar<number[]>(16, first === second ? [[0, C_PAD[first]]] : [[0, C_PAD[first]], [8, C_PAD[second]]]);

export const DELHI_ACT_C: ThemePattern = {
  tempoMs: 140,
  timbre: 'koto',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  melody: DELHI_ACT_A_MELODY,
  harmony: TANPURA,
  bass: bars(HALF_CHORDS, ([a, b]) => halfDholBass(C_ROOT[a], C_ROOT[b])),
  bassVoice: 'synth',
  chords: bars(HALF_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: TEENTAAL,
  kit: {
    kick: hits('x..x..x.x..x..x.'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('.xx..xx..xx..xx.'),
  },
  targetRms: 0.105,
};
