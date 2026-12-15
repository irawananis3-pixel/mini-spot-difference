// Frame rendering: header HUD, both pictures, found markers, hint ring,
// counter dots, buttons and overlays. Scene art lives in scenes.js.
import { PANELS, LEVELS } from "./config.js";
import { state, level, remaining, grade } from "./game.js";
import { drawScene } from "./scenes.js";
import { muted } from "./audio.js";

export const BUTTONS = [
  { id: "hint", x: 32, y: 706, w: 190, h: 52, label: () => `💡 Hint (${state.hintsLeft})  [H]` },
  { id: "pause", x: 238, y: 706, w: 170, h: 52, label: () => state.paused ? "▶ Resume  [P]" : "⏸ Pause  [P]" },
  { id: "restart", x: 424, y: 706, w: 190, h: 52, label: () => "↻ Restart scene  [R]" },
  { id: "help", x: 630, y: 706, w: 170, h: 52, label: () => "? How to play" },
  { id: "mute", x: 816, y: 706, w: 150, h: 52, label: () => muted ? "🔇 Muted [M]" : "🔊 Sound [M]" },
  { id: "next", x: 982, y: 706, w: 266, h: 52, label: () => state.screen === "summary" ? "↻ Play again  [Enter]" : "Next scene →  [N]" },
];
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function text(c, s, x, y, size, col, align = "left", weight = 700) {
  c.font = `${weight} ${size}px system-ui, 'Segoe UI', sans-serif`;
  c.fillStyle = col; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y);
}

export function render(c, now) {
  const g = c.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, "#241b3d"); g.addColorStop(1, "#171126");
  c.fillStyle = g; c.fillRect(0, 0, 1280, 800);
  // decorative lantern dots in the header
  for (let i = 0; i < 26; i++) {
    c.globalAlpha = 0.16 + (i % 3) * 0.07;
    c.beginPath(); c.arc(24 + i * 50, 14 + (i % 2) * 9, 5, 0, Math.PI * 2);
    c.fillStyle = ["#ff5d5d", "#ffb84d", "#4dd0c4", "#ff8fb3"][i % 4]; c.fill();
  }
  c.globalAlpha = 1;
  text(c, "🏮 Lantern Market", 32, 48, 36, "#ffe8b3", "left", 900);
  text(c, "SPOT THE DIFFERENCE", 34, 82, 15, "#c9b8ff", "left", 800);
  text(c, `${level().name} — ${level().place}`, 34, 108, 17, "#efe9ff", "left", 600);

  // HUD pills
  const pill = (x, w, label, value, col = "#ffffff") => {
    rr(c, x, 34, w, 58, 14); c.fillStyle = "rgba(255,255,255,.09)"; c.fill();
    c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 1.5; c.stroke();
    text(c, label, x + w / 2, 50, 12, "#c9b8ff", "center", 800);
    text(c, value, x + w / 2, 74, 24, col, "center", 900);
  };
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, "0");
  pill(560, 150, "FOUND", `${state.found.size} / ${level().diffs.length}`, "#7CFC9A");
  pill(724, 150, "REMAINING", `${remaining()}`, remaining() ? "#ffd166" : "#7CFC9A");
  pill(888, 150, "TIME LEFT", `${mm}:${ss}`, secs <= 15 && state.screen === "play" ? "#ff7b7b" : "#ffffff");
  pill(1052, 196, "SCORE", `${state.score}`, "#ffe8b3");
  // time bar
  rr(c, 560, 102, 688, 10, 5); c.fillStyle = "rgba(255,255,255,.14)"; c.fill();
  const frac = Math.max(0, state.timeLeft / level().time);
  rr(c, 560, 102, 688 * frac, 10, 5); c.fillStyle = frac < 0.15 ? "#ff5d5d" : frac < 0.35 ? "#ffb84d" : "#4dd0c4"; c.fill();

  // pictures
  PANELS.forEach((p, i) => {
    c.save();
    c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 22; c.shadowOffsetY = 8;
    rr(c, p.x - 4, p.y - 4, p.w + 8, p.h + 8, 16); c.fillStyle = "#f7ead0"; c.fill();
    c.restore();
    c.save(); c.translate(p.x, p.y);
    rr(c, 0, 0, p.w, p.h, 12); c.clip();
    drawScene(c, level(), i === 1 ? new Set(level().diffs.map((d) => d.id)) : new Set());
    // found markers on BOTH pictures
    for (const d of level().diffs) {
      if (!state.found.has(d.id)) continue;
      const age = now - (state.foundAt[d.id] || 0);
      const pop = age < 350 ? 1 + 0.45 * (1 - age / 350) : 1;
      const r = Math.min(d.r, 40) * pop;
      c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
      c.strokeStyle = "#22e07a"; c.lineWidth = 6; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 2.5; c.stroke();
      c.beginPath(); c.arc(d.x + r * 0.72, d.y - r * 0.72, 14, 0, Math.PI * 2);
      c.fillStyle = "#22e07a"; c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 2.5; c.stroke();
      text(c, "✓", d.x + r * 0.72, d.y - r * 0.72 + 1, 17, "#07351c", "center", 900);
    }
    // hint ring
    if (state.hintId && now < state.hintUntil) {
      const d = level().diffs.find((v) => v.id === state.hintId);
      if (d) {
        const pulse = 52 + Math.sin(now / 160) * 9;
        c.beginPath(); c.arc(d.x, d.y, pulse, 0, Math.PI * 2);
        c.strokeStyle = "#ffd93d"; c.lineWidth = 5; c.setLineDash([12, 9]); c.stroke(); c.setLineDash([]);
        text(c, "💡", d.x, d.y - pulse - 14, 26, "#ffd93d", "center");
      }
    }
    // wrong marks
    state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 900);
    for (const m of state.wrongMarks) {
      if (m.panel !== i) continue;
      const a = 1 - (now - m.at) / 900;
      c.globalAlpha = a; c.strokeStyle = "#ff4757"; c.lineWidth = 6; c.lineCap = "round";
      c.beginPath();
      c.moveTo(m.x - 15, m.y - 15); c.lineTo(m.x + 15, m.y + 15);
      c.moveTo(m.x + 15, m.y - 15); c.lineTo(m.x - 15, m.y + 15); c.stroke();
      c.globalAlpha = 1;
    }
    // keyboard crosshair + mouse hover ring
    const focus = state.hover && state.hover.panel === i ? state.hover
      : (state.cursor.panel === i && state.screen === "play" ? state.cursor : null);
    if (focus && state.screen === "play" && !state.paused) {
      c.beginPath(); c.arc(focus.x, focus.y, 26, 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,255,255,.95)"; c.lineWidth = 3; c.stroke();
      c.beginPath(); c.arc(focus.x, focus.y, 30, 0, Math.PI * 2);
      c.strokeStyle = "rgba(20,16,40,.55)"; c.lineWidth = 1.6; c.stroke();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(focus.x, focus.y, 3, 0, Math.PI * 2); c.fill();
    }
    // score popups
    state.popups = state.popups.filter((p2) => now - p2.at < 1200);
    for (const p2 of state.popups) {
      if (p2.panel !== i) continue;
      const t = (now - p2.at) / 1200;
      c.globalAlpha = 1 - t;
      text(c, p2.text, p2.x, p2.y - t * 42, 24, p2.col, "center", 900);
      c.globalAlpha = 1;
    }
    c.restore();
    text(c, i === 0 ? "◀ ORIGINAL" : "CHANGED ▶", p.x + p.w / 2, p.y + p.h + 22, 14, "#c9b8ff", "center", 800);
  });

  // counter dots between the labels
  const total = level().diffs.length, dotW = total * 30;
  for (let i = 0; i < total; i++) {
    const x = 640 - dotW / 2 + 15 + i * 30, y = 670;
    c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2);
    c.fillStyle = i < state.found.size ? "#22e07a" : "rgba(255,255,255,.16)"; c.fill();
    c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 2; c.stroke();
    if (i < state.found.size) text(c, "✓", x, y + 1, 13, "#07351c", "center", 900);
  }
  if (now < state.messageUntil && state.screen === "play")
    text(c, state.message, 640, 694, 17, "#ffe8b3", "center", 700);

  // buttons
  for (const b of BUTTONS) {
    const active = b.id !== "next" || state.screen === "levelDone" || state.screen === "summary" || state.screen === "timeUp";
    rr(c, b.x, b.y, b.w, b.h, 13);
    c.fillStyle = b.id === "next" && active ? "#22b573" : "rgba(255,255,255,.1)"; c.fill();
    c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 1.5; c.stroke();
    text(c, b.label(), b.x + b.w / 2, b.y + b.h / 2, 16, active ? "#ffffff" : "rgba(255,255,255,.45)", "center", 800);
  }
  text(c, "Click either picture · Arrows + Enter to hunt by keyboard · Tab switches picture · 1–4 scenes", 640, 782, 14, "#9d8fc9", "center", 600);

  if (state.paused && state.screen === "play") overlay(c, "⏸ Paused", ["The lanterns wait for you.", "Press P or click Resume to keep hunting."]);
  if (state.help) overlay(c, "How to play", [
    "The two pictures look alike — but the right one has been changed.",
    "Click a difference in EITHER picture to mark it with a green ring.",
    "Keyboard: arrow keys move the ring, Tab switches picture, Enter marks.",
    "Wrong clicks cost 50 points and 5 seconds. Streaks earn bonus points.",
    "Hints (H) ring one unfound difference for 75 points — 3 per scene.",
    "Find them all before the timer dies. Leftover seconds become bonus.",
    "Scenes: Lantern Market → River at Dawn → Rooftops → Festival Harbour.",
    "", "Press ? or Esc to close.",
  ]);
  if (state.screen === "levelDone") overlay(c, `🎉 Scene complete!`, [
    `All ${level().diffs.length} differences found in ${level().name}.`,
    `Time bonus banked. Score so far: ${state.score}`,
    `Mistakes: ${state.mistakes} · Hints used: ${state.hintsUsed} · Best streak: ${state.bestStreak}`,
    "", `Next: ${LEVELS[state.levelIndex + 1].name} — ${LEVELS[state.levelIndex + 1].diffs.length} differences await.`,
    "Press N or click Next scene.",
  ]);
  if (state.screen === "timeUp") overlay(c, "🌙 The lanterns went out…", [
    `Time up in ${level().name}: you found ${state.found.size} of ${level().diffs.length}.`,
    `Score: ${state.score} · Mistakes: ${state.mistakes}`,
    "", "Press R to retry this scene, or N to move on.",
  ]);
  if (state.screen === "summary") summary(c);
}

function overlay(c, title, lines) {
  c.fillStyle = "rgba(14,10,28,.72)"; c.fillRect(0, 0, 1280, 800);
  const h = 130 + lines.length * 34;
  rr(c, 290, 400 - h / 2, 700, h, 22); c.fillStyle = "#2c2149"; c.fill();
  c.strokeStyle = "#ffb84d"; c.lineWidth = 3; c.stroke();
  text(c, title, 640, 400 - h / 2 + 52, 38, "#ffe8b3", "center", 900);
  lines.forEach((s, i) => text(c, s, 640, 400 - h / 2 + 104 + i * 34, 19, "#efe9ff", "center", 600));
}
function summary(c) {
  c.fillStyle = "rgba(14,10,28,.78)"; c.fillRect(0, 0, 1280, 800);
  rr(c, 300, 120, 680, 560, 24); c.fillStyle = "#2c2149"; c.fill();
  c.strokeStyle = "#ffb84d"; c.lineWidth = 3; c.stroke();
  text(c, "🏮 Festival Complete!", 640, 176, 40, "#ffe8b3", "center", 900);
  c.beginPath(); c.arc(640, 272, 52, 0, Math.PI * 2); c.fillStyle = "#ffd93d"; c.fill();
  c.strokeStyle = "#fff3d6"; c.lineWidth = 4; c.stroke();
  text(c, grade(), 640, 274, 56, "#5a3a00", "center", 900);
  const total = LEVELS.reduce((s, l) => s + l.diffs.length, 0);
  text(c, `You found ${state.totalFound} of ${total} differences`, 640, 352, 23, "#ffffff", "center", 800);
  text(c, `Final score  ${state.score}`, 640, 390, 30, "#7CFC9A", "center", 900);
  text(c, `Mistakes ${state.mistakes} · Hints ${state.hintsUsed} · Best streak ${state.bestStreak}`, 640, 428, 18, "#c9b8ff", "center", 700);
  state.levelResults.slice(-4).forEach((r, i) =>
    text(c, `${r.name}:  ${r.found}/${r.total} found${r.bonus ? `  ·  +${r.bonus} time bonus` : ""}`, 640, 472 + i * 32, 18, "#efe9ff", "center", 600));
  text(c, "Press Enter to play again", 640, 632, 19, "#ffd166", "center", 800);
}
