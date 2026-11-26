/**
 * Hybrid Web Audio Sound Engine for Metro Marble.
 * - BGM: Plays a real-instrument audio file (`url`) with seamless loop & crossfade when present,
 *   and automatically falls back to a calm, low-pass filtered traditional pentatonic acoustic-style
 *   procedural loop (0 KB, 100% offline PWA safe).
 * - SFX: Zero-latency procedural Web Audio synthesis for dice, train steps, metro chimes,
 *   cash flow, building upgrades, auction gavel, trade deals, and alerts.
 */

export type BgmTheme = 'lobby' | 'seoul' | 'tokyo' | 'beijing' | 'moscow' | 'singapore' | 'london' | 'default';

export interface BgmConfig {
  url?: string;
  theme: BgmTheme;
}

export type SfxKind =
  | 'click'
  | 'pinSelect'
  | 'gameStart'
  | 'dice'
  | 'double'
  | 'trainStep'
  | 'arrive'
  | 'cashIn'
  | 'cashOut'
  | 'buy'
  | 'build'
  | 'complex'
  | 'auctionStart'
  | 'auctionBid'
  | 'auctionWon'
  | 'tradeOffer'
  | 'tradeAccept'
  | 'tradeReject'
  | 'card'
  | 'suspend'
  | 'bankrupt'
  | 'victory';

export interface AudioPrefs {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  bgmVolume: number; // 0..1
  sfxVolume: number; // 0..1
}

const PREFS_KEY = 'metro-marble-audio-prefs-v1';

const DEFAULT_PREFS: AudioPrefs = {
  bgmEnabled: true,
  sfxEnabled: true,
  bgmVolume: 0.34,
  sfxVolume: 0.6,
};

function loadPrefs(): AudioPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
    return {
      bgmEnabled: typeof parsed.bgmEnabled === 'boolean' ? parsed.bgmEnabled : DEFAULT_PREFS.bgmEnabled,
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : DEFAULT_PREFS.sfxEnabled,
      bgmVolume:
        typeof parsed.bgmVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.bgmVolume))
          : DEFAULT_PREFS.bgmVolume,
      sfxVolume:
        typeof parsed.sfxVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.sfxVolume))
          : DEFAULT_PREFS.sfxVolume,
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(prefs: AudioPrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

type PluckTimbre = 'lounge' | 'gayageum' | 'koto' | 'guzheng' | 'balalaika' | 'marimba' | 'harp';
/**
 * Soft acoustic percussion codes:
 * - 'K': warm low drum (Janggu Kung / Taiko / Tanggu / Bodhran / open Kompang "tung")
 * - 'T': crisp stick/rim (Janggu Deok / Hyoshigi / Kompang slap "pak")
 * - 'D': combined low+rim downbeat (Janggu Deong)
 * - 'W': hollow woodblock (Chinese Muyu / Bangzi)
 * - 'H': soft brushed shaker/tick (Lounge)
 */
type PercHit = 'K' | 'T' | 'D' | 'W' | 'H' | null;

interface ThemePattern {
  tempoMs: number;
  timbre: PluckTimbre;
  melody: (number | null)[];
  harmony?: (number | null)[];
  bass: (number | null)[];
  perc?: PercHit[];
}

/**
 * Subdivided traditional rhythmic BGM patterns (16th-note / compound 9/8 / 6/8 grids)
 * so each city's native groove and melodic phrasing come alive while staying calm and soothing.
 */
const THEME_PHRASES: Record<BgmTheme, ThemePattern> = {
  // Lobby: Relaxed 16th-note global transit lounge (Fmaj7 - Dm7 - Bbmaj7 - C9)
  lobby: {
    tempoMs: 195,
    timbre: 'lounge',
    melody: [
      65, null, null, 69, null, null, 72, null, 76, null, 74, null, 72, null, 69, null,
      62, null, null, 65, null, 69, null, 72, 69, null, null, 65, 64, null, null, null,
      70, null, null, 69, null, null, 65, null, 62, null, 65, null, 69, null, 72, null,
      67, null, 72, null, 74, null, 72, 69, 65, null, null, null, null, null, null, null,
    ],
    harmony: [
      null, null, 60, null, null, null, null, null, null, null, 60, null, null, null, null, null,
      null, null, 57, null, null, null, null, null, null, null, 57, null, null, null, null, null,
      null, null, 58, null, null, null, null, null, null, null, 58, null, null, null, null, null,
      null, null, 60, null, null, null, null, null, null, null, null, null, null, null, null, null,
    ],
    bass: [
      53, null, null, null, null, null, 48, null, null, null, 53, null, null, null, 48, null,
      50, null, null, null, null, null, 57, null, null, null, 50, null, null, null, 55, null,
      46, null, null, null, null, null, 53, null, null, null, 46, null, null, null, 53, null,
      48, null, null, null, null, null, 55, null, 53, null, null, null, null, null, null, null,
    ],
    perc: [
      'K', null, 'H', null, null, null, 'H', null, 'K', null, 'H', null, null, 'H', null, null,
    ],
  },

  // Seoul: Korean Semachi-jangdan (세마치장단 9/8 = 3+3+3 compound triple, 36 steps = 4 bars)
  // Pyeongjo pentatonic (C-D-E-G-A) with Gayageum lilting grace phrasing & soft Janggu groove
  seoul: {
    tempoMs: 185,
    timbre: 'gayageum',
    melody: [
      // Bar 1 (9 steps: 1-2-3 | 4-5-6 | 7-8-9)
      60, null, 62, 64, null, 67, 69, 67, 64,
      // Bar 2
      67, null, 64, 62, null, 60, 62, null, null,
      // Bar 3
      64, null, 67, 69, null, 72, 69, 67, 64,
      // Bar 4
      67, 64, 62, 60, null, null, null, null, null,
      // Bar 5
      69, null, 72, 74, null, 72, 69, 67, 64,
      // Bar 6
      67, null, 69, 67, 64, 62, 64, null, null,
      // Bar 7
      72, null, 69, 67, null, 64, 62, 64, 67,
      // Bar 8
      60, null, 64, 60, null, null, null, null, null,
    ],
    harmony: [
      null, null, null, 55, null, null, null, null, null,
      null, null, null, 55, null, null, null, null, null,
      null, null, null, 60, null, null, null, null, null,
      null, null, null, 55, null, null, null, null, null,
    ],
    bass: [
      48, null, null, null, null, null, 55, null, null,
      45, null, null, null, null, null, 50, null, null,
      48, null, null, null, null, null, 52, null, null,
      55, null, null, 48, null, null, null, null, null,
      50, null, null, null, null, null, 55, null, null,
      45, null, null, null, null, null, 52, null, null,
      48, null, null, null, null, null, 55, null, null,
      48, null, null, null, null, null, null, null, null,
    ],
    // Semachi Janggu: Deong(1) - Deok(4) - Kung(6) - Kung(7) - Deok(9)
    perc: ['D', null, null, 'T', null, 'K', 'K', null, 'T'],
  },

  // Tokyo: Japanese Koto & Shamisen 16th-note Miyako-bushi / Yo-scale (64 steps = 4 bars of 16)
  // Crisp syncopated plucks, quick 16th grace turns (69-71-69), and subtle Taiko + Hyoshigi pulse
  tokyo: {
    tempoMs: 175,
    timbre: 'koto',
    melody: [
      // Bar 1
      62, null, 64, null, 69, null, 71, 69, 64, null, 62, 64, 69, null, null, null,
      // Bar 2
      71, null, 69, 64, 62, null, 59, null, 62, 64, 69, null, 64, null, null, null,
      // Bar 3
      62, null, 64, 69, 74, null, 71, 69, 71, null, 74, 76, 74, null, 71, null,
      // Bar 4
      69, 64, 62, null, 64, null, 59, 62, 62, null, null, null, null, null, null, null,
    ],
    harmony: [
      null, null, null, 57, null, null, null, null, null, null, null, 57, null, null, 62, null,
      null, null, null, 55, null, null, null, null, null, null, null, 57, null, null, null, null,
      null, null, null, 57, null, null, null, null, null, null, null, 62, null, null, 64, null,
      null, null, null, 57, null, null, null, null, null, null, null, null, null, null, null, null,
    ],
    bass: [
      50, null, null, null, null, null, 57, null, 50, null, null, null, 57, null, null, null,
      47, null, null, null, null, null, 52, null, 50, null, null, null, 57, null, null, null,
      50, null, null, null, null, null, 57, null, 52, null, null, null, 57, null, null, null,
      52, null, null, null, 57, null, null, null, 50, null, null, null, null, null, null, null,
    ],
    // Subtle Japanese Taiko & wood clack syncopation
    perc: [
      'K', null, null, null, 'T', null, null, 'T', 'K', null, null, 'K', 'T', null, null, null,
    ],
  },

  // Beijing: Chinese Gong-mode pentatonic (G-A-B-D-E) Guzheng 16th-note flowing arpeggios
  // Inspired by Jiangnan Sizhu & Jasmine phrasing with crisp Muyu (woodblock) pulse
  beijing: {
    tempoMs: 170,
    timbre: 'guzheng',
    melody: [
      // Bar 1: flowing ascending arpeggio + graceful turn
      67, null, 69, 71, 74, null, 71, 69, 67, 69, 71, null, 69, null, 67, null,
      // Bar 2: gentle pentatonic cascade
      64, null, 67, 69, 67, null, 64, 62, 64, null, 67, null, 62, null, null, null,
      // Bar 3: bright high Guzheng flourish
      67, 69, 71, 74, 76, null, 74, 71, 74, null, 76, 79, 76, null, 74, 71,
      // Bar 4: serene resolution
      69, null, 71, 69, 67, 64, 62, 64, 67, null, null, null, null, null, null, null,
    ],
    harmony: [
      null, 62, null, null, null, 62, null, null, null, null, 62, null, null, 62, null, null,
      null, 59, null, null, null, 62, null, null, null, 59, null, null, null, null, null, null,
      null, 62, null, null, null, 67, null, null, null, 67, null, null, null, 64, null, null,
      null, 62, null, null, null, 59, null, null, null, null, null, null, null, null, null, null,
    ],
    bass: [
      55, null, null, null, null, null, 50, null, 55, null, null, null, 50, null, null, null,
      52, null, null, null, null, null, 50, null, 48, null, null, null, 50, null, null, null,
      48, null, null, null, null, null, 55, null, 50, null, null, null, 55, null, null, null,
      50, null, null, null, 52, null, null, null, 55, null, null, null, null, null, null, null,
    ],
    // Chinese Tanggu downbeat + crisp Muyu (woodblock) off-beat subdivision
    perc: [
      'K', null, 'W', null, 'W', null, null, 'W', 'K', null, 'W', null, 'W', null, 'W', null,
    ],
  },

  // Moscow: Slavic A minor Balalaika (64 steps = 4 bars of 16). Bars 1-2 keep the original
  // natural-minor motif; bars 3-4 climb to a bright upper flourish and resolve through the
  // harmonic-minor leading tone (G#). Strummed oom-pah pulse: low drum on the beat, rim
  // ticks on the off-beats like a balalaika/garmon dance accompaniment.
  moscow: {
    tempoMs: 175,
    timbre: 'balalaika',
    melody: [
      // Bar 1: original motif
      57, null, 60, 64, 62, null, 60, 59, 57, null, 56, 57, 60, null, null, null,
      // Bar 2: answer phrase
      64, null, 65, 64, 62, null, 60, 59, 60, 59, 57, null, 57, null, null, null,
      // Bar 3: climb to the upper register
      65, null, 69, 72, 71, null, 69, 67, 69, 71, 72, null, 74, null, 72, 71,
      // Bar 4: harmonic-minor turn and resolution
      69, 68, 69, null, 64, null, 60, 62, 64, null, 59, null, 57, null, null, null,
    ],
    harmony: [
      null, null, null, 60, null, null, null, 64, null, null, null, 60, null, null, null, null,
      null, null, null, 62, null, null, null, 65, null, null, null, 59, null, null, null, null,
      null, null, null, 65, null, null, null, 69, null, null, null, 62, null, null, 67, null,
      null, null, null, 64, null, null, null, 59, null, null, null, 60, null, null, null, null,
    ],
    bass: [
      45, null, null, null, 52, null, null, null, 44, null, null, null, 45, null, null, null,
      48, null, null, null, 50, null, null, null, 52, null, null, null, 45, null, null, null,
      41, null, null, null, 48, null, null, null, 43, null, null, null, 50, null, null, null,
      40, null, null, null, 47, null, null, null, 45, null, null, null, null, null, null, null,
    ],
    perc: [
      'K', null, 'T', null, 'K', null, 'T', 'T', 'K', null, 'T', null, 'K', 'T', 'T', null,
    ],
  },

  // Singapore: bright tropical major-pentatonic (C-D-E-G-A) Marimba over a I-vi-IV-V
  // (C - Am - F - G) progression, one chord per bar (64 steps = 4 bars of 16). Off-beat chord
  // plucks keep a light island lilt; the percussion is an interlocking Malay Kompang frame-drum
  // figure (open "tung" + slapped "pak") with a shaker pickup.
  singapore: {
    tempoMs: 170,
    timbre: 'marimba',
    melody: [
      // Bar 1 (C): rising call
      67, null, 69, 72, 69, null, 67, 64, 67, null, 72, null, 74, 72, 69, null,
      // Bar 2 (Am): answer that dips to E
      69, null, 72, 76, 74, null, 72, 69, 67, 69, 64, null, 69, null, null, null,
      // Bar 3 (F): upper-register flourish over the added sixth/ninth
      72, null, 74, 76, 79, null, 76, 74, 72, 74, 76, null, 74, null, 72, 69,
      // Bar 4 (G): stepwise descent resolving home to C
      67, null, 69, 67, 64, 62, 64, null, 67, null, 62, null, 60, null, null, null,
    ],
    harmony: [
      null, null, 64, null, null, null, 67, null, null, null, 64, null, null, null, 67, null,
      null, null, 60, null, null, null, 64, null, null, null, 60, null, null, null, 64, null,
      null, null, 65, null, null, null, 69, null, null, null, 65, null, null, null, 69, null,
      null, null, 62, null, null, null, 67, null, null, null, 62, null, null, null, null, null,
    ],
    bass: [
      48, null, null, null, null, null, 55, null, 48, null, null, null, 55, null, null, null,
      45, null, null, null, null, null, 52, null, 45, null, null, null, 52, null, null, null,
      41, null, null, null, null, null, 48, null, 41, null, null, null, 48, null, null, null,
      43, null, null, null, null, null, 50, null, 43, null, null, null, 47, null, null, null,
    ],
    perc: [
      'K', null, 'T', 'T', null, 'T', 'K', null, 'K', null, 'T', 'T', null, 'T', null, 'H',
    ],
  },

  // London: Celtic Mixolydian 6/8 Jig (12 steps per bar: 3+3+3+3 lilting groove)
  london: {
    tempoMs: 165,
    timbre: 'harp',
    melody: [
      62, null, 66, 69, 67, 66, 64, null, 62, 60, null, 62,
      69, null, 71, 69, 67, 66, 64, null, 60, 62, null, null,
    ],
    bass: [
      50, null, null, 55, null, null, 48, null, null, 50, null, null,
      50, null, null, 55, null, null, 48, null, null, 50, null, null,
    ],
    perc: ['K', null, 'T', 'K', null, 'T'],
  },

  default: {
    tempoMs: 185,
    timbre: 'lounge',
    melody: [
      60, null, 64, null, 67, null, 69, 67, 64, null, 62, null, 60, null, null, null,
    ],
    bass: [
      48, null, null, null, 55, null, null, null, 45, null, null, null, 48, null, null, null,
    ],
    perc: ['K', null, 'H', null, null, null, 'H', null],
  },
};

type PrefsListener = (prefs: AudioPrefs) => void;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private prefs: AudioPrefs = loadPrefs();
  private listeners = new Set<PrefsListener>();

  // BGM state
  private activeBgmConfig: BgmConfig | null = null;
  private bgmAudioEl: HTMLAudioElement | null = null;
  private bgmBufferSource: AudioBufferSourceNode | null = null;
  private bgmBufferCache = new Map<BgmTheme, AudioBuffer>();
  private bgmRenderSeq = 0;
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private unlocked = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlockOnce = () => {
        this.unlock();
        window.removeEventListener('pointerdown', unlockOnce);
        window.removeEventListener('keydown', unlockOnce);
      };
      window.addEventListener('pointerdown', unlockOnce, { passive: true });
      window.addEventListener('keydown', unlockOnce, { passive: true });
    }
  }

  getPrefs(): AudioPrefs {
    return { ...this.prefs };
  }

  subscribe(fn: PrefsListener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emitPrefs(): void {
    const snap = this.getPrefs();
    for (const fn of this.listeners) fn(snap);
  }

  updatePrefs(patch: Partial<AudioPrefs>): void {
    const prevBgmOn = this.prefs.bgmEnabled;
    this.prefs = { ...this.prefs, ...patch };
    savePrefs(this.prefs);
    this.syncVolumes();

    if (this.prefs.bgmEnabled && !prevBgmOn && this.activeBgmConfig) {
      this.beginBgmPlayback(this.activeBgmConfig);
    } else if (!this.prefs.bgmEnabled && prevBgmOn) {
      this.pauseBgmInternal();
    }
    this.emitPrefs();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.bgmGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.syncVolumes();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private syncVolumes(): void {
    if (this.bgmGain && this.ctx) {
      const target = this.prefs.bgmEnabled ? this.prefs.bgmVolume * 0.45 : 0;
      this.bgmGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
    if (this.sfxGain && this.ctx) {
      const target = this.prefs.sfxEnabled ? this.prefs.sfxVolume : 0;
      this.sfxGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
    }
    if (this.bgmAudioEl) {
      this.bgmAudioEl.volume = this.prefs.bgmEnabled ? this.prefs.bgmVolume : 0;
    }
  }

  unlock(): void {
    this.unlocked = true;
    this.ensureContext();
    if (
      this.prefs.bgmEnabled &&
      this.activeBgmConfig &&
      !this.bgmBufferSource &&
      !this.bgmTimer &&
      !this.bgmAudioEl
    ) {
      this.beginBgmPlayback(this.activeBgmConfig);
    }
  }

  // ==================== BGM (Hybrid: Real Audio File -> Offline Pre-rendered AudioBuffer Loop) ====================

  startBgm(config: BgmConfig): void {
    const same =
      this.activeBgmConfig &&
      this.activeBgmConfig.url === config.url &&
      this.activeBgmConfig.theme === config.theme;
    if (same && (this.bgmBufferSource !== null || this.bgmTimer !== null || this.bgmAudioEl !== null)) {
      return;
    }
    this.stopBgm();
    this.activeBgmConfig = config;
    if (this.prefs.bgmEnabled && this.unlocked) {
      this.beginBgmPlayback(config);
    }
  }

  stopBgm(): void {
    this.activeBgmConfig = null;
    this.pauseBgmInternal();
  }

  private pauseBgmInternal(): void {
    this.bgmRenderSeq += 1;
    if (this.bgmBufferSource) {
      try {
        this.bgmBufferSource.stop();
        this.bgmBufferSource.disconnect();
      } catch {
        // ignore if already stopped
      }
      this.bgmBufferSource = null;
    }
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.bgmAudioEl) {
      this.bgmAudioEl.pause();
      this.bgmAudioEl.src = '';
      this.bgmAudioEl = null;
    }
  }

  private beginBgmPlayback(config: BgmConfig): void {
    this.pauseBgmInternal();
    if (!this.prefs.bgmEnabled) return;

    if (config.url) {
      const audio = new Audio(config.url);
      audio.loop = true;
      audio.volume = this.prefs.bgmVolume;
      audio.preload = 'auto';
      this.bgmAudioEl = audio;

      audio
        .play()
        .catch(() => {
          // Real audio file missing or blocked -> seamlessly fall back to procedural pentatonic BGM
          if (this.bgmAudioEl === audio) {
            this.bgmAudioEl = null;
            this.startProceduralBgm(config.theme);
          }
        });
      audio.onerror = () => {
        if (this.bgmAudioEl === audio) {
          this.bgmAudioEl = null;
          this.startProceduralBgm(config.theme);
        }
      };
      return;
    }

    this.startProceduralBgm(config.theme);
  }

  private startProceduralBgm(theme: BgmTheme): void {
    if (this.bgmBufferSource !== null || this.bgmTimer !== null || !this.prefs.bgmEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain) return;

    const OfflineCtx =
      typeof window !== 'undefined'
        ? window.OfflineAudioContext ||
          (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
            .webkitOfflineAudioContext
        : undefined;

    if (!OfflineCtx) {
      this.startProceduralBgmFallback(theme, ctx);
      return;
    }

    const cached = this.bgmBufferCache.get(theme);
    if (cached) {
      this.playLoopBuffer(ctx, cached);
      return;
    }

    const seq = ++this.bgmRenderSeq;
    void this.renderThemeBuffer(theme, ctx, OfflineCtx)
      .then((buf) => {
        if (seq !== this.bgmRenderSeq || !this.prefs.bgmEnabled || !this.ctx || !this.bgmGain) {
          return;
        }
        this.bgmBufferCache.set(theme, buf);
        this.playLoopBuffer(this.ctx, buf);
      })
      .catch(() => {
        if (seq === this.bgmRenderSeq && this.prefs.bgmEnabled && this.ctx) {
          this.startProceduralBgmFallback(theme, this.ctx);
        }
      });
  }

  private playLoopBuffer(ctx: AudioContext, buffer: AudioBuffer): void {
    if (!this.bgmGain) return;
    if (this.bgmBufferSource) {
      try {
        this.bgmBufferSource.stop();
        this.bgmBufferSource.disconnect();
      } catch {
        // ignore
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(this.bgmGain);
    src.start(0);
    this.bgmBufferSource = src;
  }

  /**
   * Renders one complete loop of the theme offline on a dedicated audio render thread,
   * then wraps the decay tail back onto the start of the buffer for a 100% seamless,
   * zero-click, zero-jitter hardware-clock loop.
   */
  private async renderThemeBuffer(
    theme: BgmTheme,
    liveCtx: AudioContext,
    OfflineCtx: typeof OfflineAudioContext
  ): Promise<AudioBuffer> {
    const pattern = THEME_PHRASES[theme] ?? THEME_PHRASES.default;
    const sampleRate = liveCtx.sampleRate || 44100;
    const stepSec = pattern.tempoMs / 1000;
    const loopSteps = pattern.melody.length;
    const loopDur = loopSteps * stepSec;
    const tailSec = 1.8;
    const totalFrames = Math.ceil((loopDur + tailSec) * sampleRate);

    const offline = new OfflineCtx(1, totalFrames, sampleRate);
    for (let idx = 0; idx < loopSteps; idx++) {
      this.schedulePatternStep(offline, offline.destination, pattern, idx, idx * stepSec);
    }

    const rendered = await offline.startRendering();
    const loopFrames = Math.max(1, Math.round(loopDur * sampleRate));
    const loopBuf = liveCtx.createBuffer(1, loopFrames, sampleRate);
    const src = rendered.getChannelData(0);
    const dst = loopBuf.getChannelData(0);

    // Copy primary loop body
    for (let i = 0; i < loopFrames && i < src.length; i++) {
      dst[i] = src[i];
    }
    // Wrap decay tail cleanly into the beginning so loop boundary has zero click/cut
    for (let i = loopFrames; i < src.length; i++) {
      dst[(i - loopFrames) % loopFrames] += src[i];
    }
    return loopBuf;
  }

  private schedulePatternStep(
    ctx: BaseAudioContext,
    dest: AudioNode,
    pattern: ThemePattern,
    idx: number,
    startTime: number
  ): void {
    const mNote = pattern.melody[idx];
    const hNote = pattern.harmony ? pattern.harmony[idx % pattern.harmony.length] : null;
    const bNote = pattern.bass[idx % pattern.bass.length];
    const pHit = pattern.perc ? pattern.perc[idx % pattern.perc.length] : null;

    if (mNote !== null) {
      this.playTraditionalPluck(
        ctx,
        dest,
        midiToHz(mNote),
        startTime,
        0.34,
        pattern.timbre === 'marimba'
          ? 0.7
          : pattern.timbre === 'koto' || pattern.timbre === 'guzheng'
            ? 0.95
            : 1.25,
        pattern.timbre
      );
    }
    if (hNote !== null) {
      this.playTraditionalPluck(ctx, dest, midiToHz(hNote), startTime, 0.14, 0.72, pattern.timbre);
    }
    if (bNote !== null) {
      this.playWarmPad(ctx, dest, midiToHz(bNote), startTime, 0.21, 1.35);
    }
    if (pHit !== null) {
      this.playSoftPerc(ctx, dest, pHit, startTime);
    }
  }

  private startProceduralBgmFallback(theme: BgmTheme, ctx: AudioContext): void {
    if (this.bgmTimer !== null || !this.prefs.bgmEnabled || !this.bgmGain) return;
    const pattern = THEME_PHRASES[theme] ?? THEME_PHRASES.default;
    this.bgmStep = 0;

    const tick = () => {
      if (!this.prefs.bgmEnabled || !this.ctx || !this.bgmGain) return;
      if (this.ctx.state === 'suspended') return;
      const idx = this.bgmStep % pattern.melody.length;
      this.schedulePatternStep(this.ctx, this.bgmGain, pattern, idx, this.ctx.currentTime);
      this.bgmStep += 1;
    };

    tick();
    this.bgmTimer = window.setInterval(tick, pattern.tempoMs);
  }

  /**
   * Soft plucked string tailored per regional instrument (Gayageum / Koto / Guzheng / Balalaika /
   * Harp); 'marimba' reuses the same voice as a struck bar: sine body, 4th-partial overtone, short decay.
   */
  private playTraditionalPluck(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number,
    timbre: PluckTimbre
  ): void {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type =
      timbre === 'koto' || timbre === 'guzheng' ? 'sawtooth' : timbre === 'marimba' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    // Regional pitch articulation: Gayageum nonghyeon bend, Guzheng slight silk shimmer
    if (timbre === 'gayageum') {
      osc.frequency.exponentialRampToValueAtTime(freq * 1.006, startTime + 0.11);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.28);
    } else if (timbre === 'guzheng') {
      osc.frequency.setValueAtTime(freq * 0.996, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.045);
    }

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(
      freq * (timbre === 'guzheng' ? 3 : timbre === 'marimba' ? 4 : 2),
      startTime
    );

    const brightStart =
      timbre === 'marimba'
        ? Math.min(3200, freq * 6.0)
        : timbre === 'koto' || timbre === 'guzheng'
          ? Math.min(2800, freq * 5.2)
          : Math.min(2100, freq * 4.0);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(brightStart, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.25), startTime + dur * 0.72);

    const attack =
      timbre === 'marimba' ? 0.004 : timbre === 'koto' || timbre === 'balalaika' ? 0.008 : 0.014;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    const h2Gain = ctx.createGain();
    h2Gain.gain.setValueAtTime(timbre === 'guzheng' ? 0.12 : timbre === 'marimba' ? 0.22 : 0.16, startTime);

    osc.connect(filter);
    osc2.connect(h2Gain);
    h2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + dur + 0.05);
    osc2.stop(startTime + dur + 0.05);
  }

  /** Subtle acoustic traditional percussion (Janggu / Taiko / Muyu woodblock / Soft brush) */
  private playSoftPerc(
    ctx: BaseAudioContext,
    dest: AudioNode,
    kind: Exclude<PercHit, null>,
    startTime: number
  ): void {
    const hitLow = (baseHz: number, endHz: number, peak: number, dur: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseHz, startTime);
      osc.frequency.exponentialRampToValueAtTime(endHz, startTime + dur);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peak, startTime + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.connect(g);
      g.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
    };

    const hitWood = (freq: number, peak: number, dur: number) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.84, startTime + dur);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 1.15, startTime);
      filter.Q.setValueAtTime(3.2, startTime);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peak, startTime + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
    };

    if (kind === 'K') {
      hitLow(122, 62, 0.22, 0.14);
    } else if (kind === 'D') {
      hitLow(132, 66, 0.22, 0.16);
      hitWood(920, 0.08, 0.055);
    } else if (kind === 'T') {
      hitWood(1080, 0.09, 0.05);
    } else if (kind === 'W') {
      hitWood(760, 0.085, 0.065);
    } else if (kind === 'H') {
      hitWood(2600, 0.035, 0.03);
    }
  }

  /** Soft warm drone bass pad */
  private playWarmPad(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number
  ): void {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(startTime);
    osc.stop(startTime + dur + 0.05);
  }

  // ==================== SFX (Zero-latency Procedural Web Audio) ====================

  playSfx(kind: SfxKind, opts?: { pitchOffset?: number }): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const out = this.sfxGain;
    const pMult = opts?.pitchOffset ? Math.pow(2, opts.pitchOffset / 12) : 1;

    switch (kind) {
      case 'click':
        this.tone(ctx, out, 'triangle', 680 * pMult, 520 * pMult, now, 0.055, 0.14);
        break;

      case 'pinSelect':
        // Crisp radar / city pin chime
        this.tone(ctx, out, 'sine', 740 * pMult, 740 * pMult, now, 0.09, 0.16);
        this.tone(ctx, out, 'sine', 987.77 * pMult, 987.77 * pMult, now + 0.055, 0.16, 0.15);
        break;

      case 'gameStart':
        // Uplifting metro departure 3-note chime
        this.tone(ctx, out, 'sine', 523.25, 523.25, now, 0.12, 0.2);
        this.tone(ctx, out, 'sine', 659.25, 659.25, now + 0.09, 0.14, 0.2);
        this.tone(ctx, out, 'sine', 783.99, 783.99, now + 0.18, 0.28, 0.24);
        break;

      case 'dice': {
        // 5 rapid wooden clatter taps
        const offsets = [0, 0.06, 0.13, 0.21, 0.3];
        const freqs = [340, 420, 310, 470, 380];
        offsets.forEach((off, i) => {
          this.tone(ctx, out, 'triangle', freqs[i], freqs[i] * 0.65, now + off, 0.05, 0.2);
          this.noiseBurst(ctx, out, now + off, 0.025, 1600, 0.09);
        });
        break;
      }

      case 'double':
        this.tone(ctx, out, 'sine', 523.25, 523.25, now, 0.14, 0.22);
        this.tone(ctx, out, 'sine', 659.25, 659.25, now + 0.08, 0.14, 0.22);
        this.tone(ctx, out, 'sine', 783.99, 783.99, now + 0.16, 0.22, 0.26);
        break;

      case 'trainStep':
        this.tone(ctx, out, 'sine', 290 * pMult, 240 * pMult, now, 0.06, 0.11);
        break;

      case 'arrive':
        // Gentle subway station arrival chime (warm 2-note marimba)
        this.tone(ctx, out, 'sine', 587.33, 587.33, now, 0.18, 0.16);
        this.tone(ctx, out, 'sine', 880, 880, now + 0.11, 0.26, 0.18);
        break;

      case 'cashIn':
        this.tone(ctx, out, 'sine', 784, 784, now, 0.11, 0.22);
        this.tone(ctx, out, 'sine', 1046.5, 1046.5, now + 0.08, 0.24, 0.24);
        break;

      case 'cashOut':
        this.tone(ctx, out, 'triangle', 440, 360, now, 0.12, 0.18);
        this.tone(ctx, out, 'triangle', 330, 270, now + 0.09, 0.16, 0.16);
        break;

      case 'buy':
        this.tone(ctx, out, 'triangle', 523.25, 523.25, now, 0.14, 0.2);
        this.tone(ctx, out, 'triangle', 659.25, 659.25, now + 0.07, 0.16, 0.2);
        this.tone(ctx, out, 'sine', 783.99, 783.99, now + 0.14, 0.28, 0.24);
        break;

      case 'build':
        this.tone(ctx, out, 'triangle', 260 * pMult, 180 * pMult, now, 0.07, 0.22);
        this.tone(ctx, out, 'sine', 520 * pMult, 660 * pMult, now + 0.07, 0.18, 0.2);
        break;

      case 'complex':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(ctx, out, 'triangle', f, f, now + i * 0.075, 0.28, 0.24);
        });
        break;

      case 'auctionStart':
        this.tone(ctx, out, 'triangle', 440, 440, now, 0.12, 0.22);
        this.tone(ctx, out, 'triangle', 659.25, 659.25, now + 0.12, 0.24, 0.24);
        break;

      case 'auctionBid':
        // Crisp wooden gavel tap
        this.tone(ctx, out, 'triangle', 320 * pMult, 190 * pMult, now, 0.06, 0.24);
        this.noiseBurst(ctx, out, now, 0.03, 1200, 0.12);
        break;

      case 'auctionWon':
        // Double gavel strike + gold chime
        this.tone(ctx, out, 'triangle', 240, 130, now, 0.08, 0.28);
        this.noiseBurst(ctx, out, now, 0.04, 900, 0.16);
        this.tone(ctx, out, 'triangle', 240, 130, now + 0.14, 0.09, 0.28);
        this.noiseBurst(ctx, out, now + 0.14, 0.04, 900, 0.16);
        this.tone(ctx, out, 'sine', 783.99, 783.99, now + 0.24, 0.22, 0.22);
        this.tone(ctx, out, 'sine', 1046.5, 1046.5, now + 0.34, 0.32, 0.24);
        break;

      case 'tradeOffer':
        this.tone(ctx, out, 'sine', 587.33, 587.33, now, 0.1, 0.18);
        this.tone(ctx, out, 'sine', 739.99, 739.99, now + 0.1, 0.16, 0.2);
        break;

      case 'tradeAccept':
        [523.25, 659.25, 783.99, 987.77].forEach((f, i) => {
          this.tone(ctx, out, 'sine', f, f, now + i * 0.065, 0.24, 0.22);
        });
        break;

      case 'tradeReject':
        this.tone(ctx, out, 'triangle', 360, 310, now, 0.11, 0.18);
        this.tone(ctx, out, 'triangle', 280, 230, now + 0.11, 0.16, 0.18);
        break;

      case 'card':
        this.noiseBurst(ctx, out, now, 0.06, 2400, 0.08);
        this.tone(ctx, out, 'sine', 660, 880, now + 0.04, 0.16, 0.16);
        break;

      case 'suspend':
        this.tone(ctx, out, 'sawtooth', 220, 180, now, 0.16, 0.14);
        this.tone(ctx, out, 'sawtooth', 180, 145, now + 0.18, 0.22, 0.14);
        break;

      case 'bankrupt':
        [330, 293.66, 261.63, 196].forEach((f, i) => {
          this.tone(ctx, out, 'triangle', f, f * 0.96, now + i * 0.13, 0.24, 0.22);
        });
        break;

      case 'victory':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          this.tone(ctx, out, 'triangle', f, f, now + i * 0.09, 0.34, 0.24);
        });
        break;
    }
  }

  private tone(
    ctx: AudioContext,
    dest: AudioNode,
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    startTime: number,
    dur: number,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + dur);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
  }

  private noiseBurst(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    dur: number,
    filterHz: number,
    peakGain: number
  ): void {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterHz, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(startTime);
  }
}

export const soundEngine = new SoundEngine();
