// maps-enemy-force.js — three maps, each with an enemy force to defeat; the map ends in victory or defeat.
import { makeUnit } from './unit-classes.js';
export const MAPS = [
  { name: 'Map 1 · Ember Ford', objective: 'Defeat the raider force at the ford',
    rows: ['....FF....^^','..F....##...','....RRRR..F.','F...R~~R....','....R~~R.##.','..F.RRRR....','....F....F..','.^......##..','....FF......'] },
  { name: 'Map 2 · Pinewatch Ridge', objective: 'Take the high ground and break the ridge guard',
    rows: ['^^..FF....#.','.^....F..F..','..##..RRR...','F.....R..##.','...FF.R..F..','..#...RRR.^','....F....^^.','F....##.....','..FF....F...'] },
  { name: 'Map 3 · The Ashen Gate', objective: 'Defeat the gate host before the banner falls',
    rows: ['..#..FF..#..','....F....F..','F..##RR##...','....R..R..F.','^^..R..R..^^','....R..R....','..F.##RR#...','....F....F..','..#..FF..#..'] },
];
export function playerUnitsForMap() {
  return [makeUnit('knight','Bram','player',1,4), makeUnit('archer','Wren','player',0,2),
    makeUnit('mage','Sable','player',0,6), makeUnit('scout','Pip','player',2,7), makeUnit('cleric','Mira','player',1,1)];
}
export function enemyForceForMap(index) {
  const forces = [
    [['raider','Ghor',10,3],['raider','Vex',11,5],['crossbow','Tarn',10,1],['crossbow','Ossa',11,7],['brute','Mogg',9,4],['hexer','Ilya',10,6]],
    [['raider','Ghor',10,2],['raider','Vex',11,6],['crossbow','Tarn',9,0],['crossbow','Ossa',11,3],['brute','Mogg',9,5],['hexer','Ilya',10,7],['raider','Fen',8,4]],
    [['brute','Mogg',10,4],['raider','Ghor',11,2],['raider','Vex',11,6],['crossbow','Tarn',9,1],['crossbow','Ossa',9,7],['hexer','Ilya',10,3],['hexer','Nyx',10,5],['raider','Fen',8,4]],
  ];
  return forces[index].map(([kind, name, x, y]) => makeUnit(kind, name, 'enemy', x, y));
}
