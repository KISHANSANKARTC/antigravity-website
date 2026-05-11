import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, PerspectiveCamera, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './RecruitmentBoards.css';

gsap.registerPlugin(ScrollTrigger);

const Billboards = () => {
  const groupRef = useRef<THREE.Group>(null);
  const board1Ref = useRef<THREE.Mesh>(null);
  const board2Ref = useRef<THREE.Mesh>(null);
  
  const texture1 = useTexture('/assets/billboard-1.png');
  const texture2 = useTexture('/assets/billboard-2.png');

  useEffect(() => {
    if (!groupRef.current || !board1Ref.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".recruitment-boards-section",
        start: "top top",
        end: "+=200%", // Longer scroll for multi-stage zoom
        scrub: 1,
        pin: true,
      }
    });

    // Stage 1: Move camera/group towards Board 1
    tl.to(groupRef.current.position, {
      z: 8,
      x: -1,
      duration: 1,
      ease: "power2.inOut"
    })
    // Stage 2: Deep zoom into Board 1 details
    .to(groupRef.current.position, {
      z: 14,
      x: -1.5,
      y: 0.5,
      duration: 1,
      ease: "power2.inOut"
    });

  }, []);

  return (
    <group ref={groupRef}>
      {/* Board 1 */}
      <mesh ref={board1Ref} position={[-2, 0, 0]}>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial map={texture1} />
        {/* Frame */}
        <mesh position={[0, 0, -0.1]}>
          <boxGeometry args={[6.2, 4.2, 0.1]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </mesh>

      {/* Board 2 - in the background/side */}
      <mesh ref={board2Ref} position={[5, 1, -5]} rotation={[0, -Math.PI / 6, 0]}>
        <planeGeometry args={[8, 5]} />
        <meshStandardMaterial map={texture2} />
        <mesh position={[0, 0, -0.1]}>
          <boxGeometry args={[8.2, 5.2, 0.1]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </mesh>
    </group>
  );
};

const RecruitmentBoards: React.FC = () => {
  return (
    <section className="recruitment-boards-section">
      <div className="boards-canvas-container">
        <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <spotLight position={[-10, 10, 10]} angle={0.3} penumbra={1} intensity={2} />
          <React.Suspense fallback={null}>
            <Billboards />
            <Environment preset="city" />
          </React.Suspense>
        </Canvas>
        
        <div className="boards-overlay">
          <div className="boards-title text-mono">GLOBAL RECRUITMENT • STREET VIEW</div>
        </div>
      </div>
    </section>
  );
};

export default RecruitmentBoards;
