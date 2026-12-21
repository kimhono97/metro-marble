import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CityMapSpec, GameState, getCurrentPrice, getMarketFactor } from '../../core';
import { useI18n } from '../../i18n';
import { UiIcon, type UiIconName } from '../icons';
import { getSceneAtmosphere, pickSceneAct, SceneAtmosphere } from './sceneAtmosphere';
import { CityLandmarks } from './CityLandmarks';
import { approach, FADE_RATE, FadingRing, SmoothStandardMaterial } from './smoothing';
import {
  BoardMotionContext,
  MotionGroup,
  PathDot,
  pathLightDelays,
  PulseRing,
  stepProgress,
  usePrefersReducedMotion,
  easeInCubic,
  useBoardMotion,
} from './boardMotion';
import { PriceFlash } from './labelFlash';
import {
  canvasFitView,
  edgeAnchor,
  elementHudInsets,
  EVENT_FRAME_SETTLE_MS,
  fitGroundPoints,
  insideFree,
  projectGround,
  type BoardPing,
  type BoardPingKind,
  type EventFrameApi,
  type FitView,
} from './eventFraming';

/** Lowest the low-FPS banner sits above the canvas bottom, in CSS px */
const LOW_FPS_BANNER_BOTTOM = 84;
const NO_PINGS: readonly BoardPing[] = [];
import { TransitRunMesh } from './TransitLines';
import { lineRuns } from '../lineSegments';
import { ferryEdgePaths, pointAlong, routedRunPoints } from '../riverRoute';
import { ServiceTrains, StationGlow, type CityClock } from './CityLife';
import { useCityService } from '../useCityService';
import { ACT_CLOCK, formatClock, gameClockHour, localServiceClock } from './serviceSim';
import {
  detectDeviceGraphicsProfile,
  estimateDemandTier,
  graphicsStore,
  resolveGraphicsSettings,
  ShadowQuality,
  LABEL_SIZE_SCALE,
} from './graphicsPrefs';

export type CameraMode = 'focus' | 'overview';

export interface ActiveTrainMove {
  playerIndex: number;
  path: string[];
  key: number;
}

export const STEP_DURATION_SEC = 0.17;

interface MetroSceneProps {
  map: CityMapSpec;
  state: GameState;
  cameraMode: CameraMode;
  focusTarget: [number, number] | null;
  focusTrigger: number;
  activeMove: ActiveTrainMove | null;
  selectedStationId: string | null;
  highlightStationIds: Set<string>;
  onSelectStation: (stationId: string) => void;
  isMobile?: boolean;
  /** ISS-111: App asks the camera to frame an off-screen event through this */
  frameApiRef?: React.MutableRefObject<EventFrameApi | null>;
  /** ISS-111: board events to point at from the screen edge while they are off screen */
  boardPings?: readonly BoardPing[];
  /** Tutorial: the station whose board spot the coach card asks the player to tap */
  tutorialStationId?: string | null;
}

const PING_ICON: Record<BoardPingKind, UiIconName> = {
  build: 'build',
  complex: 'complex',
  offering: 'publicOffering',
  hq: 'hq',
  takeover: 'takeover',
  trade: 'trade',
  bankrupt: 'bankrupt',
  sell: 'sellFacility',
  mortgage: 'mortgage',
  redeem: 'redeem',
};

/** Places the edge markers of off-screen board events every frame (writes styles, no re-render) */
const EdgePingTracker: React.FC<{
  pings: readonly BoardPing[];
  map: CityMapSpec;
  elsRef: React.MutableRefObject<Map<number, HTMLElement>>;
}> = ({ pings, map, elsRef }) => {
  const { camera, gl } = useThree();
  const viewRef = useRef<{ at: number; view: FitView | null }>({ at: -10, view: null });
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame((st) => {
    if (pings.length === 0) return;
    const now = st.clock.elapsedTime;
    if (now - viewRef.current.at > 0.5) {
      viewRef.current = { at: now, view: canvasFitView(gl.domElement, (camera as THREE.PerspectiveCamera).fov) };
    }
    const view = viewRef.current.view;
    if (!view) return;
    // Several stations off the same edge (a bankruptcy) show one marker, not a pile
    const placed: { x: number; y: number; kind: BoardPingKind }[] = [];
    for (const p of pings) {
      const el = elsRef.current.get(p.key);
      const station = map.stations[p.stationId];
      if (!el || !station) continue;
      v.set(station.x, 0.4, station.z).project(camera);
      const q = { x: ((v.x + 1) / 2) * view.width, y: ((1 - v.y) / 2) * view.height, behind: v.z > 1 };
      const at = edgeAnchor(view, q, 30);
      if (!at || placed.some((q) => q.kind === p.kind && Math.hypot(q.x - at.x, q.y - at.y) < 56)) {
        el.dataset.show = 'false';
        continue;
      }
      placed.push({ x: at.x, y: at.y, kind: p.kind });
      el.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
      el.style.setProperty('--ping-angle', `${at.angle.toFixed(3)}rad`);
      el.dataset.show = 'true';
    }
  });
  return null;
};

/**
 * Camera controller that smoothly transitions on mode/focus changes
 * and tracks a moving train WITHOUT fighting manual user wheel zoom or orbit!
 */
const CameraRig: React.FC<{
  cameraMode: CameraMode;
  focusTarget: [number, number] | null;
  focusTrigger: number;
  liveTrainPosRef: React.MutableRefObject<THREE.Vector3 | null>;
  frameApiRef?: React.MutableRefObject<EventFrameApi | null>;
  framingEnabled: boolean;
}> = ({ cameraMode, focusTarget, focusTrigger, liveTrainPosRef, frameApiRef, framingEnabled }) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, gl } = useThree();
  const desiredTarget = useRef(new THREE.Vector3(1.0, 0, 0.5));
  const desiredPos = useRef<THREE.Vector3 | null>(null);
  const isAnimating = useRef(false);
  const userInteracting = useRef(false);
  /** ISS-111: the player's camera offset while the view is pulled back to frame an event */
  const preFrameOffset = useRef<THREE.Vector3 | null>(null);
  const lastFocusKey = useRef('');

  // Trigger one-shot transition when cameraMode or explicit focusTarget changes
  useEffect(() => {
    const ctrl = controlsRef.current;
    const focusKey = `${cameraMode}|${focusTarget?.join(',') ?? '-'}|${focusTrigger}`;
    const sameFocus = focusKey === lastFocusKey.current;
    lastFocusKey.current = focusKey;
    // A framed event view stays up through state updates until the focus itself moves on
    if (sameFocus && preFrameOffset.current) return;
    const restoreOffset = preFrameOffset.current;
    preFrameOffset.current = null;
    if (cameraMode === 'overview') {
      desiredTarget.current.set(0.5, 0, 0.4);
      desiredPos.current = new THREE.Vector3(0.5, 45, 31);
      isAnimating.current = true;
    } else if (focusTarget) {
      desiredTarget.current.set(focusTarget[0], 0, focusTarget[1]);
      if (ctrl) {
        // Preserve user's current zoom offset direction/distance when panning to next turn,
        // clamping only if zoomed super far out
        const curOffset = restoreOffset ?? camera.position.clone().sub(ctrl.target);
        const curDist = curOffset.length();
        if (curDist > 34 || curDist < 4) {
          curOffset.set(0, 14.5, 12.5);
        }
        desiredPos.current = desiredTarget.current.clone().add(curOffset);
      } else {
        desiredPos.current = new THREE.Vector3(focusTarget[0], 14.5, focusTarget[1] + 12.5);
      }
      isAnimating.current = true;
    }
  }, [cameraMode, focusTarget, focusTrigger, camera]);

  // ISS-111: pull the view back just enough to show an off-screen event with the focused player
  const framing = useRef({ cameraMode, focusTarget, framingEnabled });
  framing.current = { cameraMode, focusTarget, framingEnabled };
  useEffect(() => {
    if (!frameApiRef) return;
    frameApiRef.current = {
      frame: (points) => {
        const ctrl = controlsRef.current;
        const cur = framing.current;
        if (!ctrl || !cur.framingEnabled || cur.cameraMode !== 'focus' || !cur.focusTarget) return 0;
        if (userInteracting.current || liveTrainPosRef.current || points.length === 0) return 0;
        const view = canvasFitView(gl.domElement, (camera as THREE.PerspectiveCamera).fov);
        if (!view) return 0;
        const target = isAnimating.current ? desiredTarget.current : ctrl.target;
        const offset = (isAnimating.current && desiredPos.current ? desiredPos.current : camera.position).clone().sub(target);
        const groundTarget = { x: target.x, z: target.z };
        if (points.every((p) => insideFree(view, projectGround(view, groundTarget, offset, p), 16))) return 0;
        const base = preFrameOffset.current ?? offset;
        const focus = { x: cur.focusTarget[0], z: cur.focusTarget[1] };
        const fit = fitGroundPoints(view, base, focus, points);
        if (!fit) return 0;
        preFrameOffset.current = base.clone();
        desiredTarget.current.set(fit.target.x, 0, fit.target.z);
        desiredPos.current = desiredTarget.current.clone().add(base.clone().multiplyScalar(fit.scale));
        isAnimating.current = true;
        return EVENT_FRAME_SETTLE_MS;
      },
    };
    return () => {
      frameApiRef.current = null;
    };
  }, [frameApiRef, camera, gl, liveTrainPosRef]);

  useFrame((_, delta) => {
    const ctrl = controlsRef.current;
    if (!ctrl || userInteracting.current) return;

    // During active train waypoint animation in focus mode, smoothly follow the train
    if (cameraMode === 'focus' && liveTrainPosRef.current) {
      const live = liveTrainPosRef.current;
      const offset = camera.position.clone().sub(ctrl.target);
      const t = Math.min(1, delta * 6.5);
      // Ease back to the player's zoom on the way when the view was pulled back for an event
      if (desiredPos.current) offset.lerp(desiredPos.current.clone().sub(desiredTarget.current), Math.min(1, delta * 3));
      ctrl.target.lerp(new THREE.Vector3(live.x, 0, live.z), t);
      camera.position.copy(ctrl.target).add(offset);
      ctrl.update();
      return;
    }

    if (!isAnimating.current) return;
    const t = Math.min(1, delta * 5.2);
    ctrl.target.lerp(desiredTarget.current, t);
    if (desiredPos.current) {
      camera.position.lerp(desiredPos.current, t);
    }
    ctrl.update();

    const targetDone = ctrl.target.distanceTo(desiredTarget.current) < 0.08;
    const posDone = !desiredPos.current || camera.position.distanceTo(desiredPos.current) < 0.12;
    if (targetDone && posDone) {
      isAnimating.current = false;
      desiredPos.current = null;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      zoomSpeed={1.25}
      maxPolarAngle={Math.PI / 2.2}
      minPolarAngle={0.18}
      minDistance={4}
      maxDistance={72}
      onStart={() => {
        userInteracting.current = true;
        isAnimating.current = false;
        desiredPos.current = null;
        // The player took the camera: their own zoom stands, nothing to restore
        preFrameOffset.current = null;
      }}
      onEnd={() => {
        userInteracting.current = false;
      }}
    />
  );
};

/** Stylized 3D bay/ocean water body polygon */
/**
 * One opaque water material for rivers and bays. Rivers used to be a different, translucent blue:
 * where a branch met the main river (Saetgang) or a river met the bay (Sumida mouth) the overlap
 * showed as a darker seam and a colour step.
 */
const WATER_MATERIAL = {
  color: '#134e85',
  emissive: '#092c4e',
  emissiveIntensity: 0.42,
  roughness: 0.24,
  metalness: 0.25,
} as const;

const WaterBodyMesh: React.FC<{ polygon: [number, number][] }> = ({ polygon }) => {
  const { shapeGeo, borderPts } = useMemo(() => {
    const shape = new THREE.Shape();
    polygon.forEach(([x, z], idx) => {
      if (idx === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    const pts: [number, number, number][] = polygon.map(([x, z]) => [x, 0.014, z]);
    if (pts.length > 0) pts.push(pts[0]);
    return { shapeGeo: new THREE.ShapeGeometry(shape), borderPts: pts };
  }, [polygon]);

  return (
    <group>
      <mesh geometry={shapeGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} receiveShadow>
        <meshStandardMaterial {...WATER_MATERIAL} />
      </mesh>
      {borderPts.length >= 2 && (
        <Line points={borderPts} color="#38bdf8" lineWidth={1.2} transparent opacity={0.32} />
      )}
    </group>
  );
};

/** Raised reclaimed-land island sitting above a water body (e.g., Odaiba, Toyosu, Tsukishima) */
const ReclaimedIslandMesh: React.FC<{ polygon: [number, number][] }> = ({ polygon }) => {
  const { extrudeGeo, rimPts } = useMemo(() => {
    const shape = new THREE.Shape();
    polygon.forEach(([x, z], idx) => {
      if (idx === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.048,
      bevelEnabled: false,
    });
    const pts: [number, number, number][] = polygon.map(([x, z]) => [x, 0.06, z]);
    if (pts.length > 0) pts.push(pts[0]);
    return { extrudeGeo: geo, rimPts: pts };
  }, [polygon]);

  return (
    <group>
      <mesh geometry={extrudeGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} receiveShadow>
        <meshStandardMaterial color="#19253a" roughness={0.86} metalness={0.08} />
      </mesh>
      {rimPts.length >= 2 && (
        <Line points={rimPts} color="#64748b" lineWidth={1.5} transparent opacity={0.65} />
      )}
    </group>
  );
};

/** Stylized 3D river ribbon */
const RiverMesh: React.FC<{ points: [number, number][]; width: number; closed?: boolean }> = ({
  points,
  width,
  closed = false,
}) => {
  const geometry = useMemo(() => {
    // A closed ring (moat) repeats its first point last; the curve closes itself instead
    const ctrl = closed ? points.slice(0, -1) : points;
    const curve = new THREE.CatmullRomCurve3(
      ctrl.map(([x, z]) => new THREE.Vector3(x, 0.02, z)),
      closed
    );
    // Rivers now run off the board, so sample by length to keep bends smooth near the stations
    const samples = curve.getPoints(Math.max(72, Math.ceil(curve.getLength() * 3)));
    // getPoints repeats the start point at the end of a closed curve; wrap tangents around it
    const ring = closed ? samples.length - 1 : 0;
    const positions: number[] = [];
    const indices: number[] = [];
    const half = width / 2;

    for (let i = 0; i < samples.length; i++) {
      const p = samples[i];
      const prev = ring ? samples[(i - 1 + ring) % ring] : samples[Math.max(0, i - 1)];
      const next = ring ? samples[(i + 1) % ring] : samples[Math.min(samples.length - 1, i + 1)];
      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len;
      const nz = tx / len;

      positions.push(p.x - nx * half, 0.03, p.z - nz * half);
      positions.push(p.x + nx * half, 0.03, p.z + nz * half);

      if (i < samples.length - 1) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [points, width, closed]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial {...WATER_MATERIAL} />
    </mesh>
  );
};

/** Measures rolling FPS inside the R3F loop for the optional FPS overlay and low-FPS watchdog */
const FpsMeter: React.FC<{
  onSample: (fps: number) => void;
}> = ({ onSample }) => {
  const frames = useRef(0);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    frames.current += 1;
    elapsed.current += delta;
    if (elapsed.current >= 1.0) {
      const fps = Math.round(frames.current / elapsed.current);
      frames.current = 0;
      elapsed.current = 0;
      onSample(fps);
    }
  });

  return null;
};

/** Smoothly interpolates 3D scene sky/fog/lights/ground between Act A (day), B (dusk), and C (neon night) */
const AtmosphereRig: React.FC<{
  atmosphere: SceneAtmosphere;
  shadowQuality: ShadowQuality;
}> = ({ atmosphere, shadowQuality }) => {
  const { scene } = useThree();
  const hemiRef = useRef<THREE.HemisphereLight | null>(null);
  const ambientRef = useRef<THREE.AmbientLight | null>(null);
  const sunRef = useRef<THREE.DirectionalLight | null>(null);
  const accentRef = useRef<THREE.PointLight | null>(null);
  const groundMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const targets = useMemo(
    () => ({
      bg: new THREE.Color(atmosphere.bg),
      ground: new THREE.Color(atmosphere.ground),
      hemiSky: new THREE.Color(atmosphere.hemiSkyColor),
      hemiGround: new THREE.Color(atmosphere.hemiGroundColor),
      ambientColor: new THREE.Color(atmosphere.ambientColor),
      sunColor: new THREE.Color(atmosphere.sunColor),
      accentColor: new THREE.Color(atmosphere.accentColor),
      sunPos: new THREE.Vector3(...atmosphere.sunPosition),
    }),
    [atmosphere]
  );

  // Initialize exact colors on first mount
  useEffect(() => {
    if (!scene.background) scene.background = new THREE.Color(atmosphere.bg);
    if (!scene.fog) scene.fog = new THREE.Fog(atmosphere.bg, 46, 118);
  }, [scene, atmosphere.bg]);

  useFrame((_, delta) => {
    // Same ~2 s ease as the board glows (ISS-107), so lights and glow change together
    const t = approach(FADE_RATE.act, delta);
    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(targets.bg, t);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerp(targets.bg, t);
    }
    if (groundMatRef.current) {
      groundMatRef.current.color.lerp(targets.ground, t);
    }
    if (hemiRef.current) {
      hemiRef.current.color.lerp(targets.hemiSky, t);
      hemiRef.current.groundColor.lerp(targets.hemiGround, t);
      hemiRef.current.intensity += (atmosphere.hemiIntensity - hemiRef.current.intensity) * t;
    }
    if (ambientRef.current) {
      ambientRef.current.color.lerp(targets.ambientColor, t);
      ambientRef.current.intensity += (atmosphere.ambientIntensity - ambientRef.current.intensity) * t;
    }
    if (sunRef.current) {
      sunRef.current.color.lerp(targets.sunColor, t);
      sunRef.current.intensity += (atmosphere.sunIntensity - sunRef.current.intensity) * t;
      sunRef.current.position.lerp(targets.sunPos, t);
    }
    if (accentRef.current) {
      accentRef.current.color.lerp(targets.accentColor, t);
      accentRef.current.intensity += (atmosphere.accentIntensity - accentRef.current.intensity) * t;
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiRef}
        args={[atmosphere.hemiSkyColor, atmosphere.hemiGroundColor, atmosphere.hemiIntensity]}
      />
      <ambientLight ref={ambientRef} color={atmosphere.ambientColor} intensity={atmosphere.ambientIntensity} />
      <directionalLight
        ref={sunRef}
        position={atmosphere.sunPosition}
        color={atmosphere.sunColor}
        intensity={atmosphere.sunIntensity}
        castShadow={shadowQuality !== 'off'}
        shadow-mapSize={shadowQuality === '2048' ? [2048, 2048] : [1024, 1024]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      <pointLight
        ref={accentRef}
        position={[-12, 16, -10]}
        intensity={atmosphere.accentIntensity}
        color={atmosphere.accentColor}
      />
      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial ref={groundMatRef} color={atmosphere.ground} roughness={0.92} />
      </mesh>
    </>
  );
};

const FACILITY_SLOTS: [number, number][] = [
  [-0.36, -0.32],
  [0.36, -0.32],
  [-0.36, 0.32],
  [0.36, 0.32],
];

/**
 * Procedural 3D buildings representing Facility tiers 1..4 and Complex tier 5.
 * All five shapes stay mounted and rise or sink as the level changes (ISS-108), so selling a
 * facility, the complex swap and losing the station animate too; hidden ones are not drawn.
 */
const StationBuildings: React.FC<{
  level: number;
  /** null once nobody owns the station (the buildings sink in the last owner's colour) */
  ownerColor: string | null;
  buildingGlow: number;
  crownGlow: number;
}> = ({ level, ownerColor, buildingGlow, crownGlow }) => {
  const lastColor = useRef(ownerColor ?? '#64748b');
  if (ownerColor) lastColor.current = ownerColor;
  const color = lastColor.current;
  const owned = ownerColor !== null;
  const facilities = owned && level >= 1 && level <= 4 ? level : 0;
  const complex = owned && level === 5;

  return (
    <>
      <group position={[0, 0.22, 0]}>
        {FACILITY_SLOTS.map(([ox, oz], i) => {
          const h = 0.44 + i * 0.14;
          return (
            <MotionGroup key={i} show={i < facilities} position={[ox, 0, oz]}>
              <mesh position={[0, h / 2, 0]} castShadow>
                <boxGeometry args={[0.28, h, 0.28]} />
                <SmoothStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={buildingGlow}
                  roughness={0.4}
                  metalness={0.2}
                  intensityRate={FADE_RATE.act}
                />
              </mesh>
            </MotionGroup>
          );
        })}
      </group>
      {/* The tower waits for the four facilities to sink, then its crown drops on top */}
      <MotionGroup show={complex} position={[0, 0.25, 0]} inSec={0.55} inDelay={0.2}>
        <mesh position={[0, 0.78, 0]} castShadow>
          <boxGeometry args={[0.74, 1.56, 0.74]} />
          <SmoothStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={buildingGlow * 0.85}
            roughness={0.3}
            metalness={0.35}
            intensityRate={FADE_RATE.act}
          />
        </mesh>
        <MotionGroup show={complex} mode="drop" position={[0, 1.72, 0]} inSec={0.4} inDelay={0.55}>
          <mesh castShadow>
            <cylinderGeometry args={[0.16, 0.36, 0.48, 6]} />
            <SmoothStandardMaterial
              color="#ffd54f"
              emissive="#ffb300"
              emissiveIntensity={crownGlow}
              intensityRate={FADE_RATE.act}
            />
          </mesh>
        </MotionGroup>
      </MotionGroup>
    </>
  );
};

/** Animated 3D train token that travels waypoint-by-waypoint through every intermediate stop */
const TrainToken: React.FC<{
  map: CityMapSpec;
  stationId: string;
  color: string;
  slotOffset: [number, number];
  isActive: boolean;
  suspended: boolean;
  suspendedLabel: string;
  playerNumber: number;
  activeMove: ActiveTrainMove | null;
  playerIndex: number;
  liveTrainPosRef: React.MutableRefObject<THREE.Vector3 | null>;
  headlightGlow: number;
  /** Bankrupt: the train sinks away (ISS-108) and stays hidden */
  retired: boolean;
}> = ({
  map,
  stationId,
  color,
  slotOffset,
  isActive,
  suspended,
  suspendedLabel,
  playerNumber,
  activeMove,
  playerIndex,
  liveTrainPosRef,
  headlightGlow,
  retired,
}) => {
  const motion = useBoardMotion();
  const groupRef = useRef<THREE.Group>(null);
  const retireP = useRef(retired ? 1 : 0);
  // Mount-time value only: a changing `visible` prop would hide the train before it can sink
  const mountedVisible = useRef(!retired).current;
  const destSt = map.stations[stationId];
  const currentPos = useRef(new THREE.Vector3(destSt.x + slotOffset[0], 0.55, destSt.z + slotOffset[1]));

  const animRef = useRef<{
    key: number;
    waypoints: THREE.Vector3[];
    /** Sailing path of each step that is a ferry hop on a river, else null (straight) */
    legs: ([number, number][] | null)[];
    segIndex: number;
    segProgress: number;
    active: boolean;
  }>({
    key: -1,
    waypoints: [],
    legs: [],
    segIndex: 0,
    segProgress: 0,
    active: false,
  });

  // Start waypoint animation whenever activeMove matches this player
  useEffect(() => {
    if (activeMove && activeMove.playerIndex === playerIndex && activeMove.path.length >= 2) {
      if (animRef.current.key !== activeMove.key) {
        const pts = activeMove.path
          .map((id, idx) => {
            const s = map.stations[id];
            if (!s) return null;
            const isLast = idx === activeMove.path.length - 1;
            return new THREE.Vector3(
              s.x + (isLast ? slotOffset[0] : 0),
              0.52,
              s.z + (isLast ? slotOffset[1] : 0)
            );
          })
          .filter((v): v is THREE.Vector3 => v !== null);

        if (pts.length >= 2) {
          const sailing = ferryEdgePaths(map);
          const legs = pts.slice(1).map((to, i) => {
            const path = sailing.get(`${activeMove.path[i]}>${activeMove.path[i + 1]}`);
            if (!path) return null;
            // Start and end exactly where the straight step would (the last stop has a slot offset)
            const from = pts[i];
            return [[from.x, from.z], ...path.slice(1, -1), [to.x, to.z]] as [number, number][];
          });
          animRef.current = {
            key: activeMove.key,
            waypoints: pts,
            legs: pts.length - 1 === legs.length ? legs : [],
            segIndex: 0,
            segProgress: 0,
            active: true,
          };
          currentPos.current.copy(pts[0]);
        }
      }
    }
  }, [activeMove, playerIndex, map.stations, slotOffset]);

  useFrame((clockState, delta) => {
    const g = groupRef.current;
    if (!g) return;

    if (retired || retireP.current > 0) {
      // Sink where it stands and shrink away (or vanish at once without board motion)
      retireP.current = motion ? stepProgress(retireP.current, retired, 0.7, 0.3, delta) : retired ? 1 : 0;
      const k = easeInCubic(retireP.current);
      g.visible = retireP.current < 1;
      g.scale.setScalar(Math.max(0.001, 1 - k));
      g.position.y = 0.62 - 0.6 * k;
      if (retired) return;
    }

    const anim = animRef.current;
    if (anim.active && anim.waypoints.length >= 2) {
      anim.segProgress += delta / STEP_DURATION_SEC;
      while (anim.segProgress >= 1 && anim.segIndex < anim.waypoints.length - 2) {
        anim.segProgress -= 1;
        anim.segIndex += 1;
      }
      if (anim.segIndex >= anim.waypoints.length - 2 && anim.segProgress >= 1) {
        const last = anim.waypoints[anim.waypoints.length - 1];
        currentPos.current.copy(last);
        anim.active = false;
        liveTrainPosRef.current = null;
      } else {
        const from = anim.waypoints[anim.segIndex];
        const to = anim.waypoints[anim.segIndex + 1];
        const t = Math.min(1, anim.segProgress);
        // Smooth ease per segment + slight hop bounce
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const leg = anim.legs[anim.segIndex];
        if (leg) {
          const pose = pointAlong(leg, eased);
          currentPos.current.set(pose.x, from.y + (to.y - from.y) * eased, pose.z);
          g.rotation.y = pose.angle;
        } else {
          currentPos.current.lerpVectors(from, to, eased);
          const dx = to.x - from.x;
          const dz = to.z - from.z;
          if (Math.hypot(dx, dz) > 0.01) {
            g.rotation.y = Math.atan2(dx, dz);
          }
        }
        const hop = Math.sin(t * Math.PI) * 0.24;
        g.position.set(currentPos.current.x, 0.62 + hop, currentPos.current.z);
        liveTrainPosRef.current = currentPos.current.clone();
        return;
      }
    }

    // Idle settling at destination station (upward-only bounce so train never clips into station slab)
    const tx = destSt.x + slotOffset[0];
    const tz = destSt.z + slotOffset[1];
    const speed = Math.min(1, delta * 8);
    currentPos.current.x += (tx - currentPos.current.x) * speed;
    currentPos.current.z += (tz - currentPos.current.z) * speed;
    const bob = isActive ? Math.abs(Math.sin(clockState.clock.elapsedTime * 3.8)) * 0.14 : 0;
    g.position.set(currentPos.current.x, 0.62 + bob, currentPos.current.z);
  });

  return (
    <group
      ref={groupRef}
      position={[destSt.x + slotOffset[0], 0.62, destSt.z + slotOffset[1]]}
      visible={mountedVisible}
    >
      <mesh castShadow>
        <boxGeometry args={[0.44, 0.36, 0.82]} />
        <SmoothStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 0.42 : 0.18}
          roughness={0.3}
          metalness={0.25}
          colorRate={FADE_RATE.turn}
        />
      </mesh>
      <mesh position={[0, 0.21, 0]}>
        <boxGeometry args={[0.34, 0.08, 0.64]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.02, 0.42]}>
        <boxGeometry args={[0.26, 0.1, 0.04]} />
        <SmoothStandardMaterial
          color="#fef08a"
          emissive="#fef08a"
          emissiveIntensity={headlightGlow}
          colorRate={FADE_RATE.act}
        />
      </mesh>
      <FadingRing
        inner={0.56}
        outer={0.72}
        color="#ffffff"
        opacity={isActive ? 0.85 : 0}
        rate={FADE_RATE.turn}
        position={[0, -0.22, 0]}
        grow
      />
      <Html position={[0, 0.92, 0]} center distanceFactor={24} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            background: suspended ? '#ef4444' : color,
            color: '#fff',
            fontSize: '12px',
            fontWeight: 800,
            padding: '2px 7px',
            borderRadius: '999px',
            border: '1.5px solid #fff',
            boxShadow: '0 2px 6px rgba(0,0,0,0.55)',
            whiteSpace: 'nowrap',
            opacity: retired ? 0 : 1,
            transition: motion ? 'background-color 0.4s ease, opacity 0.5s ease' : 'background-color 0.4s ease',
          }}
        >
          {suspended ? `P${playerNumber} ${suspendedLabel}` : `P${playerNumber}`}
        </div>
      </Html>
    </group>
  );
};

export const MetroScene: React.FC<MetroSceneProps> = ({
  map,
  state,
  cameraMode,
  focusTarget,
  focusTrigger,
  activeMove,
  selectedStationId,
  highlightStationIds,
  onSelectStation,
  isMobile = false,
  frameApiRef,
  boardPings = NO_PINGS,
  tutorialStationId = null,
}) => {
  const liveTrainPosRef = useRef<THREE.Vector3 | null>(null);
  const pingElsRef = useRef<Map<number, HTMLElement>>(new Map());

  const zoneColorById = useMemo(() => {
    const m: Record<string, string> = {};
    for (const z of map.zones) m[z.id] = z.color;
    return m;
  }, [map.zones]);

  const selectedDeed = selectedStationId ? map.stations[selectedStationId]?.deed : undefined;
  const selectedZoneId = selectedDeed?.kind === 'street' && selectedDeed.groupId ? selectedDeed.groupId : null;

  const { t, locale, stationName, money } = useI18n();
  const cellStations = useMemo(
    () => Object.values(map.stations).filter((s) => s.isCell),
    [map.stations]
  );
  const dotStations = useMemo(
    () => Object.values(map.stations).filter((s) => !s.isCell),
    [map.stations]
  );
  // Track geometry per colour run, stable across renders so the 3D meshes are built once per map
  const trackRuns = useMemo(
    () =>
      map.lines.flatMap((line) =>
        lineRuns(line).map((run) => ({
          key: run.key,
          color: run.color,
          mode: run.mode,
          isLoop: line.isLoop,
          // Ferry hops follow the river instead of cutting across land (render-only)
          points: routedRunPoints(map, run.stations),
        }))
      ),
    [map]
  );

  const playersByStation = useMemo(() => {
    const grouped: Record<string, number[]> = {};
    for (const p of state.players) {
      if (p.bankrupt || !p.stationId) continue;
      if (!grouped[p.stationId]) grouped[p.stationId] = [];
      grouped[p.stationId].push(p.index);
    }
    return grouped;
  }, [state.players]);

  const lastPathSet = useMemo(() => new Set(state.lastMovePath), [state.lastMovePath]);

  const [gfxPrefs, setGfxPrefs] = useState(() => graphicsStore.getPrefs());
  const [liveFps, setLiveFps] = useState<number | null>(null);
  const [lowFpsCount, setLowFpsCount] = useState(0);
  const [lowFpsDismissed, setLowFpsDismissed] = useState(false);

  useEffect(() => graphicsStore.subscribe(setGfxPrefs), []);

  const deviceProfile = useMemo(() => detectDeviceGraphicsProfile(), []);
  const gfx = useMemo(
    () =>
      resolveGraphicsSettings(
        gfxPrefs,
        deviceProfile.recommended,
        isMobile || deviceProfile.isMobile
      ),
    [gfxPrefs, deviceProfile.recommended, deviceProfile.isMobile, isMobile]
  );
  const demandTier = useMemo(() => estimateDemandTier(gfx), [gfx]);

  const handleFpsSample = (fps: number) => {
    setLiveFps(fps);
    setLowFpsCount((prev) => (fps > 0 && fps < 18 ? prev + 1 : 0));
  };

  const showLowFpsBanner =
    !lowFpsDismissed &&
    demandTier !== 'low' &&
    (lowFpsCount >= 3 || deviceProfile.softwareRenderer);

  // Keep the banner above the bottom HUD: on phones the drawer tabs and action dock sit over the
  // canvas and grow with the turn, so a fixed offset ends up under them (ISS-112)
  const lowFpsBannerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showLowFpsBanner) return;
    const place = () => {
      const el = lowFpsBannerRef.current;
      const host = el?.offsetParent;
      if (!el || !(host instanceof HTMLElement)) return;
      const insets = elementHudInsets(host);
      el.style.bottom = `${Math.round(Math.max(LOW_FPS_BANNER_BOTTOM, (insets?.bottom ?? 0) + 10))}px`;
    };
    place();
    const id = window.setInterval(place, 500);
    return () => window.clearInterval(id);
  }, [showLowFpsBanner]);

  const sceneAct = gfx.lightingMode === 'flow' ? pickSceneAct(state) : gfx.lightingMode;
  const atmosphere = useMemo(() => getSceneAtmosphere(sceneAct, map.id), [sceneAct, map.id]);

  // P-020 city life: ghost trains and ridership glow on maps with service data
  const service = useCityService(map.id);
  const cityLifeOn = gfx.cityLife && service !== null;
  const [nowTick, setNowTick] = useState(0);
  useEffect(() => {
    if (!cityLifeOn || gfx.cityClock !== 'now') return;
    const id = window.setInterval(() => setNowTick((n) => n + 1), 30_000);
    return () => window.clearInterval(id);
  }, [cityLifeOn, gfx.cityClock]);
  const gameHour = gfx.lightingMode === 'flow' ? gameClockHour(state) : ACT_CLOCK[gfx.lightingMode];
  const cityClock: CityClock = useMemo(() => {
    if (service && gfx.cityClock === 'now') return localServiceClock(service.timeZone, new Date(), service.weekendDays);
    return { hour: gameHour, day: 'weekday' };
    // nowTick re-reads the local clock every 30 s
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service, gfx.cityClock, gameHour, nowTick]);
  // ISS-108: board animations follow the graphics setting and the OS reduced-motion preference
  const reducedMotion = usePrefersReducedMotion();
  const boardMotion = gfx.boardMotion && !reducedMotion;
  // ISS-109: path dots light one by one as the train passes; label flashes reset silently on a new game or language
  const moveKey = activeMove?.key ?? null;
  const pathDelays = useMemo(
    () => (boardMotion && activeMove ? pathLightDelays(activeMove.path, STEP_DURATION_SEC) : null),
    [boardMotion, activeMove]
  );
  const flashResetKey = `${state.seed}|${locale}`;
  const trainGlow = sceneAct === 'C' ? 1.35 : sceneAct === 'B' ? 1.05 : 0.9;
  const stationGlow = sceneAct === 'C' ? 0.95 : sceneAct === 'B' ? 0.55 : 0.3;
  const showExtraLabels = gfx.extraLabels;
  // Station name plates and dot labels scale with the player's label-size preference (ISS-101)
  const labelScale = LABEL_SIZE_SCALE[gfx.labelSize];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Canvas
        shadows={gfx.shadowQuality !== 'off'}
        dpr={[1, gfx.dprCap]}
        camera={{ position: [0.5, isMobile ? 42 : 44, isMobile ? 30 : 30], fov: isMobile ? 48 : 44, near: 0.5, far: 240 }}
        style={{ width: '100%', height: '100%', background: atmosphere.bg, touchAction: 'none' }}
      >
        <BoardMotionContext.Provider value={boardMotion}>
        <FpsMeter onSample={handleFpsSample} />
        <AtmosphereRig atmosphere={atmosphere} shadowQuality={gfx.shadowQuality} />

      <CameraRig
        cameraMode={cameraMode}
        focusTarget={focusTarget}
        focusTrigger={focusTrigger}
        liveTrainPosRef={liveTrainPosRef}
        frameApiRef={frameApiRef}
        framingEnabled={gfx.eventCamera && !reducedMotion}
      />
      <EdgePingTracker pings={boardPings} map={map} elsRef={pingElsRef} />

      {/* Grid */}
      <gridHelper args={[68, 34, '#1e293b', '#162033']} position={[0, -0.02, 0]} />

      {/* Coastal Water Bodies & Reclaimed Islands (e.g. Tokyo Bay, Odaiba, Toyosu) */}
      {map.waterBodies?.map((wb) => (
        <WaterBodyMesh key={wb.id} polygon={wb.polygon} />
      ))}
      {map.islands?.map((isl) => (
        <ReclaimedIslandMesh key={isl.id} polygon={isl.polygon} />
      ))}

      {/* Waterways (Han River / Sumida River) */}
      {map.waterways.map((w) => (
        <RiverMesh key={w.id} points={w.points} width={w.width} closed={w.closed} />
      ))}

      {/* Decorative 3D City Landmarks (P-013) */}
      {gfx.landmarks && (
        <CityLandmarks
          mapId={map.id}
          locale={locale}
          isMobile={!showExtraLabels}
          nightGlow={atmosphere.buildingGlow}
          crownGlow={atmosphere.crownGlow}
        />
      )}

      {/* Subway Lines */}
      {trackRuns.map((run) => (
        <TransitRunMesh
          key={run.key}
          points={run.points}
          color={run.color}
          mode={run.mode}
          isLoop={run.isLoop}
          structures={gfx.landmarks}
        />
      ))}

      {cityLifeOn && service && (
        <>
          <StationGlow map={map} data={service} clock={cityClock} strength={stationGlow} still={reducedMotion} />
          {/* ISS-117: a ghost train that cannot move reads as a stuck game, so reduced motion leaves them out */}
          {!reducedMotion && (
            <ServiceTrains
              map={map}
              data={service}
              clock={cityClock}
              dimmed={activeMove !== null}
              glow={trainGlow}
            />
          )}
        </>
      )}

      {/* Omitted Intermediate Station Dots + Subtle Labels */}
      {dotStations.map((st) => {
        const onPath = lastPathSet.has(st.id);
        const lightDelay = onPath ? pathDelays?.get(st.id) ?? 0 : 0;
        const animateLabel = onPath && boardMotion;
        return (
          <group key={st.id} position={[st.x, 0.16, st.z]}>
            <PathDot lit={onPath} delay={lightDelay} moveKey={moveKey} />
            {showExtraLabels && (
              <Html
                position={[0, 0.16, 0.36]}
                center
                distanceFactor={24 * labelScale}
                zIndexRange={[3, 0]}
                style={{ pointerEvents: 'none' }}
              >
                <div
                  // Re-keyed per move so the light-up replays when a new move passes the same dot
                  key={animateLabel ? `lit-${moveKey}` : 'dot'}
                  className={animateLabel ? 'mm-dot-label-lit' : undefined}
                  style={{
                    animationDelay: animateLabel ? `${lightDelay}s` : undefined,
                    color: onPath ? 'rgba(254, 240, 138, 0.92)' : 'rgba(148, 163, 184, 0.58)',
                    fontSize: '9px',
                    fontWeight: onPath ? 700 : 500,
                    whiteSpace: 'nowrap',
                    textShadow: '0 1px 3px rgba(2, 6, 23, 0.95)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stationName(map, st.id)}
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* 43 Playable Station Platforms */}
      {cellStations.map((st) => {
        const cell = state.cells[st.id];
        const owner =
          cell?.ownerIndex !== null && cell?.ownerIndex !== undefined
            ? state.players[cell.ownerIndex]
            : null;
        const deed = st.deed!;
        const zoneColor =
          deed.kind === 'street' && deed.groupId
            ? zoneColorById[deed.groupId]
            : deed.kind === 'hub'
            ? '#f59e0b'
            : '#06b6d4';

        const isSelected = selectedStationId === st.id;
        const isHighlighted = highlightStationIds.has(st.id);
        // Same-zone stations of the selected station get a ring in the zone colour
        const inSelectedZone =
          !isSelected &&
          selectedZoneId !== null &&
          deed.kind === 'street' &&
          deed.groupId === selectedZoneId;
        const price = getCurrentPrice(state, map, st.id);
        const factor = getMarketFactor(state, st.id);
        const trend: 'up' | 'down' | null = factor >= 1.05 ? 'up' : factor <= 0.95 ? 'down' : null;
        const priceText = money(price, map);

        return (
          <group
            key={st.id}
            position={[st.x, 0, st.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStation(st.id);
            }}
          >
            {tutorialStationId === st.id && (
              // A fixed-size, tappable spot over the station so the tutorial can spotlight it
              <Html position={[0, 0.2, 0]} center zIndexRange={[4, 0]}>
                <div
                  className="tutorial-board-anchor"
                  data-tutorial-id={`map-station-${st.id}`}
                  // OrbitControls captures the pointer on the canvas container at pointerdown,
                  // which would retarget the click away from this spot
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onSelectStation(st.id)}
                />
              </Html>
            )}
            <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.38, 0.22, 1.08]} />
              <SmoothStandardMaterial
                color={
                  cell?.mortgaged
                    ? '#475569'
                    : owner
                    ? owner.color
                    : isHighlighted
                    ? '#f97316'
                    : '#1e293b'
                }
                emissive={isHighlighted ? '#ea580c' : isSelected ? '#38bdf8' : '#000000'}
                emissiveIntensity={isHighlighted ? 0.45 : isSelected ? 0.35 : 0}
                roughness={0.45}
                metalness={0.2}
                colorRate={FADE_RATE.owner}
                intensityRate={FADE_RATE.focus}
              />
            </mesh>

            <mesh position={[0, 0.24, -0.44]}>
              <boxGeometry args={[1.38, 0.05, 0.2]} />
              <meshStandardMaterial color={zoneColor} roughness={0.3} />
            </mesh>

            <FadingRing
              inner={0.92}
              outer={1.14}
              color={isHighlighted ? '#fb923c' : '#38bdf8'}
              opacity={isSelected || isHighlighted ? 0.9 : 0}
              rate={FADE_RATE.focus}
              position={[0, 0.05, 0]}
              grow
            />
            <FadingRing
              inner={0.94}
              outer={1.1}
              color={zoneColor}
              opacity={!isHighlighted && inSelectedZone ? 0.85 : 0}
              rate={FADE_RATE.focus}
              position={[0, 0.05, 0]}
              grow
            />
            {/* ISS-108: a ring in the new owner's colour spreads out when the station changes hands */}
            <PulseRing
              trigger={cell?.ownerIndex ?? null}
              color={owner?.color ?? '#ffffff'}
              inner={0.86}
              outer={1.06}
              position={[0, 0.06, 0]}
            />

            <StationBuildings
              level={cell?.level ?? 0}
              ownerColor={owner ? owner.color : null}
              buildingGlow={atmosphere.buildingGlow}
              crownGlow={atmosphere.crownGlow}
            />

            <Html
              position={[0, 0.32, 0.74]}
              center
              distanceFactor={26 * labelScale}
              zIndexRange={[4, 0]}
              style={{ pointerEvents: 'none' }}
            >
              <div
                style={{
                  background: isHighlighted
                    ? 'rgba(234, 88, 12, 0.94)'
                    : isSelected
                    ? 'rgba(14, 116, 144, 0.96)'
                    : 'rgba(15, 23, 42, 0.9)',
                  color: '#f8fafc',
                  // Top edge always carries the zone colour, so owned stations still show their zone
                  borderStyle: 'solid',
                  borderWidth: '3.5px 1.5px 1.5px',
                  borderColor: `${zoneColor} ${owner ? owner.color : zoneColor} ${owner ? owner.color : zoneColor}`,
                  borderRadius: '6px',
                  padding: '2px 7px',
                  fontSize: '11px',
                  lineHeight: 1.25,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.55)',
                  // ISS-107: owner colour and highlight/selection ease like the platform below
                  transition: 'background-color 0.2s ease, border-color 0.5s ease',
                }}
              >
                <div style={{ fontWeight: 700 }}>{stationName(map, st.id)}</div>
                <div style={{ fontSize: '10px', color: '#cbd5e1' }}>
                  <PriceFlash
                    signal={{ mortgaged: !!cell?.mortgaged, price, trend, text: priceText }}
                    resetKey={flashResetKey}
                    enabled={boardMotion}
                  >
                    {cell?.mortgaged ? t('trade.mortTag') : priceText}
                    {trend && (
                      <UiIcon
                        name={trend === 'up' ? 'trendUp' : 'trendDown'}
                        pos="trail"
                        size="1.2em"
                        strokeWidth={2.75}
                        color={trend === 'up' ? '#f87171' : '#60a5fa'}
                      />
                    )}
                  </PriceFlash>
                </div>
              </div>
            </Html>
          </group>
        );
      })}

      {/* 3D Trains */}
      {state.players.map((p) => {
        // A bankrupt player's train stays mounted so it can sink away (ISS-108)
        if (!p.stationId) return null;
        if (!map.stations[p.stationId]) return null;
        const peers = playersByStation[p.stationId] ?? [p.index];
        const posInPeers = Math.max(0, peers.indexOf(p.index));
        const angle = (posInPeers / Math.max(1, peers.length)) * Math.PI * 2;
        const radius = peers.length > 1 ? 0.45 : 0;
        const offset: [number, number] = [Math.cos(angle) * radius, Math.sin(angle) * radius];

        return (
          <TrainToken
            key={p.id}
            map={map}
            stationId={p.stationId}
            color={p.color}
            slotOffset={offset}
            isActive={state.activePlayerIndex === p.index && state.phase !== 'CHOOSE_HQ'}
            suspended={p.suspended}
            suspendedLabel={t('hud.suspended')}
            playerNumber={p.index + 1}
            activeMove={activeMove}
            playerIndex={p.index}
            liveTrainPosRef={liveTrainPosRef}
            headlightGlow={atmosphere.headlightGlow}
            retired={p.bankrupt}
          />
        );
      })}
      </BoardMotionContext.Provider>
      </Canvas>
      {boardPings.length > 0 && (
        <div className="edge-pings">
          {boardPings.map((p) => (
            <button
              key={p.key}
              type="button"
              ref={(el) => {
                if (el) pingElsRef.current.set(p.key, el);
                else pingElsRef.current.delete(p.key);
              }}
              className={`edge-ping edge-ping--${p.kind}`}
              data-show="false"
              style={{ '--ping-color': p.color } as React.CSSProperties}
              aria-label={t('scene.eventPing', { station: stationName(map, p.stationId) })}
              title={t('scene.eventPing', { station: stationName(map, p.stationId) })}
              onClick={() => onSelectStation(p.stationId)}
            >
              <span className="edge-ping-arrow" aria-hidden="true" />
              <UiIcon name={PING_ICON[p.kind]} pos="solo" />
            </button>
          ))}
        </div>
      )}
      {cityLifeOn && (
        <div
          className={`city-clock-pill ${gfx.showFps && liveFps !== null ? 'city-clock-pill-raised' : ''}`.trim()}
          title={t(gfx.cityClock === 'now' ? 'cityLife.clockNowHint' : 'cityLife.clockGameHint')}
        >
          <UiIcon name="clock" />
          <span>{formatClock(cityClock.hour)}</span>
        </div>
      )}
      {gfx.showFps && liveFps !== null && (
        <div className="gfx-fps-pill" aria-live="off">
          {liveFps} FPS · {gfx.shadowQuality === 'off' ? 'NoSh' : gfx.shadowQuality} · {gfx.dprCap}×
        </div>
      )}
      {showLowFpsBanner && (
        <div ref={lowFpsBannerRef} className="gfx-low-fps-banner" role="status">
          <UiIcon name="warning" />
          <span>{t('graphics.lowFpsBanner')}</span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              graphicsStore.setPreset('low');
              setLowFpsDismissed(true);
            }}
          >
            {t('graphics.switchToLow')}
          </button>
          <button
            type="button"
            className="btn"
            aria-label={t('common.close')}
            onClick={() => setLowFpsDismissed(true)}
          >
            <UiIcon name="close" pos="solo" />
          </button>
        </div>
      )}
    </div>
  );
};
