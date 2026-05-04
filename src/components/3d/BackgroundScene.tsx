import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Preload } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

import Particles from './Particles';
import MorphingGrid from './MorphingGrid';
import HeroLogo from './HeroLogo';
import FloatingShards from './FloatingShards';
import FloatingRings from './FloatingRings';

const BackgroundScene: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const { mouse, viewport, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Parallax based on mouse
    const targetX = (mouse.x * viewport.width) / 15;
    const targetY = (mouse.y * viewport.height) / 15;
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;

    // Camera FOV pulse on scroll speed (simulated)
    const scrollVelocity = Math.abs(state.clock.getDelta()) * 100; // placeholder for real velocity
    // camera.fov = 45 + Math.min(scrollVelocity, 5);
    // camera.updateProjectionMatrix();

    // Light follows mouse
    if (lightRef.current) {
      lightRef.current.position.x = (mouse.x * viewport.width) / 2;
      lightRef.current.position.y = (mouse.y * viewport.height) / 2;
    }
  });

  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 10, 25]} />
      
      <ambientLight intensity={0.2} />
      <pointLight ref={lightRef} intensity={5} distance={15} color="#f7bc08" />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      
      <Environment preset="night" />

      <group ref={groupRef}>
        <Particles scrollY={scrollY} />
        <MorphingGrid scrollY={scrollY} />
        <HeroLogo scrollY={scrollY} />
        <FloatingShards />
        <FloatingRings />
      </group>

      <EffectComposer disableNormalPass>
        <Bloom 
          intensity={0.8} 
          luminanceThreshold={0.1} 
          luminanceSmoothing={0.9} 
          mipmapBlur 
        />
        <ChromaticAberration 
          blendFunction={BlendFunction.NORMAL} 
          offset={new THREE.Vector2(0.001, 0.001)} 
        />
        <Noise opacity={0.03} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>

      <Preload all />
    </>
  );
};

export default BackgroundScene;
