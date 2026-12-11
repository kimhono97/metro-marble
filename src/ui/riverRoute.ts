import type { CityMapSpec, WaterwaySpec } from '../core/types';
import { lineRuns } from './lineSegments';

/**
 * Render-only sailing routes for ferry runs. Piers sit on the bank (stations must stay outside
 * `waterways` ribbons), so a straight line between two of them often cuts across land. When every
 * pier of a ferry run lies near one river, each hop leaves its pier, sails along that river's
 * centerline (kept toward the bank of the piers it connects) and comes back in to the next pier.
 * The game rules, station positions and the 2D map are untouched; the 3D dashed route, the P-020
 * ghost boats and a player's token all follow the same path.
 */

export type XZ = [number, number];

/** How far beyond a river's bank a pier (or a ferry run's inland end) may sit and still use it */
const PIER_REACH = 3;
/** Share of the half-width, toward the bank of the pier, at which a boat sails */
const BANK_LANE = 0.5;

interface Projection {
  /** Segment index + fraction along it */
  s: number;
  /** Distance from the centerline */
  d: number;
  /** +1 when the point lies left of the centerline's direction, -1 right */
  side: number;
}

function segNormal(pts: XZ[], i: number): XZ {
  const dx = pts[i + 1][0] - pts[i][0];
  const dz = pts[i + 1][1] - pts[i][1];
  const len = Math.hypot(dx, dz) || 1;
  return [dz / len, -dx / len];
}

function project(p: XZ, pts: XZ[]): Projection {
  let best: Projection = { s: 0, d: Infinity, side: 1 };
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const dx = pts[i + 1][0] - ax;
    const dz = pts[i + 1][1] - az;
    const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - az) * dz) / (dx * dx + dz * dz || 1)));
    const qx = ax + t * dx;
    const qz = az + t * dz;
    const d = Math.hypot(p[0] - qx, p[1] - qz);
    if (d < best.d) {
      const n = segNormal(pts, i);
      best = { s: i + t, d, side: (p[0] - qx) * n[0] + (p[1] - qz) * n[1] >= 0 ? 1 : -1 };
    }
  }
  return best;
}

/** Centerline point and its unit normal at position `s` (vertex normals are averaged) */
function centerAt(pts: XZ[], s: number): { p: XZ; n: XZ } {
  const last = pts.length - 1;
  const i = Math.min(last - 1, Math.max(0, Math.floor(s)));
  const t = s - i;
  const p: XZ = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
  let n = segNormal(pts, i);
  const atVertex = Math.abs(s - Math.round(s)) < 1e-9 ? Math.round(s) : -1;
  if (atVertex > 0 && atVertex < last) {
    const a = segNormal(pts, atVertex - 1);
    const b = segNormal(pts, atVertex);
    const len = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1;
    n = [(a[0] + b[0]) / len, (a[1] + b[1]) / len];
  }
  return { p, n };
}

/** The sailing path from pier `a` to pier `b` on `river`, both ends included */
function sail(a: XZ, b: XZ, river: WaterwaySpec): XZ[] {
  const pts = river.points;
  const pa = project(a, pts);
  const pb = project(b, pts);
  const lane = (river.width / 2) * BANK_LANE;
  const stops = [pa.s];
  if (pa.s <= pb.s) for (let i = Math.floor(pa.s) + 1; i < pb.s; i++) stops.push(i);
  else for (let i = Math.ceil(pa.s) - 1; i > pb.s; i--) stops.push(i);
  stops.push(pb.s);
  const centers = stops.map((s) => centerAt(pts, s));
  // Arc length along the centerline, to blend from one bank lane to the other
  const along = [0];
  for (let k = 1; k < centers.length; k++) {
    const [x0, z0] = centers[k - 1].p;
    const [x1, z1] = centers[k].p;
    along.push(along[k - 1] + Math.hypot(x1 - x0, z1 - z0));
  }
  const total = along[along.length - 1] || 1;
  const out: XZ[] = [a];
  centers.forEach(({ p, n }, k) => {
    const f = along[k] / total;
    const offset = lane * (pa.side * (1 - f) + pb.side * f);
    out.push([p[0] + n[0] * offset, p[1] + n[1] * offset]);
  });
  out.push(b);
  return out;
}

const cache = new WeakMap<CityMapSpec, Map<string, XZ[]>>();

/**
 * Sailing paths of every ferry hop on a map, keyed `from>to` (both directions, each in its own
 * travel order). Hops of a run that no single river serves keep their straight line.
 */
export function ferryEdgePaths(map: CityMapSpec): Map<string, XZ[]> {
  const cached = cache.get(map);
  if (cached) return cached;
  const out = new Map<string, XZ[]>();
  const rivers = (map.waterways ?? []).filter((w) => !w.closed && w.points.length >= 2);
  for (const line of map.lines) {
    for (const run of lineRuns(line)) {
      if (run.mode !== 'ferry') continue;
      const xz = run.stations.map((id) => [map.stations[id].x, map.stations[id].z] as XZ);
      // The one river every stop of the run can reach, nearest overall
      let river: WaterwaySpec | null = null;
      let bestSum = Infinity;
      for (const w of rivers) {
        const ds = xz.map((p) => project(p, w.points).d);
        if (ds.some((d) => d > w.width / 2 + PIER_REACH)) continue;
        const sum = ds.reduce((s, d) => s + d, 0);
        if (sum < bestSum) {
          bestSum = sum;
          river = w;
        }
      }
      if (!river) continue;
      for (let i = 0; i < run.stations.length - 1; i++) {
        const path = sail(xz[i], xz[i + 1], river);
        out.set(`${run.stations[i]}>${run.stations[i + 1]}`, path);
        out.set(`${run.stations[i + 1]}>${run.stations[i]}`, [...path].reverse());
      }
    }
  }
  cache.set(map, out);
  return out;
}

/** World points of a run of stations, with ferry hops following their sailing paths */
export function routedRunPoints(map: CityMapSpec, stations: string[]): XZ[] {
  const paths = ferryEdgePaths(map);
  const out: XZ[] = [];
  stations.forEach((id, i) => {
    const path = i > 0 ? paths.get(`${stations[i - 1]}>${id}`) : undefined;
    if (path) out.push(...path.slice(1));
    else out.push([map.stations[id].x, map.stations[id].z]);
  });
  return out;
}

/** Length of a polyline */
export function pathLength(pts: XZ[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return len;
}

/** Point and heading (radians around +y, 0 = toward +z) at share `f` (0..1) of a polyline's length */
export function pointAlong(pts: XZ[], f: number): { x: number; z: number; angle: number } {
  const total = pathLength(pts);
  let target = Math.max(0, Math.min(1, f)) * total;
  for (let i = 1; i < pts.length; i++) {
    const [x0, z0] = pts[i - 1];
    const [x1, z1] = pts[i];
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (len < 1e-9) continue;
    if (target <= len || i === pts.length - 1) {
      const t = Math.min(1, target / len);
      return { x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, angle: Math.atan2(x1 - x0, z1 - z0) };
    }
    target -= len;
  }
  const [x, z] = pts[pts.length - 1];
  return { x, z, angle: 0 };
}
