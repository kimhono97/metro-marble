import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';

/**
 * First-time hints: a one-line explanation shown the first time each situation comes up
 * (also while spectating), so new players learn the rules while they play. Seen hints and
 * the off switch are remembered per browser; storage failures just mean hints show again.
 */
export type HintId = 'hq' | 'buy' | 'transfer' | 'rent' | 'settlement' | 'build' | 'card';

const SEEN_KEY = 'metro-marble-hints-seen';
const OFF_KEY = 'metro-marble-hints-off';
const RESET_EVENT = 'metro-marble-hints-reset';

function loadSeen(): Set<HintId> {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    return new Set(raw ? (JSON.parse(raw) as HintId[]) : []);
  } catch {
    return new Set();
  }
}

function loadOff(): boolean {
  try {
    return localStorage.getItem(OFF_KEY) === '1';
  } catch {
    return false;
  }
}

/** Show every first-time hint again (used by the manual's reset button) */
export function resetFirstTimeHints(): void {
  try {
    localStorage.removeItem(SEEN_KEY);
    localStorage.removeItem(OFF_KEY);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(RESET_EVENT));
}

const ALL_HINT_IDS: HintId[] = ['hq', 'buy', 'transfer', 'rent', 'settlement', 'build', 'card'];

/** Mark all first-time hints as seen (used after completing the interactive tutorial) */
export function markAllFirstTimeHintsSeen(): void {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(ALL_HINT_IDS));
  } catch {
    // ignore storage errors
  }
}

export function useFirstTimeHints() {
  // Hints already queued in this page load; storage only learns about a hint once dismissed
  const queuedRef = useRef<Set<HintId>>(new Set());
  const [queue, setQueue] = useState<HintId[]>([]);

  useEffect(() => {
    const onReset = () => {
      queuedRef.current = new Set();
    };
    window.addEventListener(RESET_EVENT, onReset);
    return () => window.removeEventListener(RESET_EVENT, onReset);
  }, []);

  const trigger = useCallback((id: HintId) => {
    if (queuedRef.current.has(id) || loadOff() || loadSeen().has(id)) return;
    queuedRef.current.add(id);
    setQueue((q) => [...q, id]);
  }, []);

  const dismiss = useCallback(() => {
    setQueue((q) => {
      const [shown, ...rest] = q;
      if (shown) {
        const seen = loadSeen();
        seen.add(shown);
        try {
          localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
        } catch {
          // ignore storage errors
        }
      }
      return rest;
    });
  }, []);

  const turnOff = useCallback(() => {
    try {
      localStorage.setItem(OFF_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setQueue([]);
  }, []);

  return { current: queue[0] ?? null, trigger, dismiss, turnOff };
}

export const FirstTimeHintCard: React.FC<{
  id: HintId;
  onDismiss: () => void;
  onTurnOff: () => void;
}> = ({ id, onDismiss, onTurnOff }) => {
  const { t } = useI18n();
  return (
    <div className="first-hint" role="status" aria-live="polite">
      <div className="first-hint-text">
        <strong>
          <UiIcon name="help" />
          {t('hint.title')}
        </strong>
        <span>{t(`hint.${id}`)}</span>
      </div>
      <div className="first-hint-actions">
        <button type="button" className="btn btn-primary" onClick={onDismiss}>
          {t('hint.ok')}
        </button>
        <button type="button" className="btn" onClick={onTurnOff}>
          {t('hint.off')}
        </button>
      </div>
    </div>
  );
};
