// Web Audio API beeps for correct/wrong/tick/finish feedback.
// Uses a single lazily-created AudioContext on first user gesture to
// comply with modern browser autoplay policies. Degrades to no-op when
// AudioContext is unavailable or unreachable (e.g. SSR or tests).

const MUTE_KEY = 'quiz.muted';

let audioCtx = null;
let muted = loadMutedFromStorage();

function loadMutedFromStorage() {
  try {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch (_err) {
    return false;
  }
}

function persistMuted(value) {
  try {
    if (typeof localStorage === 'undefined') return;
    if (value) {
      localStorage.setItem(MUTE_KEY, '1');
    } else {
      localStorage.removeItem(MUTE_KEY);
    }
  } catch (_err) {
    // storage disabled; keep in-memory state only
  }
}

function ensureCtx() {
  if (muted) return null;
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch (_err) {
      audioCtx = null;
      return null;
    }
  }
  if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
    try {
      audioCtx.resume();
    } catch (_err) {
      // ignore
    }
  }
  return audioCtx;
}

function beep(ctx, { freq, type = 'sine', start = 0, duration = 0.2, peak = 0.2 }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;

  const t0 = ctx.currentTime + start;
  const attack = 0.005;
  const release = Math.max(0.05, duration - attack);

  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + release);

  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + attack + release + 0.02);
}

// Call from a user-gesture handler (e.g. Mulai click) to lazily construct
// and resume the AudioContext so subsequent plays are allowed under modern
// browser autoplay policies. Safe to call repeatedly; returns true if the
// context is ready (or muted), false otherwise.
export function unlockAudio() {
  if (muted) return true;
  return Boolean(ensureCtx());
}

export function playCorrect() {
  const ctx = ensureCtx();
  if (!ctx) return;
  beep(ctx, { freq: 523.25, type: 'triangle', start: 0, duration: 0.16, peak: 0.22 });
  beep(ctx, { freq: 659.25, type: 'triangle', start: 0.14, duration: 0.22, peak: 0.22 });
}

export function playWrong() {
  const ctx = ensureCtx();
  if (!ctx) return;
  beep(ctx, { freq: 300, type: 'square', start: 0, duration: 0.18, peak: 0.18 });
  beep(ctx, { freq: 180, type: 'square', start: 0.16, duration: 0.24, peak: 0.18 });
}

export function playTick() {
  const ctx = ensureCtx();
  if (!ctx) return;
  beep(ctx, { freq: 880, type: 'sine', start: 0, duration: 0.08, peak: 0.12 });
}

export function playFinish() {
  const ctx = ensureCtx();
  if (!ctx) return;
  beep(ctx, { freq: 523.25, type: 'triangle', start: 0, duration: 0.18, peak: 0.22 });
  beep(ctx, { freq: 659.25, type: 'triangle', start: 0.16, duration: 0.18, peak: 0.22 });
  beep(ctx, { freq: 783.99, type: 'triangle', start: 0.32, duration: 0.28, peak: 0.22 });
}

export function setMuted(value) {
  muted = Boolean(value);
  persistMuted(muted);
  if (muted && audioCtx && typeof audioCtx.suspend === 'function') {
    try {
      audioCtx.suspend();
    } catch (_err) {
      // ignore
    }
  }
}

export function isMuted() {
  return muted;
}

export function toggleMuted() {
  setMuted(!muted);
  return muted;
}
