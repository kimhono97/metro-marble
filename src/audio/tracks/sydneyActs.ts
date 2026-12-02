/**
 * Sydney three-act BGM (P-009). All material is original — no bush ballad, folk standard or pub
 * rock song is quoted.
 * - Act A (traditional): a bush band jig in G major, 12/8 — the tune (bars 1–8, an A part that
 *   answers itself), then a higher B part over E minor (9–16) that turns home through D. The
 *   accordion carries the tune, a banjo vamp ('koto' pluck) answers on the off-beats, the double
 *   bass walks root and fifth, and the bodhran ('K', 'D') and the lagerphone ('H', 'T') keep the
 *   jig lilt.
 * - Act B (modern): pub rock in A major — a guitar-like riff, a verse, a chorus that climbs to the
 *   high A, and the riff again, over A – D – E with an eighth-note bass, chord stabs and a straight
 *   rock kit.
 * - Act C (finale): Act A's jig over Act B's eighth-note bass and stabs in 12/8 with a rock kit,
 *   a whole tone higher (A major) and about 15% faster than Act A.
 */
import { DrumKit, Lane, PercHit, ThemePattern, midi, seq, hits } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (bush band jig), 16 bars × 12 steps at 170 ms ≈ 33 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the tune */
const A_TUNE = seq(`
  G4  .  B4   D5  .  B4   G4  .  B4   D5  .  E5   |
  E5  .  C5   G4  .  C5   E5  .  G5   E5  .  C5   |
  D5  .  B4   G4  .  B4   D5  .  G5   F#5 .  E5   |
  D5  .  A4   F#4 .  A4   D5  .  .    .   .  .    |
`);
/** Bars 5–8: the tune answers itself and comes home to G */
const A_ANSWER = seq(`
  G4  .  B4   D5  .  B4   G4  .  B4   D5  .  E5   |
  E5  .  G5   E5  .  C5   B4  .  C5   D5  .  E5   |
  F#5 .  E5   D5  .  C5   B4  .  A4   F#4 .  A4   |
  G4  .  .    B4  .  D5   G4  .  .    .   .  .    |
`);
/** Bars 9–12: the B part, up over E minor */
const A_HIGH = seq(`
  B5  .  G5   E5  .  G5   B5  .  A5   G5  .  E5   |
  G5  .  E5   C5  .  E5   G5  .  .    E5  .  C5   |
  D5  .  G5   B5  .  G5   D5  .  G5   B5  .  A5   |
  A5  .  F#5  D5  .  F#5  A5  .  .    .   .  .    |
`);
/** Bars 13–16: the B part turns down through D to the final G */
const A_TURN = seq(`
  B5  .  G5   E5  .  G5   B5  .  A5   G5  .  E5   |
  C5  .  E5   G5  .  E5   C5  .  D5   E5  .  F#5  |
  G5  .  F#5  E5  .  D5   C5  .  B4   A4  .  F#4  |
  G4  .  .    D4  .  .    G4  .  .    .   .  .    |
`);

export const SYDNEY_ACT_A_MELODY: Lane = [...A_TUNE, ...A_ANSWER, ...A_HIGH, ...A_TURN];

/** One chord per bar (written in G) under the tune, answer, B part and turn */
const A_ROOTS = ['G', 'C', 'G', 'D', 'G', 'C', 'D', 'G', 'Em', 'C', 'G', 'D', 'Em', 'C', 'D', 'G'];
/** Banjo vamp: the third and the fifth of each chord on the jig off-beats */
const VAMP: Record<string, [number, number]> = {
  G: [midi('B3'), midi('D4')],
  C: [midi('C4'), midi('E4')],
  D: [midi('A3'), midi('F#4')],
  Em: [midi('G3'), midi('B3')],
};
const A_BASS_ROOT: Record<string, number> = { G: midi('G2'), C: midi('C3'), D: midi('D2'), Em: midi('E2') };

const banjoVamp = (r: string): Lane => {
  const [lo, hi] = VAMP[r];
  return bar<number>(12, [[2, lo], [5, hi], [8, lo], [11, hi]]);
};
/** The double bass on the root and the fifth, one per dotted beat */
const jigBass = (r: number): Lane => bar<number>(12, [[0, r], [3, r + 7], [6, r], [9, r + 7]]);

/** Bodhran on the dotted beats, the lagerphone's jingle and stick in between */
const BODHRAN: PercHit[] = ['K', null, 'H', 'D', null, 'H', 'K', null, 'H', 'D', 'T', 'H'];

export const SYDNEY_ACT_A: ThemePattern = {
  tempoMs: 170,
  timbre: 'koto', // a bright plucked twang for the banjo vamp
  barSteps: 12,
  lead: 'accordion',
  melody: SYDNEY_ACT_A_MELODY,
  harmony: bars(A_ROOTS, banjoVamp),
  bass: bars(A_ROOTS, (r) => jigBass(A_BASS_ROOT[r])),
  perc: BODHRAN,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern pub rock (A major), 16 bars × 16 steps at 125 ms (120 BPM) ≈ 32 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: riff, verse, chorus, riff */
const B_ROOTS = ['A', 'A', 'D', 'E', 'A', 'F#m', 'D', 'E', 'D', 'E', 'D', 'E', 'A', 'A', 'D', 'E'];
const STAB: Record<string, number[]> = {
  A: [57, 61, 64],
  D: [57, 62, 66],
  E: [56, 59, 64],
  'F#m': [57, 61, 66],
};
const B_BASS_ROOT: Record<string, number> = { A: midi('A2'), D: midi('D2'), E: midi('E2'), 'F#m': midi('F#2') };

/** Driving eighth-note bass, the fifth on the last eighth */
const rockBass = (r: number): Lane =>
  bar<number>(16, [[0, r], [2, r], [4, r], [6, r], [8, r], [10, r], [12, r], [14, r + 7]]);

/** The guitar riff */
const B_RIFF = seq(`
  A4  .  .   C#5  .   E5  .  .    A4  .  .   C#5  E5  .  F#5 .  |
  E5  .  .   C#5  .   A4  .  .    B4  .  C#5 .    A4  .  .   .  |
  D5  .  .   F#5  .   A5  .  .    F#5 .  E5  .    D5  .  .   .  |
  E5  .  .   G#5  .   B5  .  .    A5  .  G#5 .    E5  .  .   .  |
`);
/** The verse, in longer notes */
const B_VERSE = seq(`
  C#5 .  .   .    C#5 .  B4  A4   B4  .  .   .    C#5 .  .   .  |
  A4  .  .   .    F#4 .  A4  B4   C#5 .  .   .    .   .  .   .  |
  D5  .  .   .    D5  .  C#5 B4   A4  .  .   .    F#4 .  .   .  |
  E4  .  .   .    G#4 .  .   .    B4  .  .   .    .   .  .   .  |
`);
/** The chorus, up to the high A */
const B_CHORUS = seq(`
  F#5 .  .   .    E5  .  D5  .    E5  .  .   .    F#5 .  .   .  |
  G#5 .  .   .    F#5 .  E5  .    B4  .  .   .    .   .  .   .  |
  A5  .  .   .    F#5 .  E5  .    D5  .  E5  .    F#5 .  .   .  |
  E5  .  .   .    .   .  B4  .    G#4 .  .   .    E5  .  .   .  |
`);

const B_KIT: DrumKit = {
  kick: hits('x.......x.x.....'),
  snare: hits('....x.......x...'.repeat(15) + '....x.......x.xx'),
  hat: hits('x.x.x.x.x.x.x.x.'),
};

export const SYDNEY_ACT_B: ThemePattern = {
  tempoMs: 125,
  timbre: 'koto',
  barSteps: 16,
  lead: 'synthLead', // the lead guitar
  melody: [...B_RIFF, ...B_VERSE, ...B_CHORUS, ...B_RIFF],
  bass: bars(B_ROOTS, (r) => rockBass(B_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(B_ROOTS, (r) => bar<number[]>(16, [[0, STAB[r]], [6, STAB[r]], [8, STAB[r]]])),
  chordVoice: 'epiano',
  chordGain: 0.04,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A's jig over Act B's bass and stabs in 12/8 with a rock kit,
// +2 semitones, 16 bars × 12 steps at 148 ms ≈ 28 s
// ---------------------------------------------------------------------------------------------

/** Chord stabs (written in G), low so the lead stays on top */
const C_STAB: Record<string, number[]> = {
  G: [55, 59, 62],
  C: [55, 60, 64],
  D: [54, 57, 62],
  Em: [55, 59, 64],
};

/** Driving bass on every dotted beat and its pickup, the fifth before the bar line */
const finaleBass = (r: number): Lane => bar<number>(12, [[0, r], [2, r], [3, r], [6, r], [8, r], [9, r + 7]]);

export const SYDNEY_ACT_C: ThemePattern = {
  tempoMs: 148,
  timbre: 'koto',
  barSteps: 12,
  transpose: 2,
  lead: 'accordion',
  melody: SYDNEY_ACT_A_MELODY,
  harmony: bars(A_ROOTS, banjoVamp),
  bass: bars(A_ROOTS, (r) => finaleBass(A_BASS_ROOT[r])),
  bassVoice: 'synth',
  chords: bars(A_ROOTS, (r) => bar<number[]>(12, [[0, C_STAB[r]], [6, C_STAB[r]]])),
  chordVoice: 'epiano',
  chordGain: 0.035,
  perc: BODHRAN,
  kit: {
    kick: hits('x.....x.....'),
    snare: hits('...x.....x..'.repeat(15) + '...x..x.xxxx'),
    hat: hits('x.xx.xx.xx.x'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the tune alone (bars 1–4 of Act A) over the banjo vamp, bass and bodhran
// ---------------------------------------------------------------------------------------------

export const SYDNEY_THEME: ThemePattern = {
  tempoMs: 170,
  timbre: 'koto',
  barSteps: 12,
  lead: 'accordion',
  melody: A_TUNE,
  harmony: bars(A_ROOTS.slice(0, 4), banjoVamp),
  bass: bars(A_ROOTS.slice(0, 4), (r) => jigBass(A_BASS_ROOT[r])),
  perc: BODHRAN,
  targetRms: 0.1,
};
