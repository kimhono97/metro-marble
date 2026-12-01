import { useLayoutEffect, useRef, useState } from 'react';

/**
 * Picks how compact the desktop in-game top bar must be to stay on one row (ISS-070).
 *
 * Widths between the tablet breakpoint and a wide desktop (an iPad in landscape, 901–1280px)
 * left the full button labels wrapping onto a second row that covered the side HUD. Which width
 * is "too narrow" depends on the locale, the room code and the labels in use, so the bar is
 * measured instead of guessed: level 0 is the full layout, each higher level a more compact one.
 * The hook steps up while the bar's single-row width exceeds the space, and steps back down once
 * the width measured for the roomier level fits again (that width is remembered, so the bar does
 * not flip between levels at the boundary).
 *
 * Content is read from the header's `.brand` and `.top-actions`: the brand at its unclipped
 * width (badge plus its widest text line), the actions as the sum of their buttons and gaps.
 */
export function useTopBarFit(
  headerRef: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  maxLevel: number,
  resetKey: string
): number {
  const [level, setLevel] = useState(0);
  const [tick, setTick] = useState(0);
  const neededAt = useRef<number[]>([]);
  const keyRef = useRef(resetKey);

  // Different text (locale, room code, mode) invalidates every remembered width.
  if (keyRef.current !== resetKey) {
    keyRef.current = resetKey;
    neededAt.current = [];
    if (level !== 0) setLevel(0);
  }

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!enabled || !header || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => setTick((n) => n + 1));
    observer.observe(header);
    return () => observer.disconnect();
  }, [enabled, headerRef]);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!enabled) {
      if (level !== 0) setLevel(0);
      return;
    }
    if (!header) return;
    const needed = singleRowWidth(header);
    if (needed === null) return;
    neededAt.current[level] = needed;
    const available = header.clientWidth;
    if (needed > available && level < maxLevel) {
      setLevel(level + 1);
    } else if (level > 0) {
      const roomier = neededAt.current[level - 1];
      if (roomier !== undefined && roomier <= available) setLevel(level - 1);
    }
  });

  // `tick` only forces the measuring effect above to run after a resize.
  void tick;
  return enabled ? level : 0;
}

function singleRowWidth(header: HTMLElement): number | null {
  const brand = header.querySelector<HTMLElement>('.brand');
  const actions = header.querySelector<HTMLElement>('.top-actions');
  if (!brand || !actions) return null;
  const headerStyle = getComputedStyle(header);
  const actionsStyle = getComputedStyle(actions);
  const pad = parseFloat(headerStyle.paddingLeft) + parseFloat(headerStyle.paddingRight);
  const headerGap = parseFloat(headerStyle.columnGap) || 0;
  const actionGap = parseFloat(actionsStyle.columnGap) || 0;
  const buttons = Array.from(actions.children) as HTMLElement[];
  const actionsWidth =
    buttons.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) +
    actionGap * Math.max(0, buttons.length - 1);
  // Brand text is clipped with an ellipsis when it does not fit, so read its lines' unclipped
  // widths: badge and gap as laid out, plus the widest text line.
  const text = brand.lastElementChild as HTMLElement | null;
  const lines = text ? (Array.from(text.children) as HTMLElement[]) : [];
  const textWidth = Math.max(0, ...lines.map((el) => el.scrollWidth));
  const brandWidth = text
    ? brand.getBoundingClientRect().width - text.getBoundingClientRect().width + textWidth
    : brand.scrollWidth;
  // A border or sub-pixel rounding should not tip the bar into wrapping: keep 2px slack.
  return Math.ceil(pad + brandWidth + headerGap + actionsWidth + 2);
}
