import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { ExperienceMode } from '../hooks/usePerformanceMode';
import { CameraRig } from './CameraRig';
import { KaiCharacter } from './KaiCharacter';
import { VillageEntrance } from './scenes/VillageEntrance';
import { PortalForest } from './scenes/PortalForest';
import { SkillChamber } from './scenes/SkillChamber';
import { ProjectDimension } from './scenes/ProjectDimension';
import { FinalPlatform } from './scenes/FinalPlatform';

interface ShinobiSceneProps {
  mode: Exclude<ExperienceMode, 'fallback-2d'>;
  scrollProgressRef: React.MutableRefObject<number>;
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
  onSelectProjectId: (id: string) => void;
}

/**
 * Bright, fresh daylight Three.js / React Three Fiber world for Shinobi Dimension.
 */
export const ShinobiScene: React.FC<ShinobiSceneProps> = ({
  mode,
  scrollProgressRef,
  selectedSkill,
  onSelectSkill,
  onSelectProjectId,
}) => {
  const isFull = mode === 'full-3d';

  return (
    <div className="pointer-events-auto fixed inset-0 z-0">
      <Canvas
        dpr={isFull ? [1, 1.75] : [1, 1.2]}
        camera={{ position: [0, 3.1, 11.5], fov: 50, near: 0.1, far: 140 }}
        gl={{ antialias: isFull, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#DFF1FF']} />
        <fog attach="fog" args={['#E4F3FF', 20, 68]} />

        {/* Crisp Daylight & Sunlit Accent Lighting */}
        <ambientLight intensity={1.35} color="#FFFFFF" />
        <directionalLight position={[8, 15, 10]} intensity={1.75} color="#FFF8E7" />
        <pointLight position={[0, 5, -15]} intensity={1.4} distance={26} color="#A78BFA" />
        <pointLight position={[0, 4, -41]} intensity={1.4} distance={24} color="#38BDF8" />
        <pointLight position={[0, 4, -61]} intensity={1.4} distance={26} color="#FB7185" />

        <Suspense fallback={null}>
          <CameraRig
            scrollProgressRef={scrollProgressRef}
            enableParallax={isFull}
          />
          <KaiCharacter scrollProgressRef={scrollProgressRef} />

          <VillageEntrance />
          <PortalForest />
          <SkillChamber
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
          />
          <ProjectDimension onSelectProjectId={onSelectProjectId} />
          <FinalPlatform />

          {/* Floating Sakura / Sunlit Particles */}
          <Sparkles
            count={isFull ? 95 : 35}
            scale={[18, 10, 95]}
            position={[0, 3, -38]}
            size={isFull ? 2.4 : 1.7}
            speed={0.35}
            color="#FB7185"
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
