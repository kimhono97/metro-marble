/**
 * Graphics quality presets, device capability detection, and advanced settings (P-015).
 * Default preset is `auto`, which matches the detected device tier. Users and developers can
 * override with `low` / `medium` / `high` or open the advanced section for granular control
 * (DPR, shadows, 3D landmarks, extra labels, 3-act lighting lock, FPS counter).
 */

export type GraphicsTier = 'low' | 'medium' | 'high';
export type GraphicsPreset = 'auto' | GraphicsTier | 'custom';
export type ShadowQuality = 'off' | '1024' | '2048';
export type LightingMode = 'flow' | 'A' | 'B' | 'C';
/** On-screen size of the 3D station name plates (ISS-101); `large` is the original size */
export type LabelSize = 'small' | 'normal' | 'large';
/** Clock of the P-020 city life: the game's 3-act clock or the city's local time now */
export type CityClockMode = 'game' | 'now';

export const LABEL_SIZE_LIST: readonly LabelSize[] = ['small', 'normal', 'large'];

/** Scale applied to the 3D station labels' `distanceFactor`, relative to the original (`large`) size */
export const LABEL_SIZE_SCALE: Record<LabelSize, number> = {
  small: 0.6,
  normal: 0.75,
  large: 1,
};

export interface GraphicsSettings {
  dprCap: 1 | 1.5 | 2;
  shadowQuality: ShadowQuality;
  landmarks: boolean;
  /** Omitted intermediate station dot labels + decorative landmark labels */
  extraLabels: boolean;
  /** `flow` follows P-012 3-act progression; A/B/C locks Day/Dusk/Night */
  lightingMode: LightingMode;
  showFps: boolean;
  /** Station name plate size; a reading preference, so it is kept across presets like showFps */
  labelSize: LabelSize;
  /** P-020 ghost trains and station ridership glow, on maps with service data */
  cityLife: boolean;
  /** Clock the city life follows; a preference kept across presets */
  cityClock: CityClockMode;
  /**
   * Board animations (ISS-108): buildings rising and sinking, the complex swap, a retiring train,
   * the ownership pulse and growing rings; path dots lighting as the train passes and label
   * price/mortgage flashes (ISS-109). Colour and glow easing (ISS-107) is always on.
   * Also off while the OS asks for reduced motion.
   */
  boardMotion: boolean;
  /**
   * Event camera (ISS-111): pull the view back to show an off-screen build, offering, trade or
   * bankruptcy next to the focused player. A viewing preference kept across presets.
   */
  eventCamera: boolean;
}

export interface GraphicsPrefs {
  preset: GraphicsPreset;
  custom: GraphicsSettings;
}

export interface DeviceGraphicsProfile {
  recommended: GraphicsTier;
  softwareRenderer: boolean;
  webglSupported: boolean;
  rendererName: string | null;
  isMobile: boolean;
}

export const GRAPHICS_TIER_RANK: Record<GraphicsTier, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

export const GRAPHICS_PRESETS: Record<GraphicsTier, GraphicsSettings> = {
  low: {
    dprCap: 1,
    shadowQuality: 'off',
    landmarks: false,
    extraLabels: false,
    lightingMode: 'A',
    showFps: false,
    labelSize: 'normal',
    cityLife: false,
    cityClock: 'game',
    boardMotion: false,
    eventCamera: true,
  },
  medium: {
    dprCap: 1.5,
    shadowQuality: '1024',
    landmarks: true,
    extraLabels: true,
    lightingMode: 'flow',
    showFps: false,
    labelSize: 'normal',
    cityLife: true,
    cityClock: 'game',
    boardMotion: true,
    eventCamera: true,
  },
  high: {
    dprCap: 2,
    shadowQuality: '2048',
    landmarks: true,
    extraLabels: true,
    lightingMode: 'flow',
    showFps: false,
    labelSize: 'normal',
    cityLife: true,
    cityClock: 'game',
    boardMotion: true,
    eventCamera: true,
  },
};

export const GRAPHICS_PRESET_LIST: readonly Exclude<GraphicsPreset, 'custom'>[] = [
  'auto',
  'low',
  'medium',
  'high',
];

const SOFTWARE_RENDERER_RE = /swiftshader|llvmpipe|software|basic render|mesa offscreen|warp/i;

export interface DeviceProbeInput {
  webglSupported: boolean;
  rendererName: string | null;
  maxTextureSize: number;
  isMobile: boolean;
  hardwareConcurrency?: number;
  deviceMemory?: number;
}

/** Pure heuristic turning hardware/WebGL signals into a recommended graphics tier */
export function classifyDeviceProfile(input: DeviceProbeInput): DeviceGraphicsProfile {
  const softwareRenderer =
    !input.webglSupported ||
    (input.rendererName !== null && SOFTWARE_RENDERER_RE.test(input.rendererName));

  let recommended: GraphicsTier;
  if (
    softwareRenderer ||
    input.maxTextureSize < 2048 ||
    (typeof input.deviceMemory === 'number' && input.deviceMemory <= 2) ||
    (typeof input.hardwareConcurrency === 'number' && input.hardwareConcurrency <= 2)
  ) {
    recommended = 'low';
  } else if (
    input.isMobile ||
    (typeof input.deviceMemory === 'number' && input.deviceMemory <= 4) ||
    (typeof input.hardwareConcurrency === 'number' && input.hardwareConcurrency <= 4)
  ) {
    recommended = 'medium';
  } else {
    recommended = 'high';
  }

  return {
    recommended,
    softwareRenderer,
    webglSupported: input.webglSupported,
    rendererName: input.rendererName,
    isMobile: input.isMobile,
  };
}

/** Estimate the GPU/CPU demand tier of a concrete GraphicsSettings combination */
export function estimateDemandTier(settings: GraphicsSettings): GraphicsTier {
  let score = 0;
  if (settings.shadowQuality === '2048') score += 3;
  else if (settings.shadowQuality === '1024') score += 1;

  if (settings.dprCap >= 2) score += 2;
  else if (settings.dprCap >= 1.5) score += 1;

  if (settings.landmarks) score += 1;
  if (settings.extraLabels) score += 1;
  if (settings.lightingMode === 'flow') score += 0.5;

  if (score >= 5) return 'high';
  if (score >= 2) return 'medium';
  return 'low';
}

export function resolveGraphicsSettings(
  prefs: GraphicsPrefs,
  recommended: GraphicsTier,
  isMobile = false
): GraphicsSettings {
  if (prefs.preset === 'custom') return { ...prefs.custom };
  const tier: GraphicsTier = prefs.preset === 'auto' ? recommended : prefs.preset;
  const base = GRAPHICS_PRESETS[tier];
  return {
    ...base,
    // On mobile, omitted-stop & landmark labels default off in auto/medium to keep narrow
    // screens uncluttered; choosing high or toggling extraLabels in custom enables them.
    extraLabels: isMobile ? tier === 'high' : base.extraLabels,
    // Preserve FPS counter toggle across presets for dev/QA convenience
    showFps: prefs.custom.showFps,
    labelSize: prefs.custom.labelSize,
    cityClock: prefs.custom.cityClock,
    eventCamera: prefs.custom.eventCamera,
  };
}

const STORAGE_KEY = 'metro-marble-graphics-prefs-v1';

const DEFAULT_PREFS: GraphicsPrefs = {
  preset: 'auto',
  custom: { ...GRAPHICS_PRESETS.medium },
};

const VALID_PRESETS: ReadonlySet<string> = new Set(['auto', 'low', 'medium', 'high', 'custom']);
const VALID_SHADOWS: ReadonlySet<string> = new Set(['off', '1024', '2048']);
const VALID_LIGHTING: ReadonlySet<string> = new Set(['flow', 'A', 'B', 'C']);
const VALID_LABEL_SIZES: ReadonlySet<string> = new Set(LABEL_SIZE_LIST);

export function parseGraphicsPrefs(raw: string | null): GraphicsPrefs {
  try {
    if (!raw) return { preset: DEFAULT_PREFS.preset, custom: { ...DEFAULT_PREFS.custom } };
    const parsed = JSON.parse(raw) as Partial<GraphicsPrefs>;
    const preset: GraphicsPreset = VALID_PRESETS.has(parsed.preset as string)
      ? (parsed.preset as GraphicsPreset)
      : 'auto';
    const c: Partial<GraphicsSettings> = parsed.custom ?? {};
    const dprCap = c.dprCap === 1 || c.dprCap === 1.5 || c.dprCap === 2 ? c.dprCap : 1.5;
    const shadowQuality: ShadowQuality = VALID_SHADOWS.has(c.shadowQuality as string)
      ? (c.shadowQuality as ShadowQuality)
      : '1024';
    const lightingMode: LightingMode = VALID_LIGHTING.has(c.lightingMode as string)
      ? (c.lightingMode as LightingMode)
      : 'flow';
    return {
      preset,
      custom: {
        dprCap,
        shadowQuality,
        landmarks: typeof c.landmarks === 'boolean' ? c.landmarks : true,
        extraLabels: typeof c.extraLabels === 'boolean' ? c.extraLabels : true,
        lightingMode,
        showFps: typeof c.showFps === 'boolean' ? c.showFps : false,
        labelSize: VALID_LABEL_SIZES.has(c.labelSize as string) ? (c.labelSize as LabelSize) : 'normal',
        cityLife: typeof c.cityLife === 'boolean' ? c.cityLife : true,
        cityClock: c.cityClock === 'now' ? 'now' : 'game',
        boardMotion: typeof c.boardMotion === 'boolean' ? c.boardMotion : true,
        eventCamera: typeof c.eventCamera === 'boolean' ? c.eventCamera : true,
      },
    };
  } catch {
    return { preset: DEFAULT_PREFS.preset, custom: { ...DEFAULT_PREFS.custom } };
  }
}

let cachedProfile: DeviceGraphicsProfile | null = null;

export function detectDeviceGraphicsProfile(): DeviceGraphicsProfile {
  if (cachedProfile) return cachedProfile;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    cachedProfile = classifyDeviceProfile({
      webglSupported: true,
      rendererName: null,
      maxTextureSize: 4096,
      isMobile: false,
      hardwareConcurrency: 8,
    });
    return cachedProfile;
  }

  let webglSupported = false;
  let rendererName: string | null = null;
  let maxTextureSize = 0;

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGLRenderingContext | null) ??
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (gl) {
      webglSupported = true;
      maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 4096;
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const raw = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
        if (typeof raw === 'string' && raw.trim()) rendererName = raw.trim();
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    webglSupported = false;
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const isMobile =
    window.innerWidth <= 900 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  cachedProfile = classifyDeviceProfile({
    webglSupported,
    rendererName,
    maxTextureSize,
    isMobile,
    hardwareConcurrency: navigator.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
  });
  return cachedProfile;
}

const PRESET_NEUTRAL_KEYS: ReadonlySet<string> = new Set(['showFps', 'labelSize', 'cityClock', 'eventCamera']);

class GraphicsStore {
  private prefs: GraphicsPrefs;
  private listeners = new Set<(prefs: GraphicsPrefs) => void>();

  constructor() {
    let raw: string | null = null;
    try {
      if (typeof localStorage !== 'undefined') raw = localStorage.getItem(STORAGE_KEY);
    } catch {
      raw = null;
    }
    this.prefs = parseGraphicsPrefs(raw);
  }

  getPrefs(): GraphicsPrefs {
    return this.prefs;
  }

  getResolvedSettings(): GraphicsSettings {
    const profile = detectDeviceGraphicsProfile();
    return resolveGraphicsSettings(this.prefs, profile.recommended, profile.isMobile);
  }

  setPreset(preset: Exclude<GraphicsPreset, 'custom'>): void {
    const profile = detectDeviceGraphicsProfile();
    const resolved = resolveGraphicsSettings(
      { preset, custom: this.prefs.custom },
      profile.recommended,
      profile.isMobile
    );
    this.prefs = {
      preset,
      custom: resolved,
    };
    this.persistAndEmit();
  }

  updateCustom(patch: Partial<GraphicsSettings>): void {
    const base = this.getResolvedSettings();
    const nextCustom: GraphicsSettings = { ...base, ...patch };
    // FPS counter and label size are preferences, not quality: changing only those keeps the preset
    const onlyPreferences = Object.keys(patch).every((k) => PRESET_NEUTRAL_KEYS.has(k));
    this.prefs = {
      preset: onlyPreferences ? this.prefs.preset : 'custom',
      custom: nextCustom,
    };
    this.persistAndEmit();
  }

  subscribe(fn: (prefs: GraphicsPrefs) => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private persistAndEmit(): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs));
      }
    } catch {
      // ignore storage errors
    }
    for (const fn of this.listeners) fn(this.prefs);
  }
}

export const graphicsStore = new GraphicsStore();
