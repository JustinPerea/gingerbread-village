import {
  CATALOG,
  MILESTONES,
  ACCENT_PALETTES,
  SCALE_STEPS,
  getCatalogItem,
  getHeroBuilding,
  getPlacedItem,
  getCompletedMilestoneCount,
  state,
  events
} from './state.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createUIController({ globe, audio, pushLog }) {
  const safeAudio = (fnName, ...args) => {
    try {
      if (audio && typeof audio[fnName] === 'function') {
        audio[fnName](...args);
      }
    } catch (_err) {
      // Ignore audio errors
    }
  };

  const safeLog = (source, msg, level = 'info') => {
    try {
      if (typeof pushLog === 'function') {
        pushLog(source, msg, level);
      }
    } catch (_err) {
      // Ignore log errors
    }
  };

  // DOM References
  const globeStageEl = document.getElementById('globe-stage');
  const modeBtns = Array.from(document.querySelectorAll('[data-mode]'));
  const lightingBtns = Array.from(document.querySelectorAll('[data-lighting]'));
  const presetBtns = Array.from(document.querySelectorAll('[data-preset]'));
  const cameraBtns = Array.from(document.querySelectorAll('[data-camera]'));
  const snowfallBtns = Array.from(document.querySelectorAll('[data-snowfall]'));
  const categoryBtns = Array.from(document.querySelectorAll('[data-category]'));

  const btnShake = document.getElementById('btn-shake');
  const btnBlueprint = document.getElementById('btn-blueprint');
  const dotBlueprint = document.getElementById('dot-blueprint');
  const btnGlass = document.getElementById('btn-glass');
  const btnSnapshot = document.getElementById('btn-snapshot');
  const btnAudio = document.getElementById('btn-audio');
  const dotAudio = document.getElementById('dot-audio');
  const btnAutoOrbit = document.getElementById('btn-auto-orbit');
  const btnMilestonesJump = document.getElementById('btn-milestones-jump');

  const headerMilestoneCount = document.getElementById('header-milestone-count');
  const headerMilestonePips = document.getElementById('header-milestone-pips');

  const stageHintDot = document.getElementById('stage-hint-dot');
  const stageHintText = document.getElementById('stage-hint-text');
  const stageMoodLabel = document.getElementById('stage-mood-label');
  const stageCoordReadout = document.getElementById('stage-coord-readout');

  const toastEl = document.getElementById('milestone-toast');
  const toastTagEl = document.getElementById('milestone-toast-tag');
  const toastTextEl = document.getElementById('milestone-toast-text');

  const inspectorCard = document.getElementById('inspector-card');

  const builderToolsRow = document.getElementById('builder-tools-row');
  const builderTransformChip = document.getElementById('builder-transform-chip');
  const btnRotatePiece = document.getElementById('btn-rotate-piece');
  const btnScalePiece = document.getElementById('btn-scale-piece');
  const btnEraser = document.getElementById('btn-eraser');
  const btnUndo = document.getElementById('btn-undo');

  const telStructures = document.getElementById('telemetry-structures');
  const telStructuresSub = document.getElementById('telemetry-structures-sub');
  const telDroids = document.getElementById('telemetry-droids');
  const telDroidsSub = document.getElementById('telemetry-droids-sub');
  const telSnow = document.getElementById('telemetry-snow');
  const telSnowSub = document.getElementById('telemetry-snow-sub');
  const telMilestones = document.getElementById('telemetry-milestones');
  const telMilestonesSub = document.getElementById('telemetry-milestones-sub');
  const telGlobeMeta = document.getElementById('telemetry-globe-meta');

  const milestonesGrid = document.getElementById('milestones-grid');
  const milestonesBadge = document.getElementById('milestones-badge');
  const crownBanner = document.getElementById('crown-banner');
  const crownBannerText = document.getElementById('crown-banner-text');
  const crownBannerStatus = document.getElementById('crown-banner-status');

  const manifestBody = document.getElementById('manifest-table-body');

  let toastTimer = null;
  function showToast(tag, text, { isCrown = false, duration = 4200 } = {}) {
    if (!toastEl) return;
    if (toastTimer) clearTimeout(toastTimer);
    toastEl.classList.toggle('is-crown', isCrown);
    if (toastTagEl) toastTagEl.textContent = tag;
    if (toastTextEl) toastTextEl.textContent = text;
    toastEl.hidden = false;
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, duration);
  }

  // --------------------------------------------------------------------------
  // Mode & Builder Control Helpers
  // --------------------------------------------------------------------------
  function setMode(mode) {
    if (mode !== 'inspect' && mode !== 'build') return;
    if (state.mode === mode) return;
    state.mode = mode;
    if (mode === 'inspect') {
      state.eraserMode = false;
      if (typeof globe.clearHoverState === 'function') globe.clearHoverState();
    } else {
      globe.selectStructure(null);
      globe.rebuildGhostMesh();
    }
    syncModeUI();
    syncBuilderDock();
    events.emit('mode:change', { mode });
  }

  function rotateBuildPiece(deltaRad = Math.PI / 6) {
    state.buildRotation = (state.buildRotation + deltaRad + Math.PI * 2) % (Math.PI * 2);
    globe.syncGhostTransform();
    syncBuilderDock();
  }

  function cycleBuildScale() {
    state.buildScaleIndex = (state.buildScaleIndex + 1) % SCALE_STEPS.length;
    globe.syncGhostTransform();
    syncBuilderDock();
  }

  function toggleEraser(force) {
    const next = force !== undefined ? Boolean(force) : !state.eraserMode;
    if (next && state.mode !== 'build') {
      setMode('build');
    }
    state.eraserMode = next;
    if (!next && typeof globe.clearHoverState === 'function') {
      globe.clearHoverState();
    }
    syncBuilderDock();
    syncModeUI();
  }

  function selectBuildCategory(category) {
    if (category !== 'houses' && category !== 'candy' && category !== 'life') return;
    state.buildCategory = category;
    const itemsInCat = CATALOG.filter((c) => c.category === category);
    if (itemsInCat.length > 0 && !itemsInCat.some((c) => c.id === state.buildTool)) {
      state.buildTool = itemsInCat[0].id;
      globe.rebuildGhostMesh();
    }
    syncBuilderDock();
  }

  function selectBuildTool(toolId) {
    const cat = getCatalogItem(toolId);
    if (!cat) return;
    state.buildCategory = cat.category;
    state.buildTool = cat.id;
    state.eraserMode = false;
    if (state.mode !== 'build') {
      setMode('build');
    }
    globe.rebuildGhostMesh();
    globe.syncGhostTransform();
    syncBuilderDock();
    syncModeUI();
  }

  // --------------------------------------------------------------------------
  // Render Functions
  // --------------------------------------------------------------------------
  function syncModeUI() {
    for (const btn of modeBtns) {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    if (globeStageEl) {
      globeStageEl.classList.toggle('is-build-mode', state.mode === 'build');
    }
    if (stageHintText) {
      if (state.mode === 'build') {
        if (state.eraserMode) {
          stageHintText.textContent = 'ERASER ACTIVE · CLICK ANY PLACED PIECE TO REMOVE · [E] EXIT · [CTRL+Z] UNDO';
        } else {
          const item = getCatalogItem(state.buildTool);
          stageHintText.textContent = `BUILD: ${(item ? item.name : state.buildTool).toUpperCase()} · CLICK SNOW TO PLACE · [R] ROTATE · [S] SIZE`;
        }
      } else {
        stageHintText.textContent = 'DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ANY HOUSE OR DROID · SPACE TO SHAKE';
      }
    }
    if (stageHintDot) {
      stageHintDot.classList.toggle('is-green', state.mode === 'build' && !state.eraserMode);
    }
  }

  function syncTopControls() {
    for (const btn of lightingBtns) {
      const active = btn.dataset.lighting === state.lighting;
      btn.classList.toggle('is-subtle-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    for (const btn of presetBtns) {
      btn.classList.toggle('is-subtle-active', btn.dataset.preset === state.activePreset);
    }
    for (const btn of cameraBtns) {
      btn.classList.toggle('is-subtle-active', btn.dataset.camera === state.cameraPreset);
    }
    for (const btn of snowfallBtns) {
      btn.classList.toggle('is-subtle-active', btn.dataset.snowfall === state.snowfall);
    }
    if (btnAutoOrbit) {
      btnAutoOrbit.classList.toggle('is-active', state.autoOrbit);
      btnAutoOrbit.setAttribute('aria-pressed', String(state.autoOrbit));
    }
    if (btnBlueprint) {
      btnBlueprint.classList.toggle('is-active', state.blueprint);
      btnBlueprint.setAttribute('aria-pressed', String(state.blueprint));
    }
    if (dotBlueprint) {
      dotBlueprint.className = `status-dot ${state.blueprint ? '' : 'is-muted'}`;
    }
    if (btnGlass) {
      btnGlass.classList.toggle('is-active', state.glassVisible);
      btnGlass.setAttribute('aria-pressed', String(state.glassVisible));
    }
    if (btnAudio) {
      btnAudio.classList.toggle('is-active', state.audioEnabled);
      btnAudio.setAttribute('aria-pressed', String(state.audioEnabled));
    }
    if (dotAudio) {
      dotAudio.className = `status-dot ${state.audioEnabled ? 'is-green' : 'is-muted'}`;
    }
    if (stageMoodLabel) {
      stageMoodLabel.textContent = state.blueprint
        ? `${state.lighting.toUpperCase()} · CAD WIREFRAME`
        : state.lighting.toUpperCase();
      stageMoodLabel.classList.toggle('cad-tag', state.blueprint);
    }
  }

  function syncBuilderDock() {
    for (const btn of categoryBtns) {
      const active = btn.dataset.category === state.buildCategory;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    }

    if (builderToolsRow) {
      const pieces = CATALOG.filter((c) => c.category === state.buildCategory);
      builderToolsRow.innerHTML = pieces
        .map((piece) => {
          const isActive = state.mode === 'build' && !state.eraserMode && state.buildTool === piece.id;
          return `<button type="button" class="piece-btn${isActive ? ' is-active' : ''}" data-tool="${escapeHtml(piece.id)}" title="${escapeHtml(piece.description)}">
            <span class="piece-code">${escapeHtml(piece.code)}</span>
            <span>${escapeHtml(piece.shortName)}</span>
          </button>`;
        })
        .join('');
    }

    if (builderTransformChip) {
      const deg = Math.round((state.buildRotation * 180) / Math.PI) % 360;
      const scaleVal = SCALE_STEPS[state.buildScaleIndex] || 1.0;
      builderTransformChip.textContent = `ROT ${deg}° · ${scaleVal.toFixed(2).replace(/\.00$/, '.0')}×`;
    }
    if (btnEraser) {
      btnEraser.classList.toggle('is-danger-active', state.eraserMode);
      btnEraser.setAttribute('aria-pressed', String(state.eraserMode));
    }
    if (btnUndo) {
      btnUndo.disabled = state.undoStack.length === 0;
    }
  }

  function renderInspectorCard() {
    if (!inspectorCard) return;
    if (!state.selectedId) {
      inspectorCard.hidden = true;
      inspectorCard.innerHTML = '';
      return;
    }

    const hero = getHeroBuilding(state.selectedId);
    const placed = !hero ? getPlacedItem(state.selectedId) : null;
    const entity = hero || placed;
    if (!entity) {
      inspectorCard.hidden = true;
      return;
    }

    const cat = !hero ? getCatalogItem(placed.type) : null;
    const code = hero ? hero.code : (cat ? cat.code : 'SANDBOX');
    const role = hero ? hero.role : (cat ? cat.category.toUpperCase() : 'PLACED');
    const name = hero ? hero.name : (cat ? cat.name : placed.type);
    const desc = hero ? hero.description : (cat ? cat.description : 'Custom gingerbread piece placed in the snow globe.');
    const temp = Math.round(entity.ovenTemp || 340);
    const tempPct = Math.min(100, Math.max(10, Math.round(((temp - 240) / 210) * 100)));
    const icing = Math.round(entity.icingHealth || 95);
    const lightsOn = Boolean(entity.lightsOn);
    const currentAccent = entity.accent || 'factory';

    const accentButtons = ACCENT_PALETTES.map((p) => {
      const active = currentAccent === p.key;
      return `<button type="button" class="accent-btn${active ? ' is-active' : ''}" data-insp-accent="${p.key}">
        <span class="accent-dot" style="background:${p.hex};"></span>
        <span>${p.label}</span>
      </button>`;
    }).join('');

    const removeBtnHtml = !hero
      ? `<button type="button" class="insp-btn is-remove" data-insp-action="remove">REMOVE PLACED PIECE</button>`
      : '';

    inspectorCard.innerHTML = `
      <div class="inspector-top">
        <div>
          <div class="inspector-code-row">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(code)} // ${escapeHtml(role)}</span>
          </div>
          <h3 class="inspector-name">${escapeHtml(name)}</h3>
        </div>
        <button type="button" class="inspector-close" data-insp-action="close" aria-label="Close inspector">×</button>
      </div>
      <p class="inspector-desc">${escapeHtml(desc)}</p>
      <div class="inspector-metrics">
        <div class="inspector-metric">
          <span class="inspector-metric-label">HEARTH OVEN</span>
          <span class="inspector-metric-val">${temp}°F</span>
          <div class="inspector-bar-track">
            <div class="inspector-bar-fill is-orange" style="width:${tempPct}%;"></div>
          </div>
        </div>
        <div class="inspector-metric">
          <span class="inspector-metric-label">ICING SEAL</span>
          <span class="inspector-metric-val">${icing}%</span>
          <div class="inspector-bar-track">
            <div class="inspector-bar-fill" style="width:${icing}%;"></div>
          </div>
        </div>
      </div>
      <div class="inspector-actions">
        <button type="button" class="insp-btn${lightsOn ? ' is-primary' : ''}" data-insp-action="lights">
          ${lightsOn ? 'LIGHT ON' : 'LIGHT OFF'}
        </button>
        <button type="button" class="insp-btn" data-insp-action="stoke">STOKE</button>
        <button type="button" class="insp-btn" data-insp-action="icing">PIPE ICING</button>
        ${removeBtnHtml}
      </div>
      <div class="inspector-accents">
        <span class="inspector-accent-label">FROSTING ACCENT</span>
        <div class="accent-swatch-row">${accentButtons}</div>
      </div>
    `;
    inspectorCard.hidden = false;
  }

  function renderTelemetryAndMilestones() {
    const heroCount = state.buildings.length;
    const placedCount = state.placedItems.length;
    const completed = getCompletedMilestoneCount();
    const totalMs = MILESTONES.length;

    if (telStructures) telStructures.textContent = String(heroCount + placedCount);
    if (telStructuresSub) telStructuresSub.textContent = `${heroCount} HERO + ${placedCount} PLACED`;

    if (telDroids) telDroids.textContent = String(state.stats.activeDroids);
    if (telDroidsSub) {
      const extra = Math.max(0, state.stats.activeDroids - 3);
      telDroidsSub.textContent = extra > 0 ? `3 CORE + ${extra} DEPLOYED` : '3 CORE PATROL UNITS';
    }

    if (telSnow) telSnow.textContent = state.stats.snowflakeCount.toLocaleString();
    if (telSnowSub) {
      telSnowSub.textContent = `${state.snowfall.toUpperCase()} · ${state.stats.totalShakes} SHAKES`;
    }

    if (telMilestones) telMilestones.textContent = `${completed}/${totalMs}`;
    if (telMilestonesSub) {
      telMilestonesSub.textContent = state.crownUnlocked
        ? 'CROWN + SLEIGH UNLOCKED'
        : `${totalMs - completed} REMAINING FOR CROWN`;
    }

    if (telGlobeMeta) {
      telGlobeMeta.textContent = `DOME R 9.2M · ${state.stats.lightsCount} HEARTH LIGHTS LIT · ${state.lighting.toUpperCase()}`;
    }

    if (headerMilestoneCount) headerMilestoneCount.textContent = `${completed}/${totalMs}`;
    if (btnMilestonesJump) btnMilestonesJump.classList.toggle('is-complete', state.crownUnlocked);
    if (headerMilestonePips) {
      headerMilestonePips.innerHTML = MILESTONES.map((m) => {
        const done = Boolean(state.milestones[m.id]);
        return `<span class="milestone-pip${done ? ' is-done' : ''}"></span>`;
      }).join('');
    }

    if (milestonesGrid) {
      milestonesGrid.innerHTML = MILESTONES.map((m) => {
        const done = Boolean(state.milestones[m.id]);
        return `<div class="milestone-item${done ? ' is-done' : ''}">
          <span class="milestone-check" aria-hidden="true">${done ? '✓' : '·'}</span>
          <div class="milestone-copy">
            <span class="milestone-title">${escapeHtml(m.code)} · ${escapeHtml(m.title)}</span>
            <span class="milestone-desc">${escapeHtml(m.description)}</span>
          </div>
        </div>`;
      }).join('');
    }

    if (milestonesBadge) {
      milestonesBadge.textContent = state.crownUnlocked
        ? 'ALL 6 MILESTONES COMPLETE'
        : `${completed} OF ${totalMs} COMPLETED`;
    }

    if (crownBanner) {
      crownBanner.classList.toggle('is-unlocked', state.crownUnlocked);
    }
    if (crownBannerText) {
      crownBannerText.textContent = state.crownUnlocked
        ? 'CROWN ACTIVE // GOLDEN SUGAR-STAR SPIRE & ORBITING CANDY EXPRESS SLEIGH DEPLOYED'
        : 'REWARD LOCKED // GOLDEN SUGAR-STAR CROWN + ORBITING CANDY EXPRESS SLEIGH';
    }
    if (crownBannerStatus) {
      crownBannerStatus.textContent = state.crownUnlocked ? 'UNLOCKED' : `${completed} / ${totalMs} COMPLETE`;
    }
  }

  function renderManifestTable() {
    if (!manifestBody) return;
    manifestBody.innerHTML = state.buildings
      .map((b) => {
        const selected = state.selectedId === b.id;
        return `<tr class="${selected ? 'is-selected' : ''}" data-manifest-id="${escapeHtml(b.id)}">
          <td class="manifest-code">${escapeHtml(b.code)}</td>
          <td class="manifest-name">${escapeHtml(b.name)}</td>
          <td class="manifest-code">${escapeHtml(b.role)}</td>
          <td class="manifest-mono">${Math.round(b.ovenTemp)}°F</td>
          <td class="manifest-mono">${Math.round(b.icingHealth)}%</td>
          <td>
            <span class="manifest-status ${b.lightsOn ? 'is-lit' : 'is-dark'}">
              <span class="status-dot ${b.lightsOn ? 'is-green' : 'is-muted'}" aria-hidden="true"></span>
              <span>${b.lightsOn ? 'LIT' : 'DIM'}</span>
            </span>
          </td>
          <td>
            <button type="button" class="focus-btn" data-focus-id="${escapeHtml(b.id)}">FOCUS -&gt;</button>
          </td>
        </tr>`;
      })
      .join('');
  }

  function renderAll() {
    syncModeUI();
    syncTopControls();
    syncBuilderDock();
    renderInspectorCard();
    renderTelemetryAndMilestones();
    renderManifestTable();
  }

  // --------------------------------------------------------------------------
  // DOM Event Wiring
  // --------------------------------------------------------------------------
  for (const btn of modeBtns) {
    btn.addEventListener('click', () => {
      safeAudio('playClick');
      setMode(btn.dataset.mode);
    });
  }

  if (btnShake) {
    btnShake.addEventListener('click', () => {
      globe.triggerShake();
    });
  }

  for (const btn of lightingBtns) {
    btn.addEventListener('click', () => {
      safeAudio('playClick');
      globe.setLightingMood(btn.dataset.lighting);
    });
  }

  for (const btn of presetBtns) {
    btn.addEventListener('click', () => {
      safeAudio('playChime', 2);
      globe.loadPreset(btn.dataset.preset);
    });
  }

  for (const btn of cameraBtns) {
    btn.addEventListener('click', () => {
      safeAudio('playClick');
      globe.setCameraPreset(btn.dataset.camera);
    });
  }

  for (const btn of snowfallBtns) {
    btn.addEventListener('click', () => {
      safeAudio('playClick');
      globe.setSnowfallMode(btn.dataset.snowfall);
    });
  }

  if (btnAutoOrbit) {
    btnAutoOrbit.addEventListener('click', () => {
      safeAudio('playClick');
      globe.setAutoOrbit(!state.autoOrbit);
    });
  }

  if (btnBlueprint) {
    btnBlueprint.addEventListener('click', () => {
      safeAudio('playClick');
      globe.setBlueprintMode(!state.blueprint);
    });
  }

  if (btnGlass) {
    btnGlass.addEventListener('click', () => {
      safeAudio('playClick');
      globe.setGlassVisible(!state.glassVisible);
    });
  }

  if (btnSnapshot) {
    btnSnapshot.addEventListener('click', () => {
      const ok = globe.takeSnapshot();
      if (ok) {
        safeAudio('playSnapshot');
        showToast('SNAPSHOT', 'PNG EXPORTED FROM 3D SNOW GLOBE', { duration: 2800 });
      }
    });
  }

  if (btnAudio) {
    btnAudio.addEventListener('click', () => {
      const next = !state.audioEnabled;
      state.audioEnabled = next;
      safeAudio('setEnabled', next);
      if (next) safeAudio('playChime', 3);
      syncTopControls();
      safeLog('AUDIO', next ? 'COZY WEB AUDIO SYNTHESIZER ONLINE' : 'AUDIO SYNTHESIZER MUTED', next ? 'green' : 'info');
    });
  }

  if (btnMilestonesJump) {
    btnMilestonesJump.addEventListener('click', () => {
      safeAudio('playClick');
      const sec = document.getElementById('section-milestones');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  for (const btn of categoryBtns) {
    btn.addEventListener('click', () => {
      safeAudio('playClick');
      selectBuildCategory(btn.dataset.category);
    });
  }

  if (builderToolsRow) {
    builderToolsRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tool]');
      if (!btn) return;
      safeAudio('playClick');
      selectBuildTool(btn.dataset.tool);
    });
  }

  if (btnRotatePiece) {
    btnRotatePiece.addEventListener('click', () => {
      safeAudio('playClick');
      rotateBuildPiece(Math.PI / 6);
    });
  }

  if (btnScalePiece) {
    btnScalePiece.addEventListener('click', () => {
      safeAudio('playClick');
      cycleBuildScale();
    });
  }

  if (btnEraser) {
    btnEraser.addEventListener('click', () => {
      safeAudio('playClick');
      toggleEraser();
    });
  }

  if (btnUndo) {
    btnUndo.addEventListener('click', () => {
      if (globe.undoLastAction()) {
        safeAudio('playClick');
        syncBuilderDock();
      }
    });
  }

  // House Inspector Card event delegation
  if (inspectorCard) {
    inspectorCard.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-insp-action]');
      if (actionBtn) {
        const action = actionBtn.dataset.inspAction;
        if (action === 'close') {
          safeAudio('playClick');
          globe.selectStructure(null);
          return;
        }
        if (action === 'remove' && state.selectedId) {
          safeAudio('playDelete');
          globe.removePlacedItem(state.selectedId, true);
          return;
        }
        if (state.selectedId) {
          globe.performStructureAction(state.selectedId, action);
        }
        return;
      }

      const accentBtn = e.target.closest('[data-insp-accent]');
      if (accentBtn && state.selectedId) {
        safeAudio('playChime', 1);
        globe.performStructureAction(state.selectedId, 'accent', accentBtn.dataset.inspAccent);
      }
    });
  }

  // Manifest Table FOCUS -> action
  if (manifestBody) {
    manifestBody.addEventListener('click', (e) => {
      const focusBtn = e.target.closest('[data-focus-id]');
      const row = e.target.closest('[data-manifest-id]');
      const targetId = (focusBtn && focusBtn.dataset.focusId) || (row && row.dataset.manifestId);
      if (!targetId) return;
      safeAudio('playChime', 0);
      if (state.mode !== 'inspect') setMode('inspect');
      globe.focusOnBuilding(targetId);
      if (globeStageEl) {
        globeStageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // --------------------------------------------------------------------------
  // State Event Subscriptions (Keep UI, Audio, and Log 100% Synced)
  // --------------------------------------------------------------------------
  events.on('selection:change', () => {
    renderInspectorCard();
    renderManifestTable();
    renderTelemetryAndMilestones();
  });

  events.on('globe:shake', ({ totalShakes }) => {
    safeAudio('playGlobeShake');
    safeLog('GLOBE', `SNOW VORTEX ENGAGED (SHAKE #${totalShakes}) · 1,280 FLAKES AIRBORNE`, 'orange');
    renderTelemetryAndMilestones();
  });

  events.on('piece:placed', ({ item, restored }) => {
    safeAudio('playPlace');
    const cat = getCatalogItem(item.type);
    const label = (cat ? cat.name : item.type).toUpperCase();
    safeLog(
      'BUILD',
      `${restored ? 'RESTORED' : 'PLACED'} ${label} AT (${item.x.toFixed(1)}, ${item.z.toFixed(1)})`,
      'green'
    );
    syncBuilderDock();
    renderTelemetryAndMilestones();
  });

  events.on('piece:removed', ({ item }) => {
    safeAudio('playDelete');
    const cat = getCatalogItem(item.type);
    const label = (cat ? cat.name : item.type).toUpperCase();
    safeLog('BUILD', `REMOVED ${label} FROM SNOW TERRACE`, 'info');
    syncBuilderDock();
    renderTelemetryAndMilestones();
  });

  events.on('preset:loaded', ({ label, count, undone }) => {
    safeLog(
      'PRESET',
      undone ? 'REVERTED VILLAGE LAYOUT' : `LOADED ${String(label || '').toUpperCase()} · ${count} PROPS`,
      'orange'
    );
    syncTopControls();
    syncBuilderDock();
    renderTelemetryAndMilestones();
  });

  events.on('lighting:change', ({ lighting }) => {
    safeLog('SKY', `ATMOSPHERE PROFILE SET TO ${lighting.toUpperCase()}`, lighting === 'aurora' ? 'green' : 'info');
    syncTopControls();
    renderTelemetryAndMilestones();
  });

  events.on('snowfall:change', ({ snowfall }) => {
    safeLog('SNOW', `SNOWFALL RATE SET TO ${snowfall.toUpperCase()}`, 'info');
    syncTopControls();
    renderTelemetryAndMilestones();
  });

  events.on('glass:change', ({ visible }) => {
    safeLog('DOME', visible ? 'CRYSTAL GLASS DOME MOUNTED' : 'GLASS DOME HIDDEN FOR OPEN EDITING', 'info');
    syncTopControls();
  });

  events.on('blueprint:change', ({ enabled }) => {
    safeLog('CAD', enabled ? 'BLUEPRINT WIREFRAME & POLAR GRID ONLINE' : 'BLUEPRINT CAD OVERLAY OFF', enabled ? 'orange' : 'info');
    syncTopControls();
    renderTelemetryAndMilestones();
  });

  events.on('camera:change', () => {
    syncTopControls();
  });

  events.on('camera:orbit', () => {
    syncTopControls();
  });

  events.on('structure:action', ({ action, name, lightsOn, ovenTemp, accent }) => {
    const label = String(name || 'STRUCTURE').toUpperCase();
    if (action === 'lights') {
      safeAudio('playClick');
      safeLog('HEARTH', `${label} · HEARTH LIGHTS ${lightsOn ? 'ONLINE' : 'DIMMED'}`, lightsOn ? 'green' : 'info');
    } else if (action === 'stoke') {
      safeAudio('playStoke');
      safeLog('OVEN', `${label} · CHIMNEY STOKED TO ${Math.round(ovenTemp)}°F`, 'orange');
    } else if (action === 'icing') {
      safeAudio('playIcing');
      safeLog('PIPE', `${label} · FRESH ROYAL ICING PIPED (100%)`, 'green');
    } else if (action === 'accent') {
      safeLog('PAINT', `${label} · FROSTING ACCENT SET TO ${String(accent).toUpperCase()}`, 'info');
    }
    renderInspectorCard();
    renderManifestTable();
    renderTelemetryAndMilestones();
  });

  events.on('village:all-lights', () => {
    safeAudio('playChime', 4);
    safeLog('OVEN', 'ALL VILLAGE HEARTHS & LANTERNS ILLUMINATED', 'green');
    renderInspectorCard();
    renderManifestTable();
    renderTelemetryAndMilestones();
  });

  events.on('village:refresh-icing', () => {
    safeAudio('playIcing');
    safeLog('PIPE', 'FRESH ROYAL ICING RESTORED ACROSS ALL 6 HERO STRUCTURES', 'green');
    renderInspectorCard();
    renderManifestTable();
    renderTelemetryAndMilestones();
  });

  events.on('droid:clicked', ({ id, duty }) => {
    safeAudio('playDroidHop');
    safeLog(id, String(duty || 'PATROL NOMINAL').toUpperCase(), 'orange');
  });

  events.on('droid:parade', ({ count }) => {
    safeAudio('playParade');
    safeLog('DROID', `${count} AUTONOMOUS UNITS EXECUTING SNOW PARADE FORMATION`, 'green');
  });

  events.on('globe:snapshot', ({ filename }) => {
    safeLog('SNAP', `EXPORTED 3D GLOBE PNG · ${String(filename || '').toUpperCase()}`, 'green');
  });

  events.on('hover:coord', (info) => {
    if (!stageCoordReadout) return;
    if (info.eraser) {
      stageCoordReadout.textContent = info.label || 'ERASER';
      return;
    }
    if (Number.isFinite(info.x) && Number.isFinite(info.z)) {
      stageCoordReadout.textContent = `X ${info.x.toFixed(1)} · Z ${info.z.toFixed(1)} · ${info.valid ? 'OK' : info.reason}`;
    } else {
      stageCoordReadout.textContent = 'R 9.2M';
    }
  });

  events.on('milestone:earned', ({ milestone }) => {
    safeAudio('playMilestone');
    showToast('MILESTONE', `${milestone.title.toUpperCase()} COMPLETE`, { duration: 4200 });
    renderTelemetryAndMilestones();
  });

  events.on('crown:unlocked', () => {
    safeAudio('playCrownUnlock');
    showToast('CROWN UNLOCKED', 'GOLDEN SUGAR-STAR SPIRE + CANDY EXPRESS SLEIGH ACTIVE', {
      isCrown: true,
      duration: 6500
    });
    renderTelemetryAndMilestones();
  });

  renderAll();

  return {
    setMode,
    rotateBuildPiece,
    cycleBuildScale,
    toggleEraser,
    selectBuildCategory,
    selectBuildTool,
    showToast,
    renderAll
  };
}
