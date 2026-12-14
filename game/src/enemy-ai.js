// enemy-ai.js — enemy AI: pick a target, move into attack range, prefer cover and wounded heroes.
import { gridDistance } from './grid-map.js';
import { computeMoveRange } from './move-range.js';
import { terrainAt } from './terrain-cover.js';
export function chooseEnemyTarget(enemy, units) {
  const heroes = units.filter(u => u.hp > 0 && u.side === 'player');
  return heroes.sort((a, b) => (a.hp - b.hp) + (gridDistance(enemy, a) - gridDistance(enemy, b)) * 3)[0] || null;
}
export function planEnemyMove(state, enemy) {
  const target = chooseEnemyTarget(enemy, state.units);
  if (!target) return { target: null, moveTo: null };
  if (gridDistance(enemy, target) <= enemy.range) return { target, moveTo: null };
  const options = [...computeMoveRange(state.map, enemy, state.units).values()];
  let best = null, bestScore = -Infinity;
  for (const tile of options) {
    const d = gridDistance(tile, target);
    const terrain = terrainAt(state.map, tile.x, tile.y);
    const score = -d * 10 + (d <= enemy.range ? 60 : 0) + terrain.cover + (terrain.high ? 18 : 0) - tile.cost;
    if (score > bestScore) { bestScore = score; best = tile; }
  }
  return { target, moveTo: best };
}
export function enemyCanAttack(enemy, target) { return target && gridDistance(enemy, target) <= enemy.range; }
