import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TutorialStepId } from '../../core/tutorial';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';
import { getTutorialText } from './tutorialMessages';
import { placeCoachCard, type CoachCardLayout } from './coachCardPlacement';

export type TutorialOverlayMode = 'info' | 'action' | 'waiting' | 'modal_info';

export interface TutorialOverlayProps {
  stepId: TutorialStepId;
  stepIndex: number;
  totalSteps: number;
  targetId: string | null;
  mode: TutorialOverlayMode;
  hideWaitingPill?: boolean;
  waitingText?: string;
  title: string;
  body: string;
  nextLabel?: string;
  onNext?: () => void;
  onExit: () => void;
  onStartClassic?: () => void;
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

const SPOTLIGHT_PAD = 6;
/** Gap kept between the coach card and the progress/exit bar (ISS-114). */
const TOPBAR_GAP = 8;

interface LayoutMetrics {
  /** Natural height of the coach card, including body text that is scrolled out of view. */
  cardHeight: number;
  topbarHeight: number;
  insetTop: number;
  insetBottom: number;
}

const EMPTY_METRICS: LayoutMetrics = { cardHeight: 0, topbarHeight: 0, insetTop: 0, insetBottom: 0 };

function findVisibleTarget(targetId: string): HTMLElement | null {
  const nodes = document.querySelectorAll<HTMLElement>(`[data-tutorial-id="${targetId}"]`);
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 1 && rect.height > 1) {
      const style = window.getComputedStyle(el);
      if (style.visibility !== 'hidden' && style.display !== 'none' && parseFloat(style.opacity) > 0) {
        return el;
      }
    }
  }
  return null;
}

/** Space the top HUD and the bottom dock leave free in the viewport for a spotlit target. */
const REVEAL_TOP = 64;
const REVEAL_BOTTOM = 110;

/**
 * True when part of `el` is outside the viewport band or cut off by a scrolling ancestor.
 * ISS-115: checking the viewport alone missed a button that sat inside the band but below the
 * visible part of the mobile sheet's scroll area, so the spotlight landed on the tab bar instead.
 */
function isClippedFromView(el: HTMLElement): boolean {
  const r = el.getBoundingClientRect();
  let top = REVEAL_TOP;
  let bottom = window.innerHeight - REVEAL_BOTTOM;
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const overflowY = window.getComputedStyle(p).overflowY;
    if (overflowY === 'visible') continue;
    const pr = p.getBoundingClientRect();
    top = Math.max(top, pr.top);
    bottom = Math.min(bottom, pr.bottom);
  }
  return r.top < top - 0.5 || r.bottom > bottom + 0.5;
}

function measureTarget(targetId: string): RectBox | null {
  const el = findVisibleTarget(targetId);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const top = Math.max(0, r.top - SPOTLIGHT_PAD);
  const left = Math.max(0, r.left - SPOTLIGHT_PAD);
  const right = Math.min(vw, r.right + SPOTLIGHT_PAD);
  const bottom = Math.min(vh, r.bottom + SPOTLIGHT_PAD);
  return {
    top,
    left,
    width: Math.max(0, right - left),
    height: Math.max(0, bottom - top),
  };
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({
  stepId,
  stepIndex,
  totalSteps,
  targetId,
  mode,
  hideWaitingPill = false,
  waitingText,
  title,
  body,
  nextLabel,
  onNext,
  onExit,
  onStartClassic,
}) => {
  const { locale } = useI18n();
  const tt = (key: 'badge' | 'exit' | 'waiting' | 'startClassic' | 'backToLobby' | 'clickHighlighted' | 'next') =>
    getTutorialText(locale, key);
  const [rect, setRect] = useState<RectBox | null>(null);
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [metrics, setMetrics] = useState<LayoutMetrics>(EMPTY_METRICS);
  const metricsRef = useRef<LayoutMetrics>(EMPTY_METRICS);
  const scrolledForRef = useRef<string | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const topbarRef = useRef<HTMLDivElement | null>(null);
  const safeProbeRef = useRef<HTMLDivElement | null>(null);

  // Card height, bar height and safe-area insets drive where the card may go (ISS-114).
  const measureMetrics = () => {
    const card = cardRef.current;
    const body = card?.querySelector<HTMLElement>('.tutorial-card-body');
    const probe = safeProbeRef.current?.getBoundingClientRect();
    const topbar = topbarRef.current?.getBoundingClientRect();
    const prev = metricsRef.current;
    const next: LayoutMetrics = {
      cardHeight: card ? card.offsetHeight + (body ? body.scrollHeight - body.clientHeight : 0) : prev.cardHeight,
      topbarHeight: topbar ? topbar.height : prev.topbarHeight,
      insetTop: probe ? probe.top : prev.insetTop,
      insetBottom: probe ? Math.max(0, window.innerHeight - probe.bottom) : prev.insetBottom,
    };
    const same =
      Math.abs(next.cardHeight - prev.cardHeight) < 1 &&
      Math.abs(next.topbarHeight - prev.topbarHeight) < 1 &&
      Math.abs(next.insetTop - prev.insetTop) < 1 &&
      Math.abs(next.insetBottom - prev.insetBottom) < 1;
    // Only set state on a real change: this runs after every render, and even a no-op state update
    // from a layout effect re-renders the component, which would loop.
    if (same) return;
    metricsRef.current = next;
    setMetrics(next);
  };

  // New step text changes the card height: measure before paint so the card never flashes in a stale spot.
  useLayoutEffect(measureMetrics);

  // Scroll the target into view once per step/target, as soon as it is mounted (ISS-115: the check
  // used to run only when the step changed, so a target that mounted a frame later was never revealed).
  const revealKey = targetId && mode !== 'waiting' && mode !== 'modal_info' ? `${stepId}:${targetId}:${mode}` : null;
  useEffect(() => {
    if (!revealKey) scrolledForRef.current = null;
  }, [revealKey]);
  const revealTargetOnce = (id: string) => {
    if (!revealKey || scrolledForRef.current === revealKey) return;
    const el = findVisibleTarget(id);
    if (!el) return;
    scrolledForRef.current = revealKey;
    // Board spots follow the 3D camera, which the controller moves; scrolling would shift the page instead
    if (id.startsWith('map-station-')) return;
    if (isClippedFromView(el)) {
      el.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
    }
  };

  // Continuously track target position (handles scroll, resize, animations, lazy mount)
  useLayoutEffect(() => {
    const tracksTarget = Boolean(targetId) && mode !== 'waiting' && mode !== 'modal_info';
    if (!tracksTarget) setRect(null);

    let rafId = 0;
    const update = () => {
      setVp((prev) => (prev.w === window.innerWidth && prev.h === window.innerHeight ? prev : { w: window.innerWidth, h: window.innerHeight }));
      measureMetrics();
      if (!tracksTarget || !targetId) return;
      revealTargetOnce(targetId);
      const next = measureTarget(targetId);
      setRect((prev) => {
        if (!prev && !next) return prev;
        if (
          prev &&
          next &&
          Math.abs(prev.top - next.top) < 1 &&
          Math.abs(prev.left - next.left) < 1 &&
          Math.abs(prev.width - next.width) < 1 &&
          Math.abs(prev.height - next.height) < 1
        ) {
          return prev;
        }
        return next;
      });
    };

    update();
    const tick = () => {
      update();
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
    // revealKey changes with the step, so a new step on the same target is revealed again.
  }, [targetId, mode, revealKey]);

  const isComplete = stepId === 'complete';

  const hasCutout = Boolean(rect && rect.width > 0 && rect.height > 0 && mode !== 'modal_info' && mode !== 'waiting');
  // The bar moves to the bottom when it would cover a spotlighted control at the top of the screen.
  const topbarNaturalBottom = Math.max(10, metrics.insetTop) + metrics.topbarHeight;
  const topbarAtBottom = Boolean(hasCutout && rect && rect.top < Math.max(76, topbarNaturalBottom + TOPBAR_GAP));

  // The card stays inside the band the bar does not cover, sized from its measured height (ISS-114):
  // above or below the target when it fits, otherwise over the target's edge, never under the bar.
  const bandTop = topbarAtBottom ? Math.max(12, metrics.insetTop + TOPBAR_GAP) : topbarNaturalBottom + TOPBAR_GAP;
  const bandBottom = topbarAtBottom
    ? vp.h - Math.max(12, metrics.insetBottom) - metrics.topbarHeight - TOPBAR_GAP
    : vp.h - Math.max(16, metrics.insetBottom);
  const cardLayout: CoachCardLayout =
    mode === 'modal_info' ? 'docked' : !rect || isComplete || !targetId ? 'center' : 'anchored';
  const placement = placeCoachCard({
    layout: cardLayout,
    target: rect,
    cardHeight: metrics.cardHeight,
    viewportWidth: vp.w,
    viewportHeight: vp.h,
    bandTop,
    bandBottom,
  });
  const cardStyle: React.CSSProperties = {
    top: placement.top,
    left: placement.left,
    width: placement.width,
    maxHeight: placement.maxHeight,
  };

  return (
    <div className="tutorial-layer" aria-live="polite">
      {/* Top persistent progress + exit bar (moves to bottom when spotlighting top-bar buttons) */}
      <div className="tutorial-safe-probe" ref={safeProbeRef} aria-hidden="true" />
      <div ref={topbarRef} className={`tutorial-topbar ${topbarAtBottom ? 'at-bottom' : ''}`}>
        <span className="tutorial-progress">
          <UiIcon name="help" />
          {tt('badge')} · {Math.min(stepIndex + 1, totalSteps)} / {totalSteps}
        </span>
        <button
          type="button"
          className="btn tutorial-exit-btn"
          data-tutorial-exit="true"
          onClick={onExit}
        >
          <UiIcon name="close" />
          {tt('exit')}
        </button>
      </div>

      {/* Waiting state (during AI turns, train animation, or center feedback): transparent blocker so clicks don't desync */}
      {mode === 'waiting' && (
        <>
          <div className="tutorial-waiting-blocker" />
          {!hideWaitingPill && (
            <div className="tutorial-waiting-pill" role="status">
              {waitingText ?? tt('waiting')}
            </div>
          )}
        </>
      )}

      {/* Backdrop shields */}
      {mode !== 'waiting' && mode !== 'modal_info' && (
        <>
          {hasCutout && rect ? (
            <>
              {/* 4 shields around cutout so ONLY the highlighted button is clickable in action mode */}
              <div
                className="tutorial-shield"
                style={{ top: 0, left: 0, right: 0, height: rect.top }}
              />
              <div
                className="tutorial-shield"
                style={{ top: rect.top + rect.height, left: 0, right: 0, bottom: 0 }}
              />
              <div
                className="tutorial-shield"
                style={{ top: rect.top, left: 0, width: rect.left, height: rect.height }}
              />
              <div
                className="tutorial-shield"
                style={{
                  top: rect.top,
                  left: rect.left + rect.width,
                  right: 0,
                  height: rect.height,
                }}
              />
              {/* In info mode, also block clicks inside the cutout so the user reads & presses Next */}
              {mode === 'info' && (
                <div
                  className="tutorial-cutout-blocker"
                  style={{
                    top: rect.top,
                    left: rect.left,
                    width: rect.width,
                    height: rect.height,
                  }}
                />
              )}
              {/* Glowing spotlight ring */}
              <div
                className={`tutorial-spotlight-ring ${mode === 'action' ? 'pulse' : ''}`}
                style={{
                  top: rect.top,
                  left: rect.left,
                  width: rect.width,
                  height: rect.height,
                }}
              />
            </>
          ) : (
            <div className="tutorial-shield tutorial-shield-full" />
          )}
        </>
      )}

      {/* Coach card */}
      {mode !== 'waiting' && (
        <div
          ref={cardRef}
          className={`tutorial-card ${isComplete ? 'tutorial-card-complete' : ''}`}
          style={cardStyle}
          role="dialog"
          aria-label={title}
        >
          <div className="tutorial-card-title">{title}</div>
          <p className="tutorial-card-body">{body}</p>
          <div className="tutorial-card-footer">
            {isComplete ? (
              <>
                {onStartClassic && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onStartClassic}
                  >
                    <UiIcon name="newGame" />
                    {tt('startClassic')}
                  </button>
                )}
                <button type="button" className="btn" onClick={onExit}>
                  {tt('backToLobby')}
                </button>
              </>
            ) : mode === 'action' ? (
              <span className="tutorial-action-hint">
                <UiIcon name="focus" />
                {tt('clickHighlighted')}
              </span>
            ) : (
              onNext && (
                <button
                  type="button"
                  className="btn btn-primary"
                  data-tutorial-next="true"
                  onClick={onNext}
                >
                  {nextLabel ?? tt('next')}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};
