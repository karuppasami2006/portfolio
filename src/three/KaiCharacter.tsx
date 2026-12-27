import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface KaiCharacterProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const WAYPOINTS = [
  { t: 0.0, pos: new THREE.Vector3(2.3, 0.75, 1.6), rotY: -0.45 },
  { t: 0.24, pos: new THREE.Vector3(-2.1, 0.0, -21.5), rotY: 0.5 },
  { t: 0.48, pos: new THREE.Vector3(2.5, 0.0, -40.5), rotY: -0.55 },
  { t: 0.72, pos: new THREE.Vector3(-2.4, 0.0, -58.5), rotY: 0.45 },
  { t: 1.0, pos: new THREE.Vector3(2.1, 0.25, -80.5), rotY: -0.4 },
];

/**
 * KAI — Original stylized procedural 3D anime-inspired shinobi companion.
 * Articulated hierarchy supporting breathing, head turn, walking stride, jump/celebration,
 * and glowing chakra ring accents without external copyrighted assets.
 */
export const KaiCharacter: React.FC<KaiCharacterProps> = ({ scrollProgressRef }) => {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const scarfRef = useRef<THREE.Mesh>(null);
  const auraRef = useRef<THREE.Mesh>(null);

  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = scrollProgressRef.current;
    const elapsed = state.clock.getElapsedTime();

    // Interpolate Kai's position between scene waypoints
    let segIdx = 0;
    for (let i = 0; i < WAYPOINTS.length - 1; i++) {
      if (t >= WAYPOINTS[i].t && t <= WAYPOINTS[i + 1].t) {
        segIdx = i;
        break;
      }
    }
    const startWp = WAYPOINTS[segIdx];
    const endWp = WAYPOINTS[Math.min(segIdx + 1, WAYPOINTS.length - 1)];
    const span = Math.max(0.001, endWp.t - startWp.t);
    const localT = THREE.MathUtils.clamp((t - startWp.t) / span, 0, 1);

    targetPos.lerpVectors(startWp.pos, endWp.pos, localT);
    const targetRotY = THREE.MathUtils.lerp(startWp.rotY, endWp.rotY, localT);

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        targetPos.x,
        6,
        delta
      );
      // Subtle jump arc during transitions
      const jumpArc = Math.sin(localT * Math.PI) * 0.45;
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        targetPos.y + jumpArc,
        6,
        delta
      );
      rootRef.current.position.z = THREE.MathUtils.damp(
        rootRef.current.position.z,
        targetPos.z,
        6,
        delta
      );
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        6,
        delta
      );
    }

    // Idle breathing + walking/celebratory limb motion
    const isTransitioning = localT > 0.08 && localT < 0.92;
    const stride = isTransitioning ? Math.sin(elapsed * 8) * 0.45 : 0;

    if (torsoRef.current) {
      torsoRef.current.position.y = 1.05 + Math.sin(elapsed * 2.4) * 0.025;
    }

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(elapsed * 1.1) * 0.14;
      headRef.current.rotation.x = Math.sin(elapsed * 1.8) * 0.05;
    }

    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = stride;
      // Subtle celebratory wave near Project Dimension (t ~ 0.65-0.8)
      const celebrate = t > 0.62 && t < 0.82 ? Math.sin(elapsed * 4) * 0.25 - 0.55 : -stride;
      rightArmRef.current.rotation.x = celebrate;
    }

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = -stride;
      rightLegRef.current.rotation.x = stride;
    }

    if (scarfRef.current) {
      scarfRef.current.rotation.x = 0.25 + Math.sin(elapsed * 3.5) * 0.12;
    }

    if (auraRef.current) {
      auraRef.current.rotation.z = elapsed * 0.7;
    }
  });

  return (
    <group ref={rootRef} position={[2.3, 0.75, 1.6]}>
      {/* Torso + Upper Body */}
      <group ref={torsoRef} position={[0, 1.05, 0]}>
        {/* Dark Indigo Shinobi Tunic */}
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.24, 0.38, 8, 16]} />
          <meshStandardMaterial color="#181B38" roughness={0.6} metalness={0.15} />
        </mesh>

        {/* Crimson Waist Sash */}
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.255, 0.26, 0.1, 16]} />
          <meshStandardMaterial
            color="#FF4D6D"
            emissive="#FF4D6D"
            emissiveIntensity={0.25}
            roughness={0.4}
          />
        </mesh>

        {/* Mystic Violet Shoulder Scarf */}
        <mesh position={[0, 0.24, 0]}>
          <torusGeometry args={[0.23, 0.065, 10, 24]} />
          <meshStandardMaterial color="#39206D" roughness={0.5} />
        </mesh>
        <mesh ref={scarfRef} position={[0, 0.12, -0.26]} rotation={[0.25, 0, 0]}>
          <boxGeometry args={[0.18, 0.55, 0.04]} />
          <meshStandardMaterial
            color="#8657FF"
            emissive="#8657FF"
            emissiveIntensity={0.2}
            roughness={0.45}
          />
        </mesh>

        {/* Head & Stylized Anime Hair */}
        <group ref={headRef} position={[0, 0.52, 0]}>
          <mesh>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshStandardMaterial color="#EED8D1" roughness={0.65} />
          </mesh>

          {/* Expressive Glowing Cyan Eyes */}
          <mesh position={[-0.08, 0.02, 0.215]}>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshBasicMaterial color="#27D8E8" />
          </mesh>
          <mesh position={[0.08, 0.02, 0.215]}>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshBasicMaterial color="#27D8E8" />
          </mesh>

          {/* Original Spiky-Swept Hair Silhouette */}
          <mesh position={[0, 0.12, -0.04]}>
            <sphereGeometry args={[0.255, 16, 16]} />
            <meshStandardMaterial color="#141730" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.28, -0.02]} rotation={[-0.25, 0, 0]}>
            <coneGeometry args={[0.18, 0.34, 6]} />
            <meshStandardMaterial color="#191D3D" roughness={0.45} />
          </mesh>
          <mesh position={[-0.17, 0.19, 0.02]} rotation={[0.1, 0, 0.55]}>
            <coneGeometry args={[0.1, 0.28, 5]} />
            <meshStandardMaterial color="#191D3D" roughness={0.45} />
          </mesh>
          <mesh position={[0.17, 0.19, 0.02]} rotation={[0.1, 0, -0.55]}>
            <coneGeometry args={[0.1, 0.28, 5]} />
            <meshStandardMaterial color="#191D3D" roughness={0.45} />
          </mesh>

          {/* Violet Headband Accent */}
          <mesh position={[0, 0.1, 0]} rotation={[0.08, 0, 0]}>
            <cylinderGeometry args={[0.252, 0.252, 0.055, 20, 1, true]} />
            <meshStandardMaterial
              color="#8657FF"
              emissive="#8657FF"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>

        {/* Arms */}
        <group ref={leftArmRef} position={[-0.31, 0.18, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.075, 0.32, 6, 12]} />
            <meshStandardMaterial color="#181B38" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.08, 12]} />
            <meshStandardMaterial color="#FF4D6D" />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.31, 0.18, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.075, 0.32, 6, 12]} />
            <meshStandardMaterial color="#181B38" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.08, 12]} />
            <meshStandardMaterial color="#FF4D6D" />
          </mesh>
        </group>
      </group>

      {/* Legs */}
      <group ref={leftLegRef} position={[-0.12, 0.56, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.085, 0.36, 6, 12]} />
          <meshStandardMaterial color="#11142B" roughness={0.65} />
        </mesh>
      </group>

      <group ref={rightLegRef} position={[0.12, 0.56, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.085, 0.36, 6, 12]} />
          <meshStandardMaterial color="#11142B" roughness={0.65} />
        </mesh>
      </group>

      {/* Subtle Orbiting Energy Aura Ring */}
      <mesh ref={auraRef} position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.62, 32]} />
        <meshBasicMaterial color="#27D8E8" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};
