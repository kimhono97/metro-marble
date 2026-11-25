import React, { useMemo, useState } from 'react';
import {
  CityMapSpec,
  GameState,
  PlayerAction,
  TradeOffer,
  getCurrentPrice,
  getMortgageValue,
  getTradeTargets,
  getTradeableStations,
  isValidTradeProposal,
} from '../../core';

interface TradeProposeModalProps {
  map: CityMapSpec;
  state: GameState;
  proposerIndex: number;
  onSubmit: (action: Extract<PlayerAction, { type: 'PROPOSE_TRADE' }>) => void;
  onClose: () => void;
}

export const TradeProposeModal: React.FC<TradeProposeModalProps> = ({
  map,
  state,
  proposerIndex,
  onSubmit,
  onClose,
}) => {
  const targets = useMemo(
    () => getTradeTargets(state, map, proposerIndex),
    [state, map, proposerIndex]
  );
  const [targetIndex, setTargetIndex] = useState<number>(targets[0] ?? -1);
  const [offerStations, setOfferStations] = useState<string[]>([]);
  const [requestStations, setRequestStations] = useState<string[]>([]);
  const [offerCash, setOfferCash] = useState<number>(0);
  const [requestCash, setRequestCash] = useState<number>(0);

  const proposer = state.players[proposerIndex];
  const target = targetIndex >= 0 ? state.players[targetIndex] : null;

  const myStations = useMemo(
    () => getTradeableStations(state, map, proposerIndex),
    [state, map, proposerIndex]
  );
  const targetStations = useMemo(
    () => (targetIndex >= 0 ? getTradeableStations(state, map, targetIndex) : []),
    [state, map, targetIndex]
  );

  const toggleStation = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleSelectTarget = (idx: number) => {
    setTargetIndex(idx);
    setRequestStations([]);
    setRequestCash(0);
  };

  const stationValue = (id: string) => {
    const cell = state.cells[id];
    if (!cell) return 0;
    return cell.mortgaged ? getMortgageValue(map, id) : getCurrentPrice(state, map, id);
  };

  const offerTotal =
    offerCash + offerStations.reduce((acc, id) => acc + stationValue(id), 0);
  const requestTotal =
    requestCash + requestStations.reduce((acc, id) => acc + stationValue(id), 0);

  const proposal = {
    targetIndex,
    offerStations,
    offerCash,
    requestStations,
    requestCash,
  };
  const canSubmit = target !== null && isValidTradeProposal(state, map, proposerIndex, proposal);

  const getZoneColor = (stationId: string) => {
    const gid = map.stations[stationId]?.deed?.groupId;
    if (!gid) return '#94a3b8';
    return map.zones.find((z) => z.id === gid)?.color ?? '#94a3b8';
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card trade-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>🤝 역 거래 협상</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
              건물이 없는 역과 현금을 조합해 상대 운영사에게 1:1 거래를 제안합니다. (턴당 상대별 1회)
            </p>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            닫기
          </button>
        </div>

        {/* Target selector */}
        <div className="trade-target-bar">
          <span className="muted" style={{ fontSize: 12, fontWeight: 700 }}>
            거래 상대:
          </span>
          {targets.map((idx) => {
            const p = state.players[idx];
            const stCount = getTradeableStations(state, map, idx).length;
            return (
              <button
                key={p.id}
                type="button"
                className={`trade-target-chip ${targetIndex === idx ? 'active' : ''}`}
                style={{ borderColor: targetIndex === idx ? p.color : undefined }}
                onClick={() => handleSelectTarget(idx)}
              >
                <span className="dot" style={{ background: p.color }} />
                <strong>{p.name}</strong>
                <span className="muted" style={{ fontSize: 11 }}>
                  {p.cash.toLocaleString()}
                  {map.currencyUnit} · 역 {stCount}
                </span>
              </button>
            );
          })}
        </div>

        {target && (
          <div className="trade-columns">
            {/* Left: My Offer */}
            <div className="trade-col">
              <div className="trade-col-head" style={{ borderLeftColor: proposer.color }}>
                <strong>내가 주는 것 ({proposer.name})</strong>
                <span className="muted" style={{ fontSize: 12 }}>
                  보유 {proposer.cash.toLocaleString()}
                  {map.currencyUnit}
                </span>
              </div>
              <div className="trade-station-list">
                {myStations.length === 0 ? (
                  <div className="muted" style={{ fontSize: 12, padding: 8 }}>
                    거래 가능한 역이 없습니다.
                  </div>
                ) : (
                  myStations.map((id) => {
                    const st = map.stations[id];
                    const cell = state.cells[id];
                    const selected = offerStations.includes(id);
                    const val = stationValue(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        className={`trade-station-item ${selected ? 'selected' : ''}`}
                        onClick={() => toggleStation(offerStations, setOfferStations, id)}
                      >
                        <span className="dot" style={{ background: getZoneColor(id) }} />
                        <span className="trade-st-name">
                          {st.name}
                          {cell.mortgaged && <em className="mort-tag">담보</em>}
                        </span>
                        <span className="muted" style={{ fontSize: 12 }}>
                          {val.toLocaleString()}
                          {map.currencyUnit}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
              <div className="trade-cash-box">
                <label className="trade-cash-label">
                  <span>제시 현금</span>
                  <strong>
                    {offerCash.toLocaleString()}
                    {map.currencyUnit}
                  </strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={proposer.cash}
                  step={10}
                  value={offerCash}
                  onChange={(e) => setOfferCash(Number(e.target.value))}
                />
                <div className="trade-cash-quick">
                  {[50, 100, 200].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      className="btn-xs"
                      onClick={() => setOfferCash((c) => Math.min(proposer.cash, c + amt))}
                    >
                      +{amt}
                    </button>
                  ))}
                  <button type="button" className="btn-xs" onClick={() => setOfferCash(0)}>
                    0
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Request from Target */}
            <div className="trade-col">
              <div className="trade-col-head" style={{ borderLeftColor: target.color }}>
                <strong>상대에게 받을 것 ({target.name})</strong>
                <span className="muted" style={{ fontSize: 12 }}>
                  보유 {target.cash.toLocaleString()}
                  {map.currencyUnit}
                </span>
              </div>
              <div className="trade-station-list">
                {targetStations.length === 0 ? (
                  <div className="muted" style={{ fontSize: 12, padding: 8 }}>
                    거래 가능한 역이 없습니다.
                  </div>
                ) : (
                  targetStations.map((id) => {
                    const st = map.stations[id];
                    const cell = state.cells[id];
                    const selected = requestStations.includes(id);
                    const val = stationValue(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        className={`trade-station-item ${selected ? 'selected' : ''}`}
                        onClick={() => toggleStation(requestStations, setRequestStations, id)}
                      >
                        <span className="dot" style={{ background: getZoneColor(id) }} />
                        <span className="trade-st-name">
                          {st.name}
                          {cell.mortgaged && <em className="mort-tag">담보</em>}
                        </span>
                        <span className="muted" style={{ fontSize: 12 }}>
                          {val.toLocaleString()}
                          {map.currencyUnit}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
              <div className="trade-cash-box">
                <label className="trade-cash-label">
                  <span>요청 현금</span>
                  <strong>
                    {requestCash.toLocaleString()}
                    {map.currencyUnit}
                  </strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={target.cash}
                  step={10}
                  value={requestCash}
                  onChange={(e) => setRequestCash(Number(e.target.value))}
                />
                <div className="trade-cash-quick">
                  {[50, 100, 200].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      className="btn-xs"
                      onClick={() => setRequestCash((c) => Math.min(target.cash, c + amt))}
                    >
                      +{amt}
                    </button>
                  ))}
                  <button type="button" className="btn-xs" onClick={() => setRequestCash(0)}>
                    0
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="trade-summary-footer">
          <div className="trade-val-compare">
            <span>
              내 제시 가치: <b>{offerTotal.toLocaleString()}</b>
              {map.currencyUnit}
            </span>
            <span className="muted">⇄</span>
            <span>
              상대 제시 가치: <b>{requestTotal.toLocaleString()}</b>
              {map.currencyUnit}
            </span>
          </div>
          <div className="trade-footer-btns">
            <button type="button" className="btn" onClick={onClose}>
              취소
            </button>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              disabled={!canSubmit}
              onClick={() => {
                if (!canSubmit) return;
                onSubmit({ type: 'PROPOSE_TRADE', ...proposal });
                onClose();
              }}
            >
              🤝 거래 제안 보내기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TradeResponseModalProps {
  map: CityMapSpec;
  state: GameState;
  offer: TradeOffer;
  onAccept: () => void;
  onReject: () => void;
}

export const TradeResponseModal: React.FC<TradeResponseModalProps> = ({
  map,
  state,
  offer,
  onAccept,
  onReject,
}) => {
  const proposer = state.players[offer.proposerIndex];
  const target = state.players[offer.targetIndex];

  const stationValue = (id: string) => {
    const cell = state.cells[id];
    if (!cell) return 0;
    return cell.mortgaged ? getMortgageValue(map, id) : getCurrentPrice(state, map, id);
  };

  const getZoneColor = (stationId: string) => {
    const gid = map.stations[stationId]?.deed?.groupId;
    if (!gid) return '#94a3b8';
    return map.zones.find((z) => z.id === gid)?.color ?? '#94a3b8';
  };

  const receiveVal =
    offer.offerCash + offer.offerStations.reduce((s, id) => s + stationValue(id), 0);
  const giveVal =
    offer.requestCash + offer.requestStations.reduce((s, id) => s + stationValue(id), 0);

  return (
    <div className="modal-backdrop">
      <div className="modal-card trade-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>
              🤝 <span style={{ color: proposer.color }}>{proposer.name}</span>의 거래 제안
            </h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
              {target.name}님에게 아래 조건으로 역 거래를 제안했습니다.
            </p>
          </div>
        </div>

        <div className="trade-columns">
          <div className="trade-col">
            <div className="trade-col-head" style={{ borderLeftColor: proposer.color }}>
              <strong>내가 받는 것 (from {proposer.name})</strong>
              <span className="muted" style={{ fontSize: 12 }}>
                약 {receiveVal.toLocaleString()}
                {map.currencyUnit}
              </span>
            </div>
            <div className="trade-offer-items">
              {offer.offerStations.map((id) => (
                <div key={id} className="trade-station-item selected">
                  <span className="dot" style={{ background: getZoneColor(id) }} />
                  <span className="trade-st-name">
                    {map.stations[id]?.name ?? id}
                    {state.cells[id]?.mortgaged && <em className="mort-tag">담보</em>}
                  </span>
                  <span className="muted" style={{ fontSize: 12 }}>
                    {stationValue(id).toLocaleString()}
                    {map.currencyUnit}
                  </span>
                </div>
              ))}
              {offer.offerCash > 0 && (
                <div className="trade-cash-pill positive">
                  💵 현금 +{offer.offerCash.toLocaleString()}
                  {map.currencyUnit}
                </div>
              )}
              {offer.offerStations.length === 0 && offer.offerCash === 0 && (
                <div className="muted" style={{ fontSize: 12 }}>
                  없음
                </div>
              )}
            </div>
          </div>

          <div className="trade-col">
            <div className="trade-col-head" style={{ borderLeftColor: target.color }}>
              <strong>내가 주는 것 (to {proposer.name})</strong>
              <span className="muted" style={{ fontSize: 12 }}>
                약 {giveVal.toLocaleString()}
                {map.currencyUnit}
              </span>
            </div>
            <div className="trade-offer-items">
              {offer.requestStations.map((id) => (
                <div key={id} className="trade-station-item selected">
                  <span className="dot" style={{ background: getZoneColor(id) }} />
                  <span className="trade-st-name">
                    {map.stations[id]?.name ?? id}
                    {state.cells[id]?.mortgaged && <em className="mort-tag">담보</em>}
                  </span>
                  <span className="muted" style={{ fontSize: 12 }}>
                    {stationValue(id).toLocaleString()}
                    {map.currencyUnit}
                  </span>
                </div>
              ))}
              {offer.requestCash > 0 && (
                <div className="trade-cash-pill negative">
                  💵 현금 -{offer.requestCash.toLocaleString()}
                  {map.currencyUnit}
                </div>
              )}
              {offer.requestStations.length === 0 && offer.requestCash === 0 && (
                <div className="muted" style={{ fontSize: 12 }}>
                  없음
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="trade-summary-footer">
          <div className="trade-val-compare">
            <span>
              추정 순이익:{' '}
              <b style={{ color: receiveVal - giveVal >= 0 ? '#4ade80' : '#f87171' }}>
                {receiveVal - giveVal >= 0 ? '+' : ''}
                {(receiveVal - giveVal).toLocaleString()}
                {map.currencyUnit}
              </b>
            </span>
          </div>
          <div className="trade-footer-btns">
            <button type="button" className="btn btn-danger btn-lg" onClick={onReject}>
              ❌ 거절
            </button>
            <button type="button" className="btn btn-success btn-lg" onClick={onAccept}>
              ✅ 거래 수락
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
