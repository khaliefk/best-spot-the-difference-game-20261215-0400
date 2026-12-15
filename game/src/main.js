// The Second Look: game state, frame loop, scoring, timer, hint economy.
// Scenes paint themselves into offscreen panels once; each frame blits the
// twins and draws slim markers, the loupe and the HUD over them.
import { PANEL_H, PANEL_W, rr, rrStroke } from './paint-kit.js';
import { MODES, SCENES } from './scenes.js';
import { drawFoundMarker, drawHintPulse, drawKeyboardRing, drawLoupe, drawMissedMarker, drawWrongX, spawnSparks, stepSparks } from './effects.js';
import { PANEL_LEFT, PANEL_RIGHT, VIEW_H, VIEW_W, drawFooter, drawHeader, drawMenu, drawOverlay, headerButtons, menuButtons, overlayButtons } from './hud.js';
import { attachInput, hitButton } from './input.js';
import { isMuted, setMuted, sndClick, sndFind, sndHint, sndLose, sndMiss, sndTick, sndWin } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

function paintPanel(scene, altered) {
  const off = document.createElement('canvas');
  off.width = PANEL_W; off.height = PANEL_H;
  scene.paint(off.getContext('2d'), () => altered);
  return off;
}
const PANELS = SCENES.map((s) => ({ left: paintPanel(s, false), right: paintPanel(s, true) }));

function loadStars() {
  try { return JSON.parse(localStorage.getItem('second-look-stars') || '{}'); } catch { return {}; }
}
const st = {
  screen: 'menu', mode: 'classic', sceneIdx: 0,
  found: new Set(), foundAt: {}, score: 0, streak: 0, bestStreak: 0,
  misses: 0, hintsUsed: 0, hintCooldown: 0, hintTarget: null, hintAge: 0,
  timeLeft: 0, elapsed: 0, t: 0, message: '', messageKind: '',
  mouse: null, ring: { x: 300, y: 260 }, ringVisible: false,
  loupeOn: true, shake: 0, wrongMark: null, sparks: [],
  earnedStars: 0, stars: loadStars(), lastTickSecond: -1,
};
function announce(text) { if (statusEl) statusEl.textContent = text; }
function scene() { return SCENES[st.sceneIdx]; }

export function startScene(idx, mode = st.mode) {
  st.sceneIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
  st.mode = mode;
  st.screen = 'play';
  st.found = new Set(); st.foundAt = {};
  st.score = 0; st.streak = 0; st.bestStreak = 0; st.misses = 0;
  st.hintsUsed = 0; st.hintCooldown = 0; st.hintTarget = null;
  st.timeLeft = MODES[mode].startTime(st.sceneIdx);
  st.elapsed = 0; st.message = ''; st.messageKind = '';
  st.wrongMark = null; st.sparks = []; st.shake = 0; st.lastTickSecond = -1;
  announce(`${scene().title}. ${scene().diffs.length} differences to find.`);
}
function finishWin() {
  st.screen = 'win';
  if (isFinite(st.timeLeft)) st.score += Math.round(st.timeLeft) * 10;
  const cost = st.misses + st.hintsUsed * 2;
  st.earnedStars = cost <= 1 ? 3 : cost <= 5 ? 2 : 1;
  const id = scene().id;
  if ((st.stars[id] || 0) < st.earnedStars) {
    st.stars[id] = st.earnedStars;
    try { localStorage.setItem('second-look-stars', JSON.stringify(st.stars)); } catch { /* private mode */ }
  }
  sndWin();
  announce(`Scene complete. ${st.earnedStars} stars. Score ${st.score}.`);
}
function finishLose() {
  st.screen = 'over'; st.timeLeft = 0;
  sndLose();
  announce(`Time up. ${st.found.size} of ${scene().diffs.length} found.`);
}
export function markSpot(localX, localY) {
  if (st.screen !== 'play') return 'ignored';
  const diffs = scene().diffs;
  const hit = diffs.find((d) => Math.hypot(d.x - localX, d.y - localY) <= d.r);
  if (hit && st.found.has(hit.id)) { st.message = 'Already found that one.'; st.messageKind = ''; return 'already'; }
  if (hit) {
    st.found.add(hit.id); st.foundAt[hit.id] = st.t;
    st.streak += 1; st.bestStreak = Math.max(st.bestStreak, st.streak);
    const gained = 100 + (st.streak - 1) * 25;
    st.score += gained;
    if (MODES[st.mode].findBonus) st.timeLeft += MODES[st.mode].findBonus;
    st.message = `Found: ${hit.label}. +${gained}`;
    st.messageKind = 'good';
    if (st.hintTarget && st.hintTarget.id === hit.id) st.hintTarget = null;
    spawnSparks(st.sparks, PANEL_LEFT.x + hit.x, PANEL_LEFT.y + hit.y);
    spawnSparks(st.sparks, PANEL_RIGHT.x + hit.x, PANEL_RIGHT.y + hit.y);
    sndFind(st.streak - 1);
    announce(`${st.found.size} of ${diffs.length} found, ${diffs.length - st.found.size} remain.`);
    if (st.found.size === diffs.length) finishWin();
    return 'found';
  }
  st.misses += 1; st.streak = 0;
  st.score = Math.max(0, st.score - 50);
  if (isFinite(st.timeLeft)) st.timeLeft -= MODES[st.mode].missPenalty;
  st.wrongMark = { x: localX, y: localY, age: 0 };
  st.shake = 0.28;
  st.message = MODES[st.mode].missPenalty
    ? `Not there. −${MODES[st.mode].missPenalty}s and the streak is gone.`
    : 'Not there. Look again, slower.';
  st.messageKind = 'bad';
  sndMiss();
  if (isFinite(st.timeLeft) && st.timeLeft <= 0) finishLose();
  return 'miss';
}
export function useHint() {
  if (st.screen !== 'play' || st.hintCooldown > 0) return false;
  const left = scene().diffs.filter((d) => !st.found.has(d.id));
  if (!left.length) return false;
  st.hintTarget = left[Math.floor(Math.random() * left.length)];
  st.hintAge = 0; st.hintCooldown = 12; st.hintsUsed += 1;
  st.score = Math.max(0, st.score - 75);
  st.message = 'A hint, for 75 points. Watch the gold ring.';
  st.messageKind = '';
  sndHint();
  return true;
}
function panelAt(p) {
  for (const [name, origin] of [['left', PANEL_LEFT], ['right', PANEL_RIGHT]]) {
    const lx = p.x - origin.x; const ly = p.y - origin.y;
    if (lx >= 0 && lx < PANEL_W && ly >= 0 && ly < PANEL_H) return { name, origin, lx, ly };
  }
  return null;
}
function pressButton(id) {
  sndClick();
  if (id.startsWith('mode:')) { st.mode = id.slice(5); return; }
  if (id.startsWith('scene:')) { startScene(Number(id.slice(6))); return; }
  if (id === 'hint') useHint();
  else if (id === 'pause' && st.screen === 'play') st.screen = 'pause';
  else if (id === 'resume') st.screen = 'play';
  else if (id === 'menu') st.screen = 'menu';
  else if (id === 'replay') startScene(st.sceneIdx);
  else if (id === 'next') startScene(st.sceneIdx + 1);
}
attachInput(canvas, {
  onMove(p) { st.mouse = p; },
  onLeave() { st.mouse = null; },
  onDown(p) {
    if (st.screen === 'menu') { const b = hitButton(menuButtons(st), p); if (b) pressButton(b.id); return; }
    if (st.screen !== 'play') { const b = hitButton(overlayButtons(st), p); if (b) pressButton(b.id); return; }
    const b = hitButton(headerButtons(), p);
    if (b) { pressButton(b.id); return; }
    const panel = panelAt(p);
    if (panel) { st.ring = { x: panel.lx, y: panel.ly }; markSpot(panel.lx, panel.ly); }
  },
  onKey(key, shift) {
    const step = shift ? 48 : 18;
    if (key.startsWith('Arrow')) {
      st.ringVisible = true;
      if (key === 'ArrowLeft') st.ring.x -= step;
      if (key === 'ArrowRight') st.ring.x += step;
      if (key === 'ArrowUp') st.ring.y -= step;
      if (key === 'ArrowDown') st.ring.y += step;
      st.ring.x = Math.max(8, Math.min(PANEL_W - 8, st.ring.x));
      st.ring.y = Math.max(8, Math.min(PANEL_H - 8, st.ring.y));
      return true;
    }
    if (key === 'Enter' || key === ' ') {
      if (st.screen === 'play') { st.ringVisible = true; markSpot(st.ring.x, st.ring.y); }
      else if (st.screen === 'menu') startScene(st.sceneIdx);
      return true;
    }
    const k = key.toLowerCase();
    if (k === 'h') { useHint(); return true; }
    if (k === 'r' && st.screen !== 'menu') { startScene(st.sceneIdx); return true; }
    if (k === 'p') {
      if (st.screen === 'play') st.screen = 'pause';
      else if (st.screen === 'pause') st.screen = 'play';
      return true;
    }
    if (k === 'l') { st.loupeOn = !st.loupeOn; st.message = st.loupeOn ? 'Loupe on.' : 'Loupe off.'; return true; }
    if (k === 'm') { setMuted(!isMuted()); st.message = isMuted() ? 'Muted.' : 'Sound on.'; return true; }
    if (key === 'Escape') { st.screen = st.screen === 'play' ? 'pause' : 'menu'; return true; }
    return false;
  },
});

function drawPanels(dt) {
  const shakeX = st.shake > 0 ? Math.sin(st.t * 70) * 5 * (st.shake / 0.28) : 0;
  for (const [origin, img] of [[PANEL_LEFT, PANELS[st.sceneIdx].left], [PANEL_RIGHT, PANELS[st.sceneIdx].right]]) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    rr(ctx, origin.x + shakeX, origin.y, PANEL_W, PANEL_H, 12, '#000');
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(origin.x + shakeX, origin.y, PANEL_W, PANEL_H, 12); ctx.clip();
    ctx.drawImage(img, origin.x + shakeX, origin.y);
    ctx.restore();
    rrStroke(ctx, origin.x + shakeX, origin.y, PANEL_W, PANEL_H, 12, 'rgba(232,220,194,.45)', 2);
  }
  // markers on both twins
  for (const origin of [PANEL_LEFT, PANEL_RIGHT]) {
    for (const d of scene().diffs) {
      const x = origin.x + shakeX + d.x; const y = origin.y + d.y;
      if (st.found.has(d.id)) drawFoundMarker(ctx, x, y, st.t - (st.foundAt[d.id] ?? 0));
      else if (st.screen === 'over') drawMissedMarker(ctx, x, y, st.t);
    }
    if (st.hintTarget && st.screen === 'play') {
      drawHintPulse(ctx, origin.x + shakeX + st.hintTarget.x, origin.y + st.hintTarget.y, Math.min(1, st.hintAge / 2.6));
    }
    if (st.wrongMark && st.wrongMark.age < 0.75) {
      drawWrongX(ctx, origin.x + shakeX + st.wrongMark.x, origin.y + st.wrongMark.y, st.wrongMark.age);
    }
    if (st.ringVisible && st.screen === 'play') {
      drawKeyboardRing(ctx, origin.x + shakeX + st.ring.x, origin.y + st.ring.y, st.t);
    }
  }
  stepSparks(ctx, st.sparks, dt);
  // hover loupe last, over the panel under the cursor
  if (st.screen === 'play' && st.loupeOn && st.mouse) {
    const panel = panelAt(st.mouse);
    if (panel) {
      const img = panel.name === 'left' ? PANELS[st.sceneIdx].left : PANELS[st.sceneIdx].right;
      drawLoupe(ctx, img, panel.origin.x, panel.origin.y, panel.lx, panel.ly);
    }
  }
  if (st.mode === 'blitz' && st.screen === 'play' && st.timeLeft <= 10) {
    const a = 0.1 + Math.sin(st.t * 6) * 0.05;
    const g = ctx.createRadialGradient(640, 360, 380, 640, 360, 760);
    g.addColorStop(0, 'rgba(200,40,30,0)'); g.addColorStop(1, `rgba(200,40,30,${a})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!st.frozen) st.t += dt;
  if (st.screen === 'play' && !st.frozen) {
    st.elapsed += dt;
    if (isFinite(st.timeLeft)) {
      st.timeLeft -= dt;
      const sec = Math.ceil(st.timeLeft);
      if (sec <= 5 && sec >= 1 && sec !== st.lastTickSecond) { st.lastTickSecond = sec; sndTick(); }
      if (st.timeLeft <= 0) finishLose();
    }
    if (st.hintCooldown > 0) st.hintCooldown = Math.max(0, st.hintCooldown - dt);
    if (st.hintTarget) { st.hintAge += dt; if (st.hintAge > 2.6) st.hintTarget = null; }
    if (st.wrongMark) st.wrongMark.age += dt;
    if (st.shake > 0) st.shake = Math.max(0, st.shake - dt);
  }
  const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#14100d'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - VIEW_W * scale) / 2, (canvas.height - VIEW_H * scale) / 2);
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  bg.addColorStop(0, '#241b13'); bg.addColorStop(1, '#171208');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  if (st.screen === 'menu') {
    drawMenu(ctx, st, PANELS.map((p) => p.left));
  } else {
    drawPanels(st.frozen ? 0 : dt);
    drawHeader(ctx, st);
    drawFooter(ctx, st);
    drawOverlay(ctx, st);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Staged states for the maker's screenshots (?shot=cover|menu|win|loupe):
// real renders of this code, frozen mid-game so the frame is readable.
const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  st.frozen = true; st.t = 12;
  if (shot === 'cover') {
    startScene(0, 'classic');
    for (const d of scene().diffs.slice(0, 4)) { st.found.add(d.id); st.foundAt[d.id] = 0; }
    st.score = 1450; st.streak = 4; st.bestStreak = 4; st.timeLeft = 132; st.elapsed = 48;
    st.message = `Found: ${scene().diffs[3].label}. Five quiet lies remain.`;
  } else if (shot === 'win') {
    startScene(1, 'classic');
    for (const d of scene().diffs) { st.found.add(d.id); st.foundAt[d.id] = 0; }
    st.score = 2380; st.elapsed = 96; st.misses = 1; st.hintsUsed = 0; st.bestStreak = 9; st.timeLeft = 74;
    st.earnedStars = 3; st.screen = 'win';
  } else if (shot === 'loupe') {
    startScene(2, 'blitz');
    for (const d of scene().diffs.slice(0, 3)) { st.found.add(d.id); st.foundAt[d.id] = 0; }
    st.score = 980; st.streak = 3; st.timeLeft = 9; st.elapsed = 52;
    st.mouse = { x: PANEL_RIGHT.x + 470, y: PANEL_RIGHT.y + 226 };
    st.message = 'Blitz: 9 seconds left. Every find buys 4 more.';
  }
}
window.__secondLook = { st, startScene, markSpot, useHint, SCENES, MODES };
