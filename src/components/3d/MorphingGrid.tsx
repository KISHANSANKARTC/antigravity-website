import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const MorphingGrid: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uColor: { value: new THREE.Color('#f7bc08') }
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
      // Normalize scroll loosely based on typical page height for effect
      material.uniforms.uScroll.value = scrollY * 0.001;
      
      meshRef.current.position.y = -scrollY * 0.002; // Slight parallax
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -5, -5]} rotation={[-Math.PI / 2.2, 0, 0]}>
      <planeGeometry args={[50, 50, 100, 100]} />
      <shaderMaterial
        wireframe
        transparent
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          uniform float uScroll;
          varying vec2 vUv;
          
          void main() {
            vUv = uv;
            vec3 pos = position;
            
            // Complex waves
            float wave1 = sin(pos.x * 0.5 + uTime * 0.3) * cos(pos.y * 0.5 + uTime * 0.2);
            float wave2 = sin(pos.y * 1.0 - uScroll * 5.0) * 0.8;
            
            pos.z += wave1 * 2.0 + wave2;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          varying vec2 vUv;
          
          void main() {
            // Fade out edges significantly
            float dist = distance(vUv, vec2(0.5));
            float alpha = smoothstep(0.5, 0.1, dist) * 0.8;
            
            // Add a glow based on distance
            vec3 finalColor = mix(uColor, vec3(1.0), (1.0 - dist) * 0.2);
            
            gl_FragColor = vec4(finalColor, alpha);
          }
        `}
      />
    </mesh>
  );
};

export default MorphingGrid;
