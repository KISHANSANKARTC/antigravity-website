import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const SodaCan: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const groupRef = useRef<THREE.Group>(null);
  const canRef = useRef<THREE.Group>(null);
  
  // Load texture
  const texture = useTexture('/assets/can-label.png');
  texture.anisotropy = 16;

  // Animation constants
  const vh = window.innerHeight;
  const progress = Math.min(Math.max(scrollY / (vh * 3), 0), 1); // Animation spans 3 sections

  useFrame((state) => {
    if (!canRef.current) return;

    // Base rotation
    canRef.current.rotation.y += 0.005;
    
    // Scroll-driven animation
    // Rotation X: starts upright, tilts, then spins
    canRef.current.rotation.x = Math.PI * 0.1 * (1 - progress) + (progress * Math.PI * 2);
    
    // Position: starts center, moves side, then dives
    const xPos = Math.sin(progress * Math.PI) * 2;
    const yPos = -progress * 5;
    const zPos = Math.cos(progress * Math.PI) * 2;
    
    canRef.current.position.set(xPos, yPos, zPos);
    
    // Scale: starts large, shrinks slightly
    const scale = 1.2 - progress * 0.4;
    canRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group ref={groupRef}>
      <group ref={canRef}>
        {/* Main Body */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1, 1, 3, 64]} />
          <meshStandardMaterial 
            map={texture} 
            roughness={0.1} 
            metalness={0.8}
            envMapIntensity={2}
          />
        </mesh>

        {/* Top Rim */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[1.02, 1, 0.1, 64]} />
          <meshStandardMaterial color="#888" metalness={1} roughness={0.1} />
        </mesh>

        {/* Bottom Rim */}
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[1, 1.02, 0.1, 64]} />
          <meshStandardMaterial color="#888" metalness={1} roughness={0.1} />
        </mesh>

        {/* Top Cap */}
        <mesh position={[0, 1.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1, 64]} />
          <meshStandardMaterial color="#999" metalness={1} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

export default SodaCan;
