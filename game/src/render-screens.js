// render-screens.js — title screen, victory screen and defeat screen over the live grid.
import { drawButton, roundRect, wrapText } from './render-hud.js';
import { battleStats } from './victory-defeat.js';
export function drawTitleScreen(ctx, state) {
  ctx.fillStyle = 'rgba(10,18,28,.72)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = 'rgba(24,38,52,.97)'; roundRect(ctx, 250, 92, 780, 536, 20); ctx.fill();
  ctx.strokeStyle = '#e8c87a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 58px Georgia';
  ctx.fillText('EMBER BANNER', 640, 190);
  ctx.font = 'bold 27px Georgia'; ctx.fillStyle = '#f4ead2'; ctx.fillText('T U R N - B A S E D   T A C T I C S', 640, 232);
  ctx.font = '18px Georgia'; ctx.fillStyle = '#d9ecf7';
  wrapText(ctx, 'Lead five heroes on a terrain grid. Blue tiles are move range, red tiles are attack range, and the strip above the map is the turn order — fastest unit acts first.', 640, 282, 660, 25, 3);
  const classes = [['K','Knight','shield + stun','#e8b64c'],['A','Archer','range 4 long shot','#7ed491'],
    ['M','Mage','ember splash','#b78cff'],['S','Scout','move 6 + dash','#62d6e8'],['C','Cleric','heal allies','#fff0b3']];
  classes.forEach(([glyph, label, note, color], i) => {
    const cx = 390 + i * 125;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(cx, 392, 34, 0, 7); ctx.fill();
    ctx.strokeStyle = '#17324d'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#1c2430'; ctx.font = 'bold 28px Georgia'; ctx.fillText(glyph, cx, 402);
    ctx.fillStyle = '#fff3cf'; ctx.font = 'bold 17px Georgia'; ctx.fillText(label, cx, 452);
    ctx.fillStyle = '#cfe3ef'; ctx.font = '13px Georgia'; wrapText(ctx, note, cx, 474, 112, 16, 2);
  });
  ctx.fillStyle = '#ffe9ad'; ctx.font = '16px Georgia';
  ctx.fillText('Forest gives cover · hills give high ground · rock blocks movement · defeat the enemy force', 640, 530);
  drawButton(ctx, 490, 552, 300, 54, '▶  START BATTLE  [Enter]', true);
}
export function drawVictoryDefeatScreen(ctx, state) {
  const victory = state.screen === 'victory', stats = battleStats(state);
  ctx.fillStyle = victory ? 'rgba(20,42,24,.66)' : 'rgba(48,16,16,.7)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = 'rgba(24,38,52,.97)'; roundRect(ctx, 330, 150, 620, 420, 20); ctx.fill();
  ctx.strokeStyle = victory ? '#8dff9a' : '#ff8a7a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = victory ? '#b6ffc0' : '#ffb3a7'; ctx.font = 'bold 64px Georgia';
  ctx.fillText(victory ? '★ VICTORY ★' : 'DEFEAT', 640, 252);
  ctx.fillStyle = '#f4ead2'; ctx.font = '21px Georgia';
  wrapText(ctx, victory ? `The enemy force is defeated — ${state.map.name} is yours. The map ends, the banner still flies.`
    : 'Your heroes have fallen and the banner is lost. Reposition, use cover, and try the map again.', 640, 302, 520, 28, 3);
  ctx.font = '18px Georgia'; ctx.fillStyle = '#d9ecf7';
  ctx.fillText(`Rounds fought: ${stats.rounds}    Heroes standing: ${stats.heroesLeft}    Enemies left: ${stats.enemiesLeft}`, 640, 392);
  ctx.fillText(state.mapIndex < 2 ? 'A harder enemy force waits on the next map.' : 'You cleared all three maps — campaign complete!', 640, 426);
  drawButton(ctx, 400, 462, 220, 52, '↻ RESTART MAP [R]', false);
  drawButton(ctx, 660, 462, 220, 52, state.mapIndex < 2 ? 'NEXT MAP ▶ [Enter]' : 'PLAY AGAIN ▶ [Enter]', true);
}
