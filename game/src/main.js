// KEYWARDEN entry point: canvas, keyboard, mouse, screen state.
// Keys 1/2/3 decide the priced options, E ends the turn blind,
// C opens the codex, L the campaign ledger, R resets to the cover.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
let screen = params.get('screen') || 'cover';
let lastResult = null;

function draw() {
  if (screen === 'resolved') drawResolved(ctx);
  else if (screen === 'codex') drawCodex(ctx);
  else if (screen === 'ledger') drawLedger(ctx);
  else drawCover(ctx);
  if (lastResult) {
    ctx.fillStyle = 'rgba(38,50,56,.94)';
    ctx.fillRect(150, 250, 724, 92);
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 21px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lastResult, 512, 286);
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText('press R to decide again, C codex, L ledger', 512, 318);
  }
}

function decide(index) {
  const result = resolveOption(index);
  screen = 'resolved';
  lastResult = result.verb + ': Bram ' + result.bramHp +
    ' HP, Mother Arch ' + result.bossHp + ' HP, Osk ' + result.oskHp + ' HP';
  draw();
}

addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === '1' || key === '2' || key === '3') decide(Number(key) - 1);
  else if (key === 'e') {
    const blind = blindEndTurn();
    screen = 'resolved';
    lastResult = 'BLIND END TURN: load ' + blind.load + '/' + blind.limit +
      ', Bram takes ' + blind.damage + ' and dies. Negative-EV.';
    draw();
  } else if (key === 'c') { screen = 'codex'; lastResult = null; draw(); }
  else if (key === 'l') { screen = 'ledger'; lastResult = null; draw(); }
  else if (key === 'r') { screen = 'cover'; lastResult = null; draw(); }
});

canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1024 / rect.width);
  const y = (event.clientY - rect.top) * (640 / rect.height);
  if (screen === 'cover' && y > 462 && y < 566) {
    const index = Math.floor((x - 14) / 336);
    if (index >= 0 && index < 3) decide(index);
  }
});

draw();
