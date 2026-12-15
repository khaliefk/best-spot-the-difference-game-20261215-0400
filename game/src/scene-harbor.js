import { PW, PH, box, circ, ell, seg, tri, poly, label, cat, person, seeded } from "./paint-kit.js";

export const harborDiffs = [
  { x: 148, y: 196, r: 40, label: "The big sail lost a stripe" },
  { x: 172, y: 82, r: 32, label: "The mast flag changed colour" },
  { x: 478, y: 196, r: 40, label: "The lighthouse gained a band" },
  { x: 338, y: 88, r: 38, label: "One gull flew off" },
  { x: 86, y: 404, r: 34, label: "The buoy number changed" },
  { x: 398, y: 428, r: 36, label: "An extra fish in the crate" },
  { x: 252, y: 334, r: 32, label: "A cabin window went dark" },
  { x: 492, y: 442, r: 36, label: "The rope coil lost a loop" },
];

function gull(c, x, y, s) {
  c.beginPath();
  c.moveTo(x - 16 * s, y);
  c.quadraticCurveTo(x - 6 * s, y - 10 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 10 * s, x + 16 * s, y);
  c.strokeStyle = "#ffffff"; c.lineWidth = 3.4 * s; c.lineCap = "round"; c.stroke();
}

export function paintHarbor(c, diff) {
  const sky = c.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#5e60ce");
  sky.addColorStop(0.5, "#f4845f");
  sky.addColorStop(1, "#ffd166");
  c.fillStyle = sky; c.fillRect(0, 0, PW, 330);
  circ(c, 300, 292, 52, "#fff3b0");
  circ(c, 300, 292, 40, "#ffe66d");
  // clouds
  for (const [x, y, s, col] of [[90, 70, 1, "#ffb3c1"], [430, 56, 0.8, "#ffc8dd"], [250, 120, 0.7, "#ffcf9f"], [520, 130, 0.6, "#ffb3c1"]]) {
    ell(c, x, y, 52 * s, 17 * s, col);
    ell(c, x - 30 * s, y + 6 * s, 34 * s, 13 * s, col);
    ell(c, x + 34 * s, y + 6 * s, 36 * s, 14 * s, col);
  }
  // gulls (diff 4)
  const gulls = diff ? [[300, 76], [352, 102], [398, 70]] : [[300, 76], [338, 92], [372, 68], [408, 98]];
  gulls.forEach(([x, y]) => gull(c, x, y, 1));
  gull(c, 120, 140, 0.8); gull(c, 500, 170, 0.7);
  // sea
  const sea = c.createLinearGradient(0, 318, 0, PH);
  sea.addColorStop(0, "#2a9d8f");
  sea.addColorStop(1, "#14666e");
  c.fillStyle = sea; c.fillRect(0, 318, PW, PH - 318);
  const rnd = seeded(19);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * PW, y = 330 + rnd() * 120, w = 16 + rnd() * 34;
    seg(c, x, y, x + w, y, rnd() > 0.5 ? "rgba(255,230,160,0.65)" : "rgba(255,255,255,0.4)", 3);
  }
  // lighthouse (diff 3: band count)
  poly(c, [[448, 330], [508, 330], [496, 150], [460, 150]], "#fff8ea");
  const bands = diff ? 4 : 3;
  for (let i = 0; i < bands; i++) {
    const y = 176 + i * (132 / bands);
    const inset = (y - 150) / 180 * 12;
    c.fillStyle = "#e63946";
    c.fillRect(460 - inset + 2, y, 36 + inset * 2 - 4, 17);
  }
  box(c, 452, 128, 52, 26, 5, "#33355e");
  box(c, 464, 134, 28, 16, 3, "#ffe66d");
  tri(c, 446, 130, 510, 130, 478, 104, "#e63946");
  ell(c, 478, 336, 58, 16, "#5b5f7a");
  ell(c, 440, 344, 34, 12, "#484c66");
  // big sailboat
  seg(c, 150, 92, 150, 330, "#6b4226", 7);
  // flag (diff 2)
  poly(c, [[150, 78], [196, 88], [150, 100]], diff ? "#2ec4b6" : "#e63946");
  // mainsail with stripes (diff 1)
  tri(c, 158, 108, 158, 312, 262, 312, "#fff8ea");
  c.save();
  c.beginPath(); c.moveTo(158, 108); c.lineTo(158, 312); c.lineTo(262, 312); c.closePath(); c.clip();
  const stripeYs = diff ? [150, 226, 264] : [150, 188, 226, 264];
  stripeYs.forEach((y) => { c.fillStyle = "#4361ee"; c.fillRect(150, y, 130, 17); });
  c.restore();
  tri(c, 142, 122, 142, 312, 56, 312, "#ffd166");
  c.save();
  c.beginPath(); c.moveTo(142, 122); c.lineTo(142, 312); c.lineTo(56, 312); c.closePath(); c.clip();
  [176, 228, 280].forEach((y) => { c.fillStyle = "#e63946"; c.fillRect(48, y, 104, 14); });
  c.restore();
  // hull + cabin (diff 7: window)
  poly(c, [[44, 322], [282, 322], [252, 366], [78, 366]], "#9d3b4f");
  poly(c, [[44, 322], [282, 322], [272, 338], [56, 338]], "#e63946");
  box(c, 206, 288, 66, 36, 6, "#fff3e0");
  box(c, 216, 298, 18, 16, 3, "#ffd166");
  box(c, 242, 298, 18, 16, 3, diff ? "#3a4a6b" : "#ffd166");
  label(c, "MISO", 150, 352, 19, "#ffe9a8");
  for (let i = 0; i < 4; i++) circ(c, 96 + i * 34, 330, 6, "#ffe9a8");
  person(c, 186, 292, 0.72, "#ffb703", "#8d5524", "#141414");
  // small boat right
  seg(c, 392, 238, 392, 356, "#6b4226", 5);
  tri(c, 398, 250, 398, 348, 456, 348, "#7bf1d3");
  tri(c, 386, 262, 386, 348, 338, 348, "#ff8fa3");
  poly(c, [[330, 354], [462, 354], [440, 384], [352, 384]], "#4361ee");
  // buoy (diff 5)
  ell(c, 86, 438, 34, 10, "rgba(255,255,255,0.35)");
  poly(c, [[62, 424], [110, 424], [98, 382], [74, 382]], "#e63946");
  c.fillStyle = "#fff8ea"; c.fillRect(67, 400, 38, 13);
  label(c, diff ? "1" : "7", 86, 407, 17, "#e63946");
  circ(c, 86, 374, 8, "#ffd166");
  // dock
  c.fillStyle = "#8a5a33"; c.fillRect(0, 452, PW, 48);
  c.fillStyle = "#a9713d";
  for (let i = 0; i < 10; i++) c.fillRect(i * 58 + 4, 452, 50, 48);
  seg(c, 0, 452, PW, 452, "#5e3a18", 5);
  for (const x of [30, 200, 370, 530]) box(c, x, 428, 14, 34, 4, "#5e3a18");
  // fish crate (diff 6)
  box(c, 348, 424, 104, 40, 5, "#7c4f24");
  seg(c, 352, 438, 448, 438, "#5e3a18", 4);
  seg(c, 352, 452, 448, 452, "#5e3a18", 4);
  const fish = diff ? 4 : 3;
  for (let i = 0; i < fish; i++) {
    const x = 372 + i * 24, y = 420 - (i % 2) * 8;
    ell(c, x, y, 17, 8, "#a8dadc", -0.35);
    tri(c, x + 14, y - 4, x + 26, y - 13, x + 24, y + 3, "#457b9d");
    circ(c, x - 9, y - 3, 2.6, "#1d3557");
  }
  // barrels + rope coil (diff 8)
  for (const x of [140, 182]) {
    box(c, x, 412, 38, 52, 9, "#9d6b3f");
    seg(c, x, 428, x + 38, 428, "#5e3a18", 5);
    seg(c, x, 448, x + 38, 448, "#5e3a18", 5);
  }
  const loops = diff ? 2 : 3;
  for (let i = 0; i < loops; i++) {
    c.beginPath();
    c.ellipse(492, 456 - i * 11, 34 - i * 5, 11, 0, 0, Math.PI * 2);
    c.strokeStyle = "#d9a05b"; c.lineWidth = 7; c.stroke();
  }
  cat(c, 282, 442, 0.8, "#f4842c", { stripes: 3 });
  // lanterns on dock posts
  for (const x of [37, 377]) {
    circ(c, x, 420, 15, "rgba(255,209,102,0.4)");
    box(c, x - 8, 408, 16, 22, 4, "#ffd166");
    box(c, x - 10, 404, 20, 6, 3, "#33355e");
  }
}
