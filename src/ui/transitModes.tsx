import React from 'react';
import type { TransitMode } from '../core/types';
import { UiIcon, type UiIconName } from './icons';

/**
 * How each transit mode is told apart on the boards. Colour keeps naming the line; the mode only
 * changes the stroke's shape (render-only, see `SubwayLineSpec.mode`).
 */

/** One stroke of a run in the 2D full map, drawn bottom first */
export interface StrokeLayer2D {
  /** `null` takes the line colour */
  color: string | null;
  width: number;
  dash?: string;
  cap?: 'round' | 'butt';
}

/** Background of the 2D map stage, used to cut the tram's twin rails out of its stroke */
const STAGE_BG_2D = '#0b1220';
const ROAD_2D = '#475569';
const MARK_2D = '#e2e8f0';

/** Stroke layers for a run of `mode` whose metro stroke would be `w` wide (world units) */
export function transitStrokes2D(mode: TransitMode, w: number): StrokeLayer2D[] {
  switch (mode) {
    case 'tram':
      // Twin rails: a wide line with a dark core
      return [
        { color: null, width: w * 1.7 },
        { color: STAGE_BG_2D, width: w * 0.55 },
      ];
    case 'lrt':
      // Light rail: the line with a light dashed centre
      return [
        { color: null, width: w },
        { color: MARK_2D, width: w * 0.28, dash: `${w * 1.2} ${w * 1.2}` },
      ];
    case 'monorail':
      // A single beam: light beads along a slightly wider line
      return [
        { color: null, width: w * 1.25 },
        { color: MARK_2D, width: w * 0.5, dash: `0.001 ${w * 2.6}`, cap: 'round' },
      ];
    case 'brt':
      // A road with the line's colour as its lane marking
      return [
        { color: ROAD_2D, width: w * 2.6, cap: 'round' },
        { color: null, width: w * 0.7, dash: `${w * 2.2} ${w * 1.3}` },
      ];
    case 'ferry':
      // A sailing line across the water
      return [{ color: null, width: w * 0.8, dash: `${w * 2.4} ${w * 1.6}`, cap: 'round' }];
    default:
      return [{ color: null, width: w }];
  }
}

/** Route-chip icon for a mode; metro lines carry none */
export function transitModeIcon(mode: TransitMode | undefined): UiIconName | null {
  switch (mode) {
    case 'tram':
    case 'lrt':
      return 'modeLightRail';
    case 'monorail':
      return 'modeMonorail';
    case 'brt':
      return 'modeBus';
    case 'ferry':
      return 'modeFerry';
    default:
      return null;
  }
}

/** Mode icon inside a route chip (decorative: the chip names the line) */
export const RouteModeIcon: React.FC<{ mode: TransitMode | undefined }> = ({ mode }) => {
  const name = transitModeIcon(mode);
  return name ? <UiIcon name={name} size="1em" /> : null;
};
