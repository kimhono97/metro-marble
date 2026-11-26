import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  loadRecentRoomCode,
  normalizeRoomCode,
  saveRecentRoomCode,
} from '../src/storage/recentRoomStorage';

function stubStorage(): Map<string, string> {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  });
  return store;
}

describe('recent room code storage', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('normalizes codes like the join form and rejects junk', () => {
    expect(normalizeRoomCode(' a7k2p9 ')).toBe('A7K2P9');
    expect(normalizeRoomCode('abc')).toBeNull();
    expect(normalizeRoomCode('AB-123')).toBeNull();
    expect(normalizeRoomCode(null)).toBeNull();
  });

  it('round-trips the most recently joined room', () => {
    stubStorage();
    expect(loadRecentRoomCode()).toBeNull();
    saveRecentRoomCode('abc123');
    saveRecentRoomCode('xyz789');
    expect(loadRecentRoomCode()).toBe('XYZ789');
  });

  it('ignores a corrupted stored value', () => {
    const store = stubStorage();
    store.set('metro-marble:recent-room:v1', '<script>');
    expect(loadRecentRoomCode()).toBeNull();
  });

  it('survives unavailable storage', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    });
    expect(() => saveRecentRoomCode('ABC123')).not.toThrow();
    expect(loadRecentRoomCode()).toBeNull();
  });
});
