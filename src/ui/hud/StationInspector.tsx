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
import { UiIcon } from '../icons';
import { lineViewsServing } from '../lineSegments';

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
  const { t, stationName, stationNameWithNative, zoneName, lineName, money } = useI18n();

  if (!stationId) {
    return (
      <div className="panel-card">
        <div className="panel-title">{t('hud.stationDetail')}</div>
        <p className="muted" style={{ margin: '8px 0 0', fontSize: 12 }}>
          {t('inspector.emptyHint')}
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
  const lines = map.lines
    .filter((l) => l.stations.includes(stationId))
    .flatMap((l) => lineViewsServing(l, stationId));

  const chooseHq = legalActions.find((a) => a.type === 'CHOOSE_HQ' && a.stationId === stationId);
  const pubBuy = legalActions.find((a) => a.type === 'PUBLIC_OFFERING_BUY' && a.stationId === stationId);
  const buildAct = legalActions.find((a) => a.type === 'BUILD_FACILITY' && a.stationId === stationId);
  const sellAct = legalActions.find((a) => a.type === 'SELL_FACILITY' && a.stationId === stationId);
  const mortAct = legalActions.find((a) => a.type === 'MORTGAGE' && a.stationId === stationId);
  const redeemAct = legalActions.find((a) => a.type === 'REDEEM' && a.stationId === stationId);

  const streetLabels = [
    t('inspector.rentBase'),
    t('inspector.rentLv', { lv: 1 }),
    t('inspector.rentLv', { lv: 2 }),
    t('inspector.rentLv', { lv: 3 }),
    t('inspector.rentLv', { lv: 4 }),
    t('inspector.rentComplex'),
  ];

  const primaryColor = lines[0]?.color ?? zone?.color ?? '#38bdf8';

  // Every station of this zone, cheapest first, with who owns it
  const zoneMembers = zone
    ? Object.values(map.stations)
        .filter((s) => s.deed?.kind === 'street' && s.deed.groupId === zone.id && state.cells[s.id])
        .sort((a, b) => (a.deed?.price ?? 0) - (b.deed?.price ?? 0))
    : [];

  return (
    <div className="panel-card" data-tutorial-id="station-inspector">
      <div
        className="inspector-signboard"
        data-city={map.id}
        style={{ '--sign-color': primaryColor } as React.CSSProperties}
      >
        <span className="sign-emblem" aria-hidden="true" />
        <span className="sign-name">{stationNameWithNative(map, stationId)}</span>
        <button className="btn-xs" onClick={() => onFocusStation(stationId)}>
          {t('inspector.focus')}
        </button>
      </div>
      <div className="inspector-sub muted" style={{ fontSize: 11, marginTop: 4 }}>
        {zone && <span className="dot" style={{ background: zone.color, display: 'inline-block', marginInlineEnd: 5 }} />}
        {zone
          ? t('inspector.zoneSuffix', { zone: zoneName(zone) })
          : deed.kind === 'hub'
          ? t('inspector.hubDesc')
          : t('inspector.landmarkDesc')}
        {' · '}
        {t('inspector.marketPct', { pct: Math.round(factor * 100) })}
      </div>

      {zone && zoneMembers.length > 1 && (
        <div
          className="zone-members"
          data-tutorial-id="inspector-zone-members"
          style={{ '--zone-color': zone.color } as React.CSSProperties}
        >
          <span className="zone-members-label">{t('inspector.sameZone')}</span>
          <div className="zone-member-list">
            {zoneMembers.map((s) => {
              const memberCell = state.cells[s.id];
              const memberOwner =
                memberCell && memberCell.ownerIndex !== null ? state.players[memberCell.ownerIndex] : null;
              const label = stationName(map, s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  data-tutorial-id={`zone-member-${s.id}`}
                  className={`zone-member ${s.id === stationId ? 'current' : ''}`}
                  onClick={() => onFocusStation(s.id)}
                  title={`${label} · ${memberOwner ? memberOwner.name : t('inspector.unowned')}`}
                  aria-current={s.id === stationId ? 'true' : undefined}
                >
                  <span
                    className={`zone-member-owner ${memberOwner ? '' : 'none'}`}
                    style={memberOwner ? { background: memberOwner.color } : undefined}
                    aria-hidden="true"
                  />
                  <span className="zone-member-name">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="line-badges">
        {lines.map((l) => (
          <span key={`${l.id}:${l.name}`} className="line-badge" style={{ background: l.color }}>
            {lineName(l)}
          </span>
        ))}
      </div>

      <div className="kv-grid">
        <div>
          <span className="muted">{t('inspector.price')}</span>
          <strong>{money(price, map)}</strong>
        </div>
        <div>
          <span className="muted">{t('inspector.owner')}</span>
          <strong style={{ color: owner ? owner.color : '#94a3b8' }}>
            {owner ? owner.name : t('inspector.unowned')}
          </strong>
        </div>
        <div>
          <span className="muted">{t('inspector.levelLabel')}</span>
          <strong>
            {cell.mortgaged
              ? t('inspector.mortgaged')
              : cell.level === 5
              ? <>{t('inspector.complexStar')}<UiIcon name="complex" pos="trail" /></>
              : t('inspector.levelN', { level: cell.level })}
          </strong>
        </div>
        <div>
          <span className="muted">{t('inspector.stopsLabel')}</span>
          <strong>{t('inspector.stopsCount', { count: cell.stops })}</strong>
        </div>
      </div>

      {deed.kind === 'street' && (
        <div className="rent-strip street" data-tutorial-id="inspector-rent-table">
          {streetLabels.map((label, i) => (
            <div key={i} className={`rent-cell ${cell.level === i ? 'active' : ''}`}>
              <span>{label}</span>
              <b>{money(Math.max(1, Math.round(deed.rent[i] * factor)), map)}</b>
            </div>
          ))}
        </div>
      )}

      {deed.kind === 'hub' && (
        <div className="rent-strip hub">
          {[1, 2, 3, 4].map((cnt, i) => (
            <div key={cnt} className="rent-cell">
              <span>{t('inspector.hubCount', { count: cnt })}</span>
              <b>{money(Math.round(deed.rent[i] * factor), map)}</b>
            </div>
          ))}
        </div>
      )}

      {deed.kind === 'landmark' && (
        <div className="muted" style={{ fontSize: 11, marginTop: 6 }}>
          {t('inspector.landmarkRent', { unit: ` × ${money(1, map)}` })}
        </div>
      )}

      <div className="inspector-actions">
        {chooseHq && (
          <button className="btn btn-primary" onClick={() => onAction(chooseHq)}>
            {t('inspector.btnChooseHq', { price: money(state.rules.hqPrice, map), unit: '' })}
          </button>
        )}
        {pubBuy && (
          <button className="btn btn-primary" onClick={() => onAction(pubBuy)}>
            {t('inspector.btnPubBuy', { price: money(price, map), unit: '' })}
          </button>
        )}
        {buildAct && deed.houseCost && (
          <button className="btn btn-success" data-tutorial-id="inspector-build" onClick={() => onAction(buildAct)}>
            {cell.level === 4
              ? t('inspector.btnBuildComplex', { cost: money(deed.houseCost, map), unit: '' })
              : t('inspector.btnBuild', { cost: money(deed.houseCost, map), unit: '' })}
          </button>
        )}
        {sellAct && deed.houseCost && (
          <button className="btn btn-warn" onClick={() => onAction(sellAct)}>
            {t('inspector.btnSell', { refund: money(Math.floor(deed.houseCost / 2), map), unit: '' })}
          </button>
        )}
        {mortAct && (
          <button className="btn btn-warn" data-tutorial-id="inspector-mortgage" onClick={() => onAction(mortAct)}>
            {t('inspector.btnMortgage', { amount: money(getMortgageValue(map, stationId), map), unit: '' })}
          </button>
        )}
        {redeemAct && (
          <button className="btn btn-primary" onClick={() => onAction(redeemAct)}>
            {t('inspector.btnRedeem', { cost: money(getRedeemCost(map, stationId), map), unit: '' })}
          </button>
        )}
      </div>
    </div>
  );
};
