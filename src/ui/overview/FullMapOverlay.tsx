import React, { useMemo } from 'react';
import { CityMapSpec, GameState, getCurrentPrice, getMarketFactor } from '../../core';

interface MapSvgProps {
  map: CityMapSpec;
  state: GameState;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  compact?: boolean;
}

const StrategicMapSvg: React.FC<MapSvgProps> = ({
  map,
  state,
  selectedStationId,
  highlightStationIds,
  onSelectStation,
  compact = false,
}) => {
  const bounds = useMemo(() => {
    const sts = Object.values(map.stations);
    const xs = sts.map((s) => s.x);
    const zs = sts.map((s) => s.z);
    const pad = 2.6;
    const minX = Math.min(...xs) - pad;
    const maxX = Math.max(...xs) + pad;
    const minZ = Math.min(...zs) - pad;
    const maxZ = Math.max(...zs) + pad;
    return { minX, minZ, width: maxX - minX, height: maxZ - minZ };
  }, [map.stations]);

  const zoneColorById = useMemo(() => {
    const m: Record<string, string> = {};
    for (const z of map.zones) m[z.id] = z.color;
    return m;
  }, [map.zones]);

  const cellStations = useMemo(
    () => Object.values(map.stations).filter((s) => s.isCell),
    [map.stations]
  );

  return (
    <svg
      viewBox={`${bounds.minX} ${bounds.minZ} ${bounds.width} ${bounds.height}`}
      style={{ width: '100%', height: '100%', display: 'block', userSelect: 'none' }}
    >
      {/* Waterways */}
      {map.waterways.map((w) => (
        <polyline
          key={w.id}
          points={w.points.map(([x, z]) => `${x},${z}`).join(' ')}
          fill="none"
          stroke="#1e4e79"
          strokeWidth={w.width}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.55}
        />
      ))}

      {/* Subway Lines */}
      {map.lines.map((line) => {
        const pts = line.stations.map((id) => {
          const s = map.stations[id];
          return `${s.x},${s.z}`;
        });
        if (line.isLoop && pts.length > 0) pts.push(pts[0]);
        return (
          <polyline
            key={line.id}
            points={pts.join(' ')}
            fill="none"
            stroke={line.color}
            strokeWidth={line.isLoop ? 0.34 : 0.2}
            strokeLinejoin="round"
            opacity={0.9}
          />
        );
      })}

      {/* Playable Cells */}
      {cellStations.map((st) => {
        const cell = state.cells[st.id];
        const owner =
          cell?.ownerIndex !== null && cell?.ownerIndex !== undefined
            ? state.players[cell.ownerIndex]
            : null;
        const deed = st.deed!;
        const zoneColor =
          deed.kind === 'street' && deed.groupId
            ? zoneColorById[deed.groupId]
            : deed.kind === 'hub'
            ? '#f59e0b'
            : '#06b6d4';
        const isSelected = selectedStationId === st.id;
        const isHighlighted = highlightStationIds.has(st.id);
        const r = compact ? 0.48 : 0.56;
        const price = getCurrentPrice(state, map, st.id);
        const factor = getMarketFactor(state, st.id);

        return (
          <g
            key={st.id}
            onClick={() => onSelectStation(st.id)}
            style={{ cursor: 'pointer' }}
          >
            {(isHighlighted || isSelected) && (
              <circle
                cx={st.x}
                cy={st.z}
                r={r + 0.35}
                fill="none"
                stroke={isHighlighted ? '#fb923c' : '#38bdf8'}
                strokeWidth={0.18}
              />
            )}
            <circle
              cx={st.x}
              cy={st.z}
              r={r}
              fill={cell?.mortgaged ? '#475569' : owner ? owner.color : '#1e293b'}
              stroke={zoneColor}
              strokeWidth={0.22}
            />
            {cell && cell.level > 0 && !compact && (
              <text
                x={st.x}
                y={st.z + 0.22}
                textAnchor="middle"
                fontSize={0.55}
                fontWeight="bold"
                fill="#fff"
              >
                {cell.level === 5 ? '★' : cell.level}
              </text>
            )}
            {!compact && (
              <text
                x={st.x}
                y={st.z + 1.25}
                textAnchor="middle"
                fontSize={0.62}
                fontWeight="600"
                fill={isHighlighted ? '#fdba74' : '#e2e8f0'}
              >
                {st.name} {price}
                {factor >= 1.05 ? '▲' : factor <= 0.95 ? '▼' : ''}
              </text>
            )}
          </g>
        );
      })}

      {/* Player markers */}
      {state.players.map((p) => {
        if (p.bankrupt || !p.stationId) return null;
        const st = map.stations[p.stationId];
        if (!st) return null;
        return (
          <g key={p.id} transform={`translate(${st.x + 0.52}, ${st.z - 0.52})`}>
            <circle r={compact ? 0.52 : 0.45} fill={p.color} stroke="#fff" strokeWidth={0.15} />
            {!compact && (
              <text y={0.18} textAnchor="middle" fontSize={0.48} fontWeight="800" fill="#fff">
                {p.index + 1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const CornerMinimap: React.FC<{
  map: CityMapSpec;
  state: GameState;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  onExpand: () => void;
}> = ({ map, state, selectedStationId, highlightStationIds, onSelectStation, onExpand }) => (
  <div className="minimap-card">
    <div className="minimap-header">
      <span>전체 노선 미니맵</span>
      <button className="btn-xs" onClick={onExpand}>
        확대 (M)
      </button>
    </div>
    <div className="minimap-body">
      <StrategicMapSvg
        map={map}
        state={state}
        selectedStationId={selectedStationId}
        highlightStationIds={highlightStationIds}
        onSelectStation={onSelectStation}
        compact
      />
    </div>
  </div>
);

export const FullMapOverlay: React.FC<{
  map: CityMapSpec;
  state: GameState;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  onClose: () => void;
}> = ({ map, state, selectedStationId, highlightStationIds, onSelectStation, onClose }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <div>
          <h3>{map.name} — 전체 전략 노선도</h3>
          <p className="muted">역을 클릭하면 3D 카메라가 해당 역으로 포커스됩니다.</p>
        </div>
        <button className="btn" onClick={onClose}>
          닫기 (Esc)
        </button>
      </div>
      <div style={{ width: '100%', height: '68vh', background: '#0b1220', borderRadius: 10 }}>
        <StrategicMapSvg
          map={map}
          state={state}
          selectedStationId={selectedStationId}
          highlightStationIds={highlightStationIds}
          onSelectStation={(id) => {
            onSelectStation(id);
            onClose();
          }}
        />
      </div>
    </div>
  </div>
);
