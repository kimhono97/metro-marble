/**
 * Development-only BGM lab (P-009 prototype). Mounted by main.tsx only in `npm run dev` with
 * `?bgmlab` in the URL; never part of a production build, so its labels are not localised.
 */
import React, { useEffect, useState } from 'react';
import { BgmTheme, soundEngine } from '../../audio/soundEngine';
import { CITY_ACT_PATTERNS, LAB_ONLY_PATTERNS } from '../../audio/tracks';

/** Every city's current theme followed by its acts, then lab-only versions and the lobby */
const CITY_THEMES: BgmTheme[] = ['seoul', 'tokyo', 'beijing', 'moscow', 'singapore', 'london', 'berlin', 'delhi'];
const ACT_NAMES: Record<string, string> = { A: 'A · traditional', B: 'B · modern', C: 'C · finale' };
const TRACKS: Array<{ theme: BgmTheme; label: string }> = [
  ...CITY_THEMES.flatMap((city) => [
    { theme: city, label: `${city} (current)` },
    ...(Object.keys(CITY_ACT_PATTERNS) as BgmTheme[])
      .filter((id) => id.startsWith(city) && id !== city)
      .map((id) => ({ theme: id, label: `${city} ${ACT_NAMES[id.slice(city.length)] ?? id}` })),
  ]),
  ...(Object.keys(LAB_ONLY_PATTERNS) as BgmTheme[]).map((id) => ({ theme: id, label: `${id} (earlier version)` })),
  { theme: 'lobby', label: 'Lobby' },
];

const box: React.CSSProperties = {
  position: 'fixed',
  left: 12,
  bottom: 12,
  zIndex: 9999,
  width: 300,
  maxHeight: 'calc(100vh - 24px)',
  overflowY: 'auto',
  padding: 12,
  borderRadius: 10,
  background: 'rgba(15, 23, 42, 0.94)',
  border: '1px solid #334155',
  color: '#e2e8f0',
  font: '12px/1.4 system-ui, sans-serif',
  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
};

const btn: React.CSSProperties = {
  padding: '6px 8px',
  borderRadius: 6,
  border: '1px solid #475569',
  background: '#1e293b',
  color: 'inherit',
  cursor: 'pointer',
  font: 'inherit',
};

export const BgmLab: React.FC = () => {
  const [crossfade, setCrossfade] = useState(true);
  const [active, setActive] = useState<BgmTheme | null>(soundEngine.getActiveBgmTheme());
  const [info, setInfo] = useState<string>('');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setActive(soundEngine.getActiveBgmTheme()), 500);
    return () => window.clearInterval(id);
  }, []);

  const play = async (theme: BgmTheme) => {
    soundEngine.unlock();
    if (crossfade) soundEngine.crossfadeBgm({ theme });
    else soundEngine.startBgm({ theme });
    setActive(theme);
    const stats = await soundEngine.analyzeTheme(theme);
    if (stats) {
      setInfo(`${theme}: ${stats.seconds.toFixed(1)} s loop · RMS ${stats.rms.toFixed(3)} · peak ${stats.peak.toFixed(2)}`);
    }
  };

  const save = async (theme: BgmTheme) => {
    setInfo(`${theme}: rendering…`);
    const blob = await soundEngine.renderThemeWav(theme, 2);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `metro-marble-${theme}.wav`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    setInfo(`${theme}: saved (2 loops)`);
  };

  if (collapsed) {
    return (
      <button type="button" style={{ ...box, width: 'auto', cursor: 'pointer' }} onClick={() => setCollapsed(false)}>
        BGM lab
      </button>
    );
  }

  return (
    <div style={box}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <strong>BGM lab · P-009</strong>
        <button type="button" style={btn} onClick={() => setCollapsed(true)}>
          –
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 6 }}>
        {TRACKS.map((t) => (
          <React.Fragment key={t.theme}>
            <button
              type="button"
              style={{ ...btn, textAlign: 'left', borderColor: active === t.theme ? '#38bdf8' : '#475569' }}
              onClick={() => void play(t.theme)}
            >
              {active === t.theme ? '▶ ' : ''}
              {t.label}
            </button>
            <button type="button" style={btn} title="Save 2 loops as WAV" onClick={() => void save(t.theme)}>
              WAV
            </button>
          </React.Fragment>
        ))}
      </div>
      <label style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 8 }}>
        <input type="checkbox" checked={crossfade} onChange={(e) => setCrossfade(e.target.checked)} />
        Switch on the next bar with a crossfade
      </label>
      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
        <button type="button" style={btn} onClick={() => soundEngine.stopBgm()}>
          Stop
        </button>
      </div>
      {info && <div style={{ marginTop: 8, color: '#94a3b8' }}>{info}</div>}
      <div style={{ marginTop: 8, color: '#64748b' }}>
        In games, acts follow the music style chosen in the audio settings (flow: A → B → C by round).
      </div>
    </div>
  );
};
