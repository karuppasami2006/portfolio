import * as THREE from 'three';

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

// Deterministic pseudo-random helper so planet surfaces are consistent
function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finalizeTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export interface PlanetTextures {
  sun: THREE.CanvasTexture;
  earth: THREE.CanvasTexture;
  earthClouds: THREE.CanvasTexture;
  mercury: THREE.CanvasTexture;
  mars: THREE.CanvasTexture;
  jupiter: THREE.CanvasTexture;
  saturn: THREE.CanvasTexture;
  saturnRing: THREE.CanvasTexture;
  neptune: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates crisp, colourful procedural planet textures in memory.
 * Zero external image fetches -> instant load and clean GPU disposal.
 */
export function generatePlanetTextures(highRes: boolean): PlanetTextures {
  const w = highRes ? 512 : 256;
  const h = highRes ? 256 : 128;

  // SUN — molten golden yellow & orange granulation
  const [sunC, sCtx] = createCanvas(w, h);
  const sunGrad = sCtx.createLinearGradient(0, 0, 0, h);
  sunGrad.addColorStop(0, '#FF8C42');
  sunGrad.addColorStop(0.5, '#FFD43B');
  sunGrad.addColorStop(1, '#FF8C42');
  sCtx.fillStyle = sunGrad;
  sCtx.fillRect(0, 0, w, h);
  const randSun = seededRandom(11);
  for (let i = 0; i < 160; i++) {
    const x = randSun() * w;
    const y = randSun() * h;
    const r = (randSun() * 0.06 + 0.015) * w;
    const g = sCtx.createRadialGradient(x, y, 0, x, y, r);
    const bright = randSun() > 0.45;
    g.addColorStop(0, bright ? 'rgba(255,250,205,0.55)' : 'rgba(255,101,45,0.45)');
    g.addColorStop(1, 'rgba(255,140,66,0)');
    sCtx.fillStyle = g;
    sCtx.beginPath();
    sCtx.arc(x, y, r, 0, Math.PI * 2);
    sCtx.fill();
  }
  const sun = finalizeTexture(sunC);

  // EARTH — vibrant oceans, emerald continents, ice caps
  const [earthC, eCtx] = createCanvas(w, h);
  const ocean = eCtx.createLinearGradient(0, 0, 0, h);
  ocean.addColorStop(0, '#1D7ED8');
  ocean.addColorStop(0.5, '#35B8FF');
  ocean.addColorStop(1, '#1D7ED8');
  eCtx.fillStyle = ocean;
  eCtx.fillRect(0, 0, w, h);
  const randEarth = seededRandom(22);
  for (let i = 0; i < 28; i++) {
    const cx = randEarth() * w;
    const cy = (0.16 + randEarth() * 0.68) * h;
    const rx = (0.04 + randEarth() * 0.09) * w;
    const ry = (0.06 + randEarth() * 0.12) * h;
    eCtx.fillStyle = randEarth() > 0.25 ? '#2DD4BF' : '#34D399';
    eCtx.globalAlpha = 0.85;
    eCtx.beginPath();
    eCtx.ellipse(cx, cy, rx, ry, randEarth() * Math.PI, 0, Math.PI * 2);
    eCtx.fill();
    eCtx.fillStyle = '#4ADE80';
    eCtx.beginPath();
    eCtx.ellipse(cx + rx * 0.12, cy - ry * 0.1, rx * 0.55, ry * 0.5, 0.3, 0, Math.PI * 2);
    eCtx.fill();
  }
  eCtx.globalAlpha = 1;
  eCtx.fillStyle = '#F0F9FF';
  eCtx.fillRect(0, 0, w, h * 0.08);
  eCtx.fillRect(0, h * 0.92, w, h * 0.08);
  const earth = finalizeTexture(earthC);

  // EARTH CLOUDS — wispy white cloud streaks
  const [cloudC, cCtx] = createCanvas(w, h);
  cCtx.clearRect(0, 0, w, h);
  const randCloud = seededRandom(33);
  for (let i = 0; i < 45; i++) {
    const cx = randCloud() * w;
    const cy = (0.1 + randCloud() * 0.8) * h;
    const rx = (0.04 + randCloud() * 0.1) * w;
    const ry = (0.02 + randCloud() * 0.04) * h;
    cCtx.fillStyle = 'rgba(255,255,255,0.42)';
    cCtx.beginPath();
    cCtx.ellipse(cx, cy, rx, ry, (randCloud() - 0.5) * 0.4, 0, Math.PI * 2);
    cCtx.fill();
  }
  const earthClouds = finalizeTexture(cloudC);

  // MERCURY — shimmering lavender-silver metallic craters
  const [mercC, mCtx] = createCanvas(w, h);
  const mGrad = mCtx.createLinearGradient(0, 0, 0, h);
  mGrad.addColorStop(0, '#9B92B8');
  mGrad.addColorStop(0.5, '#CFC9E3');
  mGrad.addColorStop(1, '#8C82AD');
  mCtx.fillStyle = mGrad;
  mCtx.fillRect(0, 0, w, h);
  const randMerc = seededRandom(44);
  for (let i = 0; i < 55; i++) {
    const x = randMerc() * w;
    const y = randMerc() * h;
    const r = (0.015 + randMerc() * 0.045) * h;
    mCtx.fillStyle = 'rgba(112, 71, 255, 0.16)';
    mCtx.beginPath();
    mCtx.arc(x, y, r, 0, Math.PI * 2);
    mCtx.fill();
    mCtx.strokeStyle = 'rgba(255,255,255,0.35)';
    mCtx.lineWidth = 1.5;
    mCtx.stroke();
  }
  const mercury = finalizeTexture(mercC);

  // MARS — vivid terracotta red-orange canyons & polar caps
  const [marsC, maCtx] = createCanvas(w, h);
  const maGrad = maCtx.createLinearGradient(0, 0, 0, h);
  maGrad.addColorStop(0, '#E04E3A');
  maGrad.addColorStop(0.5, '#FF654F');
  maGrad.addColorStop(1, '#CC4331');
  maCtx.fillStyle = maGrad;
  maCtx.fillRect(0, 0, w, h);
  const randMars = seededRandom(55);
  for (let i = 0; i < 40; i++) {
    const x = randMars() * w;
    const y = (0.12 + randMars() * 0.76) * h;
    const rx = (0.03 + randMars() * 0.08) * w;
    const ry = (0.025 + randMars() * 0.06) * h;
    maCtx.fillStyle = randMars() > 0.5 ? 'rgba(255, 177, 92, 0.35)' : 'rgba(160, 42, 30, 0.32)';
    maCtx.beginPath();
    maCtx.ellipse(x, y, rx, ry, randMars() * 0.8, 0, Math.PI * 2);
    maCtx.fill();
  }
  maCtx.fillStyle = 'rgba(255, 244, 236, 0.75)';
  maCtx.fillRect(0, 0, w, h * 0.06);
  maCtx.fillRect(0, h * 0.94, w, h * 0.06);
  const mars = finalizeTexture(marsC);

  // JUPITER — colourful orange, cream, amber bands + Great Storm
  const [jupC, jCtx] = createCanvas(w, h);
  const bands = [
    '#B85D3B', '#FFB15C', '#FFF0D6', '#FF8C42', '#D97B48',
    '#FFE4B5', '#FF654F', '#FFB15C', '#FFF5E1', '#C86D44', '#E89B54',
  ];
  const bandH = h / bands.length;
  bands.forEach((col, i) => {
    jCtx.fillStyle = col;
    jCtx.fillRect(0, i * bandH, w, bandH + 1);
  });
  const randJup = seededRandom(66);
  for (let i = 0; i < 24; i++) {
    jCtx.fillStyle = randJup() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(180,60,40,0.14)';
    jCtx.fillRect(0, randJup() * h, w, (randJup() * 0.04 + 0.01) * h);
  }
  // Great Storm Oval
  jCtx.fillStyle = '#FF654F';
  jCtx.beginPath();
  jCtx.ellipse(w * 0.62, h * 0.58, w * 0.09, h * 0.08, -0.08, 0, Math.PI * 2);
  jCtx.fill();
  jCtx.strokeStyle = '#FFD43B';
  jCtx.lineWidth = 3;
  jCtx.stroke();
  const jupiter = finalizeTexture(jupC);

  // SATURN — soft golden-lavender pastel bands
  const [satC, saCtx] = createCanvas(w, h);
  const satBands = ['#9E87E8', '#B79CFF', '#EDE4FF', '#FFD43B', '#D5C7FF', '#FFB15C', '#B79CFF', '#8A6EFF'];
  const sBandH = h / satBands.length;
  satBands.forEach((col, i) => {
    saCtx.fillStyle = col;
    saCtx.fillRect(0, i * sBandH, w, sBandH + 1);
  });
  const saturn = finalizeTexture(satC);

  // SATURN RING — concentric radial gradient
  const [ringC, rCtx] = createCanvas(512, 64);
  const rGrad = rCtx.createLinearGradient(0, 0, 512, 0);
  rGrad.addColorStop(0.0, 'rgba(183, 156, 255, 0)');
  rGrad.addColorStop(0.14, 'rgba(183, 156, 255, 0.72)');
  rGrad.addColorStop(0.35, 'rgba(255, 212, 59, 0.85)');
  rGrad.addColorStop(0.48, 'rgba(255, 255, 255, 0.25)'); // Cassini-style gap
  rGrad.addColorStop(0.56, 'rgba(183, 156, 255, 0.8)');
  rGrad.addColorStop(0.78, 'rgba(54, 224, 208, 0.55)');
  rGrad.addColorStop(0.95, 'rgba(183, 156, 255, 0.15)');
  rGrad.addColorStop(1.0, 'rgba(183, 156, 255, 0)');
  rCtx.fillStyle = rGrad;
  rCtx.fillRect(0, 0, 512, 64);
  const saturnRing = new THREE.CanvasTexture(ringC);
  saturnRing.colorSpace = THREE.SRGBColorSpace;
  saturnRing.needsUpdate = true;

  // NEPTUNE — vibrant ocean cyan & electric blue ice giant
  const [nepC, nCtx] = createCanvas(w, h);
  const nGrad = nCtx.createLinearGradient(0, 0, 0, h);
  nGrad.addColorStop(0, '#1B49C8');
  nGrad.addColorStop(0.35, '#35B8FF');
  nGrad.addColorStop(0.6, '#36E0D0');
  nGrad.addColorStop(1, '#2563EB');
  nCtx.fillStyle = nGrad;
  nCtx.fillRect(0, 0, w, h);
  const randNep = seededRandom(88);
  for (let i = 0; i < 16; i++) {
    nCtx.fillStyle = 'rgba(255,255,255,0.18)';
    nCtx.fillRect(0, randNep() * h, w, (randNep() * 0.03 + 0.008) * h);
  }
  const neptune = finalizeTexture(nepC);

  const all = [sun, earth, earthClouds, mercury, mars, jupiter, saturn, saturnRing, neptune];
  return {
    sun,
    earth,
    earthClouds,
    mercury,
    mars,
    jupiter,
    saturn,
    saturnRing,
    neptune,
    dispose: () => {
      all.forEach((t) => t.dispose());
    },
  };
}
