// Shared big-shape brushes. Every scene is painted from these bold forms
// so both pictures stay readable even as a small thumbnail.
window.SD = { scenes: [] };

const B = {
  rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  },
  fillRR(c, x, y, w, h, r, color) { B.rr(c, x, y, w, h, r); c.fillStyle = color; c.fill(); },
  circle(c, x, y, r, color) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = color; c.fill(); },
  ellipse(c, x, y, rx, ry, color, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fillStyle = color; c.fill();
  },
  tri(c, x1, y1, x2, y2, x3, y3, color) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
    c.fillStyle = color; c.fill();
  },
  line(c, x1, y1, x2, y2, color, w) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.stroke();
  },
  sky(c, top, bottom, w, h) {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, top); g.addColorStop(1, bottom);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  },
  sun(c, x, y, r, shades) {
    c.strokeStyle = "#ffb300"; c.lineWidth = 9; c.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8));
      c.lineTo(x + Math.cos(a) * (r + 26), y + Math.sin(a) * (r + 26));
      c.stroke();
    }
    B.circle(c, x, y, r, "#ffd93b");
    B.circle(c, x, y, r - 7, "#ffe873");
    if (shades) {
      B.fillRR(c, x - r * 0.72, y - 13, r * 0.62, 24, 10, "#263238");
      B.fillRR(c, x + r * 0.1, y - 13, r * 0.62, 24, 10, "#263238");
      B.line(c, x - r * 0.1, y - 4, x + r * 0.1, y - 4, "#263238", 7);
    } else {
      B.circle(c, x - 14, y - 8, 5, "#8a5a00");
      B.circle(c, x + 14, y - 8, 5, "#8a5a00");
    }
    c.beginPath(); c.arc(x, y + 6, 17, 0.15 * Math.PI, 0.85 * Math.PI);
    c.strokeStyle = "#8a5a00"; c.lineWidth = 5; c.lineCap = "round"; c.stroke();
    B.circle(c, x - 26, y + 12, 8, "rgba(255,120,120,.65)");
    B.circle(c, x + 26, y + 12, 8, "rgba(255,120,120,.65)");
  },
  cloud(c, x, y, s, color) {
    const col = color || "#ffffff";
    B.ellipse(c, x, y, 52 * s, 26 * s, col);
    B.circle(c, x - 30 * s, y + 4 * s, 24 * s, col);
    B.circle(c, x + 4 * s, y - 14 * s, 30 * s, col);
    B.circle(c, x + 34 * s, y + 5 * s, 22 * s, col);
  },
  bird(c, x, y, s, color) {
    c.strokeStyle = color || "#1565c0"; c.lineWidth = 6 * s; c.lineCap = "round";
    c.beginPath(); c.arc(x - 14 * s, y, 15 * s, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(x + 14 * s, y, 15 * s, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
  },
  tree(c, x, y, s, leaf) {
    B.fillRR(c, x - 13 * s, y - 95 * s, 26 * s, 100 * s, 10 * s, "#8d5524");
    B.circle(c, x, y - 150 * s, 72 * s, leaf || "#2eab4f");
    B.circle(c, x - 58 * s, y - 105 * s, 48 * s, leaf || "#2eab4f");
    B.circle(c, x + 58 * s, y - 105 * s, 48 * s, leaf || "#2eab4f");
    B.circle(c, x - 24 * s, y - 168 * s, 34 * s, "rgba(255,255,255,.22)");
  },
  flower(c, x, y, s, petal) {
    B.line(c, x, y, x, y - 44 * s, "#1e8e3e", 7 * s);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      B.circle(c, x + Math.cos(a) * 17 * s, y - 58 * s + Math.sin(a) * 17 * s, 14 * s, petal);
    }
    B.circle(c, x, y - 58 * s, 12 * s, "#ffd93b");
  },
  grassTuft(c, x, y, s) {
    c.strokeStyle = "#1e8e3e"; c.lineWidth = 5 * s; c.lineCap = "round";
    for (const dx of [-12, 0, 12]) {
      c.beginPath(); c.moveTo(x + dx * s, y);
      c.quadraticCurveTo(x + dx * 1.6 * s, y - 22 * s, x + dx * 2.1 * s, y - 34 * s); c.stroke();
    }
  },
  star(c, x, y, r, color) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r * 0.48 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = color; c.fill();
  },
  text(c, str, x, y, size, color, align, weight) {
    c.font = (weight || 900) + " " + size + "px 'Trebuchet MS','Segoe UI',sans-serif";
    c.textAlign = align || "center"; c.textBaseline = "middle";
    c.fillStyle = color; c.fillText(str, x, y);
  },
};
window.SD.brushes = B;
