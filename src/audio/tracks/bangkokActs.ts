/**
 * Bangkok three-act BGM (P-009). All material is original — no classical Thai composition, luk
 * thung or mor lam song is quoted. Thai music divides the octave into seven near-equal steps; the
 * tunes keep to the five main tones that most melodies lean on, written here as G pentatonic
 * (G A B D E) for the piphat and A minor pentatonic (A C D E G, the mor lam "lai noi" colour) for
 * the pop act.
 * - Act A (traditional): a piphat-style piece — the ranat ek (xylophone) runs in steady eighths
 *   with sixteenth-note flourishes, the khong wong yai (gong circle) plays the skeletal melody on
 *   the beats below it over a soft drone, and the taphon drum with the ching cymbals marks the
 *   cycle (the open "ching" on the weak beat, the damped "chap" on the strong beat). Form: the
 *   main phrase (bars 1–4), a variation an octave up (5–8), the gong-circle register answer
 *   (9–12), then the opening and a running cadence back to G.
 * - Act B (modern): luk thung / mor lam pop — a twangy phin (lute) riff, held khaen (mouth-organ)
 *   chords as a pad, a bouncing bass and a four-on-the-floor kit with the ching on the off-beats.
 *   Riff, verse, hook, riff.
 * - Act C (finale): Act A's ranat ek tune over Act B's bass, khaen pads and kit with the ching
 *   kept, a whole tone higher and about 13% faster than Act A.
 */
import { DrumKit, Lane, PercHit, ThemePattern, midi, seq, hits } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (piphat: ranat ek, khong wong yai, taphon and ching), 16 bars × 16 steps at
// 150 ms ≈ 38 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the main phrase, rising from G to the high E and settling back on G */
const A_MAIN = seq(`
  G4  .  A4  .   B4  .  D5  .    E5  .  D5  .    B4  .  D5  .  |
  E5  .  G5  .   E5  .  D5  .    B4  .  A4  .    B4  .  .   .  |
  D5  .  E5  .   D5  .  B4  .    A4  .  G4  .    A4  .  B4  .  |
  A4  .  G4  .   E4  .  G4  .    A4  .  .   .    G4  .  .   .  |
`);
/** Bars 5–8: the variation an octave up, the ranat ek's bright register */
const A_HIGH = seq(`
  B4  .  D5  .   E5  .  G5  .    A5  .  G5  .    E5  .  G5  .  |
  A5  .  B5  .   A5  .  G5  .    E5  .  D5  .    E5  .  .   .  |
  G5  .  E5  .   D5  .  E5  .    D5  .  B4  .    A4  .  B4  .  |
  D5  .  B4  .   A4  .  B4  .    G4  .  .   .    G4  .  .   .  |
`);
/** Bars 9–12: the answer in the gong circle's middle register, turning round D */
const A_ANSWER = seq(`
  D4  .  E4  .   G4  .  A4  .    B4  .  A4  .    G4  .  E4  .  |
  D4  .  E4  .   D4  .  B3  .    A3  .  B3  .    D4  .  .   .  |
  E4  .  G4  .   A4  .  B4  .    D5  .  B4  .    A4  .  G4  .  |
  A4  .  B4  .   A4  .  G4  .    E4  .  D4  .    E4  .  .   .  |
`);
/** Bars 15–16: a sixteenth-note run and the cadence onto G */
const A_CADENCE = seq(`
  D5  E5 D5  B4  A4  B4 A4  G4   E4  G4 A4  B4   D5  .  B4  .  |
  A4  .  G4  .   A4  .  B4  .    G4  .  .   .    .   .  .   .  |
`);

export const BANGKOK_ACT_A_MELODY: Lane = [
  ...A_MAIN,
  ...A_HIGH,
  ...A_ANSWER,
  ...A_MAIN.slice(0, 32),
  ...A_CADENCE,
];

/** Khong wong yai: the skeletal melody on the beats, a four-bar cycle */
const KHONG: Lane = seq(`
  G3  .  .   .   D4  .  .   .    G3  .  .   .    B3  .  .   .  |
  E4  .  .   .   D4  .  .   .    B3  .  .   .    A3  .  .   .  |
  D4  .  .   .   B3  .  .   .    A3  .  .   .    G3  .  .   .  |
  A3  .  .   .   E3  .  .   .    G3  .  .   .    .   .  .   .  |
`);
/** Soft G drone under everything */
const DRONE: Lane = bar<number>(16, [[0, midi('G2')]]);

/**
 * Taphon and ching, one bar: taphon strokes ('D' open + slap, 'K' low) on the beats and
 * between, the open ching ('H') on the weak beat and the damped chap ('T') on the strong beat.
 */
const PIPHAT_PERC: PercHit[] = ['D', null, null, null, 'H', null, 'K', null, 'K', null, 'K', null, 'T', null, 'H', null];

export const BANGKOK_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'marimba', // wooden bars: the ranat ek
  barSteps: 16,
  lead: 'pluck',
  melody: BANGKOK_ACT_A_MELODY,
  harmony: KHONG,
  bass: DRONE,
  perc: PIPHAT_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern luk thung / mor lam pop (A minor pentatonic), 16 bars × 16 steps at 120 ms
// (125 BPM) ≈ 31 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: Am – G – C – Am, four times */
const B_ROOTS = ['Am', 'G', 'C', 'Am', 'Am', 'G', 'C', 'Am', 'Am', 'G', 'C', 'Am', 'Am', 'G', 'C', 'Am'];
/** Khaen chords: open fifths and octaves with the third on top, as the mouth organ voices them */
const KHAEN: Record<string, number[]> = {
  Am: [57, 64, 69, 72],
  G: [55, 62, 67, 71],
  C: [55, 60, 67, 72],
};
const B_BASS_ROOT: Record<string, number> = { Am: midi('A2'), G: midi('G2'), C: midi('C3') };

/** Bouncing luk thung bass: root, root, fifth, root */
const lukThungBass = (r: number): Lane => bar<number>(16, [[0, r], [6, r], [8, r + 7], [12, r]]);

/** The phin riff */
const B_RIFF = seq(`
  A4  .  C5  A4  .   D5 .   C5   A4  .  G4  .    E4  .  G4  .  |
  A4  .  C5  A4  .   D5 .   E5   D5  .  C5  .    A4  .  .   .  |
  G4  .  A4  G4  .   E4 .   D4   E4  .  G4  .    A4  .  C5  .  |
  A4  .  G4  .   E4  .  D4  .    A3  .  .   .    A4  .  .   .  |
`);
/** The verse, in longer notes */
const B_VERSE = seq(`
  E5  .  .   .   D5  .  C5  .    D5  .  .   .    E5  .  .   .  |
  G5  .  .   .   E5  .  D5  .    E5  .  .   .    D5  .  .   .  |
  C5  .  .   .   D5  .  E5  .    G5  .  E5  .    D5  .  .   .  |
  C5  .  A4  .   G4  .  A4  .    A4  .  .   .    .   .  .   .  |
`);
/** The hook, up to the high C */
const B_HOOK = seq(`
  A5  .  G5  .   E5  .  G5  .    A5  .  .   .    C6  .  A5  .  |
  G5  .  E5  .   D5  .  E5  .    G5  .  .   .    .   .  .   .  |
  E5  .  G5  .   A5  .  G5  .    E5  .  D5  .    C5  .  D5  .  |
  E5  .  .   .   D5  .  C5  .    A4  .  .   .    .   .  .   .  |
`);

const B_KIT: DrumKit = {
  kick: hits('x...x...x...x...'),
  // The backbeat enters with the verse (after the four-bar riff)
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.......x.xx'),
  // The ching on the off-beats
  hat: hits('..x...x...x...x.'),
};

/** Klong drum: low strokes ahead of the beat, slaps on the upbeats */
const KLONG: PercHit[] = ['K', null, null, 'K', null, null, 'T', null, 'K', null, 'K', null, null, null, 'T', null];

export const BANGKOK_ACT_B: ThemePattern = {
  tempoMs: 120,
  timbre: 'koto', // bright twang with a buzzing partial: the phin
  barSteps: 16,
  lead: 'pluck',
  melody: [...B_RIFF, ...B_VERSE, ...B_HOOK, ...B_RIFF],
  bass: bars(B_ROOTS, (r) => lukThungBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(B_ROOTS, (r) => bar<number[]>(16, [[0, KHAEN[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: KLONG,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's ranat ek tune over Act B's bass, khaen pads and kit, ching kept,
// +2 semitones, 16 bars × 16 steps at 130 ms ≈ 33 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar (written in G) under the main phrase, variation, answer and cadence */
const C_ROOTS = ['G', 'Em', 'G', 'G', 'Em', 'D', 'Em', 'G', 'D', 'D', 'Em', 'G', 'G', 'Em', 'D', 'G'];
/** Low khaen chords (D3–B3) so the ranat ek stays on top */
const C_PAD: Record<string, number[]> = {
  G: [50, 55, 59],
  Em: [52, 55, 59],
  D: [50, 54, 57],
};
const C_ROOT: Record<string, number> = { G: midi('G2'), Em: midi('E2'), D: midi('D2') };

export const BANGKOK_ACT_C: ThemePattern = {
  tempoMs: 130,
  timbre: 'marimba',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  melody: BANGKOK_ACT_A_MELODY,
  harmony: KHONG,
  bass: bars(C_ROOTS, (r) => lukThungBass(C_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(C_ROOTS, (r) => bar<number[]>(16, [[0, C_PAD[r]]])),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: PIPHAT_PERC,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('..x...x...x...x.'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the main phrase alone (bars 1–4 of Act A) over the gong circle, drone and ching
// ---------------------------------------------------------------------------------------------

export const BANGKOK_THEME: ThemePattern = {
  tempoMs: 150,
  timbre: 'marimba',
  melody: A_MAIN,
  harmony: KHONG,
  bass: DRONE,
  perc: PIPHAT_PERC,
  targetRms: 0.1,
};
