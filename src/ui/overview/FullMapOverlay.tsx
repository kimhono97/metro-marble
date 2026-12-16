import React, { useMemo, useRef, useState } from 'react';
import { CityMapSpec, GameState, StationSpec, getCurrentPrice, getMarketFactor } from '../../core';
import { isRtlLocale, useI18n } from '../../i18n';
import { UI_ICONS } from '../icons';
import { MapAttribution } from '../hud/MapAttribution';
import { lineRuns } from '../lineSegments';
import { transitStrokes2D } from '../transitModes';
import type { BoardPing } from '../scene/eventFraming';
import {
  Box,
  computeLabelPlacements,
  LABEL_LINE_HEIGHT_EM,
  LabelPlacement,
  LabelText,
  singleLineLabel,
} from './labelPlacement';

/**
 * Solid water colour shared by bays and rivers (the former bay fill #0d3b66 at 68 % over the map
 * background). Opaque so a branch or a river mouth no longer shows a darker overlap seam.
 */
const WATER_FILL_2D = '#0c2e50';

/** Lv5 complex marker drawn as a nested SVG inside the 2D map's world-unit coordinate space. */
const ComplexIcon = UI_ICONS.complex;

interface MapSvgProps {
  map: CityMapSpec;
  state: GameState;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  compact?: boolean;
  zoom?: number;
  pan?: [number, number];
  isSmallScreen?: boolean;
  /** ISS-111: board events pulsing on the map for a moment */
  pings?: readonly BoardPing[];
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
  isSmallScreen = false,
  pings,
}) => {
  const { stationName, money, locale } = useI18n();
  // The map never mirrors (direction="ltr" on the root); right-to-left labels set their own direction,
  // which swaps what text-anchor start/end mean, so the solver's anchors are swapped back for them.
  const rtlLabels = isRtlLocale(locale);
  const labelAnchor = (a: 'start' | 'middle' | 'end') =>
    rtlLabels && a !== 'middle' ? (a === 'start' ? 'end' : 'start') : a;
  const bounds = useMemo(() => {
    const sts = Object.values(map.stations);
    const xs = sts.map((s) => s.x);
    const zs = sts.map((s) => s.z);
    const pad = 2.6;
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
    const m: Record<string, LabelText> = {};
    for (const st of cellStations) {
      const price = getCurrentPrice(state, map, st.id);
      const factor = getMarketFactor(state, st.id);
      const localName = stationName(map, st.id);
      // Avoid clipping station names on desktop or when zoomed in
      const displayName =
        isSmallScreen && zoom < 1.5 && localName.length > 8 ? `${localName.slice(0, 7)}…` : localName;
      m[st.id] = {
        name: displayName,
        price: `${money(price, map)}${factor >= 1.05 ? '▲' : factor <= 0.95 ? '▼' : ''}`,
        joiner: rtlLabels ? '، ' : ' ',
      };
    }
    return m;
  }, [cellStations, state, map, isSmallScreen, zoom, stationName, money, rtlLabels]);

  const playerMarkerBoxes = useMemo<Box[]>(() => {
    const boxes: Box[] = [];
    for (const p of state.players) {
      if (p.bankrupt || !p.stationId) continue;
      const st = map.stations[p.stationId];
      if (!st) continue;
      const mx = st.x + 0.5;
      const my = st.z - 0.5;
      boxes.push({ x0: mx - 0.52, y0: my - 0.52, x1: mx + 0.52, y1: my + 0.52 });
    }
    return boxes;
  }, [state.players, map.stations]);

  // Phone labels shrink a little as you zoom in; snap to 0.04 steps so a pinch re-lays labels
  // at most a handful of times, and reuse each step's layout until the labels themselves change
  const labelFontSize = isSmallScreen
    ? Math.round(Math.max(0.56, 0.72 / Math.pow(zoom, 0.2)) / 0.04) * 0.04
    : 0.6;

  const layoutCache = useMemo(
    () => new Map<number, Record<string, LabelPlacement>>(),
    [cellStations, labelTextById, playerMarkerBoxes, bounds]
  );
  const placements = useMemo(() => {
    if (compact) return {};
    const cached = layoutCache.get(labelFontSize);
    if (cached) return cached;
    const layout = computeLabelPlacements(
      cellStations.map((s) => ({ id: s.id, x: s.x, z: s.z })),
      labelTextById,
      {
        fontSize: labelFontSize,
        playerMarkerBoxes,
        frame: {
          x0: bounds.minX,
          y0: bounds.minZ,
          x1: bounds.minX + bounds.width,
          y1: bounds.minZ + bounds.height,
        },
      }
    );
    layoutCache.set(labelFontSize, layout);
    return layout;
  }, [compact, layoutCache, labelFontSize, cellStations, labelTextById, playerMarkerBoxes, bounds]);

  const vw = bounds.width / zoom;
  const vh = bounds.height / zoom;
  const vx = bounds.cx - vw / 2 - pan[0];
  const vy = bounds.cy - vh / 2 - pan[1];

  return (
    <svg
      viewBox={`${vx} ${vy} ${vw} ${vh}`}
      direction="ltr"
      style={{ width: '100%', height: '100%', display: 'block', userSelect: 'none' }}
    >
      {/* Water Bodies (Bays / Oceans) & Reclaimed Islands */}
      {map.waterBodies?.map((wb) => (
        <polygon
          key={wb.id}
          points={wb.polygon.map(([x, z]) => `${x},${z}`).join(' ')}
          fill={WATER_FILL_2D}
          stroke="#38bdf8"
          strokeWidth={0.12}
          strokeOpacity={0.35}
        />
      ))}
      {map.islands?.map((isl) => (
        <polygon
          key={isl.id}
          points={isl.polygon.map(([x, z]) => `${x},${z}`).join(' ')}
          fill="#162238"
          stroke="#64748b"
          strokeWidth={0.12}
          strokeOpacity={0.65}
        />
      ))}

      {/* Waterways */}
      {map.waterways.map((w) => (
        <polyline
          key={w.id}
          points={w.points.map(([x, z]) => `${x},${z}`).join(' ')}
          fill="none"
          stroke={WATER_FILL_2D}
          strokeWidth={w.width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {/* Subway Lines */}
      {map.lines.flatMap((line) =>
        lineRuns(line).map((run) => {
          const points = run.stations
            .map((id) => {
              const s = map.stations[id];
              return `${s.x},${s.z}`;
            })
            .join(' ');
          return (
            <g key={run.key} opacity={0.9}>
              {transitStrokes2D(run.mode, line.isLoop ? 0.34 : 0.2).map((layer, i) => (
                <polyline
                  key={i}
                  points={points}
                  fill="none"
                  stroke={layer.color ?? run.color}
                  strokeWidth={layer.width}
                  strokeDasharray={layer.dash}
                  strokeLinecap={layer.cap}
                  strokeLinejoin="round"
                />
              ))}
            </g>
          );
        })
      )}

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
            {cell && cell.level === 5 && !compact && (
              <ComplexIcon
                x={st.x - 0.27}
                y={st.z - 0.27}
                size={0.54}
                color="#fff"
                fill="#fff"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
            {cell && cell.level > 0 && cell.level < 5 && !compact && (
              <text
                x={st.x}
                y={st.z + 0.2}
                textAnchor="middle"
                fontSize={0.5}
                fontWeight="bold"
                fill="#fff"
              >
                {cell.level}
              </text>
            )}
          </g>
        );
      })}

      {/* Non-overlapping Station Labels with Dark Halo */}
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
              textAnchor={labelAnchor(p.anchor)}
              direction={rtlLabels ? 'rtl' : 'ltr'}
              fontSize={labelFontSize}
              fontWeight="700"
              fill={isHighlighted ? '#fdba74' : '#f1f5f9'}
              stroke="#0b1220"
              strokeWidth={0.3}
              strokeLinejoin="round"
              paintOrder="stroke"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectStation(st.id)}
            >
              {p.twoLine ? (
                <>
                  <tspan x={p.x}>{labelTextById[st.id].name}</tspan>
                  <tspan x={p.x} dy={labelFontSize * LABEL_LINE_HEIGHT_EM}>
                    {labelTextById[st.id].price}
                  </tspan>
                </>
              ) : (
                singleLineLabel(labelTextById[st.id])
              )}
            </text>
          );
        })}

      {/* ISS-111: board event pings */}
      {pings?.map((p) => {
        const st = map.stations[p.stationId];
        if (!st) return null;
        return (
          <circle
            key={`ping-${p.key}-${p.stationId}`}
            className="minimap-ping"
            cx={st.x}
            cy={st.z}
            r={1.1}
            fill="none"
            stroke={p.color}
            strokeWidth={0.32}
          />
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
  pings?: readonly BoardPing[];
}> = ({ map, state, selectedStationId, highlightStationIds, onSelectStation, onExpand, pings }) => {
  const { t } = useI18n();
  return (
    <div className="minimap-card">
      <div className="minimap-header">
        <span>{t('map.minimapTitle')}</span>
        <button className="btn-xs" onClick={onExpand}>
          {t('map.expand')}
          <kbd className="kbd-hint">M</kbd>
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
          pings={pings}
        />
      </div>
    </div>
  );
};

export const FullMapOverlay: React.FC<{
  map: CityMapSpec;
  state: GameState;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  onClose: () => void;
}> = ({ map, state, selectedStationId, highlightStationIds, onSelectStation, onClose }) => {
  const { t, mapName } = useI18n();
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 639;
  const [zoom, setZoom] = useState(isSmallScreen ? 1.55 : 1);
  const [pan, setPan] = useState<[number, number]>([0, 0]);
  const dragRef = useRef<{ x: number; y: number; pan: [number, number]; moved: boolean; unitsPerPx: number } | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);

  const clampZoom = (z: number) => Math.max(1, Math.min(3.2, Number(z.toFixed(2))));

  const handleStationClick = (id: string) => {
    if (dragRef.current?.moved) return;
    onSelectStation(id);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header fullmap-header">
          <div>
            <h3>{t('map.fullTitle', { mapName: mapName(map) })}</h3>
            <p className="muted keep-words">
              {t('map.fullHint')}
            </p>
          </div>
          <div className="modal-controls-row">
            <button className="btn" onClick={() => setZoom((z) => clampZoom(z + 0.45))}>
              {t('map.zoomIn')}
            </button>
            <button className="btn" onClick={() => setZoom((z) => clampZoom(z - 0.45))}>
              {t('map.zoomOut')}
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
              {t('common.close')}
              {!isSmallScreen && <kbd className="kbd-hint">Esc</kbd>}
            </button>
          </div>
        </div>
        <div
          className="fullmap-stage"
          style={{ cursor: zoom > 1 ? 'grab' : 'default' }}
          onWheel={(e) => {
            e.preventDefault();
            setZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.25 : -0.25)));
          }}
          onPointerDown={(e) => {
            (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
            pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (pointersRef.current.size === 2) {
              const pts = [...pointersRef.current.values()];
              pinchStartRef.current = {
                dist: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1,
                zoom,
              };
              dragRef.current = null;
            } else {
              // Map units under one screen pixel right now, so the map follows the finger 1:1
              // whatever the screen size, city extent or zoom
              const ctm = e.currentTarget.querySelector('svg')?.getScreenCTM();
              dragRef.current = {
                x: e.clientX,
                y: e.clientY,
                pan: [...pan] as [number, number],
                moved: false,
                unitsPerPx: ctm && ctm.a > 0 ? 1 / ctm.a : 0.045 / zoom,
              };
            }
          }}
          onPointerMove={(e) => {
            if (pointersRef.current.has(e.pointerId)) {
              pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
            }
            if (pointersRef.current.size === 2 && pinchStartRef.current) {
              const pts = [...pointersRef.current.values()];
              const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
              const ratio = dist / pinchStartRef.current.dist;
              setZoom(clampZoom(pinchStartRef.current.zoom * ratio));
              return;
            }
            if (!dragRef.current || zoom <= 1) return;
            const rawDx = e.clientX - dragRef.current.x;
            const rawDy = e.clientY - dragRef.current.y;
            if (Math.hypot(rawDx, rawDy) > 6) {
              dragRef.current.moved = true;
            }
            if (dragRef.current.moved) {
              const k = dragRef.current.unitsPerPx;
              setPan([dragRef.current.pan[0] + rawDx * k, dragRef.current.pan[1] + rawDy * k]);
            }
          }}
          onPointerUp={(e) => {
            pointersRef.current.delete(e.pointerId);
            if (pointersRef.current.size < 2) pinchStartRef.current = null;
            // Clear dragRef on next tick so click handler can check dragRef.current.moved
            const wasMoved = dragRef.current?.moved ?? false;
            if (!wasMoved) dragRef.current = null;
            else setTimeout(() => { dragRef.current = null; }, 0);
          }}
          onPointerCancel={(e) => {
            pointersRef.current.delete(e.pointerId);
            pinchStartRef.current = null;
            dragRef.current = null;
          }}
        >
          <StrategicMapSvg
            map={map}
            state={state}
            selectedStationId={selectedStationId}
            highlightStationIds={highlightStationIds}
            onSelectStation={handleStationClick}
            zoom={zoom}
            pan={pan}
            isSmallScreen={isSmallScreen}
          />
        </div>
        <MapAttribution map={map} />
      </div>
    </div>
  );
};
