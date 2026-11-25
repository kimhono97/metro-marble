import React, { useState } from 'react';
import { CityMapSpec, GameState, getPlayerNetWorth } from '../../core';
import { useI18n } from '../../i18n';

type ChartViewMode = 'compare' | 'candle';

export const ValueChartModal: React.FC<{
  map: CityMapSpec;
  state: GameState;
  onClose: () => void;
}> = ({ map, state, onClose }) => {
  const { t, currencyUnit } = useI18n();
  const unit = currencyUnit(map);
  const [viewMode, setViewMode] = useState<ChartViewMode>('compare');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const allVals = state.valueHistory.flatMap((h) => h.flatMap((r) => [r.low, r.high]));
  const minVal = Math.max(0, Math.min(...allVals, 1000) - 100);
  const maxVal = Math.max(...allVals, 1800) + 100;

  const observedRounds = state.valueHistory.flatMap((h) => h.map((r) => r.round));
  const maxRound = Math.max(1, state.round, ...observedRounds);

  const W = 700;
  const H = 340;
  const padL = 64;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = W - padL - padR;

  // When there are few rounds, cluster them cleanly around the horizontal center
  const MAX_ROUND_STEP = 68;
  const stepPx = maxRound <= 1 ? 0 : Math.min(MAX_ROUND_STEP, plotW / (maxRound - 1));
  const usedW = (maxRound - 1) * stepPx;
  const startX = padL + (plotW - usedW) / 2;

  const sx = (r: number) => (maxRound <= 1 ? startX : startX + (r - 1) * stepPx);
  const sy = (v: number) =>
    H - padB - ((v - minVal) / Math.max(1, maxVal - minVal)) * (H - padT - padB);

  const selectedHist = state.valueHistory[selectedIdx] ?? [];
  const selLows = selectedHist.map((d) => d.low);
  const selHighs = selectedHist.map((d) => d.high);
  const sMin = Math.max(0, Math.min(...selLows, 1200) - 80);
  const sMax = Math.max(...selHighs, 1700) + 80;
  const sySel = (v: number) =>
    H - padB - ((v - sMin) / Math.max(1, sMax - sMin)) * (H - padT - padB);

  // Clean X-axis round ticks (at most ~12 ticks so they stay readable)
  const tickStep = Math.max(1, Math.ceil(maxRound / 12));
  const roundTicks: number[] = [];
  for (let r = 1; r <= maxRound; r += tickStep) roundTicks.push(r);
  if (roundTicks[roundTicks.length - 1] !== maxRound) roundTicks.push(maxRound);

  const candleWidth = Math.min(34, Math.max(8, (stepPx || MAX_ROUND_STEP) * 0.48));
  const latestBar = selectedHist[selectedHist.length - 1];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide chart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{t('chart.title', { round: maxRound })}</h3>
            <p className="muted" style={{ wordBreak: 'keep-all', margin: '4px 0 0', fontSize: 13 }}>
              {viewMode === 'compare' ? t('chart.descCompare') : t('chart.descCandle')}
            </p>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            {t('common.close')}
          </button>
        </div>

        {/* Primary View Mode Tabs */}
        <div className="chart-mode-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'compare'}
            className={`chart-mode-tab ${viewMode === 'compare' ? 'active' : ''}`}
            onClick={() => setViewMode('compare')}
          >
            {t('chart.tabCompare')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'candle'}
            className={`chart-mode-tab ${viewMode === 'candle' ? 'active' : ''}`}
            onClick={() => setViewMode('candle')}
          >
            {t('chart.tabCandle')}
          </button>
        </div>

        {viewMode === 'compare' ? (
          <>
            {/* Interactive legend / highlight selector */}
            <div className="tab-row">
              {state.players.map((p) => {
                const worth = getPlayerNetWorth(state, map, p.index);
                return (
                  <button
                    type="button"
                    key={p.id}
                    className={`tab-btn ${selectedIdx === p.index ? 'active' : ''}`}
                    style={{ borderColor: p.color }}
                    onClick={() => setSelectedIdx(p.index)}
                  >
                    <span className="dot" style={{ background: p.color }} />
                    {p.name} ({worth.toLocaleString()}
                    {unit})
                  </button>
                );
              })}
            </div>

            <div className="chart-box chart-scroll">
              <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" style={{ height: 340 }}>
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const v = Math.round(minVal + (maxVal - minVal) * t);
                  const y = sy(v);
                  return (
                    <g key={t}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={W - padR}
                        y2={y}
                        stroke="#1e293b"
                        strokeDasharray="3 3"
                      />
                      <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={12} fill="#cbd5e1">
                        {v.toLocaleString()}
                        {unit}
                      </text>
                    </g>
                  );
                })}
                {roundTicks.map((r) => (
                  <g key={`tx-${r}`}>
                    <line
                      x1={sx(r)}
                      y1={padT}
                      x2={sx(r)}
                      y2={H - padB}
                      stroke="rgba(148, 163, 184, 0.1)"
                    />
                    <text x={sx(r)} y={H - 10} textAnchor="middle" fontSize={11.5} fill="#94a3b8">
                      R{r}
                    </text>
                  </g>
                ))}
                {state.players.map((p) => {
                  const hist = state.valueHistory[p.index] ?? [];
                  if (hist.length === 0) return null;
                  const d = hist
                    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${sx(r.round)} ${sy(r.close)}`)
                    .join(' ');
                  const isSel = selectedIdx === p.index;
                  return (
                    <g key={p.id}>
                      {hist.length > 1 && (
                        <path
                          d={d}
                          fill="none"
                          stroke={p.color}
                          strokeWidth={isSel ? 3.5 : 2.2}
                          opacity={isSel ? 1 : 0.72}
                        />
                      )}
                      {hist.map((pt, idx) => {
                        const isLast = idx === hist.length - 1;
                        if (!isLast && maxRound > 10 && !isSel) return null;
                        return (
                          <circle
                            key={pt.round}
                            cx={sx(pt.round)}
                            cy={sy(pt.close)}
                            r={isLast ? (isSel ? 5.5 : 4.2) : 3}
                            fill={p.color}
                            opacity={isSel ? 1 : 0.8}
                          />
                        );
                      })}
                    </g>
                  );
                })}
              </svg>
            </div>
          </>
        ) : (
          <>
            <div className="tab-row">
              {state.players.map((p) => {
                const worth = getPlayerNetWorth(state, map, p.index);
                return (
                  <button
                    type="button"
                    key={p.id}
                    className={`tab-btn ${selectedIdx === p.index ? 'active' : ''}`}
                    style={{ borderColor: p.color }}
                    onClick={() => setSelectedIdx(p.index)}
                  >
                    <span className="dot" style={{ background: p.color }} />
                    {p.name} ({worth.toLocaleString()}
                    {unit})
                  </button>
                );
              })}
            </div>

            {latestBar && (
              <div className="ohlc-summary-bar">
                <span>R{latestBar.round}</span>
                <span>
                  {t('chart.open')} <b>{latestBar.open.toLocaleString()}</b>
                </span>
                <span style={{ color: '#f87171' }}>
                  {t('chart.high')} <b>{latestBar.high.toLocaleString()}</b>
                </span>
                <span style={{ color: '#60a5fa' }}>
                  {t('chart.low')} <b>{latestBar.low.toLocaleString()}</b>
                </span>
                <span>
                  {t('chart.close')} <b>{latestBar.close.toLocaleString()}</b>
                  {unit}
                </span>
              </div>
            )}

            <div className="chart-box chart-scroll">
              <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" style={{ height: 340 }}>
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const v = Math.round(sMin + (sMax - sMin) * t);
                  const y = sySel(v);
                  return (
                    <g key={t}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={W - padR}
                        y2={y}
                        stroke="#1e293b"
                        strokeDasharray="3 3"
                      />
                      <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={12} fill="#cbd5e1">
                        {v.toLocaleString()}
                        {unit}
                      </text>
                    </g>
                  );
                })}
                {selectedHist.map((bar) => {
                  const x = sx(bar.round);
                  const isUp = bar.close >= bar.open;
                  const color = isUp ? '#ef4444' : '#3b82f6';
                  const yTop = sySel(Math.max(bar.open, bar.close));
                  const yBot = sySel(Math.min(bar.open, bar.close));
                  const bodyH = Math.max(5, yBot - yTop);
                  return (
                    <g key={bar.round}>
                      <line
                        x1={x}
                        y1={sySel(bar.high)}
                        x2={x}
                        y2={sySel(bar.low)}
                        stroke={color}
                        strokeWidth={2.2}
                      />
                      <rect
                        x={x - candleWidth / 2}
                        y={yTop}
                        width={candleWidth}
                        height={bodyH}
                        fill={color}
                        rx={2.5}
                      />
                      {roundTicks.includes(bar.round) && (
                        <text x={x} y={H - 10} textAnchor="middle" fontSize={11.5} fill="#94a3b8">
                          R{bar.round}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
