import { describe, expect, it } from 'vitest';
import { CLASSIC_RULES, ReplayRecord } from '../src/core';
import { getLocalizedStationName } from '../src/i18n';
import { SINGAPORE_MAP } from '../src/maps/singapore/singaporeMap';
import { formatShareableSummary, parseReplayJson, rankingHqLabel } from '../src/storage/replayStorage';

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
  for (const locale of ['en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar', 'pt', 'it'] as const) {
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

  // ISS-051: the record keeps the HQ station id, so the HQ follows the reader's language
  it('shows the HQ station in the reader language when the record has its id', () => {
    const hqRecord: ReplayRecord = {
      ...record,
      mapId: 'singapore',
      ranking: record.ranking.map((r, i) =>
        i === 0 ? { ...r, hq: SINGAPORE_MAP.stations.holland_village.name, hqStationId: 'holland_village' } : r
      ),
    };
    for (const locale of ['en', 'de'] as const) {
      const label = (id: string) => getLocalizedStationName(SINGAPORE_MAP.stations[id], locale);
      expect(rankingHqLabel(hqRecord.ranking[0], label)).toBe('Holland Village');
      const text = formatShareableSummary(hqRecord, 'Singapore', 'S$', locale, label);
      expect(text).toContain('Holland Village');
      expect(text).not.toMatch(HANGUL);
    }
    // Older records without the id keep the stored name
    expect(rankingHqLabel(record.ranking[0], () => 'unused')).toBe('Gangnam');
  });

  it('invalid replay JSON is rejected', () => {
    expect(() => parseReplayJson('{"format":"nope"}')).toThrow();
  });
});
