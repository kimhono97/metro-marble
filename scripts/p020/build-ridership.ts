/**
 * P-020: builds a city's station ridership module (`src/maps/<city>/<city>ServiceRidership.ts`)
 * from an open dataset, as the average daily boardings + alightings (entries + exits) of every
 * operator at each board station. Only the derived per-station figure is written; the raw
 * downloads stay outside the repo.
 *
 *   npx tsx scripts/p020/build-ridership.ts seoul  <dir of CARD_SUBWAY_MONTH_YYYYMM.csv for one year>
 *   npx tsx scripts/p020/build-ridership.ts london <AC20xx_AnnualisedEntryExit sheet saved as CSV>
 *   npx tsx scripts/p020/build-ridership.ts sydney <entry_exit.csv>
 *
 * Sources:
 * - Seoul: Seoul Open Data Plaza OA-12914, daily boardings and alightings by line and station
 *   (Korean public data, no usage restriction). One calendar year of monthly files.
 * - London: TfL Annual Station Counts, annualised entries and exits (TfL open data terms,
 *   "Powered by TfL Open Data"). Save the xlsx sheet as CSV first.
 * - Sydney: TfNSW "Station and Wharves Monthly Usage" (CC BY 4.0); the last 12 months are used.
 */
import fs from 'node:fs';
import path from 'node:path';
import { getCityMapById } from '../../src/maps';
import type { CityMapSpec } from '../../src/core/types';

const [city, input] = process.argv.slice(2);
if (!city || !input) {
  console.error('usage: build-ridership.ts <seoul|london|sydney> <input>');
  process.exit(1);
}

/** Minimal RFC 4180 CSV reader (quoted fields, doubled quotes) */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/** Reads a text file as UTF-8, falling back to CP949 (some Seoul files) */
function readText(file: string): string {
  const buf = fs.readFileSync(file);
  let text: string;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch {
    text = new TextDecoder('euc-kr').decode(buf);
  }
  return text.replace(/^﻿/, '');
}

interface Built {
  year: number;
  /** Average daily figure per normalised source name */
  bySource: Map<string, number>;
  norm: (name: string) => string;
  /** Board station name (normalised) → extra normalised source names summed into it */
  extra?: Record<string, string[]>;
  boardName: (map: CityMapSpec, id: string) => string;
  sourceNote: string;
}

const add = (m: Map<string, number>, k: string, v: number) => m.set(k, (m.get(k) ?? 0) + v);

function buildSeoul(dir: string): Built {
  const norm = (n: string) => n.replace(/\(.*?\)/g, '').replace(/\s/g, '').replace(/역$/, '');
  const totals = new Map<string, number>();
  const days = new Set<string>();
  let year = 0;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.csv')).sort()) {
    for (const r of parseCsv(readText(path.join(dir, file))).slice(1)) {
      if (r.length < 5 || !/^\d{8}$/.test(r[0])) continue;
      const [date, line, name, on, off] = r;
      // Gyeongui-Jungang's Sinchon is a different station from Line 2's Sinchon
      if (norm(name) === '신촌' && line !== '2호선') continue;
      days.add(date);
      year = Number(date.slice(0, 4));
      add(totals, norm(name), Number(on) + Number(off));
    }
  }
  const bySource = new Map([...totals].map(([k, v]) => [k, v / days.size]));
  return {
    year,
    bySource,
    norm,
    // Isu (Line 7) and Chongshin Univ. (Line 4) are one transfer station
    extra: { 이수: ['총신대입구'], 을입: ['을지로입구'], 설입: ['서울대입구'], 구디: ['구로디지털단지'] },
    boardName: (map, id) => map.stations[id].fullName ?? map.stations[id].name,
    sourceNote: `Seoul Open Data Plaza OA-12914, ${days.size} days of ${year}`,
  };
}

function buildLondon(file: string): Built {
  const norm = (n: string) =>
    n
      .toLowerCase()
      .replace(/\(.*?\)/g, '')
      .replace(/&/g, 'and')
      .replace(/\bst\./g, 'st')
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      // Per-mode rows of one interchange: "Canary Wharf LU", "Canary Wharf DLR", "Liverpool Street NR"
      .replace(/ (lu|tfl|lo|dlr|el|nr)$/, '');
  const rows = parseCsv(readText(file));
  const header = rows.findIndex((r) => r[3] === 'Station');
  const annualCol = rows[header].indexOf('Annualised');
  const title = rows.find((r) => /--20\d\d/.test(r[1] ?? ''))?.[1] ?? '';
  const year = Number(/--(20\d\d)/.exec(title)?.[1] ?? 0);
  const bySource = new Map<string, number>();
  for (const r of rows.slice(header + 2)) {
    const v = Number(r[annualCol]);
    if (!r[3] || !Number.isFinite(v)) continue; // '---' rows are counted in the complex's main row
    add(bySource, norm(r[3]), v / 365);
  }
  return {
    year,
    bySource,
    norm,
    extra: { bank: ['bank and monument'] },
    boardName: (map, id) => map.stations[id].i18n?.en?.name ?? map.stations[id].name,
    sourceNote: `TfL Annual Station Counts ${year}, annualised entries and exits`,
  };
}

function buildSydney(file: string): Built {
  const norm = (n: string) =>
    n
      .toLowerCase()
      .replace(/,\s*wharf \d+/g, '')
      .replace(/\b(station|light rail|wharf)\b/g, '')
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  const rows = parseCsv(readText(file));
  const months = [...new Set(rows.slice(1).map((r) => r[0]?.slice(0, 7)).filter(Boolean))].sort();
  const last12 = new Set(months.slice(-12));
  const totals = new Map<string, number>();
  for (const r of rows.slice(1)) {
    if (!last12.has(r[0]?.slice(0, 7))) continue;
    const trips = r[4] === 'Less than 50' ? 25 : Number(r[4]);
    if (!Number.isFinite(trips) || /^UNKNOWN/i.test(r[1])) continue;
    add(totals, norm(r[1]), trips);
  }
  const bySource = new Map([...totals].map(([k, v]) => [k, v / 365]));
  const lastMonth = months[months.length - 1];
  return {
    year: Number(lastMonth.slice(0, 4)),
    bySource,
    norm,
    extra: { central: ['central chalmers street', 'central grand concourse'] },
    boardName: (map, id) => map.stations[id].i18n?.en?.name ?? map.stations[id].name,
    sourceNote: `TfNSW Station and Wharves Monthly Usage, 12 months to ${lastMonth}`,
  };
}

const map = getCityMapById(city);
const built = city === 'seoul' ? buildSeoul(input) : city === 'london' ? buildLondon(input) : city === 'sydney' ? buildSydney(input) : null;
if (!built) throw new Error(`no ridership builder for ${city}`);

const daily: Record<string, number[]> = {};
const missing: string[] = [];
for (const id of Object.keys(map.stations)) {
  const key = built.norm(built.boardName(map, id));
  const names = [key, ...(built.extra?.[key] ?? [])];
  const found = names.filter((n) => built.bySource.has(n));
  if (!found.length) {
    missing.push(`${id} (${built.boardName(map, id)})`);
    continue;
  }
  daily[id] = [Math.round(found.reduce((s, n) => s + built.bySource.get(n)!, 0))];
}

const CONST = city.toUpperCase();
const sorted = Object.fromEntries(Object.entries(daily).sort(([a], [b]) => a.localeCompare(b)));
const out = `// Generated by scripts/p020/build-ridership.ts — do not edit by hand.
// ${built.sourceNote}. Average daily boardings + alightings (entries + exits) of every operator at
// each board station; stations the source does not cover are left out.
import type { CityRidership } from '../serviceData';

export const ${CONST}_RIDERSHIP: CityRidership = {
  firstYear: ${built.year},
  daily: ${JSON.stringify(sorted, null, 2).replace(/\n/g, '\n  ')},
};
`;
const target = path.join('src', 'maps', city, `${city}ServiceRidership.ts`);
fs.writeFileSync(target, out);
console.log(`${target}: ${Object.keys(daily).length}/${Object.keys(map.stations).length} stations, year ${built.year}`);
if (missing.length) console.log(`missing: ${missing.join(', ')}`);
const top = Object.entries(daily).sort((a, b) => b[1][0] - a[1][0]).slice(0, 5);
console.log('top:', top.map(([id, [v]]) => `${id} ${v}`).join(', '));
