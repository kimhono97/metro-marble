import { describe, expect, it } from 'vitest';
import { approach, FADE_RATE, stepToward } from '../src/ui/scene/smoothing';

/** Seconds until a value covers `share` of the way at `rate`, stepping at `fps` */
function secondsTo(share: number, rate: number, fps = 60): number {
  let v = 0;
  let t = 0;
  while (v < share && t < 10) {
    v = v + (1 - v) * approach(rate, 1 / fps);
    t += 1 / fps;
  }
  return t;
}

describe('board smoothing (ISS-107)', () => {
  it('does not depend on the frame rate', () => {
    const one = approach(FADE_RATE.owner, 1 / 30);
    const half = approach(FADE_RATE.owner, 1 / 60);
    // Two 60 fps frames cover the same distance as one 30 fps frame
    expect(1 - (1 - half) * (1 - half)).toBeCloseTo(one, 10);
    expect(Math.abs(secondsTo(0.95, FADE_RATE.act, 30) - secondsTo(0.95, FADE_RATE.act, 120))).toBeLessThan(0.05);
  });

  it('keeps the agreed durations', () => {
    expect(secondsTo(0.95, FADE_RATE.act)).toBeCloseTo(2, 0); // day → night, about 2 s
    expect(secondsTo(0.95, FADE_RATE.owner)).toBeLessThan(0.6); // owner colour, about 0.5 s
    expect(secondsTo(0.95, FADE_RATE.focus)).toBeLessThan(0.25); // selection stays snappy
  });

  it('never overshoots and settles exactly on the target', () => {
    let v = 0.18;
    for (let i = 0; i < 600; i++) {
      const next = stepToward(v, 0.42, FADE_RATE.turn, 1 / 60);
      expect(next).toBeGreaterThanOrEqual(v);
      expect(next).toBeLessThanOrEqual(0.42);
      v = next;
    }
    expect(v).toBe(0.42);
  });

  it('ignores a stalled or bogus frame', () => {
    expect(approach(FADE_RATE.act, 0)).toBe(0);
    expect(approach(FADE_RATE.act, Number.NaN)).toBe(0);
    // A long hitch (tab in the background) moves at most a quarter-second step, never jumps past
    expect(approach(FADE_RATE.act, 5)).toBeLessThan(1);
  });
});
