import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createPortalSwirlMaterial } from './shaders';

interface DrostePortalProps {
  position: [number, number, number];
  lookAt: [number, number, number];
  colorA: string;
  colorB: string;
  ringCount?: number;
  scale?: number;
}

/**
 * Droste-style recursive portal gateway positioned between two planets.
 * Displays a custom GLSL swirling aperture with a miniature nested solar system
 * orbiting inside the opening so visitors literally fly into a world-within-a-world.
 */
export const DrostePortal: React.FC<DrostePortalProps> = ({
  position,
  lookAt,
  colorA,
  colorB,
  ringCount = 3,
  scale = 1,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const miniSystemRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const swirlMat = useMemo(
    () => createPortalSwirlMaterial(colorA, colorB),
    [colorA, colorB]
  );

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    }
  }, [lookAt]);

  useEffect(() => {
    return () => {
      swirlMat.dispose();
    };
  }, [swirlMat]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    swirlMat.uniforms.uTime.value = t;
    if (miniSystemRef.current) {
      miniSystemRef.current.rotation.y = t * 0.85;
      miniSystemRef.current.rotation.x = Math.sin(t * 0.45) * 0.25 + 0.35;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.65;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Custom GLSL swirling Droste aperture */}
      <mesh material={swirlMat}>
        <planeGeometry args={[9.5, 9.5]} />
      </mesh>

      {/* Outer crisp cosmic rim */}
      <mesh>
        <torusGeometry args={[3.55, 0.08, 12, 56]} />
        <meshBasicMaterial color={colorA} transparent opacity={0.85} />
      </mesh>

      {/* Secondary counter-rotating dashed feel ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[2.9, 0.045, 10, 48]} />
        <meshBasicMaterial color={colorB} transparent opacity={0.75} />
      </mesh>

      {/* Miniature nested solar system inside the portal opening */}
      <group ref={miniSystemRef} scale={0.55}>
        {/* Mini Sun */}
        <mesh>
          <sphereGeometry args={[0.52, 16, 16]} />
          <meshBasicMaterial color="#FFD43B" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.76, 14, 14]} />
          <meshBasicMaterial color="#FF8C42" transparent opacity={0.28} />
        </mesh>

        {/* Orbiting miniature rings + planet dots */}
        {Array.from({ length: ringCount }).map((_, idx) => {
          const r = 1.25 + idx * 0.72;
          const colors = ['#35B8FF', '#FF654F', '#B79CFF', '#36E0D0'];
          const angle = idx * 2.1;
          return (
            <group key={idx} rotation={[Math.PI / 2, idx * 0.28, 0]}>
              <mesh>
                <torusGeometry args={[r, 0.02, 8, 36]} />
                <meshBasicMaterial
                  color={colors[idx % colors.length]}
                  transparent
                  opacity={0.65}
                />
              </mesh>
              <mesh position={[Math.cos(angle) * r, Math.sin(angle) * r, 0]}>
                <sphereGeometry args={[0.16, 12, 12]} />
                <meshBasicMaterial color={colors[idx % colors.length]} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
};
