/**
 * Tokyo three-act BGM prototype (P-009).
 * - Act A (traditional): the original koto / Miyako-bushi phrase grown into a 16-bar AABA-like form.
 * - Act B (modern): an original City Pop-style piece — maj7/9 harmony, electric-piano comp,
 *   octave-popping synth bass, 100 BPM groove. Written from scratch; it quotes no existing song.
 * - Act C (finale): Act A's koto melody over Act B's rhythm section, a whole tone higher and
 *   faster, with denser hats and a driving bass ostinato.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (koto, D yo-scale), 16 bars × 16 steps at 175 ms ≈ 44.8 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the original Tokyo phrase */
const A_P_MELODY = seq(`
  D4 .  E4 .  A4 .  B4 A4  E4 .  D4 E4  A4 .  .  .  |
  B4 .  A4 E4 D4 .  B3 .   D4 E4 A4 .   E4 .  .  .  |
  D4 .  E4 A4 D5 .  B4 A4  B4 .  D5 E5  D5 .  B4 .  |
  A4 E4 D4 .  E4 .  B3 D4  D4 .  .  .   .  .  .  .  |
`);
/** Bars 5–8: the phrase answered an octave up, closing on a lower cadence */
const A_P2_MELODY = seq(`
  D5 .  E5 .  A5 .  B5 A5  E5 .  D5 E5  A5 .  .  .  |
  B5 .  A5 E5 D5 .  B4 .   D5 E5 G5 .   E5 .  .  .  |
  D5 .  B4 A4 G4 .  A4 B4  D5 .  E5 D5  B4 .  A4 .  |
  G4 A4 B4 .  A4 .  E4 D4  E4 .  .  .   .  .  .  .  |
`);
/**
 * Bars 9–12: contrast phrase leaning on E and G. Its pitches differ from P, but every bar reuses
 * the onset grid of the matching P bar (including the 16th-note turns), so the groove never
 * changes inside the loop — only the melody's centre does.
 */
const A_Q_MELODY = seq(`
  E4 .  G4 .  A4 .  B4 A4  G4 .  E4 G4  A4 .  .  .  |
  G4 .  E4 D4 E4 .  D4 .   E4 G4 A4 .   G4 .  .  .  |
  A4 .  B4 D5 E5 .  D5 B4  A4 .  B4 D5  E5 .  D5 .  |
  B4 A4 G4 .  E4 .  D4 E4  E4 .  .  .   .  .  .  .  |
`);
/** v1 of bars 9–12 (sparse, on-beat): kept for the finale (Act C) and lab comparison */
const A_Q_V1_MELODY = seq(`
  E4 .  .  .  G4 .  A4 .   B4 .  .  .   A4 .  G4 .  |
  E4 .  .  .  D4 .  E4 .   G4 .  .  .   .  .  .  .  |
  A4 .  .  .  B4 .  D5 .   E5 .  D5 B4  A4 .  .  .  |
  B4 .  A4 G4 E4 .  .  .   D4 .  E4 .   .  .  .  .  |
`);

const A_P_HARMONY = seq(`
  .  .  .  A3 .  .  .  .   .  .  .  A3  .  .  D4 .  |
  .  .  .  G3 .  .  .  .   .  .  .  A3  .  .  .  .  |
  .  .  .  A3 .  .  .  .   .  .  .  D4  .  .  E4 .  |
  .  .  .  A3 .  .  .  .   .  .  .  .   .  .  .  .  |
`);
const A_P2_HARMONY = seq(`
  .  .  .  D4 .  .  .  .   .  .  .  D4  .  .  G4 .  |
  .  .  .  B3 .  .  .  .   .  .  .  D4  .  .  .  .  |
  .  .  .  D4 .  .  .  .   .  .  .  G4  .  .  A4 .  |
  .  .  .  A3 .  .  .  .   .  .  .  .   .  .  .  .  |
`);
/** Same slots as P (3, 11, 14), new pitches */
const A_Q_HARMONY = seq(`
  .  .  .  G3 .  .  .  .   .  .  .  B3  .  .  E4 .  |
  .  .  .  E3 .  .  .  .   .  .  .  G3  .  .  .  .  |
  .  .  .  A3 .  .  .  .   .  .  .  D4  .  .  E4 .  |
  .  .  .  G3 .  .  .  .   .  .  .  .   .  .  .  .  |
`);
const A_Q_V1_HARMONY = seq(`
  .  .  .  .  G3 .  .  .   .  .  .  .   B3 .  .  .  |
  .  .  .  .  E3 .  .  .   .  .  .  .   G3 .  .  .  |
  .  .  .  .  A3 .  .  .   .  .  .  .   D4 .  .  .  |
  .  .  .  .  G3 .  .  .   .  .  .  .   .  .  .  .  |
`);

const A_P_BASS = seq(`
  D3 .  .  .  .  .  A3 .   D3 .  .  .   A3 .  .  .  |
  B2 .  .  .  .  .  E3 .   D3 .  .  .   A3 .  .  .  |
  D3 .  .  .  .  .  A3 .   E3 .  .  .   A3 .  .  .  |
  E3 .  .  .  A3 .  .  .   D3 .  .  .   .  .  .  .  |
`);
/** Same slots as P (0, 6, 8, 12 / last bar 0, 4, 8), new pitches */
const A_Q_BASS = seq(`
  E3 .  .  .  .  .  B2 .   E3 .  .  .   B2 .  .  .  |
  E3 .  .  .  .  .  B2 .   G3 .  .  .   D3 .  .  .  |
  A2 .  .  .  .  .  E3 .   D3 .  .  .   A3 .  .  .  |
  B2 .  .  .  E3 .  .  .   A2 .  .  .   .  .  .  .  |
`);
const A_Q_V1_BASS = seq(`
  E3 .  .  .  .  .  .  .   B2 .  .  .   .  .  .  .  |
  E3 .  .  .  .  .  .  .   G3 .  .  .   .  .  .  .  |
  A2 .  .  .  .  .  .  .   D3 .  .  .   .  .  .  .  |
  B2 .  .  .  .  .  .  .   A2 .  .  .   .  .  .  .  |
`);

export const TOKYO_ACT_A_MELODY: Lane = [...A_P_MELODY, ...A_P2_MELODY, ...A_Q_MELODY, ...A_P_MELODY];
/** First prototype melody (sparse bars 9–12); the finale still uses it */
export const TOKYO_ACT_A_V1_MELODY: Lane = [...A_P_MELODY, ...A_P2_MELODY, ...A_Q_V1_MELODY, ...A_P_MELODY];

const A_PERC: ThemePattern['perc'] = ['K', null, null, null, 'T', null, null, 'T', 'K', null, null, 'K', 'T', null, null, null];

export const TOKYO_ACT_A: ThemePattern = {
  tempoMs: 175,
  timbre: 'koto',
  barSteps: 16,
  melody: TOKYO_ACT_A_MELODY,
  harmony: [...A_P_HARMONY, ...A_P2_HARMONY, ...A_Q_HARMONY, ...A_P_HARMONY],
  bass: [...A_P_BASS, ...A_P_BASS, ...A_Q_BASS, ...A_P_BASS],
  // Subtle Taiko & wood clack syncopation (as the original)
  perc: A_PERC,
  // Matched to the current Tokyo theme (RMS ≈ 0.11) so switching acts keeps the same loudness
  targetRms: 0.1,
};

/** Act A as first prototyped (BGM lab comparison only) */
export const TOKYO_ACT_A_V1: ThemePattern = {
  ...TOKYO_ACT_A,
  melody: TOKYO_ACT_A_V1_MELODY,
  harmony: [...A_P_HARMONY, ...A_P2_HARMONY, ...A_Q_V1_HARMONY, ...A_P_HARMONY],
  bass: [...A_P_BASS, ...A_P_BASS, ...A_Q_V1_BASS, ...A_P_BASS],
};

// ---------------------------------------------------------------------------------------------
// Act B — modern City Pop (D major), 16 bars × 16 steps at 150 ms (100 BPM) = 38.4 s
// ---------------------------------------------------------------------------------------------

/** Electric-piano voicings around G3–F#4 */
const VOICINGS: Record<string, number[]> = {
  Gmaj7: [55, 59, 62, 66],
  'F#7': [54, 58, 61, 64],
  Bm7: [57, 59, 62, 66],
  Am7: [55, 57, 60, 64],
  D7: [54, 57, 60, 62],
  Em7: [55, 59, 62, 64],
  A7sus4: [55, 57, 62, 64],
  Em9: [55, 59, 62, 66],
  A13: [55, 59, 61, 66],
  Dmaj9: [54, 57, 61, 64],
  Bm9: [57, 61, 62, 66],
  'F#m7': [57, 61, 64, 66],
  B7: [57, 59, 63, 66],
  A7: [55, 57, 61, 64],
};

/** Chords of one bar: [from beat 1, optional second chord from beat 3] */
type BarHarmony = [string, string | null];

const B_PROGRESSION: BarHarmony[] = [
  ['Gmaj7', null], ['F#7', null], ['Bm7', null], ['Am7', 'D7'],
  ['Gmaj7', null], ['F#7', null], ['Bm7', null], ['Em7', 'A7sus4'],
  ['Em9', null], ['A13', null], ['Dmaj9', null], ['Bm9', null],
  ['Em9', null], ['A13', null], ['F#m7', 'B7'], ['Em7', 'A7'],
];

/** Bass roots (G2–D3 range keeps them audible on small speakers) */
const ROOT: Record<string, number> = {
  Gmaj7: midi('G2'), 'F#7': midi('F#2'), Bm7: midi('B2'), Am7: midi('A2'), D7: midi('D3'),
  Em7: midi('E2'), A7sus4: midi('A2'), Em9: midi('E2'), A13: midi('A2'), Dmaj9: midi('D3'),
  Bm9: midi('B2'), 'F#m7': midi('F#2'), B7: midi('B2'), A7: midi('A2'),
};

/** Syncopated comp: 1, "a" of 1, "and" of 2 (and the same from beat 3 for a second chord) */
function compBar([c1, c2]: BarHarmony): (number[] | null)[] {
  const bar: (number[] | null)[] = Array(16).fill(null);
  const v1 = VOICINGS[c1];
  const v2 = c2 ? VOICINGS[c2] : v1;
  bar[0] = v1;
  bar[3] = v1;
  bar[6] = v1;
  bar[8] = c2 ? v2 : null;
  bar[10] = v2;
  bar[12] = c2 ? null : v2;
  bar[14] = c2 ? v2 : null;
  return bar;
}

/** City-pop bass: root, syncopated repeats and octave pops, chromatic approach into the next bar */
function bassBar([c1, c2]: BarHarmony, next: BarHarmony): Lane {
  const r1 = ROOT[c1];
  const r2 = c2 ? ROOT[c2] : r1;
  const nextRoot = ROOT[next[0]];
  const bar: Lane = Array(16).fill(null);
  bar[0] = r1;
  bar[3] = r1;
  bar[6] = r1 + 12;
  bar[7] = r1;
  bar[8] = r2;
  bar[10] = r2;
  bar[12] = r2 + 12;
  bar[14] = r2 + 7;
  bar[15] = nextRoot - 1;
  return bar;
}

const B_MELODY = seq(`
  B4  .  .  D5  .  .  F#5 .   .  .  E5 .   D5 .  .  .  |
  C#5 .  .  .   .  .  A#4 .   .  .  C#5 .  E5 .  .  .  |
  D5  .  .  .   .  .  .   .   .  .  F#5 .  E5 .  D5 .  |
  C5  .  .  .   .  .  B4  .   A4 .  .  .   F#4 . A4 .  |
  B4  .  .  D5  .  .  F#5 .   .  .  A5 .   F#5 . .  .  |
  E5  .  .  .   .  .  C#5 .   .  .  A#4 .  C#5 . .  .  |
  D5  .  .  .   .  .  B4  .   .  .  D5 .   F#5 . A5 .  |
  G5  .  .  .   F#5 . E5  .   .  .  D5 .   E5 .  .  .  |
  .   .  B4 .   D5 .  E5  .   .  .  F#5 .  .  .  E5 .  |
  E5  .  .  .   C#5 . .   .   A4 .  .  .   .  .  .  .  |
  .   .  A4 .   C#5 . E5  .   .  .  F#5 .  E5 .  C#5 . |
  D5  .  .  .   .  .  .   .   C#5 . D5 .   .  .  .  .  |
  .   .  B4 .   D5 .  E5  .   .  .  G5 .   .  .  F#5 . |
  E5  .  .  .   C#5 . .   .   E5 .  .  .   F#5 . .  .  |
  A5  .  .  .   F#5 . E5  .   D#5 . .  .   F#5 . .  .  |
  E5  .  .  .   D5 .  .   .   C#5 . .  .   .  .  .  .  |
`);

const B_GROOVE: DrumKit = {
  kick: hits('x.....x...x.....'),
  snare: hits(
    '....x.......x...'.repeat(7) +
      '....x.....x.x.xx' + // fill into bar 9
      '....x.......x...'.repeat(7) +
      '....x.....x.x.xx' // fill back to the top
  ),
  hat: hits('x.x.x.x.x.x.x.o.'),
};

export const TOKYO_ACT_B: ThemePattern = {
  tempoMs: 150,
  timbre: 'koto', // unused by the synth lead, kept for the type
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.15,
  melody: B_MELODY,
  bass: B_PROGRESSION.flatMap((bar, i) => bassBar(bar, B_PROGRESSION[(i + 1) % B_PROGRESSION.length])),
  bassVoice: 'synth',
  chords: B_PROGRESSION.flatMap(compBar),
  kit: B_GROOVE,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (koto) over the City Pop rhythm section,
// +2 semitones (E), 16 bars × 16 steps at 138 ms ≈ 35.3 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar under the Act A melody (P, P', Q, P) */
const C_PROGRESSION: BarHarmony[] = [
  // P
  ['Gmaj7', null], ['A7sus4', null], ['Bm7', null], ['Em7', 'A7sus4'],
  // P'
  ['Gmaj7', null], ['Em9', null], ['Bm7', null], ['Em7', 'A7sus4'],
  // Q
  ['Em9', null], ['Gmaj7', null], ['Bm7', null], ['Em7', 'A7sus4'],
  // P
  ['Gmaj7', null], ['A7sus4', null], ['Bm7', null], ['Em7', 'A7'],
];

/** Driving eighth-note ostinato with octave pops for the finale */
function driveBar([c1, c2]: BarHarmony): Lane {
  const r1 = ROOT[c1];
  const r2 = c2 ? ROOT[c2] : r1;
  return [
    r1, null, r1, null, r1 + 12, null, r1, null,
    r2, null, r2, null, r2 + 12, null, r2 + 7, null,
  ];
}

/** Steady 8th-note stabs to push the energy up */
function stabBar([c1, c2]: BarHarmony): (number[] | null)[] {
  const v1 = VOICINGS[c1];
  const v2 = c2 ? VOICINGS[c2] : v1;
  return [
    v1, null, null, v1, null, null, v1, null,
    v2, null, null, v2, null, null, v2, null,
  ];
}

export const TOKYO_ACT_C: ThemePattern = {
  tempoMs: 138,
  timbre: 'koto',
  barSteps: 16,
  transpose: 2,
  lead: 'pluck',
  leadGain: 0.3,
  // Act A's melody as first prototyped; only Act A was re-timed after listening
  melody: TOKYO_ACT_A_V1_MELODY,
  bass: C_PROGRESSION.flatMap(driveBar),
  bassVoice: 'synth',
  chords: C_PROGRESSION.flatMap(stabBar),
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(7) + '....x...x.x.xxxx'),
    hat: hits('xxxxxxxxxxxxxxox'),
  },
  targetRms: 0.105,
};

