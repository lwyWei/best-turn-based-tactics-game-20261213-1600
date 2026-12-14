// shots-screenshots.js — deterministic screenshot states: title, move range, attack range, victory.
export function applyShotState(state, shot, startMap) {
  if (!shot) return;
  startMap(0);
  const byName = (name) => state.units.find(u => u.name === name);
  if (shot === 'title') { state.screen = 'title'; return; }
  if (shot === 'move') {
    state.screen = 'battle'; state.phase = 'move'; state.round = 2;
    Object.assign(byName('Pip'), { x: 4, y: 4 }); Object.assign(byName('Bram'), { x: 3, y: 3 });
    Object.assign(byName('Wren'), { x: 2, y: 2 }); Object.assign(byName('Ghor'), { x: 8, y: 3 });
    state.turnOrder = [byName('Pip').id, byName('Ghor').id, byName('Wren').id, byName('Mira').id,
      byName('Vex').id, byName('Sable').id, byName('Bram').id, byName('Mogg').id, byName('Tarn').id];
    state.turnIndex = 0; state.cursor = { x: 7, y: 4 };
    state.log = ['Pip the Scout: blue tiles show move range 6.', 'Forest costs 2 and gives 25% cover.'];
    return;
  }
  if (shot === 'attack') {
    state.screen = 'battle'; state.phase = 'attack'; state.round = 3;
    Object.assign(byName('Wren'), { x: 5, y: 3 }); Object.assign(byName('Ghor'), { x: 8, y: 3, hp: 17 });
    Object.assign(byName('Bram'), { x: 6, y: 5 }); Object.assign(byName('Mogg'), { x: 8, y: 5, hp: 31 });
    Object.assign(byName('Sable'), { x: 4, y: 6 }); Object.assign(byName('Ilya'), { x: 8, y: 6, hp: 12 });
    byName('Ghor').floatText = '-9 HP'; byName('Ghor').floatUntil = performance.now() + 60000;
    state.turnOrder = [byName('Wren').id, byName('Ghor').id, byName('Mira').id, byName('Sable').id,
      byName('Bram').id, byName('Mogg').id, byName('Pip').id, byName('Vex').id, byName('Tarn').id];
    state.turnIndex = 0; state.hover = { x: 8, y: 3 }; state.cursor = { x: 8, y: 3 };
    state.log = ['Wren hits Ghor for 9 — red tiles show attack range 4.', 'Hover an enemy to preview damage and hit chance.'];
    return;
  }
  if (shot === 'victory') {
    state.screen = 'victory'; state.round = 6;
    for (const unit of state.units) if (unit.side === 'enemy') unit.hp = 0;
    byName('Bram').hp = 19; byName('Wren').hp = 14; byName('Pip').hp = 9;
    state.log = ['The enemy force is defeated!', 'Ember Ford is yours.'];
  }
}
