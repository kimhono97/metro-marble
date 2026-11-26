/**
 * Three-act BGM flow (P-009 prototype): which act should play at a given point of a game.
 * A (traditional) for the first third, B (modern) in the middle, C (finale) for the last 20 % of
 * rounds — or as soon as only two operators are left in a game that started with more.
 * The tracks of each act come from the map (`CityMapSpec.bgm.acts`).
 */
import type { BgmAct } from '../core/types';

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
