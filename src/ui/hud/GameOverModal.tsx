import React, { useState } from 'react';
import { CityMapSpec, ReplayRecord } from '../../core';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';
import { downloadReplayJson, formatShareableSummary } from '../../storage/replayStorage';

interface GameOverModalProps {
  map: CityMapSpec;
  replay: ReplayRecord;
  onOpenChart: () => void;
  onStartReplay: (replay: ReplayRecord) => void;
  onBackToLobby: () => void;
  onClose: () => void;
}

const MEDAL_ICONS = ['🥇', '🥈', '🥉', ''];

export const GameOverModal: React.FC<GameOverModalProps> = ({
  map,
  replay,
  onOpenChart,
  onStartReplay,
  onBackToLobby,
  onClose,
}) => {
  const { t, locale, mapName, money, currencyUnit } = useI18n();
  const [copied, setCopied] = useState(false);
  const mName = mapName(map);
  const unit = currencyUnit(map);

  const handleCopy = () => {
    const text = formatShareableSummary(replay, mName, unit, locale);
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
                    hq: entry.hq ?? t('trade.none'),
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

        <div className="result-actions">
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? <><UiIcon name="check" />{t('gameover.copiedSummary')}</> : <><UiIcon name="copy" />{t('gameover.copySummary')}</>}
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
