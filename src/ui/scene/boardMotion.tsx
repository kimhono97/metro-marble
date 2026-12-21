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
import React, { createContext, useContext, useMemo, useRef, useSyncExternalStore } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** True when board animations are on; provided inside the `<Canvas>` (R3F roots do not inherit context) */
export const BoardMotionContext = createContext(false);
export const useBoardMotion = (): boolean => useContext(BoardMotionContext);

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.(REDUCED_MOTION_QUERY).matches;
}

function subscribeReducedMotion(onChange: () => void): () => void {
  const mq = typeof window !== 'undefined' ? window.matchMedia?.(REDUCED_MOTION_QUERY) : undefined;
  if (!mq) return () => {};
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

/**
 * The OS reduced-motion preference, kept live: turning the device setting off brings the
 * board animations and ghost trains back without a reload (ISS-117).
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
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

/**
 * Seconds after a move starts at which each stop on its path lights up (ISS-109): the train
 * reaches `path[i]` after `i` steps, and a dot lights a little before the train settles on it.
 * The first visit counts when a path passes a stop twice.
 */
export function pathLightDelays(path: readonly string[], stepSec: number): Map<string, number> {
  const out = new Map<string, number>();
  path.forEach((id, i) => {
    if (!out.has(id)) out.set(id, Math.max(0, (i - 0.25) * stepSec));
  });
  return out;
}

const DOT_IDLE = new THREE.Color('#cbd5e1');
const DOT_LIT = new THREE.Color('#fde047');
const DOT_IDLE_SCALE = 0.6; // 0.15 of the 0.25 lit radius

/**
 * An intermediate-stop dot that lights up (yellow, wider, glowing) when it is on the last move's
 * path. With board motion it waits `delay` seconds after each new move (`moveKey`), so the dots
 * light one by one as the train passes; a dot already lit by the previous move dims first.
 */
export const PathDot: React.FC<{ lit: boolean; delay: number; moveKey: number | null }> = ({
  lit,
  delay,
  moveKey,
}) => {
  const motion = useBoardMotion();
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const s = useRef({ p: lit ? 1 : 0, wait: 0, lastLit: lit, lastKey: moveKey, applied: -1 });
  // Mount-time look only; later changes are applied in useFrame
  const initial = useRef(lit).current;

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    const st = s.current;
    if (lit !== st.lastLit || moveKey !== st.lastKey) {
      st.wait = lit ? delay : 0;
      st.lastLit = lit;
      st.lastKey = moveKey;
    }
    if (!motion) {
      st.p = lit ? 1 : 0;
    } else {
      if (st.wait > 0) st.wait -= Math.min(delta, 0.25);
      st.p = stepProgress(st.p, lit && st.wait <= 0, 0.14, 0.35, delta);
    }
    if (st.p === st.applied) return;
    st.applied = st.p;
    const k = DOT_IDLE_SCALE + (1 - DOT_IDLE_SCALE) * easeOutBack(st.p);
    mesh.scale.set(k, 1, k);
    mat.color.lerpColors(DOT_IDLE, DOT_LIT, st.p);
    mat.emissiveIntensity = 0.85 * st.p;
  });

  const k0 = initial ? 1 : DOT_IDLE_SCALE;
  return (
    <mesh ref={meshRef} scale={[k0, 1, k0]}>
      <cylinderGeometry args={[0.25, 0.25, 0.08, 12]} />
      <meshStandardMaterial
        ref={matRef}
        color={initial ? '#fde047' : '#cbd5e1'}
        emissive="#facc15"
        emissiveIntensity={initial ? 0.85 : 0}
      />
    </mesh>
  );
};
