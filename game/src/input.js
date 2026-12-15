// Input mapping: pointer and keyboard, translated into logical 1280x720
// coordinates so the game logic never deals with window size.
import { VIEW_H, VIEW_W } from './hud.js';

export function attachInput(canvas, handlers) {
  function toLogical(ev) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
    const ox = (rect.width - VIEW_W * scale) / 2;
    const oy = (rect.height - VIEW_H * scale) / 2;
    return {
      x: (ev.clientX - rect.left - ox) / scale,
      y: (ev.clientY - rect.top - oy) / scale,
    };
  }
  canvas.addEventListener('pointermove', (ev) => handlers.onMove(toLogical(ev)));
  canvas.addEventListener('pointerdown', (ev) => { ev.preventDefault(); handlers.onDown(toLogical(ev)); });
  canvas.addEventListener('pointerleave', () => handlers.onLeave());
  window.addEventListener('keydown', (ev) => {
    const handled = handlers.onKey(ev.key, ev.shiftKey);
    if (handled) ev.preventDefault();
  });
}
export function hitButton(buttons, p) {
  return buttons.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) || null;
}
