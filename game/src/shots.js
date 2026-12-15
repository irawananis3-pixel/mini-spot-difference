// Screenshot setups (?shot=cover|river|hint|summary) and the scripted
// play-test (?test=1) that proves the full loop headlessly.
import { state, startLevel, tryFind, useHint, nextLevel, level, remaining } from "./game.js";

function findFirst(n) {
  for (const d of level().diffs.slice(0, n)) {
    state.found.add(d.id); state.foundAt[d.id] = performance.now() - 2000;
    state.totalFound++; state.score += 150;
  }
}
export function applyShot(name) {
  if (name === "cover") {           // mid-game: markers + several unfound + counter
    startLevel(0, false); findFirst(3);
    state.timeLeft = 96; state.streak = 3;
    state.cursor = { panel: 1, x: 482, y: 404 };
    state.message = "The stall sign says something else. 3 to go!";
    state.messageUntil = performance.now() + 60000;
  } else if (name === "river") {
    startLevel(1, false);
    for (const id of ["sun", "sail"]) { state.found.add(id); state.foundAt[id] = performance.now() - 2000; state.totalFound++; }
    state.score = 1240; state.timeLeft = 112;
    state.cursor = { panel: 0, x: 172, y: 434 };
    state.message = "The sail stripe changed colour. 4 to go!";
    state.messageUntil = performance.now() + 60000;
  } else if (name === "hint") {
    startLevel(2, false); findFirst(2); state.score = 2310; state.timeLeft = 141;
    state.hintsLeft = 2; state.hintsUsed = 1;
    state.hintId = level().diffs[3].id; state.hintUntil = performance.now() + 60000;
    state.cursor = { panel: 1, x: 118, y: 148 };
    state.message = "Hint: look inside the pulsing ring (−75 pts). 2 hints left.";
    state.messageUntil = performance.now() + 60000;
  } else if (name === "summary") {
    startLevel(3, false); findFirst(7);
    state.totalFound = 26; state.score = 5840; state.mistakes = 2;
    state.hintsUsed = 1; state.bestStreak = 7; state.timeLeft = 64;
    state.levelResults = [
      { name: "1 · Lantern Market", found: 6, total: 6, bonus: 480 },
      { name: "2 · River at Dawn", found: 6, total: 6, bonus: 560 },
      { name: "3 · Kampung Rooftops", found: 7, total: 7, bonus: 705 },
      { name: "4 · Festival Harbour", found: 7, total: 7, bonus: 320 },
    ];
    state.screen = "summary";
  }
}

export function runTest() {
  const results = [];
  const snap = (step, extra = {}) => results.push({
    step, screen: state.screen, level: state.levelIndex,
    found: state.found.size, remaining: remaining(), score: state.score, ...extra,
  });
  startLevel(0, false); snap("start");
  const d0 = level().diffs[0];
  const r1 = tryFind(1, d0.x, d0.y); snap("click-right-panel", { result: r1 });
  const before = state.score;
  const r2 = tryFind(0, 296, 470); snap("wrong-click", { result: r2, penalised: state.score < before });
  const hinted = useHint(); snap("hint", { hinted, hintsLeft: state.hintsLeft });
  // finish level 1 by clicking every remaining difference in the left panel
  for (const d of [...level().diffs]) if (!state.found.has(d.id)) tryFind(0, d.x, d.y);
  snap("level1-complete");
  nextLevel(); snap("level2-start");
  // play through the rest of the game
  for (let guard = 0; guard < 6 && state.screen !== "summary"; guard++) {
    for (const d of [...level().diffs]) if (!state.found.has(d.id)) tryFind(guard % 2, d.x, d.y);
    snap(`level${state.levelIndex + 1}-complete`);
    if (state.screen === "levelDone") nextLevel();
  }
  snap("summary", { totalFound: state.totalFound, mistakes: state.mistakes });
  document.body.dataset.testResult = JSON.stringify(results);
  document.getElementById("status").textContent =
    `test done: screen=${state.screen} found=${state.totalFound} score=${state.score}`;
}
