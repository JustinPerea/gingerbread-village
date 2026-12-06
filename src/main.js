import { loadState, checkMilestones, state } from './state.js';
import { createSnowGlobeController } from './snowglobe.js';
import { createUIController } from './ui.js';
import { audio } from './audio.js';
import { initDispatchLog, pushLog } from './dispatch-log.js';

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

function bootstrap() {
  // 1. Load persisted village layout, milestones, & atmosphere
  loadState();

  const canvas = document.getElementById('snowglobe-canvas');
  const stageEl = document.getElementById('globe-stage');
  if (!canvas || !stageEl) return;

  // 2. Boot 3D Three.js Snow Globe engine
  const globe = createSnowGlobeController(canvas, stageEl);

  // 3. Boot Factory Console UI & Inspector / Builder Dock
  const ui = createUIController({ globe, audio, pushLog });

  // 4. Wire Village Activity Log & Terminal Quick Commands (Agent 2's dispatch-log.js)
  const feedEl = document.getElementById('dispatch-log-feed');
  const cmdBarEl = document.getElementById('dispatch-cmd-bar');
  if (typeof initDispatchLog === 'function' && feedEl && cmdBarEl) {
    initDispatchLog(feedEl, cmdBarEl, {
      shakeGlobe: () => globe.triggerShake(),
      allLightsOn: () => globe.setAllLightsOn(),
      refreshAllIcing: () => globe.refreshAllIcing(),
      droidParade: () => globe.triggerDroidParade(),
      resetCamera: () => {
        globe.setAutoOrbit(false);
        globe.setCameraPreset('overview');
      },
      toggleAurora: () => {
        const nextMood = state.lighting === 'aurora' ? 'midnight' : 'aurora';
        globe.setLightingMood(nextMood);
      }
    });
  }

  // Re-evaluate milestones in case loaded state meets thresholds
  checkMilestones();
  ui.renderAll();

  // 5. Global Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (isTypingTarget(e.target)) return;

    // Ctrl+Z / Cmd+Z Undo
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (globe.undoLastAction() && audio && typeof audio.playClick === 'function') {
        audio.playClick();
      }
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();

    if (e.code === 'Space') {
      e.preventDefault();
      globe.triggerShake();
      return;
    }

    if (key === '1') {
      ui.setMode('inspect');
      return;
    }

    if (key === '2') {
      ui.setMode('build');
      return;
    }

    if (key === 'g') {
      globe.setBlueprintMode(!state.blueprint);
      return;
    }

    if (key === 'v') {
      globe.setGlassVisible(!state.glassVisible);
      return;
    }

    if (key === 'r' || key === ']') {
      if (state.mode === 'build') {
        ui.rotateBuildPiece(Math.PI / 6);
      }
      return;
    }

    if (key === '[') {
      if (state.mode === 'build') {
        ui.rotateBuildPiece(-Math.PI / 6);
      }
      return;
    }

    if (key === 's') {
      if (state.mode === 'build') {
        ui.cycleBuildScale();
      }
      return;
    }

    if (key === 'e') {
      ui.toggleEraser();
      return;
    }

    if (key === 'p') {
      const ok = globe.takeSnapshot();
      if (ok) {
        if (audio && typeof audio.playSnapshot === 'function') audio.playSnapshot();
        ui.showToast('SNAPSHOT', 'PNG EXPORTED FROM 3D SNOW GLOBE', { duration: 2800 });
      }
      return;
    }

    if (key === 'm') {
      const next = !state.audioEnabled;
      state.audioEnabled = next;
      if (audio && typeof audio.setEnabled === 'function') audio.setEnabled(next);
      if (next && audio && typeof audio.playChime === 'function') audio.playChime(3);
      ui.renderAll();
      if (typeof pushLog === 'function') {
        pushLog('AUDIO', next ? 'COZY WEB AUDIO SYNTHESIZER ONLINE' : 'AUDIO SYNTHESIZER MUTED', next ? 'green' : 'info');
      }
      return;
    }

    if (key === 'escape') {
      if (state.selectedId) {
        globe.selectStructure(null);
      } else if (state.eraserMode) {
        ui.toggleEraser(false);
      } else if (state.mode === 'build') {
        ui.setMode('inspect');
      }
    }
  });

  // Expose debug handle cleanly for QA verification
  window.__GINGERBREAD_GLOBE__ = { state, globe, ui };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
