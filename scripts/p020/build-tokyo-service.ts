/**
 * Builds the Tokyo service data of P-020 from two open datasets downloaded by hand:
 *
 *   - Toei subway GTFS (ODPT Center, CC BY 4.0, no registration needed)
 *     https://api-public.odpt.org/api/v4/files/Toei/data/Toei-Train-GTFS.zip
 *   - MLIT National Land Numerical Information, station passengers S12 (CC BY 4.0)
 *     https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-S12-2024.html
 *
 * Usage (keep the downloads outside the repository, e.g. under docs/qa/ or a temp folder):
 *   npx tsx scripts/p020/build-tokyo-service.ts --gtfs <unzipped GTFS dir> --s12 <S12-*_NumberOfPassengers.geojson>
 *
 * Writes `src/maps/tokyo/tokyoServiceTimetable.ts` and `src/maps/tokyo/tokyoServiceRidership.ts`.
 * Only derived values leave this script — mean running seconds between stations, trains per hour
 * and yearly station totals — never the timetable itself.
 */
import fs from 'node:fs';
import path from 'node:path';
import { TOKYO_MAP } from '../../src/maps/tokyo/tokyoMap';
import { SERVICE_HOURS } from '../../src/maps/serviceData';

function arg(name: string): string {
  const i = process.argv.indexOf(name);
  if (i < 0 || !process.argv[i + 1]) {
    console.error(`missing ${name}`);
    process.exit(1);
  }
  return process.argv[i + 1];
}

const GTFS_DIR = arg('--gtfs');
const S12_FILE = arg('--s12');
const OUT_DIR = path.resolve('src/maps/tokyo');

// ---------------------------------------------------------------------------------------------
// Names

/** Japanese name of a board station */
function jaName(id: string): string {
  const name = TOKYO_MAP.stations[id]?.i18n?.ja?.name;
  if (!name) throw new Error(`no Japanese name for ${id}`);
  return name;
}

/** Strips annotations and spelling variants so names from different sources compare equal */
function norm(name: string): string {
  return name
    .replace(/[（(].*?[）)]/g, '')
    .replace(/ヶ|ケ/g, 'ケ')
    .replace(/\s/g, '')
    .trim();
}

/**
 * Board stations that stand for a differently named stop of the same complex on one line
 * (e.g. the Oedo line's "Daimon" sits in the board's Hamamatsucho cell)
 */
const STOP_NAME_OVERRIDES: Record<string, Record<string, string>> = {
  A: { hamamatsucho: '大門', tamachi: '三田', oshiage: '押上' },
  Ew: { hamamatsucho: '大門', korakuen: '春日', ueno: '上野御徒町' },
  Ee: { hamamatsucho: '大門', ueno: '上野御徒町' },
  I: { tamachi: '三田', korakuen: '春日' },
  S: { akihabara: '岩本町' },
};

// ---------------------------------------------------------------------------------------------
// GTFS → running seconds and trains per hour

interface Row {
  [key: string]: string;
}

function readCsv(file: string): Row[] {
  const text = fs.readFileSync(path.join(GTFS_DIR, file), 'utf8').replace(/^﻿/, '');
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const header = lines[0].split(',');
  return lines.slice(1).map((line) => {
    const cells = line.split(',');
    const row: Row = {};
    header.forEach((h, i) => (row[h] = cells[i] ?? ''));
    return row;
  });
}

function toSec(hms: string): number {
  const [h, m, s] = hms.split(':').map(Number);
  return h * 3600 + m * 60 + (s || 0);
}

/** Board line → GTFS route name */
const TOEI_ROUTES: Record<string, string> = {
  A: '浅草線',
  I: '三田線',
  S: '新宿線',
  Ew: '大江戸線',
  Ee: '大江戸線',
};

/**
 * Board edges that real trains do not run in one go: the Oedo line's board edge Shinjuku →
 * Higashi-shinjuku runs through Tochomae, where trips end and the next one starts
 */
const EDGE_VIA: Record<string, Record<string, string[]>> = {
  Ew: { '新宿|東新宿': ['都庁前', '新宿西口'] },
};

const WEEKDAY_SERVICE = '0';
const HOLIDAY_SERVICES = ['1', '3'];

function buildTimetable(): Record<string, { runSec: number[]; weekdayTph: number[]; holidayTph: number[] }> {
  const routes = readCsv('routes.txt');
  const stops = readCsv('stops.txt');
  const trips = readCsv('trips.txt');
  const stopTimes = readCsv('stop_times.txt');

  const stopName = new Map(stops.map((s) => [s.stop_id, norm(s.stop_name)]));
  const byTrip = new Map<string, Row[]>();
  for (const st of stopTimes) {
    let list = byTrip.get(st.trip_id);
    if (!list) byTrip.set(st.trip_id, (list = []));
    list.push(st);
  }
  for (const list of byTrip.values()) list.sort((a, b) => Number(a.stop_sequence) - Number(b.stop_sequence));

  const out: Record<string, { runSec: number[]; weekdayTph: number[]; holidayTph: number[] }> = {};
  for (const [lineId, routeName] of Object.entries(TOEI_ROUTES)) {
    const line = TOKYO_MAP.lines.find((l) => l.id === lineId);
    const route = routes.find((r) => r.route_long_name === routeName);
    if (!line || !route) throw new Error(`line ${lineId} / route ${routeName} not found`);
    const names = line.stations.map((id) => norm(STOP_NAME_OVERRIDES[lineId]?.[id] ?? jaName(id)));
    const routeTrips = trips.filter((t) => t.route_id === route.route_id);
    const allStopNames = new Set(
      routeTrips.flatMap((t) => (byTrip.get(t.trip_id) ?? []).map((st) => stopName.get(st.stop_id)!))
    );
    const missing = names.filter((n) => !allStopNames.has(n));
    if (missing.length > 0) throw new Error(`${lineId}: stops not in GTFS: ${missing.join(', ')}`);

    // Running seconds between two stops, averaged over every trip that serves both in a row
    const pairSec = (a: string, b: string): number | null => {
      let sum = 0;
      let n = 0;
      for (const trip of routeTrips) {
        const seq = byTrip.get(trip.trip_id) ?? [];
        const ia = seq.findIndex((st) => stopName.get(st.stop_id) === a);
        const ib = seq.findIndex((st) => stopName.get(st.stop_id) === b);
        if (ia < 0 || ib < 0) continue;
        const from = seq[Math.min(ia, ib)];
        const to = seq[Math.max(ia, ib)];
        const sec = toSec(to.arrival_time) - toSec(from.departure_time);
        if (sec > 0 && sec < 1800) {
          sum += sec;
          n++;
        }
      }
      return n > 0 ? sum / n : null;
    };
    const runSec = names.slice(1).map((b, i) => {
      const a = names[i];
      const via = EDGE_VIA[lineId]?.[`${a}|${b}`];
      const hops = via ? [a, ...via, b] : [a, b];
      let total = 0;
      for (let k = 0; k < hops.length - 1; k++) {
        const sec = pairSec(hops[k], hops[k + 1]);
        if (sec === null) throw new Error(`${lineId}: no trip runs ${hops[k]} → ${hops[k + 1]}`);
        total += sec + (k > 0 ? 30 : 0);
      }
      return Math.round(total);
    });

    // Trains per hour: trips crossing one edge near the middle of the board line, per direction
    const counts = {
      weekday: [Array(SERVICE_HOURS).fill(0), Array(SERVICE_HOURS).fill(0)],
      holiday: [Array(SERVICE_HOURS).fill(0), Array(SERVICE_HOURS).fill(0)],
    };
    const holidayService = HOLIDAY_SERVICES.find((s) => routeTrips.some((t) => t.service_id === s));
    const edgeOrder = names
      .slice(1)
      .map((_, i) => i)
      .sort((x, y) => Math.abs(x - (names.length - 2) / 2) - Math.abs(y - (names.length - 2) / 2));
    const countEdge = (i: number): number => {
      let crossings = 0;
      for (const trip of routeTrips) {
        const seq = byTrip.get(trip.trip_id) ?? [];
        const ia = seq.findIndex((st) => stopName.get(st.stop_id) === names[i]);
        const ib = seq.findIndex((st) => stopName.get(st.stop_id) === names[i + 1]);
        if (ia < 0 || ib < 0) continue;
        crossings++;
        const forward = ia < ib;
        const hour = Math.min(SERVICE_HOURS - 1, Math.floor(toSec(seq[Math.min(ia, ib)].departure_time) / 3600));
        const dirIdx = forward ? 0 : 1;
        if (trip.service_id === WEEKDAY_SERVICE) counts.weekday[dirIdx][hour]++;
        else if (trip.service_id === holidayService) counts.holiday[dirIdx][hour]++;
      }
      return crossings;
    };
    const countedEdge = edgeOrder.find((i) => countEdge(i) > 0);
    if (countedEdge === undefined) throw new Error(`${lineId}: no edge to count trains on`);
    const average = (pair: number[][]) =>
      pair[0].map((v, h) => Math.round(((v + pair[1][h]) / 2) * 10) / 10);
    out[lineId] = { runSec, weekdayTph: average(counts.weekday), holidayTph: average(counts.holiday) };
    console.log(`${lineId}: ${names.length} stations, peak ${Math.max(...out[lineId].weekdayTph)} tph`);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// S12 → yearly station totals

/**
 * Board stations whose complex includes differently named stops: the stops the board folds into
 * the cell on some line (see STOP_NAME_OVERRIDES), and Odaiba, which is Tokyo Teleport on the
 * Rinkai line and Odaiba-kaihinkoen on the Yurikamome
 */
const RIDERSHIP_EXTRA_NAMES: Record<string, string[]> = {
  odaiba: ['東京テレポート', 'お台場海浜公園'],
  hamamatsucho: ['大門'],
  tamachi: ['三田'],
  korakuen: ['春日'],
  ueno: ['上野御徒町'],
  akihabara: ['岩本町'],
};

const FIRST_YEAR = 2011;
const YEARS = 14;
/** Tokyo bounding box, so same-named stations elsewhere in Japan are ignored */
const BBOX = { minLat: 35.5, maxLat: 35.85, minLng: 139.55, maxLng: 139.95 };

interface S12Feature {
  properties: Record<string, string | number | null>;
  geometry: { coordinates: [number, number][] };
}

function buildRidership(): Record<string, (number | null)[]> {
  const geo = JSON.parse(fs.readFileSync(S12_FILE, 'utf8')) as { features: S12Feature[] };
  const local = geo.features.filter((f) => {
    const [lng, lat] = f.geometry.coordinates[0];
    return lat >= BBOX.minLat && lat <= BBOX.maxLat && lng >= BBOX.minLng && lng <= BBOX.maxLng;
  });
  const byName = new Map<string, S12Feature[]>();
  for (const f of local) {
    const n = norm(String(f.properties.S12_001));
    let list = byName.get(n);
    if (!list) byName.set(n, (list = []));
    list.push(f);
  }

  const out: Record<string, (number | null)[]> = {};
  const unmatched: string[] = [];
  for (const id of Object.keys(TOKYO_MAP.stations).sort()) {
    const names = [jaName(id), ...(RIDERSHIP_EXTRA_NAMES[id] ?? [])].map(norm);
    const features = names.flatMap((n) => byName.get(n) ?? []);
    if (features.length === 0) {
      unmatched.push(`${id} (${jaName(id)})`);
      continue;
    }
    const series: (number | null)[] = [];
    for (let y = 0; y < YEARS; y++) {
      const dupKey = `S12_${String(6 + 4 * y).padStart(3, '0')}`;
      const flagKey = `S12_${String(7 + 4 * y).padStart(3, '0')}`;
      const valueKey = `S12_${String(9 + 4 * y).padStart(3, '0')}`;
      let sum = 0;
      let complete = true;
      for (const f of features) {
        // Duplicate code 1 is the record that carries the figure; 2 points at another record
        if (f.properties[dupKey] !== 1) continue;
        if (f.properties[flagKey] === 1) sum += Number(f.properties[valueKey]) || 0;
        else complete = false;
      }
      series.push(complete && sum > 0 ? sum : null);
    }
    out[id] = series;
  }
  if (unmatched.length > 0) console.log(`no S12 figure for ${unmatched.length}: ${unmatched.join(', ')}`);
  return out;
}

// ---------------------------------------------------------------------------------------------

const HEADER = `// Generated by scripts/p020/build-tokyo-service.ts — do not edit by hand.\n`;

const timetable = buildTimetable();
fs.writeFileSync(
  path.join(OUT_DIR, 'tokyoServiceTimetable.ts'),
  `${HEADER}// Source: Toei subway GTFS, ODPT Center (東京都交通局・公共交通オープンデータ協議会), CC BY 4.0.
// Derived values only: mean running seconds between board stations and trains per hour.
import type { LineServiceProfile } from '../serviceData';

export const TOKYO_TIMETABLE_LINES: Record<string, LineServiceProfile> = ${JSON.stringify(
    Object.fromEntries(Object.entries(timetable).map(([id, v]) => [id, { source: 'timetable', ...v }])),
    null,
    2
  )};
`
);

const ridership = buildRidership();
fs.writeFileSync(
  path.join(OUT_DIR, 'tokyoServiceRidership.ts'),
  `${HEADER}// Source: 国土数値情報（駅別乗降客数データ）（国土交通省）, CC BY 4.0, processed: every operator at a
// board station summed per year.
import type { CityRidership } from '../serviceData';

export const TOKYO_RIDERSHIP: CityRidership = {
  firstYear: ${FIRST_YEAR},
  daily: {
${Object.entries(ridership)
  .map(([id, s]) => `    ${/^[a-z][a-z0-9]*$/.test(id) ? id : JSON.stringify(id)}: [${s.map((v) => (v === null ? 'null' : v)).join(', ')}],`)
  .join('\n')}
  },
};
`
);
console.log(`ridership for ${Object.keys(ridership).length} stations`);
