import React, { useMemo, useRef, useState } from 'react';
import { CityMapSpec, GameState, StationSpec, getCurrentPrice, getMarketFactor } from '../../core';

interface MapSvgProps {
  map: CityMapSpec;
  state: GameState;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  compact?: boolean;
  zoom?: number;
  pan?: [number, number];
}

interface LabelPlacement {
  x: number;
  y: number;
  anchor: 'middle' | 'start' | 'end';
}

interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

function boxesOverlapArea(a: Box, b: Box): number {
  const ox = Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0));
  const oy = Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  return ox * oy;
}

/**
 * Greedy 8-direction label placement solver to avoid overlapping station circles
 * and neighbor labels in dense Seoul clusters (City Hall / Gangnam / Yeouido).
 */
function computeLabelPlacements(
  stations: StationSpec[],
  labelTextById: Record<string, string>
): Record<string, LabelPlacement> {
  const result: Record<string, LabelPlacement> = {};
  const placedBoxes: Box[] = [];
  const circleBoxes: Box[] = stations.map((s) => ({
    x0: s.x - 0.62,
    y0: s.z - 0.62,
    x1: s.x + 0.62,
    y1: s.z + 0.62,
  }));

  // Place denser stations first (those with closer neighbors)
  const ordered = [...stations].sort((a, b) => {
    const minDist = (s: StationSpec) =>
      Math.min(
        ...stations
          .filter((o) => o.id !== s.id)
          .map((o) => Math.hypot(o.x - s.x, o.z - s.z))
      );
    return minDist(a) - minDist(b);
  });

  const candidates: Array<{ dx: number; dy: number; anchor: 'middle' | 'start' | 'end'; bias: number }> = [
    { dx: 0, dy: 1.18, anchor: 'middle', bias: 0 },
    { dx: 0, dy: -0.92, anchor: 'middle', bias: 0.05 },
    { dx: 0.85, dy: 0.22, anchor: 'start', bias: 0.1 },
    { dx: -0.85, dy: 0.22, anchor: 'end', bias: 0.1 },
    { dx: 0.72, dy: 1.08, anchor: 'start', bias: 0.18 },
    { dx: -0.72, dy: 1.08, anchor: 'end', bias: 0.18 },
    { dx: 0.72, dy: -0.82, anchor: 'start', bias: 0.2 },
    { dx: -0.72, dy: -0.82, anchor: 'end', bias: 0.2 },
    { dx: 0, dy: 1.75, anchor: 'middle', bias: 0.35 },
    { dx: 0, dy: -1.48, anchor: 'middle', bias: 0.35 },
  ];

  const charW = 0.42;
  const labelH = 0.72;

  for (const st of ordered) {
    const text = labelTextById[st.id] ?? st.name;
    const w = Math.max(1.6, text.length * charW);

    let bestCand = candidates[0];
    let bestCost = Infinity;
    let bestBox: Box = { x0: 0, y0: 0, x1: 0, y1: 0 };

    for (const c of candidates) {
      const lx = st.x + c.dx;
      const ly = st.z + c.dy;
      const x0 = c.anchor === 'middle' ? lx - w / 2 : c.anchor === 'start' ? lx : lx - w;
      const box: Box = { x0, y0: ly - labelH * 0.8, x1: x0 + w, y1: ly + labelH * 0.2 };

      let cost = c.bias;
      for (const pb of placedBoxes) {
        cost += boxesOverlapArea(box, pb) * 14;
      }
      for (let i = 0; i < circleBoxes.length; i++) {
        if (stations[i].id === st.id) continue;
        cost += boxesOverlapArea(box, circleBoxes[i]) * 8;
      }

      if (cost < bestCost) {
        bestCost = cost;
        bestCand = c;
        bestBox = box;
      }
    }

    placedBoxes.push(bestBox);
    result[st.id] = {
      x: st.x + bestCand.dx,
      y: st.z + bestCand.dy,
      anchor: bestCand.anchor,
    };
  }

  return result;
}

const StrategicMapSvg: React.FC<MapSvgProps> = ({
  map,
  state,
  selectedStationId,
  highlightStationIds,
  onSelectStation,
  compact = false,
  zoom = 1,
  pan = [0, 0],
}) => {
  const bounds = useMemo(() => {
    const sts = Object.values(map.stations);
    const xs = sts.map((s) => s.x);
    const zs = sts.map((s) => s.z);
    const pad = 3.2;
    const minX = Math.min(...xs) - pad;
    const maxX = Math.max(...xs) + pad;
    const minZ = Math.min(...zs) - pad;
    const maxZ = Math.max(...zs) + pad;
    const w = maxX - minX;
    const h = maxZ - minZ;
    return { minX, minZ, width: w, height: h, cx: minX + w / 2, cy: minZ + h / 2 };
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

  const labelTextById = useMemo(() => {
    const m: Record<string, string> = {};
    for (const st of cellStations) {
      const price = getCurrentPrice(state, map, st.id);
      const factor = getMarketFactor(state, st.id);
      const shortName = st.name.length > 6 ? `${st.name.slice(0, 5)}…` : st.name;
      m[st.id] = `${shortName} ${price}${factor >= 1.05 ? '▲' : factor <= 0.95 ? '▼' : ''}`;
    }
    return m;
  }, [cellStations, state, map]);

  const placements = useMemo(
    () => (compact ? {} : computeLabelPlacements(cellStations, labelTextById)),
    [compact, cellStations, labelTextById]
  );

  const vw = bounds.width / zoom;
  const vh = bounds.height / zoom;
  const vx = bounds.cx - vw / 2 - pan[0];
  const vy = bounds.cy - vh / 2 - pan[1];

  return (
    <svg
      viewBox={`${vx} ${vy} ${vw} ${vh}`}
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
        const r = compact ? 0.48 : 0.5;

        return (
          <g key={st.id} onClick={() => onSelectStation(st.id)} style={{ cursor: 'pointer' }}>
            {(isHighlighted || isSelected) && (
              <circle
                cx={st.x}
                cy={st.z}
                r={r + 0.32}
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
                y={st.z + 0.2}
                textAnchor="middle"
                fontSize={0.5}
                fontWeight="bold"
                fill="#fff"
              >
                {cell.level === 5 ? '★' : cell.level}
              </text>
            )}
          </g>
        );
      })}

      {/* Non-overlapping Station Labels with Dark Halo (rendered on top of lines & circles) */}
      {!compact &&
        cellStations.map((st) => {
          const p = placements[st.id];
          if (!p) return null;
          const isHighlighted = highlightStationIds.has(st.id);
          return (
            <text
              key={`lbl-${st.id}`}
              x={p.x}
              y={p.y}
              textAnchor={p.anchor}
              fontSize={0.54}
              fontWeight="700"
              fill={isHighlighted ? '#fdba74' : '#f1f5f9'}
              stroke="#0b1220"
              strokeWidth={0.28}
              strokeLinejoin="round"
              paintOrder="stroke"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectStation(st.id)}
            >
              {labelTextById[st.id]}
            </text>
          );
        })}

      {/* Player markers */}
      {state.players.map((p) => {
        if (p.bankrupt || !p.stationId) return null;
        const st = map.stations[p.stationId];
        if (!st) return null;
        return (
          <g key={p.id} transform={`translate(${st.x + 0.5}, ${st.z - 0.5})`}>
            <circle r={compact ? 0.52 : 0.44} fill={p.color} stroke="#fff" strokeWidth={0.15} />
            {!compact && (
              <text y={0.17} textAnchor="middle" fontSize={0.46} fontWeight="800" fill="#fff">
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
}> = ({ map, state, selectedStationId, highlightStationIds, onSelectStation, onClose }) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<[number, number]>([0, 0]);
  const dragRef = useRef<{ x: number; y: number; pan: [number, number] } | null>(null);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{map.name} — 전체 전략 노선도</h3>
            <p className="muted">역을 클릭하면 3D 카메라가 포커스됩니다. (+ / - 확대, 드래그 이동)</p>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.35).toFixed(2))))}
            >
              + 확대
            </button>
            <button
              className="btn"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
            >
              - 축소
            </button>
            {zoom > 1 && (
              <button
                className="btn"
                onClick={() => {
                  setZoom(1);
                  setPan([0, 0]);
                }}
              >
                100%
              </button>
            )}
            <button className="btn" onClick={onClose}>
              닫기 (Esc)
            </button>
          </div>
        </div>
        <div
          style={{
            width: '100%',
            height: '66dvh',
            background: '#0b1220',
            borderRadius: 10,
            overflow: 'hidden',
            cursor: zoom > 1 ? 'grab' : 'default',
            touchAction: 'none',
          }}
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            dragRef.current = { x: e.clientX, y: e.clientY, pan: [...pan] as [number, number] };
          }}
          onPointerMove={(e) => {
            if (!dragRef.current || zoom <= 1) return;
            const scale = 0.045 / zoom;
            const dx = (e.clientX - dragRef.current.x) * scale;
            const dy = (e.clientY - dragRef.current.y) * scale;
            setPan([dragRef.current.pan[0] + dx, dragRef.current.pan[1] + dy]);
          }}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerLeave={() => {
            dragRef.current = null;
          }}
        >
          <StrategicMapSvg
            map={map}
            state={state}
            selectedStationId={selectedStationId}
            highlightStationIds={highlightStationIds}
            onSelectStation={(id) => {
              onSelectStation(id);
              onClose();
            }}
            zoom={zoom}
            pan={pan}
          />
        </div>
      </div>
    </div>
  );
};
