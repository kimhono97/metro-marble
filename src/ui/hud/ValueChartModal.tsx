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
  const maxRound = Math.max(5, state.round);

  const W = 720;
  const H = 220;
  const padL = 54;
  const padR = 16;
  const padT = 16;
  const padB = 26;

  const sx = (r: number) => padL + ((r - 1) / Math.max(1, maxRound - 1)) * (W - padL - padR);
  const sy = (v: number) => H - padB - ((v - minVal) / Math.max(1, maxVal - minVal)) * (H - padT - padB);

  const selectedHist = state.valueHistory[selectedIdx] ?? [];
  const selLows = selectedHist.map((d) => d.low);
  const selHighs = selectedHist.map((d) => d.high);
  const sMin = Math.max(0, Math.min(...selLows, 1200) - 80);
  const sMax = Math.max(...selHighs, 1700) + 80;
  const sySel = (v: number) => H - padB - ((v - sMin) / Math.max(1, sMax - sMin)) * (H - padT - padB);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>운영사 기업 가치 추이 (라운드별)</h3>
            <p className="muted">전체 비교 추이 &amp; 선택한 회사의 라운드별 봉차트(시가·고가·저가·종가)</p>
          </div>
          <button className="btn" onClick={onClose}>
            닫기
          </button>
        </div>

        {/* Multi-company line comparison */}
        <div className="chart-box">
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 210 }}>
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const v = Math.round(minVal + (maxVal - minVal) * t);
              const y = sy(v);
              return (
                <g key={t}>
                  <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={10} fill="#94a3b8">
                    {v}
                    {map.currencyUnit}
                  </text>
                </g>
              );
            })}
            {state.players.map((p) => {
              const hist = state.valueHistory[p.index] ?? [];
              if (hist.length === 0) return null;
              const d = hist.map((r, i) => `${i === 0 ? 'M' : 'L'} ${sx(r.round)} ${sy(r.close)}`).join(' ');
              return (
                <path
                  key={p.id}
                  d={d}
                  fill="none"
                  stroke={p.color}
                  strokeWidth={selectedIdx === p.index ? 3 : 2}
                  opacity={selectedIdx === p.index ? 1 : 0.75}
                />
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

        <div className="chart-box">
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200 }}>
            {[0, 0.5, 1].map((t) => {
              const v = Math.round(sMin + (sMax - sMin) * t);
              const y = sySel(v);
              return (
                <g key={t}>
                  <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={10} fill="#94a3b8">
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
              const bodyH = Math.max(3, yBot - yTop);
              return (
                <g key={bar.round}>
                  <line x1={x} y1={sySel(bar.high)} x2={x} y2={sySel(bar.low)} stroke={color} strokeWidth={1.6} />
                  <rect x={x - 6} y={yTop} width={12} height={bodyH} fill={color} rx={1.5} />
                  <text x={x} y={H - 8} textAnchor="middle" fontSize={9} fill="#64748b">
                    R{bar.round}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
