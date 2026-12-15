/**
 * Station label flashes (ISS-109): the price line flashes once when the shown price, the market
 * arrow or the mortgage state changes — red when it went up, blue when it went down, grey for a
 * mortgage set or cleared. Gated by the `boardMotion` graphics setting like the 3D animations.
 *
 * The labels are Drei `<Html>` roots, so the setting comes in as a prop, not through context.
 * Nothing flashes on mount, and a `resetKey` change (new game, language switch) updates silently.
 */
import React, { useState } from 'react';

export type PriceFlashKind = 'up' | 'down' | 'mort';

export interface PriceSignal {
  mortgaged: boolean;
  /** Price in core units, for the direction */
  price: number;
  trend: 'up' | 'down' | null;
  /** The price as shown, so a change the formatting hides does not flash */
  text: string;
}

const TREND_RANK = { down: -1, up: 1 } as const;
const trendRank = (t: PriceSignal['trend']): number => (t ? TREND_RANK[t] : 0);

export function sameSignal(a: PriceSignal, b: PriceSignal): boolean {
  return a.mortgaged === b.mortgaged && a.price === b.price && a.trend === b.trend && a.text === b.text;
}

/** Which flash a change from `prev` to `next` shows, or null when the label looks the same */
export function priceFlashKind(prev: PriceSignal, next: PriceSignal): PriceFlashKind | null {
  if (prev.mortgaged !== next.mortgaged) return 'mort';
  if (next.mortgaged) return null;
  if (prev.text === next.text && prev.trend === next.trend) return null;
  if (next.price !== prev.price) return next.price > prev.price ? 'up' : 'down';
  return trendRank(next.trend) > trendRank(prev.trend) ? 'up' : 'down';
}

/** Wraps the price line and replays the flash animation on each visible change */
export const PriceFlash: React.FC<{
  signal: PriceSignal;
  resetKey: string;
  enabled: boolean;
  children: React.ReactNode;
}> = ({ signal, resetKey, enabled, children }) => {
  const [prev, setPrev] = useState({ signal, resetKey });
  const [flash, setFlash] = useState<{ kind: PriceFlashKind | null; seq: number }>({ kind: null, seq: 0 });
  if (prev.resetKey !== resetKey || !sameSignal(prev.signal, signal)) {
    // Derive from the previous render (React's "store information from previous renders" pattern)
    const kind = enabled && prev.resetKey === resetKey ? priceFlashKind(prev.signal, signal) : null;
    setPrev({ signal, resetKey });
    if (kind) setFlash((f) => ({ kind, seq: f.seq + 1 }));
  }
  return (
    <span
      key={flash.seq}
      className={flash.kind && enabled ? `mm-price-tag mm-price-tag--${flash.kind}` : 'mm-price-tag'}
    >
      {children}
    </span>
  );
};
