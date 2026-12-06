import { events, state, MILESTONES, getCompletedMilestoneCount } from './state.js';
import { audio } from './audio.js';

const MAX_ENTRIES = 60;
const STYLE_ID = 'gv-dispatch-log-styles';

let feedEl = null;
let cmdBarEl = null;
let entries = [];
let unsubscribers = [];
let pushSeq = 0;
const lastMsgStamp = new Map();

function injectStyles() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
#dispatch-log-feed .gv-log-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 2px 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 12px;
  line-height: 1.48;
  color: var(--text-secondary, #b8b3b0);
}
#dispatch-log-feed .gv-log-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  transform: translateY(-1px);
  background: var(--text-muted, #8a8380);
}
#dispatch-log-feed .gv-log-dot.lvl-orange,
#dispatch-log-feed .gv-log-dot.lvl-warn {
  background: var(--accent-orange, #ef6f2e);
}
#dispatch-log-feed .gv-log-dot.lvl-green {
  background: var(--accent-green, #a0ca92);
}
#dispatch-log-feed .gv-log-time {
  color: var(--text-muted, #8a8380);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
#dispatch-log-feed .gv-log-src {
  flex-shrink: 0;
  color: var(--text-bone, #eeeeee);
  letter-spacing: 0.04em;
}
#dispatch-log-feed .gv-log-src.lvl-orange,
#dispatch-log-feed .gv-log-src.lvl-warn {
  color: var(--accent-orange, #ef6f2e);
}
#dispatch-log-feed .gv-log-src.lvl-green {
  color: var(--accent-green, #a0ca92);
}
#dispatch-log-feed .gv-log-msg {
  color: var(--text-secondary, #b8b3b0);
  min-width: 0;
  word-break: break-word;
}
#dispatch-log-feed .gv-log-msg.lvl-green {
  color: var(--text-bone, #eeeeee);
}
#dispatch-log-feed .gv-log-msg.lvl-warn {
  color: var(--text-primary, #fafafa);
}
#dispatch-cmd-bar .gv-cmd-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 11px;
  letter-spacing: 0.03em;
  padding: 5px 9px;
  border-radius: var(--radius-btn, 3px);
  border: 1px solid var(--border-hairline, #2e2c2b);
  background: var(--bg-lift, #1f1d1c);
  color: var(--text-secondary, #b8b3b0);
  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
}
#dispatch-cmd-bar .gv-cmd-chip:hover {
  border-color: var(--border-stroke, #3d3a39);
  background: var(--bg-surface-2, #2e2c2b);
  color: var(--text-primary, #fafafa);
}
#dispatch-cmd-bar .gv-cmd-chip.is-fired {
  border-color: var(--accent-orange, #ef6f2e);
  color: var(--text-primary, #fafafa);
}
#dispatch-cmd-bar .gv-cmd-prompt {
  color: var(--accent-orange, #ef6f2e);
}
`;
  document.head.appendChild(style);
}

function formatClock(date = new Date()) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function resolveElement(elOrId, fallbackId) {
  if (typeof document === 'undefined') return null;
  if (!elOrId) return document.getElementById(fallbackId);
  if (typeof elOrId === 'string') {
    return document.getElementById(elOrId.replace(/^#/, ''));
  }
  return elOrId;
}

function renderEntryNode(entry) {
  const row = document.createElement('div');
  row.className = 'gv-log-row';

  const dot = document.createElement('span');
  dot.className = `gv-log-dot lvl-${entry.level}`;
  dot.setAttribute('aria-hidden', 'true');

  const timeSpan = document.createElement('span');
  timeSpan.className = 'gv-log-time';
  timeSpan.textContent = entry.time;

  const srcSpan = document.createElement('span');
  srcSpan.className = `gv-log-src lvl-${entry.level}`;
  srcSpan.textContent = `[${entry.source}]`;

  const msgSpan = document.createElement('span');
  msgSpan.className = `gv-log-msg lvl-${entry.level}`;
  msgSpan.textContent = entry.message;

  row.appendChild(dot);
  row.appendChild(timeSpan);
  row.appendChild(srcSpan);
  row.appendChild(msgSpan);
  return row;
}

export function pushLog(source, message, level = 'info') {
  const lvl = level === 'orange' || level === 'green' || level === 'warn' ? level : 'info';
  const src = String(source || 'SYS').toUpperCase();
  const msg = String(message || '');

  // Short deduplication window prevents double-logging across event bus + direct callers
  const dedupeKey = `${src}:${msg}`;
  const now = Date.now();
  const prev = lastMsgStamp.get(dedupeKey) || 0;
  if (now - prev < 160) {
    return null;
  }
  lastMsgStamp.set(dedupeKey, now);

  pushSeq += 1;
  const entry = {
    time: formatClock(new Date()),
    source: src,
    message: msg,
    level: lvl
  };

  entries.push(entry);
  if (entries.length > MAX_ENTRIES) {
    entries.shift();
  }

  if (feedEl && typeof document !== 'undefined') {
    feedEl.appendChild(renderEntryNode(entry));
    while (feedEl.children.length > MAX_ENTRIES) {
      feedEl.removeChild(feedEl.firstChild);
    }
    if (typeof feedEl.scrollTo === 'function') {
      try {
        feedEl.scrollTo({ top: feedEl.scrollHeight, behavior: 'smooth' });
      } catch (_err) {
        feedEl.scrollTop = feedEl.scrollHeight;
      }
    } else {
      feedEl.scrollTop = feedEl.scrollHeight;
    }
  }

  return entry;
}

export function clearLog() {
  entries = [];
  if (feedEl) feedEl.innerHTML = '';
}

export function getLogEntries() {
  return entries.slice();
}

function subscribeEvents() {
  for (const unsub of unsubscribers) {
    try {
      unsub();
    } catch (_err) {}
  }
  unsubscribers = [];

  if (!events || typeof events.on !== 'function') return;

  unsubscribers.push(
    events.on('milestone:earned', (payload) => {
      const title =
        payload && payload.milestone && payload.milestone.title
          ? payload.milestone.title.toUpperCase()
          : 'COZY MILESTONE';
      const done = getCompletedMilestoneCount();
      pushLog('MILESTONE', `${title} COMPLETE (${done}/${MILESTONES.length})`, 'green');
    })
  );

  unsubscribers.push(
    events.on('crown:unlocked', () => {
      pushLog(
        'CROWN',
        'ALL 6 MILESTONES COMPLETE · GOLDEN SUGAR-STAR CROWN & CANDY SLEIGH DEPLOYED',
        'green'
      );
    })
  );
}

function renderCommandBar(actions) {
  if (!cmdBarEl || typeof document === 'undefined') return;
  cmdBarEl.innerHTML = '';

  const commands = [
    {
      id: 'shakeGlobe',
      label: 'globe --shake',
      title: 'Shake the 3D snow globe to swirl 1,280 snowflakes',
      fallbackSrc: 'GLOBE',
      fallbackMsg: 'GLOBE --SHAKE · 3D SNOWFALL VORTEX ENGAGED',
      fallbackLvl: 'orange',
      fallbackSfx: () => audio.playGlobeShake()
    },
    {
      id: 'allLightsOn',
      label: 'bake --all-lights',
      title: 'Illuminate all village hearths and stoke every chimney',
      fallbackSrc: 'OVEN',
      fallbackMsg: 'BAKE --ALL-LIGHTS · ALL VILLAGE HEARTHS ILLUMINATED & STOKED',
      fallbackLvl: 'orange',
      fallbackSfx: () => audio.playStoke()
    },
    {
      id: 'refreshAllIcing',
      label: 'pipe --refresh-icing',
      title: 'Pipe fresh royal icing onto all gingerbread rooftops',
      fallbackSrc: 'PIPE',
      fallbackMsg: 'PIPE --REFRESH-ICING · ALL ROOFTOP ICING RESTORED TO 100%',
      fallbackLvl: 'green',
      fallbackSfx: () => audio.playIcing()
    },
    {
      id: 'droidParade',
      label: 'droid --parade',
      title: 'Trigger autonomous 3D Factory Droid salute parade',
      fallbackSrc: 'DROID',
      fallbackMsg: 'DROID --PARADE · AUTONOMOUS WINTER CREW FORMATION SALUTE',
      fallbackLvl: 'orange',
      fallbackSfx: () => audio.playParade()
    },
    {
      id: 'toggleAurora',
      label: 'sky --aurora',
      title: 'Toggle Boreal Aurora sky lighting inside the snow globe',
      fallbackSrc: 'SKY',
      fallbackMsg: 'SKY --AURORA · ATMOSPHERIC LIGHTING PROFILE UPDATED',
      fallbackLvl: 'green',
      fallbackSfx: () => audio.playChime(4)
    },
    {
      id: 'resetCamera',
      label: 'cam --reset',
      title: 'Smooth-orbit camera back to classic snow globe overview',
      fallbackSrc: 'CAM',
      fallbackMsg: 'CAM --RESET · ORBIT VIEWPORT CENTERED ON DOME',
      fallbackLvl: 'info',
      fallbackSfx: () => audio.playClick()
    }
  ];

  for (const cmd of commands) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gv-cmd-chip';
    btn.dataset.cmd = cmd.id;
    btn.title = cmd.title;

    const promptSpan = document.createElement('span');
    promptSpan.className = 'gv-cmd-prompt';
    promptSpan.textContent = '>';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = cmd.label;

    btn.appendChild(promptSpan);
    btn.appendChild(labelSpan);

    btn.addEventListener('click', () => {
      btn.classList.add('is-fired');
      setTimeout(() => btn.classList.remove('is-fired'), 240);

      const fn = actions && typeof actions[cmd.id] === 'function' ? actions[cmd.id] : null;
      const beforeSeq = pushSeq;
      if (fn) {
        fn();
        if (pushSeq === beforeSeq) {
          pushLog(cmd.fallbackSrc, cmd.fallbackMsg, cmd.fallbackLvl);
        }
      } else {
        cmd.fallbackSfx();
        pushLog(cmd.fallbackSrc, cmd.fallbackMsg, cmd.fallbackLvl);
      }
    });

    cmdBarEl.appendChild(btn);
  }
}

export function initDispatchLog(feedElement, cmdBarElement, actions = {}) {
  injectStyles();
  feedEl = resolveElement(feedElement, 'dispatch-log-feed');
  cmdBarEl = resolveElement(cmdBarElement, 'dispatch-cmd-bar');

  entries = [];
  if (feedEl) {
    feedEl.innerHTML = '';
  }

  renderCommandBar(actions);
  subscribeEvents();

  const bldgCount = (state && Array.isArray(state.buildings) && state.buildings.length) || 6;
  const droidCount = (state && state.stats && state.stats.activeDroids) || 3;
  const snowCount = (state && state.stats && state.stats.snowflakeCount) || 1280;

  pushLog('SYS', `SECTOR 12 3D SNOW GLOBE ONLINE · DOME R 9.2M · ${snowCount.toLocaleString('en-US')} SNOWFLAKES`, 'green');
  pushLog('OVEN', `${bldgCount} HERO STRUCTURES NOMINAL · DROID HQ HEARTH 385°F`, 'orange');
  pushLog('DROID', `${droidCount} AUTONOMOUS 3D UNITS ON COZY PATROL · SYNC OK`, 'info');
  pushLog('TERM', 'SANDBOX CONSOLE READY · ORBIT, SHAKE [SPACE], BUILD, OR RUN A CLI CHIP', 'info');
}
