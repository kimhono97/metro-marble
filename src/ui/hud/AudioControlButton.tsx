import React, { useEffect, useRef, useState } from 'react';
import { AudioPrefs, BGM_STYLES, soundEngine } from '../../audio/soundEngine';
import { useI18n } from '../../i18n';
import { UiIcon } from '../icons';

export const AudioControlButton: React.FC = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<AudioPrefs>(() => soundEngine.getPrefs());
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => soundEngine.subscribe(setPrefs), []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [open]);

  const allMuted = !prefs.bgmEnabled && !prefs.sfxEnabled;

  return (
    <div ref={wrapRef} className="audio-ctrl-wrap">
      <button
        type="button"
        className={`btn audio-toggle-btn ${open ? 'btn-primary' : ''}`}
        aria-label={t('audio.label')}
        aria-expanded={open}
        title={t('audio.label')}
        onClick={() => {
          soundEngine.unlock();
          setOpen((v) => !v);
        }}
      >
        <UiIcon name={allMuted ? 'soundOff' : 'soundOn'} pos="solo" />
      </button>

      {open && (
        <div className="audio-popover" onClick={(e) => e.stopPropagation()}>
          <div className="audio-popover-title">{t('audio.label')}</div>

          <div className="audio-row">
            <label className="audio-row-head">
              <input
                type="checkbox"
                checked={prefs.bgmEnabled}
                onChange={(e) => soundEngine.updatePrefs({ bgmEnabled: e.target.checked })}
              />
              <span>{t('audio.bgm')}</span>
              <span className="muted">{Math.round(prefs.bgmVolume * 100)}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(prefs.bgmVolume * 100)}
              disabled={!prefs.bgmEnabled}
              onChange={(e) => soundEngine.updatePrefs({ bgmVolume: Number(e.target.value) / 100 })}
            />
          </div>

          <div className="audio-row" role="radiogroup" aria-label={t('audio.bgmStyle')}>
            <span className="audio-row-label">{t('audio.bgmStyle')}</span>
            <div className="audio-style-group">
              {BGM_STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  role="radio"
                  aria-checked={prefs.bgmStyle === style}
                  className={`btn audio-style-btn ${prefs.bgmStyle === style ? 'btn-primary' : ''}`}
                  disabled={!prefs.bgmEnabled}
                  onClick={() => soundEngine.updatePrefs({ bgmStyle: style })}
                >
                  {t(`audio.bgmStyle.${style}`)}
                </button>
              ))}
            </div>
            <span className="audio-style-hint muted">{t(`audio.bgmStyleHint.${prefs.bgmStyle}`)}</span>
          </div>

          <div className="audio-row">
            <label className="audio-row-head">
              <input
                type="checkbox"
                checked={prefs.sfxEnabled}
                onChange={(e) => {
                  soundEngine.updatePrefs({ sfxEnabled: e.target.checked });
                  if (e.target.checked) soundEngine.playSfx('click');
                }}
              />
              <span>{t('audio.sfx')}</span>
              <span className="muted">{Math.round(prefs.sfxVolume * 100)}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(prefs.sfxVolume * 100)}
              disabled={!prefs.sfxEnabled}
              onChange={(e) => soundEngine.updatePrefs({ sfxVolume: Number(e.target.value) / 100 })}
              onPointerUp={() => soundEngine.playSfx('click')}
            />
          </div>
        </div>
      )}
    </div>
  );
};
