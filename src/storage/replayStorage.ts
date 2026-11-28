import { DailyRuleVariant, ReplayRankingEntry, ReplayRecord } from '../core';
import { LocaleCode, MessageKey, translate } from '../i18n';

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

/** Public app address appended to copied result summaries (no scheme, so it stays short). */
export const SHARE_APP_URL = 'metro-marble.vercel.app';

/** Plain-text result summary for clipboard sharing (medal emoji are kept: this is text, not UI). */
/**
 * A ranking entry's HQ in the reader's language: localized from the station id when the record has
 * one and a `stationLabel` is given, otherwise the name stored in the record (ISS-051).
 */
export function rankingHqLabel(
  entry: ReplayRankingEntry,
  stationLabel?: (stationId: string) => string
): string | null {
  if (entry.hqStationId && stationLabel) return stationLabel(entry.hqStationId);
  return entry.hq;
}

export function formatShareableSummary(
  record: ReplayRecord,
  mapName: string,
  currencyUnit: string,
  locale: LocaleCode,
  stationLabel?: (stationId: string) => string,
  highlightLine?: string
): string {
  const medals = ['🥇', '🥈', '🥉'];
  const lines = [
    `🚇 ${translate(locale, 'share.summaryHeader', { map: mapName, rounds: record.rules.maxRounds })}`,
    translate(locale, 'share.summaryMeta', { seed: record.seed, moves: record.actions.length }),
    '',
    ...record.ranking.map((r, idx) => {
      const extra =
        (r.hq ? translate(locale, 'share.summaryHq', { hq: rankingHqLabel(r, stationLabel) ?? r.hq }) : '') +
        (r.bankrupt ? ` · ${translate(locale, 'hud.bankrupt')}` : '');
      const row = translate(locale, 'share.summaryRow', {
        name: r.name,
        worth: r.worth.toLocaleString(),
        cash: r.cash.toLocaleString(),
        unit: currencyUnit,
        owned: r.ownedCount,
        extra,
      });
      return `${medals[idx] ?? translate(locale, 'gameover.rankN', { rank: r.rank })} ${row}`;
    }),
    ...(highlightLine ? [`✨ ${highlightLine}`] : []),
    translate(locale, 'share.summaryPlayAgain', { url: SHARE_APP_URL }),
  ];
  return lines.join('\n');
}

/** i18n key of a daily challenge rule variant's name */
export function dailyVariantLabelKey(variant: DailyRuleVariant): MessageKey {
  if (variant === 'hyper') return 'lobby.preset.hyper';
  if (variant === 'speedTrade') return 'daily.variant.speedTrade';
  return 'lobby.preset.speed';
}

/** Link that opens a date's daily challenge (no `lang`, so each recipient keeps their language) */
export function dailyChallengeUrl(date: string): string {
  return `${SHARE_APP_URL}/?daily=${date}`;
}

/**
 * Plain-text daily challenge result (P-004): date, city and rules, the player's rank and net worth,
 * the streak, and a link to the same game. `playerIndex` is the player's seat (always 0 today).
 */
export function formatDailyShareSummary(
  record: ReplayRecord,
  params: {
    mapName: string;
    currencyUnit: string;
    /** Formats a net worth with its currency, like the result screen; defaults to `1,234` + unit */
    formatWorth?: (amount: number) => string;
    locale: LocaleCode;
    /** Localizes a station id (HQ names in the non-daily fallback summary) */
    stationLabel?: (stationId: string) => string;
    streak: number;
    appVersion: string;
    playerIndex?: number;
    highlightLine?: string;
  }
): string {
  const { mapName, currencyUnit, locale, streak, appVersion, playerIndex = 0, highlightLine } = params;
  const formatWorth = params.formatWorth ?? ((n: number) => `${n.toLocaleString()}${currencyUnit}`);
  const daily = record.daily;
  if (!daily) {
    return formatShareableSummary(record, mapName, currencyUnit, locale, params.stationLabel, highlightLine);
  }
  const medals = ['🥇', '🥈', '🥉'];
  const me = record.ranking.find((r) => r.playerIndex === playerIndex) ?? record.ranking[0];
  const lines = [
    `🚇 ${translate(locale, 'share.dailyHeader', { date: daily.date })}`,
    translate(locale, 'share.dailyMeta', {
      map: mapName,
      rules: translate(locale, dailyVariantLabelKey(daily.variant)),
      rounds: record.rules.maxRounds,
    }),
  ];
  if (me) {
    lines.push(
      `${medals[me.rank - 1] ?? '🚉'} ${translate(locale, 'share.dailyResult', {
        rank: me.rank,
        players: record.players.length || record.ranking.length,
        worth: formatWorth(me.worth),
        unit: '',
      })}${me.bankrupt ? ` · ${translate(locale, 'hud.bankrupt')}` : ''}`
    );
  }
  if (highlightLine) lines.push(`✨ ${highlightLine}`);
  if (daily.practice) lines.push(translate(locale, 'share.dailyPractice'));
  else if (streak > 1) lines.push(translate(locale, 'share.dailyStreak', { days: streak }));
  lines.push(translate(locale, 'share.dailyPlayLink', { url: dailyChallengeUrl(daily.date) }));
  lines.push(`v${appVersion}`);
  return lines.join('\n');
}

export function parseReplayJson(raw: string): ReplayRecord {
  const parsed = JSON.parse(raw) as Partial<ReplayRecord>;
  if (parsed.format !== 'metro-marble-replay/v1' || !Array.isArray(parsed.actions) || !parsed.mapId) {
    // The UI shows the localized `history.invalidFile` message; this one is for logs/devs.
    throw new Error('Not a valid Metro Marble replay file (metro-marble-replay/v1).');
  }
  return parsed as ReplayRecord;
}
