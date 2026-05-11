import React, { useRef, useEffect } from 'react';
import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MapSection: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture('/assets/map.png');
  
  // Section range detection (needs to be calibrated to the actual layout)
  // We'll use ScrollTrigger for precise control
  useEffect(() => {
    if (!meshRef.current) return;

    // Initial state: hidden and vertical
    gsap.set(meshRef.current.position, { z: -10, opacity: 0 });
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".brand-story-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });

    tl.fromTo(meshRef.current.position, 
      { z: -10, x: -5 }, 
      { z: 0, x: -3, ease: "power2.out" }
    )
    .to(meshRef.current.rotation, {
      x: -Math.PI / 2.5,
      ease: "power2.inOut"
    })
    .to(meshRef.current.scale, {
      x: 3,
      y: 3,
      z: 3,
      ease: "power2.inOut"
    }, "<");

  }, []);

  return (
    <mesh ref={meshRef} position={[-3, 0, -10]}>
      <planeGeometry args={[4, 2.5]} />
      <meshStandardMaterial map={texture} transparent={true} opacity={1} />
    </mesh>
  );
};

export default MapSection;
