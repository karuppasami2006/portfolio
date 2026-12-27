import React from 'react';

/**
 * Scene 05 — Sunlit elevated stone platform overlooking the bright horizon.
 */
export const FinalPlatform: React.FC = () => {
  return (
    <group position={[0, 0, -82]}>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[5.2, 5.8, 0.6, 24]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.6, 4.9, 36]} />
        <meshBasicMaterial color="#0EA5E9" transparent opacity={0.75} />
      </mesh>

      {/* Distant Warm Sun */}
      <mesh position={[-4.5, 6.5, -18]}>
        <circleGeometry args={[3.2, 32]} />
        <meshBasicMaterial color="#FEF08A" />
      </mesh>
      <mesh position={[-4.5, 6.5, -18.2]}>
        <circleGeometry args={[4.8, 32]} />
        <meshBasicMaterial color="#FDBA74" transparent opacity={0.32} />
      </mesh>
    </group>
  );
};
