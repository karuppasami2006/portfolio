import React from 'react';

const rooftopPositions: Array<{ pos: [number, number, number]; scale: [number, number, number] }> = [
  { pos: [2.3, -0.4, 1.6], scale: [3.6, 2.2, 3.2] }, // Kai's rooftop
  { pos: [-3.8, -0.8, 0.5], scale: [3.4, 2.4, 3.4] },
  { pos: [5.5, -1.2, -3.5], scale: [4.0, 2.6, 3.6] },
  { pos: [-5.8, -1.0, -5.0], scale: [3.8, 2.5, 3.8] },
];

const mountainPeaks: Array<{ pos: [number, number, number]; radius: number; height: number }> = [
  { pos: [-14, -2, -16], radius: 9, height: 14 },
  { pos: [0, -2.5, -20], radius: 11, height: 15 },
  { pos: [15, -2, -17], radius: 9, height: 13 },
];

/**
 * Scene 01 — Bright sunlit Japanese-inspired village with ivory rooftops,
 * sakura-coral accents, and soft blue-indigo mountain silhouettes.
 */
export const VillageEntrance: React.FC = () => {
  return (
    <group>
      {/* Warm Sunlit Sky Disc */}
      <mesh position={[5.5, 8.2, -22]}>
        <circleGeometry args={[3.4, 32]} />
        <meshBasicMaterial color="#FFF4CC" />
      </mesh>
      <mesh position={[5.5, 8.2, -22.2]}>
        <circleGeometry args={[5.4, 32]} />
        <meshBasicMaterial color="#FDE68A" transparent opacity={0.35} />
      </mesh>

      {/* Distant Mountain Silhouettes */}
      {mountainPeaks.map((m, i) => (
        <mesh key={i} position={m.pos}>
          <coneGeometry args={[m.radius, m.height, 6]} />
          <meshStandardMaterial color="#93C5FD" roughness={0.9} />
        </mesh>
      ))}

      {/* Sunlit Village Rooftops */}
      {rooftopPositions.map((roof, idx) => (
        <group key={idx} position={roof.pos}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={roof.scale} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.7} />
          </mesh>
          <mesh position={[0, roof.scale[1] / 2 + 0.35, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[roof.scale[0] * 0.78, 0.9, 4]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#6366F1' : '#0EA5E9'} roughness={0.55} />
          </mesh>
          <mesh position={[roof.scale[0] * 0.38, roof.scale[1] / 2 - 0.1, roof.scale[2] * 0.48]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshBasicMaterial color="#FB7185" />
          </mesh>
        </group>
      ))}
    </group>
  );
};
