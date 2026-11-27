/**
 * Three-act BGM flow (P-009): which act should play at a given point of a game.
 * A (traditional) for the first third, B (modern) in the middle, C (finale) for the last 20 % of
 * rounds — or as soon as only two operators are left in a game that started with more.
 * The tracks of each act come from the map (`CityMapSpec.bgm.acts`); the player picks a style
 * in the audio settings (`AudioPrefs.bgmStyle`).
 */
import type { BgmAct, BgmThemeId, CityMapSpec } from '../core/types';
import type { BgmStyle } from './soundEngine';

export type { BgmAct };

export function pickBgmAct(
  round: number,
  maxRounds: number,
  alivePlayers: number,
  totalPlayers: number
): BgmAct {
  const max = Math.max(1, maxRounds);
  const aEnd = Math.ceil(max / 3);
  const cStart = max - Math.ceil(max * 0.2) + 1;
  if (round >= cStart || (totalPlayers > 2 && alivePlayers <= 2)) return 'C';
  if (round <= aEnd) return 'A';
  return 'B';
}

/** Point of the game the music follows; null before the first round (HQ choice) */
export interface BgmGameProgress {
  round: number;
  maxRounds: number;
  alivePlayers: number;
  totalPlayers: number;
}

/** Act for a style: flow follows the game (act A before round 1), the fixed styles hold A or B */
export function selectBgmAct(style: BgmStyle, progress: BgmGameProgress | null): BgmAct {
  if (style === 'traditional') return 'A';
  if (style === 'modern') return 'B';
  if (!progress) return 'A';
  return pickBgmAct(progress.round, progress.maxRounds, progress.alivePlayers, progress.totalPlayers);
}

/**
 * In-game theme for a map: its act for the style, or the map's single theme when it has no acts.
 * Null when the map has no procedural BGM spec (the caller falls back to the default theme).
 */
export function selectBgmTheme(
  bgm: CityMapSpec['bgm'],
  style: BgmStyle,
  progress: BgmGameProgress | null
): BgmThemeId | null {
  if (!bgm) return null;
  if (!bgm.acts) return bgm.theme;
  return bgm.acts[selectBgmAct(style, progress)];
}

/** Themes worth rendering ahead for a style (flow pre-renders the later acts) */
export function bgmThemesToPrefetch(bgm: CityMapSpec['bgm'], style: BgmStyle): BgmThemeId[] {
  if (!bgm?.acts || style !== 'flow') return [];
  return [bgm.acts.B, bgm.acts.C];
}
