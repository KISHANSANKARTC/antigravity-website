import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Text3D, Center, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const HeroObject: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  // Calculate a normalized scroll progress (0 to 1) for the hero section
  // Assuming hero is 100vh
  const vh = window.innerHeight;
  const progress = Math.min(Math.max(scrollY / vh, 0), 1);

  useFrame((state) => {
    if (!groupRef.current || !meshRef.current) return;

    // Base rotation
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    
    // On scroll: Shrink and move to top left (like a nav logo)
    const startScale = 1;
    const endScale = 0.15;
    const currentScale = startScale - (startScale - endScale) * progress;
    groupRef.current.scale.set(currentScale, currentScale, currentScale);

    // Calculate position based on viewport
    const startX = 0;
    const endX = -viewport.width / 2 + 1.5; // Offset from edge
    
    const startY = 0;
    const endY = viewport.height / 2 - 1.5;

    groupRef.current.position.x = startX + (endX - startX) * progress;
    groupRef.current.position.y = startY + (endY - startY) * progress;
    
    // Add some tilt based on mouse position (optional, but nice)
    // For now just scroll based movement
  });

  return (
    <group ref={groupRef}>
      {/* 3D Chevron/Brandmark */}
      <Float speed={5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={meshRef}>
          <extrudeGeometry args={[
            (() => {
              const shape = new THREE.Shape();
              // Create a DMS-like chevron/v-notch
              shape.moveTo(-1, 1);
              shape.lineTo(0, -0.5);
              shape.lineTo(1, 1);
              shape.lineTo(1, 0.5);
              shape.lineTo(0, -1);
              shape.lineTo(-1, 0.5);
              shape.closePath();
              return shape;
            })(),
            { depth: 0.3, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1 }
          ]} />
          <meshStandardMaterial 
            color="#f7bc08"
            roughness={0.1}
            metalness={1.0}
            envMapIntensity={2}
          />
        </mesh>
      </Float>

      {/* 3D Text Background */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Center position={[0, 0, -2]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={viewport.width > 10 ? 1.2 : 0.6}
            height={0.2}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelOffset={0}
            bevelSegments={5}
          >
            MARC ELLIS
            <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.1} />
          </Text3D>
        </Center>
      </Float>
      
      <Environment preset="city" />
    </group>
  );
};

export default HeroObject;
