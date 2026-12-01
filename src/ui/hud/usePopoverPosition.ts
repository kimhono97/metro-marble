import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';

export interface PopoverCoords {
  top: number;
  left: number;
}

const EDGE_MARGIN = 12;
const GAP = 8;

/**
 * Computes fixed viewport coordinates for a portaled popover anchored below `anchorRef`,
 * right-aligned to the trigger button when space allows and clamped within the viewport
 * so it never clips off the left or right edge on narrow mobile screens (ISS-058).
 */
export function usePopoverPosition(
  open: boolean,
  anchorRef: RefObject<HTMLElement | null>,
  popoverRef: RefObject<HTMLElement | null>,
  deps: readonly unknown[] = []
): PopoverCoords | null {
  const [coords, setCoords] = useState<PopoverCoords | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    const update = () => {
      const anchor = anchorRef.current;
      const pop = popoverRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const vw = window.innerWidth;
      const popWidth = pop ? pop.offsetWidth : Math.min(340, vw - EDGE_MARGIN * 2);
      // Aligned to the trigger's end edge: its right edge, or its left edge in right-to-left UIs
      const rtl = document.documentElement.dir === 'rtl';
      const preferredLeft = rtl ? rect.left : rect.right - popWidth;
      const maxLeft = Math.max(EDGE_MARGIN, vw - popWidth - EDGE_MARGIN);
      const left = Math.round(Math.max(EDGE_MARGIN, Math.min(preferredLeft, maxLeft)));
      const top = Math.round(rect.bottom + GAP);
      setCoords({ top, left });
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, anchorRef, popoverRef, ...deps]);

  return coords;
}
