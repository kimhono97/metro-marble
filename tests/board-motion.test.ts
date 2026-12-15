import { describe, expect, it } from 'vitest';
import { easeInCubic, easeOutBack, easeOutCubic, pathLightDelays, stepProgress } from '../src/ui/scene/boardMotion';
import { priceFlashKind, PriceSignal } from '../src/ui/scene/labelFlash';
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

describe('path light-up and label flashes (ISS-109)', () => {
  it('lights each stop as the train reaches it, the first visit counting', () => {
    const d = pathLightDelays(['a', 'b', 'c', 'b', 'e'], 0.2);
    expect(d.get('a')).toBe(0);
    expect(d.get('b')).toBeCloseTo(0.15, 10);
    expect(d.get('c')).toBeCloseTo(0.35, 10);
    expect(d.get('b')).toBeLessThan(d.get('c')!);
    expect(d.get('e')).toBeCloseTo(0.75, 10);
    expect(d.size).toBe(4);
  });

  const sig = (over: Partial<PriceSignal> = {}): PriceSignal => ({
    mortgaged: false,
    price: 190,
    trend: null,
    text: '190',
    ...over,
  });

  it('flashes by direction only when the label looks different', () => {
    expect(priceFlashKind(sig(), sig())).toBeNull();
    // A price change the formatting hides does not flash
    expect(priceFlashKind(sig(), sig({ price: 191 }))).toBeNull();
    expect(priceFlashKind(sig(), sig({ price: 200, text: '200' }))).toBe('up');
    expect(priceFlashKind(sig(), sig({ price: 180, text: '180' }))).toBe('down');
    // Arrow only
    expect(priceFlashKind(sig(), sig({ trend: 'up' }))).toBe('up');
    expect(priceFlashKind(sig({ trend: 'up' }), sig())).toBe('down');
    expect(priceFlashKind(sig({ trend: 'down' }), sig())).toBe('up');
  });

  it('flashes grey for a mortgage set or cleared, and not for price moves under a mortgage', () => {
    expect(priceFlashKind(sig(), sig({ mortgaged: true }))).toBe('mort');
    expect(priceFlashKind(sig({ mortgaged: true }), sig())).toBe('mort');
    expect(priceFlashKind(sig({ mortgaged: true }), sig({ mortgaged: true, price: 250, text: '250' }))).toBeNull();
  });
});
