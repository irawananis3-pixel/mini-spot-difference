// Fully synthesised WebAudio sounds — no audio files, no network.
let ctx = null;
export let muted = false;
export function toggleMute() { muted = !muted; return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = "sine", gain = 0.16, slide = 0) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), a.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, a.currentTime + t0);
  g.gain.linearRampToValueAtTime(gain, a.currentTime + t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
export const sfx = {
  unlock() { ac(); },
  find(streak = 0) { const b = 660 + Math.min(streak, 6) * 60; tone(b, 0, 0.16, "sine", 0.2); tone(b * 1.5, 0.07, 0.22, "sine", 0.18); tone(b * 2, 0.14, 0.3, "triangle", 0.12); },
  wrong() { tone(180, 0, 0.22, "square", 0.07, -70); tone(140, 0.05, 0.24, "square", 0.06, -50); },
  hint() { [880, 1174, 1568].forEach((f, i) => tone(f, i * 0.08, 0.2, "triangle", 0.12)); },
  click() { tone(520, 0, 0.06, "triangle", 0.08); },
  tick() { tone(980, 0, 0.05, "square", 0.045); },
  levelDone() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, "triangle", 0.16)); },
  fanfare() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.42, "triangle", 0.17)); },
  timeout() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.32, "sine", 0.14)); },
};
