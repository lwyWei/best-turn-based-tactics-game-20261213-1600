// move-range.js — movement range highlighting data: Dijkstra over terrain move costs.
import { gridKey, gridNeighbours } from './grid-map.js';
import { terrainAt } from './terrain-cover.js';
export function computeMoveRange(map, unit, units) {
  const occupied = new Set(units.filter(u => u.hp > 0 && u !== unit).map(u => gridKey(u.x, u.y)));
  const best = new Map([[gridKey(unit.x, unit.y), { x: unit.x, y: unit.y, cost: 0, from: null }]]);
  const queue = [{ x: unit.x, y: unit.y, cost: 0 }];
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const cur = queue.shift();
    for (const [nx, ny] of gridNeighbours(cur.x, cur.y)) {
      const terrain = terrainAt(map, nx, ny);
      if (terrain.blocked || occupied.has(gridKey(nx, ny))) continue;
      const cost = cur.cost + terrain.moveCost;
      if (cost > unit.move) continue;
      const old = best.get(gridKey(nx, ny));
      if (!old || cost < old.cost) {
        best.set(gridKey(nx, ny), { x: nx, y: ny, cost, from: gridKey(cur.x, cur.y) });
        queue.push({ x: nx, y: ny, cost });
      }
    }
  }
  best.delete(gridKey(unit.x, unit.y));
  return best;
}
export function movePathTo(moveRange, unit, x, y) {
  const path = []; let key = gridKey(x, y);
  while (key && key !== gridKey(unit.x, unit.y)) {
    const node = moveRange.get(key); if (!node) return [];
    path.unshift({ x: node.x, y: node.y }); key = node.from;
  }
  return path;
}
