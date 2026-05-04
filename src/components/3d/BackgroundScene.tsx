import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import Particles from './Particles';
import MorphingGrid from './MorphingGrid';
import HeroObject from './HeroObject';

const BackgroundScene: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const { mouse, viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = (mouse.x * viewport.width) / 10;
    const targetY = (mouse.y * viewport.height) / 10;
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
  });

  return (
    <>
      <color attach="background" args={['#191919']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#f7bc08" />
      <Environment preset="city" />

      <group ref={groupRef}>
        <Particles scrollY={scrollY} />
        <MorphingGrid scrollY={scrollY} />
        {/* We'll temporarily comment out HeroObject if it uses Text3D which might be the crasher */}
        {/* <HeroObject scrollY={scrollY} /> */}
      </group>
    </>
  );
};

export default BackgroundScene;
