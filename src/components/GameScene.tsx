/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { ClawMachine } from './ClawMachine';
import { Claw } from './Claw';
import { Prizes } from './Prizes';
import { Bugdroid } from './Bugdroid';
import { useGameStore } from '../store';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CameraSetup = ({ isLocal }: { isLocal: boolean }) => {
  const { camera } = useThree();
  const keys = useRef({ w: false, a: false, s: false, d: false });

  // Orbit target is the center of the claw machine playfield
  const target = useRef(new THREE.Vector3(0, 4, 0));
  const radius = useRef(isLocal ? 26 : 28);
  const theta = useRef(isLocal ? 0 : Math.PI / 4); // horizontal rotation angle
  const phi = useRef(1.418); // vertical elevation angle (~81deg)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'w') keys.current.w = true;
      if (k === 's') keys.current.s = true;
      if (k === 'a') keys.current.a = true;
      if (k === 'd') keys.current.d = true;
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'w') keys.current.w = false;
      if (k === 's') keys.current.s = false;
      if (k === 'a') keys.current.a = false;
      if (k === 'd') keys.current.d = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Sync viewpoint default starting targets when player turns switch
  useEffect(() => {
    theta.current = isLocal ? 0 : Math.PI / 4;
    phi.current = 1.418;
    radius.current = isLocal ? 26 : 28;
  }, [isLocal]);

  useFrame((state, delta) => {
    const rotSpeed = 2.0 * delta; // Radians per second
    
    if (keys.current.a) theta.current -= rotSpeed; // Orbit view Left
    if (keys.current.d) theta.current += rotSpeed; // Orbit view Right
    if (keys.current.w) phi.current = THREE.MathUtils.clamp(phi.current - rotSpeed, 0.4, 1.52); // Look Down
    if (keys.current.s) phi.current = THREE.MathUtils.clamp(phi.current + rotSpeed, 0.4, 1.52); // Look Up/Horizontal

    // Calculate new position using spherical coordinates
    const x = radius.current * Math.sin(phi.current) * Math.sin(theta.current);
    const z = radius.current * Math.sin(phi.current) * Math.cos(theta.current);
    const y = target.current.y + radius.current * Math.cos(phi.current);

    camera.position.set(x, y, z);
    camera.lookAt(target.current);
  });

  return null;
};

export const GameScene = () => {
  const activePlayer = useGameStore(state => state.activePlayer);
  const myId = useGameStore(state => state.myId);
  const isLocal = activePlayer === myId && myId !== null;

  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[18, 8, 22]} fov={45} />
      <CameraSetup isLocal={isLocal} />
      <ambientLight intensity={2.5} />
      <pointLight position={[0, 9, 0]} intensity={4.0} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0001} />

      <Physics>
        <ClawMachine />
        <Claw isLocal={isLocal} />
        <Prizes isLocal={isLocal} />
      </Physics>

      <Bugdroid position={[0, 10.5, 0]} rotation={[0, Math.PI / 4, 0]} scale={0.6} />

      <Environment files="/google-office.jpg" background blur={0.02} environmentIntensity={1.5} backgroundRotation={[0, Math.PI * 0.725, 0]} environmentRotation={[0, Math.PI * 1.2, 0]} />
    </Canvas>
  );
};
