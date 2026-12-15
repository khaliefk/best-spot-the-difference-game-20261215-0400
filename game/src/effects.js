// Markers and feedback. Found rings are deliberately slim (r=17, 3px stroke)
// so the object inside stays visible; the check badge sits on the rim.
export const MARKER_R = 17;

export function drawFoundMarker(c, x, y, age = 1) {
  const pop = age < 0.28 ? 1 + Math.sin((age / 0.28) * Math.PI) * 0.45 : 1;
  const r = MARKER_R * pop;
  c.save();
  c.beginPath(); c.arc(x, y, r + 2.5, 0, 7);
  c.strokeStyle = 'rgba(10,30,28,.55)'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(x, y, r, 0, 7);
  c.strokeStyle = '#2ee6c8'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.arc(x, y, r - 3.4, 0, 7);
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2; c.stroke();
  // tiny check badge on the rim, clear of the object
  const bx = x + r * 0.78; const by = y - r * 0.78;
  c.beginPath(); c.arc(bx, by, 7.5, 0, 7);
  c.fillStyle = '#0e7a68'; c.fill();
  c.strokeStyle = '#eafffa'; c.lineWidth = 1.6; c.stroke();
  c.beginPath(); c.moveTo(bx - 3.4, by + 0.4); c.lineTo(bx - 1, by + 2.8); c.lineTo(bx + 3.6, by - 2.8);
  c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  c.restore();
}
export function drawMissedMarker(c, x, y, t) {
  c.save();
  c.setLineDash([5, 4]); c.lineDashOffset = -t * 14;
  c.beginPath(); c.arc(x, y, MARKER_R, 0, 7);
  c.strokeStyle = '#ffb84d'; c.lineWidth = 3; c.stroke();
  c.setLineDash([]);
  c.beginPath(); c.arc(x, y, MARKER_R + 3, 0, 7);
  c.strokeStyle = 'rgba(60,32,0,.5)'; c.lineWidth = 1.4; c.stroke();
  c.restore();
}
export function drawHintPulse(c, x, y, t01) {
  // A shrinking ring that lands on the hiding place, then breathes.
  const r = t01 < 0.55 ? 86 - (t01 / 0.55) * 58 : 28 + Math.sin(t01 * 22) * 4;
  c.save();
  c.globalAlpha = t01 > 0.85 ? (1 - t01) / 0.15 : 1;
  c.beginPath(); c.arc(x, y, r, 0, 7);
  c.strokeStyle = '#ffd94d'; c.lineWidth = 3.4; c.stroke();
  c.beginPath(); c.arc(x, y, r + 5, 0, 7);
  c.strokeStyle = 'rgba(255,217,77,.4)'; c.lineWidth = 2; c.stroke();
  c.restore();
}
export function drawWrongX(c, x, y, age) {
  const s = 10 + Math.max(0, 0.18 - age) * 30;
  c.save(); c.globalAlpha = Math.max(0, 1 - age / 0.75);
  c.strokeStyle = '#ff5a4d'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
  c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
  c.stroke(); c.restore();
}
export function drawKeyboardRing(c, x, y, t) {
  const r = 20 + Math.sin(t * 4) * 2;
  c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    c.beginPath(); c.arc(x, y, r, a - 0.42, a + 0.42); c.stroke();
  }
  c.beginPath(); c.arc(x, y, 2.4, 0, 7); c.fillStyle = '#ffffff'; c.fill();
  c.restore();
}
// Hover loupe: a 2.1x circular magnifier over the panel under the cursor.
export function drawLoupe(c, panelCanvas, panelX, panelY, localX, localY) {
  const R = 82; const zoom = 2.1;
  const cx = panelX + localX; const cy = panelY + localY;
  c.save();
  c.beginPath(); c.arc(cx, cy, R + 7, 0, 7);
  c.fillStyle = 'rgba(12,10,8,.55)'; c.fill();
  c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
  const src = (R * 2) / zoom;
  c.drawImage(panelCanvas, localX - src / 2, localY - src / 2, src, src, cx - R, cy - R, R * 2, R * 2);
  c.restore();
  c.save();
  c.beginPath(); c.arc(cx, cy, R, 0, 7);
  c.strokeStyle = '#e8dcc2'; c.lineWidth = 4; c.stroke();
  c.beginPath(); c.arc(cx, cy, R + 4, 0, 7);
  c.strokeStyle = '#5a4630'; c.lineWidth = 3; c.stroke();
  // handle
  c.beginPath(); c.moveTo(cx + R * 0.72, cy + R * 0.72); c.lineTo(cx + R * 1.18, cy + R * 1.18);
  c.strokeStyle = '#5a4630'; c.lineWidth = 13; c.lineCap = 'round'; c.stroke();
  // centre crosshair, kept tiny
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(cx - 9, cy); c.lineTo(cx - 3, cy); c.moveTo(cx + 3, cy); c.lineTo(cx + 9, cy);
  c.moveTo(cx, cy - 9); c.lineTo(cx, cy - 3); c.moveTo(cx, cy + 3); c.lineTo(cx, cy + 9);
  c.stroke();
  c.restore();
}
// Spark burst on a find.
export function spawnSparks(list, x, y) {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
    const sp = 46 + Math.random() * 90;
    list.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 26, age: 0, life: 0.55 + Math.random() * 0.3 });
  }
}
export function stepSparks(c, list, dt) {
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i]; p.age += dt;
    if (p.age > p.life) { list.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt;
    c.save(); c.globalAlpha = 1 - p.age / p.life;
    c.beginPath(); c.arc(p.x, p.y, 2.6, 0, 7);
    c.fillStyle = '#7df2dc'; c.fill(); c.restore();
  }
}
