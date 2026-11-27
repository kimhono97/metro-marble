import { describe, expect, it } from 'vitest';
import { CLASSIC_RULES, ReplayRecord } from '../src/core';
import { formatShareableSummary, parseReplayJson } from '../src/storage/replayStorage';

const HANGUL = /[가-힣]/;

const record: ReplayRecord = {
  format: 'metro-marble-replay/v1',
  id: 'test',
  playedAt: '2026-11-26T00:00:00.000Z',
  mapId: 'seoul',
  seed: 4242,
  rules: CLASSIC_RULES,
  players: [],
  actions: [],
  ranking: [
    { rank: 1, name: 'Alpha', color: '#f00', worth: 2000, cash: 900, bankrupt: false, hq: 'Gangnam', ownedCount: 7 },
    { rank: 2, name: 'Beta', color: '#0f0', worth: 1500, cash: 400, bankrupt: false, hq: null, ownedCount: 4 },
    { rank: 3, name: 'Gamma', color: '#00f', worth: 900, cash: 100, bankrupt: false, hq: null, ownedCount: 2 },
    { rank: 4, name: 'Delta', color: '#ff0', worth: 0, cash: 0, bankrupt: true, hq: null, ownedCount: 0 },
  ],
};

describe('Shareable replay summary follows the UI locale', () => {
  for (const locale of ['en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de'] as const) {
    it(`${locale} summary contains no hardcoded Korean`, () => {
      const text = formatShareableSummary(record, 'Seoul', '$', locale);
      expect(text).not.toMatch(HANGUL);
      expect(text).toContain('Alpha');
      expect(text.split('\n')).toHaveLength(4 + record.ranking.length);
      expect(text.split('\n').pop()).toContain('metro-marble.vercel.app');
    });
  }

  it('ko summary keeps Korean wording and medals', () => {
    const text = formatShareableSummary(record, '서울', '₩', 'ko');
    expect(text).toContain('라운드');
    expect(text).toContain('🥇 Alpha');
    expect(text).toContain('4위 Delta');
    expect(text.split('\n').pop()).toBe('한 판 더? metro-marble.vercel.app');
  });

  it('invalid replay JSON is rejected', () => {
    expect(() => parseReplayJson('{"format":"nope"}')).toThrow();
  });
});
