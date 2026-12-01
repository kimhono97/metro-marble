import { describe, expect, it } from 'vitest';
import {
  MIN_VISIBLE_ROUNDS,
  clampViewport,
  fitViewport,
  isFit,
  niceStep,
  panBy,
  roundTicks,
  valueTicks,
  zoomAt,
} from '../src/ui/hud/chartViewport';

describe('net-worth chart viewport (stock-chart zoom and pan)', () => {
  it('fits the whole game with half a round of margin', () => {
    expect(fitViewport(30)).toEqual({ start: 0.5, end: 30.5 });
    expect(isFit(fitViewport(30), 30)).toBe(true);
    expect(fitViewport(1)).toEqual({ start: 0.5, end: 1.5 });
  });

  it('zooms around the focus round and keeps it in place', () => {
    const v = zoomAt(fitViewport(30), 20, 2, 30);
    expect(v.end - v.start).toBeCloseTo(15);
    const before = (20 - 0.5) / 30;
    expect((20 - v.start) / (v.end - v.start)).toBeCloseTo(before);
    expect(isFit(v, 30)).toBe(false);
  });

  it('never zooms in past the minimum window or out past the whole game', () => {
    let v = fitViewport(40);
    for (let i = 0; i < 20; i++) v = zoomAt(v, 10, 2, 40);
    expect(v.end - v.start).toBeCloseTo(MIN_VISIBLE_ROUNDS);
    for (let i = 0; i < 20; i++) v = zoomAt(v, 10, 0.5, 40);
    expect(v).toEqual(fitViewport(40));
    // A game shorter than the minimum window shows itself whole
    expect(zoomAt(fitViewport(3), 2, 4, 3)).toEqual(fitViewport(3));
  });

  it('pans inside the game only', () => {
    const v = { start: 10.5, end: 20.5 };
    expect(panBy(v, 5, 30)).toEqual({ start: 15.5, end: 25.5 });
    expect(panBy(v, 50, 30)).toEqual({ start: 20.5, end: 30.5 });
    expect(panBy(v, -50, 30)).toEqual({ start: 0.5, end: 10.5 });
    expect(clampViewport({ start: -3, end: 2 }, 30)).toEqual({ start: 0.5, end: 5.5 });
  });

  it('picks 1 · 2 · 5 steps and whole-round ticks that follow the zoom', () => {
    expect(niceStep(10, 10)).toBe(1);
    expect(niceStep(30, 10)).toBe(5);
    expect(niceStep(60, 10)).toBe(10);
    expect(niceStep(1700, 5)).toBe(500);
    expect(roundTicks(fitViewport(8), 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(roundTicks(fitViewport(30), 8)).toEqual([1, 5, 10, 15, 20, 25, 30]);
    expect(roundTicks({ start: 12.2, end: 18.4 }, 8)).toEqual([13, 14, 15, 16, 17, 18]);
  });

  it('pads value ticks to nice bounds that cover the data', () => {
    const { ticks, lo, hi } = valueTicks(1130, 2870, 5);
    expect(lo).toBeLessThanOrEqual(1130);
    expect(hi).toBeGreaterThanOrEqual(2870);
    expect(ticks[0]).toBe(lo);
    expect(ticks[ticks.length - 1]).toBe(hi);
    expect(valueTicks(0, 0, 5).hi).toBeGreaterThan(0);
  });
});
