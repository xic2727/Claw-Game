/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';

interface RabbitProps {
  color: string;
  scale?: number;
}

export const Rabbit = ({ color, scale = 1.1 }: RabbitProps) => {
  const charcoal = "#222222";
  const white = "#FBFBFB";
  const pink = "#FFAEC9";
  
  return (
    <group scale={scale}>
      {/* Head */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Long Left Ear */}
      <group position={[-0.11, 0.44, 0]} rotation={[0, 0, 0.08]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.05, 0.3, 8, 8]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        {/* Left Ear Inner Pink */}
        <mesh position={[0, 0, 0.03]} scale={[0.65, 0.8, 0.4]} castShadow>
          <capsuleGeometry args={[0.045, 0.25, 8, 8]} />
          <meshStandardMaterial color={pink} roughness={0.4} />
        </mesh>
      </group>

      {/* Long Right Ear */}
      <group position={[0.11, 0.44, 0]} rotation={[0, 0, -0.08]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.05, 0.3, 8, 8]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        {/* Right Ear Inner Pink */}
        <mesh position={[0, 0, 0.03]} scale={[0.65, 0.8, 0.4]} castShadow>
          <capsuleGeometry args={[0.045, 0.25, 8, 8]} />
          <meshStandardMaterial color={pink} roughness={0.4} />
        </mesh>
      </group>

      {/* Body */}
      <mesh position={[0, -0.16, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Belly white patch */}
      <mesh position={[0, -0.16, 0.17]} scale={[1, 1, 0.5]} castShadow>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color={white} roughness={0.3} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.09, 0.25, 0.19]} castShadow>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.1} />
      </mesh>
      <mesh position={[0.09, 0.25, 0.19]} castShadow>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color={charcoal} roughness={0.1} />
      </mesh>

      {/* Snout/Mouth support */}
      <mesh position={[0, 0.14, 0.2]} scale={[1.2, 0.8, 0.6]} castShadow>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color={white} roughness={0.3} />
      </mesh>
      {/* Pink Cute Nose */}
      <mesh position={[0, 0.16, 0.25]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color={pink} roughness={0.2} />
      </mesh>

      {/* Fluffy Tail */}
      <mesh position={[0, -0.22, -0.25]} castShadow>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color={white} roughness={0.4} />
      </mesh>

      {/* Front Small Paws */}
      <mesh position={[-0.14, -0.14, 0.18]} rotation={[Math.PI / 3, 0, 0]} castShadow>
        <capsuleGeometry args={[0.04, 0.08, 8, 8]} />
        <meshStandardMaterial color={white} roughness={0.4} />
      </mesh>
      <mesh position={[0.14, -0.14, 0.18]} rotation={[Math.PI / 3, 0, 0]} castShadow>
        <capsuleGeometry args={[0.04, 0.08, 8, 8]} />
        <meshStandardMaterial color={white} roughness={0.4} />
      </mesh>

      {/* Back Legs / Sitting Paws */}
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
