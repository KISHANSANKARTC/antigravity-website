import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const ContactWatermark: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  // Calculate when we are near the bottom of the page
  const pageHeight = document.body.scrollHeight;
  const vh = window.innerHeight;
  // Progress approaches 1 as we reach the bottom
  const scrollProgress = Math.max(0, scrollY / (pageHeight - vh || 1));

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Only animate or show when near the bottom (Contact section)
    if (scrollProgress > 0.8) {
      meshRef.current.visible = true;
      
      const localProgress = (scrollProgress - 0.8) / 0.2; // 0 to 1 in the last 20%
      
      // Descend from above
      const startY = viewport.height;
      const endY = 0;
      meshRef.current.position.y = startY - (startY - endY) * localProgress;
      
      // Pulse scale
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      const baseScale = 3 * localProgress;
      meshRef.current.scale.set(baseScale * pulse, baseScale * pulse, baseScale * pulse);
      
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      
      // Fade opacity
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = 0.3 * localProgress;
      material.transparent = true;
    } else {
      meshRef.current.visible = false;
    }
  });

  return (
    <mesh ref={meshRef} visible={false}>
      <cylinderGeometry args={[1, 1, 0.2, 3]} />
      <meshStandardMaterial 
        color="#f7bc08"
        roughness={0.4}
        metalness={0.8}
        opacity={0}
        transparent
      />
    </mesh>
  );
};

export default ContactWatermark;
