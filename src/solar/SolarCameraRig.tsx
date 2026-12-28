import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLANET_STOPS } from '../data/solarverseData';

interface SolarCameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  enableParallax: boolean;
}

/**
 * Planet-to-Planet cinematic camera journey controller.
 * Interpolates smoothly through every planet stop and dives right through
 * the Droste-style portal midpoints between worlds. Supports forward AND reverse scroll.
 */
export const SolarCameraRig: React.FC<SolarCameraRigProps> = ({
  scrollProgressRef,
  enableParallax,
}) => {
  const { camera, pointer, size } = useThree();

  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints: THREE.Vector3[] = [];
    const lookPoints: THREE.Vector3[] = [];

    PLANET_STOPS.forEach((stop, idx) => {
      const [px, py, pz] = stop.position;
      // Offset camera slightly left/right on alternating planets so both the
      // glowing planet and the docked UI panel frame each other cleanly
      const sideOffset = idx === 0 ? -2.4 : idx % 2 === 1 ? -3.4 : 3.4;
      const dist = stop.radius * 3.15 + 3.2;

      posPoints.push(new THREE.Vector3(px + sideOffset, py + 1.0, pz + dist));
      lookPoints.push(new THREE.Vector3(px + sideOffset * 0.35, py, pz));

      // Add a midpoint passing straight through the Droste portal to the next planet
      if (idx < PLANET_STOPS.length - 1) {
        const next = PLANET_STOPS[idx + 1];
        const mx = (px + next.position[0]) / 2;
        const my = (py + next.position[1]) / 2;
        const mz = (pz + next.position[2]) / 2;
        posPoints.push(new THREE.Vector3(mx, my + 0.5, mz + 3.2));
        lookPoints.push(
          new THREE.Vector3(next.position[0], next.position[1], next.position[2])
        );
      }
    });

    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.45),
    };
  }, []);

  const smoothedT = useRef(0);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(-0.8, 0, 0));

  useFrame((_, delta) => {
    // Aspect-ratio adaptive FOV for Desktop / Tablet / Portrait Mobile
    const aspect = size.width / Math.max(1, size.height);
    const targetFov = aspect < 0.72 ? 68 : aspect < 1.1 ? 58 : 50;
    if (
      camera instanceof THREE.PerspectiveCamera &&
      Math.abs(camera.fov - targetFov) > 0.1
    ) {
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 4, delta);
      camera.updateProjectionMatrix();
    }

    const target = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    smoothedT.current = THREE.MathUtils.damp(smoothedT.current, target, 4.2, delta);

    posCurve.getPointAt(smoothedT.current, desiredPos);
    lookCurve.getPointAt(smoothedT.current, desiredLook);

    if (enableParallax) {
      desiredPos.x += pointer.x * 0.65;
      desiredPos.y += pointer.y * 0.35;
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, 5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, 5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, 5, delta);

    currentLook.current.x = THREE.MathUtils.damp(
      currentLook.current.x,
      desiredLook.x,
      5,
      delta
    );
    currentLook.current.y = THREE.MathUtils.damp(
      currentLook.current.y,
      desiredLook.y,
      5,
      delta
    );
    currentLook.current.z = THREE.MathUtils.damp(
      currentLook.current.z,
      desiredLook.z,
      5,
      delta
    );

    camera.lookAt(currentLook.current);
  });

  return null;
};
