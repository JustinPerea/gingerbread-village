import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createTextures,
  createPedestalAndGlobe,
  createHeroBuilding,
  createSandboxPiece,
  createFactoryDroid,
  createCrownRewards,
  setStructureLights,
  setStructureAccent,
  setStructureBlueprint
} from './assets3d.js';
import {
  SNOW_GLOBE,
  POND_SPEC,
  SCALE_STEPS,
  getTerrainHeight,
  isInsidePond,
  getCatalogItem,
  getHeroBuilding,
  getPlacedItem,
  createPlacedItem,
  PRESETS,
  recomputeStats,
  checkMilestones,
  saveState,
  state,
  events
} from './state.js';

const SNOWFLAKE_COUNT = 1280;
const SMOKE_POOL_SIZE = 96;
const SPARKLE_POOL_SIZE = 160;

const LIGHTING_PRESETS = {
  midnight: {
    bg: new THREE.Color(0x050508),
    fogDensity: 0.0095,
    hemiSky: new THREE.Color(0x98b4e4),
    hemiGround: new THREE.Color(0x4b3424),
    hemiIntensity: 0.9,
    moonColor: new THREE.Color(0xd2e2fb),
    moonIntensity: 1.5,
    moonPos: new THREE.Vector3(9, 16, 11),
    rimColor: new THREE.Color(0x7c97c9),
    rimIntensity: 0.64,
    frontWarmColor: new THREE.Color(0xffcfa6),
    frontWarmIntensity: 0.68,
    hearthColor: new THREE.Color(0xef6f2e),
    hearthIntensity: 1.5,
    exposure: 1.15,
    auroraOpacity: 0.0
  },
  twilight: {
    bg: new THREE.Color(0x110c19),
    fogDensity: 0.011,
    hemiSky: new THREE.Color(0xd2a8dc),
    hemiGround: new THREE.Color(0x452b1f),
    hemiIntensity: 0.88,
    moonColor: new THREE.Color(0xffbe8a),
    moonIntensity: 1.65,
    moonPos: new THREE.Vector3(-12, 11, 10),
    rimColor: new THREE.Color(0x8b6ec4),
    rimIntensity: 0.72,
    frontWarmColor: new THREE.Color(0xffb88c),
    frontWarmIntensity: 0.45,
    hearthColor: new THREE.Color(0xef6f2e),
    hearthIntensity: 1.55,
    exposure: 1.18,
    auroraOpacity: 0.0
  },
  aurora: {
    bg: new THREE.Color(0x04090c),
    fogDensity: 0.009,
    hemiSky: new THREE.Color(0x9cdbb4),
    hemiGround: new THREE.Color(0x2c3028),
    hemiIntensity: 0.92,
    moonColor: new THREE.Color(0xc4eed0),
    moonIntensity: 1.4,
    moonPos: new THREE.Vector3(8, 15, 8),
    rimColor: new THREE.Color(0xef6f2e),
    rimIntensity: 0.72,
    frontWarmColor: new THREE.Color(0xd7f0dc),
    frontWarmIntensity: 0.52,
    hearthColor: new THREE.Color(0xef6f2e),
    hearthIntensity: 1.38,
    exposure: 1.18,
    auroraOpacity: 1.0
  }
};

const CAMERA_PRESETS = {
  overview: {
    pos: new THREE.Vector3(0.0, 9.2, 31.2),
    target: new THREE.Vector3(0.0, 2.35, 0.0)
  },
  street: {
    pos: new THREE.Vector3(0.25, 2.3, 7.6),
    target: new THREE.Vector3(0.0, 1.55, -2.2)
  },
  top: {
    pos: new THREE.Vector3(0.0, 24.8, 3.6),
    target: new THREE.Vector3(0.0, 0.4, 0.0)
  }
};

const BASE_DROID_PATHS = [
  {
    id: 'D-01',
    variant: 0,
    duty: 'Main Bakery courier delivering warm gingerbread loaves',
    speed: 0.048,
    points: [
      [0.2, 3.6],
      [1.8, 2.2],
      [2.1, -0.3],
      [0.4, -0.8],
      [-1.7, -0.4],
      [-2.1, 1.1],
      [-0.2, 2.8]
    ]
  },
  {
    id: 'D-02',
    variant: 1,
    duty: 'Frosting technician inspecting royal-icing eaves',
    speed: 0.042,
    points: [
      [-3.1, 0.4],
      [-1.7, -2.5],
      [-3.8, -3.5],
      [-5.9, -1.6],
      [-5.2, 1.4],
      [-3.5, 4.1],
      [-1.3, 3.7]
    ]
  },
  {
    id: 'D-03',
    variant: 2,
    duty: 'Perimeter scout calibrating observatory snow sensors',
    speed: 0.045,
    points: [
      [2.4, -2.9],
      [5.5, -2.5],
      [6.0, 0.5],
      [5.1, 3.7],
      [2.1, 4.2],
      [2.2, 1.0]
    ]
  }
];

function createFallbackSnowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(242,248,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createSoftSmokeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  // Layered soft marshmallow cloud puff with completely feathered edge
  const puffs = [
    { x: 64, y: 64, r: 58, a: 0.72 },
    { x: 50, y: 58, r: 40, a: 0.48 },
    { x: 78, y: 60, r: 38, a: 0.45 },
    { x: 64, y: 74, r: 42, a: 0.42 }
  ];
  for (const pf of puffs) {
    const grad = g.createRadialGradient(pf.x, pf.y, 4, pf.x, pf.y, pf.r);
    grad.addColorStop(0, `rgba(255,250,244,${pf.a})`);
    grad.addColorStop(0.45, `rgba(248,242,235,${pf.a * 0.55})`);
    grad.addColorStop(0.8, `rgba(240,235,230,${pf.a * 0.14})`);
    grad.addColorStop(1, 'rgba(240,235,230,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createAuroraCurtainTexture() {
  const w = 256;
  const h = 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const img = g.createImageData(w, h);
  const data = img.data;

  for (let y = 0; y < h; y++) {
    // v = 0 at top edge, 1 at bottom edge
    const v = y / (h - 1);
    // Brightest near lower-mid curtain (v ~ 0.72), softly feathered to 0 at top and bottom
    let vAlpha;
    if (v < 0.72) {
      vAlpha = Math.pow(v / 0.72, 1.85);
    } else {
      vAlpha = Math.pow((1 - v) / 0.28, 1.45);
    }
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      // Soft horizontal edge fade so ribbon ends dissolve invisibly
      const edgeFade = Math.pow(Math.sin(u * Math.PI), 0.75);
      // Vertical luminous northern-lights shimmer rays
      const rays =
        0.58 +
        0.22 * Math.sin(u * Math.PI * 14 + 0.5) +
        0.14 * Math.sin(u * Math.PI * 29 + 1.9) +
        0.10 * Math.cos(u * Math.PI * 47 - 0.7);
      const alpha = Math.max(0, Math.min(1, vAlpha * edgeFade * rays));
      const idx = (y * w + x) * 4;
      data[idx] = 255;
      data[idx + 1] = 255;
      data[idx + 2] = 255;
      data[idx + 3] = Math.round(alpha * 255);
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function getTerrainNormal(x, z, outVec = new THREE.Vector3()) {
  const e = 0.08;
  const hL = getTerrainHeight(x - e, z);
  const hR = getTerrainHeight(x + e, z);
  const hD = getTerrainHeight(x, z - e);
  const hU = getTerrainHeight(x, z + e);
  return outVec.set(hL - hR, 2 * e, hD - hU).normalize();
}

function makeTerrainDiskGeometry(radius, radialSegs, ringSegs) {
  const geom = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  // Center vertex
  const centerY = getTerrainHeight(0, 0);
  positions.push(0, centerY, 0);
  colors.push(0.95, 0.96, 0.98);
  uvs.push(0.5, 0.5);

  const tmpColor = new THREE.Color();
  const cCrest = new THREE.Color(0xf4f6f9);
  const cMid = new THREE.Color(0xdde4ee);
  const cShadow = new THREE.Color(0xa6b7cb);

  for (let ri = 1; ri <= ringSegs; ri++) {
    const frac = ri / ringSegs;
    const r = frac * radius;
    for (let si = 0; si < radialSegs; si++) {
      const a = (si / radialSegs) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = getTerrainHeight(x, z);
      positions.push(x, y, z);
      uvs.push(0.5 + (x / (radius * 2)), 0.5 + (z / (radius * 2)));

      // Tint subtly based on elevation and pond recess
      const tElev = THREE.MathUtils.clamp((y + 0.1) / 0.58, 0, 1);
      if (y < POND_SPEC.surfaceY + 0.03 && isInsidePond(x, z, 0.25)) {
        tmpColor.copy(cShadow).lerp(cMid, THREE.MathUtils.clamp((y + 0.12) / 0.22, 0, 1));
      } else {
        tmpColor.copy(cMid).lerp(cCrest, tElev);
        if (frac > 0.88) {
          tmpColor.lerp(cShadow, (frac - 0.88) / 0.12 * 0.35);
        }
      }
      colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
  }

  // Inner fan
  for (let si = 0; si < radialSegs; si++) {
    const next = (si + 1) % radialSegs;
    indices.push(0, 1 + next, 1 + si);
  }

  // Concentric quads
  for (let ri = 1; ri < ringSegs; ri++) {
    const ringStart = 1 + (ri - 1) * radialSegs;
    const nextRingStart = 1 + ri * radialSegs;
    for (let si = 0; si < radialSegs; si++) {
      const next = (si + 1) % radialSegs;
      const a = ringStart + si;
      const b = ringStart + next;
      const c = nextRingStart + si;
      const d = nextRingStart + next;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function buildCobblestoneLane(textures) {
  const laneGroup = new THREE.Group();
  laneGroup.name = 'cobblestone-lane';

  const stoneMatA = new THREE.MeshStandardMaterial({
    color: 0x865936,
    map: textures && textures.cobblestone ? textures.cobblestone : null,
    roughness: 0.78,
    metalness: 0.04,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const stoneMatB = new THREE.MeshStandardMaterial({
    color: 0x6f4729,
    roughness: 0.82,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const borderMat = new THREE.MeshStandardMaterial({
    color: 0xf4f6f9,
    roughness: 0.65,
    metalness: 0.02
  });

  const paths = [
    // Main south-to-HQ spine curving gracefully around pond
    [
      new THREE.Vector3(0.2, 0, 6.2),
      new THREE.Vector3(0.2, 0, 4.7),
      new THREE.Vector3(0.55, 0, 2.7),
      new THREE.Vector3(0.7, 0, 0.9),
      new THREE.Vector3(0.15, 0, -0.7),
      new THREE.Vector3(0.0, 0, -1.75)
    ],
    // West branch to Frosting Foundry & Cocoa Cottage
    [
      new THREE.Vector3(0.15, 0, -0.7),
      new THREE.Vector3(-1.4, 0, -0.8),
      new THREE.Vector3(-3.1, 0, -1.1)
    ],
    // East branch to Observatory & Sugar-Pine Mill
    [
      new THREE.Vector3(0.6, 0, 0.7),
      new THREE.Vector3(2.2, 0, 0.1),
      new THREE.Vector3(3.4, 0, -0.7)
    ],
    [
      new THREE.Vector3(0.7, 0, 1.5),
      new THREE.Vector3(2.1, 0, 2.0),
      new THREE.Vector3(3.1, 0, 2.3)
    ],
    [
      new THREE.Vector3(-0.3, 0, 3.6),
      new THREE.Vector3(-1.8, 0, 3.3),
      new THREE.Vector3(-2.9, 0, 2.8)
    ]
  ];

  const paverGeo = new THREE.CylinderGeometry(0.165, 0.205, 0.11, 8);
  const edgeGeo = new THREE.SphereGeometry(0.07, 7, 5);
  const upVec = new THREE.Vector3(0, 1, 0);
  const normVec = new THREE.Vector3();
  const alignQuat = new THREE.Quaternion();
  const spinQuat = new THREE.Quaternion();

  let seed = 17;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let pIdx = 0; pIdx < paths.length; pIdx++) {
    const curve = new THREE.CatmullRomCurve3(paths[pIdx]);
    const length = curve.getLength();
    const steps = Math.max(8, Math.floor(length * 2.5));
    const isMain = pIdx === 0;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const pt = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const nx = -tan.z;
      const nz = tan.x;

      const rows = isMain ? [-0.24, 0.0, 0.24] : [i % 2 === 0 ? -0.11 : 0.11];
      for (let r = 0; r < rows.length; r++) {
        const lateral = rows[r] + (rand() - 0.5) * 0.07;
        const along = (rand() - 0.5) * 0.07;
        const px = pt.x + nx * lateral + tan.x * along;
        const pz = pt.z + nz * lateral + tan.z * along;
        if (Math.hypot(px, pz) > SNOW_GLOBE.terrainRadius - 0.45) continue;
        if (isInsidePond(px, pz, 0.12)) continue;

        const py = getTerrainHeight(px, pz) + 0.022;
        const stone = new THREE.Mesh(paverGeo, rand() > 0.45 ? stoneMatA : stoneMatB);
        stone.position.set(px, py, pz);
        stone.scale.set(0.84 + rand() * 0.34, 1.0, 0.8 + rand() * 0.32);

        // Align stone cleanly to snow slope normal so edges never z-fight
        getTerrainNormal(px, pz, normVec);
        alignQuat.setFromUnitVectors(upVec, normVec);
        spinQuat.setFromAxisAngle(upVec, rand() * Math.PI * 2);
        stone.quaternion.copy(alignQuat).multiply(spinQuat);
        stone.receiveShadow = true;
        stone.castShadow = true;
        laneGroup.add(stone);
      }

      // Frosted snow-pebble lane curbs along main spine
      if (isMain && i % 2 === 0) {
        for (const side of [-0.54, 0.54]) {
          const ex = pt.x + nx * side;
          const ez = pt.z + nz * side;
          if (Math.hypot(ex, ez) > SNOW_GLOBE.terrainRadius - 0.45) continue;
          if (isInsidePond(ex, ez, 0.16)) continue;
          const pebble = new THREE.Mesh(edgeGeo, borderMat);
          pebble.position.set(ex, getTerrainHeight(ex, ez) + 0.04, ez);
          pebble.scale.set(1.15, 0.65, 1.15);
          pebble.receiveShadow = true;
          laneGroup.add(pebble);
        }
      }
    }
  }

  return laneGroup;
}

function buildFrozenPond() {
  const pondGroup = new THREE.Group();
  pondGroup.name = 'frozen-sugar-pond';

  // Deep frozen glacier under-bed for crisp turquoise-slate ice depth
  const bedGeo = new THREE.CircleGeometry(1, 48);
  bedGeo.rotateX(-Math.PI / 2);
  const bedMat = new THREE.MeshStandardMaterial({
    color: 0x1b4560,
    roughness: 0.7,
    metalness: 0.12
  });
  const bedMesh = new THREE.Mesh(bedGeo, bedMat);
  bedMesh.position.set(POND_SPEC.x, POND_SPEC.surfaceY - 0.032, POND_SPEC.z);
  bedMesh.scale.set(POND_SPEC.rx * 0.95, 1, POND_SPEC.rz * 0.95);
  pondGroup.add(bedMesh);

  // Glossy pale glacier sugar-glass ice sheet (high contrast vs matte snow)
  const iceGeo = new THREE.CircleGeometry(1, 56);
  iceGeo.rotateX(-Math.PI / 2);
  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0x99c6dc,
    emissive: 0x1e4a63,
    emissiveIntensity: 0.42,
    roughness: 0.05,
    metalness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 0.96,
    transparent: true,
    opacity: 0.9
  });
  const iceMesh = new THREE.Mesh(iceGeo, iceMat);
  iceMesh.position.set(POND_SPEC.x, POND_SPEC.surfaceY + 0.015, POND_SPEC.z);
  iceMesh.scale.set(POND_SPEC.rx * 0.98, 1, POND_SPEC.rz * 0.98);
  iceMesh.receiveShadow = true;
  pondGroup.add(iceMesh);

  // Subtle sculpted snow-bank rim collar framing the skating pond
  const rimGeo = new THREE.TorusGeometry(1.0, 0.085, 10, 56);
  rimGeo.rotateX(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xedf2f7,
    roughness: 0.82,
    metalness: 0.02
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.position.set(POND_SPEC.x, POND_SPEC.surfaceY + 0.02, POND_SPEC.z);
  rimMesh.scale.set(POND_SPEC.rx * 0.99, 0.55, POND_SPEC.rz * 0.99);
  rimMesh.receiveShadow = true;
  pondGroup.add(rimMesh);

  // Delicate etched skate-blade figure-8 lines on the frozen pond
  const skateMat = new THREE.LineBasicMaterial({
    color: 0xfafafa,
    transparent: true,
    opacity: 0.32
  });
  for (let loop = 0; loop < 2; loop++) {
    const pts = [];
    const cx = POND_SPEC.x + (loop === 0 ? -0.35 : 0.38);
    const cz = POND_SPEC.z + (loop === 0 ? -0.05 : 0.08);
    for (let i = 0; i <= 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          cx + Math.cos(a) * 0.45,
          POND_SPEC.surfaceY + 0.008,
          cz + Math.sin(a) * 0.28
        )
      );
    }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), skateMat);
    pondGroup.add(line);
  }

  // Frosted shoreline boulders & candy pebbles around pond rim
  const rockGeo = new THREE.DodecahedronGeometry(0.12, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.78 });
  const gumdropColors = [0xef6f2e, 0xa0ca92, 0xd94848];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + 0.14;
    const rx = POND_SPEC.x + Math.cos(a) * (POND_SPEC.rx + 0.06);
    const rz = POND_SPEC.z + Math.sin(a) * (POND_SPEC.rz + 0.06);
    const ry = getTerrainHeight(rx, rz);
    const isCandy = i % 5 === 0;
    const mat = isCandy
      ? new THREE.MeshStandardMaterial({
          color: gumdropColors[(i / 5) % gumdropColors.length],
          roughness: 0.35
        })
      : rockMat;
    const mesh = new THREE.Mesh(rockGeo, mat);
    mesh.position.set(rx, Math.max(POND_SPEC.surfaceY + 0.02, ry + 0.02), rz);
    mesh.scale.set(0.75 + (i % 3) * 0.25, 0.55 + (i % 2) * 0.22, 0.85);
    mesh.rotation.y = a;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    pondGroup.add(mesh);
  }

  return pondGroup;
}

function buildAuroraRibbons() {
  const group = new THREE.Group();
  group.name = 'aurora-ribbons';
  const curtainTex = createAuroraCurtainTexture();
  const ribbons = [];

  const configs = [
    { radius: 6.7, yBase: 4.5, height: 2.8, color: 0xa0ca92, peakOpacity: 0.62, phase: 0.0, arc: Math.PI * 1.15, centerAngle: -Math.PI * 0.5 },
    { radius: 5.9, yBase: 5.2, height: 2.5, color: 0x76e0a8, peakOpacity: 0.54, phase: 1.5, arc: Math.PI * 0.98, centerAngle: -Math.PI * 0.42 },
    { radius: 6.3, yBase: 4.1, height: 2.1, color: 0xef6f2e, peakOpacity: 0.48, phase: 2.9, arc: Math.PI * 0.82, centerAngle: -Math.PI * 0.58 },
    { radius: 5.2, yBase: 5.7, height: 2.2, color: 0xa0ca92, peakOpacity: 0.50, phase: 4.2, arc: Math.PI * 0.9, centerAngle: -Math.PI * 0.5 }
  ];

  for (const cfg of configs) {
    const segs = 56;
    const geo = new THREE.PlaneGeometry(cfg.arc * cfg.radius, cfg.height, segs, 4);
    const pos = geo.attributes.position;
    const baseData = [];
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / (cfg.arc * cfg.radius); // -0.5..0.5
      const v = pos.getY(i);
      baseData.push({ u, v });
    }

    const mat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      map: curtainTex,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 6;
    group.add(mesh);
    ribbons.push({ mesh, mat, geo, baseData, cfg });
  }

  function update(time, targetOpacity) {
    group.visible = targetOpacity > 0.01;
    if (!group.visible) return;

    for (let r = 0; r < ribbons.length; r++) {
      const { geo, mat, baseData, cfg } = ribbons[r];
      const pos = geo.attributes.position;
      mat.opacity = targetOpacity * cfg.peakOpacity * (0.84 + 0.16 * Math.sin(time * 1.1 + cfg.phase));

      for (let i = 0; i < baseData.length; i++) {
        const { u, v } = baseData[i];
        const angle = cfg.centerAngle + u * cfg.arc + Math.sin(time * 0.24 + cfg.phase) * 0.2;
        const ripple = Math.sin(u * 10 + time * 0.9 + cfg.phase) * 0.52 + Math.cos(u * 16 - time * 0.65) * 0.18;
        const rad = cfg.radius + ripple;
        const x = Math.cos(angle) * rad;
        const z = Math.sin(angle) * rad;
        const y = cfg.yBase + v + Math.cos(u * 7 - time * 0.65 + cfg.phase) * 0.32;
        // Clamp softly inside dome sphere
        const dist = Math.hypot(x, y - SNOW_GLOBE.domeCenterY, z);
        const maxR = SNOW_GLOBE.domeRadius - 0.5;
        const clamp = dist > maxR ? maxR / dist : 1;
        pos.setXYZ(i, x * clamp, SNOW_GLOBE.domeCenterY + (y - SNOW_GLOBE.domeCenterY) * clamp, z * clamp);
      }
      pos.needsUpdate = true;
    }
  }

  return { group, update };
}

function buildStarfield() {
  const count = 420;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const cWhite = new THREE.Color(0xfafafa);
  const cWarm = new THREE.Color(0xf5c89e);
  const cMint = new THREE.Color(0xa0ca92);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 46 + Math.random() * 28;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) - 6;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const pick = Math.random();
    const col = pick < 0.72 ? cWhite : pick < 0.88 ? cWarm : cMint;
    const dim = 0.5 + Math.random() * 0.5;
    colors[i * 3] = col.r * dim;
    colors[i * 3 + 1] = col.g * dim;
    colors[i * 3 + 2] = col.b * dim;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.26,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  return new THREE.Points(geo, mat);
}

function buildCadOverlay(droidCurves) {
  const group = new THREE.Group();
  group.name = 'cad-blueprint-overlay';
  group.visible = false;

  const lineMatMajor = new THREE.LineBasicMaterial({
    color: 0xef6f2e,
    transparent: true,
    opacity: 0.78
  });
  const lineMatMinor = new THREE.LineBasicMaterial({
    color: 0xeeeeee,
    transparent: true,
    opacity: 0.3
  });
  const lineMatPath = new THREE.LineDashedMaterial({
    color: 0xa0ca92,
    dashSize: 0.28,
    gapSize: 0.16,
    transparent: true,
    opacity: 0.88
  });

  // Concentric polar rings hugging terrain height
  const ringSpecs = [
    { r: 2.0, major: false },
    { r: 4.0, major: false },
    { r: 6.0, major: false },
    { r: SNOW_GLOBE.buildableRadius, major: true },
    { r: SNOW_GLOBE.terrainRadius - 0.06, major: false }
  ];

  for (const spec of ringSpecs) {
    const pts = [];
    const segs = 96;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.cos(a) * spec.r;
      const z = Math.sin(a) * spec.r;
      pts.push(new THREE.Vector3(x, getTerrainHeight(x, z) + 0.045, z));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    group.add(new THREE.Line(geo, spec.major ? lineMatMajor : lineMatMinor));
  }

  // Radial N/E/S/W axis lines + 1m calibration ticks
  for (let axis = 0; axis < 4; axis++) {
    const angle = (axis / 4) * Math.PI * 2;
    const pts = [];
    for (let s = 0; s <= 40; s++) {
      const r = (s / 40) * (SNOW_GLOBE.terrainRadius - 0.08);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      pts.push(new THREE.Vector3(x, getTerrainHeight(x, z) + 0.048, z));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMatMinor));

    // Tick marks every 1.0 unit
    const tx = -Math.sin(angle);
    const tz = Math.cos(angle);
    for (let r = 1; r <= 8; r++) {
      const cx = Math.cos(angle) * r;
      const cz = Math.sin(angle) * r;
      const half = r % 2 === 0 ? 0.18 : 0.1;
      const tickPts = [
        new THREE.Vector3(cx - tx * half, getTerrainHeight(cx - tx * half, cz - tz * half) + 0.055, cz - tz * half),
        new THREE.Vector3(cx + tx * half, getTerrainHeight(cx + tx * half, cz + tz * half) + 0.055, cz + tz * half)
      ];
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(tickPts), lineMatMajor));
    }
  }

  // Dashed 3D patrol splines for autonomous droids
  const pathGroup = new THREE.Group();
  pathGroup.name = 'cad-droid-paths';
  group.add(pathGroup);

  function rebuildPaths(curves) {
    while (pathGroup.children.length > 0) {
      const child = pathGroup.children.pop();
      if (child.geometry) child.geometry.dispose();
    }
    for (const curve of curves) {
      const sampled = curve.getPoints(72).map((pt) => {
        return new THREE.Vector3(pt.x, getTerrainHeight(pt.x, pt.z) + 0.14, pt.z);
      });
      const geo = new THREE.BufferGeometry().setFromPoints(sampled);
      const line = new THREE.Line(geo, lineMatPath);
      line.computeLineDistances();
      pathGroup.add(line);
    }
  }

  rebuildPaths(droidCurves);

  return { group, rebuildPaths };
}

export function createSnowGlobeController(canvas, stageEl) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = LIGHTING_PRESETS[state.lighting].bg.clone();
  scene.fog = new THREE.FogExp2(scene.background.getHex(), LIGHTING_PRESETS[state.lighting].fogDensity);

  const initW = Math.max(320, stageEl.clientWidth || 960);
  const initH = Math.max(240, stageEl.clientHeight || 560);
  const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.2, 160);
  camera.position.copy(CAMERA_PRESETS.overview.pos);
  renderer.setSize(initW, initH, false);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.minDistance = 7.2;
  controls.maxDistance = 42.0;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.target.copy(CAMERA_PRESETS.overview.target);
  controls.autoRotate = state.autoOrbit;
  controls.autoRotateSpeed = 0.55;
  controls.update();

  // Ambient studio backdrop & floor under pedestal
  const starfield = buildStarfield();
  scene.add(starfield);

  const studioFloorGeo = new THREE.CircleGeometry(36, 64);
  studioFloorGeo.rotateX(-Math.PI / 2);
  const studioFloorMat = new THREE.MeshStandardMaterial({
    color: 0x09090b,
    roughness: 0.88,
    metalness: 0.15
  });
  const studioFloor = new THREE.Mesh(studioFloorGeo, studioFloorMat);
  studioFloor.position.y = -SNOW_GLOBE.pedestalHeight - 0.02;
  studioFloor.receiveShadow = true;
  scene.add(studioFloor);

  // Subtle architectural console ring on studio floor around pedestal
  const floorRingGeo = new THREE.RingGeometry(9.45, 9.52, 96);
  floorRingGeo.rotateX(-Math.PI / 2);
  const floorRingMat = new THREE.MeshBasicMaterial({
    color: 0x2e2c2b,
    transparent: true,
    opacity: 0.75
  });
  const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
  floorRing.position.y = -SNOW_GLOBE.pedestalHeight - 0.01;
  scene.add(floorRing);

  // Lighting rig
  const initialMood = LIGHTING_PRESETS[state.lighting] || LIGHTING_PRESETS.midnight;
  const hemiLight = new THREE.HemisphereLight(
    initialMood.hemiSky.clone(),
    initialMood.hemiGround.clone(),
    initialMood.hemiIntensity
  );
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(initialMood.moonColor.clone(), initialMood.moonIntensity);
  moonLight.position.copy(initialMood.moonPos);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.near = 2;
  moonLight.shadow.camera.far = 42;
  const d = 11.2;
  moonLight.shadow.camera.left = -d;
  moonLight.shadow.camera.right = d;
  moonLight.shadow.camera.top = d;
  moonLight.shadow.camera.bottom = -d;
  moonLight.shadow.bias = -0.00045;
  moonLight.shadow.normalBias = 0.035;
  scene.add(moonLight);

  const rimLight = new THREE.DirectionalLight(initialMood.rimColor.clone(), initialMood.rimIntensity);
  rimLight.position.set(-10, 7, -12);
  scene.add(rimLight);

  const frontWarmLight = new THREE.DirectionalLight(
    initialMood.frontWarmColor.clone(),
    initialMood.frontWarmIntensity
  );
  frontWarmLight.position.set(2.5, 5.2, 16);
  scene.add(frontWarmLight);

  const hearthFillLight = new THREE.PointLight(initialMood.hearthColor.clone(), initialMood.hearthIntensity, 15, 1.6);
  hearthFillLight.position.set(0, 2.2, 0.4);
  scene.add(hearthFillLight);

  // Physical Snow Globe Root Group (shakes smoothly with spring-damper physics!)
  const globeGroup = new THREE.Group();
  globeGroup.name = 'snow-globe-root';
  scene.add(globeGroup);

  // Textures & Pedestal + Glass Dome from Agent 2's assets3d.js
  const textures = typeof createTextures === 'function' ? createTextures() : {};
  const pedestalBundle = createPedestalAndGlobe(SNOW_GLOBE.domeRadius, SNOW_GLOBE.terrainRadius);
  const { pedestalGroup, glassDomeMesh, updatePedestal } = pedestalBundle;

  if (pedestalGroup) {
    globeGroup.add(pedestalGroup);
  }
  if (glassDomeMesh) {
    if (!glassDomeMesh.parent) {
      globeGroup.add(glassDomeMesh);
    }
    glassDomeMesh.visible = state.glassVisible;
    // Never let crystal glass block pointer raycasts into the village
    glassDomeMesh.traverse((obj) => {
      obj.raycast = () => {};
    });
  }

  // Sculpted Snow Terrain Disk + Rim Skirt
  const terrainGeo = makeTerrainDiskGeometry(SNOW_GLOBE.terrainRadius, 72, 36);
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.85,
    metalness: 0.02
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.name = 'snow-terrain';
  terrainMesh.receiveShadow = true;
  globeGroup.add(terrainMesh);

  // Subtle terrain CAD wireframe mesh (only shown in Blueprint mode)
  const terrainWireGeo = new THREE.WireframeGeometry(makeTerrainDiskGeometry(SNOW_GLOBE.terrainRadius, 32, 16));
  const terrainWireMat = new THREE.LineBasicMaterial({
    color: 0x3d3a39,
    transparent: true,
    opacity: 0.48
  });
  const terrainWireMesh = new THREE.LineSegments(terrainWireGeo, terrainWireMat);
  terrainWireMesh.position.y = 0.025;
  terrainWireMesh.visible = false;
  globeGroup.add(terrainWireMesh);

  // Snow skirt tucking terrain edge seamlessly into pedestal lip
  const skirtGeo = new THREE.CylinderGeometry(
    SNOW_GLOBE.terrainRadius,
    SNOW_GLOBE.terrainRadius * 0.992,
    0.26,
    72,
    1,
    true
  );
  const skirtMat = new THREE.MeshStandardMaterial({ color: 0xbac6d4, roughness: 0.9 });
  const skirtMesh = new THREE.Mesh(skirtGeo, skirtMat);
  skirtMesh.position.y = -0.13;
  globeGroup.add(skirtMesh);

  // Winding Cobblestone Lane & Frozen Pond
  const laneGroup = buildCobblestoneLane(textures);
  globeGroup.add(laneGroup);

  const pondGroup = buildFrozenPond();
  globeGroup.add(pondGroup);

  // Aurora Borealis Ribbons (illuminates in 'aurora' lighting mood)
  const auroraSystem = buildAuroraRibbons();
  globeGroup.add(auroraSystem.group);

  // Hero Buildings
  const heroGroupRoot = new THREE.Group();
  heroGroupRoot.name = 'hero-buildings-root';
  globeGroup.add(heroGroupRoot);

  const heroMeshes = new Map(); // id -> THREE.Group

  for (const bState of state.buildings) {
    const group = createHeroBuilding(bState);
    const y = getTerrainHeight(bState.x, bState.z);
    group.position.set(bState.x, y, bState.z);
    group.rotation.y = bState.rotY;
    group.userData = Object.assign({}, group.userData, {
      entityType: 'hero',
      id: bState.id,
      code: bState.code,
      name: bState.name
    });
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    if (typeof setStructureLights === 'function') setStructureLights(group, bState.lightsOn);
    if (typeof setStructureAccent === 'function') setStructureAccent(group, bState.accent);
    if (typeof setStructureBlueprint === 'function') setStructureBlueprint(group, state.blueprint);
    heroGroupRoot.add(group);
    heroMeshes.set(bState.id, group);
  }

  // Placed Sandbox Pieces
  const placedGroupRoot = new THREE.Group();
  placedGroupRoot.name = 'placed-sandbox-root';
  globeGroup.add(placedGroupRoot);

  const placedMeshes = new Map(); // item.id -> { group, item, animT, targetScale }

  // Autonomous 3D Factory Droids (3 baseline + any user-placed factory-droid!)
  const droidsRoot = new THREE.Group();
  droidsRoot.name = 'factory-droids-root';
  globeGroup.add(droidsRoot);

  const activeDroids = []; // { id, placedItemId|null, group, curve, u, speed, duty, hopTimer, spinTimer, paradeDelay }

  function createCurveFrom2D(pts2d) {
    const v3 = pts2d.map(([x, z]) => new THREE.Vector3(x, getTerrainHeight(x, z), z));
    return new THREE.CatmullRomCurve3(v3, true, 'catmullrom', 0.5);
  }

  function spawnBaselineDroids() {
    for (let i = 0; i < BASE_DROID_PATHS.length; i++) {
      const cfg = BASE_DROID_PATHS[i];
      const group = createFactoryDroid(cfg.id, cfg.variant);
      group.userData = Object.assign({}, group.userData, {
        entityType: 'droid',
        id: cfg.id
      });
      group.traverse((c) => {
        if (c.isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      const curve = createCurveFrom2D(cfg.points);
      const startU = (i * 0.31) % 1;
      const p0 = curve.getPointAt(startU);
      group.position.set(p0.x, getTerrainHeight(p0.x, p0.z), p0.z);
      if (typeof setStructureBlueprint === 'function') setStructureBlueprint(group, state.blueprint);
      droidsRoot.add(group);
      activeDroids.push({
        id: cfg.id,
        placedItemId: null,
        group,
        curve,
        u: startU,
        speed: cfg.speed,
        duty: cfg.duty,
        hopTimer: 0,
        spinTimer: 0,
        paradeDelay: 0
      });
    }
  }

  function makeOrbitCurveNear(cx, cz) {
    const pts = [];
    const segs = 6;
    const rad = 1.15;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      let px = cx + Math.cos(a) * rad;
      let pz = cz + Math.sin(a) * rad;
      const dist = Math.hypot(px, pz);
      if (dist > SNOW_GLOBE.buildableRadius - 0.35) {
        const s = (SNOW_GLOBE.buildableRadius - 0.35) / dist;
        px *= s;
        pz *= s;
      }
      if (isInsidePond(px, pz, 0.25)) {
        // Nudge outside pond gently
        const dx = px - POND_SPEC.x;
        const dz = pz - POND_SPEC.z;
        const len = Math.hypot(dx, dz) || 1;
        px = POND_SPEC.x + (dx / len) * (POND_SPEC.rx + 0.45);
        pz = POND_SPEC.z + (dz / len) * (POND_SPEC.rz + 0.45);
      }
      pts.push([px, pz]);
    }
    return createCurveFrom2D(pts);
  }

  function spawnPlacedDroid(item) {
    const num = activeDroids.length + 1;
    const callsign = `D-0${num}`;
    const group = createFactoryDroid(callsign, num % 3);
    group.userData = Object.assign({}, group.userData, {
      entityType: 'droid',
      id: callsign,
      placedItemId: item.id
    });
    group.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });
    group.scale.setScalar(0.01);
    const curve = makeOrbitCurveNear(item.x, item.z);
    const p0 = curve.getPointAt(0);
    group.position.set(p0.x, getTerrainHeight(p0.x, p0.z), p0.z);
    if (typeof setStructureBlueprint === 'function') setStructureBlueprint(group, state.blueprint);
    droidsRoot.add(group);
    activeDroids.push({
      id: callsign,
      placedItemId: item.id,
      group,
      curve,
      u: 0,
      speed: 0.068,
      duty: `Field unit ${callsign} patrolling sector (${item.x.toFixed(1)}, ${item.z.toFixed(1)})`,
      hopTimer: 0.55,
      spinTimer: 0.65,
      paradeDelay: 0,
      targetScale: item.scale || 1.0,
      animT: 0
    });
  }

  spawnBaselineDroids();

  // CAD Blueprint Overlay
  const cadOverlay = buildCadOverlay(activeDroids.map((d) => d.curve));
  cadOverlay.group.visible = state.blueprint;
  globeGroup.add(cadOverlay.group);

  // Cozy Milestones Crown Rewards (Golden Sugar-Star Crown + Orbiting Candy Express Sleigh)
  let crownRewards = null;
  if (typeof createCrownRewards === 'function') {
    crownRewards = createCrownRewards();
    if (crownRewards) {
      if (crownRewards.starCrownGroup) {
        if (!crownRewards.starCrownGroup.parent) {
          globeGroup.add(crownRewards.starCrownGroup);
        }
        // Position atop Droid HQ roof peak if assets3d returned it centered at origin
        if (crownRewards.starCrownGroup.position.lengthSq() < 0.01) {
          const hqGroup = heroMeshes.get('hq');
          const hqDef = getHeroBuilding('hq');
          let topY = 3.65;
          if (hqGroup) {
            hqGroup.updateMatrixWorld(true);
            const box = new THREE.Box3().setFromObject(hqGroup);
            if (Number.isFinite(box.max.y) && box.max.y > 0.5) {
              topY = box.max.y + 0.08;
            }
          }
          crownRewards.starCrownGroup.position.set(hqDef ? hqDef.x : 0, topY, hqDef ? hqDef.z : -2.7);
        }
        crownRewards.starCrownGroup.visible = state.crownUnlocked;
      }
      if (crownRewards.sleighGroup) {
        if (!crownRewards.sleighGroup.parent) {
          globeGroup.add(crownRewards.sleighGroup);
        }
        crownRewards.sleighGroup.visible = state.crownUnlocked;
      }
    }
  }

  // Selection Ring Indicator (crisp Signal Orange ring under selected Hero/Placed structure)
  const selectionRingGeo = new THREE.RingGeometry(1.15, 1.32, 48);
  selectionRingGeo.rotateX(-Math.PI / 2);
  const selectionRingMat = new THREE.MeshBasicMaterial({
    color: 0xef6f2e,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const selectionRing = new THREE.Mesh(selectionRingGeo, selectionRingMat);
  selectionRing.visible = false;
  globeGroup.add(selectionRing);

  // Eraser Highlight Ring
  const eraseRingGeo = new THREE.RingGeometry(0.7, 0.92, 36);
  eraseRingGeo.rotateX(-Math.PI / 2);
  const eraseRingMat = new THREE.MeshBasicMaterial({
    color: 0xef6f2e,
    transparent: true,
    opacity: 0.95,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const eraseRing = new THREE.Mesh(eraseRingGeo, eraseRingMat);
  eraseRing.visible = false;
  globeGroup.add(eraseRing);

  // Build Mode Hologram Ghost + Placement Validity Ring
  const ghostContainer = new THREE.Group();
  ghostContainer.visible = false;
  globeGroup.add(ghostContainer);

  const placementRingGeo = new THREE.RingGeometry(0.62, 0.78, 40);
  placementRingGeo.rotateX(-Math.PI / 2);
  const placementRingMat = new THREE.MeshBasicMaterial({
    color: 0xa0ca92,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const placementRing = new THREE.Mesh(placementRingGeo, placementRingMat);
  placementRing.position.y = 0.04;
  ghostContainer.add(placementRing);

  let ghostMesh = null;
  let ghostToolId = null;

  function rebuildGhostMesh() {
    if (ghostMesh) {
      ghostContainer.remove(ghostMesh);
      ghostMesh = null;
    }
    ghostToolId = state.buildTool;
    const cat = getCatalogItem(ghostToolId);
    if (!cat) return;

    if (ghostToolId === 'factory-droid') {
      ghostMesh = createFactoryDroid('GHOST', 0);
      ghostMesh.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshBasicMaterial({
            color: 0xa0ca92,
            wireframe: true,
            transparent: true,
            opacity: 0.65
          });
        }
      });
    } else {
      ghostMesh = createSandboxPiece(ghostToolId, { accent: 'factory', isGhost: true });
    }
    ghostMesh.traverse((obj) => {
      obj.raycast = () => {};
    });
    ghostContainer.add(ghostMesh);

    const r = (cat.footprintRadius || 0.7) * SCALE_STEPS[state.buildScaleIndex];
    placementRing.scale.setScalar(Math.max(0.65, r / 0.7));
  }

  function syncGhostTransform() {
    const scaleVal = SCALE_STEPS[state.buildScaleIndex] || 1.0;
    if (ghostMesh) {
      ghostMesh.rotation.y = state.buildRotation;
      ghostMesh.scale.setScalar(scaleVal);
    }
    const cat = getCatalogItem(state.buildTool);
    const r = ((cat && cat.footprintRadius) || 0.7) * scaleVal;
    placementRing.scale.setScalar(Math.max(0.65, r / 0.7));
  }

  // --------------------------------------------------------------------------
  // 1,280+ Bounded 3D Snowflakes with Spring-Damper Vortex Physics
  // --------------------------------------------------------------------------
  const snowPositions = new Float32Array(SNOWFLAKE_COUNT * 3);
  const snowVel = new Float32Array(SNOWFLAKE_COUNT * 3);
  const snowPhase = new Float32Array(SNOWFLAKE_COUNT);
  const snowSpeedFactor = new Float32Array(SNOWFLAKE_COUNT);

  const domeMaxR = SNOW_GLOBE.domeRadius - 0.36;

  function respawnSnowflake(i, randomHeight) {
    // Distribute inside upper sphere volume above snow terrain
    for (let attempt = 0; attempt < 8; attempt++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const rDisk = Math.sqrt(Math.random()) * (SNOW_GLOBE.terrainRadius - 0.35);
      const x = Math.cos(theta) * rDisk;
      const z = Math.sin(theta) * rDisk;
      const maxH = Math.sqrt(Math.max(0.5, domeMaxR * domeMaxR - x * x - z * z));
      const minY = getTerrainHeight(x, z) + 0.18;
      const topY = SNOW_GLOBE.domeCenterY + maxH - 0.15;
      if (topY <= minY + 0.4) continue;
      const y = randomHeight
        ? minY + v * (topY - minY)
        : topY - Math.random() * 1.6;
      snowPositions[i * 3] = x;
      snowPositions[i * 3 + 1] = y;
      snowPositions[i * 3 + 2] = z;
      snowVel[i * 3] = (Math.random() - 0.5) * 0.25;
      snowVel[i * 3 + 1] = -(0.45 + Math.random() * 0.65);
      snowVel[i * 3 + 2] = (Math.random() - 0.5) * 0.25;
      snowPhase[i] = Math.random() * Math.PI * 2;
      snowSpeedFactor[i] = 0.65 + Math.random() * 0.85;
      return;
    }
    snowPositions[i * 3] = 0;
    snowPositions[i * 3 + 1] = SNOW_GLOBE.domeCenterY + 5.5;
    snowPositions[i * 3 + 2] = 0;
  }

  for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
    respawnSnowflake(i, true);
  }

  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  const snowTex = (textures && textures.snowflake) || createFallbackSnowTexture();
  const snowMat = new THREE.PointsMaterial({
    color: 0xfafafa,
    map: snowTex,
    size: 0.16,
    transparent: true,
    opacity: 0.88,
    alphaTest: 0.04,
    depthWrite: false
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.name = 'snow-vortex-particles';
  globeGroup.add(snowPoints);

  state.stats.snowflakeCount = SNOWFLAKE_COUNT;

  // --------------------------------------------------------------------------
  // Soft Airy Marshmallow Chimney Smoke Pool (Radial Gradient Sprites)
  // --------------------------------------------------------------------------
  const smokeGroup = new THREE.Group();
  globeGroup.add(smokeGroup);
  const smokeTex = createSoftSmokeTexture();
  const smokePool = [];
  for (let i = 0; i < SMOKE_POOL_SIZE; i++) {
    const mat = new THREE.SpriteMaterial({
      map: smokeTex,
      color: 0xf6efe6,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(mat);
    sprite.visible = false;
    sprite.raycast = () => {};
    smokeGroup.add(sprite);
    smokePool.push({
      mesh: sprite,
      mat,
      active: false,
      age: 0,
      life: 2.4,
      vx: 0,
      vy: 0.45,
      vz: 0,
      baseScale: 0.3,
      maxOpacity: 0.4,
      isEmber: false
    });
  }

  function spawnSmokePuff(wx, wy, wz, boosted) {
    for (let i = 0; i < smokePool.length; i++) {
      const p = smokePool[i];
      if (!p.active) {
        p.active = true;
        p.age = 0;
        p.isEmber = boosted && Math.random() < 0.32;
        p.life = p.isEmber ? 1.15 + Math.random() * 0.55 : 2.1 + Math.random() * 1.1;
        p.mesh.position.set(
          wx + (Math.random() - 0.5) * 0.1,
          wy + 0.04,
          wz + (Math.random() - 0.5) * 0.1
        );
        p.vx = (Math.random() - 0.5) * (boosted ? 0.32 : 0.12) + 0.06;
        p.vy = (boosted ? 0.88 : 0.44) + Math.random() * 0.24;
        p.vz = (Math.random() - 0.5) * (boosted ? 0.32 : 0.12);
        if (p.isEmber) {
          p.mat.color.setHex(0xef6f2e);
          p.mat.blending = THREE.AdditiveBlending;
          p.baseScale = 0.16;
          p.maxOpacity = 0.92;
        } else {
          p.mat.color.setHex(0xf6efe6);
          p.mat.blending = THREE.NormalBlending;
          p.baseScale = boosted ? 0.36 : 0.26;
          p.maxOpacity = boosted ? 0.46 : 0.36;
        }
        p.mesh.scale.setScalar(p.baseScale);
        p.mat.opacity = 0;
        p.mesh.visible = true;
        return;
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3D Sparkle Particle Pool (Fresh Icing, Placement, Droid Hop, Crown Unlock)
  // --------------------------------------------------------------------------
  const sparkleGroup = new THREE.Group();
  globeGroup.add(sparkleGroup);
  const sparkleGeo = new THREE.OctahedronGeometry(0.08, 0);
  const sparklePool = [];
  for (let i = 0; i < SPARKLE_POOL_SIZE; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfafafa,
      transparent: true,
      opacity: 0
    });
    const mesh = new THREE.Mesh(sparkleGeo, mat);
    mesh.visible = false;
    sparkleGroup.add(mesh);
    sparklePool.push({
      mesh,
      mat,
      active: false,
      age: 0,
      life: 1.0,
      vx: 0,
      vy: 0,
      vz: 0,
      spin: 4
    });
  }

  function spawnSparkles(wx, wy, wz, colorHex = 0xfafafa, count = 18, spread = 1.35) {
    let spawned = 0;
    for (let i = 0; i < sparklePool.length && spawned < count; i++) {
      const p = sparklePool[i];
      if (!p.active) {
        p.active = true;
        p.age = 0;
        p.life = 0.65 + Math.random() * 0.7;
        const a = Math.random() * Math.PI * 2;
        const spd = (0.35 + Math.random() * 0.85) * spread;
        p.mesh.position.set(
          wx + Math.cos(a) * 0.25,
          wy + Math.random() * 0.45,
          wz + Math.sin(a) * 0.25
        );
        p.vx = Math.cos(a) * spd;
        p.vy = 0.75 + Math.random() * 1.45;
        p.vz = Math.sin(a) * spd;
        p.spin = (Math.random() - 0.5) * 10;
        p.mat.color.setHex(colorHex);
        p.mat.opacity = 1;
        p.mesh.scale.setScalar(0.65 + Math.random() * 0.85);
        p.mesh.visible = true;
        spawned += 1;
      }
    }
  }

  // --------------------------------------------------------------------------
  // Placed Sandbox Pieces Sync & Management
  // --------------------------------------------------------------------------
  function mountPlacedItem(item, animatePop = true) {
    if (item.type === 'factory-droid') {
      spawnPlacedDroid(item);
      cadOverlay.rebuildPaths(activeDroids.map((d) => d.curve));
      return;
    }

    const group = createSandboxPiece(item.type, { accent: item.accent || 'factory', isGhost: false });
    const y = getTerrainHeight(item.x, item.z);
    group.position.set(item.x, y, item.z);
    group.rotation.y = item.rotY || 0;
    const targetScale = item.scale || 1.0;
    group.scale.setScalar(animatePop ? 0.01 : targetScale);
    group.userData = Object.assign({}, group.userData, {
      entityType: 'placed',
      id: item.id,
      pieceType: item.type
    });
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    if (typeof setStructureLights === 'function') setStructureLights(group, item.lightsOn);
    if (typeof setStructureAccent === 'function') setStructureAccent(group, item.accent);
    if (typeof setStructureBlueprint === 'function') setStructureBlueprint(group, state.blueprint);

    placedGroupRoot.add(group);
    placedMeshes.set(item.id, {
      group,
      item,
      animT: animatePop ? 0 : 1,
      targetScale
    });
  }

  function unmountPlacedItem(itemId) {
    const entry = placedMeshes.get(itemId);
    if (entry) {
      placedGroupRoot.remove(entry.group);
      placedMeshes.delete(itemId);
    }
    // Check if it was a placed Factory Droid
    const dIdx = activeDroids.findIndex((d) => d.placedItemId === itemId);
    if (dIdx !== -1) {
      droidsRoot.remove(activeDroids[dIdx].group);
      activeDroids.splice(dIdx, 1);
      cadOverlay.rebuildPaths(activeDroids.map((d) => d.curve));
    }
  }

  function syncAllPlacedItems(animatePop = false) {
    // Clear existing
    for (const id of Array.from(placedMeshes.keys())) {
      unmountPlacedItem(id);
    }
    // Remove extra droids
    for (let i = activeDroids.length - 1; i >= 0; i--) {
      if (activeDroids[i].placedItemId) {
        droidsRoot.remove(activeDroids[i].group);
        activeDroids.splice(i, 1);
      }
    }
    for (const item of state.placedItems) {
      mountPlacedItem(item, animatePop);
    }
    cadOverlay.rebuildPaths(activeDroids.map((d) => d.curve));
    recomputeStats();
  }

  syncAllPlacedItems(false);

  // --------------------------------------------------------------------------
  // Placement Validation & Raycasting
  // --------------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const hoverWorld = new THREE.Vector3();
  let hasValidHover = false;
  let hoverPlacementValid = false;
  let hoveredEraseItem = null;

  function validatePlacement(x, z, toolId, scaleVal) {
    const cat = getCatalogItem(toolId);
    const radius = ((cat && cat.footprintRadius) || 0.65) * scaleVal;
    const distFromCenter = Math.hypot(x, z);
    if (distFromCenter > SNOW_GLOBE.buildableRadius - radius * 0.45) {
      return { valid: false, reason: 'EDGE' };
    }
    if (isInsidePond(x, z, Math.max(0.05, radius * 0.35))) {
      return { valid: false, reason: 'POND' };
    }
    // Check hero buildings
    for (const b of state.buildings) {
      const minDist = (b.footprintRadius || 1.3) + radius * 0.65;
      if (Math.hypot(x - b.x, z - b.z) < minDist) {
        return { valid: false, reason: 'OCCUPIED' };
      }
    }
    // Check existing placed items
    for (const p of state.placedItems) {
      if (p.type === 'factory-droid') continue;
      const pCat = getCatalogItem(p.type);
      const pRad = ((pCat && pCat.footprintRadius) || 0.55) * (p.scale || 1.0);
      if (Math.hypot(x - p.x, z - p.z) < (pRad + radius) * 0.56) {
        return { valid: false, reason: 'CROWDED' };
      }
    }
    return { valid: true, reason: 'OK' };
  }

  function findEntityRoot(obj) {
    let curr = obj;
    while (curr && curr !== globeGroup && curr !== scene) {
      if (curr.userData && (curr.userData.entityType === 'hero' || curr.userData.entityType === 'placed' || curr.userData.entityType === 'droid')) {
        return curr;
      }
      curr = curr.parent;
    }
    return null;
  }

  function updatePointerNdc(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  function clearHoverState() {
    ghostContainer.visible = false;
    eraseRing.visible = false;
    hasValidHover = false;
    hoverPlacementValid = false;
    hoveredEraseItem = null;
    events.emit('hover:coord', { x: NaN, z: NaN, eraser: false, cleared: true });
  }

  function updateBuildHover() {
    if (state.mode !== 'build') {
      clearHoverState();
      return;
    }

    raycaster.setFromCamera(pointerNdc, camera);

    if (state.eraserMode) {
      ghostContainer.visible = false;
      const targets = [placedGroupRoot, droidsRoot];
      const hits = raycaster.intersectObjects(targets, true);
      let foundId = null;
      let foundObj = null;
      for (const h of hits) {
        const root = findEntityRoot(h.object);
        if (!root) continue;
        if (root.userData.entityType === 'placed') {
          foundId = root.userData.id;
          foundObj = root;
          break;
        }
        if (root.userData.entityType === 'droid' && root.userData.placedItemId) {
          foundId = root.userData.placedItemId;
          foundObj = root;
          break;
        }
      }

      if (foundId && foundObj) {
        hoveredEraseItem = getPlacedItem(foundId);
        eraseRing.position.set(foundObj.position.x, foundObj.position.y + 0.06, foundObj.position.z);
        eraseRing.visible = true;
        events.emit('hover:coord', { valid: true, eraser: true, label: `ERASE ${hoveredEraseItem ? hoveredEraseItem.type.toUpperCase() : ''}` });
      } else {
        hoveredEraseItem = null;
        eraseRing.visible = false;
        events.emit('hover:coord', { valid: false, eraser: true, label: 'HOVER PLACED PIECE TO REMOVE' });
      }
      return;
    }

    eraseRing.visible = false;
    hoveredEraseItem = null;

    if (ghostToolId !== state.buildTool) {
      rebuildGhostMesh();
    }
    syncGhostTransform();

    const terrainHits = raycaster.intersectObject(terrainMesh, false);
    if (terrainHits.length > 0) {
      const worldPt = terrainHits[0].point.clone();
      // Convert into globeGroup local space so placement stays accurate even mid-shake
      globeGroup.worldToLocal(worldPt);
      hoverWorld.copy(worldPt);
      const y = getTerrainHeight(worldPt.x, worldPt.z);
      ghostContainer.position.set(worldPt.x, y, worldPt.z);
      ghostContainer.visible = true;
      hasValidHover = true;

      const scaleVal = SCALE_STEPS[state.buildScaleIndex] || 1.0;
      const check = validatePlacement(worldPt.x, worldPt.z, state.buildTool, scaleVal);
      hoverPlacementValid = check.valid;
      placementRingMat.color.setHex(check.valid ? 0xa0ca92 : 0xef6f2e);
      events.emit('hover:coord', {
        x: worldPt.x,
        z: worldPt.z,
        valid: check.valid,
        reason: check.reason,
        eraser: false
      });
    } else {
      clearHoverState();
    }
  }

  // Click vs Drag tracking on canvas
  let pointerDownX = 0;
  let pointerDownY = 0;
  let pointerDownTime = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    pointerDownTime = performance.now();
  });

  canvas.addEventListener('pointermove', (e) => {
    updatePointerNdc(e.clientX, e.clientY);
    if (state.mode === 'build') {
      updateBuildHover();
    }
  });

  canvas.addEventListener('pointerleave', () => {
    clearHoverState();
  });

  canvas.addEventListener('pointerup', (e) => {
    if (e.button !== 0) return;
    const dx = e.clientX - pointerDownX;
    const dy = e.clientY - pointerDownY;
    const dtMs = performance.now() - pointerDownTime;
    // Ignore orbit drags
    if (Math.hypot(dx, dy) > 6 || dtMs > 450) return;

    updatePointerNdc(e.clientX, e.clientY);

    if (state.mode === 'build') {
      updateBuildHover();
      if (state.eraserMode) {
        if (hoveredEraseItem) {
          removePlacedItem(hoveredEraseItem.id, true);
        }
        return;
      }
      if (hasValidHover && hoverPlacementValid) {
        placeCurrentToolAt(hoverWorld.x, hoverWorld.z);
      } else if (hasValidHover && !hoverPlacementValid) {
        events.emit('build:blocked', { x: hoverWorld.x, z: hoverWorld.z });
      }
      return;
    }

    // Inspect Mode: raycast hero buildings, placed pieces, and patrolling droids
    raycaster.setFromCamera(pointerNdc, camera);
    const pickTargets = [heroGroupRoot, placedGroupRoot, droidsRoot];
    const hits = raycaster.intersectObjects(pickTargets, true);
    if (hits.length === 0) {
      selectStructure(null);
      return;
    }

    const root = findEntityRoot(hits[0].object);
    if (!root) {
      selectStructure(null);
      return;
    }

    if (root.userData.entityType === 'droid') {
      const droid = activeDroids.find((d) => d.group === root);
      if (droid) {
        droid.hopTimer = 0.62;
        droid.spinTimer = 0.72;
        spawnSparkles(droid.group.position.x, droid.group.position.y + 0.65, droid.group.position.z, 0xef6f2e, 14, 1.1);
        events.emit('droid:clicked', { id: droid.id, duty: droid.duty });
      }
      return;
    }

    if (root.userData.entityType === 'hero') {
      selectStructure(root.userData.id);
      return;
    }

    if (root.userData.entityType === 'placed') {
      const item = getPlacedItem(root.userData.id);
      if (item) {
        selectStructure(item.id);
      }
    }
  });

  // --------------------------------------------------------------------------
  // Spring-Damper Globe Shake + Camera Lerp State
  // --------------------------------------------------------------------------
  const shakeSpring = {
    tiltX: 0,
    tiltZ: 0,
    velX: 0,
    velZ: 0,
    bounceY: 0,
    velY: 0,
    vortexEnergy: 0
  };

  let cameraAnim = null; // { startPos, endPos, startTarget, endTarget, t, duration }

  controls.addEventListener('start', () => {
    cameraAnim = null;
  });

  function animateCameraTo(pos, target, duration = 0.85) {
    cameraAnim = {
      startPos: camera.position.clone(),
      endPos: pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: target.clone(),
      t: 0,
      duration
    };
  }

  // --------------------------------------------------------------------------
  // Public Controller Actions
  // --------------------------------------------------------------------------
  function triggerShake() {
    shakeSpring.velX += (Math.random() > 0.5 ? 1 : -1) * 1.65;
    shakeSpring.velZ += (Math.random() > 0.5 ? 1 : -1) * 1.95;
    shakeSpring.velY += 1.35;
    shakeSpring.vortexEnergy = 1.0;

    // Kick all 1,280 snowflakes into an immediate upward swirling 3D burst
    for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
      const x = snowPositions[i * 3];
      const z = snowPositions[i * 3 + 2];
      const r = Math.hypot(x, z) + 0.35;
      const swirl = 2.6 + Math.random() * 2.2;
      snowVel[i * 3] += (-z / r) * swirl + (Math.random() - 0.5) * 1.4;
      snowVel[i * 3 + 1] += 2.2 + Math.random() * 2.8;
      snowVel[i * 3 + 2] += (x / r) * swirl + (Math.random() - 0.5) * 1.4;
    }

    state.stats.totalShakes += 1;
    checkMilestones();
    saveState();
    events.emit('globe:shake', { totalShakes: state.stats.totalShakes });
  }

  function placeCurrentToolAt(x, z) {
    const scaleVal = SCALE_STEPS[state.buildScaleIndex] || 1.0;
    const item = createPlacedItem({
      type: state.buildTool,
      x,
      z,
      rotY: state.buildRotation,
      scale: scaleVal,
      accent: 'factory',
      lightsOn: true
    });
    state.placedItems.push(item);
    state.undoStack.push({ kind: 'add', item: { ...item } });
    if (state.undoStack.length > 40) state.undoStack.shift();

    mountPlacedItem(item, true);
    recomputeStats();
    const y = getTerrainHeight(x, z);
    spawnSparkles(x, y + 0.4, z, 0xa0ca92, 16, 1.15);

    checkMilestones();
    saveState();
    events.emit('piece:placed', { item });
  }

  function removePlacedItem(itemId, pushUndo = true) {
    const idx = state.placedItems.findIndex((p) => p.id === itemId);
    if (idx === -1) return false;
    const [removed] = state.placedItems.splice(idx, 1);
    if (pushUndo) {
      state.undoStack.push({ kind: 'remove', item: { ...removed } });
      if (state.undoStack.length > 40) state.undoStack.shift();
    }
    const y = getTerrainHeight(removed.x, removed.z);
    spawnSparkles(removed.x, y + 0.4, removed.z, 0xef6f2e, 14, 1.1);
    unmountPlacedItem(itemId);
    if (state.selectedId === itemId) {
      state.selectedId = null;
      events.emit('selection:change', { id: null });
    }
    recomputeStats();
    saveState();
    events.emit('piece:removed', { item: removed });
    return true;
  }

  function undoLastAction() {
    const action = state.undoStack.pop();
    if (!action) return false;

    if (action.kind === 'add') {
      removePlacedItem(action.item.id, false);
    } else if (action.kind === 'remove') {
      const restored = createPlacedItem(action.item);
      state.placedItems.push(restored);
      mountPlacedItem(restored, true);
      recomputeStats();
      saveState();
      events.emit('piece:placed', { item: restored, restored: true });
    } else if (action.kind === 'preset') {
      state.placedItems = action.prevItems.map((p) => createPlacedItem(p));
      syncAllPlacedItems(true);
      saveState();
      events.emit('preset:loaded', { preset: state.activePreset, undone: true });
    }
    events.emit('undo:changed', {});
    return true;
  }

  function loadPreset(presetKey) {
    const preset = PRESETS[presetKey];
    if (!preset) return;
    const prevSnapshot = state.placedItems.map((p) => ({ ...p }));
    state.undoStack.push({ kind: 'preset', prevItems: prevSnapshot });
    if (state.undoStack.length > 40) state.undoStack.shift();

    state.activePreset = presetKey;
    state.placedItems = preset.items.map((spec) => createPlacedItem({ ...spec, fromPreset: true }));
    if (state.selectedId && !getHeroBuilding(state.selectedId)) {
      state.selectedId = null;
      events.emit('selection:change', { id: null });
    }
    syncAllPlacedItems(true);
    checkMilestones();
    saveState();
    events.emit('preset:loaded', { preset: presetKey, label: preset.label, count: state.placedItems.length });
  }

  function selectStructure(id) {
    state.selectedId = id || null;
    if (state.selectedId) {
      checkMilestones();
    }
    events.emit('selection:change', { id: state.selectedId });
  }

  function focusOnBuilding(id) {
    const hero = getHeroBuilding(id);
    const placed = !hero ? getPlacedItem(id) : null;
    const targetObj = hero || placed;
    if (!targetObj) return;

    const ty = getTerrainHeight(targetObj.x, targetObj.z);
    const target = new THREE.Vector3(targetObj.x, ty + 1.15, targetObj.z);

    // Offset camera cleanly outward along radial vector + slight lift
    const radial = new THREE.Vector3(targetObj.x, 0, targetObj.z);
    if (radial.lengthSq() < 0.25) {
      radial.set(0, 0, 1);
    } else {
      radial.normalize();
    }
    // For rear buildings (z < 0), bias camera slightly forward-outward so view stays super clear
    if (targetObj.z < -1.2) {
      radial.set(targetObj.x * 0.25, 0, 1).normalize();
    }
    const camPos = target
      .clone()
      .addScaledVector(radial, 7.2)
      .add(new THREE.Vector3(0, 3.2, 0));

    state.autoOrbit = false;
    controls.autoRotate = false;
    animateCameraTo(camPos, target, 0.9);
    selectStructure(targetObj.id);
    events.emit('camera:change', { preset: 'focus', targetId: targetObj.id });
  }

  function setCameraPreset(presetKey) {
    const preset = CAMERA_PRESETS[presetKey];
    if (!preset) return;
    state.cameraPreset = presetKey;
    animateCameraTo(preset.pos, preset.target, 0.85);
    events.emit('camera:change', { preset: presetKey });
  }

  function setAutoOrbit(enabled) {
    state.autoOrbit = Boolean(enabled);
    controls.autoRotate = state.autoOrbit;
    events.emit('camera:orbit', { enabled: state.autoOrbit });
  }

  function setLightingMood(moodKey) {
    if (!LIGHTING_PRESETS[moodKey]) return;
    state.lighting = moodKey;
    saveState();
    events.emit('lighting:change', { lighting: moodKey });
  }

  function setSnowfallMode(modeKey) {
    if (modeKey !== 'flurry' && modeKey !== 'heavy' && modeKey !== 'calm') return;
    state.snowfall = modeKey;
    saveState();
    events.emit('snowfall:change', { snowfall: modeKey });
  }

  function setGlassVisible(visible) {
    state.glassVisible = Boolean(visible);
    if (glassDomeMesh) {
      glassDomeMesh.visible = state.glassVisible;
    }
    saveState();
    events.emit('glass:change', { visible: state.glassVisible });
  }

  function setBlueprintMode(enabled) {
    state.blueprint = Boolean(enabled);
    cadOverlay.group.visible = state.blueprint;
    terrainWireMesh.visible = state.blueprint;

    if (typeof setStructureBlueprint === 'function') {
      for (const group of heroMeshes.values()) {
        setStructureBlueprint(group, state.blueprint);
      }
      for (const entry of placedMeshes.values()) {
        setStructureBlueprint(entry.group, state.blueprint);
      }
      for (const droid of activeDroids) {
        setStructureBlueprint(droid.group, state.blueprint);
      }
    }
    checkMilestones();
    events.emit('blueprint:change', { enabled: state.blueprint });
  }

  function getEntityAndGroup(id) {
    const hero = getHeroBuilding(id);
    if (hero) {
      return { data: hero, group: heroMeshes.get(id) || null, isHero: true };
    }
    const placed = getPlacedItem(id);
    if (placed) {
      const entry = placedMeshes.get(id);
      return { data: placed, group: entry ? entry.group : null, isHero: false };
    }
    return { data: null, group: null, isHero: false };
  }

  function performStructureAction(id, action, value) {
    const { data, group, isHero } = getEntityAndGroup(id);
    if (!data || !group) return false;

    const y = getTerrainHeight(data.x, data.z);
    if (action === 'lights') {
      data.lightsOn = value !== undefined ? Boolean(value) : !data.lightsOn;
      if (typeof setStructureLights === 'function') setStructureLights(group, data.lightsOn);
      recomputeStats();
      saveState();
      events.emit('structure:action', { id, action: 'lights', lightsOn: data.lightsOn, name: isHero ? data.name : data.type });
      return true;
    }

    if (action === 'stoke') {
      data.smokeBoostTimer = 5.5;
      data.ovenTemp = Math.min(440, (data.ovenTemp || 345) + 18);
      if (!data.lightsOn) {
        data.lightsOn = true;
        if (typeof setStructureLights === 'function') setStructureLights(group, true);
      }
      spawnSparkles(data.x, y + 2.1, data.z, 0xef6f2e, 16, 1.1);
      recomputeStats();
      saveState();
      events.emit('structure:action', { id, action: 'stoke', ovenTemp: data.ovenTemp, name: isHero ? data.name : data.type });
      return true;
    }

    if (action === 'icing') {
      data.icingBoostTimer = 4.2;
      data.icingHealth = 100;
      spawnSparkles(data.x, y + 1.9, data.z, 0xfafafa, 22, 1.45);
      spawnSparkles(data.x, y + 2.1, data.z, 0xa0ca92, 10, 1.25);
      saveState();
      events.emit('structure:action', { id, action: 'icing', icingHealth: 100, name: isHero ? data.name : data.type });
      return true;
    }

    if (action === 'accent' && typeof value === 'string') {
      data.accent = value;
      if (typeof setStructureAccent === 'function') setStructureAccent(group, value);
      spawnSparkles(data.x, y + 1.4, data.z, 0xef6f2e, 12, 1.1);
      saveState();
      events.emit('structure:action', { id, action: 'accent', accent: value, name: isHero ? data.name : data.type });
      return true;
    }

    return false;
  }

  function setAllLightsOn() {
    for (const b of state.buildings) {
      b.lightsOn = true;
      const g = heroMeshes.get(b.id);
      if (g && typeof setStructureLights === 'function') setStructureLights(g, true);
    }
    for (const p of state.placedItems) {
      p.lightsOn = true;
      const e = placedMeshes.get(p.id);
      if (e && typeof setStructureLights === 'function') setStructureLights(e.group, true);
    }
    recomputeStats();
    saveState();
    events.emit('village:all-lights', {});
  }

  function refreshAllIcing() {
    for (const b of state.buildings) {
      b.icingHealth = 100;
      b.icingBoostTimer = 3.8;
      const y = getTerrainHeight(b.x, b.z);
      spawnSparkles(b.x, y + 1.85, b.z, 0xfafafa, 12, 1.3);
    }
    for (const p of state.placedItems) {
      p.icingHealth = 100;
      p.icingBoostTimer = 3.0;
    }
    saveState();
    events.emit('village:refresh-icing', {});
  }

  function triggerDroidParade() {
    for (let i = 0; i < activeDroids.length; i++) {
      const d = activeDroids[i];
      d.paradeDelay = i * 0.14;
      d.hopTimer = 0.7;
      d.spinTimer = 0.85;
      spawnSparkles(d.group.position.x, d.group.position.y + 0.65, d.group.position.z, 0xa0ca92, 14, 1.15);
    }
    events.emit('droid:parade', { count: activeDroids.length });
  }

  function revealCrownRewards() {
    if (!crownRewards) return;
    if (crownRewards.starCrownGroup) {
      crownRewards.starCrownGroup.visible = true;
      const pos = crownRewards.starCrownGroup.position;
      spawnSparkles(pos.x, pos.y + 0.3, pos.z, 0xffd166, 32, 1.9);
      spawnSparkles(pos.x, pos.y + 0.2, pos.z, 0xa0ca92, 18, 1.6);
    }
    if (crownRewards.sleighGroup) {
      crownRewards.sleighGroup.visible = true;
    }
  }

  function takeSnapshot() {
    renderer.render(scene, camera);
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      link.download = `factory-gingerbread-globe-${stamp}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      events.emit('globe:snapshot', { filename: link.download });
      return true;
    } catch (_err) {
      return false;
    }
  }

  function resize() {
    const w = Math.max(280, stageEl.clientWidth || 960);
    const h = Math.max(240, stageEl.clientHeight || 540);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null;
  if (resizeObserver) resizeObserver.observe(stageEl);
  window.addEventListener('resize', resize);

  // Sync crown unlock automatically
  events.on('crown:unlocked', () => {
    revealCrownRewards();
  });

  // --------------------------------------------------------------------------
  // Animation Loop
  // --------------------------------------------------------------------------
  let lastTime = performance.now();
  let smokeEmitClock = 0;
  let auroraAlpha = initialMood.auroraOpacity;
  const tmpVecA = new THREE.Vector3();
  const tmpVecB = new THREE.Vector3();
  let rafId = 0;

  function tick(nowMs) {
    rafId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTime) / 1000));
    lastTime = nowMs;
    const elapsed = nowMs * 0.001;

    // 1. Smoothly lerp lighting mood
    const mood = LIGHTING_PRESETS[state.lighting] || LIGHTING_PRESETS.midnight;
    const lerpRate = Math.min(1, dt * 3.5);
    scene.background.lerp(mood.bg, lerpRate);
    scene.fog.color.copy(scene.background);
    scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, mood.fogDensity, lerpRate);
    hemiLight.color.lerp(mood.hemiSky, lerpRate);
    hemiLight.groundColor.lerp(mood.hemiGround, lerpRate);
    hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, mood.hemiIntensity, lerpRate);
    moonLight.color.lerp(mood.moonColor, lerpRate);
    moonLight.intensity = THREE.MathUtils.lerp(moonLight.intensity, mood.moonIntensity, lerpRate);
    moonLight.position.lerp(mood.moonPos, lerpRate * 0.7);
    rimLight.color.lerp(mood.rimColor, lerpRate);
    rimLight.intensity = THREE.MathUtils.lerp(rimLight.intensity, mood.rimIntensity, lerpRate);
    frontWarmLight.color.lerp(mood.frontWarmColor, lerpRate);
    frontWarmLight.intensity = THREE.MathUtils.lerp(frontWarmLight.intensity, mood.frontWarmIntensity, lerpRate);
    hearthFillLight.color.lerp(mood.hearthColor, lerpRate);
    hearthFillLight.intensity = THREE.MathUtils.lerp(
      hearthFillLight.intensity,
      mood.hearthIntensity * (0.94 + 0.06 * Math.sin(elapsed * 5.2)),
      lerpRate
    );
    renderer.toneMappingExposure = THREE.MathUtils.lerp(renderer.toneMappingExposure, mood.exposure, lerpRate);
    auroraAlpha = THREE.MathUtils.lerp(auroraAlpha, mood.auroraOpacity, lerpRate);
    auroraSystem.update(elapsed, auroraAlpha);

    // 2. Smooth camera preset transitions
    if (cameraAnim) {
      cameraAnim.t += dt / cameraAnim.duration;
      const p = Math.min(1, cameraAnim.t);
      const ease = 1 - Math.pow(1 - p, 3);
      camera.position.lerpVectors(cameraAnim.startPos, cameraAnim.endPos, ease);
      controls.target.lerpVectors(cameraAnim.startTarget, cameraAnim.endTarget, ease);
      if (p >= 1) cameraAnim = null;
    }
    controls.update();

    // 3. Spring-damper Snow Globe shake physics
    const k = 42.0;
    const damp = 5.4;
    shakeSpring.velX += (-k * shakeSpring.tiltX - damp * shakeSpring.velX) * dt;
    shakeSpring.velZ += (-k * shakeSpring.tiltZ - damp * shakeSpring.velZ) * dt;
    shakeSpring.velY += (-55.0 * shakeSpring.bounceY - 6.8 * shakeSpring.velY) * dt;
    shakeSpring.tiltX += shakeSpring.velX * dt;
    shakeSpring.tiltZ += shakeSpring.velZ * dt;
    shakeSpring.bounceY += shakeSpring.velY * dt;
    shakeSpring.vortexEnergy = Math.max(0, shakeSpring.vortexEnergy - dt * 0.24);

    globeGroup.rotation.x = THREE.MathUtils.clamp(shakeSpring.tiltX * 0.14, -0.22, 0.22);
    globeGroup.rotation.z = THREE.MathUtils.clamp(shakeSpring.tiltZ * 0.14, -0.22, 0.22);
    globeGroup.position.y = Math.max(-0.08, shakeSpring.bounceY * 0.18);

    // 4. Pedestal LED ring update
    if (typeof updatePedestal === 'function') {
      updatePedestal(elapsed, state.lighting);
    }

    // 5. Hero buildings rotating parts, timers, & chimney smoke
    smokeEmitClock += dt;
    const emitNow = smokeEmitClock >= 0.22;
    if (emitNow) smokeEmitClock = 0;

    for (const b of state.buildings) {
      if (b.smokeBoostTimer > 0) b.smokeBoostTimer = Math.max(0, b.smokeBoostTimer - dt);
      if (b.icingBoostTimer > 0) b.icingBoostTimer = Math.max(0, b.icingBoostTimer - dt);

      const group = heroMeshes.get(b.id);
      if (!group) continue;

      // Animate gears, windmill sails, observatory dome/beacon
      const rotParts = group.userData && group.userData.rotatingParts;
      if (Array.isArray(rotParts)) {
        const windBoost = 1 + shakeSpring.vortexEnergy * 2.4 + (state.snowfall === 'heavy' ? 0.65 : 0);
        for (const part of rotParts) {
          if (part && part.mesh) {
            const axis = part.axis || 'z';
            part.mesh.rotation[axis] += (part.speed || 0.8) * windBoost * dt;
          }
        }
      }

      // Emit marshmallow chimney smoke puffs
      if (emitNow && (b.lightsOn || b.smokeBoostTimer > 0)) {
        const offsets = group.userData && group.userData.chimneyOffsets;
        const boosted = b.smokeBoostTimer > 0;
        if (Array.isArray(offsets) && offsets.length > 0) {
          for (const off of offsets) {
            if (boosted || Math.random() < 0.45) {
              tmpVecA.set(off.x || 0, off.y || 2.0, off.z || 0);
              tmpVecA.applyAxisAngle(new THREE.Vector3(0, 1, 0), group.rotation.y);
              spawnSmokePuff(group.position.x + tmpVecA.x, group.position.y + tmpVecA.y, group.position.z + tmpVecA.z, boosted);
            }
          }
        }
      }
    }

    // 6. Placed sandbox items pop-in elastic animation, twinkling lights, & chimney puffs
    for (const entry of placedMeshes.values()) {
      const { group, item } = entry;
      if (entry.animT < 1) {
        entry.animT = Math.min(1, entry.animT + dt / 0.36);
        const t = entry.animT;
        // Smooth elastic spring pop
        const overshoot = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.16 * (1 - t) : 1;
        const s = THREE.MathUtils.lerp(0.05, entry.targetScale, Math.min(1, t * 1.15)) * overshoot;
        group.scale.setScalar(t >= 1 ? entry.targetScale : s);
      }

      if (item.smokeBoostTimer > 0) item.smokeBoostTimer = Math.max(0, item.smokeBoostTimer - dt);
      if (item.icingBoostTimer > 0) item.icingBoostTimer = Math.max(0, item.icingBoostTimer - dt);

      // Twinkling holiday bulbs on frosted pines
      const twinkles = group.userData && group.userData.twinkleMeshes;
      if (Array.isArray(twinkles)) {
        for (let i = 0; i < twinkles.length; i++) {
          const m = twinkles[i];
          if (m && m.material && 'emissiveIntensity' in m.material) {
            m.material.emissiveIntensity = item.lightsOn ? 0.55 + 0.65 * Math.sin(elapsed * 3.2 + i * 1.4) : 0.05;
          }
        }
      }

      if (emitNow && (item.lightsOn || item.smokeBoostTimer > 0)) {
        const offsets = group.userData && group.userData.chimneyOffsets;
        const boosted = item.smokeBoostTimer > 0;
        if (Array.isArray(offsets) && offsets.length > 0 && (boosted || Math.random() < 0.35)) {
          for (const off of offsets) {
            tmpVecA.set((off.x || 0) * entry.targetScale, (off.y || 1.4) * entry.targetScale, (off.z || 0) * entry.targetScale);
            tmpVecA.applyAxisAngle(new THREE.Vector3(0, 1, 0), group.rotation.y);
            spawnSmokePuff(group.position.x + tmpVecA.x, group.position.y + tmpVecA.y, group.position.z + tmpVecA.z, boosted);
          }
        }
      }
    }

    // 7. Autonomous patrolling 3D Factory Droids
    for (const d of activeDroids) {
      if (d.animT !== undefined && d.animT < 1) {
        d.animT = Math.min(1, d.animT + dt / 0.36);
        const s = THREE.MathUtils.lerp(0.05, d.targetScale || 1.0, d.animT);
        d.group.scale.setScalar(s);
      }

      d.u = (d.u + d.speed * dt) % 1;
      const pt = d.curve.getPointAt(d.u);
      const nextPt = d.curve.getPointAt((d.u + 0.015) % 1);
      const terrainY = getTerrainHeight(pt.x, pt.z);

      let hopOffset = 0;
      if (d.paradeDelay > 0) {
        d.paradeDelay = Math.max(0, d.paradeDelay - dt);
      } else if (d.hopTimer > 0) {
        d.hopTimer = Math.max(0, d.hopTimer - dt);
        const hp = 1 - d.hopTimer / 0.7;
        hopOffset = Math.sin(Math.min(1, hp) * Math.PI) * 0.62;
      }

      d.group.position.set(pt.x, terrainY + hopOffset, pt.z);

      // Face along tangent, with optional 360 celebratory spin
      const baseAngle = Math.atan2(nextPt.x - pt.x, nextPt.z - pt.z);
      let extraSpin = 0;
      if (d.spinTimer > 0 && d.paradeDelay <= 0) {
        d.spinTimer = Math.max(0, d.spinTimer - dt);
        extraSpin = (1 - d.spinTimer / 0.85) * Math.PI * 2;
      }
      d.group.rotation.y = baseAngle + extraSpin;

      // Wheel rotation & antenna pulse
      const wheels = d.group.userData && d.group.userData.wheelMeshes;
      if (Array.isArray(wheels)) {
        for (const w of wheels) {
          if (w) w.rotation.x += dt * 4.5;
        }
      }
      const antMat = d.group.userData && d.group.userData.antennaLightMat;
      if (antMat && 'emissiveIntensity' in antMat) {
        antMat.emissiveIntensity = 0.6 + 0.6 * Math.sin(elapsed * 4.2 + d.u * 12);
      }
    }

    // 8. 1,280+ Bounded 3D Snowflakes Physics
    const fallMult = state.snowfall === 'heavy' ? 1.55 : state.snowfall === 'calm' ? 0.55 : 1.0;
    snowMat.size = state.snowfall === 'heavy' ? 0.19 : state.snowfall === 'calm' ? 0.13 : 0.16;
    snowMat.opacity = state.snowfall === 'calm' ? 0.66 : 0.9;

    const vortex = shakeSpring.vortexEnergy;
    const swirlForce = vortex * 6.5;

    for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
      const idx = i * 3;
      let x = snowPositions[idx];
      let y = snowPositions[idx + 1];
      let z = snowPositions[idx + 2];

      let vx = snowVel[idx];
      let vy = snowVel[idx + 1];
      let vz = snowVel[idx + 2];

      const ph = snowPhase[i];
      const sf = snowSpeedFactor[i];

      // Gentle ambient winter breeze + swirling shake vortex
      const breezeX = Math.sin(elapsed * 0.7 + ph + y * 0.45) * 0.32 * fallMult;
      const breezeZ = Math.cos(elapsed * 0.55 + ph * 1.3 + x * 0.35) * 0.28 * fallMult;

      if (vortex > 0.01) {
        const rXZ = Math.hypot(x, z) + 0.25;
        vx += ((-z / rXZ) * swirlForce - x * 0.45 * vortex) * dt;
        vz += ((x / rXZ) * swirlForce - z * 0.45 * vortex) * dt;
        vy += (2.4 * vortex * sf) * dt;
      }

      // Gravity + drag toward terminal snowfall velocity
      const targetVy = -0.78 * sf * fallMult;
      vx += (breezeX - vx) * Math.min(1, dt * 1.8);
      vz += (breezeZ - vz) * Math.min(1, dt * 1.8);
      vy += (targetVy - vy) * Math.min(1, dt * 1.6);

      x += vx * dt;
      y += vy * dt;
      z += vz * dt;

      // Spherical dome boundary containment
      const dyDome = y - SNOW_GLOBE.domeCenterY;
      const distSphere = Math.hypot(x, dyDome, z);
      if (distSphere > domeMaxR) {
        const inv = domeMaxR / distSphere;
        x *= inv;
        y = SNOW_GLOBE.domeCenterY + dyDome * inv;
        z *= inv;
        // Reflect velocity softly inward
        vx *= -0.35;
        vz *= -0.35;
        if (dyDome > 0 && vy > 0) vy *= -0.3;
      }

      // Floor collision -> respawn cleanly in upper hemisphere
      const groundY = getTerrainHeight(x, z) + 0.06;
      if (y < groundY) {
        if (vortex > 0.25) {
          y = groundY + 0.05;
          vy = Math.abs(vy) * 0.6 + 1.4 * vortex;
        } else {
          respawnSnowflake(i, false);
          continue;
        }
      }

      snowPositions[idx] = x;
      snowPositions[idx + 1] = y;
      snowPositions[idx + 2] = z;
      snowVel[idx] = vx;
      snowVel[idx + 1] = vy;
      snowVel[idx + 2] = vz;
    }
    snowGeo.attributes.position.needsUpdate = true;

    // 9. Update Smoke Pool
    for (let i = 0; i < smokePool.length; i++) {
      const p = smokePool[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      const prog = p.age / p.life;
      p.mesh.position.x += (p.vx + Math.sin(elapsed * 2 + i) * 0.08) * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      // Keep inside dome
      const dDist = Math.hypot(p.mesh.position.x, p.mesh.position.y - SNOW_GLOBE.domeCenterY, p.mesh.position.z);
      if (dDist > domeMaxR - 0.15) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      if (p.isEmber) {
        p.mat.opacity = (1 - prog) * p.maxOpacity;
        p.mesh.scale.setScalar(p.baseScale * (1 - prog * 0.45));
      } else {
        // Gentle fade-in over first 15%, airy fade-out to 0 while drifting & expanding
        const fadeIn = Math.min(1, prog / 0.16);
        const fadeOut = Math.pow(Math.max(0, 1 - prog), 1.35);
        p.mat.opacity = fadeIn * fadeOut * p.maxOpacity;
        p.mesh.scale.setScalar(p.baseScale + prog * 0.68);
      }
    }

    // 10. Update Sparkle Pool
    for (let i = 0; i < sparklePool.length; i++) {
      const p = sparklePool[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      const prog = p.age / p.life;
      p.vy -= 2.2 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.y += p.spin * dt;
      p.mesh.rotation.x += p.spin * 0.6 * dt;
      p.mat.opacity = 1 - prog;
      p.mesh.scale.setScalar(Math.max(0.01, (1 - prog) * 0.95));
    }

    // 11. Update Selection Ring
    if (state.selectedId) {
      const { data, group } = getEntityAndGroup(state.selectedId);
      if (data && group) {
        const radius = (data.footprintRadius || (getCatalogItem(data.type) && getCatalogItem(data.type).footprintRadius) || 0.85) * (data.scale || 1.0);
        selectionRing.position.set(group.position.x, group.position.y + 0.055, group.position.z);
        selectionRing.scale.setScalar((radius / 1.15) * (1 + 0.04 * Math.sin(elapsed * 4.5)));
        selectionRing.visible = true;
      } else {
        selectionRing.visible = false;
      }
    } else {
      selectionRing.visible = false;
    }

    // 12. Update Crown Rewards (Golden Sugar-Star Crown + Orbiting Candy Express Sleigh)
    if (crownRewards && state.crownUnlocked && typeof crownRewards.updateRewards === 'function') {
      crownRewards.updateRewards(elapsed, dt);
    }

    // 13. Subtle starfield drift
    starfield.rotation.y = elapsed * 0.006;

    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(tick);

  return {
    triggerShake,
    setCameraPreset,
    setAutoOrbit,
    setLightingMood,
    setSnowfallMode,
    setGlassVisible,
    setBlueprintMode,
    selectStructure,
    focusOnBuilding,
    performStructureAction,
    setAllLightsOn,
    refreshAllIcing,
    triggerDroidParade,
    loadPreset,
    undoLastAction,
    removePlacedItem,
    takeSnapshot,
    syncGhostTransform,
    rebuildGhostMesh,
    clearHoverState,
    resize,
    dispose() {
      cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      controls.dispose();
      renderer.dispose();
    }
  };
}
