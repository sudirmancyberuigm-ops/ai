// Pure state machine for Kuis Edukasi Anak.
// Exposes a createGame() factory that manages the start -> quiz -> result
// flow. No DOM, no timers; the UI layer (js/main.js) drives tick() on a
// setInterval so timers remain controllable from the UI.

import {
  questions,
  QUESTIONS_PER_ROUND,
  TIME_PER_QUESTION,
} from './data/questions.js';

// Fisher-Yates shuffle. Returns a new array so the source stays untouched.
function shuffle(source) {
  const a = source.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createGame({ category, level, onState } = {}) {
  const state = {
    phase: 'start',
    category,
    level,
    questions: [],
    index: 0,
    score: 0,
    remainingSeconds: TIME_PER_QUESTION,
    selectedIndex: null,
    answered: false,
    // 'correct' | 'wrong' | 'timeout' | null
    lastResult: null,
  };

  function emit() {
    if (typeof onState === 'function') {
      try {
        onState(state);
      } catch (_err) {
        // swallow listener errors so game state stays consistent
      }
    }
  }

  function currentQuestion() {
    return state.questions[state.index] || null;
  }

  function pickQuestions() {
    const byCategory = questions[state.category];
    const pool = byCategory ? byCategory[state.level] : null;
    if (!Array.isArray(pool) || pool.length === 0) return [];
    return shuffle(pool).slice(0, QUESTIONS_PER_ROUND);
  }

  function resetQuestionState() {
    state.remainingSeconds = TIME_PER_QUESTION;
    state.answered = false;
    state.selectedIndex = null;
    state.lastResult = null;
  }

  function start() {
    state.questions = pickQuestions();
    state.index = 0;
    state.score = 0;
    resetQuestionState();
    state.phase = 'quiz';
    emit();
  }

  function answer(optionIndex) {
    if (state.phase !== 'quiz' || state.answered) return;
    const q = currentQuestion();
    if (!q) return;
    const idx = Number(optionIndex);
    state.answered = true;
    state.selectedIndex = Number.isInteger(idx) ? idx : null;
    if (state.selectedIndex === q.answer) {
      state.score += 100 + state.remainingSeconds * 5;
      state.lastResult = 'correct';
    } else {
      state.lastResult = 'wrong';
    }
    emit();
  }

  function tick() {
    if (state.phase !== 'quiz') return;
    if (state.answered) return;
    if (state.remainingSeconds > 0) {
      state.remainingSeconds -= 1;
    }
    if (state.remainingSeconds <= 0) {
      state.remainingSeconds = 0;
      state.answered = true;
      state.selectedIndex = null;
      state.lastResult = 'timeout';
    }
    emit();
  }

  function next() {
    if (state.phase !== 'quiz') return;
    if (state.index + 1 >= state.questions.length) {
      state.phase = 'result';
    } else {
      state.index += 1;
      resetQuestionState();
    }
    emit();
  }

  function restart(overrides = {}) {
    if (overrides.category) state.category = overrides.category;
    if (overrides.level) state.level = overrides.level;
    start();
  }

  return {
    get state() {
      return state;
    },
    currentQuestion,
    start,
    answer,
    tick,
    next,
    restart,
  };
}
