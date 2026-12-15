import { PW, PH, box, circ, ell, seg, tri, poly, label, star, seeded } from "./paint-kit.js";

export const reefDiffs = [
  { x: 150, y: 150, r: 38, label: "The clownfish lost a stripe" },
  { x: 404, y: 128, r: 40, label: "The turtle grew a spot" },
  { x: 96, y: 428, r: 36, label: "The shell spiral changed" },
  { x: 486, y: 300, r: 36, label: "One bubble popped" },
  { x: 250, y: 402, r: 38, label: "The seaweed lost a leaf" },
  { x: 452, y: 440, r: 38, label: "The crab claw shrank" },
  { x: 330, y: 452, r: 36, label: "A gold coin went missing" },
  { x: 282, y: 110, r: 38, label: "The jellyfish lost a tentacle" },
  { x: 188, y: 452, r: 34, label: "The starfish lost its dots" },
];

function fish(c, x, y, s, body, fin, flip = 1) {
  ell(c, x, y, 30 * s, 17 * s, body);
  tri(c, x - 26 * s * flip, y, x - 46 * s * flip, y - 16 * s, x - 46 * s * flip, y + 16 * s, fin);
  tri(c, x - 4 * s, y - 14 * s, x + 12 * s, y - 14 * s, x + 4 * s, y - 28 * s, fin);
  circ(c, x + 17 * s * flip, y - 4 * s, 4 * s, "#102a43");
  circ(c, x + 18.5 * s * flip, y - 5.5 * s, 1.5 * s, "#ffffff");
  ell(c, x + 8 * s * flip, y + 8 * s, 10 * s, 5 * s, fin, 0.6 * flip);
}

function coral(c, x, y, s, col) {
  seg(c, x, y, x, y - 52 * s, col, 13 * s);
  seg(c, x, y - 30 * s, x - 26 * s, y - 58 * s, col, 10 * s);
  seg(c, x, y - 40 * s, x + 28 * s, y - 72 * s, col, 10 * s);
  seg(c, x - 26 * s, y - 58 * s, x - 36 * s, y - 84 * s, col, 8 * s);
  seg(c, x + 28 * s, y - 72 * s, x + 40 * s, y - 96 * s, col, 8 * s);
  for (const [tx, ty] of [[x, y - 54 * s], [x - 37 * s, y - 86 * s], [x + 41 * s, y - 98 * s]]) circ(c, tx, ty, 8 * s, col);
}

export function paintReef(c, diff) {
  const sea = c.createLinearGradient(0, 0, 0, PH);
  sea.addColorStop(0, "#37c8d9");
  sea.addColorStop(0.55, "#1b8fb8");
  sea.addColorStop(1, "#0d5e8a");
  c.fillStyle = sea; c.fillRect(0, 0, PW, PH);
  // light rays
  c.globalAlpha = 0.16; c.fillStyle = "#ffffff";
  for (let i = 0; i < 5; i++) poly(c, [[40 + i * 115, 0], [92 + i * 115, 0], [30 + i * 115, PH], [-30 + i * 115, PH]], "#ffffff");
  c.globalAlpha = 1;
  // distant rocks + kelp
  ell(c, 60, 470, 130, 90, "#0a4a6e");
  ell(c, 520, 480, 140, 100, "#0a4a6e");
  const rnd = seeded(53);
  for (let i = 0; i < 14; i++) {
    const x = 14 + i * 40 + rnd() * 16;
    c.beginPath();
    c.moveTo(x, 470);
    c.bezierCurveTo(x - 16, 380, x + 18, 320, x - 6, 238 + rnd() * 60);
    c.strokeStyle = i % 2 ? "rgba(20,140,90,0.75)" : "rgba(16,110,80,0.75)";
    c.lineWidth = 9; c.lineCap = "round"; c.stroke();
  }
  // sand
  c.fillStyle = "#f2d492"; c.fillRect(0, 448, PW, PH - 448);
  ell(c, 280, 452, 330, 26, "#f7e3ae");
  for (let i = 0; i < 40; i++) circ(c, rnd() * PW, 458 + rnd() * 36, 2.4, "#dcb96f");
  // clownfish (diff 1: stripes)
  fish(c, 150, 150, 1.25, "#f4842c", "#e76f51");
  const stripes = diff ? [132, 168] : [122, 146, 170];
  stripes.forEach((x) => { ell(c, x, 150, 8, 20, "#ffffff"); });
  circ(c, 171, 145, 5, "#102a43");
  // small fish school
  const schoolCols = ["#ffd166", "#ff8fa3", "#7bf1d3", "#c77dff", "#ffd166", "#ff8fa3"];
  schoolCols.forEach((col, i) => {
    fish(c, 66 + (i % 3) * 56, 252 + Math.floor(i / 3) * 46, 0.55, col, "#ffffff", i % 2 ? -1 : 1);
  });
  fish(c, 470, 210, 0.8, "#4361ee", "#ffd166", -1);
  fish(c, 96, 340, 0.7, "#9b5de5", "#ff8fa3");
  // jellyfish (diff 8: tentacles)
  ell(c, 282, 92, 42, 32, "rgba(255,143,163,0.9)");
  ell(c, 282, 84, 30, 20, "rgba(255,200,221,0.9)");
  circ(c, 268, 90, 4, "#7c2d4e"); circ(c, 296, 90, 4, "#7c2d4e");
  const tentacles = diff ? 4 : 5;
  for (let i = 0; i < tentacles; i++) {
    const x = 252 + i * (60 / Math.max(1, tentacles - 1));
    c.beginPath();
    c.moveTo(x, 118);
    c.bezierCurveTo(x - 12, 140, x + 12, 152, x - 4, 178);
    c.strokeStyle = "rgba(255,143,163,0.9)"; c.lineWidth = 6; c.lineCap = "round"; c.stroke();
  }
  // turtle (diff 2: shell spots)
  ell(c, 404, 132, 62, 40, "#2a9d5c");
  ell(c, 404, 128, 50, 32, "#35b06a");
  const spots = diff ? [[378, 116], [404, 108], [430, 118], [392, 140], [420, 142]] : [[378, 116], [404, 108], [430, 118], [404, 140]];
  spots.forEach(([x, y]) => ell(c, x, y, 13, 10, "#1d7a4f"));
  circ(c, 472, 122, 17, "#7bc47f");
  circ(c, 478, 118, 3.6, "#102a43");
  ell(c, 362, 104, 20, 9, "#7bc47f", -0.7);
  ell(c, 368, 164, 20, 9, "#7bc47f", 0.7);
  ell(c, 446, 166, 18, 8, "#7bc47f", 0.5);
  // bubbles (diff 4)
  const bubbles = diff ? [[486, 330, 10], [500, 292, 13], [482, 250, 8]] : [[486, 330, 10], [502, 296, 13], [486, 262, 9], [500, 228, 7]];
  bubbles.forEach(([x, y, r]) => {
    circ(c, x, y, r, "rgba(255,255,255,0.28)");
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 2; c.stroke();
    circ(c, x - r * 0.35, y - r * 0.35, r * 0.28, "rgba(255,255,255,0.9)");
  });
  for (let i = 0; i < 10; i++) {
    const x = 40 + rnd() * 480, y = 40 + rnd() * 340;
    circ(c, x, y, 3 + rnd() * 5, "rgba(255,255,255,0.35)");
  }
  // corals + anemone
  coral(c, 52, 456, 0.95, "#ff6b9d");
  coral(c, 516, 460, 0.8, "#c77dff");
  coral(c, 300, 462, 0.6, "#ff9e5e");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI - Math.PI;
    seg(c, 150, 452, 150 + Math.cos(a) * 30, 452 + Math.sin(a) * 34, "#2ec4b6", 6);
    circ(c, 150 + Math.cos(a) * 30, 452 + Math.sin(a) * 34, 5, "#7bf1d3");
  }
  // seaweed clump (diff 5: leaves)
  const leaves = diff ? 4 : 5;
  for (let i = 0; i < leaves; i++) {
    const x = 222 + i * 15;
    c.beginPath();
    c.moveTo(x, 456);
    c.bezierCurveTo(x - 14, 410, x + 16, 386, x + (i % 2 ? 10 : -8), 348 + (i % 3) * 14);
    c.strokeStyle = i % 2 ? "#1d9d6c" : "#147a52"; c.lineWidth = 11; c.lineCap = "round"; c.stroke();
  }
  // shell (diff 3: spiral direction dots)
  ell(c, 96, 436, 40, 30, "#ffb3c1");
  for (let i = 0; i < 6; i++) {
    const a = Math.PI + (i * Math.PI) / 5;
    seg(c, 96, 452, 96 + Math.cos(a) * 40, 452 + Math.sin(a) * 40, "#e56b8f", 4);
  }
  circ(c, 96, 448, 12, "#fff0f3");
  if (diff) { circ(c, 84, 424, 6, "#e56b8f"); circ(c, 110, 424, 6, "#e56b8f"); }
  else circ(c, 96, 420, 7, "#e56b8f");
  // starfish (diff 9: dots)
  star(c, 188, 458, 30, "#ff9e5e", -Math.PI / 2 + 0.3);
  if (!diff) [[188, 444], [174, 462], [202, 462], [188, 466]].forEach(([x, y]) => circ(c, x, y, 3.6, "#fff3e0"));
  star(c, 36, 486, 18, "#c77dff", 0.4);
  // treasure chest + coins (diff 7)
  box(c, 292, 436, 78, 42, 7, "#7c4f24");
  c.beginPath(); c.arc(331, 438, 39, Math.PI, Math.PI * 2); c.fillStyle = "#9d6b3f"; c.fill();
  seg(c, 292, 452, 370, 452, "#ffd166", 7);
  box(c, 320, 444, 22, 24, 5, "#ffd166");
  circ(c, 331, 454, 5, "#7c4f24");
  const coins = diff ? 3 : 4;
  for (let i = 0; i < coins; i++) {
    circ(c, 282 + i * 17, 482 - (i % 2) * 7, 10, "#ffd166");
    circ(c, 282 + i * 17, 482 - (i % 2) * 7, 6, "#ffb703");
  }
  // crab (diff 6: claw size)
  ell(c, 452, 452, 34, 22, "#e63946");
  circ(c, 440, 434, 7, "#ffffff"); circ(c, 464, 434, 7, "#ffffff");
  circ(c, 440, 434, 3.4, "#102a43"); circ(c, 464, 434, 3.4, "#102a43");
  const clawR = diff ? 13 : 20;
  circ(c, 406, 430, clawR, "#e63946");
  tri(c, 406, 430, 388, 414, 398, 438, "#c1121f");
  circ(c, 498, 430, 17, "#e63946");
  tri(c, 498, 430, 516, 414, 506, 438, "#c1121f");
  for (let i = 0; i < 3; i++) {
    seg(c, 424, 462 + i * 6, 398, 474 + i * 6, "#c1121f", 6);
    seg(c, 480, 462 + i * 6, 506, 474 + i * 6, "#c1121f", 6);
  }
  // seahorse
  c.beginPath();
  c.moveTo(356, 300);
  c.bezierCurveTo(386, 286, 392, 322, 368, 340);
  c.bezierCurveTo(348, 356, 366, 382, 388, 372);
  c.strokeStyle = "#ffd166"; c.lineWidth = 15; c.lineCap = "round"; c.stroke();
  circ(c, 352, 296, 13, "#ffd166");
  tri(c, 342, 292, 322, 298, 342, 304, "#ffb703");
  circ(c, 350, 292, 3.4, "#102a43");
  label(c, "", 0, 0, 10, "#ffffff");
}
