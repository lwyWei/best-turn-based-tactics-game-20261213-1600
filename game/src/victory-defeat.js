// victory-defeat.js — the map ends: victory when the enemy force falls, defeat when the heroes fall.
export function checkVictoryDefeat(state) {
  const heroes = state.units.filter(u => u.side === 'player' && u.hp > 0).length;
  const enemies = state.units.filter(u => u.side === 'enemy' && u.hp > 0).length;
  if (enemies === 0) return 'victory';
  if (heroes === 0) return 'defeat';
  return null;
}
export function battleStats(state) {
  return {
    heroesLeft: state.units.filter(u => u.side === 'player' && u.hp > 0).length,
    enemiesLeft: state.units.filter(u => u.side === 'enemy' && u.hp > 0).length,
    rounds: state.round,
  };
}
