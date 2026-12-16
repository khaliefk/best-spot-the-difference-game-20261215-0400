// Found rings, hint pulse, wrong-tap crosses, spark bursts and confetti.
// Rings are slim with a white edge so the changed object stays visible.
window.SD.effects = (() => {
  const B = window.SD.brushes;
  let sparks = [];
  let confetti = [];
  const COLORS = ["#ff4081", "#ffb300", "#00bfa5", "#2979ff", "#7c4dff", "#ff6d00"];

  function burst(x, y) {
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      sparks.push({ x, y, vx: Math.cos(a) * (90 + (i % 5) * 28), vy: Math.sin(a) * 120 - 40,
        life: 0.65, color: COLORS[i % COLORS.length] });
    }
  }
  function rainConfetti(w) {
    confetti = [];
    for (let i = 0; i < 130; i++) {
      confetti.push({ x: (i * 97) % w, y: -30 - ((i * 53) % 320), vy: 130 + (i % 7) * 26,
        vx: Math.sin(i * 2.7) * 36, rot: i * 0.7, color: COLORS[i % COLORS.length] });
    }
  }
  function step(dt) {
    sparks = sparks.filter((s) => (s.life -= dt) > 0);
    for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt; }
    for (const p of confetti) { p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 4; if (p.y > 830) p.y = -20; }
  }
  function foundRing(c, x, y, r, missed) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = "#ffffff"; c.lineWidth = 11; c.stroke();
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = missed ? "#ff8f00" : "#00c853"; c.lineWidth = 6; c.stroke();
    const bx = x + r * 0.72, by = y - r * 0.72;
    B.circle(c, bx, by, 15, "#ffffff");
    B.circle(c, bx, by, 12.5, missed ? "#ff8f00" : "#00c853");
    if (missed) B.text(c, "!", bx, by + 1, 17, "#ffffff");
    else {
      c.beginPath(); c.moveTo(bx - 6, by); c.lineTo(bx - 1.5, by + 5); c.lineTo(bx + 7, by - 5);
      c.strokeStyle = "#ffffff"; c.lineWidth = 3.6; c.lineCap = "round"; c.lineJoin = "round"; c.stroke();
    }
  }
  function hintRing(c, x, y, r, t) {
    const pulse = r + 16 - ((t * 60) % 34);
    c.beginPath(); c.arc(x, y, Math.max(r * 0.7, pulse), 0, Math.PI * 2);
    c.strokeStyle = "#ff8f00"; c.lineWidth = 7; c.setLineDash([14, 9]); c.stroke(); c.setLineDash([]);
    B.star(c, x, y - r - 16, 15, "#ffb300");
  }
  function wrongCross(c, x, y, age) {
    const s = 24 * (1 + Math.max(0, 0.25 - age));
    c.strokeStyle = "#ffffff"; c.lineWidth = 13; c.lineCap = "round";
    c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y - s); c.lineTo(x - s, y + s); c.stroke();
    c.strokeStyle = "#e53935"; c.lineWidth = 8;
    c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y - s); c.lineTo(x - s, y + s); c.stroke();
  }
  function drawParticles(c) {
    for (const s of sparks) B.circle(c, s.x, s.y, 5, s.color);
    for (const p of confetti) {
      c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
      c.fillStyle = p.color; c.fillRect(-7, -4, 14, 8); c.restore();
    }
  }
  // Sunbeam flicker wash over the changed panel while the beam is held:
  // warm pulsing light plus a glowing frame, so the eye catches what
  // blinks between the two pictures.
  function sunbeamWash(c, x, y, w, h, now) {
    const pulse = 0.13 + 0.09 * Math.sin(now * 15);
    c.fillStyle = "rgba(255,193,7," + pulse.toFixed(3) + ")";
    c.fillRect(x, y, w, h);
    c.save();
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.strokeStyle = "rgba(255,213,79,.4)"; c.lineWidth = 26;
    const shift = (now * 260) % 180;
    for (let rx = x - h + shift; rx < x + w; rx += 180) {
      c.beginPath(); c.moveTo(rx, y + h); c.lineTo(rx + h * 0.55, y); c.stroke();
    }
    c.restore();
    c.strokeStyle = "#ffb300"; c.lineWidth = 9;
    B.rr(c, x + 5, y + 5, w - 10, h - 10, 20); c.stroke();
  }
  return { burst, rainConfetti, step, foundRing, hintRing, wrongCross, drawParticles, sunbeamWash,
    clearConfetti() { confetti = []; } };
})();
