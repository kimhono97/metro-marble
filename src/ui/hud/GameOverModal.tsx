import React, { useState } from 'react';
import { CityMapSpec, ReplayRecord } from '../../core';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';
import {
  downloadReplayJson,
  formatDailyShareSummary,
  rankingHqLabel,
  formatShareableSummary,
} from '../../storage/replayStorage';

/** How a finished daily challenge (P-004) was recorded on this device */
export interface DailyOutcome {
  /** Counted as the day's record (false for practice runs of past dates) */
  official: boolean;
  /** First finished game of the day (the official record) */
  first: boolean;
  streak: number;
}

interface GameOverModalProps {
  map: CityMapSpec;
  replay: ReplayRecord;
  dailyOutcome?: DailyOutcome | null;
  onOpenChart: () => void;
  onStartReplay: (replay: ReplayRecord) => void;
  onBackToLobby: () => void;
  onClose: () => void;
}

const MEDAL_ICONS = ['🥇', '🥈', '🥉', ''];

export const GameOverModal: React.FC<GameOverModalProps> = ({
  map,
  replay,
  dailyOutcome,
  onOpenChart,
  onStartReplay,
  onBackToLobby,
  onClose,
}) => {
  const { t, locale, mapName, money, currencyUnit, stationName } = useI18n();
  const stationLabel = (stationId: string) => stationName(map, stationId);
  const [copied, setCopied] = useState(false);
  const mName = mapName(map);
  const unit = currencyUnit(map);

  const handleCopy = () => {
    const text = replay.daily
      ? formatDailyShareSummary(replay, {
          mapName: mName,
          currencyUnit: unit,
          formatWorth: (amount) => money(amount, map),
          locale,
          stationLabel,
          streak: dailyOutcome?.streak ?? 0,
          appVersion: __APP_VERSION__,
        })
      : formatShareableSummary(replay, mName, unit, locale, stationLabel);
    void navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card result-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3><UiIcon name="trophy" />{t('gameover.title')}</h3>
            {replay.daily && (
              <p className="result-daily-title">
                <UiIcon name="daily" />
                {t(replay.daily.practice ? 'daily.resultPracticeTitle' : 'daily.resultTitle', {
                  date: replay.daily.date,
                })}
              </p>
            )}
            <p className="muted">
              {t('gameover.meta', {
                mapName: mName,
                rounds: replay.rules.maxRounds,
                moves: replay.actions.length,
                seed: replay.seed,
              })}
            </p>
          </div>
          <button className="btn" onClick={onClose}>
            {t('gameover.viewBoard')}
          </button>
        </div>

        <div className="podium-list">
          {replay.ranking.map((entry, idx) => (
            <div
              key={entry.name + idx}
              className={`podium-row ${idx === 0 ? 'winner' : ''}`}
              style={{ borderLeftColor: entry.color }}
            >
              <div className="podium-rank">
                {MEDAL_ICONS[idx] ? `${MEDAL_ICONS[idx]} ` : ''}
                {t('gameover.rankN', { rank: entry.rank })}
              </div>
              <div className="podium-main">
                <div className="podium-name" style={{ color: entry.color }}>
                  {entry.name}
                  {entry.bankrupt && <span className="tag-bankrupt">{t('hud.bankrupt')}</span>}
                </div>
                <div className="muted" style={{ fontSize: 12 }}>
                  {t('gameover.hqRow', {
                    hq: rankingHqLabel(entry, stationLabel) ?? t('trade.none'),
                    count: entry.ownedCount,
                    cash: money(entry.cash, map),
                    unit: '',
                  })}
                </div>
              </div>
              <div className="podium-worth">
                <span className="muted" style={{ fontSize: 11, display: 'block' }}>
                  {t('gameover.finalWorth')}
                </span>
                <strong>{money(entry.worth, map)}</strong>
              </div>
            </div>
          ))}
        </div>

        {replay.daily && (
          <p className="result-daily-note">
            {replay.daily.practice || !dailyOutcome?.official
              ? t('daily.practiceNote')
              : dailyOutcome.first
              ? t('daily.officialFirst')
              : t('daily.officialRetry')}
            {dailyOutcome?.official && dailyOutcome.streak > 0 && (
              <span className="result-daily-streak">
                <UiIcon name="streak" />
                {t('daily.streak', { days: dailyOutcome.streak })}
              </span>
            )}
          </p>
        )}

        <div className="result-actions">
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? (
              <><UiIcon name="check" />{t(replay.daily ? 'daily.copiedResult' : 'gameover.copiedSummary')}</>
            ) : (
              <><UiIcon name="copy" />{t(replay.daily ? 'daily.copyResult' : 'gameover.copySummary')}</>
            )}
          </button>
          <button className="btn btn-success" onClick={() => downloadReplayJson(replay)}>
            <UiIcon name="save" />{t('gameover.saveReplay')}
          </button>
          <button className="btn" onClick={() => onStartReplay(replay)}>
            <UiIcon name="replay" />{t('gameover.playReplay')}
          </button>
          <button className="btn" onClick={onOpenChart}>
            <UiIcon name="chart" />{t('gameover.viewChart')}
          </button>
          <button className="btn btn-danger" onClick={onBackToLobby}>
            {t('common.backToLobby')}
          </button>
        </div>
      </div>
    </div>
  );
};
