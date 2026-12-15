/**
 * Event framing (ISS-111): when a board event happens at a station the focus camera does not show,
 * the camera pulls back and slides just enough to show both the active player's station and the
 * event, up to a cap; beyond the cap the event is only signalled (edge marker and minimap ping).
 *
 * Pure math (Three.js only, no React/DOM) so the fitting can be unit-tested.
 */
import * as THREE from 'three';
import type { DomainEvent } from '../../core';

export interface ScreenRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface ScreenInsets {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface GroundPoint {
  x: number;
  z: number;
}

/** HUD blocks that cover the 3D view; their edges become insets of the free area */
export const HUD_OBSTACLE_SELECTOR = '.left-hud, .right-hud, .top-bar, .action-dock, .mobile-top-shell, .mobile-bottom-stack';

/** Most the camera pulls back to frame an event, relative to the zoom the player had */
export const EVENT_FRAME_MAX_SCALE = 2;
/** Space kept between a framed station and the edge of the free area, in CSS px */
export const EVENT_FRAME_MARGIN = 48;

/**
 * Insets of the free area from HUD rectangles (canvas-relative px): a tall block counts against
 * the nearer side edge, a wide block against the nearer top/bottom edge. Blocks outside the canvas
 * or covering most of it (modal backdrops) are ignored.
 */
export function hudInsets(width: number, height: number, rects: readonly ScreenRect[]): ScreenInsets {
  const out: ScreenInsets = { left: 0, right: 0, top: 0, bottom: 0 };
  for (const r of rects) {
    const w = r.right - r.left;
    const h = r.bottom - r.top;
    if (w <= 0 || h <= 0) continue;
    if (r.right <= 0 || r.bottom <= 0 || r.left >= width || r.top >= height) continue;
    if (w >= width * 0.9 && h >= height * 0.6) continue;
    const cx = (r.left + r.right) / 2;
    const cy = (r.top + r.bottom) / 2;
    if (h >= w) {
      if (cx < width / 2) out.left = Math.max(out.left, r.right);
      else out.right = Math.max(out.right, width - r.left);
    } else if (cy < height / 2) {
      out.top = Math.max(out.top, r.bottom);
    } else {
      out.bottom = Math.max(out.bottom, height - r.top);
    }
  }
  // Never let the free area collapse: keep at least a third of each axis
  const clampPair = (a: number, b: number, size: number): [number, number] => {
    const maxTotal = size * (2 / 3);
    if (a + b <= maxTotal) return [a, b];
    const k = maxTotal / (a + b);
    return [a * k, b * k];
  };
  [out.left, out.right] = clampPair(out.left, out.right, width);
  [out.top, out.bottom] = clampPair(out.top, out.bottom, height);
  return out;
}

export interface FitView {
  fov: number;
  width: number;
  height: number;
  insets: ScreenInsets;
  margin?: number;
  /** Areas a framed station must stay out of (the centre feedback card), canvas-relative px */
  avoid?: readonly ScreenRect[];
}

/** Where the centre feedback card sits (`.center-feedback-wrap`: top 42%, centred, ≤ 440px wide) */
export function feedbackCardRect(width: number, height: number): ScreenRect {
  const w = Math.min(460, width - 16);
  const cy = height * 0.42;
  return { left: (width - w) / 2, right: (width + w) / 2, top: cy - 95, bottom: cy + 95 };
}

const scratchCam = new THREE.PerspectiveCamera();
const scratchV = new THREE.Vector3();

/** Screen position (CSS px) of a ground point seen from `target + offset` */
export function projectGround(view: FitView, target: GroundPoint, offset: THREE.Vector3, p: GroundPoint) {
  scratchCam.fov = view.fov;
  scratchCam.aspect = view.width / Math.max(1, view.height);
  scratchCam.near = 0.5;
  scratchCam.far = 400;
  scratchCam.updateProjectionMatrix();
  scratchCam.position.set(target.x + offset.x, offset.y, target.z + offset.z);
  scratchCam.lookAt(target.x, 0, target.z);
  scratchCam.updateMatrixWorld();
  scratchV.set(p.x, 0.4, p.z).project(scratchCam);
  return { x: ((scratchV.x + 1) / 2) * view.width, y: ((1 - scratchV.y) / 2) * view.height, behind: scratchV.z > 1 };
}

export function insideFree(view: FitView, q: { x: number; y: number; behind?: boolean }, margin = view.margin ?? EVENT_FRAME_MARGIN): boolean {
  const { insets } = view;
  if (view.avoid?.some((r) => q.x >= r.left && q.x <= r.right && q.y >= r.top && q.y <= r.bottom)) return false;
  return (
    !q.behind &&
    q.x >= insets.left + margin &&
    q.x <= view.width - insets.right - margin &&
    q.y >= insets.top + margin &&
    q.y <= view.height - insets.bottom - margin
  );
}

/**
 * Smallest pull-back (offset scale, 1 → maxScale) and a target between the focus and the points
 * at which the focus and every point sit inside the free area. Null when even `maxScale` cannot.
 * `offset` is the camera offset from its target at the player's zoom (direction is kept).
 */
export function fitGroundPoints(
  view: FitView,
  offset: THREE.Vector3,
  focus: GroundPoint | null,
  points: readonly GroundPoint[],
  maxScale = EVENT_FRAME_MAX_SCALE
): { target: GroundPoint; scale: number } | null {
  if (points.length === 0) return null;
  const all = focus ? [focus, ...points] : [...points];
  const minX = Math.min(...all.map((p) => p.x));
  const maxX = Math.max(...all.map((p) => p.x));
  const minZ = Math.min(...all.map((p) => p.z));
  const maxZ = Math.max(...all.map((p) => p.z));
  const center = { x: (minX + maxX) / 2, z: (minZ + maxZ) / 2 };
  const anchor = focus ?? center;
  // Aim at the pair's centre first, then lean toward the focus so the player keeps their bearings
  const leans = [1, 0.8, 1.2, 0.6, 1.4, 0.4, 0.2, 0];
  const scaled = new THREE.Vector3();
  for (let scale = 1; scale <= maxScale + 1e-6; scale += 0.04) {
    scaled.copy(offset).multiplyScalar(scale);
    for (const w of leans) {
      const target = { x: anchor.x + (center.x - anchor.x) * w, z: anchor.z + (center.z - anchor.z) * w };
      if (all.every((p) => insideFree(view, projectGround(view, target, scaled, p)))) {
        return { target, scale };
      }
    }
  }
  return null;
}

/**
 * Stations a board event changes and how to show them: `frame` pulls the camera back to include
 * them, `ping` only marks them (minimap and screen edge). Events at the station the train just
 * reached (buy, auction, rent) are on screen already and return null.
 * `actor` is the seat whose decision caused it (-1 when nobody chose it, e.g. bankruptcy).
 */
export function eventFocusStations(
  ev: DomainEvent,
  ownersBefore: Readonly<Record<string, number | null>>
): { actor: number; stations: string[]; mode: 'frame' | 'ping' } | null {
  switch (ev.type) {
    case 'FACILITY_BUILT':
    case 'PUBLIC_OFFERING_BOUGHT':
    case 'HQ_CHOSEN':
      return { actor: ev.playerIndex, stations: [ev.stationId], mode: 'frame' };
    case 'STATION_TAKEN_OVER':
      return { actor: ev.buyerIndex, stations: [ev.stationId], mode: 'frame' };
    case 'TRADE_ACCEPTED':
      return { actor: ev.targetIndex, stations: [...ev.offerStations, ...ev.requestStations], mode: 'frame' };
    case 'PLAYER_BANKRUPT': {
      const stations = Object.keys(ownersBefore).filter((id) => ownersBefore[id] === ev.playerIndex);
      return stations.length ? { actor: -1, stations, mode: 'frame' } : null;
    }
    case 'FACILITY_SOLD':
    case 'STATION_MORTGAGED':
    case 'STATION_REDEEMED':
      return { actor: ev.playerIndex, stations: [ev.stationId], mode: 'ping' };
    default:
      return null;
  }
}

/** Below this viewport width framing ignores the centre feedback card (see canvasFitView) */
export const FEEDBACK_AVOID_MIN_WIDTH = 640;

/** How long event playback waits for the camera to pull back before the board changes */
export const EVENT_FRAME_SETTLE_MS = 480;

export interface EventFrameApi {
  /**
   * Bring `points` into view next to the focused player if they are off screen and fit under the
   * zoom cap. Returns how long to wait before applying the change (0 when the camera did not move).
   */
  frame(points: GroundPoint[]): number;
}

/** Free area of the 3D canvas right now: HUD blocks and the centre feedback card taken out (DOM) */
/** HUD block rectangles relative to `box` (DOM) */
function hudRectsIn(box: DOMRect): ScreenRect[] {
  const rects: ScreenRect[] = [];
  document.querySelectorAll<HTMLElement>(HUD_OBSTACLE_SELECTOR).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    rects.push({ left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top });
  });
  return rects;
}

/** How far the HUD covers each edge of an element's box, in CSS px (DOM) */
export function elementHudInsets(el: HTMLElement): ScreenInsets | null {
  const box = el.getBoundingClientRect();
  if (box.width < 50 || box.height < 50) return null;
  return hudInsets(box.width, box.height, hudRectsIn(box));
}

export function canvasFitView(canvas: HTMLElement, fov: number): FitView | null {
  const box = canvas.getBoundingClientRect();
  if (box.width < 50 || box.height < 50) return null;
  const rects = hudRectsIn(box);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const card = feedbackCardRect(vw, vh);
  return {
    fov,
    width: box.width,
    height: box.height,
    insets: hudInsets(box.width, box.height, rects),
    // On a narrow screen the card spans the whole width and would leave only thin bands above
    // and below it; it fades after about a second while the wider view stays, so frame under it
    avoid:
      vw < FEEDBACK_AVOID_MIN_WIDTH
        ? []
        : [{ left: card.left - box.left, right: card.right - box.left, top: card.top - box.top, bottom: card.bottom - box.top }],
  };
}

export type BoardPingKind = 'build' | 'complex' | 'offering' | 'hq' | 'takeover' | 'trade' | 'bankrupt' | 'sell' | 'mortgage' | 'redeem';

/** A short-lived marker for a board event: pulses on the minimap and points at it from the screen edge */
export interface BoardPing {
  key: number;
  stationId: string;
  color: string;
  kind: BoardPingKind;
}

export function boardPingKind(ev: DomainEvent): BoardPingKind | null {
  switch (ev.type) {
    case 'FACILITY_BUILT':
      return ev.newLevel >= 5 ? 'complex' : 'build';
    case 'PUBLIC_OFFERING_BOUGHT':
      return 'offering';
    case 'HQ_CHOSEN':
      return 'hq';
    case 'STATION_TAKEN_OVER':
      return 'takeover';
    case 'TRADE_ACCEPTED':
      return 'trade';
    case 'PLAYER_BANKRUPT':
      return 'bankrupt';
    case 'FACILITY_SOLD':
      return 'sell';
    case 'STATION_MORTGAGED':
      return 'mortgage';
    case 'STATION_REDEEMED':
      return 'redeem';
    default:
      return null;
  }
}

/** Where an edge marker sits for a point outside the free area: on the free area's inner border, toward the point */
export function edgeAnchor(
  view: { width: number; height: number; insets: ScreenInsets },
  q: { x: number; y: number; behind?: boolean },
  pad: number
): { x: number; y: number; angle: number } | null {
  const L = view.insets.left;
  const R = view.width - view.insets.right;
  const T = view.insets.top;
  const B = view.height - view.insets.bottom;
  if (!q.behind && q.x >= L && q.x <= R && q.y >= T && q.y <= B) return null;
  const l = L + pad;
  const r = Math.max(l, R - pad);
  const t = T + pad;
  const b = Math.max(t, B - pad);
  const cx = (l + r) / 2;
  const cy = (t + b) / 2;
  let dx = q.x - cx;
  let dy = q.y - cy;
  if (q.behind) {
    dx = -dx;
    dy = -dy;
  }
  if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) dy = -1;
  const kx = dx > 0 ? (r - cx) / dx : dx < 0 ? (l - cx) / dx : Infinity;
  const ky = dy > 0 ? (b - cy) / dy : dy < 0 ? (t - cy) / dy : Infinity;
  const k = Math.min(kx, ky);
  return { x: cx + dx * k, y: cy + dy * k, angle: Math.atan2(dy, dx) };
}
