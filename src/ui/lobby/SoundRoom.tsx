/**
 * Lobby "sound room". Opened with the music button in the globe's top-right corner;
 * lists the BGM of the city currently picked on the globe (three acts where the city has them) and
 * plays the chosen track. Non-modal, so the globe stays usable and the list follows the selection.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import type { BgmAct, CityMapSpec } from '../../core/types';
import { useI18n } from '../../i18n';
import { AudioPrefs, BgmTheme, soundEngine } from '../../audio/soundEngine';
import { UiIcon } from '../icons';

interface SoundRoomTrack {
  theme: BgmTheme;
  label: string;
  style?: string;
}

const ACTS: BgmAct[] = ['A', 'B', 'C'];

export const SoundRoom: React.FC<{
  cityName: string;
  /** Playable map of the picked city; undefined for roadmap cities without a map yet */
  map: CityMapSpec | undefined;
  onClose: () => void;
}> = ({ cityName, map, onClose }) => {
  const { t, locale } = useI18n();
  const [prefs, setPrefs] = useState<AudioPrefs>(() => soundEngine.getPrefs());
  const [active, setActive] = useState<BgmTheme | null>(() => soundEngine.getActiveBgmTheme());
  const [preparing, setPreparing] = useState<BgmTheme | null>(null);

  useEffect(() => soundEngine.subscribe(setPrefs), []);
  useEffect(() => {
    const id = window.setInterval(() => setActive(soundEngine.getActiveBgmTheme()), 400);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const cityTracks = useMemo<SoundRoomTrack[]>(() => {
    const bgm = map?.bgm;
    if (!bgm) return [];
    if (bgm.acts) {
      const styles = bgm.actStyles?.[locale] ?? bgm.actStyles?.en;
      return ACTS.map((act) => ({
        theme: bgm.acts![act],
        label: t(`soundRoom.act${act}` as 'soundRoom.actA'),
        style: styles?.[act],
      }));
    }
    return [{ theme: bgm.theme, label: t('soundRoom.theme') }];
  }, [map, locale, t]);

  const play = (theme: BgmTheme) => {
    if (!prefs.bgmEnabled) return;
    soundEngine.unlock();
    setPreparing(theme);
    soundEngine.crossfadeBgm({ theme });
    setActive(theme);
    void soundEngine.prepareBgm(theme).then(() => setPreparing((p) => (p === theme ? null : p)));
  };

  const playChime = () => {
    if (!prefs.sfxEnabled || !map) return;
    soundEngine.unlock();
    soundEngine.playSfx('arrive', { cityId: map.id });
  };

  const renderTrack = (track: SoundRoomTrack) => {
    const isActive = active === track.theme;
    const isPreparing = preparing === track.theme;
    return (
      <button
        key={track.theme}
        type="button"
        className={`sound-room-track ${isActive ? 'active' : ''}`}
        aria-pressed={isActive}
        disabled={!prefs.bgmEnabled}
        onClick={() => play(track.theme)}
      >
        <UiIcon name={isPreparing ? 'waiting' : isActive ? 'nowPlaying' : 'play'} />
        <span className="sound-room-track-text">
          <span className="sound-room-track-label">{track.label}</span>
          {track.style && <span className="sound-room-track-style">{track.style}</span>}
        </span>
        {(isPreparing || isActive) && (
          <span className="sound-room-track-state">
            {isPreparing ? t('soundRoom.preparing') : t('soundRoom.playing')}
          </span>
        )}
      </button>
    );
  };

  // Portal to <body>: lobby containers create their own containing block, which would pin a
  // `position: fixed` panel inside the card instead of the viewport corner / bottom sheet.
  return createPortal(
    <section className="sound-room" aria-label={t('soundRoom.title')}>
      <header className="sound-room-header">
        <div>
          <h3>
            <UiIcon name="music" />
            {t('soundRoom.title')}
          </h3>
          <p className="muted">{t('soundRoom.subtitle', { city: cityName })}</p>
        </div>
        <button type="button" className="btn" aria-label={t('common.close')} onClick={onClose}>
          <UiIcon name="close" pos="solo" />
        </button>
      </header>

      {!prefs.bgmEnabled && (
        <div className="sound-room-notice">
          <span>{t('soundRoom.bgmOff')}</span>
          <button type="button" className="btn" onClick={() => soundEngine.updatePrefs({ bgmEnabled: true })}>
            <UiIcon name="soundOn" />
            {t('soundRoom.enableBgm')}
          </button>
        </div>
      )}

      <div className="sound-room-list">
        {cityTracks.length > 0 ? (
          cityTracks.map(renderTrack)
        ) : (
          <p className="muted sound-room-empty">{t('soundRoom.noTracks')}</p>
        )}
        {renderTrack({ theme: 'lobby', label: t('soundRoom.lobby') })}
      </div>

      {map && (
        <div className="sound-room-sfx-bar">
          <button
            type="button"
            className="btn sound-room-sfx-btn"
            disabled={!prefs.sfxEnabled}
            title={!prefs.sfxEnabled ? t('soundRoom.sfxOff') : undefined}
            onClick={playChime}
          >
            <UiIcon name={prefs.sfxEnabled ? 'soundOn' : 'soundOff'} size="1em" />
            {t('soundRoom.arriveChime')}
          </button>
        </div>
      )}

      <p className="muted sound-room-hint">{t('soundRoom.hint')}</p>
    </section>,
    document.body
  );
};

export default SoundRoom;
