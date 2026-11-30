import { describe, expect, it } from 'vitest';
import type { SubwayLineSpec } from '../src/core/types';
import { lineRuns, lineViewAt, lineViewsServing } from '../src/ui/lineSegments';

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
    expect(lineRuns(plain)).toEqual([{ key: 'RING', color: '#000000', stations: ['a', 'b', 'c', 'd', 'e', 'f', 'a'] }]);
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
