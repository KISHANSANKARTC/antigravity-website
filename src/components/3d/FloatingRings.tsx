import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const FloatingRings: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      meshRef.current.children.forEach((child, i) => {
        child.rotation.x = state.clock.elapsedTime * (0.2 + i * 0.1);
        child.rotation.y = state.clock.elapsedTime * (0.1 + i * 0.05);
      });
    }
  });

  return (
    <group ref={meshRef} position={[5, -5, -10]}>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
          <torusGeometry args={[2 + i * 1.5, 0.05, 16, 100]} />
          <meshStandardMaterial color="#f7bc08" transparent opacity={0.3} emissive="#f7bc08" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
};

export default FloatingRings;
