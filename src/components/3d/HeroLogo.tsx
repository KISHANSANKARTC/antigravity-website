import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture, Float } from '@react-three/drei';
import * as THREE from 'three';

const HeroLogo: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  // Load the new white logo
  const texture = useTexture('/assets/dms-white-logo.png');
  
  const vh = window.innerHeight;
  const progress = Math.min(Math.max(scrollY / vh, 0), 1);

  // Custom shader for liquid/glitch effect
  const shaderUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTexture: { value: texture },
    uProgress: { value: 0 },
    uOpacity: { value: 1.0 }
  }), [texture]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const material = meshRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uProgress.value = progress;
    
    // Fade out as it reaches the end of the scroll
    material.uniforms.uOpacity.value = 1.0 - Math.min(Math.max((progress - 0.4) * 2, 0), 1);

    // Movement
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
    
    const startScale = viewport.width > 10 ? 10 : 6;
    const endScale = 1.2;
    const currentScale = startScale - (startScale - endScale) * progress;
    meshRef.current.scale.set(currentScale, currentScale / 2.5, 1);

    const startX = 0;
    const endX = -viewport.width / 2 + 2;
    const startY = 0;
    const endY = viewport.height / 2 - 1.5;

    meshRef.current.position.x = startX + (endX - startX) * progress;
    meshRef.current.position.y = startY + (endY - startY) * progress;
    meshRef.current.position.z = 1 - progress * 2;
  });

  return (
    <Float speed={3} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <planeGeometry args={[1, 1, 32, 32]} />
        <shaderMaterial
          transparent
          uniforms={shaderUniforms}
          vertexShader={`
            uniform float uTime;
            uniform float uProgress;
            varying vec2 vUv;
            
            void main() {
              vUv = uv;
              vec3 pos = position;
              
              // Liquid wave effect
              float wave = sin(pos.x * 2.0 + uTime) * cos(pos.y * 2.0 + uTime) * 0.1 * (1.0 - uProgress);
              pos.z += wave;
              
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `}
          fragmentShader={`
            uniform sampler2D uTexture;
            uniform float uTime;
            uniform float uProgress;
            uniform float uOpacity;
            varying vec2 vUv;
            
            void main() {
              // Slight RGB shift
              float shift = 0.005 * (1.0 - uProgress);
              vec4 r = texture2D(uTexture, vUv + vec2(shift, 0.0));
              vec4 g = texture2D(uTexture, vUv);
              vec4 b = texture2D(uTexture, vUv - vec2(shift, 0.0));
              
              vec4 color = vec4(r.r, g.g, b.b, g.a * uOpacity);
              
              // Neon glow based on time
              float glow = sin(uTime * 2.0) * 0.1 + 0.9;
              color.rgb *= glow;
              
              if (color.a < 0.01) discard;
              gl_FragColor = color;
            }
          `}
        />
      </mesh>
    </Float>
  );
};

export default HeroLogo;
