import { describe, expect, it } from 'vitest';
import { AVAILABLE_LOCALES } from '../src/i18n';
import { CITY_MAPS } from '../src/maps';
import { CITY_LANDMARKS, LANDMARK_NAMES } from '../src/ui/scene/CityLandmarks';

describe('Decorative 3D city landmarks (P-013)', () => {
  it('provides at least 2 geographic landmarks for every shipped city', () => {
    for (const map of CITY_MAPS) {
      const list = CITY_LANDMARKS[map.id];
      expect(list, `missing landmarks for ${map.id}`).toBeDefined();
      expect(list.length, `${map.id} landmark count`).toBeGreaterThanOrEqual(2);
    }
  });

  it('localizes every landmark name across every active locale', () => {
    const locales = AVAILABLE_LOCALES.map((l) => l.code);
    for (const list of Object.values(CITY_LANDMARKS)) {
      for (const lm of list) {
        const names = LANDMARK_NAMES[lm.id];
        expect(names, `missing names for ${lm.id}`).toBeDefined();
        for (const loc of locales) {
          expect(names[loc]?.trim(), `missing ${loc} name for ${lm.id}`).toBeTruthy();
        }
      }
    }
  });

  it('keeps every landmark clear of playable station cells (dist >= 1.0)', () => {
    for (const map of CITY_MAPS) {
      const list = CITY_LANDMARKS[map.id] ?? [];
      const cells = Object.values(map.stations).filter((s) => s.isCell);
      for (const lm of list) {
        expect(Number.isFinite(lm.x) && Number.isFinite(lm.z)).toBe(true);
        let minDist = Infinity;
        let nearest = '';
        for (const st of cells) {
          const d = Math.hypot(st.x - lm.x, st.z - lm.z);
          if (d < minDist) {
            minDist = d;
            nearest = st.id;
          }
        }
        expect(
          minDist,
          `${map.id}/${lm.id} too close to cell ${nearest} (${minDist.toFixed(2)})`
        ).toBeGreaterThanOrEqual(1.0);
      }
    }
  });
});
