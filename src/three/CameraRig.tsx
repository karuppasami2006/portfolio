import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  enableParallax: boolean;
}

/**
 * Scroll-controlled 3D camera controller.
 * Smoothly interpolates position & lookAt along CatmullRom curves so scrolling forward
 * and backward drives the camera cleanly through all 5 Shinobi Dimension scenes.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  scrollProgressRef,
  enableParallax,
}) => {
  const { camera, pointer, size } = useThree();

  const positionCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 3.1, 11.5), // Scene 1: Village Entrance
        new THREE.Vector3(0.4, 2.3, -7.0), // Scene 2: Approaching Portal
        new THREE.Vector3(-0.3, 2.1, -30.0), // Scene 3: Skill Chamber
        new THREE.Vector3(0.2, 2.6, -49.5), // Scene 4: Project Dimension
        new THREE.Vector3(0, 3.1, -72.0), // Scene 5: Final Platform
      ]),
    []
  );

  const lookAtCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.8, 1.8, 0.0),
        new THREE.Vector3(0.0, 1.7, -20.0),
        new THREE.Vector3(0.0, 1.8, -42.0),
        new THREE.Vector3(0.0, 2.0, -63.0),
        new THREE.Vector3(0.4, 1.9, -86.0),
      ]),
    []
  );

  const smoothedProgress = useRef(0);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(0.8, 1.8, 0));

  useFrame((_, delta) => {
    // Adapt FOV smoothly across mobile, tablet, and desktop aspect ratios
    const aspect = size.width / Math.max(1, size.height);
    const targetFov = aspect < 0.75 ? 68 : aspect < 1.15 ? 58 : 50;
    if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 4, delta);
      camera.updateProjectionMatrix();
    }

    const targetT = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      targetT,
      4.5,
      delta
    );

    positionCurve.getPointAt(smoothedProgress.current, desiredPos);
    lookAtCurve.getPointAt(smoothedProgress.current, desiredLook);

    if (enableParallax) {
      desiredPos.x += pointer.x * 0.45;
      desiredPos.y += pointer.y * 0.25;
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
