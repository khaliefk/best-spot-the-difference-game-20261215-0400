// Twin Harbors: a spot-the-difference game across six hand-painted places.
// This module owns the game state and the frame loop. Scenes paint into
// offscreen panels (the same painting twice, once with the difference
// flags on), markers and effects are drawn over the blitted panels, and
// the HUD, menu and overlays come from hud.js.

import { PANEL, circle, ellipse, fillRounded, ring, roundedRect, strokeLine } from './paint-kit.js';
import { SCENES, modeById } from './scenes.js';
import { SoundBank } from './audio.js';
import { attachInput, pointInRect } from './input.js';
import {
  PANELS, VIEW, drawFooter, drawHud, drawMenu, drawOverlay,
  footerButtons, menuModeCards, menuSceneCards, overlayButtons, paintBackdrop,
} from './hud.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const sound = new SoundBank();

const leftPanelCanvas = document.createElement('canvas');
const rightPanelCanvas = document.createElement('canvas');
leftPanelCanvas.width = leftPanelCanvas.height = PANEL;
rightPanelCanvas.width = rightPanelCanvas.height = PANEL;
const leftCtx = leftPanelCanvas.getContext('2d');
const rightCtx = rightPanelCanvas.getContext('2d');

// Menu thumbnails: each scene painted once, cropped to a wide band.
const thumbnailCache = new Map();
function paintThumbnail(targetCtx, scene, x, y, w, h) {
  if (!thumbnailCache.has(scene.id)) {
    const thumb = document.createElement('canvas');
    thumb.width = thumb.height = PANEL;
    scene.paint(thumb.getContext('2d'), new Set(), 2.4);
    thumbnailCache.set(scene.id, thumb);
  }
  const source = thumbnailCache.get(scene.id);
  const cropH = PANEL * (h / w);
  // Each scene's most recognizable band, as a fraction of the spare height.
  const cropBias = {
    'lantern-harbor': 0.42, 'ember-lane-market': 0.4, 'rooftop-garden': 0.16,
    'robot-repair-shop': 0.38, 'snowfall-station': 0.46, 'sunken-post-office': 0.42,
  }[scene.id] ?? 0.5;
  targetCtx.drawImage(source, 0, (PANEL - cropH) * cropBias, PANEL, cropH, x, y, w, h);
}

function loadStars() {
  try {
    return JSON.parse(localStorage.getItem('twin-harbors-stars') || '{}');
  } catch {
    return {};
  }
}

const state = {
  screen: 'menu', // menu | playing
  overlay: null, // null | complete | gameover
  overlayAt: 0,
  selectedModeId: 'classic',
  sceneIndex: 0,
  scene: SCENES[0],
  mode: modeById('classic'),
  found: new Set(),
  foundAt: new Map(),
  hintsLeft: 3,
  hintsUsed: 0,
  hintCooldownLeft: 0,
  hintDiffId: null,
  hintAt: -10,
  timeLeft: 0,
  timeBudget: 1,
  elapsed: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  message: '',
  messageColor: '#f4f1e6',
  muted: false,
  starsByScene: loadStars(),
  earnedStars: 0,
  now: 0,
  pointer: null,
  hoverId: null,
  cursor: { x: 300, y: 300, visible: false },
  wrongMarks: [],
  particles: [],
  shakeUntil: -1,
  lastTickSecond: -1,
  frozenTime: null, // screenshot presets pin the animation clock
};

function setMessage(message, color = '#f4f1e6') {
  state.message = message;
  state.messageColor = color;
}

function startScene(sceneIndex, modeId) {
  state.sceneIndex = sceneIndex;
  state.scene = SCENES[sceneIndex];
  state.mode = modeById(modeId);
  state.selectedModeId = modeId;
  state.screen = 'playing';
  state.overlay = null;
  state.found = new Set();
  state.foundAt = new Map();
  state.hintsLeft = state.mode.hints;
  state.hintsUsed = 0;
  state.hintCooldownLeft = 0;
  state.hintDiffId = null;
  state.timeBudget = state.mode.timeFor(state.scene);
  state.timeLeft = state.timeBudget;
  state.elapsed = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.wrongMarks = [];
  state.particles = [];
  state.cursor = { x: 300, y: 300, visible: false };
  state.lastTickSecond = -1;
  setMessage(`${state.scene.tagline} Click a difference in either picture.`);
}

function differenceFlags() {
  return new Set(state.scene.differences.map((diff) => diff.id));
}

function burstParticles(panelX, panelY, color) {
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 150;
    state.particles.push({
      x: panelX, y: panelY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      born: state.now,
      life: 0.65 + Math.random() * 0.4,
      color,
      size: 3 + Math.random() * 4,
    });
  }
}

function markDifference(diff) {
  state.found.add(diff.id);
  state.foundAt.set(diff.id, state.now);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const points = 100 + (state.streak - 1) * 25;
  state.score += points;
  if (state.hintDiffId === diff.id) state.hintDiffId = null;
  let bonusNote = '';
  if (state.mode.bonusPerFind > 0 && state.found.size < state.scene.differences.length) {
    state.timeLeft = Math.min(60, state.timeLeft + state.mode.bonusPerFind);
    bonusNote = `  +${state.mode.bonusPerFind}s`;
  }
  setMessage(`Found: ${diff.label}.  +${points}${bonusNote}`, '#3fd8c2');
  sound.playFound(state.streak - 1);
  burstParticles(PANELS.left.x + diff.x, PANELS.left.y + diff.y, '#3fd8c2');
  burstParticles(PANELS.right.x + diff.x, PANELS.right.y + diff.y, '#ffd977');
  if (state.found.size === state.scene.differences.length) completeScene();
}

function completeScene() {
  const timeBonus = state.mode.id === 'zen' ? 0 : Math.round(state.timeLeft) * 2;
  state.score += timeBonus;
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars = 2;
  if (state.mistakes >= 7 || state.hintsUsed >= 4) stars = 1;
  state.earnedStars = stars;
  const previous = state.starsByScene[state.scene.id] || 0;
  if (stars > previous) {
    state.starsByScene[state.scene.id] = stars;
    try {
      localStorage.setItem('twin-harbors-stars', JSON.stringify(state.starsByScene));
    } catch { /* private mode: stars simply do not persist */ }
  }
  state.overlay = 'complete';
  state.overlayAt = state.now;
  sound.playLevelComplete();
}

function gameOver() {
  state.overlay = 'gameover';
  state.overlayAt = state.now;
  state.timeLeft = 0;
  setMessage('Out of time. The circled ones were still hiding.', '#ff9d76');
  sound.playGameOver();
}

// A tap inside a panel, in panel coordinates. Returns true when it found
// something, so keyboard marking and tests share the same path.
function tapPanel(panelX, panelY) {
  if (state.screen !== 'playing' || state.overlay) return false;
  const candidates = state.scene.differences
    .filter((diff) => !state.found.has(diff.id))
    .map((diff) => ({ diff, dist: Math.hypot(diff.x - panelX, diff.y - panelY) }))
    .filter(({ diff, dist }) => dist <= Math.max(diff.r, 34))
    .sort((a, b) => a.dist - b.dist);
  if (candidates.length > 0) {
    markDifference(candidates[0].diff);
    return true;
  }
  // Already-found spots are forgiving: no penalty for tapping a ring.
  const already = state.scene.differences.some(
    (diff) => state.found.has(diff.id) && Math.hypot(diff.x - panelX, diff.y - panelY) <= diff.r,
  );
  if (already) {
    setMessage('That one is already circled. Keep looking.', '#a9b4cc');
    return false;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.shakeUntil = state.now + 0.32;
  state.wrongMarks.push({ x: panelX, y: panelY, born: state.now });
  let penaltyNote = '';
  if (state.mode.wrongPenaltySeconds > 0) {
    state.timeLeft -= state.mode.wrongPenaltySeconds;
    penaltyNote = `  -${state.mode.wrongPenaltySeconds}s`;
  }
  state.score = Math.max(0, state.score - 25);
  setMessage(`Not a difference.${penaltyNote}`, '#ff9d76');
  sound.playWrong();
  if (state.mode.id !== 'zen' && state.timeLeft <= 0) gameOver();
  return false;
}

function useHint() {
  if (state.screen !== 'playing' || state.overlay) return;
  if (state.hintsLeft <= 0 || state.hintCooldownLeft > 0) return;
  const remaining = state.scene.differences.filter((diff) => !state.found.has(diff.id));
  if (remaining.length === 0) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintDiffId = pick.id;
  state.hintAt = state.now;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintCooldownLeft = 6;
  state.score = Math.max(0, state.score - 50);
  setMessage('Hint: watch the pulsing ring.  -50', '#ffd977');
  sound.playHint();
}

function panelAt(point) {
  for (const side of ['left', 'right']) {
    const panel = PANELS[side];
    if (point.x >= panel.x && point.x < panel.x + panel.size
      && point.y >= panel.y && point.y < panel.y + panel.size) {
      return { side, x: point.x - panel.x, y: point.y - panel.y };
    }
  }
  return null;
}

function activateButton(id) {
  sound.ensureContext();
  if (id.startsWith('mode:')) {
    state.selectedModeId = id.slice(5);
    sound.playClick();
    return;
  }
  if (id.startsWith('scene:')) {
    sound.playClick();
    startScene(Number(id.slice(6)), state.selectedModeId);
    return;
  }
  switch (id) {
    case 'hint': useHint(); break;
    case 'restart': sound.playClick(); startScene(state.sceneIndex, state.mode.id); break;
    case 'mute':
      state.muted = sound.toggleMute();
      setMessage(state.muted ? 'Sound off.' : 'Sound on.', '#a9b4cc');
      break;
    case 'menu': sound.playClick(); state.screen = 'menu'; state.overlay = null; break;
    case 'next': sound.playClick(); startScene(state.sceneIndex + 1, state.mode.id); break;
    case 'replay': sound.playClick(); startScene(state.sceneIndex, state.mode.id); break;
    default: break;
  }
}

function currentButtons() {
  if (state.screen === 'menu') return [...menuModeCards(), ...menuSceneCards()];
  if (state.overlay) return overlayButtons(state);
  return footerButtons(state);
}

attachInput(canvas, VIEW.width, VIEW.height, {
  onPointerMove(point) {
    state.pointer = point;
    const hit = currentButtons().find((button) => pointInRect(point, button));
    state.hoverId = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : panelAt(point) && state.screen === 'playing' && !state.overlay ? 'crosshair' : 'default';
  },
  onPointerDown(point) {
    sound.ensureContext();
    const hit = currentButtons().find((button) => pointInRect(point, button));
    if (hit) {
      if (!hit.disabled) activateButton(hit.id);
      return;
    }
    if (state.screen === 'playing' && !state.overlay) {
      const panel = panelAt(point);
      if (panel) {
        state.cursor = { x: panel.x, y: panel.y, visible: false };
        tapPanel(panel.x, panel.y);
      }
    }
  },
  onPointerLeave() {
    state.pointer = null;
    state.hoverId = null;
  },
  onKey(key, shift) {
    const step = shift ? 52 : 18;
    switch (key) {
      case 'ArrowLeft': state.cursor.x = Math.max(12, state.cursor.x - step); break;
      case 'ArrowRight': state.cursor.x = Math.min(PANEL - 12, state.cursor.x + step); break;
      case 'ArrowUp': state.cursor.y = Math.max(12, state.cursor.y - step); break;
      case 'ArrowDown': state.cursor.y = Math.min(PANEL - 12, state.cursor.y + step); break;
      case 'Enter':
      case ' ':
        if (state.screen === 'playing' && !state.overlay) {
          sound.ensureContext();
          tapPanel(state.cursor.x, state.cursor.y);
        }
        return true;
      case 'h': case 'H': useHint(); return true;
      case 'm': case 'M': activateButton('mute'); return true;
      case 'r': case 'R':
        if (state.screen === 'playing') activateButton('restart');
        return true;
      case 'Escape':
        if (state.screen === 'playing') activateButton('menu');
        return true;
      default: return false;
    }
    state.cursor.visible = true;
    return true;
  },
});

// --- Drawing the play field ----------------------------------------------

function drawPanelFrame(panel) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  fillRounded(ctx, panel.x - 5, panel.y - 5, panel.size + 10, panel.size + 10, 18, '#0d1326');
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  roundedRect(ctx, panel.x - 5, panel.y - 5, panel.size + 10, panel.size + 10, 18);
  ctx.stroke();
}

function drawPanelTag(panel, label) {
  // Corner tag so the pair reads as Original / Twin at a glance.
  const w = label === 'ORIGINAL' ? 104 : 62;
  fillRounded(ctx, panel.x + 12, panel.y + 12, w, 30, 15, 'rgba(13,19,38,0.72)');
  ctx.fillStyle = '#f4f1e6';
  ctx.font = '800 15px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, panel.x + 12 + w / 2, panel.y + 28);
}

function drawFoundMarker(panel, diff) {
  const x = panel.x + diff.x;
  const y = panel.y + diff.y;
  const age = state.now - (state.foundAt.get(diff.id) ?? -10);
  const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
  const r = Math.max(30, diff.r * 0.82) * pop;
  ctx.save();
  ctx.shadowColor = 'rgba(63,216,194,0.8)';
  ctx.shadowBlur = 14;
  ring(ctx, x, y, r, 6, '#3fd8c2');
  ctx.restore();
  ring(ctx, x, y, r + 4.5, 2.2, 'rgba(255,255,255,0.9)');
  // Check badge at the ring's shoulder.
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  circle(ctx, bx, by, 14, '#3fd8c2');
  ring(ctx, bx, by, 14, 2.5, '#ffffff');
  ctx.strokeStyle = '#0f2e2a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 7, by - 5.5);
  ctx.stroke();
}

function drawHintPulse(panel, diff) {
  const age = state.now - state.hintAt;
  if (age > 3.2) return;
  const x = panel.x + diff.x;
  const y = panel.y + diff.y;
  for (let i = 0; i < 2; i++) {
    const phase = ((age * 0.9 + i * 0.5) % 1);
    const r = 16 + phase * 52;
    ctx.save();
    ctx.globalAlpha = (1 - phase) * 0.95;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -state.now * 40;
    ring(ctx, x, y, r, 5, '#ffd977');
    ctx.restore();
  }
  circle(ctx, x, y, 6, '#ffd977');
  ring(ctx, x, y, 6, 2, '#ffffff');
}

function drawWrongMarks(panel) {
  for (const mark of state.wrongMarks) {
    const age = state.now - mark.born;
    if (age > 0.8) continue;
    const x = panel.x + mark.x;
    const y = panel.y + mark.y;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.8;
    const s = 17 + age * 14;
    strokeLine(ctx, x - s, y - s, x + s, y + s, 7, '#ff5c4d');
    strokeLine(ctx, x + s, y - s, x - s, y + s, 7, '#ff5c4d');
    ring(ctx, x, y, s + 9, 3.5, '#ff5c4d');
    ctx.restore();
  }
}

function drawKeyboardCursor(panel) {
  if (!state.cursor.visible) return;
  const x = panel.x + state.cursor.x;
  const y = panel.y + state.cursor.y;
  ring(ctx, x, y, 26, 3.5, '#ffd977');
  ring(ctx, x, y, 30, 1.8, 'rgba(255,255,255,0.8)');
  strokeLine(ctx, x - 38, y, x - 30, y, 3.5, '#ffd977');
  strokeLine(ctx, x + 30, y, x + 38, y, 3.5, '#ffd977');
  strokeLine(ctx, x, y - 38, x, y - 30, 3.5, '#ffd977');
  strokeLine(ctx, x, y + 30, x, y + 38, 3.5, '#ffd977');
  circle(ctx, x, y, 3.5, '#ffd977');
}

// A magnifying loupe follows the mouse inside a panel, showing that spot
// at roughly double size. It samples the offscreen panel painting, so it
// can never reveal anything the picture itself does not show.
function drawLoupe() {
  if (!state.pointer || state.overlay || state.screen !== 'playing') return;
  const hit = panelAt(state.pointer);
  if (!hit) return;
  const source = hit.side === 'left' ? leftPanelCanvas : rightPanelCanvas;
  const panel = PANELS[hit.side];
  const radius = 86;
  const zoom = 2;
  const cx = state.pointer.x;
  const cy = state.pointer.y;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 20;
  circle(ctx, cx, cy, radius, '#0d1326');
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  const srcSize = (radius * 2) / zoom;
  ctx.drawImage(source,
    hit.x - srcSize / 2, hit.y - srcSize / 2, srcSize, srcSize,
    cx - radius, cy - radius, radius * 2, radius * 2);
  // Found rings stay visible through the glass.
  for (const diff of state.scene.differences) {
    if (!state.found.has(diff.id)) continue;
    const lx = cx + (diff.x - hit.x) * zoom;
    const ly = cy + (diff.y - hit.y) * zoom;
    ring(ctx, lx, ly, Math.max(30, diff.r * 0.82) * zoom, 6, '#3fd8c2');
  }
  ctx.restore();
  ring(ctx, cx, cy, radius, 6, '#e8a33d');
  ring(ctx, cx, cy, radius + 4, 2, 'rgba(255,255,255,0.85)');
  ellipse(ctx, cx - radius * 0.36, cy - radius * 0.44, 30, 15, 'rgba(255,255,255,0.2)', -0.6);
  void panel;
}

function drawParticles() {
  for (const particle of state.particles) {
    const age = state.now - particle.born;
    if (age > particle.life) continue;
    const x = particle.x + particle.vx * age;
    const y = particle.y + particle.vy * age + 190 * age * age;
    ctx.save();
    ctx.globalAlpha = 1 - age / particle.life;
    circle(ctx, x, y, particle.size * (1 - age / particle.life * 0.5), particle.color);
    ctx.restore();
  }
  state.particles = state.particles.filter((p) => state.now - p.born <= p.life);
}

function drawPlayField(animTime) {
  state.scene.paint(leftCtx, new Set(), animTime);
  state.scene.paint(rightCtx, differenceFlags(), animTime);

  const shaking = state.now < state.shakeUntil;
  const shakeX = shaking ? Math.sin(state.now * 90) * 5 : 0;

  for (const [side, label, source] of [
    ['left', 'ORIGINAL', leftPanelCanvas],
    ['right', 'TWIN', rightPanelCanvas],
  ]) {
    const panel = PANELS[side];
    ctx.save();
    ctx.translate(shakeX, 0);
    drawPanelFrame(panel);
    ctx.save();
    roundedRect(ctx, panel.x, panel.y, panel.size, panel.size, 14);
    ctx.clip();
    ctx.drawImage(source, panel.x, panel.y);
    ctx.restore();
    drawPanelTag(panel, label);
    for (const diff of state.scene.differences) {
      if (state.found.has(diff.id)) drawFoundMarker(panel, diff);
      else if (state.overlay === 'gameover') {
        // Reveal what was missed, in amber, once time has run out.
        ring(ctx, panel.x + diff.x, panel.y + diff.y, Math.max(30, diff.r * 0.82), 5, '#ffb84d');
        ring(ctx, panel.x + diff.x, panel.y + diff.y, Math.max(30, diff.r * 0.82) + 5, 2, 'rgba(255,255,255,0.85)');
      }
    }
    if (state.hintDiffId) {
      const diff = state.scene.differences.find((d) => d.id === state.hintDiffId);
      if (diff && !state.found.has(diff.id)) drawHintPulse(panel, diff);
    }
    drawWrongMarks(panel);
    drawKeyboardCursor(panel);
    ctx.restore();
  }
  drawParticles();
  drawLoupe();
}

// --- Screenshot presets ----------------------------------------------------
// ?shot=cover|market|blitz|menu pins a representative mid-game state with
// a frozen animation clock, so the store screenshots are real renders of
// the game exactly as a player sees it.

function applyShotPreset(name) {
  state.frozenTime = 3.1;
  state.now = 12;
  if (name === 'menu') {
    state.screen = 'menu';
    state.selectedModeId = 'classic';
    state.starsByScene = { 'lantern-harbor': 3, 'ember-lane-market': 2, 'rooftop-garden': 3 };
    return;
  }
  if (name === 'market') {
    startScene(1, 'classic');
    presetFound([0, 2, 3]);
    state.score = 340;
    state.streak = 2;
    state.timeLeft = 168;
    state.elapsed = 57;
    state.hintsLeft = 3;
    setMessage('Found: The oranges became apples.  +125', '#3fd8c2');
    return;
  }
  if (name === 'blitz') {
    startScene(4, 'blitz');
    presetFound([1, 2, 4, 5, 7]);
    state.score = 720;
    state.streak = 3;
    state.timeLeft = 9;
    state.timeBudget = 40;
    state.elapsed = 51;
    state.hintsLeft = 1;
    state.hintsUsed = 1;
    const target = state.scene.differences[0];
    state.hintDiffId = target.id;
    state.hintAt = state.now - 0.18;
    state.hintCooldownLeft = 5.4;
    setMessage('Hint: watch the pulsing ring.  -50', '#ffd977');
    return;
  }
  // cover: the harbor, four found, five still hiding.
  startScene(0, 'classic');
  presetFound([0, 2, 4, 7]);
  state.score = 520;
  state.streak = 2;
  state.timeLeft = 147;
  state.elapsed = 108;
  state.hintsLeft = 3;
  setMessage('Found: The dock cat slipped away.  +125', '#3fd8c2');
}

function presetFound(indexes) {
  for (const index of indexes) {
    const diff = state.scene.differences[index];
    state.found.add(diff.id);
    state.foundAt.set(diff.id, state.now - 5);
  }
}

// --- Frame loop -------------------------------------------------------------

let lastTimestamp = performance.now();
function frame(timestamp) {
  const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;
  if (state.frozenTime === null) {
    state.now += dt;
    if (state.screen === 'playing' && !state.overlay) {
      state.elapsed += dt;
      if (state.hintCooldownLeft > 0) state.hintCooldownLeft = Math.max(0, state.hintCooldownLeft - dt);
      if (state.hintDiffId && state.now - state.hintAt > 3.2) state.hintDiffId = null;
      if (state.mode.id !== 'zen') {
        state.timeLeft -= dt;
        const whole = Math.ceil(state.timeLeft);
        if (state.timeLeft <= 10.5 && whole !== state.lastTickSecond && whole > 0) {
          state.lastTickSecond = whole;
          sound.playTick();
        }
        if (state.timeLeft <= 0) gameOver();
      }
    }
  }
  const animTime = state.frozenTime ?? state.now;

  paintBackdrop(ctx);
  if (state.screen === 'menu') {
    drawMenu(ctx, state, state.hoverId, paintThumbnail);
  } else {
    drawHud(ctx, state);
    drawPlayField(animTime);
    drawFooter(ctx, state, state.hoverId);
    if (state.overlay) drawOverlay(ctx, state, state.hoverId);
  }
  requestAnimationFrame(frame);
}

const shotName = new URLSearchParams(location.search).get('shot');
if (shotName) applyShotPreset(shotName);

// A small handle for automated checks: read the state, tap a panel point.
window.__twinHarbors = { state, startScene, tapPanel, useHint, SCENES };

requestAnimationFrame(frame);
