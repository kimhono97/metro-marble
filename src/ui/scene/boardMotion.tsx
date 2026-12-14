/**
 * Board animations (ISS-108): buildings rise and sink, the complex tower replaces the four
 * facilities with its crown dropping in, an ownership change sends a pulse ring, a bankrupt
 * player's train sinks away. Presentation only, gated by the `boardMotion` graphics setting and
 * the OS reduced-motion preference; when off, every change snaps as before.
 *
 * Everything works on meshes that stay mounted and are hidden (`visible = false`, not drawn)
 * when their progress reaches 0, so an exit can animate after the state has dropped the thing.
 * Nothing animates on mount: a board loaded mid-game (resume, online join) appears as it is.
 */
import React, { createContext, useContext, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** True when board animations are on; provided inside the `<Canvas>` (R3F roots do not inherit context) */
export const BoardMotionContext = createContext(false);
export const useBoardMotion = (): boolean => useContext(BoardMotionContext);

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Overshooting ease-out: a building pops slightly past full height and settles */
export function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
}

export function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

export function easeInCubic(t: number): number {
  return t * t * t;
}

/** Linear progress toward 1 (show) or 0 (hide) over the given seconds */
export function stepProgress(p: number, show: boolean, inSec: number, outSec: number, delta: number): number {
  const d = Math.min(Math.max(delta, 0), 0.25);
  return show ? Math.min(1, p + d / inSec) : Math.max(0, p - d / outSec);
}

/**
 * A group that rises out of its own origin (`rise`) or drops in from above (`drop`) when `show`
 * turns true, and shrinks away when it turns false. Starts in its final state on mount.
 */
export const MotionGroup: React.FC<{
  show: boolean;
  mode?: 'rise' | 'drop';
  inSec?: number;
  outSec?: number;
  /** Seconds to wait before entering (e.g. the tower waits for the facilities to sink) */
  inDelay?: number;
  position?: [number, number, number];
  children: React.ReactNode;
}> = ({ show, mode = 'rise', inSec = 0.45, outSec = 0.3, inDelay = 0, position = [0, 0, 0], children }) => {
  const motion = useBoardMotion();
  const ref = useRef<THREE.Group>(null);
  const state = useRef({ p: show ? 1 : 0, wait: 0, lastShow: show });

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const s = state.current;
    if (show !== s.lastShow) {
      s.lastShow = show;
      s.wait = show ? inDelay : 0;
    }
    if (!motion) {
      s.p = show ? 1 : 0;
    } else if (s.wait > 0) {
      s.wait -= delta;
    } else {
      s.p = stepProgress(s.p, show, inSec, outSec, delta);
    }
    const p = s.p;
    g.visible = p > 0.001;
    if (!g.visible) return;
    if (p >= 1) {
      g.scale.set(1, 1, 1);
      g.position.set(position[0], position[1], position[2]);
      return;
    }
    if (mode === 'drop') {
      const k = show ? easeOutCubic(p) : p;
      g.scale.setScalar(Math.max(0.001, k));
      g.position.set(position[0], position[1] + (1 - k) * 0.9, position[2]);
    } else {
      const y = show ? easeOutBack(p) : easeInCubic(p);
      const xz = 0.7 + 0.3 * Math.min(1, p * 1.4);
      g.scale.set(xz, Math.max(0.001, y), xz);
      g.position.set(position[0], position[1], position[2]);
    }
  });

  return (
    <group ref={ref} position={position} visible={show}>
      {children}
    </group>
  );
};

const PULSE_SEC = 0.75;

/**
 * Expanding ring in `color` whenever `trigger` changes to a non-null value after mount
 * (an ownership change: purchase, auction, takeover, trade).
 */
export const PulseRing: React.FC<{
  trigger: number | null;
  color: string;
  inner: number;
  outer: number;
  position?: [number, number, number];
}> = ({ trigger, color, inner, outer, position = [0, 0, 0] }) => {
  const motion = useBoardMotion();
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const anim = useRef({ last: trigger, t: -1 });
  const tint = useMemo(() => new THREE.Color(), []);
  tint.set(color);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    const a = anim.current;
    if (trigger !== a.last) {
      a.last = trigger;
      a.t = motion && trigger !== null ? 0 : -1;
      mat.color.copy(tint);
    }
    if (a.t < 0) {
      mesh.visible = false;
      return;
    }
    a.t += Math.min(delta, 0.1);
    const k = Math.min(1, a.t / PULSE_SEC);
    if (k >= 1) {
      a.t = -1;
      mesh.visible = false;
      return;
    }
    mesh.visible = true;
    mesh.scale.setScalar(1 + 0.9 * easeOutCubic(k));
    mat.opacity = 0.85 * (1 - k);
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={position} visible={false}>
      <ringGeometry args={[inner, outer, 32]} />
      <meshBasicMaterial ref={matRef} color={color} transparent opacity={0} depthWrite={false} />
    </mesh>
  );
};
