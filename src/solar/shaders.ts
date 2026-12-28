import * as THREE from 'three';

/**
 * Custom GLSL Fresnel glow shader for vibrant planetary atmospheres & Sun corona.
 */
export function createAtmosphereMaterial(
  colorHex: string,
  intensity = 0.85,
  power = 2.6
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uPower: { value: power },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 viewDir = normalize(vViewPosition);
        float rim = 1.0 - max(dot(vNormal, viewDir), 0.0);
        float glow = pow(rim, uPower) * uIntensity;
        gl_FragColor = vec4(uColor, glow);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

/**
 * Custom GLSL Droste-style recursive portal swirl shader.
 * Renders a vibrant rotating aperture ring connecting two planets.
 */
export function createPortalSwirlMaterial(
  colorA: string,
  colorB: string
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
      uOpacity: { value: 0.72 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float a = atan(p.y, p.x);

        // Spiral tunnel rings (Droste depth illusion)
        float spiral = sin(a * 5.0 + r * 14.0 - uTime * 3.0) * 0.5 + 0.5;
        float rings = sin(r * 22.0 - uTime * 3.5) * 0.5 + 0.5;

        // Clear center window so miniature solar system shines inside!
        float innerWindow = smoothstep(0.32, 0.56, r);
        float outerEdge = 1.0 - smoothstep(0.76, 1.0, r);
        float mask = innerWindow * outerEdge;

        vec3 col = mix(uColorA, uColorB, spiral * 0.65 + rings * 0.35);
        float alpha = mask * (0.55 + 0.45 * spiral) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}
