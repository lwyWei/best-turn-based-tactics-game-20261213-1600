// terrain-cover.js — terrain that changes the plan: cover, blocked rock, high ground, water.
export const TERRAIN = {
  '.': { name: 'Plain', moveCost: 1, cover: 0, blocked: false, high: false },
  F: { name: 'Forest cover', moveCost: 2, cover: 25, blocked: false, high: false },
  '^': { name: 'High ground', moveCost: 2, cover: 10, blocked: false, high: true },
  '#': { name: 'Blocked rock', moveCost: 99, cover: 0, blocked: true, high: false },
  '~': { name: 'Shallow ford', moveCost: 2, cover: -10, blocked: false, high: false },
  R: { name: 'Old road', moveCost: 1, cover: 0, blocked: false, high: false },
};
export const terrainAt = (map, x, y) => TERRAIN[map.rows[y][x]] || TERRAIN['.'];
export const terrainNameAt = (map, x, y) => terrainAt(map, x, y).name;
export function coverBonusFor(map, unit) { return terrainAt(map, unit.x, unit.y).cover; }
export function highGroundBonus(map, attacker, defender) {
  return terrainAt(map, attacker.x, attacker.y).high && !terrainAt(map, defender.x, defender.y).high ? 15 : 0;
}
