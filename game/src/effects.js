// Markers, sparks, confetti. The found ring stays slim on purpose:
// the object inside it has to stay visible, it is the prize.
import { circ, seg } from "./paint-kit.js";

export function foundRing(c, x, y, r, age) {
  const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.22 : 1;
  const rad = r * pop;
  c.beginPath();
  c.arc(x, y, rad, 0, Math.PI * 2);
  c.strokeStyle = "rgba(16,42,67,0.55)";
  c.lineWidth = 5;
  c.stroke();
  c.beginPath();
  c.arc(x, y, rad, 0, Math.PI * 2);
  c.strokeStyle = "#8dff57";
  c.lineWidth = 3;
  c.stroke();
  // check badge on the rim
  const bx = x + rad * 0.72;
  const by = y - rad * 0.72;
  circ(c, bx, by, 10, "#8dff57");
  c.beginPath(); c.arc(bx, by, 10, 0, Math.PI * 2);
  c.strokeStyle = "#102a43"; c.lineWidth = 2; c.stroke();
  seg(c, bx - 4.5, by + 0.5, bx - 1.2, by + 4, "#102a43", 2.8);
  seg(c, bx - 1.2, by + 4, bx + 5, by - 4, "#102a43", 2.8);
}

export function missedRing(c, x, y, r, t) {
  const pulse = 1 + Math.sin(t * 5) * 0.06;
  c.beginPath();
  c.arc(x, y, r * pulse, 0, Math.PI * 2);
  c.strokeStyle = "#ffb703";
  c.lineWidth = 3.5;
  c.setLineDash([9, 7]);
  c.stroke();
  c.setLineDash([]);
}

export function hintRing(c, x, y, t) {
  const phase = (t % 1.6) / 1.6;
  const rad = 92 - phase * 52;
  c.beginPath();
  c.arc(x, y, rad, 0, Math.PI * 2);
  c.strokeStyle = `rgba(255,209,102,${0.35 + phase * 0.6})`;
  c.lineWidth = 4;
  c.stroke();
  c.beginPath();
  c.arc(x, y, rad + 14, 0, Math.PI * 2);
  c.strokeStyle = "rgba(255,209,102,0.35)";
  c.lineWidth = 2.5;
  c.stroke();
}

export function wrongCross(c, x, y, age) {
  const a = Math.max(0, 1 - age / 0.7);
  const s = 13;
  seg(c, x - s, y - s, x + s, y + s, `rgba(230,57,70,${a})`, 6);
  seg(c, x + s, y - s, x - s, y + s, `rgba(230,57,70,${a})`, 6);
  c.beginPath();
  c.arc(x, y, 20 + age * 26, 0, Math.PI * 2);
  c.strokeStyle = `rgba(230,57,70,${a * 0.7})`;
  c.lineWidth = 3;
  c.stroke();
}

export function makeSparks(x, y, color = "#8dff57") {
  const parts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + Math.random() * 0.3;
    const v = 60 + Math.random() * 130;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0, ttl: 0.55 + Math.random() * 0.3, color });
  }
  return parts;
}

export function stepSparks(c, parts, dt) {
  for (const p of parts) {
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    const a = Math.max(0, 1 - p.life / p.ttl);
    circ(c, p.x, p.y, 3.4 * a + 0.6, p.color);
  }
  return parts.filter((p) => p.life < p.ttl);
}

const CONFETTI_COLORS = ["#ff8fa3", "#ffd166", "#7bf1d3", "#8dff57", "#c77dff", "#37c8d9"];
export function makeConfetti(w) {
  const parts = [];
  for (let i = 0; i < 150; i++) {
    parts.push({
      x: Math.random() * w,
      y: -30 - Math.random() * 320,
      vx: -40 + Math.random() * 80,
      vy: 130 + Math.random() * 170,
      rot: Math.random() * Math.PI,
      vr: -4 + Math.random() * 8,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    });
  }
  return parts;
}

export function stepConfetti(c, parts, dt, h) {
  for (const p of parts) {
    p.x += p.vx * dt + Math.sin(p.rot * 3) * 34 * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    c.save();
    c.translate(p.x, p.y);
    c.rotate(p.rot);
    c.fillStyle = p.color;
    c.fillRect(-6, -3.4, 12, 6.8);
    c.restore();
    if (p.y > h + 30) { p.y = -30; p.x = Math.random() * 1280; }
  }
}
