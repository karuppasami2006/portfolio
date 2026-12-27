import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const trees: Array<[number, number, number]> = [
  [-4.6, 0, -19],
  [4.8, 0, -20.5],
  [-5.2, 0, -24],
  [4.5, 0, -25.5],
  [-4.0, 0, -28],
  [5.2, 0, -28.5],
];

/**
 * Scene 02 — Vibrant torii-inspired portal leading into a fresh spring emerald forest path.
 */
export const PortalForest: React.FC = () => {
  const portalRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (portalRingRef.current) {
      portalRingRef.current.rotation.z = t * 0.45;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.65;
    }
  });

  return (
    <group>
      {/* Torii-Inspired Dimensional Portal */}
      <group position={[0, 2.0, -15]}>
        <mesh position={[-3.2, -0.5, 0]}>
          <cylinderGeometry args={[0.22, 0.28, 4.8, 12]} />
          <meshStandardMaterial color="#F43F5E" roughness={0.45} />
        </mesh>
        <mesh position={[3.2, -0.5, 0]}>
          <cylinderGeometry args={[0.22, 0.28, 4.8, 12]} />
          <meshStandardMaterial color="#F43F5E" roughness={0.45} />
        </mesh>
        <mesh position={[0, 2.0, 0]}>
          <boxGeometry args={[7.8, 0.36, 0.45]} />
          <meshStandardMaterial color="#E11D48" roughness={0.45} />
        </mesh>

        <mesh ref={portalRingRef}>
          <torusGeometry args={[2.35, 0.08, 12, 48]} />
          <meshBasicMaterial color="#6366F1" />
        </mesh>
        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.95, 0.045, 10, 40]} />
          <meshBasicMaterial color="#0EA5E9" />
        </mesh>
        <mesh>
          <circleGeometry args={[1.9, 32]} />
          <meshBasicMaterial
            color="#BAE6FD"
            transparent
            opacity={0.32}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Fresh Spring Forest Path & Trees */}
      <mesh position={[0, -0.2, -23]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#D1FAE5" roughness={0.9} />
      </mesh>

      {trees.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh position={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.16, 0.24, 2.4, 8]} />
            <meshStandardMaterial color="#92400E" roughness={0.85} />
          </mesh>
          <mesh position={[0, 2.9, 0]}>
            <coneGeometry args={[1.25, 2.4, 7]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#10B981' : '#34D399'}
              roughness={0.7}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};
