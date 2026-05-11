import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import Particles from './Particles';
import MorphingGrid from './MorphingGrid';

import RobotHero from './RobotHero';
import HologramModel from './HologramModel';
import MapSection from './MapSection';

const BackgroundScene: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const { mouse, viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = (mouse.x * viewport.width) / 20;
    const targetY = (mouse.y * viewport.height) / 20;
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
  });

  return (
    <>
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      <Environment preset="studio" />

      <group ref={groupRef}>
        <React.Suspense fallback={null}>
          <Particles count={500} />
          <RobotHero scrollY={scrollY} />
        </React.Suspense>
      </group>
    </>
  );
};

export default BackgroundScene;
