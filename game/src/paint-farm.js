// Scene 4 (EXPERT, 10): three loud changes (rainbow, pig-or-sheep,
// sunflower face); the rest hide: barn door bars turn horizontal, barn
// window panes cross, silo cap stripes, silo gains rungs, tractor gains
// a stripe, cow loses a patch, windmill loses a blade.
window.SD.scenes.push({
  id: "farm", name: "Farm Morning", tag: "Sneaky patterns everywhere",
  level: "4 \u00b7 EXPERT", levelColor: "#7c4dff",
  storySeconds: 120,
  diffs: [
    { x: 148, y: 88, r: 56, label: "the rainbow appeared" },
    { x: 516, y: 148, r: 58, label: "the windmill lost a blade" },
    { x: 356, y: 176, r: 52, label: "the silo cap gained stripes" },
    { x: 178, y: 322, r: 60, label: "the barn door bars turned" },
    { x: 466, y: 402, r: 66, label: "the tractor gained a stripe" },
    { x: 118, y: 462, r: 58, label: "the cow lost a patch" },
    { x: 302, y: 484, r: 50, label: "the pig became a sheep" },
    { x: 542, y: 478, r: 48, label: "a sunflower grew a face" },
    { x: 178, y: 219, r: 38, label: "the barn window panes crossed" },
    { x: 356, y: 308, r: 44, label: "the silo gained rungs" },
  ],
  paint(c, v, W, H) {
    const B = window.SD.brushes;
    B.sky(c, "#4fc3f7", "#fff8e1", W, H);
    B.sun(c, 556, 66, 36, false);
    B.cloud(c, 330, 58, 0.7);
    if (v === 1) {
      const bands = ["#e53935", "#fb8c00", "#ffd93b", "#43a047", "#1e88e5"];
      bands.forEach((col, i) => {
        c.beginPath(); c.arc(148, 168, 96 - i * 15, Math.PI, 0);
        c.strokeStyle = col; c.lineWidth = 15; c.stroke();
      });
      B.cloud(c, 58, 168, 0.62); B.cloud(c, 240, 168, 0.62);
    } else B.cloud(c, 148, 88, 0.95);
    B.ellipse(c, 80, 420, 300, 170, "#aed581");
    B.ellipse(c, 560, 430, 300, 180, "#9ccc65");
    c.fillStyle = "#7ed957"; c.fillRect(0, 408, W, H - 408);
    B.ellipse(c, 300, 520, 360, 90, "#8ee06a");
    // windmill
    B.line(c, 492, 330, 516, 168, "#78909c", 10);
    B.line(c, 542, 330, 516, 168, "#78909c", 10);
    B.line(c, 500, 268, 534, 268, "#90a4ae", 7);
    const blades = v === 0 ? 4 : 3;
    for (let i = 0; i < blades; i++) {
      const a = (i / blades) * Math.PI * 2 + 0.5;
      const bx = 516 + Math.cos(a) * 62, by = 148 + Math.sin(a) * 62;
      c.save(); c.translate(bx, by); c.rotate(a + Math.PI / 2);
      B.fillRR(c, -17, -34, 34, 68, 14, i % 2 ? "#ffffff" : "#ff7043");
      c.restore();
    }
    B.circle(c, 516, 148, 17, "#37474f");
    // barn
    B.fillRR(c, 66, 252, 224, 178, 8, "#d32f2f");
    B.tri(c, 48, 258, 308, 258, 178, 168, "#8d5524");
    c.beginPath(); c.moveTo(48, 258); c.lineTo(178, 168); c.lineTo(308, 258);
    c.strokeStyle = "#ffffff"; c.lineWidth = 11; c.lineJoin = "round"; c.stroke();
    B.fillRR(c, 150, 196, 56, 46, 6, "#fff59d");
    B.line(c, 178, 196, 178, 242, "#8d5524", 6);
    if (v === 1) {
      B.line(c, 150, 219, 206, 219, "#8d5524", 6);
      B.fillRR(c, 150, 196, 14, 46, 4, "#ec407a");
      B.fillRR(c, 192, 196, 14, 46, 4, "#ec407a");
    }
    c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 6;
    for (const bx of [96, 260]) { c.beginPath(); c.moveTo(bx, 262); c.lineTo(bx, 424); c.stroke(); }
    B.fillRR(c, 126, 292, 104, 138, 8, "#b71c1c");
    c.strokeStyle = "#ffffff"; c.lineWidth = 13; c.lineCap = "round";
    if (v === 0) {
      c.beginPath(); c.moveTo(132, 298); c.lineTo(224, 424); c.moveTo(224, 298); c.lineTo(132, 424); c.stroke();
    } else {
      c.beginPath();
      for (const by of [322, 361, 400]) { c.moveTo(132, by); c.lineTo(224, by); }
      c.stroke();
      B.line(c, 178, 298, 178, 424, "#ffffff", 10);
    }
    c.strokeRect(126, 292, 104, 138);
    B.circle(c, 214, 402, 8, "#ffd93b");
    // silo
    B.fillRR(c, 318, 196, 76, 234, 10, "#cfd8dc");
    c.strokeStyle = "#90a4ae"; c.lineWidth = 6;
    const rungs = v === 0 ? [252, 308, 364] : [232, 264, 296, 328, 360, 392];
    for (const sy of rungs) { c.beginPath(); c.moveTo(320, sy); c.lineTo(392, sy); c.stroke(); }
    c.beginPath(); c.arc(356, 198, 40, Math.PI, 0); c.closePath();
    c.fillStyle = "#c62828"; c.fill();
    if (v === 1) {
      c.save();
      c.beginPath(); c.arc(356, 198, 40, Math.PI, 0); c.closePath(); c.clip();
      c.fillStyle = "#ffffff";
      for (let sx = 330; sx < 386; sx += 18) c.fillRect(sx, 154, 8, 46);
      c.restore();
    }
    B.circle(c, 356, 152, 9, "#37474f");
    // fence
    c.fillStyle = "#a9743f";
    for (let x = 8; x < W; x += 64) B.fillRR(c, x, 404, 15, 62, 5, "#a9743f");
    c.fillRect(0, 420, W, 12); c.fillRect(0, 444, W, 12);
    // tractor
    const tractor = "#2eab4f";
    B.fillRR(c, 408, 356, 128, 58, 16, tractor);
    B.fillRR(c, 446, 292, 74, 76, 14, tractor);
    B.fillRR(c, 458, 304, 50, 46, 9, "#b3e5fc");
    B.fillRR(c, 408, 330, 34, 34, 8, tractor);
    B.line(c, 424, 330, 424, 286, "#37474f", 11);
    B.cloud(c, 424, 272, 0.42, "rgba(255,255,255,.9)");
    B.circle(c, 502, 430, 52, "#263238"); B.circle(c, 502, 430, 30, "#ffd93b"); B.circle(c, 502, 430, 12, "#8d5524");
    B.circle(c, 424, 446, 34, "#263238"); B.circle(c, 424, 446, 19, "#ffd93b"); B.circle(c, 424, 446, 8, "#8d5524");
    if (v === 1) {
      B.fillRR(c, 408, 382, 128, 14, 7, "#ffd93b");
      B.fillRR(c, 446, 352, 74, 12, 6, "#ffd93b");
    }
    B.circle(c, 532, 374, 13, "#fff59d");
    // cow
    const patch = "#263238";
    B.ellipse(c, 118, 470, 66, 42, "#ffffff");
    B.ellipse(c, 92, 452, 30, 22, patch, 0.5);
    B.ellipse(c, 146, 486, 26, 19, patch, -0.4);
    if (v === 0) B.ellipse(c, 128, 440, 18, 13, patch, 0.2);
    B.ellipse(c, 188, 448, 30, 27, "#ffffff");
    B.ellipse(c, 202, 464, 22, 16, "#f8bbd0");
    B.circle(c, 194, 462, 4, "#880e4f"); B.circle(c, 210, 462, 4, "#880e4f");
    B.circle(c, 182, 438, 5, "#263238");
    B.ellipse(c, 162, 428, 16, 9, "#f8bbd0", -0.6);
    B.tri(c, 168, 424, 160, 404, 180, 418, "#ffe0b2");
    for (const lx of [76, 108, 140, 164]) B.fillRR(c, lx, 500, 15, 34, 6, "#ffffff");
    B.circle(c, 176, 486, 11, "#ffd93b");
    c.strokeStyle = "#ffffff"; c.lineWidth = 9; c.lineCap = "round";
    c.beginPath(); c.moveTo(54, 452); c.quadraticCurveTo(30, 486, 40, 516); c.stroke();
    B.circle(c, 40, 522, 10, patch);
    // pig or sheep
    if (v === 0) {
      B.ellipse(c, 302, 492, 54, 38, "#f48fb1");
      B.circle(c, 352, 476, 27, "#f48fb1");
      B.ellipse(c, 372, 484, 15, 12, "#ec407a");
      B.circle(c, 367, 484, 3.5, "#880e4f"); B.circle(c, 377, 484, 3.5, "#880e4f");
      B.tri(c, 338, 456, 344, 434, 356, 454, "#ec407a");
      B.circle(c, 348, 468, 5, "#263238");
      for (const lx of [268, 322]) B.fillRR(c, lx, 520, 14, 20, 6, "#ec407a");
      c.strokeStyle = "#ec407a"; c.lineWidth = 7;
      c.beginPath(); c.arc(242, 480, 12, 0, Math.PI * 1.6); c.stroke();
    } else {
      for (const [sx, sy, sr] of [[262, 486, 34], [302, 472, 40], [340, 488, 34], [282, 504, 34], [324, 506, 34]]) {
        B.circle(c, sx, sy, sr, "#ffffff");
      }
      B.ellipse(c, 368, 484, 24, 28, "#37474f");
      B.circle(c, 362, 476, 5, "#ffffff"); B.circle(c, 378, 476, 5, "#ffffff");
      B.circle(c, 362, 476, 2.5, "#263238"); B.circle(c, 378, 476, 2.5, "#263238");
      B.ellipse(c, 344, 462, 14, 8, "#37474f", -0.6);
      for (const lx of [272, 326]) B.fillRR(c, lx, 524, 13, 20, 6, "#37474f");
    }
    // sunflowers
    const sunflower = (x, y, s, face) => {
      B.line(c, x, y, x, y - 78 * s, "#1e8e3e", 9 * s);
      B.ellipse(c, x - 22 * s, y - 40 * s, 22 * s, 11 * s, "#2eab4f", -0.6);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        B.ellipse(c, x + Math.cos(a) * 30 * s, y - 96 * s + Math.sin(a) * 30 * s,
          17 * s, 10 * s, "#ffd93b", a);
      }
      B.circle(c, x, y - 96 * s, 25 * s, "#6d4c41");
      if (face) {
        B.circle(c, x - 9 * s, y - 102 * s, 4 * s, "#ffffff");
        B.circle(c, x + 9 * s, y - 102 * s, 4 * s, "#ffffff");
        c.beginPath(); c.arc(x, y - 94 * s, 11 * s, 0.15 * Math.PI, 0.85 * Math.PI);
        c.strokeStyle = "#ffffff"; c.lineWidth = 4 * s; c.stroke();
        B.circle(c, x - 16 * s, y - 90 * s, 6 * s, "rgba(255,120,120,.8)");
        B.circle(c, x + 16 * s, y - 90 * s, 6 * s, "rgba(255,120,120,.8)");
      } else {
        for (const [dx, dy] of [[-10, -8], [8, -12], [0, 4], [-12, 8], [12, 6]]) {
          B.circle(c, x + dx * s, y - 96 * s + dy * s, 4 * s, "#4e342e");
        }
      }
    };
    sunflower(542, 540, 1.05, v === 1);
    sunflower(486, 544, 0.8, false);
    B.flower(c, 410, 540, 0.85, "#ec407a");
    for (const gx of [220, 398, 580]) B.grassTuft(c, gx, 542, 1);
  },
});
