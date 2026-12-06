import { CityMapSpec } from '../core';

export type MapComplexityTier = 'simple' | 'moderate' | 'complex' | 'extreme';

export interface MapComplexityInfo {
  tier: MapComplexityTier;
  /** 1 = simple, 2 = moderate, 3 = complex, 4 = extreme */
  level: 1 | 2 | 3 | 4;
  score: number;
  lineCount: number;
  transferCount: number;
  multiTransferCount: number;
}

/**
 * Derive a city map's network complexity purely from its `CityMapSpec` topology
 * (line count, transfer stations, and 3+ line hubs) so newly added cities are
 * classified automatically without manual tagging.
 */
export function computeMapComplexity(map: CityMapSpec): MapComplexityInfo {
  const lineCount = Object.keys(map.lines).length;
  const stationLines = new Map<string, number>();

  for (const line of Object.values(map.lines)) {
    for (const sid of new Set(line.stations)) {
      stationLines.set(sid, (stationLines.get(sid) ?? 0) + 1);
    }
  }

  let transferCount = 0;
  let multiTransferCount = 0;
  for (const sid of Object.keys(map.stations)) {
    const deg = stationLines.get(sid) ?? 0;
    if (deg >= 2) transferCount += 1;
    if (deg >= 3) multiTransferCount += 1;
  }

  const score = +(lineCount + transferCount * 0.35 + multiTransferCount * 0.5).toFixed(2);
  const tier: MapComplexityTier =
    score < 12 ? 'simple' : score < 22 ? 'moderate' : score < 32 ? 'complex' : 'extreme';
  const level: 1 | 2 | 3 | 4 =
    tier === 'simple' ? 1 : tier === 'moderate' ? 2 : tier === 'complex' ? 3 : 4;

  return { tier, level, score, lineCount, transferCount, multiTransferCount };
}
