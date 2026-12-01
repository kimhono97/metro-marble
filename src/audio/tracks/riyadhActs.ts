/**
 * Riyadh three-act BGM (P-009). All material is original — no ardah poem, samri or khaliji song is
 * quoted. Arabic maqam music uses quarter tones the synthesizer cannot bend reliably, so every act
 * keeps to maqam Hijaz on D (D Eb F# G A Bb C), which needs none and carries the region's colour
 * through its augmented second (Eb–F#).
 * - Act A (traditional): a Najdi ardah — the call of the lead singer (bars 1–4), the chorus
 *   answering from the fifth (5–8), a rise to the high D (9–12), the call again and a falling
 *   cadence. The rababa-like lead sits over a D drone with the chorus fifth; the large tabl
 *   drums ('D', 'K') and the tar frame drums ('T') keep the slow, heavy ardah step.
 * - Act B (modern): khaliji pop — an oud riff, a qanun-style verse and a hook up to the high D over
 *   a D – Gm – Cm Hijaz progression, a synth bass, a pad and the khaliji groove (kick on the
 *   3 + 3 + 2 pattern, hand claps on the backbeat). Riff, verse, hook, riff.
 * - Act C (finale): Act A's ardah tune over Act B's bass, pad and groove, a whole tone higher and
 *   about 18% faster than Act A, the tabl and tar kept.
 */
import { DrumKit, Lane, PercHit, ThemePattern, midi, seq, hits } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (ardah: lead voice line, chorus fifth, tabl and tar), 16 bars × 16 steps at
// 170 ms ≈ 44 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the call, climbing through the augmented second and settling back on D */
const A_CALL = seq(`
  D4  .  .   Eb4  F#4 .  G4  .    A4  .  .   .    G4  .  F#4 .  |
  G4  .  A4  .    Bb4 .  A4  .    G4  .  F#4 .    Eb4 .  .   .  |
  D4  .  Eb4 .    F#4 .  .   .    G4  .  A4  .    G4  .  F#4 .  |
  Eb4 .  .   .    F#4 .  Eb4 .    D4  .  .   .    .   .  .   .  |
`);
/** Bars 5–8: the chorus answers from the fifth */
const A_RESPONSE = seq(`
  A4  .  .   Bb4  A4  .  G4  .    F#4 .  .   .    G4  .  A4  .  |
  Bb4 .  A4  .    G4  .  F#4 .    G4  .  .   .    .   .  .   .  |
  F#4 .  G4  .    A4  .  Bb4 .    A4  .  G4  .    F#4 .  Eb4 .  |
  F#4 .  .   .    Eb4 .  .   .    D4  .  .   .    .   .  .   .  |
`);
/** Bars 9–12: the rise to the high D */
const A_RISE = seq(`
  A4  .  .   .    D5  .  .   .    C5  .  Bb4 .    A4  .  .   .  |
  Bb4 .  C5  .    D5  .  C5  .    Bb4 .  A4  .    G4  .  .   .  |
  A4  .  Bb4 .    A4  .  G4  .    F#4 .  G4  .    A4  .  .   .  |
  G4  .  F#4 .    Eb4 .  F#4 .    G4  .  .   .    A4  .  .   .  |
`);
/** Bars 15–16: a falling run and the cadence onto D */
const A_CADENCE = seq(`
  D5  C5 Bb4 A4   G4  .  A4  .    Bb4 .  A4  G4   F#4 .  Eb4 .  |
  F#4 .  Eb4 .    D4  .  .   .    D4  .  .   .    .   .  .   .  |
`);

export const RIYADH_ACT_A_MELODY: Lane = [
  ...A_CALL,
  ...A_RESPONSE,
  ...A_RISE,
  ...A_CALL.slice(0, 32),
  ...A_CADENCE,
];

/** The chorus holding the tonic and the fifth, a two-bar cycle */
const CHORUS: Lane = seq(`
  D3  .  .   .    .   .  .   .    A3  .  .   .    .   .  .   .  |
  D3  .  .   .    .   .  .   .    G3  .  .   .    A3  .  .   .  |
`);
/** Low D drone under everything */
const DRONE: Lane = bar<number>(16, [[0, midi('D2')]]);

/**
 * Tabl and tar, one bar: the big tabl on the downbeat ('D') and the heavy step ('K'), the tar
 * frame drums answering in between ('T') — the slow ardah walk.
 */
const ARDAH_PERC: PercHit[] = ['D', null, null, null, 'T', null, 'T', null, 'K', null, null, 'K', 'T', null, 'T', null];

export const RIYADH_ACT_A: ThemePattern = {
  tempoMs: 170,
  timbre: 'koto', // a bowed-string bite on the attack: the rababa line over the chant
  barSteps: 16,
  lead: 'pluck',
  melody: RIYADH_ACT_A_MELODY,
  harmony: CHORUS,
  bass: DRONE,
  perc: ARDAH_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern khaliji pop (Hijaz on D), 16 bars × 16 steps at 125 ms (120 BPM) ≈ 32 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: riff, verse, hook, riff */
const B_ROOTS = ['D', 'D', 'Gm', 'D', 'Gm', 'D', 'Cm', 'D', 'D', 'Gm', 'Cm', 'D', 'D', 'D', 'Gm', 'D'];
/** Pad voicings in the middle register (Hijaz: D major over the minor iv and vii chords) */
const PAD: Record<string, number[]> = {
  D: [57, 62, 66],
  Gm: [55, 58, 62],
  Cm: [55, 60, 63],
};
const B_BASS_ROOT: Record<string, number> = { D: midi('D2'), Gm: midi('G2'), Cm: midi('C3') };

/** Khaliji bass: root on the 3 + 3 + 2 accents, the fifth before the bar line */
const khalijiBass = (r: number): Lane => bar<number>(16, [[0, r], [6, r], [10, r], [14, r + 7]]);

/** The oud riff */
const B_RIFF = seq(`
  D4  .  Eb4 F#4  .   G4 .   F#4   Eb4 .  D4  .    A3  .  D4  .  |
  D4  .  Eb4 F#4  .   G4 .   A4    Bb4 .  A4  .    G4  .  F#4 .  |
  G4  .  A4  Bb4  .   A4 .   G4    F#4 .  G4  .    Eb4 .  D4  .  |
  C4  .  D4  .    Eb4 .  F#4 .     D4  .  .   .    .   .  .   .  |
`);
/** The verse, in the qanun's longer notes */
const B_VERSE = seq(`
  G4  .  .   .    A4  .  Bb4 .    A4  .  .   .    G4  .  .   .  |
  F#4 .  .   .    G4  .  A4  .    F#4 .  .   .    Eb4 .  .   .  |
  Eb4 .  .   .    F#4 .  G4  .    Eb4 .  .   .    C4  .  .   .  |
  D4  .  .   .    Eb4 .  F#4 .    D4  .  .   .    .   .  .   .  |
`);
/** The hook, up to the high D */
const B_HOOK = seq(`
  A4  .  D5  .    C5  .  Bb4 .    A4  .  .   .    Bb4 .  A4  .  |
  G4  .  Bb4 .    A4  .  G4  .    F#4 .  .   .    .   .  .   .  |
  G4  .  C5  .    Bb4 .  A4  .    G4  .  .   .    F#4 .  Eb4 .  |
  F#4 .  G4  .    A4  .  F#4 .    D4  .  .   .    .   .  .   .  |
`);

const B_KIT: DrumKit = {
  // The khaliji 3 + 3 + 2 kick
  kick: hits('x..x..x...x..x..'),
  // Hand claps on the backbeat from the verse on (after the four-bar riff)
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.......x.xx'),
  hat: hits('..x...x...x...x.'),
};

/** Tar frame drum over the kit */
const TAR: PercHit[] = ['K', null, null, 'T', null, null, 'K', null, 'T', null, 'K', null, null, 'T', null, null];

export const RIYADH_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'koto', // bright twang: the oud riff
  barSteps: 16,
  lead: 'pluck',
  melody: [...B_RIFF, ...B_VERSE, ...B_HOOK, ...B_RIFF],
  bass: bars(B_ROOTS, (r) => khalijiBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(B_ROOTS, (r) => bar<number[]>(16, [[0, PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: TAR,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's ardah tune over Act B's bass, pad and groove, tabl and tar kept,
// +2 semitones, 16 bars × 16 steps at 140 ms ≈ 36 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar (written in D) under the call, answer, rise, call and cadence */
const C_ROOTS = ['D', 'Gm', 'D', 'D', 'D', 'Gm', 'Cm', 'D', 'D', 'Gm', 'D', 'Cm', 'D', 'Gm', 'Gm', 'D'];
/** Low pad (G3–D4) so the lead stays on top */
const C_PAD: Record<string, number[]> = {
  D: [54, 57, 62],
  Gm: [55, 58, 62],
  Cm: [55, 60, 63],
};

export const RIYADH_ACT_C: ThemePattern = {
  tempoMs: 140,
  timbre: 'koto',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  melody: RIYADH_ACT_A_MELODY,
  harmony: CHORUS,
  bass: bars(C_ROOTS, (r) => khalijiBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(C_ROOTS, (r) => bar<number[]>(16, [[0, C_PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: ARDAH_PERC,
  kit: {
    kick: hits('x..x..x...x..x..'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('..x...x...x...x.'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the call alone (bars 1–4 of Act A) over the chorus, drone, tabl and tar
// ---------------------------------------------------------------------------------------------

export const RIYADH_THEME: ThemePattern = {
  tempoMs: 170,
  timbre: 'koto',
  melody: A_CALL,
  harmony: CHORUS,
  bass: DRONE,
  perc: ARDAH_PERC,
  targetRms: 0.1,
};
