import { describe, expect, it } from 'vitest';
import {
  advanceShuffle,
  currentTrack,
  shuffleRound,
  startShuffle,
  upcomingTrack,
  type RandomFn,
} from '../src/ui/lobby/shufflePlaylist';

/** Small seeded generator (mulberry32) so failures reproduce */
function seeded(seed: number): RandomFn {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TRACKS = Array.from({ length: 48 }, (_, i) => `track${i}`);

describe('sound room shuffle order', () => {
  it('plays every track exactly once per round', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const order = shuffleRound(TRACKS, seeded(seed));
      expect(order).toHaveLength(TRACKS.length);
      expect(new Set(order).size).toBe(TRACKS.length);
      expect([...order].sort()).toEqual([...TRACKS].sort());
    }
  });

  it('drops duplicate entries from the input', () => {
    expect(shuffleRound(['a', 'b', 'a', 'c', 'b'], seeded(3)).sort()).toEqual(['a', 'b', 'c']);
  });

  it('does not start a round with the avoided track, even when the draw puts it first', () => {
    // random() = 0 leaves Fisher–Yates' first slot on the last swapped item; pick the item that lands there
    const zero: RandomFn = () => 0;
    const naturalFirst = shuffleRound(['a', 'b', 'c', 'd'], zero)[0];
    const order = shuffleRound(['a', 'b', 'c', 'd'], zero, naturalFirst);
    expect(order[0]).not.toBe(naturalFirst);
    expect([...order].sort()).toEqual(['a', 'b', 'c', 'd']);
    for (let seed = 1; seed <= 200; seed++) {
      expect(shuffleRound(['x', 'y'], seeded(seed), 'x')[0]).toBe('y');
    }
  });

  it('never repeats the previous track at a round boundary, and each round is complete', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const random = seeded(seed);
      let state = startShuffle(TRACKS, random);
      const played: string[] = [currentTrack(state)!];
      const rounds = 6;
      while (played.length < TRACKS.length * rounds) {
        const expected = upcomingTrack(state);
        state = advanceShuffle(state, TRACKS, random);
        expect(currentTrack(state)).toBe(expected);
        played.push(currentTrack(state)!);
      }
      expect(state.round).toBe(rounds);
      for (let r = 0; r < rounds; r++) {
        const round = played.slice(r * TRACKS.length, (r + 1) * TRACKS.length);
        expect(new Set(round).size).toBe(TRACKS.length);
      }
      for (let i = 1; i < played.length; i++) {
        expect(played[i]).not.toBe(played[i - 1]);
      }
    }
  });

  it('shows the next round’s first track before the round ends', () => {
    const random = seeded(7);
    let state = startShuffle(['a', 'b', 'c'], random);
    expect(state.nextRound).toBeNull();
    state = advanceShuffle(advanceShuffle(state, ['a', 'b', 'c'], random), ['a', 'b', 'c'], random);
    expect(state.index).toBe(2);
    expect(state.nextRound).not.toBeNull();
    expect(upcomingTrack(state)).toBe(state.nextRound![0]);
    expect(upcomingTrack(state)).not.toBe(currentTrack(state));
  });

  it('does not open with the track that was playing when shuffle was turned on', () => {
    for (let seed = 1; seed <= 100; seed++) {
      expect(currentTrack(startShuffle(TRACKS, seeded(seed), 'track5'))).not.toBe('track5');
    }
  });

  it('copes with one-track and empty playlists', () => {
    const random = seeded(1);
    const one = startShuffle(['solo'], random, 'solo');
    expect(currentTrack(one)).toBe('solo');
    expect(upcomingTrack(one)).toBe('solo');
    expect(currentTrack(advanceShuffle(one, ['solo'], random))).toBe('solo');
    const empty = startShuffle<string>([], random);
    expect(currentTrack(empty)).toBeUndefined();
    expect(upcomingTrack(empty)).toBeUndefined();
    expect(advanceShuffle(empty, [], random)).toBe(empty);
  });
});
