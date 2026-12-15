// Everything drawn around the two pictures: the top HUD with the found
// counter and timer, the footer with messages and buttons, the menu with
// mode cards and scene thumbnails, and the end-of-level overlays.
// Button rectangles are defined here once and shared with the input code,
// so what a player sees is exactly what a click hits.

import {
  circle, ellipse, fillRounded, glowDisc, polygon, ring, roundedRect,
  strokeLine, verticalGradient,
} from './paint-kit.js';
import { MODES, SCENES } from './scenes.js';

export const VIEW = { width: 1280, height: 800 };
export const PANELS = {
  left: { x: 28, y: 116, size: 600 },
  right: { x: 652, y: 116, size: 600 },
};

const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
const INK = '#f4f1e6';
const MUTED = '#a9b4cc';
const ACCENT = '#ffd977';
const TEAL = '#3fd8c2';

export function formatClock(seconds) {
  if (!Number.isFinite(seconds)) return '--:--';
  const total = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

export function paintBackdrop(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, VIEW.height, [
    [0, '#141b33'], [0.55, '#1a2340'], [1, '#10162a'],
  ]);
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  glowDisc(ctx, 180, 60, 320, '#2e4a7c', 0.35);
  glowDisc(ctx, 1120, 740, 340, '#5e3a6e', 0.3);
}

function text(ctx, value, x, y, size, color, align = 'left', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export function drawButton(ctx, rect, label, options = {}) {
  const { hover = false, accent = false, disabled = false, size = 19 } = options;
  const fill = disabled ? '#2a3350' : accent ? '#e8a33d' : hover ? '#3a4a74' : '#2c3a5e';
  fillRounded(ctx, rect.x, rect.y, rect.w, rect.h, 12, fill);
  ctx.strokeStyle = accent ? '#ffd977' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  roundedRect(ctx, rect.x + 1, rect.y + 1, rect.w - 2, rect.h - 2, 11);
  ctx.stroke();
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, size,
    disabled ? '#77819e' : accent ? '#33220f' : INK, 'center', 800);
}

export function footerButtons(state) {
  const y = 736;
  const hintLabel = state.hintCooldownLeft > 0
    ? `Hint ${Math.ceil(state.hintCooldownLeft)}s`
    : `Hint (${state.hintsLeft})  H`;
  return [
    { id: 'hint', x: 796, y, w: 150, h: 48, label: hintLabel, accent: true, disabled: state.hintsLeft <= 0 || state.hintCooldownLeft > 0 },
    { id: 'restart', x: 958, y, w: 110, h: 48, label: 'Restart' },
    { id: 'mute', x: 1080, y, w: 84, h: 48, label: state.muted ? 'Unmute' : 'Mute' },
    { id: 'menu', x: 1176, y, w: 84, h: 48, label: 'Menu' },
  ];
}

export function drawHud(ctx, state) {
  const { scene } = state;
  const total = scene.differences.length;
  const found = state.found.size;
  const remain = total - found;

  // Left: where you are.
  text(ctx, 'T W I N   H A R B O R S', 30, 26, 15, TEAL, 'left', 800);
  text(ctx, scene.name, 30, 58, 34, INK, 'left', 800);
  text(ctx, `${scene.place}  ·  ${state.sceneIndex + 1} of ${SCENES.length}  ·  ${state.mode.name}`,
    30, 90, 16.5, MUTED, 'left', 600);

  // Center: the counter, big enough to read across the room, with pips.
  const counter = `${found} of ${total} found`;
  text(ctx, counter, 585, 44, 46, INK, 'center', 800);
  const pipGap = 30;
  const pipStartX = 585 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i++) {
    const x = pipStartX + i * pipGap;
    if (i < found) {
      circle(ctx, x, 82, 10, TEAL);
      ctx.strokeStyle = '#0f2e2a';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 4.5, 82);
      ctx.lineTo(x - 1, 86);
      ctx.lineTo(x + 5, 77.5);
      ctx.stroke();
    } else {
      ring(ctx, x, 82, 10, 2.6, 'rgba(255,255,255,0.45)');
      circle(ctx, x, 82, 3, 'rgba(255,255,255,0.35)');
    }
  }
  text(ctx, remain === 1 ? '1 remain' : `${remain} remain`,
    585 + ((total - 1) * pipGap) / 2 + 30, 82, 21, ACCENT, 'left', 800);

  // Right: clock, its bar, score and streak.
  const lowTime = state.mode.id !== 'zen' && state.timeLeft <= 10;
  const pulse = lowTime ? 0.65 + Math.sin(state.now * 7) * 0.35 : 1;
  ctx.save();
  ctx.globalAlpha = pulse;
  text(ctx, state.mode.id === 'zen' ? formatClock(state.elapsed) : formatClock(state.timeLeft),
    1250, 42, 46, lowTime ? '#ff7e6b' : INK, 'right', 800);
  ctx.restore();
  text(ctx, state.mode.id === 'zen' ? 'elapsed' : state.mode.id === 'blitz' ? 'finds add time' : 'time left',
    1250, 74, 15, MUTED, 'right', 600);
  if (state.mode.id !== 'zen') {
    const barW = 250;
    const fraction = Math.max(0, Math.min(1, state.timeLeft / state.timeBudget));
    fillRounded(ctx, 1250 - barW, 88, barW, 11, 5.5, '#2a3350');
    fillRounded(ctx, 1250 - barW, 88, Math.max(11, barW * fraction), 11, 5.5,
      lowTime ? '#ff7e6b' : fraction < 0.3 ? '#ffb84d' : TEAL);
  }
  text(ctx, `Score ${state.score}`, 1010, 42, 24, ACCENT, 'right', 800);
  if (state.streak >= 2) {
    text(ctx, `streak x${state.streak}`, 1010, 72, 18, '#ff9d76', 'right', 800);
  } else {
    text(ctx, state.mistakes === 0 ? 'no misses yet' : `${state.mistakes} miss${state.mistakes === 1 ? '' : 'es'}`,
      1010, 72, 16.5, MUTED, 'right', 600);
  }
}

export function drawFooter(ctx, state, hoverId) {
  text(ctx, state.message, 30, 760, 20, state.messageColor || INK, 'left', 700);
  for (const button of footerButtons(state)) {
    drawButton(ctx, button, button.label, {
      hover: hoverId === button.id,
      accent: button.accent,
      disabled: button.disabled,
      size: 18,
    });
  }
}

// --- Menu -----------------------------------------------------------------

export function menuModeCards() {
  return MODES.map((mode, i) => ({
    id: `mode:${mode.id}`, mode, x: 166 + i * 324, y: 126, w: 300, h: 88,
  }));
}

export function menuSceneCards() {
  return SCENES.map((scene, i) => ({
    id: `scene:${i}`,
    scene,
    index: i,
    x: 58 + (i % 3) * 402,
    y: 240 + Math.floor(i / 3) * 246,
    w: 378,
    h: 228,
  }));
}

function drawStars(ctx, x, y, earned, scale = 1) {
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(x + i * 30 * scale, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = i < earned ? '#ffd977' : 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const angle = -Math.PI / 2 + (p / 10) * Math.PI * 2;
      const r = p % 2 ? 6.5 : 14;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

export function drawMenu(ctx, state, hoverId, paintThumbnail) {
  text(ctx, 'TWIN HARBORS', 640, 52, 58, INK, 'center', 800);
  text(ctx, 'Two pictures. A handful of quiet lies. Find every difference.',
    640, 96, 21, MUTED, 'center', 600);

  for (const card of menuModeCards()) {
    const selected = state.selectedModeId === card.mode.id;
    fillRounded(ctx, card.x, card.y, card.w, card.h, 16,
      selected ? '#31436e' : '#212c4a');
    ctx.strokeStyle = selected ? ACCENT : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = selected ? 3.5 : 2;
    roundedRect(ctx, card.x + 1.5, card.y + 1.5, card.w - 3, card.h - 3, 15);
    ctx.stroke();
    text(ctx, card.mode.name, card.x + 22, card.y + 28, 27,
      selected ? ACCENT : INK, 'left', 800);
    if (selected) {
      circle(ctx, card.x + card.w - 28, card.y + 28, 13, ACCENT);
      ctx.strokeStyle = '#33220f';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(card.x + card.w - 34, card.y + 28);
      ctx.lineTo(card.x + card.w - 30, card.y + 33);
      ctx.lineTo(card.x + card.w - 21, card.y + 22);
      ctx.stroke();
    }
    // Wrap the blurb by hand: the three blurbs are short and known.
    const words = card.mode.blurb.split(' ');
    let line = '';
    let lineY = card.y + 56;
    for (const word of words) {
      if ((line + word).length > 30) {
        text(ctx, line.trim(), card.x + 22, lineY, 16.5, MUTED, 'left', 600);
        line = '';
        lineY += 20;
      }
      line += `${word} `;
    }
    if (line.trim()) text(ctx, line.trim(), card.x + 22, lineY, 16.5, MUTED, 'left', 600);
  }

  for (const card of menuSceneCards()) {
    const hover = hoverId === card.id;
    ctx.save();
    if (hover) {
      ctx.shadowColor = 'rgba(255,217,119,0.45)';
      ctx.shadowBlur = 22;
    }
    fillRounded(ctx, card.x, card.y, card.w, card.h, 16, '#212c4a');
    ctx.restore();
    ctx.strokeStyle = hover ? ACCENT : 'rgba(255,255,255,0.16)';
    ctx.lineWidth = hover ? 3 : 2;
    roundedRect(ctx, card.x + 1, card.y + 1, card.w - 2, card.h - 2, 15);
    ctx.stroke();
    ctx.save();
    roundedRect(ctx, card.x + 8, card.y + 8, card.w - 16, 158, 11);
    ctx.clip();
    paintThumbnail(ctx, card.scene, card.x + 8, card.y + 8, card.w - 16, 158);
    ctx.restore();
    text(ctx, `${card.index + 1}. ${card.scene.name}`, card.x + 16, card.y + 188, 22, INK, 'left', 800);
    text(ctx, `${card.scene.differences.length} differences`,
      card.x + 16, card.y + 212, 16, MUTED, 'left', 600);
    drawStars(ctx, card.x + card.w - 86, card.y + 200, state.starsByScene[card.scene.id] || 0, 0.85);
  }

  text(ctx, 'Click a scene to play.  Mouse: click either picture.  Keys: arrows move the ring, Enter marks, H hint, M mute.',
    640, 762, 17.5, MUTED, 'center', 600);
}

// --- Overlays -------------------------------------------------------------

export function overlayButtons(state) {
  const y = 540;
  if (state.overlay === 'complete') {
    const buttons = [
      { id: 'replay', x: 430, y, w: 150, h: 54, label: 'Replay' },
      { id: 'menu', x: 700, y, w: 150, h: 54, label: 'Menu' },
    ];
    if (state.sceneIndex < SCENES.length - 1) {
      buttons.splice(1, 0, { id: 'next', x: 596, y, w: 150, h: 54, label: 'Next scene', accent: true });
      buttons[0].x = 414;
      buttons[2].x = 762;
    }
    return buttons;
  }
  if (state.overlay === 'gameover') {
    return [
      { id: 'replay', x: 500, y, w: 160, h: 54, label: 'Try again', accent: true },
      { id: 'menu', x: 676, y, w: 140, h: 54, label: 'Menu' },
    ];
  }
  return [];
}

export function drawOverlay(ctx, state, hoverId) {
  ctx.fillStyle = 'rgba(10,14,28,0.68)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const card = { x: 360, y: 168, w: 560, h: 448 };
  fillRounded(ctx, card.x, card.y, card.w, card.h, 24, '#1e2947');
  ctx.strokeStyle = 'rgba(255,217,119,0.55)';
  ctx.lineWidth = 2.5;
  roundedRect(ctx, card.x + 1.5, card.y + 1.5, card.w - 3, card.h - 3, 23);
  ctx.stroke();

  if (state.overlay === 'complete') {
    text(ctx, 'Scene complete', 640, 224, 44, INK, 'center', 800);
    text(ctx, state.scene.name, 640, 262, 21, MUTED, 'center', 600);
    // Stars pop in one after another.
    for (let i = 0; i < 3; i++) {
      const age = state.now - state.overlayAt - i * 0.28;
      const scale = age <= 0 ? 0.01 : Math.min(1.25, 0.4 + age * 2.4);
      const settled = Math.min(1, scale);
      ctx.save();
      ctx.translate(640 + (i - 1) * 92, 330);
      ctx.scale(settled * 2.6, settled * 2.6);
      ctx.fillStyle = i < state.earnedStars ? '#ffd977' : 'rgba(255,255,255,0.18)';
      if (i < state.earnedStars) glowDisc(ctx, 0, 0, 30, '#ffd977', 0.4);
      ctx.beginPath();
      for (let p = 0; p < 10; p++) {
        const angle = -Math.PI / 2 + (p / 10) * Math.PI * 2;
        const r = p % 2 ? 7 : 15;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (p === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    const rows = [
      ['Time', formatClock(state.elapsed)],
      ['Score', String(state.score)],
      ['Misses', String(state.mistakes)],
      ['Hints used', String(state.hintsUsed)],
      ['Best streak', `x${Math.max(1, state.bestStreak)}`],
    ];
    rows.forEach(([label, value], i) => {
      const y = 398 + i * 27;
      text(ctx, label, 520, y, 19, MUTED, 'left', 600);
      text(ctx, value, 760, y, 19, INK, 'right', 800);
    });
  } else if (state.overlay === 'gameover') {
    text(ctx, 'Out of time', 640, 238, 48, '#ff9d76', 'center', 800);
    const total = state.scene.differences.length;
    text(ctx, `You found ${state.found.size} of ${total} in ${state.scene.name}.`,
      640, 292, 23, INK, 'center', 700);
    text(ctx, 'The remaining differences are circled on the pictures.',
      640, 328, 18.5, MUTED, 'center', 600);
    ellipse(ctx, 640, 420, 120, 16, 'rgba(0,0,0,0.3)');
    // A small hourglass with the last grains fallen.
    polygon(ctx, [[596, 362], [684, 362], [648, 420], [632, 420]], 'rgba(200,225,250,0.35)');
    polygon(ctx, [[632, 420], [648, 420], [684, 478], [596, 478]], 'rgba(200,225,250,0.35)');
    polygon(ctx, [[612, 470], [668, 470], [640, 438]], '#ffd977');
    fillRounded(ctx, 588, 354, 104, 12, 6, '#8a5a33');
    fillRounded(ctx, 588, 474, 104, 12, 6, '#8a5a33');
    text(ctx, `Score ${state.score}`, 640, 516, 24, ACCENT, 'center', 800);
  }

  for (const button of overlayButtons(state)) {
    drawButton(ctx, button, button.label, {
      hover: hoverId === button.id,
      accent: button.accent,
      size: 20,
    });
  }
}
