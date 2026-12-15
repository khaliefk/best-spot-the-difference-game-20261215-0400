// Mouse and keyboard input, translated into canvas-logical coordinates.
// The canvas is scaled by CSS to fit the window, so every pointer event is
// mapped back through the element's bounding box before the game sees it.

export function attachInput(canvas, logicalWidth, logicalHeight, handlers) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * logicalWidth,
      y: ((event.clientY - rect.top) / rect.height) * logicalHeight,
    };
  }

  canvas.addEventListener('pointermove', (event) => {
    handlers.onPointerMove(toLogical(event));
  });
  canvas.addEventListener('pointerdown', (event) => {
    canvas.focus();
    handlers.onPointerDown(toLogical(event));
  });
  canvas.addEventListener('pointerleave', () => handlers.onPointerLeave());

  canvas.addEventListener('keydown', (event) => {
    const handled = handlers.onKey(event.key, event.shiftKey);
    if (handled) event.preventDefault();
  });
}

export function pointInRect(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w
    && point.y >= rect.y && point.y <= rect.y + rect.h;
}
