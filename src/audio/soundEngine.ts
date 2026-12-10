/**
 * Hybrid Web Audio Sound Engine for Metro Marble.
 * - BGM: Plays a real-instrument audio file (`url`) with seamless loop & crossfade when present,
 *   and automatically falls back to a calm, low-pass filtered traditional pentatonic acoustic-style
 *   procedural loop (0 KB, 100% offline PWA safe).
 * - SFX: Zero-latency procedural Web Audio synthesis for dice, train steps, metro chimes,
 *   cash flow, building upgrades, auction gavel, trade deals, and alerts.
 */
import { PercHit, PluckTimbre, ThemePattern, stepsToNextChord, stepsToNextNote } from './bgmScore';
import type { BgmThemeId } from '../core/types';
import { CITY_ACT_PATTERNS, LAB_ONLY_PATTERNS } from './tracks';
import { BANGKOK_THEME } from './tracks/bangkokActs';
import { PARIS_THEME } from './tracks/parisActs';
import { RIYADH_THEME } from './tracks/riyadhActs';
import { CAIRO_THEME } from './tracks/cairoActs';
import { CASABLANCA_THEME } from './tracks/casablancaActs';
import { SAOPAULO_THEME } from './tracks/saopauloActs';
import { SYDNEY_THEME } from './tracks/sydneyActs';
import { SANTIAGO_THEME } from './tracks/santiagoActs';
import { TAIPEI_THEME } from './tracks/taipeiActs';
import { MILAN_THEME } from './tracks/milanActs';
import { getCityArriveChime } from './cityChimes';
import { encodeWav } from './wav';

/** Map themes (incl. three-act tracks), the lobby, and lab-only comparison tracks */
export type BgmTheme = BgmThemeId | 'lobby' | keyof typeof LAB_ONLY_PATTERNS;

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

/**
 * In-game music style (P-009): `flow` follows the game through the three acts
 * (traditional → modern → finale); the others hold one act for the whole game.
 */
export type BgmStyle = 'flow' | 'traditional' | 'modern';
export const BGM_STYLES: readonly BgmStyle[] = ['flow', 'traditional', 'modern'];

export interface AudioPrefs {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  bgmVolume: number; // 0..1
  sfxVolume: number; // 0..1
  bgmStyle: BgmStyle;
}

const PREFS_KEY = 'metro-marble-audio-prefs-v1';

const DEFAULT_PREFS: AudioPrefs = {
  bgmEnabled: true,
  sfxEnabled: true,
  bgmVolume: 0.34,
  sfxVolume: 0.6,
  bgmStyle: 'flow',
};

/** Saved prefs JSON → valid prefs (unknown or missing fields fall back to the defaults) */
export function parseAudioPrefs(raw: string | null): AudioPrefs {
  try {
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
    return {
      bgmStyle: BGM_STYLES.includes(parsed.bgmStyle as BgmStyle)
        ? (parsed.bgmStyle as BgmStyle)
        : DEFAULT_PREFS.bgmStyle,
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

function loadPrefs(): AudioPrefs {
  try {
    return parseAudioPrefs(localStorage.getItem(PREFS_KEY));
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

/** Bars rendered per offline context (see renderThemeBuffer) */
const BGM_RENDER_CHUNK_BARS = 2;

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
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

  // London: English folk hornpipe in G major with a brass-band cornet (64 steps = 4 bars of 16).
  // Bar 1 opens with the first change of the Westminster Quarters (Big Ben chimes, public domain:
  // B-A-G-D) in bell-like crotchets; bars 2-4 answer in the hornpipe's dotted lilt over
  // G - G/D - C/G - D7/G and close on the hornpipe's three-crotchet cadence. Band accompaniment:
  // bass on beats 1 and 3, after-beat chord stabs on 2 and 4, bass drum + side drum with dotted pickups.
  london: {
    tempoMs: 160,
    timbre: 'brass',
    // The filtered cornet reads quieter than the other cities' plucks at the default 0.34
    leadGain: 0.42,
    melody: [
      // Bar 1 (G): Westminster chime motif, then a pickup run
      71, null, null, null, 69, null, null, null, 67, null, null, null, 62, null, 67, 69,
      // Bar 2 (G | D): dotted hornpipe answer
      71, null, null, 67, 74, null, null, 71, 69, null, null, 66, 62, null, 69, 71,
      // Bar 3 (C | G): climb to the upper register
      72, null, null, 76, 79, null, null, 76, 74, null, null, 71, 79, null, 78, 76,
      // Bar 4 (D7 | G): hornpipe cadence, D pickup back to the chime
      74, null, null, 72, 69, null, null, 66, 67, null, null, null, 62, null, null, null,
    ],
    harmony: [
      null, null, null, null, 59, null, 62, null, null, null, null, null, 59, null, 62, null,
      null, null, null, null, 59, null, 62, null, null, null, null, null, 62, null, 66, null,
      null, null, null, null, 60, null, 64, null, null, null, null, null, 59, null, 62, null,
      null, null, null, null, 60, null, 66, null, null, null, null, null, 59, null, null, null,
    ],
    bass: [
      43, null, null, null, null, null, null, null, 50, null, null, null, null, null, 47, null,
      43, null, null, null, null, null, null, null, 50, null, null, null, null, null, 47, null,
      48, null, null, null, null, null, null, null, 43, null, null, null, null, null, 47, null,
      50, null, null, null, null, null, null, null, 43, null, null, null, 50, null, null, null,
    ],
    // Band bass drum on 1 and 3, side drum on 2 and 4, soft ticks on the dotted pickups, a short roll
    perc: [
      'K', null, null, 'H', 'T', null, null, 'H', 'K', null, null, 'H', 'T', null, 'T', 'T',
    ],
  },

  // Berlin: Weimar-cabaret foxtrot in D minor (64 steps = 4 bars of 16), original material.
  // Charleston-rhythm melody (onsets on 1, the "a" of 1, 2 and the "and" of 2) over a minor line
  // cliché (Dm - DmM7 - Dm7 - Dm6 | Gm6 - E7 | A7 - Dm) with chromatic passing tones (G#, Eb).
  // Accordion reed lead (three beating reeds), banjo-like after-beat chord plucks, two-beat
  // bass with chromatic approach notes, and brushes accenting the Charleston "and" of beat 2.
  berlin: {
    tempoMs: 150,
    timbre: 'koto',
    lead: 'accordion',
    leadGain: 0.12,
    melody: [
      // Bar 1 (Dm | DmM7)
      65, null, null, 64, 65, null, 69, null, 74, null, null, null, 73, null, null, null,
      // Bar 2 (Dm7 | Dm6): chromatic lower neighbour G# on the way back to A
      72, null, null, 71, 72, null, 69, null, 71, null, 69, 68, 69, null, null, null,
      // Bar 3 (Gm6 | E7): climb to the flat-nine F over E7
      70, null, null, 69, 70, null, 74, null, 68, null, 71, null, 74, null, 77, null,
      // Bar 4 (A7 | Dm): chromatic descent E-Eb-D-C# home to D
      76, null, null, 75, 74, null, 73, null, 74, null, null, null, 69, null, null, null,
    ],
    // After-beat stabs on beats 2 and 4: the inner line cliché (D-C#-C-B) under a held F
    harmony: [
      null, null, null, null, 62, null, 65, null, null, null, null, null, 61, null, 65, null,
      null, null, null, null, 60, null, 65, null, null, null, null, null, 59, null, 65, null,
      null, null, null, null, 58, null, 64, null, null, null, null, null, 56, null, 62, null,
      null, null, null, null, 61, null, 67, null, null, null, null, null, 62, null, 65, null,
    ],
    bass: [
      50, null, null, null, null, null, null, null, 45, null, null, null, null, null, null, null,
      50, null, null, null, null, null, null, null, 45, null, null, null, null, null, 42, null,
      43, null, null, null, null, null, null, null, 40, null, null, null, null, null, 44, null,
      45, null, null, null, null, null, null, null, 50, null, null, null, 45, null, null, null,
    ],
    perc: [
      'K', null, 'H', null, 'T', null, 'K', 'H', 'K', null, 'H', null, 'T', null, 'H', 'H',
    ],
    // The sustained reed lead reads louder than the other cities' plucks; match their loudness
    targetRms: 0.1,
  },

  // Delhi: a sitar-style gat in raga Yaman with Sa = D (D E F# G# A B C#), original material.
  // Opens on the raga's pakad (N R G R S, P M G R G M P), climbs D P M P N D P M and cadences
  // G R N R S. Bright plucked lead, tanpura plucks (Pa - upper Sa - upper Sa - low Sa) every bar
  // over a soft Sa drone, and the tabla's teentaal theka (16 beats over the 4 bars:
  // dha dhin dhin dha | dha dhin dhin dha | dha tin tin ta | ta dhin dhin dha).
  delhi: {
    tempoMs: 160,
    timbre: 'koto',
    melody: [
      // Bar 1: N R G . R S (pakad)
      61, null, 64, null, 66, null, null, null, 64, null, null, 62, null, null, null, null,
      // Bar 2: P M G R G M P
      69, null, 68, null, 66, null, 64, null, 66, null, 68, null, 69, null, null, null,
      // Bar 3: D P M P N D P M
      71, null, 69, null, 68, null, 69, null, 73, null, 71, null, 69, null, 68, null,
      // Bar 4: G R . N R . S
      66, null, 64, null, null, null, 61, null, 64, null, null, null, 62, null, null, null,
    ],
    harmony: [57, null, null, null, 62, null, null, null, 62, null, null, null, 50, null, null, null],
    bass: [38, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    perc: [
      'D', null, 'H', null, 'K', null, null, null, 'K', null, 'H', null, 'D', null, null, null,
      'D', null, 'H', null, 'K', null, null, null, 'K', null, 'H', null, 'D', null, null, null,
      'D', null, 'H', null, 'T', null, null, null, 'T', null, 'H', null, 'T', null, null, null,
      'T', null, 'H', null, 'K', null, null, null, 'K', null, 'H', null, 'D', null, 'H', null,
    ],
    targetRms: 0.1,
  },

  // Madrid: Spanish Andalusian-cadence (Am - G - F - E7) nylon guitar & cajón rumba pulse
  madrid: {
    tempoMs: 165,
    timbre: 'harp',
    melody: [
      76, null, null, 77, 76, null, 74, 72, 71, null, 72, null, 69, null, null, null,
      74, null, null, 76, 74, null, 72, 71, 69, null, 71, null, 67, null, null, null,
      72, null, null, 74, 72, null, 71, 69, 67, null, 69, null, 65, null, null, null,
      71, null, null, 72, 71, null, 69, 68, 69, null, 71, null, 64, null, null, null,
    ],
    bass: [
      45, null, null, null, null, null, 40, null, 45, null, null, null, 40, null, null, null,
      43, null, null, null, null, null, 38, null, 43, null, null, null, 38, null, null, null,
      41, null, null, null, null, null, 36, null, 41, null, null, null, 36, null, null, null,
      40, null, null, null, null, null, 47, null, 40, null, null, null, 47, null, null, null,
    ],
    perc: ['K', null, 'T', null, null, 'T', 'K', null, 'K', null, 'T', null, 'T', null, 'H', null],
    targetRms: 0.1,
  },

  // New York: ragtime stride in C (C - G7 - C - G7) — rag syncopation over oom-pah bass, brushes
  newyork: {
    tempoMs: 150,
    timbre: 'lounge',
    melody: [
      76, null, 79, null, 84, null, null, 81, null, 79, null, 76, 79, null, null, null,
      74, null, 77, null, 83, null, null, 79, null, 77, null, 74, 77, null, null, null,
      76, null, 79, null, 84, null, null, 88, null, 86, null, 84, null, null, null, null,
      77, null, 74, null, 71, null, null, 74, null, 77, null, 71, 72, null, null, null,
    ],
    bass: [
      48, null, null, null, null, null, null, null, 43, null, null, null, null, null, null, null,
      43, null, null, null, null, null, null, null, 50, null, null, null, null, null, null, null,
      48, null, null, null, null, null, null, null, 43, null, null, null, null, null, null, null,
      43, null, null, null, null, null, null, null, 48, null, null, null, null, null, null, null,
    ],
    perc: ['H', null, null, 'H', 'T', null, 'H', null, 'H', null, null, 'H', 'T', null, 'H', null],
    targetRms: 0.1,
  },

  // Mexico City: huapango lilt in D major (D - G - A7 - D) — arpa jarocha over a leona bass, zapateado taps
  mexicocity: {
    tempoMs: 150,
    timbre: 'harp',
    melody: [
      81, null, 78, null, 74, null, 78, 81, null, 86, null, null, 85, null, 83, null,
      83, null, 79, null, 74, null, 79, 83, null, 86, null, null, 83, null, null, null,
      85, null, 81, null, 79, null, 76, null, 79, null, 81, null, null, null, null, null,
      78, null, 76, null, 74, null, null, null, 69, null, 74, null, null, null, null, null,
    ],
    bass: [
      50, null, null, null, null, null, 57, null, 50, null, null, null, 57, null, null, null,
      43, null, null, null, null, null, 50, null, 43, null, null, null, 50, null, null, null,
      45, null, null, null, null, null, 52, null, 45, null, null, null, 52, null, null, null,
      50, null, null, null, null, null, 45, null, 50, null, null, null, 45, null, null, null,
    ],
    perc: ['K', null, 'T', 'T', null, 'T', 'K', null, 'T', null, 'T', null, 'K', null, 'T', null],
    targetRms: 0.1,
  },
  // Bangkok: a piphat-style ranat ek phrase in G pentatonic over the khong wong yai, a G drone,
  // taphon and ching (the opening of the three-act score's Act A)
  bangkok: BANGKOK_THEME,
  // Paris: the bal-musette waltz theme on the accordion with the oom-pah-pah (Act A's opening)
  paris: PARIS_THEME,
  // Riyadh: the ardah call in maqam Hijaz on D over the chorus fifth, a D drone, tabl and tar (the
  // opening of the three-act score's Act A)
  riyadh: RIYADH_THEME,
  // Cairo: the takht's nay and oud in maqam Kurd on D over a D–A drone, riq and darbuka (the
  // opening of the three-act score's Act A)
  cairo: CAIRO_THEME,
  // Casablanca: the Gnawa call in A minor pentatonic over the chorus, the guembri riff and the qraqeb
  // (the opening of the three-act score's Act A)
  casablanca: CASABLANCA_THEME,
  // São Paulo: a choro phrase in G major on a cavaquinho-like pluck over the 7-string baixaria,
  // partido-alto comping, pandeiro, surdo and tamborim (the opening of the three-act score's Act A)
  saopaulo: SAOPAULO_THEME,
  // Sydney: the bush band jig in G major on the accordion over the banjo vamp, the double bass and
  // the bodhran (the opening of the three-act score's Act A)
  sydney: SYDNEY_THEME,
  // Santiago: Andean charango & zampoña huayno-cueca in D minor
  santiago: SANTIAGO_THEME,
  // Taipei: erhu-style lead over guzheng arpeggios in G major pentatonic with temple percussion
  taipei: TAIPEI_THEME,
  // Milan: an opera-house overture cantabile in A minor on a mandolin-like pluck over harp ripples
  milan: MILAN_THEME,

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

  // Three-act city scores (P-009) and lab-only comparison versions
  ...CITY_ACT_PATTERNS,
  ...LAB_ONLY_PATTERNS,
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
  /** Per-voice gain of the playing loop, so a crossfade can ramp it independently */
  private bgmVoiceGain: GainNode | null = null;
  /** Context time at which the playing loop started, its length and bar length (bar-aligned switches) */
  private bgmVoiceStart = 0;
  private bgmVoiceLoopSec = 0;
  private bgmVoiceBarSec = 0;
  /** Loops still fading out after a crossfade */
  private bgmFadingVoices: Array<{ src: AudioBufferSourceNode; gain: GainNode }> = [];
  private bgmBufferCache = new Map<BgmTheme, AudioBuffer>();
  private bgmRenderInFlight = new Map<BgmTheme, Promise<AudioBuffer>>();
  private noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>();
  private bgmRenderSeq = 0;
  /** Latest crossfade request; older ones are dropped when they finish rendering */
  private bgmCrossfadeSeq = 0;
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
    this.bgmVoiceGain?.disconnect();
    this.bgmVoiceGain = null;
    for (const v of this.bgmFadingVoices) {
      try {
        v.src.stop();
        v.src.disconnect();
        v.gain.disconnect();
      } catch {
        // ignore if already stopped
      }
    }
    this.bgmFadingVoices = [];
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
      this.playLoopBuffer(ctx, cached, theme);
      return;
    }

    const seq = ++this.bgmRenderSeq;
    void this.getThemeBuffer(theme, ctx)
      .then((buf) => {
        if (seq !== this.bgmRenderSeq || !this.prefs.bgmEnabled || !this.ctx || !this.bgmGain) {
          return;
        }
        this.playLoopBuffer(this.ctx, buf, theme);
      })
      .catch(() => {
        if (seq === this.bgmRenderSeq && this.prefs.bgmEnabled && this.ctx) {
          this.startProceduralBgmFallback(theme, this.ctx);
        }
      });
  }

  private getOfflineCtor(): typeof OfflineAudioContext | undefined {
    return typeof window !== 'undefined'
      ? window.OfflineAudioContext ||
          (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
            .webkitOfflineAudioContext
      : undefined;
  }

  /** Rendered loop for a theme, from the cache or rendered offline once. */
  private async getThemeBuffer(theme: BgmTheme, ctx: AudioContext): Promise<AudioBuffer> {
    const cached = this.bgmBufferCache.get(theme);
    if (cached) return cached;
    const inFlight = this.bgmRenderInFlight.get(theme);
    if (inFlight) return inFlight;
    const OfflineCtx = this.getOfflineCtor();
    if (!OfflineCtx) throw new Error('OfflineAudioContext unavailable');
    const render = this.renderThemeBuffer(theme, ctx, OfflineCtx)
      .then((buf) => {
        this.bgmBufferCache.set(theme, buf);
        return buf;
      })
      .finally(() => this.bgmRenderInFlight.delete(theme));
    this.bgmRenderInFlight.set(theme, render);
    return render;
  }

  private playLoopBuffer(ctx: AudioContext, buffer: AudioBuffer, theme: BgmTheme, at = 0, fadeInSec = 0): void {
    if (!this.bgmGain) return;
    if (this.bgmBufferSource) {
      try {
        this.bgmBufferSource.stop();
        this.bgmBufferSource.disconnect();
      } catch {
        // ignore
      }
    }
    this.bgmVoiceGain?.disconnect();

    const startAt = Math.max(at, ctx.currentTime);
    const gain = ctx.createGain();
    if (fadeInSec > 0) {
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(1, startAt + fadeInSec);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(gain);
    gain.connect(this.bgmGain);
    src.start(startAt);

    const pattern = THEME_PHRASES[theme] ?? THEME_PHRASES.default;
    this.bgmBufferSource = src;
    this.bgmVoiceGain = gain;
    this.bgmVoiceStart = startAt;
    this.bgmVoiceLoopSec = buffer.duration;
    this.bgmVoiceBarSec = ((pattern.barSteps ?? 16) * pattern.tempoMs) / 1000;
  }

  /**
   * Switch to another procedural theme on the next bar line of the playing loop, crossfading over
   * `fadeSec` (P-009 act changes). Falls back to a plain switch when nothing procedural is playing.
   */
  crossfadeBgm(config: BgmConfig, fadeSec = 2.0): void {
    const active = this.activeBgmConfig;
    if (active && active.theme === config.theme && active.url === config.url) {
      return;
    }
    const ctx = this.ensureContext();
    if (
      config.url ||
      active?.url ||
      !ctx ||
      !this.bgmGain ||
      !this.prefs.bgmEnabled ||
      !this.unlocked ||
      !this.getOfflineCtor()
    ) {
      this.startBgm(config);
      return;
    }
    // Whatever is playing (or still rendering) keeps going until the new theme is ready, so a slow
    // first render never leaves a silent gap. A stop/start in the meantime bumps bgmRenderSeq.
    this.activeBgmConfig = config;
    const renderSeq = this.bgmRenderSeq;
    const xseq = ++this.bgmCrossfadeSeq;
    const stale = () =>
      xseq !== this.bgmCrossfadeSeq || renderSeq !== this.bgmRenderSeq || !this.prefs.bgmEnabled || !this.bgmGain;
    void this.getThemeBuffer(config.theme, ctx)
      .then((buf) => {
        if (stale()) return;
        if (this.bgmBufferSource) {
          this.fadeToBuffer(ctx, buf, config.theme, fadeSec);
        } else {
          // Nothing audible yet: cancel the pending first render and start this theme directly
          this.bgmRenderSeq += 1;
          this.playLoopBuffer(ctx, buf, config.theme, 0, fadeSec * 0.5);
        }
      })
      .catch(() => {
        if (stale()) return;
        this.pauseBgmInternal();
        this.beginBgmPlayback(config);
      });
  }

  private fadeToBuffer(ctx: AudioContext, buffer: AudioBuffer, theme: BgmTheme, fadeSec: number): void {
    const oldSrc = this.bgmBufferSource;
    const oldGain = this.bgmVoiceGain;
    const now = ctx.currentTime;
    let at = now + 0.05;
    if (oldSrc && this.bgmVoiceLoopSec > 0 && this.bgmVoiceBarSec > 0) {
      // Next bar line of the playing loop, at least 80 ms ahead so the ramps are scheduled in time
      const pos = Math.max(0, now - this.bgmVoiceStart) % this.bgmVoiceLoopSec;
      const nextBar = Math.ceil((pos + 0.08) / this.bgmVoiceBarSec) * this.bgmVoiceBarSec;
      at = now + (nextBar - pos);
    }
    if (oldSrc && oldGain) {
      const fadeFrom = Math.max(now, at - 0.25);
      oldGain.gain.cancelScheduledValues(now);
      oldGain.gain.setValueAtTime(1, fadeFrom);
      oldGain.gain.linearRampToValueAtTime(0.0001, at + fadeSec * 0.7);
      try {
        oldSrc.stop(at + fadeSec * 0.7 + 0.05);
      } catch {
        // ignore
      }
      const voice = { src: oldSrc, gain: oldGain };
      this.bgmFadingVoices.push(voice);
      oldSrc.onended = () => {
        oldGain.disconnect();
        this.bgmFadingVoices = this.bgmFadingVoices.filter((v) => v !== voice);
      };
    }
    // Detach the old voice so playLoopBuffer does not cut it off
    this.bgmBufferSource = null;
    this.bgmVoiceGain = null;
    this.playLoopBuffer(ctx, buffer, theme, at, fadeSec * 0.5);
  }

  /**
   * Render themes into the cache in the background (one at a time) so a later act switch can
   * crossfade on the next bar instead of waiting for an offline render.
   */
  prefetchBgm(themes: BgmTheme[]): void {
    const ctx = this.ctx;
    if (!ctx || !this.getOfflineCtor()) return;
    const pending = themes.filter((t) => !this.bgmBufferCache.has(t));
    void pending.reduce<Promise<unknown>>(
      (chain, theme) => chain.then(() => this.getThemeBuffer(theme, ctx).catch(() => null)),
      Promise.resolve()
    );
  }

  /**
   * Drop rendered loops that are not in `keep` (and not playing) to bound memory: each act is a
   * few MB, so a session that visits several cities would otherwise hold every city's acts.
   */
  retainBgmCache(keep: BgmTheme[]): void {
    const keepSet = new Set<BgmTheme>(keep);
    if (this.activeBgmConfig) keepSet.add(this.activeBgmConfig.theme);
    for (const theme of [...this.bgmBufferCache.keys()]) {
      if (!keepSet.has(theme)) this.bgmBufferCache.delete(theme);
    }
  }

  /** Themes currently held in the render cache (diagnostics and tests) */
  cachedBgmThemes(): BgmTheme[] {
    return [...this.bgmBufferCache.keys()];
  }

  /** Theme of the BGM that is playing or about to play (diagnostics) */
  activeBgmTheme(): BgmTheme | null {
    return this.activeBgmConfig?.theme ?? null;
  }

  /** Resolve once a theme is rendered and ready to play (lobby sound room "preparing" state). */
  async prepareBgm(theme: BgmTheme): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.getOfflineCtor()) return true;
    try {
      await this.getThemeBuffer(theme, ctx);
      return true;
    } catch {
      return false;
    }
  }

  /** Development aid (BGM lab): render a theme and report its length and level. */
  async analyzeTheme(theme: BgmTheme): Promise<{ seconds: number; rms: number; peak: number } | null> {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    const buf = await this.getThemeBuffer(theme, ctx);
    const data = buf.getChannelData(0);
    let sum = 0;
    let peak = 0;
    for (let i = 0; i < data.length; i++) {
      sum += data[i] * data[i];
      peak = Math.max(peak, Math.abs(data[i]));
    }
    return { seconds: buf.duration, rms: Math.sqrt(sum / data.length), peak };
  }

  /** Development aid (BGM lab): one rendered loop of a theme as a 16-bit WAV file. */
  async renderThemeWav(theme: BgmTheme, loops = 2): Promise<Blob | null> {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    const buf = await this.getThemeBuffer(theme, ctx);
    return encodeWav(buf.getChannelData(0), buf.sampleRate, loops);
  }

  /** Length of one loop of a procedural theme in seconds (sound room shuffle timing). */
  bgmLoopSeconds(theme: BgmTheme): number {
    const pattern = THEME_PHRASES[theme] ?? THEME_PHRASES.default;
    return (pattern.melody.length * pattern.tempoMs) / 1000;
  }

  /** Theme of the BGM that is playing or about to play (BGM lab display). */
  getActiveBgmTheme(): BgmTheme | null {
    return this.activeBgmConfig?.theme ?? null;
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
    const src = new Float32Array(Math.ceil((loopDur + tailSec) * sampleRate));

    // Render a few bars per offline context and mix the pieces (each with its decay tail) into
    // one buffer. Every scheduled note keeps its nodes in the graph for the whole render, so cost
    // grows faster than the loop length in one long context. Measured on 8 bars of Tokyo act A:
    // 1.7 s in one context, 0.95 s in 4-bar chunks, 0.7 s in 2-bar chunks.
    const chunkSteps = (pattern.barSteps ?? 16) * BGM_RENDER_CHUNK_BARS;
    for (let first = 0; first < loopSteps; first += chunkSteps) {
      const count = Math.min(chunkSteps, loopSteps - first);
      const offline = new OfflineCtx(1, Math.ceil((count * stepSec + tailSec) * sampleRate), sampleRate);
      for (let i = 0; i < count; i++) {
        this.schedulePatternStep(offline, offline.destination, pattern, first + i, i * stepSec);
      }
      const piece = (await offline.startRendering()).getChannelData(0);
      const offset = Math.round(first * stepSec * sampleRate);
      const end = Math.min(piece.length, src.length - offset);
      for (let i = 0; i < end; i++) {
        src[offset + i] += piece[i];
      }
    }

    const loopFrames = Math.max(1, Math.round(loopDur * sampleRate));
    const loopBuf = liveCtx.createBuffer(1, loopFrames, sampleRate);
    const dst = loopBuf.getChannelData(0);

    // Copy primary loop body
    for (let i = 0; i < loopFrames && i < src.length; i++) {
      dst[i] = src[i];
    }
    // Wrap decay tail cleanly into the beginning so loop boundary has zero click/cut
    for (let i = loopFrames; i < src.length; i++) {
      dst[(i - loopFrames) % loopFrames] += src[i];
    }
    if (pattern.targetRms) {
      let sum = 0;
      for (let i = 0; i < dst.length; i++) sum += dst[i] * dst[i];
      const rms = Math.sqrt(sum / dst.length);
      if (rms > 0) {
        const k = pattern.targetRms / rms;
        for (let i = 0; i < dst.length; i++) dst[i] *= k;
      }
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
    const tr = pattern.transpose ?? 0;
    const stepSec = pattern.tempoMs / 1000;
    const mNote = pattern.melody[idx];
    const hNote = pattern.harmony ? pattern.harmony[idx % pattern.harmony.length] : null;
    const bIdx = idx % pattern.bass.length;
    const bNote = pattern.bass[bIdx];
    const pHit = pattern.perc ? pattern.perc[idx % pattern.perc.length] : null;
    const chord = pattern.chords ? pattern.chords[idx % pattern.chords.length] : null;

    if (mNote !== null) {
      const lead = pattern.lead ?? 'pluck';
      const freq = midiToHz(mNote + tr);
      if (lead === 'pluck') {
        this.playTraditionalPluck(
          ctx,
          dest,
          freq,
          startTime,
          pattern.leadGain ?? 0.34,
          pattern.timbre === 'marimba'
            ? 0.7
            : pattern.timbre === 'brass'
              ? 0.8
              : pattern.timbre === 'koto' || pattern.timbre === 'guzheng'
                ? 0.95
                : 1.25,
          pattern.timbre
        );
      } else {
        const len = stepsToNextNote(pattern.melody, idx, 8) * stepSec;
        if (lead === 'epiano') {
          this.playEPiano(ctx, dest, freq, startTime, pattern.leadGain ?? 0.16, Math.max(0.5, len + 0.35));
        } else if (lead === 'accordion') {
          this.playAccordion(ctx, dest, freq, startTime, pattern.leadGain ?? 0.12, Math.max(0.1, len * 0.94), 'treble');
        } else {
          this.playSynthLead(ctx, dest, freq, startTime, pattern.leadGain ?? 0.15, Math.max(0.12, len * 0.92));
        }
      }
    }
    if (hNote !== null) {
      this.playTraditionalPluck(ctx, dest, midiToHz(hNote + tr), startTime, 0.14, 0.72, pattern.timbre);
    }
    if (bNote !== null) {
      if (pattern.bassVoice === 'synth') {
        const len = stepsToNextNote(pattern.bass, bIdx, 8) * stepSec;
        this.playSynthBass(ctx, dest, midiToHz(bNote + tr), startTime, 0.24, Math.min(0.42, len * 0.9));
      } else {
        this.playWarmPad(ctx, dest, midiToHz(bNote + tr), startTime, 0.21, 1.35);
      }
    }
    if (chord) {
      if (pattern.chordVoice === 'pad') {
        const cIdx = idx % pattern.chords!.length;
        const len = stepsToNextChord(pattern.chords!, cIdx, 64) * stepSec;
        for (const n of chord) {
          this.playSynthPad(ctx, dest, midiToHz(n + tr), startTime, pattern.chordGain ?? 0.05, len);
        }
      } else if (pattern.chordVoice === 'accordion') {
        // Left-hand chord buttons: short, detached stabs (the "pah-pah" of a musette waltz)
        const len = Math.min(0.32, stepSec * 1.6);
        for (const n of chord) {
          this.playAccordion(ctx, dest, midiToHz(n + tr), startTime, pattern.chordGain ?? 0.045, len, 'bass');
        }
      } else {
        for (const n of chord) {
          this.playEPiano(ctx, dest, midiToHz(n + tr), startTime, pattern.chordGain ?? 0.055, 0.75);
        }
      }
    }
    if (pHit !== null) {
      this.playSoftPerc(ctx, dest, pHit, startTime);
    }
    if (pattern.kit) {
      const at = (lane: string | undefined) => (lane ? lane[idx % lane.length] : '.');
      if (at(pattern.kit.kick) === 'x') this.playKitHit(ctx, dest, 'kick', startTime);
      if (at(pattern.kit.snare) === 'x') this.playKitHit(ctx, dest, 'snare', startTime);
      const h = at(pattern.kit.hat);
      if (h === 'x') this.playKitHit(ctx, dest, 'hat', startTime);
      else if (h === 'o') this.playKitHit(ctx, dest, 'openHat', startTime);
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
   * Harp); 'marimba' reuses the same voice as a struck bar: sine body, 4th-partial overtone, short decay;
   * 'brass' reuses it as a band cornet: sawtooth body with a small lip scoop, softer attack, warm filter.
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
      timbre === 'koto' || timbre === 'guzheng' || timbre === 'brass'
        ? 'sawtooth'
        : timbre === 'marimba'
          ? 'sine'
          : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    // Regional pitch articulation: Gayageum nonghyeon bend, Guzheng slight silk shimmer, brass lip scoop
    if (timbre === 'gayageum') {
      osc.frequency.exponentialRampToValueAtTime(freq * 1.006, startTime + 0.11);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.28);
    } else if (timbre === 'guzheng') {
      osc.frequency.setValueAtTime(freq * 0.996, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.045);
    } else if (timbre === 'brass') {
      osc.frequency.setValueAtTime(freq * 0.988, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.04);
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
          : timbre === 'brass'
            ? Math.min(2400, freq * 4.5)
            : Math.min(2100, freq * 4.0);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(brightStart, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.25), startTime + dur * 0.72);

    const attack =
      timbre === 'marimba'
        ? 0.004
        : timbre === 'koto' || timbre === 'balalaika'
          ? 0.008
          : timbre === 'brass'
            ? 0.02
            : 0.014;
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

  /** Rhodes-style electric piano: FM bell attack, short tine, gentle tremolo */
  private playEPiano(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number
  ): void {
    const car = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const tine = ctx.createOscillator();
    const tineGain = ctx.createGain();
    const amp = ctx.createGain();
    const trem = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const lp = ctx.createBiquadFilter();

    car.type = 'sine';
    car.frequency.setValueAtTime(freq, startTime);
    mod.type = 'sine';
    mod.frequency.setValueAtTime(freq, startTime);
    modGain.gain.setValueAtTime(freq * 1.6, startTime);
    modGain.gain.exponentialRampToValueAtTime(freq * 0.18, startTime + 0.4);
    mod.connect(modGain);
    modGain.connect(car.frequency);

    tine.type = 'sine';
    tine.frequency.setValueAtTime(freq * 7, startTime);
    tineGain.gain.setValueAtTime(gainPeak * 0.25, startTime);
    tineGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.07);

    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gainPeak, startTime + 0.006);
    amp.gain.exponentialRampToValueAtTime(gainPeak * 0.4, startTime + Math.min(0.45, dur * 0.5));
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.6, startTime);
    lfoGain.gain.setValueAtTime(0.12, startTime);
    trem.gain.setValueAtTime(0.88, startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(trem.gain);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(3800, startTime);

    car.connect(amp);
    tine.connect(tineGain);
    tineGain.connect(amp);
    amp.connect(trem);
    trem.connect(lp);
    lp.connect(dest);

    const stopAt = startTime + dur + 0.05;
    for (const o of [car, mod, tine, lfo]) {
      o.start(startTime);
      o.stop(stopAt);
    }
  }

  /** Mellow detuned-saw lead with a delayed vibrato (City Pop synth line) */
  private playSynthLead(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number
  ): void {
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const vib = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    o1.type = 'sawtooth';
    o2.type = 'sawtooth';
    o1.frequency.setValueAtTime(freq, startTime);
    o2.frequency.setValueAtTime(freq, startTime);
    o1.detune.setValueAtTime(-7, startTime);
    o2.detune.setValueAtTime(7, startTime);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(5.2, startTime);
    vib.gain.setValueAtTime(0, startTime);
    vib.gain.linearRampToValueAtTime(freq * 0.005, startTime + Math.min(0.4, dur));
    lfo.connect(vib);
    vib.connect(o1.frequency);
    vib.connect(o2.frequency);

    lp.type = 'lowpass';
    lp.Q.setValueAtTime(0.8, startTime);
    lp.frequency.setValueAtTime(Math.min(4200, freq * 6), startTime);
    lp.frequency.exponentialRampToValueAtTime(Math.min(2600, freq * 3), startTime + 0.25);

    const release = 0.12;
    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gainPeak, startTime + 0.025);
    amp.gain.setValueAtTime(gainPeak * 0.85, startTime + Math.max(0.03, dur - 0.01));
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + release);

    o1.connect(lp);
    o2.connect(lp);
    lp.connect(amp);
    amp.connect(dest);

    const stopAt = startTime + dur + release + 0.05;
    for (const o of [o1, o2, lfo]) {
      o.start(startTime);
      o.stop(stopAt);
    }
  }

  /**
   * Accordion reed voice. A musette register sounds three reeds per key: one in tune, one tuned
   * sharp and one flat, so they beat against each other (the "wet" tremolo of a bal-musette
   * accordion) instead of using a vibrato LFO. Reeds are buzzy (pulse + saws) with a nasal
   * resonance from the reed chamber, a short bellows attack and a slight bellows swell while held.
   * `treble` is the right-hand melody (full musette, ±14 cents); `bass` the left-hand chord buttons
   * (drier, two reeds, ±5 cents, darker).
   */
  private playAccordion(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number,
    side: 'treble' | 'bass'
  ): void {
    const treble = side === 'treble';
    const reeds: { type: OscillatorType; detune: number; gain: number }[] = treble
      ? [
          { type: 'square', detune: 0, gain: 0.42 },
          { type: 'sawtooth', detune: 14, gain: 0.33 },
          { type: 'sawtooth', detune: -14, gain: 0.33 },
        ]
      : [
          { type: 'square', detune: -5, gain: 0.5 },
          { type: 'sawtooth', detune: 5, gain: 0.4 },
        ];
    const lp = ctx.createBiquadFilter();
    const nasal = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    lp.type = 'lowpass';
    lp.Q.setValueAtTime(0.6, startTime);
    lp.frequency.setValueAtTime(Math.min(treble ? 5200 : 2400, freq * (treble ? 7 : 5)), startTime);
    nasal.type = 'peaking';
    nasal.frequency.setValueAtTime(treble ? 1450 : 900, startTime);
    nasal.Q.setValueAtTime(1.4, startTime);
    nasal.gain.setValueAtTime(treble ? 5 : 3, startTime);

    const attack = treble ? 0.035 : 0.02;
    const release = treble ? 0.09 : 0.06;
    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gainPeak * 0.88, startTime + attack);
    // Bellows swell on held notes
    amp.gain.linearRampToValueAtTime(gainPeak, startTime + Math.max(attack + 0.01, dur * 0.6));
    amp.gain.setValueAtTime(gainPeak, startTime + Math.max(attack + 0.02, dur - 0.01));
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + release);

    const oscs: OscillatorNode[] = [];
    for (const r of reeds) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = r.type;
      o.frequency.setValueAtTime(freq, startTime);
      o.detune.setValueAtTime(r.detune, startTime);
      g.gain.setValueAtTime(r.gain, startTime);
      o.connect(g);
      g.connect(lp);
      oscs.push(o);
    }
    lp.connect(nasal);
    nasal.connect(amp);
    amp.connect(dest);

    const stopAt = startTime + dur + release + 0.05;
    for (const o of oscs) {
      o.start(startTime);
      o.stop(stopAt);
    }
  }

  /** Warm sustained synth pad for held chords: detuned saws, slow attack, soft low-pass */
  private playSynthPad(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    holdSec: number
  ): void {
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    o1.type = 'sawtooth';
    o2.type = 'sawtooth';
    o1.frequency.setValueAtTime(freq, startTime);
    o2.frequency.setValueAtTime(freq, startTime);
    o1.detune.setValueAtTime(-9, startTime);
    o2.detune.setValueAtTime(9, startTime);

    lp.type = 'lowpass';
    lp.Q.setValueAtTime(0.5, startTime);
    lp.frequency.setValueAtTime(Math.min(1800, freq * 4), startTime);

    const attack = Math.min(0.35, holdSec * 0.4);
    const release = 0.5;
    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gainPeak, startTime + attack);
    amp.gain.setValueAtTime(gainPeak, startTime + Math.max(attack, holdSec - 0.05));
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + holdSec + release);

    o1.connect(lp);
    o2.connect(lp);
    lp.connect(amp);
    amp.connect(dest);

    const stopAt = startTime + holdSec + release + 0.05;
    o1.start(startTime);
    o2.start(startTime);
    o1.stop(stopAt);
    o2.stop(stopAt);
  }

  /** Plucky synth bass: saw through an enveloped low-pass plus a sine sub */
  private playSynthBass(
    ctx: BaseAudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    gainPeak: number,
    dur: number
  ): void {
    const saw = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    saw.type = 'sawtooth';
    saw.frequency.setValueAtTime(freq, startTime);
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq, startTime);
    subGain.gain.setValueAtTime(0.7, startTime);

    lp.type = 'lowpass';
    lp.Q.setValueAtTime(2, startTime);
    lp.frequency.setValueAtTime(1500, startTime);
    lp.frequency.exponentialRampToValueAtTime(320, startTime + 0.16);

    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gainPeak, startTime + 0.004);
    amp.gain.exponentialRampToValueAtTime(gainPeak * 0.5, startTime + Math.min(0.12, dur));
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + 0.06);

    saw.connect(lp);
    sub.connect(subGain);
    subGain.connect(lp);
    lp.connect(amp);
    amp.connect(dest);

    const stopAt = startTime + dur + 0.1;
    saw.start(startTime);
    sub.start(startTime);
    saw.stop(stopAt);
    sub.stop(stopAt);
  }

  private getNoiseBuffer(ctx: BaseAudioContext): AudioBuffer {
    let buf = this.noiseBuffers.get(ctx);
    if (!buf) {
      const len = Math.floor(ctx.sampleRate);
      buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffers.set(ctx, buf);
    }
    return buf;
  }

  /** Light pop drum kit for the modern acts: kick, snare, closed / open hi-hat */
  private playKitHit(
    ctx: BaseAudioContext,
    dest: AudioNode,
    kind: 'kick' | 'snare' | 'hat' | 'openHat',
    startTime: number
  ): void {
    const noise = (filterType: BiquadFilterType, hz: number, peak: number, dur: number) => {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      const f = ctx.createBiquadFilter();
      f.type = filterType;
      f.frequency.setValueAtTime(hz, startTime);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peak, startTime + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      src.connect(f);
      f.connect(g);
      g.connect(dest);
      src.start(startTime, Math.random() * 0.5);
      src.stop(startTime + dur + 0.02);
    };
    const body = (type: OscillatorType, fromHz: number, toHz: number, peak: number, dur: number) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(fromHz, startTime);
      o.frequency.exponentialRampToValueAtTime(toHz, startTime + dur * 0.6);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peak, startTime + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      o.connect(g);
      g.connect(dest);
      o.start(startTime);
      o.stop(startTime + dur + 0.02);
    };

    if (kind === 'kick') {
      body('sine', 150, 46, 0.42, 0.3);
      body('triangle', 1100, 600, 0.03, 0.012);
    } else if (kind === 'snare') {
      noise('highpass', 1400, 0.13, 0.16);
      body('triangle', 190, 160, 0.09, 0.09);
    } else if (kind === 'hat') {
      noise('highpass', 7200, 0.04, 0.035);
    } else {
      noise('highpass', 6800, 0.035, 0.22);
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

  playSfx(kind: SfxKind, opts?: { pitchOffset?: number; cityId?: string }): void {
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

      case 'arrive': {
        // City-specific station arrival chime (P-011), falling back to warm 2-note marimba
        const chime = getCityArriveChime(opts?.cityId);
        for (const note of chime) {
          this.tone(
            ctx,
            out,
            note.wave,
            note.freq * pMult,
            (note.endFreq ?? note.freq) * pMult,
            now + note.offset,
            note.duration,
            note.gain
          );
        }
        break;
      }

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
