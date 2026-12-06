// Procedural Web Audio API Winter-Engineering Synthesizer (Zero External Assets)

const PENTATONIC = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.00, // A5
  1046.50, // C6
  1174.66, // D6
  1318.51, // E6
  1567.98 // G6
];

let ctx = null;
let masterGain = null;
let compressor = null;
let noiseBuffer = null;
let enabled = false;

function getAudioCtor() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

function buildNoiseBuffer(audioCtx) {
  const duration = 2.0;
  const length = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  // Warm pink-tilted noise for cozy snow swirls, hearth puffs, and brush effects
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.950 * b2 + white * 0.048;
    const pink = (b0 + b1 + b2 + white * 0.184) * 0.55;
    data[i] = Math.max(-1, Math.min(1, pink * 0.5 + white * 0.5));
  }
  return buffer;
}

function ensureContext() {
  if (!enabled) return null;
  if (!ctx) {
    const AudioCtor = getAudioCtor();
    if (!AudioCtor) return null;
    try {
      ctx = new AudioCtor();
      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, ctx.currentTime);
      compressor.knee.setValueAtTime(16, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.005, ctx.currentTime);
      compressor.release.setValueAtTime(0.18, ctx.currentTime);

      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.75, ctx.currentTime);

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);
      noiseBuffer = buildNoiseBuffer(ctx);
    } catch (_err) {
      ctx = null;
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    try {
      const p = ctx.resume();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_err) {
      // Ignore autoplay gate until user gesture
    }
  }
  return ctx;
}

function noteFreq(index) {
  const n = PENTATONIC.length;
  let i = Math.floor(index);
  let octaves = 0;
  while (i < 0) {
    i += n;
    octaves -= 1;
  }
  while (i >= n) {
    i -= n;
    octaves += 1;
  }
  return PENTATONIC[i] * Math.pow(2, octaves);
}

// Warm celesta / glass-bell voice (sine fundamental + 2x triangle + 3x crystal ping)
function triggerBell(audioCtx, freq, startTime, duration, peakGain = 0.15, detuneCents = 0) {
  const t = Math.max(audioCtx.currentTime, startTime);
  const dur = Math.max(0.06, duration);
  const vol = peakGain;

  const env = audioCtx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(vol, t + 0.007);
  env.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.28), t + dur * 0.35);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  env.connect(masterGain);

  const osc1 = audioCtx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, t);
  if (detuneCents) osc1.detune.setValueAtTime(detuneCents, t);
  osc1.connect(env);
  osc1.start(t);
  osc1.stop(t + dur + 0.02);

  const harmEnv = audioCtx.createGain();
  harmEnv.gain.setValueAtTime(0.0001, t);
  harmEnv.gain.linearRampToValueAtTime(vol * 0.22, t + 0.005);
  harmEnv.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.55);
  harmEnv.connect(masterGain);

  const osc2 = audioCtx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, t);
  osc2.connect(harmEnv);
  osc2.start(t);
  osc2.stop(t + dur * 0.6 + 0.02);

  const pingEnv = audioCtx.createGain();
  pingEnv.gain.setValueAtTime(0.0001, t);
  pingEnv.gain.linearRampToValueAtTime(vol * 0.075, t + 0.003);
  pingEnv.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.14, dur * 0.3));
  pingEnv.connect(masterGain);

  const osc3 = audioCtx.createOscillator();
  osc3.type = 'sine';
  osc3.frequency.setValueAtTime(freq * 3, t);
  osc3.connect(pingEnv);
  osc3.start(t);
  osc3.stop(t + Math.min(0.16, dur * 0.35));
}

function triggerNoise(audioCtx, opts) {
  if (!noiseBuffer) return;
  const t = Math.max(audioCtx.currentTime, opts.startTime || audioCtx.currentTime);
  const dur = opts.duration || 0.2;

  const src = audioCtx.createBufferSource();
  src.buffer = noiseBuffer;
  const maxOffset = Math.max(0, noiseBuffer.duration - dur - 0.05);
  const offset = maxOffset > 0 ? Math.random() * maxOffset : 0;

  const filter = audioCtx.createBiquadFilter();
  filter.type = opts.filterType || 'bandpass';
  filter.Q.setValueAtTime(opts.q || 1.2, t);
  filter.frequency.setValueAtTime(opts.freqStart || 1000, t);
  if (opts.freqMid) {
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(30, opts.freqMid),
      t + dur * (opts.midPoint || 0.35)
    );
  }
  if (opts.freqEnd) {
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, opts.freqEnd), t + dur);
  }

  const env = audioCtx.createGain();
  const attack = Math.min(dur * 0.45, opts.attack || 0.02);
  const peak = opts.gain || 0.14;
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(peak, t + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  src.connect(filter);
  filter.connect(env);
  env.connect(masterGain);

  src.start(t, offset, dur + 0.02);
  src.stop(t + dur + 0.03);
}

export const audio = {
  setEnabled(nextEnabled) {
    enabled = Boolean(nextEnabled);
    if (enabled) {
      const audioCtx = ensureContext();
      if (audioCtx && masterGain) {
        const t = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(t);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
        masterGain.gain.linearRampToValueAtTime(0.75, t + 0.035);
      }
    } else if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    }
    return enabled;
  },

  isEnabled() {
    return enabled;
  },

  unlock() {
    return Boolean(ensureContext());
  },

  // Crisp tactile Factory switch click
  playClick() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, t);
    osc.frequency.exponentialRampToValueAtTime(420, t + 0.022);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.09, t + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
    osc.connect(env);
    env.connect(masterGain);
    osc.start(t);
    osc.stop(t + 0.032);

    triggerNoise(audioCtx, {
      startTime: t,
      duration: 0.014,
      filterType: 'bandpass',
      freqStart: 2800,
      freqEnd: 1600,
      q: 2.2,
      attack: 0.001,
      gain: 0.055
    });
  },

  // Warm celesta bell on winter pentatonic scale
  playChime(pitchIdx = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const idx = typeof pitchIdx === 'number' && Number.isFinite(pitchIdx) ? pitchIdx : 0;
    triggerBell(audioCtx, noteFreq(idx), audioCtx.currentTime, 0.44, 0.145, 0);
  },

  // Cozy tactile piece placement in the snow globe
  playPlace(category = 'houses') {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    // Soft cushioned snow-crunch thump
    const thump = audioCtx.createOscillator();
    const thumpEnv = audioCtx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(category === 'houses' ? 190 : 240, t);
    thump.frequency.exponentialRampToValueAtTime(88, t + 0.075);
    thumpEnv.gain.setValueAtTime(0.0001, t);
    thumpEnv.gain.linearRampToValueAtTime(0.14, t + 0.005);
    thumpEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    thump.connect(thumpEnv);
    thumpEnv.connect(masterGain);
    thump.start(t);
    thump.stop(t + 0.1);

    triggerNoise(audioCtx, {
      startTime: t,
      duration: 0.06,
      filterType: 'lowpass',
      freqStart: 950,
      freqEnd: 320,
      q: 1.0,
      attack: 0.004,
      gain: 0.07
    });

    // Warm ascending confirmation bells tailored by category
    if (category === 'candy') {
      triggerBell(audioCtx, 783.99, t + 0.02, 0.26, 0.12, 0);
      triggerBell(audioCtx, 1174.66, t + 0.075, 0.32, 0.12, 3);
    } else if (category === 'life') {
      triggerBell(audioCtx, 659.25, t + 0.02, 0.24, 0.12, -2);
      triggerBell(audioCtx, 880.0, t + 0.07, 0.28, 0.13, 0);
      triggerBell(audioCtx, 1046.5, t + 0.12, 0.34, 0.11, 2);
    } else {
      triggerBell(audioCtx, 523.25, t + 0.02, 0.3, 0.13, 0);
      triggerBell(audioCtx, 783.99, t + 0.08, 0.38, 0.13, 2);
    }
  },

  // Gentle soft snow-brush removal sound
  playDelete() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    triggerNoise(audioCtx, {
      startTime: t,
      duration: 0.14,
      filterType: 'bandpass',
      freqStart: 1200,
      freqEnd: 460,
      q: 1.4,
      attack: 0.01,
      gain: 0.09
    });
    triggerBell(audioCtx, 587.33, t, 0.18, 0.085, -4);
    triggerBell(audioCtx, 440.0, t + 0.055, 0.22, 0.08, -6);
  },

  // Magical crystal snow-globe shake: glass shimmer + snow swirl + falling winter chimes
  playGlobeShake() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    // Swirling snow gust inside the dome
    triggerNoise(audioCtx, {
      startTime: t,
      duration: 1.15,
      filterType: 'bandpass',
      freqStart: 320,
      freqMid: 1450,
      freqEnd: 280,
      midPoint: 0.35,
      q: 1.7,
      attack: 0.14,
      gain: 0.16
    });
    triggerNoise(audioCtx, {
      startTime: t + 0.08,
      duration: 0.95,
      filterType: 'bandpass',
      freqStart: 900,
      freqMid: 2600,
      freqEnd: 740,
      midPoint: 0.42,
      q: 3.2,
      attack: 0.16,
      gain: 0.075
    });

    // Delicate cascading crystalline snow-globe music-box droplets
    const cascade = [1046.5, 1318.51, 1567.98, 1174.66, 1760.0, 2093.0];
    for (let i = 0; i < cascade.length; i++) {
      triggerBell(audioCtx, cascade[i], t + 0.06 + i * 0.075, 0.56, 0.068, (i - 2.5) * 4);
    }
  },

  // Airy sugar-glaze sparkle sweep for piping fresh royal icing
  playIcing() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    triggerNoise(audioCtx, {
      startTime: t,
      duration: 0.3,
      filterType: 'bandpass',
      freqStart: 1800,
      freqMid: 4800,
      freqEnd: 2600,
      midPoint: 0.45,
      q: 2.4,
      attack: 0.03,
      gain: 0.095
    });

    const sparkleNotes = [1318.51, 1567.98, 1975.53, 2637.02];
    for (let i = 0; i < sparkleNotes.length; i++) {
      triggerBell(audioCtx, sparkleNotes[i], t + i * 0.045, 0.28, 0.085, (i - 1.5) * 3);
    }
  },

  // Cozy hearth stoke puff + warm oven resonance + soft ember crackles
  playStoke() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    triggerNoise(audioCtx, {
      startTime: t,
      duration: 0.38,
      filterType: 'lowpass',
      freqStart: 240,
      freqMid: 760,
      freqEnd: 170,
      midPoint: 0.28,
      q: 1.4,
      attack: 0.04,
      gain: 0.19
    });

    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(115, t);
    osc.frequency.exponentialRampToValueAtTime(162, t + 0.11);
    osc.frequency.exponentialRampToValueAtTime(92, t + 0.34);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.11, t + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    osc.connect(env);
    env.connect(masterGain);
    osc.start(t);
    osc.stop(t + 0.38);

    for (let i = 0; i < 3; i++) {
      triggerNoise(audioCtx, {
        startTime: t + 0.07 + i * 0.075,
        duration: 0.018,
        filterType: 'highpass',
        freqStart: 3200 + i * 400,
        q: 1.5,
        attack: 0.002,
        gain: 0.055
      });
    }
  },

  // Playful cute Factory Droid salute chirp + springy hop
  playDroidHop() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, t);
    osc.frequency.exponentialRampToValueAtTime(920, t + 0.065);
    osc.frequency.exponentialRampToValueAtTime(740, t + 0.12);
    osc.frequency.exponentialRampToValueAtTime(1240, t + 0.18);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.12, t + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
    osc.connect(env);
    env.connect(masterGain);
    osc.start(t);
    osc.stop(t + 0.23);

    triggerBell(audioCtx, 1046.5, t + 0.09, 0.26, 0.1, 2);
  },

  // Warm Metric-Green cozy milestone completion chord
  playMilestone() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1174.66]; // C5 E5 G5 D6 (Cmaj9)
    for (let i = 0; i < notes.length; i++) {
      triggerBell(audioCtx, notes[i], t + i * 0.065, 0.56, 0.135, (i - 1.5) * 2);
    }
  },

  // Triumphant winter-engineering arpeggio when all 6 cozy milestones unlock the Golden Crown & Sleigh
  playCrownUnlock() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    const arp = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98, 2093.0];
    for (let i = 0; i < arp.length; i++) {
      triggerBell(audioCtx, arp[i], t + i * 0.078, 0.85, 0.145, (i - 3) * 2);
    }

    const padFreqs = [261.63, 392.0, 523.25];
    for (let p = 0; p < padFreqs.length; p++) {
      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      const lpf = audioCtx.createBiquadFilter();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(padFreqs[p], t);
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(920, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.065, t + 0.14);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
      osc.connect(lpf);
      lpf.connect(env);
      env.connect(masterGain);
      osc.start(t);
      osc.stop(t + 1.55);
    }
  },

  // Crisp mechanical camera shutter click + crystal snow-globe glint
  playSnapshot() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;

    // Two-stage mechanical shutter click
    triggerNoise(audioCtx, {
      startTime: t,
      duration: 0.022,
      filterType: 'bandpass',
      freqStart: 3100,
      freqEnd: 1500,
      q: 2.0,
      attack: 0.001,
      gain: 0.13
    });
    triggerNoise(audioCtx, {
      startTime: t + 0.055,
      duration: 0.028,
      filterType: 'bandpass',
      freqStart: 2200,
      freqEnd: 980,
      q: 1.8,
      attack: 0.001,
      gain: 0.11
    });
    triggerBell(audioCtx, 1567.98, t + 0.06, 0.28, 0.075, 0);
  },

  // Joyful holiday droid formation parade fanfare
  playParade() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const melody = [
      { f: 523.25, dt: 0.0, dur: 0.22, v: 0.13 },
      { f: 659.25, dt: 0.11, dur: 0.22, v: 0.14 },
      { f: 783.99, dt: 0.22, dur: 0.24, v: 0.15 },
      { f: 1046.5, dt: 0.33, dur: 0.28, v: 0.16 },
      { f: 880.0, dt: 0.46, dur: 0.22, v: 0.14 },
      { f: 1046.5, dt: 0.57, dur: 0.46, v: 0.17 }
    ];
    for (let i = 0; i < melody.length; i++) {
      const m = melody[i];
      triggerBell(audioCtx, m.f, t + m.dt, m.dur, m.v, 0);
    }
    const taps = [0.0, 0.22, 0.44, 0.57];
    for (let j = 0; j < taps.length; j++) {
      triggerNoise(audioCtx, {
        startTime: t + taps[j],
        duration: 0.032,
        filterType: 'bandpass',
        freqStart: 1450,
        freqEnd: 780,
        q: 2.0,
        attack: 0.002,
        gain: 0.065
      });
    }
  }
};
