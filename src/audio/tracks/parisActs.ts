/**
 * Paris three-act BGM (P-009). All material is original — no musette standard, chanson or
 * French-touch record is quoted.
 * - Act A (traditional): a bal-musette waltz in A minor on the accordion (three beating reeds,
 *   `lead: 'accordion'`) with the left hand's oom-pah-pah — a bass note on beat 1 alternating root
 *   and fifth, short chord-button stabs on beats 2 and 3 — and brushes. 3/4 in eighth-note steps
 *   (6 steps a bar) at ~194 BPM, AA'BA'' over 32 bars: the theme, its variation turning to the
 *   relative major, a lyrical C-major middle, and the theme again with a running cadence.
 *   32 bars × 6 steps at 155 ms ≈ 30 s.
 * - Act B (modern): French-touch filter house at ~124 BPM — four-on-the-floor kick, open hats on
 *   the off-beats, claps on 2 and 4, chopped electric-piano disco chords over a ii–V–I–vi
 *   (Dm7 – G7 – Cmaj7 – Am7), a disco octave bass and a synth hook that enters after four bars.
 *   16 bars × 16 steps at 121 ms ≈ 31 s.
 * - Act C (finale): Act A's musette tune a whole tone up (B minor) and ~13% faster as a valse
 *   électro: the accordion over Act B's octave synth bass and a kit in three.
 *   32 bars × 6 steps at 135 ms ≈ 26 s.
 */
import { DrumKit, Lane, PercHit, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (bal-musette waltz), 32 bars × 6 steps at 155 ms ≈ 30 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–8: the theme, Am – Dm – E7 – Am – F – Dm – E7 – Am */
const A_THEME = seq(`
  E5  .   A5  .   C6  .   |
  B5  A5  G#5 A5  F5  .   |
  E5  .   D5  .   B4  .   |
  C5  B4  C5  E5  A5  .   |
  A5  .   C6  .   F6  .   |
  E6  D6  C6  B5  A5  .   |
  G#5 .   B5  .   E5  .   |
  A5  .   .   .   .   .   |
`);
/** Bars 9–16: the variation with chromatic neighbours, turning to C major */
const A_VAR = seq(`
  E5  F5  E5  D#5 E5  A5  |
  D6  C6  B5  A5  G#5 A5  |
  B5  .   G#5 .   E5  .   |
  A5  C6  B5  A5  E5  .   |
  F5  .   A5  .   D6  .   |
  D6  C6  B5  A5  G5  F5  |
  E5  .   G5  .   C6  .   |
  C6  .   .   .   .   .   |
`);
/** Bars 17–24: the lyrical middle in C major, back to E7 */
const A_MIDDLE = seq(`
  G5  .   .   .   E5  .   |
  G5  A5  G5  F5  E5  .   |
  D5  .   .   .   F5  .   |
  B5  A5  G5  F5  D5  .   |
  B4  .   D5  .   G5  .   |
  F5  E5  D5  C5  B4  .   |
  C5  E5  G5  C6  E6  .   |
  D6  C6  B5  A5  G#5 .   |
`);
/** Bars 31–32: a running cadence home to A */
const A_CADENCE = seq(`
  B4  D5  E5  G#5 B5  D6  |
  C6  .   A5  .   .   .   |
`);

export const PARIS_ACT_A_MELODY: Lane = [...A_THEME, ...A_VAR, ...A_MIDDLE, ...A_THEME.slice(0, 36), ...A_CADENCE];

/** One chord per bar, matching the four sections */
const A_CHORDS = [
  'Am', 'Dm', 'E7', 'Am', 'F', 'Dm', 'E7', 'Am',
  'Am', 'Dm', 'E7', 'Am', 'Dm', 'G7', 'C', 'C',
  'C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'E7',
  'Am', 'Dm', 'E7', 'Am', 'F', 'Dm', 'E7', 'Am',
];
/** Chord buttons of the accordion's left hand, in the C4 octave */
const BUTTONS: Record<string, number[]> = {
  Am: [57, 60, 64],
  Dm: [57, 62, 65],
  E7: [56, 62, 64],
  F: [57, 60, 65],
  G7: [55, 59, 65],
  C: [55, 60, 64],
};
/** Bass buttons: root and fifth */
const BASS: Record<string, [string, string]> = {
  Am: ['A2', 'E2'],
  Dm: ['D3', 'A2'],
  E7: ['E2', 'B2'],
  F: ['F2', 'C3'],
  G7: ['G2', 'D3'],
  C: ['C3', 'G2'],
};

/** Oom on beat 1, root on odd bars and fifth on even bars */
const oomBar = (ch: string, i: number): Lane => bar<number>(6, [[0, midi(BASS[ch][i % 2])]]);
/** Pah-pah on beats 2 and 3 */
const pahBar = (ch: string): (number[] | null)[] => bar<number[]>(6, [[2, BUTTONS[ch]], [4, BUTTONS[ch]]]);

/** Brushes on beats 2 and 3, a soft low stroke on 1 */
const MUSETTE_PERC: PercHit[] = ['K', null, 'H', null, 'H', null];

export const PARIS_ACT_A: ThemePattern = {
  tempoMs: 155,
  timbre: 'harp',
  barSteps: 6,
  lead: 'accordion',
  leadGain: 0.12,
  melody: PARIS_ACT_A_MELODY,
  bass: bars(A_CHORDS, oomBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, pahBar),
  chordVoice: 'accordion',
  chordGain: 0.04,
  perc: MUSETTE_PERC,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern French-touch filter house, 16 bars × 16 steps at 121 ms (~124 BPM) ≈ 31 s
// ---------------------------------------------------------------------------------------------

/** One chord per bar: Dm7 – G7 – Cmaj7 – Am7, four times */
const B_CHORDS = ['Dm7', 'G7', 'Cmaj7', 'Am7', 'Dm7', 'G7', 'Cmaj7', 'Am7', 'Dm7', 'G7', 'Cmaj7', 'Am7', 'Dm7', 'G7', 'Cmaj7', 'Am7'];
const B_KEYS: Record<string, number[]> = {
  Dm7: [57, 60, 62, 65],
  G7: [55, 59, 62, 65],
  Cmaj7: [55, 59, 60, 64],
  Am7: [55, 57, 60, 64],
};
const B_ROOT: Record<string, number> = { Dm7: midi('D2'), G7: midi('G2'), Cmaj7: midi('C2'), Am7: midi('A2') };

/** Chopped disco chords on the syncopated "and"s */
const chopBar = (ch: string): (number[] | null)[] =>
  bar<number[]>(16, [[2, B_KEYS[ch]], [5, B_KEYS[ch]], [10, B_KEYS[ch]], [13, B_KEYS[ch]]]);

/** Disco octave bass: root and its octave on every eighth */
const octaveBass = (r: number): Lane =>
  bar<number>(16, [[0, r], [2, r + 12], [4, r], [6, r + 12], [8, r], [10, r + 12], [12, r], [14, r + 12]]);

/** The hook over Dm7 – G7 – Cmaj7 – Am7 */
const B_HOOK = seq(`
  .   .  A5  .   C6  .  A5  .    .   .  G5  .    A5  .  .   .  |
  .   .  B5  .   D6  .  B5  .    .   .  A5  .    G5  .  .   .  |
  .   .  E6  .   D6  .  C6  .    .   .  B5  .    G5  .  .   .  |
  .   .  A5  .   .   .  G5  .    E5  .  .   .    .   .  .   .  |
`);
/** The hook's answer, up to the high F */
const B_ANSWER = seq(`
  .   .  A5  .   C6  .  D6  .    .   .  F6  .    E6  .  D6  .  |
  .   .  B5  .   D6  .  F6  .    .   .  E6  .    D6  .  .   .  |
  .   .  E6  .   G6  .  E6  .    .   .  D6  .    C6  .  B5  .  |
  .   .  C6  .   .   .  B5  .    A5  .  .   .    .   .  .   .  |
`);
/** Outro: the hook's head only, leaving the groove to loop back to the intro */
const B_OUTRO = seq(`
  .   .  A5  .   C6  .  A5  .    .   .  .   .    .   .  .   .  |
  .   .  B5  .   D6  .  B5  .    .   .  .   .    .   .  .   .  |
  .   .  E6  .   D6  .  C6  .    .   .  .   .    .   .  .   .  |
  .   .  .   .   .   .  .   .    .   .  .   .    .   .  .   .  |
`);
const B_INTRO: Lane = Array(64).fill(null);

const B_KIT: DrumKit = {
  kick: hits('x...x...x...x...'),
  // Claps on 2 and 4, a roll into the outro
  snare: hits('....x.......x...'.repeat(11) + '....x.......x.xx' + '....x.......x...'.repeat(4)),
  // Open hats on the off-beats; closed sixteenths join for the answer
  hat: hits('..o...o...o...o.'.repeat(8) + 'x.o.x.o.x.o.x.o.'.repeat(4) + '..o...o...o...o.'.repeat(4)),
};

export const PARIS_ACT_B: ThemePattern = {
  tempoMs: 121,
  timbre: 'harp',
  barSteps: 16,
  lead: 'synthLead',
  leadGain: 0.13,
  melody: [...B_INTRO, ...B_HOOK, ...B_ANSWER, ...B_OUTRO],
  bass: bars(B_CHORDS, (ch) => octaveBass(B_ROOT[ch])),
  bassVoice: 'synth',
  chords: bars(B_CHORDS, chopBar),
  chordVoice: 'epiano',
  chordGain: 0.045,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale (valse électro): Act A's tune +2 semitones on the accordion over an octave synth
// bass and a kit in three, 32 bars × 6 steps at 135 ms ≈ 26 s
// ---------------------------------------------------------------------------------------------

/** Root on 1, its octave on 2, the fifth on 3 */
const valseBass = (ch: string): Lane => {
  const r = midi(BASS[ch][0]);
  const f = midi(BASS[ch][1]);
  return bar<number>(6, [[0, r], [2, r + 12], [4, f]]);
};

export const PARIS_ACT_C: ThemePattern = {
  tempoMs: 135,
  timbre: 'harp',
  barSteps: 6,
  transpose: 2,
  lead: 'accordion',
  leadGain: 0.13,
  melody: PARIS_ACT_A_MELODY,
  bass: bars(A_CHORDS, valseBass),
  bassVoice: 'synth',
  chords: bars(A_CHORDS, pahBar),
  chordVoice: 'epiano',
  chordGain: 0.035,
  kit: {
    kick: hits('x...x.'),
    snare: hits('..x...'.repeat(31) + '..x.xx'),
    hat: hits('.x.x.x'),
  },
  targetRms: 0.105,
};

// ---------------------------------------------------------------------------------------------
// Base theme — the eight-bar theme of Act A on the accordion with the oom-pah-pah
// ---------------------------------------------------------------------------------------------

export const PARIS_THEME: ThemePattern = {
  tempoMs: 155,
  timbre: 'harp',
  barSteps: 6,
  lead: 'accordion',
  leadGain: 0.12,
  melody: A_THEME,
  bass: bars(A_CHORDS.slice(0, 8), oomBar),
  bassVoice: 'synth',
  chords: bars(A_CHORDS.slice(0, 8), pahBar),
  chordVoice: 'accordion',
  chordGain: 0.04,
  perc: MUSETTE_PERC,
  targetRms: 0.1,
};
