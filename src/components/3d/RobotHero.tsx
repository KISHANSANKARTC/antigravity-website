import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParticleField = ({ progress, count = 150 }: { progress: number, count?: number }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particlesData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const x = 1 + Math.random() * 3;
      const y = (Math.random() - 0.5) * 4;
      const z = (Math.random() - 0.5) * 2;
      const vx = x * 1.5;
      const vy = y * 1.5;
      const vz = z * 2 + Math.random() * 2;
      const rx = (Math.random() - 0.5) * 0.1;
      const ry = (Math.random() - 0.5) * 0.1;
      const rz = (Math.random() - 0.5) * 0.1;
      const scale = 0.05 + Math.random() * 0.1;
      data.push({ x, y, z, vx, vy, vz, rx, ry, rz, scale });
    }
    return data;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    particlesData.forEach((data, i) => {
      const t = state.clock.elapsedTime;
      const expandFactor = progress * 2.5; 
      dummy.position.set(
        data.x + data.vx * expandFactor,
        data.y + data.vy * expandFactor,
        data.z + data.vz * expandFactor
      );
      dummy.rotation.set(
        t * data.rx * 10 + data.x, 
        t * data.ry * 10 + data.y, 
        t * data.rz * 10 + data.z
      );
      dummy.scale.setScalar(data.scale * (1 + progress * 2));
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    const material = meshRef.current.material as THREE.MeshStandardMaterial;
    material.opacity = Math.max(0, 1 - progress * 2);
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} transparent />
    </instancedMesh>
  );
};

const RobotHero: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const [progress, setProgress] = React.useState(0);
  
  const texture = useTexture('/assets/robot-hero.png');

  useEffect(() => {
    // We animate a virtual object to track progress, which is more stable in R3F
    const obj = { p: 0 };
    const st = ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        setProgress(self.progress);
      }
    });

    return () => st.kill();
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Floating and looking at mouse
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    const targetRotationY = state.mouse.x * 0.2 + progress * 0.5;
    const targetRotationX = -state.mouse.y * 0.2 - progress * 0.2;
    
    meshRef.current.rotation.y += (targetRotationY - meshRef.current.rotation.y) * 0.1;
    meshRef.current.rotation.x += (targetRotationX - meshRef.current.rotation.x) * 0.1;

    // Scale and opacity
    const baseScale = viewport.width > 10 ? 10 : viewport.width * 0.8;
    meshRef.current.scale.setScalar(1 + progress * 1.5);
    
    const material = meshRef.current.material as THREE.MeshBasicMaterial;
    material.opacity = Math.max(0, 1 - progress * 1.8);
  });

  const scale = viewport.width > 10 ? 10 : viewport.width * 0.8;

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh ref={meshRef}>
          <planeGeometry args={[scale, scale * 0.5625]} />
          <meshBasicMaterial map={texture} transparent opacity={1} depthWrite={false} />
        </mesh>
      </Float>
      
      <ParticleField progress={progress} count={150} />
    </group>
  );
};

export default RobotHero;
