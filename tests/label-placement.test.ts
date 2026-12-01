import { describe, expect, it } from 'vitest';
import { createGame, getCurrentPrice } from '../src/core';
import { AVAILABLE_LOCALES, formatCurrency, getLocalizedStationName } from '../src/i18n';
import { CITY_MAPS } from '../src/maps';
import {
  Box,
  boxesOverlapArea,
  computeLabelPlacements,
  estimateTextEm,
  LabelText,
} from '../src/ui/overview/labelPlacement';

const FONT = 0.6; // desktop 2D map label size

function layout(mapId: string, locale: (typeof AVAILABLE_LOCALES)[number]['code']) {
  const map = CITY_MAPS.find((m) => m.id === mapId)!;
  const { state } = createGame(map, [0, 1, 2, 3].map((i) => ({ id: `p${i}`, name: `P${i}`, color: '#888' })), 7);
  const cells = Object.values(map.stations).filter((s) => s.isCell);
  const texts: Record<string, LabelText> = {};
  for (const st of cells) {
    texts[st.id] = {
      name: getLocalizedStationName(st, locale),
      price: formatCurrency(getCurrentPrice(state, map, st.id), map, locale),
      joiner: locale === 'ar' ? '، ' : ' ',
    };
  }
  const xs = cells.map((s) => s.x);
  const zs = cells.map((s) => s.z);
  const all = Object.values(map.stations);
  const frame: Box = {
    x0: Math.min(...all.map((s) => s.x)) - 2.6,
    y0: Math.min(...all.map((s) => s.z)) - 2.6,
    x1: Math.max(...all.map((s) => s.x)) + 2.6,
    y1: Math.max(...all.map((s) => s.z)) + 2.6,
  };
  expect(xs.length).toBe(zs.length);
  const sites = cells.map((s) => ({ id: s.id, x: s.x, z: s.z }));
  const placements = computeLabelPlacements(sites, texts, { fontSize: FONT, playerMarkerBoxes: [], frame });
  return { sites, texts, placements };
}

function placedBoxes(mapId: string, locale: (typeof AVAILABLE_LOCALES)[number]['code']) {
  const { sites, placements } = layout(mapId, locale);
  return sites.map((s) => ({ id: s.id, box: placements[s.id].box }));
}

describe('2D map label placement (ISS-032)', () => {
  it('estimates wide scripts wider than Latin and Cyrillic', () => {
    expect(estimateTextEm('東京')).toBeCloseTo(2 * estimateTextEm('東'), 5);
    expect(estimateTextEm('서울역')).toBeGreaterThan(estimateTextEm('abc') * 1.5);
    expect(estimateTextEm('Киевская')).toBeLessThan(estimateTextEm('東京東京東京'));
    // Devanagari vowel signs barely add width
    expect(estimateTextEm('दिल्ली')).toBeLessThan(estimateTextEm('abcdef'));
    // Thai vowel and tone marks stack above or below the consonant
    expect(estimateTextEm('นิฮมบาชิ')).toBe(estimateTextEm('นฮมบาช'));
    // Measured 3.14 em in Noto Sans Thai bold; the table stays within the safety margin above it
    expect(estimateTextEm('อิจิงายะ')).toBeGreaterThan(3.14);
    expect(estimateTextEm('อิจิงายะ')).toBeLessThan(3.14 * 1.25);
    // Arabic: measured 6.65 em (المتحف الوطني) and 1.99 em (الملز) in Noto Sans Arabic bold
    expect(estimateTextEm('المتحف الوطني')).toBeGreaterThan(6.65);
    expect(estimateTextEm('المتحف الوطني')).toBeLessThan(6.65 * 1.25);
    expect(estimateTextEm('الملز')).toBeGreaterThan(1.99 * 0.95);
    // harakat take no width
    expect(estimateTextEm('مُحَمَّد')).toBe(estimateTextEm('محمد'));
  });

  it('is deterministic', () => {
    expect(layout('moscow', 'ru').placements).toEqual(layout('moscow', 'ru').placements);
  });

  for (const map of CITY_MAPS) {
    it(`${map.id}: labels do not overlap each other in any locale`, () => {
      for (const { code } of AVAILABLE_LOCALES) {
        const boxes = placedBoxes(map.id, code);
        const offenders: string[] = [];
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            // Boxes are full line boxes (1.17 em ascent incl. empty space), so a touch below
            // 0.05 world units² is an edge contact, not glyphs on top of each other
            if (boxesOverlapArea(boxes[i].box, boxes[j].box) > 0.05) offenders.push(`${code} ${boxes[i].id}×${boxes[j].id}`);
          }
        }
        expect(offenders).toEqual([]);
      }
    });
  }
});
