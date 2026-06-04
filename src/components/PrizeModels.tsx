/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import * as THREE from 'three';
import { Panda } from './Panda';
import { Rabbit } from './Rabbit';
import { Monkey } from './Monkey';
import { Bugdroid } from './Bugdroid';

interface PrizeModelProps {
  type: string;
  color: string;
  scale?: number;
}

// FOOD MODELS (Theme 0)
const BreadModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.5, 0.35, 0.4]} />
      <meshStandardMaterial color={color || "#e0a163"} roughness={0.7} />
    </mesh>
    {/* Crusto edges */}
    <mesh position={[-0.26, 0, 0]} castShadow>
      <boxGeometry args={[0.04, 0.4, 0.45]} />
      <meshStandardMaterial color="#885121" roughness={0.6} />
    </mesh>
    <mesh position={[0.26, 0, 0]} castShadow>
      <boxGeometry args={[0.04, 0.4, 0.45]} />
      <meshStandardMaterial color="#885121" roughness={0.6} />
    </mesh>
  </group>
);

const AppleModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.24, 16, 16]} />
      <meshStandardMaterial color={color || "#ea4335"} roughness={0.15} metalness={0.1} />
    </mesh>
    {/* Stem */}
    <mesh position={[0, 0.22, 0]} rotation={[0.1, 0, 0.2]} castShadow>
      <cylinderGeometry args={[0.015, 0.015, 0.12, 8]} />
      <meshStandardMaterial color="#5c4033" roughness={0.9} />
    </mesh>
    {/* Leaf */}
    <mesh position={[0.05, 0.23, 0]} rotation={[0.2, 0, -0.4]} castShadow>
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshStandardMaterial color="#34a853" roughness={0.5} />
    </mesh>
  </group>
);

const StrawberryModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    <mesh castShadow receiveShadow rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.25, 0.45, 12]} />
      <meshStandardMaterial color={color || "#ea4335"} roughness={0.3} />
    </mesh>
    {/* Green leafy top */}
    <mesh position={[0, 0.21, 0]} castShadow>
      <cylinderGeometry args={[0.12, 0.22, 0.04, 8]} />
      <meshStandardMaterial color="#34a853" roughness={0.4} />
    </mesh>
    {/* Little yellow seeds */}
    <mesh position={[0, 0.05, 0.18]} scale={[0.03, 0.05, 0.03]}>
      <sphereGeometry args={[0.1, 6, 6]} />
      <meshStandardMaterial color="#fbbc04" roughness={0.1} />
    </mesh>
    <mesh position={[0.1, -0.05, 0.14]} scale={[0.03, 0.05, 0.03]}>
      <sphereGeometry args={[0.1, 6, 6]} />
      <meshStandardMaterial color="#fbbc04" roughness={0.1} />
    </mesh>
    <mesh position={[-0.1, -0.05, 0.14]} scale={[0.03, 0.05, 0.03]}>
      <sphereGeometry args={[0.1, 6, 6]} />
      <meshStandardMaterial color="#fbbc04" roughness={0.1} />
    </mesh>
  </group>
);

const BananaModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    <mesh castShadow receiveShadow rotation={[0, 0, -Math.PI / 4]}>
      <torusGeometry args={[0.22, 0.08, 8, 16, Math.PI / 2]} />
      <meshStandardMaterial color={color || "#fbbc04"} roughness={0.4} />
    </mesh>
    {/* Browns ends */}
    <mesh position={[-0.16, 0.16, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
      <sphereGeometry args={[0.045, 8, 8]} />
      <meshStandardMaterial color="#5c4033" roughness={0.8} />
    </mesh>
    <mesh position={[0.16, -0.16, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
      <sphereGeometry args={[0.045, 8, 8]} />
      <meshStandardMaterial color="#5c4033" roughness={0.8} />
    </mesh>
  </group>
);

const DurianModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.26, 12, 12]} />
      <meshStandardMaterial color={color || "#8a9a5b"} roughness={0.8} />
    </mesh>
    {/* Spikes around the shell */}
    {[-0.2, 0, 0.2].map((x, idx) =>
      [-0.2, 0, 0.2].map((y, idy) =>
        [-0.2, 0, 0.2].map((z, idz) => {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 0.2) return null;
          return (
            <mesh key={`${idx}-${idy}-${idz}`} position={[x * 1.1, y * 1.1, z * 1.1]} rotation={[x, y, z]}>
              <coneGeometry args={[0.05, 0.12, 4]} />
              <meshStandardMaterial color="#d4af37" roughness={0.5} />
            </mesh>
          );
        })
      )
    )}
  </group>
);

const MilkModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    <mesh castShadow receiveShadow position={[0, -0.05, 0]}>
      <boxGeometry args={[0.3, 0.45, 0.3]} />
      <meshStandardMaterial color={color || "#ffffff"} roughness={0.2} />
    </mesh>
    {/* Blue top */}
    <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0]} castShadow>
      <coneGeometry args={[0.22, 0.12, 4]} />
      <meshStandardMaterial color="#4285f4" roughness={0.3} />
    </mesh>
  </group>
);

const ChocolateModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.55, 0.35, 0.08]} />
      <meshStandardMaterial color={color || "#3d2314"} roughness={0.8} />
    </mesh>
    {/* Wrap detail */}
    <mesh position={[0, 0.05, 0.01]} castShadow>
      <boxGeometry args={[0.57, 0.18, 0.09]} />
      <meshStandardMaterial color="#ea4335" roughness={0.3} />
    </mesh>
  </group>
);

const DonutModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[Math.PI / 4, 0, 0]}>
    <mesh castShadow receiveShadow>
      <torusGeometry args={[0.2, 0.1, 12, 24]} />
      <meshStandardMaterial color="#d2b48c" roughness={0.6} />
    </mesh>
    {/* Icing */}
    <mesh position={[0, 0, 0.02]} scale={[0.95, 0.95, 1.1]} castShadow>
      <torusGeometry args={[0.18, 0.08, 12, 24]} />
      <meshStandardMaterial color={color || "#ff69b4"} roughness={0.3} />
    </mesh>
  </group>
);

const GrapesModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    <mesh position={[0, 0.12, 0]} castShadow>
      <sphereGeometry args={[0.12, 8, 8]} />
      <meshStandardMaterial color={color || "#4b0082"} roughness={0.2} />
    </mesh>
    <mesh position={[-0.08, 0.02, 0.05]} castShadow>
      <sphereGeometry args={[0.12, 8, 8]} />
      <meshStandardMaterial color={color || "#4b0082"} roughness={0.2} />
    </mesh>
    <mesh position={[0.08, 0.02, 0.05]} castShadow>
      <sphereGeometry args={[0.12, 8, 8]} />
      <meshStandardMaterial color={color || "#4b0082"} roughness={0.2} />
    </mesh>
    <mesh position={[-0.07, -0.08, 0]} castShadow>
      <sphereGeometry args={[0.12, 8, 8]} />
      <meshStandardMaterial color={color || "#4b0082"} roughness={0.2} />
    </mesh>
    <mesh position={[0.07, -0.08, 0]} castShadow>
      <sphereGeometry args={[0.12, 8, 8]} />
      <meshStandardMaterial color={color || "#4b0082"} roughness={0.2} />
    </mesh>
    <mesh position={[0, -0.16, 0.05]} castShadow>
      <sphereGeometry args={[0.12, 8, 8]} />
      <meshStandardMaterial color={color || "#4b0082"} roughness={0.2} />
    </mesh>
    {/* Stem */}
    <mesh position={[0, 0.24, 0]} castShadow>
      <cylinderGeometry args={[0.012, 0.012, 0.15, 8]} />
      <meshStandardMaterial color="#34a853" roughness={0.9} />
    </mesh>
  </group>
);

const OrangeModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.24, 16, 16]} />
      <meshStandardMaterial color={color || "#f37a00"} roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.23, 0]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#553311" roughness={0.8} />
    </mesh>
  </group>
);

const WatermelonModel = ({ color }: { color: string }) => (
  <group scale={1.4}>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.26, 16, 16]} />
      <meshStandardMaterial color={color || "#1f5320"} roughness={0.3} />
    </mesh>
    {/* Dark Stripe detail */}
    <mesh scale={[1.02, 1.02, 0.1]} castShadow>
      <torusGeometry args={[0.25, 0.015, 8, 24]} />
      <meshStandardMaterial color="#0b240c" roughness={0.4} />
    </mesh>
  </group>
);


// TOY MODELS (Theme 1)
const ToyCarModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Car body */}
    <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
      <boxGeometry args={[0.55, 0.2, 0.3]} />
      <meshStandardMaterial color={color} roughness={0.2} />
    </mesh>
    {/* Cabin */}
    <mesh castShadow receiveShadow position={[-0.05, 0.2, 0]}>
      <boxGeometry args={[0.3, 0.15, 0.24]} />
      <meshStandardMaterial color="#111111" roughness={0.1} />
    </mesh>
    {/* Wheels */}
    {[-0.18, 0.18].map(x =>
      [-0.15, 0.15].map(z => (
        <mesh key={`${x}-${z}`} position={[x, -0.06, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.06, 12]} />
          <meshStandardMaterial color="#222" roughness={0.9} />
        </mesh>
      ))
    )}
  </group>
);

const ToyGunModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Barrel */}
    <mesh position={[0.1, 0.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
      <cylinderGeometry args={[0.055, 0.055, 0.45, 8]} />
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
    {/* Grip */}
    <mesh position={[-0.12, -0.08, 0]} rotation={[0, 0, -0.25]} castShadow receiveShadow>
      <boxGeometry args={[0.1, 0.25, 0.08]} />
      <meshStandardMaterial color="#333" roughness={0.6} />
    </mesh>
    {/* Tank / Fun element */}
    <mesh position={[-0.04, 0.15, 0]} castShadow>
      <sphereGeometry args={[0.09, 12, 12]} />
      <meshStandardMaterial color="#fbbc04" roughness={0.1} />
    </mesh>
  </group>
);

const DollModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    {/* Soft pink round doll body */}
    <mesh position={[0, -0.08, 0]} castShadow>
      <sphereGeometry args={[0.22, 12, 12]} />
      <meshStandardMaterial color={color || "#ffb6c1"} roughness={0.8} />
    </mesh>
    {/* Head */}
    <mesh position={[0, 0.18, 0]} castShadow>
      <sphereGeometry args={[0.18, 12, 12]} />
      <meshStandardMaterial color="#ffe4e1" roughness={0.8} />
    </mesh>
    {/* Eyes */}
    <mesh position={[-0.06, 0.2, 0.14]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#222" />
    </mesh>
    <mesh position={[0.06, 0.2, 0.14]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#222" />
    </mesh>
    {/* Hat/Ribbon */}
    <mesh position={[0, 0.32, 0]} castShadow>
      <sphereGeometry args={[0.06, 10, 10]} />
      <meshStandardMaterial color="#4285f4" />
    </mesh>
  </group>
);

const MirrorModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[Math.PI / 4, 0, 0]}>
    {/* Mirror Frame */}
    <mesh castShadow receiveShadow>
      <torusGeometry args={[0.2, 0.03, 10, 24]} />
      <meshStandardMaterial color={color || "#fd79a8"} roughness={0.3} />
    </mesh>
    {/* Glass Face */}
    <mesh position={[0, 0, 0.01]} scale={[1, 1, 0.1]} castShadow>
      <cylinderGeometry args={[0.18, 0.18, 0.1, 16]} />
      <meshStandardMaterial color="#e0f7fa" roughness={0.01} metalness={0.9} />
    </mesh>
    {/* Handle */}
    <mesh position={[0, -0.32, 0]} castShadow>
      <cylinderGeometry args={[0.025, 0.025, 0.3, 8]} />
      <meshStandardMaterial color={color || "#fd79a8"} roughness={0.3} />
    </mesh>
  </group>
);

const CombModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[0, 0, Math.PI / 4]}>
    {/* Back spine */}
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.45, 0.06, 0.05]} />
      <meshStandardMaterial color={color || "#a29bfe"} roughness={0.4} />
    </mesh>
    {/* Teeth */}
    {[-0.18, -0.12, -0.06, 0, 0.06, 0.12, 0.18].map((x, idx) => (
      <mesh key={idx} position={[x, -0.1, 0]} castShadow>
        <boxGeometry args={[0.015, 0.15, 0.03]} />
        <meshStandardMaterial color={color || "#a29bfe"} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

const WalletModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.45, 0.32, 0.12]} />
      <meshStandardMaterial color={color || "#8b5a2b"} roughness={0.7} metalness={0.1} />
    </mesh>
    {/* Gold bucklee border */}
    <mesh position={[0.12, 0, 0.055]} castShadow>
      <boxGeometry args={[0.06, 0.1, 0.03]} />
      <meshStandardMaterial color="#ffd700" roughness={0.2} metalness={0.8} />
    </mesh>
  </group>
);

const MakeupModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[0.26, 0.26, 0.08, 16]} />
      <meshStandardMaterial color={color || "#222222"} roughness={0.4} />
    </mesh>
    {/* Blush pink inner circle */}
    <mesh position={[0, 0.045, 0]} castShadow>
      <cylinderGeometry args={[0.2, 0.2, 0.02, 16]} />
      <meshStandardMaterial color="#ff69b4" roughness={0.9} />
    </mesh>
  </group>
);


// OCEAN MODELS (Theme 3)
const WhaleModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Huge teardrop body */}
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.24, 16, 16]} />
      <meshStandardMaterial color={color || "#4285f4"} roughness={0.3} />
    </mesh>
    {/* Tail assembly */}
    <group position={[-0.2, -0.06, 0]} rotation={[0, 0, 0.2]}>
      <mesh castShadow>
        <capsuleGeometry args={[0.07, 0.16, 8, 8]} />
        <meshStandardMaterial color={color || "#4285f4"} />
      </mesh>
      {/* Fin */}
      <mesh position={[-0.12, 0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.4, 2]} castShadow>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color={color || "#4285f4"} />
      </mesh>
    </group>
    {/* White underbelly */}
    <mesh position={[0, -0.12, 0.02]} scale={[0.85, 0.4, 0.85]} castShadow>
      <sphereGeometry args={[0.24, 12, 12]} />
      <meshStandardMaterial color="#f0f0f0" roughness={0.4} />
    </mesh>
  </group>
);

const SharkModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[0, Math.PI / 4, 0]}>
    {/* Streamlined main body */}
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.26, 16, 16]} />
      <meshStandardMaterial color={color || "#78909c"} roughness={0.2} />
    </mesh>
    {/* Dorsal fin */}
    <mesh position={[0, 0.22, 0]} rotation={[0.4, 0, 0.4]} castShadow>
      <coneGeometry args={[0.06, 0.18, 4]} />
      <meshStandardMaterial color={color || "#78909c"} roughness={0.2} />
    </mesh>
    {/* Tail */}
    <mesh position={[-0.24, -0.05, 0]} rotation={[0, 0, 0.6]} castShadow>
      <coneGeometry args={[0.07, 0.22, 4]} />
      <meshStandardMaterial color={color || "#78909c"} roughness={0.2} />
    </mesh>
  </group>
);

const StarfishModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[Math.PI / 4, 0, 0]}>
    {/* Center core */}
    <mesh castShadow>
      <sphereGeometry args={[0.13, 10, 10]} />
      <meshStandardMaterial color={color || "#ff7675"} roughness={0.5} />
    </mesh>
    {/* 5 star legs using cones */}
    {Array.from({ length: 5 }).map((_, i) => {
      const angle = (i * Math.PI * 2) / 5;
      return (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.18, Math.sin(angle) * 0.18, 0]}
          rotation={[0, 0, angle - Math.PI / 2]}
          castShadow
        >
          <coneGeometry args={[0.08, 0.26, 5]} />
          <meshStandardMaterial color={color || "#ff7675"} roughness={0.5} />
        </mesh>
      );
    })}
  </group>
);

const CrabModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Round flat shell orange-red */}
    <mesh castShadow>
      <sphereGeometry args={[0.22, 12, 12]} />
      <meshStandardMaterial color={color || "#ea4335"} roughness={0.3} />
    </mesh>
    {/* Pincers front */}
    <mesh position={[-0.18, 0.1, 0.13]} rotation={[0.3, 0, 0.4]} castShadow>
      <sphereGeometry args={[0.07, 8, 8]} />
      <meshStandardMaterial color={color || "#ea4335"} />
    </mesh>
    <mesh position={[0.18, 0.1, 0.13]} rotation={[0.3, 0, -0.4]} castShadow>
      <sphereGeometry args={[0.07, 8, 8]} />
      <meshStandardMaterial color={color || "#ea4335"} />
    </mesh>
    {/* Eyes popping out on short stems */}
    <mesh position={[-0.07, 0.24, 0.08]} castShadow>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshStandardMaterial color="#fff" />
    </mesh>
    <mesh position={[0.07, 0.24, 0.08]} castShadow>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshStandardMaterial color="#fff" />
    </mesh>
  </group>
);

const OctopusModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    {/* Big bulbous bald purple shell */}
    <mesh position={[0, 0.1, 0]} castShadow>
      <sphereGeometry args={[0.22, 16, 16]} />
      <meshStandardMaterial color={color || "#9c27b0"} roughness={0.3} />
    </mesh>
    {/* Squirting snout */}
    <mesh position={[0, 0.04, 0.18]} scale={[1, 0.7, 1]} castShadow>
      <sphereGeometry args={[0.045, 8, 8]} />
      <meshStandardMaterial color={color || "#9c27b0"} />
    </mesh>
    {/* 6 cozy short tentacles hugging below */}
    {Array.from({ length: 6 }).map((_, i) => {
      const angle = (i * Math.PI * 2) / 6;
      return (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.18, -0.15, Math.sin(angle) * 0.18]}
          castShadow
        >
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color={color || "#9c27b0"} />
        </mesh>
      );
    })}
  </group>
);

const TurtleModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Dark Green Dome Shell */}
    <mesh position={[0, 0.02, 0]} scale={[1.2, 0.7, 1.2]} castShadow receiveShadow>
      <sphereGeometry args={[0.21, 12, 12]} />
      <meshStandardMaterial color={color || "#2e7d32"} roughness={0.6} />
    </mesh>
    {/* Light Green Head */}
    <mesh position={[0.2, -0.02, 0]} castShadow>
      <sphereGeometry args={[0.08, 10, 10]} />
      <meshStandardMaterial color="#81c784" roughness={0.4} />
    </mesh>
    {/* Tiny Flippers */}
    {[-0.14, 0.14].map(x =>
      [-0.14, 0.14].map(z => (
        <mesh key={`${x}-${z}`} position={[x, -0.06, z]} scale={[1, 0.3, 1]} castShadow>
          <sphereGeometry args={[0.07, 6, 6]} />
          <meshStandardMaterial color="#81c784" />
        </mesh>
      ))
    )}
  </group>
);


// SPACE MODELS (Theme 4)
const PlanetModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[0.3, 0, 0.3]}>
    {/* Planet Core */}
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.21, 16, 16]} />
      <meshStandardMaterial color={color || "#ab47bc"} roughness={0.4} />
    </mesh>
    {/* Saturn Ring */}
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
      <torusGeometry args={[0.32, 0.025, 4, 24]} />
      <meshStandardMaterial color="#ffd54f" opacity={0.8} transparent roughness={0.1} />
    </mesh>
  </group>
);

const AstronautModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    {/* Main white body */}
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.28, 0.42, 0.22]} />
      <meshStandardMaterial color="#ffffff" roughness={0.2} />
    </mesh>
    {/* Glossy visor */}
    <mesh position={[0, 0.1, 0.12]} scale={[1, 0.65, 0.4]} castShadow>
      <sphereGeometry args={[0.11, 10, 10]} />
      <meshStandardMaterial color="#212121" roughness={0.01} metalness={0.9} />
    </mesh>
    {/* Red/Blue emblem dots */}
    <mesh position={[-0.06, -0.1, 0.12]} castShadow>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshStandardMaterial color={color || "#ea4335"} />
    </mesh>
  </group>
);

const RocketModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Red nose cone */}
    <mesh position={[0, 0.2, 0]} castShadow>
      <coneGeometry args={[0.12, 0.2, 12]} />
      <meshStandardMaterial color="#ea4335" roughness={0.3} />
    </mesh>
    {/* Main metallic body */}
    <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.12, 0.12, 0.4, 12]} />
      <meshStandardMaterial color={color || "#cfd8dc"} metalness={0.7} roughness={0.2} />
    </mesh>
    {/* Fin wings */}
    {Array.from({ length: 3 }).map((_, i) => {
      const angle = (i * Math.PI * 2) / 3;
      return (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.16, -0.22, Math.sin(angle) * 0.16]}
          rotation={[0, -angle, 0]}
          castShadow
        >
          <boxGeometry args={[0.04, 0.15, 0.12]} />
          <meshStandardMaterial color="#ea4335" />
        </mesh>
      );
    })}
  </group>
);

const UFOModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Saucer Outer ring */}
    <mesh castShadow receiveShadow scale={[1, 0.24, 1]}>
      <sphereGeometry args={[0.34, 16, 16]} />
      <meshStandardMaterial color={color || "#78909c"} metalness={0.8} roughness={0.2} />
    </mesh>
    {/* Domed visor */}
    <mesh position={[0, 0.08, 0]} castShadow>
      <sphereGeometry args={[0.15, 12, 12]} />
      <meshStandardMaterial color="#80deea" transparent opacity={0.65} roughness={0.01} />
    </mesh>
    {/* Inner green little details */}
    <mesh position={[0, 0.05, 0]} castShadow>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshStandardMaterial color="#34a853" />
    </mesh>
  </group>
);

const RobotModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    {/* Square block head */}
    <mesh position={[0, 0.16, 0]} castShadow>
      <boxGeometry args={[0.26, 0.22, 0.22]} />
      <meshStandardMaterial color={color || "#cfd8dc"} metalness={0.6} roughness={0.3} />
    </mesh>
    {/* Glowing visor */}
    <mesh position={[0, 0.18, 0.115]} castShadow>
      <boxGeometry args={[0.18, 0.05, 0.02]} />
      <meshStandardMaterial color="#fbbc04" roughness={0.05} />
    </mesh>
    {/* Body */}
    <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.3, 0.3, 0.24]} />
      <meshStandardMaterial color="#37474f" metalness={0.5} roughness={0.4} />
    </mesh>
  </group>
);

const AlienModel = ({ color }: { color: string }) => (
  <group scale={1.2}>
    {/* Oval big green head */}
    <mesh position={[0, 0.08, 0]} scale={[1.1, 1.4, 1.1]} castShadow>
      <sphereGeometry args={[0.2, 12, 12]} />
      <meshStandardMaterial color={color || "#a7ffeb"} roughness={0.4} />
    </mesh>
    {/* Huge anime black eyes */}
    <mesh position={[-0.08, 0.12, 0.14]} rotation={[0.2, 0.3, -0.2]} scale={[1, 1.3, 0.5]} castShadow>
      <sphereGeometry args={[0.065, 10, 10]} />
      <meshStandardMaterial color="#111" roughness={0.15} />
    </mesh>
    <mesh position={[0.08, 0.12, 0.14]} rotation={[0.2, -0.3, 0.2]} scale={[1, 1.3, 0.5]} castShadow>
      <sphereGeometry args={[0.065, 10, 10]} />
      <meshStandardMaterial color="#111" roughness={0.15} />
    </mesh>
  </group>
);


// MAGIC & GEM MODELS (Theme 5)
const RubyModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
    <mesh castShadow receiveShadow>
      <octahedronGeometry args={[0.25]} />
      <meshStandardMaterial color={color || "#ea4335"} roughness={0.05} metalness={0.9} />
    </mesh>
  </group>
);

const SapphireModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[0.5, 0, -0.3]}>
    <mesh castShadow receiveShadow>
      <octahedronGeometry args={[0.25]} />
      <meshStandardMaterial color={color || "#4285f4"} roughness={0.05} metalness={0.9} />
    </mesh>
  </group>
);

const DiamondModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[0, 0, Math.PI]}>
    <mesh castShadow receiveShadow>
      <coneGeometry args={[0.22, 0.34, 6]} />
      <meshStandardMaterial color={color || "#e0f7fa"} roughness={0.01} metalness={0.9} />
    </mesh>
  </group>
);

const WandModel = ({ color }: { color: string }) => (
  <group scale={1.3} rotation={[0, 0, -Math.PI / 4]}>
    {/* Staff handle */}
    <mesh castShadow>
      <cylinderGeometry args={[0.015, 0.015, 0.55, 8]} />
      <meshStandardMaterial color="#d4af37" metalness={0.7} roughness={0.2} />
    </mesh>
    {/* Glowing gem point */}
    <mesh position={[0, 0.31, 1e-3]} rotation={[1,1,0]} castShadow>
      <octahedronGeometry args={[0.07]} />
      <meshStandardMaterial color={color || "#e040fb"} roughness={0.1} />
    </mesh>
  </group>
);

const ChestModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Wood base box */}
    <mesh position={[0, -0.06, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.42, 0.24, 0.32]} />
      <meshStandardMaterial color={color || "#5d4037"} roughness={0.8} />
    </mesh>
    {/* Lid dome */}
    <mesh position={[0, 0.1, 0]} scale={[1, 0.6, 1]} castShadow>
      <sphereGeometry args={[0.21, 10, 10]} />
      <meshStandardMaterial color="#8d6e63" roughness={0.6} />
    </mesh>
    {/* Golden trim lock */}
    <mesh position={[0, 0.02, 0.165]} castShadow>
      <boxGeometry args={[0.05, 0.08, 0.02]} />
      <meshStandardMaterial color="#ffd54f" metalness={0.8} roughness={0.2} />
    </mesh>
  </group>
);

const CrownModel = ({ color }: { color: string }) => (
  <group scale={1.3}>
    {/* Ring */}
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[0.24, 0.24, 0.1, 16, 1, true]} />
      <meshStandardMaterial color={color || "#ffd54f"} metalness={0.9} roughness={0.15} side={THREE.DoubleSide} />
    </mesh>
    {/* Spikes using mini cones */}
    {Array.from({ length: 5 }).map((_, i) => {
      const angle = (i * Math.PI * 2) / 5;
      return (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.23, 0.1, Math.sin(angle) * 0.23]}
          rotation={[0.1, -angle, 0.1]}
          castShadow
        >
          <coneGeometry args={[0.04, 0.14, 4]} />
          <meshStandardMaterial color={color || "#ffd54f"} metalness={0.9} roughness={0.15} />
        </mesh>
      );
    })}
  </group>
);


// RARE MASCOTS (Theme specific high score, size scaled)
const GoldenAppleModel = () => (
  <group scale={1.5} rotation={[0, Math.PI / 4, 0]}>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.26, 16, 16]} />
      <meshStandardMaterial color="#ffd54f" roughness={0.05} metalness={0.95} />
    </mesh>
    <mesh position={[0, 0.25, 0]} rotation={[0.1, 0, 0.2]} castShadow>
      <cylinderGeometry args={[0.015, 0.015, 0.12, 8]} />
      <meshStandardMaterial color="#885121" roughness={0.9} />
    </mesh>
    {/* Shiny floating stars symbol */}
    <mesh position={[0.12, 0.12, 0.14]} rotation={[0, 0.2, 0]}>
      <octahedronGeometry args={[0.042]} />
      <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
    </mesh>
  </group>
);

const GoldenTrophyModel = () => (
  <group scale={1.4}>
    {/* Main Cup */}
    <mesh position={[0, 0.1, 0]} castShadow>
      <coneGeometry args={[0.18, 0.24, 12, 1, true]} />
      <meshStandardMaterial color="#ffd54f" metalness={0.9} roughness={0.1} side={THREE.DoubleSide} />
    </mesh>
    {/* Stem & base */}
    <mesh position={[0, -0.06, 0]} castShadow>
      <cylinderGeometry args={[0.04, 0.04, 0.1, 8]} />
      <meshStandardMaterial color="#ffb300" metalness={0.9} roughness={0.1} />
    </mesh>
    <mesh position={[0, -0.15, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.14, 0.08, 8]} />
      <meshStandardMaterial color="#3e2723" roughness={0.8} />
    </mesh>
  </group>
);

const BearModel = ({ color }: { color: string }) => (
  <group scale={1.25}>
    {/* Head */}
    <mesh position={[0, 0.2, 0]} castShadow>
      <sphereGeometry args={[0.27, 16, 16]} />
      <meshStandardMaterial color={color || "#8d6e63"} roughness={0.8} />
    </mesh>
    {/* Snout */}
    <mesh position={[0, 0.14, 0.2]} scale={[1.2, 0.8, 0.6]} castShadow>
      <sphereGeometry args={[0.08, 12, 12]} />
      <meshStandardMaterial color="#ffecb3" roughness={0.8} />
    </mesh>
    {/* Ears */}
    <mesh position={[-0.22, 0.38, 0]} castShadow>
      <sphereGeometry args={[0.08, 10, 10]} />
      <meshStandardMaterial color={color || "#8d6e63"} />
    </mesh>
    <mesh position={[0.22, 0.38, 0]} castShadow>
      <sphereGeometry args={[0.08, 10, 10]} />
      <meshStandardMaterial color={color || "#8d6e63"} />
    </mesh>
    {/* Eyes */}
    <mesh position={[-0.08, 0.23, 0.19]} castShadow>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshStandardMaterial color="#111" />
    </mesh>
    <mesh position={[0.08, 0.23, 0.19]} castShadow>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshStandardMaterial color="#111" />
    </mesh>
    {/* Tiny Nose */}
    <mesh position={[0, 0.16, 0.25]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  </group>
);

const KoalaModel = ({ color }: { color: string }) => (
  <group scale={1.25}>
    {/* Head */}
    <mesh position={[0, 0.2, 0]} castShadow>
      <sphereGeometry args={[0.26, 16, 16]} />
      <meshStandardMaterial color={color || "#b0bec5"} roughness={0.8} />
    </mesh>
    {/* Giant Ears */}
    <mesh position={[-0.24, 0.3, 0]} scale={[1.3, 1.3, 0.6]} castShadow>
      <sphereGeometry args={[0.11, 10, 10]} />
      <meshStandardMaterial color={color || "#b0bec5"} roughness={0.8} />
    </mesh>
    <mesh position={[0.24, 0.3, 0]} scale={[1.3, 1.3, 0.6]} castShadow>
      <sphereGeometry args={[0.11, 10, 10]} />
      <meshStandardMaterial color={color || "#b0bec5"} roughness={0.8} />
    </mesh>
    {/* Snout black nose */}
    <mesh position={[0, 0.14, 0.19]} scale={[0.8, 1.3, 0.7]} castShadow>
      <sphereGeometry args={[0.07, 10, 10]} />
      <meshStandardMaterial color="#111" roughness={0.8} />
    </mesh>
    {/* Eyes */}
    <mesh position={[-0.07, 0.22, 0.18]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#111" />
    </mesh>
    <mesh position={[0.07, 0.22, 0.18]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  </group>
);

const TigerModel = ({ color }: { color: string }) => (
  <group scale={1.25}>
    {/* Head Orange striped */}
    <mesh position={[0, 0.2, 0]} castShadow>
      <sphereGeometry args={[0.27, 16, 16]} />
      <meshStandardMaterial color={color || "#f37a00"} roughness={0.7} />
    </mesh>
    {/* Snout */}
    <mesh position={[0, 0.13, 0.19]} scale={[1.2, 0.8, 0.6]} castShadow>
      <sphereGeometry args={[0.08, 12, 12]} />
      <meshStandardMaterial color="#fff" />
    </mesh>
    {/* Black nose */}
    <mesh position={[0, 0.15, 0.24]} castShadow>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial color="#111" />
    </mesh>
    {/* Cute Stripe Details (side boxes) */}
    <mesh position={[-0.2, 0.2, 0.1]} rotation={[0, 0, Math.PI / 8]} castShadow>
      <boxGeometry args={[0.08, 0.02, 0.1]} />
      <meshStandardMaterial color="#111" />
    </mesh>
    <mesh position={[0.2, 0.2, 0.1]} rotation={[0, 0, -Math.PI / 8]} castShadow>
      <boxGeometry args={[0.08, 0.02, 0.1]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  </group>
);

const GoldenPearlModel = () => (
  <group scale={1.4}>
    {/* Clam half open */}
    <mesh position={[0, -0.1, 0]} rotation={[-0.2, 0, 0]} castShadow>
      <sphereGeometry args={[0.25, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#90caf9" metalness={0.2} roughness={0.4} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0.12, -0.05]} rotation={[0.4, 0, 0]} castShadow>
      <sphereGeometry args={[0.25, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#90caf9" metalness={0.2} roughness={0.4} side={THREE.DoubleSide} />
    </mesh>
    {/* Perfect huge glowing gold pearl */}
    <mesh position={[0, -0.02, 0.02]} castShadow>
      <sphereGeometry args={[0.13, 16, 16]} />
      <meshStandardMaterial color="#ffd54f" roughness={0.01} metalness={0.9} />
    </mesh>
  </group>
);

const SupernovaModel = () => (
  <group scale={1.4} rotation={[0, Math.PI / 4, 0]}>
    {/* Core sphere */}
    <mesh castShadow>
      <sphereGeometry args={[0.16, 16, 16]} />
      <meshStandardMaterial color="#ff1744" roughness={0.05} metalness={1} />
    </mesh>
    {/* Spikes / flares */}
    {[-0.22, 0, 0.22].map((x, idx) =>
      [-0.22, 0, 0.22].map((y, idy) =>
        [-0.22, 0, 0.22].map((z, idz) => {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 0.2) return null;
          return (
            <mesh key={`${idx}-${idy}-${idz}`} position={[x, y, z]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color="#ffd54f" roughness={0.4} />
            </mesh>
          );
        })
      )
    )}
  </group>
);

const MagicOrbModel = () => (
  <group scale={1.4} rotation={[0.1, 0, 0.2]}>
    {/* Core */}
    <mesh castShadow>
      <sphereGeometry args={[0.18, 16, 16]} />
      <meshStandardMaterial color="#e040fb" roughness={0.01} metalness={0.8} />
    </mesh>
    {/* Golden surrounding orbits */}
    <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
      <torusGeometry args={[0.24, 0.015, 4, 24]} />
      <meshStandardMaterial color="#ffd700" roughness={0.1} metalness={0.9} />
    </mesh>
    <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0.5]}>
      <torusGeometry args={[0.24, 0.015, 4, 24]} />
      <meshStandardMaterial color="#ffd700" roughness={0.1} metalness={0.9} />
    </mesh>
  </group>
);


// CENTRALISED MASTER COMPONENT
export const PrizeRenderer: React.FC<PrizeModelProps> = ({ type, color }) => {
  // Map specific prize names to components
  switch (type) {
    // Machine 0: Food
    case 'bread':
      return <BreadModel color={color} />;
    case 'apple':
      return <AppleModel color={color} />;
    case 'strawberry':
      return <StrawberryModel color={color} />;
    case 'banana':
      return <BananaModel color={color} />;
    case 'durian':
      return <DurianModel color={color} />;
    case 'milk':
      return <MilkModel color={color} />;
    case 'chocolate':
      return <ChocolateModel color={color} />;
    case 'donut':
      return <DonutModel color={color} />;
    case 'grapes':
      return <GrapesModel color={color} />;
    case 'orange':
      return <OrangeModel color={color} />;
    case 'watermelon':
      return <WatermelonModel color={color} />;
    case 'golden_apple':
      return <GoldenAppleModel />;

    // Machine 1: Toys
    case 'toycar':
      return <ToyCarModel color={color} />;
    case 'toygun':
      return <ToyGunModel color={color} />;
    case 'doll':
      return <DollModel color={color} />;
    case 'mirror':
      return <MirrorModel color={color} />;
    case 'comb':
      return <CombModel color={color} />;
    case 'wallet':
      return <WalletModel color={color} />;
    case 'makeup':
      return <MakeupModel color={color} />;
    case 'golden_trophy':
      return <GoldenTrophyModel />;

    // Machine 2: Animals
    case 'panda':
      return <Panda color={color} scale={1.3} />;
    case 'rabbit':
      return <Rabbit color={color} scale={1.3} />;
    case 'monkey':
      return <Monkey color={color} scale={1.3} />;
    case 'bear':
      return <BearModel color={color} />;
    case 'koala':
      return <KoalaModel color={color} />;
    case 'tiger':
      return <TigerModel color={color} />;
    case 'bugdroid':
      return <Bugdroid scale={0.42} position={[0, -0.85, 0]} />;

    // Machine 3: Ocean
    case 'whale':
      return <WhaleModel color={color} />;
    case 'shark':
      return <SharkModel color={color} />;
    case 'starfish':
      return <StarfishModel color={color} />;
    case 'crab':
      return <CrabModel color={color} />;
    case 'octopus':
      return <OctopusModel color={color} />;
    case 'turtle':
      return <TurtleModel color={color} />;
    case 'golden_pearl':
      return <GoldenPearlModel />;

    // Machine 4: Space
    case 'planet':
      return <PlanetModel color={color} />;
    case 'astronaut':
      return <AstronautModel color={color} />;
    case 'rocket':
      return <RocketModel color={color} />;
    case 'ufo':
      return <UFOModel color={color} />;
    case 'robot':
      return <RobotModel color={color} />;
    case 'alien':
      return <AlienModel color={color} />;
    case 'supernova':
      return <SupernovaModel />;

    // Machine 5: Magic
    case 'ruby':
      return <RubyModel color={color} />;
    case 'sapphire':
      return <SapphireModel color={color} />;
    case 'diamond':
      return <DiamondModel color={color} />;
    case 'wand':
      return <WandModel color={color} />;
    case 'chest':
      return <ChestModel color={color} />;
    case 'crown':
      return <CrownModel color={color} />;
    case 'magic_orb':
      return <MagicOrbModel />;

    default:
      // Fallback
      return (
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.26, 8, 8]} />
          <meshStandardMaterial color={color || '#fbbc04'} roughness={0.5} />
        </mesh>
      );
  }
};
