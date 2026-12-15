import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  EVENT_FRAME_MAX_SCALE,
  eventFocusStations,
  feedbackCardRect,
  fitGroundPoints,
  FitView,
  hudInsets,
  insideFree,
  projectGround,
} from '../src/ui/scene/eventFraming';

const OFFSET = new THREE.Vector3(0, 14.5, 12.5);
const desktop = (avoid = false): FitView => ({
  fov: 44,
  width: 1280,
  height: 800,
  insets: { left: 286, right: 328, top: 80, bottom: 170 },
  avoid: avoid ? [feedbackCardRect(1280, 800)] : undefined,
});

describe('event framing (ISS-111)', () => {
  it('turns HUD blocks into insets of the free area', () => {
    const insets = hudInsets(1280, 800, [
      { left: 12, top: 80, right: 286, bottom: 760 }, // left player cards
      { left: 952, top: 78, right: 1268, bottom: 780 }, // right panel
      { left: 0, top: 0, right: 1280, bottom: 66 }, // top bar
      { left: 400, top: 640, right: 900, bottom: 790 }, // action dock
      { left: 0, top: 0, right: 1280, bottom: 800 }, // modal backdrop: ignored
      { left: -500, top: 0, right: -10, bottom: 800 }, // off canvas: ignored
    ]);
    expect(insets).toEqual({ left: 286, right: 328, top: 66, bottom: 160 });
  });

  it('never lets HUD insets eat the whole view', () => {
    const insets = hudInsets(390, 844, [
      { left: 0, top: 0, right: 300, bottom: 844 },
      { left: 100, top: 0, right: 390, bottom: 844 },
    ]);
    expect(insets.left + insets.right).toBeLessThanOrEqual(390 * (2 / 3) + 1e-6);
  });

  it('keeps the zoom when both points already fit', () => {
    const fit = fitGroundPoints(desktop(), OFFSET, { x: 0, z: 0 }, [{ x: 2, z: 1 }]);
    expect(fit?.scale).toBe(1);
  });

  it('pulls back just enough for a nearby off-screen station, keeping both inside', () => {
    const view = desktop();
    const focus = { x: 0, z: 0 };
    const station = { x: 14, z: -4 };
    expect(insideFree(view, projectGround(view, focus, OFFSET, station))).toBe(false);
    const fit = fitGroundPoints(view, OFFSET, focus, [station]);
    expect(fit).not.toBeNull();
    expect(fit!.scale).toBeGreaterThan(1);
    expect(fit!.scale).toBeLessThanOrEqual(EVENT_FRAME_MAX_SCALE);
    const scaled = OFFSET.clone().multiplyScalar(fit!.scale);
    for (const p of [focus, station]) {
      expect(insideFree(view, projectGround(view, fit!.target, scaled, p))).toBe(true);
    }
  });

  it('gives up beyond the zoom cap', () => {
    expect(fitGroundPoints(desktop(), OFFSET, { x: 0, z: 0 }, [{ x: 60, z: 30 }])).toBeNull();
  });

  it('keeps framed stations out from under the centre feedback card', () => {
    const view = desktop(true);
    const card = feedbackCardRect(1280, 800);
    expect(insideFree(view, { x: (card.left + card.right) / 2, y: (card.top + card.bottom) / 2 })).toBe(false);
    const fit = fitGroundPoints(view, OFFSET, { x: 0, z: 0 }, [{ x: 10, z: 2 }]);
    expect(fit).not.toBeNull();
    const scaled = OFFSET.clone().multiplyScalar(fit!.scale);
    const q = projectGround(view, fit!.target, scaled, { x: 10, z: 2 });
    expect(q.x >= card.left && q.x <= card.right && q.y >= card.top && q.y <= card.bottom).toBe(false);
  });

  it('frames builds, offerings, takeovers, trades and bankruptcies; only pings mortgages and sales', () => {
    const owners = { a: 1, b: 2, c: 1, d: null };
    expect(eventFocusStations({ type: 'FACILITY_BUILT', playerIndex: 1, stationId: 'a', newLevel: 2, cost: 10 }, owners)).toEqual({
      actor: 1,
      stations: ['a'],
      mode: 'frame',
    });
    expect(
      eventFocusStations(
        { type: 'TRADE_ACCEPTED', proposerIndex: 1, targetIndex: 2, offerStations: ['a'], offerCash: 0, requestStations: ['b'], requestCash: 0 },
        owners
      )
    ).toEqual({ actor: 2, stations: ['a', 'b'], mode: 'frame' });
    expect(eventFocusStations({ type: 'PLAYER_BANKRUPT', playerIndex: 1, creditorIndex: null }, owners)).toEqual({
      actor: -1,
      stations: ['a', 'c'],
      mode: 'frame',
    });
    expect(eventFocusStations({ type: 'STATION_MORTGAGED', playerIndex: 2, stationId: 'b', amount: 5 }, owners)?.mode).toBe('ping');
    expect(eventFocusStations({ type: 'RENT_PAID', payerIndex: 0, ownerIndex: 1, stationId: 'a', amount: 5 }, owners)).toBeNull();
  });
});
