// Scene 1 (EASY, 8): three loud changes (sunglasses, watermelon-or-cake,
// dog-or-cat) plus sneaky ones: kite colours swap sides, parasol stripes
// multiply, one apple and one bird quietly leave, tulip shifts shade.
window.SD.scenes.push({
  id: "picnic", name: "Sunny Orchard Picnic", tag: "Big, friendly changes",
  level: "1 \u00b7 EASY", levelColor: "#00a152",
  storySeconds: 150,
  diffs: [
    { x: 92, y: 84, r: 52, label: "the sun put its sunglasses on" },
    { x: 322, y: 92, r: 50, label: "the kite swapped its colours" },
    { x: 212, y: 62, r: 44, label: "one bird flew away" },
    { x: 498, y: 168, r: 58, label: "one apple left the tree" },
    { x: 138, y: 308, r: 62, label: "the parasol gained two stripes" },
    { x: 312, y: 448, r: 50, label: "watermelon became cake" },
    { x: 104, y: 472, r: 52, label: "the dog is secretly a cat" },
    { x: 492, y: 472, r: 46, label: "the big tulip shifted shade" },
  ],
  paint(c, v, W, H) {
    const B = window.SD.brushes;
    B.sky(c, "#4fc3f7", "#e1f5fe", W, H);
    B.sun(c, 92, 84, 44, v === 1);
    B.cloud(c, 452, 66, 0.85);
    B.cloud(c, 150, 150, 0.6);
    B.cloud(c, 392, 178, 0.5, "rgba(255,255,255,.85)");
    B.cloud(c, 84, 236, 0.45, "rgba(255,255,255,.8)");
    for (const [ux, uy, uc] of [[402, 252, "#7c4dff"], [70, 352, "#fb8c00"]]) {
      B.ellipse(c, ux - 13, uy, 15, 9, uc, -0.6);
      B.ellipse(c, ux + 13, uy, 15, 9, uc, 0.6);
      B.ellipse(c, ux, uy + 4, 5, 13, "#37474f");
    }
    B.bird(c, 178, 62, 1); B.bird(c, 248, 70, 0.95); B.bird(c, 286, 44, 0.8);
    if (v === 0) B.bird(c, 216, 46, 0.85);
    // kite with tail
    B.line(c, 322, 140, 356, 250, "#37474f", 3);
    for (let i = 0; i < 4; i++) B.circle(c, 330 + i * 8, 168 + i * 24, 7, ["#ff4081", "#ffb300", "#00bfa5", "#7c4dff"][i]);
    B.tri(c, 322, 42, 366, 96, 322, 150, v === 0 ? "#e53935" : "#ff8a65");
    B.tri(c, 322, 42, 278, 96, 322, 150, v === 0 ? "#ff8a65" : "#e53935");
    B.line(c, 278, 96, 366, 96, "#ffffff", 5);
    B.line(c, 322, 42, 322, 150, "#ffffff", 5);
    if (v === 1) { B.circle(c, 300, 78, 8, "#ffffff"); B.circle(c, 344, 114, 8, "#ffffff"); }
    // hills and orchard tree
    B.ellipse(c, 90, 560, 330, 190, "#66bb46");
    B.ellipse(c, 540, 575, 340, 205, "#43a047");
    c.fillStyle = "#7ed957"; c.fillRect(0, 430, W, H - 430);
    B.ellipse(c, 300, 545, 340, 95, "#8ee06a");
    // fence, bushes, grass texture, tiny flowers, stones (both pictures)
    c.fillStyle = "#a9743f";
    for (let fx = 196; fx <= 596; fx += 50) B.fillRR(c, fx, 392, 11, 44, 4, "#a9743f");
    c.fillRect(196, 404, 412, 8); c.fillRect(196, 422, 412, 8);
    for (const [bx, by, br] of [[206, 438, 30], [428, 432, 36], [576, 442, 28], [30, 452, 26]]) {
      B.circle(c, bx, by, br, "#2eab4f");
      B.circle(c, bx - br * 0.4, by - br * 0.35, br * 0.55, "#43c465");
      B.circle(c, bx + 8, by - 6, 5, "#ec407a"); B.circle(c, bx - 14, by + 4, 5, "#ffd93b");
    }
    c.strokeStyle = "rgba(30,142,62,.55)"; c.lineWidth = 4; c.lineCap = "round";
    for (let i = 0; i < 46; i++) {
      const gx2 = 14 + ((i * 137) % 582), gy2 = 452 + ((i * 53) % 82);
      c.beginPath(); c.moveTo(gx2, gy2); c.lineTo(gx2 + 5, gy2 - 13); c.stroke();
    }
    for (let i = 0; i < 26; i++) {
      const fx2 = 18 + ((i * 173) % 574), fy2 = 458 + ((i * 71) % 76);
      B.circle(c, fx2, fy2, 5, ["#ffffff", "#ffd93b", "#f8bbd0", "#90caf9"][i % 4]);
      B.circle(c, fx2, fy2, 2, "#fb8c00");
    }
    for (const [px, py] of [[238, 534], [300, 540], [366, 536], [150, 538]]) {
      B.ellipse(c, px, py, 22, 8, "#d7ccc8");
    }
    for (const [px, py] of [[238, 534], [300, 540], [366, 536], [150, 538]]) {
      B.ellipse(c, px, py, 22, 8, "#d7ccc8");
    }
    for (const [ux, uy, uc] of [[402, 252, "#7c4dff"], [70, 352, "#fb8c00"]]) {
      B.ellipse(c, ux - 13, uy, 15, 9, uc, -0.6);
      B.ellipse(c, ux + 13, uy, 15, 9, uc, 0.6);
      B.ellipse(c, ux, uy + 4, 5, 13, "#37474f");
    }
    B.tree(c, 498, 372, 1.15);
    const apples = v === 0
      ? [[468, 148], [505, 126], [538, 158], [480, 196], [526, 200]]
      : [[468, 148], [505, 126], [480, 196], [526, 200]];
    for (const [ax, ay] of apples) {
      B.circle(c, ax, ay, 17, "#e53935");
      B.circle(c, ax - 5, ay - 6, 5, "#ffcdd2");
      B.ellipse(c, ax + 9, ay - 16, 9, 5, "#1e8e3e", -0.6);
    }
    B.tree(c, 56, 392, 0.72, "#43a047");
    // parasol
    B.line(c, 138, 318, 152, 452, "#6d4c41", 9);
    const parasolStripes = v === 0 ? 6 : 8;
    for (let i = 0; i < parasolStripes; i++) {
      c.beginPath(); c.moveTo(138, 318);
      c.arc(138, 318, 92, Math.PI + (i * Math.PI) / parasolStripes,
        Math.PI + ((i + 1) * Math.PI) / parasolStripes);
      c.closePath(); c.fillStyle = i % 2 ? "#ffffff" : "#ec407a"; c.fill();
    }
    B.circle(c, 138, 222, 10, "#e53935");
    // picnic blanket
    c.save(); c.translate(312, 478); c.transform(1, 0, -0.18, 0.62, 0, 0);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
      c.fillStyle = (i + j) % 2 ? "#ffffff" : "#ef5350";
      c.fillRect(-128 + i * 43, -62 + j * 36, 43, 36);
    }
    c.restore();
    // basket and food
    B.fillRR(c, 196, 430, 66, 46, 8, "#a9743f");
    B.fillRR(c, 190, 420, 78, 18, 8, "#8d5524");
    c.beginPath(); c.arc(229, 424, 30, Math.PI, 0); c.strokeStyle = "#8d5524"; c.lineWidth = 8; c.stroke();
    B.circle(c, 392, 452, 24, "#ffffff"); B.circle(c, 392, 452, 16, "#ffb300");
    B.circle(c, 352, 488, 20, "#ffffff"); B.circle(c, 352, 488, 12, "#ab47bc");
    if (v === 0) {
      c.beginPath(); c.arc(312, 436, 46, 0, Math.PI); c.closePath(); c.fillStyle = "#1e8e3e"; c.fill();
      c.beginPath(); c.arc(312, 436, 37, 0, Math.PI); c.closePath(); c.fillStyle = "#ffffff"; c.fill();
      c.beginPath(); c.arc(312, 436, 31, 0, Math.PI); c.closePath(); c.fillStyle = "#ef5350"; c.fill();
      for (const dx of [-18, 0, 18]) B.ellipse(c, 312 + dx, 452, 4, 7, "#263238");
    } else {
      B.fillRR(c, 272, 438, 80, 42, 8, "#8d5524");
      B.fillRR(c, 272, 438, 80, 16, 8, "#ec407a");
      B.circle(c, 290, 428, 12, "#e53935"); B.circle(c, 316, 420, 13, "#e53935"); B.circle(c, 340, 428, 12, "#e53935");
      B.line(c, 316, 408, 316, 392, "#ffd93b", 6); B.circle(c, 316, 386, 7, "#ff9800");
    }
    // dog or cat
    const pet = v === 0 ? "#a9743f" : "#fb8c00";
    B.ellipse(c, 104, 488, 52, 34, pet);
    B.circle(c, 150, 458, 30, pet);
    if (v === 0) {
      B.ellipse(c, 132, 446, 13, 26, "#6d4c41", 0.4);
      B.ellipse(c, 172, 470, 18, 13, "#d7a86e");
      B.circle(c, 186, 464, 7, "#263238");
      c.strokeStyle = pet; c.lineWidth = 13; c.lineCap = "round";
      c.beginPath(); c.moveTo(56, 478); c.quadraticCurveTo(28, 452, 40, 428); c.stroke();
    } else {
      B.tri(c, 128, 442, 136, 412, 150, 438, pet);
      B.tri(c, 156, 436, 172, 410, 178, 442, pet);
      c.strokeStyle = "#e65100"; c.lineWidth = 7;
      for (const dx of [-24, 0, 24]) { c.beginPath(); c.moveTo(104 + dx, 462); c.lineTo(104 + dx, 512); c.stroke(); }
      c.strokeStyle = pet; c.lineWidth = 12; c.lineCap = "round";
      c.beginPath(); c.moveTo(56, 492); c.quadraticCurveTo(24, 470, 34, 430); c.stroke();
    }
    B.circle(c, 158, 452, 5, "#263238");
    B.fillRR(c, 78, 512, 16, 26, 7, pet); B.fillRR(c, 122, 512, 16, 26, 7, pet);
    // lemonade jug and sandwiches on the blanket edge
    B.fillRR(c, 246, 452, 30, 42, 7, "rgba(255,241,118,.92)");
    B.ellipse(c, 261, 452, 15, 6, "#ffd93b");
    B.circle(c, 261, 468, 9, "#fff59d");
    B.tri(c, 404, 486, 436, 486, 420, 466, "#ffe0b2");
    B.tri(c, 404, 486, 436, 486, 420, 476, "#43a047");
    // flowers and grass
    B.flower(c, 492, 530, 1.25, v === 0 ? "#ab47bc" : "#7c4dff");
    B.flower(c, 432, 536, 0.9, "#ec407a");
    B.flower(c, 552, 538, 0.95, "#ff7043");
    B.flower(c, 40, 540, 0.85, "#42a5f5");
    for (const gx of [180, 250, 420, 575]) B.grassTuft(c, gx, 540, 1);
  },
});
