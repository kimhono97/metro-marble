import { CatmullRomCurve3, Vector3 } from 'three';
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

  // Bridges span their river and the felucca sails on it; every other landmark stands on land.
  const IN_OR_OVER_WATER = new Set(['brooklyn_bridge', 'harbour_bridge', 'ponte_estaiada', 'felucca']);

  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1e-6)));
    return Math.hypot(ax + t * dx - px, az + t * dz - pz);
  };

  it('keeps on-land landmarks out of the rivers as the scene draws them (ISS-103)', () => {
    for (const map of CITY_MAPS) {
      for (const w of map.waterways ?? []) {
        // Same smoothing as RiverMesh in MetroScene.tsx
        const ctrl = w.closed ? w.points.slice(0, -1) : w.points;
        const curve = new CatmullRomCurve3(ctrl.map(([x, z]) => new Vector3(x, 0, z)), !!w.closed);
        const pts = curve.getPoints(Math.max(72, Math.ceil(curve.getLength() * 3)));
        for (const lm of CITY_LANDMARKS[map.id] ?? []) {
          if (IN_OR_OVER_WATER.has(lm.id)) continue;
          let d = Infinity;
          for (let i = 0; i < pts.length - 1; i++) {
            d = Math.min(d, segDist(lm.x, lm.z, pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z));
          }
          expect(d - w.width / 2, `${map.id}/${lm.id} stands in ${w.id}`).toBeGreaterThan(0.15);
        }
      }
    }
  });

  it('keeps landmarks off the metro tracks (ISS-103)', () => {
    for (const map of CITY_MAPS) {
      for (const lm of CITY_LANDMARKS[map.id] ?? []) {
        if (IN_OR_OVER_WATER.has(lm.id)) continue;
        for (const line of map.lines) {
          const ids = line.stations;
          const n = line.isLoop ? ids.length : ids.length - 1;
          for (let i = 0; i < n; i++) {
            const a = map.stations[ids[i]];
            const b = map.stations[ids[(i + 1) % ids.length]];
            const d = segDist(lm.x, lm.z, a.x, a.z, b.x, b.z);
            expect(d, `${map.id}/${lm.id} sits on ${line.id} ${ids[i]}-${ids[(i + 1) % ids.length]}`).toBeGreaterThan(0.3);
          }
        }
      }
    }
  });
});
