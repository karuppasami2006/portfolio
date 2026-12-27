import React, { useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProjectDimensionProps {
  onSelectProjectId: (id: string) => void;
}

const portals = [
  {
    id: 'ideal-neet-academy',
    label: 'IDEAL NEET ACADEMY',
    sub: 'Educational Portal',
    pos: [-3.4, 2.0, -61] as [number, number, number],
    rotY: 0.28,
    color: '#0EA5E9',
  },
  {
    id: 'roy-restaurant',
    label: 'ROY RESTAURANT',
    sub: 'Restaurant Web App',
    pos: [0, 2.15, -62.5] as [number, number, number],
    rotY: 0,
    color: '#EC4899',
  },
  {
    id: 'forest-hopper',
    label: 'FOREST HOPPER',
    sub: '2D Fantasy Game',
    pos: [3.4, 2.0, -61] as [number, number, number],
    rotY: -0.28,
    color: '#7C3AED',
  },
];

const ProjectPortal: React.FC<{
  portal: (typeof portals)[number];
  onSelect: () => void;
}> = ({ portal, onSelect }) => {
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.getElapsedTime() * (hovered ? 1.4 : 0.6);
    }
  });

  return (
    <group
      position={portal.pos}
      rotation={[0, portal.rotY, 0]}
      scale={hovered ? 1.08 : 1}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <mesh ref={ringRef}>
        <torusGeometry args={[1.3, 0.08, 12, 42]} />
        <meshBasicMaterial color={portal.color} />
      </mesh>
      <mesh>
        <circleGeometry args={[1.22, 32]} />
        <meshBasicMaterial
          color="#FFFFFF"
          transparent
          opacity={hovered ? 0.78 : 0.58}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Text
        position={[0, 0.12, 0.08]}
        fontSize={0.18}
        color="#0F172A"
        anchorX="center"
        anchorY="middle"
      >
        {portal.label}
      </Text>
      <Text
        position={[0, -0.18, 0.08]}
        fontSize={0.11}
        color={portal.color}
        anchorX="center"
        anchorY="middle"
      >
        {portal.sub}
      </Text>
    </group>
  );
};

export const ProjectDimension: React.FC<ProjectDimensionProps> = ({
  onSelectProjectId,
}) => {
  return (
    <group>
      {portals.map((portal) => (
        <ProjectPortal
          key={portal.id}
          portal={portal}
          onSelect={() => onSelectProjectId(portal.id)}
        />
      ))}
    </group>
  );
};
