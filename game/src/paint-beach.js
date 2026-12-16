// Scene 2 (MEDIUM, 9): two loud changes (crab-or-starfish,
// bucket-or-castle); the rest hide in patterns: sail stripe shrinks,
// lighthouse bands multiply, umbrella stripes multiply, ball segments
// rotate, towel gains stripes, one gull and one coconut leave.
window.SD.scenes.push({
  id: "beach", name: "Beach Day", tag: "Patterns start to hide",
  level: "2 \u00b7 MEDIUM", levelColor: "#fb8c00",
  storySeconds: 140,
  diffs: [
    { x: 92, y: 188, r: 52, label: "one coconut dropped" },
    { x: 418, y: 76, r: 46, label: "one gull left" },
    { x: 292, y: 196, r: 60, label: "the red sail stripe shrank" },
    { x: 516, y: 212, r: 56, label: "the lighthouse gained stripes" },
    { x: 146, y: 372, r: 64, label: "the umbrella gained two stripes" },
    { x: 438, y: 452, r: 48, label: "the beach ball rolled over" },
    { x: 252, y: 482, r: 48, label: "the crab became a starfish" },
    { x: 528, y: 478, r: 50, label: "the bucket became a castle" },
    { x: 150, y: 512, r: 42, label: "the towel gained two stripes" },
  ],
  paint(c, v, W, H) {
    const B = window.SD.brushes;
    B.sky(c, "#29b6f6", "#e0f7fa", W, H);
    B.sun(c, 548, 70, 38, false);
    B.cloud(c, 250, 64, 0.8);
    B.bird(c, 382, 76, 1, "#ffffff"); B.bird(c, 454, 84, 0.95, "#ffffff");
    B.bird(c, 492, 52, 0.8, "#ffffff");
    if (v === 0) B.bird(c, 420, 58, 0.9, "#ffffff");
    // sea with big wave bands
    c.fillStyle = "#039be5"; c.fillRect(0, 252, W, 150);
    c.fillStyle = "#29b6f6"; c.fillRect(0, 252, W, 34);
    c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 7; c.lineCap = "round";
    for (const [wx, wy] of [[60, 300], [170, 336], [400, 316], [510, 352], [90, 368], [330, 372]]) {
      c.beginPath(); c.arc(wx, wy, 26, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    }
    // background detail, identical in both pictures: distant boat and
    // island, sea sparkle, shells, pebbles, footprints, cooler.
    B.ellipse(c, 96, 262, 62, 13, "#2eab4f");
    B.tri(c, 70, 262, 96, 224, 96, 262, "#1e8e3e");
    B.tri(c, 104, 262, 104, 232, 126, 262, "#43a047");
    B.line(c, 150, 300, 150, 262, "#6d4c41", 5);
    B.tri(c, 154, 264, 154, 296, 180, 296, "#ffffff");
    B.tri(c, 146, 272, 146, 296, 128, 296, "#ffd93b");
    B.ellipse(c, 154, 302, 30, 8, "#8d5524");
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 5; c.lineCap = "round";
    for (let i = 0; i < 18; i++) {
      const sx2 = 24 + ((i * 149) % 556), sy2 = 272 + ((i * 37) % 116);
      c.beginPath(); c.moveTo(sx2, sy2); c.lineTo(sx2 + 26, sy2); c.stroke();
    }
    B.cloud(c, 96, 118, 0.55, "rgba(255,255,255,.9)");
    B.cloud(c, 356, 140, 0.45, "rgba(255,255,255,.85)");
    // sailboat
    B.line(c, 292, 118, 292, 286, "#6d4c41", 9);
    B.tri(c, 300, 126, 300, 272, 392, 272, "#ffffff");
    if (v === 0) B.tri(c, 300, 170, 300, 272, 362, 272, "#e53935");
    else B.tri(c, 300, 216, 300, 272, 338, 272, "#e53935");
    B.tri(c, 284, 146, 284, 272, 216, 272, "#ffd93b");
    if (v === 1) B.tri(c, 284, 196, 284, 272, 242, 272, "#ffffff");
    B.tri(c, 292, 104, 292, 128, 330, 116, "#ec407a");
    c.beginPath(); c.moveTo(206, 288); c.lineTo(386, 288); c.lineTo(352, 330); c.lineTo(238, 330);
    c.closePath(); c.fillStyle = "#8d5524"; c.fill();
    c.fillStyle = "#e53935"; c.fillRect(206, 288, 180, 13);
    // lighthouse on rocks
    B.ellipse(c, 516, 356, 84, 34, "#90a4ae");
    B.ellipse(c, 470, 344, 44, 26, "#b0bec5");
    const bands = v === 0 ? 4 : 6;
    for (let i = 0; i < bands; i++) {
      c.fillStyle = i % 2 ? "#ffffff" : "#e53935";
      const bh = 208 / bands, yBot = 348 - i * bh;
      const twB = 34 - (348 - yBot) * 0.058, twT = 34 - (348 - (yBot - bh)) * 0.058;
      c.beginPath();
      c.moveTo(516 - twB, yBot); c.lineTo(516 + twB, yBot);
      c.lineTo(516 + twT, yBot - bh); c.lineTo(516 - twT, yBot - bh);
      c.closePath(); c.fill();
    }
    B.fillRR(c, 492, 112, 48, 34, 6, "#ffd93b");
    B.tri(c, 484, 114, 548, 114, 516, 82, "#37474f");
    B.fillRR(c, 504, 300, 24, 44, 10, "#37474f");
    // palm
    c.strokeStyle = "#8d5524"; c.lineWidth = 20; c.lineCap = "round";
    c.beginPath(); c.moveTo(52, 420); c.quadraticCurveTo(66, 300, 96, 206); c.stroke();
    c.strokeStyle = "#1e8e3e"; c.lineWidth = 15;
    for (const a of [-2.7, -2.1, -1.5, -0.9, -0.3]) {
      c.beginPath(); c.moveTo(96, 200);
      c.quadraticCurveTo(96 + Math.cos(a) * 78, 200 + Math.sin(a) * 78 - 26,
        96 + Math.cos(a) * 128, 200 + Math.sin(a) * 128 + 34);
      c.stroke();
    }
    B.circle(c, 76, 214, 17, "#6d4c41"); B.circle(c, 108, 220, 17, "#795548");
    if (v === 0) B.circle(c, 92, 196, 16, "#6d4c41");
    // sand
    c.fillStyle = "#ffe082"; c.fillRect(0, 402, W, H - 402);
    B.ellipse(c, 300, 420, 360, 42, "#ffecb3");
    c.strokeStyle = "#ffffff"; c.lineWidth = 9;
    c.beginPath(); c.moveTo(0, 404);
    for (let x = 0; x <= W; x += 40) c.quadraticCurveTo(x + 20, 390, x + 40, 404);
    c.stroke();
    // shells, pebbles, footprints, cooler (both pictures)
    for (let i = 0; i < 22; i++) {
      const px2 = 16 + ((i * 167) % 578), py2 = 438 + ((i * 59) % 96);
      B.ellipse(c, px2, py2, 9, 6, ["#ffffff", "#f8bbd0", "#d7ccc8", "#ffe0b2"][i % 4], i * 0.7);
    }
    c.fillStyle = "rgba(185,127,38,.5)";
    for (let i = 0; i < 6; i++) {
      B.ellipse(c, 316 + i * 26, 528 - (i % 2) * 12, 8, 13, "rgba(185,127,38,.45)", 0.4);
    }
    B.fillRR(c, 330, 452, 52, 40, 8, "#e53935");
    B.fillRR(c, 326, 442, 60, 16, 7, "#ffffff");
    B.fillRR(c, 342, 470, 28, 8, 4, "#ffffff");
    B.fillRR(c, 34, 466, 18, 34, 6, "#ffd93b");
    B.fillRR(c, 38, 456, 10, 12, 4, "#fb8c00");
    for (const gx3 of [24, 566, 596]) B.grassTuft(c, gx3, 440, 0.9);
    // umbrella and towel
    B.line(c, 146, 380, 164, 500, "#6d4c41", 9);
    const umbStripes = v === 0 ? 6 : 8;
    for (let i = 0; i < umbStripes; i++) {
      c.beginPath(); c.moveTo(146, 380);
      c.arc(146, 380, 100, Math.PI + (i * Math.PI) / umbStripes,
        Math.PI + ((i + 1) * Math.PI) / umbStripes);
      c.closePath();
      c.fillStyle = i % 2 ? "#ffffff" : "#ec407a";
      c.fill();
    }
    c.save(); c.translate(150, 512); c.transform(1, 0, -0.22, 0.5, 0, 0);
    const towelStripes = v === 0 ? 5 : 7;
    for (let i = 0; i < towelStripes; i++) {
      c.fillStyle = i % 2 ? "#ffffff" : "#42a5f5";
      c.fillRect(-82 + i * (164 / towelStripes), -44, 164 / towelStripes, 88);
    }
    c.restore();
    // beach ball
    const ballCols = ["#e53935", "#ffd93b", "#ffffff"];
    const ballSpin = v === 0 ? -0.5 : 0.55;
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(438, 452);
      c.arc(438, 452, 44, (i * 2 * Math.PI) / 3 + ballSpin, ((i + 1) * 2 * Math.PI) / 3 + ballSpin);
      c.closePath(); c.fillStyle = ballCols[i]; c.fill();
    }
    B.circle(c, 438, 452, 10, "#ffffff");
    // crab or starfish
    if (v === 0) {
      B.ellipse(c, 252, 492, 44, 30, "#e53935");
      B.circle(c, 206, 458, 20, "#ef5350"); B.circle(c, 298, 458, 20, "#ef5350");
      B.circle(c, 236, 468, 9, "#ffffff"); B.circle(c, 268, 468, 9, "#ffffff");
      B.circle(c, 236, 468, 4, "#263238"); B.circle(c, 268, 468, 4, "#263238");
      c.strokeStyle = "#c62828"; c.lineWidth = 8; c.lineCap = "round";
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
        c.beginPath(); c.moveTo(252 + s * 38, 492 + i * 10);
        c.lineTo(252 + s * 72, 502 + i * 12); c.stroke();
      }
      c.beginPath(); c.arc(252, 492, 16, 0.15 * Math.PI, 0.85 * Math.PI);
      c.strokeStyle = "#7f0000"; c.lineWidth = 5; c.stroke();
    } else {
      B.star(c, 252, 486, 52, "#fb8c00");
      B.star(c, 252, 486, 34, "#ffb74d");
      B.circle(c, 240, 478, 5, "#263238"); B.circle(c, 264, 478, 5, "#263238");
      c.beginPath(); c.arc(252, 486, 13, 0.15 * Math.PI, 0.85 * Math.PI);
      c.strokeStyle = "#bf360c"; c.lineWidth = 5; c.stroke();
    }
    // bucket or sandcastle
    if (v === 0) {
      c.beginPath(); c.moveTo(496, 448); c.lineTo(560, 448); c.lineTo(550, 516); c.lineTo(506, 516);
      c.closePath(); c.fillStyle = "#1e88e5"; c.fill();
      c.fillStyle = "#ffd93b"; c.fillRect(492, 436, 72, 16);
      c.beginPath(); c.arc(528, 440, 30, Math.PI, 0); c.strokeStyle = "#1565c0"; c.lineWidth = 7; c.stroke();
      B.line(c, 562, 470, 586, 516, "#ec407a", 10);
      B.ellipse(c, 588, 522, 16, 10, "#ec407a", 0.7);
    } else {
      B.fillRR(c, 486, 462, 84, 56, 6, "#f2c14e");
      B.fillRR(c, 482, 428, 30, 90, 6, "#f7cf6b");
      B.fillRR(c, 544, 428, 30, 90, 6, "#f7cf6b");
      B.fillRR(c, 514, 408, 30, 60, 6, "#f7cf6b");
      B.tri(c, 529, 408, 529, 378, 562, 393, "#e53935");
      B.line(c, 529, 408, 529, 376, "#6d4c41", 5);
      B.fillRR(c, 518, 482, 22, 36, 10, "#b97f26");
    }
    B.star(c, 356, 516, 20, "#ff7043");
    B.ellipse(c, 66, 522, 26, 15, "#f8bbd0");
    B.ellipse(c, 66, 522, 15, 8, "#f48fb1");
  },
});
