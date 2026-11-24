import React, { useState } from 'react';
import { CityMapSpec, ReplayRecord } from '../../core';
import { downloadReplayJson, formatShareableSummary } from '../../storage/replayStorage';

interface GameOverModalProps {
  map: CityMapSpec;
  replay: ReplayRecord;
  onOpenChart: () => void;
  onStartReplay: (replay: ReplayRecord) => void;
  onBackToLobby: () => void;
  onClose: () => void;
}

const MEDALS = ['🥇 1위', '🥈 2위', '🥉 3위', '4위'];

export const GameOverModal: React.FC<GameOverModalProps> = ({
  map,
  replay,
  onOpenChart,
  onStartReplay,
  onBackToLobby,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = formatShareableSummary(replay, map.name, map.currencyUnit);
    void navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card result-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>🏆 경기 종료 — 최종 순위</h3>
            <p className="muted">
              {map.name} · {replay.rules.maxRounds}라운드 · 총 {replay.actions.length}수 · 시드 #{replay.seed}
              {' · '}자동 저장 완료 (Local Storage)
            </p>
          </div>
          <button className="btn" onClick={onClose}>
            보드 보기
          </button>
        </div>

        <div className="podium-list">
          {replay.ranking.map((entry, idx) => (
            <div
              key={entry.name + idx}
              className={`podium-row ${idx === 0 ? 'winner' : ''}`}
              style={{ borderLeftColor: entry.color }}
            >
              <div className="podium-rank">{MEDALS[idx] ?? `${entry.rank}위`}</div>
              <div className="podium-main">
                <div className="podium-name" style={{ color: entry.color }}>
                  {entry.name}
                  {entry.bankrupt && <span className="tag-bankrupt">파산</span>}
                </div>
                <div className="muted" style={{ fontSize: 12 }}>
                  본사: {entry.hq ?? '없음'} · 보유 {entry.ownedCount}역 · 현금{' '}
                  {entry.cash.toLocaleString()}
                  {map.currencyUnit}
                </div>
              </div>
              <div className="podium-worth">
                <span className="muted" style={{ fontSize: 11, display: 'block' }}>
                  최종 기업가치
                </span>
                <strong>
                  {entry.worth.toLocaleString()}
                  {map.currencyUnit}
                </strong>
              </div>
            </div>
          ))}
        </div>

        <div className="result-actions">
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? '✅ 결과 요약 복사됨!' : '📋 결과 요약 복사'}
          </button>
          <button className="btn btn-success" onClick={() => downloadReplayJson(replay)}>
            💾 리플레이 저장 (.mmreplay.json)
          </button>
          <button className="btn" onClick={() => onStartReplay(replay)}>
            🎬 3D 리플레이 재생
          </button>
          <button className="btn" onClick={onOpenChart}>
            📈 주가 차트 보기
          </button>
          <button className="btn btn-danger" onClick={onBackToLobby}>
            로비로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
};
