import { describe, expect, it } from 'vitest';
import { midi, seq, stepsToNextNote } from '../src/audio/bgmScore';
import { pickBgmAct } from '../src/audio/bgmFlow';
import { TOKYO_ACT_A, TOKYO_ACT_A_V1_MELODY } from '../src/audio/tracks/tokyoActs';
import { CITY_ACT_PATTERNS, CityActTheme } from '../src/audio/tracks';
import { CITY_MAPS } from '../src/maps';
import { encodeWav } from '../src/audio/wav';

describe('BGM score notation', () => {
  it('parses note names, numbers, rests and bar lines', () => {
    expect(midi('C4')).toBe(60);
    expect(midi('D4')).toBe(62);
    expect(midi('F#5')).toBe(78);
    expect(midi('Bb3')).toBe(58);
    expect(seq('D4 . | 64 .')).toEqual([62, null, 64, null]);
  });

  it('measures the gap to the next note cyclically', () => {
    const lane = seq('D4 . . E4');
    expect(stepsToNextNote(lane, 0, 8)).toBe(3);
    expect(stepsToNextNote(lane, 3, 8)).toBe(1);
  });
});

describe('City three-act tracks (P-009)', () => {
  for (const [id, act] of Object.entries(CITY_ACT_PATTERNS)) {
    it(`${id} is whole bars with every lane fitting the loop`, () => {
      const bar = act.barSteps ?? 16;
      expect(act.melody.length % bar).toBe(0);
      const lanes: Array<{ length: number }> = [act.bass, act.harmony ?? [], act.chords ?? [], act.perc ?? []];
      for (const k of [act.kit?.kick, act.kit?.snare, act.kit?.hat]) if (k) lanes.push(k);
      for (const lane of lanes) {
        if (lane.length === 0) continue;
        expect(act.melody.length % lane.length).toBe(0);
      }
    });

    it(`${id} keeps every pitch in a playable range`, () => {
      const tr = act.transpose ?? 0;
      const notes = [
        ...act.melody,
        ...(act.harmony ?? []),
        ...act.bass,
        ...(act.chords ?? []).flatMap((c) => c ?? []),
      ].filter((n): n is number => n !== null);
      for (const n of notes) {
        expect(n + tr).toBeGreaterThanOrEqual(33);
        expect(n + tr).toBeLessThanOrEqual(96);
      }
    });

    it(`${id} loops for roughly 25–60 seconds`, () => {
      const sec = (act.melody.length * act.tempoMs) / 1000;
      expect(sec).toBeGreaterThanOrEqual(25);
      expect(sec).toBeLessThanOrEqual(60);
    });
  }

  it('every map act points at a registered track, and the finale reuses the traditional melody', () => {
    for (const map of CITY_MAPS) {
      const acts = map.bgm?.acts;
      if (!acts) continue;
      const [a, b, c] = [acts.A, acts.B, acts.C].map((id) => CITY_ACT_PATTERNS[id as CityActTheme]);
      expect(a && b && c, map.id).toBeTruthy();
      // Tokyo's finale keeps the first Act A melody (only Act A was re-timed after listening)
      expect(c.melody, map.id).toEqual(map.id === 'tokyo' ? TOKYO_ACT_A_V1_MELODY : a.melody);
    }
  });

  it('Tokyo act A keeps one groove: every phrase uses the rhythm grid of the opening phrase', () => {
    const onsets = (lane: (number | null)[], bar: number) =>
      lane.slice(bar * 16, bar * 16 + 16).map((n) => (n === null ? '.' : 'x')).join('');
    for (const lane of [TOKYO_ACT_A.melody, TOKYO_ACT_A.harmony ?? [], TOKYO_ACT_A.bass]) {
      for (let bar = 4; bar < 16; bar++) {
        expect(onsets(lane, bar)).toBe(onsets(lane, bar % 4));
      }
    }
  });
});

describe('Three-act flow', () => {
  it('splits a 30-round game into rounds 1–10 / 11–24 / 25–30', () => {
    expect(pickBgmAct(1, 30, 4, 4)).toBe('A');
    expect(pickBgmAct(10, 30, 4, 4)).toBe('A');
    expect(pickBgmAct(11, 30, 4, 4)).toBe('B');
    expect(pickBgmAct(24, 30, 4, 4)).toBe('B');
    expect(pickBgmAct(25, 30, 4, 4)).toBe('C');
  });

  it('splits a 20-round game into rounds 1–7 / 8–16 / 17–20', () => {
    expect(pickBgmAct(7, 20, 4, 4)).toBe('A');
    expect(pickBgmAct(8, 20, 4, 4)).toBe('B');
    expect(pickBgmAct(16, 20, 4, 4)).toBe('B');
    expect(pickBgmAct(17, 20, 4, 4)).toBe('C');
  });

  it('jumps to the finale when two operators remain, but not in a two-player game', () => {
    expect(pickBgmAct(3, 30, 2, 4)).toBe('C');
    expect(pickBgmAct(3, 30, 2, 2)).toBe('A');
  });
});

describe('WAV export (BGM lab)', () => {
  it('writes a mono 16-bit PCM file with the loop repeated', async () => {
    const samples = new Float32Array([0, 0.5, -0.5, 0.25]);
    const blob = encodeWav(samples, 44100, 2);
    expect(blob.size).toBe(44 + samples.length * 2 * 2);
    const view = new DataView(await blob.arrayBuffer());
    const tag = (o: number) => String.fromCharCode(...[0, 1, 2, 3].map((i) => view.getUint8(o + i)));
    expect(tag(0)).toBe('RIFF');
    expect(tag(8)).toBe('WAVE');
    expect(view.getUint16(22, true)).toBe(1); // mono
    expect(view.getUint32(24, true)).toBe(44100);
    expect(view.getUint16(34, true)).toBe(16);
  });
});
