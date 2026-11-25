import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export interface GlobeCityPin {
  id: string;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
  available: boolean;
}

const GLOBE_RADIUS = 1.65;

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
 * Stylized low-poly continent outlines (lat, lng pairs) so the 3D globe
 * clearly shows Eurasia, East Asia, Europe, Africa, Americas, and Oceania
 * without loading any external texture assets.
 */
const CONTINENT_POLYLINES: [number, number][][] = [
  // Europe & Eurasia (West -> East)
  [
    [36, -9], [43, -9], [48, -4], [51, 2], [54, 9], [59, 10], [64, 11], [70, 20],
    [68, 40], [72, 70], [73, 105], [70, 140], [66, 170], [60, 163], [53, 141],
    [43, 132], [38, 128], [35, 129], [35, 126], [39, 125], [40, 120], [31, 121],
    [22, 114], [20, 106], [10, 106], [14, 100], [22, 90], [8, 77], [23, 69],
    [26, 56], [30, 48], [37, 36], [41, 29], [38, 23], [44, 13], [43, 5], [36, -5], [36, -9],
  ],
  // Japan
  [
    [44, 144], [41, 141], [36, 140], [34, 135], [32, 130], [35, 133], [39, 140], [44, 144],
  ],
  // UK & Ireland
  [
    [58, -5], [55, -2], [51, 1], [50, -5], [54, -6], [58, -5],
  ],
  // Africa
  [
    [35, -6], [37, 10], [32, 20], [31, 32], [20, 38], [11, 51], [0, 42], [-15, 40],
    [-34, 20], [-28, 15], [-5, 12], [5, 2], [6, -10], [15, -17], [28, -13], [35, -6],
  ],
  // North America
  [
    [70, -160], [60, -165], [55, -132], [48, -124], [34, -120], [23, -106], [15, -92],
    [10, -83], [21, -87], [29, -90], [25, -80], [35, -75], [44, -66], [52, -56],
    [62, -65], [70, -95], [70, -160],
  ],
  // South America
  [
    [10, -75], [10, -62], [0, -50], [-8, -35], [-23, -43], [-35, -55], [-54, -68],
    [-40, -73], [-18, -71], [-5, -81], [10, -75],
  ],
  // Australia
  [
    [-12, 131], [-12, 142], [-25, 153], [-38, 147], [-35, 135], [-34, 115], [-21, 114], [-12, 131],
  ],
];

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

  const pos = useMemo(() => latLngToVec3(city.lat, city.lng, GLOBE_RADIUS * 1.02), [city.lat, city.lng]);
  const pinColor = isSelected ? '#38bdf8' : city.available ? '#22c55e' : '#94a3b8';

  // Short city label on the 3D globe to prevent close neighbors (Seoul/Tokyo) from overlapping
  const shortLabel = city.name.split(' ')[0];
  const labelOffsetY = city.id === 'tokyo' ? -0.17 : 0.16;

  useFrame((state) => {
    if (pulseRef.current) {
      const s = 1 + 0.32 * Math.sin(state.clock.elapsedTime * 3.2);
      pulseRef.current.scale.set(s, s, s);
    }
    if (markerRef.current && labelRef.current) {
      markerRef.current.getWorldPosition(worldPos);
      // Camera sits on +Z axis; hide labels on the far hemisphere of the globe
      const visible = worldPos.z > 0.2;
      labelRef.current.style.opacity = visible ? (city.available || isSelected ? '1' : '0.78') : '0';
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
        <sphereGeometry args={[isSelected ? 0.08 : 0.058, 16, 16]} />
        <meshStandardMaterial
          color={pinColor}
          emissive={pinColor}
          emissiveIntensity={isSelected ? 1.1 : 0.45}
        />
      </mesh>
      {isSelected && (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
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
  const groupRef = useRef<THREE.Group>(null);
  const draggingRef = useRef(false);

  const selectedCity = cities.find((c) => c.id === selectedId) ?? cities[0];

  // Target Y/X rotation so selected city sits cleanly near the center of the globe
  const targetRot = useMemo(() => {
    const theta = (selectedCity.lng + 180) * (Math.PI / 180);
    const rotY = Math.PI / 2 - theta;
    const rotX = selectedCity.lat * (Math.PI / 180) * 0.88;
    return { x: rotX, y: rotY };
  }, [selectedCity.lat, selectedCity.lng]);

  // Build continent line objects once (avoids JSX <line> SVG type conflict)
  const continentLines = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.72 });
    return CONTINENT_POLYLINES.map((poly) => {
      const pts = poly.map(([lat, lng]) => latLngToVec3(lat, lng, GLOBE_RADIUS * 1.008));
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      return new THREE.Line(geom, mat);
    });
  }, []);

  // Build lat/lng graticule grid line objects once
  const graticuleLines = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({ color: '#1e3a5f', transparent: true, opacity: 0.45 });
    const objs: THREE.Line[] = [];
    for (const lat of [-60, -30, 0, 30, 60]) {
      const pts: THREE.Vector3[] = [];
      for (let lng = -180; lng <= 180; lng += 10) {
        pts.push(latLngToVec3(lat, lng, GLOBE_RADIUS * 1.003));
      }
      objs.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }
    for (let lng = -180; lng < 180; lng += 30) {
      const pts: THREE.Vector3[] = [];
      for (let lat = -80; lat <= 80; lat += 10) {
        pts.push(latLngToVec3(lat, lng, GLOBE_RADIUS * 1.003));
      }
      objs.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }
    return objs;
  }, []);

  useFrame((_state, delta) => {
    if (groupRef.current && !draggingRef.current) {
      // Smoothly interpolate toward selected city's longitude/latitude
      const curY = groupRef.current.rotation.y;
      let diffY = targetRot.y - curY;
      while (diffY > Math.PI) diffY -= Math.PI * 2;
      while (diffY < -Math.PI) diffY += Math.PI * 2;
      groupRef.current.rotation.y += diffY * Math.min(1, delta * 3.8);
      groupRef.current.rotation.x += (targetRot.x - groupRef.current.rotation.x) * Math.min(1, delta * 3.8);
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 6]} intensity={1.15} color="#e0f2fe" />
      <pointLight position={[-4, -3, -4]} intensity={0.45} color="#38bdf8" />

      <group ref={groupRef} rotation={[targetRot.x, targetRot.y, 0]}>
        {/* Ocean core sphere */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 44, 44]} />
          <meshStandardMaterial
            color="#0d213d"
            roughness={0.78}
            metalness={0.18}
            emissive="#07152a"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Subtle atmospheric halo */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 1.045, 36, 36]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.09}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Lat/Lng graticule */}
        {graticuleLines.map((obj, i) => (
          <primitive key={`grat-${i}`} object={obj} />
        ))}

        {/* Stylized Continent Outlines */}
        {continentLines.map((obj, i) => (
          <primitive key={`cont-${i}`} object={obj} />
        ))}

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
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        onStart={() => {
          draggingRef.current = true;
        }}
        onEnd={() => {
          draggingRef.current = false;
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
  return (
    <div className={`globe-canvas-wrap ${compact ? 'compact' : ''}`}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, compact ? 4.85 : 4.55], fov: 42 }}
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
