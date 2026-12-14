// turn-order.js — visible turn order / initiative: fastest unit acts first each round.
export function buildTurnOrder(units) {
  return units.filter(u => u.hp > 0).sort((a, b) => b.speed - a.speed || a.id - b.id).map(u => u.id);
}
export function activeUnit(state) { return state.units.find(u => u.id === state.turnOrder[state.turnIndex]) || null; }
export function advanceTurnOrder(state) {
  for (let step = 0; step < 99; step++) {
    state.turnIndex++;
    if (state.turnIndex >= state.turnOrder.length) {
      state.round++;
      state.turnOrder = buildTurnOrder(state.units);
      state.turnIndex = 0;
      for (const u of state.units) { u.hasMoved = false; u.hasActed = false; }
      state.log.unshift(`— Round ${state.round}: turn order reshuffled by speed —`);
    }
    const unit = activeUnit(state);
    if (unit && unit.hp > 0) return unit;
  }
  return null;
}
export function turnOrderPreview(state, count = 9) {
  const ids = state.turnOrder.slice(state.turnIndex).concat(state.turnOrder.slice(0, state.turnIndex));
  return ids.map(id => state.units.find(u => u.id === id)).filter(u => u && u.hp > 0).slice(0, count);
}
