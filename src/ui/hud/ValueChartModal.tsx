import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CityMapSpec, GameState, getPlayerNetWorth } from '../../core';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';
import {
  ChartViewport,
  MIN_VISIBLE_ROUNDS,
  clampViewport,
  fitViewport,
  isFit,
  panBy,
  roundTicks,
  valueTicks,
  zoomAt,
} from './chartViewport';

type ChartViewMode = 'compare' | 'candle';

const PAD_L = 64;
const PAD_R = 12;
const PAD_T = 14;
const PAD_B = 28;
/** A touch held this long without moving shows the crosshair instead of panning */
const LONG_PRESS_MS = 350;
const TAP_SLOP_PX = 6;
const DOUBLE_TAP_MS = 300;
const BUTTON_ZOOM = 1.6;

interface Gesture {
  mode: 'idle' | 'pan' | 'pinch' | 'cross';
  lastX: number;
  startX: number;
  startY: number;
  moved: boolean;
  downAt: number;
  lastTapAt: number;
  pinchDist: number;
  pinchMid: number;
  timer: number | null;
}

/** Width of an element, kept current with a ResizeObserver */
function useWidth(ref: React.RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setWidth(el.clientWidth);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return width;
}

export const ValueChartModal: React.FC<{
  map: CityMapSpec;
  state: GameState;
  onClose: () => void;
}> = ({ map, state, onClose }) => {
  const { t, money } = useI18n();
  const [viewMode, setViewMode] = useState<ChartViewMode>('compare');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const observedRounds = state.valueHistory.flatMap((h) => h.map((r) => r.round));
  const maxRound = Math.max(1, state.round, ...observedRounds);

  // Visible round window, moved like a stock chart; a fitted window keeps fitting as rounds are added
  const [view, setView] = useState<ChartViewport>(() => fitViewport(maxRound));
  const viewRef = useRef(view);
  viewRef.current = view;
  const lastMaxRound = useRef(maxRound);
  useEffect(() => {
    const prev = lastMaxRound.current;
    lastMaxRound.current = maxRound;
    setView((v) => (isFit(v, prev) ? fitViewport(maxRound) : clampViewport(v, maxRound)));
  }, [maxRound]);

  const [hoverRound, setHoverRound] = useState<number | null>(null);

  const boxRef = useRef<HTMLDivElement>(null);
  const width = useWidth(boxRef);
  const H = width > 0 && width < 520 ? 280 : 340;
  const plotW = Math.max(1, width - PAD_L - PAD_R);
  const plotH = H - PAD_T - PAD_B;
  const span = view.end - view.start;
  const pxPerRound = plotW / span;

  const sx = (r: number) => PAD_L + ((r - view.start) / span) * plotW;
  const roundAtX = (x: number, v: ChartViewport = viewRef.current) => v.start + ((x - PAD_L) / plotW) * (v.end - v.start);
  const inView = (r: number) => r >= Math.floor(view.start) && r <= Math.ceil(view.end);

  const selectedHist = state.valueHistory[selectedIdx] ?? [];

  // The value axis fits the rounds on screen, like a stock app
  const { ticks: yTicks, lo: yLo, hi: yHi } = useMemo(() => {
    const vals =
      viewMode === 'compare'
        ? state.valueHistory.flatMap((h) => h.filter((r) => inView(r.round)).map((r) => r.close))
        : selectedHist.filter((r) => inView(r.round)).flatMap((r) => [r.low, r.high]);
    const min = vals.length ? Math.min(...vals) : 0;
    const max = vals.length ? Math.max(...vals) : 1;
    const pad = Math.max(1, (max - min) * 0.06);
    return valueTicks(Math.max(0, min - pad), max + pad, H < 300 ? 4 : 5);
  }, [viewMode, state.valueHistory, selectedIdx, view.start, view.end, H]);
  const sy = (v: number) => PAD_T + plotH - ((v - yLo) / Math.max(1, yHi - yLo)) * plotH;

  const xTicks = roundTicks(view, Math.max(3, Math.floor(plotW / 56)));
  const candleWidth = Math.min(34, Math.max(3, pxPerRound * 0.58));
  const showDots = pxPerRound >= 16;

  const hoverBar = hoverRound !== null ? selectedHist.find((b) => b.round === hoverRound) : undefined;
  const summaryBar = hoverBar ?? selectedHist[selectedHist.length - 1];

  // ---- Gestures: drag pans, pinch / wheel zooms, a held touch or hover shows the crosshair,
  // a double tap fits the whole game
  const pointers = useRef(new Map<number, { x: number; y: number; type: string }>());
  const g = useRef<Gesture>({
    mode: 'idle',
    lastX: 0,
    startX: 0,
    startY: 0,
    moved: false,
    downAt: 0,
    lastTapAt: 0,
    pinchDist: 0,
    pinchMid: 0,
    timer: null,
  });

  const localX = (clientX: number) => clientX - (boxRef.current?.getBoundingClientRect().left ?? 0);
  const snapRound = (x: number) => {
    const r = Math.round(roundAtX(x));
    return Math.min(maxRound, Math.max(1, r));
  };
  const clearTimer = () => {
    if (g.current.timer !== null) {
      window.clearTimeout(g.current.timer);
      g.current.timer = null;
    }
  };
  const pinchState = () => {
    const [a, b] = [...pointers.current.values()];
    return { dist: Math.max(1, Math.abs(a.x - b.x)), mid: (a.x + b.x) / 2 };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // A pointer that is already gone cannot be captured; the gesture still works without it
    }
    const x = localX(e.clientX);
    pointers.current.set(e.pointerId, { x, y: e.clientY, type: e.pointerType });
    const s = g.current;
    if (pointers.current.size === 1) {
      Object.assign(s, { mode: 'pan', lastX: x, startX: x, startY: e.clientY, moved: false, downAt: performance.now() });
      if (e.pointerType !== 'mouse') {
        clearTimer();
        s.timer = window.setTimeout(() => {
          s.timer = null;
          if (!s.moved) {
            s.mode = 'cross';
            setHoverRound(snapRound(s.lastX));
          }
        }, LONG_PRESS_MS);
      } else {
        setHoverRound(null);
      }
    } else if (pointers.current.size === 2) {
      clearTimer();
      const p = pinchState();
      Object.assign(s, { mode: 'pinch', pinchDist: p.dist, pinchMid: p.mid, moved: true });
      setHoverRound(null);
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const x = localX(e.clientX);
    const s = g.current;
    if (!pointers.current.has(e.pointerId)) {
      // Mouse hover without a button pressed
      if (e.pointerType === 'mouse') setHoverRound(x >= PAD_L && x <= PAD_L + plotW ? snapRound(x) : null);
      return;
    }
    pointers.current.set(e.pointerId, { x, y: e.clientY, type: e.pointerType });
    if (s.mode === 'cross') {
      setHoverRound(snapRound(x));
      return;
    }
    if (s.mode === 'pinch' && pointers.current.size >= 2) {
      const p = pinchState();
      const v = viewRef.current;
      const zoomed = zoomAt(v, roundAtX(p.mid, v), p.dist / s.pinchDist, maxRound);
      const moved = panBy(zoomed, -((p.mid - s.pinchMid) / plotW) * (zoomed.end - zoomed.start), maxRound);
      s.pinchDist = p.dist;
      s.pinchMid = p.mid;
      setView(moved);
      return;
    }
    if (s.mode === 'pan') {
      if (Math.abs(x - s.startX) > TAP_SLOP_PX || Math.abs(e.clientY - s.startY) > TAP_SLOP_PX) {
        s.moved = true;
        clearTimer();
      }
      const dx = x - s.lastX;
      s.lastX = x;
      if (s.moved && dx !== 0) {
        const v = viewRef.current;
        setView(panBy(v, -(dx / plotW) * (v.end - v.start), maxRound));
      }
    }
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = g.current;
    const wasTap = s.mode === 'pan' && !s.moved && performance.now() - s.downAt < 250;
    pointers.current.delete(e.pointerId);
    clearTimer();
    if (pointers.current.size === 1) {
      // Pinch down to one finger: keep panning with it
      const [rest] = [...pointers.current.values()];
      Object.assign(s, { mode: 'pan', lastX: rest.x, startX: rest.x, moved: true });
      return;
    }
    if (pointers.current.size === 0) {
      if (s.mode === 'cross' && e.pointerType !== 'mouse') setHoverRound(null);
      s.mode = 'idle';
      if (wasTap) {
        const now = performance.now();
        if (now - s.lastTapAt < DOUBLE_TAP_MS) {
          setView(fitViewport(maxRound));
          s.lastTapAt = 0;
        } else {
          s.lastTapAt = now;
          if (e.pointerType === 'mouse') setHoverRound(snapRound(localX(e.clientX)));
        }
      }
    }
  };

  // Wheel needs a non-passive listener to keep the page from scrolling under the chart
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const v = viewRef.current;
      const rect = el.getBoundingClientRect();
      const w = Math.max(1, el.clientWidth - PAD_L - PAD_R);
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        const d = e.deltaX || e.deltaY;
        setView(panBy(v, (d / w) * (v.end - v.start), maxRound));
      } else {
        const focus = v.start + ((e.clientX - rect.left - PAD_L) / w) * (v.end - v.start);
        setView(zoomAt(v, focus, Math.exp(-e.deltaY * 0.0015), maxRound));
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [maxRound]);

  useEffect(() => clearTimer, []);

  const zoomButton = (factor: number) => {
    const v = viewRef.current;
    setView(zoomAt(v, hoverRound ?? (v.start + v.end) / 2, factor, maxRound));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const v = viewRef.current;
    const step = (v.end - v.start) * 0.15;
    if (e.key === 'ArrowLeft') setView(panBy(v, -step, maxRound));
    else if (e.key === 'ArrowRight') setView(panBy(v, step, maxRound));
    else if (e.key === '+' || e.key === '=') zoomButton(BUTTON_ZOOM);
    else if (e.key === '-' || e.key === '_') zoomButton(1 / BUTTON_ZOOM);
    else if (e.key === '0' || e.key === 'Home') setView(fitViewport(maxRound));
    else return;
    e.preventDefault();
  };

  const playerTabs = (
    <div className="tab-row">
      {state.players.map((p) => {
        const worth = getPlayerNetWorth(state, map, p.index);
        return (
          <button
            type="button"
            key={p.id}
            className={`tab-btn ${selectedIdx === p.index ? 'active' : ''}`}
            style={{ borderColor: p.color }}
            onClick={() => setSelectedIdx(p.index)}
          >
            <span className="dot" style={{ background: p.color }} />
            {p.name} ({money(worth, map)})
          </button>
        );
      })}
    </div>
  );

  const fitted = isFit(view, maxRound);
  const hoverX = hoverRound !== null ? sx(hoverRound) : 0;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide chart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{t('chart.title', { round: maxRound })}</h3>
            <p className="muted keep-words" style={{ margin: '4px 0 0', fontSize: 13 }}>
              {viewMode === 'compare' ? t('chart.descCompare') : t('chart.descCandle')}
            </p>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            {t('common.close')}
          </button>
        </div>

        {/* Primary View Mode Tabs */}
        <div className="chart-mode-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'compare'}
            className={`chart-mode-tab ${viewMode === 'compare' ? 'active' : ''}`}
            onClick={() => setViewMode('compare')}
          >
            <UiIcon name="chart" />{t('chart.tabCompare')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'candle'}
            className={`chart-mode-tab ${viewMode === 'candle' ? 'active' : ''}`}
            onClick={() => setViewMode('candle')}
          >
            <UiIcon name="candle" />{t('chart.tabCandle')}
          </button>
        </div>

        {playerTabs}

        {viewMode === 'candle' && summaryBar && (
          <div className="ohlc-summary-bar">
            <span>R{summaryBar.round}</span>
            <span>
              {t('chart.open')} <b>{money(summaryBar.open, map)}</b>
            </span>
            <span style={{ color: '#f87171' }}>
              {t('chart.high')} <b>{money(summaryBar.high, map)}</b>
            </span>
            <span style={{ color: '#60a5fa' }}>
              {t('chart.low')} <b>{money(summaryBar.low, map)}</b>
            </span>
            <span>
              {t('chart.close')} <b>{money(summaryBar.close, map)}</b>
            </span>
          </div>
        )}

        <div
          ref={boxRef}
          className="chart-box chart-interactive"
          style={{ height: H }}
          tabIndex={0}
          role="img"
          aria-label={`${t('chart.title', { round: maxRound })}. ${t('chart.gestureHint')}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse' && !pointers.current.has(e.pointerId)) setHoverRound(null);
          }}
          onKeyDown={onKeyDown}
        >
          {width > 0 && (
            <svg width={width} height={H} className="chart-svg">
              <defs>
                <clipPath id="chart-plot-clip">
                  <rect x={PAD_L} y={0} width={plotW} height={H} />
                </clipPath>
              </defs>
              {yTicks.map((v) => (
                <g key={`y-${v}`}>
                  <line x1={PAD_L} y1={sy(v)} x2={PAD_L + plotW} y2={sy(v)} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={PAD_L - 8} y={sy(v) + 4} textAnchor="end" fontSize={12} fill="#cbd5e1">
                    {money(v, map)}
                  </text>
                </g>
              ))}
              <g clipPath="url(#chart-plot-clip)">
                {xTicks.map((r) => (
                  <g key={`x-${r}`}>
                    <line x1={sx(r)} y1={PAD_T} x2={sx(r)} y2={PAD_T + plotH} stroke="rgba(148, 163, 184, 0.1)" />
                    {sx(r) >= PAD_L && sx(r) <= PAD_L + plotW && (
                      <text
                        x={Math.min(PAD_L + plotW - 12, Math.max(PAD_L + 12, sx(r)))}
                        y={H - 9}
                        textAnchor="middle"
                        fontSize={11.5}
                        fill="#94a3b8"
                      >
                        R{r}
                      </text>
                    )}
                  </g>
                ))}

                {viewMode === 'compare'
                  ? state.players.map((p) => {
                      const hist = state.valueHistory[p.index] ?? [];
                      if (hist.length === 0) return null;
                      const d = hist.map((r, i) => `${i === 0 ? 'M' : 'L'} ${sx(r.round)} ${sy(r.close)}`).join(' ');
                      const isSel = selectedIdx === p.index;
                      return (
                        <g key={p.id}>
                          {hist.length > 1 && (
                            <path
                              d={d}
                              fill="none"
                              stroke={p.color}
                              strokeWidth={isSel ? 3.5 : 2.2}
                              strokeLinejoin="round"
                              opacity={isSel ? 1 : 0.72}
                            />
                          )}
                          {hist.map((pt, idx) => {
                            const isLast = idx === hist.length - 1;
                            const isHover = pt.round === hoverRound;
                            if (!isLast && !isHover && !(showDots && isSel)) return null;
                            if (!inView(pt.round)) return null;
                            return (
                              <circle
                                key={pt.round}
                                cx={sx(pt.round)}
                                cy={sy(pt.close)}
                                r={isHover ? 5 : isLast ? (isSel ? 5.5 : 4.2) : 3}
                                fill={p.color}
                                opacity={isSel || isHover ? 1 : 0.8}
                              />
                            );
                          })}
                        </g>
                      );
                    })
                  : selectedHist
                      .filter((bar) => inView(bar.round))
                      .map((bar) => {
                        const x = sx(bar.round);
                        const isUp = bar.close >= bar.open;
                        const color = isUp ? '#ef4444' : '#3b82f6';
                        const yTop = sy(Math.max(bar.open, bar.close));
                        const yBot = sy(Math.min(bar.open, bar.close));
                        return (
                          <g key={bar.round} opacity={hoverRound === null || hoverRound === bar.round ? 1 : 0.55}>
                            <line
                              x1={x}
                              y1={sy(bar.high)}
                              x2={x}
                              y2={sy(bar.low)}
                              stroke={color}
                              strokeWidth={Math.min(2.2, Math.max(1, candleWidth / 4))}
                            />
                            <rect
                              x={x - candleWidth / 2}
                              y={yTop}
                              width={candleWidth}
                              height={Math.max(2, yBot - yTop)}
                              fill={color}
                              rx={Math.min(2.5, candleWidth / 4)}
                            />
                          </g>
                        );
                      })}

                {hoverRound !== null && (
                  <line
                    x1={hoverX}
                    y1={PAD_T}
                    x2={hoverX}
                    y2={PAD_T + plotH}
                    stroke="#e2e8f0"
                    strokeOpacity={0.55}
                    strokeDasharray="4 3"
                  />
                )}
              </g>
            </svg>
          )}

          {hoverRound !== null && viewMode === 'compare' && (
            <div
              className="chart-tooltip"
              style={
                hoverX > PAD_L + plotW / 2
                  ? { insetInlineEnd: width - hoverX + 10, top: PAD_T + 4 }
                  : { insetInlineStart: hoverX + 10, top: PAD_T + 4 }
              }
            >
              <div className="chart-tooltip-round">R{hoverRound}</div>
              {state.players.map((p) => {
                const pt = (state.valueHistory[p.index] ?? []).find((r) => r.round === hoverRound);
                if (!pt) return null;
                return (
                  <div key={p.id} className="chart-tooltip-row">
                    <span className="dot" style={{ background: p.color }} />
                    <span className="chart-tooltip-name">{p.name}</span>
                    <b>{money(pt.close, map)}</b>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="chart-toolbar">
          <span className="muted chart-hint">{t('chart.gestureHint')}</span>
          <div className="chart-zoom-group">
            <button
              type="button"
              className="btn btn-xs chart-zoom-btn"
              aria-label={t('chart.zoomOut')}
              title={t('chart.zoomOut')}
              disabled={fitted}
              onClick={() => zoomButton(1 / BUTTON_ZOOM)}
            >
              <UiIcon name="zoomOut" pos="solo" />
            </button>
            <button
              type="button"
              className="btn btn-xs chart-zoom-btn"
              aria-label={t('chart.zoomIn')}
              title={t('chart.zoomIn')}
              disabled={span <= Math.min(MIN_VISIBLE_ROUNDS, maxRound) + 1e-6}
              onClick={() => zoomButton(BUTTON_ZOOM)}
            >
              <UiIcon name="zoomIn" pos="solo" />
            </button>
            <button
              type="button"
              className="btn btn-xs chart-zoom-btn"
              aria-label={t('chart.zoomFit')}
              title={t('chart.zoomFit')}
              disabled={fitted}
              onClick={() => setView(fitViewport(maxRound))}
            >
              <UiIcon name="overview" pos="solo" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
