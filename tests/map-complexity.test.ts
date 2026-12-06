import { describe, expect, it } from 'vitest';
import { CITY_MAPS, getCityMapById } from '../src/maps';
import { computeMapComplexity } from '../src/maps/complexity';

describe('Map complexity classification', () => {
  it('classifies every shipped city map into one of four valid tiers', () => {
    const counts = { simple: 0, moderate: 0, complex: 0, extreme: 0 };
    for (const map of CITY_MAPS) {
      const info = computeMapComplexity(map);
      expect(info.lineCount).toBeGreaterThan(0);
      expect(info.score).toBeGreaterThan(0);
      expect([1, 2, 3, 4]).toContain(info.level);
      counts[info.tier] += 1;
    }
    expect(counts.simple).toBeGreaterThan(0);
    expect(counts.moderate).toBeGreaterThan(0);
    expect(counts.complex).toBeGreaterThan(0);
    expect(counts.extreme).toBeGreaterThan(0);
  });

  it('orders representative simple, moderate, complex, and extreme cities cleanly', () => {
    const riyadh = computeMapComplexity(getCityMapById('riyadh'));
    const bangkok = computeMapComplexity(getCityMapById('bangkok'));
    const singapore = computeMapComplexity(getCityMapById('singapore'));
    const madrid = computeMapComplexity(getCityMapById('madrid'));
    const beijing = computeMapComplexity(getCityMapById('beijing'));
    const seoul = computeMapComplexity(getCityMapById('seoul'));
    const tokyo = computeMapComplexity(getCityMapById('tokyo'));

    expect(riyadh.tier).toBe('simple');
    expect(bangkok.tier).toBe('simple');
    expect(singapore.tier).toBe('moderate');
    expect(madrid.tier).toBe('complex');
    expect(beijing.tier).toBe('complex');
    expect(seoul.tier).toBe('extreme');
    expect(tokyo.tier).toBe('extreme');
    expect(tokyo.score).toBeGreaterThan(seoul.score);
  });
});
