import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { soundEngine } from '../../audio/soundEngine';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';
import { detectDeviceGraphicsProfile } from '../scene/graphicsPrefs';
import { AudioSettingsContent } from './AudioControlButton';
import { GraphicsSettingsContent } from './GraphicsControlButton';
import { usePopoverPosition } from './usePopoverPosition';

interface MobileToolsMenuProps {
  onOpenManual: () => void;
}

/**
 * Compact mobile in-game tools menu combining Audio, Graphics, and Manual into a single
 * top-bar button so the city name, round, and room code stay readable on narrow screens (ISS-059).
 */
export const MobileToolsMenu: React.FC<MobileToolsMenuProps> = ({ onOpenManual }) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'audio' | 'graphics'>('audio');
  const [layoutTick, setLayoutTick] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const coords = usePopoverPosition(open, wrapRef, popoverRef, [tab, layoutTick]);

  const profile = useMemo(() => detectDeviceGraphicsProfile(), []);
  const hasHardwareWarning = !profile.webglSupported || profile.softwareRenderer;

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || popoverRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [open]);

  const menuLabel = `${t('audio.label')} · ${t('graphics.label')} · ${t('common.manual')}`;

  return (
    <div ref={wrapRef} className="audio-ctrl-wrap">
      <button
        type="button"
        className={`btn audio-toggle-btn ${open ? 'btn-primary' : ''} ${
          hasHardwareWarning ? 'gfx-warn-btn' : ''
        }`}
        aria-label={menuLabel}
        aria-expanded={open}
        title={menuLabel}
        onClick={() => {
          soundEngine.unlock();
          setOpen((v) => !v);
        }}
      >
        <UiIcon name={hasHardwareWarning ? 'warning' : 'settings'} pos="solo" />
      </button>

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            className="audio-popover gfx-popover popover-portal"
            style={
              coords
                ? { top: coords.top, left: coords.left }
                : { top: 0, left: 0, visibility: 'hidden' }
            }
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-tools-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'audio'}
                className={`btn mobile-tools-tab ${tab === 'audio' ? 'btn-primary' : ''}`}
                onClick={() => setTab('audio')}
              >
                <UiIcon name="soundOn" />
                <span>{t('audio.label')}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'graphics'}
                className={`btn mobile-tools-tab ${tab === 'graphics' ? 'btn-primary' : ''}`}
                onClick={() => setTab('graphics')}
              >
                <UiIcon name="graphics" />
                <span>{t('graphics.label')}</span>
              </button>
              <button
                type="button"
                className="btn mobile-tools-tab mobile-tools-manual"
                aria-label={t('common.manual')}
                title={t('common.manual')}
                onClick={() => {
                  setOpen(false);
                  onOpenManual();
                }}
              >
                <UiIcon name="help" pos="solo" />
              </button>
            </div>

            {tab === 'audio' ? (
              <AudioSettingsContent hideTitle />
            ) : (
              <GraphicsSettingsContent hideTitle onToggleAdvanced={() => setLayoutTick((n) => n + 1)} />
            )}
          </div>,
          document.body
        )}
    </div>
  );
};
