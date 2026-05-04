import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const FloatingShards: React.FC = () => {
  const count = 40;
  const mesh = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const shards = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        t: Math.random() * 100,
        factor: 20 + Math.random() * 100,
        speed: 0.01 + Math.random() / 200,
        xFactor: -5 + Math.random() * 10,
        yFactor: -5 + Math.random() * 10,
        zFactor: -5 + Math.random() * 10,
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    
    shards.forEach((shard, i) => {
      const { t, factor, speed, xFactor, yFactor, zFactor } = shard;
      const s = t + state.clock.elapsedTime * speed;
      shard.t = s;
      
      dummy.position.set(
        Math.cos(s) * xFactor,
        Math.sin(s) * yFactor,
        Math.cos(s) * zFactor
      );
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.scale.setScalar(0.1 + Math.random() * 0.1);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial 
        color="#ffffff" 
        metalness={0.9} 
        roughness={0.1}
        transmission={0.8}
        thickness={0.5}
        ior={1.5}
        emissive="#f7bc08"
        emissiveIntensity={0.2}
        transparent
      />
    </instancedMesh>
  );
};

export default FloatingShards;
