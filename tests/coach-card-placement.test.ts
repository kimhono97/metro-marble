import { describe, expect, it } from 'vitest';
import { placeCoachCard, type CoachCardPlacementInput } from '../src/ui/tutorial/coachCardPlacement';

// Band = below the tutorial progress/exit bar (bottom 48 + 8) and above the bottom edge (16).
const phone = (vh: number, extra: Partial<CoachCardPlacementInput>): CoachCardPlacementInput => ({
  layout: 'anchored',
  target: null,
  cardHeight: 160,
  viewportWidth: 390,
  viewportHeight: vh,
  bandTop: 56,
  bandBottom: vh - 16,
  ...extra,
});

describe('ISS-114 tutorial coach card placement', () => {
  it('keeps the card below the top bar when a tall setup panel leaves no room above it (390x664, step 3)', () => {
    const p = placeCoachCard(phone(664, { target: { top: 163, left: 17, width: 356, height: 421 }, cardHeight: 179 }));
    expect(p.top).toBeGreaterThanOrEqual(56);
    expect(p.side).toBe('overlap-top');
    expect(p.top + 179).toBeLessThanOrEqual(648);
  });

  it('keeps the card below the top bar with the station inspector and a large font (412x720, step 9)', () => {
    const p = placeCoachCard({
      ...phone(720, { target: { top: 253, left: 11, width: 390, height: 415 }, cardHeight: 207 }),
      viewportWidth: 412,
    });
    expect(p.top).toBe(56);
    expect(p.side).toBe('overlap-top');
  });

  it('still puts the card right above the target when there is room (390x844, step 9)', () => {
    const p = placeCoachCard(phone(844, { target: { top: 351, left: 11, width: 368, height: 415 }, cardHeight: 158 }));
    expect(p.side).toBe('above');
    expect(p.top).toBe(351 - 14 - 158);
  });

  it('falls back to the other side before covering the target', () => {
    // Target in the lower half but hugging the top band: no room above, plenty below.
    const p = placeCoachCard(phone(844, { target: { top: 120, left: 20, width: 200, height: 320 }, cardHeight: 200 }));
    expect(p.side).toBe('below');
    expect(p.top).toBe(120 + 320 + 14);
  });

  it('caps the card to the band so an oversized card scrolls instead of leaving the screen', () => {
    const p = placeCoachCard(phone(640, { layout: 'center', cardHeight: 900 }));
    expect(p.top).toBe(56);
    expect(p.maxHeight).toBe(640 - 16 - 56);
  });

  it('docks above a bottom band edge and centres within the band', () => {
    const docked = placeCoachCard(phone(700, { layout: 'docked', cardHeight: 150 }));
    expect(docked.top).toBe(700 - 16 - 150);
    const centred = placeCoachCard(phone(700, { layout: 'center', cardHeight: 150 }));
    expect(centred.top).toBe((700 - 150) / 2);
  });

  it('never leaves the band for any target position, card height or phone height', () => {
    for (const vh of [560, 640, 664, 720, 844]) {
      for (let top = 0; top < vh; top += 37) {
        for (const height of [40, 120, 300, 420]) {
          for (const cardHeight of [0, 140, 180, 240, 600]) {
            const input = phone(vh, { target: { top, left: 10, width: 300, height: Math.min(height, vh - top) }, cardHeight });
            const p = placeCoachCard(input);
            const h = Math.min(cardHeight, p.maxHeight);
            expect(p.top).toBeGreaterThanOrEqual(input.bandTop);
            expect(p.top + h).toBeLessThanOrEqual(input.bandBottom + 1e-9);
            expect(p.left).toBeGreaterThanOrEqual(0);
            expect(p.left + p.width).toBeLessThanOrEqual(input.viewportWidth);
          }
        }
      }
    }
  });
});
