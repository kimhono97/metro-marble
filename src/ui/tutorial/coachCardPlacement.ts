// Where the tutorial coach card goes (ISS-114). Pure geometry so it can be unit-tested: the card's
// measured height and the band it may use (below the progress/exit bar, above the bottom safe
// area) decide the spot, instead of fixed offsets that let a tall card slide under the bar or off
// the top of short phone screens.

export interface PlacementBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

export type CoachCardLayout = 'center' | 'docked' | 'anchored';

export interface CoachCardPlacementInput {
  layout: CoachCardLayout;
  /** Spotlight rectangle; used only by the anchored layout. */
  target: PlacementBox | null;
  /** Natural (unclamped) height of the card; 0 while it has not been measured yet. */
  cardHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  /** First y the card may cover (below the top bar or the top safe area). */
  bandTop: number;
  /** Last y the card may cover (above the bottom bar or the bottom safe area). */
  bandBottom: number;
}

export type CoachCardSide = 'center' | 'docked' | 'above' | 'below' | 'overlap-top' | 'overlap-bottom';

export interface CoachCardPlacement {
  top: number;
  left: number;
  width: number;
  /** The card scrolls its body when its natural height exceeds this. */
  maxHeight: number;
  side: CoachCardSide;
}

export const COACH_CARD_MAX_WIDTH = 380;
export const COACH_CARD_EDGE = 12;
export const COACH_CARD_TARGET_GAP = 14;
/** Targets taller than this share of the viewport dock the card instead of anchoring to them. */
export const COACH_CARD_TALL_TARGET = 0.65;

export function placeCoachCard(input: CoachCardPlacementInput): CoachCardPlacement {
  const { layout, target, viewportWidth: vw, viewportHeight: vh } = input;
  const width = Math.max(0, Math.min(COACH_CARD_MAX_WIDTH, vw - COACH_CARD_EDGE * 2));
  const bandTop = Math.max(0, input.bandTop);
  const bandBottom = Math.max(bandTop, Math.min(vh, input.bandBottom));
  const maxHeight = bandBottom - bandTop;
  const h = Math.min(Math.max(0, input.cardHeight), maxHeight);
  const centeredLeft = (vw - width) / 2;
  const clampTop = (y: number) => Math.max(bandTop, Math.min(bandBottom - h, y));

  if (layout === 'docked' || (layout === 'anchored' && target && target.height > vh * COACH_CARD_TALL_TARGET)) {
    return { top: bandBottom - h, left: centeredLeft, width, maxHeight, side: 'docked' };
  }
  if (layout === 'center' || !target) {
    return { top: clampTop((vh - h) / 2), left: centeredLeft, width, maxHeight, side: 'center' };
  }

  const idealLeft = target.left + target.width / 2 - width / 2;
  const left = Math.max(COACH_CARD_EDGE, Math.min(vw - width - COACH_CARD_EDGE, idealLeft));
  const targetBottom = target.top + target.height;
  // A target partly under the top bar (or below the bottom edge) still keeps the card in the band.
  const aboveTop = Math.min(target.top - COACH_CARD_TARGET_GAP - h, bandBottom - h);
  const belowTop = Math.max(targetBottom + COACH_CARD_TARGET_GAP, bandTop);
  const fitsAbove = aboveTop >= bandTop;
  const fitsBelow = belowTop + h <= bandBottom;
  const preferAbove = target.top + target.height / 2 > vh / 2;

  if (preferAbove ? fitsAbove : fitsBelow) {
    return preferAbove
      ? { top: aboveTop, left, width, maxHeight, side: 'above' }
      : { top: belowTop, left, width, maxHeight, side: 'below' };
  }
  if (fitsAbove) return { top: aboveTop, left, width, maxHeight, side: 'above' };
  if (fitsBelow) return { top: belowTop, left, width, maxHeight, side: 'below' };

  // Neither side has room: keep the card whole inside the band, on the side with more free space,
  // and let it cover that edge of the target rather than the top bar or the screen edge.
  const roomAbove = target.top - bandTop;
  const roomBelow = bandBottom - targetBottom;
  return roomAbove >= roomBelow
    ? { top: bandTop, left, width, maxHeight, side: 'overlap-top' }
    : { top: bandBottom - h, left, width, maxHeight, side: 'overlap-bottom' };
}
