import { describe, expect, it } from 'vitest';
import {
  classifyDeviceProfile,
  estimateDemandTier,
  GRAPHICS_PRESETS,
  LABEL_SIZE_SCALE,
  parseGraphicsPrefs,
  resolveGraphicsSettings,
} from '../src/ui/scene/graphicsPrefs';

describe('Graphics presets, device classification, and demand estimator (P-015)', () => {
  it('detects software renderers and low-memory devices as low with software warning', () => {
    const sw = classifyDeviceProfile({
      webglSupported: true,
      rendererName: 'Google SwiftShader',
      maxTextureSize: 8192,
      isMobile: false,
      hardwareConcurrency: 8,
      deviceMemory: 16,
    });
    expect(sw.softwareRenderer).toBe(true);
    expect(sw.recommended).toBe('low');

    const lowMem = classifyDeviceProfile({
      webglSupported: true,
      rendererName: 'Adreno (TM) 505',
      maxTextureSize: 4096,
      isMobile: true,
      hardwareConcurrency: 4,
      deviceMemory: 2,
    });
    expect(lowMem.softwareRenderer).toBe(false);
    expect(lowMem.recommended).toBe('low');
  });

  it('classifies typical mobile as medium and capable desktop as high', () => {
    const mobile = classifyDeviceProfile({
      webglSupported: true,
      rendererName: 'Apple GPU',
      maxTextureSize: 8192,
      isMobile: true,
      hardwareConcurrency: 6,
      deviceMemory: 6,
    });
    expect(mobile.recommended).toBe('medium');

    const desktop = classifyDeviceProfile({
      webglSupported: true,
      rendererName: 'ANGLE (NVIDIA GeForce RTX 4070)',
      maxTextureSize: 16384,
      isMobile: false,
      hardwareConcurrency: 12,
      deviceMemory: 16,
    });
    expect(desktop.recommended).toBe('high');
  });

  it('estimates demand tiers matching the built-in presets', () => {
    expect(estimateDemandTier(GRAPHICS_PRESETS.low)).toBe('low');
    expect(estimateDemandTier(GRAPHICS_PRESETS.medium)).toBe('medium');
    expect(estimateDemandTier(GRAPHICS_PRESETS.high)).toBe('high');
  });

  it('parses corrupted or partial saved JSON safely and resolves auto preset', () => {
    expect(parseGraphicsPrefs(null).preset).toBe('auto');
    expect(parseGraphicsPrefs('{invalid').preset).toBe('auto');

    const prefs = parseGraphicsPrefs(JSON.stringify({ preset: 'auto', custom: { showFps: true } }));
    const resolved = resolveGraphicsSettings(prefs, 'low');
    expect(resolved.shadowQuality).toBe('off');
    expect(resolved.dprCap).toBe(1);
    expect(resolved.showFps).toBe(true);
  });

  it('defaults extraLabels off on mobile auto/medium while honoring high and custom overrides', () => {
    const autoPrefs = parseGraphicsPrefs(null);
    expect(resolveGraphicsSettings(autoPrefs, 'medium', false).extraLabels).toBe(true);
    expect(resolveGraphicsSettings(autoPrefs, 'medium', true).extraLabels).toBe(false);
    expect(resolveGraphicsSettings({ ...autoPrefs, preset: 'high' }, 'medium', true).extraLabels).toBe(true);
    expect(
      resolveGraphicsSettings(
        { preset: 'custom', custom: { ...GRAPHICS_PRESETS.medium, extraLabels: true } },
        'medium',
        true
      ).extraLabels
    ).toBe(true);
  });

  it('keeps the station label size across presets, defaulting to normal (ISS-101)', () => {
    expect(resolveGraphicsSettings(parseGraphicsPrefs(null), 'high').labelSize).toBe('normal');
    expect(parseGraphicsPrefs(JSON.stringify({ custom: { labelSize: 'huge' } })).custom.labelSize).toBe('normal');

    const prefs = parseGraphicsPrefs(JSON.stringify({ preset: 'low', custom: { labelSize: 'large' } }));
    expect(resolveGraphicsSettings(prefs, 'high').labelSize).toBe('large');
    expect(resolveGraphicsSettings({ ...prefs, preset: 'auto' }, 'medium').labelSize).toBe('large');

    // `large` is the original size; the default is smaller and `small` smaller still
    expect(LABEL_SIZE_SCALE.large).toBe(1);
    expect(LABEL_SIZE_SCALE.normal).toBeLessThan(1);
    expect(LABEL_SIZE_SCALE.small).toBeLessThan(LABEL_SIZE_SCALE.normal);
  });
});
