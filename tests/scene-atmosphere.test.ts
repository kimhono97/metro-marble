import { describe, expect, it } from 'vitest';
import { CLASSIC_RULES, createGame } from '../src/core';
import { CITY_MAPS } from '../src/maps';
import { SEOUL_MAP } from '../src/maps/seoul/seoulMap';
import {
  CITY_NIGHT_ACCENT,
  getSceneAtmosphere,
  pickSceneAct,
} from '../src/ui/scene/sceneAtmosphere';

describe('Three-act 3D scene atmosphere (P-012)', () => {
  it('follows Act A -> B -> C across HQ selection, mid-game, and finale', () => {
    const { state } = createGame(
      SEOUL_MAP,
      [
        { id: 'p0', name: 'A', color: '#ef4444' },
        { id: 'p1', name: 'B', color: '#f59e0b' },
        { id: 'p2', name: 'C', color: '#22c55e' },
        { id: 'p3', name: 'D', color: '#a855f7' },
      ],
      1,
      { ...CLASSIC_RULES, maxRounds: 30 }
    );
    expect(pickSceneAct(state)).toBe('A');
    expect(pickSceneAct({ ...state, phase: 'PRE_ROLL', round: 1 })).toBe('A');
    expect(pickSceneAct({ ...state, phase: 'PRE_ROLL', round: 15 })).toBe('B');
    expect(pickSceneAct({ ...state, phase: 'PRE_ROLL', round: 26 })).toBe('C');
  });

  it('brightens building/headlight glow and deepens sky from A -> B -> C', () => {
    const a = getSceneAtmosphere('A', 'tokyo');
    const b = getSceneAtmosphere('B', 'tokyo');
    const c = getSceneAtmosphere('C', 'tokyo');
    expect(a.buildingGlow).toBeLessThan(b.buildingGlow);
    expect(b.buildingGlow).toBeLessThan(c.buildingGlow);
    expect(a.headlightGlow).toBeLessThan(b.headlightGlow);
    expect(b.headlightGlow).toBeLessThan(c.headlightGlow);
    expect(a.accentIntensity).toBeLessThan(c.accentIntensity);
    expect(c.accentColor).toBe(CITY_NIGHT_ACCENT.tokyo);
  });

  it('defines a night accent for every shipped city and falls back cleanly for unlisted ones', () => {
    for (const map of CITY_MAPS) {
      expect(CITY_NIGHT_ACCENT[map.id], `missing accent for ${map.id}`).toBeDefined();
    }
    expect(getSceneAtmosphere('C', 'casablanca').accentColor).toMatch(/^#[0-9a-f]{6}$/i);
  });
});
