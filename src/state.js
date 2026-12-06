const STORAGE_KEY = 'gv_factory_snowglobe_v1';

export const SNOW_GLOBE = {
  domeRadius: 9.2,
  domeCenterY: 1.4,
  terrainRadius: 8.55,
  buildableRadius: 7.75,
  pedestalTopY: 0,
  pedestalHeight: 2.35
};

export const POND_SPEC = {
  x: -1.1,
  z: 1.5,
  rx: 1.65,
  rz: 1.15,
  surfaceY: 0.085
};

export const SCALE_STEPS = [0.85, 1.0, 1.25];

export const ACCENT_PALETTES = [
  { key: 'factory', label: 'FACTORY', hex: '#ef6f2e' },
  { key: 'peppermint', label: 'PEPPERMINT', hex: '#d94848' },
  { key: 'mint', label: 'MINT', hex: '#a0ca92' },
  { key: 'chalk', label: 'CHALK', hex: '#fafafa' }
];

export function getTerrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const R = SNOW_GLOBE.terrainRadius;
  const rn = Math.min(r / R, 1);
  const edgeFalloff = Math.max(0, 1 - rn * rn);

  const baseMound = 0.28 * edgeFalloff;
  const backTerrace = 0.29 * Math.max(0, (-z + 0.9) / R) * edgeFalloff;
  const drifts =
    (0.052 * Math.sin(x * 0.62 + 0.4) * Math.cos(z * 0.58 - 0.3) +
      0.028 * Math.cos((x - z) * 0.46)) *
    edgeFalloff;

  // Frozen sugar-glass pond centered at (-1.1, 1.5)
  const pdx = (x - POND_SPEC.x) / POND_SPEC.rx;
  const pdz = (z - POND_SPEC.z) / POND_SPEC.rz;
  const pDist2 = pdx * pdx + pdz * pdz;
  let pondDip = 0;
  if (pDist2 < 1.85) {
    pondDip = -0.37 * Math.exp(-pDist2 * 2.35);
  }

  const y = baseMound + backTerrace + drifts + pondDip;
  return Math.max(-0.12, Math.min(0.55, y));
}

export function isInsidePond(x, z, margin = 0.12) {
  const dx = (x - POND_SPEC.x) / (POND_SPEC.rx + margin);
  const dz = (z - POND_SPEC.z) / (POND_SPEC.rz + margin);
  return dx * dx + dz * dz < 1;
}

export const HERO_BUILDINGS = [
  {
    id: 'hq',
    code: 'BLDG-01',
    name: 'Droid HQ · Main Bakery',
    role: 'CORE BAKERY',
    x: 0.0,
    z: -2.7,
    rotY: 0.0,
    defaultAccent: 'factory',
    footprintRadius: 1.65,
    ovenTemp: 385,
    icingHealth: 98,
    assignedDroid: 'D-01',
    description: 'Central guildhall bakery crowned with twin spires, glowing hearth hall, and dispatch roof pad.'
  },
  {
    id: 'foundry',
    code: 'BLDG-02',
    name: 'Frosting Foundry',
    role: 'ICING SYNTH',
    x: -4.2,
    z: -1.3,
    rotY: 0.45,
    defaultAccent: 'factory',
    footprintRadius: 1.45,
    ovenTemp: 365,
    icingHealth: 96,
    assignedDroid: 'D-02',
    description: 'Pressurized royal-icing refinery driven by a spinning peppermint flywheel and heated cream vat.'
  },
  {
    id: 'observatory',
    code: 'BLDG-03',
    name: 'Gumdrop Observatory',
    role: 'WEATHER ARRAY',
    x: 4.2,
    z: -1.3,
    rotY: -0.48,
    defaultAccent: 'mint',
    footprintRadius: 1.35,
    ovenTemp: 320,
    icingHealth: 95,
    assignedDroid: 'D-03',
    description: 'Candy-glass cupola tower scanning northern aurora curtains, snow density, and dome pressure.'
  },
  {
    id: 'cottage',
    code: 'BLDG-04',
    name: 'Cocoa Cottage',
    role: 'HEARTH NODE',
    x: -3.5,
    z: 2.6,
    rotY: 0.95,
    defaultAccent: 'peppermint',
    footprintRadius: 1.3,
    ovenTemp: 350,
    icingHealth: 93,
    assignedDroid: 'D-02',
    description: 'Cozy spiced-cocoa hearth cabin tucked beside the frozen sugar-glass skating pond.'
  },
  {
    id: 'gatehouse',
    code: 'BLDG-05',
    name: 'Peppermint Gatehouse',
    role: 'SOUTH ARCH',
    x: 0.2,
    z: 4.7,
    rotY: 0.0,
    defaultAccent: 'peppermint',
    footprintRadius: 1.35,
    ovenTemp: 330,
    icingHealth: 94,
    assignedDroid: 'D-01',
    description: 'Candy-cane column checkpoint framing the cobblestone lane at the southern snowbank approach.'
  },
  {
    id: 'mill',
    code: 'BLDG-06',
    name: 'Sugar-Pine Mill',
    role: 'WIND TURBINE',
    x: 3.9,
    z: 2.4,
    rotY: -0.85,
    defaultAccent: 'chalk',
    footprintRadius: 1.35,
    ovenTemp: 340,
    icingHealth: 92,
    assignedDroid: 'D-03',
    description: 'Wafer-lattice gingerbread windmill milling powdered snow-sugar from passing globe gusts.'
  }
];

export const CATALOG = [
  // Houses
  {
    id: 'ginger-cottage',
    code: 'H-01',
    category: 'houses',
    name: 'Ginger Cottage',
    shortName: 'COTTAGE',
    footprintRadius: 0.9,
    inspectable: true,
    hasLights: true,
    hasChimney: true,
    description: 'Cozy pitched gingerbread house with glowing hearth windows, piped icing eaves, and brick chimney.'
  },
  {
    id: 'cookie-tower',
    code: 'H-02',
    category: 'houses',
    name: 'Cookie Tower',
    shortName: 'TOWER',
    footprintRadius: 0.78,
    inspectable: true,
    hasLights: true,
    hasChimney: false,
    description: 'Tall frosted biscuit turret topped with a gumdrop finial and warm vertical window slits.'
  },
  {
    id: 'candy-chalet',
    code: 'H-03',
    category: 'houses',
    name: 'Candy Chalet',
    shortName: 'CHALET',
    footprintRadius: 0.95,
    inspectable: true,
    hasLights: true,
    hasChimney: true,
    description: 'Steep alpine A-frame gingerbread chalet supported by striped candy-cane porch columns.'
  },
  {
    id: 'bakehouse-stall',
    code: 'H-04',
    category: 'houses',
    name: 'Cocoa Stall',
    shortName: 'STALL',
    footprintRadius: 0.75,
    inspectable: true,
    hasLights: true,
    hasChimney: false,
    description: 'Festive striped candy awning market stall with warm counter glow and steaming cocoa mug.'
  },

  // Candy & Trees
  {
    id: 'frosted-pine',
    code: 'C-01',
    category: 'candy',
    name: 'Frosted Pine',
    shortName: 'PINE',
    footprintRadius: 0.62,
    inspectable: false,
    hasLights: true,
    hasChimney: false,
    description: 'Tiered snow-dusted evergreen strung with twinkling orange, mint, and chalk bulbs.'
  },
  {
    id: 'candy-cane',
    code: 'C-02',
    category: 'candy',
    name: 'Candy Cane',
    shortName: 'CANE',
    footprintRadius: 0.42,
    inspectable: false,
    hasLights: false,
    hasChimney: false,
    description: 'Tall glossy red-and-white spiral peppermint cane planted upright in fresh snow.'
  },
  {
    id: 'peppermint-swirl',
    code: 'C-03',
    category: 'candy',
    name: 'Peppermint Swirl',
    shortName: 'SWIRL',
    footprintRadius: 0.48,
    inspectable: false,
    hasLights: false,
    hasChimney: false,
    description: 'Oversized swirled peppermint lollipop standing proudly on a frosted sugar stick.'
  },
  {
    id: 'gumdrop-cluster',
    code: 'C-04',
    category: 'candy',
    name: 'Gumdrop Cluster',
    shortName: 'GUMDROPS',
    footprintRadius: 0.55,
    inspectable: false,
    hasLights: false,
    hasChimney: false,
    description: 'Trio of jewel-faceted translucent sugar gumdrops dusted in powdered snow crystals.'
  },

  // Lights & Life
  {
    id: 'peppermint-lamp',
    code: 'L-01',
    category: 'life',
    name: 'Peppermint Lamp',
    shortName: 'LAMP',
    footprintRadius: 0.42,
    inspectable: true,
    hasLights: true,
    hasChimney: false,
    description: 'Striped candy streetlamp casting a warm Signal Orange lantern pool onto the snow.'
  },
  {
    id: 'droid-snowman',
    code: 'L-02',
    category: 'life',
    name: 'Droid Snowman',
    shortName: 'SNOWMAN',
    footprintRadius: 0.55,
    inspectable: false,
    hasLights: true,
    hasChimney: false,
    description: 'Three-tier village snowman fitted with a matte-black Factory visor and glowing orange eyes.'
  },
  {
    id: 'factory-droid',
    code: 'L-03',
    category: 'life',
    name: 'Factory Droid',
    shortName: 'DROID',
    footprintRadius: 0.52,
    inspectable: false,
    hasLights: true,
    hasChimney: false,
    description: 'Deploys a new autonomous 3D Factory Droid patrolling the cobblestone lane.'
  },
  {
    id: 'sugar-firepit',
    code: 'L-04',
    category: 'life',
    name: 'Marshmallow Brazier',
    shortName: 'BRAZIER',
    footprintRadius: 0.72,
    inspectable: true,
    hasLights: true,
    hasChimney: true,
    description: 'Frosted gingerbread bench beside a warm crackling sugar-ember firepit.'
  }
];

export const MILESTONES = [
  {
    id: 'shakeGlobe',
    code: 'MS-01',
    title: 'Shake the Snow Globe',
    description: 'Press [SPACE] or click Shake Globe to trigger a 3D snowfall vortex.'
  },
  {
    id: 'lightLane',
    code: 'MS-02',
    title: 'Light the Village Lane',
    description: 'Place 2 Peppermint Lamps or Marshmallow Braziers in the globe.'
  },
  {
    id: 'sugarForest',
    code: 'MS-03',
    title: 'Plant a Sugar Grove',
    description: 'Place 3 Frosted Pines or Candy decorations on the snow.'
  },
  {
    id: 'expandVillage',
    code: 'MS-04',
    title: 'Expand the Bakery Outpost',
    description: 'Build 2 new Gingerbread Houses from the Houses tab.'
  },
  {
    id: 'deployDroid',
    code: 'MS-05',
    title: 'Deploy Winter Crew',
    description: 'Place a Factory Droid or Droid Snowman into the village.'
  },
  {
    id: 'blueprintInspect',
    code: 'MS-06',
    title: 'Blueprint CAD Inspection',
    description: 'Enable CAD Wireframe [G] and inspect any village building.'
  }
];

export const PRESETS = {
  classic: {
    id: 'classic',
    label: 'Classic Outpost',
    items: [
      { type: 'frosted-pine', x: -6.35, z: 0.85, rotY: 0.5, scale: 1.15, accent: 'mint' },
      { type: 'frosted-pine', x: -5.65, z: -3.55, rotY: 1.1, scale: 1.2, accent: 'factory' },
      { type: 'frosted-pine', x: 6.35, z: 0.75, rotY: 2.0, scale: 1.15, accent: 'mint' },
      { type: 'frosted-pine', x: 5.65, z: -3.45, rotY: 0.8, scale: 1.2, accent: 'chalk' },
      { type: 'peppermint-lamp', x: -1.35, z: 5.25, rotY: 0.25, scale: 1.0, accent: 'factory' },
      { type: 'peppermint-lamp', x: 1.75, z: 5.2, rotY: -0.25, scale: 1.0, accent: 'factory' },
      { type: 'candy-cane', x: -2.55, z: 5.65, rotY: 0.5, scale: 1.0, accent: 'peppermint' },
      { type: 'candy-cane', x: 2.85, z: 5.55, rotY: -0.55, scale: 1.0, accent: 'peppermint' },
      { type: 'gumdrop-cluster', x: 1.95, z: 1.85, rotY: 0.3, scale: 1.05, accent: 'mint' },
      { type: 'droid-snowman', x: -2.35, z: 3.85, rotY: 0.55, scale: 1.0, accent: 'factory' }
    ]
  },
  'candy-forest': {
    id: 'candy-forest',
    label: 'Candy Forest',
    items: [
      { type: 'frosted-pine', x: -5.6, z: -3.3, rotY: 0.3, scale: 1.25, accent: 'mint' },
      { type: 'frosted-pine', x: -2.2, z: -5.4, rotY: 1.0, scale: 1.1, accent: 'factory' },
      { type: 'frosted-pine', x: 2.3, z: -5.3, rotY: 2.1, scale: 1.2, accent: 'chalk' },
      { type: 'frosted-pine', x: 5.7, z: -3.0, rotY: 0.8, scale: 1.15, accent: 'mint' },
      { type: 'frosted-pine', x: -5.8, z: 0.9, rotY: 1.6, scale: 1.0, accent: 'peppermint' },
      { type: 'frosted-pine', x: 5.8, z: 0.8, rotY: 2.4, scale: 1.0, accent: 'mint' },
      { type: 'candy-cane', x: -1.4, z: 5.2, rotY: 0.4, scale: 1.0, accent: 'peppermint' },
      { type: 'candy-cane', x: 1.8, z: 5.1, rotY: -0.5, scale: 1.0, accent: 'peppermint' },
      { type: 'peppermint-swirl', x: -3.1, z: -4.2, rotY: 0.5, scale: 1.0, accent: 'peppermint' },
      { type: 'peppermint-swirl', x: 3.2, z: -4.1, rotY: -0.3, scale: 1.0, accent: 'factory' },
      { type: 'gumdrop-cluster', x: 1.4, z: 2.5, rotY: 0.2, scale: 1.15, accent: 'mint' },
      { type: 'gumdrop-cluster', x: -2.8, z: 0.3, rotY: 1.3, scale: 1.0, accent: 'factory' },
      { type: 'peppermint-lamp', x: -0.6, z: 3.3, rotY: 0.0, scale: 1.0, accent: 'factory' },
      { type: 'peppermint-lamp', x: 1.9, z: 0.8, rotY: -0.4, scale: 1.0, accent: 'factory' },
      { type: 'droid-snowman', x: -2.5, z: 4.4, rotY: 0.6, scale: 1.0, accent: 'factory' }
    ]
  },
  'winter-market': {
    id: 'winter-market',
    label: 'Winter Market',
    items: [
      { type: 'bakehouse-stall', x: -2.3, z: 0.1, rotY: 0.55, scale: 1.0, accent: 'peppermint' },
      { type: 'bakehouse-stall', x: 2.35, z: 0.45, rotY: -0.65, scale: 1.0, accent: 'factory' },
      { type: 'ginger-cottage', x: -5.4, z: 1.1, rotY: 1.1, scale: 0.95, accent: 'factory' },
      { type: 'candy-chalet', x: 5.5, z: 0.6, rotY: -1.15, scale: 0.95, accent: 'peppermint' },
      { type: 'cookie-tower', x: 2.2, z: -4.6, rotY: -0.2, scale: 1.0, accent: 'mint' },
      { type: 'sugar-firepit', x: 1.65, z: 2.85, rotY: -0.4, scale: 1.0, accent: 'factory' },
      { type: 'peppermint-lamp', x: -0.8, z: 3.3, rotY: 0.2, scale: 1.0, accent: 'factory' },
      { type: 'peppermint-lamp', x: 1.25, z: -0.65, rotY: -0.3, scale: 1.0, accent: 'factory' },
      { type: 'frosted-pine', x: -5.5, z: -3.2, rotY: 0.5, scale: 1.15, accent: 'mint' },
      { type: 'frosted-pine', x: 5.5, z: -3.1, rotY: 1.4, scale: 1.1, accent: 'chalk' },
      { type: 'droid-snowman', x: -1.7, z: 5.1, rotY: 0.4, scale: 1.0, accent: 'factory' },
      { type: 'factory-droid', x: 2.9, z: 4.1, rotY: 0, scale: 1.0, accent: 'factory' }
    ]
  },
  blank: {
    id: 'blank',
    label: 'Clear Sandbox',
    items: []
  }
};

function createInitialBuildings() {
  return HERO_BUILDINGS.map((def) => ({
    ...def,
    accent: def.defaultAccent,
    lightsOn: true,
    smokeBoostTimer: 0,
    icingBoostTimer: 0
  }));
}

let itemCounter = 1;
export function nextPlacedItemId() {
  itemCounter += 1;
  return `placed-${Date.now().toString(36)}-${itemCounter}`;
}

export function createPlacedItem(spec) {
  const cat = getCatalogItem(spec.type);
  return {
    id: spec.id || nextPlacedItemId(),
    type: spec.type,
    x: Number(spec.x) || 0,
    z: Number(spec.z) || 0,
    rotY: Number(spec.rotY) || 0,
    scale: Number(spec.scale) || 1.0,
    accent: spec.accent || 'factory',
    lightsOn: spec.lightsOn !== undefined ? Boolean(spec.lightsOn) : true,
    ovenTemp: spec.ovenTemp || (cat && cat.category === 'houses' ? 345 : 310),
    icingHealth: spec.icingHealth || 95,
    fromPreset: Boolean(spec.fromPreset),
    smokeBoostTimer: 0,
    icingBoostTimer: 0
  };
}

export function getCatalogItem(type) {
  return CATALOG.find((c) => c.id === type) || null;
}

export function getHeroBuilding(id) {
  return state.buildings.find((b) => b.id === id) || null;
}

export function getPlacedItem(id) {
  return state.placedItems.find((p) => p.id === id) || null;
}

export const state = {
  mode: 'inspect',
  selectedId: null,
  buildCategory: 'houses',
  buildTool: 'ginger-cottage',
  buildRotation: 0,
  buildScaleIndex: 1,
  eraserMode: false,
  lighting: 'midnight',
  snowfall: 'flurry',
  blueprint: false,
  glassVisible: true,
  autoOrbit: false,
  audioEnabled: false,
  cameraPreset: 'overview',
  activePreset: 'classic',
  buildings: createInitialBuildings(),
  placedItems: PRESETS.classic.items.map((item) => createPlacedItem({ ...item, fromPreset: true })),
  undoStack: [],
  milestones: {
    shakeGlobe: false,
    lightLane: false,
    sugarForest: false,
    expandVillage: false,
    deployDroid: false,
    blueprintInspect: false
  },
  crownUnlocked: false,
  stats: {
    totalShakes: 0,
    lightsCount: HERO_BUILDINGS.length + 1,
    activeDroids: 3,
    snowflakeCount: 1280
  }
};

// Event bus
const listeners = new Map();

export const events = {
  on(name, fn) {
    if (typeof fn !== 'function') return () => {};
    if (!listeners.has(name)) {
      listeners.set(name, new Set());
    }
    listeners.get(name).add(fn);
    return () => {
      const set = listeners.get(name);
      if (set) set.delete(fn);
    };
  },
  off(name, fn) {
    const set = listeners.get(name);
    if (set) set.delete(fn);
  },
  emit(name, payload = {}) {
    const set = listeners.get(name);
    if (!set || set.size === 0) return;
    for (const fn of Array.from(set)) {
      try {
        fn(payload);
      } catch (err) {
        if (typeof console !== 'undefined' && console.error) {
          console.error(`[state.events] error in "${name}" listener:`, err);
        }
      }
    }
  }
};

export function recomputeStats() {
  let lights = 0;
  for (const b of state.buildings) {
    if (b.lightsOn) lights += 1;
  }
  let extraDroids = 0;
  for (const p of state.placedItems) {
    const cat = getCatalogItem(p.type);
    if (cat && cat.hasLights && p.lightsOn) lights += 1;
    if (p.type === 'factory-droid') extraDroids += 1;
  }
  state.stats.lightsCount = lights;
  state.stats.activeDroids = 3 + extraDroids;
}

export function getCompletedMilestoneCount() {
  let count = 0;
  for (const m of MILESTONES) {
    if (state.milestones[m.id]) count += 1;
  }
  return count;
}

export function checkMilestones() {
  const newlyEarned = [];

  const mark = (id) => {
    if (!state.milestones[id]) {
      state.milestones[id] = true;
      const meta = MILESTONES.find((m) => m.id === id);
      newlyEarned.push(meta || { id, title: id });
    }
  };

  if (state.stats.totalShakes >= 1) {
    mark('shakeGlobe');
  }

  let lampOrBrazier = 0;
  let candyOrPine = 0;
  let houses = 0;
  let droidsOrSnowmen = 0;

  for (const p of state.placedItems) {
    if (p.fromPreset) continue;
    if (p.type === 'peppermint-lamp' || p.type === 'sugar-firepit') {
      lampOrBrazier += 1;
    }
    const cat = getCatalogItem(p.type);
    if (cat && cat.category === 'candy') {
      candyOrPine += 1;
    }
    if (cat && cat.category === 'houses') {
      houses += 1;
    }
    if (p.type === 'factory-droid' || p.type === 'droid-snowman') {
      droidsOrSnowmen += 1;
    }
  }

  if (lampOrBrazier >= 2) mark('lightLane');
  if (candyOrPine >= 3) mark('sugarForest');
  if (houses >= 2) mark('expandVillage');
  if (droidsOrSnowmen >= 1) mark('deployDroid');
  if (state.blueprint && state.selectedId) mark('blueprintInspect');

  for (const m of newlyEarned) {
    events.emit('milestone:earned', { milestone: m });
  }

  const allDone = getCompletedMilestoneCount() === MILESTONES.length;
  let crownJustUnlocked = false;
  if (allDone && !state.crownUnlocked) {
    state.crownUnlocked = true;
    crownJustUnlocked = true;
    events.emit('crown:unlocked', {});
  }

  if (newlyEarned.length > 0 || crownJustUnlocked) {
    saveState();
  }

  return { newlyEarned, crownJustUnlocked };
}

export function saveState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const payload = {
      v: 1,
      lighting: state.lighting,
      snowfall: state.snowfall,
      glassVisible: state.glassVisible,
      activePreset: state.activePreset,
      buildings: state.buildings.map((b) => ({
        id: b.id,
        accent: b.accent,
        lightsOn: b.lightsOn,
        ovenTemp: b.ovenTemp,
        icingHealth: b.icingHealth
      })),
      placedItems: state.placedItems.slice(0, 140).map((p) => ({
        id: p.id,
        type: p.type,
        x: Math.round(p.x * 1000) / 1000,
        z: Math.round(p.z * 1000) / 1000,
        rotY: Math.round(p.rotY * 1000) / 1000,
        scale: p.scale,
        accent: p.accent,
        lightsOn: p.lightsOn,
        ovenTemp: p.ovenTemp,
        icingHealth: p.icingHealth,
        fromPreset: Boolean(p.fromPreset)
      })),
      milestones: { ...state.milestones },
      crownUnlocked: Boolean(state.crownUnlocked),
      totalShakes: Number(state.stats.totalShakes) || 0
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (_err) {
    return false;
  }
}

export function loadState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      recomputeStats();
      return false;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      recomputeStats();
      return false;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      recomputeStats();
      return false;
    }

    if (parsed.lighting === 'midnight' || parsed.lighting === 'twilight' || parsed.lighting === 'aurora') {
      state.lighting = parsed.lighting;
    }
    if (parsed.snowfall === 'flurry' || parsed.snowfall === 'heavy' || parsed.snowfall === 'calm') {
      state.snowfall = parsed.snowfall;
    }
    if (typeof parsed.glassVisible === 'boolean') {
      state.glassVisible = parsed.glassVisible;
    }
    if (typeof parsed.activePreset === 'string' && PRESETS[parsed.activePreset]) {
      state.activePreset = parsed.activePreset;
    }
    if (Array.isArray(parsed.buildings)) {
      for (const saved of parsed.buildings) {
        const target = state.buildings.find((b) => b.id === saved.id);
        if (target) {
          if (typeof saved.accent === 'string') target.accent = saved.accent;
          if (typeof saved.lightsOn === 'boolean') target.lightsOn = saved.lightsOn;
          if (typeof saved.ovenTemp === 'number') target.ovenTemp = saved.ovenTemp;
          if (typeof saved.icingHealth === 'number') target.icingHealth = saved.icingHealth;
        }
      }
    }
    if (Array.isArray(parsed.placedItems)) {
      const validIds = new Set(CATALOG.map((c) => c.id));
      state.placedItems = parsed.placedItems
        .filter((p) => p && validIds.has(p.type) && Number.isFinite(p.x) && Number.isFinite(p.z))
        .slice(0, 140)
        .map((p) => createPlacedItem(p));
    }
    if (parsed.milestones && typeof parsed.milestones === 'object') {
      for (const m of MILESTONES) {
        if (typeof parsed.milestones[m.id] === 'boolean') {
          state.milestones[m.id] = parsed.milestones[m.id];
        }
      }
    }
    if (typeof parsed.crownUnlocked === 'boolean') {
      state.crownUnlocked = parsed.crownUnlocked;
    }
    if (typeof parsed.totalShakes === 'number' && parsed.totalShakes >= 0) {
      state.stats.totalShakes = Math.floor(parsed.totalShakes);
    }

    recomputeStats();
    return true;
  } catch (_err) {
    recomputeStats();
    return false;
  }
}
