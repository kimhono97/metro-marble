/**
 * Ghost-train simulation for the 3D board (P-020 A1). Pure and deterministic: no three.js, DOM or
 * randomness, so Vitest can drive it. Presentation only — it never touches `src/core/` state.
 *
 * Trains leave each end of a line at the headway of the current service hour and run the line at
 * `timeScale` × real speed, dwelling briefly at every station (cells and dots). Only the spawn rate
 * follows the clock, so a jump of the game clock changes the density gradually instead of
 * teleporting trains. A loop line runs both ways and each train makes one lap. Each direction keeps
 * to its own lane beside the drawn track (left-hand running), and departures wobble around the
 * headway so trains do not march in step; the trains per hour are unchanged.
 */
import type { CityMapSpec, GameState, TransitMode } from '../../core/types';
import { SERVICE_HOURS, type CityServiceData, type LineServiceProfile } from '../../maps/serviceData';
import { ferryEdgePaths, pathLength, pointAlong, type XZ } from '../riverRoute';

/** Seconds a ghost train stands at each station */
export const DWELL_SEC = 10;
/** Share of a run spent speeding up (and again slowing down) at either end */
const RAMP = 0.15;
/** Sideways distance of each direction's lane from the drawn track, world units */
export const LANE_OFFSET = 0.09;
/** Largest departure wobble as a share of the headway (mean stays at the headway) */
const HEADWAY_JITTER = 0.2;
/** Average speed for estimated running times between stations */
const ESTIMATE_KMH = 32;
const MIN_RUN_SEC = 50;
/** Simulated seconds over which a train grows in at its start and shrinks out at its end */
const FADE_SEC = 45;
/** Real-time multiplier: a two-minute run between stations takes two seconds on screen */
export const DEFAULT_TIME_SCALE = 60;

export type ServiceDayType = 'weekday' | 'holiday';

export interface SimLine {
  id: string;
  color: string;
  mode: TransitMode;
  /** Station points in travel order for direction +1; a loop repeats the first point at the end */
  points: [number, number][];
  /** Running seconds per edge of `points` */
  runSec: number[];
  /** Sailing path per edge in direction +1 (ferry hops on a river, see `riverRoute.ts`), else straight */
  paths?: (XZ[] | undefined)[];
  profile: LineServiceProfile;
}

export interface SimTrain {
  line: number;
  dir: 1 | -1;
  /** Simulated seconds since the train left its first station */
  t: number;
}

export interface TrainPose {
  x: number;
  z: number;
  /** Heading on the board, radians around +y (0 = toward +z) */
  angle: number;
  /** 0..1 size factor for the fade at both ends of the run */
  scale: number;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const r = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(a));
}

/** Builds the simulated lines of a map; lines without a profile are left out */
export function buildSimLines(map: CityMapSpec, data: CityServiceData): SimLine[] {
  const out: SimLine[] = [];
  for (const line of map.lines) {
    const profile = data.lines[line.id];
    if (!profile || line.stations.length < 2) continue;
    const ids = line.isLoop ? [...line.stations, line.stations[0]] : line.stations;
    const stations = ids.map((id) => map.stations[id]);
    if (stations.some((s) => !s)) continue;
    const edges = ids.length - 1;
    const sailing = ferryEdgePaths(map);
    const paths = ids.slice(1).map((id, i) => sailing.get(`${ids[i]}>${id}`));
    let runSec: number[];
    if (profile.runSec && profile.runSec.length === edges) {
      runSec = profile.runSec.map((s) => Math.max(MIN_RUN_SEC, s));
    } else {
      runSec = [];
      for (let i = 0; i < edges; i++) {
        const a = stations[i];
        const b = stations[i + 1];
        // A boat sailing round a bend covers more water than the straight line between piers
        const path = paths[i];
        const detour = path ? pathLength(path) / (Math.hypot(b.x - a.x, b.z - a.z) || 1) : 1;
        const km = haversineKm(a.lat, a.lng, b.lat, b.lng) * Math.max(1, detour);
        runSec.push(Math.max(MIN_RUN_SEC, Math.round((km / ESTIMATE_KMH) * 3600)));
      }
    }
    out.push({
      id: line.id,
      color: line.color,
      mode: line.mode ?? 'metro',
      points: stations.map((s) => [s.x, s.z] as [number, number]),
      runSec,
      ...(paths.some(Boolean) ? { paths } : {}),
      profile,
    });
  }
  return out;
}

/** Distance along a run (0..1) at time share u: speed up, cruise, slow down */
function runProgress(u: number): number {
  const vMax = 1 / (1 - RAMP);
  if (u < RAMP) return (vMax * u * u) / (2 * RAMP);
  if (u > 1 - RAMP) return 1 - (vMax * (1 - u) * (1 - u)) / (2 * RAMP);
  return vMax * (u - RAMP / 2);
}

const laneCache = new WeakMap<SimLine, [number, number][]>();

/**
 * Unit offset to the left of travel direction +1 at every point, mitred at corners so a train
 * keeps a smooth lane through a station. Direction -1 uses the negated offset (its own left).
 */
function laneNormals(line: SimLine): [number, number][] {
  const cached = laneCache.get(line);
  if (cached) return cached;
  const pts = line.points;
  const n = pts.length;
  const loop = n > 2 && pts[0][0] === pts[n - 1][0] && pts[0][1] === pts[n - 1][1];
  const edgeNormal = (k: number): [number, number] => {
    const dx = pts[k + 1][0] - pts[k][0];
    const dz = pts[k + 1][1] - pts[k][1];
    const len = Math.hypot(dx, dz) || 1;
    // Left of travel on the board seen from above (x right, z toward the viewer)
    return [dz / len, -dx / len];
  };
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const prev = i > 0 ? edgeNormal(i - 1) : loop ? edgeNormal(n - 2) : null;
    const next = i < n - 1 ? edgeNormal(i) : loop ? edgeNormal(0) : null;
    const a = prev ?? next!;
    const b = next ?? prev!;
    let mx = a[0] + b[0];
    let mz = a[1] + b[1];
    const len = Math.hypot(mx, mz);
    if (len < 1e-6) {
      mx = b[0];
      mz = b[1];
    } else {
      // Mitre: keep the lane width on both edges, capped for sharp turns
      const cos = (mx * b[0] + mz * b[1]) / len;
      const k = 1 / Math.max(0.5, cos) / len;
      mx *= k;
      mz *= k;
    }
    out.push([mx, mz]);
  }
  laneCache.set(line, out);
  return out;
}

const sailCache = new WeakMap<SimLine, Map<string, XZ[]>>();

/**
 * The sailing path of `edge` in lane `side` (direction × LANE_OFFSET), in travel order. Its ends use
 * the station lane offsets so a boat does not jump when it leaves a pier; the water in between
 * keeps its own offset.
 */
function sailingLane(line: SimLine, edge: number, dir: 1 | -1): XZ[] | null {
  const path = line.paths?.[edge];
  if (!path) return null;
  let byKey = sailCache.get(line);
  if (!byKey) sailCache.set(line, (byKey = new Map()));
  const key = `${edge}:${dir}`;
  const hit = byKey.get(key);
  if (hit) return hit;
  const side = dir * LANE_OFFSET;
  const ends = laneNormals(line);
  const n = path.length;
  const normal = (i: number): XZ => {
    const a = path[Math.max(0, i - 1)];
    const b = path[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz) || 1;
    return [dz / len, -dx / len];
  };
  const lane = path.map((p, i): XZ => {
    const nrm = i === 0 ? ends[edge] : i === n - 1 ? ends[edge + 1] : normal(i);
    return [p[0] + nrm[0] * side, p[1] + nrm[1] * side];
  });
  if (dir === -1) lane.reverse();
  byKey.set(key, lane);
  return lane;
}

/** Simulated seconds from leaving the first station to arriving at the last */
export function runDuration(line: SimLine): number {
  let total = 0;
  for (const s of line.runSec) total += s;
  return total + DWELL_SEC * (line.runSec.length - 1);
}

/** Trains per hour in each direction at a (fractional) service hour */
export function trainsPerHour(profile: LineServiceProfile, hour: number, day: ServiceDayType): number {
  const table = day === 'holiday' ? profile.holidayTph : profile.weekdayTph;
  const h = Math.min(SERVICE_HOURS - 1, Math.max(0, Math.floor(hour)));
  return table[h] ?? 0;
}

/** Position of a train on its line, or null once it has finished its run */
export function trainPose(line: SimLine, train: SimTrain): TrainPose | null {
  const total = runDuration(line);
  if (train.t < 0 || train.t > total) return null;
  const n = line.points.length;
  let remaining = train.t;
  // Walk the edges in travel order: run, then dwell at the station reached
  for (let k = 0; k < n - 1; k++) {
    const edge = train.dir === 1 ? k : n - 2 - k;
    const fromIdx = train.dir === 1 ? edge : edge + 1;
    const toIdx = train.dir === 1 ? edge + 1 : edge;
    const run = line.runSec[edge];
    const lanes = laneNormals(line);
    const side = train.dir * LANE_OFFSET;
    const x0 = line.points[fromIdx][0] + lanes[fromIdx][0] * side;
    const z0 = line.points[fromIdx][1] + lanes[fromIdx][1] * side;
    const x1 = line.points[toIdx][0] + lanes[toIdx][0] * side;
    const z1 = line.points[toIdx][1] + lanes[toIdx][1] * side;
    let angle = Math.atan2(x1 - x0, z1 - z0);
    let x: number;
    let z: number;
    const sailing = sailingLane(line, edge, train.dir);
    if (sailing && remaining <= run + DWELL_SEC) {
      const pose = pointAlong(sailing, remaining <= run ? runProgress(remaining / run) : 1);
      x = pose.x;
      z = pose.z;
      angle = pose.angle;
    } else if (remaining <= run) {
      // Speed up out of and slow down into stations only near them, cruising in between
      const e = runProgress(remaining / run);
      x = x0 + (x1 - x0) * e;
      z = z0 + (z1 - z0) * e;
    } else if (remaining <= run + DWELL_SEC || k === n - 2) {
      x = x1;
      z = z1;
    } else {
      remaining -= run + DWELL_SEC;
      continue;
    }
    const scale = Math.max(0, Math.min(1, train.t / FADE_SEC, (total - train.t) / FADE_SEC));
    return { x, z, angle, scale };
  }
  return null;
}

/** Deterministic headway factor in [1 - JITTER, 1 + JITTER] for the `count`-th departure of a slot */
function headwayFactor(slot: number, count: number): number {
  let h = (Math.imul(slot + 1, 0x9e3779b1) ^ Math.imul(count + 1, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
  h = (h ^ (h >>> 12)) >>> 0;
  return 1 + HEADWAY_JITTER * ((h / 0x100000000) * 2 - 1);
}

/** Deterministic 0..1 offset per line and direction, so lines and directions do not run in step */
function phaseOf(lineId: string, dir: 1 | -1): number {
  let h = dir === 1 ? 17 : 101;
  for (let i = 0; i < lineId.length; i++) h = (h * 31 + lineId.charCodeAt(i)) % 9973;
  return (h % 1000) / 1000;
}

export class ServiceSim {
  readonly lines: SimLine[];
  trains: SimTrain[] = [];
  /** Simulated seconds until the next departure, per line and direction (`line * 2 + dirIndex`) */
  private untilNext: number[];
  /** Departures so far per slot, feeding the deterministic headway wobble */
  private departures: number[];
  private readonly durations: number[];

  constructor(lines: SimLine[]) {
    this.lines = lines;
    this.durations = lines.map(runDuration);
    this.untilNext = lines.flatMap(() => [0, 0]);
    this.departures = lines.flatMap(() => [0, 0]);
  }

  /** Fills every line with trains spaced at the headway of `hour`, as if service had been running */
  warmStart(hour: number, day: ServiceDayType): void {
    this.trains = [];
    this.lines.forEach((line, li) => {
      const tph = trainsPerHour(line.profile, hour, day);
      ([1, -1] as const).forEach((dir, di) => {
        const slot = li * 2 + di;
        if (tph <= 0) {
          this.untilNext[slot] = 60;
          return;
        }
        const headway = 3600 / tph;
        // The newest train left `first` seconds ago; older ones follow at wobbling headways
        const first = phaseOf(line.id, dir) * headway;
        for (let t = first; t <= this.durations[li]; t += headway * headwayFactor(slot, this.departures[slot]++)) {
          this.trains.push({ line: li, dir, t });
        }
        this.untilNext[slot] = headway - first;
      });
    });
  }

  /** Advances the simulation by `simSec` simulated seconds at the given service hour */
  step(simSec: number, hour: number, day: ServiceDayType): void {
    if (simSec <= 0) return;
    for (const train of this.trains) train.t += simSec;
    this.trains = this.trains.filter((tr) => tr.t <= this.durations[tr.line]);
    this.lines.forEach((line, li) => {
      const tph = trainsPerHour(line.profile, hour, day);
      ([1, -1] as const).forEach((dir, di) => {
        const slot = li * 2 + di;
        this.untilNext[slot] -= simSec;
        while (this.untilNext[slot] <= 0) {
          if (tph <= 0) {
            // No service this hour: look again in a simulated minute
            this.untilNext[slot] = 60;
            break;
          }
          const lateBy = -this.untilNext[slot];
          if (lateBy <= this.durations[li]) this.trains.push({ line: li, dir, t: lateBy });
          this.untilNext[slot] += (3600 / tph) * headwayFactor(slot, this.departures[slot]++);
        }
      });
    });
  }
}

/** Busiest hour share of the whole network at `hour` (0..1), for pulsing the station glow */
export function networkIntensity(data: CityServiceData, hour: number, day: ServiceDayType): number {
  let sum = 0;
  let count = 0;
  for (const profile of Object.values(data.lines)) {
    const table = day === 'holiday' ? profile.holidayTph : profile.weekdayTph;
    const peak = Math.max(...profile.weekdayTph, ...table);
    if (peak <= 0) continue;
    sum += trainsPerHour(profile, hour, day) / peak;
    count++;
  }
  return count > 0 ? sum / count : 0;
}

/** Service-day clock (hours, 5.5–24.5) at a point of the game, following the 3-act curve (P-012) */
export function gameClockHour(state: Pick<GameState, 'phase' | 'round' | 'rules' | 'players' | 'activePlayerIndex'>): number {
  const START = 5.5;
  const DUSK = 16;
  const NIGHT = 20.5;
  const END = 24.5;
  if (state.phase === 'CHOOSE_HQ' || state.round < 1) return START;
  const max = Math.max(1, state.rules.maxRounds);
  const aEnd = Math.ceil(max / 3);
  const cStart = max - Math.ceil(max * 0.2) + 1;
  const players = Math.max(1, state.players.length);
  // Progress inside the round, by whose turn it is
  const r = Math.min(max, state.round) - 1 + Math.min(players - 1, Math.max(0, state.activePlayerIndex)) / players;
  let clock: number;
  if (r < aEnd) clock = START + ((DUSK - START) * r) / aEnd;
  else if (r < cStart - 1) clock = DUSK + ((NIGHT - DUSK) * (r - aEnd)) / Math.max(1, cStart - 1 - aEnd);
  else clock = NIGHT + ((END - NIGHT) * (r - (cStart - 1))) / Math.max(1, max - (cStart - 1));
  // The finale act can start early when only two players are left; the clock follows the lights
  const alive = state.players.filter((p) => !p.bankrupt).length;
  if (state.players.length > 2 && alive <= 2) clock = Math.max(clock, NIGHT);
  return Math.min(END, clock);
}

/** Fixed clock for a locked lighting act */
export const ACT_CLOCK: Record<'A' | 'B' | 'C', number> = { A: 8.5, B: 18, C: 22 };

/** Service-day hour and day type of the current moment in a time zone */
export function localServiceClock(
  timeZone: string,
  now: Date = new Date(),
  weekendDays: readonly string[] = ['Sat', 'Sun'],
): { hour: number; day: ServiceDayType } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: 'numeric',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  let hour = Number(get('hour')) + Number(get('minute')) / 60;
  let weekday = get('weekday');
  // 00:00–02:59 belongs to the previous service day
  if (hour < 3) {
    hour += 24;
    const order = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    weekday = order[(order.indexOf(weekday) + 6) % 7];
  }
  return { hour, day: weekendDays.includes(weekday) ? 'holiday' : 'weekday' };
}

/** `HH:MM` of a service-day hour (24.5 → 00:30) */
export function formatClock(hour: number): string {
  const total = Math.round(hour * 60);
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
