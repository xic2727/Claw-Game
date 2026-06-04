/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';

interface MonkeyProps {
  color: string;
  scale?: number;
}

export const Monkey = ({ color, scale = 1.1 }: MonkeyProps) => {
  const charcoal = "#222222";
  const tan = "#FFDECA"; // Cute peach face color
  const darkBrown = "#7A431D"; // Optional secondary accent or default monkey shade (we'll mix with main color!)
  
  return (
    <group scale={scale}>
      {/* Head */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.27, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Left Outer Ear */}
      <mesh position={[-0.26, 0.25, -0.02]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* Left Inner Ear (Peach) */}
      <mesh position={[-0.26, 0.25, 0.02]} scale={[0.6, 0.6, 0.3]} castShadow>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color={tan} roughness={0.4} />
      </mesh>

      {/* Right Outer Ear */}
      <mesh position={[0.26, 0.25, -0.02]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* Right Inner Ear (Peach) */}
      <mesh position={[0.26, 0.25, 0.02]} scale={[0.6, 0.6, 0.3]} castShadow>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color={tan} roughness={0.4} />
      </mesh>

      {/* Face mask (Peach patch for eyes/cheeks) */}
      <mesh position={[0, 0.21, 0.16]} scale={[1.1, 0.9, 0.4]} castShadow>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color={tan} roughness={0.3} />
      </mesh>
      {/* Forehead peach heart-crest (Monkeys have heart-shaped face masks) */}
      <mesh position={[0, 0.26, 0.14]} scale={[1, 0.6, 0.4]} castShadow>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial color={tan} roughness={0.3} />
      </mesh>

      {/* Muzzle (Peach snout) */}
      <mesh position={[0, 0.14, 0.2]} scale={[1.2, 0.8, 0.7]} castShadow>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color={tan} roughness={0.3} />
      </mesh>
      {/* Black Cute Nose */}
      <mesh position={[0, 0.17, 0.26]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.2} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.07, 0.24, 0.19]} castShadow>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.1} />
      </mesh>
      <mesh position={[0.07, 0.24, 0.19]} castShadow>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.1} />
      </mesh>

      {/* Body */}
      <mesh position={[0, -0.16, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Belly Peach patch */}
      <mesh position={[0, -0.16, 0.17]} scale={[1, 1, 0.5]} castShadow>
        <sphereGeometry args={[0.15, 12, 12]} />
        <meshStandardMaterial color={tan} roughness={0.3} />
      </mesh>

      {/* Long tail (curves up or hangs - we can assemble it with a capsule angled) */}
      <group position={[0, -0.22, -0.22]} rotation={[Math.PI / 4, 0.3, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.035, 0.32, 8, 8]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        {/* Tail tip */}
        <mesh position={[0, -0.18, 0.08]} rotation={[-Math.PI / 3, 0, 0]} castShadow>
          <capsuleGeometry args={[0.035, 0.2, 8, 8]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
      </group>

      {/* Arms */}
      <mesh position={[-0.22, -0.06, 0.1]} rotation={[Math.PI / 4, 0, Math.PI / 6]} castShadow>
        <capsuleGeometry args={[0.05, 0.16, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0.22, -0.06, 0.1]} rotation={[Math.PI / 4, 0, -Math.PI / 6]} castShadow>
        <capsuleGeometry args={[0.05, 0.16, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>

      {/* Legs (cozy sitting limbs) */}
      <mesh position={[-0.18, -0.34, 0.08]} rotation={[0, 0, 0.1]} castShadow>
        <capsuleGeometry args={[0.07, 0.1, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0.18, -0.34, 0.08]} rotation={[0, 0, -0.1]} castShadow>
        <capsuleGeometry args={[0.07, 0.1, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </group>
  );
};
