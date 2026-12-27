import { useEffect, useState } from 'react';

export type ExperienceMode = 'full-3d' | 'lite-3d' | 'fallback-2d';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Evaluates device capability, reduced-motion preference, and user override
 * to select the optimal 3D/2D experience mode.
 */
export function usePerformanceMode() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isLowSpec, setIsLowSpec] = useState(false);
  const [skipCinematic, setSkipCinematic] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);

    setWebglSupported(checkWebGLSupport());

    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);

    const cores = navigator.hardwareConcurrency ?? 4;
    if (cores <= 2) {
      setIsLowSpec(true);
    }

    return () => {
      motionQuery.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', checkViewport);
    };
  }, []);

  let mode: ExperienceMode = 'full-3d';
  if (!webglSupported || prefersReducedMotion || isLowSpec || skipCinematic) {
    mode = 'fallback-2d';
  } else if (isMobile) {
    mode = 'lite-3d';
  }

  return {
    mode,
    webglSupported,
    prefersReducedMotion,
    isMobile,
    skipCinematic,
    setSkipCinematic,
  };
}
