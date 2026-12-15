// Game state and rules: finding, hints, scoring, timer, level flow.
import { LEVELS, SCORE } from "./config.js";
import { sfx } from "./audio.js";

export const state = {
  screen: "play",           // play | levelDone | summary | timeUp
  levelIndex: 0, found: new Set(), foundAt: {}, hintsLeft: 3, hintId: null, hintUntil: 0,
  timeLeft: 0, score: 0, streak: 0, bestStreak: 0, mistakes: 0, hintsUsed: 0,
  totalFound: 0, message: "", messageUntil: 0, wrongMarks: [], popups: [],
  paused: false, help: false, startedAt: 0, elapsed: 0, unlocked: 1,
  cursor: { panel: 0, x: 296, y: 256 }, hover: null, lastTickSecond: -1,
  levelResults: [],
};
export const level = () => LEVELS[state.levelIndex];
export const remaining = () => level().diffs.length - state.found.size;

export function startLevel(i, keepScore = true) {
  if (!keepScore) { state.score = 0; state.totalFound = 0; }
  state.levelStartScore = state.score; state.levelStartFound = state.totalFound;
  state.levelIndex = i;
  state.found = new Set(); state.foundAt = {};
  state.hintsLeft = level().hints; state.hintId = null;
  state.timeLeft = level().time; state.streak = 0;
  state.screen = "play"; state.paused = false; state.wrongMarks = [];
  state.message = `Find ${level().diffs.length} differences — click either picture!`;
  state.messageUntil = performance.now() + 4200;
  if (!keepScore) { state.score = 0; state.mistakes = 0; state.hintsUsed = 0; state.totalFound = 0; state.elapsed = 0; state.levelResults = []; state.bestStreak = 0; }
}
export function say(text, ms = 3200) { state.message = text; state.messageUntil = performance.now() + ms; }

export function tryFind(panel, x, y) {
  if (state.screen !== "play" || state.paused) return "ignored";
  const hit = level().diffs.find((d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id); state.foundAt[hit.id] = performance.now();
    state.totalFound++; state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gain = SCORE.find + (state.streak - 1) * SCORE.streakStep;
    state.score += gain;
    state.popups.push({ panel, x: hit.x, y: hit.y - 34, text: `+${gain}`, at: performance.now(), col: "#7CFC9A" });
    if (state.hintId === hit.id) state.hintId = null;
    sfx.find(state.streak);
    if (remaining() === 0) return finishLevel();
    say(`${hit.label}. ${remaining()} to go!`);
    return "found";
  }
  // Already-found spot: gentle nudge, no penalty.
  if (level().diffs.some((d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r)) {
    say("Already found that one — keep hunting!"); return "already";
  }
  state.mistakes++; state.streak = 0;
  state.score = Math.max(0, state.score + SCORE.wrong);
  state.timeLeft = Math.max(0, state.timeLeft - SCORE.wrongSeconds);
  state.wrongMarks.push({ panel, x, y, at: performance.now() });
  state.popups.push({ panel, x, y: y - 26, text: `${SCORE.wrong} · −${SCORE.wrongSeconds}s`, at: performance.now(), col: "#ff7b7b" });
  sfx.wrong();
  say(`Not there! ${SCORE.wrong} points and −${SCORE.wrongSeconds} seconds.`);
  if (state.timeLeft <= 0) return timeUp();
  return "wrong";
}

export function useHint() {
  if (state.screen !== "play" || state.paused) return false;
  const open = level().diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return false;
  if (state.hintsLeft <= 0) { say("No hints left in this scene!"); sfx.wrong(); return false; }
  state.hintsLeft--; state.hintsUsed++;
  state.score = Math.max(0, state.score + SCORE.hint);
  state.hintId = open[0].id; state.hintUntil = performance.now() + 3600;
  sfx.hint();
  say(`Hint: look inside the pulsing ring (${SCORE.hint} pts). ${state.hintsLeft} hints left.`);
  return true;
}

function finishLevel() {
  const bonus = Math.ceil(state.timeLeft) * SCORE.secondBonus;
  state.score += bonus;
  state.levelResults.push({ name: level().name, found: state.found.size, total: level().diffs.length, bonus });
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.levelIndex + 2));
  if (state.levelIndex === LEVELS.length - 1) { state.screen = "summary"; sfx.fanfare(); }
  else { state.screen = "levelDone"; sfx.levelDone(); }
  return "levelDone";
}
function timeUp() {
  state.screen = "timeUp"; sfx.timeout();
  state.levelResults.push({ name: level().name, found: state.found.size, total: level().diffs.length, bonus: 0 });
  return "timeUp";
}
export function nextLevel() {
  if (state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
}
export function grade() {
  const total = LEVELS.reduce((s, l) => s + l.diffs.length, 0);
  const ratio = state.totalFound / total;
  if (ratio === 1 && state.mistakes <= 3 && state.hintsUsed <= 2) return "S";
  if (ratio >= 0.92) return "A";
  if (ratio >= 0.75) return "B";
  if (ratio >= 0.5) return "C";
  return "D";
}
export function tick(dt) {
  if (state.screen !== "play" || state.paused || state.help) return;
  state.elapsed += dt;
  state.timeLeft -= dt;
  const sec = Math.ceil(state.timeLeft);
  if (sec <= 10 && sec > 0 && sec !== state.lastTickSecond) { state.lastTickSecond = sec; sfx.tick(); }
  if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
}
