// render-units.js — unit silhouettes by class, health bars, active-unit ring, damage feedback.
import { TILE, tileToPixel } from './grid-map.js';
export function drawUnits(ctx, state, active) {
  for (const unit of state.units) {
    if (unit.hp <= 0) continue;
    const { px, py } = tileToPixel(unit.x, unit.y), cx = px + TILE / 2, cy = py + TILE / 2 - 2;
    if (active && unit.id === active.id) { ctx.strokeStyle = '#ffe27a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, 27, 0, 7); ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(cx, py + TILE - 9, 20, 6, 0, 0, 7); ctx.fill();
    drawUnitSilhouette(ctx, unit, cx, cy);
    ctx.fillStyle = unit.flash > 0 ? '#ffffff' : unit.color;
    ctx.strokeStyle = unit.side === 'player' ? '#17324d' : '#4d1414'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 13, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1c2430'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
    ctx.fillText(unit.glyph, cx, cy - 3);
    drawHealthBar(ctx, unit, px, py);
    ctx.font = 'bold 11px Georgia'; ctx.fillStyle = '#fff8df'; ctx.strokeStyle = 'rgba(0,0,0,.65)'; ctx.lineWidth = 3;
    ctx.strokeText(unit.name, cx, py + TILE - 4); ctx.fillText(unit.name, cx, py + TILE - 4);
    if (unit.stunned) { ctx.fillStyle = '#ffe27a'; ctx.font = 'bold 16px Georgia'; ctx.fillText('★ stunned', cx, py + 14); }
    if (performance.now() < unit.floatUntil) { ctx.font = 'bold 19px Georgia';
      ctx.fillStyle = unit.floatText.startsWith('+') ? '#8dff9a' : unit.floatText === 'MISS' ? '#d7e6ff' : '#ffdf6b';
      ctx.strokeStyle = '#201408'; ctx.lineWidth = 4; ctx.strokeText(unit.floatText, cx, py + 8); ctx.fillText(unit.floatText, cx, py + 8); }
  }
}
function drawUnitSilhouette(ctx, unit, cx, cy) {
  ctx.strokeStyle = unit.side === 'player' ? '#dceeff' : '#ffd2c9'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (unit.kind === 'knight' || unit.kind === 'brute') { ctx.moveTo(cx - 16, cy + 18); ctx.lineTo(cx - 16, cy - 2); ctx.lineTo(cx + 16, cy - 2); ctx.lineTo(cx + 16, cy + 18); }
  else if (unit.kind === 'archer' || unit.kind === 'crossbow') { ctx.arc(cx + 8, cy + 8, 17, -1.2, 1.2); ctx.moveTo(cx + 8, cy - 8); ctx.lineTo(cx + 8, cy + 24); }
  else if (unit.kind === 'mage' || unit.kind === 'hexer') { ctx.moveTo(cx - 18, cy + 22); ctx.lineTo(cx + 14, cy - 18); }
  else if (unit.kind === 'cleric') { ctx.moveTo(cx, cy + 2); ctx.lineTo(cx, cy + 22); ctx.moveTo(cx - 10, cy + 11); ctx.lineTo(cx + 10, cy + 11); }
  else { ctx.moveTo(cx - 18, cy + 20); ctx.lineTo(cx + 16, cy - 4); }
  ctx.stroke();
  ctx.fillStyle = unit.side === 'player' ? '#2f6fb2' : '#9c3838';
  ctx.beginPath(); ctx.moveTo(cx - 15, cy + 22); ctx.quadraticCurveTo(cx, cy + 2, cx + 15, cy + 22); ctx.closePath(); ctx.fill();
}
export function drawHealthBar(ctx, unit, px, py) {
  const w = 48, ratio = Math.max(0, unit.hp / unit.maxHp);
  ctx.fillStyle = 'rgba(10,15,20,.8)'; ctx.fillRect(px + 7, py + 4, w, 8);
  ctx.fillStyle = ratio > .5 ? '#62d96b' : ratio > .25 ? '#f2c14e' : '#e84c3d';
  ctx.fillRect(px + 8, py + 5, (w - 2) * ratio, 6);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 9px Georgia'; ctx.textAlign = 'right';
  ctx.fillText(`${unit.hp}`, px + TILE - 3, py + 11);
}
