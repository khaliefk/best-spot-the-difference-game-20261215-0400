// Scene 3 (HARD, 10): three loud changes (sun-or-cloud, smoke hearts,
// sled-or-skis); the rest are pattern shifts: roof gains shingle stripes,
// pine loses three baubles, snowman scarf gains stripes, wreath baubles
// swap colours, present ribbon gains stripes, one window gets curtains,
// the lamp globe splits in two.
window.SD.scenes.push({
  id: "snow", name: "Snowy Village", tag: "Counts and stripes shift",
  level: "3 \u00b7 HARD", levelColor: "#e53935",
  storySeconds: 130,
  diffs: [
    { x: 92, y: 80, r: 50, label: "the sun hid behind a snow cloud" },
    { x: 438, y: 128, r: 48, label: "the chimney smoke turned to hearts" },
    { x: 132, y: 238, r: 60, label: "the roof gained shingle stripes" },
    { x: 512, y: 272, r: 54, label: "three baubles left the pine" },
    { x: 305, y: 356, r: 60, label: "the snowman scarf gained stripes" },
    { x: 132, y: 474, r: 54, label: "the sled became skis" },
    { x: 462, y: 374, r: 44, label: "the wreath baubles swapped colours" },
    { x: 430, y: 486, r: 50, label: "the pink present ribbon striped" },
    { x: 353, y: 285, r: 36, label: "one window got curtains" },
    { x: 572, y: 340, r: 34, label: "the lamp globe split in two" },
  ],
  paint(c, v, W, H) {
    const B = window.SD.brushes;
    B.sky(c, "#81d4fa", "#e1f5fe", W, H);
    if (v === 0) B.sun(c, 92, 80, 42, false);
    else {
      B.cloud(c, 92, 80, 1.05, "#eceff1");
      c.fillStyle = "#90caf9";
      for (const [sx, sy] of [[58, 128], [92, 142], [126, 128], [75, 162], [110, 164]]) {
        B.circle(c, sx, sy, 7, "#90caf9");
      }
    }
    B.cloud(c, 268, 62, 0.75);
    // distant snowy hills
    B.ellipse(c, 110, 330, 260, 130, "#e3f2fd");
    B.ellipse(c, 520, 340, 280, 140, "#dbeffd");
    // houses: left, centre, right
    const house = (x, y, w, wall, roof) => {
      B.fillRR(c, x, y, w, 150, 8, wall);
      B.tri(c, x - 18, y + 6, x + w + 18, y + 6, x + w / 2, y - 78, roof);
      B.tri(c, x - 18, y + 6, x + w + 18, y + 6, x + w / 2, y - 78, "rgba(255,255,255,0)");
      c.beginPath(); c.moveTo(x - 18, y + 6); c.lineTo(x + w / 2, y - 78); c.lineTo(x + w + 18, y + 6);
      c.strokeStyle = "#ffffff"; c.lineWidth = 13; c.lineJoin = "round"; c.stroke();
      B.fillRR(c, x + 16, y + 34, 38, 38, 6, "#fff59d");
      B.fillRR(c, x + w - 54, y + 34, 38, 38, 6, "#fff59d");
      B.line(c, x + 35, y + 34, x + 35, y + 72, "#8d5524", 5);
      B.line(c, x + w - 35, y + 34, x + w - 35, y + 72, "#8d5524", 5);
    };
    house(52, 252, 160, "#ffe0b2", "#c62828");
    if (v === 1) {
      c.save();
      B.tri(c, 34, 258, 230, 258, 132, 174, "rgba(0,0,0,0)");
      c.beginPath(); c.moveTo(34, 258); c.lineTo(230, 258); c.lineTo(132, 174);
      c.closePath(); c.clip();
      c.fillStyle = "rgba(255,255,255,.5)";
      for (let sy = 196; sy < 258; sy += 18) c.fillRect(30, sy, 204, 7);
      c.restore();
    }
    B.fillRR(c, 112, 330, 40, 72, 14, "#6d4c41");
    house(238, 232, 150, "#ffcdd2", "#5e35b1");
    if (v === 1) {
      B.fillRR(c, 334, 266, 15, 38, 4, "#e53935");
      B.fillRR(c, 357, 266, 15, 38, 4, "#e53935");
      B.fillRR(c, 334, 266, 38, 9, 4, "#c62828");
    }
    B.fillRR(c, 386, 402, 0, 0, 0, "#00000000");
    // chimney with smoke on centre house
    B.fillRR(c, 344, 150, 34, 58, 5, "#8d6e63");
    if (v === 0) {
      B.circle(c, 362, 128, 20, "#ffffff");
      B.circle(c, 392, 104, 26, "#ffffff");
      B.circle(c, 428, 84, 32, "#ffffff");
    } else {
      const heart = (x, y, s) => {
        c.beginPath();
        c.moveTo(x, y + 22 * s);
        c.bezierCurveTo(x - 34 * s, y - 6 * s, x - 16 * s, y - 30 * s, x, y - 12 * s);
        c.bezierCurveTo(x + 16 * s, y - 30 * s, x + 34 * s, y - 6 * s, x, y + 22 * s);
        c.fillStyle = "#ec407a"; c.fill();
      };
      heart(362, 124, 0.8); heart(398, 96, 1); heart(440, 72, 1.2);
    }
    house(420, 262, 140, "#c8e6c9", "#ef6c00");
    B.fillRR(c, 442, 336, 40, 76, 14, "#4e342e");
    {
      c.beginPath(); c.arc(462, 374, 27, 0, Math.PI * 2);
      c.strokeStyle = "#1e8e3e"; c.lineWidth = 15; c.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const col = (i + v) % 2 ? "#ffd93b" : "#e53935";
        B.circle(c, 462 + Math.cos(a) * 27, 374 + Math.sin(a) * 27, 7, col);
      }
      B.tri(c, 462, 404, 446, 424, 462, 418, "#e53935");
      B.tri(c, 462, 404, 478, 424, 462, 418, "#c62828");
    }
    // decorated pine
    const pine = (x, y, s, decorated, baubles) => {
      B.fillRR(c, x - 11 * s, y - 34 * s, 22 * s, 38 * s, 6 * s, "#6d4c41");
      B.tri(c, x - 66 * s, y - 26 * s, x + 66 * s, y - 26 * s, x, y - 128 * s, "#1e8e3e");
      B.tri(c, x - 52 * s, y - 96 * s, x + 52 * s, y - 96 * s, x, y - 188 * s, "#2eab4f");
      B.tri(c, x - 36 * s, y - 158 * s, x + 36 * s, y - 158 * s, x, y - 238 * s, "#43a047");
      c.strokeStyle = "#ffffff"; c.lineWidth = 8 * s; c.lineCap = "round";
      c.beginPath(); c.moveTo(x - 36 * s, y - 158 * s); c.lineTo(x, y - 238 * s); c.lineTo(x + 36 * s, y - 158 * s); c.stroke();
      if (decorated) {
        const spots = [[-30, -70], [26, -84], [-16, -128], [20, -146], [0, -196], [-38, -40], [40, -48]];
        spots.slice(0, baubles === undefined ? spots.length : baubles).forEach(([dx, dy], i) =>
          B.circle(c, x + dx * s, y + dy * s, 11 * s, ["#e53935", "#ffd93b", "#42a5f5", "#ec407a"][i % 4]));
        B.star(c, x, y - 252 * s, 20 * s, "#ffd93b");
      }
    };
    pine(512, 452, 0.92, true, v === 0 ? 7 : 4);
    pine(36, 470, 0.62, true);
    // snow ground
    c.fillStyle = "#ffffff"; c.fillRect(0, 402, W, H - 402);
    B.ellipse(c, 300, 420, 360, 40, "#f4fbff");
    B.ellipse(c, 150, 520, 220, 44, "#e3f2fd");
    B.ellipse(c, 500, 528, 190, 40, "#e3f2fd");
    // snowman
    B.circle(c, 305, 462, 62, "#ffffff");
    B.circle(c, 305, 462, 62, "rgba(144,202,249,.18)");
    B.circle(c, 305, 368, 46, "#ffffff");
    B.circle(c, 305, 300, 34, "#ffffff");
    c.strokeStyle = "#bbdefb"; c.lineWidth = 4;
    for (const [sx, sy, sr] of [[305, 462, 62], [305, 368, 46], [305, 300, 34]]) {
      c.beginPath(); c.arc(sx, sy, sr, 0, Math.PI * 2); c.stroke();
    }
    B.circle(c, 293, 292, 5, "#263238"); B.circle(c, 317, 292, 5, "#263238");
    B.tri(c, 305, 300, 342, 308, 305, 314, "#fb8c00");
    B.circle(c, 282, 310, 8, "rgba(255,120,120,.6)"); B.circle(c, 328, 310, 8, "rgba(255,120,120,.6)");
    B.circle(c, 305, 356, 6, "#263238"); B.circle(c, 305, 382, 6, "#263238");
    c.strokeStyle = "#6d4c41"; c.lineWidth = 9; c.lineCap = "round";
    c.beginPath(); c.moveTo(264, 362); c.lineTo(208, 318); c.stroke();
    c.beginPath(); c.moveTo(346, 362); c.lineTo(398, 330); c.stroke();
    B.fillRR(c, 268, 236, 74, 16, 8, "#263238");
    B.fillRR(c, 280, 192, 50, 48, 7, "#37474f");
    B.fillRR(c, 280, 226, 50, 13, 4, "#e53935");
    B.fillRR(c, 262, 326, 86, 22, 11, "#e53935");
    if (v === 0) {
      B.fillRR(c, 326, 340, 22, 58, 9, "#c62828");
    } else {
      c.fillStyle = "#ffffff";
      for (let sx = 274; sx < 344; sx += 18) c.fillRect(sx, 326, 8, 22);
      B.fillRR(c, 262, 340, 22, 58, 9, "#c62828");
      c.fillStyle = "#ffffff";
      for (let sy = 350; sy < 396; sy += 16) c.fillRect(262, sy, 22, 7);
    }
    // sled or skis
    if (v === 0) {
      B.fillRR(c, 72, 452, 122, 20, 9, "#c62828");
      B.fillRR(c, 84, 428, 16, 30, 6, "#8d5524"); B.fillRR(c, 164, 428, 16, 30, 6, "#8d5524");
      c.strokeStyle = "#37474f"; c.lineWidth = 9; c.lineCap = "round";
      c.beginPath(); c.moveTo(66, 492); c.lineTo(196, 492); c.quadraticCurveTo(222, 492, 218, 466); c.stroke();
      B.line(c, 196, 470, 232, 440, "#8d5524", 6);
    } else {
      c.strokeStyle = "#1e88e5"; c.lineWidth = 13; c.lineCap = "round";
      c.beginPath(); c.moveTo(66, 486); c.lineTo(196, 470); c.quadraticCurveTo(220, 466, 216, 446); c.stroke();
      c.strokeStyle = "#ec407a";
      c.beginPath(); c.moveTo(66, 512); c.lineTo(196, 496); c.quadraticCurveTo(220, 492, 216, 472); c.stroke();
      B.line(c, 112, 448, 128, 492, "#37474f", 7);
      B.line(c, 168, 440, 184, 484, "#37474f", 7);
      B.circle(c, 112, 444, 8, "#37474f"); B.circle(c, 168, 436, 8, "#37474f");
    }
    // presents
    const gift = (x, y, s, box, ribbon) => {
      B.fillRR(c, x - 30 * s, y - 24 * s, 60 * s, 48 * s, 6 * s, box);
      c.fillStyle = ribbon; c.fillRect(x - 7 * s, y - 24 * s, 14 * s, 48 * s);
      c.fillRect(x - 30 * s, y - 7 * s, 60 * s, 14 * s);
      B.ellipse(c, x - 13 * s, y - 32 * s, 14 * s, 8 * s, ribbon, -0.6);
      B.ellipse(c, x + 13 * s, y - 32 * s, 14 * s, 8 * s, ribbon, 0.6);
    };
    gift(402, 500, 1, "#7c4dff", "#ffd93b");
    gift(462, 506, 0.85, "#00acc1", "#ffffff");
    gift(432, 448, 0.8, "#ec407a", "#ffffff");
    if (v === 1) {
      c.fillStyle = "#ffd93b";
      for (let gx = 412; gx < 452; gx += 13) c.fillRect(gx, 429, 6, 38);
      for (let gy = 434; gy < 466; gy += 13) c.fillRect(408, gy, 48, 6);
    }
    // lamp
    B.line(c, 572, 470, 572, 356, "#37474f", 9);
    B.circle(c, 572, 340, 30, "rgba(255,241,118,.35)");
    if (v === 0) B.circle(c, 572, 340, 22, "#fff59d");
    else { B.circle(c, 558, 340, 15, "#fff59d"); B.circle(c, 586, 340, 15, "#fff59d"); }
    B.tri(c, 544, 330, 600, 330, 572, 306, "#37474f");
  },
});
