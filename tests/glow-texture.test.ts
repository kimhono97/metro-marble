import { describe, expect, it } from 'vitest';
import { buildGlowPixels, glowAlpha } from '../src/ui/scene/CityLife';

describe('station glow texture (ISS-104)', () => {
  it('keeps every texel pure white so no tint can appear, varying only alpha', () => {
    const size = 64;
    const px = buildGlowPixels(size);
    expect(px.length).toBe(size * size * 4);
    for (let i = 0; i < px.length; i += 4) {
      expect(px[i]).toBe(255);
      expect(px[i + 1]).toBe(255);
      expect(px[i + 2]).toBe(255);
    }
    const alphaAt = (x: number, y: number) => px[(y * size + x) * 4 + 3];
    expect(alphaAt(32, 32)).toBeGreaterThan(245);
    expect(alphaAt(0, 0)).toBe(0);
    expect(alphaAt(0, 32)).toBeLessThan(6);
  });

  it('follows the 1 → 0.55 → 0 falloff and never rises outward', () => {
    expect(glowAlpha(0)).toBe(1);
    expect(glowAlpha(0.35)).toBeCloseTo(0.55, 6);
    expect(glowAlpha(1)).toBe(0);
    let prev = Infinity;
    for (let r = 0; r <= 1.2; r += 0.01) {
      const a = glowAlpha(r);
      expect(a).toBeLessThanOrEqual(prev + 1e-9);
      prev = a;
    }
  });
});
