import { describe, expect, it } from 'vitest';
import { CITY_MAPS, getCityMapById } from '../src/maps';
import { ferryEdgePaths, pathLength, pointAlong, routedRunPoints, type XZ } from '../src/ui/riverRoute';
import { lineRuns } from '../src/ui/lineSegments';
import { buildSimLines, trainPose, runDuration } from '../src/ui/scene/serviceSim';
import { loadCityService } from '../src/maps/serviceData';
import type { WaterwaySpec } from '../src/core/types';

function distToCenterline(p: XZ, w: WaterwaySpec): number {
  let best = Infinity;
  for (let i = 0; i < w.points.length - 1; i++) {
    const [ax, az] = w.points[i];
    const dx = w.points[i + 1][0] - ax;
    const dz = w.points[i + 1][1] - az;
    const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - az) * dz) / (dx * dx + dz * dz || 1)));
    best = Math.min(best, Math.hypot(p[0] - ax - t * dx, p[1] - az - t * dz));
  }
  return best;
}

/** Share of a path's length that runs on `w` (sampled) */
function shareOnWater(path: XZ[], w: WaterwaySpec): number {
  const samples = 200;
  let wet = 0;
  for (let i = 0; i <= samples; i++) {
    const { x, z } = pointAlong(path, i / samples);
    if (distToCenterline([x, z], w) <= w.width / 2) wet++;
  }
  return wet / (samples + 1);
}

describe('ferry sailing routes (render-only)', () => {
  it.each([
    ['newyork', 'FERRY', 'east_river'],
    ['bangkok', 'BOAT', 'chao_phraya'],
  ])('%s %s sails on %s between its piers', (mapId, lineId, riverId) => {
    const map = getCityMapById(mapId);
    const line = map.lines.find((l) => l.id === lineId)!;
    const river = map.waterways.find((w) => w.id === riverId)!;
    const paths = ferryEdgePaths(map);
    for (let i = 0; i < line.stations.length - 1; i++) {
      const a = map.stations[line.stations[i]];
      const b = map.stations[line.stations[i + 1]];
      const path = paths.get(`${a.id}>${b.id}`)!;
      expect(path, `${a.id}>${b.id}`).toBeDefined();
      // Starts and ends at the piers, and the reverse hop is the same water backwards
      expect(path[0]).toEqual([a.x, a.z]);
      expect(path[path.length - 1]).toEqual([b.x, b.z]);
      expect(paths.get(`${b.id}>${a.id}`)).toEqual([...path].reverse());
      // Every point between the piers is on the river
      for (const p of path.slice(1, -1)) expect(distToCenterline(p, river)).toBeLessThanOrEqual(river.width / 2);
    }
    // The whole route is mostly water, unlike the straight pier-to-pier line
    const straight = line.stations.map((id) => [map.stations[id].x, map.stations[id].z] as XZ);
    const routed = routedRunPoints(map, line.stations);
    expect(shareOnWater(routed, river)).toBeGreaterThan(shareOnWater(straight, river) + 0.2);
    expect(shareOnWater(routed, river)).toBeGreaterThan(0.6);
  });

  it('leaves every non-ferry run on its straight station-to-station line', () => {
    for (const map of CITY_MAPS) {
      for (const line of map.lines) {
        for (const run of lineRuns(line)) {
          if (run.mode === 'ferry') continue;
          expect(routedRunPoints(map, run.stations)).toEqual(run.stations.map((id) => [map.stations[id].x, map.stations[id].z]));
        }
      }
    }
  });

  it('keeps Sydney (water bodies, no river ribbons) on straight hops', () => {
    expect(ferryEdgePaths(getCityMapById('sydney')).size).toBe(0);
  });

  it('runs ghost boats along the sailing path, longer than the straight hop', async () => {
    const map = getCityMapById('newyork');
    const data = (await loadCityService('newyork'))!;
    const lines = buildSimLines(map, data);
    const ferry = lines.find((l) => l.id === 'FERRY')!;
    const subway = lines.find((l) => l.mode !== 'ferry')!;
    expect(ferry.paths?.every(Boolean)).toBe(true);
    expect(subway.paths).toBeUndefined();
    const river = map.waterways.find((w) => w.id === 'east_river')!;
    // Sample the whole run in both directions: away from the piers, the boat is on the water
    for (const dir of [1, -1] as const) {
      let wet = 0;
      let total = 0;
      for (let t = 0; t <= runDuration(ferry); t += 5) {
        const pose = trainPose(ferry, { line: 0, dir, t });
        if (!pose) continue;
        total++;
        if (distToCenterline([pose.x, pose.z], river) <= river.width / 2 + 0.1) wet++;
      }
      expect(wet / total).toBeGreaterThan(0.6);
    }
    // Run time grows with the detour
    const hop = ferry.paths![1]!;
    expect(pathLength(hop)).toBeGreaterThan(Math.hypot(hop[hop.length - 1][0] - hop[0][0], hop[hop.length - 1][1] - hop[0][1]));
  });
});
