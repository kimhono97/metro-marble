import { ReplayRecord } from '../core';

const STORAGE_KEY = 'metro-marble:history:v1';
const MAX_HISTORY = 20;

export function loadReplayHistory(): ReplayRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReplayToHistory(record: ReplayRecord): ReplayRecord[] {
  const existing = loadReplayHistory().filter((r) => r.id !== record.id);
  const next = [record, ...existing].slice(0, MAX_HISTORY);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors
  }
  return next;
}

export function deleteReplayFromHistory(id: string): ReplayRecord[] {
  const next = loadReplayHistory().filter((r) => r.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function downloadReplayJson(record: ReplayRecord): void {
  const blob = new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateTag = record.playedAt.slice(0, 10);
  a.href = url;
  a.download = `metro-marble-${record.mapId}-${dateTag}-${record.id}.mmreplay.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function formatShareableSummary(record: ReplayRecord, mapName: string, currencyUnit: string): string {
  const medals = ['🥇', '🥈', '🥉', '4위'];
  const lines = [
    `🚇 Metro Marble · ${mapName} (${record.rules.maxRounds}라운드)`,
    `시드 #${record.seed} · 총 ${record.actions.length}수`,
    '',
    ...record.ranking.map(
      (r, idx) =>
        `${medals[idx] ?? `${r.rank}위`} ${r.name} — ${r.worth.toLocaleString()}${currencyUnit} (현금 ${r.cash.toLocaleString()}${currencyUnit} · ${r.ownedCount}역${r.hq ? ` · 본사 ${r.hq}` : ''}${r.bankrupt ? ' · 파산' : ''})`
    ),
  ];
  return lines.join('\n');
}

export function parseReplayJson(raw: string): ReplayRecord {
  const parsed = JSON.parse(raw) as Partial<ReplayRecord>;
  if (parsed.format !== 'metro-marble-replay/v1' || !Array.isArray(parsed.actions) || !parsed.mapId) {
    throw new Error('올바른 Metro Marble 리플레이 파일(.mmreplay.json)이 아닙니다.');
  }
  return parsed as ReplayRecord;
}
