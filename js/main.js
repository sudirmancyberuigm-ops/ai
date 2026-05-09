// DOM wiring entry point for Kuis Edukasi Anak.
// Owns the setInterval that drives game.tick() and all UI transitions.
// The state machine itself lives in js/game.js and is intentionally pure
// (no DOM, no timers) so the UI can pause/clear the interval at will.

import {
  QUESTIONS_PER_ROUND,
  TIME_PER_QUESTION,
  categories,
  levels,
} from './data/questions.js';
import { createGame } from './game.js';
import {
  playCorrect,
  playWrong,
  playFinish,
  unlockAudio,
  isMuted,
  setMuted,
} from './audio.js';
import {
  getBestScore,
  setBestScore,
  getAllBestScores,
} from './storage.js';

const CATEGORY_LABELS = {
  matematika: 'Matematika',
  bahasa: 'Bahasa Indonesia',
  ipa: 'IPA',
};

const LEVEL_LABELS = {
  mudah: 'Mudah',
  sedang: 'Sedang',
  sulit: 'Sulit',
};

// Pause between answer feedback and advancing to the next question.
const FEEDBACK_MS = 900;

const el = {
  screenStart: document.getElementById('screen-start'),
  screenQuiz: document.getElementById('screen-quiz'),
  screenResult: document.getElementById('screen-result'),
  categorySelect: document.getElementById('category-select'),
  levelSelect: document.getElementById('level-select'),
  btnStart: document.getElementById('btn-start'),
  btnRestart: document.getElementById('btn-restart'),
  btnHome: document.getElementById('btn-home'),
  btnMute: document.getElementById('btn-mute'),
  bestScoreList: document.getElementById('best-score-list'),
  quizCategory: document.getElementById('quiz-category'),
  quizLevel: document.getElementById('quiz-level'),
  timer: document.getElementById('timer'),
  score: document.getElementById('score'),
  progress: document.getElementById('progress'),
  questionText: document.getElementById('question-text'),
  options: document.getElementById('options'),
  feedback: document.getElementById('feedback'),
  finalScore: document.getElementById('final-score'),
  resultBest: document.getElementById('result-best'),
  resultMessage: document.getElementById('result-message'),
  questionCountText: document.getElementById('question-count-text'),
  timePerQuestion: document.getElementById('time-per-question'),
};

let game = null;
let tickInterval = null;
let pendingAdvance = null;
// Tracks whether the result screen for the current round has already been
// finalized (score persisted + finish sound played) so we don't do it twice.
let resultFinalizedForRound = false;

function setStartCopy() {
  if (el.questionCountText) {
    el.questionCountText.textContent = `${QUESTIONS_PER_ROUND} soal`;
  }
  if (el.timePerQuestion) {
    el.timePerQuestion.textContent = `${TIME_PER_QUESTION} detik`;
  }
}

function showScreen(screenId) {
  const screens = [el.screenStart, el.screenQuiz, el.screenResult];
  for (const s of screens) {
    if (!s) continue;
    if (s.id === screenId) {
      s.hidden = false;
    } else {
      s.hidden = true;
    }
  }
}

function renderBestScores() {
  if (!el.bestScoreList) return;
  const all = getAllBestScores();
  const entries = [];
  for (const c of categories) {
    for (const l of levels) {
      const key = `${c}.${l}`;
      if (all[key] != null) {
        entries.push({ category: c, level: l, score: all[key] });
      }
    }
  }
  el.bestScoreList.innerHTML = '';
  if (entries.length === 0) {
    const li = document.createElement('li');
    li.className = 'best-score-empty';
    li.textContent = 'Belum ada skor tersimpan. Main dulu yuk!';
    el.bestScoreList.appendChild(li);
    return;
  }
  entries.sort((a, b) => b.score - a.score);
  for (const e of entries) {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = `${CATEGORY_LABELS[e.category] || e.category} - ${LEVEL_LABELS[e.level] || e.level}`;
    const value = document.createElement('strong');
    value.textContent = String(e.score);
    li.appendChild(label);
    li.appendChild(value);
    el.bestScoreList.appendChild(li);
  }
}

function renderTimer(seconds) {
  if (!el.timer) return;
  el.timer.textContent = String(seconds);
  if (seconds <= 5) {
    el.timer.classList.add('urgent');
  } else {
    el.timer.classList.remove('urgent');
  }
}

function renderHeader(state) {
  if (el.quizCategory) {
    el.quizCategory.textContent = CATEGORY_LABELS[state.category] || state.category;
  }
  if (el.quizLevel) {
    el.quizLevel.textContent = LEVEL_LABELS[state.level] || state.level;
  }
  if (el.progress) {
    el.progress.textContent = `Soal ${state.index + 1} / ${state.questions.length}`;
  }
  if (el.score) {
    el.score.textContent = `Skor: ${state.score}`;
  }
}

function renderQuestion(state) {
  const q = state.questions[state.index];
  if (!q) return;
  renderHeader(state);
  renderTimer(state.remainingSeconds);
  if (el.questionText) {
    el.questionText.textContent = q.q;
  }
  if (el.feedback) {
    el.feedback.innerHTML = '';
  }
  if (el.options) {
    el.options.innerHTML = '';
    q.options.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.dataset.index = String(idx);
      btn.textContent = label;
      el.options.appendChild(btn);
    });
  }
}

function setFeedback(type, message) {
  if (!el.feedback) return;
  el.feedback.innerHTML = '';
  if (!type) return;
  const pill = document.createElement('span');
  pill.className = `pill-feedback ${type}`;
  pill.textContent = message;
  el.feedback.appendChild(pill);
}

function markOptions(state) {
  if (!el.options) return;
  const q = state.questions[state.index];
  if (!q) return;
  const buttons = el.options.querySelectorAll('button.option');
  buttons.forEach((btn) => {
    btn.disabled = true;
    const idx = Number(btn.dataset.index);
    if (idx === q.answer) {
      btn.classList.add('is-correct');
    }
    if (state.selectedIndex != null && idx === state.selectedIndex && idx !== q.answer) {
      btn.classList.add('is-wrong');
    }
  });
}

function clearTickInterval() {
  if (tickInterval != null) {
    clearInterval(tickInterval);
    tickInterval = null;
  }
}

function clearPendingAdvance() {
  if (pendingAdvance != null) {
    clearTimeout(pendingAdvance);
    pendingAdvance = null;
  }
}

function startTickInterval() {
  clearTickInterval();
  tickInterval = setInterval(() => {
    if (!game) return;
    game.tick();
  }, 1000);
}

function scheduleAdvance() {
  clearPendingAdvance();
  pendingAdvance = setTimeout(() => {
    pendingAdvance = null;
    if (!game) return;
    game.next();
  }, FEEDBACK_MS);
}

function finalizeResult(state) {
  if (resultFinalizedForRound) return;
  resultFinalizedForRound = true;

  const previousBest = getBestScore(state.category, state.level);
  const isNewBest = state.score > previousBest;
  if (isNewBest) {
    setBestScore(state.category, state.level, state.score);
  }

  if (el.finalScore) {
    el.finalScore.textContent = String(state.score);
  }
  if (el.resultBest) {
    if (isNewBest) {
      el.resultBest.textContent = 'Rekor Baru!';
    } else {
      el.resultBest.textContent = `Skor terbaik: ${previousBest}`;
    }
  }
  if (el.resultMessage) {
    if (state.score >= 700) {
      el.resultMessage.textContent = 'Keren sekali!';
    } else if (state.score >= 400) {
      el.resultMessage.textContent = 'Hebat!';
    } else {
      el.resultMessage.textContent = 'Coba lagi ya!';
    }
  }
  playFinish();
}

function onGameState(state) {
  if (state.phase === 'quiz') {
    // If the latest transition was entering a fresh question (not answered)
    // we render a full question view. When answered we only update header +
    // timer and highlight the selected/correct options.
    if (!state.answered && state.selectedIndex == null && state.remainingSeconds === TIME_PER_QUESTION) {
      renderQuestion(state);
      return;
    }
    renderHeader(state);
    renderTimer(state.remainingSeconds);

    if (state.answered) {
      // Handle the first transition into an "answered" state for this
      // question: play audio, highlight, schedule advance. Subsequent tick
      // events (none should fire since game.tick() no-ops when answered)
      // are ignored by the pendingAdvance guard.
      if (pendingAdvance == null) {
        markOptions(state);
        if (state.lastResult === 'correct') {
          setFeedback('correct', 'Benar!');
          playCorrect();
        } else if (state.lastResult === 'timeout') {
          setFeedback('wrong', 'Waktu habis!');
          playWrong();
        } else {
          setFeedback('wrong', 'Belum tepat');
          playWrong();
        }
        scheduleAdvance();
      }
    }
  } else if (state.phase === 'result') {
    clearTickInterval();
    clearPendingAdvance();
    finalizeResult(state);
    showScreen('screen-result');
  }
}

function startRound(category, level) {
  clearTickInterval();
  clearPendingAdvance();
  resultFinalizedForRound = false;
  game = createGame({ category, level, onState: onGameState });
  game.start();
  showScreen('screen-quiz');
  renderQuestion(game.state);
  startTickInterval();
}

function goHome() {
  clearTickInterval();
  clearPendingAdvance();
  game = null;
  resultFinalizedForRound = false;
  renderBestScores();
  showScreen('screen-start');
}

function syncMuteButton() {
  if (!el.btnMute) return;
  el.btnMute.setAttribute('aria-pressed', isMuted() ? 'true' : 'false');
}

function onStartClick() {
  // Lazy-create the AudioContext from within a user gesture so the browser
  // allows subsequent beep playback (Chrome/Safari autoplay policy).
  unlockAudio();
  const category = el.categorySelect ? el.categorySelect.value : 'matematika';
  const level = el.levelSelect ? el.levelSelect.value : 'mudah';
  startRound(category, level);
}

function onOptionsClick(ev) {
  const target = ev.target;
  if (!target || !(target instanceof HTMLElement)) return;
  const btn = target.closest('button.option');
  if (!btn || !el.options || !el.options.contains(btn)) return;
  if (btn.disabled) return;
  if (!game || game.state.phase !== 'quiz' || game.state.answered) return;
  // Defense-in-depth audio unlock: covers keyboard-first flows where Mulai
  // was activated via Enter and may not have unlocked on some browsers.
  unlockAudio();
  const idx = Number(btn.dataset.index);
  if (!Number.isInteger(idx)) return;
  game.answer(idx);
}

function onRestartClick() {
  if (!game) {
    onStartClick();
    return;
  }
  const { category, level } = game.state;
  startRound(category, level);
}

function onMuteClick() {
  setMuted(!isMuted());
  syncMuteButton();
}

function init() {
  setStartCopy();
  renderBestScores();
  syncMuteButton();
  if (el.btnStart) el.btnStart.addEventListener('click', onStartClick);
  if (el.btnRestart) el.btnRestart.addEventListener('click', onRestartClick);
  if (el.btnHome) el.btnHome.addEventListener('click', goHome);
  if (el.btnMute) el.btnMute.addEventListener('click', onMuteClick);
  if (el.options) el.options.addEventListener('click', onOptionsClick);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
