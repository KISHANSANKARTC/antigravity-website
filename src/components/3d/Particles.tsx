import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Particles: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const count = 5000;
  const mesh = useRef<THREE.Points>(null);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15; // z
    }
    return positions;
  }, [count]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color('#ffffff') },
    uColor2: { value: new THREE.Color('#f7bc08') },
  }), []);

  useFrame((state) => {
    if (mesh.current) {
      // Rotate the entire particle field slowly
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
      
      // Update uniform for shader
      (mesh.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.elapsedTime;
      
      // Move particles up as we scroll down (parallax)
      mesh.current.position.y = (scrollY * 0.005);
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vElevation;
          
          void main() {
            vec4 modelPosition = modelMatrix * vec4(position, 1.0);
            
            // Rising bubble motion
            float speed = 0.5 + fract(sin(position.x * 100.0) * 100.0) * 1.5;
            modelPosition.y += mod(uTime * speed, 20.0) - 10.0;
            modelPosition.x += sin(modelPosition.y * 0.5 + uTime) * 0.2;
            
            vec4 viewPosition = viewMatrix * modelPosition;
            vec4 projectedPosition = projectionMatrix * viewPosition;
            
            gl_Position = projectedPosition;
            gl_PointSize = 6.0 * (1.0 / -viewPosition.z);
            
            vElevation = modelPosition.y;
          }
        `}
        fragmentShader={`
          uniform vec3 uColor1;
          uniform vec3 uColor2;
          varying float vElevation;
          
          void main() {
            // Circular particle
            float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
            float strength = 0.05 / distanceToCenter - 0.1;
            
            vec3 color = mix(uColor1, uColor2, vElevation * 0.1 + 0.5);
            
            gl_FragColor = vec4(color, strength * 0.8);
          }
        `}
      />
    </points>
  );
};

export default Particles;
