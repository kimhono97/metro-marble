import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CLASSIC_RULES,
  DAILY_AI_DIFFICULTIES,
  DAILY_EPOCH,
  DAILY_RULE_CHANGES,
  GameSession,
  SPEED_RULE_OVERRIDES,
  ReplayRecord,
  buildReplayRecord,
  dateKeyToDayNumber,
  dayNumberToDateKey,
  getDailyChallenge,
  isPlayableDailyDate,
  toUtcDateKey,
} from '../src/core';
import { LocalAiAdapter } from '../src/ai/localAi';
import { CITY_MAPS, getCityMapById } from '../src/maps';
import {
  addDailyResult,
  DailyResult,
  DailyStore,
  dailyResultFromReplay,
  getDailyStreak,
  loadDailyStore,
  recordDailyResult,
} from '../src/storage/dailyStorage';
import { formatDailyShareSummary } from '../src/storage/replayStorage';

const MAP_IDS = CITY_MAPS.map((m) => m.id);
const EPOCH_DAY = dateKeyToDayNumber(DAILY_EPOCH)!;
/** Three years of challenges from the epoch */
const DATES = Array.from({ length: 365 * 3 }, (_, i) => dayNumberToDateKey(EPOCH_DAY + i));

describe('daily challenge schedule (P-004)', () => {
  it('parses UTC date keys strictly', () => {
    expect(dateKeyToDayNumber('2026-11-27')).toBe(Date.UTC(2026, 10, 27) / 86_400_000);
    expect(dateKeyToDayNumber('2026-02-30')).toBeNull();
    expect(dateKeyToDayNumber('2026-1-5')).toBeNull();
    expect(dateKeyToDayNumber('tomorrow')).toBeNull();
    // UTC midnight boundary: 23:59:59.999 UTC is still the same date everywhere
    expect(toUtcDateKey(Date.UTC(2026, 10, 27, 23, 59, 59, 999))).toBe('2026-11-27');
    expect(toUtcDateKey(Date.UTC(2026, 10, 28, 0, 0, 0, 0))).toBe('2026-11-28');
  });

  it('the epoch is a Monday and only epoch..today are playable', () => {
    expect(new Date(`${DAILY_EPOCH}T00:00:00Z`).getUTCDay()).toBe(1);
    expect(isPlayableDailyDate('2026-11-27', '2026-11-27')).toBe(true);
    expect(isPlayableDailyDate('2026-11-25', '2026-11-27')).toBe(true);
    expect(isPlayableDailyDate('2026-11-28', '2026-11-27')).toBe(false);
    expect(isPlayableDailyDate('2026-11-01', '2026-11-27')).toBe(false);
    expect(isPlayableDailyDate('2026-11-xx', '2026-11-27')).toBe(false);
    expect(getDailyChallenge('2026-11-01', MAP_IDS)).toBeNull();
  });

  it('the same date always gives the same challenge, and dates differ', () => {
    const a = getDailyChallenge('2026-11-27', MAP_IDS);
    const b = getDailyChallenge('2026-11-27', [...MAP_IDS].reverse());
    expect(a).toEqual(b);
    const seeds = new Set(DATES.slice(0, 60).map((d) => getDailyChallenge(d, MAP_IDS)!.seed));
    expect(seeds.size).toBe(60);
  });

  it('never repeats a city two days in a row and visits every city once per block', () => {
    const cities = DATES.map((d) => getDailyChallenge(d, MAP_IDS)!.mapId);
    for (let i = 1; i < cities.length; i++) expect(cities[i]).not.toBe(cities[i - 1]);
    const n = MAP_IDS.length;
    for (let b = 0; b + n <= cities.length; b += n) {
      expect(new Set(cities.slice(b, b + n)).size).toBe(n);
    }
    for (const id of MAP_IDS) expect(MAP_IDS).toContain(id);
  });

  it('rules follow the UTC weekday: Mon–Fri Speed, Sat Speed + Trade, Sun Hyper', () => {
    for (const date of DATES.slice(0, 28)) {
      const c = getDailyChallenge(date, MAP_IDS)!;
      const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
      if (weekday === 0) {
        expect(c.variant).toBe('hyper');
        expect(c.rules).toMatchObject({ maxRounds: 30, enableTrade: true, enableTakeover: true });
      } else if (weekday === 6) {
        expect(c.variant).toBe('speedTrade');
        expect(c.rules).toMatchObject({ maxRounds: 20, enableTrade: true, enableTakeover: false });
      } else {
        expect(c.variant).toBe('speed');
        expect(c.rules).toMatchObject({ maxRounds: 20, enableTrade: false, enableTakeover: false });
      }
    }
  });

  it('daily rules never carry the Classic start-order bonus (P-002), on any date', () => {
    for (const date of DATES) {
      const c = getDailyChallenge(date, MAP_IDS)!;
      expect({ ...CLASSIC_RULES, ...c.rules }.startOrderBonus).toBe(0);
    }
  });

  it('a daily challenge plays out identically every time (same seed, same AI line-up)', async () => {
    const challenge = getDailyChallenge('2026-11-27', MAP_IDS)!;
    const map = getCityMapById(challenge.mapId);
    const difficulties = ['medium', ...DAILY_AI_DIFFICULTIES] as const;
    const players = difficulties.map((_, i) => ({ id: `p${i}`, name: `P${i}`, color: '#888888' }));
    const play = async () => {
      const session = new GameSession({
        map,
        players,
        ports: players.map(
          (p, i) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: difficulties[i], map })
        ),
        seed: challenge.seed,
        rules: challenge.rules,
      });
      const finalState = await session.runToEnd(5000);
      return { finalState, actions: session.getActionLog() };
    };
    const first = await play();
    const second = await play();
    expect(first.finalState.phase).toBe('GAME_OVER');
    expect(second.actions).toEqual(first.actions);
    expect(second.finalState).toEqual(first.finalState);

    const record = buildReplayRecord({
      map,
      state: first.finalState,
      actions: first.actions,
      daily: { date: challenge.date, version: challenge.version, variant: challenge.variant, practice: false },
    });
    expect(record.daily?.date).toBe('2026-11-27');
    const result = dailyResultFromReplay(record, 0);
    expect(result?.players).toBe(4);
    expect(result?.rank).toBeGreaterThanOrEqual(1);
  }, 30_000);
});

describe('daily challenge rule changes (P-017: Speed forced transfers)', () => {
  it('Speed dates before the change keep choice transfers; from the change on they are forced', () => {
    expect(SPEED_RULE_OVERRIDES.transferMode).toBe('forced');
    const change = DAILY_RULE_CHANGES.find((c) => c.before.transferMode === 'choice')!;
    expect(change.since).toBe('2026-12-07');
    const before = dateKeyToDayNumber(change.since)! - 1;
    for (const [date, variant, transfer] of [
      ['2026-11-27', 'speed', 'choice'],
      ['2026-12-04', 'speed', 'choice'],
      ['2026-12-05', 'speedTrade', 'choice'],
      ['2026-12-06', 'hyper', 'choice'],
      ['2026-12-07', 'speed', 'forced'],
      ['2026-12-12', 'speedTrade', 'forced'],
      ['2026-12-13', 'hyper', 'choice'],
    ] as const) {
      const c = getDailyChallenge(date, MAP_IDS)!;
      expect([date, c.variant, c.rules.transferMode]).toEqual([date, variant, transfer]);
    }
    expect(dayNumberToDateKey(before)).toBe('2026-12-06');
  });

  it('a rule change keeps the challenge version and differs only in the patched rules', () => {
    const old = getDailyChallenge('2026-12-04', MAP_IDS)!;
    const next = getDailyChallenge('2026-12-07', MAP_IDS)!;
    expect(old.version).toBe(next.version);
    const { transferMode: oldTransfer, ...oldRest } = old.rules;
    const { transferMode: newTransfer, ...newRest } = next.rules;
    expect([oldTransfer, newTransfer]).toEqual(['choice', 'forced']);
    expect(oldRest).toEqual(newRest);
  });
});

function result(rank: number, worth: number): DailyResult {
  return { rank, players: 4, worth, bankrupt: false, mapId: 'seoul', seed: 1, replayId: 'r', playedAt: '' };
}

describe('daily challenge eras: a city added later (dailySince)', () => {
  const SEVEN = ['seoul', 'tokyo', 'beijing', 'moscow', 'singapore', 'london', 'berlin'];
  const SINCE = '2026-12-01';
  const cities = [...SEVEN, { id: 'delhi', dailySince: SINCE }];
  const sinceDay = dateKeyToDayNumber(SINCE)!;
  const before = DATES.filter((d) => dateKeyToDayNumber(d)! < sinceDay);
  const after = DATES.filter((d) => dateKeyToDayNumber(d)! >= sinceDay);

  it('keeps the seven-city schedule published before the new city joined', () => {
    // The first two weeks as deployed with seven cities (v0.7.x)
    expect(DATES.slice(0, 14).map((d) => getDailyChallenge(d, SEVEN)!.mapId)).toEqual([
      'london', 'tokyo', 'singapore', 'beijing', 'moscow', 'seoul', 'berlin',
      'singapore', 'london', 'tokyo', 'berlin', 'seoul', 'beijing', 'moscow',
    ]);
    for (const d of before) expect(getDailyChallenge(d, cities)).toEqual(getDailyChallenge(d, SEVEN));
  });

  it('rotates all eight cities from dailySince without a repeat across the boundary', () => {
    const seq = [...before.slice(-1), ...after].map((d) => getDailyChallenge(d, cities)!.mapId);
    for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1]);
    const eight = after.map((d) => getDailyChallenge(d, cities)!.mapId);
    for (let b = 0; b + 8 <= eight.length; b += 8) expect(new Set(eight.slice(b, b + 8)).size).toBe(8);
    // Seeds and rules depend on the date only
    for (const d of after.slice(0, 30)) {
      const a = getDailyChallenge(d, cities)!;
      const b = getDailyChallenge(d, SEVEN)!;
      expect([a.seed, a.variant, a.version]).toEqual([b.seed, b.variant, b.version]);
    }
  });

  it('the shipped maps put every city with a dailySince after the epoch', () => {
    for (const m of CITY_MAPS) {
      if (m.dailySince) expect(dateKeyToDayNumber(m.dailySince)! > EPOCH_DAY, m.id).toBe(true);
    }
  });
});

describe('daily challenge records on this device', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the first game as official, tracks the best and counts attempts', () => {
    let store: DailyStore = {};
    store = addDailyResult(store, '2026-11-27', result(3, 900));
    store = addDailyResult(store, '2026-11-27', result(1, 1500));
    store = addDailyResult(store, '2026-11-27', result(1, 1200));
    expect(store['2026-11-27'].first.rank).toBe(3);
    expect(store['2026-11-27'].best).toMatchObject({ rank: 1, worth: 1500 });
    expect(store['2026-11-27'].attempts).toBe(3);
  });

  it('drops entries older than 90 days', () => {
    let store: DailyStore = addDailyResult({}, '2026-08-01', result(2, 100));
    store = addDailyResult(store, '2026-11-27', result(2, 100));
    expect(Object.keys(store)).toEqual(['2026-11-27']);
  });

  it('counts the streak through today, or through yesterday until today is played', () => {
    let store: DailyStore = {};
    for (const d of ['2026-11-23', '2026-11-25', '2026-11-26']) store = addDailyResult(store, d, result(2, 1));
    expect(getDailyStreak(store, '2026-11-26')).toBe(2);
    expect(getDailyStreak(store, '2026-11-27')).toBe(2);
    expect(getDailyStreak(store, '2026-11-28')).toBe(0);
    store = addDailyResult(store, '2026-11-27', result(1, 1));
    expect(getDailyStreak(store, '2026-11-27')).toBe(3);
  });

  it('round-trips through localStorage and ignores junk', () => {
    const backing = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => backing.get(k) ?? null,
      setItem: (k: string, v: string) => void backing.set(k, v),
    });
    expect(loadDailyStore()).toEqual({});
    recordDailyResult('2026-11-27', result(2, 700));
    expect(loadDailyStore()['2026-11-27'].first.worth).toBe(700);
    backing.set('metro-marble.daily.v1', '{"nope":1,"2026-11-26":{"first":null}}');
    expect(loadDailyStore()).toEqual({});
    backing.set('metro-marble.daily.v1', 'not json');
    expect(loadDailyStore()).toEqual({});
  });
});

describe('daily challenge share text', () => {
  const record: ReplayRecord = {
    format: 'metro-marble-replay/v1',
    id: 'test',
    playedAt: '2026-11-27T00:00:00.000Z',
    mapId: 'tokyo',
    seed: 4242,
    rules: { ...getDailyChallenge('2026-11-27', MAP_IDS)!.rules } as ReplayRecord['rules'],
    players: [0, 1, 2, 3].map((i) => ({ id: `p${i}`, name: `P${i}`, color: '#888' })),
    actions: [],
    ranking: [
      { rank: 1, playerIndex: 2, name: 'Bot', color: '#0f0', worth: 2000, cash: 1, bankrupt: false, hq: null, ownedCount: 1 },
      { rank: 2, playerIndex: 0, name: 'Me', color: '#f00', worth: 1500, cash: 1, bankrupt: false, hq: null, ownedCount: 1 },
    ],
    daily: { date: '2026-11-27', version: 'v1', variant: 'speed', practice: false },
  };

  it('shows the date, the player rank, the streak and a lang-free link', () => {
    const text = formatDailyShareSummary(record, {
      mapName: 'Tokyo',
      currencyUnit: '¥',
      locale: 'en',
      streak: 3,
      appVersion: '9.9.9',
    });
    const lines = text.split('\n');
    expect(lines[0]).toContain('2026-11-27');
    expect(lines[1]).toContain('Speed');
    expect(lines[2]).toContain('Rank 2 of 4');
    expect(lines[2]).toContain('1,500¥');
    expect(text).toContain('3-day streak');
    expect(text).toContain('metro-marble.vercel.app/?daily=2026-11-27');
    expect(text).not.toContain('lang=');
    expect(lines[lines.length - 1]).toBe('v9.9.9');
  });

  it('practice runs say so instead of a streak, in every locale without Korean leaking', () => {
    for (const locale of ['en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar', 'pt', 'it'] as const) {
      const practice = { ...record, daily: { ...record.daily!, practice: true } };
      const params = { mapName: 'Tokyo', currencyUnit: '¥', locale, appVersion: '1.0.0' };
      const text = formatDailyShareSummary(practice, { ...params, streak: 5 });
      expect(text).not.toMatch(/[가-힣]/);
      // header, rules, result, practice note, link, version — and the streak is ignored
      expect(text.split('\n')).toHaveLength(6);
      expect(text).toBe(formatDailyShareSummary(practice, { ...params, streak: 0 }));
      const official = formatDailyShareSummary(record, { ...params, streak: 0 });
      expect(official.split('\n')).toHaveLength(5);
    }
  });
});
