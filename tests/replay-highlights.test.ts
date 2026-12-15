import { describe, expect, it } from 'vitest';
import { LocalAiAdapter } from '../src/ai/localAi';
import {
  analyzeReplayHighlights,
  buildReplayRecord,
  CLASSIC_RULES,
  GameSession,
  reconstructReplayState,
  ReplayRecord,
  replayStepStationId,
  resolveRankingPlayerIndex,
} from '../src/core';
import { SEOUL_MAP } from '../src/maps/seoul/seoulMap';
import { formatDailyShareSummary, formatShareableSummary } from '../src/storage/replayStorage';

async function runSampleSeoulReplay(seed: number): Promise<ReplayRecord> {
  const players = [
    { id: 'ai-0', name: 'Alpha', color: '#ef4444' },
    { id: 'ai-1', name: 'Beta', color: '#f59e0b' },
    { id: 'ai-2', name: 'Gamma', color: '#22c55e' },
    { id: 'ai-3', name: 'Delta', color: '#a855f7' },
  ];
  const ports = players.map(
    (p, i) =>
      new LocalAiAdapter({
        id: p.id,
        name: p.name,
        map: SEOUL_MAP,
        difficulty: i === 0 ? 'strong' : 'medium',
        thinkDelayMs: 0,
      })
  );
  const rules = { ...CLASSIC_RULES, maxRounds: 15 };
  const session = new GameSession({ map: SEOUL_MAP, players, ports, seed, rules });
  while (session.getState().phase !== 'GAME_OVER') {
    await session.step();
  }
  return buildReplayRecord({
    map: SEOUL_MAP,
    state: session.getState(),
    actions: session.getActionLog(),
  });
}

describe('P-010 replay highlights & awards', () => {
  it('deterministically extracts highlights and unique per-player awards from a full replay', async () => {
    const replay = await runSampleSeoulReplay(20261128);
    const first = analyzeReplayHighlights(replay, SEOUL_MAP);
    const second = analyzeReplayHighlights(replay, SEOUL_MAP);

    expect(first).toEqual(second);
    expect(first.complete).toBe(true);
    expect(first.hotStation).not.toBeNull();
    expect(first.hotStation!.stops).toBeGreaterThan(0);
    expect(SEOUL_MAP.stations[first.hotStation!.stationId]).toBeDefined();

    if (first.biggestRent) {
      expect(first.biggestRent.step).toBeGreaterThanOrEqual(1);
      expect(first.biggestRent.step).toBeLessThanOrEqual(replay.actions.length);
      expect(first.biggestRent.amount).toBeGreaterThan(0);
      const jumped = reconstructReplayState(replay, SEOUL_MAP, first.biggestRent.step);
      expect(jumped.round).toBe(first.biggestRent.round);
    }

    if (first.turningPoint) {
      expect(first.turningPoint.step).toBeGreaterThanOrEqual(1);
      expect(first.turningPoint.step).toBeLessThanOrEqual(replay.actions.length);
    }

    // At most one award per player and no duplicate award ids
    const seenPlayers = new Set(first.awards.map((a) => a.playerIndex));
    const seenAwards = new Set(first.awards.map((a) => a.award));
    expect(seenPlayers.size).toBe(first.awards.length);
    expect(seenAwards.size).toBe(first.awards.length);
    expect(first.awards.length).toBeGreaterThan(0);
  });

  it('resolves seat index for legacy records without playerIndex', () => {
    const legacy: ReplayRecord = {
      format: 'metro-marble-replay/v1',
      id: 'legacy',
      playedAt: '2026-11-20T00:00:00.000Z',
      mapId: 'seoul',
      seed: 1,
      rules: CLASSIC_RULES,
      players: [
        { id: 'p0', name: 'SeoulMetro', color: '#f00' },
        { id: 'p1', name: 'Line2', color: '#0f0' },
      ],
      actions: [],
      ranking: [
        { rank: 1, name: 'Line2', color: '#0f0', worth: 1800, cash: 500, bankrupt: false, hq: null, ownedCount: 3 },
        { rank: 2, name: 'SeoulMetro', color: '#f00', worth: 1200, cash: 300, bankrupt: false, hq: null, ownedCount: 1 },
      ],
    };
    expect(resolveRankingPlayerIndex(legacy, legacy.ranking[0])).toBe(1);
    expect(resolveRankingPlayerIndex(legacy, legacy.ranking[1])).toBe(0);
  });

  it('fails gracefully when an incompatible replay throws during reconstruction', () => {
    const broken: ReplayRecord = {
      format: 'metro-marble-replay/v1',
      id: 'broken',
      playedAt: '2026-11-20T00:00:00.000Z',
      mapId: 'seoul',
      seed: 1,
      rules: CLASSIC_RULES,
      players: [
        { id: 'p0', name: 'A', color: '#f00' },
        { id: 'p1', name: 'B', color: '#0f0' },
      ],
      actions: [{ p: 0, a: { type: 'CHOOSE_HQ', stationId: 'nonexistent_station_id' } }],
      ranking: [],
    };
    const res = analyzeReplayHighlights(broken, SEOUL_MAP);
    expect(res.complete).toBe(false);
    expect(res.hotStation).toBeNull();
    expect(res.biggestRent).toBeNull();
    expect(res.awards).toEqual([]);
  });

  it('appends highlight line to shareable summaries when provided', () => {
    const base: ReplayRecord = {
      format: 'metro-marble-replay/v1',
      id: 'share-test',
      playedAt: '2026-11-28T00:00:00.000Z',
      mapId: 'seoul',
      seed: 100,
      rules: CLASSIC_RULES,
      players: [{ id: 'p0', name: 'Alpha', color: '#f00' }],
      actions: [],
      ranking: [
        { rank: 1, playerIndex: 0, name: 'Alpha', color: '#f00', worth: 2000, cash: 900, bankrupt: false, hq: '강남', ownedCount: 5 },
      ],
      daily: { date: '2026-11-28', version: 'v1', variant: 'speed', practice: false },
    };
    const highlight = 'Biggest Hit (R12): Beta → Alpha · Gangnam ₩320억';
    const normalText = formatShareableSummary(base, 'Seoul', '₩', 'en', undefined, highlight);
    expect(normalText).toContain(`✨ ${highlight}`);

    const dailyText = formatDailyShareSummary(base, {
      mapName: 'Seoul',
      currencyUnit: '₩',
      locale: 'en',
      streak: 3,
      appVersion: '0.8.2',
      highlightLine: highlight,
    });
    expect(dailyText).toContain(`✨ ${highlight}`);
  });
});

describe('ISS-113 replay camera follow target', () => {
  it('follows the station each step names, else where its player stands after the step', async () => {
    const replay = await runSampleSeoulReplay(4242);
    const n = replay.actions.length;
    expect(replayStepStationId(replay, reconstructReplayState(replay, SEOUL_MAP, 0), 0)).toBeNull();
    expect(replayStepStationId(replay, reconstructReplayState(replay, SEOUL_MAP, n), n + 1)).toBeNull();

    const named = replay.actions.findIndex((e) => 'stationId' in e.a);
    expect(named).toBeGreaterThanOrEqual(0);
    const namedEntry = replay.actions[named];
    expect(
      replayStepStationId(replay, reconstructReplayState(replay, SEOUL_MAP, named + 1), named + 1)
    ).toBe((namedEntry.a as { stationId: string }).stationId);

    const roll = replay.actions.findIndex((e, i) => i > named && e.a.type === 'ROLL');
    expect(roll).toBeGreaterThan(0);
    const after = reconstructReplayState(replay, SEOUL_MAP, roll + 1);
    const target = replayStepStationId(replay, after, roll + 1);
    expect(target).toBe(after.players[replay.actions[roll].p].stationId);
    expect(SEOUL_MAP.stations[target!]).toBeDefined();
  });
});
