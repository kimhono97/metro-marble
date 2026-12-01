/**
 * Visible round window of the net-worth chart, moved like a stock chart: drag pans along the
 * round axis, pinch or wheel zooms around a focus round, and the window never leaves the game's
 * rounds. Rounds are continuous here (round r is drawn at x = r); the window keeps half a round
 * of margin past the first and last round so their candles are not cut.
 */

export interface ChartViewport {
  start: number;
  end: number;
}

/** Fewest rounds a zoomed-in window shows */
export const MIN_VISIBLE_ROUNDS = 5;
const EDGE = 0.5;

function bounds(maxRound: number): { lo: number; hi: number } {
  return { lo: 1 - EDGE, hi: Math.max(1, maxRound) + EDGE };
}

/** The whole game */
export function fitViewport(maxRound: number): ChartViewport {
  const { lo, hi } = bounds(maxRound);
  return { start: lo, end: hi };
}

/** Keeps the window's span between MIN_VISIBLE_ROUNDS and the whole game, and inside the game */
export function clampViewport(v: ChartViewport, maxRound: number): ChartViewport {
  const { lo, hi } = bounds(maxRound);
  const full = hi - lo;
  const span = Math.min(full, Math.max(Math.min(MIN_VISIBLE_ROUNDS, full), v.end - v.start));
  let start = v.start;
  if (start < lo) start = lo;
  if (start + span > hi) start = hi - span;
  return { start, end: start + span };
}

/** Zooms by `factor` (> 1 zooms in) keeping `focus` (a round position) where it is on screen */
export function zoomAt(v: ChartViewport, focus: number, factor: number, maxRound: number): ChartViewport {
  const span = (v.end - v.start) / factor;
  const t = (focus - v.start) / (v.end - v.start || 1);
  const start = focus - t * span;
  return clampViewport({ start, end: start + span }, maxRound);
}

/** Moves the window by `delta` rounds (positive shows later rounds) */
export function panBy(v: ChartViewport, delta: number, maxRound: number): ChartViewport {
  return clampViewport({ start: v.start + delta, end: v.end + delta }, maxRound);
}

/** Whether the window shows every round */
export function isFit(v: ChartViewport, maxRound: number): boolean {
  const f = fitViewport(maxRound);
  return v.start <= f.start + 1e-6 && v.end >= f.end - 1e-6;
}

/** A 1 · 2 · 5 × 10ⁿ step that gives at most about `target` ticks over `span` */
export function niceStep(span: number, target: number): number {
  const raw = span / Math.max(1, target);
  const mag = Math.pow(10, Math.floor(Math.log10(Math.max(raw, 1e-9))));
  for (const m of [1, 2, 5, 10]) {
    if (m * mag >= raw) return m * mag;
  }
  return 10 * mag;
}

/** Whole-round ticks inside the window, every `niceStep` rounds (at least 1) */
export function roundTicks(v: ChartViewport, target: number): number[] {
  const step = Math.max(1, niceStep(v.end - v.start, target));
  const first = Math.max(step, Math.ceil(v.start / step) * step);
  const out: number[] = [];
  if (step > 1 && v.start <= 1) out.push(1);
  for (let r = first; r <= v.end; r += step) if (r >= 1) out.push(r);
  return out;
}

/** Value ticks covering [min, max] on a nice step, and the padded range they span */
export function valueTicks(min: number, max: number, target: number): { ticks: number[]; lo: number; hi: number } {
  const span = Math.max(1, max - min);
  const step = niceStep(span, target);
  const lo = Math.max(0, Math.floor(min / step) * step);
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step * 1e-6; v += step) ticks.push(v);
  return { ticks, lo, hi: hi > lo ? hi : lo + step };
}
