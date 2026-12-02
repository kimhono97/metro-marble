import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import land110m from 'world-atlas/land-110m.json';

export interface GlobeCityPin {
  id: string;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
  available: boolean;
}

const GLOBE_RADIUS = 1.75;
// Pins whose label sits below the pin, so it does not cover a close neighbour's label
// (Tokyo vs Seoul/Beijing, Casablanca vs Madrid, Singapore vs Kuala Lumpur).
const LABEL_BELOW_PIN = new Set(['tokyo', 'casablanca', 'singapore']);

/** Convert geographic (lat, lng) in degrees to 3D point on sphere of radius R */
function latLngToVec3(lat: number, lng: number, radius = GLOBE_RADIUS): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

/**
 * Render Natural Earth 110m world land polygons onto a 2048x1024 equirectangular canvas
 * so oceans, detailed continents/islands (Korea, Japan, UK, Taiwan, etc.), and glowing coastlines
 * are cleanly differentiated with zero external image requests.
 */
function paintEarth(canvas: HTMLCanvasElement) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#071428');
  oceanGrad.addColorStop(0.25, '#0b203e');
  oceanGrad.addColorStop(0.5, '#0e2a4f');
  oceanGrad.addColorStop(0.75, '#0b203e');
  oceanGrad.addColorStop(1, '#071428');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Draw real Natural Earth 110m landmasses (filled land + crisp coastline, no graticule rings)
  const topology = land110m as unknown as Topology<{ land: GeometryCollection }>;
  const geo = feature(topology, topology.objects.land);

  const drawRing = (ring: number[][]) => {
    if (ring.length < 2) return;
    let prevLng = ring[0][0];
    for (let i = 0; i < ring.length; i++) {
      const [lng, lat] = ring[i];
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      // Avoid horizontal artifact lines across the antimeridian (±180° jump)
      if (i === 0 || Math.abs(lng - prevLng) > 180) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      prevLng = lng;
    }
    ctx.closePath();
  };

  ctx.fillStyle = '#1e466a';
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';

  const features = 'features' in geo ? geo.features : [geo];
  for (const feat of features) {
    const geom = feat.geometry;
    if (!geom) continue;
    if (geom.type === 'Polygon') {
      ctx.beginPath();
      for (const ring of geom.coordinates) drawRing(ring);
      ctx.fill();
      ctx.stroke();
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        ctx.beginPath();
        for (const ring of poly) drawRing(ring);
        ctx.fill();
        ctx.stroke();
      }
    }
  }
}

function buildEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  paintEarth(canvas);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const GlobeCityMarker: React.FC<{
  city: GlobeCityPin;
  isSelected: boolean;
  compact?: boolean;
  onSelect: (city: GlobeCityPin) => void;
}> = ({ city, isSelected, compact, onSelect }) => {
  const markerRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const labelRef = useRef<HTMLButtonElement>(null);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const pinDir = useMemo(() => new THREE.Vector3(), []);
  const camDir = useMemo(() => new THREE.Vector3(), []);

  const pos = useMemo(() => latLngToVec3(city.lat, city.lng, GLOBE_RADIUS * 1.018), [city.lat, city.lng]);
  const pinColor = isSelected ? '#38bdf8' : city.available ? '#22c55e' : '#94a3b8';

  // Short names stay whole ("São Paulo", "New York"); long ones keep their first word
  const shortLabel = city.name.length <= 12 ? city.name : city.name.split(' ')[0];
  const labelOffsetY = LABEL_BELOW_PIN.has(city.id) ? -0.17 : 0.16;

  useFrame((state) => {
    if (pulseRef.current) {
      const s = 1 + 0.34 * Math.sin(state.clock.elapsedTime * 3.2);
      pulseRef.current.scale.set(s, s, s);
    }
    if (markerRef.current && labelRef.current) {
      markerRef.current.getWorldPosition(worldPos);
      pinDir.copy(worldPos).normalize();
      camDir.copy(state.camera.position).normalize();
      // Only show pins clearly on the camera-facing hemisphere regardless of orbit angle
      const visible = pinDir.dot(camDir) > 0.48;
      labelRef.current.style.opacity = visible ? (city.available || isSelected ? '1' : '0.82') : '0';
      labelRef.current.style.pointerEvents = visible ? 'auto' : 'none';
    }
  });

  return (
    <group ref={markerRef} position={pos}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(city);
        }}
      >
        <sphereGeometry args={[isSelected ? 0.054 : 0.039, 16, 16]} />
        <meshStandardMaterial
          color={pinColor}
          emissive={pinColor}
          emissiveIntensity={isSelected ? 1.15 : 0.5}
        />
      </mesh>
      {isSelected && (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.082, 16, 16]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} />
        </mesh>
      )}
      <Html position={[0, labelOffsetY, 0]} center zIndexRange={[4, 0]}>
        <button
          ref={labelRef}
          type="button"
          onClick={() => onSelect(city)}
          className={`globe-pin-label ${isSelected ? 'selected' : ''} ${
            city.available ? 'available' : 'soon'
          } ${compact ? 'compact' : ''}`}
        >
          <span className="globe-pin-dot" style={{ background: pinColor }} />
          {shortLabel}
        </button>
      </Html>
    </group>
  );
};

const GlobeScene: React.FC<{
  cities: GlobeCityPin[];
  selectedId: string;
  onSelect: (city: GlobeCityPin) => void;
  compact?: boolean;
}> = ({ cities, selectedId, onSelect, compact }) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, gl } = useThree();
  const isFocusingRef = useRef(true);
  const initializedRef = useRef(false);
  const targetDirRef = useRef(new THREE.Vector3(0, 0, 1));
  const curDirTmp = useMemo(() => new THREE.Vector3(), []);

  const selectedCity = cities.find((c) => c.id === selectedId) ?? cities[0];

  const earthTexture = useMemo(() => buildEarthTexture(), []);
  useEffect(() => {
    return () => {
      earthTexture.dispose();
    };
  }, [earthTexture]);

  // Mobile browsers can drop the 2D canvas behind the texture while the screen is off; when the
  // WebGL context is restored the texture is re-uploaded from that blank canvas and the globe turns
  // black (ISS-085). Repaint it whenever either context comes back or the page becomes visible.
  useEffect(() => {
    const source = earthTexture.image as HTMLCanvasElement;
    const repaint = () => {
      paintEarth(source);
      earthTexture.needsUpdate = true;
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') repaint();
    };
    gl.domElement.addEventListener('webglcontextrestored', repaint);
    source.addEventListener('contextrestored', repaint);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      gl.domElement.removeEventListener('webglcontextrestored', repaint);
      source.removeEventListener('contextrestored', repaint);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [gl, earthTexture]);

  // Point camera directly at the selected city along its surface normal (works from any orbit angle)
  useEffect(() => {
    const dir = latLngToVec3(selectedCity.lat, selectedCity.lng, 1).normalize();
    targetDirRef.current.copy(dir);
    if (!initializedRef.current) {
      initializedRef.current = true;
      const initDist = compact ? 3.9 : 3.7;
      camera.position.copy(dir).multiplyScalar(initDist);
      camera.lookAt(0, 0, 0);
      controlsRef.current?.update();
      isFocusingRef.current = false;
    } else {
      isFocusingRef.current = true;
    }
  }, [selectedCity.id, selectedCity.lat, selectedCity.lng, camera, compact]);

  useFrame((_state, delta) => {
    if (!isFocusingRef.current) return;
    const dist = Math.max(2.55, Math.min(5.2, camera.position.length() || (compact ? 3.9 : 3.7)));
    curDirTmp.copy(camera.position).normalize();
    const angle = curDirTmp.angleTo(targetDirRef.current);
    if (angle < 0.008) {
      camera.position.copy(targetDirRef.current).multiplyScalar(dist);
      controlsRef.current?.update();
      isFocusingRef.current = false;
      return;
    }
    // Smooth spherical-arc interpolation around the globe (never cuts through the sphere)
    const t = Math.min(1, delta * 5.5);
    curDirTmp.lerp(targetDirRef.current, t);
    if (curDirTmp.lengthSq() < 1e-4) curDirTmp.set(0, 1, 0);
    curDirTmp.normalize();
    camera.position.copy(curDirTmp).multiplyScalar(dist);
    controlsRef.current?.update();
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 5, 6]} intensity={0.95} color="#f0f9ff" />
      <pointLight position={[-4, -3, -4]} intensity={0.35} color="#38bdf8" />

      <group>
        {/* Textured Earth Sphere (Ocean + Filled Natural Earth Continents/Islands + Coastlines) */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 56, 56]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.72}
            metalness={0.1}
          />
        </mesh>

        {/* Subtle atmospheric rim glow */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 1.038, 40, 40]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.1}
            side={THREE.BackSide}
          />
        </mesh>

        {/* City Pins */}
        {cities.map((city) => (
          <GlobeCityMarker
            key={city.id}
            city={city}
            isSelected={city.id === selectedId}
            compact={compact}
            onSelect={onSelect}
          />
        ))}
      </group>

      <OrbitControls
        ref={controlsRef}
        enableZoom
        minDistance={2.55}
        maxDistance={5.2}
        enablePan={false}
        rotateSpeed={0.55}
        zoomSpeed={0.65}
        onStart={() => {
          isFocusingRef.current = false;
        }}
      />
    </>
  );
};

interface CityGlobePickerProps {
  cities: GlobeCityPin[];
  selectedId: string;
  onSelect: (city: GlobeCityPin) => void;
  compact?: boolean;
}

export const CityGlobePicker: React.FC<CityGlobePickerProps> = ({
  cities,
  selectedId,
  onSelect,
  compact = false,
}) => {
  // If the browser never restores a lost WebGL context, start the globe on a fresh canvas.
  const [canvasKey, setCanvasKey] = useState(0);
  const contextLost = useRef(false);
  useEffect(() => {
    let timer: number | undefined;
    const onVisibility = () => {
      window.clearTimeout(timer);
      if (document.visibilityState !== 'visible') return;
      timer = window.setTimeout(() => {
        if (contextLost.current) setCanvasKey((k) => k + 1);
      }, 1500);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className={`globe-canvas-wrap ${compact ? 'compact' : ''}`}>
      <Canvas
        key={canvasKey}
        onCreated={({ gl }) => {
          contextLost.current = false;
          gl.domElement.addEventListener('webglcontextlost', () => {
            contextLost.current = true;
          });
          gl.domElement.addEventListener('webglcontextrestored', () => {
            contextLost.current = false;
          });
        }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, compact ? 3.85 : 3.6], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <GlobeScene
          cities={cities}
          selectedId={selectedId}
          onSelect={onSelect}
          compact={compact}
        />
      </Canvas>
    </div>
  );
};
