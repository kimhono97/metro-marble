/**
 * London three-act BGM (P-009).
 * - Act A (traditional): the original G-major brass-band hornpipe, grown to 16 bars. Each phrase
 *   opens with a different change of the Westminster Quarters (Big Ben chimes, public domain):
 *   change 1 (B-A-G-D) for the main phrase, change 2 (G-B-A-D) for an answer that turns to the
 *   dominant, change 4 (B-G-A-D) for an E-minor contrast. Every new bar keeps the onset grid of
 *   the matching original bar, so the dotted hornpipe lilt never changes.
 * - Act B (modern): an original Britpop-style piece in A major — jangly twelve-string arpeggios
 *   (bright sawtooth pluck with an octave partial), driving eighth-note bass, a pop kit and a
 *   singable synth lead over a Mixolydian bVII turnaround. Quotes no existing song.
 * - Act C (finale): Act A's cornet melody over a held pad, Act B's driving bass and a pop kit with
 *   the band drums kept, a whole tone higher (A major) and about 10% faster.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (brass cornet, G major hornpipe), 16 bars × 16 steps at 160 ms ≈ 41 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the original phrase (G – G/D – C/G – D7/G), opening with Westminster change 1 */
const A_P = seq(`
  B4 .  .  .   A4 .  .  .   G4 .  .  .   D4 .  G4 A4  |
  B4 .  .  G4  D5 .  .  B4  A4 .  .  F#4 D4 .  A4 B4  |
  C5 .  .  E5  G5 .  .  E5  D5 .  .  B4  G5 .  F#5 E5 |
  D5 .  .  C5  A4 .  .  F#4 G4 .  .  .   D4 .  .  .   |
`);
/** Bars 5–8: answer turning to the dominant (G/D – D/A – Em/A – D), Westminster change 2 */
const A_P2 = seq(`
  G4 .  .  .   B4 .  .  .   A4 .  .  .   D4 .  F#4 A4 |
  D5 .  .  A4  F#5 . .  D5  E5 .  .  C#5 A4 .  B4 C#5 |
  B4 .  .  G4  E5 .  .  B4  C#5 . .  A4  G5 .  F#5 E5 |
  F#5 . .  E5  D5 .  .  A4  D5 .  .  .   A4 .  .  .   |
`);
/** Bars 9–12: E-minor contrast (Em/D – C/G – Am/D – G/D), Westminster change 4, back home */
const A_Q = seq(`
  B4 .  .  .   G4 .  .  .   A4 .  .  .   D4 .  E4 F#4 |
  G4 .  .  E4  C5 .  .  G4  B4 .  .  G4  D5 .  C5 B4  |
  A4 .  .  C5  E5 .  .  A5  F#5 . .  D5  A5 .  G5 F#5 |
  G5 .  .  D5  B4 .  .  G4  A4 .  .  .   D4 .  .  .   |
`);

export const LONDON_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

/** Two chords per bar (beats 1–2 and 3–4) under the phrases P, P2, Q, P */
const HALF_CHORDS: Array<[string, string]> = [
  ['G', 'G'], ['G', 'D'], ['C', 'G'], ['D7', 'G'],
  ['G', 'D'], ['D', 'A'], ['Em', 'A'], ['D', 'D'],
  ['Em', 'D'], ['C', 'G'], ['Am', 'D'], ['G', 'D'],
  ['G', 'G'], ['G', 'D'], ['C', 'G'], ['D7', 'G'],
];

/** After-beat stabs (beats 2 and 4) of the original: two chord tones per half bar */
const STAB: Record<string, [string, string]> = {
  G: ['B3', 'D4'], D: ['D4', 'F#4'], C: ['C4', 'E4'], D7: ['C4', 'F#4'],
  Em: ['B3', 'E4'], A: ['C#4', 'E4'], Am: ['C4', 'E4'],
};

/** Harmony keeps the original slots (4, 6, 12, 14; the last bar of a phrase stops at 12) */
const harmonyBar = ([first, second]: [string, string], i: number): Lane => {
  const [a, b] = STAB[first].map(midi);
  const [c, d] = STAB[second].map(midi);
  return i % 4 === 3 ? bar<number>(16, [[4, a], [6, b], [12, c]]) : bar<number>(16, [[4, a], [6, b], [12, c], [14, d]]);
};

/** Bass on beats 1 and 3 plus a walking pickup (14), or a pickup on beat 4 in a phrase's last bar */
const A_BASS_NOTES = [
  ['G2', 'D3', 'B2'], ['G2', 'D3', 'B2'], ['C3', 'G2', 'B2'], ['D3', 'G2', 'D3'],
  ['G2', 'D3', 'C#3'], ['D3', 'A2', 'B2'], ['E3', 'A2', 'C#3'], ['D3', 'A2', 'D3'],
  ['E3', 'D3', 'B2'], ['C3', 'G2', 'G#2'], ['A2', 'D3', 'F#2'], ['G2', 'D3', 'A2'],
  ['G2', 'D3', 'B2'], ['G2', 'D3', 'B2'], ['C3', 'G2', 'B2'], ['D3', 'G2', 'D3'],
];
const bassBar = (notes: string[], i: number): Lane => {
  const [r, f, p] = notes.map(midi);
  return bar<number>(16, [[0, r], [8, f], [i % 4 === 3 ? 12 : 14, p]]);
};

/** Band drums: bass drum on 1 and 3, side drum on 2 and 4, ticks on the dotted pickups, a short roll */
const BAND_DRUMS: ThemePattern['perc'] = ['K', null, null, 'H', 'T', null, null, 'H', 'K', null, null, 'H', 'T', null, 'T', 'T'];

export const LONDON_ACT_A: ThemePattern = {
  tempoMs: 160,
  timbre: 'brass',
  barSteps: 16,
  leadGain: 0.42, // same cornet balance as the base theme
  melody: LONDON_ACT_A_MELODY,
  harmony: bars(HALF_CHORDS, harmonyBar),
  bass: bars(A_BASS_NOTES, bassBar),
  perc: BAND_DRUMS,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern Britpop (A major), 16 bars × 16 steps at 128 ms (≈117 BPM) ≈ 32.8 s
// ---------------------------------------------------------------------------------------------

/** Open-position twelve-string voicings for the jangly arpeggios */
const GUITAR: Record<string, string[]> = {
  A: ['A3', 'E4', 'A4', 'C#5'],
  E: ['E3', 'B3', 'E4', 'G#4'],
  'F#m': ['F#3', 'C#4', 'F#4', 'A4'],
  D: ['D4', 'A4', 'D5', 'F#5'],
  'C#m': ['C#4', 'G#4', 'C#5', 'E5'],
  G: ['G3', 'D4', 'G4', 'B4'],
};
const B_ROOT: Record<string, number> = {
  A: midi('A2'), E: midi('E2'), 'F#m': midi('F#2'), D: midi('D2'), 'C#m': midi('C#2'), G: midi('G2'),
};

/** Verse (bars 1–8) and chorus (bars 9–16), ending on the bVII (G) that lifts back to A */
const B_CHORDS = [
  'A', 'E', 'F#m', 'D',
  'A', 'E', 'D', 'E',
  'D', 'E', 'C#m', 'F#m',
  'D', 'E', 'A', 'G',
];

/** Eighth-note jangle: up the chord, then a rocking figure on the top strings */
const jangleBar = (chord: string): Lane => {
  const [n1, n2, n3, n4] = GUITAR[chord].map(midi);
  return bar<number>(16, [[0, n1], [2, n2], [4, n3], [6, n4], [8, n2], [10, n3], [12, n4], [14, n3]]);
};

/** Driving eighth-note root bass with an octave lift on the off-beat of beats 2 and 4 */
const driveBar = (root: number): Lane =>
  bar<number>(16, [[0, root], [2, root], [4, root], [6, root + 12], [8, root], [10, root], [12, root], [14, root + 12]]);

const B_MELODY = seq(`
  C#5 .  .  .   C#5 .  B4  .   A4 .  .  .   B4 .  C#5 . |
  B4  .  .  .   .   .  G#4 .   E4 .  .  .   .  .  .   . |
  A4  .  .  .   A4  .  B4  .   C#5 . .  .   E5 .  .   . |
  D5  .  .  .   C#5 .  .   .   A4 .  .  .   .  .  .   . |
  C#5 .  .  .   C#5 .  B4  .   A4 .  .  .   B4 .  C#5 . |
  E5  .  .  .   .   .  D5  .   B4 .  .  .   G#4 . .   . |
  A4  .  .  .   F#4 .  A4  .   D5 .  .  .   C#5 . B4  . |
  B4  .  .  .   .   .  .   .   E4 .  .  .   G#4 . B4  . |
  F#5 .  .  .   .   .  E5  .   D5 .  .  .   E5 .  F#5 . |
  E5  .  .  .   .   .  .   .   B4 .  .  .   .  .  .   . |
  E5  .  .  .   .   .  E5  .   G#5 . .  .   E5 .  C#5 . |
  C#5 .  .  .   .   .  B4  .   A4 .  .  .   .  .  .   . |
  F#5 .  .  .   .   .  E5  .   D5 .  .  .   E5 .  F#5 . |
  G#5 .  .  .   .   .  F#5 .   E5 .  .  .   B4 .  .   . |
  A5  .  .  .   .   .  E5  .   C#5 . .  .   E5 .  .   . |
  D5  .  .  .   .   .  .   .   B4 .  .  .   .  .  .   . |
`);

const POP_KIT: DrumKit = {
  kick: hits('x.....x.x.......'),
  snare: hits('....x.......x...'.repeat(7) + '....x.......x.xx'),
  hat: hits('x.x.x.x.x.x.x.o.'),
};

export const LONDON_ACT_B: ThemePattern = {
  tempoMs: 128,
  timbre: 'koto', // bright sawtooth pluck with an octave partial: the jangly twelve-string arpeggios
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.14,
  melody: B_MELODY,
  harmony: bars(B_CHORDS, jangleBar),
  bass: bars(B_CHORDS, (c) => driveBar(B_ROOT[c])),
  bassVoice: 'synth',
  kit: POP_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (cornet) over a held pad, Act B's driving bass and a pop kit,
// band drums kept, +2 semitones (A major), 16 bars × 16 steps at 145 ms ≈ 37.1 s
// ---------------------------------------------------------------------------------------------

/** Pad voicings (written in G, played a tone higher) */
const PAD: Record<string, number[]> = {
  G: [55, 59, 62, 67],
  D: [54, 57, 62, 66],
  C: [52, 55, 60, 64],
  D7: [54, 57, 60, 66],
  Em: [52, 55, 59, 64],
  A: [52, 57, 61, 64],
  Am: [52, 57, 60, 64],
};
const C_ROOT: Record<string, number> = {
  G: midi('G2'), D: midi('D2'), C: midi('C3'), D7: midi('D2'), Em: midi('E2'), A: midi('A2'), Am: midi('A2'),
};

/** A new pad chord only where the harmony changes; driving eighths with an octave pop per half bar */
const padBar = ([first, second]: [string, string]): (number[] | null)[] =>
  bar<number[]>(16, first === second ? [[0, PAD[first]]] : [[0, PAD[first]], [8, PAD[second]]]);
const drivingHalves = ([first, second]: [string, string]): Lane => {
  const [r1, r2] = [C_ROOT[first], C_ROOT[second]];
  return bar<number>(16, [[0, r1], [2, r1], [4, r1 + 12], [6, r1], [8, r2], [10, r2], [12, r2 + 12], [14, r2]]);
};

export const LONDON_ACT_C: ThemePattern = {
  tempoMs: 145,
  timbre: 'brass',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  melody: LONDON_ACT_A_MELODY,
  bass: bars(HALF_CHORDS, drivingHalves),
  bassVoice: 'synth',
  chords: bars(HALF_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.04,
  perc: BAND_DRUMS,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(7) + '....x...x.x.xxxx'),
    hat: hits('xxxxxxxxxxxxxxox'),
  },
  targetRms: 0.105,
};
