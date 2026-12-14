// render-grid.js — draw the tile grid, terrain, move-range highlight and attack-range highlight.
import { BOARD_X, BOARD_Y, GRID_COLS, GRID_ROWS, TILE, tileToPixel } from './grid-map.js';
const TILE_COLORS = { '.': ['#8fae6b', '#84a362'], F: ['#4d7a4a', '#456f43'], '^': ['#c2a15e', '#b49452'],
  '#': ['#6b6f78', '#5f636c'], '~': ['#4f8fa8', '#47839c'], R: ['#c9b083', '#bda278'] };
export function drawGridTerrain(ctx, state) {
  ctx.fillStyle = '#2a1f16'; ctx.fillRect(BOARD_X - 8, BOARD_Y - 8, GRID_COLS * TILE + 16, GRID_ROWS * TILE + 16);
  for (let y = 0; y < GRID_ROWS; y++) for (let x = 0; x < GRID_COLS; x++) {
    const ch = state.map.rows[y][x], { px, py } = tileToPixel(x, y);
    ctx.fillStyle = TILE_COLORS[ch][(x + y) % 2]; ctx.fillRect(px, py, TILE, TILE);
    ctx.strokeStyle = 'rgba(30,40,25,.45)'; ctx.lineWidth = 1; ctx.strokeRect(px + .5, py + .5, TILE - 1, TILE - 1);
    drawTerrainMark(ctx, ch, px, py);
  }
}
function drawTerrainMark(ctx, ch, px, py) {
  const cx = px + TILE / 2, cy = py + TILE / 2;
  if (ch === 'F') { ctx.fillStyle = '#234d2c'; for (const [dx, dy] of [[-13, 8], [12, 10], [0, -10]]) {
    ctx.beginPath(); ctx.moveTo(cx + dx, cy + dy - 20); ctx.lineTo(cx + dx - 11, cy + dy + 8); ctx.lineTo(cx + dx + 11, cy + dy + 8); ctx.closePath(); ctx.fill(); } }
  if (ch === '^') { ctx.fillStyle = '#8a6d35'; ctx.beginPath(); ctx.moveTo(cx, cy - 20); ctx.lineTo(cx - 20, cy + 16); ctx.lineTo(cx + 20, cy + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.moveTo(cx, cy - 20); ctx.lineTo(cx - 7, cy - 8); ctx.lineTo(cx + 7, cy - 8); ctx.closePath(); ctx.fill(); }
  if (ch === '#') { ctx.fillStyle = '#3f434c'; ctx.beginPath(); ctx.moveTo(cx - 20, cy + 16); ctx.lineTo(cx - 10, cy - 16); ctx.lineTo(cx + 8, cy - 20); ctx.lineTo(cx + 21, cy + 16); ctx.closePath(); ctx.fill(); }
  if (ch === '~') { ctx.strokeStyle = 'rgba(230,250,255,.8)'; ctx.lineWidth = 3;
    for (const dy of [-12, 2, 16]) { ctx.beginPath(); ctx.moveTo(px + 8, cy + dy); ctx.quadraticCurveTo(cx, cy + dy - 8, px + TILE - 8, cy + dy); ctx.stroke(); } }
  if (ch === 'R') { ctx.fillStyle = 'rgba(120,90,50,.35)'; ctx.fillRect(px + 6, py + 26, TILE - 12, 9); }
}
export function drawMoveRangeHighlight(ctx, moveRange) {
  for (const tile of moveRange.values()) { const { px, py } = tileToPixel(tile.x, tile.y);
    ctx.fillStyle = 'rgba(70,170,255,.42)'; ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6);
    ctx.fillStyle = '#eaf7ff'; ctx.beginPath(); ctx.arc(px + TILE / 2, py + TILE / 2, 5, 0, 7); ctx.fill();
    ctx.font = 'bold 13px Georgia'; ctx.textAlign = 'right'; ctx.fillText(String(tile.cost), px + TILE - 6, py + 17); }
}
export function drawAttackRangeHighlight(ctx, attackTiles) {
  for (const tile of attackTiles) { const { px, py } = tileToPixel(tile.x, tile.y);
    ctx.strokeStyle = 'rgba(255,70,55,.95)'; ctx.lineWidth = 3; ctx.strokeRect(px + 4, py + 4, TILE - 8, TILE - 8);
    ctx.fillStyle = 'rgba(255,70,55,.16)'; ctx.fillRect(px + 4, py + 4, TILE - 8, TILE - 8); }
}
export function drawCursorTile(ctx, cursor) {
  if (!cursor) return; const { px, py } = tileToPixel(cursor.x, cursor.y);
  ctx.strokeStyle = '#ffe27a'; ctx.lineWidth = 4; ctx.strokeRect(px + 2, py + 2, TILE - 4, TILE - 4);
}
