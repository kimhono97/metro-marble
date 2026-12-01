/**
 * Score format for the procedural BGM and small notation helpers used to write it.
 * Kept free of Web Audio so the scores can be checked in Vitest.
 */

export type PluckTimbre =
  | 'lounge'
  | 'gayageum'
  | 'koto'
  | 'guzheng'
  | 'balalaika'
  | 'harp'
  | 'marimba'
  | 'brass';

/**
 * Soft acoustic percussion codes:
 * - 'K': warm low drum (Janggu Kung / Taiko / Tanggu / Bodhran / open Kompang "tung" / band bass drum)
 * - 'T': crisp stick/rim (Janggu Deok / Hyoshigi / Kompang slap "pak" / band side drum)
 * - 'D': combined low+rim downbeat (Janggu Deong)
 * - 'W': hollow woodblock (Chinese Muyu / Bangzi)
 * - 'H': soft brushed shaker/tick (Lounge)
 */
export type PercHit = 'K' | 'T' | 'D' | 'W' | 'H' | null;

export type Lane = (number | null)[];

export interface DrumKit {
  /** One char per step, cycled: 'x' = hit */
  kick?: string;
  /** One char per step, cycled: 'x' = hit */
  snare?: string;
  /** One char per step, cycled: 'x' = closed hat, 'o' = open hat */
  hat?: string;
}

export interface ThemePattern {
  tempoMs: number;
  timbre: PluckTimbre;
  /** Loop length is the melody length; every other lane is cycled against it */
  melody: Lane;
  harmony?: Lane;
  bass: Lane;
  perc?: PercHit[];

  // ---- Optional extensions used by the modern / finale acts (P-009) ----
  /** Steps per bar, used to start crossfades on a bar line (default 16) */
  barSteps?: number;
  /** Semitones added to every pitched lane (key change) */
  transpose?: number;
  /**
   * Voice for the melody lane: the regional pluck (default), electric piano, a soft synth lead or a
   * musette-tuned accordion (three beating reeds)
   */
  lead?: 'pluck' | 'epiano' | 'synthLead' | 'accordion';
  /** Peak gain of the melody voice (default 0.34 for the pluck) */
  leadGain?: number;
  /** Chord lane: one chord (MIDI notes) per step, cycled */
  chords?: (number[] | null)[];
  /**
   * Voice for the chord lane: electric-piano stabs (default), a sustained pad held until the next
   * chord, or short accordion bass-side chord stabs
   */
  chordVoice?: 'epiano' | 'pad' | 'accordion';
  /** Peak gain per chord note (default 0.055 electric piano / 0.05 pad) */
  chordGain?: number;
  /** Bass voice: the soft drone pad (default) or a plucky synth bass */
  bassVoice?: 'pad' | 'synth';
  kit?: DrumKit;
  /** Normalise the rendered loop to this RMS so acts crossfade at matching loudness */
  targetRms?: number;
}

const NOTE_BASE: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** MIDI number for a note name such as "D4", "F#5" or "Bb3" (C4 = 60). */
export function midi(name: string): number {
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(name);
  if (!m) throw new Error(`Bad note name: ${name}`);
  const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  return 12 * (Number(m[3]) + 1) + NOTE_BASE[m[1]] + acc;
}

/**
 * One lane from whitespace-separated tokens: a note name, a MIDI number, or "." for a rest.
 * "|" bar lines are ignored, so bars can be written as `"D4 . E4 . | A4 ..."`.
 */
export function seq(text: string): Lane {
  return text
    .split(/\s+/)
    .filter((t) => t && t !== '|')
    .map((t) => (t === '.' ? null : /^\d+$/.test(t) ? Number(t) : midi(t)));
}

/** A drum lane from a pattern string; spaces and "|" are ignored. */
export function hits(text: string): string {
  return text.replace(/[\s|]/g, '');
}

/** Chord lane: one chord name (looked up in `voicings`) or "." per step. */
export function chordSeq(text: string, voicings: Record<string, number[]>): (number[] | null)[] {
  return text
    .split(/\s+/)
    .filter((t) => t && t !== '|')
    .map((t) => {
      if (t === '.') return null;
      const v = voicings[t];
      if (!v) throw new Error(`Unknown chord voicing: ${t}`);
      return v;
    });
}

/** Steps from `idx` to the next chord in a cyclic chord lane, capped at `max`. */
export function stepsToNextChord(lane: (number[] | null)[], idx: number, max: number): number {
  for (let d = 1; d <= max; d++) {
    if (lane[(idx + d) % lane.length] !== null) return d;
  }
  return max;
}

/** Steps from `idx` to the next note in a cyclic lane (1 = next step), capped at `max`. */
export function stepsToNextNote(lane: Lane, idx: number, max: number): number {
  for (let d = 1; d <= max; d++) {
    if (lane[(idx + d) % lane.length] !== null) return d;
  }
  return max;
}
