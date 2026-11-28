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
  /** Ground plane base color */
  ground: string;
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
  // Act A: crisp morning/daylight dark-slate — bright, clear, easy to read
  A: {
    bg: '#132036',
    ground: '#192942',
    ambientColor: '#dbeafe',
    ambientIntensity: 0.86,
    sunColor: '#fff7ed',
    sunIntensity: 1.38,
    sunPosition: [18, 38, 18],
    accentIntensity: 0.36,
    buildingGlow: 0.06,
    crownGlow: 0.42,
    headlightGlow: 1.0,
  },
  // Act B: warm golden dusk — low sun angle, buildings begin to glow
  B: {
    bg: '#181326',
    ground: '#1d1a30',
    ambientColor: '#fed7aa',
    ambientIntensity: 0.66,
    sunColor: '#fb923c',
    sunIntensity: 1.26,
    sunPosition: [-22, 20, 22],
    accentIntensity: 0.58,
    buildingGlow: 0.2,
    crownGlow: 0.68,
    headlightGlow: 1.5,
  },
  // Act C: deep neon night — high contrast tracks, glowing buildings & headlights
  C: {
    bg: '#070c18',
    ground: '#0c1324',
    ambientColor: '#93c5fd',
    ambientIntensity: 0.5,
    sunColor: '#60a5fa',
    sunIntensity: 0.86,
    sunPosition: [10, 28, -18],
    accentIntensity: 0.96,
    buildingGlow: 0.4,
    crownGlow: 1.05,
    headlightGlow: 2.2,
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
