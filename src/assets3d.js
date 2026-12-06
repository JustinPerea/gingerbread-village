import * as THREE from 'three';

const ACCENT_PALETTES = {
  factory: { primary: 0xef6f2e, secondary: 0xfafafa, gem: 0xa0ca92 },
  peppermint: { primary: 0xd64238, secondary: 0xfafafa, gem: 0xef6f2e },
  mint: { primary: 0xa0ca92, secondary: 0xe7f5e2, gem: 0x72c5b8 },
  chalk: { primary: 0xeeeeee, secondary: 0xd4cfcc, gem: 0xef6f2e }
};

let cachedTextures = null;

function makeCanvas(w, h) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function makeFallbackTexture(hexColor, isSRGB = true) {
  const c = new THREE.Color(hexColor);
  const data = new Uint8Array([
    Math.round(c.r * 255),
    Math.round(c.g * 255),
    Math.round(c.b * 255),
    255
  ]);
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function finalizeCanvasTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, clamp = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURES
// ============================================================================

export function createTextures() {
  if (cachedTextures) return cachedTextures;

  if (typeof document === 'undefined') {
    cachedTextures = {
      gingerbread: makeFallbackTexture(0x8e582d, true),
      gingerbreadBump: makeFallbackTexture(0x808080, false),
      chocolateRoof: makeFallbackTexture(0x3a2214, true),
      candyStripe: makeFallbackTexture(0xd64238, true),
      peppermintSwirl: makeFallbackTexture(0xfafafa, true),
      plaque: makeFallbackTexture(0x1f1d1c, true),
      snowflake: makeFallbackTexture(0xffffff, true),
      cobblestone: makeFallbackTexture(0x7c4d28, true)
    };
    return cachedTextures;
  }

  // 1. Baked Gingerbread Biscuit (albedo + bump)
  const gbCanvas = makeCanvas(512, 512);
  const gbCtx = gbCanvas.getContext('2d');
  const gbBumpCanvas = makeCanvas(512, 512);
  const gbBumpCtx = gbBumpCanvas.getContext('2d');

  const gbGrad = gbCtx.createLinearGradient(0, 0, 512, 512);
  gbGrad.addColorStop(0, '#b27440');
  gbGrad.addColorStop(0.5, '#a16635');
  gbGrad.addColorStop(1, '#8e5629');
  gbCtx.fillStyle = gbGrad;
  gbCtx.fillRect(0, 0, 512, 512);

  gbBumpCtx.fillStyle = '#808080';
  gbBumpCtx.fillRect(0, 0, 512, 512);

  const randGb = seededRand(1225);
  // Soft oven-baked golden-caramel mottled warmth
  for (let i = 0; i < 420; i++) {
    const x = randGb() * 512;
    const y = randGb() * 512;
    const r = 8 + randGb() * 24;
    const warm = randGb() > 0.4;
    gbCtx.fillStyle = warm ? 'rgba(206, 144, 78, 0.11)' : 'rgba(98, 52, 20, 0.08)';
    gbCtx.beginPath();
    gbCtx.arc(x, y, r, 0, Math.PI * 2);
    gbCtx.fill();
  }
  // Fine biscuit crumb pores & golden baked sugar crystals
  for (let i = 0; i < 6200; i++) {
    const x = randGb() * 512;
    const y = randGb() * 512;
    const sz = 0.8 + randGb() * 2.2;
    const t = randGb();
    if (t < 0.38) {
      gbCtx.fillStyle = 'rgba(78, 38, 15, 0.32)';
      gbBumpCtx.fillStyle = 'rgba(40, 40, 40, 0.55)';
    } else if (t < 0.76) {
      gbCtx.fillStyle = 'rgba(210, 150, 86, 0.32)';
      gbBumpCtx.fillStyle = 'rgba(210, 210, 210, 0.45)';
    } else {
      gbCtx.fillStyle = 'rgba(248, 224, 188, 0.28)';
      gbBumpCtx.fillStyle = 'rgba(240, 240, 240, 0.55)';
    }
    gbCtx.fillRect(x, y, sz, sz);
    gbBumpCtx.fillRect(x, y, sz, sz);
  }
  // Subtle toasted cookie panel seam shadow around edges
  gbCtx.strokeStyle = 'rgba(80, 40, 14, 0.22)';
  gbCtx.lineWidth = 10;
  gbCtx.strokeRect(5, 5, 502, 502);

  // 2. Dark Chocolate Scalloped Cookie Roof Shingles
  const roofCanvas = makeCanvas(512, 512);
  const rCtx = roofCanvas.getContext('2d');
  rCtx.fillStyle = '#331d10';
  rCtx.fillRect(0, 0, 512, 512);

  const randRoof = seededRand(404);
  const rows = 8;
  const cols = 8;
  const rowH = 512 / rows;
  const colW = 512 / cols;
  for (let row = -1; row <= rows; row++) {
    const offsetX = row % 2 === 0 ? 0 : colW * 0.5;
    for (let col = -1; col <= cols + 1; col++) {
      const cx = col * colW + offsetX;
      const cy = row * rowH;
      const shade = 0.92 + randRoof() * 0.16;
      const rr = Math.min(255, Math.round(62 * shade));
      const gg = Math.min(255, Math.round(37 * shade));
      const bb = Math.min(255, Math.round(22 * shade));

      rCtx.beginPath();
      rCtx.moveTo(cx - colW * 0.52, cy);
      rCtx.lineTo(cx + colW * 0.52, cy);
      rCtx.lineTo(cx + colW * 0.52, cy + rowH * 0.55);
      rCtx.arc(cx, cy + rowH * 0.55, colW * 0.52, 0, Math.PI, false);
      rCtx.closePath();
      rCtx.fillStyle = `rgb(${rr},${gg},${bb})`;
      rCtx.fill();
      rCtx.lineWidth = 2.4;
      rCtx.strokeStyle = '#1e1008';
      rCtx.stroke();

      // Delicate powdered sugar frost accent along bottom scallop rim
      rCtx.beginPath();
      rCtx.arc(cx, cy + rowH * 0.53, colW * 0.45, 0.25, Math.PI - 0.25, false);
      rCtx.lineWidth = 1.6;
      rCtx.strokeStyle = 'rgba(246, 244, 240, 0.28)';
      rCtx.stroke();
    }
  }
  // Light powdered sugar dusting
  for (let i = 0; i < 1400; i++) {
    rCtx.fillStyle = `rgba(250, 250, 250, ${0.05 + randRoof() * 0.18})`;
    rCtx.fillRect(randRoof() * 512, randRoof() * 512, 1.5, 1.5);
  }

  // 3. Diagonal Candy-Cane Barber-Pole Stripe
  const caneCanvas = makeCanvas(256, 256);
  const cCtx = caneCanvas.getContext('2d');
  cCtx.fillStyle = '#fafafa';
  cCtx.fillRect(0, 0, 256, 256);
  cCtx.save();
  cCtx.translate(128, 128);
  cCtx.rotate(-Math.PI / 4);
  for (let x = -360; x < 360; x += 64) {
    cCtx.fillStyle = '#d64238';
    cCtx.fillRect(x, -360, 28, 720);
    // Crisp peppermint pinstripe beside main band
    cCtx.fillStyle = '#eb8d86';
    cCtx.fillRect(x + 33, -360, 4, 720);
  }
  cCtx.restore();

  // 4. Peppermint Swirl Pinwheel Disc
  const mintCanvas = makeCanvas(256, 256);
  const mCtx = mintCanvas.getContext('2d');
  mCtx.fillStyle = '#fafafa';
  mCtx.fillRect(0, 0, 256, 256);
  mCtx.save();
  mCtx.translate(128, 128);
  const arms = 6;
  for (let a = 0; a < arms; a++) {
    const baseAng = (a * Math.PI * 2) / arms;
    mCtx.beginPath();
    mCtx.moveTo(0, 0);
    for (let step = 0; step <= 24; step++) {
      const frac = step / 24;
      const rad = frac * 124;
      const ang = baseAng + frac * 1.15;
      mCtx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    for (let step = 24; step >= 0; step--) {
      const frac = step / 24;
      const rad = frac * 124;
      const ang = baseAng + frac * 1.15 + 0.44;
      mCtx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    mCtx.closePath();
    mCtx.fillStyle = '#d64238';
    mCtx.fill();
  }
  // Glossy white center button & crisp candy rim
  mCtx.beginPath();
  mCtx.arc(0, 0, 18, 0, Math.PI * 2);
  mCtx.fillStyle = '#fafafa';
  mCtx.fill();
  mCtx.beginPath();
  mCtx.arc(0, 0, 120, 0, Math.PI * 2);
  mCtx.lineWidth = 8;
  mCtx.strokeStyle = '#fafafa';
  mCtx.stroke();
  mCtx.restore();

  // 5. Machined Factory Pedestal Nameplate Plaque (crisp chalk on #181615)
  const plaqueCanvas = makeCanvas(1024, 256);
  const pCtx = plaqueCanvas.getContext('2d');
  pCtx.fillStyle = '#181615';
  pCtx.fillRect(0, 0, 1024, 256);

  // Subtle horizontal brushed-metal hairline grain
  const randPlaque = seededRand(77);
  for (let y = 0; y < 256; y += 2) {
    pCtx.fillStyle = `rgba(255,255,255,${0.01 + randPlaque() * 0.015})`;
    pCtx.fillRect(0, y, 1024, 1);
  }
  // Thin crisp #3d3a39 hairline border frame
  pCtx.strokeStyle = '#3d3a39';
  pCtx.lineWidth = 4;
  pCtx.strokeRect(14, 14, 996, 228);
  pCtx.strokeStyle = '#2e2c2b';
  pCtx.lineWidth = 2;
  pCtx.strokeRect(26, 26, 972, 204);

  // 4 corner machined hex screws
  const bolts = [
    [52, 52],
    [972, 52],
    [52, 204],
    [972, 204]
  ];
  for (const [bx, by] of bolts) {
    pCtx.beginPath();
    pCtx.arc(bx, by, 9, 0, Math.PI * 2);
    pCtx.fillStyle = '#262423';
    pCtx.fill();
    pCtx.lineWidth = 2;
    pCtx.strokeStyle = '#5c5754';
    pCtx.stroke();
    pCtx.beginPath();
    pCtx.moveTo(bx - 5, by);
    pCtx.lineTo(bx + 5, by);
    pCtx.strokeStyle = '#101010';
    pCtx.stroke();
  }

  // Crisp Signal Orange indicator dot + high-contrast chalk lettering
  pCtx.beginPath();
  pCtx.arc(166, 86, 10, 0, Math.PI * 2);
  pCtx.fillStyle = '#ef6f2e';
  pCtx.fill();

  pCtx.fillStyle = '#fafafa';
  pCtx.font = '500 38px "Geist Mono", "JetBrains Mono", ui-monospace, monospace';
  pCtx.textAlign = 'left';
  pCtx.textBaseline = 'middle';
  pCtx.fillText('FACTORY // SECTOR 12', 194, 88);

  pCtx.fillStyle = '#fafafa';
  pCtx.font = '400 60px "Geist", "Inter", system-ui, sans-serif';
  pCtx.textAlign = 'center';
  pCtx.fillText('GINGERBREAD VILLAGE', 512, 168);

  // Crisp Metric Green telemetry indicator on top-right
  pCtx.beginPath();
  pCtx.arc(858, 86, 8, 0, Math.PI * 2);
  pCtx.fillStyle = '#a0ca92';
  pCtx.fill();

  // 6. Crisp Soft 6-Pointed Frost Crystal Snowflake Sprite
  const snowCanvas = makeCanvas(128, 128);
  const sCtx = snowCanvas.getContext('2d');
  const sGrad = sCtx.createRadialGradient(64, 64, 4, 64, 64, 58);
  sGrad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
  sGrad.addColorStop(0.28, 'rgba(242, 249, 255, 0.72)');
  sGrad.addColorStop(0.65, 'rgba(220, 238, 255, 0.18)');
  sGrad.addColorStop(1, 'rgba(220, 238, 255, 0.0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 128, 128);

  sCtx.save();
  sCtx.translate(64, 64);
  sCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  sCtx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    sCtx.save();
    sCtx.rotate((i * Math.PI) / 3);
    sCtx.lineWidth = 3.2;
    sCtx.beginPath();
    sCtx.moveTo(0, 0);
    sCtx.lineTo(0, -44);
    sCtx.stroke();
    // Delicate crystal side branches
    sCtx.lineWidth = 2.1;
    sCtx.beginPath();
    sCtx.moveTo(0, -22);
    sCtx.lineTo(-10, -32);
    sCtx.moveTo(0, -22);
    sCtx.lineTo(10, -32);
    sCtx.moveTo(0, -34);
    sCtx.lineTo(-7, -41);
    sCtx.moveTo(0, -34);
    sCtx.lineTo(7, -41);
    sCtx.stroke();
    sCtx.restore();
  }
  sCtx.restore();

  // 7. Gingerbread Stepping-Stone Cobblestone Lane Texture
  const cobCanvas = makeCanvas(512, 512);
  const cobCtx = cobCanvas.getContext('2d');
  cobCtx.fillStyle = '#dde5ee'; // snow grout
  cobCtx.fillRect(0, 0, 512, 512);

  const randCob = seededRand(909);
  const stoneRows = 8;
  const stoneCols = 6;
  const sh = 512 / stoneRows;
  const sw = 512 / stoneCols;
  for (let r = 0; r < stoneRows; r++) {
    const ox = (r % 2) * (sw * 0.5);
    for (let c = -1; c <= stoneCols; c++) {
      const x = c * sw + ox + 5 + (randCob() - 0.5) * 4;
      const y = r * sh + 5 + (randCob() - 0.5) * 3;
      const w = sw - 10;
      const h = sh - 10;
      const tone = randCob();
      cobCtx.fillStyle =
        tone < 0.35 ? '#86532c' : tone < 0.72 ? '#734422' : '#976238';
      cobCtx.beginPath();
      cobCtx.roundRect(x, y, w, h, 10);
      cobCtx.fill();
      cobCtx.lineWidth = 2;
      cobCtx.strokeStyle = 'rgba(255, 250, 245, 0.35)';
      cobCtx.stroke();
    }
  }

  cachedTextures = {
    gingerbread: finalizeCanvasTexture(gbCanvas, { repeatX: 1, repeatY: 1, srgb: true }),
    gingerbreadBump: finalizeCanvasTexture(gbBumpCanvas, { repeatX: 1, repeatY: 1, srgb: false }),
    chocolateRoof: finalizeCanvasTexture(roofCanvas, { repeatX: 2, repeatY: 2, srgb: true }),
    candyStripe: finalizeCanvasTexture(caneCanvas, { repeatX: 1, repeatY: 2, srgb: true }),
    peppermintSwirl: finalizeCanvasTexture(mintCanvas, { repeatX: 1, repeatY: 1, srgb: true, clamp: true }),
    plaque: finalizeCanvasTexture(plaqueCanvas, { repeatX: 1, repeatY: 1, srgb: true, clamp: true }),
    snowflake: finalizeCanvasTexture(snowCanvas, { repeatX: 1, repeatY: 1, srgb: true, clamp: true }),
    cobblestone: finalizeCanvasTexture(cobCanvas, { repeatX: 3, repeatY: 3, srgb: true })
  };

  return cachedTextures;
}

// ============================================================================
// SHARED MATERIAL & ARCHITECTURAL DETAIL BUILDERS
// ============================================================================

function createMaterialPalette(accentKey = 'factory') {
  const tex = createTextures();
  const accent = ACCENT_PALETTES[accentKey] || ACCENT_PALETTES.factory;

  return {
    gingerbread: new THREE.MeshStandardMaterial({
      map: tex.gingerbread,
      bumpMap: tex.gingerbreadBump,
      bumpScale: 0.032,
      roughness: 0.74,
      metalness: 0.02
    }),
    gingerbreadDark: new THREE.MeshStandardMaterial({
      map: tex.gingerbread,
      color: 0xd0a682,
      bumpMap: tex.gingerbreadBump,
      bumpScale: 0.036,
      roughness: 0.78,
      metalness: 0.03
    }),
    roof: new THREE.MeshStandardMaterial({
      map: tex.chocolateRoof,
      roughness: 0.72,
      metalness: 0.05
    }),
    icing: new THREE.MeshStandardMaterial({
      color: 0xfaf7f2,
      roughness: 0.34,
      metalness: 0.02
    }),
    snow: new THREE.MeshStandardMaterial({
      color: 0xf4f8fc,
      roughness: 0.55,
      metalness: 0.02
    }),
    candyStripe: new THREE.MeshStandardMaterial({
      map: tex.candyStripe,
      roughness: 0.24,
      metalness: 0.06
    }),
    peppermint: new THREE.MeshStandardMaterial({
      map: tex.peppermintSwirl,
      roughness: 0.22,
      metalness: 0.06
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x262322,
      roughness: 0.42,
      metalness: 0.55
    }),
    pretzel: new THREE.MeshStandardMaterial({
      color: 0x5c3318,
      roughness: 0.62,
      metalness: 0.04
    }),
    windowLit: new THREE.MeshStandardMaterial({
      color: 0xffd09c,
      emissive: new THREE.Color(0xef6f2e),
      emissiveIntensity: 1.85,
      roughness: 0.18,
      metalness: 0.05
    }),
    accentPrimary: new THREE.MeshStandardMaterial({
      color: accent.primary,
      roughness: 0.28,
      metalness: 0.06
    }),
    accentSecondary: new THREE.MeshStandardMaterial({
      color: accent.secondary,
      roughness: 0.32,
      metalness: 0.04
    }),
    accentGem: new THREE.MeshStandardMaterial({
      color: accent.gem,
      roughness: 0.2,
      metalness: 0.05
    })
  };
}

function enableShadows(obj, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function addAccentMesh(parent, geo, mat, role, accentMeshes, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = addMesh(parent, geo, mat, x, y, z, rx, ry, rz);
  m.userData.accentRole = role;
  accentMeshes.push(m);
  return m;
}

function addIcingBeadLine(parent, start, end, count, radius, icingMat) {
  const geo = new THREE.SphereGeometry(radius, 8, 6);
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const px = THREE.MathUtils.lerp(start[0], end[0], t);
    const py = THREE.MathUtils.lerp(start[1], end[1], t);
    const pz = THREE.MathUtils.lerp(start[2], end[2], t);
    const bead = new THREE.Mesh(geo, icingMat);
    bead.position.set(px, py, pz);
    bead.scale.set(1, 0.88, 1);
    bead.castShadow = false;
    bead.receiveShadow = true;
    parent.add(bead);
  }
}

function addScallopedSnowEave(parent, length, x, y, z, rotY, icingMat, dripCount = 7) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  const bar = new THREE.Mesh(new THREE.BoxGeometry(length, 0.1, 0.14), icingMat);
  bar.castShadow = false;
  bar.receiveShadow = true;
  group.add(bar);

  const dripGeo = new THREE.SphereGeometry(0.068, 7, 6);
  for (let i = 0; i < dripCount; i++) {
    const t = dripCount === 1 ? 0.5 : i / (dripCount - 1);
    const dx = (t - 0.5) * (length - 0.12);
    const dropLen = i % 2 === 0 ? 1.45 : 1.05;
    const drip = new THREE.Mesh(dripGeo, icingMat);
    drip.position.set(dx, -0.055 * dropLen, 0.02);
    drip.scale.set(0.95, dropLen, 0.85);
    group.add(drip);
  }

  parent.add(group);
  return group;
}

function addMullionedWindow(parent, w, h, x, y, z, rotY, windowMat, icingMat, pretzelMat, options = {}) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  grp.rotation.y = rotY;

  // Recessed warm emissive pane
  const pane = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), windowMat);
  pane.castShadow = false;
  grp.add(pane);

  // Outer piped icing frame
  const t = 0.045;
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2.2, t, 0.09), icingMat);
  topBar.position.set(0, h / 2 + t * 0.3, 0.015);
  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2.8, t * 1.25, 0.13), icingMat);
  sill.position.set(0, -h / 2 - t * 0.35, 0.035);
  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(t, h + t, 0.085), icingMat);
  leftBar.position.set(-w / 2 - t * 0.35, 0, 0.015);
  const rightBar = new THREE.Mesh(new THREE.BoxGeometry(t, h + t, 0.085), icingMat);
  rightBar.position.set(w / 2 + t * 0.35, 0, 0.015);
  grp.add(topBar, sill, leftBar, rightBar);

  // Mullions (either cross or alpine diagonal pretzel grille)
  if (options.pretzelCross) {
    const diagLen = Math.hypot(w, h) * 0.96;
    const ang = Math.atan2(h, w);
    const bar1 = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.032, 0.07), pretzelMat);
    bar1.rotation.z = ang;
    bar1.position.z = 0.018;
    const bar2 = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.032, 0.07), pretzelMat);
    bar2.rotation.z = -ang;
    bar2.position.z = 0.018;
    grp.add(bar1, bar2);
  } else {
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.032, h, 0.07), icingMat);
    vBar.position.z = 0.018;
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.032, 0.07), icingMat);
    hBar.position.z = 0.018;
    grp.add(vBar, hBar);
  }

  parent.add(grp);
  return grp;
}

function addGumdrop(parent, x, y, z, radius, mat, role, accentMeshes) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), mat);
  m.position.set(x, y + radius * 0.65, z);
  m.scale.set(1.0, 1.15, 1.0);
  m.castShadow = true;
  m.receiveShadow = true;
  m.userData.accentRole = role;
  accentMeshes.push(m);
  parent.add(m);
  return m;
}

function addCandyColumn(parent, x, y, z, height, radius, stripeMat, icingMat) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height, 12),
    stripeMat
  );
  shaft.position.y = height / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.4, radius * 1.25, 0.09, 12),
    icingMat
  );
  cap.position.y = height - 0.02;
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.35, radius * 1.5, 0.09, 12),
    icingMat
  );
  base.position.y = 0.045;
  grp.add(shaft, cap, base);
  parent.add(grp);
  return grp;
}

function createPitchedRoofGeometry(width, height, depth) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(0, height);
  shape.lineTo(width / 2, 0);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false
  });
  extrude.translate(0, 0, -depth / 2);
  extrude.computeVertexNormals();
  return extrude;
}

function buildBlueprintWireframe(rootGroup, primaryHex = 0xef6f2e, secondaryHex = 0xeeeeee) {
  const wireframeGroup = new THREE.Group();
  wireframeGroup.name = 'blueprint-wireframe';
  wireframeGroup.visible = false;

  const primaryMat = new THREE.LineBasicMaterial({
    color: primaryHex,
    transparent: true,
    opacity: 0.9
  });
  const secondaryMat = new THREE.LineBasicMaterial({
    color: secondaryHex,
    transparent: true,
    opacity: 0.55
  });

  rootGroup.updateMatrixWorld(true);
  const rootInverse = new THREE.Matrix4().copy(rootGroup.matrixWorld).invert();
  const relMatrix = new THREE.Matrix4();

  let meshCount = 0;
  rootGroup.traverse((child) => {
    if (!child.isMesh || !child.geometry) return;
    // Skip ultra-tiny decorative icing beads to keep CAD wireframe architectural & clean
    child.geometry.computeBoundingSphere();
    const bs = child.geometry.boundingSphere;
    if (bs && bs.radius < 0.055) return;

    const edges = new THREE.EdgesGeometry(child.geometry, 26);
    const mat = meshCount % 3 === 0 ? primaryMat : secondaryMat;
    const line = new THREE.LineSegments(edges, mat);
    relMatrix.multiplyMatrices(rootInverse, child.matrixWorld);
    line.matrixAutoUpdate = false;
    line.matrix.copy(relMatrix);
    line.raycast = () => {};
    wireframeGroup.add(line);
    meshCount += 1;
  });

  rootGroup.add(wireframeGroup);
  return wireframeGroup;
}

// ============================================================================
// PEDESTAL & CRYSTAL GLASS DOME
// ============================================================================

export function createPedestalAndGlobe(globeRadius = 9.2, terrainRadius = 8.55) {
  const tex = createTextures();
  const pedestalGroup = new THREE.Group();
  pedestalGroup.name = 'snowglobe-pedestal';

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x1c1a19,
    roughness: 0.44,
    metalness: 0.52
  });
  const graphiteMat = new THREE.MeshStandardMaterial({
    color: 0x2f2c2a,
    roughness: 0.34,
    metalness: 0.68
  });
  const brushedTrimMat = new THREE.MeshStandardMaterial({
    color: 0x57524e,
    roughness: 0.28,
    metalness: 0.78
  });

  // Stepped machined lathe pedestal spanning y = -2.35 .. +0.26
  const collarOuter = Math.max(globeRadius + 0.14, terrainRadius + 0.78);
  const collarInner = terrainRadius + 0.03;
  const lathePts = [
    new THREE.Vector2(0.0, -2.35),
    new THREE.Vector2(collarOuter + 0.45, -2.35),
    new THREE.Vector2(collarOuter + 0.45, -2.18),
    new THREE.Vector2(collarOuter + 0.22, -2.02),
    new THREE.Vector2(collarOuter + 0.05, -1.96),
    new THREE.Vector2(collarOuter - 0.14, -1.84),
    new THREE.Vector2(collarOuter - 0.16, -0.44),
    new THREE.Vector2(collarOuter + 0.04, -0.26),
    new THREE.Vector2(collarOuter + 0.12, -0.04),
    new THREE.Vector2(collarOuter + 0.04, 0.24),
    new THREE.Vector2(collarInner, 0.24),
    new THREE.Vector2(collarInner - 0.05, 0.0),
    new THREE.Vector2(0.0, 0.0)
  ];

  const plinthGeo = new THREE.LatheGeometry(lathePts, 72);
  const plinthMesh = new THREE.Mesh(plinthGeo, obsidianMat);
  plinthMesh.castShadow = true;
  plinthMesh.receiveShadow = true;
  pedestalGroup.add(plinthMesh);

  // Machined metallic trim rings circling the pedestal
  const ringConfigs = [
    { r: collarOuter + 0.34, tube: 0.045, y: -2.1, mat: brushedTrimMat },
    { r: collarOuter - 0.12, tube: 0.035, y: -1.84, mat: graphiteMat },
    { r: collarOuter - 0.12, tube: 0.035, y: -0.44, mat: brushedTrimMat },
    { r: collarOuter + 0.09, tube: 0.04, y: 0.15, mat: brushedTrimMat }
  ];
  for (const rc of ringConfigs) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rc.r, rc.tube, 12, 72), rc.mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = rc.y;
    pedestalGroup.add(ring);
  }

  // Curved brushed Factory nameplate plaque facing +Z
  const plaqueRadius = collarOuter - 0.11;
  const plaqueGeo = new THREE.CylinderGeometry(
    plaqueRadius,
    plaqueRadius,
    0.82,
    36,
    1,
    true,
    -0.25,
    0.5
  );
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: tex.plaque,
    emissiveMap: tex.plaque,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.28,
    roughness: 0.42,
    metalness: 0.24
  });
  const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
  plaqueMesh.position.y = -1.14;
  pedestalGroup.add(plaqueMesh);

  // Recessed frame rails above & below the curved nameplate
  for (const offsetY of [-0.71, -1.57]) {
    const railGeo = new THREE.CylinderGeometry(
      plaqueRadius + 0.03,
      plaqueRadius + 0.03,
      0.045,
      28,
      1,
      true,
      -0.26,
      0.52
    );
    const rail = new THREE.Mesh(railGeo, brushedTrimMat);
    rail.position.y = offsetY;
    pedestalGroup.add(rail);
  }

  // 16 Telemetry LED beads encircling the upper bezel collar
  const ringLedMeshes = [];
  const ledCount = 16;
  const ledRadius = collarOuter + 0.11;
  const ledGeo = new THREE.SphereGeometry(0.055, 10, 8);
  const grommetGeo = new THREE.CylinderGeometry(0.08, 0.085, 0.05, 10);

  for (let i = 0; i < ledCount; i++) {
    const angle = (i / ledCount) * Math.PI * 2 + Math.PI / ledCount;
    const isOrange = i % 2 === 0;
    const colorHex = isOrange ? 0xef6f2e : 0xa0ca92;

    const grommet = new THREE.Mesh(grommetGeo, graphiteMat);
    grommet.position.set(
      Math.sin(angle) * (ledRadius - 0.02),
      -0.02,
      Math.cos(angle) * (ledRadius - 0.02)
    );
    grommet.rotation.z = -Math.sin(angle) * (Math.PI / 2);
    grommet.rotation.x = Math.cos(angle) * (Math.PI / 2);
    pedestalGroup.add(grommet);

    const ledMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: new THREE.Color(colorHex),
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.1
    });
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.position.set(
      Math.sin(angle) * ledRadius,
      -0.02,
      Math.cos(angle) * ledRadius
    );
    led.userData.ledIndex = i;
    led.userData.isOrange = isOrange;
    pedestalGroup.add(led);
    ringLedMeshes.push(led);
  }

  // Crystal Glass Dome Sphere clipped neatly inside pedestal bezel
  const domeCenterY = 1.4;
  // Angle from north pole down to just below y = 0 inside the collar lip
  const phiLength = Math.acos(-domeCenterY / globeRadius) + 0.035;
  const domeGeo = new THREE.SphereGeometry(
    globeRadius,
    64,
    40,
    0,
    Math.PI * 2,
    0,
    phiLength
  );
  const domeMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef6ff,
    transparent: true,
    opacity: 0.14,
    roughness: 0.06,
    metalness: 0.05,
    reflectivity: 0.94,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const glassDomeMesh = new THREE.Mesh(domeGeo, domeMat);
  glassDomeMesh.name = 'snowglobe-glass-dome';
  glassDomeMesh.position.y = domeCenterY;
  glassDomeMesh.renderOrder = 10;
  glassDomeMesh.raycast = () => {};

  function updatePedestal(time, lighting = 'midnight') {
    const speed = lighting === 'aurora' ? 2.8 : 1.7;
    for (let i = 0; i < ringLedMeshes.length; i++) {
      const led = ringLedMeshes[i];
      const wave = 0.5 + 0.5 * Math.sin(time * speed - i * 0.42);
      const base = lighting === 'aurora' && !led.userData.isOrange ? 1.45 : 0.95;
      led.material.emissiveIntensity = base + wave * 1.15;
    }
  }

  return {
    pedestalGroup,
    glassDomeMesh,
    ringLedMeshes,
    updatePedestal
  };
}

// ============================================================================
// 6 HANDCRAFTED 3D HERO BUILDINGS
// ============================================================================

export function createHeroBuilding(def) {
  const accentKey = def.defaultAccent || 'factory';
  const mats = createMaterialPalette(accentKey);
  const group = new THREE.Group();
  group.name = `hero-${def.id}`;

  const chimneyOffsets = [];
  const rotatingParts = [];
  const windowMaterials = [mats.windowLit];
  const accentMeshes = [];
  let pointLight = null;

  // Cozy frosted base plinth beneath every building so it seats naturally into curved snow terrain
  function addSnowFoundation(rx, rz) {
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(rx, rx * 1.07, 0.24, 16),
      mats.snow
    );
    base.scale.set(1, 1, rz / rx);
    base.position.y = -0.02;
    base.receiveShadow = true;
    group.add(base);
  }

  function addChimney(cx, cy, cz, h = 0.72, w = 0.26) {
    addMesh(group, new THREE.BoxGeometry(w, h, w), mats.gingerbreadDark, cx, cy + h / 2, cz);
    addMesh(group, new THREE.BoxGeometry(w + 0.08, 0.1, w + 0.08), mats.icing, cx, cy + h + 0.02, cz);
    // Marshmallow puff rim
    addIcingBeadLine(
      group,
      [cx - w * 0.35, cy + h + 0.07, cz],
      [cx + w * 0.35, cy + h + 0.07, cz],
      3,
      0.048,
      mats.icing
    );
    chimneyOffsets.push({ x: cx, y: cy + h + 0.14, z: cz });
  }

  if (def.id === 'hq') {
    // ------------------------------------------------------------------------
    // BLDG-01: DROID HQ · MAIN BAKERY (Grand steep A-frame + twin spires + peppermint gear)
    // ------------------------------------------------------------------------
    addSnowFoundation(1.55, 1.4);

    // Main baked biscuit hall
    addMesh(group, new THREE.BoxGeometry(2.2, 1.38, 1.9), mats.gingerbread, 0, 0.74, 0);
    // Icing corner pilasters
    for (const sx of [-1.08, 1.08]) {
      for (const sz of [-0.93, 0.93]) {
        addMesh(group, new THREE.BoxGeometry(0.11, 1.36, 0.11), mats.icing, sx, 0.74, sz);
      }
    }

    // Steep pitched chocolate gable roof
    const roofGeo = createPitchedRoofGeometry(2.58, 1.48, 2.16);
    addMesh(group, roofGeo, mats.roof, 0, 1.4, 0);

    // Thick scalloped snow eaves & piped gable trim
    addScallopedSnowEave(group, 2.22, -1.26, 1.42, 0, Math.PI / 2, mats.icing, 9);
    addScallopedSnowEave(group, 2.22, 1.26, 1.42, 0, Math.PI / 2, mats.icing, 9);
    addIcingBeadLine(group, [-1.26, 1.43, 1.08], [0, 2.88, 1.08], 10, 0.062, mats.icing);
    addIcingBeadLine(group, [1.26, 1.43, 1.08], [0, 2.88, 1.08], 10, 0.062, mats.icing);
    addIcingBeadLine(group, [0, 2.9, -1.04], [0, 2.9, 1.04], 11, 0.065, mats.icing);

    // Crown finial pedestal at exact roof apex (y = 3.15)
    addMesh(group, new THREE.CylinderGeometry(0.14, 0.22, 0.24, 12), mats.icing, 0, 3.0, 0);
    group.userData.crownAnchor = { x: 0, y: 3.16, z: 0 };

    // Twin frosted front spires flanking entrance
    for (const sx of [-1.22, 1.22]) {
      addMesh(group, new THREE.CylinderGeometry(0.24, 0.28, 1.56, 12), mats.gingerbreadDark, sx, 0.82, 0.78);
      addMesh(group, new THREE.TorusGeometry(0.26, 0.045, 8, 16), mats.icing, sx, 1.6, 0.78, Math.PI / 2, 0, 0);
      addMesh(group, new THREE.ConeGeometry(0.32, 0.72, 12), mats.roof, sx, 1.98, 0.78);
      addGumdrop(group, sx, 2.34, 0.78, 0.1, mats.accentPrimary, 'primary', accentMeshes);
      addMullionedWindow(group, 0.2, 0.34, sx, 1.02, 1.04, 0, mats.windowLit, mats.icing, mats.pretzel);
    }

    // Grand recessed glowing entrance arch + doorstep
    addMesh(group, new THREE.BoxGeometry(0.84, 0.12, 0.42), mats.snow, 0, 0.1, 1.12);
    addMesh(group, new THREE.BoxGeometry(0.56, 0.78, 0.12), mats.windowLit, 0, 0.54, 0.94);
    addMesh(group, new THREE.TorusGeometry(0.32, 0.065, 8, 16, Math.PI), mats.icing, 0, 0.92, 0.98);
    addCandyColumn(group, -0.36, 0.14, 1.02, 0.82, 0.055, mats.candyStripe, mats.icing);
    addCandyColumn(group, 0.36, 0.14, 1.02, 0.82, 0.055, mats.candyStripe, mats.icing);

    // Rotating 3D Peppermint Gear Medallion on front gable
    const gearGroup = new THREE.Group();
    gearGroup.position.set(0, 2.02, 1.11);
    const gearDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.09, 20), mats.peppermint);
    gearDisc.rotation.x = Math.PI / 2;
    gearGroup.add(gearDisc);
    const toothGeo = new THREE.BoxGeometry(0.11, 0.11, 0.09);
    for (let t = 0; t < 8; t++) {
      const ang = (t * Math.PI * 2) / 8;
      const tooth = addAccentMesh(
        gearGroup,
        toothGeo,
        mats.accentPrimary,
        'primary',
        accentMeshes,
        Math.cos(ang) * 0.37,
        Math.sin(ang) * 0.37,
        0,
        0,
        0,
        ang
      );
      tooth.castShadow = false;
    }
    const gearHub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.14, 12), mats.darkMetal);
    gearHub.rotation.x = Math.PI / 2;
    gearGroup.add(gearHub);
    group.add(gearGroup);
    rotatingParts.push({ mesh: gearGroup, axis: 'z', speed: 0.55 });

    // Glowing side & rear windows
    for (const sz of [-0.42, 0.32]) {
      addMullionedWindow(group, 0.36, 0.42, -1.11, 0.82, sz, -Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel);
      addMullionedWindow(group, 0.36, 0.42, 1.11, 0.82, sz, Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel);
    }
    addMullionedWindow(group, 0.48, 0.48, 0, 0.84, -0.96, Math.PI, mats.windowLit, mats.icing, mats.pretzel);

    // Gumdrop studs along roof ridge
    for (let g = -3; g <= 3; g++) {
      addGumdrop(
        group,
        0,
        2.93,
        g * 0.28,
        0.072,
        g % 2 === 0 ? mats.accentPrimary : mats.accentGem,
        g % 2 === 0 ? 'primary' : 'gem',
        accentMeshes
      );
    }

    // Twin chimneys
    addChimney(-0.68, 2.02, -0.52, 0.72, 0.26);
    addChimney(0.68, 2.02, -0.52, 0.66, 0.24);

    pointLight = new THREE.PointLight(0xff9248, 2.4, 5.8, 2);
    pointLight.position.set(0, 1.25, 1.65);
    pointLight.userData.baseIntensity = 2.4;
    group.add(pointLight);
  } else if (def.id === 'foundry') {
    // ------------------------------------------------------------------------
    // BLDG-02: FROSTING FOUNDRY (Sawtooth workshop + peppermint waterwheel + twin icing silos)
    // ------------------------------------------------------------------------
    addSnowFoundation(1.38, 1.22);

    // Main workshop body
    addMesh(group, new THREE.BoxGeometry(1.86, 1.24, 1.48), mats.gingerbread, -0.1, 0.66, 0);

    // Industrial-cozy dual sawtooth chocolate roof bays
    const bayGeo = createPitchedRoofGeometry(1.06, 0.76, 1.66);
    addMesh(group, bayGeo, mats.roof, -0.56, 1.26, 0);
    addMesh(group, bayGeo, mats.roof, 0.36, 1.26, 0);

    addScallopedSnowEave(group, 1.68, -1.08, 1.26, 0, Math.PI / 2, mats.icing, 7);
    addScallopedSnowEave(group, 1.68, 0.88, 1.26, 0, Math.PI / 2, mats.icing, 7);
    addIcingBeadLine(group, [-0.56, 2.04, -0.78], [-0.56, 2.04, 0.78], 8, 0.052, mats.icing);
    addIcingBeadLine(group, [0.36, 2.04, -0.78], [0.36, 2.04, 0.78], 8, 0.052, mats.icing);

    // Twin vertical Frosted Icing Silos on the rear-left
    for (const sz of [-0.42, 0.22]) {
      addMesh(group, new THREE.CylinderGeometry(0.32, 0.34, 1.54, 16), mats.icing, -1.16, 0.8, sz);
      addMesh(group, new THREE.SphereGeometry(0.32, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mats.snow, -1.16, 1.56, sz);
      for (const bandY of [0.46, 0.96, 1.38]) {
        addMesh(group, new THREE.TorusGeometry(0.33, 0.032, 8, 20), mats.darkMetal, -1.16, bandY, sz, Math.PI / 2, 0, 0);
      }
      addGumdrop(group, -1.16, 1.88, sz, 0.075, mats.accentGem, 'gem', accentMeshes);
    }

    // Rotating 3D Peppermint Waterwheel mounted on the right (+X) flank
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0.95, 0.74, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.06, 10, 24), mats.candyStripe);
    rim.rotation.y = Math.PI / 2;
    wheelGroup.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 16), mats.peppermint);
    hub.rotation.z = Math.PI / 2;
    wheelGroup.add(hub);
    for (let s = 0; s < 8; s++) {
      const ang = (s * Math.PI * 2) / 8;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.08, 0.055), mats.pretzel);
      spoke.rotation.x = ang;
      wheelGroup.add(spoke);
      const paddle = addAccentMesh(
        wheelGroup,
        new THREE.BoxGeometry(0.22, 0.13, 0.045),
        mats.accentPrimary,
        'primary',
        accentMeshes,
        0,
        Math.cos(ang) * 0.56,
        Math.sin(ang) * 0.56,
        ang,
        0,
        0
      );
      paddle.castShadow = false;
    }
    group.add(wheelGroup);
    rotatingParts.push({ mesh: wheelGroup, axis: 'x', speed: 1.05 });

    // Glowing furnace hearth grate + workshop windows
    addMesh(group, new THREE.BoxGeometry(0.56, 0.44, 0.14), mats.darkMetal, -0.35, 0.36, 0.74);
    addMesh(group, new THREE.BoxGeometry(0.42, 0.28, 0.16), mats.windowLit, -0.35, 0.34, 0.75);
    addMullionedWindow(group, 0.4, 0.4, 0.38, 0.78, 0.75, 0, mats.windowLit, mats.icing, mats.pretzel);
    addMullionedWindow(group, 0.4, 0.4, -0.35, 0.9, 0.75, 0, mats.windowLit, mats.icing, mats.pretzel);
    addMullionedWindow(group, 0.44, 0.38, -0.1, 0.78, -0.75, Math.PI, mats.windowLit, mats.icing, mats.pretzel);

    // Tall foundry smokestack
    addChimney(0.45, 1.65, -0.32, 0.96, 0.3);

    pointLight = new THREE.PointLight(0xff8e42, 2.0, 5.2, 2);
    pointLight.position.set(0.1, 0.95, 1.35);
    pointLight.userData.baseIntensity = 2.0;
    group.add(pointLight);
  } else if (def.id === 'observatory') {
    // ------------------------------------------------------------------------
    // BLDG-03: GUMDROP OBSERVATORY (Cylindrical tower + icing dome + rotating telescope & beacon)
    // ------------------------------------------------------------------------
    addSnowFoundation(1.06, 1.06);

    // Tapered spiced-cookie tower
    addMesh(group, new THREE.CylinderGeometry(0.76, 0.92, 1.92, 16), mats.gingerbread, 0, 1.0, 0);
    // Chocolate masonry & piped icing band rings
    addMesh(group, new THREE.TorusGeometry(0.86, 0.055, 8, 24), mats.icing, 0, 0.92, 0, Math.PI / 2, 0, 0);
    addMesh(group, new THREE.CylinderGeometry(0.92, 0.84, 0.16, 16), mats.roof, 0, 1.98, 0);
    addMesh(group, new THREE.TorusGeometry(0.92, 0.055, 8, 24), mats.icing, 0, 2.08, 0, Math.PI / 2, 0, 0);

    // Candy-cane gallery railing posts around upper balcony
    for (let p = 0; p < 10; p++) {
      const ang = (p / 10) * Math.PI * 2;
      addMesh(
        group,
        new THREE.CylinderGeometry(0.032, 0.032, 0.24, 8),
        mats.candyStripe,
        Math.cos(ang) * 0.86,
        2.18,
        Math.sin(ang) * 0.86
      );
    }

    // Rotating Scalloped Royal-Icing Cupola + Telescope + Signal-Orange Beacon
    const domeTurret = new THREE.Group();
    domeTurret.position.set(0, 2.08, 0);

    const cupola = new THREE.Mesh(
      new THREE.SphereGeometry(0.74, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      mats.icing
    );
    cupola.castShadow = true;
    domeTurret.add(cupola);

    // Dark recessed viewing slit arch
    const slit = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.56, 0.66), mats.darkMetal);
    slit.position.set(0, 0.34, 0.38);
    domeTurret.add(slit);

    // Candy-glass telescope barrel protruding outward
    const scopeBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.92, 12), mats.darkMetal);
    scopeBarrel.rotation.x = Math.PI / 2 - 0.38;
    scopeBarrel.position.set(0, 0.44, 0.64);
    domeTurret.add(scopeBarrel);

    const lens = addAccentMesh(
      domeTurret,
      new THREE.CylinderGeometry(0.125, 0.125, 0.08, 12),
      mats.accentGem,
      'gem',
      accentMeshes,
      0,
      0.61,
      1.04,
      Math.PI / 2 - 0.38,
      0,
      0
    );
    lens.castShadow = false;

    // Crown beacon mast & glowing signal-orange orb
    addMesh(domeTurret, new THREE.CylinderGeometry(0.04, 0.06, 0.34, 8), mats.darkMetal, 0, 0.88, 0);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), mats.windowLit);
    beacon.position.set(0, 1.1, 0);
    domeTurret.add(beacon);

    // Gumdrop studs ringing cupola skirt
    for (let g = 0; g < 8; g++) {
      const ang = (g / 8) * Math.PI * 2;
      addGumdrop(
        domeTurret,
        Math.cos(ang) * 0.74,
        0.02,
        Math.sin(ang) * 0.74,
        0.075,
        g % 2 === 0 ? mats.accentGem : mats.accentPrimary,
        g % 2 === 0 ? 'gem' : 'primary',
        accentMeshes
      );
    }

    group.add(domeTurret);
    rotatingParts.push({ mesh: domeTurret, axis: 'y', speed: 0.42 });

    // Glowing tower windows & arched entry
    addMesh(group, new THREE.BoxGeometry(0.42, 0.64, 0.14), mats.pretzel, 0, 0.38, 0.86);
    addMesh(group, new THREE.BoxGeometry(0.28, 0.46, 0.16), mats.windowLit, 0, 0.4, 0.87);
    for (let w = 0; w < 4; w++) {
      const ang = (w * Math.PI) / 2 + Math.PI / 4;
      addMullionedWindow(
        group,
        0.28,
        0.42,
        Math.sin(ang) * 0.82,
        1.42,
        Math.cos(ang) * 0.82,
        ang,
        mats.windowLit,
        mats.icing,
        mats.pretzel
      );
    }

    // Side stove pipe chimney
    addChimney(-0.76, 1.1, -0.35, 0.62, 0.2);

    pointLight = new THREE.PointLight(0xff9a52, 2.0, 5.2, 2);
    pointLight.position.set(0, 2.95, 0.5);
    pointLight.userData.baseIntensity = 2.0;
    group.add(pointLight);
  } else if (def.id === 'cottage') {
    // ------------------------------------------------------------------------
    // BLDG-04: COCOA COTTAGE (Steep alpine chalet + pretzel window grilles + marshmallow chimney)
    // ------------------------------------------------------------------------
    addSnowFoundation(1.24, 1.18);

    // Warm gingerbread chalet walls
    addMesh(group, new THREE.BoxGeometry(1.56, 1.06, 1.38), mats.gingerbread, 0, 0.58, -0.05);

    // Steep alpine chocolate roof extending over cozy front porch
    const roofGeo = createPitchedRoofGeometry(2.04, 1.28, 1.88);
    addMesh(group, roofGeo, mats.roof, 0, 1.05, 0.08);

    addScallopedSnowEave(group, 1.92, -0.99, 1.07, 0.08, Math.PI / 2, mats.icing, 8);
    addScallopedSnowEave(group, 1.92, 0.99, 1.07, 0.08, Math.PI / 2, mats.icing, 8);
    addIcingBeadLine(group, [-0.99, 1.09, 1.02], [0, 2.34, 1.02], 9, 0.056, mats.icing);
    addIcingBeadLine(group, [0.99, 1.09, 1.02], [0, 2.34, 1.02], 9, 0.056, mats.icing);
    addIcingBeadLine(group, [0, 2.36, -0.82], [0, 2.36, 0.98], 9, 0.058, mats.icing);

    // Candy-cane porch columns + frosted snow deck
    addMesh(group, new THREE.BoxGeometry(1.52, 0.12, 0.48), mats.snow, 0, 0.1, 0.8);
    addCandyColumn(group, -0.66, 0.14, 0.92, 0.94, 0.058, mats.candyStripe, mats.icing);
    addCandyColumn(group, 0.66, 0.14, 0.92, 0.94, 0.058, mats.candyStripe, mats.icing);

    // Cozy arched door + signature crisscross pretzel window grilles
    addMesh(group, new THREE.BoxGeometry(0.42, 0.68, 0.1), mats.pretzel, -0.26, 0.46, 0.65);
    addMesh(group, new THREE.CircleGeometry(0.11, 12), mats.windowLit, -0.26, 0.58, 0.71);
    addMullionedWindow(group, 0.44, 0.44, 0.34, 0.64, 0.66, 0, mats.windowLit, mats.icing, mats.pretzel, {
      pretzelCross: true
    });
    // Loft gable window
    addMullionedWindow(group, 0.36, 0.36, 0, 1.56, 0.99, 0, mats.windowLit, mats.icing, mats.pretzel, {
      pretzelCross: true
    });
    // Side windows
    addMullionedWindow(group, 0.44, 0.42, -0.79, 0.62, -0.05, -Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel, {
      pretzelCross: true
    });
    addMullionedWindow(group, 0.44, 0.42, 0.79, 0.62, -0.05, Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel, {
      pretzelCross: true
    });

    // Gumdrops along roof ridge & porch header
    for (let g = -2; g <= 2; g++) {
      addGumdrop(
        group,
        0,
        2.39,
        g * 0.32 + 0.08,
        0.072,
        g % 2 === 0 ? mats.accentPrimary : mats.accentGem,
        g % 2 === 0 ? 'primary' : 'gem',
        accentMeshes
      );
    }

    // Chunky marshmallow chimney hugging right roof slope
    addChimney(0.56, 1.52, -0.22, 0.86, 0.28);

    pointLight = new THREE.PointLight(0xff9248, 2.1, 4.8, 2);
    pointLight.position.set(0, 0.85, 1.25);
    pointLight.userData.baseIntensity = 2.1;
    group.add(pointLight);
  } else if (def.id === 'gatehouse') {
    // ------------------------------------------------------------------------
    // BLDG-05: PEPPERMINT GATEHOUSE (Twin gingerbread watch-turrets + dramatic curved candy arch)
    // ------------------------------------------------------------------------
    addSnowFoundation(1.75, 0.92);

    // Twin symmetrical watch-turrets spanning the southern entry path
    for (const sx of [-1.14, 1.14]) {
      addMesh(group, new THREE.CylinderGeometry(0.46, 0.52, 1.58, 12), mats.gingerbread, sx, 0.82, 0);
      addMesh(group, new THREE.TorusGeometry(0.48, 0.055, 8, 18), mats.icing, sx, 1.62, 0, Math.PI / 2, 0, 0);
      addMesh(group, new THREE.ConeGeometry(0.62, 0.88, 12), mats.roof, sx, 2.08, 0);
      addGumdrop(group, sx, 2.52, 0, 0.11, mats.accentPrimary, 'primary', accentMeshes);

      addMullionedWindow(group, 0.26, 0.42, sx, 1.02, 0.49, 0, mats.windowLit, mats.icing, mats.pretzel);
      addMullionedWindow(group, 0.26, 0.42, sx, 1.02, -0.49, Math.PI, mats.windowLit, mats.icing, mats.pretzel);

      // Candy-cane trim pilasters on inner gate piers
      addCandyColumn(group, sx * 0.64, 0.06, 0.22, 1.32, 0.06, mats.candyStripe, mats.icing);
      addCandyColumn(group, sx * 0.64, 0.06, -0.22, 1.32, 0.06, mats.candyStripe, mats.icing);
    }

    // Sweeping curved striped candy-cane archway spanning both turrets
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.15, 14, 32, Math.PI),
      mats.candyStripe
    );
    arch.position.set(0, 1.24, 0);
    arch.castShadow = true;
    arch.receiveShadow = true;
    group.add(arch);

    // Frosted icing arch halo & gumdrop accents
    const archTrim = new THREE.Mesh(
      new THREE.TorusGeometry(1.22, 0.048, 8, 28, Math.PI),
      mats.icing
    );
    archTrim.position.set(0, 1.24, 0);
    group.add(archTrim);

    // Central peppermint seal medallion at keystone
    const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 20), mats.peppermint);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, 2.34, 0.04);
    group.add(seal);

    // Warm hanging Factory signal lantern suspended beneath arch keystone
    addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 0.36, 8), mats.darkMetal, 0, 2.02, 0);
    addMesh(group, new THREE.CylinderGeometry(0.14, 0.11, 0.24, 6), mats.windowLit, 0, 1.76, 0);
    addMesh(group, new THREE.ConeGeometry(0.18, 0.1, 6), mats.darkMetal, 0, 1.92, 0);

    // Guard stove chimney on left turret
    addChimney(-1.38, 1.38, -0.22, 0.56, 0.18);

    pointLight = new THREE.PointLight(0xff9248, 2.2, 5.4, 2);
    pointLight.position.set(0, 1.65, 0.15);
    pointLight.userData.baseIntensity = 2.2;
    group.add(pointLight);
  } else {
    // ------------------------------------------------------------------------
    // BLDG-06: SUGAR-PINE MILL (Tapered windmill tower + 4 rotating frosted wafer-cookie sails)
    // ------------------------------------------------------------------------
    addSnowFoundation(1.12, 1.12);

    // Stone-cookie plinth + tapered gingerbread windmill tower
    addMesh(group, new THREE.CylinderGeometry(0.86, 0.96, 0.38, 10), mats.gingerbreadDark, 0, 0.22, 0);
    addMesh(group, new THREE.CylinderGeometry(0.62, 0.88, 1.88, 10), mats.gingerbread, 0, 1.32, 0);
    addMesh(group, new THREE.TorusGeometry(0.76, 0.048, 8, 20), mats.icing, 0, 1.24, 0, Math.PI / 2, 0, 0);

    // Domed dark-chocolate mill cap + icing scallops
    addMesh(group, new THREE.SphereGeometry(0.68, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats.roof, 0, 2.24, 0);
    addMesh(group, new THREE.TorusGeometry(0.68, 0.055, 8, 20), mats.icing, 0, 2.24, 0, Math.PI / 2, 0, 0);
    addGumdrop(group, 0, 2.92, 0, 0.11, mats.accentPrimary, 'primary', accentMeshes);

    // Rotating 4-blade Frosted Wafer-Cookie Windmill Sails on front (+Z) face
    const rotorHub = new THREE.Group();
    rotorHub.position.set(0, 2.16, 0.72);

    const hubNose = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.18, 16), mats.peppermint);
    hubNose.rotation.x = Math.PI / 2;
    rotorHub.add(hubNose);

    for (let b = 0; b < 4; b++) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.z = (b * Math.PI) / 2 + Math.PI / 4;

      // Pretzel main spar
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.065, 1.32, 0.05), mats.pretzel);
      spar.position.y = 0.68;
      bladeWrap.add(spar);

      // Frosted wafer-cookie sail canvas panel offset slightly for authentic windmill look
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.02, 0.032), mats.icing);
      sail.position.set(0.19, 0.78, -0.01);
      sail.rotation.y = 0.14;
      bladeWrap.add(sail);

      // Caramelized lattice crossbars across each sail
      for (let r = 0; r < 4; r++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.032, 0.05), mats.pretzel);
        bar.position.set(0.19, 0.4 + r * 0.26, 0.01);
        bladeWrap.add(bar);
      }

      // Accent candy tip dot
      addAccentMesh(
        bladeWrap,
        new THREE.SphereGeometry(0.06, 8, 6),
        mats.accentPrimary,
        'primary',
        accentMeshes,
        0,
        1.35,
        0
      );

      rotorHub.add(bladeWrap);
    }
    group.add(rotorHub);
    rotatingParts.push({ mesh: rotorHub, axis: 'z', speed: 0.92 });

    // Cozy miller door & warm glowing windows
    addMesh(group, new THREE.BoxGeometry(0.4, 0.64, 0.12), mats.pretzel, 0, 0.42, 0.84);
    addMesh(group, new THREE.BoxGeometry(0.24, 0.42, 0.14), mats.windowLit, 0, 0.44, 0.85);
    addMullionedWindow(group, 0.3, 0.36, -0.76, 1.38, 0.12, -Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel);
    addMullionedWindow(group, 0.3, 0.36, 0.76, 1.38, 0.12, Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel);
    addMullionedWindow(group, 0.34, 0.38, 0, 1.38, -0.78, Math.PI, mats.windowLit, mats.icing, mats.pretzel);

    // Side bakery chimney
    addChimney(-0.74, 1.35, -0.28, 0.68, 0.22);

    pointLight = new THREE.PointLight(0xff964c, 1.9, 4.8, 2);
    pointLight.position.set(0, 1.1, 1.3);
    pointLight.userData.baseIntensity = 1.9;
    group.add(pointLight);
  }

  enableShadows(group, true, true);
  const wireframeGroup = buildBlueprintWireframe(group, 0xef6f2e, 0xeeeeee);

  group.userData = {
    ...group.userData,
    entityType: 'hero',
    id: def.id,
    code: def.code,
    name: def.name,
    accent: accentKey,
    lightsOn: true,
    chimneyOffsets,
    rotatingParts,
    windowMaterials,
    pointLight,
    accentMeshes,
    wireframeGroup
  };

  return group;
}

// ============================================================================
// ARTICULATED 3D FACTORY DROIDS
// ============================================================================

export function createFactoryDroid(id = 'D-01', variant = 0) {
  const group = new THREE.Group();
  group.name = `droid-${id}`;

  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x383432,
    roughness: 0.42,
    metalness: 0.38
  });
  const visorBezelMat = new THREE.MeshStandardMaterial({
    color: 0x141211,
    roughness: 0.38,
    metalness: 0.45
  });
  const chalkMat = new THREE.MeshStandardMaterial({
    color: 0xeeeeee,
    roughness: 0.32,
    metalness: 0.12
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x5c5754,
    roughness: 0.36,
    metalness: 0.48
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xffb380,
    emissive: new THREE.Color(0xef6f2e),
    emissiveIntensity: 1.95,
    roughness: 0.16,
    metalness: 0.08
  });
  const antennaColor = variant % 3 === 1 ? 0xa0ca92 : 0xef6f2e;
  const antennaLightMat = new THREE.MeshStandardMaterial({
    color: antennaColor,
    emissive: new THREE.Color(antennaColor),
    emissiveIntensity: 1.9,
    roughness: 0.2
  });

  // Twin side track/wheel pods (baked Z-rotation so w.rotation.x rolls cleanly around horizontal axle)
  const wheelMeshes = [];
  const wheelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 10);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const sx of [-0.21, 0.21]) {
    addMesh(bodyGroup, new THREE.BoxGeometry(0.09, 0.16, 0.36), chassisMat, sx, 0.13, 0);
    // Crisp chalk side fender strip for silhouette pop against dark cobblestones
    addMesh(bodyGroup, new THREE.BoxGeometry(0.098, 0.028, 0.34), chalkMat, sx, 0.215, 0);
    for (const sz of [-0.11, 0.11]) {
      const w = new THREE.Mesh(wheelGeo, trimMat);
      w.position.set(sx * 1.15, 0.11, sz);
      w.castShadow = true;
      bodyGroup.add(w);
      wheelMeshes.push(w);
    }
  }

  // Brushed warm-graphite armored torso + crisp chalk collar & waist trim
  addMesh(bodyGroup, new THREE.BoxGeometry(0.36, 0.28, 0.3), chassisMat, 0, 0.28, 0);
  addMesh(bodyGroup, new THREE.BoxGeometry(0.39, 0.055, 0.33), chalkMat, 0, 0.43, 0);

  // Iconic bone-chalk head housing + crisp top crown rim
  addMesh(bodyGroup, new THREE.BoxGeometry(0.34, 0.22, 0.28), chalkMat, 0, 0.56, 0);
  addMesh(bodyGroup, new THREE.BoxGeometry(0.36, 0.028, 0.3), chalkMat, 0, 0.675, 0);
  // Recessed dark visor bezel + vivid Signal Orange scanning eye bar
  addMesh(bodyGroup, new THREE.BoxGeometry(0.28, 0.09, 0.04), visorBezelMat, 0, 0.56, 0.135);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.046, 0.05), visorMat);
  visor.position.set(0, 0.56, 0.145);
  bodyGroup.add(visor);

  // Antenna mast + pulsing LED tip
  addMesh(bodyGroup, new THREE.CylinderGeometry(0.012, 0.016, 0.16, 6), trimMat, 0.11, 0.74, -0.02);
  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), antennaLightMat);
  antennaTip.position.set(0.11, 0.83, -0.02);
  bodyGroup.add(antennaTip);

  // Cute articulated helper arms holding a miniature frosted candy crate!
  const crateColors = [0xef6f2e, 0xa0ca92, 0xd64238];
  const crateMat = new THREE.MeshStandardMaterial({
    color: crateColors[variant % crateColors.length],
    roughness: 0.38,
    metalness: 0.06
  });
  for (const sx of [-0.21, 0.21]) {
    addMesh(bodyGroup, new THREE.BoxGeometry(0.055, 0.055, 0.22), trimMat, sx, 0.33, 0.14);
  }
  addMesh(bodyGroup, new THREE.BoxGeometry(0.24, 0.15, 0.18), crateMat, 0, 0.34, 0.25);
  addMesh(bodyGroup, new THREE.BoxGeometry(0.255, 0.035, 0.195), chalkMat, 0, 0.42, 0.25);

  enableShadows(group, true, true);
  const wireframeGroup = buildBlueprintWireframe(group, 0xef6f2e, 0xeeeeee);

  group.userData = {
    entityType: 'droid',
    id,
    variant,
    visorMat,
    antennaLightMat,
    wheelMeshes,
    bodyGroup,
    wireframeGroup
  };

  return group;
}

// ============================================================================
// 12 CRAFTABLE 3D SANDBOX PIECES
// ============================================================================

export function createSandboxPiece(type, options = {}) {
  const accentKey = options.accent || 'factory';
  const isGhost = Boolean(options.isGhost);

  // Special case: Factory Droid sandbox piece wraps createFactoryDroid cleanly
  if (type === 'factory-droid') {
    const droid = createFactoryDroid(options.id || 'D-UNIT', options.variant || 0);
    droid.userData.pieceType = 'factory-droid';
    droid.userData.chimneyOffsets = [];
    droid.userData.windowMaterials = [];
    droid.userData.pointLight = null;
    droid.userData.accentMeshes = [];
    droid.userData.twinkleMeshes = [];
    droid.userData.rotatingParts = [];
    if (isGhost) {
      applyGhostStyle(droid);
    }
    return droid;
  }

  const mats = createMaterialPalette(accentKey);
  const group = new THREE.Group();
  group.name = `piece-${type}`;

  const chimneyOffsets = [];
  const windowMaterials = [];
  const accentMeshes = [];
  const twinkleMeshes = [];
  const rotatingParts = [];
  let pointLight = null;

  if (type === 'ginger-cottage') {
    windowMaterials.push(mats.windowLit);
    addMesh(group, new THREE.BoxGeometry(0.92, 0.66, 0.82), mats.gingerbread, 0, 0.33, 0);
    const roofGeo = createPitchedRoofGeometry(1.16, 0.62, 0.98);
    addMesh(group, roofGeo, mats.roof, 0, 0.64, 0);
    addScallopedSnowEave(group, 1.0, -0.56, 0.66, 0, Math.PI / 2, mats.icing, 5);
    addScallopedSnowEave(group, 1.0, 0.56, 0.66, 0, Math.PI / 2, mats.icing, 5);
    addIcingBeadLine(group, [0, 1.27, -0.46], [0, 1.27, 0.46], 6, 0.044, mats.icing);
    addMesh(group, new THREE.BoxGeometry(0.24, 0.38, 0.08), mats.pretzel, -0.18, 0.2, 0.4);
    addMullionedWindow(group, 0.26, 0.26, 0.2, 0.38, 0.42, 0, mats.windowLit, mats.icing, mats.pretzel);
    addMullionedWindow(group, 0.26, 0.26, -0.47, 0.38, 0, -Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel);
    addMullionedWindow(group, 0.26, 0.26, 0.47, 0.38, 0, Math.PI / 2, mats.windowLit, mats.icing, mats.pretzel);
    for (let g = -1; g <= 1; g++) {
      addGumdrop(group, 0, 1.29, g * 0.26, 0.058, g === 0 ? mats.accentPrimary : mats.accentGem, g === 0 ? 'primary' : 'gem', accentMeshes);
    }
    addMesh(group, new THREE.BoxGeometry(0.16, 0.42, 0.16), mats.gingerbreadDark, 0.28, 1.04, -0.18);
    addMesh(group, new THREE.BoxGeometry(0.22, 0.06, 0.22), mats.icing, 0.28, 1.26, -0.18);
    chimneyOffsets.push({ x: 0.28, y: 1.32, z: -0.18 });
  } else if (type === 'cookie-tower') {
    windowMaterials.push(mats.windowLit);
    addMesh(group, new THREE.CylinderGeometry(0.32, 0.42, 1.24, 8), mats.gingerbread, 0, 0.62, 0);
    addMesh(group, new THREE.TorusGeometry(0.37, 0.045, 8, 16), mats.icing, 0, 0.66, 0, Math.PI / 2, 0, 0);
    addMesh(group, new THREE.TorusGeometry(0.34, 0.05, 8, 16), mats.icing, 0, 1.24, 0, Math.PI / 2, 0, 0);
    addMesh(group, new THREE.ConeGeometry(0.46, 0.68, 8), mats.roof, 0, 1.58, 0);
    addGumdrop(group, 0, 1.92, 0, 0.095, mats.accentPrimary, 'primary', accentMeshes);
    // Warm arrow-slit windows around turret
    for (let w = 0; w < 4; w++) {
      const ang = (w * Math.PI) / 2;
      addMesh(
        group,
        new THREE.BoxGeometry(0.12, 0.3, 0.06),
        mats.windowLit,
        Math.sin(ang) * 0.35,
        0.95,
        Math.cos(ang) * 0.35,
        0,
        ang,
        0
      );
    }
    addMesh(group, new THREE.BoxGeometry(0.14, 0.32, 0.14), mats.gingerbreadDark, -0.32, 1.18, -0.12);
    chimneyOffsets.push({ x: -0.32, y: 1.38, z: -0.12 });
  } else if (type === 'candy-chalet') {
    windowMaterials.push(mats.windowLit);
    addMesh(group, new THREE.BoxGeometry(0.96, 0.34, 0.96), mats.gingerbread, 0, 0.17, 0);
    const roofGeo = createPitchedRoofGeometry(1.24, 1.08, 1.14);
    addMesh(group, roofGeo, mats.roof, 0, 0.28, 0);
    addIcingBeadLine(group, [-0.6, 0.32, 0.58], [0, 1.36, 0.58], 7, 0.046, mats.icing);
    addIcingBeadLine(group, [0.6, 0.32, 0.58], [0, 1.36, 0.58], 7, 0.046, mats.icing);
    addCandyColumn(group, -0.36, 0, 0.58, 0.52, 0.042, mats.candyStripe, mats.icing);
    addCandyColumn(group, 0.36, 0, 0.58, 0.52, 0.042, mats.candyStripe, mats.icing);
    addMullionedWindow(group, 0.34, 0.34, 0, 0.66, 0.55, 0, mats.windowLit, mats.icing, mats.pretzel, {
      pretzelCross: true
    });
    addMesh(group, new THREE.BoxGeometry(0.24, 0.34, 0.08), mats.pretzel, 0, 0.2, 0.49);
    addMesh(group, new THREE.BoxGeometry(0.16, 0.38, 0.16), mats.gingerbreadDark, -0.26, 1.1, -0.22);
    addMesh(group, new THREE.BoxGeometry(0.22, 0.06, 0.22), mats.icing, -0.26, 1.3, -0.22);
    chimneyOffsets.push({ x: -0.26, y: 1.36, z: -0.22 });
  } else if (type === 'bakehouse-stall') {
    windowMaterials.push(mats.windowLit);
    // Warm wooden-biscuit counter base
    addMesh(group, new THREE.BoxGeometry(1.04, 0.44, 0.62), mats.gingerbread, 0, 0.22, 0);
    addMesh(group, new THREE.BoxGeometry(1.12, 0.07, 0.72), mats.icing, 0, 0.46, 0.03);
    // Striped candy-cane posts supporting pitched candy awning
    addCandyColumn(group, -0.46, 0.46, 0.26, 0.56, 0.036, mats.candyStripe, mats.icing);
    addCandyColumn(group, 0.46, 0.46, 0.26, 0.56, 0.036, mats.candyStripe, mats.icing);
    addCandyColumn(group, -0.46, 0.46, -0.24, 0.52, 0.036, mats.candyStripe, mats.icing);
    addCandyColumn(group, 0.46, 0.46, -0.24, 0.52, 0.036, mats.candyStripe, mats.icing);
    // Candy-striped slanted awning
    addMesh(group, new THREE.BoxGeometry(1.18, 0.08, 0.82), mats.candyStripe, 0, 1.02, 0.04, 0.2, 0, 0);
    addScallopedSnowEave(group, 1.16, 0, 0.96, 0.44, 0, mats.icing, 6);
    // Warm glowing interior menu panel + steaming oversized cocoa mug!
    addMesh(group, new THREE.BoxGeometry(0.68, 0.26, 0.05), mats.windowLit, 0, 0.72, -0.22);
    const mug = addAccentMesh(
      group,
      new THREE.CylinderGeometry(0.11, 0.095, 0.18, 12),
      mats.accentPrimary,
      'primary',
      accentMeshes,
      -0.22,
      0.58,
      0.1
    );
    mug.castShadow = true;
    addMesh(group, new THREE.CylinderGeometry(0.09, 0.09, 0.03, 12), mats.roof, -0.22, 0.66, 0.1);
    // Tiny cookie tray on counter
    addMesh(group, new THREE.CylinderGeometry(0.14, 0.14, 0.03, 12), mats.icing, 0.22, 0.51, 0.1);
    addGumdrop(group, 0.22, 0.52, 0.1, 0.055, mats.accentGem, 'gem', accentMeshes);
    chimneyOffsets.push({ x: -0.22, y: 0.74, z: 0.1 });
  } else if (type === 'frosted-pine') {
    const pineMat = new THREE.MeshStandardMaterial({
      color: 0x2a4f38,
      roughness: 0.82,
      metalness: 0.02
    });
    addMesh(group, new THREE.CylinderGeometry(0.09, 0.13, 0.34, 8), mats.pretzel, 0, 0.17, 0);
    const tiers = [
      { y: 0.52, r: 0.52, h: 0.58 },
      { y: 0.86, r: 0.42, h: 0.52 },
      { y: 1.16, r: 0.31, h: 0.44 },
      { y: 1.42, r: 0.2, h: 0.34 }
    ];
    const bulbColors = [0xef6f2e, 0xa0ca92, 0xfafafa];
    const bulbGeo = new THREE.SphereGeometry(0.038, 7, 6);
    tiers.forEach((tier, ti) => {
      addMesh(group, new THREE.ConeGeometry(tier.r, tier.h, 10), pineMat, 0, tier.y, 0);
      // Snow-frosted bough collar
      addMesh(
        group,
        new THREE.TorusGeometry(tier.r * 0.78, 0.036, 6, 14),
        mats.snow,
        0,
        tier.y - tier.h * 0.34,
        0,
        Math.PI / 2,
        0,
        0
      );
      if (ti < 3) {
        const bulbs = 4 - ti;
        for (let b = 0; b < bulbs; b++) {
          const ang = (b / bulbs) * Math.PI * 2 + ti * 0.8;
          const col = bulbColors[(b + ti) % bulbColors.length];
          const bMat = new THREE.MeshStandardMaterial({
            color: col,
            emissive: new THREE.Color(col),
            emissiveIntensity: 1.4,
            roughness: 0.2
          });
          const bulb = new THREE.Mesh(bulbGeo, bMat);
          bulb.position.set(
            Math.cos(ang) * tier.r * 0.82,
            tier.y - tier.h * 0.26,
            Math.sin(ang) * tier.r * 0.82
          );
          bulb.userData.twinklePhase = ti * 1.7 + b * 1.2;
          group.add(bulb);
          twinkleMeshes.push(bulb);
        }
      }
    });
    // Star topper
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xf4c553,
      emissive: new THREE.Color(0xef6f2e),
      emissiveIntensity: 1.3,
      roughness: 0.22
    });
    const topper = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), starMat);
    topper.position.y = 1.64;
    group.add(topper);
    twinkleMeshes.push(topper);
  } else if (type === 'candy-cane') {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.04, 0),
      new THREE.Vector3(0, 0.88, 0),
      new THREE.Vector3(0.05, 1.15, 0),
      new THREE.Vector3(0.22, 1.22, 0),
      new THREE.Vector3(0.36, 1.08, 0),
      new THREE.Vector3(0.37, 0.92, 0)
    ]);
    const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.082, 12, false);
    addMesh(group, tubeGeo, mats.candyStripe, -0.1, 0, 0);
    // Rounded hemispherical end cap + snow mound base
    addMesh(group, new THREE.SphereGeometry(0.082, 10, 8), mats.icing, 0.27, 0.92, 0);
    addMesh(group, new THREE.CylinderGeometry(0.18, 0.24, 0.1, 12), mats.snow, -0.1, 0.05, 0);
  } else if (type === 'peppermint-swirl') {
    addMesh(group, new THREE.CylinderGeometry(0.042, 0.048, 0.84, 10), mats.icing, 0, 0.42, 0);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 24), mats.peppermint);
    disc.rotation.x = Math.PI / 2;
    disc.position.y = 1.04;
    disc.castShadow = true;
    group.add(disc);
    addMesh(group, new THREE.TorusGeometry(0.36, 0.042, 8, 24), mats.icing, 0, 1.04, 0);
    // Festive bow collar
    addAccentMesh(group, new THREE.BoxGeometry(0.24, 0.09, 0.09), mats.accentPrimary, 'primary', accentMeshes, 0, 0.66, 0);
    addMesh(group, new THREE.CylinderGeometry(0.16, 0.22, 0.08, 12), mats.snow, 0, 0.04, 0);
  } else if (type === 'gumdrop-cluster') {
    addMesh(group, new THREE.CylinderGeometry(0.42, 0.48, 0.08, 14), mats.icing, 0, 0.04, 0);
    const gemConfigs = [
      { x: 0, z: -0.06, r: 0.22, mat: mats.accentPrimary, role: 'primary' },
      { x: -0.22, z: 0.16, r: 0.16, mat: mats.accentGem, role: 'gem' },
      { x: 0.21, z: 0.14, r: 0.18, mat: new THREE.MeshStandardMaterial({ color: 0xd64238, roughness: 0.2, metalness: 0.05 }), role: 'secondary' }
    ];
    for (const gc of gemConfigs) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(gc.r, 1), gc.mat);
      m.position.set(gc.x, 0.06 + gc.r * 0.72, gc.z);
      m.scale.set(1.0, 1.18, 1.0);
      m.castShadow = true;
      m.userData.accentRole = gc.role;
      accentMeshes.push(m);
      group.add(m);
    }
  } else if (type === 'peppermint-lamp') {
    windowMaterials.push(mats.windowLit);
    addMesh(group, new THREE.CylinderGeometry(0.14, 0.18, 0.14, 10), mats.darkMetal, 0, 0.07, 0);
    addMesh(group, new THREE.CylinderGeometry(0.046, 0.056, 1.18, 10), mats.candyStripe, 0, 0.7, 0);
    // Shepherd's crook arm
    addMesh(group, new THREE.BoxGeometry(0.32, 0.045, 0.045), mats.darkMetal, 0.14, 1.28, 0);
    // Warm glowing Signal Orange lantern housing
    addMesh(group, new THREE.CylinderGeometry(0.13, 0.095, 0.24, 6), mats.windowLit, 0.28, 1.12, 0);
    addMesh(group, new THREE.ConeGeometry(0.17, 0.11, 6), mats.darkMetal, 0.28, 1.28, 0);
    addMesh(group, new THREE.ConeGeometry(0.14, 0.07, 6), mats.snow, 0.28, 1.32, 0);

    if (!isGhost) {
      pointLight = new THREE.PointLight(0xff9248, 1.85, 4.4, 2);
      pointLight.position.set(0.28, 1.12, 0);
      pointLight.userData.baseIntensity = 1.85;
      group.add(pointLight);
    }
  } else if (type === 'droid-snowman') {
    windowMaterials.push(mats.windowLit);
    // 3 snowballs stacked cleanly
    addMesh(group, new THREE.SphereGeometry(0.32, 14, 12), mats.snow, 0, 0.28, 0);
    addMesh(group, new THREE.SphereGeometry(0.24, 14, 12), mats.snow, 0, 0.68, 0);
    addMesh(group, new THREE.SphereGeometry(0.18, 14, 12), mats.snow, 0, 0.99, 0);
    // Signal-orange scarf collar
    addAccentMesh(group, new THREE.TorusGeometry(0.18, 0.048, 8, 16), mats.accentPrimary, 'primary', accentMeshes, 0, 0.84, 0, Math.PI / 2, 0, 0);
    addAccentMesh(group, new THREE.BoxGeometry(0.08, 0.24, 0.04), mats.accentPrimary, 'primary', accentMeshes, 0.12, 0.72, 0.18, 0, 0, -0.2);
    // Sleek matte-black Factory Droid helmet visor with glowing orange eyes!
    addMesh(group, new THREE.BoxGeometry(0.32, 0.13, 0.14), mats.darkMetal, 0, 1.01, 0.11);
    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 0.04), mats.windowLit);
    leftEye.position.set(-0.07, 1.01, 0.175);
    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 0.04), mats.windowLit);
    rightEye.position.set(0.07, 1.01, 0.175);
    group.add(leftEye, rightEye);
    // Tiny top droid antenna & pretzel twig arms
    addMesh(group, new THREE.CylinderGeometry(0.012, 0.014, 0.18, 6), mats.darkMetal, 0, 1.24, 0);
    addMesh(group, new THREE.SphereGeometry(0.036, 8, 6), mats.windowLit, 0, 1.34, 0);
    addMesh(group, new THREE.CylinderGeometry(0.02, 0.02, 0.34, 6), mats.pretzel, -0.32, 0.72, 0, 0, 0, 1.15);
    addMesh(group, new THREE.CylinderGeometry(0.02, 0.02, 0.34, 6), mats.pretzel, 0.32, 0.72, 0, 0, 0, -1.15);
  } else {
    // 'sugar-firepit': Marshmallow Brazier + Cozy Frosted Bench
    windowMaterials.push(mats.windowLit);
    // Circular biscuit-stone firepit ring
    addMesh(group, new THREE.TorusGeometry(0.34, 0.095, 8, 16), mats.gingerbreadDark, 0, 0.1, 0, Math.PI / 2, 0, 0);
    // Crossed cinnamon logs
    addMesh(group, new THREE.CylinderGeometry(0.045, 0.045, 0.44, 8), mats.pretzel, 0, 0.14, 0, Math.PI / 2, 0, 0.55);
    addMesh(group, new THREE.CylinderGeometry(0.045, 0.045, 0.44, 8), mats.pretzel, 0, 0.16, 0, Math.PI / 2, 0, -0.75);
    // Glowing sugar-ember mound & flame crystal
    const ember = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), mats.windowLit);
    ember.position.y = 0.22;
    ember.userData.twinklePhase = 0.5;
    group.add(ember);
    twinkleMeshes.push(ember);
    // Frosted gingerbread cozy bench beside firepit
    addMesh(group, new THREE.BoxGeometry(0.76, 0.07, 0.24), mats.gingerbread, 0, 0.26, -0.62);
    addMesh(group, new THREE.BoxGeometry(0.78, 0.035, 0.26), mats.snow, 0, 0.31, -0.62);
    addMesh(group, new THREE.BoxGeometry(0.08, 0.24, 0.22), mats.pretzel, -0.3, 0.12, -0.62);
    addMesh(group, new THREE.BoxGeometry(0.08, 0.24, 0.22), mats.pretzel, 0.3, 0.12, -0.62);
    chimneyOffsets.push({ x: 0, y: 0.42, z: 0 });

    if (!isGhost) {
      pointLight = new THREE.PointLight(0xff8438, 2.0, 4.6, 2);
      pointLight.position.set(0, 0.48, 0);
      pointLight.userData.baseIntensity = 2.0;
      group.add(pointLight);
    }
  }

  enableShadows(group, !isGhost, !isGhost);
  const wireframeGroup = buildBlueprintWireframe(group, 0xef6f2e, 0xeeeeee);

  group.userData = {
    entityType: 'placed',
    pieceType: type,
    accent: accentKey,
    lightsOn: true,
    chimneyOffsets,
    windowMaterials,
    pointLight,
    accentMeshes,
    wireframeGroup,
    twinkleMeshes,
    rotatingParts
  };

  if (isGhost) {
    applyGhostStyle(group);
  }

  return group;
}

function applyGhostStyle(group) {
  const ghostMat = new THREE.MeshStandardMaterial({
    color: 0xa0ca92,
    emissive: new THREE.Color(0xa0ca92),
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.42,
    roughness: 0.4,
    depthWrite: false
  });

  group.traverse((child) => {
    if (child.isMesh) {
      child.material = ghostMat;
      child.castShadow = false;
      child.receiveShadow = false;
      child.raycast = () => {};
    }
    if (child.isLight) {
      child.intensity = 0;
      child.visible = false;
    }
  });

  if (group.userData.wireframeGroup) {
    group.userData.wireframeGroup.visible = true;
    group.userData.wireframeGroup.traverse((line) => {
      if (line.isLineSegments && line.material) {
        line.material = line.material.clone();
        line.material.color.setHex(0xa0ca92);
        line.material.opacity = 0.85;
      }
    });
  }

  group.userData.isGhost = true;
  group.userData.ghostMaterial = ghostMat;
  group.userData.setGhostValid = (valid) => {
    const hex = valid ? 0xa0ca92 : 0xef6f2e;
    ghostMat.color.setHex(hex);
    ghostMat.emissive.setHex(hex);
    if (group.userData.wireframeGroup) {
      group.userData.wireframeGroup.traverse((line) => {
        if (line.isLineSegments && line.material) {
          line.material.color.setHex(hex);
        }
      });
    }
  };
}

// ============================================================================
// MILESTONE CROWN REWARDS (GOLDEN SUGAR-STAR SPIRE + CANDY EXPRESS HOVER-SLEIGH)
// ============================================================================

export function createCrownRewards() {
  const tex = createTextures();

  // 1. Radiant Golden Sugar-Star Spire (perched atop Droid HQ apex)
  const starCrownGroup = new THREE.Group();
  starCrownGroup.name = 'crown-star-spire';
  // Default world alignment atop Droid HQ (x=0, z=-2.7, terrain~0.37 + peak 3.16)
  starCrownGroup.position.set(0, 3.53, -2.7);

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf7cf60,
    emissive: new THREE.Color(0xef8c2e),
    emissiveIntensity: 1.25,
    roughness: 0.18,
    metalness: 0.72
  });

  // Tapered golden finial stem
  addMesh(starCrownGroup, new THREE.CylinderGeometry(0.035, 0.08, 0.34, 10), goldMat, 0, 0.17, 0);

  // Extruded 5-point Golden Sugar Star
  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5 + Math.PI / 2;
    const rad = i % 2 === 0 ? 0.38 : 0.16;
    const x = Math.cos(ang) * rad;
    const y = Math.sin(ang) * rad;
    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
  }
  starShape.closePath();

  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2
  });
  starGeo.center();

  const starMesh = new THREE.Mesh(starGeo, goldMat);
  starMesh.position.y = 0.62;
  starCrownGroup.add(starMesh);

  // Subtle orbiting golden halo rings
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.52, 0.018, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xf7cf60, transparent: true, opacity: 0.65 })
  );
  haloRing.position.y = 0.62;
  haloRing.rotation.x = Math.PI / 3;
  starCrownGroup.add(haloRing);

  const starLight = new THREE.PointLight(0xffcc66, 2.2, 5.5, 2);
  starLight.position.y = 0.65;
  starCrownGroup.add(starLight);

  // 2. Orbiting 3D Candy Express Hover-Sleigh
  const sleighGroup = new THREE.Group();
  sleighGroup.name = 'crown-candy-sleigh';

  const sleighCraft = new THREE.Group();
  sleighGroup.add(sleighCraft);

  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x221f1e,
    roughness: 0.35,
    metalness: 0.55
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    map: tex.candyStripe,
    roughness: 0.25,
    metalness: 0.08
  });
  const icingMat = new THREE.MeshStandardMaterial({
    color: 0xfaf7f2,
    roughness: 0.3
  });
  const glowOrangeMat = new THREE.MeshStandardMaterial({
    color: 0xffc688,
    emissive: new THREE.Color(0xef6f2e),
    emissiveIntensity: 2.2,
    roughness: 0.15
  });

  // Curved candy-cane hover runners
  for (const sx of [-0.26, 0.26]) {
    const runnerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, -0.06, -0.45),
      new THREE.Vector3(sx, -0.08, 0.24),
      new THREE.Vector3(sx, 0.04, 0.52),
      new THREE.Vector3(sx, 0.18, 0.44)
    ]);
    addMesh(sleighCraft, new THREE.TubeGeometry(runnerCurve, 18, 0.032, 8, false), stripeMat);
  }

  // Sleek matte-obsidian Factory sleigh cabin + frosted trim
  addMesh(sleighCraft, new THREE.BoxGeometry(0.5, 0.24, 0.82), hullMat, 0, 0.1, -0.04);
  addMesh(sleighCraft, new THREE.BoxGeometry(0.54, 0.05, 0.86), icingMat, 0, 0.22, -0.04);
  // Curved backrest
  addMesh(sleighCraft, new THREE.BoxGeometry(0.5, 0.24, 0.1), hullMat, 0, 0.28, -0.42);
  // Warm signal-orange front headlamp + hover thrusters
  addMesh(sleighCraft, new THREE.SphereGeometry(0.08, 10, 8), glowOrangeMat, 0, 0.12, 0.38);
  const sleighLight = new THREE.PointLight(0xffa458, 2.0, 5.2, 2);
  sleighLight.position.set(0, 0.12, 0.55);
  sleighCraft.add(sleighLight);

  for (const sx of [-0.15, 0.15]) {
    addMesh(sleighCraft, new THREE.ConeGeometry(0.055, 0.22, 8), glowOrangeMat, sx, 0.04, -0.52, -Math.PI / 2, 0, 0);
  }

  // Tiny Factory Courier pilot + gift crates in rear cargo bay
  addMesh(sleighCraft, new THREE.BoxGeometry(0.16, 0.16, 0.14), icingMat, 0, 0.32, 0.12);
  addMesh(sleighCraft, new THREE.BoxGeometry(0.12, 0.04, 0.04), glowOrangeMat, 0, 0.34, 0.19);
  addMesh(
    sleighCraft,
    new THREE.BoxGeometry(0.18, 0.16, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xa0ca92, roughness: 0.35 }),
    -0.1,
    0.29,
    -0.2
  );
  addMesh(
    sleighCraft,
    new THREE.BoxGeometry(0.16, 0.14, 0.16),
    new THREE.MeshStandardMaterial({ color: 0xef6f2e, roughness: 0.35 }),
    0.11,
    0.28,
    -0.18
  );

  // Trailing golden sugar-sparkle cubes that follow behind the sleigh in orbit
  const sparkleMeshes = [];
  const sparkGeo = new THREE.OctahedronGeometry(0.055, 0);
  const sparkMat = new THREE.MeshBasicMaterial({
    color: 0xf7cf60,
    transparent: true,
    opacity: 0.85
  });
  for (let i = 0; i < 16; i++) {
    const sp = new THREE.Mesh(sparkGeo, sparkMat.clone());
    sleighGroup.add(sp);
    sparkleMeshes.push(sp);
  }

  function sampleOrbit(theta) {
    const rx = 5.3;
    const rz = 4.5;
    const y = 4.55 + Math.sin(theta * 2) * 0.42;
    return {
      x: Math.cos(theta) * rx,
      y,
      z: Math.sin(theta) * rz
    };
  }

  function updateRewards(time, _dt) {
    // Rotate & breathe Golden Sugar-Star Spire
    starMesh.rotation.y = time * 1.1;
    haloRing.rotation.z = time * 0.85;
    haloRing.rotation.y = -time * 0.5;
    const pulse = 0.5 + 0.5 * Math.sin(time * 3.0);
    goldMat.emissiveIntensity = 1.05 + pulse * 0.55;
    starLight.intensity = 1.9 + pulse * 0.7;

    // Glide Candy Express Hover-Sleigh along graceful elliptical dome orbit
    const angle = time * 0.44;
    const pos = sampleOrbit(angle);
    const ahead = sampleOrbit(angle + 0.06);

    sleighCraft.position.set(pos.x, pos.y, pos.z);
    sleighCraft.lookAt(ahead.x, ahead.y, ahead.z);
    sleighCraft.rotateZ(-0.18);

    // Position sparkling golden sugar trail directly behind sleigh along the orbit curve
    for (let i = 0; i < sparkleMeshes.length; i++) {
      const lag = (i + 1) * 0.055;
      const p = sampleOrbit(angle - lag);
      const sp = sparkleMeshes[i];
      const fade = 1 - i / sparkleMeshes.length;
      sp.position.set(
        p.x + Math.sin(time * 5 + i * 1.7) * 0.12,
        p.y + Math.cos(time * 4 + i * 1.3) * 0.08,
        p.z
      );
      sp.rotation.y = time * 2.5 + i;
      sp.scale.setScalar(0.35 + fade * 0.85);
      sp.material.opacity = fade * 0.82;
    }
  }

  // Initialize default pose immediately so frame 0 looks composed
  updateRewards(0, 0);

  return {
    starCrownGroup,
    sleighGroup,
    updateRewards
  };
}

// ============================================================================
// RUNTIME STRUCTURE STATE HELPERS
// ============================================================================

export function setStructureLights(group, isOn) {
  if (!group || !group.userData) return;
  const on = Boolean(isOn);
  group.userData.lightsOn = on;

  const mats = group.userData.windowMaterials || [];
  for (let i = 0; i < mats.length; i++) {
    const m = mats[i];
    if (!m) continue;
    if (on) {
      m.color.setHex(0xffd09c);
      if (m.emissive) m.emissive.setHex(0xef6f2e);
      m.emissiveIntensity = 1.85;
    } else {
      m.color.setHex(0x2a2420);
      if (m.emissive) m.emissive.setHex(0x000000);
      m.emissiveIntensity = 0;
    }
  }

  const light = group.userData.pointLight;
  if (light) {
    light.visible = on;
    light.intensity = on ? light.userData.baseIntensity || 2.0 : 0;
  }
}

export function setStructureAccent(group, accentKey) {
  if (!group || !group.userData) return;
  const palette = ACCENT_PALETTES[accentKey] || ACCENT_PALETTES.factory;
  group.userData.accent = accentKey;

  const meshes = group.userData.accentMeshes || [];
  for (let i = 0; i < meshes.length; i++) {
    const mesh = meshes[i];
    if (!mesh || !mesh.material) continue;
    const role = mesh.userData.accentRole || 'primary';
    const hex =
      role === 'gem'
        ? palette.gem
        : role === 'secondary'
        ? palette.secondary
        : palette.primary;
    if (mesh.material.color) {
      mesh.material.color.setHex(hex);
    }
  }
}

export function setStructureBlueprint(group, enabled) {
  if (!group) return;
  const show = Boolean(enabled);
  if (group.userData && group.userData.wireframeGroup) {
    group.userData.wireframeGroup.visible = show;
  }
}
