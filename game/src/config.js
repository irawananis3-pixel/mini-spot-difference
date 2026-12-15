// Lantern Market — level table. Difference positions are in panel
// coordinates (592 x 512); the same spot is clickable in both pictures.
export const VIEW = { w: 1280, h: 800 };
export const PANELS = [
  { x: 32, y: 136, w: 592, h: 512 },
  { x: 656, y: 136, w: 592, h: 512 },
];
export const LEVELS = [
  {
    id: "market", name: "1 · Lantern Market", place: "Pasar malam, just after magrib",
    time: 150, hints: 3,
    diffs: [
      { id: "moon", x: 512, y: 60, r: 42, label: "The moon changed shape" },
      { id: "lantern", x: 296, y: 104, r: 40, label: "The big lantern changed colour" },
      { id: "window", x: 64, y: 176, r: 38, label: "A window went dark" },
      { id: "sign", x: 122, y: 272, r: 48, label: "The stall sign says something else" },
      { id: "cat", x: 152, y: 448, r: 46, label: "The market cat wandered off" },
      { id: "basket", x: 482, y: 404, r: 44, label: "The bicycle basket lost its flowers" },
    ],
  },
  {
    id: "river", name: "2 · River at Dawn", place: "First light on the water",
    time: 150, hints: 3,
    diffs: [
      { id: "sun", x: 108, y: 88, r: 46, label: "The sun blushed pink" },
      { id: "bridge-lamp", x: 414, y: 196, r: 40, label: "The bridge lamp went out" },
      { id: "fruit", x: 80, y: 252, r: 46, label: "The tree lost its fruit" },
      { id: "sail", x: 298, y: 272, r: 50, label: "The sail stripe changed colour" },
      { id: "hut-window", x: 502, y: 248, r: 40, label: "The hut window went dark" },
      { id: "duck", x: 172, y: 434, r: 44, label: "One duck swam away" },
    ],
  },
  {
    id: "rooftops", name: "3 · Kampung Rooftops", place: "Laundry, kites and roof cats",
    time: 180, hints: 3,
    diffs: [
      { id: "kite", x: 472, y: 88, r: 46, label: "The kite changed colour" },
      { id: "birds", x: 332, y: 78, r: 44, label: "One bird left the flock" },
      { id: "dish", x: 118, y: 148, r: 42, label: "The satellite dish vanished" },
      { id: "shirt", x: 252, y: 214, r: 44, label: "A shirt changed colour on the line" },
      { id: "tank", x: 528, y: 216, r: 42, label: "The water tank lost its stripe" },
      { id: "roof-cat", x: 418, y: 306, r: 44, label: "The roof cat slipped away" },
      { id: "flowers", x: 145, y: 330, r: 44, label: "The window flowers disappeared" },
    ],
  },
  {
    id: "festival", name: "4 · Festival Harbour", place: "Fireworks over the pier",
    time: 180, hints: 3,
    diffs: [
      { id: "firework", x: 178, y: 108, r: 54, label: "The firework burst a different colour" },
      { id: "beam", x: 452, y: 176, r: 62, label: "The lighthouse beam switched off" },
      { id: "bunting", x: 326, y: 214, r: 42, label: "A bunting flag changed colour" },
      { id: "small-boat", x: 92, y: 348, r: 48, label: "The little boat sailed away" },
      { id: "flag", x: 244, y: 374, r: 42, label: "The boat flag changed colour" },
      { id: "umbrella", x: 128, y: 436, r: 50, label: "The pier umbrella changed colour" },
      { id: "boat-lamp", x: 394, y: 448, r: 42, label: "The boat lantern went out" },
    ],
  },
];
export const SCORE = { find: 150, streakStep: 25, wrong: -50, wrongSeconds: 5, hint: -75, secondBonus: 5 };
