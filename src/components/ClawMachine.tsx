/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RigidBody } from '@react-three/rapier';
import { useGameStore } from '../store';
import * as THREE from 'three';

const machineStyles: Record<number, { base: string; floor: string; chute: string; glass: string }> = {
  0: { base: '#ff7675', floor: '#eedca6', chute: '#d63031', glass: '#ffefdb' },
  1: { base: '#1dd1a1', floor: '#ffffff', chute: '#10ac84', glass: '#e8f8f5' },
  2: { base: '#feca57', floor: '#fff3cd', chute: '#ff9f43', glass: '#fffdf0' },
  3: { base: '#54a0ff', floor: '#81ecec', chute: '#2e86de', glass: '#e0f7fa' },
  4: { base: '#5f27cd', floor: '#2c3e50', chute: '#341f97', glass: '#eedcff' },
  5: { base: '#ff9ff3', floor: '#ffd2e8', chute: '#f368e0', glass: '#fff0f5' }
};

export const ClawMachine = () => {
  const activeMachineId = useGameStore(state => state.activeMachineId);
  const style = machineStyles[activeMachineId] || machineStyles[0];

  return (
    <group>
      {/* Machine Base (Hollow) */}
      <RigidBody type="fixed" friction={1}>
        {/* Base Walls */}
        <mesh position={[-6.175, -10, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.25, 20, 12.6]} />
          <meshStandardMaterial color={style.base} metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[6.175, -10, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.25, 20, 12.6]} />
          <meshStandardMaterial color={style.base} metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[0, -10, -6.175]} receiveShadow castShadow>
          <boxGeometry args={[12.6, 20, 0.25]} />
          <meshStandardMaterial color={style.base} metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[0, -10, 6.175]} receiveShadow castShadow>
          <boxGeometry args={[12.6, 20, 0.25]} />
          <meshStandardMaterial color={style.base} metalness={0.2} roughness={0.8} />
        </mesh>
        {/* Base Bottom */}
        <mesh position={[0, -19.875, 0]} receiveShadow castShadow>
          <boxGeometry args={[12.6, 0.25, 12.6]} />
          <meshStandardMaterial color={style.base} metalness={0.2} roughness={0.8} />
        </mesh>

        {/* Playfield Floor (with hole for chute) */}
        <mesh position={[1.9, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[8.55, 0.5, 12.1]} />
          <meshStandardMaterial color={style.floor} metalness={0.25} roughness={0.7} />
        </mesh>
        <mesh position={[-4.275, 0, -1.9]} receiveShadow castShadow>
          <boxGeometry args={[3.8, 0.5, 8.3]} />
          <meshStandardMaterial color={style.floor} metalness={0.25} roughness={0.7} />
        </mesh>
      </RigidBody>
      
      {/* Roof */}
      <RigidBody type="fixed" friction={0.5}>
        <mesh position={[0, 10.25, 0]} receiveShadow castShadow>
          <boxGeometry args={[12.6, 0.5, 12.6]} />
          <meshStandardMaterial color={style.base} metalness={0.4} roughness={0.6} />
        </mesh>
      </RigidBody>

      {/* Pillars */}
      {[-6.175, 6.175].map(x => 
        [-6.175, 6.175].map(z => (
          <mesh key={`${x}-${z}`} position={[x, 5, z]} receiveShadow castShadow>
            <boxGeometry args={[0.25, 10, 0.25]} />
            <meshStandardMaterial color={style.base} metalness={0.5} roughness={0.5} />
          </mesh>
        ))
      )}

      {/* Glass Walls */}
      <RigidBody type="fixed" friction={0.5}>
        <mesh position={[-6.3, 5, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.1, 10, 12.1]} />
          <meshPhysicalMaterial transparent opacity={0.25} roughness={0.05} transmission={0.9} thickness={0.1} side={THREE.DoubleSide} color={style.glass} clearcoat={1} />
        </mesh>
        <mesh position={[6.3, 5, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.1, 10, 12.1]} />
          <meshPhysicalMaterial transparent opacity={0.25} roughness={0.05} transmission={0.9} thickness={0.1} side={THREE.DoubleSide} color={style.glass} clearcoat={1} />
        </mesh>
        <mesh position={[0, 5, -6.3]} receiveShadow castShadow>
          <boxGeometry args={[12.1, 10, 0.1]} />
          <meshPhysicalMaterial transparent opacity={0.25} roughness={0.05} transmission={0.9} thickness={0.1} side={THREE.DoubleSide} color={style.glass} clearcoat={1} />
        </mesh>
        <mesh position={[0, 5, 6.3]} receiveShadow castShadow>
          <boxGeometry args={[12.1, 10, 0.1]} />
          <meshPhysicalMaterial transparent opacity={0.25} roughness={0.05} transmission={0.9} thickness={0.1} side={THREE.DoubleSide} color={style.glass} clearcoat={1} />
        </mesh>
        
        {/* Invisible thick boundaries to prevent clipping */}
        <mesh position={[-7.3, 5, 0]} visible={false}>
          <boxGeometry args={[2, 12, 14]} />
        </mesh>
        <mesh position={[7.3, 5, 0]} visible={false}>
          <boxGeometry args={[2, 12, 14]} />
        </mesh>
        <mesh position={[0, 5, -7.3]} visible={false}>
          <boxGeometry args={[14, 12, 2]} />
        </mesh>
        <mesh position={[0, 5, 7.3]} visible={false}>
          <boxGeometry args={[14, 12, 2]} />
        </mesh>
        <mesh position={[0, 11, 0]} visible={false}>
          <boxGeometry args={[14, 2, 14]} />
        </mesh>
        
        {/* Chute Walls */}
         <mesh position={[-2.275, 1.75, 4.15]} receiveShadow castShadow>
          <boxGeometry args={[0.2, 3, 3.8]} />
          <meshStandardMaterial color={style.chute} metalness={0.25} roughness={0.7} />
        </mesh>
        <mesh position={[-4.275, 1.75, 2.15]} receiveShadow castShadow>
          <boxGeometry args={[3.8, 3, 0.2]} />
          <meshStandardMaterial color={style.chute} metalness={0.25} roughness={0.7} />
        </mesh>
      </RigidBody>
    </group>
  );
};
