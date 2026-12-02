import { describe, expect, it } from 'vitest';
import type { SubwayLineSpec } from '../src/core/types';
import { lineRuns, lineViewAt, lineViewsServing } from '../src/ui/lineSegments';
import { getCityMapById } from '../src/maps';
import { transitModeIcon, transitStrokes2D } from '../src/ui/transitModes';

const ring: SubwayLineSpec = {
  id: 'RING',
  name: 'Ring',
  color: '#000000',
  isLoop: true,
  stations: ['a', 'b', 'c', 'd', 'e', 'f'],
  segments: [
    { id: 'x', from: 'a', name: 'X', color: '#111111' },
    { id: 'y', from: 'c', name: 'Y', color: '#222222' },
    { id: 'z', from: 'e', name: 'Z', color: '#333333' },
  ],
};

describe('stitched loop segments (render only)', () => {
  it('splits the loop into joined colour runs that cover every edge once', () => {
    const runs = lineRuns(ring);
    expect(runs.map((r) => r.stations)).toEqual([
      ['a', 'b', 'c'],
      ['c', 'd', 'e'],
      ['e', 'f', 'a'],
    ]);
    expect(runs.map((r) => r.color)).toEqual(['#111111', '#222222', '#333333']);
    const edges = runs.reduce((n, r) => n + r.stations.length - 1, 0);
    expect(edges).toBe(ring.stations.length);
  });

  it('keeps a plain loop as one closed run and a plain line as one open run', () => {
    const plain = { ...ring, segments: undefined };
    expect(lineRuns(plain)).toEqual([{ key: 'RING', color: '#000000', stations: ['a', 'b', 'c', 'd', 'e', 'f', 'a'], mode: 'metro' }]);
    const branch = { ...plain, isLoop: false };
    expect(lineRuns(branch)[0].stations).toEqual(['a', 'b', 'c', 'd', 'e', 'f']);
  });

  it('labels a train by the segment it is about to run on', () => {
    expect(lineViewAt(ring, 'b', 1)?.name).toBe('X');
    expect(lineViewAt(ring, 'c', 1)?.name).toBe('Y');
    expect(lineViewAt(ring, 'c', -1)?.name).toBe('X');
    expect(lineViewAt(ring, 'a', -1)?.name).toBe('Z');
    expect(lineViewAt(ring, 'a', 1)?.color).toBe('#111111');
  });

  it('shows both segments at a joint and one elsewhere', () => {
    expect(lineViewsServing(ring, 'c').map((l) => l.name)).toEqual(['X', 'Y']);
    expect(lineViewsServing(ring, 'd').map((l) => l.name)).toEqual(['Y']);
    expect(lineViewsServing({ ...ring, segments: undefined }, 'd').map((l) => l.name)).toEqual(['Ring']);
  });
});

describe('transit modes (render only)', () => {
  const mixed: SubwayLineSpec = {
    ...ring,
    mode: 'lrt',
    segments: [
      { id: 'x', from: 'a', name: 'X', color: '#111111', mode: 'monorail' },
      { id: 'y', from: 'c', name: 'Y', color: '#222222' },
      { id: 'z', from: 'e', name: 'Z', color: '#333333', mode: 'metro' },
    ],
  };

  it('gives each run its segment mode, else the line mode, else metro', () => {
    expect(lineRuns(mixed).map((r) => r.mode)).toEqual(['monorail', 'lrt', 'metro']);
    expect(lineRuns(ring).map((r) => r.mode)).toEqual(['metro', 'metro', 'metro']);
    expect(lineRuns({ ...ring, segments: undefined, mode: 'ferry' })[0].mode).toBe('ferry');
  });

  it('labels a route chip with the mode of the segment ahead', () => {
    expect(lineViewAt(mixed, 'a', 1)?.mode).toBe('monorail');
    expect(lineViewAt(mixed, 'c', 1)?.mode).toBe('lrt');
    expect(lineViewAt(mixed, 'c', -1)?.mode).toBe('monorail');
  });

  it('draws every mode with its own 2D strokes and gives non-metro modes a chip icon', () => {
    const modes = ['metro', 'tram', 'lrt', 'monorail', 'brt', 'ferry'] as const;
    const looks = modes.map((m) => JSON.stringify(transitStrokes2D(m, 0.2)));
    expect(new Set(looks).size).toBe(modes.length);
    expect(transitModeIcon('metro')).toBeNull();
    expect(transitModeIcon(undefined)).toBeNull();
    for (const m of modes.slice(1)) expect(transitModeIcon(m)).not.toBeNull();
  });

  it('tags the non-metro lines of the shipped maps', () => {
    const modeOf = (mapId: string, lineId: string) => getCityMapById(mapId).lines.find((l) => l.id === lineId)?.mode;
    for (const id of ['RING', 'T2', 'T3', 'T4']) expect(modeOf('casablanca', id)).toBe('tram');
    expect(modeOf('newyork', 'FERRY')).toBe('ferry');
    expect(modeOf('bangkok', 'BOAT')).toBe('ferry');
    expect(modeOf('london', 'DLR')).toBe('lrt');
    expect(modeOf('cairo', 'BRT')).toBe('brt');
    expect(modeOf('sydney', 'L1')).toBe('lrt');
    expect(modeOf('sydney', 'F3')).toBe('ferry');
  });
});
