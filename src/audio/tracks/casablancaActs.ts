/**
 * Casablanca three-act BGM (P-009). All material is original — no Gnawa song, chaabi tune or
 * Andalusian nouba is quoted.
 * - Act A (traditional): a Gnawa lila in 12/8 on A minor pentatonic (A C D E G) — the leader's
 *   call (bars 1–4), the chorus answering low (5–8), a rise to the high G (9–12), the call again
 *   and a falling cadence. A guembri riff carries the bass, the chorus holds the tonic and the
 *   fifth, and the qraqeb iron castanets ('T') click their triplet pattern over the tbel drum ('D',
 *   'K').
 * - Act B (modern): chaabi — a keyboard riff, a violin-like verse and a hook in A harmonic minor
 *   (the G sharp of the E chord gives the Maghrebi lift) over Am – Dm – E, a synth bass, a pad, the
 *   darbuka maqsum (dum 'K', tek 'T') and a kit. Riff, verse, hook, riff.
 * - Act C (finale): Act A's Gnawa call over Act B's bass and pad laid out in 12/8, the qraqeb kept
 *   and a kit added, a whole tone higher and about 16% faster than Act A.
 */
import { DrumKit, Lane, PercHit, ThemePattern, midi, seq, hits } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (Gnawa: call, chorus, guembri, qraqeb), 16 bars × 12 steps at 190 ms ≈ 36 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the leader's call */
const A_CALL = seq(`
  A4  .  .   C5  .  .   D5  .  C5  A4  .  .   |
  G4  .  .   A4  .  .   C5  .  .   A4  .  .   |
  A4  .  .   C5  .  .   D5  .  E5  D5  .  C5  |
  A4  .  .   G4  .  .   A4  .  .   .   .  .   |
`);
/** Bars 5–8: the chorus answers, a fourth lower */
const A_RESPONSE = seq(`
  E4  .  .   G4  .  .   A4  .  .   G4  .  E4  |
  D4  .  .   E4  .  .   G4  .  .   E4  .  .   |
  E4  .  .   G4  .  .   A4  .  C5  A4  .  G4  |
  E4  .  .   D4  .  .   E4  .  .   .   .  .   |
`);
/** Bars 9–12: the rise to the high G */
const A_RISE = seq(`
  A4  .  .   C5  .  .   E5  .  .   G5  .  .   |
  E5  .  D5  C5  .  .   D5  .  .   E5  .  .   |
  G5  .  .   E5  .  D5  C5  .  .   A4  .  .   |
  C5  .  .   D5  .  .   E5  .  .   .   .  .   |
`);
/** Bars 15–16: a falling run and the cadence onto A */
const A_CADENCE = seq(`
  G5  E5 D5  C5  .  A4  G4  .  A4  C5  .  .   |
  A4  .  .   G4  .  E4  A4  .  .   .   .  .   |
`);

export const CASABLANCA_ACT_A_MELODY: Lane = [
  ...A_CALL,
  ...A_RESPONSE,
  ...A_RISE,
  ...A_CALL.slice(0, 24),
  ...A_CADENCE,
];

/** The chorus holding the tonic, then the fifth or the seventh, a two-bar cycle */
const CHORUS: Lane = seq(`
  A3  .  .   .   .  .   E3  .  .   .   .  .   |
  A3  .  .   .   .  .   G3  .  .   .   .  .   |
`);
/** The guembri riff, two bars */
const GUEMBRI: Lane = seq(`
  A2  .  .   A2  .  C3  D3  .  .   C3  .  .   |
  A2  .  .   A2  .  E2  G2  .  .   A2  .  .   |
`);

/** Tbel on the beats, the qraqeb's triplet clatter in between */
const QRAQEB: PercHit[] = ['D', null, 'T', 'T', null, 'T', 'K', null, 'T', 'T', null, 'T'];

export const CASABLANCA_ACT_A: ThemePattern = {
  tempoMs: 190,
  timbre: 'balalaika', // a dry plucked twang for the guembri-and-voice line
  barSteps: 12,
  lead: 'pluck',
  melody: CASABLANCA_ACT_A_MELODY,
  harmony: CHORUS,
  bass: GUEMBRI,
  perc: QRAQEB,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern chaabi (A harmonic minor), 16 bars × 16 steps at 125 ms (120 BPM) ≈ 32 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: riff, verse, hook, riff */
const B_ROOTS = ['Am', 'Am', 'Dm', 'E', 'Am', 'Am', 'G', 'E', 'F', 'G', 'Am', 'E', 'Am', 'Am', 'Dm', 'E'];
const PAD: Record<string, number[]> = {
  Am: [57, 60, 64],
  Dm: [57, 62, 65],
  E: [56, 59, 64],
  G: [55, 59, 62],
  F: [57, 60, 65],
};
const B_BASS_ROOT: Record<string, number> = {
  Am: midi('A2'),
  Dm: midi('D2'),
  E: midi('E2'),
  G: midi('G2'),
  F: midi('F2'),
};

/** Chaabi bass on the maqsum accents, the fifth before the bar line */
const chaabiBass = (r: number): Lane => bar<number>(16, [[0, r], [6, r], [8, r], [12, r + 7]]);

/** The keyboard riff */
const B_RIFF = seq(`
  A4  .  B4  C5   .   B4 A4  .     G#4 .  A4  .    E4  .  .   .  |
  A4  .  B4  C5   .   D5 E5  .     D5  .  C5  .    B4  .  .   .  |
  D5  .  E5  F5   .   E5 D5  .     C5  .  B4  .    A4  .  .   .  |
  B4  .  C5  B4   .   A4 G#4 .     E4  .  .   .    .   .  .   .  |
`);
/** The verse, in the violin's longer notes */
const B_VERSE = seq(`
  E5  .  .   .    E5  .  D5  C5   D5  .  .   .    C5  .  .   .  |
  B4  .  .   .    A4  .  B4  C5   B4  .  .   .    .   .  .   .  |
  G4  .  .   .    G4  .  A4  B4   C5  .  .   .    B4  .  .   .  |
  A4  .  .   .    G#4 .  .   .    E4  .  .   .    .   .  .   .  |
`);
/** The hook, up to the high A */
const B_HOOK = seq(`
  F5  .  E5  .    D5  .  C5  .    D5  .  E5  .    F5  .  .   .  |
  G5  .  F5  .    E5  .  D5  .    E5  .  .   .    .   .  .   .  |
  C5  .  D5  .    E5  .  A5  .    G#5 .  A5  .    E5  .  .   .  |
  D5  .  C5  .    B4  .  G#4 .    E4  .  .   .    .   .  .   .  |
`);

const B_KIT: DrumKit = {
  kick: hits('x.....x.x.......'),
  // Hand claps on the backbeat from the verse on (after the four-bar riff)
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.......x.xx'),
  hat: hits('..x...x...x...x.'),
};

/** Darbuka maqsum: dum, tek, tek, dum, tek */
const MAQSUM: PercHit[] = ['K', null, 'T', null, null, null, 'T', null, 'K', null, null, null, 'T', null, 'T', null];

export const CASABLANCA_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'koto',
  barSteps: 16,
  lead: 'synthLead', // the chaabi keyboard
  melody: [...B_RIFF, ...B_VERSE, ...B_HOOK, ...B_RIFF],
  bass: bars(B_ROOTS, (r) => chaabiBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(B_ROOTS, (r) => bar<number[]>(16, [[0, PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: MAQSUM,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's Gnawa call over Act B's bass and pad in 12/8, qraqeb and a kit,
// +2 semitones, 16 bars × 12 steps at 160 ms ≈ 31 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar (written in A) under the call, answer, rise, call and cadence */
const C_ROOTS = ['Am', 'G', 'Am', 'Am', 'Em', 'G', 'Am', 'Em', 'Am', 'C', 'G', 'Am', 'Am', 'G', 'G', 'Am'];
/** Low pad so the lead stays on top */
const C_PAD: Record<string, number[]> = {
  Am: [52, 57, 60],
  G: [55, 59, 62],
  Em: [52, 55, 59],
  C: [55, 60, 64],
};
const C_BASS_ROOT: Record<string, number> = { Am: midi('A2'), G: midi('G2'), Em: midi('E2'), C: midi('C3') };

/** The bass on both halves of the 12/8 bar, the fifth on the pickup */
const finaleBass = (r: number): Lane => bar<number>(12, [[0, r], [4, r], [6, r], [10, r + 7]]);

export const CASABLANCA_ACT_C: ThemePattern = {
  tempoMs: 160,
  timbre: 'balalaika',
  barSteps: 12,
  transpose: 2,
  lead: 'pluck',
  melody: CASABLANCA_ACT_A_MELODY,
  harmony: CHORUS,
  bass: bars(C_ROOTS, (r) => finaleBass(C_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(C_ROOTS, (r) => bar<number[]>(12, [[0, C_PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: QRAQEB,
  kit: {
    kick: hits('x.....x.....'),
    snare: hits('...x.....x..'.repeat(15) + '...x..x.xxxx'),
    hat: hits('..x..x..x..x'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the call alone (bars 1–4 of Act A) over the chorus, guembri and qraqeb
// ---------------------------------------------------------------------------------------------

export const CASABLANCA_THEME: ThemePattern = {
  tempoMs: 190,
  timbre: 'balalaika',
  barSteps: 12,
  melody: A_CALL,
  harmony: CHORUS,
  bass: GUEMBRI,
  perc: QRAQEB,
  targetRms: 0.1,
};
