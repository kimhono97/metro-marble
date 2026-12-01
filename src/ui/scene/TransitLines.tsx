import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import type { TransitMode } from '../../core/types';

/**
 * 3D track of one line run, drawn by its transit mode (render-only, see `SubwayLineSpec.mode`):
 * metro lies on the board, a tram runs on a street, light rail on a low viaduct, a monorail on a
 * raised beam, a BRT down a road with its colour as the lane marking, a ferry as a dashed sailing
 * line. `structures` adds the pillars, beam and bus/boat models (off with the low graphics preset).
 */

type XZ = [number, number];

const ROAD_COLOR = '#3b4556';
const DECK_COLOR = '#64748b';
const BEAM_COLOR = '#94a3b8';
const MARK_COLOR = '#e2e8f0';

const LRT_Y = 0.34;
const MONORAIL_Y = 0.5;
/** Pillars stop short of station slabs (1.38 × 1.08 around the station point) */
const PILLAR_CLEAR = 0.85;

/** A flat strip `width` wide along the polyline at height `y` (mitred joints) */
function ribbonGeometry(pts: XZ[], width: number, y: number): THREE.BufferGeometry {
  const half = width / 2;
  const pos: number[] = [];
  const idx: number[] = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(n - 1, i + 1)];
    let dx = next[0] - prev[0];
    let dz = next[1] - prev[1];
    const len = Math.hypot(dx, dz) || 1;
    dx /= len;
    dz /= len;
    // Normal, stretched at a joint so the strip keeps its width (capped for sharp turns)
    let nx = -dz;
    let nz = dx;
    let scale = 1;
    if (i > 0 && i < n - 1) {
      const ax = pts[i][0] - prev[0];
      const az = pts[i][1] - prev[1];
      const al = Math.hypot(ax, az) || 1;
      const cos = (-az / al) * nx + (ax / al) * nz;
      scale = Math.min(2, 1 / Math.max(0.5, cos));
    }
    nx *= half * scale;
    nz *= half * scale;
    const [x, z] = pts[i];
    pos.push(x + nx, y, z + nz, x - nx, y, z - nz);
    if (i < n - 1) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Points every `step` along the polyline, skipping those within `clear` of a station */
function pillarSpots(pts: XZ[], step: number, clear: number): { x: number; z: number; angle: number }[] {
  const out: { x: number; z: number; angle: number }[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const count = Math.floor(len / step);
    const angle = Math.atan2(x1 - x0, z1 - z0);
    for (let k = 1; k <= count; k++) {
      const t = k / (count + 1);
      const d = t * len;
      if (d < clear || len - d < clear) continue;
      out.push({ x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, angle });
    }
  }
  return out;
}

/** Middle of the run's longest edge, for the bus or boat model */
function midSpot(pts: XZ[]): { x: number; z: number; angle: number } | null {
  let best = -1;
  let bestLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    if (len > bestLen) {
      bestLen = len;
      best = i;
    }
  }
  if (best < 0 || bestLen < 1.2) return null;
  const [x0, z0] = pts[best];
  const [x1, z1] = pts[best + 1];
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, angle: Math.atan2(x1 - x0, z1 - z0) };
}

const Ribbon: React.FC<{ pts: XZ[]; width: number; y: number; color: string }> = ({ pts, width, y, color }) => {
  const geo = useMemo(() => ribbonGeometry(pts, width, y), [pts, width, y]);
  useLayoutEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial color={color} roughness={0.95} side={THREE.DoubleSide} />
    </mesh>
  );
};

/** Instanced boxes (pillars, beam pieces) */
const Boxes: React.FC<{
  items: { x: number; y: number; z: number; angle: number; sx: number; sy: number; sz: number }[];
  color: string;
}> = ({ items, color }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    items.forEach((it, i) => {
      q.setFromAxisAngle(up, it.angle);
      m.compose(new THREE.Vector3(it.x, it.y, it.z), q, new THREE.Vector3(it.sx, it.sy, it.sz));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [items]);
  if (items.length === 0) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} roughness={0.7} metalness={0.15} />
    </instancedMesh>
  );
};

const BusModel: React.FC<{ color: string }> = ({ color }) => (
  <group>
    <mesh position={[0, 0.15, 0]} castShadow>
      <boxGeometry args={[0.22, 0.2, 0.6]} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
    {/* Window band */}
    <mesh position={[0, 0.19, 0]}>
      <boxGeometry args={[0.23, 0.07, 0.5]} />
      <meshStandardMaterial color="#cbd5e1" emissive="#93c5fd" emissiveIntensity={0.25} roughness={0.3} />
    </mesh>
  </group>
);

const BoatModel: React.FC<{ color: string }> = ({ color }) => (
  <group>
    <mesh position={[0, 0.06, 0]} castShadow>
      <boxGeometry args={[0.24, 0.08, 0.58]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.06, 0.32]} rotation={[0, Math.PI / 4, 0]}>
      <boxGeometry args={[0.17, 0.08, 0.17]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
    </mesh>
    {/* Cabin in the line colour */}
    <mesh position={[0, 0.15, -0.06]} castShadow>
      <boxGeometry args={[0.18, 0.1, 0.28]} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  </group>
);

export interface TransitRunMeshProps {
  points: XZ[];
  color: string;
  mode: TransitMode;
  isLoop: boolean;
  structures: boolean;
}

export const TransitRunMesh: React.FC<TransitRunMeshProps> = ({ points, color, mode, isLoop, structures }) => {
  const width = isLoop ? 4.5 : 2.8;
  const baseY = isLoop ? 0.14 : 0.11;
  const at = (y: number) => points.map(([x, z]) => [x, y, z] as [number, number, number]);

  const pillars = useMemo(() => {
    if (!structures || (mode !== 'lrt' && mode !== 'monorail')) return [];
    const top = mode === 'lrt' ? LRT_Y : MONORAIL_Y - 0.06;
    const spots = pillarSpots(points, mode === 'lrt' ? 1.3 : 1.6, PILLAR_CLEAR);
    const items = spots.map((s) => ({ x: s.x, y: top / 2, z: s.z, angle: s.angle, sx: 0.07, sy: top, sz: 0.07 }));
    if (mode === 'monorail') {
      // T caps under the beam
      for (const s of spots) items.push({ x: s.x, y: top - 0.02, z: s.z, angle: s.angle, sx: 0.26, sy: 0.04, sz: 0.08 });
    }
    return items;
  }, [points, mode, structures]);

  const beam = useMemo(() => {
    if (!structures || mode !== 'monorail') return [];
    return points.slice(0, -1).map(([x0, z0], i) => {
      const [x1, z1] = points[i + 1];
      return {
        x: (x0 + x1) / 2,
        y: MONORAIL_Y - 0.06,
        z: (z0 + z1) / 2,
        angle: Math.atan2(x1 - x0, z1 - z0),
        sx: 0.16,
        sy: 0.1,
        sz: Math.hypot(x1 - x0, z1 - z0),
      };
    });
  }, [points, mode, structures]);

  const model = useMemo(
    () => (structures && (mode === 'brt' || mode === 'ferry') ? midSpot(points) : null),
    [points, mode, structures]
  );

  switch (mode) {
    case 'tram':
      return (
        <group>
          <Ribbon pts={points} width={0.5} y={0.03} color={ROAD_COLOR} />
          <Line points={at(baseY)} color={color} lineWidth={width * 2} />
          <Line points={at(baseY + 0.004)} color={ROAD_COLOR} lineWidth={width * 0.6} />
        </group>
      );
    case 'lrt':
      return (
        <group>
          {structures && <Ribbon pts={points} width={0.24} y={LRT_Y - 0.03} color={DECK_COLOR} />}
          <Boxes items={pillars} color={DECK_COLOR} />
          <Line points={at(LRT_Y)} color={color} lineWidth={width} transparent opacity={0.95} />
          <Line
            points={at(LRT_Y + 0.004)}
            color={MARK_COLOR}
            lineWidth={width * 0.3}
            dashed
            dashSize={0.3}
            gapSize={0.3}
          />
        </group>
      );
    case 'monorail':
      return (
        <group>
          <Boxes items={beam} color={BEAM_COLOR} />
          <Boxes items={pillars} color={DECK_COLOR} />
          <Line points={at(MONORAIL_Y)} color={color} lineWidth={width * 1.1} />
          <Line
            points={at(MONORAIL_Y + 0.004)}
            color={MARK_COLOR}
            lineWidth={width * 0.6}
            dashed
            dashSize={0.05}
            gapSize={0.6}
          />
        </group>
      );
    case 'brt':
      return (
        <group>
          <Ribbon pts={points} width={0.72} y={0.03} color={ROAD_COLOR} />
          <Line points={at(0.06)} color={color} lineWidth={width} dashed dashSize={0.45} gapSize={0.3} />
          {model && (
            <group position={[model.x, 0.03, model.z]} rotation={[0, model.angle, 0]}>
              <group position={[0.17, 0, 0]}>
                <BusModel color={color} />
              </group>
            </group>
          )}
        </group>
      );
    case 'ferry':
      return (
        <group>
          <Line
            points={at(0.06)}
            color={color}
            lineWidth={width}
            dashed
            dashSize={0.5}
            gapSize={0.35}
            transparent
            opacity={0.92}
          />
          {model && (
            <group position={[model.x, 0.02, model.z]} rotation={[0, model.angle, 0]}>
              <group position={[0.2, 0, 0]}>
                <BoatModel color={color} />
              </group>
            </group>
          )}
        </group>
      );
    default:
      return <Line points={at(baseY)} color={color} lineWidth={width} transparent opacity={0.92} />;
  }
};
