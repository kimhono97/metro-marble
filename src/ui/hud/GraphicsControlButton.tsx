import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CityClockMode,
  detectDeviceGraphicsProfile,
  estimateDemandTier,
  GRAPHICS_PRESET_LIST,
  GRAPHICS_TIER_RANK,
  GraphicsPrefs,
  graphicsStore,
  LABEL_SIZE_LIST,
  LightingMode,
  resolveGraphicsSettings,
  ShadowQuality,
} from '../scene/graphicsPrefs';
import { usePrefersReducedMotion } from '../scene/boardMotion';
import { MessageKey, useI18n } from '../../i18n';
import { UiIcon } from '../icons';
import { usePopoverPosition } from './usePopoverPosition';

const TIER_KEY: Record<'low' | 'medium' | 'high', MessageKey> = {
  low: 'graphics.tier.low',
  medium: 'graphics.tier.medium',
  high: 'graphics.tier.high',
};

const DPR_OPTIONS: readonly (1 | 1.5 | 2)[] = [1, 1.5, 2];
const SHADOW_OPTIONS: readonly ShadowQuality[] = ['off', '1024', '2048'];
const LIGHTING_OPTIONS: readonly LightingMode[] = ['flow', 'A', 'B', 'C'];
const CITY_CLOCK_OPTIONS: readonly CityClockMode[] = ['game', 'now'];

export const GraphicsSettingsContent: React.FC<{
  hideTitle?: boolean;
  onToggleAdvanced?: () => void;
}> = ({ hideTitle = false, onToggleAdvanced }) => {
  const { t } = useI18n();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [prefs, setPrefs] = useState<GraphicsPrefs>(() => graphicsStore.getPrefs());

  const profile = useMemo(() => detectDeviceGraphicsProfile(), []);
  const resolved = useMemo(
    () => resolveGraphicsSettings(prefs, profile.recommended, profile.isMobile),
    [prefs, profile.recommended, profile.isMobile]
  );
  const demand = useMemo(() => estimateDemandTier(resolved), [resolved]);
  const exceedsRecommended =
    GRAPHICS_TIER_RANK[demand] > GRAPHICS_TIER_RANK[profile.recommended];
  const hasHardwareWarning = !profile.webglSupported || profile.softwareRenderer;
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => graphicsStore.subscribe(setPrefs), []);

  return (
    <>
      {!hideTitle && <div className="audio-popover-title">{t('graphics.label')}</div>}

      {/* Device recommendation vs current demand summary */}
      <div className="gfx-meter-row">
        <div className="gfx-meter-cell">
          <span className="muted">{t('graphics.recommended')}</span>
          <strong>{t(TIER_KEY[profile.recommended])}</strong>
        </div>
        <div className="gfx-meter-cell">
          <span className="muted">{t('graphics.currentDemand')}</span>
          <strong className={exceedsRecommended ? 'gfx-over' : ''}>
            {t(TIER_KEY[demand])}
          </strong>
        </div>
      </div>

      {hasHardwareWarning && (
        <div className="gfx-alert gfx-alert-danger" role="alert">
          <UiIcon name="warning" />
          <span>
            {!profile.webglSupported
              ? t('graphics.warnNoWebgl')
              : t('graphics.warnSoftware')}
          </span>
        </div>
      )}

      {!hasHardwareWarning && exceedsRecommended && (
        <div className="gfx-alert gfx-alert-warn" role="status">
          <UiIcon name="warning" />
          <span>{t('graphics.warnAboveRec')}</span>
        </div>
      )}

      {/* ISS-117: say why the board holds still, so a frozen board does not read as a slow device */}
      {reducedMotion && (
        <div className="gfx-alert gfx-alert-info" role="status" data-qa="gfx-reduced-motion">
          <UiIcon name="reducedMotion" />
          <span>{t('graphics.reducedMotionNote')}</span>
        </div>
      )}

      {/* Level 1: Preset selector */}
      <div className="audio-row" role="radiogroup" aria-label={t('graphics.preset')}>
        <span className="audio-row-label">
          {t('graphics.preset')}
          {prefs.preset === 'custom' && (
            <span className="gfx-custom-tag">{t('graphics.preset.custom')}</span>
          )}
        </span>
        <div className="gfx-preset-group">
          {GRAPHICS_PRESET_LIST.map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={prefs.preset === p}
              className={`btn audio-style-btn ${prefs.preset === p ? 'btn-primary' : ''}`}
              onClick={() => graphicsStore.setPreset(p)}
            >
              {t(`graphics.preset.${p}` as MessageKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Station name plate size: a reading preference, kept across presets (ISS-101) */}
      <div className="gfx-adv-row gfx-label-size-row" role="radiogroup" aria-label={t('graphics.labelSize')}>
        <span className="audio-row-label">{t('graphics.labelSize')}</span>
        <div className="gfx-seg-group">
          {LABEL_SIZE_LIST.map((size) => (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={resolved.labelSize === size}
              className={`btn gfx-seg-btn ${resolved.labelSize === size ? 'btn-primary' : ''}`}
              onClick={() => graphicsStore.updateCustom({ labelSize: size })}
            >
              {t(`graphics.labelSize.${size}` as MessageKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Level 2: Collapsible Advanced Settings */}
      <button
        type="button"
        className="btn gfx-adv-toggle"
        aria-expanded={showAdvanced}
        onClick={() => {
          setShowAdvanced((v) => !v);
          onToggleAdvanced?.();
        }}
      >
        <span>{t('graphics.advanced')}</span>
        <UiIcon name={showAdvanced ? 'collapse' : 'expand'} pos="trail" />
      </button>

      {showAdvanced && (
        <div className="gfx-advanced-panel">
          <div className="gfx-adv-row">
            <span className="audio-row-label">{t('graphics.dpr')}</span>
            <div className="gfx-seg-group">
              {DPR_OPTIONS.map((dpr) => (
                <button
                  key={dpr}
                  type="button"
                  className={`btn gfx-seg-btn ${resolved.dprCap === dpr ? 'btn-primary' : ''}`}
                  onClick={() => graphicsStore.updateCustom({ dprCap: dpr })}
                >
                  {dpr}×
                </button>
              ))}
            </div>
          </div>

          <div className="gfx-adv-row">
            <span className="audio-row-label">{t('graphics.shadows')}</span>
            <div className="gfx-seg-group">
              {SHADOW_OPTIONS.map((sh) => (
                <button
                  key={sh}
                  type="button"
                  className={`btn gfx-seg-btn ${resolved.shadowQuality === sh ? 'btn-primary' : ''}`}
                  onClick={() => graphicsStore.updateCustom({ shadowQuality: sh })}
                >
                  {sh === 'off' ? t('graphics.off') : sh}
                </button>
              ))}
            </div>
          </div>

          <div className="gfx-adv-row">
            <span className="audio-row-label">{t('graphics.lighting')}</span>
            <div className="gfx-seg-group gfx-seg-4">
              {LIGHTING_OPTIONS.map((lm) => (
                <button
                  key={lm}
                  type="button"
                  className={`btn gfx-seg-btn ${resolved.lightingMode === lm ? 'btn-primary' : ''}`}
                  onClick={() => graphicsStore.updateCustom({ lightingMode: lm })}
                >
                  {t(`graphics.lighting.${lm}` as MessageKey)}
                </button>
              ))}
            </div>
          </div>

          <label className="gfx-check-row">
            <input
              type="checkbox"
              checked={resolved.landmarks}
              onChange={(e) => graphicsStore.updateCustom({ landmarks: e.target.checked })}
            />
            <span>{t('graphics.landmarks')}</span>
          </label>

          <label className="gfx-check-row">
            <input
              type="checkbox"
              checked={resolved.extraLabels}
              onChange={(e) => graphicsStore.updateCustom({ extraLabels: e.target.checked })}
            />
            <span>{t('graphics.extraLabels')}</span>
          </label>

          <label className="gfx-check-row">
            <input
              type="checkbox"
              checked={resolved.boardMotion}
              onChange={(e) => graphicsStore.updateCustom({ boardMotion: e.target.checked })}
            />
            <span>{t('graphics.boardMotion')}</span>
          </label>

          <label className="gfx-check-row">
            <input
              type="checkbox"
              checked={resolved.eventCamera}
              onChange={(e) => graphicsStore.updateCustom({ eventCamera: e.target.checked })}
            />
            <span>{t('graphics.eventCamera')}</span>
          </label>

          <label className="gfx-check-row">
            <input
              type="checkbox"
              checked={resolved.cityLife}
              onChange={(e) => graphicsStore.updateCustom({ cityLife: e.target.checked })}
            />
            <span>{t('graphics.cityLife')}</span>
          </label>
          {resolved.cityLife && (
            <>
              <div className="gfx-adv-row" role="radiogroup" aria-label={t('graphics.cityClock')}>
                <span className="audio-row-label">{t('graphics.cityClock')}</span>
                <div className="gfx-seg-group gfx-seg-2">
                  {CITY_CLOCK_OPTIONS.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={resolved.cityClock === mode}
                      className={`btn gfx-seg-btn ${resolved.cityClock === mode ? 'btn-primary' : ''}`}
                      onClick={() => graphicsStore.updateCustom({ cityClock: mode })}
                    >
                      {t(`graphics.cityClock.${mode}` as MessageKey)}
                    </button>
                  ))}
                </div>
              </div>
              <p className="gfx-city-life-note muted">{t('graphics.cityLifeNote')}</p>
            </>
          )}

          <label className="gfx-check-row">
            <input
              type="checkbox"
              checked={resolved.showFps}
              onChange={(e) => graphicsStore.updateCustom({ showFps: e.target.checked })}
            />
            <span>{t('graphics.showFps')}</span>
          </label>

          {profile.rendererName && (
            <div className="gfx-gpu-line muted" title={profile.rendererName}>
              GPU: {profile.rendererName}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export const GraphicsControlButton: React.FC = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [layoutTick, setLayoutTick] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const coords = usePopoverPosition(open, wrapRef, popoverRef, [layoutTick]);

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

  return (
    <div ref={wrapRef} className="audio-ctrl-wrap">
      <button
        type="button"
        className={`btn audio-toggle-btn ${open ? 'btn-primary' : ''} ${
          hasHardwareWarning ? 'gfx-warn-btn' : ''
        }`}
        aria-label={t('graphics.label')}
        aria-expanded={open}
        title={t('graphics.label')}
        onClick={() => setOpen((v) => !v)}
      >
        <UiIcon name={hasHardwareWarning ? 'warning' : 'graphics'} pos="solo" />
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
            <GraphicsSettingsContent onToggleAdvanced={() => setLayoutTick((n) => n + 1)} />
          </div>,
          document.body
        )}
    </div>
  );
};
