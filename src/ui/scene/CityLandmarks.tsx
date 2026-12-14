/**
 * Decorative low-poly 3D city landmarks (P-013).
 * Placed near each landmark's real geographic position on open ground clear of station cells.
 * Purely procedural Three.js primitives (0 external models, 0 core gameplay impact), with subtle
 * night-time illumination synced to P-012's three-act atmosphere.
 */
import React from 'react';
import { Html } from '@react-three/drei';
import { DoubleSide, QuadraticBezierCurve3, Vector2, Vector3 } from 'three';
import type { LocaleCode } from '../../core/types';
import { FADE_RATE, useEasedNumber } from './smoothing';

export type LandmarkKind =
  | 'namsan_tower'
  | 'lotte_tower'
  | 'gwanghwamun'
  | 'kokyo'
  | 'tokyo_tower'
  | 'skytree'
  | 'forbidden_city'
  | 'temple_of_heaven'
  | 'st_basils'
  | 'msu_tower'
  | 'marina_bay_sands'
  | 'supertrees'
  | 'big_ben'
  | 'london_eye'
  | 'brandenburg_gate'
  | 'fernsehturm'
  | 'india_gate'
  | 'red_fort'
  | 'palacio_real'
  | 'puerta_de_alcala'
  | 'empire_state'
  | 'brooklyn_bridge'
  | 'angel_independencia'
  | 'torre_latinoamericana'
  | 'wat_arun'
  | 'democracy_monument'
  | 'eiffel_tower'
  | 'sacre_coeur'
  | 'kingdom_centre'
  | 'masmak'
  | 'cairo_tower'
  | 'felucca'
  | 'pyramids'
  | 'iconic_tower'
  | 'hassan_ii_mosque'
  | 'twin_center'
  | 'ponte_estaiada'
  | 'masp'
  | 'harbour_bridge'
  | 'opera_house'
  | 'costanera_center'
  | 'palacio_la_moneda'
  | 'taipei_101'
  | 'presidential_office_building'
  | 'duomo_milano'
  | 'bosco_verticale';

export interface CityLandmarkSpec {
  id: LandmarkKind;
  x: number;
  z: number;
  rotationY?: number;
}

export const CITY_LANDMARKS: Readonly<Record<string, readonly CityLandmarkSpec[]>> = {
  seoul: [
    { id: 'namsan_tower', x: 0.45, z: -4.55 },
    { id: 'lotte_tower', x: 20.4, z: 3.7 },
    { id: 'gwanghwamun', x: -2.0, z: -10.7 },
  ],
  tokyo: [
    { id: 'kokyo', x: -0.63, z: -1.31 },
    { id: 'tokyo_tower', x: -1.75, z: 7.65 },
    { id: 'skytree', x: 19.5, z: -7.4 },
  ],
  beijing: [
    { id: 'forbidden_city', x: 1.2, z: -2.3 },
    { id: 'temple_of_heaven', x: 4.5, z: 7.8 },
  ],
  moscow: [
    // Red Square, north of the Moskva as the scene draws the river
    { id: 'st_basils', x: -0.45, z: 2.6 },
    // Sparrow Hills on the south bank across the Moskva bend from Luzhniki
    { id: 'msu_tower', x: -11.3, z: 13.0 },
  ],
  singapore: [
    { id: 'marina_bay_sands', x: -2.95, z: 6.55, rotationY: 0.35 },
    { id: 'supertrees', x: 0.9, z: 9.65 },
  ],
  london: [
    // Palace of Westminster on the west bank of the Thames, clear of the river ribbon
    { id: 'big_ben', x: -4.3, z: 6.45 },
    { id: 'london_eye', x: -1.85, z: 5.75, rotationY: 0.3 },
  ],
  berlin: [
    { id: 'brandenburg_gate', x: -1.85, z: -3.1 },
    // Alexanderplatz, east of the Spree
    { id: 'fernsehturm', x: 7.6, z: -3.4 },
  ],
  delhi: [
    { id: 'india_gate', x: 1.65, z: 8.25 },
    { id: 'red_fort', x: 6.65, z: -2.05 },
  ],
  madrid: [
    { id: 'palacio_real', x: -3.6, z: 0.2 },
    { id: 'puerta_de_alcala', x: 9.6, z: -0.2 },
  ],
  newyork: [
    { id: 'empire_state', x: -3.5, z: -14.3 },
    // Square across the East River with a tower near each bank
    { id: 'brooklyn_bridge', x: -7.75, z: 8.3, rotationY: -0.85 },
  ],
  mexicocity: [
    // Glorieta del Ángel on Paseo de la Reforma, between Sevilla and Insurgentes
    { id: 'angel_independencia', x: -10.4, z: 6.48 },
    // Eje Central and Madero, between Bellas Artes, San Juan de Letrán and Allende
    { id: 'torre_latinoamericana', x: -0.2, z: 5.0 },
  ],
  bangkok: [
    // On the Thon Buri bank across the river from Tha Tien, as the real temple faces Wat Pho
    { id: 'wat_arun', x: -11.6, z: 6.2 },
    // Ratchadamnoen Avenue, in the railless old town between the river piers and the BTS
    { id: 'democracy_monument', x: -5.1, z: 2.1, rotationY: 0.3 },
  ],
  paris: [
    // Champ-de-Mars on the left bank, between Bir-Hakeim and the Seine, inside the ring
    { id: 'eiffel_tower', x: -19.6, z: 1.0, rotationY: 0.6 },
    // On the Butte Montmartre, just north of the ring above Anvers
    { id: 'sacre_coeur', x: -1.1, z: -16.9 },
  ],
  riyadh: [
    // King Fahd Road at Al Urubah Road, beside the Al Urubah cell on the Blue Line
    { id: 'kingdom_centre', x: -13.3, z: 0.8 },
    // Ad Dirah, the old town between Qasr Al Hokm and the Orange Line
    { id: 'masmak', x: -5.8, z: 17.6, rotationY: 0.2 },
  ],
  cairo: [
    // On Gezira island, a short walk north of the Opera cell
    { id: 'cairo_tower', x: -4.6, z: 0.6 },
    // Under sail on the open Nile between Gezira and Roda, bow south (upstream) on the north wind
    { id: 'felucca', x: -3.6, z: 4.0, rotationY: -Math.PI / 2 },
    // The Giza plateau south-west of the Nile ring, on its true bearing but pulled in to stay in view
    { id: 'pyramids', x: -11.6, z: 8.6, rotationY: 0 },
    // The New Capital's business district, south of the monorail between CBD and Arts & Culture City
    { id: 'iconic_tower', x: 30.3, z: 4.5 },
  ],
  casablanca: [
    // On its platform over the Atlantic at the north-west edge of the Old Medina, off the tram network
    { id: 'hassan_ii_mosque', x: -15.3, z: -12.3 },
    // Boulevard Zerktouni in Maârif, just west of the T1 ring between Place Mohammed V and Abdelmoumen
    { id: 'twin_center', x: -15.5, z: -3.6 },
  ],
  saopaulo: [
    // The cable-stayed bridge over the Rio Pinheiros between Berrini and Morumbi, just off Linha 9
    { id: 'ponte_estaiada', x: -12.7, z: 9.0, rotationY: 1.35 },
    // On Avenida Paulista beside Trianon-Masp, its red frame over the free span
    { id: 'masp', x: 0.68, z: -7.67, rotationY: -0.88 },
  ],
  sydney: [
    // The arch over the harbour from Dawes Point to Milsons Point, turned to its north–south line
    { id: 'harbour_bridge', x: 19.37, z: 0.58, rotationY: 1.34 },
    // On Bennelong Point across Circular Quay, its shells in a north–south row, tallest at the harbour end
    { id: 'opera_house', x: 20.6, z: 1.35, rotationY: 1.3 },
  ],
  santiago: [
    // Gran Torre Santiago (Costanera Center) just north-west of Tobalaba beside the Mapocho
    { id: 'costanera_center', x: 5.8, z: -18.8, rotationY: 0.25 },
    // Palacio de La Moneda just north of La Moneda station (north of the Alameda), clear of the ring track
    { id: 'palacio_la_moneda', x: -8.1, z: -9.0, rotationY: 0.08 },
  ],
  taipei: [
    // Taipei 101 in Xinyi, south of Taipei City Hall and Sun Yat-sen Memorial Hall
    { id: 'taipei_101', x: 8.4, z: 0.6, rotationY: 0.12 },
    // Presidential Office Building between Ximen and Xiaonanmen, its tower facing east to Ketagalan Blvd
    { id: 'presidential_office_building', x: -8.1, z: -0.7, rotationY: Math.PI / 2 },
  ],
  milan: [
    // Duomo di Milano just south-east of the Duomo cell, its facade turned west to the piazza
    { id: 'duomo_milano', x: 3.9, z: 4.4, rotationY: Math.PI },
    // Bosco Verticale in Porta Nuova, north of the M2 between Garibaldi and Gioia
    { id: 'bosco_verticale', x: 2.7, z: -19.6, rotationY: 0.3 },
  ],
};

/** Points along the Harbour Bridge arch (local x along the span, y up), from pylon to pylon */
const BRIDGE_ARCH: [number, number][] = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8;
  const x = -0.82 + 1.64 * t;
  return [x, 0.06 + 1.0 * (1 - ((x / 0.82) ** 2))];
});

// Eiffel Tower silhouette above the first platform: a square (4-sided) lathe whose corner radius
// narrows along the tower's concave curve to the third platform and the spire.
const EIFFEL_UPPER_PROFILE: Vector2[] = [
  [0.3, 0.47],
  [0.17, 0.92],
  [0.11, 1.3],
  [0.075, 1.75],
  [0.05, 2.18],
  [0.022, 2.4],
  [0.001, 2.47],
].map(([r, y]) => new Vector2(r, y));

// Brooklyn Bridge main cable: sags from tower top to tower top, its low point just above the deck.
const BROOKLYN_MAIN_CABLE = new QuadraticBezierCurve3(
  new Vector3(-0.72, 1.2, 0),
  new Vector3(0, 0.1, 0),
  new Vector3(0.72, 1.2, 0)
);

const LandmarkMesh: React.FC<{
  kind: LandmarkKind;
  nightGlow: number;
  crownGlow: number;
}> = ({ kind, nightGlow, crownGlow }) => {
  const lamp = Math.max(0.15, nightGlow * 1.4);
  const beacon = Math.max(0.35, crownGlow * 1.1);

  switch (kind) {
    case 'namsan_tower':
      return (
        <group>
          {/* Green Namsan hill base */}
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.55, 0.85, 0.32, 8]} />
            <meshStandardMaterial color="#15803d" roughness={0.85} />
          </mesh>
          {/* Tower shaft */}
          <mesh position={[0, 1.05, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.14, 1.5, 10]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.35} />
          </mesh>
          {/* Observation pod */}
          <mesh position={[0, 1.85, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.24, 0.28, 12]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={lamp} />
          </mesh>
          {/* Needle spire */}
          <mesh position={[0, 2.35, 0]}>
            <cylinderGeometry args={[0.02, 0.05, 0.75, 8]} />
            <meshStandardMaterial color="#f8fafc" emissive="#f43f5e" emissiveIntensity={beacon * 0.6} />
          </mesh>
        </group>
      );

    case 'lotte_tower':
      return (
        <group>
          <mesh position={[0, 1.45, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.38, 2.9, 8]} />
            <meshStandardMaterial
              color="#bae6fd"
              emissive="#38bdf8"
              emissiveIntensity={lamp * 0.7}
              metalness={0.55}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 2.96, 0]}>
            <cylinderGeometry args={[0.06, 0.11, 0.16, 8]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'gwanghwamun':
      return (
        <group>
          {/* Stone wall base with its three arched gateways on the south face */}
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[1.25, 0.44, 0.48]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
          </mesh>
          {[-0.32, 0, 0.32].map((x) => (
            <mesh key={x} position={[x, 0.13, 0.245]}>
              <boxGeometry args={[x === 0 ? 0.18 : 0.15, 0.26, 0.02]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
          ))}
          {/* Two-storey crimson pavilion under a double hipped roof */}
          <mesh position={[0, 0.53, 0]} castShadow>
            <boxGeometry args={[0.88, 0.18, 0.36]} />
            <meshStandardMaterial color="#b91c1c" emissive="#f59e0b" emissiveIntensity={lamp * 0.35} />
          </mesh>
          <group position={[0, 0.66, 0]} scale={[1.12, 1, 0.52]}>
            <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.76, 0.1, 4]} />
              <meshStandardMaterial color="#334155" roughness={0.5} />
            </mesh>
          </group>
          <mesh position={[0, 0.76, 0]} castShadow>
            <boxGeometry args={[0.7, 0.16, 0.28]} />
            <meshStandardMaterial color="#b91c1c" emissive="#f59e0b" emissiveIntensity={lamp * 0.35} />
          </mesh>
          <group position={[0, 0.92, 0]} scale={[1.05, 1, 0.5]}>
            <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.7, 0.2, 4]} />
              <meshStandardMaterial color="#334155" roughness={0.5} />
            </mesh>
          </group>
        </group>
      );

    case 'kokyo':
      return (
        <group>
          {/* Palace garden lawn inside moat */}
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.78, 0.85, 0.16, 10]} />
            <meshStandardMaterial color="#166534" roughness={0.9} />
          </mesh>
          {/* White stone castle base */}
          <mesh position={[0, 0.34, 0]} castShadow>
            <boxGeometry args={[0.78, 0.36, 0.68]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
          </mesh>
          {/* Lower copper-green roof */}
          <mesh position={[0, 0.64, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[0.64, 0.26, 4]} />
            <meshStandardMaterial color="#0f766e" roughness={0.45} />
          </mesh>
          {/* Upper turret & roof */}
          <mesh position={[0, 0.86, 0]} castShadow>
            <boxGeometry args={[0.42, 0.24, 0.38]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fef08a" emissiveIntensity={lamp * 0.4} />
          </mesh>
          <mesh position={[0, 1.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[0.38, 0.24, 4]} />
            <meshStandardMaterial color="#0d9488" roughness={0.4} />
          </mesh>
        </group>
      );

    case 'tokyo_tower':
      return (
        <group>
          {/* One continuous four-sided taper: lattice body, main deck, upper tower and top deck */}
          <mesh position={[0, 0.65, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.5, 1.3, 4]} />
            <meshStandardMaterial color="#ef4444" emissive="#f97316" emissiveIntensity={lamp * 0.55} />
          </mesh>
          <mesh position={[0, 1.36, 0]} castShadow>
            <boxGeometry args={[0.36, 0.16, 0.36]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fef08a" emissiveIntensity={beacon * 0.7} />
          </mesh>
          <mesh position={[0, 2.04, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[0.12, 1.2, 4]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={lamp * 0.65} />
          </mesh>
          <mesh position={[0, 2.05, 0]}>
            <boxGeometry args={[0.14, 0.06, 0.14]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fef08a" emissiveIntensity={beacon * 0.6} />
          </mesh>
        </group>
      );

    case 'skytree':
      return (
        <group>
          <mesh position={[0, 1.35, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.3, 2.7, 6]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#38bdf8" emissiveIntensity={lamp * 0.6} />
          </mesh>
          <mesh position={[0, 1.85, 0]}>
            <cylinderGeometry args={[0.24, 0.22, 0.18, 12]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={beacon} />
          </mesh>
          <mesh position={[0, 2.85, 0]}>
            <cylinderGeometry args={[0.02, 0.05, 0.5, 6]} />
            <meshStandardMaterial color="#f8fafc" emissive="#e879f9" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'forbidden_city':
      return (
        <group>
          {/* Marble terrace, red hall and a long double-eaved hipped roof */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[1.35, 0.28, 0.78]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.46, 0]} castShadow>
            <boxGeometry args={[1.05, 0.36, 0.54]} />
            <meshStandardMaterial color="#b91c1c" emissive="#ef4444" emissiveIntensity={lamp * 0.35} />
          </mesh>
          <group position={[0, 0.67, 0]} scale={[1, 1, 0.6]}>
            <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.9, 0.12, 4]} />
              <meshStandardMaterial color="#eab308" emissive="#f59e0b" emissiveIntensity={lamp * 0.55} />
            </mesh>
          </group>
          <mesh position={[0, 0.76, 0]} castShadow>
            <boxGeometry args={[0.8, 0.12, 0.36]} />
            <meshStandardMaterial color="#b91c1c" emissive="#ef4444" emissiveIntensity={lamp * 0.35} />
          </mesh>
          <group position={[0, 0.92, 0]} scale={[1, 1, 0.55]}>
            <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.72, 0.22, 4]} />
              <meshStandardMaterial color="#eab308" emissive="#f59e0b" emissiveIntensity={lamp * 0.55} />
            </mesh>
          </group>
        </group>
      );

    case 'temple_of_heaven':
      return (
        <group>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.68, 0.78, 0.24, 16]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.42, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.46, 0.36, 16]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
          {/* Triple circular royal-blue roof */}
          <mesh position={[0, 0.72, 0]} castShadow>
            <coneGeometry args={[0.62, 0.24, 16]} />
            <meshStandardMaterial color="#1d4ed8" emissive="#2563eb" emissiveIntensity={lamp * 0.5} />
          </mesh>
          <mesh position={[0, 0.94, 0]} castShadow>
            <coneGeometry args={[0.46, 0.22, 16]} />
            <meshStandardMaterial color="#2563eb" emissive="#3b82f6" emissiveIntensity={lamp * 0.55} />
          </mesh>
          <mesh position={[0, 1.15, 0]} castShadow>
            <coneGeometry args={[0.3, 0.24, 16]} />
            <meshStandardMaterial color="#1e40af" emissive="#60a5fa" emissiveIntensity={lamp * 0.55} />
          </mesh>
          <mesh position={[0, 1.32, 0]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'st_basils':
      return (
        <group>
          <mesh position={[0, 0.28, 0]} castShadow>
            <boxGeometry args={[0.82, 0.56, 0.82]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.6} />
          </mesh>
          {/* Central tower: drum, tent roof and a small gold dome, the tallest of the cluster */}
          <mesh position={[0, 0.76, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.18, 0.4, 8]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.6} />
          </mesh>
          <mesh position={[0, 1.31, 0]} castShadow>
            <coneGeometry args={[0.2, 0.7, 8]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[0, 1.72, 0]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={beacon} />
          </mesh>
          {/* Four colourful onion domes on drums of different heights */}
          {[
            [-0.26, -0.26, '#ef4444', 0.3],
            [0.26, -0.26, '#22c55e', 0.4],
            [-0.26, 0.26, '#3b82f6', 0.35],
            [0.26, 0.26, '#f59e0b', 0.45],
          ].map(([ox, oz, col, h], idx) => (
            <group key={idx} position={[ox as number, 0.56, oz as number]}>
              <mesh position={[0, (h as number) / 2, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.11, h as number, 8]} />
                <meshStandardMaterial color="#b91c1c" roughness={0.6} />
              </mesh>
              <mesh position={[0, (h as number) + 0.1, 0]} scale={[1, 1.15, 1]} castShadow>
                <sphereGeometry args={[0.15, 10, 10]} />
                <meshStandardMaterial
                  color={col as string}
                  emissive={col as string}
                  emissiveIntensity={lamp * 0.45}
                />
              </mesh>
              <mesh position={[0, (h as number) + 0.3, 0]}>
                <coneGeometry args={[0.05, 0.14, 8]} />
                <meshStandardMaterial color="#facc15" />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'msu_tower':
      return (
        <group>
          <mesh position={[0, 0.28, 0]} castShadow>
            <boxGeometry args={[1.15, 0.56, 0.64]} />
            <meshStandardMaterial color="#e7e5e4" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.85, 0]} castShadow>
            <boxGeometry args={[0.62, 0.72, 0.56]} />
            <meshStandardMaterial color="#f5f5f4" emissive="#fef08a" emissiveIntensity={lamp * 0.3} />
          </mesh>
          <mesh position={[0, 1.45, 0]} castShadow>
            <boxGeometry args={[0.36, 0.52, 0.36]} />
            <meshStandardMaterial color="#e7e5e4" />
          </mesh>
          <mesh position={[0, 2.0, 0]}>
            <coneGeometry args={[0.1, 0.65, 6]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'marina_bay_sands':
      return (
        <group>
          {[-0.44, 0, 0.44].map((ox, i) => (
            <mesh key={i} position={[ox, 0.72, 0]} castShadow>
              <boxGeometry args={[0.26, 1.44, 0.32]} />
              <meshStandardMaterial
                color="#cbd5e1"
                emissive="#38bdf8"
                emissiveIntensity={lamp * 0.5}
                metalness={0.4}
                roughness={0.25}
              />
            </mesh>
          ))}
          {/* Iconic SkyPark boat deck */}
          <mesh position={[0.04, 1.5, 0]} castShadow>
            <boxGeometry args={[1.55, 0.14, 0.42]} />
            <meshStandardMaterial color="#f8fafc" emissive="#2dd4bf" emissiveIntensity={beacon * 0.65} />
          </mesh>
        </group>
      );

    case 'supertrees':
      return (
        <group>
          {[
            [-0.36, 0.1, 1.05, '#e879f9'],
            [0.08, -0.22, 1.4, '#2dd4bf'],
            [0.42, 0.18, 0.95, '#38bdf8'],
          ].map(([ox, oz, h, glow], idx) => (
            <group key={idx} position={[ox as number, 0, oz as number]}>
              <mesh position={[0, (h as number) / 2, 0]} castShadow>
                <cylinderGeometry args={[0.08, 0.14, h as number, 8]} />
                <meshStandardMaterial color="#9d174d" />
              </mesh>
              <mesh position={[0, h as number, 0]} castShadow>
                <cylinderGeometry args={[0.34, 0.1, 0.18, 10]} />
                <meshStandardMaterial
                  color="#15803d"
                  emissive={glow as string}
                  emissiveIntensity={beacon * 0.85}
                />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'big_ben':
      return (
        <group>
          <mesh position={[0, 0.85, 0]} castShadow>
            <boxGeometry args={[0.42, 1.7, 0.42]} />
            <meshStandardMaterial color="#d6b98c" roughness={0.65} />
          </mesh>
          {/* Glowing clock face band */}
          <mesh position={[0, 1.48, 0]}>
            <boxGeometry args={[0.46, 0.28, 0.46]} />
            <meshStandardMaterial color="#fef9c3" emissive="#facc15" emissiveIntensity={beacon} />
          </mesh>
          {/* Spire roof, turned square to the shaft */}
          <mesh position={[0, 2.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[0.31, 0.72, 4]} />
            <meshStandardMaterial color="#334155" roughness={0.45} />
          </mesh>
        </group>
      );

    case 'london_eye':
      return (
        <group>
          <mesh position={[0, 1.05, 0]} castShadow>
            <torusGeometry args={[0.78, 0.07, 10, 24]} />
            <meshStandardMaterial color="#f8fafc" emissive="#60a5fa" emissiveIntensity={beacon * 0.75} />
          </mesh>
          {/* Hub, held by an A-frame that stands behind the wheel and leans in to it */}
          <mesh position={[0, 1.05, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          <mesh position={[-0.25, 0.52, 0.16]} rotation={[-0.25, 0, -0.25]} castShadow>
            <cylinderGeometry args={[0.04, 0.05, 1.1, 6]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          <mesh position={[0.25, 0.52, 0.16]} rotation={[-0.25, 0, 0.25]} castShadow>
            <cylinderGeometry args={[0.04, 0.05, 1.1, 6]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
        </group>
      );

    case 'brandenburg_gate':
      return (
        <group>
          {/* Base plinth */}
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[1.3, 0.16, 0.46]} />
            <meshStandardMaterial color="#d6c7ae" roughness={0.75} />
          </mesh>
          {/* Two rows of six Doric columns: five passages, the middle one widest */}
          {[-0.53, -0.33, -0.12, 0.12, 0.33, 0.53].flatMap((ox) => [-0.12, 0.12].map((oz) => [ox, oz])).map(([ox, oz], i) => (
            <mesh key={i} position={[ox, 0.46, oz]} castShadow>
              <cylinderGeometry args={[0.055, 0.06, 0.62, 8]} />
              <meshStandardMaterial color="#e5d5b7" emissive="#fde68a" emissiveIntensity={lamp * 0.28} />
            </mesh>
          ))}
          {/* Entablature & Quadriga crest */}
          <mesh position={[0, 0.84, 0]} castShadow>
            <boxGeometry args={[1.22, 0.2, 0.4]} />
            <meshStandardMaterial color="#d6c7ae" />
          </mesh>
          <mesh position={[0, 1.04, 0]}>
            <boxGeometry args={[0.36, 0.2, 0.2]} />
            <meshStandardMaterial color="#14b8a6" emissive="#2dd4bf" emissiveIntensity={lamp * 0.5} />
          </mesh>
        </group>
      );

    case 'fernsehturm':
      return (
        <group>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.16, 2.4, 10]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
          </mesh>
          {/* Iconic silver sphere */}
          <mesh position={[0, 1.85, 0]} castShadow>
            <sphereGeometry args={[0.28, 14, 14]} />
            <meshStandardMaterial
              color="#cbd5e1"
              emissive="#60a5fa"
              emissiveIntensity={lamp * 0.7}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 2.65, 0]}>
            <cylinderGeometry args={[0.02, 0.04, 0.65, 6]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'india_gate':
      return (
        <group>
          {/* Two sandstone piers framing an arch about half the gate's height */}
          {[-0.36, 0.36].map((x) => (
            <mesh key={x} position={[x, 0.36, 0]} castShadow>
              <boxGeometry args={[0.28, 0.72, 0.36]} />
              <meshStandardMaterial color="#d97706" emissive="#fb923c" emissiveIntensity={lamp * 0.35} />
            </mesh>
          ))}
          {/* Heavy inscribed attic, stepped cornice and the shallow bowl on top */}
          <mesh position={[0, 1.0, 0]} castShadow>
            <boxGeometry args={[1.08, 0.56, 0.42]} />
            <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={lamp * 0.4} />
          </mesh>
          <mesh position={[0, 1.33, 0]} castShadow>
            <boxGeometry args={[0.86, 0.1, 0.34]} />
            <meshStandardMaterial color="#d97706" emissive="#fb923c" emissiveIntensity={lamp * 0.35} />
          </mesh>
          <mesh position={[0, 1.38, 0]} scale={[1, 0.5, 1]}>
            <sphereGeometry args={[0.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={lamp * 0.4} />
          </mesh>
        </group>
      );

    case 'red_fort':
      return (
        <group>
          <mesh position={[0, 0.34, 0]} castShadow>
            <boxGeometry args={[1.28, 0.68, 0.52]} />
            <meshStandardMaterial color="#b91c1c" emissive="#dc2626" emissiveIntensity={lamp * 0.3} />
          </mesh>
          {[-0.45, 0, 0.45].map((ox, i) => (
            <group key={i} position={[ox, 0.78, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.14, 0.16, 0.22, 10]} />
                <meshStandardMaterial color="#991b1b" />
              </mesh>
              <mesh position={[0, 0.18, 0]}>
                <sphereGeometry args={[0.14, 10, 10]} />
                <meshStandardMaterial color="#f8fafc" emissive="#fef08a" emissiveIntensity={lamp * 0.5} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'palacio_real':
      return (
        <group>
          {/* Main white granite palace facade */}
          <mesh position={[0, 0.36, 0]} castShadow>
            <boxGeometry args={[1.38, 0.72, 0.56]} />
            <meshStandardMaterial color="#f1f5f9" emissive="#fef08a" emissiveIntensity={lamp * 0.3} />
          </mesh>
          {/* Symmetrical flanking wings */}
          <mesh position={[-0.56, 0.34, 0.36]} castShadow>
            <boxGeometry args={[0.26, 0.68, 0.34]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
          </mesh>
          <mesh position={[0.56, 0.34, 0.36]} castShadow>
            <boxGeometry args={[0.26, 0.68, 0.34]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
          </mesh>
          {/* Slate roof & central royal dome */}
          <mesh position={[0, 0.78, 0]}>
            <boxGeometry args={[1.34, 0.14, 0.52]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
          <mesh position={[0, 0.96, 0]} castShadow>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#94a3b8" emissive="#fde68a" emissiveIntensity={lamp * 0.45} />
          </mesh>
        </group>
      );

    case 'puerta_de_alcala':
      return (
        <group>
          {/* Granite plinth */}
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[1.34, 0.16, 0.44]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.75} />
          </mesh>
          {/* Six granite piers: three central arches and two outer doorways */}
          {[-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].map((ox, i) => (
            <mesh key={i} position={[ox, 0.48, 0]} castShadow>
              <boxGeometry args={[0.12, 0.66, 0.34]} />
              <meshStandardMaterial color="#f1f5f9" emissive="#fde68a" emissiveIntensity={lamp * 0.3} />
            </mesh>
          ))}
          {/* Entablature & central triangular pediment */}
          <mesh position={[0, 0.88, 0]} castShadow>
            <boxGeometry args={[1.28, 0.18, 0.38]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          {/* Triangular pediment: a prism standing in the facade plane */}
          <mesh position={[0, 1.05, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1, 0.45]} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.36, 3]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#fbbf24" emissiveIntensity={lamp * 0.4} />
          </mesh>
        </group>
      );

    case 'empire_state':
      return (
        <group>
          {/* Stepped Art Deco setbacks */}
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[0.62, 1.1, 0.46]} />
            <meshStandardMaterial color="#cbd5e1" emissive="#fde68a" emissiveIntensity={lamp * 0.25} roughness={0.6} />
          </mesh>
          <mesh position={[0, 1.45, 0]} castShadow>
            <boxGeometry args={[0.44, 0.7, 0.34]} />
            <meshStandardMaterial color="#d6dde6" emissive="#fde68a" emissiveIntensity={lamp * 0.3} roughness={0.55} />
          </mesh>
          <mesh position={[0, 2.02, 0]} castShadow>
            <boxGeometry args={[0.26, 0.44, 0.22]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#fbbf24" emissiveIntensity={lamp * 0.45} />
          </mesh>
          {/* Crown and mast */}
          <mesh position={[0, 2.36, 0]}>
            <cylinderGeometry args={[0.07, 0.12, 0.26, 8]} />
            <meshStandardMaterial color="#f8fafc" emissive="#facc15" emissiveIntensity={lamp * 0.8} />
          </mesh>
          <mesh position={[0, 2.78, 0]}>
            <cylinderGeometry args={[0.015, 0.035, 0.6, 6]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'brooklyn_bridge':
      return (
        <group>
          {/* Deck */}
          <mesh position={[0, 0.32, 0]} castShadow>
            <boxGeometry args={[2.6, 0.08, 0.3]} />
            <meshStandardMaterial color="#78716c" roughness={0.8} />
          </mesh>
          {/* Two granite Gothic towers with pointed arches */}
          {[-0.72, 0.72].map((ox, i) => (
            <group key={i} position={[ox, 0, 0]}>
              <mesh position={[0, 0.62, 0]} castShadow>
                <boxGeometry args={[0.24, 1.24, 0.42]} />
                <meshStandardMaterial color="#d6c7ae" emissive="#fde68a" emissiveIntensity={lamp * 0.3} />
              </mesh>
              {/* Twin Gothic arches the deck runs through */}
              {[-0.1, 0.1].map((oz) => (
                <mesh key={oz} position={[0, 0.62, oz]}>
                  <boxGeometry args={[0.26, 0.5, 0.1]} />
                  <meshStandardMaterial color="#1e293b" />
                </mesh>
              ))}
            </group>
          ))}
          {/* Main cables: sagging between the towers, then down to the anchorage at each deck end */}
          {[-0.12, 0.12].map((oz) => (
            <mesh key={oz} position={[0, 0, oz]}>
              <tubeGeometry args={[BROOKLYN_MAIN_CABLE, 20, 0.016, 6, false]} />
              <meshStandardMaterial color="#e2e8f0" emissive="#f8fafc" emissiveIntensity={lamp * 0.6} />
            </mesh>
          ))}
          {[-1, 1].flatMap((side) => [-0.12, 0.12].map((oz) => [side, oz])).map(([side, oz]) => (
            <mesh key={`${side}${oz}`} position={[side * 1.0, 0.79, oz]} rotation={[0, 0, side * 0.6]}>
              <cylinderGeometry args={[0.018, 0.018, 0.99, 6]} />
              <meshStandardMaterial color="#e2e8f0" emissive="#f8fafc" emissiveIntensity={lamp * 0.6} />
            </mesh>
          ))}
        </group>
      );

    case 'angel_independencia':
      return (
        <group>
          {/* Stepped plinth of the roundabout */}
          <mesh position={[0, 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.5, 0.58, 0.2, 10]} />
            <meshStandardMaterial color="#d6d3d1" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.46, 0.2, 0.46]} />
            <meshStandardMaterial color="#e7e5e4" emissive="#fde68a" emissiveIntensity={lamp * 0.2} />
          </mesh>
          {/* Fluted column with a ring band */}
          <mesh position={[0, 1.3, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.13, 1.8, 12]} />
            <meshStandardMaterial color="#f5f5f4" emissive="#fde68a" emissiveIntensity={lamp * 0.35} roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.6, 0]}>
            <cylinderGeometry args={[0.135, 0.135, 0.06, 12]} />
            <meshStandardMaterial color="#d4a017" metalness={0.6} roughness={0.35} />
          </mesh>
          {/* Capital and the golden Victory with her wings */}
          <mesh position={[0, 2.24, 0]}>
            <cylinderGeometry args={[0.16, 0.1, 0.1, 10]} />
            <meshStandardMaterial color="#e7e5e4" />
          </mesh>
          <mesh position={[0, 2.44, 0]} castShadow>
            <coneGeometry args={[0.09, 0.32, 8]} />
            <meshStandardMaterial color="#facc15" emissive="#fbbf24" emissiveIntensity={beacon * 0.8} metalness={0.7} roughness={0.25} />
          </mesh>
          {/* Wings rise from her shoulders */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.1, 2.5, -0.02]} rotation={[0, 0, side * 0.6]}>
              <boxGeometry args={[0.2, 0.05, 0.03]} />
              <meshStandardMaterial color="#facc15" emissive="#fbbf24" emissiveIntensity={beacon * 0.8} metalness={0.7} roughness={0.25} />
            </mesh>
          ))}
        </group>
      );

    case 'torre_latinoamericana':
      return (
        <group>
          {/* Glass-and-steel shaft with slight setbacks near the top */}
          <mesh position={[0, 1.0, 0]} castShadow>
            <boxGeometry args={[0.44, 2.0, 0.36]} />
            <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={lamp * 0.35} metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0, 2.12, 0]} castShadow>
            <boxGeometry args={[0.34, 0.24, 0.28]} />
            <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={lamp * 0.45} metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0, 2.32, 0]}>
            <boxGeometry args={[0.24, 0.16, 0.2]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#fde68a" emissiveIntensity={lamp * 0.6} />
          </mesh>
          {/* Antenna with an aviation beacon */}
          <mesh position={[0, 2.68, 0]}>
            <cylinderGeometry args={[0.015, 0.03, 0.56, 6]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          <mesh position={[0, 2.98, 0]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'wat_arun':
      return (
        <group>
          {/* Terraced base */}
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[1.1, 0.24, 1.1]} />
            <meshStandardMaterial color="#e7e5e4" emissive="#fef3c7" emissiveIntensity={lamp * 0.3} />
          </mesh>
          {/* Central prang: tapering tiers of porcelain-studded stucco */}
          {[
            [0.34, 0.3, 0.42, 0.42],
            [0.27, 0.22, 0.34, 0.78],
            [0.2, 0.15, 0.28, 1.09],
            [0.13, 0.08, 0.24, 1.35],
          ].map(([bottom, top, h, y], i) => (
            <mesh key={i} position={[0, y, 0]} castShadow>
              <cylinderGeometry args={[top, bottom, h, 8]} />
              <meshStandardMaterial color={i % 2 ? '#f5f5f4' : '#e2e8f0'} emissive="#fde68a" emissiveIntensity={lamp * 0.35} />
            </mesh>
          ))}
          {/* Spire */}
          <mesh position={[0, 1.66, 0]}>
            <coneGeometry args={[0.06, 0.4, 8]} />
            <meshStandardMaterial color="#facc15" emissive="#fde047" emissiveIntensity={beacon * 0.6} />
          </mesh>
          {/* Four satellite prangs at the corners */}
          {[[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].map(([ox, oz], i) => (
            <group key={i} position={[ox, 0.24, oz]}>
              <mesh position={[0, 0.2, 0]} castShadow>
                <cylinderGeometry args={[0.06, 0.1, 0.4, 8]} />
                <meshStandardMaterial color="#e7e5e4" emissive="#fef3c7" emissiveIntensity={lamp * 0.3} />
              </mesh>
              <mesh position={[0, 0.48, 0]}>
                <coneGeometry args={[0.05, 0.18, 8]} />
                <meshStandardMaterial color="#facc15" />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'democracy_monument':
      return (
        <group>
          {/* Round plinth */}
          <mesh position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.62, 0.66, 0.16, 20]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
          </mesh>
          {/* Four wing-shaped pylons round the centre */}
          {[0, 1, 2, 3].map((i) => (
            <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
              <mesh position={[0, 0.62, 0.42]} castShadow>
                <boxGeometry args={[0.1, 1.08, 0.3]} />
                <meshStandardMaterial color="#f1f5f9" emissive="#fef9c3" emissiveIntensity={lamp * 0.35} />
              </mesh>
            </group>
          ))}
          {/* Central turret with the gilded tray on top */}
          <mesh position={[0, 0.42, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.24, 0.52, 12]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          <mesh position={[0, 0.74, 0]}>
            <cylinderGeometry args={[0.16, 0.12, 0.1, 12]} />
            <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={beacon * 0.5} />
          </mesh>
        </group>
      );

    case 'eiffel_tower':
      return (
        <group>
          {/* Four lattice legs: feet spread wide on the ground, leaning in to meet the first platform */}
          {[0, 1, 2, 3].map((i) => (
            <group key={`leg-${i}`} rotation={[0, (i * Math.PI) / 2 + Math.PI / 4, 0]}>
              <mesh position={[0, 0.21, 0.43]} rotation={[-0.554, 0, 0]} castShadow>
                <boxGeometry args={[0.13, 0.5, 0.13]} />
                <meshStandardMaterial color="#8b6b43" emissive="#fbbf24" emissiveIntensity={lamp * 0.35} />
              </mesh>
            </group>
          ))}
          {/* The open arch on each face between two legs */}
          {[0, 1, 2, 3].map((i) => (
            <group key={`arch-${i}`} rotation={[0, (i * Math.PI) / 2, 0]}>
              <mesh position={[0, 0, 0.32]} scale={[1, 1.35, 1]}>
                <torusGeometry args={[0.24, 0.018, 6, 16, Math.PI]} />
                <meshStandardMaterial color="#7c5f3b" emissive="#fbbf24" emissiveIntensity={lamp * 0.35} />
              </mesh>
            </group>
          ))}
          {/* First platform, where the legs meet */}
          <mesh position={[0, 0.45, 0]} castShadow>
            <boxGeometry args={[0.62, 0.07, 0.62]} />
            <meshStandardMaterial color="#7c5f3b" emissive="#fbbf24" emissiveIntensity={lamp * 0.45} />
          </mesh>
          {/* Curved upper body, from the first platform to the spire */}
          <mesh castShadow>
            <latheGeometry args={[EIFFEL_UPPER_PROFILE, 4, Math.PI / 4]} />
            <meshStandardMaterial
              color="#8b6b43"
              emissive="#fde68a"
              emissiveIntensity={lamp * 0.45}
              side={DoubleSide}
            />
          </mesh>
          {/* Second and third platforms */}
          <mesh position={[0, 0.92, 0]} castShadow>
            <boxGeometry args={[0.32, 0.05, 0.32]} />
            <meshStandardMaterial color="#7c5f3b" emissive="#fbbf24" emissiveIntensity={lamp * 0.45} />
          </mesh>
          <mesh position={[0, 2.18, 0]}>
            <boxGeometry args={[0.1, 0.04, 0.1]} />
            <meshStandardMaterial color="#7c5f3b" emissive="#fbbf24" emissiveIntensity={lamp * 0.45} />
          </mesh>
          {/* Beacon on the spire */}
          <mesh position={[0, 2.5, 0]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );

    case 'sacre_coeur':
      return (
        <group>
          {/* The Butte Montmartre */}
          <mesh position={[0, 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.55, 0.85, 0.2, 18]} />
            <meshStandardMaterial color="#4d7c4f" roughness={0.9} />
          </mesh>
          {/* White travertine nave */}
          <mesh position={[0, 0.38, 0]} castShadow>
            <boxGeometry args={[0.7, 0.36, 0.5]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fef9c3" emissiveIntensity={lamp * 0.3} />
          </mesh>
          {/* Main dome on its drum, with the lantern */}
          <mesh position={[0, 0.66, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.19, 0.22, 16]} />
            <meshStandardMaterial color="#f1f5f9" />
          </mesh>
          <mesh position={[0, 0.82, 0]} scale={[1, 1.45, 1]} castShadow>
            <sphereGeometry args={[0.18, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fef9c3" emissiveIntensity={lamp * 0.4} />
          </mesh>
          <mesh position={[0, 1.13, 0]}>
            <cylinderGeometry args={[0.02, 0.04, 0.14, 8]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fde68a" emissiveIntensity={beacon * 0.7} />
          </mesh>
          {/* Two small front domes */}
          {[-0.26, 0.26].map((x) => (
            <mesh key={x} position={[x, 0.6, 0.18]} scale={[1, 1.4, 1]} castShadow>
              <sphereGeometry args={[0.08, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#f1f5f9" />
            </mesh>
          ))}
          {/* Campanile behind the apse */}
          <mesh position={[0, 0.72, -0.3]} castShadow>
            <boxGeometry args={[0.13, 0.86, 0.13]} />
            <meshStandardMaterial color="#f1f5f9" emissive="#fef9c3" emissiveIntensity={lamp * 0.25} />
          </mesh>
        </group>
      );
    case 'kingdom_centre':
      return (
        <group>
          {/* Podium */}
          <mesh position={[0, 0.1, 0]} castShadow>
            <boxGeometry args={[0.9, 0.2, 0.6]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.4} roughness={0.4} />
          </mesh>
          {/* Two glass shoulders leaning together, leaving the parabolic opening at the top */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.25, 1.05, 0]} rotation={[0, 0, side * 0.06]} castShadow>
              <boxGeometry args={[0.14, 1.9, 0.34]} />
              <meshStandardMaterial
                color="#a5b4c3"
                metalness={0.6}
                roughness={0.25}
                emissive="#7dd3fc"
                emissiveIntensity={lamp * 0.25}
              />
            </mesh>
          ))}
          {/* The lower tower body filling the gap below the opening */}
          <mesh position={[0, 0.7, 0]} castShadow>
            <boxGeometry args={[0.5, 1.2, 0.3]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.25} />
          </mesh>
          {/* The skybridge across the opening, lit at night */}
          <mesh position={[0, 1.78, 0]}>
            <boxGeometry args={[0.3, 0.05, 0.12]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#10b981" emissiveIntensity={beacon * 0.8} />
          </mesh>
        </group>
      );

    case 'masmak':
      return (
        <group>
          {/* Mud-brick walls round the courtyard */}
          {[
            [0, 0.26, -0.42, 0.9, 0.52, 0.1],
            [0, 0.26, 0.42, 0.9, 0.52, 0.1],
            [-0.42, 0.26, 0, 0.1, 0.52, 0.9],
            [0.42, 0.26, 0, 0.1, 0.52, 0.9],
          ].map(([x, y, z, w, h, d], i) => (
            <mesh key={i} position={[x, y, z]} castShadow>
              <boxGeometry args={[w, h, d]} />
              <meshStandardMaterial color="#c08a55" roughness={0.95} emissive="#f59e0b" emissiveIntensity={lamp * 0.12} />
            </mesh>
          ))}
          {/* Four tapering corner towers with stepped crenellations */}
          {[[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].map(([ox, oz], i) => (
            <group key={i} position={[ox, 0, oz]}>
              <mesh position={[0, 0.4, 0]} castShadow>
                <cylinderGeometry args={[0.12, 0.16, 0.8, 10]} />
                <meshStandardMaterial color="#b97f4b" roughness={0.95} />
              </mesh>
              <mesh position={[0, 0.84, 0]}>
                <cylinderGeometry args={[0.13, 0.12, 0.08, 10]} />
                <meshStandardMaterial color="#d6a46c" roughness={0.9} />
              </mesh>
            </group>
          ))}
          {/* The palm-wood gate, lit by a lamp at night */}
          <mesh position={[0, 0.2, 0.48]}>
            <boxGeometry args={[0.2, 0.32, 0.02]} />
            <meshStandardMaterial color="#5b3a1e" emissive="#fbbf24" emissiveIntensity={beacon * 0.4} />
          </mesh>
        </group>
      );

    case 'cairo_tower':
      return (
        <group>
          {/* Garden plinth on Gezira */}
          <mesh position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.38, 0.16, 12]} />
            <meshStandardMaterial color="#4d7c4f" roughness={0.9} />
          </mesh>
          {/* The latticed concrete shaft, flaring like a lotus stem toward the top */}
          <mesh position={[0, 1.0, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.1, 1.7, 12]} />
            <meshStandardMaterial color="#c8b591" roughness={0.6} emissive="#e0b45c" emissiveIntensity={lamp * 0.15} />
          </mesh>
          {/* The lotus crown and the revolving observation deck, lit at night */}
          <mesh position={[0, 1.92, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.13, 0.18, 12]} />
            <meshStandardMaterial color="#d6c49e" roughness={0.5} emissive="#fbbf24" emissiveIntensity={beacon * 0.5} />
          </mesh>
          <mesh position={[0, 2.12, 0]}>
            <cylinderGeometry args={[0.03, 0.05, 0.24, 8]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#f87171" emissiveIntensity={beacon * 0.6} />
          </mesh>
        </group>
      );

    case 'felucca':
      return (
        <group>
          {/* Wooden hull */}
          <mesh position={[0, 0.045, 0]} castShadow>
            <boxGeometry args={[0.56, 0.08, 0.16]} />
            <meshStandardMaterial color="#7c4a24" roughness={0.85} />
          </mesh>
          {/* Mast and the slanted lateen sail */}
          <mesh position={[0.04, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.016, 0.5, 6]} />
            <meshStandardMaterial color="#5b3a1e" roughness={0.9} />
          </mesh>
          <mesh position={[-0.04, 0.47, 0]} rotation={[0, 0, 0.35]} scale={[1, 1, 0.06]} castShadow>
            <coneGeometry args={[0.24, 0.62, 3]} />
            <meshStandardMaterial color="#f5efe0" roughness={0.7} emissive="#fde68a" emissiveIntensity={lamp * 0.12} />
          </mesh>
          {/* Lantern at the stern for evening cruises */}
          <mesh position={[-0.24, 0.14, 0]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={beacon * 0.9} />
          </mesh>
        </group>
      );

    case 'pyramids':
      return (
        <group>
          {/* Khufu, Khafre and Menkaure in their south-west diagonal, square to the compass with ~52° faces,
              floodlit for the evening show */}
          {[
            [0.0, 0.0, 0.66, 0.6],
            [-0.95, 0.95, 0.62, 0.58],
            [-1.6, 2.0, 0.32, 0.29],
          ].map(([ox, oz, r, h], i) => (
            <mesh key={i} position={[ox, h / 2, oz]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[r, h, 4]} />
              <meshStandardMaterial color="#d8b878" roughness={0.95} emissive="#e0b45c" emissiveIntensity={lamp * 0.22} />
            </mesh>
          ))}
          {/* A camel caravan crossing the plateau */}
          {[0.62, 0.86, 1.1].map((ox, i) => (
            <group key={i} position={[ox, 0, 0.58 + i * 0.08]}>
              <mesh position={[0, 0.11, 0]} castShadow>
                <boxGeometry args={[0.14, 0.06, 0.05]} />
                <meshStandardMaterial color="#a0703f" roughness={0.9} />
              </mesh>
              <mesh position={[0, 0.16, 0]}>
                <sphereGeometry args={[0.035, 8, 6]} />
                <meshStandardMaterial color="#a0703f" roughness={0.9} />
              </mesh>
              <mesh position={[0.08, 0.16, 0]} rotation={[0, 0, -0.5]}>
                <boxGeometry args={[0.02, 0.09, 0.02]} />
                <meshStandardMaterial color="#a0703f" roughness={0.9} />
              </mesh>
              {[-0.05, 0.05].map((lx) => (
                <mesh key={lx} position={[lx, 0.04, 0]}>
                  <boxGeometry args={[0.015, 0.08, 0.015]} />
                  <meshStandardMaterial color="#8a5f34" roughness={0.9} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case 'iconic_tower':
      return (
        <group>
          {/* Podium */}
          <mesh position={[0, 0.08, 0]} castShadow>
            <boxGeometry args={[0.7, 0.16, 0.7]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.4} roughness={0.4} />
          </mesh>
          {/* The tapering four-sided glass shaft, Africa's tallest */}
          <mesh position={[0, 1.46, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.24, 2.6, 4]} />
            <meshStandardMaterial color="#9fb4c7" metalness={0.6} roughness={0.25} emissive="#7dd3fc" emissiveIntensity={lamp * 0.22} />
          </mesh>
          {/* Crown and spire, lit sandstone gold at night */}
          <mesh position={[0, 2.9, 0]}>
            <cylinderGeometry args={[0.012, 0.05, 0.36, 6]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#e0b45c" emissiveIntensity={beacon * 0.8} />
          </mesh>
        </group>
      );

    case 'hassan_ii_mosque':
      return (
        <group>
          {/* The prayer hall on its seaside platform, under green-tiled roofs */}
          <mesh position={[0, 0.14, 0.3]} castShadow>
            <boxGeometry args={[1.1, 0.28, 0.7]} />
            <meshStandardMaterial color="#f5efe0" roughness={0.6} emissive="#fef3c7" emissiveIntensity={lamp * 0.15} />
          </mesh>
          <mesh position={[0, 0.32, 0.3]}>
            <boxGeometry args={[0.9, 0.08, 0.5]} />
            <meshStandardMaterial color="#15803d" roughness={0.5} />
          </mesh>
          {/* The square minaret: a cream shaft with a green zellige band and a lantern on top */}
          <group position={[0, 0, -0.32]}>
            <mesh position={[0, 1.15, 0]} castShadow>
              <boxGeometry args={[0.26, 2.3, 0.26]} />
              <meshStandardMaterial color="#f1e8d4" roughness={0.55} emissive="#fde68a" emissiveIntensity={lamp * 0.2} />
            </mesh>
            <mesh position={[0, 1.95, 0]}>
              <boxGeometry args={[0.27, 0.3, 0.27]} />
              <meshStandardMaterial color="#0f766e" roughness={0.4} />
            </mesh>
            <mesh position={[0, 2.45, 0]} castShadow>
              <boxGeometry args={[0.14, 0.3, 0.14]} />
              <meshStandardMaterial color="#f1e8d4" roughness={0.55} />
            </mesh>
            <mesh position={[0, 2.66, 0]}>
              <coneGeometry args={[0.08, 0.14, 4]} />
              <meshStandardMaterial color="#15803d" roughness={0.4} />
            </mesh>
            {/* The laser beam from the top, pointing east towards Mecca at night */}
            <mesh position={[0.9, 2.62, 0]} rotation={[0, 0, Math.PI / 2 - 0.04]}>
              <cylinderGeometry args={[0.012, 0.012, 1.8, 6]} />
              <meshStandardMaterial color="#bbf7d0" emissive="#4ade80" emissiveIntensity={beacon * 1.1} transparent opacity={Math.min(0.85, beacon * 0.7)} />
            </mesh>
          </group>
        </group>
      );

    case 'twin_center':
      return (
        <group>
          {/* Two identical square towers on a shared podium, with pyramid crowns lit at night */}
          <mesh position={[0, 0.1, 0]} castShadow>
            <boxGeometry args={[0.95, 0.2, 0.5]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.3} roughness={0.5} />
          </mesh>
          {[-0.24, 0.24].map((ox) => (
            <group key={ox} position={[ox, 0, 0]}>
              <mesh position={[0, 0.95, 0]} castShadow>
                <boxGeometry args={[0.3, 1.7, 0.3]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.45} roughness={0.3} emissive="#a3e635" emissiveIntensity={lamp * 0.12} />
              </mesh>
              <mesh position={[0, 1.9, 0]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[0.2, 0.22, 4]} />
                <meshStandardMaterial color="#e2e8f0" emissive="#fef9c3" emissiveIntensity={beacon * 0.6} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'ponte_estaiada':
      return (
        <group>
          {/* The X-shaped mast on the Pinheiros bank: each arm leans out over its own deck, the two
              crossing at deck height, with a lit cap on each tip */}
          {[-1, 1].map((s) => (
            <group key={s} rotation={[0, s * 0.35, 0]}>
              <mesh position={[0, 1.1, s * 0.149]} rotation={[s * 0.189, 0, 0]} castShadow>
                <boxGeometry args={[0.12, 2.24, 0.1]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.4} emissive="#f8fafc" emissiveIntensity={lamp * 0.25} />
              </mesh>
              <mesh position={[0, 2.26, s * 0.37]}>
                <boxGeometry args={[0.12, 0.12, 0.12]} />
                <meshStandardMaterial color="#f8fafc" emissive="#fde047" emissiveIntensity={beacon * 0.7} />
              </mesh>
            </group>
          ))}
          {/* Two curved decks leaving the mast towards both banks, low over the water */}
          {[-1, 1].map((s) => (
            <group key={s} rotation={[0, s * 0.35, 0]}>
              <mesh position={[0, 0.32, s * 0.4]} castShadow>
                <boxGeometry args={[0.24, 0.06, 0.8]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.6} />
              </mesh>
            </group>
          ))}
          {/* Stay cables fanning down to both decks, lit gold at night */}
          {[-1, 1].flatMap((s) =>
            [0.4, 0.58, 0.76].map((d) => {
              const topY = 2.1;
              const topZ = 0.34; // where this side's arm passes topY
              const deckY = 0.34;
              const len = Math.hypot(d - topZ, topY - deckY);
              const tilt = Math.atan2(d - topZ, topY - deckY);
              return (
                <group key={`${s}-${d}`} rotation={[0, s * 0.35, 0]}>
                  <mesh position={[0, (topY + deckY) / 2, (s * (d + topZ)) / 2]} rotation={[-s * tilt, 0, 0]}>
                    <cylinderGeometry args={[0.008, 0.008, len, 4]} />
                    <meshStandardMaterial color="#e2e8f0" emissive="#facc15" emissiveIntensity={lamp * 0.9} />
                  </mesh>
                </group>
              );
            })
          )}
        </group>
      );

    case 'masp':
      return (
        <group>
          {/* The free span: an open plaza on Avenida Paulista under the lifted gallery */}
          <mesh position={[0, 0.02, 0]} receiveShadow>
            <boxGeometry args={[1.5, 0.04, 0.7]} />
            <meshStandardMaterial color="#9ca3af" roughness={0.9} />
          </mesh>
          {/* Four red pillars and the two red beams they carry */}
          {[-0.7, 0.7].map((ox) =>
            [-0.28, 0.28].map((oz) => (
              <mesh key={`${ox}-${oz}`} position={[ox, 0.45, oz]} castShadow>
                <boxGeometry args={[0.1, 0.9, 0.1]} />
                <meshStandardMaterial color="#dc2626" roughness={0.45} />
              </mesh>
            ))
          )}
          {[-0.28, 0.28].map((oz) => (
            <mesh key={oz} position={[0, 0.94, oz]} castShadow>
              <boxGeometry args={[1.52, 0.1, 0.1]} />
              <meshStandardMaterial color="#dc2626" roughness={0.45} />
            </mesh>
          ))}
          {/* The glass gallery hung from the beams, glowing at night */}
          <mesh position={[0, 0.66, 0]} castShadow>
            <boxGeometry args={[1.36, 0.42, 0.5]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.4}
              roughness={0.2}
              emissive="#fde68a"
              emissiveIntensity={lamp * 0.35}
            />
          </mesh>
        </group>
      );

    case 'harbour_bridge':
      return (
        <group>
          {/* The deck */}
          <mesh position={[0, 0.36, 0]} castShadow>
            <boxGeometry args={[2.0, 0.07, 0.34]} />
            <meshStandardMaterial color="#64748b" roughness={0.7} />
          </mesh>
          {/* The four granite pylons, a pair at each end */}
          {[-0.92, 0.92].map((ox) =>
            [-0.13, 0.13].map((oz) => (
              <mesh key={`${ox}${oz}`} position={[ox, 0.38, oz]} castShadow>
                <boxGeometry args={[0.16, 0.76, 0.12]} />
                <meshStandardMaterial color="#d6c7ae" roughness={0.85} emissive="#fde68a" emissiveIntensity={lamp * 0.2} />
              </mesh>
            ))
          )}
          {/* The two steel arch ribs springing from the pylon bases, lit at night, and the hangers to the deck */}
          {[-0.13, 0.13].map((oz) => (
            <group key={oz} position={[0, 0, oz]}>
              {BRIDGE_ARCH.slice(1).map(([x2, y2], i) => {
                const [x1, y1] = BRIDGE_ARCH[i];
                const len = Math.hypot(x2 - x1, y2 - y1);
                return (
                  <mesh
                    key={i}
                    position={[(x1 + x2) / 2, (y1 + y2) / 2, 0]}
                    rotation={[0, 0, Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2]}
                    castShadow
                  >
                    <cylinderGeometry args={[0.035, 0.035, len + 0.02, 6]} />
                    <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.4} emissive="#fef3c7" emissiveIntensity={lamp * 0.45} />
                  </mesh>
                );
              })}
              {BRIDGE_ARCH.slice(1, -1).map(([x, y], i) => (
                <mesh key={`h${i}`} position={[x, (y + 0.36) / 2, 0]}>
                  <cylinderGeometry args={[0.01, 0.01, y - 0.36, 4]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.4} />
                </mesh>
              ))}
            </group>
          ))}
          {/* The flags on top of the arch */}
          <mesh position={[0, 1.16, 0]}>
            <boxGeometry args={[0.03, 0.18, 0.03]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#f8fafc" emissiveIntensity={beacon * 0.6} />
          </mesh>
        </group>
      );

    case 'opera_house':
      return (
        <group>
          {/* The sandstone podium on Bennelong Point */}
          <mesh position={[0, 0.09, 0]} castShadow>
            <boxGeometry args={[1.3, 0.18, 0.72]} />
            <meshStandardMaterial color="#c9a97a" roughness={0.85} />
          </mesh>
          {/* Two rows of white tiled shells, tallest at the harbour end, washed in light at night */}
          {[-0.17, 0.19].map((oz, row) =>
            [
              [0.38, 0.5],
              [0.08, 0.42],
              [-0.2, 0.32],
              [-0.42, 0.22],
            ].map(([ox, h], i) => (
              <mesh
                key={`${row}${i}`}
                position={[ox, 0.18, oz]}
                rotation={[0, 0, 0.32]}
                scale={[0.2, h * (row === 0 ? 1 : 0.8), 0.14]}
                castShadow
              >
                <sphereGeometry args={[1, 12, 8, Math.PI / 2, Math.PI, 0, Math.PI / 2]} />
                <meshStandardMaterial
                  color="#f8fafc"
                  roughness={0.35}
                  emissive="#fef9c3"
                  emissiveIntensity={lamp * 0.4}
                  side={DoubleSide}
                />
              </mesh>
            ))
          )}
        </group>
      );
    case 'costanera_center':
      return (
        <group>
          {/* Base retail podium */}
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[0.92, 0.32, 0.72]} />
            <meshStandardMaterial color="#334155" roughness={0.65} />
          </mesh>
          {/* Tapered glass-curtain Gran Torre Santiago shaft */}
          <mesh position={[0, 1.35, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.34, 2.25, 4]} />
            <meshStandardMaterial
              color="#7dd3fc"
              metalness={0.55}
              roughness={0.25}
              emissive="#38bdf8"
              emissiveIntensity={lamp * 0.45}
            />
          </mesh>
          {/* Illuminated crown and aviation beacon */}
          <mesh position={[0, 2.54, 0]}>
            <cylinderGeometry args={[0.09, 0.17, 0.18, 4]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#fb923c" emissiveIntensity={beacon * 0.9} />
          </mesh>
        </group>
      );
    case 'palacio_la_moneda':
      return (
        <group>
          {/* Neoclassical courtyard palace */}
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[1.32, 0.44, 0.76]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.7} emissive="#fef3c7" emissiveIntensity={lamp * 0.28} />
          </mesh>
          {/* Central entrance portico & pediment */}
          <mesh position={[0, 0.3, 0.4]} castShadow>
            <boxGeometry args={[0.42, 0.56, 0.1]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.6} emissive="#fde68a" emissiveIntensity={lamp * 0.35} />
          </mesh>
          {/* Warm terracotta roofline */}
          <mesh position={[0, 0.46, 0]}>
            <boxGeometry args={[1.36, 0.05, 0.8]} />
            <meshStandardMaterial color="#9a3412" roughness={0.8} />
          </mesh>
        </group>
      );
    case 'taipei_101':
      return (
        <group>
          {/* Podium mall */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.86, 0.28, 0.86]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
          {/* Base trunk */}
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.27, 0.44, 4]} />
            <meshStandardMaterial color="#5eead4" metalness={0.5} roughness={0.3} />
          </mesh>
          {/* Eight flared bamboo-joint sections, each wider at the top */}
          {Array.from({ length: 8 }, (_, i) => (
            <mesh key={i} position={[0, 0.86 + i * 0.25, 0]} castShadow>
              <cylinderGeometry args={[0.25, 0.18, 0.24, 4]} />
              <meshStandardMaterial
                color="#5eead4"
                metalness={0.55}
                roughness={0.25}
                emissive="#22d3ee"
                emissiveIntensity={lamp * (0.3 + (i % 2) * 0.15)}
              />
            </mesh>
          ))}
          {/* Crown and spire with aviation beacon */}
          <mesh position={[0, 2.9, 0]}>
            <cylinderGeometry args={[0.07, 0.14, 0.2, 4]} />
            <meshStandardMaterial color="#ccfbf1" emissive="#2dd4bf" emissiveIntensity={lamp * 0.6} />
          </mesh>
          <mesh position={[0, 3.25, 0]}>
            <cylinderGeometry args={[0.015, 0.03, 0.5, 6]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#f43f5e" emissiveIntensity={beacon * 0.9} />
          </mesh>
        </group>
      );
    case 'presidential_office_building':
      return (
        <group>
          {/* Red-brick wings with white stone banding */}
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[1.4, 0.4, 0.6]} />
            <meshStandardMaterial color="#b45309" roughness={0.75} emissive="#fcd34d" emissiveIntensity={lamp * 0.2} />
          </mesh>
          <mesh position={[0, 0.41, 0]}>
            <boxGeometry args={[1.44, 0.04, 0.64]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.7} />
          </mesh>
          {/* Central clock tower facing the boulevard */}
          <mesh position={[0, 0.7, 0.2]} castShadow>
            <boxGeometry args={[0.24, 0.62, 0.24]} />
            <meshStandardMaterial color="#c2410c" roughness={0.7} emissive="#fde68a" emissiveIntensity={lamp * 0.3} />
          </mesh>
          <mesh position={[0, 1.08, 0.2]} rotation={[0, Math.PI / 4, 0]}>
            <cylinderGeometry args={[0.02, 0.17, 0.16, 4]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fde68a" emissiveIntensity={beacon * 0.5} />
          </mesh>
        </group>
      );
    case 'duomo_milano':
      return (
        <group>
          {/* Candoglia-marble nave and aisles, the facade facing the piazza (+x) */}
          <mesh position={[0, 0.26, 0]} castShadow>
            <boxGeometry args={[1.5, 0.52, 0.66]} />
            <meshStandardMaterial color="#fdf2f8" roughness={0.6} emissive="#fbcfe8" emissiveIntensity={lamp * 0.3} />
          </mesh>
          {/* Transept */}
          <mesh position={[-0.2, 0.24, 0]} castShadow>
            <boxGeometry args={[0.36, 0.48, 0.92]} />
            <meshStandardMaterial color="#fce7f3" roughness={0.6} emissive="#fbcfe8" emissiveIntensity={lamp * 0.25} />
          </mesh>
          {/* Gabled facade: a triangle standing in the facade plane above the roofline */}
          <group position={[0.72, 0.52, 0]} scale={[1, 0.6, 1]}>
            <mesh rotation={[Math.PI / 4, 0, 0]} castShadow>
              <boxGeometry args={[0.06, 0.47, 0.47]} />
              <meshStandardMaterial color="#fdf2f8" roughness={0.6} />
            </mesh>
          </group>
          {/* Forest of pinnacles along both flanks */}
          {[-0.6, -0.3, 0, 0.3, 0.6].flatMap((x) =>
            [-0.3, 0.3].map((z) => (
              <mesh key={`${x}:${z}`} position={[x, 0.66, z]}>
                <coneGeometry args={[0.035, 0.28, 5]} />
                <meshStandardMaterial color="#fdf2f8" roughness={0.55} />
              </mesh>
            ))
          )}
          {/* Crossing spire */}
          <mesh position={[-0.2, 0.86, 0]} castShadow>
            <coneGeometry args={[0.09, 0.68, 8]} />
            <meshStandardMaterial color="#fdf2f8" roughness={0.55} />
          </mesh>
          {/* The gilded Madonnina on top */}
          <mesh position={[-0.2, 1.24, 0]}>
            <sphereGeometry args={[0.05, 10, 8]} />
            <meshStandardMaterial color="#facc15" metalness={0.8} roughness={0.25} emissive="#fbbf24" emissiveIntensity={beacon * 0.9} />
          </mesh>
        </group>
      );
    case 'bosco_verticale':
      return (
        <group>
          {/* Tower E (taller) and tower D */}
          {([
            [-0.28, 1.9],
            [0.32, 1.4],
          ] as const).map(([x, h]) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, h / 2, 0]} castShadow>
                <boxGeometry args={[0.38, h, 0.38]} />
                <meshStandardMaterial color="#cbd5e1" roughness={0.55} emissive="#fde68a" emissiveIntensity={lamp * 0.35} />
              </mesh>
              {/* Staggered planted balconies on all four faces, all below the roof */}
              {Array.from({ length: Math.round((h - 0.12) / 0.22) }, (_, i) => (
                <mesh key={i} position={[i % 2 ? 0.1 : -0.1, 0.18 + i * 0.22, i % 2 ? 0.2 : -0.2]}>
                  <boxGeometry args={[0.34, 0.1, 0.12]} />
                  <meshStandardMaterial color={i % 3 ? '#16a34a' : '#4d7c0f'} roughness={0.9} />
                </mesh>
              ))}
              {Array.from({ length: Math.round((h - 0.12) / 0.22) }, (_, i) => 0.29 + i * 0.22)
                .filter((y) => y + 0.05 <= h - 0.04)
                .map((y, i) => (
                  <mesh key={`x${i}`} position={[i % 2 ? -0.2 : 0.2, y, i % 2 ? 0.1 : -0.1]}>
                    <boxGeometry args={[0.12, 0.1, 0.34]} />
                    <meshStandardMaterial color={i % 3 ? '#15803d' : '#4d7c0f'} roughness={0.9} />
                  </mesh>
                ))}
            </group>
          ))}
          {/* Aviation beacon */}
          <mesh position={[-0.28, 1.95, 0]}>
            <sphereGeometry args={[0.04, 8, 6]} />
            <meshStandardMaterial color="#fecaca" emissive="#ef4444" emissiveIntensity={beacon} />
          </mesh>
        </group>
      );
  }
};

export const LANDMARK_NAMES: Readonly<Record<LandmarkKind, Readonly<Record<LocaleCode, string>>>> = {
  namsan_tower: {
    ko: 'N서울타워',
    en: 'N Seoul Tower',
    ja: 'Nソウルタワー',
    'zh-CN': 'N首尔塔',
    'zh-TW': 'N首爾塔',
    ru: 'Башня N Сеул',
    de: 'N Seoul Tower',
    hi: 'एन सियोल टावर',
    es: 'Torre N de Seúl',
    th: 'หอคอยเอ็นโซล',
    fr: 'Tour N Séoul',
    ar: 'برج إن سيول',
    pt: 'Torre N Seoul',
    it: 'N Seoul Tower',
  },
  lotte_tower: {
    ko: '롯데월드타워',
    en: 'Lotte World Tower',
    ja: 'ロッテワールドタワー',
    'zh-CN': '乐天世界塔',
    'zh-TW': '樂天世界塔',
    ru: 'Lotte World Tower',
    de: 'Lotte World Tower',
    hi: 'लोटे वर्ल्ड टावर',
    es: 'Lotte World Tower',
    th: 'ล็อตเต้เวิลด์ทาวเวอร์',
    fr: 'Lotte World Tower',
    ar: 'برج لوتي وورلد',
    pt: 'Lotte World Tower',
    it: 'Lotte World Tower',
  },
  gwanghwamun: {
    ko: '광화문',
    en: 'Gwanghwamun',
    ja: '光化門',
    'zh-CN': '光化门',
    'zh-TW': '光化門',
    ru: 'Кванхвамун',
    de: 'Gwanghwamun',
    hi: 'ग्वांगह्वामुन',
    es: 'Gwanghwamun',
    th: 'ประตูควังฮวามุน',
    fr: 'Gwanghwamun',
    ar: 'بوابة غوانغهوامون',
    pt: 'Gwanghwamun',
    it: 'Gwanghwamun',
  },
  kokyo: {
    ko: '고쿄(황거)',
    en: 'Imperial Palace',
    ja: '皇居',
    'zh-CN': '皇居',
    'zh-TW': '皇居',
    ru: 'Императорский дворец',
    de: 'Kaiserpalast',
    hi: 'इंपीरियल पैलेस',
    es: 'Palacio Imperial',
    th: 'พระราชวังหลวงโตเกียว',
    fr: 'Palais impérial de Tokyo',
    ar: 'القصر الإمبراطوري',
    pt: 'Palácio Imperial de Tóquio',
    it: 'Palazzo imperiale di Tokyo',
  },
  tokyo_tower: {
    ko: '도쿄타워',
    en: 'Tokyo Tower',
    ja: '東京タワー',
    'zh-CN': '东京塔',
    'zh-TW': '東京鐵塔',
    ru: 'Токийская башня',
    de: 'Tokyo Tower',
    hi: 'टोक्यो टावर',
    es: 'Torre de Tokio',
    th: 'โตเกียวทาวเวอร์',
    fr: 'Tour de Tokyo',
    ar: 'برج طوكيو',
    pt: 'Torre de Tóquio',
    it: 'Torre di Tokyo',
  },
  skytree: {
    ko: '도쿄 스카이트리',
    en: 'Tokyo Skytree',
    ja: '東京スカイツリー',
    'zh-CN': '东京晴空塔',
    'zh-TW': '東京晴空塔',
    ru: 'Токийское небесное дерево',
    de: 'Tokyo Skytree',
    hi: 'टोक्यो स्काईट्री',
    es: 'Tokyo Skytree',
    th: 'โตเกียวสกายทรี',
    fr: 'Tokyo Skytree',
    ar: 'برج طوكيو سكاي تري',
    pt: 'Tokyo Skytree',
    it: 'Tokyo Skytree',
  },
  forbidden_city: {
    ko: '자금성',
    en: 'Forbidden City',
    ja: '紫禁城',
    'zh-CN': '故宫',
    'zh-TW': '紫禁城',
    ru: 'Запретный город',
    de: 'Verbotene Stadt',
    hi: 'फ़ॉरबिडन सिटी',
    es: 'Ciudad Prohibida',
    th: 'พระราชวังต้องห้าม',
    fr: 'Cité interdite',
    ar: 'المدينة المحرمة',
    pt: 'Cidade Proibida',
    it: 'Città Proibita',
  },
  temple_of_heaven: {
    ko: '천단(기년전)',
    en: 'Temple of Heaven',
    ja: '天壇',
    'zh-CN': '天坛',
    'zh-TW': '天壇',
    ru: 'Храм Неба',
    de: 'Himmelstempel',
    hi: 'टेम्पल ऑफ़ हेवन',
    es: 'Templo del Cielo',
    th: 'หอฟ้าเทียนถาน',
    fr: 'Temple du Ciel',
    ar: 'معبد السماء',
    pt: 'Templo do Céu',
    it: 'Tempio del Cielo',
  },
  st_basils: {
    ko: '성 바실리 대성당',
    en: "St. Basil's Cathedral",
    ja: '聖ワシリイ大聖堂',
    'zh-CN': '圣瓦西里大教堂',
    'zh-TW': '聖瓦西里大教堂',
    ru: 'Собор Василия Блаженного',
    de: 'Basilius-Kathedrale',
    hi: 'सेंट बेसिल कैथेड्रल',
    es: 'Catedral de San Basilio',
    th: 'มหาวิหารเซนต์บาซิล',
    fr: 'Cathédrale Saint-Basile',
    ar: 'كاتدرائية القديس باسيل',
    pt: 'Catedral de São Basílio',
    it: 'Cattedrale di San Basilio',
  },
  msu_tower: {
    ko: '모스크바 국립대',
    en: 'Moscow State Univ.',
    ja: 'モスクワ国立大学',
    'zh-CN': '莫斯科国立大学',
    'zh-TW': '莫斯科國立大學',
    ru: 'МГУ',
    de: 'Lomonossow-Uni',
    hi: 'मॉस्को स्टेट यूनिवर्सिटी',
    es: 'Universidad de Moscú',
    th: 'มหาวิทยาลัยแห่งรัฐมอสโก',
    fr: 'Université d’État de Moscou',
    ar: 'جامعة موسكو الحكومية',
    pt: 'Universidade de Moscou',
    it: 'Università statale di Mosca',
  },
  marina_bay_sands: {
    ko: '마리나 베이 샌즈',
    en: 'Marina Bay Sands',
    ja: 'マリーナベイ・サンズ',
    'zh-CN': '滨海湾金沙',
    'zh-TW': '濱海灣金沙',
    ru: 'Marina Bay Sands',
    de: 'Marina Bay Sands',
    hi: 'मरीना बे सैंड्स',
    es: 'Marina Bay Sands',
    th: 'มารีนาเบย์แซนส์',
    fr: 'Marina Bay Sands',
    ar: 'مارينا باي ساندز',
    pt: 'Marina Bay Sands',
    it: 'Marina Bay Sands',
  },
  supertrees: {
    ko: '슈퍼트리 그로브',
    en: 'Supertree Grove',
    ja: 'スーパーツリー',
    'zh-CN': '擎天树丛',
    'zh-TW': '擎天樹叢',
    ru: 'Роща супердеревьев',
    de: 'Supertree Grove',
    hi: 'सुपरट्री ग्रोव',
    es: 'Supertree Grove',
    th: 'ซูเปอร์ทรีโกรฟ',
    fr: 'Supertrees de Gardens by the Bay',
    ar: 'بستان سوبرتري',
    pt: 'Supertree Grove',
    it: 'Supertree Grove',
  },
  big_ben: {
    ko: '빅벤',
    en: 'Big Ben',
    ja: 'ビッグ・ベン',
    'zh-CN': '大本钟',
    'zh-TW': '大笨鐘',
    ru: 'Биг-Бен',
    de: 'Big Ben',
    hi: 'बिग बेन',
    es: 'Big Ben',
    th: 'บิ๊กเบน',
    fr: 'Big Ben',
    ar: 'بيغ بن',
    pt: 'Big Ben',
    it: 'Big Ben',
  },
  london_eye: {
    ko: '런던아이',
    en: 'London Eye',
    ja: 'ロンドン・アイ',
    'zh-CN': '伦敦眼',
    'zh-TW': '倫敦眼',
    ru: 'Лондонский глаз',
    de: 'London Eye',
    hi: 'लंदन आई',
    es: 'London Eye',
    th: 'ลอนดอนอาย',
    fr: 'London Eye',
    ar: 'عين لندن',
    pt: 'London Eye',
    it: 'London Eye',
  },
  brandenburg_gate: {
    ko: '브란덴부르크 문',
    en: 'Brandenburg Gate',
    ja: 'ブランデンブルク門',
    'zh-CN': '勃兰登堡门',
    'zh-TW': '布蘭登堡門',
    ru: 'Бранденбургские ворота',
    de: 'Brandenburger Tor',
    hi: 'ब्रांडेनबुर्ग गेट',
    es: 'Puerta de Brandeburgo',
    th: 'ประตูบรันเดินบวร์ค',
    fr: 'Porte de Brandebourg',
    ar: 'بوابة براندنبورغ',
    pt: 'Portão de Brandemburgo',
    it: 'Porta di Brandeburgo',
  },
  fernsehturm: {
    ko: '베를린 TV탑',
    en: 'Berlin TV Tower',
    ja: 'ベルリンテレビ塔',
    'zh-CN': '柏林电视塔',
    'zh-TW': '柏林電視塔',
    ru: 'Берлинская телебашня',
    de: 'Fernsehturm',
    hi: 'बर्लिन टीवी टावर',
    es: 'Torre de TV de Berlín',
    th: 'หอโทรทัศน์เบอร์ลิน',
    fr: 'Tour de télévision de Berlin',
    ar: 'برج تلفزيون برلين',
    pt: 'Torre de TV de Berlim',
    it: 'Torre della TV di Berlino',
  },
  india_gate: {
    ko: '인디아 게이트',
    en: 'India Gate',
    ja: 'インド門',
    'zh-CN': '印度门',
    'zh-TW': '印度門',
    ru: 'Ворота Индии',
    de: 'India Gate',
    hi: 'इंडिया गेट',
    es: 'Puerta de la India',
    th: 'ประตูอินเดีย',
    fr: 'India Gate',
    ar: 'بوابة الهند',
    pt: 'Portão da Índia',
    it: 'India Gate',
  },
  red_fort: {
    ko: '붉은 요새',
    en: 'Red Fort',
    ja: '赤い城',
    'zh-CN': '红堡',
    'zh-TW': '紅堡',
    ru: 'Красный форт',
    de: 'Rotes Fort',
    hi: 'लाल क़िला',
    es: 'Fuerte Rojo',
    th: 'ป้อมแดง',
    fr: 'Fort Rouge',
    ar: 'القلعة الحمراء',
    pt: 'Forte Vermelho',
    it: 'Forte Rosso',
  },
  palacio_real: {
    ko: '마드리드 왕궁',
    en: 'Royal Palace',
    ja: 'マドリード王宮',
    'zh-CN': '马德里王宫',
    'zh-TW': '馬德里王宮',
    ru: 'Королевский дворец',
    de: 'Königspalast',
    hi: 'रॉयल पैलेस',
    es: 'Palacio Real',
    th: 'พระราชวังหลวงมาดริด',
    fr: 'Palais royal de Madrid',
    ar: 'القصر الملكي في مدريد',
    pt: 'Palácio Real de Madri',
    it: 'Palazzo Reale di Madrid',
  },
  puerta_de_alcala: {
    ko: '알칼라 문',
    en: 'Puerta de Alcalá',
    ja: 'アルカラ門',
    'zh-CN': '阿尔卡拉门',
    'zh-TW': '阿爾卡拉門',
    ru: 'Ворота Алькала',
    de: 'Puerta de Alcalá',
    hi: 'पुएर्ता दे अल्काला',
    es: 'Puerta de Alcalá',
    th: 'ประตูอัลกาลา',
    fr: 'Puerta de Alcalá',
    ar: 'بوابة ألكالا',
    pt: 'Puerta de Alcalá',
    it: 'Puerta de Alcalá',
  },
  empire_state: {
    ko: '엠파이어 스테이트 빌딩',
    en: 'Empire State Building',
    ja: 'エンパイア・ステート・ビルディング',
    'zh-CN': '帝国大厦',
    'zh-TW': '帝國大廈',
    ru: 'Эмпайр-стейт-билдинг',
    de: 'Empire State Building',
    hi: 'एम्पायर स्टेट बिल्डिंग',
    es: 'Empire State Building',
    th: 'ตึกเอ็มไพร์สเตต',
    fr: 'Empire State Building',
    ar: 'مبنى إمباير ستيت',
    pt: 'Empire State Building',
    it: 'Empire State Building',
  },
  brooklyn_bridge: {
    ko: '브루클린 다리',
    en: 'Brooklyn Bridge',
    ja: 'ブルックリン橋',
    'zh-CN': '布鲁克林大桥',
    'zh-TW': '布魯克林大橋',
    ru: 'Бруклинский мост',
    de: 'Brooklyn Bridge',
    hi: 'ब्रुकलिन ब्रिज',
    es: 'Puente de Brooklyn',
    th: 'สะพานบรุกลิน',
    fr: 'Pont de Brooklyn',
    ar: 'جسر بروكلين',
    pt: 'Ponte do Brooklyn',
    it: 'Ponte di Brooklyn',
  },
  wat_arun: {
    ko: '왓아룬',
    en: 'Wat Arun',
    ja: 'ワット・アルン',
    'zh-CN': '郑王庙',
    'zh-TW': '鄭王廟',
    ru: 'Ват Арун',
    de: 'Wat Arun',
    hi: 'वाट अरुण',
    es: 'Wat Arun',
    th: 'วัดอรุณราชวราราม',
    fr: 'Wat Arun',
    ar: 'معبد وات أرون',
    pt: 'Wat Arun',
    it: 'Wat Arun',
  },
  democracy_monument: {
    ko: '민주기념탑',
    en: 'Democracy Monument',
    ja: '民主記念塔',
    'zh-CN': '民主纪念碑',
    'zh-TW': '民主紀念碑',
    ru: 'Монумент демократии',
    de: 'Demokratiedenkmal',
    hi: 'लोकतंत्र स्मारक',
    es: 'Monumento a la Democracia',
    th: 'อนุสาวรีย์ประชาธิปไตย',
    fr: 'Monument de la Démocratie',
    ar: 'نصب الديمقراطية',
    pt: 'Monumento à Democracia',
    it: 'Monumento alla Democrazia',
  },
  angel_independencia: {
    ko: '독립기념탑(엘 앙헬)',
    en: 'Angel of Independence',
    ja: '独立記念塔(エル・アンヘル)',
    'zh-CN': '独立天使纪念碑',
    'zh-TW': '獨立天使紀念碑',
    ru: 'Ангел Независимости',
    de: 'Unabhängigkeitsengel',
    hi: 'स्वतंत्रता का देवदूत',
    es: 'Ángel de la Independencia',
    th: 'อนุสาวรีย์เทวดาแห่งอิสรภาพ',
    fr: 'Ange de l’Indépendance',
    ar: 'ملاك الاستقلال',
    pt: 'Anjo da Independência',
    it: "Angelo dell'Indipendenza",
  },
  torre_latinoamericana: {
    ko: '라틴아메리카 타워',
    en: 'Torre Latinoamericana',
    ja: 'ラテンアメリカタワー',
    'zh-CN': '拉丁美洲塔',
    'zh-TW': '拉丁美洲塔',
    ru: 'Латиноамериканская башня',
    de: 'Torre Latinoamericana',
    hi: 'तोरे लातिनोअमेरिकाना',
    es: 'Torre Latinoamericana',
    th: 'ตอร์เรลาตีโนอาเมริกานา',
    fr: 'Torre Latinoamericana',
    ar: 'برج أمريكا اللاتينية',
    pt: 'Torre Latino-Americana',
    it: 'Torre Latinoamericana',
  },
  eiffel_tower: {
    ko: '에펠탑',
    en: 'Eiffel Tower',
    ja: 'エッフェル塔',
    'zh-CN': '埃菲尔铁塔',
    'zh-TW': '艾菲爾鐵塔',
    ru: 'Эйфелева башня',
    de: 'Eiffelturm',
    hi: 'एफ़िल टॉवर',
    es: 'Torre Eiffel',
    th: 'หอไอเฟล',
    fr: 'Tour Eiffel',
    ar: 'برج إيفل',
    pt: 'Torre Eiffel',
    it: 'Torre Eiffel',
  },
  sacre_coeur: {
    ko: '사크레쾨르 대성당',
    en: 'Sacré-Cœur',
    ja: 'サクレ・クール寺院',
    'zh-CN': '圣心大教堂',
    'zh-TW': '聖心堂',
    ru: 'Базилика Сакре-Кёр',
    de: 'Sacré-Cœur',
    hi: 'सेक्रे-कर बेसिलिका',
    es: 'Sacré-Cœur',
    th: 'มหาวิหารซาเกรเกอร์',
    fr: 'Sacré-Cœur',
    ar: 'بازيليكا القلب الأقدس',
    pt: 'Sacré-Cœur',
    it: 'Sacré-Cœur',
  },
  kingdom_centre: {
    ko: '킹덤 센터',
    en: 'Kingdom Centre',
    ja: 'キングダム・センター',
    'zh-CN': '王国中心',
    'zh-TW': '王國中心',
    ru: 'Кингдом-центр',
    de: 'Kingdom Centre',
    hi: 'किंगडम सेंटर',
    es: 'Kingdom Centre',
    th: 'คิงดอมเซ็นเตอร์',
    fr: 'Kingdom Centre',
    ar: 'برج المملكة',
    pt: 'Kingdom Centre',
    it: 'Kingdom Centre',
  },
  masmak: {
    ko: '마스막 요새',
    en: 'Masmak Fortress',
    ja: 'マスマク城',
    'zh-CN': '马斯马克堡',
    'zh-TW': '馬斯馬克堡',
    ru: 'Крепость Масмак',
    de: 'Masmak-Festung',
    hi: 'मसमक क़िला',
    es: 'Fortaleza de Masmak',
    th: 'ป้อมมัสมัก',
    fr: 'Fort de Masmak',
    ar: 'قصر المصمك',
    pt: 'Forte de Masmak',
    it: 'Forte Masmak',
  },
  cairo_tower: {
    ko: '카이로 타워',
    en: 'Cairo Tower',
    ja: 'カイロタワー',
    'zh-CN': '开罗塔',
    'zh-TW': '開羅塔',
    ru: 'Каирская башня',
    de: 'Cairo Tower',
    hi: 'काहिरा टॉवर',
    es: 'Torre de El Cairo',
    th: 'หอคอยไคโร',
    fr: 'Tour du Caire',
    ar: 'برج القاهرة',
    pt: 'Torre do Cairo',
    it: 'Torre del Cairo',
  },
  felucca: {
    ko: '나일강 펠루카',
    en: 'Felucca on the Nile',
    ja: 'ナイル川のファルーカ',
    'zh-CN': '尼罗河三角帆船',
    'zh-TW': '尼羅河三角帆船',
    ru: 'Фелука на Ниле',
    de: 'Feluke auf dem Nil',
    hi: 'नील नदी पर फ़लूका',
    es: 'Faluca en el Nilo',
    th: 'เรือเฟลุกกาบนแม่น้ำไนล์',
    fr: 'Felouque sur le Nil',
    ar: 'فلوكة في النيل',
    pt: 'Faluca no Nilo',
    it: 'Feluca sul Nilo',
  },
  pyramids: {
    ko: '기자 피라미드',
    en: 'Pyramids of Giza',
    ja: 'ギザの三大ピラミッド',
    'zh-CN': '吉萨金字塔',
    'zh-TW': '吉薩金字塔',
    ru: 'Пирамиды Гизы',
    de: 'Pyramiden von Gizeh',
    hi: 'गीज़ा के पिरामिड',
    es: 'Pirámides de Guiza',
    th: 'พีระมิดแห่งกีซา',
    fr: 'Pyramides de Gizeh',
    ar: 'أهرامات الجيزة',
    pt: 'Pirâmides de Gizé',
    it: 'Piramidi di Giza',
  },
  iconic_tower: {
    ko: '아이코닉 타워',
    en: 'Iconic Tower',
    ja: 'アイコニック・タワー',
    'zh-CN': '标志塔',
    'zh-TW': '標誌塔',
    ru: 'Iconic Tower',
    de: 'Iconic Tower',
    hi: 'आइकॉनिक टॉवर',
    es: 'Iconic Tower',
    th: 'ไอคอนิกทาวเวอร์',
    fr: 'Iconic Tower',
    ar: 'البرج الأيقوني',
    pt: 'Iconic Tower',
    it: 'Iconic Tower',
  },
  hassan_ii_mosque: {
    ko: '하산 2세 모스크',
    en: 'Hassan II Mosque',
    ja: 'ハッサン2世モスク',
    'zh-CN': '哈桑二世清真寺',
    'zh-TW': '哈桑二世清真寺',
    ru: 'Мечеть Хасана II',
    de: 'Hassan-II.-Moschee',
    hi: 'हसन द्वितीय मस्जिद',
    es: 'Mezquita Hassan II',
    th: 'มัสยิดฮัสซันที่ 2',
    fr: 'Mosquée Hassan II',
    ar: 'مسجد الحسن الثاني',
    pt: 'Mesquita Hassan II',
    it: 'Moschea di Hassan II',
  },
  twin_center: {
    ko: '트윈 센터',
    en: 'Twin Center',
    ja: 'ツインセンター',
    'zh-CN': '双子中心',
    'zh-TW': '雙子中心',
    ru: 'Твин-центр',
    de: 'Twin Center',
    hi: 'ट्विन सेंटर',
    es: 'Twin Center',
    th: 'ทวินเซ็นเตอร์',
    fr: 'Twin Center',
    ar: 'توين سنتر',
    pt: 'Twin Center',
    it: 'Twin Center',
  },
  ponte_estaiada: {
    ko: '옥타비우 프리아스 지 올리베이라 다리',
    en: 'Octávio Frias de Oliveira Bridge',
    ja: 'オクタビオ・フリアス・デ・オリヴェイラ橋',
    'zh-CN': '奥克塔维奥·弗里亚斯·德奥利维拉大桥',
    'zh-TW': '奧克塔維奧·弗里亞斯·德奧利維拉大橋',
    ru: 'Мост Октавиу Фриаса ди Оливейры',
    de: 'Ponte Octávio Frias de Oliveira',
    hi: 'ओक्टावियो फ्रियास डी ओलिवेरा पुल',
    es: 'Puente Octávio Frias de Oliveira',
    th: 'สะพานออกตาวีอู ฟรีอัส จี โอลีเวย์รา',
    fr: 'Pont Octávio Frias de Oliveira',
    ar: 'جسر أوكتافيو فرياس دي أوليفيرا',
    pt: 'Ponte Estaiada',
    it: 'Ponte Octávio Frias de Oliveira',
  },
  masp: {
    ko: '상파울루 미술관 (MASP)',
    en: 'São Paulo Museum of Art (MASP)',
    ja: 'サンパウロ美術館 (MASP)',
    'zh-CN': '圣保罗艺术博物馆 (MASP)',
    'zh-TW': '聖保羅美術館 (MASP)',
    ru: 'Художественный музей Сан-Паулу (MASP)',
    de: 'Kunstmuseum São Paulo (MASP)',
    hi: 'साओ पाउलो कला संग्रहालय (MASP)',
    es: 'Museo de Arte de São Paulo (MASP)',
    th: 'พิพิธภัณฑ์ศิลปะเซาเปาลู (MASP)',
    fr: "Musée d'art de São Paulo (MASP)",
    ar: 'متحف ساو باولو للفنون (MASP)',
    pt: 'MASP',
    it: 'MASP',
  },
  harbour_bridge: {
    ko: '시드니 하버 브리지',
    en: 'Sydney Harbour Bridge',
    ja: 'シドニー・ハーバーブリッジ',
    'zh-CN': '悉尼海港大桥',
    'zh-TW': '雪梨港灣大橋',
    ru: 'Харбор-Бридж',
    de: 'Sydney Harbour Bridge',
    hi: 'सिडनी हार्बर ब्रिज',
    es: 'Puente de la bahía de Sídney',
    th: 'สะพานซิดนีย์ฮาร์เบอร์',
    fr: 'Sydney Harbour Bridge',
    ar: 'جسر ميناء سيدني',
    pt: 'Ponte da Baía de Sydney',
    it: 'Sydney Harbour Bridge',
  },
  opera_house: {
    ko: '시드니 오페라 하우스',
    en: 'Sydney Opera House',
    ja: 'シドニー・オペラハウス',
    'zh-CN': '悉尼歌剧院',
    'zh-TW': '雪梨歌劇院',
    ru: 'Сиднейский оперный театр',
    de: 'Sydney Opera House',
    hi: 'सिडनी ओपेरा हाउस',
    es: 'Ópera de Sídney',
    th: 'โรงอุปรากรซิดนีย์',
    fr: 'Opéra de Sydney',
    ar: 'دار أوبرا سيدني',
    pt: 'Ópera de Sydney',
    it: "Teatro dell'Opera di Sydney",
  },
  costanera_center: {
    ko: '코스타네라 센터',
    en: 'Costanera Center',
    ja: 'コスタネラ・センター',
    'zh-CN': '科斯塔内拉中心',
    'zh-TW': '科斯塔內拉中心',
    ru: 'Костанера-Центр',
    de: 'Costanera Center',
    hi: 'कोस्तानेरा सेंटर',
    es: 'Costanera Center',
    th: 'กอสตาเนราเซนเตอร์',
    fr: 'Costanera Center',
    ar: 'كوستانيرا سنتر',
    pt: 'Costanera Center',
    it: 'Costanera Center',
  },
  palacio_la_moneda: {
    ko: '라 모네다 궁전',
    en: 'Palacio de La Moneda',
    ja: 'ラ・モネダ宮殿',
    'zh-CN': '拉莫内达宫',
    'zh-TW': '拉莫內達宮',
    ru: 'Дворец Ла-Монеда',
    de: 'Palacio de La Moneda',
    hi: 'ला मोनेदा पैलेस',
    es: 'Palacio de La Moneda',
    th: 'ทำเนียบลาโมเนดา',
    fr: 'Palais de La Moneda',
    ar: 'قصر لا مونيدا',
    pt: 'Palácio de La Moneda',
    it: 'Palazzo della Moneda',
  },
  duomo_milano: {
    ko: '밀라노 대성당',
    en: 'Milan Cathedral',
    ja: 'ミラノ大聖堂',
    'zh-CN': '米兰大教堂',
    'zh-TW': '米蘭大教堂',
    ru: 'Миланский собор',
    de: 'Mailänder Dom',
    hi: 'मिलान कैथेड्रल',
    es: 'Catedral de Milán',
    th: 'มหาวิหารมิลาน',
    fr: 'Cathédrale de Milan',
    ar: 'كاتدرائية ميلانو',
    pt: 'Catedral de Milão',
    it: 'Duomo di Milano',
  },
  bosco_verticale: {
    ko: '보스코 베르티칼레',
    en: 'Bosco Verticale',
    ja: 'ボスコ・ヴェルティカーレ',
    'zh-CN': '垂直森林',
    'zh-TW': '垂直森林',
    ru: 'Вертикальный лес',
    de: 'Bosco Verticale',
    hi: 'बोस्को वर्टिकाले',
    es: 'Bosco Verticale',
    th: 'บอสโก แวร์ติกาเล',
    fr: 'Bosco Verticale',
    ar: 'الغابة العمودية',
    pt: 'Bosco Verticale',
    it: 'Bosco Verticale',
  },
  taipei_101: {
    ko: '타이베이 101',
    en: 'Taipei 101',
    ja: '台北101',
    'zh-CN': '台北101',
    'zh-TW': '台北101',
    ru: 'Тайбэй 101',
    de: 'Taipei 101',
    hi: 'ताइपे 101',
    es: 'Taipei 101',
    th: 'ไทเป 101',
    fr: 'Taipei 101',
    ar: 'تايبيه 101',
    pt: 'Taipei 101',
    it: 'Taipei 101',
  },
  presidential_office_building: {
    ko: '중화민국 총통부',
    en: 'Presidential Office Building',
    ja: '中華民国総統府',
    'zh-CN': '台北总统府',
    'zh-TW': '總統府',
    ru: 'Президентский дворец',
    de: 'Präsidialamt',
    hi: 'राष्ट्रपति कार्यालय भवन',
    es: 'Edificio de la Oficina Presidencial',
    th: 'ทำเนียบประธานาธิบดี',
    fr: 'Bâtiment du Bureau présidentiel',
    ar: 'مبنى المكتب الرئاسي',
    pt: 'Edifício do Gabinete Presidencial',
    it: 'Palazzo presidenziale',
  },
};

// Memoised so the eased glow (ISS-107) re-renders only the landmarks while day turns to night
export const CityLandmarks = React.memo(function CityLandmarks({
  mapId,
  locale,
  isMobile = false,
  nightGlow: nightGlowTarget,
  crownGlow: crownGlowTarget,
}: {
  mapId: string;
  locale: LocaleCode;
  isMobile?: boolean;
  nightGlow: number;
  crownGlow: number;
}) {
  const nightGlow = useEasedNumber(nightGlowTarget, FADE_RATE.act);
  const crownGlow = useEasedNumber(crownGlowTarget, FADE_RATE.act);
  const landmarks = CITY_LANDMARKS[mapId];
  if (!landmarks || landmarks.length === 0) return null;

  return (
    <group>
      {landmarks.map((lm) => (
        <group key={lm.id} position={[lm.x, 0, lm.z]}>
          <group rotation={[0, lm.rotationY ?? 0, 0]}>
            <LandmarkMesh kind={lm.id} nightGlow={nightGlow} crownGlow={crownGlow} />
          </group>
          {!isMobile && (
            <Html
              position={[0, 0.14, 0.68]}
              center
              distanceFactor={24}
              zIndexRange={[3, 0]}
              style={{ pointerEvents: 'none' }}
            >
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.62)',
                  color: 'rgba(254, 243, 199, 0.82)',
                  border: '1px solid rgba(250, 204, 21, 0.24)',
                  borderRadius: '4px',
                  padding: '1px 5px',
                  fontSize: '9.5px',
                  fontWeight: 600,
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                }}
              >
                {LANDMARK_NAMES[lm.id][locale] ?? LANDMARK_NAMES[lm.id].en}
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
});
