// scripts/smoke.mjs
// Static smoke-test for Kuis Edukasi Anak.
//
// Asserts:
//   1. index.html contains every DOM id the game wires up.
//   2. js/data/questions.js exports a `questions` tree with 3 categories x
//      3 levels, >= 10 questions per group, >= 90 total, every question has
//      exactly 4 options and an integer `answer` in [0, 3].
//
// Designed to run with Node >= 18 and optional jsdom. Exits 0 on success,
// 1 on failure.

import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '..');

const REQUIRED_IDS = [
  'screen-start',
  'screen-quiz',
  'screen-result',
  'category-select',
  'level-select',
  'btn-start',
  'btn-restart',
  'btn-home',
  'timer',
  'score',
  'progress',
  'question-text',
  'options',
  'final-score'
];

const failures = [];
const passes = [];

function ok(message) {
  passes.push(message);
  console.log(`  ok  ${message}`);
}

function fail(message) {
  failures.push(message);
  console.error(`  FAIL  ${message}`);
}

// --- 1. index.html DOM ids -------------------------------------------------

const indexPath = resolve(repoRoot, 'index.html');
let html = '';
try {
  html = readFileSync(indexPath, 'utf8');
  ok(`read ${indexPath}`);
} catch (err) {
  fail(`cannot read index.html: ${err.message}`);
}

// Prefer jsdom for a real parse; fall back to a regex scan when unavailable.
let usedJsdom = false;
if (html) {
  try {
    const jsdomMod = await import('jsdom');
    const { JSDOM } = jsdomMod;
    const dom = new JSDOM(html);
    const { document } = dom.window;
    usedJsdom = true;
    for (const id of REQUIRED_IDS) {
      if (document.getElementById(id)) {
        ok(`#${id} present (jsdom)`);
      } else {
        fail(`#${id} missing in index.html`);
      }
    }
    if (!document.querySelector('title')) {
      fail('index.html is missing a <title>');
    } else if (!/Kuis Edukasi Anak/i.test(document.querySelector('title').textContent)) {
      fail('index.html title should mention "Kuis Edukasi Anak"');
    } else {
      ok('index.html title mentions "Kuis Edukasi Anak"');
    }
  } catch (err) {
    console.warn('  warn  jsdom not available, falling back to regex scan');
    console.warn('         tip: run: npm install --no-save jsdom');
    for (const id of REQUIRED_IDS) {
      const re = new RegExp(`id=["']${id}["']`);
      if (re.test(html)) {
        ok(`#${id} present (regex)`);
      } else {
        fail(`#${id} missing in index.html`);
      }
    }
    if (/Kuis Edukasi Anak/i.test(html)) {
      ok('index.html mentions "Kuis Edukasi Anak"');
    } else {
      fail('index.html does not mention "Kuis Edukasi Anak"');
    }
  }
}

// --- 2. question bank ------------------------------------------------------

const dataPath = resolve(repoRoot, 'js/data/questions.js');
let mod;
try {
  mod = await import(pathToFileURL(dataPath).href);
  ok(`imported ${dataPath}`);
} catch (err) {
  fail(`failed to import questions.js: ${err.message}`);
}

const summaryRows = [];
let totalQuestions = 0;

if (mod) {
  const { questions, categories, levels } = mod;
  const expectedCategories = ['matematika', 'bahasa', 'ipa'];
  const expectedLevels = ['mudah', 'sedang', 'sulit'];

  if (!Array.isArray(categories) || expectedCategories.some((c) => !categories.includes(c))) {
    fail(`categories export missing expected values (got ${JSON.stringify(categories)})`);
  } else {
    ok('categories export contains matematika, bahasa, ipa');
  }

  if (!Array.isArray(levels) || expectedLevels.some((l) => !levels.includes(l))) {
    fail(`levels export missing expected values (got ${JSON.stringify(levels)})`);
  } else {
    ok('levels export contains mudah, sedang, sulit');
  }

  if (!questions || typeof questions !== 'object') {
    fail('questions export is not an object');
  } else {
    for (const c of expectedCategories) {
      if (!questions[c]) {
        fail(`questions.${c} missing`);
        continue;
      }
      for (const l of expectedLevels) {
        const arr = questions[c][l];
        if (!Array.isArray(arr)) {
          fail(`questions.${c}.${l} is not an array`);
          continue;
        }
        if (arr.length < 10) {
          fail(`questions.${c}.${l} has only ${arr.length} (need >= 10)`);
        } else {
          ok(`questions.${c}.${l}: ${arr.length}`);
        }
        totalQuestions += arr.length;
        summaryRows.push({ category: c, level: l, count: arr.length });

        arr.forEach((item, idx) => {
          const where = `${c}/${l}[${idx}]`;
          if (!item || typeof item !== 'object') {
            fail(`${where} is not an object`);
            return;
          }
          if (typeof item.q !== 'string' || item.q.trim() === '') {
            fail(`${where} has invalid .q`);
          }
          if (!Array.isArray(item.options) || item.options.length !== 4) {
            fail(`${where} .options must be an array of exactly 4 entries`);
          } else if (item.options.some((o) => typeof o !== 'string' || o.trim() === '')) {
            fail(`${where} every option must be a non-empty string`);
          }
          if (
            !Number.isInteger(item.answer) ||
            item.answer < 0 ||
            item.answer > 3
          ) {
            fail(`${where} .answer must be an integer in [0,3] (got ${item.answer})`);
          }
        });
      }
    }
  }

  if (totalQuestions < 90) {
    fail(`total questions ${totalQuestions} (need >= 90)`);
  } else {
    ok(`total questions: ${totalQuestions}`);
  }
}

// --- 3. node --check on game.js + main.js, and import wiring --------------

const jsFilesToCheck = [
  'js/game.js',
  'js/main.js',
];
for (const rel of jsFilesToCheck) {
  const abs = resolve(repoRoot, rel);
  const res = spawnSync('node', ['--check', abs], { encoding: 'utf8' });
  if (res.status === 0) {
    ok(`node --check ${rel}`);
  } else {
    const detail = (res.stderr || res.stdout || '').trim().split('\n')[0] || 'syntax error';
    fail(`node --check ${rel}: ${detail}`);
  }
}

try {
  const mainSrc = readFileSync(resolve(repoRoot, 'js/main.js'), 'utf8');
  const importsGame = /from\s+['"]\.\/game(?:\.js)?['"]/.test(mainSrc)
    || /import\s*\(\s*['"]\.\/game(?:\.js)?['"]\s*\)/.test(mainSrc);
  if (importsGame) {
    ok("js/main.js imports './game.js'");
  } else {
    fail("js/main.js must import from './game.js' (or './game')");
  }
} catch (err) {
  fail(`cannot read js/main.js: ${err.message}`);
}

// --- summary ---------------------------------------------------------------

console.log('');
console.log('Question-bank summary:');
console.log('  kategori      tingkat   jumlah');
console.log('  ------------  --------  ------');
for (const row of summaryRows) {
  console.log(
    `  ${row.category.padEnd(12)}  ${row.level.padEnd(8)}  ${String(row.count).padStart(6)}`
  );
}
console.log(`  ${'TOTAL'.padEnd(22)}  ${String(totalQuestions).padStart(6)}`);
console.log('');
console.log(`Checks passed: ${passes.length}`);
console.log(`Checks failed: ${failures.length}`);
console.log(`DOM parser:    ${usedJsdom ? 'jsdom' : 'regex fallback'}`);

if (failures.length > 0) {
  console.error('');
  console.error('Smoke test failed:');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log('');
console.log('Smoke test OK.');
process.exit(0);
