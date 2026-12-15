import { PW, PH, box, circ, ell, seg, tri, label, skyStars, awning, lantern, cat, person, crateFruit, seeded } from "./paint-kit.js";

export const marketDiffs = [
  { x: 96, y: 80, r: 36, label: "One lantern changed colour" },
  { x: 300, y: 148, r: 42, label: "The noodle sign lost its S" },
  { x: 126, y: 348, r: 36, label: "A bowl vanished from the stack" },
  { x: 452, y: 228, r: 40, label: "The umbrella lost a stripe" },
  { x: 240, y: 284, r: 34, label: "One curl of steam is missing" },
  { x: 358, y: 400, r: 32, label: "The price tag crept up" },
  { x: 492, y: 430, r: 38, label: "Miso grew extra tail stripes" },
];

export function paintMarket(c, diff) {
  const sky = c.createLinearGradient(0, 0, 0, PH);
  sky.addColorStop(0, "#1b2a6b");
  sky.addColorStop(0.55, "#274690");
  sky.addColorStop(1, "#3a2a5e");
  c.fillStyle = sky;
  c.fillRect(0, 0, PW, PH);
  skyStars(c, 41, 70, 190);
  circ(c, 516, 44, 24, "#ffe9a8");
  circ(c, 506, 38, 20, "#1e2c6e");
  // rooftops
  c.fillStyle = "#16204d";
  c.fillRect(0, 150, 90, 210); c.fillRect(470, 138, 90, 222); c.fillRect(180, 128, 200, 60);
  const rnd = seeded(7);
  for (let i = 0; i < 26; i++) {
    c.fillStyle = rnd() > 0.4 ? "#ffd166" : "#2c3a75";
    c.fillRect(8 + rnd() * 540, 140 + rnd() * 90, 12, 16);
  }
  // string lights
  for (const [y0, sag] of [[34, 42], [66, 36]]) {
    c.beginPath();
    c.moveTo(-10, y0);
    c.quadraticCurveTo(PW / 2, y0 + sag * 2, PW + 10, y0 - 6);
    c.strokeStyle = "rgba(10,10,30,0.8)"; c.lineWidth = 2.5; c.stroke();
    for (let i = 0; i < 13; i++) {
      const t = i / 12;
      const x = -10 + t * (PW + 20);
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 6);
      circ(c, x, y + 7, 5, ["#ffd166", "#ff8fa3", "#7bf1d3", "#ffb703"][i % 4]);
    }
  }
  // hanging lanterns (diff 1: second from left)
  const lanternColors = ["#ffb703", diff ? "#2ec4b6" : "#ef476f", "#ff8fa3", "#ffd166", "#f4845f", "#ef476f"];
  lanternColors.forEach((col, i) => {
    if (i === 1) return;
    const x = 44 + i * 52 + (i > 2 ? 150 : 0);
    const y = 84 + (i % 2) * 16;
    seg(c, x, 30, x, y - 24, "rgba(10,10,30,0.7)", 2);
    lantern(c, x, y, 21, col);
  });
  lantern(c, 96, 80, 24, diff ? "#2ec4b6" : "#ef476f");
  // main stall
  box(c, 52, 196, 456, 238, 8, "#5b3a6e");
  box(c, 66, 212, 428, 150, 6, "#ffe8c9");
  awning(c, 40, 168, 480, 34, "#e63946", "#fff3e0", 12);
  // sign (diff 2)
  box(c, 196, 126, 208, 42, 10, "#ffcf56");
  box(c, 202, 132, 196, 30, 8, "#7c2d4e");
  label(c, diff ? "NOODLE5" : "NOODLES", 300, 148, 27, "#ffe9a8");
  // shelf jars
  const jarCols = ["#e63946", "#ffb703", "#2a9d5c", "#4361ee", "#f4845f", "#9b5de5"];
  jarCols.forEach((col, i) => {
    const x = 92 + i * 34;
    box(c, x, 232, 26, 40, 7, col);
    box(c, x + 3, 224, 20, 10, 4, "#7c4f24");
    circ(c, x + 13, 252, 7, "rgba(255,255,255,0.75)");
  });
  // hanging menu cards
  ["SOUP", "TEA", "BUNS"].forEach((t, i) => {
    const x = 330 + i * 52;
    seg(c, x + 20, 212, x + 20, 228, "#7c4f24", 2);
    box(c, x, 228, 42, 52, 5, "#fff8ea");
    label(c, t, x + 21, 246, 13, "#7c2d4e");
    label(c, `${6 + i * 2}`, x + 21, 266, 15, "#e63946");
  });
  // cook + customer
  person(c, 180, 318, 1.05, "#2a9d8f", "#f2c29b", "#2b2118");
  box(c, 162, 262, 36, 14, 6, "#ffffff");
  // counter
  box(c, 52, 362, 456, 20, 5, "#a9713d");
  box(c, 64, 382, 432, 52, 5, "#7c4f24");
  for (let i = 0; i < 8; i++) seg(c, 92 + i * 54, 386, 92 + i * 54, 430, "#5e3a18", 4);
  // bowl stack (diff 3)
  const bowls = diff ? 3 : 4;
  for (let i = 0; i < bowls; i++) {
    ell(c, 126, 356 - i * 13, 30, 10, i % 2 ? "#4361ee" : "#e63946");
    ell(c, 126, 352 - i * 13, 30, 9, "#fff8ea");
  }
  // big pot + steam (diff 5)
  box(c, 204, 316, 76, 46, 10, "#495867");
  ell(c, 242, 318, 38, 10, "#ffb703");
  ell(c, 242, 316, 30, 7, "#ffd166");
  const curls = diff ? 2 : 3;
  for (let i = 0; i < curls; i++) {
    const x = 220 + i * 22;
    c.beginPath();
    c.moveTo(x, 300);
    c.bezierCurveTo(x - 10, 284, x + 12, 274, x, 256);
    c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 5; c.lineCap = "round"; c.stroke();
  }
  // skewers + dumplings on counter
  for (let i = 0; i < 4; i++) {
    seg(c, 306 + i * 16, 362, 300 + i * 16, 316, "#d9a05b", 3);
    circ(c, 301 + i * 16, 330, 8, "#e76f51");
    circ(c, 303 + i * 16, 344, 8, "#2a9d5c");
  }
  ell(c, 452, 354, 40, 12, "#c9c9c9");
  for (let i = 0; i < 5; i++) ell(c, 426 + i * 14, 346 - (i % 2) * 6, 10, 7, "#fff3e0");
  // price tag (diff 6)
  c.save();
  c.translate(358, 400); c.rotate(-0.12);
  box(c, -26, -17, 52, 34, 5, "#fff8ea");
  label(c, diff ? "17" : "12", 0, 1, 22, "#e63946");
  c.restore();
  // umbrella (diff 4: one stripe merges)
  seg(c, 452, 262, 452, 362, "#5e3a18", 5);
  for (let i = 0; i < 8; i++) {
    const a1 = Math.PI + (i * Math.PI) / 8;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 8;
    const col = diff && i === 2 ? "#ffd166" : (i % 2 ? "#ffd166" : "#e63946");
    c.beginPath();
    c.moveTo(452, 262);
    c.arc(452, 262, 74, a1, a2);
    c.closePath();
    c.fillStyle = col; c.fill();
  }
  circ(c, 452, 182, 6, "#e63946");
  // ground + crates + stools
  c.fillStyle = "#2e2350"; c.fillRect(0, 434, PW, PH - 434);
  c.fillStyle = "#3d2f66";
  for (let i = 0; i < 9; i++) c.fillRect(i * 66, 434, 34, PH - 434);
  crateFruit(c, 36, 452, 104, "#ff8c42");
  crateFruit(c, 150, 460, 96, "#e63946", "#2a9d5c");
  for (const x of [286, 344]) {
    ell(c, x, 452, 26, 9, "#2ec4b6");
    seg(c, x - 16, 458, x - 20, 486, "#1a7a70", 6);
    seg(c, x + 16, 458, x + 20, 486, "#1a7a70", 6);
  }
  // Miso the cat (diff 7)
  cat(c, 448, 448, 0.95, "#f4842c", { stripes: diff ? 5 : 3 });
  ell(c, 398, 482, 30, 8, "#4361ee");
  circ(c, 390, 476, 7, "#c0c8d8"); circ(c, 404, 474, 6, "#c0c8d8");
}
