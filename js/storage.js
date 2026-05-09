// Thin localStorage wrapper under the `quiz.` namespace.
// Every call is wrapped in try/catch so the game still works when
// storage is disabled (e.g. Safari private mode, strict browser policy).

const NAMESPACE = 'quiz.';
const BEST_PREFIX = `${NAMESPACE}best.`;

function safeGet(key) {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(key);
  } catch (_err) {
    return null;
  }
}

function safeSet(key, value) {
  try {
    if (typeof localStorage === 'undefined') return false;
    localStorage.setItem(key, value);
    return true;
  } catch (_err) {
    return false;
  }
}

function safeKeys() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const keys = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key) keys.push(key);
    }
    return keys;
  } catch (_err) {
    return [];
  }
}

function bestKey(category, level) {
  return `${BEST_PREFIX}${category}.${level}`;
}

export function getBestScore(category, level) {
  const raw = safeGet(bestKey(category, level));
  if (raw == null) return 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}

export function setBestScore(category, level, score) {
  const next = Number(score);
  if (!Number.isFinite(next)) return false;
  const current = getBestScore(category, level);
  if (next <= current) return false;
  return safeSet(bestKey(category, level), String(next));
}

export function getAllBestScores() {
  const result = {};
  for (const key of safeKeys()) {
    if (!key.startsWith(BEST_PREFIX)) continue;
    const suffix = key.slice(BEST_PREFIX.length);
    const raw = safeGet(key);
    const n = Number(raw);
    if (Number.isFinite(n)) {
      result[suffix] = n;
    }
  }
  return result;
}

export function clearAllBestScores() {
  for (const key of safeKeys()) {
    if (!key.startsWith(BEST_PREFIX)) continue;
    try {
      localStorage.removeItem(key);
    } catch (_err) {
      // ignore
    }
  }
}
