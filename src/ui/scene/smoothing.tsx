/**
 * Smooth board transitions (ISS-107): colours and glow on the 3D board ease toward their new
 * value instead of jumping on the frame the game state changes. Presentation only.
 *
 * The canvas already renders every frame, so easing a value on an existing material adds no
 * draw calls; it only moves a few numbers per frame. Targets come in as props; the material is
 * mounted with the first values and then eased in `useFrame`, so a React re-render never snaps
 * it (react-three-fiber re-applies a prop only when its value changes, and the mounted values
 * never do).
 */
import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useBoardMotion } from './boardMotion';

/**
 * Easing rates (1/s) for exponential approach: about 95% of the way after 3 / rate seconds.
 * - act: day → dusk → night, about 2 s (P-012 lighting, glows)
 * - owner: ownership / mortgage colour, about 0.5 s
 * - turn: whose-turn glow and ring on the train tokens, about 0.3 s
 * - focus: selection / highlight, about 0.2 s (input feedback stays snappy)
 */
export const FADE_RATE = {
  act: 1.5,
  owner: 6,
  turn: 10,
  focus: 14,
} as const;

/** Fraction of the remaining distance to cover this frame; frame-rate independent */
export function approach(rate: number, delta: number): number {
  if (!(delta > 0) || !(rate > 0)) return 0;
  return 1 - Math.exp(-rate * Math.min(delta, 0.25));
}

/** One easing step of a number toward its target */
export function stepToward(current: number, target: number, rate: number, delta: number): number {
  const next = current + (target - current) * approach(rate, delta);
  return Math.abs(target - next) < 1e-3 ? target : next;
}

/**
 * A number eased toward `target` inside the canvas. Re-renders the calling component only while
 * the value is moving, so use it in small memoised subtrees (e.g. the landmarks), not the scene root.
 */
export function useEasedNumber(target: number, rate: number): number {
  const [value, setValue] = useState(target);
  const live = useRef(target);
  useFrame((_, delta) => {
    if (live.current === target) return;
    live.current = stepToward(live.current, target, rate, delta);
    setValue(live.current);
  });
  return value;
}

interface SmoothStandardMaterialProps {
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  roughness?: number;
  metalness?: number;
  /** Rate for `color` and `emissive` (defaults to FADE_RATE.owner) */
  colorRate?: number;
  /** Rate for `emissiveIntensity` (defaults to `colorRate`) */
  intensityRate?: number;
}

/** `meshStandardMaterial` whose colour, emissive colour and emissive intensity ease to new values */
export const SmoothStandardMaterial: React.FC<SmoothStandardMaterialProps> = ({
  color,
  emissive = '#000000',
  emissiveIntensity = 0,
  roughness,
  metalness,
  colorRate = FADE_RATE.owner,
  intensityRate,
}) => {
  const ref = useRef<THREE.MeshStandardMaterial>(null);
  const initial = useRef({ color, emissive, emissiveIntensity }).current;
  const target = useMemo(() => ({ color: new THREE.Color(), emissive: new THREE.Color() }), []);
  target.color.set(color);
  target.emissive.set(emissive);
  const iRate = intensityRate ?? colorRate;

  useFrame((_, delta) => {
    const m = ref.current;
    if (!m) return;
    const t = approach(colorRate, delta);
    if (!m.color.equals(target.color)) m.color.lerp(target.color, t);
    if (!m.emissive.equals(target.emissive)) m.emissive.lerp(target.emissive, t);
    if (m.emissiveIntensity !== emissiveIntensity) {
      m.emissiveIntensity = stepToward(m.emissiveIntensity, emissiveIntensity, iRate, delta);
    }
  });

  return (
    <meshStandardMaterial
      ref={ref}
      color={initial.color}
      emissive={initial.emissive}
      emissiveIntensity={initial.emissiveIntensity}
      roughness={roughness}
      metalness={metalness}
    />
  );
};

/**
 * A flat ring that fades in and out (opacity 0 hides it) and eases its colour, instead of being
 * mounted and unmounted. Hidden rings are not drawn.
 */
export const FadingRing: React.FC<{
  inner: number;
  outer: number;
  color: string;
  /** Target opacity; 0 = hidden */
  opacity: number;
  rate: number;
  position?: [number, number, number];
  segments?: number;
  /** With board animations on (ISS-108), the ring also grows from 72% as it fades in */
  grow?: boolean;
}> = ({ inner, outer, color, opacity, rate, position = [0, 0, 0], segments = 24, grow = false }) => {
  const motion = useBoardMotion();
  const peak = useRef(opacity > 0 ? opacity : 1);
  if (opacity > 0) peak.current = opacity;
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const initial = useRef({ color, opacity }).current;
  const target = useMemo(() => new THREE.Color(), []);
  target.set(color);

  useFrame((_, delta) => {
    const m = matRef.current;
    const mesh = meshRef.current;
    if (!m || !mesh) return;
    if (m.opacity !== opacity) m.opacity = stepToward(m.opacity, opacity, rate, delta);
    // Take the new colour at once while invisible, so a ring never fades in from a stale colour
    if (m.opacity <= 0.01) m.color.copy(target);
    else if (!m.color.equals(target)) m.color.lerp(target, approach(rate, delta));
    mesh.visible = m.opacity > 0.01;
    const scale = grow && motion ? 0.72 + 0.28 * Math.min(1, m.opacity / peak.current) : 1;
    if (mesh.scale.x !== scale) mesh.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={position} visible={initial.opacity > 0.01}>
      <ringGeometry args={[inner, outer, segments]} />
      <meshBasicMaterial ref={matRef} color={initial.color} transparent opacity={initial.opacity} />
    </mesh>
  );
};
