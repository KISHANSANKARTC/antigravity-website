import React, { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const ServicesObjects: React.FC = () => {
  const [activeService, setActiveService] = useState(-1);
  const groupRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const logoRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useEffect(() => {
    const handleServiceChange = (e: Event) => {
      const customEvent = e as CustomEvent<number>;
      setActiveService(customEvent.detail);
    };

    window.addEventListener('serviceChange', handleServiceChange);
    return () => window.removeEventListener('serviceChange', handleServiceChange);
  }, []);

  useFrame((state) => {
    if (!cubeRef.current || !torusRef.current || !prismRef.current || !logoRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Rotate objects
    cubeRef.current.rotation.x = time * 0.5;
    cubeRef.current.rotation.y = time * 0.5;
    
    torusRef.current.rotation.x = time * 0.3;
    torusRef.current.rotation.y = time * 0.8;
    
    prismRef.current.rotation.x = time * 0.2;
    prismRef.current.rotation.z = time * 0.5;
    
    logoRef.current.rotation.y = time * 0.4;
    
    // Animate opacity based on active service
    const targetScale0 = activeService === 0 ? 1 : 0;
    const targetScale1 = activeService === 1 ? 1 : 0;
    const targetScale2 = activeService === 2 ? 1 : 0;
    const targetScale3 = activeService === 3 ? 1 : 0;
    
    cubeRef.current.scale.lerp(new THREE.Vector3(targetScale0, targetScale0, targetScale0), 0.1);
    torusRef.current.scale.lerp(new THREE.Vector3(targetScale1, targetScale1, targetScale1), 0.1);
    prismRef.current.scale.lerp(new THREE.Vector3(targetScale2, targetScale2, targetScale2), 0.1);
    logoRef.current.scale.lerp(new THREE.Vector3(targetScale3, targetScale3, targetScale3), 0.1);
  });

  // Position objects on the right side of the screen
  const posX = viewport.width / 4;

  return (
    <group ref={groupRef} position={[posX, 0, 0]}>
      {/* 0: Social Media - Cube */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={cubeRef} scale={0}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial color="#f7bc08" wireframe />
        </mesh>
      </Float>

      {/* 1: Video Production - Torus / Reel */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={torusRef} scale={0}>
          <torusGeometry args={[1, 0.4, 16, 100]} />
          <meshStandardMaterial color="#422e26" metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>

      {/* 2: Photoshoot - Prism */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={prismRef} scale={0}>
          <octahedronGeometry args={[1.2]} />
          <meshPhysicalMaterial 
            color="#ffffff" 
            transmission={1} 
            thickness={1} 
            roughness={0} 
            ior={1.5}
            emissive="#f7bc08"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      {/* 3: Branding & CGI - Deconstructed Logo Pieces */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <group ref={logoRef} scale={0}>
          <mesh position={[-0.5, 0.5, 0]}>
            <boxGeometry args={[0.4, 0.4, 0.4]} />
            <meshStandardMaterial color="#f7bc08" />
          </mesh>
          <mesh position={[0.5, -0.5, 0]}>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} />
          </mesh>
          <mesh position={[0, 0, 0.5]}>
            <coneGeometry args={[0.3, 0.6, 32]} />
            <meshStandardMaterial color="#bc5020" />
          </mesh>
        </group>
      </Float>
    </group>
  );
};

export default ServicesObjects;
