import React, { useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const chamberSkills = [
  { name: 'HTML', category: 'Frontend', detail: 'Semantic structure & accessible markup' },
  { name: 'CSS', category: 'Frontend', detail: 'Responsive layouts, Flexbox, Grid & Tailwind' },
  { name: 'JavaScript', category: 'Frontend', detail: 'Interactive DOM & async web logic' },
  { name: 'React', category: 'Frontend', detail: 'Component-driven UI & state architecture' },
  { name: 'TypeScript', category: 'Frontend', detail: 'Type-safe application development' },
  { name: 'MySQL', category: 'Database', detail: 'Relational schema & structured queries' },
  { name: 'MongoDB', category: 'Database', detail: 'Document-oriented NoSQL storage' },
  { name: 'GitHub', category: 'Tools', detail: 'Version control & project collaboration' },
  { name: 'Godot', category: 'Game Engine', detail: 'Godot 4.7.2 & GDScript 2D game dev' },
  { name: 'Antigravity', category: 'AI Workflow', detail: 'AI-assisted rapid prototyping & building' },
];

interface SkillChamberProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
}

const HolographicPanel: React.FC<{
  skill: (typeof chamberSkills)[number];
  position: [number, number, number];
  rotationY: number;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}> = ({ skill, position, rotationY, index, isSelected, onSelect }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y =
      position[1] + Math.sin(t * 1.6 + index * 0.7) * 0.12 + (hovered || isSelected ? 0.18 : 0);
  });

  const active = hovered || isSelected;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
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
      <mesh>
        <boxGeometry args={[1.65, 0.85, 0.06]} />
        <meshStandardMaterial
          color={active ? '#E0E7FF' : '#FFFFFF'}
          emissive={active ? '#38BDF8' : '#C7D2FE'}
          emissiveIntensity={active ? 0.25 : 0.08}
          transparent
          opacity={0.94}
        />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[1.55, 0.75]} />
        <meshBasicMaterial
          color={active ? '#0EA5E9' : '#6366F1'}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
      <Text
        position={[0, 0.07, 0.05]}
        fontSize={0.2}
        color="#0F172A"
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
      <Text
        position={[0, -0.18, 0.05]}
        fontSize={0.1}
        color="#4F46E5"
        anchorX="center"
        anchorY="middle"
      >
        {skill.category}
      </Text>
    </group>
  );
};

export const SkillChamber: React.FC<SkillChamberProps> = ({
  selectedSkill,
  onSelectSkill,
}) => {
  return (
    <group position={[0, 0, -41]}>
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[10, 32]} />
        <meshStandardMaterial color="#E0F2FE" roughness={0.75} />
      </mesh>

      {[-5.5, 5.5].map((x, idx) => (
        <group key={idx} position={[x, 2.2, -1]}>
          <mesh>
            <boxGeometry args={[0.7, 5.0, 0.7]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.37]}>
            <planeGeometry args={[0.2, 3.8]} />
            <meshBasicMaterial color="#0EA5E9" transparent opacity={0.7} />
          </mesh>
        </group>
      ))}

      {chamberSkills.map((skill, idx) => {
        const row = idx < 5 ? 0 : 1;
        const col = idx % 5;
        const x = (col - 2) * 2.05;
        const y = row === 0 ? 2.75 : 1.55;
        const z = row === 0 ? -1.2 : 0.4;
        const rotY = (2 - col) * 0.14;

        return (
          <HolographicPanel
            key={skill.name}
            skill={skill}
            position={[x, y, z]}
            rotationY={rotY}
            index={idx}
            isSelected={selectedSkill === skill.name}
            onSelect={() => onSelectSkill(skill.name)}
          />
        );
      })}
    </group>
  );
};
