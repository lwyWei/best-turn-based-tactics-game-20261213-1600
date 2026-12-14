// main.js — Ember Banner Tactics: grid, units with moves and ranges, turn order, enemy force, victory.
import { GRID_COLS, GRID_ROWS, gridDistance } from './grid-map.js';
import { MAPS, enemyForceForMap, playerUnitsForMap } from './maps-enemy-force.js';
import { computeMoveRange } from './move-range.js';
import { computeAttackRange, targetInRange } from './attack-range.js';
import { activeUnit, advanceTurnOrder, buildTurnOrder } from './turn-order.js';
import { healUnit, previewAttack, resolveAttack } from './combat-damage.js';
import { enemyCanAttack, planEnemyMove } from './enemy-ai.js';
import { checkVictoryDefeat } from './victory-defeat.js';
import { drawAttackRangeHighlight, drawCursorTile, drawGridTerrain, drawMoveRangeHighlight } from './render-grid.js';
import { drawUnits } from './render-units.js';
import { drawHudPanel, drawTurnOrderStrip } from './render-hud.js';
import { drawTitleScreen, drawVictoryDefeatScreen } from './render-screens.js';
import { attachInput, inButton } from './input-keyboard-mouse.js';
import { soundHit, soundMiss, soundMove, soundVictory } from './sound-synth.js';
import { applyShotState } from './shots-screenshots.js';

const canvas = document.getElementById('tactics-grid-canvas');
const ctx = canvas.getContext('2d');
const state = { screen: 'title', mapIndex: 0, map: MAPS[0], units: [], turnOrder: [], turnIndex: 0,
  round: 1, phase: 'move', cursor: { x: 2, y: 4 }, hover: null, abilityArmed: false,
  log: ['Welcome to Ember Banner Tactics.'], enemyAt: 0, scoutDash: false };

function startMap(index) {
  state.mapIndex = index; state.map = MAPS[index];
  state.units = [...playerUnitsForMap(), ...enemyForceForMap(index)];
  state.turnOrder = buildTurnOrder(state.units); state.turnIndex = 0; state.round = 1;
  state.phase = 'move'; state.abilityArmed = false; state.scoutDash = false; state.screen = 'battle';
  const first = activeUnit(state);
  state.cursor = first ? { x: first.x, y: first.y } : { x: 0, y: 0 };
  state.log = [`${state.map.name}: ${state.map.objective}.`, 'Turn order is by speed — fastest acts first.'];
  scheduleEnemyIfNeeded();
}
function unitAt(tile) { return tile ? state.units.find(u => u.hp > 0 && u.x === tile.x && u.y === tile.y) || null : null; }
function currentMoveRange() {
  const unit = activeUnit(state);
  return unit && unit.side === 'player' && state.phase === 'move' && !unit.hasMoved
    ? computeMoveRange(state.map, unit, state.units) : new Map();
}
function abilityExtraRange(unit) { return state.abilityArmed && unit.kind === 'archer' ? 2 : 0; }
function currentAttackTiles() {
  const unit = activeUnit(state);
  return unit && unit.side === 'player' && state.phase === 'attack'
    ? computeAttackRange(unit, abilityExtraRange(unit)) : [];
}
function currentPreview() {
  const unit = activeUnit(state), target = unitAt(state.hover || state.cursor);
  if (!unit || unit.side !== 'player' || !target || target.side === 'player') return null;
  if (!targetInRange(unit, target, abilityExtraRange(unit))) return null;
  return { attacker: unit, defender: target,
    ...previewAttack(state.map, unit, target, state.abilityArmed && unit.kind === 'archer' ? 3 : 0) };
}
function finishIfEnded() {
  const result = checkVictoryDefeat(state);
  if (!result) return false;
  state.screen = result;
  if (result === 'victory') soundVictory();
  return true;
}
function endActiveTurn() {
  if (finishIfEnded()) return;
  state.abilityArmed = false; state.scoutDash = false; state.phase = 'move';
  let unit = advanceTurnOrder(state);
  while (unit && unit.stunned) {
    unit.stunned = false;
    state.log.unshift(`${unit.name} is stunned and loses the turn.`);
    unit = advanceTurnOrder(state);
  }
  if (unit) state.cursor = { x: unit.x, y: unit.y };
  scheduleEnemyIfNeeded();
}
function scheduleEnemyIfNeeded() {
  const unit = activeUnit(state);
  if (state.screen === 'battle' && unit && unit.side === 'enemy') state.enemyAt = performance.now() + 750;
}
function runEnemyTurn() {
  const enemy = activeUnit(state);
  if (!enemy || enemy.side !== 'enemy' || state.screen !== 'battle') return;
  const plan = planEnemyMove(state, enemy);
  if (plan.moveTo) { enemy.x = plan.moveTo.x; enemy.y = plan.moveTo.y; enemy.hasMoved = true; soundMove();
    state.log.unshift(`${enemy.name} moves to (${enemy.x},${enemy.y}) hunting ${plan.target.name}.`); }
  if (enemyCanAttack(enemy, plan.target)) {
    const result = resolveAttack(state, enemy, plan.target);
    if (result.hit) soundHit(); else soundMiss();
  } else state.log.unshift(`${enemy.name} advances — no hero in attack range ${enemy.range}.`);
  enemy.hasActed = true;
  setTimeout(endActiveTurn, 420);
}
function playerAttack(unit, target) {
  const bonus = state.abilityArmed && unit.kind === 'archer' ? 3 : 0;
  const result = resolveAttack(state, unit, target, bonus);
  if (result.hit) soundHit(); else soundMiss();
  if (state.abilityArmed && unit.kind === 'mage') {
    for (const other of state.units.filter(u => u.hp > 0 && u.side === 'enemy' && u !== target && gridDistance(u, target) === 1)) {
      other.hp = Math.max(0, other.hp - 5); other.floatText = '-5 splash'; other.floatUntil = performance.now() + 1400;
      state.log.unshift(`Ember Burst splashes ${other.name} for 5.`);
    }
  }
  if (state.abilityArmed && unit.kind === 'knight' && target.hp > 0) {
    target.stunned = true; state.log.unshift(`Shield Bash stuns ${target.name} — it will lose its next turn.`);
  }
  unit.hasActed = true;
  if (state.abilityArmed && unit.kind === 'scout' && !finishIfEnded()) {
    state.scoutDash = true; state.abilityArmed = false; unit.hasMoved = false; state.phase = 'move';
    state.log.unshift('Pip dashes — click a blue tile to move again, or press E to end turn.');
    return;
  }
  endActiveTurn();
}
function confirmTile(tile) {
  const unit = activeUnit(state);
  if (!tile || !unit || unit.side !== 'player' || state.screen !== 'battle') return;
  const target = unitAt(tile);
  if (state.abilityArmed && unit.kind === 'cleric' && target && target.side === 'player' && gridDistance(unit, target) <= 3) {
    healUnit(state, unit, target); unit.hasActed = true; endActiveTurn(); return;
  }
  if (target && target.side === 'enemy' && targetInRange(unit, target, abilityExtraRange(unit))) {
    playerAttack(unit, target); return;
  }
  if (state.phase === 'move') {
    const range = currentMoveRange(), key = `${tile.x},${tile.y}`;
    if (range.has(key)) {
      unit.x = tile.x; unit.y = tile.y; unit.hasMoved = true; soundMove();
      state.log.unshift(`${unit.name} moves to (${tile.x},${tile.y}) — now choose a target in attack range ${unit.range}, or press E.`);
      if (state.scoutDash) { endActiveTurn(); return; }
      state.phase = 'attack'; return;
    }
    if (target === unit) { state.phase = 'attack'; state.log.unshift(`${unit.name} holds position and readies an attack.`); }
  }
}
function onClick(tile, point) {
  if (state.screen === 'title') { if (inButton(point, 490, 552, 300, 54)) startMap(state.mapIndex); return; }
  if (state.screen === 'victory' || state.screen === 'defeat') {
    if (inButton(point, 400, 462, 220, 52)) startMap(state.mapIndex);
    else if (inButton(point, 660, 462, 220, 52)) startMap(state.mapIndex < 2 ? state.mapIndex + 1 : 0);
    return;
  }
  if (inButton(point, 838, 532, 180, 46)) { toggleAbility(); return; }
  if (inButton(point, 1038, 532, 180, 46)) { const u = activeUnit(state); if (u && u.side === 'player') endActiveTurn(); return; }
  if (tile) { state.cursor = tile; state.hover = tile; confirmTile(tile); }
}
function toggleAbility() {
  const unit = activeUnit(state);
  if (!unit || unit.side !== 'player' || state.screen !== 'battle') return;
  state.abilityArmed = !state.abilityArmed;
  if (state.phase === 'move' && unit.kind !== 'scout') state.phase = 'attack';
  state.log.unshift(state.abilityArmed ? `Ability armed: ${unit.ability}.` : 'Ability cancelled.');
}
function onKey(key) {
  if (state.screen === 'title' && (key === 'enter' || key === ' ')) { startMap(state.mapIndex); return; }
  if ((state.screen === 'victory' || state.screen === 'defeat')) {
    if (key === 'r') startMap(state.mapIndex);
    if (key === 'enter') startMap(state.mapIndex < 2 ? state.mapIndex + 1 : 0);
    return;
  }
  const moves = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1],
    arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
  if (moves[key]) { const [dx, dy] = moves[key];
    state.cursor = { x: Math.max(0, Math.min(GRID_COLS - 1, state.cursor.x + dx)),
      y: Math.max(0, Math.min(GRID_ROWS - 1, state.cursor.y + dy)) };
    state.hover = state.cursor; return; }
  if (key === 'enter') confirmTile(state.cursor);
  else if (key === 'q') toggleAbility();
  else if (key === 'e' || key === ' ') { const u = activeUnit(state); if (u && u.side === 'player') endActiveTurn(); }
  else if (key === 'r') startMap(state.mapIndex);
  else if (['1', '2', '3'].includes(key)) startMap(Number(key) - 1);
}
function draw() {
  const active = activeUnit(state);
  ctx.fillStyle = '#16232e'; ctx.fillRect(0, 0, 1280, 720);
  drawGridTerrain(ctx, state);
  if (state.screen === 'battle') {
    drawMoveRangeHighlight(ctx, currentMoveRange());
    drawAttackRangeHighlight(ctx, currentAttackTiles());
  }
  drawUnits(ctx, state, state.screen === 'battle' ? active : null);
  drawCursorTile(ctx, state.screen === 'battle' ? state.cursor : null);
  drawTurnOrderStrip(ctx, state, active);
  drawHudPanel(ctx, state, active, currentPreview(), unitAt(state.hover));
  if (state.screen === 'title') drawTitleScreen(ctx, state);
  if (state.screen === 'victory' || state.screen === 'defeat') drawVictoryDefeatScreen(ctx, state);
  for (const unit of state.units) if (unit.flash > 0) unit.flash--;
  if (state.enemyAt && performance.now() >= state.enemyAt) { state.enemyAt = 0; runEnemyTurn(); }
  requestAnimationFrame(draw);
}
startMap(0);
state.screen = 'title';
applyShotState(state, new URLSearchParams(location.search).get('shot'), startMap);
attachInput(canvas, { onHover: (tile) => { state.hover = tile; }, onClick, onKey });
draw();
