/**
 * Daily challenge records on this device (P-004). One entry per UTC date: the first finished game
 * (the official record), the best one, and how many games were finished. Kept for 90 days.
 */
import { dateKeyToDayNumber, ReplayRecord } from '../core';

const STORAGE_KEY = 'metro-marble.daily.v1';
const KEEP_DAYS = 90;

export interface DailyResult {
  rank: number;
  players: number;
  worth: number;
  bankrupt: boolean;
  mapId: string;
  seed: number;
  replayId: string;
  playedAt: string;
}

export interface DailyEntry {
  first: DailyResult;
  best: DailyResult;
  attempts: number;
}

export type DailyStore = Record<string, DailyEntry>;

function isResult(v: unknown): v is DailyResult {
  const r = v as DailyResult;
  return !!r && typeof r.rank === 'number' && typeof r.players === 'number' && typeof r.worth === 'number';
}

export function loadDailyStore(): DailyStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: DailyStore = {};
    for (const [date, entry] of Object.entries(parsed ?? {})) {
      const e = entry as DailyEntry;
      if (dateKeyToDayNumber(date) !== null && e && isResult(e.first) && isResult(e.best)) {
        out[date] = { first: e.first, best: e.best, attempts: Math.max(1, Number(e.attempts) || 1) };
      }
    }
    return out;
  } catch {
    return {};
  }
}

function saveDailyStore(store: DailyStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage errors (private mode, quota)
  }
}

/** The player's result in a finished daily game, or null if the record has no seat-1 ranking */
export function dailyResultFromReplay(record: ReplayRecord, playerIndex = 0): DailyResult | null {
  const entry = record.ranking.find((r) => r.playerIndex === playerIndex);
  if (!entry) return null;
  return {
    rank: entry.rank,
    players: record.players.length,
    worth: entry.worth,
    bankrupt: entry.bankrupt,
    mapId: record.mapId,
    seed: record.seed,
    replayId: record.id,
    playedAt: record.playedAt,
  };
}

/** Better rank wins; ties go to the higher net worth */
export function isBetterDailyResult(a: DailyResult, b: DailyResult): boolean {
  if (a.rank !== b.rank) return a.rank < b.rank;
  return a.worth > b.worth;
}

/** Pure update: add a finished game to `store` and drop entries older than 90 days */
export function addDailyResult(store: DailyStore, date: string, result: DailyResult): DailyStore {
  const prev = store[date];
  const entry: DailyEntry = prev
    ? {
        first: prev.first,
        best: isBetterDailyResult(result, prev.best) ? result : prev.best,
        attempts: prev.attempts + 1,
      }
    : { first: result, best: result, attempts: 1 };
  const next: DailyStore = { ...store, [date]: entry };
  const newest = Math.max(...Object.keys(next).map((d) => dateKeyToDayNumber(d) ?? -Infinity));
  for (const d of Object.keys(next)) {
    const day = dateKeyToDayNumber(d);
    if (day === null || day <= newest - KEEP_DAYS) delete next[d];
  }
  return next;
}

/** Record an official daily result on this device and return the updated store */
export function recordDailyResult(date: string, result: DailyResult): DailyStore {
  const next = addDailyResult(loadDailyStore(), date, result);
  saveDailyStore(next);
  return next;
}

/**
 * Consecutive days with a finished official game, ending today — or yesterday when today's
 * challenge has not been finished yet (the streak is still alive until today ends).
 */
export function getDailyStreak(store: DailyStore, todayKey: string): number {
  const today = dateKeyToDayNumber(todayKey);
  if (today === null) return 0;
  const played = new Set(Object.keys(store).map((d) => dateKeyToDayNumber(d)));
  let day = played.has(today) ? today : today - 1;
  let streak = 0;
  while (played.has(day)) {
    streak++;
    day--;
  }
  return streak;
}
