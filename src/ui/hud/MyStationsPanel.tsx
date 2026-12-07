import React, { useMemo } from 'react';
import { CityMapSpec, GameState, PlayerAction } from '../../core';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';

/** Seat badge for hot-seat play ("P2. Name" in the seat colour); long names end in an ellipsis */
export const SeatPill: React.FC<{ index: number; name: string; color: string; className?: string }> = ({
  index,
  name,
  color,
  className,
}) => (
  <span
    className={`seat-pill ${className ?? ''}`}
    style={{ '--seat-color': color } as React.CSSProperties}
    title={`P${index + 1}. ${name}`}
  >
    <span className="seat-dot" aria-hidden="true" />
    <span className="seat-name">
      P{index + 1}. {name}
    </span>
  </span>
);

interface MyStationsPanelProps {
  map: CityMapSpec;
  state: GameState;
  myPlayerIndex: number;
  selectedStationId: string | null;
  legalActions: PlayerAction[];
  onSelectStation: (stationId: string) => void;
  hideHeader?: boolean;
  showOwnerBadge?: boolean;
}

export const MyStationsPanel: React.FC<MyStationsPanelProps> = ({
  map,
  state,
  myPlayerIndex,
  selectedStationId,
  legalActions,
  onSelectStation,
  hideHeader = false,
  showOwnerBadge = false,
}) => {
  const { t, stationName } = useI18n();
  const zoneColorById = useMemo(() => {
    const m: Record<string, string> = {};
    for (const z of map.zones) m[z.id] = z.color;
    return m;
  }, [map.zones]);

  const buildableSet = useMemo(
    () =>
      new Set(
        legalActions
          .filter((a): a is Extract<PlayerAction, { type: 'BUILD_FACILITY' }> => a.type === 'BUILD_FACILITY')
          .map((a) => a.stationId)
      ),
    [legalActions]
  );

  const liquidatableSet = useMemo(
    () =>
      new Set(
        legalActions
          .filter(
            (a): a is Extract<PlayerAction, { type: 'MORTGAGE' | 'SELL_FACILITY' }> =>
              a.type === 'MORTGAGE' || a.type === 'SELL_FACILITY'
          )
          .map((a) => a.stationId)
      ),
    [legalActions]
  );

  const owned = useMemo(() => {
    return Object.values(state.cells)
      .filter((c) => c.ownerIndex === myPlayerIndex)
      .map((c) => ({ cell: c, station: map.stations[c.stationId] }))
      .filter((x) => Boolean(x.station))
      .sort((a, b) => {
        const ga = a.station.deed?.groupId ?? 'ZZ';
        const gb = b.station.deed?.groupId ?? 'ZZ';
        if (ga !== gb) return ga.localeCompare(gb);
        return (a.station.deed?.price ?? 0) - (b.station.deed?.price ?? 0);
      });
  }, [state.cells, myPlayerIndex, map.stations]);

  const me = state.players[myPlayerIndex];
  if (!me) return null;

  return (
    <div className="panel-card my-stations-card" data-tutorial-id="my-stations">
      {!hideHeader && (
        <div className="my-stations-head">
          {/* Hot-seat: whose holdings these are gets its own row so long names never squeeze the title */}
          {showOwnerBadge && <SeatPill index={me.index} name={me.name} color={me.color} />}
          <div className="my-stations-title-row">
            <span className="panel-title">
              {showOwnerBadge
                ? t('hud.seatStations', { count: owned.length })
                : t('hud.myStations', { count: owned.length })}
            </span>
            <div className="my-stations-tags">
            {state.rules.maxBuildsPerTurn > 0 && state.activePlayerIndex === myPlayerIndex && (
              <span
                className="mini-tag builds"
                title={t('hud.buildsLeftHelp', { max: state.rules.maxBuildsPerTurn })}
              >
                {t('hud.buildsLeft', {
                  left: Math.max(0, state.rules.maxBuildsPerTurn - state.buildsUsedThisTurn),
                  max: state.rules.maxBuildsPerTurn,
                })}
              </span>
            )}
            {buildableSet.size > 0 && (
              <span className="mini-tag build" title={t('hud.buildableHelp')}>
                {t('hud.buildable', { count: buildableSet.size })}
              </span>
            )}
            </div>
          </div>
        </div>
      )}
      {owned.length === 0 ? (
        <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
          {t('hud.noStations')}
        </div>
      ) : (
        <div className="my-stations-list">
          {owned.map(({ cell, station }) => {
            const deed = station.deed;
            const dotColor =
              deed?.kind === 'street' && deed.groupId
                ? zoneColorById[deed.groupId]
                : deed?.kind === 'hub'
                ? '#f59e0b'
                : '#06b6d4';
            const canBuild = buildableSet.has(station.id);
            const isDebtLiquid = state.phase === 'DEBT' && liquidatableSet.has(station.id);
            const isSel = selectedStationId === station.id;
            return (
              <button
                key={station.id}
                type="button"
                data-tutorial-id={`my-station-${station.id}`}
                className={`station-chip ${isSel ? 'selected' : ''} ${canBuild ? 'can-build' : ''} ${
                  isDebtLiquid ? 'debt-liquid' : ''
                } ${cell.mortgaged ? 'mortgaged' : ''}`}
                onClick={() => onSelectStation(station.id)}
              >
                <span className="dot" style={{ background: dotColor }} />
                <span className="chip-name">{stationName(map, station.id)}</span>
                {cell.mortgaged ? (
                  <span className="chip-badge mort">{t('trade.mortTag')}</span>
                ) : cell.level > 0 ? (
                  <span className="chip-badge lv">{cell.level === 5 ? <UiIcon name="complex" pos="solo" size="1.1em" /> : `L${cell.level}`}</span>
                ) : null}
                {canBuild && <span className="chip-badge plus">+</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
