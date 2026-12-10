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
  madrid: '#f43f5e',    // Warm Madrid crimson-coral
  newyork: '#4ade80',   // Statue of Liberty copper-patina green
  mexicocity: '#e4007c', // Rosa mexicano
  bangkok: '#e879f9',   // Orchid fuchsia (pink taxis, night markets)
  paris: '#818cf8',     // L'heure bleue periwinkle over the Seine
  riyadh: '#10b981',    // Emerald (the flag green over the desert night)
  cairo: '#e0b45c',     // Sandstone gold (floodlit limestone of the Giza plateau)
  casablanca: '#a3e635', // Mint-tea lime over the white city
  saopaulo: '#fde047',   // Ipê-amarelo lemon over the grey garoa
  sydney: '#c084fc',     // Jacaranda lilac over the harbour lights
  santiago: '#fb923c',   // Andean copper dusk against the Cordillera snowline
  taipei: '#ef4444',     // Temple-lantern red over the night markets
  milan: '#f9a8d4',      // Candoglia-marble rose: the Duomo's pink-veined stone under floodlights
};

const DEFAULT_ACCENT = '#60a5fa';

const ACT_BASE: Record<BgmAct, Omit<SceneAtmosphere, 'act' | 'accentColor'>> = {
  // Act A: crisp morning/daylight — bright neutral-cool sky & board, true albedo colors
  A: {
    bg: '#233b5c',
    ground: '#223854',
    hemiSkyColor: '#e2f1ff',
    hemiGroundColor: '#253952',
    hemiIntensity: 0.65,
    ambientColor: '#f8fafc',
    ambientIntensity: 0.88,
    sunColor: '#fffdf7',
    sunIntensity: 1.45,
    sunPosition: [14, 38, -22],
    accentIntensity: 0.22,
    buildingGlow: 0.08,
    crownGlow: 0.42,
    headlightGlow: 0.9,
  },
  // Act B: golden sunset / dusk — warm sky & water reflection, neutral-warm key so red/purple stay distinct
  B: {
    bg: '#2c182c',
    ground: '#2b1b2d',
    hemiSkyColor: '#fde4cf',
    hemiGroundColor: '#362234',
    hemiIntensity: 0.56,
    ambientColor: '#fff3e6',
    ambientIntensity: 0.72,
    sunColor: '#ffb370',
    sunIntensity: 1.35,
    sunPosition: [-12, 24, -24],
    accentIntensity: 0.34,
    buildingGlow: 0.28,
    crownGlow: 0.78,
    headlightGlow: 1.6,
  },
  // Act C: deep neon night — dark midnight sky/board, neutral moonlight + self-colored emissive so player hues stay vivid
  C: {
    bg: '#050914',
    ground: '#080e1c',
    hemiSkyColor: '#cbd5e1',
    hemiGroundColor: '#0c1324',
    hemiIntensity: 0.36,
    ambientColor: '#e2e8f0',
    ambientIntensity: 0.52,
    sunColor: '#dbeafe',
    sunIntensity: 0.72,
    sunPosition: [10, 28, -22],
    accentIntensity: 0.55,
    buildingGlow: 0.48,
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
