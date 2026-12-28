import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PLANET_STOPS, solarSkills, solarWorkflow } from '../data/solarverseData';
import { createAtmosphereMaterial } from './shaders';
import { PlanetTextures } from './textures';

interface PlanetNodesProps {
  textures: PlanetTextures;
  selectedSkill: string | null;
  onSelectSkill: (name: string) => void;
  onSelectProjectId: (id: string) => void;
  isFull: boolean;
}

export const PlanetNodes: React.FC<PlanetNodesProps> = ({
  textures,
  selectedSkill,
  onSelectSkill,
  onSelectProjectId,
  isFull,
}) => {
  const sunRef = useRef<THREE.Mesh>(null);
  const sunRingRef = useRef<THREE.Mesh>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const earthCloudRef = useRef<THREE.Mesh>(null);
  const earthMoonRef = useRef<THREE.Group>(null);
  const mercuryRef = useRef<THREE.Mesh>(null);
  const skillOrbitRef = useRef<THREE.Group>(null);
  const marsRef = useRef<THREE.Mesh>(null);
  const jupiterRef = useRef<THREE.Mesh>(null);
  const jupiterMoonRef = useRef<THREE.Group>(null);
  const saturnRef = useRef<THREE.Mesh>(null);
  const saturnWorkflowRef = useRef<THREE.Group>(null);
  const neptuneRef = useRef<THREE.Mesh>(null);
  const signalRef1 = useRef<THREE.Mesh>(null);
  const signalRef2 = useRef<THREE.Mesh>(null);

  const [hoveredBeacon, setHoveredBeacon] = useState<string | null>(null);

  // Atmospheric glow shaders with cleanup
  const atmospheres = useMemo(
    () => ({
      sun: createAtmosphereMaterial('#FF8C42', 1.15, 2.1),
      earth: createAtmosphereMaterial('#35B8FF', 0.95, 2.5),
      mercury: createAtmosphereMaterial('#B79CFF', 0.65, 2.8),
      mars: createAtmosphereMaterial('#FF654F', 0.85, 2.6),
      jupiter: createAtmosphereMaterial('#FFB15C', 0.8, 2.8),
      saturn: createAtmosphereMaterial('#B79CFF', 0.8, 2.6),
      neptune: createAtmosphereMaterial('#36E0D0', 1.0, 2.4),
    }),
    []
  );

  useEffect(() => {
    return () => {
      Object.values(atmospheres).forEach((m) => m.dispose());
    };
  }, [atmospheres]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (sunRef.current) sunRef.current.rotation.y += delta * 0.12;
    if (sunRingRef.current) sunRingRef.current.rotation.z += delta * 0.25;

    if (earthRef.current) earthRef.current.rotation.y += delta * 0.18;
    if (earthCloudRef.current) earthCloudRef.current.rotation.y += delta * 0.24;
    if (earthMoonRef.current) earthMoonRef.current.rotation.y = t * 0.55;

    if (mercuryRef.current) mercuryRef.current.rotation.y += delta * 0.16;
    if (skillOrbitRef.current) skillOrbitRef.current.rotation.y = t * 0.18;

    if (marsRef.current) marsRef.current.rotation.y += delta * 0.14;
    if (jupiterRef.current) jupiterRef.current.rotation.y += delta * 0.15;
    if (jupiterMoonRef.current) jupiterMoonRef.current.rotation.y = t * 0.42;

    if (saturnRef.current) saturnRef.current.rotation.y += delta * 0.12;
    if (saturnWorkflowRef.current) saturnWorkflowRef.current.rotation.z = t * 0.1;

    if (neptuneRef.current) neptuneRef.current.rotation.y += delta * 0.16;

    // Pulsing communication signal waves on Neptune
    if (signalRef1.current) {
      const s = 1 + (Math.sin(t * 2.2) * 0.5 + 0.5) * 0.65;
      signalRef1.current.scale.set(s, s, 1);
    }
    if (signalRef2.current) {
      const s = 1 + (Math.sin(t * 2.2 + Math.PI) * 0.5 + 0.5) * 0.65;
      signalRef2.current.scale.set(s, s, 1);
    }
  });

  const segments = isFull ? 48 : 28;
  const [sunStop, earthStop, mercuryStop, marsStop, jupiterStop, saturnStop, neptuneStop] =
    PLANET_STOPS;

  const marsProjects = [
    { id: 'ideal-neet-academy', label: 'IDEAL NEET', pos: [-3.4, 2.3, 1.5] as [number, number, number], color: '#35B8FF' },
    { id: 'roy-restaurant', label: 'ROY DINING', pos: [0.2, 3.1, 1.8] as [number, number, number], color: '#FFD43B' },
    { id: 'forest-hopper', label: 'FOREST HOPPER', pos: [3.4, 2.1, 1.2] as [number, number, number], color: '#36E0D0' },
  ];

  return (
    <group>
      {/* 1. SUN — HOME */}
      <group position={sunStop.position}>
        <mesh ref={sunRef}>
          <sphereGeometry args={[sunStop.radius, segments, segments]} />
          <meshBasicMaterial map={textures.sun} />
        </mesh>
        <mesh material={atmospheres.sun} scale={1.18}>
          <sphereGeometry args={[sunStop.radius, 32, 32]} />
        </mesh>
        {/* Outer soft solar flare halo */}
        <mesh material={atmospheres.sun} scale={1.36}>
          <sphereGeometry args={[sunStop.radius, 32, 32]} />
        </mesh>
        {/* Solar flare orbital ring */}
        <mesh ref={sunRingRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[4.4, 0.055, 10, 64]} />
          <meshBasicMaterial color="#FFD43B" transparent opacity={0.75} />
        </mesh>
        <mesh rotation={[Math.PI / 2.1, -0.3, 0]}>
          <torusGeometry args={[5.2, 0.03, 8, 64]} />
          <meshBasicMaterial color="#FF8C42" transparent opacity={0.5} />
        </mesh>
      </group>

      {/* 2. EARTH — ABOUT */}
      <group position={earthStop.position}>
        <mesh ref={earthRef}>
          <sphereGeometry args={[earthStop.radius, segments, segments]} />
          <meshStandardMaterial map={textures.earth} roughness={0.62} metalness={0.08} />
        </mesh>
        <mesh ref={earthCloudRef} scale={1.03}>
          <sphereGeometry args={[earthStop.radius, 32, 32]} />
          <meshStandardMaterial
            map={textures.earthClouds}
            transparent
            opacity={0.75}
            depthWrite={false}
          />
        </mesh>
        <mesh material={atmospheres.earth} scale={1.12}>
          <sphereGeometry args={[earthStop.radius, 32, 32]} />
        </mesh>
        {/* Orbiting Observatory Moon */}
        <group ref={earthMoonRef}>
          <mesh position={[3.8, 0.5, 0]}>
            <sphereGeometry args={[0.42, 18, 18]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.15, 0]}>
            <torusGeometry args={[3.8, 0.025, 8, 56]} />
            <meshBasicMaterial color="#36E0D0" transparent opacity={0.45} />
          </mesh>
        </group>
      </group>

      {/* 3. MERCURY — SKILLS (Interactive Holo-Ring Array) */}
      <group position={mercuryStop.position}>
        <mesh ref={mercuryRef}>
          <sphereGeometry args={[mercuryStop.radius, segments, segments]} />
          <meshStandardMaterial map={textures.mercury} roughness={0.7} metalness={0.2} />
        </mesh>
        <mesh material={atmospheres.mercury} scale={1.12}>
          <sphereGeometry args={[mercuryStop.radius, 28, 28]} />
        </mesh>

        {/* Orbiting Holographic Skill Nodes */}
        <group ref={skillOrbitRef}>
          {solarSkills.map((skill, idx) => {
            const angle = (idx / solarSkills.length) * Math.PI * 2;
            const r = 3.55;
            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;
            const y = Math.sin(angle * 2) * 0.55;
            const active = selectedSkill === skill.name;
            return (
              <group
                key={skill.name}
                position={[x, y, z]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'auto';
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSkill(skill.name);
                }}
              >
                <mesh>
                  <octahedronGeometry args={[active ? 0.34 : 0.24, 0]} />
                  <meshStandardMaterial
                    color={skill.color}
                    emissive={skill.color}
                    emissiveIntensity={active ? 0.95 : 0.45}
                  />
                </mesh>
                {isFull && (
                  <Text
                    position={[0, 0.48, 0]}
                    fontSize={0.22}
                    color="#FFFFFF"
                    anchorX="center"
                    anchorY="middle"
                  >
                    {skill.name}
                  </Text>
                )}
              </group>
            );
          })}
        </group>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.55, 0.03, 8, 64]} />
          <meshBasicMaterial color="#B79CFF" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* 4. MARS — PROJECTS (Floating Project Beacons) */}
      <group position={marsStop.position}>
        <mesh ref={marsRef}>
          <sphereGeometry args={[marsStop.radius, segments, segments]} />
          <meshStandardMaterial map={textures.mars} roughness={0.78} metalness={0.05} />
        </mesh>
        <mesh material={atmospheres.mars} scale={1.12}>
          <sphereGeometry args={[marsStop.radius, 32, 32]} />
        </mesh>

        {/* 3 Interactive Floating Project Islands */}
        {marsProjects.map((proj) => {
          const hovered = hoveredBeacon === proj.id;
          return (
            <group
              key={proj.id}
              position={proj.pos}
              scale={hovered ? 1.15 : 1}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredBeacon(proj.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredBeacon(null);
                document.body.style.cursor = 'auto';
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectProjectId(proj.id);
              }}
            >
              <mesh>
                <torusGeometry args={[0.62, 0.06, 10, 28]} />
                <meshBasicMaterial color={proj.color} />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.32, 16, 16]} />
                <meshStandardMaterial
                  color={proj.color}
                  emissive={proj.color}
                  emissiveIntensity={hovered ? 1.0 : 0.5}
                />
              </mesh>
              <Text
                position={[0, 0.9, 0]}
                fontSize={0.22}
                color="#FFFFFF"
                anchorX="center"
                anchorY="middle"
              >
                {proj.label}
              </Text>
            </group>
          );
        })}
      </group>

      {/* 5. JUPITER — SERVICES */}
      <group position={jupiterStop.position}>
        <mesh ref={jupiterRef}>
          <sphereGeometry args={[jupiterStop.radius, segments, segments]} />
          <meshStandardMaterial map={textures.jupiter} roughness={0.68} />
        </mesh>
        <mesh material={atmospheres.jupiter} scale={1.1}>
          <sphereGeometry args={[jupiterStop.radius, 32, 32]} />
        </mesh>
        <group ref={jupiterMoonRef}>
          {[0, 1, 2, 3, 4].map((idx) => {
            const angle = (idx / 5) * Math.PI * 2;
            const r = 4.25;
            const cols = ['#35B8FF', '#FFD43B', '#36E0D0', '#FF8C42', '#B79CFF'];
            return (
              <mesh key={idx} position={[Math.cos(angle) * r, (idx - 2) * 0.25, Math.sin(angle) * r]}>
                <boxGeometry args={[0.38, 0.38, 0.38]} />
                <meshStandardMaterial
                  color={cols[idx]}
                  emissive={cols[idx]}
                  emissiveIntensity={0.45}
                />
              </mesh>
            );
          })}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[4.25, 0.03, 8, 64]} />
            <meshBasicMaterial color="#FFB15C" transparent opacity={0.45} />
          </mesh>
        </group>
      </group>

      {/* 6. SATURN — WORKFLOW (6 Ring Beacons) */}
      <group position={saturnStop.position}>
        <mesh ref={saturnRef}>
          <sphereGeometry args={[saturnStop.radius, segments, segments]} />
          <meshStandardMaterial map={textures.saturn} roughness={0.6} />
        </mesh>
        <mesh material={atmospheres.saturn} scale={1.11}>
          <sphereGeometry args={[saturnStop.radius, 32, 32]} />
        </mesh>

        {/* Wide Tilted Saturn Rings */}
        <group rotation={[Math.PI / 2.6, 0.18, -0.22]}>
          <mesh>
            <ringGeometry args={[3.3, 5.4, 64]} />
            <meshBasicMaterial
              map={textures.saturnRing}
              transparent
              opacity={0.92}
              side={THREE.DoubleSide}
            />
          </mesh>
          <group ref={saturnWorkflowRef}>
            {solarWorkflow.map((w, idx) => {
              const angle = (idx / solarWorkflow.length) * Math.PI * 2;
              const r = 4.55;
              return (
                <mesh key={w.step} position={[Math.cos(angle) * r, Math.sin(angle) * r, 0]}>
                  <sphereGeometry args={[0.24, 14, 14]} />
                  <meshStandardMaterial
                    color={w.color}
                    emissive={w.color}
                    emissiveIntensity={0.8}
                  />
                </mesh>
              );
            })}
          </group>
        </group>
      </group>

      {/* 7. NEPTUNE — CONTACT (Ocean Signal Station) */}
      <group position={neptuneStop.position}>
        <mesh ref={neptuneRef}>
          <sphereGeometry args={[neptuneStop.radius, segments, segments]} />
          <meshStandardMaterial map={textures.neptune} roughness={0.5} metalness={0.12} />
        </mesh>
        <mesh material={atmospheres.neptune} scale={1.14}>
          <sphereGeometry args={[neptuneStop.radius, 32, 32]} />
        </mesh>
        {/* Pulsing cyan communication signal rings */}
        <mesh ref={signalRef1} rotation={[Math.PI / 2.2, 0.1, 0]}>
          <torusGeometry args={[3.3, 0.045, 8, 56]} />
          <meshBasicMaterial color="#36E0D0" transparent opacity={0.6} />
        </mesh>
        <mesh ref={signalRef2} rotation={[Math.PI / 2.2, -0.1, 0]}>
          <torusGeometry args={[3.9, 0.035, 8, 56]} />
          <meshBasicMaterial color="#35B8FF" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
};
