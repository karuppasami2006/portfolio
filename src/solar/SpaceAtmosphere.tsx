import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SpaceAtmosphereProps {
  isFull: boolean;
}

const nebulaClouds: Array<{
  pos: [number, number, number];
  scale: number;
  color: string;
  opacity: number;
}> = [
  { pos: [-18, 10, -18], scale: 26, color: '#FF8C42', opacity: 0.14 },
  { pos: [24, 6, -42], scale: 28, color: '#35B8FF', opacity: 0.14 },
  { pos: [-22, -6, -72], scale: 30, color: '#7047FF', opacity: 0.16 },
  { pos: [22, 8, -98], scale: 28, color: '#FF654F', opacity: 0.13 },
  { pos: [-20, 6, -128], scale: 32, color: '#B79CFF', opacity: 0.15 },
  { pos: [14, -6, -158], scale: 30, color: '#36E0D0', opacity: 0.16 },
];

/**
 * Rich, colourful cosmic environment: drifting asteroid field,
 * glowing pastel nebula clouds, and faint connecting journey orbit line.
 */
export const SpaceAtmosphere: React.FC<SpaceAtmosphereProps> = ({ isFull }) => {
  const asteroidGroupRef = useRef<THREE.Group>(null);

  const asteroids = useMemo(() => {
    const count = isFull ? 65 : 28;
    const items: Array<{
      pos: [number, number, number];
      scale: number;
      rot: [number, number, number];
      color: string;
    }> = [];
    const colors = ['#FFB15C', '#B79CFF', '#35B8FF', '#FF654F', '#FFD43B'];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const spread = 11 + ((i * 7) % 14);
      const z = -12 - ((i * 23) % 156);
      items.push({
        pos: [
          Math.cos(angle) * spread,
          Math.sin(angle * 1.7) * 9,
          z,
        ],
        scale: 0.12 + ((i * 13) % 10) * 0.025,
        rot: [i * 0.5, i * 0.9, i * 0.3],
        color: colors[i % colors.length],
      });
    }
    return items;
  }, [isFull]);

  useFrame((_, delta) => {
    if (asteroidGroupRef.current) {
      asteroidGroupRef.current.rotation.z += delta * 0.015;
    }
  });

  return (
    <group>
      {/* Colourful soft nebula clouds with smooth additive falloff (no hard edges) */}
      {nebulaClouds.map((cloud, idx) => (
        <mesh key={idx} position={cloud.pos}>
          <sphereGeometry args={[cloud.scale, 16, 16]} />
          <meshBasicMaterial
            color={cloud.color}
            transparent
            opacity={cloud.opacity * 0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Drifting Asteroid Belt */}
      <group ref={asteroidGroupRef}>
        {asteroids.map((a, idx) => (
          <mesh
            key={idx}
            position={a.pos}
            rotation={a.rot}
            scale={a.scale}
          >
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={a.color}
              roughness={0.65}
              metalness={0.25}
              emissive={a.color}
              emissiveIntensity={0.18}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
