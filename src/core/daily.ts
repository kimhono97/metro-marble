/**
 * Daily seed challenge (P-004): every UTC date maps to one city, one rule set, one seed and one
 * AI line-up, so everyone who plays the same date faces the same game.
 *
 * - City: rotation in blocks of N days (N = number of cities); each block is a seeded shuffle of
 *   all cities and never starts with the city that ended the previous block (no city two days
 *   in a row). City ids come from the caller (`CITY_MAPS`), never from this module.
 * - Eras: a city added later joins the rotation on its `dailySince` date. Each such date starts
 *   a new era with its own block rotation over the cities present by then, so adding a city
 *   never changes the game of an earlier date; the first era keeps the original rotation.
 * - Rules (by UTC weekday): Mon–Fri Speed, Sat Speed + Trade, Sun Hyper. When a preset changes,
 *   `DAILY_RULE_CHANGES` keeps the old rules for dates before the change.
 * - Seed: hash of the version tag and the date.
 *
 * Changing any of this changes which game a date produces: bump `DAILY_CHALLENGE_VERSION`.
 * Adding a city with a future `dailySince` does not, nor does a preset change recorded in
 * `DAILY_RULE_CHANGES` with a future `since`.
 */
import { shuffleArray } from './rng';
import { HYPER_RULE_OVERRIDES, SPEED_RULE_OVERRIDES } from './rules';
import type { RuleOptions } from './types';

export const DAILY_CHALLENGE_VERSION = 'v1';

/** First playable date; also day 0 of the city rotation (a Monday) */
export const DAILY_EPOCH = '2026-11-23';

export type DailyRuleVariant = 'speed' | 'speedTrade' | 'hyper';

/** AI difficulties of seats 2–4 (seat 1 is the player); matches `AiDifficulty` in src/ai */
export const DAILY_AI_DIFFICULTIES = ['weak', 'medium', 'strong'] as const;

export interface DailyChallenge {
  /** UTC date key, `YYYY-MM-DD` */
  date: string;
  version: string;
  mapId: string;
  variant: DailyRuleVariant;
  rules: Partial<RuleOptions>;
  seed: number;
}

const DAY_MS = 86_400_000;
const DATE_KEY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** UTC date key (`YYYY-MM-DD`) of a timestamp */
export function toUtcDateKey(timestampMs: number): string {
  return new Date(timestampMs).toISOString().slice(0, 10);
}

/** Days since 1970-01-01 (UTC) for a valid date key, otherwise null */
export function dateKeyToDayNumber(key: string): number | null {
  const m = DATE_KEY_RE.exec(key);
  if (!m) return null;
  const ms = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (!Number.isFinite(ms) || toUtcDateKey(ms) !== key) return null;
  return Math.round(ms / DAY_MS);
}

export function dayNumberToDateKey(day: number): string {
  return toUtcDateKey(day * DAY_MS);
}

/** Whether `key` names a challenge that can be played on `todayKey` (epoch ≤ key ≤ today) */
export function isPlayableDailyDate(key: string, todayKey: string): boolean {
  const day = dateKeyToDayNumber(key);
  const today = dateKeyToDayNumber(todayKey);
  const epoch = dateKeyToDayNumber(DAILY_EPOCH)!;
  return day !== null && today !== null && day >= epoch && day <= today;
}

/** 32-bit FNV-1a hash */
export function hashString(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function variantForDay(day: number): DailyRuleVariant {
  // 1970-01-01 was a Thursday: (day + 4) % 7 gives 0 = Sunday … 6 = Saturday
  const weekday = (((day + 4) % 7) + 7) % 7;
  if (weekday === 0) return 'hyper';
  if (weekday === 6) return 'speedTrade';
  return 'speed';
}

/** A preset change from `since` (UTC date key) on; earlier dates of `variants` get `before` */
export interface DailyRuleChange {
  since: string;
  variants: readonly DailyRuleVariant[];
  before: Partial<RuleOptions>;
}

/**
 * Preset changes the daily challenge has gone through, oldest first. Each `since` is a date after
 * the release that ships the change (so cached older app versions do not meet it on the same date),
 * and every date before it keeps the rules it was first played with.
 */
export const DAILY_RULE_CHANGES: readonly DailyRuleChange[] = [
  // P-017: Speed switched from choice to forced transfers
  { since: '2026-12-07', variants: ['speed', 'speedTrade'], before: { transferMode: 'choice' } },
];

export function dailyRulesForVariant(variant: DailyRuleVariant, date: string): Partial<RuleOptions> {
  const rules: Partial<RuleOptions> =
    variant === 'hyper'
      ? { ...HYPER_RULE_OVERRIDES }
      : variant === 'speedTrade'
        ? { ...SPEED_RULE_OVERRIDES, enableTrade: true }
        : { ...SPEED_RULE_OVERRIDES };
  // Newest first, so a date before several changes ends up with the oldest rules
  for (let i = DAILY_RULE_CHANGES.length - 1; i >= 0; i--) {
    const change = DAILY_RULE_CHANGES[i];
    if (date < change.since && change.variants.includes(variant)) Object.assign(rules, change.before);
  }
  return rules;
}

/** A city in the daily rotation: a bare id plays from the epoch, `dailySince` delays its entry */
export type DailyCity = string | { id: string; dailySince?: string };

interface DailyEra {
  /** First day of the era (days since 1970-01-01) */
  start: number;
  /** Cities in the era's rotation, sorted */
  ids: string[];
  /** Salt of the era's block shuffle: empty for the first era, so its rotation never changes */
  salt: string;
}

/** Eras from the epoch: a new one starts on every later `dailySince` date */
function dailyEras(cities: readonly DailyCity[]): DailyEra[] {
  const epoch = dateKeyToDayNumber(DAILY_EPOCH)!;
  const entries = cities.map((c) => {
    const id = typeof c === 'string' ? c : c.id;
    const since = typeof c === 'string' || !c.dailySince ? epoch : dateKeyToDayNumber(c.dailySince);
    if (since === null) throw new Error(`Bad dailySince for ${id}`);
    return { id, since: Math.max(since, epoch) };
  });
  const starts = [...new Set(entries.map((e) => e.since))].sort((a, b) => a - b);
  if (starts[0] !== epoch) starts.unshift(epoch);
  return starts.map((start, i) => ({
    start,
    ids: entries.filter((e) => e.since <= start).map((e) => e.id).sort(),
    salt: i === 0 ? '' : `|era ${dayNumberToDateKey(start)}`,
  }));
}

/**
 * City order of every rotation block of an era from block 0 up to `lastBlock`. A block never
 * starts with the city that ended the one before it; the era's first block never starts with
 * `before`, the city of the day before the era.
 */
function cityBlocks(era: DailyEra, lastBlock: number, before: string | null): string[][] {
  const blocks: string[][] = [];
  for (let b = 0; b <= lastBlock; b++) {
    const [order] = shuffleArray(
      era.ids,
      hashString(`metro-marble-daily/${DAILY_CHALLENGE_VERSION}${era.salt}|cities|${b}`) || 1
    );
    const prevCity = b === 0 ? before : blocks[b - 1][blocks[b - 1].length - 1];
    if (prevCity && order.length > 1 && order[0] === prevCity) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    blocks.push(order);
  }
  return blocks;
}

function dailyCity(day: number, eras: DailyEra[]): string | null {
  let k = eras.length - 1;
  while (k > 0 && eras[k].start > day) k--;
  const era = eras[k];
  if (era.ids.length === 0) return null;
  const offset = day - era.start;
  const n = era.ids.length;
  const before = k > 0 ? dailyCity(era.start - 1, eras) : null;
  const blocks = cityBlocks(era, Math.floor(offset / n), before);
  return blocks[blocks.length - 1][offset % n];
}

/**
 * The challenge of a UTC date (`YYYY-MM-DD`); null for malformed dates, dates before the epoch
 * or an empty rotation
 */
export function getDailyChallenge(date: string, cities: readonly DailyCity[]): DailyChallenge | null {
  const day = dateKeyToDayNumber(date);
  const epoch = dateKeyToDayNumber(DAILY_EPOCH)!;
  if (day === null || day < epoch || cities.length === 0) return null;
  const mapId = dailyCity(day, dailyEras(cities));
  if (!mapId) return null;
  const variant = variantForDay(day);
  const seed = 100_000 + (hashString(`metro-marble-daily/${DAILY_CHALLENGE_VERSION}|seed|${date}`) % 9_000_000);
  return {
    date,
    version: DAILY_CHALLENGE_VERSION,
    mapId,
    variant,
    rules: dailyRulesForVariant(variant, date),
    seed,
  };
}
