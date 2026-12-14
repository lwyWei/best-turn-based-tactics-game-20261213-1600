// attack-range.js — attack range highlighting data and targets in range.
import { GRID_COLS, GRID_ROWS, gridDistance } from './grid-map.js';
export function computeAttackRange(unit, extraRange = 0) {
  const tiles = [];
  const range = unit.range + extraRange;
  for (let y = 0; y < GRID_ROWS; y++) for (let x = 0; x < GRID_COLS; x++) {
    const d = gridDistance(unit, { x, y });
    if (d >= 1 && d <= range) tiles.push({ x, y, distance: d });
  }
  return tiles;
}
export function enemiesInAttackRange(unit, units, extraRange = 0) {
  return units.filter(u => u.hp > 0 && u.side !== unit.side && gridDistance(unit, u) <= unit.range + extraRange);
}
export function alliesInRange(unit, units, range) {
  return units.filter(u => u.hp > 0 && u.side === unit.side && gridDistance(unit, u) <= range);
}
export const targetInRange = (unit, target, extraRange = 0) => gridDistance(unit, target) <= unit.range + extraRange;
