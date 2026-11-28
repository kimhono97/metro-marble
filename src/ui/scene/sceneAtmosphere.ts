/**
 * Three-act 3D scene atmosphere (P-012): smoothly transitions the 3D board from
 * morning/day (Act A) -> golden dusk (Act B) -> city-accented neon night (Act C),
 * following the same match-progress curve as the three-act BGM (P-009).
 * Presentation-only: never touches src/core/ state or RNG.
 */
import type { BgmAct, GameState } from '../../core/types';
import { pickBgmAct } from '../../audio/bgmFlow';

export interface SceneAtmosphere {
  act: BgmAct;
  /** Canvas background & distance fog color */
  bg: string;
  /** Ground plane base color (clearly distinct per act even from top-down camera) */
  ground: string;
  /** Sky hemisphere tint washing upward-facing board surfaces */
  hemiSkyColor: string;
  /** Ground hemisphere bounce tint */
  hemiGroundColor: string;
  hemiIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  sunColor: string;
  sunIntensity: number;
  sunPosition: [number, number, number];
  /** City-specific neon/rim accent point light */
  accentColor: string;
  accentIntensity: number;
  /** Emissive intensity for owned station buildings (levels 1..4) */
  buildingGlow: number;
  /** Emissive intensity for complex crown (level 5) */
  crownGlow: number;
  /** Emissive intensity for train headlights */
  headlightGlow: number;
}

/** City-specific evening/night accent tint (unlisted cities fall back to cool blue) */
export const CITY_NIGHT_ACCENT: Readonly<Record<string, string>> = {
  seoul: '#38bdf8',     // Han River cyan-blue
  tokyo: '#f472b6',     // City-pop neon magenta
  beijing: '#f59e0b',   // Imperial warm amber
  moscow: '#a78bfa',    // Twilight violet
  singapore: '#2dd4bf', // Marina Bay teal
  london: '#fbbf24',    // Warm streetlamp gold
  berlin: '#60a5fa',    // Electric cobalt
  delhi: '#fb923c',     // Saffron twilight
};

const DEFAULT_ACCENT = '#60a5fa';

const ACT_BASE: Record<BgmAct, Omit<SceneAtmosphere, 'act' | 'accentColor'>> = {
  // Act A: crisp morning/daylight — noticeably brighter blue-slate sky & board
  A: {
    bg: '#233b5c',
    ground: '#223854',
    hemiSkyColor: '#bae6fd',
    hemiGroundColor: '#1e3a5f',
    hemiIntensity: 0.72,
    ambientColor: '#e0f2fe',
    ambientIntensity: 0.85,
    sunColor: '#fffbeb',
    sunIntensity: 1.55,
    sunPosition: [14, 38, -22],
    accentIntensity: 0.3,
    buildingGlow: 0.05,
    crownGlow: 0.4,
    headlightGlow: 0.9,
  },
  // Act B: golden sunset / dusk — warm twilight purple-amber sky & board wash
  B: {
    bg: '#2c182c',
    ground: '#2b1b2d',
    hemiSkyColor: '#fdba74',
    hemiGroundColor: '#3b1d36',
    hemiIntensity: 0.65,
    ambientColor: '#fed7aa',
    ambientIntensity: 0.64,
    sunColor: '#f97316',
    sunIntensity: 1.48,
    sunPosition: [-12, 24, -24],
    accentIntensity: 0.62,
    buildingGlow: 0.24,
    crownGlow: 0.75,
    headlightGlow: 1.6,
  },
  // Act C: deep neon night — dark midnight board, high-contrast glowing buildings & headlights
  C: {
    bg: '#050914',
    ground: '#080e1c',
    hemiSkyColor: '#38bdf8',
    hemiGroundColor: '#090d1a',
    hemiIntensity: 0.38,
    ambientColor: '#93c5fd',
    ambientIntensity: 0.42,
    sunColor: '#60a5fa',
    sunIntensity: 0.76,
    sunPosition: [10, 28, -22],
    accentIntensity: 1.25,
    buildingGlow: 0.46,
    crownGlow: 1.15,
    headlightGlow: 2.4,
  },
};

export function pickSceneAct(state: GameState): BgmAct {
  if (state.phase === 'CHOOSE_HQ') return 'A';
  const alive = state.players.filter((p) => !p.bankrupt).length;
  return pickBgmAct(state.round, state.rules.maxRounds, alive, state.players.length);
}

export function getSceneAtmosphere(act: BgmAct, cityId?: string): SceneAtmosphere {
  const base = ACT_BASE[act];
  const accentColor = (cityId && CITY_NIGHT_ACCENT[cityId]) || DEFAULT_ACCENT;
  return {
    act,
    ...base,
    accentColor,
  };
}
