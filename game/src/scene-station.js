import { PW, PH, box, circ, ell, seg, tri, poly, label, skyStars, cat, seeded } from "./paint-kit.js";

export const stationDiffs = [
  { x: 452, y: 96, r: 40, label: "The planet lost its ring" },
  { x: 128, y: 330, r: 38, label: "The tomato plant lost a fruit" },
  { x: 300, y: 408, r: 38, label: "The robot antenna light changed" },
  { x: 96, y: 110, r: 36, label: "A window star vanished" },
  { x: 408, y: 300, r: 36, label: "The gauge needle moved" },
  { x: 196, y: 452, r: 34, label: "The floating mug lost its stripe" },
  { x: 500, y: 408, r: 38, label: "A solar cell went dark" },
  { x: 252, y: 150, r: 36, label: "The wall chart lost a leaf" },
  { x: 452, y: 452, r: 34, label: "Miso's helmet stripe changed" },
];

export function paintStation(c, diff) {
  // room wall
  const wall = c.createLinearGradient(0, 0, 0, PH);
  wall.addColorStop(0, "#2b2d5c");
  wall.addColorStop(1, "#1d1f45");
  c.fillStyle = wall; c.fillRect(0, 0, PW, PH);
  c.strokeStyle = "rgba(140,150,220,0.25)"; c.lineWidth = 2;
  for (let i = 1; i < 6; i++) seg(c, i * 94, 0, i * 94, 420, "rgba(140,150,220,0.22)", 2);
  seg(c, 0, 210, PW, 210, "rgba(140,150,220,0.22)", 2);
  // floor
  c.fillStyle = "#3a3e6e"; c.fillRect(0, 420, PW, PH - 420);
  c.fillStyle = "#464b82";
  for (let i = 0; i < 8; i++) c.fillRect(i * 72 + 3, 420, 66, PH - 420);
  seg(c, 0, 420, PW, 420, "#7bf1d3", 4);
  // big round window with planet (diff 1 + 4)
  circ(c, 452, 104, 82, "#0b1030");
  c.save();
  c.beginPath(); c.arc(452, 104, 82, 0, Math.PI * 2); c.clip();
  skyStars(c, 71, 40, 200);
  circ(c, 452, 104, 44, "#c77dff");
  ell(c, 436, 90, 26, 12, "#9d5de5", -0.4);
  ell(c, 466, 122, 22, 10, "#e0aaff", -0.4);
  if (!diff) {
    c.beginPath();
    c.ellipse(452, 112, 74, 17, -0.32, 0, Math.PI * 2);
    c.strokeStyle = "#ffd166"; c.lineWidth = 9; c.stroke();
    c.beginPath();
    c.ellipse(452, 112, 74, 17, -0.32, Math.PI * 0.95, Math.PI * 1.95);
    c.strokeStyle = "#ffb703"; c.stroke();
  }
  circ(c, 388, 52, 13, "#a8dadc");
  c.restore();
  c.beginPath(); c.arc(452, 104, 82, 0, Math.PI * 2);
  c.strokeStyle = "#8d99ae"; c.lineWidth = 12; c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circ(c, 452 + Math.cos(a) * 82, 104 + Math.sin(a) * 82, 5, "#5b5f7a");
  }
  // small porthole (diff 4: star)
  circ(c, 96, 110, 52, "#0b1030");
  const winStars = diff ? [[74, 92], [112, 128], [92, 140]] : [[74, 92], [96, 104], [118, 88], [92, 140]];
  winStars.forEach(([x, y]) => circ(c, x, y, 4, "#ffffff"));
  circ(c, 122, 132, 16, "#ffd166");
  ell(c, 116, 126, 9, 5, "#ffb703", -0.5);
  c.beginPath(); c.arc(96, 110, 52, 0, Math.PI * 2);
  c.strokeStyle = "#8d99ae"; c.lineWidth = 10; c.stroke();
  // wall chart (diff 8: leaves on drawing)
  box(c, 196, 84, 112, 132, 8, "#fff8ea");
  label(c, "PLANTS", 252, 106, 17, "#2a9d5c");
  seg(c, 252, 196, 252, 140, "#2a9d5c", 6);
  const chartLeaves = diff ? 3 : 4;
  for (let i = 0; i < chartLeaves; i++) {
    const y = 150 + i * 14;
    ell(c, 252 + (i % 2 ? 18 : -18), y, 17, 8, "#35b06a", i % 2 ? -0.6 : 0.6);
  }
  box(c, 228, 196, 48, 14, 4, "#e76f51");
  // pipes + valves
  seg(c, 0, 246, 196, 246, "#5b8e7d", 14);
  seg(c, 340, 246, PW, 246, "#5b8e7d", 14);
  circ(c, 168, 246, 17, "#e63946");
  seg(c, 154, 246, 182, 246, "#fff8ea", 5);
  seg(c, 168, 232, 168, 260, "#fff8ea", 5);
  circ(c, 372, 246, 14, "#ffb703");
  seg(c, 361, 246, 383, 246, "#7c4f24", 5);
  // grow shelf with plants
  box(c, 36, 368, 220, 16, 5, "#8d99ae");
  box(c, 48, 384, 12, 44, 4, "#5b5f7a");
  box(c, 232, 384, 12, 44, 4, "#5b5f7a");
  seg(c, 52, 292, 240, 292, "#ffd166", 7);
  for (let i = 0; i < 5; i++) circ(c, 72 + i * 38, 292, 15, "rgba(255,209,102,0.30)");
  // tomato plant (diff 2)
  box(c, 96, 336, 64, 34, 7, "#e76f51");
  seg(c, 128, 338, 128, 300, "#2a9d5c", 7);
  const rnd = seeded(11);
  for (let i = 0; i < 9; i++) {
    const x = 92 + rnd() * 74, y = 292 + rnd() * 44;
    ell(c, x, y, 15, 8, i % 2 ? "#35b06a" : "#1d7a4f", rnd() * 1.6 - 0.8);
  }
  const tomatoes = diff ? [[104, 322], [146, 316]] : [[104, 322], [128, 306], [150, 324]];
  tomatoes.forEach(([x, y]) => { circ(c, x, y, 11, "#e63946"); circ(c, x - 3, y - 4, 3.4, "#ffb3c1"); });
  // herb pots
  for (const [x, col] of [[52, "#4361ee"], [196, "#9b5de5"]]) {
    box(c, x, 342, 44, 28, 6, col);
    for (let i = 0; i < 6; i++) {
      const lx = x + 6 + i * 7;
      seg(c, lx, 344, lx + (i % 2 ? 8 : -8), 316 - (i % 3) * 7, "#35b06a", 5);
    }
  }
  // gauge panel (diff 5: needle)
  box(c, 356, 262, 104, 84, 10, "#33355e");
  circ(c, 408, 300, 30, "#fff8ea");
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 0.75 + (i * Math.PI * 1.5) / 6;
    seg(c, 408 + Math.cos(a) * 22, 300 + Math.sin(a) * 22, 408 + Math.cos(a) * 27, 300 + Math.sin(a) * 27, "#33355e", 3);
  }
  const needleA = diff ? -0.5 : -2.2;
  seg(c, 408, 300, 408 + Math.cos(needleA) * 23, 300 + Math.sin(needleA) * 23, "#e63946", 5);
  circ(c, 408, 300, 5, "#33355e");
  label(c, "O2", 408, 338, 15, "#7bf1d3");
  for (let i = 0; i < 3; i++) circ(c, 372 + i * 18, 272, 5, ["#2ec4b6", "#ffd166", "#ff8fa3"][i]);
  // robot gardener (diff 3: antenna light)
  seg(c, 300, 356, 300, 330, "#8d99ae", 6);
  circ(c, 300, 324, 11, diff ? "#4361ee" : "#e63946");
  circ(c, 300, 324, 20, diff ? "rgba(67,97,238,0.30)" : "rgba(230,57,70,0.30)");
  box(c, 262, 356, 76, 62, 16, "#c9d4e8");
  box(c, 274, 370, 52, 30, 10, "#102a43");
  circ(c, 290, 385, 6, "#7bf1d3");
  circ(c, 310, 385, 6, "#7bf1d3");
  seg(c, 292, 396, 308, 396, "#7bf1d3", 4);
  box(c, 278, 406, 44, 10, 5, "#ffd166");
  seg(c, 262, 380, 232, 408, "#8d99ae", 12);
  seg(c, 338, 380, 366, 356, "#8d99ae", 12);
  circ(c, 230, 410, 10, "#5b5f7a");
  // watering can in robot hand
  poly(c, [[352, 336], [392, 336], [386, 366], [358, 366]], "#2a9d8f");
  seg(c, 356, 344, 334, 330, "#2a9d8f", 8);
  for (let i = 0; i < 5; i++) seg(c, 330 - i * 4, 336 + i * 3, 322 - i * 5, 352 + i * 4, "#a8dadc", 3);
  ell(c, 300, 432, 46, 13, "#5b5f7a");
  circ(c, 278, 440, 13, "#33355e"); circ(c, 322, 440, 13, "#33355e");
  // solar panel (diff 7: dark cell)
  c.save();
  c.translate(500, 408); c.rotate(-0.16);
  box(c, -56, -44, 112, 88, 8, "#8d99ae");
  for (let rI = 0; rI < 3; rI++) {
    for (let cI = 0; cI < 4; cI++) {
      const dark = diff && rI === 1 && cI === 2;
      box(c, -50 + cI * 26, -38 + rI * 27, 22, 23, 3, dark ? "#1d3557" : "#4361ee");
    }
  }
  c.restore();
  seg(c, 500, 452, 500, 478, "#5b5f7a", 10);
  // floating mug (diff 6: stripe)
  c.save();
  c.translate(196, 452); c.rotate(-0.22);
  box(c, -24, -20, 48, 42, 8, "#ffd166");
  if (!diff) { c.fillStyle = "#e63946"; c.fillRect(-24, -2, 48, 10); }
  c.beginPath(); c.arc(30, 0, 13, -1.25, 1.25); c.strokeStyle = "#ffd166"; c.lineWidth = 8; c.stroke();
  ell(c, 0, -20, 24, 7, "#7c4f24");
  c.restore();
  circ(c, 160, 420, 5, "#a8dadc"); circ(c, 236, 428, 4, "#a8dadc"); circ(c, 214, 404, 3.4, "#a8dadc");
  // floating wrench + book
  seg(c, 92, 452, 122, 428, "#c9d4e8", 9);
  circ(c, 126, 424, 11, "#c9d4e8");
  circ(c, 130, 420, 6, "#1d1f45");
  c.save(); c.translate(84, 262); c.rotate(0.3);
  box(c, -26, -18, 52, 36, 4, "#e63946");
  box(c, -20, -12, 40, 24, 3, "#fff8ea");
  label(c, "CAT", 0, 1, 13, "#e63946");
  c.restore();
  // Miso in a bubble helmet (diff 9: stripe)
  cat(c, 448, 456, 0.82, "#f4842c", { stripes: 3 });
  circ(c, 428, 438, 34, "rgba(168,218,220,0.20)");
  c.beginPath(); c.arc(428, 438, 34, 0, Math.PI * 2);
  c.strokeStyle = "rgba(220,245,255,0.85)"; c.lineWidth = 4; c.stroke();
  c.beginPath(); c.arc(428, 438, 34, Math.PI * 1.05, Math.PI * 1.45);
  c.strokeStyle = diff ? "#4361ee" : "#e63946"; c.lineWidth = 8; c.stroke();
  ell(c, 414, 420, 12, 6, "rgba(255,255,255,0.75)", -0.7);
  // hanging vines
  for (const x of [30, 330, 540]) {
    c.beginPath();
    c.moveTo(x, 0);
    c.bezierCurveTo(x - 14, 60, x + 16, 110, x - 6, 168);
    c.strokeStyle = "#1d7a4f"; c.lineWidth = 6; c.stroke();
    for (let i = 0; i < 5; i++) ell(c, x + (i % 2 ? 13 : -13), 34 + i * 32, 13, 7, "#35b06a", i % 2 ? -0.7 : 0.7);
  }
  tri(c, 0, 0, 60, 0, 0, 44, "rgba(255,209,102,0.18)");
}
