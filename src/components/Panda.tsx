/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';

interface PandaProps {
  color: string;
  scale?: number;
}

export const Panda = ({ color, scale = 1.1 }: PandaProps) => {
  const charcoal = "#222222";
  const white = "#FBFBFB";
  
  return (
    <group scale={scale}>
      {/* Head */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color={white} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.23, 0.45, -0.05]} castShadow>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>
      <mesh position={[0.23, 0.45, -0.05]} castShadow>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>

      {/* Body */}
      <mesh position={[0, -0.16, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.32, 16, 16]} />
        {/* We use the prize's random color as the panda's main body color (looks like a cute sweater/outfit!) */}
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Belly white patch */}
      <mesh position={[0, -0.16, 0.18]} scale={[1, 1, 0.5]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color={white} roughness={0.3} />
      </mesh>

      {/* Eye Patches */}
      <mesh position={[-0.1, 0.26, 0.21]} rotation={[0, 0, 0.1]} scale={[1, 1.2, 0.3]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>
      <mesh position={[0.1, 0.26, 0.21]} rotation={[0, 0, -0.1]} scale={[1, 1.2, 0.3]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>

      {/* Eyes (white dots inside black patches) */}
      <mesh position={[-0.1, 0.26, 0.24]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color={white} roughness={0.1} />
      </mesh>
      <mesh position={[0.1, 0.26, 0.24]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color={white} roughness={0.1} />
      </mesh>

      {/* Snout */}
      <mesh position={[0, 0.13, 0.23]} scale={[1, 0.7, 0.6]} castShadow>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color={white} roughness={0.3} />
      </mesh>
      {/* Nose */}
      <mesh position={[0, 0.15, 0.28]} castShadow>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.2} />
      </mesh>

      {/* Limbs (Black arms/legs) */}
      <mesh position={[-0.24, -0.05, 0.05]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <capsuleGeometry args={[0.07, 0.15, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>
      <mesh position={[0.24, -0.05, 0.05]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <capsuleGeometry args={[0.07, 0.15, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>
      
      <mesh position={[-0.18, -0.38, 0.05]} rotation={[0, 0, 0.1]} castShadow>
        <capsuleGeometry args={[0.08, 0.12, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>
      <mesh position={[0.18, -0.38, 0.05]} rotation={[0, 0, -0.1]} castShadow>
        <capsuleGeometry args={[0.08, 0.12, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.4} />
      </mesh>
    </group>
  );
};
