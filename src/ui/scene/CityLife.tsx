/**
 * P-020 city life on the 3D board: ghost trains running each line at its real (or estimated)
 * headway, and a glow under every station sized by its real daily ridership. Presentation only —
 * nothing here reads or writes game state beyond the clock it is given.
 */
import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { FADE_RATE, stepToward } from './smoothing';
import * as THREE from 'three';
import type { CityMapSpec, TransitMode } from '../../core/types';
import { latestRidership, type CityServiceData } from '../../maps/serviceData';
import {
  DEFAULT_TIME_SCALE,
  ServiceSim,
  buildSimLines,
  networkIntensity,
  trainPose,
  type ServiceDayType,
} from './serviceSim';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Height of a ghost train above its track: just over the line, on the viaduct or the beam */
function trainHeight(mode: TransitMode): number {
  if (mode === 'lrt') return 0.42;
  if (mode === 'monorail') return 0.58;
  return 0.2;
}

const MAX_TRAINS = 900;
const WHITE = new THREE.Color('#ffffff');

export interface CityClock {
  hour: number;
  day: ServiceDayType;
}

export const ServiceTrains: React.FC<{
  map: CityMapSpec;
  data: CityServiceData;
  clock: CityClock;
  /** Fade the ghosts back while a player's train is moving, so the player's move stays the focus */
  dimmed: boolean;
  /** Brightness by time of day (1 = daytime) */
  glow: number;
}> = ({ map, data, clock, dimmed, glow }) => {
  const lines = useMemo(() => buildSimLines(map, data), [map, data]);
  const clockRef = useRef(clock);
  clockRef.current = clock;
  const sim = useMemo(() => {
    const s = new ServiceSim(lines);
    s.warmStart(clockRef.current.hour, clockRef.current.day);
    return s;
  }, [lines]);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const colors = useMemo(() => lines.map((l) => new THREE.Color(l.color)), [lines]);
  const heights = useMemo(() => lines.map((l) => trainHeight(l.mode)), [lines]);
  const frozen = useMemo(prefersReducedMotion, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tint = useMemo(() => new THREE.Color(), []);
  // Day → night brightness eases with the scene lights (ISS-107)
  const liveGlow = useRef(glow);

  useLayoutEffect(() => {
    // Create the per-instance colour buffer before the first frame
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < MAX_TRAINS; i++) mesh.setColorAt(i, tint.set('#ffffff'));
    mesh.count = 0;
  }, [tint]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    if (!frozen) sim.step(Math.min(delta, 0.1) * DEFAULT_TIME_SCALE, clockRef.current.hour, clockRef.current.day);
    liveGlow.current = stepToward(liveGlow.current, glow, FADE_RATE.act, delta);
    let n = 0;
    for (const train of sim.trains) {
      if (n >= MAX_TRAINS) break;
      const pose = trainPose(sim.lines[train.line], train);
      if (!pose || pose.scale <= 0.01) continue;
      dummy.position.set(pose.x, heights[train.line], pose.z);
      dummy.rotation.set(0, pose.angle, 0);
      dummy.scale.setScalar(pose.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(n, dummy.matrix);
      // Lightened toward white so a train stands out from its own line colour
      mesh.setColorAt(n, tint.copy(colors[train.line]).lerp(WHITE, 0.4).multiplyScalar(liveGlow.current));
      n++;
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    const mat = materialRef.current;
    if (mat) {
      const target = dimmed ? 0.3 : 0.92;
      mat.opacity += (target - mat.opacity) * Math.min(1, delta * 4);
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, MAX_TRAINS]} frustumCulled={false}>
      <boxGeometry args={[0.13, 0.07, 0.32]} />
      <meshBasicMaterial ref={materialRef} transparent opacity={0.92} toneMapped={false} depthWrite={false} />
    </instancedMesh>
  );
};

/** Glow alpha at a distance from the centre (0 = centre, 1 = rim): 1 → 0.55 at 35% → 0 */
export function glowAlpha(r: number): number {
  if (r <= 0.35) return 1 - 0.45 * (r / 0.35);
  if (r < 1) return 0.55 * (1 - (r - 0.35) / 0.65);
  return 0;
}

/**
 * Soft round spot, white in the middle and clear at the rim, for additive glows.
 * Built as raw pixels rather than a canvas gradient: Safari dithers canvas gradients and
 * the canvas keeps colours premultiplied, so un-premultiplying its near-transparent rim
 * for WebGL turned the dither into pure red/green/blue/yellow/magenta specks on iPad.
 * Every texel here is exactly white, so only the alpha varies.
 */
export function buildGlowPixels(size = 64): Uint8Array<ArrayBuffer> {
  const data = new Uint8Array(size * size * 4);
  const half = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot(x + 0.5 - half, y + 0.5 - half) / half;
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = 255;
      data[i + 3] = Math.round(glowAlpha(r) * 255);
    }
  }
  return data;
}

function makeGlowTexture(): THREE.Texture {
  const size = 64;
  const tex = new THREE.DataTexture(buildGlowPixels(size), size, size, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

/** Warm neutral, so the glow never reads as a player's colour */
const GLOW_COLOR = new THREE.Color('#ffe4b5');

export const StationGlow: React.FC<{
  map: CityMapSpec;
  data: CityServiceData;
  clock: CityClock;
  /** Overall strength by time of day (night shows the glow most) */
  strength: number;
}> = ({ map, data, clock, strength }) => {
  const spots = useMemo(() => {
    const items = Object.values(map.stations)
      .map((st) => ({ st, latest: latestRidership(data.ridership, st.id) }))
      .filter((x) => x.latest !== null);
    if (items.length === 0) return [];
    const logs = items.map((x) => Math.log10(x.latest!.value));
    const lo = Math.min(...logs);
    const hi = Math.max(...logs);
    return items.map((x, i) => {
      const norm = hi > lo ? (logs[i] - lo) / (hi - lo) : 0.5;
      return {
        x: x.st.x,
        z: x.st.z,
        norm,
        radius: x.st.isCell ? 0.75 + 1.6 * norm : 0.35 + 0.8 * norm,
      };
    });
  }, [map, data]);
  const texture = useMemo(makeGlowTexture, []);
  useEffect(() => () => texture.dispose(), [texture]);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const clockRef = useRef(clock);
  clockRef.current = clock;
  const level = useRef(0);
  const liveStrength = useRef(strength);
  const frozen = useMemo(prefersReducedMotion, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tint = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    spots.forEach((s, i) => {
      dummy.position.set(s.x, 0.025, s.z);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.set(s.radius * 2, s.radius * 2, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, tint.set('#000000'));
    });
    mesh.count = spots.length;
    mesh.instanceMatrix.needsUpdate = true;
  }, [spots, dummy, tint]);

  useFrame(({ clock: frameClock }, delta) => {
    const mesh = meshRef.current;
    if (!mesh || spots.length === 0) return;
    // Rush hours swell the glow, the small hours calm it; eased so a clock jump fades in
    const target = networkIntensity(data, clockRef.current.hour, clockRef.current.day);
    level.current += (target - level.current) * Math.min(1, delta * 1.5);
    liveStrength.current = stepToward(liveStrength.current, strength, FADE_RATE.act, delta);
    const time = frozen ? 0 : frameClock.elapsedTime;
    spots.forEach((s, i) => {
      // The busiest stations breathe slowly at rush hour
      const pulse = 1 + (frozen ? 0 : 0.12 * s.norm * level.current * Math.sin(time * 2.2 + i * 0.7));
      const brightness = liveStrength.current * (0.18 + 0.82 * s.norm) * (0.35 + 0.65 * level.current) * pulse;
      mesh.setColorAt(i, tint.copy(GLOW_COLOR).multiplyScalar(brightness));
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  if (spots.length === 0) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, spots.length]} frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
};
