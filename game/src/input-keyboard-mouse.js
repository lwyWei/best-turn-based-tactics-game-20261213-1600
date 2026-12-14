// input-keyboard-mouse.js — keyboard + mouse play: cursor keys, confirm, ability, end turn.
import { pixelToTile } from './grid-map.js';
export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return { px: (event.clientX - rect.left) * canvas.width / rect.width,
    py: (event.clientY - rect.top) * canvas.height / rect.height };
}
export function attachInput(canvas, handlers) {
  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(canvas, event);
    handlers.onHover(pixelToTile(point.px, point.py), point);
  });
  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(canvas, event);
    handlers.onClick(pixelToTile(point.px, point.py), point);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(key)) event.preventDefault();
    handlers.onKey(key);
  });
}
export const inButton = (point, x, y, w, h) => point.px >= x && point.px <= x + w && point.py >= y && point.py <= y + h;
