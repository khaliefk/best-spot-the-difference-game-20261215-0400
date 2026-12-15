// Shared brushes for every scene painter: shapes, gradients, grain, lettering.
// Scene files compose these; nothing here knows about game state.
import { mulberry, range } from './rng.js';

export const PANEL_W = 600;
export const PANEL_H = 520;

export function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function rrStroke(c, x, y, w, h, r, stroke, lw = 2) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  c.strokeStyle = stroke; c.lineWidth = lw; c.stroke();
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, stroke, lw = 2, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = lw; c.lineCap = cap; c.stroke();
}
export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
}
export function txt(c, s, x, y, size, fill, align = 'center', weight = 700, family = 'Georgia, serif') {
  c.font = `${weight} ${size}px ${family}`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = fill;
  c.fillText(s, x, y);
}
export function vgrad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
export function glow(c, x, y, r, color, alpha = 0.35) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = alpha; c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
export function softShadow(c, x, y, rx, ry, alpha = 0.28) {
  ell(c, x, y, rx, ry, `rgba(20,12,6,${alpha})`);
}
// Deterministic speckle so both panels share the same dust and grain.
export function grain(c, seed, n, color, alpha, maxR = 1.6) {
  const rand = mulberry(seed);
  c.save(); c.globalAlpha = alpha; c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    c.beginPath();
    c.arc(rand() * PANEL_W, rand() * PANEL_H, 0.5 + rand() * maxR, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
export function vignette(c, strength = 0.22) {
  const g = c.createRadialGradient(300, 250, 210, 300, 260, 470);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,6,3,${strength})`);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
}
// A small wall clock; minuteHand lets a scene lie about the time by minutes.
export function wallClock(c, x, y, r, hourAngle, minuteAngle, face = '#f3e9d2', rim = '#5a3d24') {
  circ(c, x, y + 3, r, 'rgba(20,12,6,.35)');
  circ(c, x, y, r, rim); circ(c, x, y, r - 5, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(c, x + Math.sin(a) * (r - 13), y - Math.cos(a) * (r - 13),
      x + Math.sin(a) * (r - (big ? 20 : 17)), y - Math.cos(a) * (r - (big ? 20 : 17)), '#4a3826', big ? 3 : 1.6);
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.48, y - Math.cos(hourAngle) * r * 0.48, '#33241a', 4.5);
  line(c, x, y, x + Math.sin(minuteAngle) * r * 0.72, y - Math.cos(minuteAngle) * r * 0.72, '#33241a', 3);
  circ(c, x, y, 3.4, '#8a5a2b');
}
export function gear(c, x, y, r, teeth, fill, hole = '#2c2016', rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = fill;
  for (let i = 0; i < teeth; i++) {
    c.save(); c.rotate((i / teeth) * Math.PI * 2);
    c.fillRect(-r * 0.13, -r * 1.14, r * 0.26, r * 0.3); c.restore();
  }
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  c.fillStyle = hole; c.beginPath(); c.arc(0, 0, r * 0.34, 0, Math.PI * 2); c.fill();
  c.restore();
}
export function leaf(c, x, y, len, angle, fill) {
  c.save(); c.translate(x, y); c.rotate(angle);
  c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.42, -len * 0.3, len, 0);
  c.quadraticCurveTo(len * 0.42, len * 0.3, 0, 0);
  c.fillStyle = fill; c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(20,50,20,.45)', 1.4);
  c.restore();
}
export function jar(c, x, y, w, h, body, lid, content) {
  rr(c, x, y, w, h, 7, body);
  if (content) rr(c, x + 4, y + h * 0.34, w - 8, h * 0.6, 5, content);
  rr(c, x - 2, y - 9, w + 4, 12, 4, lid);
  rr(c, x + 6, y + 8, 5, h - 20, 2.5, 'rgba(255,255,255,.28)');
}
export function bookSpines(c, x, y, w, h, seed, palette) {
  const rand = mulberry(seed);
  let bx = x;
  while (bx < x + w - 14) {
    const bw = range(rand, 15, 27);
    const bh = h - range(rand, 0, 16);
    const col = palette[Math.floor(rand() * palette.length)];
    rr(c, bx, y + h - bh, bw - 2, bh, 2, col);
    line(c, bx + 3, y + h - bh + 12, bx + bw - 6, y + h - bh + 12, 'rgba(240,220,170,.55)', 2);
    line(c, bx + 3, y + h - 14, bx + bw - 6, y + h - 14, 'rgba(240,220,170,.4)', 2);
    bx += bw;
  }
}
export function plankFloor(c, y, h, base, seam, seed) {
  vgrad(c, 0, y, PANEL_W, h, [[0, base], [1, seam]]);
  const rand = mulberry(seed);
  for (let x = 0; x <= PANEL_W; x += 74) line(c, x, y, x - 26, y + h, 'rgba(30,18,8,.35)', 2);
  for (let i = 0; i < 46; i++) {
    const gx = rand() * PANEL_W; const gy = y + rand() * h;
    line(c, gx, gy, gx + range(rand, 18, 60), gy, 'rgba(30,18,8,.16)', 1.4);
  }
}
