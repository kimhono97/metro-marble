import React, { useState } from 'react';
import { CityMapSpec, GameState, getPlayerNetWorth } from '../../core';

export const ValueChartModal: React.FC<{
  map: CityMapSpec;
  state: GameState;
  onClose: () => void;
}> = ({ map, state, onClose }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const allVals = state.valueHistory.flatMap((h) => h.flatMap((r) => [r.low, r.high]));
  const minVal = Math.max(0, Math.min(...allVals, 1000) - 100);
  const maxVal = Math.max(...allVals, 1800) + 100;
  const maxRound = Math.max(2, state.round);

  const W = 680;
  const H = 228;
  const padL = 62;
  const padR = 20;
  const padT = 16;
  const padB = 30;

  const sx = (r: number) =>
    maxRound <= 1
      ? padL + (W - padL - padR) / 2
      : padL + ((r - 1) / (maxRound - 1)) * (W - padL - padR);
  const sy = (v: number) => H - padB - ((v - minVal) / Math.max(1, maxVal - minVal)) * (H - padT - padB);

  const selectedHist = state.valueHistory[selectedIdx] ?? [];
  const selLows = selectedHist.map((d) => d.low);
  const selHighs = selectedHist.map((d) => d.high);
  const sMin = Math.max(0, Math.min(...selLows, 1200) - 80);
  const sMax = Math.max(...selHighs, 1700) + 80;
  const sySel = (v: number) => H - padB - ((v - sMin) / Math.max(1, sMax - sMin)) * (H - padT - padB);

  // Clean X-axis round ticks (at most ~10 ticks so they stay readable)
  const tickStep = Math.max(1, Math.ceil(maxRound / 10));
  const roundTicks: number[] = [];
  for (let r = 1; r <= maxRound; r += tickStep) roundTicks.push(r);
  if (roundTicks[roundTicks.length - 1] !== maxRound) roundTicks.push(maxRound);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>운영사 기업 가치 추이 (라운드별)</h3>
            <p className="muted" style={{ wordBreak: 'keep-all' }}>
              전체 비교 추이 &amp; 선택한 회사의 라운드별 봉차트 (시가·고가·저가·종가)
            </p>
          </div>
          <button className="btn" onClick={onClose}>
            닫기
          </button>
        </div>

        {/* Legend for top comparison chart */}
        <div className="chart-legend">
          {state.players.map((p) => (
            <span key={p.id} className="legend-item">
              <span className="legend-line" style={{ background: p.color }} />
              {p.name}
            </span>
          ))}
        </div>

        {/* Multi-company line comparison (horizontally scrollable on narrow mobile) */}
        <div className="chart-box chart-scroll">
          <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" style={{ height: 215 }}>
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const v = Math.round(minVal + (maxVal - minVal) * t);
              const y = sy(v);
              return (
                <g key={t}>
                  <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={12} fill="#cbd5e1">
                    {v}
                    {map.currencyUnit}
                  </text>
                </g>
              );
            })}
            {roundTicks.map((r) => (
              <text key={`tx-${r}`} x={sx(r)} y={H - 8} textAnchor="middle" fontSize={11} fill="#94a3b8">
                R{r}
              </text>
            ))}
            {state.players.map((p) => {
              const hist = state.valueHistory[p.index] ?? [];
              if (hist.length === 0) return null;
              const d = hist.map((r, i) => `${i === 0 ? 'M' : 'L'} ${sx(r.round)} ${sy(r.close)}`).join(' ');
              const last = hist[hist.length - 1];
              return (
                <g key={p.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={p.color}
                    strokeWidth={selectedIdx === p.index ? 3.2 : 2.2}
                    opacity={selectedIdx === p.index ? 1 : 0.78}
                  />
                  <circle cx={sx(last.round)} cy={sy(last.close)} r={4} fill={p.color} />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Company tabs + OHLC candlestick chart */}
        <div className="tab-row">
          {state.players.map((p) => {
            const worth = getPlayerNetWorth(state, map, p.index);
            return (
              <button
                key={p.id}
                className={`tab-btn ${selectedIdx === p.index ? 'active' : ''}`}
                style={{ borderColor: p.color }}
                onClick={() => setSelectedIdx(p.index)}
              >
                <span className="dot" style={{ background: p.color }} />
                {p.name} ({worth.toLocaleString()}
                {map.currencyUnit})
              </button>
            );
          })}
        </div>

        <div className="chart-box chart-scroll">
          <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" style={{ height: 205 }}>
            {[0, 0.5, 1].map((t) => {
              const v = Math.round(sMin + (sMax - sMin) * t);
              const y = sySel(v);
              return (
                <g key={t}>
                  <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={12} fill="#cbd5e1">
                    {v}
                    {map.currencyUnit}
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
              const bodyH = Math.max(4, yBot - yTop);
              return (
                <g key={bar.round}>
                  <line x1={x} y1={sySel(bar.high)} x2={x} y2={sySel(bar.low)} stroke={color} strokeWidth={2} />
                  <rect x={x - 7} y={yTop} width={14} height={bodyH} fill={color} rx={2} />
                  {roundTicks.includes(bar.round) && (
                    <text x={x} y={H - 8} textAnchor="middle" fontSize={11} fill="#94a3b8">
                      R{bar.round}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
