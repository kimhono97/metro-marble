/**
 * Cairo three-act BGM (P-009). All material is original — no song of Umm Kulthum, Abdel Wahab or a
 * shaabi / mahraganat track is quoted. Arabic maqam music uses quarter tones the synthesizer cannot
 * bend reliably, so the acts keep to the two maqamat that need none, and stay clear of Riyadh's
 * Hijaz: maqam Kurd on D (D Eb F G A Bb C) and maqam Nahawand on C (C D Eb F G Ab B).
 * - Act A (traditional): a takht ensemble — the qanun's opening phrase climbing from D (bars 1–4),
 *   an answer from the fourth (5–8), a rise to the high E flat (9–12), the opening again and a
 *   falling cadence. The oud holds D, A, G and F underneath, a low D drone, and the darbuka and riq
 *   play the maqsum (dum–tek–tek–dum–tek) with the riq's jingles in between.
 * - Act B (modern): a shaabi groove in Nahawand — a synth riff over Cm – Fm – G, a verse, a hook up
 *   to the high E flat, the riff again; a plucky bass on the maqsum accents, a pad, darbuka and an
 *   electro kit (four-on-the-floor kick, hand claps from the verse on).
 * - Act C (finale): Act A's qanun tune over Act B's bass, pad and kit (re-voiced for Kurd on D), a
 *   whole tone higher and about 15% faster than Act A, the darbuka kept.
 */
import { DrumKit, Lane, PercHit, ThemePattern, midi, seq, hits } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (takht: qanun lead, oud, darbuka and riq), 16 bars × 16 steps at 165 ms
// ≈ 42 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the qanun's opening phrase, climbing from D and settling back */
const A_OPENING = seq(`
  D4  .  .   Eb4  F4  .  G4  .    A4  .  .   .    G4  .  F4  .  |
  Eb4 .  F4  .    G4  .  A4  .    Bb4 .  A4  .    G4  .  .   .  |
  F4  .  G4  .    A4  .  Bb4 .    C5  .  Bb4 .    A4  .  G4  .  |
  F4  .  Eb4 .    D4  .  .   .    .   .  .   .    .   .  .   .  |
`);
/** Bars 5–8: the answer from the fourth */
const A_ANSWER = seq(`
  G4  .  .   A4   Bb4 .  A4  .    G4  .  F4  .    Eb4 .  F4  .  |
  G4  .  .   .    A4  .  G4  F4   Eb4 .  .   .    D4  .  .   .  |
  Bb3 .  D4  .    Eb4 .  F4  .    G4  .  F4  Eb4  D4  .  Eb4 .  |
  F4  .  .   .    Eb4 .  D4  .    D4  .  .   .    .   .  .   .  |
`);
/** Bars 9–12: the rise to the high E flat */
const A_RISE = seq(`
  A4  .  .   .    C5  .  D5  .    Eb5 .  D5  .    C5  .  Bb4 .  |
  A4  .  Bb4 .    C5  .  D5  .    C5  .  Bb4 A4   G4  .  .   .  |
  F4  .  G4  .    A4  .  Bb4 .    A4  .  G4  .    F4  .  Eb4 .  |
  F4  .  G4  .    A4  .  .   .    G4  .  .   .    A4  .  .   .  |
`);
/** Bars 15–16: a falling run and the cadence onto D */
const A_CADENCE = seq(`
  D5  C5 Bb4 A4   G4  .  F4  .    Eb4 .  F4  G4   F4  .  Eb4 .  |
  Eb4 .  .   .    D4  .  .   .    D4  .  .   .    .   .  .   .  |
`);

export const CAIRO_ACT_A_MELODY: Lane = [
  ...A_OPENING,
  ...A_ANSWER,
  ...A_RISE,
  ...A_OPENING.slice(0, 32),
  ...A_CADENCE,
];

/** The oud under the qanun: tonic and fifth, then the fourth and the minor third, a two-bar cycle */
const OUD: Lane = seq(`
  D3  .  .   .    .   .  .   .    A3  .  .   .    .   .  .   .  |
  G3  .  .   .    .   .  .   .    F3  .  .   .    Eb3 .  .   .  |
`);
/** Low D drone under everything */
const DRONE: Lane = bar<number>(16, [[0, midi('D2')]]);

/**
 * Darbuka and riq, one bar: the maqsum's dum on the downbeats ('K'), its teks ('T') and the riq's
 * jingles ('H') in between.
 */
const TAKHT_PERC: PercHit[] = ['K', null, 'H', 'T', null, 'H', 'T', null, 'K', null, 'H', null, 'T', 'H', null, 'H'];

export const CAIRO_ACT_A: ThemePattern = {
  tempoMs: 165,
  timbre: 'harp', // a bright, ringing pluck: the qanun
  barSteps: 16,
  lead: 'pluck',
  melody: CAIRO_ACT_A_MELODY,
  harmony: OUD,
  bass: DRONE,
  perc: TAKHT_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern shaabi groove (Nahawand on C), 16 bars × 16 steps at 120 ms (125 BPM) ≈ 31 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: riff, verse, hook, riff */
const B_ROOTS = ['Cm', 'Cm', 'Fm', 'G', 'Cm', 'Ab', 'Fm', 'G', 'Ab', 'Fm', 'G', 'Cm', 'Cm', 'Cm', 'Fm', 'G'];
/** Pad voicings in the middle register (Nahawand: the minor tonic and iv, the major V) */
const PAD: Record<string, number[]> = {
  Cm: [55, 60, 63],
  Fm: [56, 60, 65],
  G: [55, 59, 62],
  Ab: [56, 60, 63],
};
const B_BASS_ROOT: Record<string, number> = { Cm: midi('C2'), Fm: midi('F2'), G: midi('G2'), Ab: midi('Ab2') };

/** Shaabi bass: root on the maqsum accents, the fifth before the bar line */
const shaabiBass = (r: number): Lane => bar<number>(16, [[0, r], [3, r], [8, r], [11, r], [14, r + 7]]);

/** The synth riff */
const B_RIFF = seq(`
  C5  .  .   B4   C5  .  G4  .    Ab4 .  G4  .    F4  .  Eb4 .  |
  D4  .  Eb4 .    F4  .  G4  .    Ab4 .  .   .    G4  .  .   .  |
  F4  .  .   G4   Ab4 .  G4  .    F4  .  Eb4 .    D4  .  C4  .  |
  B3  .  D4  .    F4  .  .   .    G4  .  .   .    .   .  .   .  |
`);
/** The verse */
const B_VERSE = seq(`
  G4  .  .   .    Ab4 .  G4  .    Eb4 .  .   .    C4  .  .   .  |
  Eb4 .  .   .    F4  .  Eb4 .    C4  .  .   .    Ab3 .  .   .  |
  F4  .  .   .    G4  .  Ab4 .    G4  .  F4  .    Eb4 .  D4  .  |
  D4  .  .   .    F4  .  .   .    B3  .  .   .    D4  .  .   .  |
`);
/** The hook, up to the high E flat */
const B_HOOK = seq(`
  Eb5 .  .   D5   C5  .  .   .    Ab4 .  C5  .    Eb5 .  .   .  |
  D5  .  .   C5   Ab4 .  .   .    F4  .  Ab4 .    C5  .  .   .  |
  B4  .  .   .    D5  .  C5  .    B4  .  G4  .    F4  .  D4  .  |
  Eb4 .  G4  .    C5  .  .   .    G4  .  .   .    C5  .  .   .  |
`);

const B_KIT: DrumKit = {
  // Four on the floor
  kick: hits('x...x...x...x...'),
  // Hand claps on the backbeat from the verse on (after the four-bar riff)
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.......x.xx'),
  hat: hits('..x...x...x...x.'),
};

/** Darbuka maqsum over the kit */
const DARBUKA: PercHit[] = ['K', null, 'T', null, null, null, 'T', null, 'K', null, null, null, 'T', null, 'H', 'H'];

export const CAIRO_ACT_B: ThemePattern = {
  tempoMs: 120,
  timbre: 'koto', // unused by the synth lead, kept for the type
  barSteps: 16,
  lead: 'synthLead',
  melody: [...B_RIFF, ...B_VERSE, ...B_HOOK, ...B_RIFF],
  bass: bars(B_ROOTS, (r) => shaabiBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(B_ROOTS, (r) => bar<number[]>(16, [[0, PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: DARBUKA,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's qanun tune over Act B's bass, pad and kit re-voiced for Kurd on D,
// darbuka kept, +2 semitones, 16 bars × 16 steps at 140 ms ≈ 36 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar (written in D) under the opening, answer, rise, opening and cadence */
const C_ROOTS = ['Dm', 'Gm', 'F', 'Dm', 'Gm', 'Eb', 'Bb', 'Dm', 'Cm', 'Gm', 'Bb', 'F', 'Dm', 'Gm', 'Gm', 'Dm'];
/** Low pad (F3–F4) so the lead stays on top */
const C_PAD: Record<string, number[]> = {
  Dm: [57, 62, 65],
  Gm: [55, 58, 62],
  F: [57, 60, 65],
  Eb: [55, 58, 63],
  Bb: [53, 58, 62],
  Cm: [55, 60, 63],
};
const C_BASS_ROOT: Record<string, number> = {
  Dm: midi('D2'),
  Gm: midi('G2'),
  F: midi('F2'),
  Eb: midi('Eb2'),
  Bb: midi('Bb1'),
  Cm: midi('C2'),
};

export const CAIRO_ACT_C: ThemePattern = {
  tempoMs: 140,
  timbre: 'harp',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  melody: CAIRO_ACT_A_MELODY,
  harmony: OUD,
  bass: bars(C_ROOTS, (r) => shaabiBass(C_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(C_ROOTS, (r) => bar<number[]>(16, [[0, C_PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: DARBUKA,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('..x...x...x...x.'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the opening phrase alone (bars 1–4 of Act A) over the oud, drone, darbuka and riq
// ---------------------------------------------------------------------------------------------

export const CAIRO_THEME: ThemePattern = {
  tempoMs: 165,
  timbre: 'harp',
  melody: A_OPENING,
  harmony: OUD,
  bass: DRONE,
  perc: TAKHT_PERC,
  targetRms: 0.1,
};
