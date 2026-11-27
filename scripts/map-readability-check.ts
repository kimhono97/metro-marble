/**
 * Readability and water check for one city map, with the thresholds of the per-city tests in
 * tests/core.test.ts (docs/NEW_CITY_GUIDE.md). Use it while placing cells and tuning nudges:
 *
 *   npx tsx scripts/map-readability-check.ts --map berlin
 *   npx tsx scripts/map-readability-check.ts --map berlin --pos gleisdreieck anhalter_bahnhof
 *
 * Reports cell / dot counts, the dot-per-cell ratio, the board extent and every violation:
 * dot–dot < 0.95, cell–dot < 1.15, a dot < 0.33 or a cell < 0.55 from a line it is not on, a
 * station inside a waterway ribbon (distance ≤ width / 2) or inside a water body without an
 * island, and nudges over the allowance (cells 0.5, dots 1.0) when --nudges <EXPORT> names the
 * map module's `*_READABILITY_NUDGES` export. Exits 1 when anything is found.
 */
import { CityMapSpec } from '../src/core/types';
import { getCityMapById } from '../src/maps';

const argv = process.argv.slice(2);
const flag = (name: string) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
const mapId = flag('--map');
if (!mapId) {
  console.error('Usage: npx tsx scripts/map-readability-check.ts --map <id> [--pos id …]');
  process.exit(1);
}
const map: CityMapSpec = getCityMapById(mapId);
const st = map.stations;

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
  const dx = bx - ax;
  const dz = bz - az;
  const l = dx * dx + dz * dz || 1e-9;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l));
  return Math.hypot(px - ax - t * dx, pz - az - t * dz);
}
function inPoly(x: number, z: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) inside = !inside;
  }
  return inside;
}

const linesOf = new Map<string, Set<string>>();
for (const line of map.lines) {
  for (const id of line.stations) {
    if (!linesOf.has(id)) linesOf.set(id, new Set());
    linesOf.get(id)!.add(line.id);
  }
}

const all = Object.values(st);
const bad: string[] = [];
for (const [i, a] of all.entries()) {
  for (const b of all.slice(i + 1)) {
    if (a.isCell && b.isCell) continue;
    const min = a.isCell || b.isCell ? 1.15 : 0.95;
    const d = Math.hypot(a.x - b.x, a.z - b.z);
    if (d < min) bad.push(`node   ${a.id} ~ ${b.id}: ${d.toFixed(2)} < ${min}`);
  }
  for (const line of map.lines) {
    if (linesOf.get(a.id)?.has(line.id)) continue;
    const pts = line.stations.map((s) => st[s]);
    if (line.isLoop) pts.push(pts[0]);
    let min = Infinity;
    for (let k = 0; k < pts.length - 1; k++) {
      min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
    }
    const clearance = a.isCell ? 0.55 : 0.33;
    if (min < clearance) bad.push(`track  ${a.id} on ${line.id}: ${min.toFixed(2)} < ${clearance}`);
  }
  for (const w of map.waterways) {
    let min = Infinity;
    for (let k = 0; k < w.points.length - 1; k++) {
      const [ax, az] = w.points[k];
      const [bx, bz] = w.points[k + 1];
      min = Math.min(min, segDist(a.x, a.z, ax, az, bx, bz));
    }
    if (min <= w.width / 2) bad.push(`water  ${a.id} in ${w.id}: ${min.toFixed(2)} ≤ ${(w.width / 2).toFixed(2)}`);
  }
  const body = (map.waterBodies ?? []).find((wb) => inPoly(a.x, a.z, wb.polygon));
  if (body && !(map.islands ?? []).some((isl) => inPoly(a.x, a.z, isl.polygon))) {
    bad.push(`water  ${a.id} submerged in ${body.id}`);
  }
}

const nudgeExport = flag('--nudges');
if (nudgeExport) {
  const mod = await import(`../src/maps/${mapId}/${mapId}Map.ts`);
  const nudges = mod[nudgeExport] as Record<string, [number, number]> | undefined;
  if (!nudges) throw new Error(`${nudgeExport} is not exported by src/maps/${mapId}/${mapId}Map.ts`);
  for (const [id, [dx, dz]] of Object.entries(nudges)) {
    const limit = st[id]?.isCell ? 0.5 : 1.0;
    const len = Math.hypot(dx, dz);
    if (!st[id]) bad.push(`nudge  ${id}: unknown station`);
    else if (len > limit + 1e-9) bad.push(`nudge  ${id}: ${len.toFixed(2)} > ${limit}`);
  }
}

const xs = all.map((s) => s.x);
const zs = all.map((s) => s.z);
const cells = all.filter((s) => s.isCell).length;
console.log(
  `${mapId}: cells ${cells} · dots ${all.length - cells} · ratio ${((all.length - cells) / cells).toFixed(2)} · ` +
    `x ${Math.min(...xs).toFixed(1)}..${Math.max(...xs).toFixed(1)} · z ${Math.min(...zs).toFixed(1)}..${Math.max(...zs).toFixed(1)}`
);
const posIdx = argv.indexOf('--pos');
if (posIdx >= 0) {
  for (const id of argv.slice(posIdx + 1).filter((s) => !s.startsWith('--'))) {
    console.log(`  ${id}: ${st[id] ? `${st[id].x}, ${st[id].z}${st[id].isCell ? ' (cell)' : ''}` : 'unknown'}`);
  }
}
console.log(bad.length ? `${bad.length} issue(s):\n${bad.join('\n')}` : 'clean');
process.exit(bad.length ? 1 : 0);
