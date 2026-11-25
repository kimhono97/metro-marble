import React from 'react';
import {
  CityMapSpec,
  GameState,
  PlayerAction,
  getCurrentPrice,
  getMarketFactor,
  getMortgageValue,
  getRedeemCost,
} from '../../core';
import { useI18n } from '../../i18n';

interface StationInspectorProps {
  map: CityMapSpec;
  state: GameState;
  stationId: string | null;
  legalActions: PlayerAction[];
  onAction: (action: PlayerAction) => void;
  onFocusStation: (stationId: string) => void;
}

export const StationInspector: React.FC<StationInspectorProps> = ({
  map,
  state,
  stationId,
  legalActions,
  onAction,
  onFocusStation,
}) => {
  const { stationNameWithNative } = useI18n();
  if (!stationId) {
    return (
      <div className="panel-card">
        <div className="panel-title">역 상세 정보</div>
        <p className="muted" style={{ margin: '8px 0 0', fontSize: 12 }}>
          3D 맵 또는 미니맵에서 역을 클릭하면 시세, 사용료 표, 노선, 개발/대출 옵션을 확인할 수 있습니다.
        </p>
      </div>
    );
  }

  const st = map.stations[stationId];
  const cell = state.cells[stationId];
  if (!st || !cell || !st.deed) return null;

  const deed = st.deed;
  const owner = cell.ownerIndex !== null ? state.players[cell.ownerIndex] : null;
  const zone = deed.groupId ? map.zones.find((z) => z.id === deed.groupId) : null;
  const factor = getMarketFactor(state, stationId);
  const price = getCurrentPrice(state, map, stationId);
  const lines = map.lines.filter((l) => l.stations.includes(stationId));

  const chooseHq = legalActions.find((a) => a.type === 'CHOOSE_HQ' && a.stationId === stationId);
  const pubBuy = legalActions.find((a) => a.type === 'PUBLIC_OFFERING_BUY' && a.stationId === stationId);
  const buildAct = legalActions.find((a) => a.type === 'BUILD_FACILITY' && a.stationId === stationId);
  const sellAct = legalActions.find((a) => a.type === 'SELL_FACILITY' && a.stationId === stationId);
  const mortAct = legalActions.find((a) => a.type === 'MORTGAGE' && a.stationId === stationId);
  const redeemAct = legalActions.find((a) => a.type === 'REDEEM' && a.stationId === stationId);

  return (
    <div className="panel-card">
      <div className="inspector-head">
        <div>
          <div className="panel-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {zone && <span className="dot" style={{ background: zone.color }} />}
            <span>{stationNameWithNative(map, stationId)}</span>
          </div>
          <div className="muted" style={{ fontSize: 11 }}>
            {zone ? `${zone.name} 권역` : deed.kind === 'hub' ? '환승 허브 (보유 수 비례)' : '명소 (주사위 × 단가)'}
            {' · '}
            시세 {Math.round(factor * 100)}%
          </div>
        </div>
        <button className="btn-xs" onClick={() => onFocusStation(stationId)}>
          포커스
        </button>
      </div>

      <div className="line-badges">
        {lines.map((l) => (
          <span key={l.id} className="line-badge" style={{ background: l.color }}>
            {l.name}
          </span>
        ))}
      </div>

      <div className="kv-grid">
        <div>
          <span className="muted">현재 운영권</span>
          <strong>
            {price}
            {map.currencyUnit}
          </strong>
        </div>
        <div>
          <span className="muted">운영사</span>
          <strong style={{ color: owner ? owner.color : '#94a3b8' }}>
            {owner ? owner.name : '미분양'}
          </strong>
        </div>
        <div>
          <span className="muted">시설 단계</span>
          <strong>
            {cell.mortgaged ? '담보 대출 중' : cell.level === 5 ? '복합역사 ★' : `${cell.level}단계`}
          </strong>
        </div>
        <div>
          <span className="muted">누적 정차</span>
          <strong>{cell.stops}회</strong>
        </div>
      </div>

      {deed.kind === 'street' && (
        <div className="rent-strip">
          {['기본', '1단', '2단', '3단', '4단', '복합'].map((label, i) => (
            <div key={label} className={`rent-cell ${cell.level === i ? 'active' : ''}`}>
              <span>{label}</span>
              <b>{Math.max(1, Math.round(deed.rent[i] * factor))}</b>
            </div>
          ))}
        </div>
      )}

      {deed.kind === 'hub' && (
        <div className="rent-strip">
          {['1개', '2개', '3개', '4개'].map((label, i) => (
            <div key={label} className="rent-cell">
              <span>{label}</span>
              <b>{Math.round(deed.rent[i] * factor)}</b>
            </div>
          ))}
        </div>
      )}

      {deed.kind === 'landmark' && (
        <div className="muted" style={{ fontSize: 11, marginTop: 6 }}>
          사용료: 1곳 보유 시 주사위×4억, 2곳 보유 시 주사위×10억 (시세 반영)
        </div>
      )}

      <div className="inspector-actions">
        {chooseHq && (
          <button className="btn btn-primary" onClick={() => onAction(chooseHq)}>
            본사로 선택 ({state.rules.hqPrice}
            {map.currencyUnit})
          </button>
        )}
        {pubBuy && (
          <button className="btn btn-primary" onClick={() => onAction(pubBuy)}>
            공모 인수 ({price}
            {map.currencyUnit})
          </button>
        )}
        {buildAct && deed.houseCost && (
          <button className="btn btn-success" onClick={() => onAction(buildAct)}>
            {cell.level === 4 ? '복합역사 건설' : '시설 개발'} ({deed.houseCost}
            {map.currencyUnit})
          </button>
        )}
        {sellAct && deed.houseCost && (
          <button className="btn btn-warn" onClick={() => onAction(sellAct)}>
            시설 매각 (+{Math.floor(deed.houseCost / 2)}
            {map.currencyUnit})
          </button>
        )}
        {mortAct && (
          <button className="btn btn-warn" onClick={() => onAction(mortAct)}>
            담보 대출 (+{getMortgageValue(map, stationId)}
            {map.currencyUnit})
          </button>
        )}
        {redeemAct && (
          <button className="btn btn-primary" onClick={() => onAction(redeemAct)}>
            담보 해제 (-{getRedeemCost(map, stationId)}
            {map.currencyUnit})
          </button>
        )}
      </div>
    </div>
  );
};
