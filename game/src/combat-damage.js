// combat-damage.js — damage preview, hit chance from cover/high ground, and resolving an attack.
import { coverBonusFor, highGroundBonus, terrainNameAt } from './terrain-cover.js';
export function previewAttack(map, attacker, defender, bonusDamage = 0) {
  const cover = coverBonusFor(map, defender);
  const high = highGroundBonus(map, attacker, defender);
  const hitChance = Math.max(35, Math.min(98, 88 - cover + high));
  const damage = Math.max(1, attacker.damage + bonusDamage + (high ? 2 : 0));
  return { hitChance, damage, cover, high,
    reason: cover > 0 ? `${terrainNameAt(map, defender.x, defender.y)} gives ${cover}% cover`
      : high ? 'High ground: +15% hit, +2 damage' : 'Open ground: no cover' };
}
export function resolveAttack(state, attacker, defender, bonusDamage = 0, rng = Math.random) {
  const preview = previewAttack(state.map, attacker, defender, bonusDamage);
  const roll = Math.floor(rng() * 100) + 1;
  const hit = roll <= preview.hitChance;
  if (hit) { defender.hp = Math.max(0, defender.hp - preview.damage); defender.flash = 12; }
  defender.floatText = hit ? `-${preview.damage} HP` : 'MISS';
  defender.floatUntil = performance.now() + 1400;
  const line = hit
    ? `${attacker.name} hits ${defender.name} for ${preview.damage} (rolled ${roll} vs ${preview.hitChance}%). ${preview.reason}.`
    : `${attacker.name} misses ${defender.name} (rolled ${roll} vs ${preview.hitChance}%). ${preview.reason}.`;
  state.log.unshift(line);
  if (defender.hp <= 0) state.log.unshift(`${defender.name} is defeated!`);
  return { ...preview, roll, hit };
}
export function healUnit(state, healer, ally, amount = 12) {
  const healed = Math.min(amount, ally.maxHp - ally.hp);
  ally.hp += healed; ally.floatText = `+${healed} HP`; ally.floatUntil = performance.now() + 1400;
  state.log.unshift(`${healer.name} mends ${ally.name} for ${healed} HP.`);
  return healed;
}
