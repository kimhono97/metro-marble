import { describe, expect, it } from 'vitest';
import { TOKYO_MAP } from '../src/maps/tokyo/tokyoMap';
import { TOKYO_SERVICE } from '../src/maps/tokyo/tokyoService';
import { SERVICE_HOURS, hasCityService, latestRidership, loadCityService } from '../src/maps/serviceData';
import { CITY_MAPS } from '../src/maps';
import { estimateLine } from '../src/maps/serviceEstimate';
import {
  ACT_CLOCK,
  ServiceSim,
  buildSimLines,
  formatClock,
  gameClockHour,
  localServiceClock,
  networkIntensity,
  runDuration,
  trainPose,
  trainsPerHour,
  LANE_OFFSET,
  type SimLine,
} from '../src/ui/scene/serviceSim';
import type { GameState } from '../src/core/types';

function distToPolyline(x: number, z: number, pts: [number, number][]): number {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / len2));
    best = Math.min(best, Math.hypot(x - (x0 + dx * t), z - (z0 + dz * t)));
  }
  return best;
}

function clockState(round: number, active = 0, maxRounds = 30, phase: GameState['phase'] = 'PRE_ROLL'): Parameters<typeof gameClockHour>[0] {
  return {
    phase,
    round,
    activePlayerIndex: active,
    rules: { maxRounds } as GameState['rules'],
    players: [0, 1, 2, 3].map((i) => ({ bankrupt: false, index: i })) as unknown as GameState['players'],
  };
}

describe('P-020 Tokyo service data', () => {
  it('has a profile for every board line, with running times that fit the line', () => {
    expect(hasCityService('tokyo')).toBe(true);
    for (const line of TOKYO_MAP.lines) {
      const profile = TOKYO_SERVICE.lines[line.id];
      expect(profile, line.id).toBeDefined();
      expect(profile.weekdayTph).toHaveLength(SERVICE_HOURS);
      expect(profile.holidayTph).toHaveLength(SERVICE_HOURS);
      expect(Math.max(...profile.weekdayTph), line.id).toBeGreaterThan(5);
      if (profile.runSec) {
        const edges = line.isLoop ? line.stations.length : line.stations.length - 1;
        expect(profile.runSec, line.id).toHaveLength(edges);
        for (const s of profile.runSec) expect(s).toBeGreaterThan(30);
      }
    }
  });

  it('runs the Toei lines on the open timetable and everything else on marked estimates', () => {
    for (const id of ['A', 'I', 'S', 'Ew', 'Ee']) expect(TOKYO_SERVICE.lines[id].source).toBe('timetable');
    for (const id of ['JY', 'JB', 'G', 'M', 'U', 'R']) expect(TOKYO_SERVICE.lines[id].source).toBe('estimate');
  });

  it('has a recent ridership figure for every board station', () => {
    for (const id of Object.keys(TOKYO_MAP.stations)) {
      const latest = latestRidership(TOKYO_SERVICE.ridership, id);
      expect(latest, id).not.toBeNull();
      expect(latest!.year).toBeGreaterThanOrEqual(2023);
    }
    // The big terminals lead (S12 2024: Shibuya's Tokyu figure includes through trains, so it edges
    // out Shinjuku); a waterfront stop is two orders of magnitude smaller
    const ranked = Object.keys(TOKYO_MAP.stations).sort(
      (a, b) => latestRidership(TOKYO_SERVICE.ridership, b)!.value - latestRidership(TOKYO_SERVICE.ridership, a)!.value
    );
    expect(ranked.slice(0, 3).sort()).toEqual(['ikebukuro', 'shibuya', 'shinjuku']);
    expect(latestRidership(TOKYO_SERVICE.ridership, 'takeshiba')!.value).toBeLessThan(
      latestRidership(TOKYO_SERVICE.ridership, 'shinjuku')!.value / 100
    );
  });
});

describe('P-020 ghost-train simulation', () => {
  const lines = buildSimLines(TOKYO_MAP, TOKYO_SERVICE);

  it('keeps the trains per hour while departures wobble around the headway', () => {
    const sim = new ServiceSim(lines);
    sim.warmStart(13, 'weekday');
    const departures = new Map<string, number>();
    const step = 10;
    for (let i = 0; i < (6 * 3600) / step; i++) {
      sim.step(step, 13, 'weekday');
      for (const train of sim.trains) {
        if (train.t < step) {
          const key = `${train.line}:${train.dir}`;
          departures.set(key, (departures.get(key) ?? 0) + 1);
        }
      }
    }
    lines.forEach((line, li) => {
      const expected = trainsPerHour(line.profile, 13, 'weekday') * 6;
      for (const dir of [1, -1]) {
        const got = departures.get(`${li}:${dir}`) ?? 0;
        expect(Math.abs(got - expected)).toBeLessThanOrEqual(Math.max(2, expected * 0.05));
      }
    });
  });

  it('keeps every train on its own track', () => {
    const sim = new ServiceSim(lines);
    sim.warmStart(8.5, 'weekday');
    for (let i = 0; i < 40; i++) sim.step(17, 8.5, 'weekday');
    expect(sim.trains.length).toBeGreaterThan(100);
    for (const train of sim.trains) {
      const line: SimLine = sim.lines[train.line];
      const pose = trainPose(line, train);
      expect(pose).not.toBeNull();
      // Each direction runs in its own lane beside the track (mitred corners reach up to 2x)
      expect(distToPolyline(pose!.x, pose!.z, line.points)).toBeLessThan(LANE_OFFSET * 2 + 1e-6);
      expect(pose!.scale).toBeGreaterThanOrEqual(0);
      expect(pose!.scale).toBeLessThanOrEqual(1);
    }
  });

  it('is deterministic', () => {
    const a = new ServiceSim(lines);
    const b = new ServiceSim(lines);
    a.warmStart(17.5, 'weekday');
    b.warmStart(17.5, 'weekday');
    for (let i = 0; i < 25; i++) {
      a.step(23, 17.5 + i * 0.2, 'weekday');
      b.step(23, 17.5 + i * 0.2, 'weekday');
    }
    expect(a.trains).toEqual(b.trains);
  });

  it('is busier at rush hour than late at night and empties after the last train', () => {
    const rush = new ServiceSim(lines);
    rush.warmStart(8, 'weekday');
    const late = new ServiceSim(lines);
    late.warmStart(23.5, 'weekday');
    expect(rush.trains.length).toBeGreaterThan(late.trains.length * 2);

    const night = new ServiceSim(lines);
    night.warmStart(23.5, 'weekday');
    const longest = Math.max(...lines.map(runDuration));
    for (let t = 0; t < longest + 120; t += 30) night.step(30, 26, 'weekday');
    expect(night.trains).toHaveLength(0);
    expect(networkIntensity(TOKYO_SERVICE, 8, 'weekday')).toBeGreaterThan(networkIntensity(TOKYO_SERVICE, 23, 'weekday'));
  });
});

describe('P-020 city clock', () => {
  it('follows the 3-act curve from the first train to the last', () => {
    expect(gameClockHour(clockState(0, 0, 30, 'CHOOSE_HQ'))).toBe(5.5);
    let prev = 0;
    for (let round = 1; round <= 30; round++) {
      for (let p = 0; p < 4; p++) {
        const h = gameClockHour(clockState(round, p));
        expect(h).toBeGreaterThanOrEqual(prev);
        prev = h;
      }
    }
    expect(gameClockHour(clockState(10))).toBeLessThanOrEqual(16);
    expect(gameClockHour(clockState(25))).toBeGreaterThanOrEqual(20.5);
    expect(prev).toBeLessThanOrEqual(24.5);
    expect(prev).toBeGreaterThan(24);
    expect(ACT_CLOCK.C).toBeGreaterThan(ACT_CLOCK.B);
  });

  it('reads the local service day, counting after midnight as the previous day', () => {
    // 2026-12-11 (Fri) 15:30 UTC = Sat 00:30 in Tokyo, still Friday's service day
    expect(localServiceClock('Asia/Tokyo', new Date('2026-12-11T15:30:00Z'))).toEqual({ hour: 24.5, day: 'weekday' });
    // Sat 10:00 in Tokyo
    expect(localServiceClock('Asia/Tokyo', new Date('2026-12-12T01:00:00Z'))).toEqual({ hour: 10, day: 'holiday' });
    expect(formatClock(24.5)).toBe('00:30');
    expect(formatClock(8.25)).toBe('08:15');
  });

  it('honours a city\'s own weekend days', () => {
    // Fri 12:00 in Riyadh: a weekday by default, the weekend with a Friday–Saturday week
    const friNoon = new Date('2026-12-11T09:00:00Z');
    expect(localServiceClock('Asia/Riyadh', friNoon).day).toBe('weekday');
    expect(localServiceClock('Asia/Riyadh', friNoon, ['Fri', 'Sat'])).toEqual({ hour: 12, day: 'holiday' });
  });
});

describe('P-020 headway estimates', () => {
  it('follows the service day and thins out at the last hour', () => {
    const p = estimateLine({ peak: 2, day: 4, evening: 3, late: 6 }, { first: 6, last: 25 });
    expect(p.source).toBe('estimate');
    expect(p.weekdayTph[5]).toBe(0);
    expect(p.weekdayTph[8]).toBe(30);
    expect(p.weekdayTph[12]).toBe(15);
    expect(p.weekdayTph[24]).toBe(10);
    expect(p.weekdayTph[25]).toBe(5);
    expect(p.weekdayTph[26]).toBe(0);
  });

  it('runs all night where the city does, on weekends only when asked', () => {
    const always = estimateLine({ peak: 3, day: 5, evening: 4, late: 8 }, { first: 5, last: 24, overnight: 20 });
    expect(always.weekdayTph[26]).toBe(3);
    expect(always.weekdayTph[3]).toBe(3);
    const weekendNights = estimateLine(
      { peak: 3, day: 5, evening: 4, late: 8, weekend: 6 },
      { first: 5, last: 25, weekendOvernight: 15 },
    );
    expect(weekendNights.weekdayTph[26]).toBe(0);
    expect(weekendNights.holidayTph[26]).toBe(4);
    expect(weekendNights.holidayTph[12]).toBe(10);
  });
});

describe('P-020 service data of every city', () => {
  const cities = CITY_MAPS.filter((m) => hasCityService(m.id));

  it.each(cities.map((m) => [m.id, m] as const))('%s covers every line and runs trains', async (_id, map) => {
    const data = await loadCityService(map.id);
    expect(data).not.toBeNull();
    expect(data!.mapId).toBe(map.id);
    expect(() => new Intl.DateTimeFormat('en-US', { timeZone: data!.timeZone })).not.toThrow();
    for (const line of map.lines) {
      const profile = data!.lines[line.id];
      expect(profile, `${map.id} ${line.id}`).toBeDefined();
      expect(profile.weekdayTph).toHaveLength(SERVICE_HOURS);
      expect(profile.holidayTph).toHaveLength(SERVICE_HOURS);
      expect(Math.max(...profile.weekdayTph), `${map.id} ${line.id}`).toBeGreaterThan(0);
    }
    expect(Object.keys(data!.lines).every((id) => map.lines.some((l) => l.id === id))).toBe(true);
    if (data!.ridership) {
      // Ridership keys are board stations, every value a plausible daily count
      for (const [id, series] of Object.entries(data!.ridership.daily)) {
        expect(map.stations[id], `${map.id} ${id}`).toBeDefined();
        expect(series.every((v) => v === null || (v > 0 && v < 5_000_000))).toBe(true);
      }
      expect(Object.keys(data!.ridership.daily).length).toBeGreaterThan(Object.keys(map.stations).length * 0.9);
    }
    const sim = new ServiceSim(buildSimLines(map, data!));
    expect(sim.lines).toHaveLength(map.lines.length);
    sim.warmStart(8.5, 'weekday');
    expect(sim.trains.length).toBeGreaterThan(map.lines.length);
  });
});

describe('P-020 ridership beyond Tokyo', () => {
  it('ranks the big interchanges above quiet stops', async () => {
    const value = async (city: string, id: string) => latestRidership((await loadCityService(city))!.ridership, id)!.value;
    expect(await value('seoul', '서울역')).toBeGreaterThan((await value('seoul', '샛강')) * 3);
    expect(await value('london', 'kings_cross')).toBeGreaterThan((await value('london', 'goldhawk_road')) * 10);
    expect(await value('sydney', 'central')).toBeGreaterThan((await value('sydney', 'cockatoo_island')) * 50);
  });
});
