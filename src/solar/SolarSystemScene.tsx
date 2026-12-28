import React, { Suspense, useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import { ExperienceMode } from '../hooks/usePerformanceMode';
import { PLANET_STOPS } from '../data/solarverseData';
import { generatePlanetTextures } from './textures';
import { DrostePortal } from './DrostePortal';
import { PlanetNodes } from './PlanetNodes';
import { SolarCameraRig } from './SolarCameraRig';
import { SpaceAtmosphere } from './SpaceAtmosphere';

interface SolarSystemSceneProps {
  mode: Exclude<ExperienceMode, 'fallback-2d'>;
  scrollProgressRef: React.MutableRefObject<number>;
  selectedSkill: string | null;
  onSelectSkill: (name: string) => void;
  onSelectProjectId: (id: string) => void;
}

/**
 * Master Solarverse 3D Canvas — brings together the 7 planets,
 * 6 Droste-style recursive portals, nebulae, asteroid belt, and camera journey rig.
 */
export const SolarSystemScene: React.FC<SolarSystemSceneProps> = ({
  mode,
  scrollProgressRef,
  selectedSkill,
  onSelectSkill,
  onSelectProjectId,
}) => {
  const isFull = mode === 'full-3d';

  const textures = useMemo(() => generatePlanetTextures(isFull), [isFull]);

  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  // Compute the 6 Droste portals situated between consecutive planet stops
  const portals = useMemo(() => {
    return PLANET_STOPS.slice(0, -1).map((from, idx) => {
      const to = PLANET_STOPS[idx + 1];
      const pos: [number, number, number] = [
        (from.position[0] + to.position[0]) / 2,
        (from.position[1] + to.position[1]) / 2,
        (from.position[2] + to.position[2]) / 2,
      ];
      return {
        id: `${from.id}-to-${to.id}`,
        position: pos,
        lookAt: to.position,
        colorA: from.accent,
        colorB: to.accent,
        ringCount: (idx % 3) + 2,
        scale: isFull ? 1 : 0.85,
      };
    });
  }, [isFull]);

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={isFull ? [1, 1.75] : [1, 1.2]}
        camera={{ position: [-2.4, 1.0, 12.8], fov: 50, near: 0.1, far: 260 }}
        gl={{ antialias: isFull, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#080D25']} />
        <fog attach="fog" args={['#0B1233', 28, 125]} />

        {/* Rich multi-point cosmic lighting so planets pop vibrantly */}
        <ambientLight intensity={0.95} color="#C7D2FE" />
        <directionalLight position={[12, 16, 18]} intensity={1.65} color="#FFF8E1" />
        <pointLight position={[0, 0, 0]} intensity={2.6} distance={48} color="#FFD43B" />
        <pointLight position={[10, 4, -28]} intensity={1.8} distance={34} color="#35B8FF" />
        <pointLight position={[-9, 4, -56]} intensity={1.7} distance={34} color="#B79CFF" />
        <pointLight position={[8, 2, -84]} intensity={1.8} distance={34} color="#FF654F" />
        <pointLight position={[-10, 4, -112]} intensity={1.7} distance={38} color="#FFB15C" />
        <pointLight position={[9, 4, -140]} intensity={1.8} distance={38} color="#B79CFF" />
        <pointLight position={[0, 2, -168]} intensity={1.9} distance={38} color="#36E0D0" />

        <Suspense fallback={null}>
          <SolarCameraRig
            scrollProgressRef={scrollProgressRef}
            enableParallax={isFull}
          />

          <Stars
            radius={110}
            depth={70}
            count={isFull ? 2400 : 900}
            factor={3.4}
            saturation={0.5}
            fade
            speed={0.45}
          />

          <SpaceAtmosphere isFull={isFull} />

          <PlanetNodes
            textures={textures}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
            onSelectProjectId={onSelectProjectId}
            isFull={isFull}
          />

          {portals.map((portal) => (
            <DrostePortal
              key={portal.id}
              position={portal.position}
              lookAt={portal.lookAt}
              colorA={portal.colorA}
              colorB={portal.colorB}
              ringCount={portal.ringCount}
              scale={portal.scale}
            />
          ))}

          <Sparkles
            count={isFull ? 140 : 45}
            scale={[28, 16, 180]}
            position={[0, 0, -82]}
            size={isFull ? 2.4 : 1.7}
            speed={0.3}
            color="#FFD43B"
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
