// Heads-up display: header counter, menu with scene cards, win/lose/pause
// overlays, and the button geometry the input layer hit-tests against.
import { circ, rr, rrStroke, txt } from './paint-kit.js';
import { MODES, MODE_ORDER, SCENES, TOTAL_DIFFS } from './scenes.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_LEFT = { x: 24, y: 104 };
export const PANEL_RIGHT = { x: 656, y: 104 };

const INK = '#f3ead6';
const DIM = '#b8a888';
const ACCENT = '#2ee6c8';
const GOLD = '#f2c96e';

export function fmtTime(sec) {
  if (!isFinite(sec)) return '∞';
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function button(c, b, opts = {}) {
  const fill = opts.active ? '#0e7a68' : opts.primary ? '#8c3b2e' : 'rgba(58,44,30,.92)';
  rr(c, b.x, b.y, b.w, b.h, 10, fill);
  rrStroke(c, b.x, b.y, b.w, b.h, 10, opts.active ? ACCENT : 'rgba(232,220,194,.4)', opts.active ? 2.4 : 1.4);
  if (opts.cooldown01 > 0) {
    c.save(); c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 10); c.clip();
    c.fillStyle = 'rgba(10,8,6,.55)';
    c.fillRect(b.x, b.y, b.w * opts.cooldown01, b.h);
    c.restore();
  }
  txt(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, opts.size || 17, INK, 'center', 700, 'system-ui, sans-serif');
}
export function headerButtons() {
  return [
    { id: 'hint', x: 1006, y: 18, w: 118, h: 44, label: 'Hint (H)' },
    { id: 'pause', x: 1134, y: 18, w: 58, h: 44, label: '❚❚' },
    { id: 'menu', x: 1200, y: 18, w: 58, h: 44, label: 'Menu' },
  ];
}
export function drawHeader(c, st) {
  const scene = SCENES[st.sceneIdx];
  const total = scene.diffs.length;
  const found = st.found.size;
  const remain = total - found;
  txt(c, 'THE SECOND LOOK', 26, 30, 21, GOLD, 'left', 800, 'Georgia, serif');
  txt(c, `${scene.title} · ${MODES[st.mode].name}`, 26, 58, 16, DIM, 'left', 600, 'system-ui, sans-serif');
  // the counter the whole game is about, big and centred
  rr(c, 428, 12, 424, 62, 14, 'rgba(20,34,32,.94)');
  rrStroke(c, 428, 12, 424, 62, 14, ACCENT, 2);
  txt(c, `${found} of ${total} found  ·  ${remain} remain`, 640, 36, 27, INK, 'center', 800, 'system-ui, sans-serif');
  for (let i = 0; i < total; i++) {
    const x = 640 + (i - (total - 1) / 2) * 22;
    circ(c, x, 62, 5.5, i < found ? ACCENT : 'rgba(232,220,194,.28)');
  }
  // timer pill, reddens under pressure
  const urgent = isFinite(st.timeLeft) && st.timeLeft <= 10 && st.screen === 'play';
  const pulse = urgent ? 0.5 + Math.sin(st.t * 9) * 0.5 : 0;
  rr(c, 866, 18, 128, 44, 10, urgent ? `rgba(${150 + pulse * 70},44,36,.95)` : 'rgba(58,44,30,.92)');
  txt(c, `⏱ ${fmtTime(st.mode === 'zen' ? st.elapsed : st.timeLeft)}`, 930, 41, 21, INK, 'center', 800, 'system-ui, sans-serif');
  for (const b of headerButtons()) {
    if (b.id === 'hint') {
      const label = st.hintCooldown > 0 ? `Hint ${Math.ceil(st.hintCooldown)}s` : 'Hint (H)';
      button(c, { ...b, label }, { cooldown01: st.hintCooldown > 0 ? st.hintCooldown / 12 : 0, size: 16 });
    } else button(c, b, { size: b.id === 'menu' ? 14 : 16 });
  }
  txt(c, `Score ${st.score}`, 1256, 84, 16, GOLD, 'right', 700, 'system-ui, sans-serif');
  if (st.streak >= 2) txt(c, `streak ×${st.streak}`, 1006, 84, 16, ACCENT, 'left', 700, 'system-ui, sans-serif');
}
export function drawFooter(c, st) {
  txt(c, st.message || 'Click a difference in either picture. Hover for the loupe.',
    640, 650, 18, st.messageKind === 'bad' ? '#ff9a8a' : INK, 'center', 600, 'system-ui, sans-serif');
  txt(c, 'Arrows + Enter mark a spot · H hint (−75) · R restart · P pause · L loupe · M mute · Esc menu',
    640, 684, 15, DIM, 'center', 500, 'system-ui, sans-serif');
  if (st.mode === 'blitz' && st.screen === 'play') {
    const frac = Math.max(0, Math.min(1, st.timeLeft / 60));
    rr(c, 24, 630, 1232, 6, 3, 'rgba(232,220,194,.16)');
    rr(c, 24, 630, 1232 * frac, 6, 3, st.timeLeft <= 10 ? '#ff5a4d' : GOLD);
  }
}
export function menuButtons(st) {
  const modes = MODE_ORDER.map((id, i) => ({ id: `mode:${id}`, x: 340 + i * 210, y: 168, w: 190, h: 46, label: MODES[id].name }));
  const cards = SCENES.map((s, i) => ({
    id: `scene:${i}`,
    x: 70 + (i % 3) * 390, y: 238 + Math.floor(i / 3) * 196, w: 370, h: 182, label: s.title,
  }));
  return [...modes, ...cards];
}
export function drawMenu(c, st, previews) {
  txt(c, 'THE SECOND LOOK', 640, 62, 56, GOLD, 'center', 800, 'Georgia, serif');
  txt(c, `Two pictures. ${TOTAL_DIFFS} quiet lies. Nothing is wrong at first glance.`,
    640, 106, 20, INK, 'center', 600, 'system-ui, sans-serif');
  txt(c, 'Find every difference: counts, digits, stripes, shadows. Click either picture; hover for the loupe.',
    640, 134, 16, DIM, 'center', 500, 'system-ui, sans-serif');
  for (const b of menuButtons(st)) {
    if (b.id.startsWith('mode:')) {
      button(c, b, { active: st.mode === b.id.slice(5), size: 19 });
    } else {
      const i = Number(b.id.slice(6));
      const s = SCENES[i];
      rr(c, b.x, b.y, b.w, b.h, 14, 'rgba(38,30,22,.95)');
      rrStroke(c, b.x, b.y, b.w, b.h, 14, 'rgba(232,220,194,.35)', 1.6);
      c.save(); c.beginPath(); c.roundRect(b.x + 8, b.y + 8, b.w - 16, 118, 9); c.clip();
      // crop a middle band of the panel so the preview keeps its proportions
      c.drawImage(previews[i], 0, 96, 600, 200, b.x + 8, b.y + 8, b.w - 16, 118);
      c.restore();
      txt(c, s.title, b.x + 16, b.y + 144, 19, INK, 'left', 700, 'Georgia, serif');
      txt(c, `${s.diffs.length} differences`, b.x + b.w - 16, b.y + 144, 15, DIM, 'right', 600, 'system-ui, sans-serif');
      const stars = st.stars[s.id] || 0;
      txt(c, '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars), b.x + 16, b.y + 168, 16, GOLD, 'left', 700, 'system-ui, sans-serif');
      txt(c, s.sub, b.x + b.w - 16, b.y + 168, 13.5, DIM, 'right', 500, 'system-ui, sans-serif');
    }
  }
  txt(c, MODES[st.mode].blurb, 640, 228, 15, ACCENT, 'center', 600, 'system-ui, sans-serif');
  txt(c, 'Keyboard: arrows move the ring on both pictures, Enter marks it. H hint · R restart · P pause · M mute.',
    640, 662, 15, DIM, 'center', 500, 'system-ui, sans-serif');
  txt(c, 'Pick a scene to start.', 640, 690, 15, DIM, 'center', 500, 'system-ui, sans-serif');
}
export function overlayButtons(st) {
  if (st.screen === 'win') return [
    { id: 'next', x: 440, y: 478, w: 180, h: 52, label: 'Next scene ▸' },
    { id: 'replay', x: 634, y: 478, w: 140, h: 52, label: 'Replay' },
    { id: 'menu', x: 788, y: 478, w: 120, h: 52, label: 'Menu' },
  ];
  if (st.screen === 'over') return [
    { id: 'replay', x: 520, y: 478, w: 150, h: 52, label: 'Try again' },
    { id: 'menu', x: 684, y: 478, w: 120, h: 52, label: 'Menu' },
  ];
  if (st.screen === 'pause') return [
    { id: 'resume', x: 500, y: 420, w: 150, h: 52, label: 'Resume' },
    { id: 'replay', x: 664, y: 420, w: 140, h: 52, label: 'Restart' },
    { id: 'menu', x: 818, y: 420, w: 120, h: 52, label: 'Menu' },
  ];
  return [];
}
function overlayPanel(c, title, titleColor) {
  c.fillStyle = 'rgba(10,8,6,.58)'; c.fillRect(0, 0, VIEW_W, VIEW_H);
  rr(c, 390, 168, 500, 392, 20, 'rgba(30,24,18,.97)');
  rrStroke(c, 390, 168, 500, 392, 20, 'rgba(242,201,110,.55)', 2);
  txt(c, title, 640, 222, 40, titleColor, 'center', 800, 'Georgia, serif');
}
export function drawOverlay(c, st) {
  const scene = SCENES[st.sceneIdx];
  if (st.screen === 'win') {
    overlayPanel(c, 'Every lie found', GOLD);
    txt(c, '★★★'.slice(0, st.earnedStars) + '☆☆☆'.slice(0, 3 - st.earnedStars), 640, 282, 52, GOLD);
    txt(c, `${scene.title} · ${MODES[st.mode].name}`, 640, 330, 19, INK, 'center', 600, 'system-ui, sans-serif');
    txt(c, `${scene.diffs.length} of ${scene.diffs.length} found · 0 remain`, 640, 362, 19, ACCENT, 'center', 700, 'system-ui, sans-serif');
    txt(c, `Score ${st.score}   ·   Time ${fmtTime(st.elapsed)}   ·   Misses ${st.misses}   ·   Hints ${st.hintsUsed}`,
      640, 400, 18, DIM, 'center', 600, 'system-ui, sans-serif');
    txt(c, st.bestStreak >= 4 ? `Best streak ×${st.bestStreak}. The second look suits you.` : 'The next scene hides its lies deeper.',
      640, 434, 16, DIM, 'center', 500, 'system-ui, sans-serif');
  } else if (st.screen === 'over') {
    overlayPanel(c, "Time's up", '#ff9a8a');
    txt(c, `${scene.title} · ${MODES[st.mode].name}`, 640, 282, 19, INK, 'center', 600, 'system-ui, sans-serif');
    txt(c, `${st.found.size} of ${scene.diffs.length} found · ${scene.diffs.length - st.found.size} remain`,
      640, 320, 22, ACCENT, 'center', 800, 'system-ui, sans-serif');
    txt(c, 'The ones you missed are circled in amber on both pictures.', 640, 360, 17, DIM, 'center', 500, 'system-ui, sans-serif');
    const missed = scene.diffs.filter((d) => !st.found.has(d.id)).slice(0, 3);
    missed.forEach((d, i) => txt(c, `• ${d.label}`, 640, 396 + i * 28, 16, INK, 'center', 500, 'system-ui, sans-serif'));
    txt(c, `Score ${st.score}   ·   Misses ${st.misses}   ·   Hints ${st.hintsUsed}`, 640, 462 - missed.length * 0, 16, DIM, 'center', 600, 'system-ui, sans-serif');
  } else if (st.screen === 'pause') {
    overlayPanel(c, 'Paused', INK);
    txt(c, `${scene.title} · ${st.found.size} of ${scene.diffs.length} found · ${scene.diffs.length - st.found.size} remain`,
      640, 292, 19, ACCENT, 'center', 700, 'system-ui, sans-serif');
    txt(c, 'The pictures will wait. They are good at that.', 640, 332, 16, DIM, 'center', 500, 'system-ui, sans-serif');
  } else return;
  for (const b of overlayButtons(st)) button(c, b, { primary: b.id === 'next' || b.id === 'resume' || b.id === 'replay', size: 18 });
}
