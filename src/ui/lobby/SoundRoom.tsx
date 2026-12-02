/**
 * Lobby "sound room". Opened with the music button in the globe's top-right corner;
 * lists the BGM of the city currently picked on the globe (three acts where the city has them) and
 * plays the chosen track. Non-modal, so the globe stays usable and the list follows the selection.
 * The player bar at the bottom shows what is playing and can shuffle every city's music: each track
 * once per round in random order (`shufflePlaylist.ts`), two loops per track, and the globe follows
 * the city of each shuffled track (`onShuffleCity`).
 * Closing the room brings the lobby music back (the caller crossfades to `lobby`).
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { BgmAct, CityMapSpec } from '../../core/types';
import { useI18n } from '../../i18n';
import { AudioPrefs, BgmTheme, soundEngine } from '../../audio/soundEngine';
import { CITY_MAPS } from '../../maps';
import { UiIcon } from '../icons';
import {
  advanceShuffle,
  currentTrack,
  startShuffle,
  upcomingTrack,
  type ShuffleState,
} from './shufflePlaylist';

interface SoundRoomTrack {
  theme: BgmTheme;
  label: string;
  style?: string;
}

/** A city track in the shuffle playlist */
interface PlaylistEntry {
  theme: BgmTheme;
  map: CityMapSpec;
  /** Undefined for a city with a single theme instead of three acts */
  act?: BgmAct;
}

const ACTS: BgmAct[] = ['A', 'B', 'C'];

/** Loops of a track before shuffle moves on (each loop is roughly 26–48 s) */
const SHUFFLE_LOOPS_PER_TRACK = 2;

const PLAYLIST: PlaylistEntry[] = CITY_MAPS.flatMap((map): PlaylistEntry[] => {
  const bgm = map.bgm;
  if (!bgm) return [];
  if (bgm.acts) return ACTS.map((act) => ({ theme: bgm.acts![act], map, act }));
  return [{ theme: bgm.theme, map }];
});
const PLAYLIST_BY_THEME = new Map(PLAYLIST.map((entry) => [entry.theme, entry]));
const PLAYLIST_THEMES = PLAYLIST.map((entry) => entry.theme);

export const SoundRoom: React.FC<{
  cityName: string;
  /** Playable map of the picked city; undefined for roadmap cities without a map yet */
  map: CityMapSpec | undefined;
  onClose: () => void;
  /** Shuffle moved to a track of this city: select it on the globe so the list shows its tracks */
  onShuffleCity?: (mapId: string) => void;
}> = ({ cityName, map, onClose, onShuffleCity }) => {
  const { t, locale, mapName } = useI18n();
  const [prefs, setPrefs] = useState<AudioPrefs>(() => soundEngine.getPrefs());
  const [active, setActive] = useState<BgmTheme | null>(() => soundEngine.getActiveBgmTheme());
  const [preparing, setPreparing] = useState<BgmTheme | null>(null);
  const [shuffle, setShuffle] = useState<ShuffleState<BgmTheme> | null>(null);
  const shuffleRef = useRef(shuffle);
  shuffleRef.current = shuffle;
  const onShuffleCityRef = useRef(onShuffleCity);
  onShuffleCityRef.current = onShuffleCity;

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

  const actLabel = (act: BgmAct | undefined) =>
    act ? t(`soundRoom.act${act}` as 'soundRoom.actA') : t('soundRoom.theme');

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
    if (!soundEngine.getPrefs().bgmEnabled) return;
    soundEngine.unlock();
    setPreparing(theme);
    soundEngine.crossfadeBgm({ theme });
    setActive(theme);
    void soundEngine.prepareBgm(theme).then(() => setPreparing((p) => (p === theme ? null : p)));
  };

  // Shuffle: play the current track, render the next one ahead, and move on after two loops.
  const shuffleTheme = shuffle ? currentTrack(shuffle) : undefined;
  useEffect(() => {
    if (!shuffle || !shuffleTheme) return;
    let cancelled = false;
    let timer: number | undefined;
    play(shuffleTheme);
    const city = PLAYLIST_BY_THEME.get(shuffleTheme)?.map.id;
    if (city) onShuffleCityRef.current?.(city);
    void soundEngine.prepareBgm(shuffleTheme).then(() => {
      if (cancelled) return;
      const next = upcomingTrack(shuffle);
      // Keep memory bounded while touring 48 tracks: only the lobby, this track and the next one
      soundEngine.retainBgmCache(['lobby', shuffleTheme, ...(next ? [next] : [])]);
      if (next) soundEngine.prefetchBgm([next]);
      const ms = soundEngine.bgmLoopSeconds(shuffleTheme) * SHUFFLE_LOOPS_PER_TRACK * 1000;
      timer = window.setTimeout(() => {
        setShuffle((s) => (s === shuffle ? advanceShuffle(s, PLAYLIST_THEMES, Math.random) : s));
      }, ms);
    });
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
    // `play` is recreated every render; the effect is keyed on the shuffle state alone
  }, [shuffle]);

  // Music turned off: stop the tour (the toggle is disabled until it is back on)
  useEffect(() => {
    if (!prefs.bgmEnabled && shuffleRef.current) setShuffle(null);
  }, [prefs.bgmEnabled]);

  const toggleShuffle = () => {
    if (shuffle) {
      setShuffle(null);
      return;
    }
    if (!prefs.bgmEnabled || PLAYLIST_THEMES.length === 0) return;
    soundEngine.unlock();
    setShuffle(startShuffle(PLAYLIST_THEMES, Math.random, active ?? undefined));
  };

  const skipTrack = () => {
    setShuffle((s) => (s ? advanceShuffle(s, PLAYLIST_THEMES, Math.random) : s));
  };

  /** Picking a track by hand ends the shuffle and loops that track */
  const pickTrack = (theme: BgmTheme) => {
    setShuffle(null);
    play(theme);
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
        onClick={() => pickTrack(track.theme)}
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

  const nowEntry = active ? PLAYLIST_BY_THEME.get(active) : undefined;
  const nowTitle = nowEntry
    ? mapName(nowEntry.map)
    : active === 'lobby'
      ? t('soundRoom.lobby')
      : t('soundRoom.nothingPlaying');
  const nowDetail = nowEntry ? actLabel(nowEntry.act) : undefined;
  const nextTheme = shuffle ? upcomingTrack(shuffle) : undefined;
  const nextEntry = nextTheme ? PLAYLIST_BY_THEME.get(nextTheme) : undefined;
  const nowPreparing = preparing !== null && preparing === active;

  // Portal to <body>: lobby containers create their own containing block, which would pin a
  // `position: fixed` panel inside the card instead of the viewport corner / bottom sheet.
  return createPortal(
    <section className="sound-room" aria-label={t('soundRoom.title')}>
      <header className="sound-room-header">
        <h3>
          <UiIcon name="music" />
          {t('soundRoom.title')}
        </h3>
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

      <div className="sound-room-city">
        <h4 className="sound-room-city-title">{t('soundRoom.subtitle', { city: cityName })}</h4>
        <div className="sound-room-list">
          {cityTracks.length > 0 ? (
            cityTracks.map(renderTrack)
          ) : (
            <p className="muted sound-room-empty">{t('soundRoom.noTracks')}</p>
          )}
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
      </div>

      <div className="sound-room-player">
        <div className="sound-room-now" aria-live="polite">
          <UiIcon name={nowPreparing ? 'waiting' : 'nowPlaying'} />
          <span className="sound-room-now-text">
            <span className="sound-room-now-kicker">
              {nowPreparing ? t('soundRoom.preparing') : t('soundRoom.nowPlaying')}
              {shuffle && (
                <span className="sound-room-now-position">
                  {t('soundRoom.shufflePosition', { n: shuffle.index + 1, total: shuffle.order.length })}
                </span>
              )}
            </span>
            <span className="sound-room-now-title">
              {nowTitle}
              {nowDetail && <span className="sound-room-now-detail">{nowDetail}</span>}
            </span>
            {nextEntry && (
              <span className="sound-room-now-next">
                {t('soundRoom.upNext', { city: mapName(nextEntry.map), track: actLabel(nextEntry.act) })}
              </span>
            )}
          </span>
        </div>
        <div className="sound-room-controls">
          <button
            type="button"
            className={`btn sound-room-shuffle-btn ${shuffle ? 'active' : ''}`}
            aria-pressed={shuffle !== null}
            title={t('soundRoom.shuffleTitle')}
            disabled={!prefs.bgmEnabled || PLAYLIST_THEMES.length === 0}
            onClick={toggleShuffle}
          >
            <UiIcon name="shuffle" />
            {t('soundRoom.shuffle')}
          </button>
          <button
            type="button"
            className="btn sound-room-skip-btn"
            aria-label={t('soundRoom.nextTrack')}
            title={t('soundRoom.nextTrack')}
            disabled={!shuffle}
            onClick={skipTrack}
          >
            <UiIcon name="skipTrack" pos="solo" />
          </button>
        </div>
      </div>
    </section>,
    document.body
  );
};

export default SoundRoom;
