# Lantern Market — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/irawananis3-pixel/mini-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/irawananis3-pixel/mini-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Four hand-drawn kampung scenes, each painted twice — and the second
painting has been quietly tampered with. A cat wanders off, a stall sign
changes its mind, a lighthouse beam switches off. Find every difference
before the lanterns go out.

## Scenes

1. **Lantern Market** — a night market of sate, kopi and fruit stalls (6 differences)
2. **River at Dawn** — sailboat, ducks and a bridge lamp (6)
3. **Kampung Rooftops** — laundry, a kite and a roof cat (7)
4. **Festival Harbour** — fireworks over the pier (7)

26 differences in all, every scene drawn procedurally on canvas —
no image files, no network requests, fully offline.

## How to play

- **Click** a difference in **either** picture. Found spots get a green
  ring and tick on both pictures; the counter and dots track what's left.
- **Keyboard:** arrow keys move the hunting ring, **Tab** switches
  picture, **Enter/Space** marks a spot. **1–4** jump to unlocked scenes.
- Wrong clicks cost **50 points and 5 seconds**; finding spots in a row
  builds a **streak bonus**. Leftover seconds become a time bonus.
- **H** spends one of 3 hints per scene (−75 pts) to ring an unfound
  difference. **P** pause · **R** restart scene · **M** mute · **?** help.
- Finish all four scenes for a graded summary (S–D).

Sound is fully synthesised with WebAudio — find chimes that rise with
your streak, wrong buzzes, hint sparkles and a festival fanfare.

## Run it

Static files, no build step. Open `game/index.html` in a desktop
browser, or serve it locally:

```sh
node serve.ts        # http://localhost:8080
```

`node main.ts` is the make.fun hand-in program: it copies `game/` and
`screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` with the kit's vendored `buildDossier`.

## Source layout

- `game/src/config.js` — scenes, difference positions, scoring
- `game/src/scenes.js` — procedural painting of all four scenes
- `game/src/game.js` — state and rules (find, hint, timer, levels)
- `game/src/render.js` — HUD, markers, counter, buttons, overlays
- `game/src/main.js` — input and the frame loop
- `game/src/audio.js` — synthesised WebAudio sounds
- `game/src/shots.js` — screenshot setups and the scripted play-test

MIT licensed. Original art, names and sounds throughout.
