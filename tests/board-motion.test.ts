import { describe, expect, it } from 'vitest';
import { easeInCubic, easeOutBack, easeOutCubic, stepProgress } from '../src/ui/scene/boardMotion';
import { GRAPHICS_PRESETS, parseGraphicsPrefs, resolveGraphicsSettings } from '../src/ui/scene/graphicsPrefs';

describe('board motion (ISS-108)', () => {
  it('eases start at 0 and end at 1, the rise overshooting once', () => {
    for (const f of [easeOutBack, easeOutCubic, easeInCubic]) {
      expect(f(0)).toBeCloseTo(0, 10);
      expect(f(1)).toBeCloseTo(1, 10);
    }
    const peak = Math.max(...Array.from({ length: 101 }, (_, i) => easeOutBack(i / 100)));
    expect(peak).toBeGreaterThan(1.05);
    expect(peak).toBeLessThan(1.15);
  });

  it('steps progress over the given seconds in either direction, clamped', () => {
    let p = 0;
    let inFrames = 0;
    while (p < 1) {
      p = stepProgress(p, true, 0.45, 0.3, 1 / 60);
      inFrames++;
    }
    // 0.45 s at 60 fps (27 frames, one more when the float sum lands just under 1)
    expect(inFrames).toBeGreaterThanOrEqual(27);
    expect(inFrames).toBeLessThanOrEqual(28);
    let outFrames = 0;
    while (p > 0) {
      p = stepProgress(p, false, 0.45, 0.3, 1 / 60);
      outFrames++;
    }
    expect(outFrames).toBeGreaterThanOrEqual(18); // 0.3 s out
    expect(outFrames).toBeLessThanOrEqual(19);
    // A long hitch moves a quarter second at most, a bogus delta not at all
    expect(stepProgress(0, true, 1, 1, 5)).toBeCloseTo(0.25, 10);
    expect(stepProgress(0.5, true, 1, 1, -1)).toBe(0.5);
  });

  it('is on for the medium and high presets, off for low, and on by default', () => {
    expect(GRAPHICS_PRESETS.low.boardMotion).toBe(false);
    expect(GRAPHICS_PRESETS.medium.boardMotion).toBe(true);
    expect(GRAPHICS_PRESETS.high.boardMotion).toBe(true);
    expect(parseGraphicsPrefs(null).custom.boardMotion).toBe(true);
    // Settings saved before the option existed get it switched on
    const old = JSON.stringify({ preset: 'custom', custom: { ...GRAPHICS_PRESETS.medium, boardMotion: undefined } });
    expect(parseGraphicsPrefs(old).custom.boardMotion).toBe(true);
    const off = JSON.stringify({ preset: 'custom', custom: { ...GRAPHICS_PRESETS.high, boardMotion: false } });
    expect(resolveGraphicsSettings(parseGraphicsPrefs(off), 'high').boardMotion).toBe(false);
  });
});
