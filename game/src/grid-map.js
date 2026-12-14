// grid-map.js — the tactics grid: coordinates, distance and neighbours.
export const GRID_COLS = 12;
export const GRID_ROWS = 9;
export const TILE = 62;
export const BOARD_X = 36;
export const BOARD_Y = 104;
export const gridKey = (x, y) => `${x},${y}`;
export const insideGrid = (x, y) => x >= 0 && y >= 0 && x < GRID_COLS && y < GRID_ROWS;
export const gridDistance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
export function gridNeighbours(x, y) {
  return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([nx, ny]) => insideGrid(nx, ny));
}
export function tileToPixel(x, y) { return { px: BOARD_X + x * TILE, py: BOARD_Y + y * TILE }; }
export function pixelToTile(px, py) {
  const x = Math.floor((px - BOARD_X) / TILE), y = Math.floor((py - BOARD_Y) / TILE);
  return insideGrid(x, y) ? { x, y } : null;
}
