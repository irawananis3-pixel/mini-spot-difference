// Procedural scene painting. Every scene is drawn twice: once plain
// (left picture) and once with its difference ids switched on (right).
// All art is original canvas drawing — no image files at all.

function seeded(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
function poly(c, pts, fill) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill(); }
function line(c, x1, y1, x2, y2, col, w = 2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.stroke(); }
function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
function stars(c, n, seed, ymax = 220) {
  for (let i = 0; i < n; i++) {
    const x = seeded(seed + i) * 592, y = seeded(seed + i + 500) * ymax;
    c.globalAlpha = 0.35 + seeded(seed + i + 900) * 0.6;
    circ(c, x, y, 1 + seeded(seed + i + 1300) * 1.6, "#fff7d6");
  }
  c.globalAlpha = 1;
}
function lantern(c, x, y, r, col, glow = true) {
  if (glow) { const g = c.createRadialGradient(x, y, 2, x, y, r * 3.2); g.addColorStop(0, col + "55"); g.addColorStop(1, col + "00"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.2, 0, Math.PI * 2); c.fill(); }
  ell(c, x, y, r * 0.82, r, col);
  c.strokeStyle = "rgba(0,0,0,.28)"; c.lineWidth = 1.4;
  [-0.45, 0, 0.45].forEach((k) => { c.beginPath(); c.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))), r, 0, 0, Math.PI * 2); c.stroke(); });
  c.fillStyle = "#3a2415"; c.fillRect(x - r * 0.34, y - r - 4, r * 0.68, 5); c.fillRect(x - r * 0.34, y + r - 1, r * 0.68, 5);
  line(c, x, y + r + 4, x, y + r + 13, "#e8b64c", 2);
}
function cat(c, x, y, s, col = "#e8913a") {
  ell(c, x, y, 30 * s, 17 * s, col);                       // body
  circ(c, x + 27 * s, y - 13 * s, 14 * s, col);            // head
  poly(c, [[x + 17 * s, y - 24 * s], [x + 21 * s, y - 37 * s], [x + 28 * s, y - 25 * s]], col);
  poly(c, [[x + 30 * s, y - 26 * s], [x + 37 * s, y - 37 * s], [x + 39 * s, y - 22 * s]], col);
  c.beginPath(); c.arc(x - 34 * s, y - 14 * s, 17 * s, Math.PI * 0.9, Math.PI * 1.9);
  c.strokeStyle = col; c.lineWidth = 7 * s; c.lineCap = "round"; c.stroke(); // tail
  [-18, -4, 12, 24].forEach((dx) => line(c, x + dx * s, y + 12 * s, x + dx * s, y + 24 * s, col, 6 * s));
  circ(c, x + 32 * s, y - 15 * s, 2.2 * s, "#241a12");
  c.strokeStyle = "rgba(120,60,20,.55)"; c.lineWidth = 3 * s;
  [-14, -2, 10].forEach((dx) => { c.beginPath(); c.moveTo(x + dx * s, y - 15 * s); c.lineTo(x + (dx + 3) * s, y - 3 * s); c.stroke(); });
}
function person(c, x, y, s, shirt, skin = "#dcaa7c", hijab = null) {
  if (hijab) { circ(c, x, y - 26 * s, 15 * s, hijab); }
  circ(c, x, y - 25 * s, 11 * s, skin);
  rr(c, x - 13 * s, y - 13 * s, 26 * s, 34 * s, 8 * s); c.fillStyle = shirt; c.fill();
  line(c, x - 13 * s, y - 6 * s, x - 22 * s, y + 12 * s, shirt, 7 * s);
  line(c, x + 13 * s, y - 6 * s, x + 22 * s, y + 12 * s, shirt, 7 * s);
}

/* ---------------- 1 · Lantern Market ---------------- */
function market(c, d) {
  grad(c, 0, 0, 592, 512, [[0, "#1c2148"], [0.55, "#43305e"], [1, "#6b3a52"]]);
  stars(c, 70, 11, 200);
  // moon (diff)
  circ(c, 512, 60, 30, "#f7ead0"); circ(c, 502, 52, 6, "#e6d3ab"); circ(c, 522, 70, 4, "#e6d3ab");
  if (d.has("moon")) circ(c, 528, 50, 27, "#232452");
  // rooftops silhouette + lit windows (one diff)
  c.fillStyle = "#241b3d";
  [[0, 150, 120, 130], [110, 128, 130, 152], [330, 138, 140, 142], [460, 158, 132, 122]].forEach(([x, y, w, h]) => c.fillRect(x, y, w, h));
  poly(c, [[-6, 152], [60, 112], [126, 152]], "#1a1330"); poly(c, [[104, 130], [175, 92], [246, 130]], "#1a1330");
  poly(c, [[324, 140], [400, 100], [476, 140]], "#1a1330"); poly(c, [[454, 160], [526, 122], [598, 160]], "#1a1330");
  const win = (x, y, lit) => { c.fillStyle = lit ? "#ffd76a" : "#2e2a4a"; c.fillRect(x, y, 24, 30); c.strokeStyle = "#17112c"; c.lineWidth = 3; c.strokeRect(x, y, 24, 30); line(c, x + 12, y, x + 12, y + 30, "#17112c", 2); };
  win(52, 161, !d.has("window")); win(150, 150, true); win(392, 158, true); win(510, 186, true); win(196, 196, false);
  // string lanterns
  const cols = ["#ff5d5d", "#ffb84d", "#4dd0c4", "#ff8fb3", "#ffe066"];
  for (let row = 0; row < 2; row++) {
    const y0 = 66 + row * 52;
    c.beginPath(); c.moveTo(-10, y0 - 18); c.quadraticCurveTo(296, y0 + 42, 602, y0 - 18);
    c.strokeStyle = "rgba(20,14,34,.8)"; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9, x = -10 + t * 612;
      const y = (1 - t) * (1 - t) * (y0 - 18) + 2 * (1 - t) * t * (y0 + 42) + t * t * (y0 - 18);
      if (row === 0 && i === 4) continue; // big centre lantern below
      line(c, x, y, x, y + 8, "#17112c", 2);
      lantern(c, x, y + 20, 11, cols[(i + row * 2) % cols.length], false);
    }
  }
  line(c, 296, 62, 296, 78, "#17112c", 2);
  lantern(c, 296, 104, 25, d.has("lantern") ? "#2ec4b6" : "#ff4d4d");
  // ground
  grad(c, 0, 408, 592, 104, [[0, "#4a3350"], [1, "#2e1f38"]]);
  for (let i = 0; i < 46; i++) ell(c, seeded(i + 77) * 592, 420 + seeded(i + 177) * 84, 16 + seeded(i + 277) * 14, 5, "rgba(255,220,180,.07)");
  // stalls
  const stall = (x, awnA, awnB, sign, goods) => {
    c.fillStyle = "#5a3a26"; c.fillRect(x, 300, 150, 112);
    c.fillStyle = "#6e472c"; c.fillRect(x, 300, 150, 14);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? awnA : awnB; poly(c, [[x - 8 + i * 27.6, 252], [x + 19.6 + i * 27.6, 252], [x + 12 + i * 27.6, 292], [x - 15 + i * 27.6, 292]], c.fillStyle); }
    line(c, x + 4, 292, x + 4, 412, "#3d2716", 6); line(c, x + 146, 292, x + 146, 412, "#3d2716", 6);
    rr(c, x + 28, 254, 94, 34, 6); c.fillStyle = "#fff3d6"; c.fill(); c.strokeStyle = "#8a5a2b"; c.lineWidth = 3; c.stroke();
    c.fillStyle = "#7a2e1d"; c.font = "900 24px system-ui, sans-serif"; c.textAlign = "center"; c.fillText(sign, x + 75, 279);
    goods(x);
  };
  stall(28, "#e63946", "#fff3d6", d.has("sign") ? "SOTO" : "SATE", (x) => {
    person(c, x + 112, 342, 0.9, "#2a9d8f");
    for (let i = 0; i < 5; i++) { line(c, x + 18 + i * 13, 352, x + 26 + i * 13, 322, "#d9a05b", 3); circ(c, x + 24 + i * 13, 330, 6, "#a8542a"); circ(c, x + 21 + i * 13, 340, 6, "#c46a35"); }
    ell(c, x + 44, 376, 34, 12, "#374151"); ell(c, x + 44, 371, 30, 9, "#f59e0b");
    lantern(c, x + 16, 316, 10, "#ffb84d", false);
  });
  stall(221, "#2a9d8f", "#fff3d6", "KOPI", (x) => {
    person(c, x + 38, 342, 0.9, "#e76f51", "#c98d5f", "#f4a261");
    for (let i = 0; i < 4; i++) { rr(c, x + 78 + i * 17, 338, 13, 26, 3); c.fillStyle = ["#e63946", "#ffb84d", "#4dd0c4", "#ff8fb3"][i]; c.fill(); }
    ell(c, x + 104, 382, 30, 10, "#5a3a26"); circ(c, x + 92, 374, 9, "#fff"); circ(c, x + 112, 374, 9, "#fff");
    lantern(c, x + 136, 316, 10, "#ff8fb3", false);
  });
  stall(414, "#7b5ea7", "#ffe8c9", "BUAH", (x) => {
    person(c, x + 112, 342, 0.9, "#e9c46a");
    const pile = (px, col) => { for (let i = 0; i < 7; i++) circ(c, px + (i % 4) * 15, 366 - Math.floor(i / 4) * 13, 9, col); };
    pile(x + 16, "#ff8c42"); pile(x + 76, "#e63946");
    lantern(c, x + 16, 316, 10, "#4dd0c4", false);
  });
  // crates, shoppers, cat, bicycle
  [[196, 438], [196, 404], [230, 438]].forEach(([x, y]) => { c.fillStyle = "#8a5a2b"; c.fillRect(x, y, 34, 34); c.strokeStyle = "#5a3a1a"; c.lineWidth = 3; c.strokeRect(x, y, 34, 34); line(c, x, y, x + 34, y + 34, "#5a3a1a", 2); });
  person(c, 318, 448, 1.15, "#4361ee"); person(c, 356, 452, 1.0, "#ef476f", "#dcaa7c", "#ffd166");
  if (!d.has("cat")) cat(c, 152, 448, 1);
  else ell(c, 152, 470, 36, 7, "rgba(0,0,0,.25)");
  // bicycle with flower basket (diff)
  const bx = 492, by = 452;
  [[bx - 34, by], [bx + 38, by]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2); c.strokeStyle = "#dfe6f2"; c.lineWidth = 4; c.stroke(); circ(c, x, y, 4, "#dfe6f2"); });
  line(c, bx - 34, by, bx - 2, by - 34, "#ffcf5c", 5); line(c, bx - 2, by - 34, bx + 38, by, "#ffcf5c", 5);
  line(c, bx - 2, by - 34, bx + 6, by - 2, "#ffcf5c", 5); line(c, bx - 34, by, bx + 6, by - 2, "#ffcf5c", 5);
  line(c, bx + 30, by - 40, bx + 38, by, "#dfe6f2", 4); line(c, bx + 20, by - 46, bx + 40, by - 46, "#dfe6f2", 5);
  line(c, bx - 12, by - 40, bx - 2, by - 34, "#dfe6f2", 4); rr(c, bx - 22, by - 46, 22, 7, 3); c.fillStyle = "#7a4a21"; c.fill();
  poly(c, [[bx + 34, by - 44], [bx + 58, by - 44], [bx + 53, by - 18], [bx + 38, by - 18]], "#b07a3f");
  if (!d.has("basket")) for (let i = 0; i < 6; i++) { circ(c, bx + 38 + (i % 3) * 9, by - 52 - Math.floor(i / 3) * 9, 6, ["#ff5d8f", "#ffd166", "#ff8fb3"][i % 3]); }
}

/* ---------------- 2 · River at Dawn ---------------- */
function river(c, d) {
  grad(c, 0, 0, 592, 300, [[0, "#8ec9e8"], [0.6, "#f7d9a8"], [1, "#ffc98f"]]);
  // sun (diff: colour)
  const sunCol = d.has("sun") ? "#ff7eb6" : "#ffb347";
  const g = c.createRadialGradient(108, 88, 6, 108, 88, 90); g.addColorStop(0, sunCol + "cc"); g.addColorStop(1, sunCol + "00");
  c.fillStyle = g; c.beginPath(); c.arc(108, 88, 90, 0, Math.PI * 2); c.fill();
  circ(c, 108, 88, 34, sunCol); circ(c, 108, 88, 27, d.has("sun") ? "#ffa8cc" : "#ffd166");
  // clouds + birds
  const cloud = (x, y, s) => { ell(c, x, y, 44 * s, 15 * s, "rgba(255,255,255,.92)"); ell(c, x - 26 * s, y + 5 * s, 28 * s, 11 * s, "rgba(255,255,255,.92)"); ell(c, x + 28 * s, y + 5 * s, 30 * s, 12 * s, "rgba(255,255,255,.92)"); };
  cloud(300, 66, 1); cloud(492, 104, 0.8); cloud(196, 128, 0.65);
  [[392, 60], [424, 48], [452, 66]].forEach(([x, y]) => { c.beginPath(); c.arc(x - 9, y, 9, Math.PI * 1.15, Math.PI * 1.85); c.arc(x + 9, y, 9, Math.PI * 1.15, Math.PI * 1.85); c.strokeStyle = "#4a5a72"; c.lineWidth = 3; c.stroke(); });
  // mountains
  poly(c, [[0, 300], [130, 168], [260, 300]], "#7d9bb5"); poly(c, [[180, 300], [340, 140], [500, 300]], "#6889a8");
  poly(c, [[404, 300], [516, 196], [592, 300]], "#7d9bb5");
  poly(c, [[316, 164], [340, 140], [364, 164], [348, 158], [338, 168], [328, 156]], "#ffffff");
  // far bank + bridge with lamp (diff)
  c.fillStyle = "#5d8a5a"; c.fillRect(0, 288, 592, 26);
  c.beginPath(); c.arc(414, 300, 86, Math.PI, 0); c.strokeStyle = "#8a5a2b"; c.lineWidth = 13; c.stroke();
  c.beginPath(); c.arc(414, 300, 86, Math.PI, 0); c.strokeStyle = "#a8743c"; c.lineWidth = 5; c.stroke();
  for (let i = 0; i <= 6; i++) { const a = Math.PI + (i / 6) * Math.PI; line(c, 414 + Math.cos(a) * 86, 300 + Math.sin(a) * 86, 414 + Math.cos(a) * 86, 300, "#6e472c", 4); }
  line(c, 414, 214, 414, 196, "#4a3220", 5);
  if (!d.has("bridge-lamp")) lantern(c, 414, 196, 14, "#ffd166");
  else { ell(c, 414, 196, 11, 14, "#9aa5b1"); c.fillStyle = "#4a3220"; c.fillRect(409, 178, 10, 5); }
  // hut (window diff)
  c.fillStyle = "#a8743c"; c.fillRect(462, 228, 86, 68);
  poly(c, [[452, 232], [505, 192], [558, 232]], "#7a3b2e");
  c.fillStyle = d.has("hut-window") ? "#3d4a5a" : "#ffd76a"; c.fillRect(488, 234, 28, 28);
  c.strokeStyle = "#5a3a1a"; c.lineWidth = 3; c.strokeRect(488, 234, 28, 28); line(c, 502, 234, 502, 262, "#5a3a1a", 2);
  c.fillStyle = "#5a3a1a"; c.fillRect(526, 252, 18, 44);
  // fruit tree (diff)
  line(c, 80, 300, 80, 238, "#6e472c", 11); line(c, 80, 258, 48, 228, "#6e472c", 7); line(c, 80, 252, 114, 224, "#6e472c", 7);
  [[80, 208, 48], [44, 232, 32], [116, 230, 34]].forEach(([x, y, r]) => circ(c, x, y, r, "#4e9a51"));
  [[62, 196], [96, 188], [80, 226], [44, 238], [116, 240], [70, 246]].forEach(([x, y]) => { if (!d.has("fruit")) circ(c, x, y, 8, "#ff8c42"); });
  // river
  grad(c, 0, 312, 592, 200, [[0, "#5fb4c9"], [1, "#2e7d9b"]]);
  for (let i = 0; i < 34; i++) { const y = 326 + seeded(i + 31) * 172, x = seeded(i + 131) * 540; line(c, x, y, x + 26 + seeded(i + 231) * 30, y, "rgba(255,255,255,.35)", 3); }
  ell(c, 108, 356, 44, 7, d.has("sun") ? "rgba(255,126,182,.5)" : "rgba(255,179,71,.55)");
  ell(c, 108, 386, 30, 6, "rgba(255,209,102,.4)"); ell(c, 108, 416, 20, 5, "rgba(255,209,102,.3)");
  // sailboat (sail stripe diff)
  line(c, 298, 348, 298, 216, "#6e472c", 6);
  poly(c, [[304, 222], [304, 340], [368, 340]], "#fff8ea");
  poly(c, [[292, 238], [292, 340], [240, 340]], "#f3e5c8");
  c.save(); c.beginPath(); c.moveTo(304, 222); c.lineTo(304, 340); c.lineTo(368, 340); c.closePath(); c.clip();
  c.fillStyle = d.has("sail") ? "#4361ee" : "#e63946"; c.fillRect(304, 262, 70, 24); c.restore();
  poly(c, [[232, 348], [374, 348], [350, 384], [256, 384]], "#b3543a");
  c.fillStyle = "#8a3b28"; c.fillRect(232, 348, 142, 9);
  person(c, 318, 330, 0.85, "#2a9d8f");
  ell(c, 303, 398, 78, 8, "rgba(255,255,255,.28)");
  // dock + fisherman
  c.fillStyle = "#8a5a2b"; c.fillRect(430, 420, 162, 12);
  [448, 512, 572].forEach((x) => c.fillRect(x, 420, 9, 52));
  person(c, 512, 388, 1.05, "#e76f51");
  line(c, 530, 382, 452, 338, "#4a3220", 4); line(c, 452, 338, 452, 392, "rgba(255,255,255,.75)", 1.6);
  circ(c, 452, 396, 5, "#e63946");
  // ducks (one diff)
  const duck = (x, y) => { ell(c, x, y, 22, 13, "#f7f3e8"); circ(c, x + 19, y - 11, 10, "#2a9d8f"); poly(c, [[x + 27, y - 12], [x + 40, y - 8], [x + 27, y - 5]], "#ffb84d"); ell(c, x - 4, y - 3, 13, 8, "#d9d2bd"); ell(c, x, y + 15, 26, 5, "rgba(255,255,255,.35)"); };
  duck(96, 446); if (!d.has("duck")) duck(172, 434); duck(140, 476);
  // reeds + lily
  for (let i = 0; i < 9; i++) { const x = 16 + i * 13; line(c, x, 512, x + (i % 3 - 1) * 7, 452 - (i % 4) * 9, "#3e7d44", 4); }
  ell(c, 420, 478, 24, 8, "#4e9a51"); circ(c, 420, 470, 8, "#ff8fb3");
}

/* ---------------- 3 · Kampung Rooftops ---------------- */
function rooftops(c, d) {
  grad(c, 0, 0, 592, 512, [[0, "#7ec8ee"], [0.6, "#bfe6f7"], [1, "#e8f6e9"]]);
  circ(c, 64, 62, 30, "#ffd93d"); circ(c, 64, 62, 38, "rgba(255,217,61,.3)");
  const cloud = (x, y, s) => { ell(c, x, y, 46 * s, 16 * s, "#ffffff"); ell(c, x - 28 * s, y + 6 * s, 28 * s, 12 * s, "#ffffff"); ell(c, x + 30 * s, y + 6 * s, 30 * s, 13 * s, "#ffffff"); };
  cloud(210, 58, 0.9); cloud(540, 150, 0.7);
  // birds (diff: third bird)
  const bird = (x, y, s) => { c.beginPath(); c.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.9); c.arc(x + 11 * s, y, 11 * s, Math.PI * 1.1, Math.PI * 1.85); c.strokeStyle = "#35506e"; c.lineWidth = 3.4 * s; c.stroke(); };
  bird(306, 84, 1); bird(356, 66, 0.85); if (!d.has("birds")) bird(332, 104, 0.9);
  // kite (diff: colour)
  const kiteCol = d.has("kite") ? "#9b5de5" : "#ef476f";
  poly(c, [[472, 48], [506, 88], [472, 132], [438, 88]], kiteCol);
  poly(c, [[472, 48], [506, 88], [472, 88]], "rgba(255,255,255,.35)");
  line(c, 438, 88, 506, 88, "rgba(0,0,0,.2)", 2); line(c, 472, 48, 472, 132, "rgba(0,0,0,.2)", 2);
  c.beginPath(); c.moveTo(472, 132); c.quadraticCurveTo(440, 176, 466, 214); c.strokeStyle = "#35506e"; c.lineWidth = 2; c.stroke();
  [[458, 156], [452, 182], [462, 204]].forEach(([x, y], i) => poly(c, [[x - 9, y], [x + 9, y - 5], [x + 2, y + 8]], ["#ffd166", "#06d6a0", "#118ab2"][i]));
  // houses
  const house = (x, y, w, h, wall, roof) => {
    c.fillStyle = wall; c.fillRect(x, y, w, h);
    poly(c, [[x - 12, y + 4], [x + w / 2, y - 52], [x + w + 12, y + 4]], roof);
    c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 3;
    for (let i = 1; i < 4; i++) { line(c, x - 12 + i * (w + 24) / 8, y + 4 - i * 6.5, x + w + 12 - i * (w + 24) / 8, y + 4 - i * 6.5, "rgba(0,0,0,.14)", 3); }
  };
  house(18, 238, 168, 196, "#ffe8c9", "#c1503a");
  house(204, 262, 176, 172, "#d8f0e2", "#2a7d8f");
  house(398, 230, 176, 204, "#fde2e4", "#8a5a8f");
  const win = (x, y) => { c.fillStyle = "#bfe6f7"; c.fillRect(x, y, 34, 42); c.strokeStyle = "#6e472c"; c.lineWidth = 4; c.strokeRect(x, y, 34, 42); line(c, x + 17, y, x + 17, y + 42, "#6e472c", 3); line(c, x, y + 21, x + 34, y + 21, "#6e472c", 3); };
  win(52, 282); win(128, 282); win(238, 306); win(316, 306); win(436, 278); win(512, 278);
  // window flower box under the right window of the first house (diff)
  if (!d.has("flowers")) {
    c.fillStyle = "#8a5a2b"; c.fillRect(122, 330, 46, 14);
    for (let i = 0; i < 5; i++) { circ(c, 129 + i * 9, 324, 7.5, ["#ef476f", "#ffd166", "#ff8fb3"][i % 3]); circ(c, 133 + i * 9, 332, 5.5, "#4e9a51"); }
  }
  // doors
  [[86, 368], [274, 368], [468, 362]].forEach(([x, y]) => { rr(c, x, y, 36, 66, 6); c.fillStyle = "#7a4a21"; c.fill(); circ(c, x + 28, y + 34, 4, "#ffd166"); });
  // satellite dish (diff)
  line(c, 118, 196, 118, 168, "#5a6a7a", 5);
  if (!d.has("dish")) {
    c.beginPath(); c.ellipse(118, 148, 34, 20, -0.6, 0, Math.PI * 2); c.fillStyle = "#e8eef4"; c.fill();
    c.strokeStyle = "#9fb2c4"; c.lineWidth = 3; c.stroke();
    line(c, 118, 148, 140, 128, "#5a6a7a", 4); circ(c, 142, 126, 5, "#5a6a7a");
  }
  // antenna on middle house
  line(c, 292, 214, 292, 156, "#5a6a7a", 4);
  [168, 184, 200].forEach((y, i) => line(c, 292 - 24 + i * 5, y, 292 + 24 - i * 5, y, "#5a6a7a", 3));
  // laundry line (shirt diff)
  c.beginPath(); c.moveTo(196, 196); c.quadraticCurveTo(292, 224, 388, 196); c.strokeStyle = "#5a6a7a"; c.lineWidth = 2.4; c.stroke();
  const cloth = (x, y, w, h, col) => { rr(c, x, y, w, h, 4); c.fillStyle = col; c.fill(); c.fillStyle = "#8a5a2b"; c.fillRect(x + 4, y - 6, 5, 9); c.fillRect(x + w - 9, y - 6, 5, 9); };
  cloth(214, 204, 34, 44, "#ffffff");
  // shirt with sleeves
  const shirtCol = d.has("shirt") ? "#118ab2" : "#ffd93d";
  poly(c, [[252, 210], [266, 202], [282, 202], [296, 210], [288, 224], [288, 252], [260, 252], [260, 224]], shirtCol);
  cloth(306, 206, 30, 52, "#ff8fb3"); cloth(344, 202, 34, 40, "#06d6a0");
  // water tank (stripe diff)
  line(c, 512, 262, 518, 232, "#5a6a7a", 5); line(c, 548, 262, 542, 232, "#5a6a7a", 5);
  rr(c, 502, 188, 56, 48, 10); c.fillStyle = "#f59e0b"; c.fill();
  if (!d.has("tank")) { c.fillStyle = "#e63946"; c.fillRect(502, 206, 56, 13); }
  ell(c, 530, 190, 28, 8, "#d97706");
  // roof cat (diff)
  if (!d.has("roof-cat")) cat(c, 418, 296, 0.85, "#5a5a6e");
  // tree + street
  line(c, 36, 512, 36, 442, "#6e472c", 12);
  [[36, 416, 40], [8, 440, 28], [66, 440, 30]].forEach(([x, y, r]) => circ(c, x, y, r, "#4e9a51"));
  grad(c, 0, 434, 592, 78, [[0, "#9aa5b1"], [1, "#6b7684"]]);
  for (let i = 0; i < 8; i++) c.fillStyle = "rgba(255,255,255,.65)", c.fillRect(20 + i * 74, 470, 38, 6);
  person(c, 150, 462, 1.05, "#ef476f", "#dcaa7c", "#118ab2");
  person(c, 330, 466, 0.8, "#ffd93d");
  // motorbike
  ell(c, 486, 486, 20, 20, "#2b2f36"); ell(c, 486, 486, 9, 9, "#c8d2de");
  ell(c, 548, 486, 20, 20, "#2b2f36"); ell(c, 548, 486, 9, 9, "#c8d2de");
  poly(c, [[486, 486], [510, 452], [540, 452], [548, 486], [524, 486], [516, 468], [498, 486]], "#e63946");
  rr(c, 502, 444, 34, 10, 5); c.fillStyle = "#2b2f36"; c.fill();
}

/* ---------------- 4 · Festival Harbour ---------------- */
function festival(c, d) {
  grad(c, 0, 0, 592, 340, [[0, "#141a3d"], [0.7, "#2c2a5e"], [1, "#4a3268"]]);
  stars(c, 80, 41, 240);
  circ(c, 548, 54, 22, "#f7ead0"); circ(c, 558, 46, 19, "#1a1f47");
  // firework (diff: colour)
  const fw = (x, y, col, r) => {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      line(c, x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35, x + Math.cos(a) * r, y + Math.sin(a) * r, col, 3.4);
      circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4, "#ffffff");
    }
    circ(c, x, y, 5, "#fff7d6");
  };
  fw(178, 108, d.has("firework") ? "#ff4fd8" : "#ffd93d", 56);
  fw(386, 78, "#4dd0c4", 36); fw(66, 196, "#ff8c42", 30);
  // lighthouse + beam (diff)
  if (!d.has("beam")) {
    const g = c.createLinearGradient(500, 150, 300, 226);
    g.addColorStop(0, "rgba(255,240,170,.75)"); g.addColorStop(1, "rgba(255,240,170,0)");
    poly(c, [[500, 138], [292, 196], [312, 258], [500, 168]], "rgba(255,240,170,.4)");
    c.fillStyle = g; c.beginPath(); c.moveTo(500, 138); c.lineTo(292, 196); c.lineTo(312, 258); c.lineTo(500, 168); c.closePath(); c.fill();
  }
  poly(c, [[500, 330], [512, 168], [540, 168], [552, 330]], "#f2ede2");
  c.save(); c.beginPath(); c.moveTo(500, 330); c.lineTo(512, 168); c.lineTo(540, 168); c.lineTo(552, 330); c.closePath(); c.clip();
  c.fillStyle = "#e63946"; c.fillRect(498, 196, 58, 30); c.fillRect(498, 258, 58, 30); c.restore();
  c.fillStyle = "#2b2f36"; c.fillRect(508, 140, 36, 30);
  circ(c, 526, 155, 11, d.has("beam") ? "#8a93a3" : "#fff3b0");
  poly(c, [[504, 142], [526, 118], [548, 142]], "#2b2f36");
  poly(c, [[478, 348], [574, 348], [556, 318], [496, 318]], "#3a3f52");
  // bunting (flag diff)
  const bunt = (x1, y1, x2, y2, sag, n, seedOff) => {
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 2; c.stroke();
    const cols = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#ff8c42"];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      let col = cols[(i + seedOff) % cols.length];
      if (seedOff === 0 && i === 4 && d.has("bunting")) col = "#ffffff";
      poly(c, [[x - 11, y], [x + 11, y], [x, y + 24]], col);
    }
  };
  bunt(30, 196, 622, 196, 52, 9, 0);
  bunt(30, 262, 500, 300, 40, 8, 2);
  // sea
  grad(c, 0, 332, 592, 180, [[0, "#1d3a6e"], [1, "#12244a"]]);
  for (let i = 0; i < 30; i++) { const y = 346 + seeded(i + 61) * 150, x = seeded(i + 161) * 540; line(c, x, y, x + 22 + seeded(i + 261) * 26, y, "rgba(160,210,255,.32)", 3); }
  ell(c, 178, 372, 52, 6, d.has("firework") ? "rgba(255,79,216,.4)" : "rgba(255,217,61,.42)");
  ell(c, 526, 366, 30, 6, "rgba(255,240,170,.4)");
  // small boat (diff: present/absent)
  if (!d.has("small-boat")) {
    poly(c, [[52, 356], [132, 356], [116, 378], [68, 378]], "#2a9d8f");
    line(c, 92, 356, 92, 312, "#d9c9a8", 4);
    poly(c, [[96, 316], [96, 352], [124, 352]], "#fff3d6");
    lantern(c, 62, 340, 8, "#ffd166", false);
  }
  // big boat (flag + lamp diffs)
  poly(c, [[178, 420], [330, 420], [304, 456], [204, 456]], "#b3543a");
  c.fillStyle = "#8a3b28"; c.fillRect(178, 420, 152, 10);
  line(c, 244, 420, 244, 330, "#d9c9a8", 5);
  poly(c, [[250, 338], [250, 414], [306, 414]], "#fff8ea");
  poly(c, [[238, 352], [238, 414], [196, 414]], "#f3e5c8");
  poly(c, [[244, 330], [276, 340], [244, 354]], d.has("flag") ? "#06d6a0" : "#ef476f");
  person(c, 282, 402, 0.8, "#ffd166");
  if (!d.has("boat-lamp")) lantern(c, 394, 448, 15, "#ffd166");
  else { ell(c, 394, 448, 12, 15, "#7d8797"); c.fillStyle = "#2b2f36"; c.fillRect(388, 430, 12, 5); }
  line(c, 330, 430, 386, 444, "#d9c9a8", 3);
  ell(c, 254, 468, 84, 8, "rgba(160,210,255,.25)");
  // pier + umbrella stall (diff)
  c.fillStyle = "#4a3626"; c.fillRect(0, 470, 300, 42);
  for (let i = 0; i < 7; i++) line(c, 18 + i * 42, 470, 18 + i * 42, 512, "#33241a", 7);
  const umb = d.has("umbrella") ? "#118ab2" : "#ef476f";
  for (let i = 0; i < 6; i++) poly(c, [[128, 392], [128 + Math.cos(Math.PI + i * Math.PI / 6) * 72, 436 + Math.sin(Math.PI + i * Math.PI / 6) * 18], [128 + Math.cos(Math.PI + (i + 1) * Math.PI / 6) * 72, 436 + Math.sin(Math.PI + (i + 1) * Math.PI / 6) * 18]], i % 2 ? "#fff3d6" : umb);
  line(c, 128, 392, 128, 478, "#d9c9a8", 5);
  c.fillStyle = "#6e472c"; c.fillRect(84, 446, 88, 30);
  for (let i = 0; i < 4; i++) circ(c, 98 + i * 20, 440, 9, ["#ff8c42", "#e63946", "#ffd166", "#06d6a0"][i]);
  person(c, 196, 456, 0.95, "#4361ee"); person(c, 232, 460, 0.85, "#ef476f", "#dcaa7c", "#ffd166");
  lantern(c, 36, 430, 12, "#ff8fb3"); lantern(c, 300, 486, 11, "#4dd0c4", false);
}

const PAINTERS = { market, river, rooftops, festival };
export function drawScene(c, level, variant) {
  c.save();
  c.beginPath(); c.rect(0, 0, 592, 512); c.clip();
  PAINTERS[level.id](c, variant);
  c.restore();
}
