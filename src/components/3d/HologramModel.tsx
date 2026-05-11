import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HologramModel: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const connectionsRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<any>(null);

  // Generate a spherical "Global Network" shape
  const [particles, connections] = React.useMemo(() => {
    const p = [];
    const count = 10000;
    const r = 3.5;
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      p.push(x, y, z);
    }

    // Create random network connections between points
    const indices = [];
    for (let i = 0; i < 400; i++) {
      const idx1 = Math.floor(Math.random() * (count / 3));
      const idx2 = Math.floor(Math.random() * (count / 3));
      indices.push(idx1, idx2);
    }

    return [new Float32Array(p), new Float32Array(indices)];
  }, []);

  useFrame((state) => {
    if (!groupRef.current || !materialRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Constant spherical rotation
    groupRef.current.rotation.y = t * 0.1;
    groupRef.current.rotation.x = t * 0.05;
    
    // Pulse effect
    materialRef.current.size = 0.02 + Math.sin(t * 3) * 0.005;
  });

  useEffect(() => {
    if (!groupRef.current || !pointsRef.current) return;

    gsap.set(groupRef.current, { visible: false });
    gsap.set(groupRef.current.position, { z: -15, y: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hologram-section",
        start: "top center",
        end: "bottom top",
        scrub: 1,
        onEnter: () => gsap.set(groupRef.current, { visible: true }),
        onLeaveBack: () => gsap.set(groupRef.current, { visible: false }),
      }
    });

    tl.to(groupRef.current.position, {
      z: 5,
      duration: 1,
      ease: "power2.inOut"
    })
    .to(groupRef.current.position, {
      z: 22,
      duration: 1.5,
      ease: "power1.in"
    })
    .to(pointsRef.current.scale, {
      x: 10, y: 10, z: 10,
      duration: 0.8,
      ease: "expo.out"
    })
    .to(materialRef.current, {
      opacity: 0,
      size: 0.5,
      duration: 0.8,
    }, "<");

  }, []);

  return (
    <group ref={groupRef}>
      {/* The Global Network Sphere */}
      <Points ref={pointsRef} positions={particles} stride={3}>
        <PointMaterial
          ref={materialRef}
          transparent
          color="#00f2ff"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      {/* Network Connections */}
      <lineSegments ref={connectionsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.length / 3}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00f2ff" transparent opacity={0.1} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* Internal core glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#00f2ff"
          emissive="#00f2ff"
          emissiveIntensity={8}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
};

export default HologramModel;
