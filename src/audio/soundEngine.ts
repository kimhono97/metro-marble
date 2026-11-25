/**
 * Hybrid Web Audio Sound Engine for Metro Marble.
 * - BGM: Plays a real-instrument audio file (`url`) with seamless loop & crossfade when present,
 *   and automatically falls back to a calm, low-pass filtered traditional pentatonic acoustic-style
 *   procedural loop (0 KB, 100% offline PWA safe).
 * - SFX: Zero-latency procedural Web Audio synthesis for dice, train steps, metro chimes,
 *   cash flow, building upgrades, auction gavel, trade deals, and alerts.
 */

export type BgmTheme = 'lobby' | 'seoul' | 'tokyo' | 'beijing' | 'moscow' | 'london' | 'default';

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

/**
 * Calm, spacious traditional melody phrases (MIDI note or null for rest)
 * played at a relaxed tempo (~68 BPM) so long boardgame sessions stay soothing.
 */
const THEME_PHRASES: Record<
  BgmTheme,
  {
    tempoMs: number;
    melody: (number | null)[];
    bass: (number | null)[];
  }
> = {
  // Lobby: Calm global transit lounge (Fmaj7 - Dm7 - Bbmaj7 - C9 gentle electric-bell phrasing)
  lobby: {
    tempoMs: 470,
    melody: [
      65, null, 69, null, 72, null, 76, null,
      74, null, 72, null, 69, null, null, null,
      62, null, 65, null, 69, null, 72, null,
      69, null, 65, null, 64, null, null, null,
      70, null, 69, null, 65, null, 62, null,
      65, null, 69, null, 72, null, null, null,
      67, null, 72, null, 74, null, 72, null,
      69, null, null, null, null, null, null, null,
    ],
    bass: [
      53, null, null, null, 48, null, null, null,
      50, null, null, null, 57, null, null, null,
      46, null, null, null, 53, null, null, null,
      48, null, null, null, 55, null, null, null,
      46, null, null, null, 53, null, null, null,
      50, null, null, null, 57, null, null, null,
      48, null, null, null, 55, null, null, null,
      53, null, null, null, null, null, null, null,
    ],
  },
  // Seoul: Korean Pyeongjo pentatonic (C-D-E-G-A) inspired by Arirang / Gayageum phrasing
  seoul: {
    tempoMs: 440,
    melody: [
      60, null, 62, 64, 67, null, 64, null,
      69, null, 67, 64, 62, null, null, null,
      64, null, 67, 69, 72, null, 69, 67,
      64, null, 62, null, 60, null, null, null,
      67, null, 69, 67, 64, null, 62, null,
      64, null, 67, null, 69, null, null, null,
      72, null, 69, 67, 64, null, 62, 64,
      60, null, null, null, null, null, null, null,
    ],
    bass: [
      48, null, null, null, 55, null, null, null,
      45, null, null, null, 50, null, null, null,
      48, null, null, null, 52, null, null, null,
      55, null, null, null, 48, null, null, null,
      50, null, null, null, 55, null, null, null,
      45, null, null, null, 52, null, null, null,
      48, null, null, null, 55, null, null, null,
      48, null, null, null, null, null, null, null,
    ],
  },
  // Tokyo: Japanese Yonanuki / Miyako-bushi gentle koto motif
  tokyo: {
    tempoMs: 430,
    melody: [
      62, null, 64, 69, 71, null, 69, null,
      64, null, 62, null, 59, null, null, null,
      62, null, 64, 69, 74, null, 71, 69,
      64, null, null, null, 62, null, null, null,
    ],
    bass: [
      50, null, null, null, 57, null, null, null,
      47, null, null, null, 52, null, null, null,
      50, null, null, null, 57, null, null, null,
      52, null, null, null, 50, null, null, null,
    ],
  },
  // Beijing: Chinese Gong-mode pentatonic (G-A-B-D-E) inspired by Jasmine / Guzheng phrasing
  beijing: {
    tempoMs: 440,
    melody: [
      67, null, 69, 71, 74, null, 71, 69,
      67, null, 64, null, 62, null, null, null,
      64, null, 67, 69, 71, null, 74, 76,
      74, null, 71, 69, 67, null, null, null,
      71, null, 74, 76, 74, null, 71, 69,
      67, null, 64, null, 67, null, null, null,
      69, null, 71, 69, 67, null, 64, 62,
      67, null, null, null, null, null, null, null,
    ],
    bass: [
      55, null, null, null, 50, null, null, null,
      52, null, null, null, 50, null, null, null,
      48, null, null, null, 55, null, null, null,
      50, null, null, null, 55, null, null, null,
      52, null, null, null, 50, null, null, null,
      48, null, null, null, 55, null, null, null,
      50, null, null, null, 52, null, null, null,
      55, null, null, null, null, null, null, null,
    ],
  },
  // Moscow: Warm Slavic natural minor
  moscow: {
    tempoMs: 450,
    melody: [
      57, null, 60, 64, 62, null, 60, null,
      59, null, 57, 56, 57, null, null, null,
      64, null, 65, 64, 62, null, 60, null,
      59, null, 60, null, 57, null, null, null,
    ],
    bass: [
      45, null, null, null, 52, null, null, null,
      44, null, null, null, 45, null, null, null,
      48, null, null, null, 50, null, null, null,
      52, null, null, null, 45, null, null, null,
    ],
  },
  // London: Gentle Celtic Mixolydian
  london: {
    tempoMs: 420,
    melody: [
      62, null, 66, 69, 67, null, 66, 64,
      62, null, 60, null, 62, null, null, null,
      69, null, 71, 69, 67, null, 66, 64,
      60, null, 62, null, 62, null, null, null,
    ],
    bass: [
      50, null, null, null, 55, null, null, null,
      48, null, null, null, 50, null, null, null,
      50, null, null, null, 55, null, null, null,
      48, null, null, null, 50, null, null, null,
    ],
  },
  default: {
    tempoMs: 440,
    melody: [
      60, null, 64, 67, 69, null, 67, null,
      64, null, 62, null, 60, null, null, null,
    ],
    bass: [
      48, null, null, null, 55, null, null, null,
      45, null, null, null, 48, null, null, null,
    ],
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
    if (this.prefs.bgmEnabled && this.activeBgmConfig && !this.bgmTimer && !this.bgmAudioEl) {
      this.beginBgmPlayback(this.activeBgmConfig);
    }
  }

  // ==================== BGM (Hybrid: Real Audio File -> Pentatonic Fallback) ====================

  startBgm(config: BgmConfig): void {
    const same =
      this.activeBgmConfig &&
      this.activeBgmConfig.url === config.url &&
      this.activeBgmConfig.theme === config.theme;
    if (same && (this.bgmTimer !== null || this.bgmAudioEl !== null)) {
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
    if (this.bgmTimer !== null || !this.prefs.bgmEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain) return;

    const pattern = THEME_PHRASES[theme] ?? THEME_PHRASES.default;
    this.bgmStep = 0;

    const tick = () => {
      if (!this.prefs.bgmEnabled || !this.ctx || !this.bgmGain) return;
      if (this.ctx.state === 'suspended') return;
      const now = this.ctx.currentTime;
      const idx = this.bgmStep % pattern.melody.length;
      const mNote = pattern.melody[idx];
      const bNote = pattern.bass[idx % pattern.bass.length];

      if (mNote !== null) {
        this.playGayageumPluck(this.ctx, this.bgmGain, midiToHz(mNote), now, 0.36, 1.45);
      }
      if (bNote !== null) {
        this.playWarmPad(this.ctx, this.bgmGain, midiToHz(bNote), now, 0.22, 1.75);
      }
      this.bgmStep += 1;
    };

    tick();
    this.bgmTimer = window.setInterval(tick, pattern.tempoMs);
  }

  /** Soft plucked string (Gayageum / Koto inspired) with low-pass warmth and gentle vibrato */
  private playGayageumPluck(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number
  ): void {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    // Subtle pitch-bend (nonghyeon feel) on sustained notes
    osc.frequency.exponentialRampToValueAtTime(freq * 1.004, startTime + 0.14);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.35);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2200, freq * 4.2), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.4), startTime + dur * 0.75);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    const h2Gain = ctx.createGain();
    h2Gain.gain.setValueAtTime(0.18, startTime);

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

  /** Soft warm drone bass pad */
  private playWarmPad(
    ctx: AudioContext,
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
