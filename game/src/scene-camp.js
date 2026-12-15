import { PW, PH, box, circ, ell, seg, tri, poly, label, skyStars, cat, person, pine, seeded } from "./paint-kit.js";

export const campDiffs = [
  { x: 452, y: 152, r: 38, label: "The owl blinked" },
  { x: 168, y: 82, r: 38, label: "The constellation gained a star" },
  { x: 186, y: 336, r: 40, label: "The tent door lost its stripe" },
  { x: 336, y: 388, r: 36, label: "A marshmallow went missing" },
  { x: 414, y: 444, r: 32, label: "The mug lost its stripe" },
  { x: 84, y: 430, r: 36, label: "The backpack pocket changed" },
  { x: 72, y: 64, r: 36, label: "The moon changed its face" },
  { x: 292, y: 214, r: 36, label: "One string bulb changed colour" },
];

export function paintCamp(c, diff) {
  const sky = c.createLinearGradient(0, 0, 0, PH);
  sky.addColorStop(0, "#101d42");
  sky.addColorStop(0.6, "#1d3a5f");
  sky.addColorStop(1, "#14532d");
  c.fillStyle = sky; c.fillRect(0, 0, PW, PH);
  skyStars(c, 97, 110, 260);
  // moon (diff 7: crater)
  circ(c, 72, 64, 34, "#ffe9a8");
  circ(c, 60, 54, 7, "#ecd28a");
  circ(c, 84, 76, 5, "#ecd28a");
  if (!diff) circ(c, 66, 78, 6, "#ecd28a");
  // constellation (diff 2)
  const stars = [[128, 58], [156, 82], [188, 66], [214, 96], [244, 78]];
  const shown = diff ? [...stars, [168, 108]] : stars;
  c.beginPath();
  shown.forEach(([x, y], i) => { if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
  c.strokeStyle = "rgba(168,218,220,0.55)"; c.lineWidth = 2; c.stroke();
  shown.forEach(([x, y]) => { circ(c, x, y, 5, "#a8dadc"); circ(c, x, y, 2.4, "#ffffff"); });
  // mountains
  poly(c, [[-20, 320], [110, 150], [240, 320]], "#274690");
  poly(c, [[150, 320], [320, 120], [490, 320]], "#1e3a6e");
  poly(c, [[380, 320], [500, 180], [580, 320]], "#274690");
  poly(c, [[86, 186], [110, 150], [136, 188], [120, 180], [108, 194], [96, 180]], "#eaf6ff");
  poly(c, [[288, 158], [320, 120], [354, 160], [334, 150], [318, 166], [302, 150]], "#eaf6ff");
  // ground
  c.fillStyle = "#1d6b45"; c.fillRect(0, 330, PW, PH - 330);
  ell(c, 280, 470, 330, 70, "#238254");
  const rnd = seeded(31);
  for (let i = 0; i < 60; i++) {
    const x = rnd() * PW, y = 348 + rnd() * 140;
    seg(c, x, y, x - 3, y - 9, "#2a9d5c", 2.4);
    seg(c, x + 4, y, x + 7, y - 8, "#35b06a", 2.4);
  }
  for (let i = 0; i < 18; i++) circ(c, rnd() * PW, 360 + rnd() * 120, 3, ["#ffd166", "#ff8fa3", "#ffffff"][i % 3]);
  // pines back row
  pine(c, 36, 356, 1.15, "#14532d");
  pine(c, 524, 360, 1.25, "#14532d");
  pine(c, 468, 344, 0.9, "#1d7a4f");
  pine(c, 96, 340, 0.8, "#1d7a4f");
  // owl on branch (diff 1)
  seg(c, 404, 196, 528, 182, "#6b4226", 11);
  ell(c, 452, 160, 27, 34, "#9d6b3f");
  ell(c, 452, 172, 18, 24, "#e8c39e");
  tri(c, 430, 138, 436, 118, 446, 134, "#9d6b3f");
  tri(c, 458, 134, 468, 118, 474, 138, "#9d6b3f");
  circ(c, 441, 150, 10, "#fff8ea");
  circ(c, 463, 150, 10, "#fff8ea");
  if (diff) {
    seg(c, 434, 150, 448, 150, "#2b2118", 3.4);
    seg(c, 456, 150, 470, 150, "#2b2118", 3.4);
  } else {
    circ(c, 441, 150, 4.6, "#2b2118");
    circ(c, 463, 150, 4.6, "#2b2118");
  }
  tri(c, 447, 160, 457, 160, 452, 168, "#ffb703");
  seg(c, 440, 196, 440, 206, "#ffb703", 4);
  seg(c, 464, 196, 464, 206, "#ffb703", 4);
  // tent (diff 3: door stripe)
  poly(c, [[66, 420], [186, 252], [306, 420]], "#f4842c");
  poly(c, [[186, 252], [306, 420], [238, 420]], "#e76f51");
  poly(c, [[140, 420], [186, 318], [232, 420]], "#7c2d4e");
  poly(c, [[186, 318], [232, 420], [202, 420]], "#5e2140");
  if (!diff) seg(c, 186, 322, 186, 418, "#ffd166", 7);
  else seg(c, 186, 322, 186, 418, "#7c2d4e", 7);
  circ(c, 186, 252, 8, "#ffd166");
  seg(c, 66, 420, 30, 452, "#d9a05b", 3);
  seg(c, 306, 420, 342, 452, "#d9a05b", 3);
  circ(c, 30, 452, 5, "#c0c8d8"); circ(c, 342, 452, 5, "#c0c8d8");
  label(c, "CAMP", 116, 386, 17, "#fff3e0");
  // string lights tent to pine (diff 8)
  c.beginPath();
  c.moveTo(190, 258);
  c.quadraticCurveTo(330, 330, 472, 262);
  c.strokeStyle = "rgba(10,20,20,0.75)"; c.lineWidth = 2.6; c.stroke();
  const bulbCols = ["#ffd166", "#ff8fa3", "#7bf1d3", "#ffb703", "#ff8fa3", "#7bf1d3", "#ffd166"];
  bulbCols.forEach((col, i) => {
    const t = (i + 0.5) / bulbCols.length;
    const x = (1 - t) * (1 - t) * 190 + 2 * (1 - t) * t * 330 + t * t * 472;
    const y = (1 - t) * (1 - t) * 258 + 2 * (1 - t) * t * 330 + t * t * 262;
    const use = diff && i === 3 ? "#4361ee" : col;
    circ(c, x, y + 10, 13, "rgba(255,209,102,0.28)");
    circ(c, x, y + 10, 7, use);
  });
  // campfire
  ell(c, 356, 452, 74, 20, "#5b4a3a");
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ell(c, 356 + Math.cos(a) * 62, 452 + Math.sin(a) * 15, 13, 9, "#8d99ae");
  }
  seg(c, 318, 452, 392, 438, "#6b4226", 13);
  seg(c, 392, 452, 320, 436, "#7c4f24", 13);
  const flame = (x, y, s, col) => {
    c.beginPath();
    c.moveTo(x, y - 58 * s);
    c.bezierCurveTo(x + 26 * s, y - 24 * s, x + 18 * s, y, x, y);
    c.bezierCurveTo(x - 18 * s, y, x - 26 * s, y - 24 * s, x, y - 58 * s);
    c.fillStyle = col; c.fill();
  };
  circ(c, 356, 420, 66, "rgba(255,150,60,0.20)");
  flame(356, 448, 1.15, "#f4842c");
  flame(342, 448, 0.8, "#ffb703");
  flame(370, 448, 0.75, "#e63946");
  flame(356, 446, 0.55, "#ffe66d");
  for (let i = 0; i < 12; i++) circ(c, 330 + rnd() * 54, 372 + rnd() * 44, 2.6, "#ffd166");
  // marshmallow stick (diff 4)
  seg(c, 268, 352, 336, 402, "#8a5a33", 4);
  const mallows = diff ? 2 : 3;
  for (let i = 0; i < mallows; i++) {
    const x = 314 + i * 15, y = 388 + i * 8;
    box(c, x - 9, y - 9, 18, 18, 6, "#fff8ea");
    box(c, x - 9, y + 3, 18, 6, 3, "#e8c39e");
  }
  person(c, 252, 402, 0.95, "#4361ee", "#f2c29b", "#2b2118");
  // log seat + mug (diff 5)
  box(c, 428, 452, 104, 26, 12, "#7c4f24");
  ell(c, 432, 465, 10, 13, "#d9a05b");
  box(c, 398, 428, 30, 32, 6, "#e63946");
  if (!diff) c.fillStyle = "#fff8ea", c.fillRect(398, 440, 30, 8);
  c.beginPath(); c.arc(432, 444, 10, -1.2, 1.2); c.strokeStyle = "#e63946"; c.lineWidth = 6; c.stroke();
  seg(c, 408, 420, 404, 406, "rgba(255,255,255,0.8)", 4);
  seg(c, 420, 420, 424, 406, "rgba(255,255,255,0.8)", 4);
  // backpack (diff 6: pocket)
  box(c, 52, 402, 62, 66, 16, "#2a9d8f");
  box(c, 52, 402, 62, 20, 10, "#1a7a70");
  box(c, 66, 434, 34, 28, 8, diff ? "#ffd166" : "#4361ee");
  seg(c, 66, 448, 100, 448, "rgba(0,0,0,0.3)", 4);
  circ(c, 83, 412, 7, "#ffd166");
  // guitar leaning on log
  ell(c, 506, 424, 24, 30, "#c47b3a", 0.4);
  circ(c, 500, 420, 10, "#5e3a18");
  seg(c, 518, 402, 544, 356, "#7c4f24", 9);
  box(c, 536, 340, 16, 24, 4, "#5e3a18");
  // sleeping cat on rug
  ell(c, 168, 472, 66, 16, "#9b5de5");
  ell(c, 168, 470, 52, 12, "#b983f0");
  cat(c, 168, 458, 0.72, "#f4842c", { stripes: 3 });
  label(c, "z z", 128, 420, 20, "#a8dadc");
  // fireflies
  for (let i = 0; i < 16; i++) {
    const x = rnd() * PW, y = 260 + rnd() * 180;
    circ(c, x, y, 6, "rgba(255,230,109,0.25)");
    circ(c, x, y, 2.4, "#ffe66d");
  }
}
