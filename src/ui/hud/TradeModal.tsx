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
import { useI18n } from '../../i18n';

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
  const { t, stationName, currencyUnit } = useI18n();
  const unit = currencyUnit(map);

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
            <h3>{t('trade.title')}</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
              {t('trade.desc')}
            </p>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            {t('common.close')}
          </button>
        </div>

        <div className="trade-target-bar">
          <span className="muted" style={{ fontSize: 12, fontWeight: 700 }}>
            {t('trade.targetLabel')}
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
                  {unit} · {t('trade.stationsCount', { count: stCount })}
                </span>
              </button>
            );
          })}
        </div>

        {target && (
          <div className="trade-columns">
            <div className="trade-col">
              <div className="trade-col-head" style={{ borderLeftColor: proposer.color }}>
                <strong>{t('trade.myGive', { name: proposer.name })}</strong>
                <span className="muted" style={{ fontSize: 12 }}>
                  {t('trade.holding', { amount: proposer.cash.toLocaleString(), unit })}
                </span>
              </div>
              <div className="trade-station-list">
                {myStations.length === 0 ? (
                  <div className="muted" style={{ fontSize: 12, padding: 8 }}>
                    {t('trade.noTradeable')}
                  </div>
                ) : (
                  myStations.map((id) => {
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
                          {stationName(map, id)}
                          {cell.mortgaged && <em className="mort-tag">{t('trade.mortTag')}</em>}
                        </span>
                        <span className="muted" style={{ fontSize: 12 }}>
                          {val.toLocaleString()}
                          {unit}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
              <div className="trade-cash-box">
                <label className="trade-cash-label">
                  <span>{t('trade.offerCash')}</span>
                  <strong>
                    {offerCash.toLocaleString()}
                    {unit}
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

            <div className="trade-col">
              <div className="trade-col-head" style={{ borderLeftColor: target.color }}>
                <strong>{t('trade.targetGive', { name: target.name })}</strong>
                <span className="muted" style={{ fontSize: 12 }}>
                  {t('trade.holding', { amount: target.cash.toLocaleString(), unit })}
                </span>
              </div>
              <div className="trade-station-list">
                {targetStations.length === 0 ? (
                  <div className="muted" style={{ fontSize: 12, padding: 8 }}>
                    {t('trade.noTradeable')}
                  </div>
                ) : (
                  targetStations.map((id) => {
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
                          {stationName(map, id)}
                          {cell.mortgaged && <em className="mort-tag">{t('trade.mortTag')}</em>}
                        </span>
                        <span className="muted" style={{ fontSize: 12 }}>
                          {val.toLocaleString()}
                          {unit}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
              <div className="trade-cash-box">
                <label className="trade-cash-label">
                  <span>{t('trade.requestCash')}</span>
                  <strong>
                    {requestCash.toLocaleString()}
                    {unit}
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
              {t('trade.myVal')} <b>{offerTotal.toLocaleString()}</b>
              {unit}
            </span>
            <span className="muted">⇄</span>
            <span>
              {t('trade.targetVal')} <b>{requestTotal.toLocaleString()}</b>
              {unit}
            </span>
          </div>
          <div className="trade-footer-btns">
            <button type="button" className="btn" onClick={onClose}>
              {t('common.cancel')}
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
              {t('trade.sendProposal')}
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
  const { t, stationName, currencyUnit } = useI18n();
  const unit = currencyUnit(map);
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
            <h3>{t('trade.incomingTitle', { proposer: proposer.name })}</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
              {t('trade.incomingDesc', { target: target.name })}
            </p>
          </div>
        </div>

        <div className="trade-columns">
          <div className="trade-col">
            <div className="trade-col-head" style={{ borderLeftColor: proposer.color }}>
              <strong>{t('trade.iReceive', { name: proposer.name })}</strong>
              <span className="muted" style={{ fontSize: 12 }}>
                {t('trade.approxVal', { amount: receiveVal.toLocaleString(), unit })}
              </span>
            </div>
            <div className="trade-offer-items">
              {offer.offerStations.map((id) => (
                <div key={id} className="trade-station-item selected">
                  <span className="dot" style={{ background: getZoneColor(id) }} />
                  <span className="trade-st-name">
                    {stationName(map, id)}
                    {state.cells[id]?.mortgaged && <em className="mort-tag">{t('trade.mortTag')}</em>}
                  </span>
                  <span className="muted" style={{ fontSize: 12 }}>
                    {stationValue(id).toLocaleString()}
                    {unit}
                  </span>
                </div>
              ))}
              {offer.offerCash > 0 && (
                <div className="trade-cash-pill positive">
                  {t('trade.cashPlus', { amount: offer.offerCash.toLocaleString(), unit })}
                </div>
              )}
              {offer.offerStations.length === 0 && offer.offerCash === 0 && (
                <div className="muted" style={{ fontSize: 12 }}>
                  {t('trade.none')}
                </div>
              )}
            </div>
          </div>

          <div className="trade-col">
            <div className="trade-col-head" style={{ borderLeftColor: target.color }}>
              <strong>{t('trade.iGive', { name: proposer.name })}</strong>
              <span className="muted" style={{ fontSize: 12 }}>
                {t('trade.approxVal', { amount: giveVal.toLocaleString(), unit })}
              </span>
            </div>
            <div className="trade-offer-items">
              {offer.requestStations.map((id) => (
                <div key={id} className="trade-station-item selected">
                  <span className="dot" style={{ background: getZoneColor(id) }} />
                  <span className="trade-st-name">
                    {stationName(map, id)}
                    {state.cells[id]?.mortgaged && <em className="mort-tag">{t('trade.mortTag')}</em>}
                  </span>
                  <span className="muted" style={{ fontSize: 12 }}>
                    {stationValue(id).toLocaleString()}
                    {unit}
                  </span>
                </div>
              ))}
              {offer.requestCash > 0 && (
                <div className="trade-cash-pill negative">
                  {t('trade.cashMinus', { amount: offer.requestCash.toLocaleString(), unit })}
                </div>
              )}
              {offer.requestStations.length === 0 && offer.requestCash === 0 && (
                <div className="muted" style={{ fontSize: 12 }}>
                  {t('trade.none')}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="trade-summary-footer">
          <div className="trade-val-compare">
            <span>
              {t('trade.estNet')}{' '}
              <b style={{ color: receiveVal - giveVal >= 0 ? '#4ade80' : '#f87171' }}>
                {receiveVal - giveVal >= 0 ? '+' : ''}
                {(receiveVal - giveVal).toLocaleString()}
                {unit}
              </b>
            </span>
          </div>
          <div className="trade-footer-btns">
            <button type="button" className="btn btn-danger btn-lg" onClick={onReject}>
              {t('dock.tradeReject')}
            </button>
            <button type="button" className="btn btn-success btn-lg" onClick={onAccept}>
              {t('dock.tradeAccept')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
