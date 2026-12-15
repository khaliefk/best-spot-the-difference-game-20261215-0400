// Shared brushes for every scene painter. Panel space is 560 x 500.
export const PW = 560;
export const PH = 500;

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

export function box(c, x, y, w, h, r, fill) {
  rr(c, x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

export function circ(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function ring(c, x, y, r, color, width) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

export function seg(c, x1, y1, x2, y2, color, width) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = "round";
  c.stroke();
}

export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function label(c, text, x, y, size, color, align = "center", weight = 800) {
  c.fillStyle = color;
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(text, x, y);
}

export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function skyStars(c, seed, count, maxY, color = "#ffffff") {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PW;
    const y = rnd() * maxY;
    const r = 1 + rnd() * 2.2;
    c.globalAlpha = 0.35 + rnd() * 0.65;
    circ(c, x, y, r, color);
  }
  c.globalAlpha = 1;
}

export function awning(c, x, y, w, h, colorA, colorB, stripes = 8) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 === 0 ? colorA : colorB;
    c.fillRect(x + i * sw, y, sw + 1, h);
    c.beginPath();
    c.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    c.fill();
  }
}

export function lantern(c, x, y, r, body, glow = true) {
  if (glow) {
    const g = c.createRadialGradient(x, y, 2, x, y, r * 3.2);
    g.addColorStop(0, "rgba(255,214,120,0.55)");
    g.addColorStop(1, "rgba(255,214,120,0)");
    c.fillStyle = g;
    c.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  }
  ell(c, x, y, r * 0.82, r, body);
  c.strokeStyle = "rgba(90,30,20,0.45)";
  c.lineWidth = 1.6;
  for (const k of [-0.5, 0, 0.5]) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(r * 0.82 * Math.cos(k * 1.4)) + 1, r, 0, 0, Math.PI * 2);
    c.stroke();
  }
  box(c, x - r * 0.34, y - r - 4, r * 0.68, 6, 2, "#7c3f21");
  box(c, x - r * 0.34, y + r - 2, r * 0.68, 6, 2, "#7c3f21");
  seg(c, x, y + r + 4, x, y + r + 16, "#ffd166", 3);
}

export function cat(c, x, y, s, fur, opts = {}) {
  const stripes = opts.stripes ?? 3;
  // tail
  c.beginPath();
  c.moveTo(x + 26 * s, y + 8 * s);
  c.quadraticCurveTo(x + 52 * s, y - 6 * s, x + 46 * s, y - 34 * s);
  c.strokeStyle = fur;
  c.lineWidth = 11 * s;
  c.lineCap = "round";
  c.stroke();
  c.strokeStyle = "rgba(60,30,10,0.55)";
  c.lineWidth = 4 * s;
  for (let i = 0; i < stripes; i++) {
    const t = i / Math.max(1, stripes);
    const tx = x + (50 - t * 6) * s;
    const ty = y - (2 + t * 28) * s;
    seg(c, tx - 6 * s, ty, tx + 6 * s, ty - 3 * s, "rgba(60,30,10,0.55)", 4 * s);
  }
  ell(c, x, y, 30 * s, 24 * s, fur); // body
  circ(c, x - 24 * s, y - 22 * s, 19 * s, fur); // head
  tri(c, x - 40 * s, y - 34 * s, x - 34 * s, y - 52 * s, x - 24 * s, y - 38 * s, fur);
  tri(c, x - 16 * s, y - 40 * s, x - 8 * s, y - 54 * s, x - 4 * s, y - 36 * s, fur);
  tri(c, x - 36 * s, y - 38 * s, x - 33 * s, y - 47 * s, x - 27 * s, y - 39 * s, "#ffb3c1");
  circ(c, x - 30 * s, y - 24 * s, 2.6 * s, "#22223b");
  circ(c, x - 16 * s, y - 24 * s, 2.6 * s, "#22223b");
  tri(c, x - 25 * s, y - 17 * s, x - 20 * s, y - 17 * s, x - 22.5 * s, y - 13 * s, "#e56b6f");
  ell(c, x - 14 * s, y + 20 * s, 12 * s, 6 * s, fur);
  ell(c, x + 16 * s, y + 20 * s, 12 * s, 6 * s, fur);
}

export function person(c, x, y, s, shirt, skin, hair) {
  circ(c, x, y - 34 * s, 13 * s, skin);
  c.beginPath();
  c.arc(x, y - 38 * s, 13 * s, Math.PI, Math.PI * 2);
  c.fillStyle = hair;
  c.fill();
  box(c, x - 14 * s, y - 22 * s, 28 * s, 38 * s, 9 * s, shirt);
  seg(c, x - 14 * s, y - 14 * s, x - 26 * s, y + 8 * s, shirt, 9 * s);
  seg(c, x + 14 * s, y - 14 * s, x + 26 * s, y + 8 * s, shirt, 9 * s);
  seg(c, x - 7 * s, y + 16 * s, x - 8 * s, y + 40 * s, "#33355e", 10 * s);
  seg(c, x + 7 * s, y + 16 * s, x + 9 * s, y + 40 * s, "#33355e", 10 * s);
}

export function pine(c, x, y, s, green = "#1d7a4f") {
  box(c, x - 5 * s, y - 18 * s, 10 * s, 20 * s, 3, "#6b4226");
  tri(c, x - 34 * s, y - 14 * s, x + 34 * s, y - 14 * s, x, y - 74 * s, green);
  tri(c, x - 27 * s, y - 48 * s, x + 27 * s, y - 48 * s, x, y - 102 * s, green);
  tri(c, x - 19 * s, y - 80 * s, x + 19 * s, y - 80 * s, x, y - 128 * s, green);
}

export function crateFruit(c, x, y, w, fruit, leaf = "#2a9d5c") {
  const rnd = seeded(Math.round(x * 7 + y));
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 5; i++) {
      const fx = x + 14 + i * ((w - 28) / 4) + (row ? 6 : 0);
      const fy = y - 8 - row * 17 + rnd() * 3;
      circ(c, fx, fy, 11, fruit);
      ell(c, fx + 5, fy - 10, 6, 3, leaf, -0.6);
    }
  }
  box(c, x, y, w, 34, 4, "#a9713d");
  seg(c, x + 4, y + 11, x + w - 4, y + 11, "#7c4f24", 3);
  seg(c, x + 4, y + 23, x + w - 4, y + 23, "#7c4f24", 3);
}
