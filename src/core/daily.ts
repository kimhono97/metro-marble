/**
 * Daily seed challenge (P-004): every UTC date maps to one city, one rule set, one seed and one
 * AI line-up, so everyone who plays the same date faces the same game.
 *
 * - City: rotation in blocks of N days (N = number of cities); each block is a seeded shuffle of
 *   all cities and never starts with the city that ended the previous block (no city two days
 *   in a row). City ids come from the caller (`CITY_MAPS`), never from this module.
 * - Rules (by UTC weekday): Mon–Fri Speed, Sat Speed + Trade, Sun Hyper.
 * - Seed: hash of the version tag and the date.
 *
 * Changing any of this changes which game a date produces: bump `DAILY_CHALLENGE_VERSION`.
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

export function dailyRulesForVariant(variant: DailyRuleVariant): Partial<RuleOptions> {
  if (variant === 'hyper') return { ...HYPER_RULE_OVERRIDES };
  if (variant === 'speedTrade') return { ...SPEED_RULE_OVERRIDES, enableTrade: true };
  return { ...SPEED_RULE_OVERRIDES };
}

/** City order of every rotation block from block 0 up to `lastBlock` */
function cityBlocks(mapIds: readonly string[], lastBlock: number): string[][] {
  const ids = [...mapIds].sort();
  const blocks: string[][] = [];
  for (let b = 0; b <= lastBlock; b++) {
    const [order] = shuffleArray(ids, hashString(`metro-marble-daily/${DAILY_CHALLENGE_VERSION}|cities|${b}`) || 1);
    const prev = blocks[b - 1];
    if (prev && order.length > 1 && order[0] === prev[prev.length - 1]) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    blocks.push(order);
  }
  return blocks;
}

/** The challenge of a UTC date (`YYYY-MM-DD`); null for malformed dates or dates before the epoch */
export function getDailyChallenge(date: string, mapIds: readonly string[]): DailyChallenge | null {
  const day = dateKeyToDayNumber(date);
  const epoch = dateKeyToDayNumber(DAILY_EPOCH)!;
  if (day === null || day < epoch || mapIds.length === 0) return null;
  const offset = day - epoch;
  const n = mapIds.length;
  const blocks = cityBlocks(mapIds, Math.floor(offset / n));
  const mapId = blocks[blocks.length - 1][offset % n];
  const variant = variantForDay(day);
  const seed = 100_000 + (hashString(`metro-marble-daily/${DAILY_CHALLENGE_VERSION}|seed|${date}`) % 9_000_000);
  return {
    date,
    version: DAILY_CHALLENGE_VERSION,
    mapId,
    variant,
    rules: dailyRulesForVariant(variant),
    seed,
  };
}
