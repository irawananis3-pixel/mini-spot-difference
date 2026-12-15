// Lantern Market — Spot the Difference. Entry point: canvas loop,
// mouse + keyboard input, buttons, and the shot/test query hooks.
import { PANELS, LEVELS } from "./config.js";
import { state, startLevel, tryFind, useHint, nextLevel, tick, say } from "./game.js";
import { render, BUTTONS } from "./render.js";
import { sfx, toggleMute } from "./audio.js";
import { applyShot, runTest } from "./shots.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");
const params = new URLSearchParams(location.search);

function announce() {
  status.textContent = `${LEVELS[state.levelIndex].name}: ${state.found.size} found, ` +
    `${LEVELS[state.levelIndex].diffs.length - state.found.size} remaining, score ${state.score}`;
}
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * 1280, y: (e.clientY - r.top) / r.height * 800 };
}
function panelAt(x, y) {
  for (let i = 0; i < 2; i++) {
    const p = PANELS[i];
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h)
      return { panel: i, x: x - p.x, y: y - p.y };
  }
  return null;
}
function pressButton(id) {
  sfx.unlock(); sfx.click();
  if (id === "hint") useHint();
  else if (id === "pause") { state.paused = !state.paused; }
  else if (id === "restart") { state.score = state.levelStartScore ?? 0; state.totalFound = state.levelStartFound ?? 0; startLevel(state.levelIndex); }
  else if (id === "help") state.help = !state.help;
  else if (id === "mute") say(toggleMute() ? "Sound off." : "Sound on.");
  else if (id === "next") {
    if (state.screen === "summary") startLevel(0, false);
    else if (state.screen === "levelDone" || state.screen === "timeUp") nextLevel();
    else say("Find every difference first — or press R to restart the scene.");
  }
  announce();
}
canvas.addEventListener("pointermove", (e) => {
  const { x, y } = toGame(e);
  state.hover = panelAt(x, y);
  if (state.hover) state.cursor = { ...state.hover };
});
canvas.addEventListener("pointerdown", (e) => {
  sfx.unlock();
  const { x, y } = toGame(e);
  const b = BUTTONS.find((v) => x >= v.x && x <= v.x + v.w && y >= v.y && y <= v.y + v.h);
  if (b) { pressButton(b.id); return; }
  if (state.help) { state.help = false; return; }
  if (state.screen === "levelDone" || state.screen === "timeUp") { pressButton("next"); return; }
  if (state.screen === "summary") { pressButton("next"); return; }
  const hit = panelAt(x, y);
  if (hit) { state.cursor = { ...hit }; tryFind(hit.panel, hit.x, hit.y); announce(); }
});
window.addEventListener("keydown", (e) => {
  const k = e.key;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "Tab"].includes(k)) e.preventDefault();
  sfx.unlock();
  const step = e.shiftKey ? 42 : 16;
  if (k === "ArrowLeft") state.cursor.x = Math.max(8, state.cursor.x - step);
  else if (k === "ArrowRight") state.cursor.x = Math.min(584, state.cursor.x + step);
  else if (k === "ArrowUp") state.cursor.y = Math.max(8, state.cursor.y - step);
  else if (k === "ArrowDown") state.cursor.y = Math.min(504, state.cursor.y + step);
  else if (k === "Tab") { state.cursor.panel = 1 - state.cursor.panel; say(state.cursor.panel ? "Hunting in the CHANGED picture." : "Hunting in the ORIGINAL picture."); }
  else if (k === "Enter" || k === " ") {
    if (state.screen !== "play") pressButton("next");
    else { tryFind(state.cursor.panel, state.cursor.x, state.cursor.y); announce(); }
  }
  else if (k === "h" || k === "H") pressButton("hint");
  else if (k === "p" || k === "P") pressButton("pause");
  else if (k === "r" || k === "R") pressButton("restart");
  else if (k === "m" || k === "M") pressButton("mute");
  else if (k === "n" || k === "N") pressButton("next");
  else if (k === "?" || k === "Escape") state.help = k === "?" ? !state.help : false;
  else if (["1", "2", "3", "4"].includes(k)) {
    const i = Number(k) - 1;
    if (i < state.unlocked) startLevel(i);
    else say("Finish the earlier scenes to unlock that one.");
  }
  state.hover = null;
});

if (params.get("shot")) applyShot(params.get("shot"));
else startLevel(0, false);
if (params.get("test")) runTest();
announce();
window.__lanternMarket = state;

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!params.get("shot")) tick(dt);
  render(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
