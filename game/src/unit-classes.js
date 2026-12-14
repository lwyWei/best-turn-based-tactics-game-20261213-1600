// unit-classes.js — distinct unit classes: silhouette, move, attack range, ability.
export const UNIT_CLASSES = {
  knight: { label: 'Knight', glyph: 'K', hp: 34, move: 4, range: 1, damage: 11, speed: 6, color: '#e8b64c', ability: 'Shield Bash: stun adjacent enemy' },
  archer: { label: 'Archer', glyph: 'A', hp: 22, move: 4, range: 4, damage: 8, speed: 9, color: '#7ed491', ability: 'Long Shot: +2 range, +3 damage' },
  mage: { label: 'Mage', glyph: 'M', hp: 20, move: 3, range: 3, damage: 10, speed: 7, color: '#b78cff', ability: 'Ember Burst: splash damage around target' },
  scout: { label: 'Scout', glyph: 'S', hp: 24, move: 6, range: 2, damage: 7, speed: 12, color: '#62d6e8', ability: 'Dash: move again after attacking' },
  cleric: { label: 'Cleric', glyph: 'C', hp: 24, move: 4, range: 3, damage: 5, speed: 8, color: '#fff0b3', ability: 'Mend: heal an ally for 12 HP' },
  raider: { label: 'Raider', glyph: 'R', hp: 26, move: 5, range: 1, damage: 9, speed: 10, color: '#e86a5e', ability: 'Rush the weakest hero' },
  crossbow: { label: 'Crossbow', glyph: 'X', hp: 20, move: 3, range: 4, damage: 8, speed: 5, color: '#d98a4b', ability: 'Shoot from cover' },
  brute: { label: 'Brute', glyph: 'B', hp: 44, move: 3, range: 1, damage: 13, speed: 4, color: '#a63d40', ability: 'Smash the front line' },
  hexer: { label: 'Hexer', glyph: 'H', hp: 19, move: 4, range: 3, damage: 9, speed: 8, color: '#8e5ea2', ability: 'Hex from high ground' },
};
let nextUnitId = 1;
export function makeUnit(kind, name, side, x, y) {
  const c = UNIT_CLASSES[kind];
  return { id: nextUnitId++, kind, name, side, x, y, hp: c.hp, maxHp: c.hp, move: c.move, range: c.range,
    damage: c.damage, speed: c.speed, color: c.color, glyph: c.glyph, label: c.label, ability: c.ability,
    hasMoved: false, hasActed: false, stunned: false, flash: 0, floatText: '', floatUntil: 0 };
}
export const unitIsAlive = (unit) => unit.hp > 0;
export const unitSideLabel = (unit) => unit.side === 'player' ? 'Hero' : 'Enemy';
