// render-hud.js — turn order strip, round counter, selected-unit HUD, damage preview, controls help.
import { turnOrderPreview } from './turn-order.js';
import { battleStats } from './victory-defeat.js';
export function drawTurnOrderStrip(ctx, state, active) {
  ctx.fillStyle = 'rgba(16,28,38,.94)'; roundRect(ctx, 28, 14, 760, 76, 12); ctx.fill();
  ctx.strokeStyle = '#c9a45c'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 19px Georgia'; ctx.textAlign = 'left';
  ctx.fillText(`TURN ORDER  ·  Round ${state.round}`, 46, 40);
  ctx.font = '13px Georgia'; ctx.fillStyle = '#cfe3ef';
  ctx.fillText(active ? `Now: ${active.name} the ${active.label} (${active.side === 'player' ? 'your hero' : 'enemy'})` : '', 46, 61);
  turnOrderPreview(state, 9).forEach((unit, i) => {
    const cx = 430 + i * 39, cy = 50;
    ctx.fillStyle = unit.color; ctx.strokeStyle = i === 0 ? '#ffe27a' : unit.side === 'player' ? '#6db3ff' : '#ff7a6b';
    ctx.lineWidth = i === 0 ? 5 : 3; ctx.beginPath(); ctx.arc(cx, cy, i === 0 ? 19 : 16, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1c2430'; ctx.font = 'bold 14px Georgia'; ctx.textAlign = 'center'; ctx.fillText(unit.glyph, cx, cy + 5);
    ctx.fillStyle = '#fff'; ctx.font = '10px Georgia'; ctx.fillText(unit.name.slice(0, 5), cx, cy + 32);
    if (i < 8) { ctx.fillStyle = '#c9a45c'; ctx.font = 'bold 16px Georgia'; ctx.fillText('›', cx + 20, cy + 5); }
  });
}
export function drawHudPanel(ctx, state, active, preview, hoverUnit) {
  const x = 816, stats = battleStats(state);
  ctx.fillStyle = 'rgba(18,30,42,.96)'; roundRect(ctx, x, 14, 436, 692, 14); ctx.fill();
  ctx.strokeStyle = '#c9a45c'; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 25px Georgia';
  ctx.fillText('EMBER BANNER', x + 22, 48); ctx.font = 'bold 17px Georgia'; ctx.fillStyle = '#f4ead2';
  ctx.fillText(state.map.name, x + 22, 76);
  ctx.font = '14px Georgia'; wrapText(ctx, `Objective: ${state.map.objective}. Heroes ${stats.heroesLeft} · Enemies ${stats.enemiesLeft} · Round ${state.round}`, x + 22, 100, 390, 19);
  const unit = hoverUnit || active;
  if (unit) {
    ctx.fillStyle = unit.color; ctx.beginPath(); ctx.arc(x + 48, 176, 27, 0, 7); ctx.fill();
    ctx.fillStyle = '#1c2430'; ctx.font = 'bold 24px Georgia'; ctx.textAlign = 'center'; ctx.fillText(unit.glyph, x + 48, 185);
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff3cf'; ctx.font = 'bold 24px Georgia';
    ctx.fillText(`${unit.name} · ${unit.label}`, x + 88, 168);
    ctx.font = '16px Georgia'; ctx.fillStyle = '#d9ecf7';
    ctx.fillText(`HP ${unit.hp}/${unit.maxHp}   Move ${unit.move}   Attack range ${unit.range}`, x + 88, 194);
    ctx.fillText(`Damage ${unit.damage}   Speed ${unit.speed} (turn order)`, x + 88, 218);
    ctx.font = '14px Georgia'; wrapText(ctx, `Ability (Q): ${unit.ability}`, x + 22, 248, 390, 19);
  }
  ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 17px Georgia'; ctx.fillText('DAMAGE PREVIEW', x + 22, 302);
  ctx.fillStyle = '#eef6fb'; ctx.font = '15px Georgia';
  if (preview) wrapText(ctx, `${preview.attacker.name} → ${preview.defender.name}: ${preview.damage} damage, ${preview.hitChance}% to hit. ${preview.reason}. Click the enemy to attack.`, x + 22, 328, 390, 20);
  else wrapText(ctx, state.phase === 'move' ? 'Blue tiles = move range (number = terrain cost). Click one to move, then red tiles show attack range.'
    : 'Red tiles = attack range. Hover an enemy for damage preview; click to attack. Forest = cover, hill = high ground.', x + 22, 328, 390, 20);
  ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 17px Georgia'; ctx.fillText('CONTROLS', x + 22, 414);
  ctx.fillStyle = '#d9ecf7'; ctx.font = '14px Georgia';
  ['Mouse: select tile / move / attack', 'Arrows or WASD: move cursor · Enter: confirm',
   'Q: class ability · Space: wait / end turn', 'E: end turn · R: restart map · 1–3: choose map'].forEach((line, i) => ctx.fillText(line, x + 22, 440 + i * 21));
  drawButton(ctx, x + 22, 532, 180, 46, state.abilityArmed ? 'ABILITY ARMED (Q)' : 'ABILITY  [Q]', state.abilityArmed);
  drawButton(ctx, x + 222, 532, 180, 46, 'END TURN  [E]', false);
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 16px Georgia'; ctx.fillText('BATTLE LOG', x + 22, 610);
  ctx.fillStyle = '#cfe3ef'; ctx.font = '13px Georgia';
  state.log.slice(0, 4).forEach((line, i) => wrapText(ctx, `• ${line}`, x + 22, 634 + i * 18, 390, 16, 1));
}
export function drawButton(ctx, x, y, w, h, label, hot) {
  ctx.fillStyle = hot ? '#b7791f' : '#29465e'; roundRect(ctx, x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = '#e8c87a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fff8df'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center'; ctx.fillText(label, x + w / 2, y + 29);
}
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(' '); let line = '', lines = 0;
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight); lines++; line = word;
      if (lines >= maxLines) return;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lineHeight);
}
