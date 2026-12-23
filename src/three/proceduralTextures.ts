import * as THREE from 'three';

// Deterministic seeded pseudo-random generator for reproducible planet textures
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finalizeTexture(canvas: HTMLCanvasElement, maxAnisotropy: number, isColor = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = maxAnisotropy;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function createSunTexture(aniso: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = mulberry32(101);

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, '#f97316');
  grad.addColorStop(0.5, '#fbbf24');
  grad.addColorStop(1, '#ea580c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Solar granulation cells
  for (let i = 0; i < 650; i++) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    const r = 4 + rand() * 20;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const bright = rand() > 0.35;
    g.addColorStop(0, bright ? 'rgba(255, 247, 205, 0.42)' : 'rgba(180, 60, 12, 0.38)');
    g.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle sunspots
  for (let i = 0; i < 14; i++) {
    const x = rand() * c.width;
    const y = 60 + rand() * 136;
    const r = 3 + rand() * 8;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(92, 24, 6, 0.7)');
    g.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture(c, aniso, true);
}

export function createRockyTexture(
  aniso: number,
  seed: number,
  baseColors: [string, string, string],
  craterCount: number
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = mulberry32(seed);

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, baseColors[0]);
  grad.addColorStop(0.5, baseColors[1]);
  grad.addColorStop(1, baseColors[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Broad terrain patches
  for (let i = 0; i < 180; i++) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    const rx = 8 + rand() * 34;
    const ry = 5 + rand() * 18;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.11)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Craters
  for (let i = 0; i < craterCount; i++) {
    const x = rand() * c.width;
    const y = 16 + rand() * (c.height - 32);
    const r = 2 + rand() * 11;
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.2;
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  return finalizeTexture(c, aniso, true);
}

export function createMarsTexture(aniso: number): THREE.CanvasTexture {
  const tex = createRockyTexture(aniso, 404, ['#a85232', '#c7643b', '#8f3f24'], 95);
  const c = tex.image as HTMLCanvasElement;
  const ctx = c.getContext('2d')!;
  const rand = mulberry32(409);

  // Dark basaltic regions
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = 'rgba(72, 28, 18, 0.34)';
    ctx.beginPath();
    ctx.ellipse(rand() * c.width, 40 + rand() * 176, 18 + rand() * 44, 8 + rand() * 20, rand() * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Valles Marineris scar
  ctx.strokeStyle = 'rgba(65, 22, 12, 0.5)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(160, 145);
  ctx.bezierCurveTo(210, 154, 260, 138, 315, 146);
  ctx.stroke();

  // Polar ice caps
  const nCap = ctx.createLinearGradient(0, 0, 0, 22);
  nCap.addColorStop(0, 'rgba(241, 245, 249, 0.92)');
  nCap.addColorStop(1, 'rgba(241, 245, 249, 0)');
  ctx.fillStyle = nCap;
  ctx.fillRect(0, 0, c.width, 22);

  const sCap = ctx.createLinearGradient(0, c.height - 20, 0, c.height);
  sCap.addColorStop(0, 'rgba(241, 245, 249, 0)');
  sCap.addColorStop(1, 'rgba(241, 245, 249, 0.85)');
  ctx.fillStyle = sCap;
  ctx.fillRect(0, c.height - 20, c.width, 20);

  tex.needsUpdate = true;
  return tex;
}

export function createEarthTextures(aniso: number) {
  const w = 1024;
  const h = 512;

  // Color map
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Deep ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, h);
  ocean.addColorStop(0, '#103b66');
  ocean.addColorStop(0.25, '#0b3a6e');
  ocean.addColorStop(0.5, '#0a4a8a');
  ocean.addColorStop(0.75, '#0b3a6e');
  ocean.addColorStop(1, '#103b66');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, w, h);

  // Subtle bathymetry variations
  const rand = mulberry32(303);
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(56, 189, 248, 0.08)' : 'rgba(6, 28, 60, 0.16)';
    ctx.beginPath();
    ctx.ellipse(rand() * w, rand() * h, 18 + rand() * 70, 12 + rand() * 36, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stylized recognizable continents (equirectangular approx)
  const drawLand = (pts: [number, number][], fill: string, edge = '#1e6e50') => {
    ctx.beginPath();
    pts.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = edge;
    ctx.lineWidth = 4;
    ctx.stroke();
  };

  // North America
  drawLand(
    [
      [-168, 66], [-140, 70], [-115, 68], [-82, 62], [-60, 48], [-78, 35], [-82, 25],
      [-98, 22], [-86, 10], [-95, 16], [-112, 24], [-125, 42], [-145, 60],
    ],
    '#2f6e4e'
  );
  // Greenland
  drawLand([[-52, 60], [-42, 68], [-22, 76], [-48, 82], [-66, 76]], '#dbe7f2', '#9fb3c8');
  // South America
  drawLand(
    [[-78, 10], [-62, 8], [-46, -2], [-35, -8], [-44, -22], [-62, -40], [-68, -54], [-74, -40], [-80, -10]],
    '#2d6b47'
  );
  // Europe
  drawLand(
    [[-9, 38], [0, 42], [10, 45], [22, 42], [38, 48], [46, 62], [28, 70], [10, 62], [0, 52], [-8, 44]],
    '#3e7851'
  );
  // Africa
  drawLand(
    [[-16, 15], [-6, 35], [10, 36], [28, 31], [34, 24], [50, 12], [41, -4], [34, -24], [20, -34], [12, -16], [6, 4], [-10, 6]],
    '#9a8454',
    '#6c5f3f'
  );
  // Asia (including Central Asia!)
  drawLand(
    [
      [28, 41], [44, 42], [58, 52], [80, 72], [128, 70], [168, 64], [142, 52], [134, 38],
      [122, 24], [104, 12], [90, 22], [78, 8], [66, 24], [52, 25], [38, 35],
    ],
    '#4d734b',
    '#3c5a3d'
  );
  // Arid Sahara / Arabian / Central Asian desert patches
  const desertPatches: [number, number, number, number][] = [
    [12, 22, 62, 26],
    [45, 25, 34, 18],
    [66, 42, 28, 16],
    [102, 42, 28, 14],
    [134, -24, 34, 18],
    [-108, 36, 22, 16],
  ];
  desertPatches.forEach(([lon, lat, rx, ry]) => {
    const x = ((lon + 180) / 360) * w;
    const y = ((90 - lat) / 180) * h;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
    g.addColorStop(0, 'rgba(196, 163, 108, 0.78)');
    g.addColorStop(1, 'rgba(196, 163, 108, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  // Australia
  drawLand(
    [[114, -24], [128, -14], [145, -16], [153, -28], [144, -38], [128, -32], [116, -34]],
    '#9a744d',
    '#6c5338'
  );
  // Antarctica
  drawLand(
    [[-180, -72], [-120, -70], [-60, -68], [0, -70], [60, -70], [120, -68], [180, -72], [180, -90], [-180, -90]],
    '#dbe7f2',
    '#a3b8cc'
  );
  // North polar cap
  const nIce = ctx.createLinearGradient(0, 0, 0, 32);
  nIce.addColorStop(0, 'rgba(235, 244, 255, 0.88)');
  nIce.addColorStop(1, 'rgba(235, 244, 255, 0)');
  ctx.fillStyle = nIce;
  ctx.fillRect(0, 0, w, 32);

  // Subtle city/land texture speckles
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(rand() * w, rand() * h, 2 + rand() * 3, 2);
  }

  // Cloud layer map
  const clouds = document.createElement('canvas');
  clouds.width = w;
  clouds.height = h;
  const cctx = clouds.getContext('2d')!;
  const crand = mulberry32(999);
  for (let i = 0; i < 260; i++) {
    const x = crand() * w;
    const y = 18 + crand() * (h - 36);
    const rx = 18 + crand() * 78;
    const ry = 6 + crand() * 18;
    const g = cctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, `rgba(255, 255, 255, ${0.18 + crand() * 0.34})`);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    cctx.fillStyle = g;
    cctx.beginPath();
    cctx.ellipse(x, y, rx, ry, (crand() - 0.5) * 0.4, 0, Math.PI * 2);
    cctx.fill();
  }

  return {
    map: finalizeTexture(c, aniso, true),
    cloudsMap: finalizeTexture(clouds, aniso, true),
  };
}

export function createGasGiantTexture(
  aniso: number,
  seed: number,
  palette: string[],
  hasRedSpot = false
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = mulberry32(seed);

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  palette.forEach((col, i) => {
    grad.addColorStop(i / (palette.length - 1), col);
  });
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Horizontal turbulent zonal bands
  for (let y = 0; y < c.height; y += 2) {
    const alpha = 0.04 + rand() * 0.12;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255,248,232,${alpha})` : `rgba(38,24,14,${alpha})`;
    ctx.fillRect(0, y, c.width, 1 + rand() * 4);
  }

  // Wavy swirls
  for (let i = 0; i < 42; i++) {
    const y = rand() * c.height;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(60,35,18,0.14)';
    ctx.lineWidth = 1.5 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= c.width; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * (2 + rand() * 3));
    }
    ctx.stroke();
  }

  if (hasRedSpot) {
    const gx = 290;
    const gy = 160;
    const spot = ctx.createRadialGradient(gx, gy, 3, gx, gy, 34);
    spot.addColorStop(0, '#9f3620');
    spot.addColorStop(0.55, '#c25232');
    spot.addColorStop(1, 'rgba(201, 155, 109, 0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 34, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture(c, aniso, true);
}

export function createSaturnRingTexture(aniso: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 32;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, c.width, 0);
  grad.addColorStop(0, 'rgba(200, 182, 145, 0)');
  grad.addColorStop(0.08, 'rgba(180, 162, 128, 0.45)');
  grad.addColorStop(0.22, 'rgba(222, 206, 172, 0.85)');
  grad.addColorStop(0.45, 'rgba(240, 226, 194, 0.95)');
  grad.addColorStop(0.55, 'rgba(185, 168, 134, 0.55)');
  // Cassini Division gap
  grad.addColorStop(0.62, 'rgba(20, 24, 34, 0.08)');
  grad.addColorStop(0.66, 'rgba(20, 24, 34, 0.08)');
  grad.addColorStop(0.7, 'rgba(216, 198, 160, 0.78)');
  grad.addColorStop(0.88, 'rgba(176, 162, 134, 0.52)');
  grad.addColorStop(1, 'rgba(176, 162, 134, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  const rand = mulberry32(777);
  for (let i = 0; i < 120; i++) {
    const x = rand() * c.width;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.18)';
    ctx.fillRect(x, 0, 1 + rand() * 2, c.height);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function createEarthCoreTexture(aniso: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const rand = mulberry32(555);
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(253, 186, 116, 0.35)' : 'rgba(124, 45, 18, 0.4)';
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 128, 3 + rand() * 14, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(c, aniso, true);
}
