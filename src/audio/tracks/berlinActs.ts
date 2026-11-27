/**
 * Berlin three-act BGM (P-009). All material is original — no existing song (Weimar-era hits,
 * "Berliner Luft" or any techno track) is quoted.
 * - Act A (traditional): the base D-minor cabaret foxtrot grown to 16 bars and played Leierkasten
 *   (barrel-organ) style: a reedy detuned organ lead with a slow tremulant, reed after-beat stabs,
 *   a two-beat bass and soft brushes. Phrases: the theme (minor line cliché D – C# – C – B), an
 *   answer in the relative major (F – F+ – F6 – F7, then the minor plagal Bb – Bbm6) ending on
 *   the dominant, a G-minor contrast that turns back to A7, then the theme again. Every new bar
 *   keeps the Charleston onset grid of the matching bar of the theme.
 * - Act B (modern): Berlin minimal techno in D minor at ~126 BPM — four-on-the-floor kick, open
 *   hats on the off-beats, a rolling off-beat synth bass, a hypnotic 3-3-3-3-2-2 pluck motif and
 *   a dark held pad. The clap enters after four bars; closed sixteenths join for the second half.
 * - Act C (finale): Act A's barrel-organ melody over Act B's rolling bass, pad and four-on-the-floor
 *   kit (sixteenth hats throughout), cabaret brushes kept, a whole tone higher (E minor) and ~10%
 *   faster than Act A.
 */
import { DrumKit, Lane, ThemePattern, hits, midi, seq } from '../bgmScore';
import { bar, bars } from './arrange';

// ---------------------------------------------------------------------------------------------
// Act A — traditional (barrel organ, D minor cabaret foxtrot), 16 bars × 16 steps at 150 ms
// (100 BPM) = 38.4 s
// ---------------------------------------------------------------------------------------------

/** Bars 1–4: the base theme (Dm | DmM7 – Dm7 | Dm6 – Gm6 | E7 – A7 | Dm) */
const A_P = seq(`
  F4  .  .  E4   F4  .  A4  .   D5  .  .  .    C#5 .  .  .  |
  C5  .  .  B4   C5  .  A4  .   B4  .  A4 G#4  A4  .  .  .  |
  Bb4 .  .  A4   Bb4 .  D5  .   G#4 .  B4 .    D5  .  F5 .  |
  E5  .  .  Eb5  D5  .  C#5 .   D5  .  .  .    A4  .  .  .  |
`);
/** Bars 5–8: answer in the relative major (F | F+ – F6 | F7 – Bb | Bbm6 – A7), ending on the dominant */
const A_P2 = seq(`
  A4  .  .  G#4  A4  .  C5  .   F5  .  .  .    C#5 .  .  .  |
  D5  .  .  C#5  D5  .  C5  .   Eb5 .  D5 C#5  C5  .  .  .  |
  D5  .  .  C5   D5  .  F5  .   Db5 .  F5 .    G5  .  F5 .  |
  E5  .  .  F5   E5  .  C#5 .   A4  .  .  .    E4  .  .  .  |
`);
/** Bars 9–12: G-minor contrast (Gm | GmM7 – Gm7 | Gm6 – Gm6 | E7 – A7 | A7b9), back to the dominant */
const A_Q = seq(`
  Bb4 .  .  A4   Bb4 .  D5  .   G5  .  .  .    F#5 .  .  .  |
  F5  .  .  E5   F5  .  D5  .   E5  .  D5 C#5  D5  .  .  .  |
  G4  .  .  F#4  G4  .  Bb4 .   D5  .  B4 .    G#4 .  B4 .  |
  C#5 .  .  D5   C#5 .  E5  .   Bb4 .  .  .    A4  .  .  .  |
`);

export const BERLIN_ACT_A_MELODY: Lane = [...A_P, ...A_P2, ...A_Q, ...A_P];

/** Two chords per bar (beats 1–2 and 3–4) under the phrases P, P2, Q, P */
const HALF_CHORDS: Array<[string, string]> = [
  ['Dm', 'DmM7'], ['Dm7', 'Dm6'], ['Gm6', 'E7'], ['A7', 'Dm'],
  ['F', 'F+'], ['F6', 'F7'], ['Bb', 'Bbm6'], ['A7', 'A7'],
  ['Gm', 'GmM7'], ['Gm7', 'Gm6'], ['Gm6', 'E7'], ['A7', 'A7b9'],
  ['Dm', 'DmM7'], ['Dm7', 'Dm6'], ['Gm6', 'E7'], ['A7', 'Dm'],
];

/**
 * Reed after-beat stabs on beats 2 and 4 (steps 4/6 and 12/14): an inner voice that walks the
 * line cliché (D – C# – C – B, G – F# – F – E) under a held upper chord tone.
 */
const A_STABS = [
  ['D4', 'F4', 'C#4', 'F4'], ['C4', 'F4', 'B3', 'F4'], ['Bb3', 'E4', 'G#3', 'D4'], ['C#4', 'G4', 'D4', 'F4'],
  ['A3', 'C4', 'A3', 'C#4'], ['A3', 'D4', 'A3', 'Eb4'], ['Bb3', 'D4', 'Db4', 'G4'], ['C#4', 'G4', 'C#4', 'E4'],
  ['G3', 'Bb3', 'F#3', 'Bb3'], ['F3', 'Bb3', 'E3', 'Bb3'], ['Bb3', 'E4', 'G#3', 'D4'], ['C#4', 'G4', 'Bb3', 'E4'],
  ['D4', 'F4', 'C#4', 'F4'], ['C4', 'F4', 'B3', 'F4'], ['Bb3', 'E4', 'G#3', 'D4'], ['C#4', 'G4', 'D4', 'F4'],
];
const stabBar = (notes: string[]): Lane => {
  const [a, b, c, d] = notes.map(midi);
  return bar<number>(16, [[4, a], [6, b], [12, c], [14, d]]);
};

/**
 * Two-beat foxtrot bass on beats 1 and 3, with a chromatic approach note on the last eighth
 * (bars 2–3 of a phrase) or a pickup on beat 4 (a phrase's last bar)
 */
const BASS_SLOTS = [[0, 8], [0, 8, 14], [0, 8, 14], [0, 8, 12]];
const A_BASS_NOTES = [
  ['D3', 'A2'], ['D3', 'A2', 'F#2'], ['G2', 'E2', 'G#2'], ['A2', 'D3', 'A2'],
  ['F2', 'C3'], ['F2', 'Eb2', 'A2'], ['Bb2', 'Db3', 'Bb2'], ['A2', 'E2', 'D3'],
  ['G2', 'D3'], ['F2', 'E2', 'F#2'], ['G2', 'E2', 'G#2'], ['A2', 'E2', 'A2'],
  ['D3', 'A2'], ['D3', 'A2', 'F#2'], ['G2', 'E2', 'G#2'], ['A2', 'D3', 'A2'],
];
const bassBar = (notes: string[], i: number): Lane =>
  bar<number>(16, BASS_SLOTS[i % 4].map((s, k) => [s, midi(notes[k])]));

/** Cabaret brushes: low drum on 1, the Charleston "and" of 2 and 3, rim on 2 and 4, shuffled ticks */
const CABARET_DRUMS: ThemePattern['perc'] = ['K', null, 'H', null, 'T', null, 'K', 'H', 'K', null, 'H', null, 'T', null, 'H', 'H'];

export const BERLIN_ACT_A: ThemePattern = {
  tempoMs: 150,
  timbre: 'brass', // reedy after-beat stabs (the organ's accompaniment register)
  barSteps: 16,
  lead: 'synthLead', // detuned saws + delayed vibrato: the barrel organ's beating reed/pipe rank
  leadGain: 0.13,
  melody: BERLIN_ACT_A_MELODY,
  harmony: bars(A_STABS, stabBar),
  bass: bars(A_BASS_NOTES, bassBar),
  perc: CABARET_DRUMS,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act B — modern Berlin minimal techno (D minor), 16 bars × 16 steps at 119 ms (≈126 BPM) ≈ 30.5 s
// ---------------------------------------------------------------------------------------------

/** One root per bar: a long D pedal, then Bb – C, back to D and a dark A (b9) turnaround */
const B_ROOTS = [
  'D', 'D', 'D', 'D',
  'D', 'D', 'D', 'D',
  'Bb', 'Bb', 'C', 'C',
  'D', 'D', 'Bb', 'A',
];
const B_BASS_ROOT: Record<string, number> = { D: midi('D2'), Bb: midi('Bb1'), C: midi('C2'), A: midi('A1') };

/** Dark pad voicings: Dm7, Bbmaj7, C, A7b9 (no fifth) */
const B_PAD: Record<string, number[]> = {
  D: [57, 60, 62, 65],
  Bb: [58, 62, 65, 69],
  C: [55, 60, 64, 67],
  A: [57, 61, 64, 70],
};

/**
 * Rolling off-beat bass on the "and" and "a" of every beat (never under the kick), with an octave
 * pop on the last sixteenth of each half bar. `r1`/`r2` are the roots of the two half bars.
 */
const rollBar = (r1: number, r2: number): Lane =>
  bar<number>(16, [[2, r1], [3, r1], [6, r1], [7, r1 + 12], [10, r2], [11, r2], [14, r2], [15, r2 + 12]]);

/** Hypnotic 3-3-3-3-2-2 pluck motif, one shape per root */
const MOTIF: Record<string, string> = {
  D: 'D5 . . A4 . . D5 . . F5 . . A4 . C5 .',
  Dhi: 'D5 . . A4 . . D5 . . A5 . . A4 . C5 .',
  Dsparse: 'D5 . . . . . D5 . . F5 . . . . C5 .',
  Bb: 'D5 . . Bb4 . . D5 . . F5 . . Bb4 . C5 .',
  C: 'E5 . . C5 . . E5 . . G5 . . C5 . D5 .',
  A: 'E5 . . A4 . . E5 . . C#5 . . A4 . Bb4 .',
};
const B_MOTIF_BARS = [
  'Dsparse', 'Dsparse', 'D', 'D',
  'D', 'D', 'D', 'D',
  'Bb', 'Bb', 'C', 'C',
  'Dhi', 'Dhi', 'Bb', 'A',
];

const B_KIT: DrumKit = {
  kick: hits('x...x...x...x...'),
  // Clap enters after a four-bar intro; a two-hit pickup closes the loop
  snare: hits('................'.repeat(4) + '....x.......x...'.repeat(11) + '....x.......x.x.'),
  // Open hats on the off-beats; closed sixteenths join for the second half
  hat: hits('..o...o...o...o.'.repeat(8) + '.xox.xox.xox.xox'.repeat(8)),
};

export const BERLIN_ACT_B: ThemePattern = {
  tempoMs: 119,
  timbre: 'koto', // bright sawtooth pluck with an octave partial: the techno synth stab
  barSteps: 16,
  lead: 'pluck',
  leadGain: 0.2,
  melody: B_MOTIF_BARS.flatMap((m) => seq(MOTIF[m])),
  bass: bars(B_ROOTS, (r) => rollBar(B_BASS_ROOT[r], B_BASS_ROOT[r])),
  bassVoice: 'synth',
  // A new pad chord on a root change and at least every two bars (pads hold until the next chord)
  chords: bars(B_ROOTS, (r, i) => bar<number[]>(16, i % 2 === 0 || r !== B_ROOTS[i - 1] ? [[0, B_PAD[r]]] : [])),
  chordVoice: 'pad',
  chordGain: 0.035,
  kit: B_KIT,
  targetRms: 0.1,
};

// ---------------------------------------------------------------------------------------------
// Act C — finale: Act A melody (barrel organ) over Act B's rolling bass, pad and techno kit,
// brushes kept, +2 semitones (E minor), 16 bars × 16 steps at 136 ms (≈110 BPM) ≈ 34.8 s
// ---------------------------------------------------------------------------------------------

/** Pad voicings (written in D minor, played a tone higher), kept in the F3–F4 register under the melody */
const C_PAD: Record<string, number[]> = {
  Dm: [53, 57, 62, 65],
  DmM7: [53, 57, 61, 65],
  Dm7: [53, 57, 60, 65],
  Dm6: [53, 57, 59, 65],
  Gm6: [52, 55, 58, 62],
  E7: [52, 56, 59, 62],
  A7: [52, 55, 57, 61],
  A7b9: [52, 55, 58, 61],
  F: [53, 57, 60, 65],
  'F+': [53, 57, 61, 65],
  F6: [53, 57, 62, 65],
  F7: [51, 57, 60, 65],
  Bb: [53, 58, 62, 65],
  Bbm6: [53, 55, 58, 61],
  Gm: [50, 55, 58, 62],
  GmM7: [50, 54, 58, 62],
  Gm7: [50, 53, 58, 62],
};
const C_ROOT: Record<string, number> = {
  Dm: midi('D2'), DmM7: midi('D2'), Dm7: midi('D2'), Dm6: midi('D2'),
  Gm: midi('G2'), GmM7: midi('G2'), Gm7: midi('G2'), Gm6: midi('G2'),
  E7: midi('E2'), A7: midi('A1'), A7b9: midi('A1'),
  F: midi('F2'), 'F+': midi('F2'), F6: midi('F2'), F7: midi('F2'),
  Bb: midi('Bb1'), Bbm6: midi('Bb1'),
};

/** A new pad chord only where the harmony changes (the line cliché moves every half bar) */
const padBar = ([first, second]: [string, string]): (number[] | null)[] =>
  bar<number[]>(16, first === second ? [[0, C_PAD[first]]] : [[0, C_PAD[first]], [8, C_PAD[second]]]);

export const BERLIN_ACT_C: ThemePattern = {
  tempoMs: 136,
  timbre: 'brass',
  barSteps: 16,
  transpose: 2,
  lead: 'synthLead',
  leadGain: 0.13,
  melody: BERLIN_ACT_A_MELODY,
  bass: bars(HALF_CHORDS, ([first, second]) => rollBar(C_ROOT[first], C_ROOT[second])),
  bassVoice: 'synth',
  chords: bars(HALF_CHORDS, padBar),
  chordVoice: 'pad',
  chordGain: 0.035,
  perc: CABARET_DRUMS,
  kit: {
    kick: hits('x...x...x...x...'),
    snare: hits('....x.......x...'.repeat(15) + '....x...x.x.xxxx'),
    hat: hits('.xox.xox.xox.xox'),
  },
  targetRms: 0.105,
};
