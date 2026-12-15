// KEYWARDEN renderer — clean spacious board first: big perspective
// tiles, few units, one plan line, priced options below the board.
// Canvas 1024x640, classic script, no assets, no network.

const INK = '#263238';
const PAPER = '#fff8e7';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, s, x, y, size, color, align, weight) {
  ctx.fillStyle = color;
  ctx.font = (weight || 800) + ' ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}

function pill(ctx, s, x, y, bg, fg, size) {
  ctx.font = '800 ' + (size || 13) + 'px system-ui, sans-serif';
  const w = ctx.measureText(s).width + 18;
  rr(ctx, x - w / 2, y - 13, w, 26, 13);
  ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = 'rgba(38,50,56,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, s, x, y + 1, size || 13, fg, 'center');
  return w;
}

// Board quad (perspective): 8 cols x 5 rows, big readable tiles.
const BOARD = { tl: [218, 122], tr: [798, 122], br: [862, 436], bl: [154, 436] };
const COLS = 8, ROWS = 5;

function boardPoint(u, v) {
  const topX = BOARD.tl[0] + (BOARD.tr[0] - BOARD.tl[0]) * u;
  const botX = BOARD.bl[0] + (BOARD.br[0] - BOARD.bl[0]) * u;
  const topY = BOARD.tl[1], botY = BOARD.bl[1];
  const vv = Math.pow(v, 1.18); // rows grow toward the viewer
  return [topX + (botX - topX) * vv, topY + (botY - topY) * vv];
}

function tileCenter(col, row) {
  return boardPoint((col + 0.5) / COLS, (row + 0.5) / ROWS);
}

function drawTile(ctx, col, row, fill) {
  const p1 = boardPoint(col / COLS, row / ROWS);
  const p2 = boardPoint((col + 1) / COLS, row / ROWS);
  const p3 = boardPoint((col + 1) / COLS, (row + 1) / ROWS);
  const p4 = boardPoint(col / COLS, (row + 1) / ROWS);
  ctx.beginPath();
  ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]);
  ctx.lineTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(84,110,70,.55)'; ctx.lineWidth = 2; ctx.stroke();
}

function eyes(ctx, x, y, gap, r) {
  for (const dx of [-gap, gap]) {
    ctx.beginPath(); ctx.arc(x + dx, y, r, 0, 7);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + dx, y + 1, r * 0.45, 0, 7);
    ctx.fillStyle = INK; ctx.fill();
  }
}

function hpBar(ctx, x, y, frac, w) {
  rr(ctx, x - w / 2, y, w, 7, 3);
  ctx.fillStyle = 'rgba(38,50,56,.55)'; ctx.fill();
  rr(ctx, x - w / 2 + 1, y + 1, (w - 2) * frac, 5, 2);
  ctx.fillStyle = frac > 0.4 ? '#7ed957' : '#ff5964'; ctx.fill();
}

function drawBadger(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 30 * s, 26 * s, 0, 0, 7);
  ctx.fillStyle = '#8d9aa5'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  for (const dx of [-20, 20]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y - 22 * s, 9 * s, 0, 7);
    ctx.fillStyle = '#5d6d7a'; ctx.fill(); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(x, y - 4 * s, 17 * s, 20 * s, 0, 0, 7);
  ctx.fillStyle = '#f4f6f7'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 12 * s, 6 * s, 13 * s, 0, 0, 7);
  ctx.fillStyle = '#37474f'; ctx.fill();
  eyes(ctx, x, y - 6 * s, 10 * s, 5.5 * s);
  ctx.beginPath(); ctx.ellipse(x, y + 9 * s, 5 * s, 3.5 * s, 0, 0, 7);
  ctx.fillStyle = INK; ctx.fill();
}

function drawBird(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 24 * s, 27 * s, 0, 0, 7);
  ctx.fillStyle = '#19b3a6'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - 20 * s, y + 4 * s, 10 * s, 18 * s, 0.5, 0, 7);
  ctx.fillStyle = '#0e7c74'; ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 20 * s, y - 8 * s); ctx.lineTo(x + 40 * s, y - 2 * s);
  ctx.lineTo(x + 20 * s, y + 5 * s); ctx.closePath();
  ctx.fillStyle = '#ffb703'; ctx.fill(); ctx.stroke();
  eyes(ctx, x + 4 * s, y - 12 * s, 9 * s, 5.5 * s);
}

function drawMole(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 29 * s, 25 * s, 0, 0, 7);
  ctx.fillStyle = '#9c6644'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 8 * s, 14 * s, 10 * s, 0, 0, 7);
  ctx.fillStyle = '#e8c39e'; ctx.fill();
  eyes(ctx, x, y - 8 * s, 10 * s, 5 * s);
  for (const dx of [-30, 30]) {
    ctx.beginPath(); ctx.ellipse(x + dx * s, y + 12 * s, 11 * s, 7 * s, dx > 0 ? 0.6 : -0.6, 0, 7);
    ctx.fillStyle = '#f4f6f7'; ctx.fill(); ctx.stroke();
  }
}

function drawTurtle(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 32 * s, 24 * s, 0, 0, 7);
  ctx.fillStyle = '#588157'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - 4 * s, 20 * s, 15 * s, 0, 0, 7);
  ctx.fillStyle = '#a3b18a'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 34 * s, y - 6 * s, 11 * s, 0, 7);
  ctx.fillStyle = '#74c69d'; ctx.fill(); ctx.stroke();
  eyes(ctx, x + 36 * s, y - 9 * s, 5 * s, 3.5 * s);
}

function drawImp(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 23 * s, 25 * s, 0, 0, 7);
  ctx.fillStyle = '#c1443c'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  for (const dx of [-16, 16]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y - 20 * s);
    ctx.lineTo(x + (dx * 1.5) * s, y - 40 * s);
    ctx.lineTo(x + (dx * 0.4) * s, y - 24 * s);
    ctx.closePath(); ctx.fillStyle = '#f4f6f7'; ctx.fill(); ctx.stroke();
  }
  eyes(ctx, x, y - 6 * s, 9 * s, 5.5 * s);
  ctx.beginPath(); ctx.arc(x, y + 9 * s, 8 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
}

function drawBoss(ctx, x, y, s) {
  // Mother Arch: a living stone arch on pillar legs, gold keystone crown.
  ctx.fillStyle = '#7d8590'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
  for (const dx of [-52, 40]) {
    rr(ctx, x + dx * s, y - 6 * s, 24 * s, 62 * s, 6 * s);
    ctx.fill(); ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y - 6 * s, 72 * s, Math.PI, 0);
  ctx.lineTo(x + 72 * s, y + 8 * s); ctx.lineTo(x + 34 * s, y + 8 * s);
  ctx.arc(x, y + 8 * s, 34 * s, 0, Math.PI, true);
  ctx.lineTo(x - 72 * s, y + 8 * s);
  ctx.closePath();
  ctx.fillStyle = '#99a3ad'; ctx.fill(); ctx.stroke();
  // stone courses
  ctx.strokeStyle = 'rgba(38,50,56,.4)'; ctx.lineWidth = 2;
  for (const a of [0.25, 0.5, 0.75]) {
    const ang = Math.PI * (1 - a);
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(ang) * 36 * s, y + 6 * s - Math.sin(ang) * 36 * s);
    ctx.lineTo(x + Math.cos(ang) * 70 * s, y + 6 * s - Math.sin(ang) * 70 * s);
    ctx.stroke();
  }
  // gold keystone crown
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y - 82 * s); ctx.lineTo(x + 13 * s, y - 82 * s);
  ctx.lineTo(x + 8 * s, y - 52 * s); ctx.lineTo(x - 8 * s, y - 52 * s);
  ctx.closePath();
  ctx.fillStyle = '#ffb703'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  eyes(ctx, x, y - 34 * s, 17 * s, 8 * s);
}

function drawBoard(ctx, dropped) {
  // grass surround with soft patches (whitespace, like a tabletop)
  const grad = ctx.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, '#b7e4a8'); grad.addColorStop(1, '#8fd07e');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = 'rgba(255,255,255,.16)';
  for (const [x, y, r] of [[90, 470, 70], [950, 180, 80], [930, 470, 60], [60, 90, 55]]) {
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.45, 0, 0, 7); ctx.fill();
  }
  // board slab edge
  ctx.beginPath();
  ctx.moveTo(BOARD.bl[0] - 8, BOARD.bl[1]); ctx.lineTo(BOARD.br[0] + 8, BOARD.br[1]);
  ctx.lineTo(BOARD.br[0] + 8, BOARD.br[1] + 16); ctx.lineTo(BOARD.bl[0] - 8, BOARD.bl[1] + 16);
  ctx.closePath(); ctx.fillStyle = '#6d4c41'; ctx.fill();
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const onSpan = col >= 3 && col <= 5 && row >= 1 && row <= 2;
      drawTile(ctx, col, row,
        onSpan ? '#cfd8dc' : ((col + row) % 2 ? '#a9dc8f' : '#9bd67f'));
    }
  }
  // raised arch span: front face + pillars + gold keystone
  const lift = dropped ? 8 : 44;
  const a = boardPoint(3 / COLS, 3 / ROWS);
  const b = boardPoint(6 / COLS, 3 / ROWS);
  ctx.beginPath();
  ctx.moveTo(a[0], a[1] - lift); ctx.lineTo(b[0], b[1] - lift);
  ctx.lineTo(b[0], b[1]); ctx.lineTo(a[0], a[1]);
  ctx.closePath();
  ctx.fillStyle = '#90a4ae'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  // arch opening in the front face
  const mx = (a[0] + b[0]) / 2;
  ctx.beginPath();
  ctx.arc(mx, a[1] - 2, 27, Math.PI, 0);
  ctx.lineTo(mx + 27, a[1]); ctx.lineTo(mx - 27, a[1]);
  ctx.closePath(); ctx.fillStyle = '#546e7a'; ctx.fill(); ctx.stroke();
  // gold keystone at the crown of the opening
  ctx.beginPath();
  ctx.moveTo(mx - 82, a[1] - lift - 2); ctx.lineTo(mx - 52, a[1] - lift - 2);
  ctx.lineTo(mx - 58, a[1] - lift + 26); ctx.lineTo(mx - 76, a[1] - lift + 26);
  ctx.closePath(); ctx.fillStyle = '#ffb703'; ctx.fill(); ctx.stroke();
  if (!dropped) pill(ctx, 'KEYSTONE h2', mx - 150, a[1] - 22, '#ffb703', INK, 12);
  for (const [col, row] of [[1, 4], [6, 4]]) {
    const c = tileCenter(col, row);
    ctx.fillStyle = '#90a4ae'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    for (const [dx, dy, r] of [[-18, 6, 15], [8, 2, 19], [28, 9, 12]]) {
      ctx.beginPath(); ctx.arc(c[0] + dx, c[1] + dy, r, Math.PI, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  return lift;
}

function unitAt(ctx, col, row, lift, draw, s, label, hpFrac, labelBg) {
  const c = tileCenter(col, row);
  const x = c[0], y = c[1] - (lift || 0);
  ctx.beginPath(); ctx.ellipse(x, y + 26 * s, 34 * s, 10 * s, 0, 0, 7);
  ctx.fillStyle = 'rgba(38,50,56,.22)'; ctx.fill();
  draw(ctx, x, y, s);
  hpBar(ctx, x, y - 52 * s, hpFrac, 52);
  pill(ctx, label, x, y + 44 * s, labelBg || PAPER, INK, 12.5);
  return [x, y];
}

function drawCover(ctx) {
  const lift = drawBoard(ctx, false);
  const options = pricedOptions();
  const blind = blindEndTurn();

  // headline
  text(ctx, 'KEYWARDEN', 170, 34, 30, '#5d4037', 'left', 900);
  text(ctx, 'the arch bears every weight — pull its keystone, or brace it',
    172, 62, 16, INK, 'left', 700);
  text(ctx, 'MOTHER ARCH STOMPS: LOAD 6+3=9 > 8 — BRAM 14 HP DIES',
    462, 92, 20, '#b71c1c', 'center', 900);

  // KPI box, top right
  rr(ctx, 812, 14, 198, 74, 12);
  ctx.fillStyle = PAPER; ctx.fill();
  ctx.strokeStyle = '#b71c1c'; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, 'BRAM 14 HP -> DEAD', 911, 36, 19, '#b71c1c', 'center', 900);
  text(ctx, 'map 61 of 84 · turn 8', 911, 58, 14, INK, 'center', 700);
  text(ctx, 'blind drop 2: 3x2+8=14', 911, 76, 13.5, INK, 'center', 700);

  // turn rail, left
  const rail = [
    ['WREN', 'NOW · shot 12', '#fff3c4'],
    ['MOTHER ARCH', 'STOMPS +3', '#263238'],
    ['BRAM', 'weight 3 · 14 HP', PAPER],
    ['OSK', 'can BRACE', PAPER],
    ['RIVET', 'ADVANCES', '#263238'],
  ];
  rail.forEach((item, i) => {
    const y = 122 + i * 64;
    rr(ctx, 14, y, 138, 54, 10);
    ctx.fillStyle = item[2]; ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.4)'; ctx.lineWidth = 1.5; ctx.stroke();
    const fg = item[2] === '#263238' ? '#ffd54f' : INK;
    text(ctx, item[0], 26, y + 18, 15, fg, 'left', 900);
    text(ctx, item[1], 26, y + 39, 12.5, item[2] === '#263238' ? '#ffffff' : INK, 'left', 700);
  });

  // units (few, big, spaced)
  const wren = unitAt(ctx, 3, 1, lift, drawBird, 1, 'WREN 16', 0.8);
  const bram = unitAt(ctx, 4, 2, lift, drawBadger, 1.05, 'BRAM 14 · w3', 0.47, '#ffcdd2');
  unitAt(ctx, 5, 1, lift, drawImp, 0.95, 'RIVET 12', 0.6, '#ffcdd2');
  unitAt(ctx, 1, 2, 0, drawTurtle, 1, 'TOVA 24', 1);
  unitAt(ctx, 2, 3, 0, drawMole, 1, 'OSK 18', 0.9);
  unitAt(ctx, 6, 3, 0, drawImp, 0.9, 'CHIP 10', 0.5, '#ffcdd2');
  const bossC = tileCenter(7, 1);
  ctx.beginPath(); ctx.ellipse(bossC[0], bossC[1] + 58, 74, 15, 0, 0, 7);
  ctx.fillStyle = 'rgba(38,50,56,.22)'; ctx.fill();
  drawBoss(ctx, bossC[0], bossC[1] + 6, 1.05);
  pill(ctx, 'MOTHER ARCH 58', bossC[0], bossC[1] + 82, '#263238', '#ffd54f', 13);

  // arch load gauge over the span
  pill(ctx, 'ARCH LOAD 6 + STOMP 3 = 9 / 8 · CRACKS', 438, 114, '#b71c1c', '#ffffff', 15);

  // one plan line: Wren's height shot into the boss
  ctx.save();
  ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(wren[0] + 30, wren[1] - 10);
  ctx.quadraticCurveTo(640, 128, bossC[0] - 60, bossC[1] - 30);
  ctx.stroke(); ctx.restore();
  pill(ctx, 'PLAN: WREN shot 6+3x2=12', 690, 114, '#ffb703', INK, 13.5);

  // shift path: three teal dots off the span
  for (let i = 1; i <= 3; i++) {
    const c = tileCenter(4, 2 + i * 0.62);
    ctx.beginPath(); ctx.arc(c[0], c[1] + 6, 9, 0, 7);
    ctx.fillStyle = '#19b3a6'; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
  }
  pill(ctx, 'SHIFT path', bram[0] + 86, bram[1] + 66, '#19b3a6', '#ffffff', 12);

  // priced option cards
  options.forEach((option, i) => {
    const x = 14 + i * 336, y = 462, w = 324, h = 104;
    rr(ctx, x, y, w, h, 12);
    ctx.fillStyle = PAPER; ctx.fill();
    ctx.strokeStyle = i === 1 ? '#2e7d32' : 'rgba(38,50,56,.45)';
    ctx.lineWidth = i === 1 ? 3.5 : 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 26, y + 26, 16, 0, 7);
    ctx.fillStyle = '#263238'; ctx.fill();
    text(ctx, String(i + 1), x + 26, y + 27, 17, '#ffd54f', 'center', 900);
    text(ctx, option.verb, x + 52, y + 26, 19, INK, 'left', 900);
    text(ctx, option.line, x + 18, y + 56, 14.5, '#1565c0', 'left', 800);
    text(ctx, option.result, x + 18, y + 78, 15, INK, 'left', 800);
    text(ctx, option.price, x + 18, y + 97, 12.5, '#b71c1c', 'left', 700);
  });

  // footer spec strip
  ctx.fillStyle = '#263238'; ctx.fillRect(0, 574, 1024, 66);
  text(ctx, 'BRACE · PULL · SHIFT · SHORE · TOPPLE · CLIMB',
    512, 592, 19, '#ffd54f', 'center', 900);
  text(ctx, SCALE_LINE, 512, 616, 16, '#ffffff', 'center', 800);
  text(ctx, 'NO DICE · NO HIT% · load, height and collapse printed exact before you confirm',
    512, 634, 12.5, '#b0bec5', 'center', 700);
}

function drawResolved(ctx) {
  const lift = drawBoard(ctx, true);
  text(ctx, 'KEYSTONE PULLED — CONTROLLED DROP 1', 512, 52, 30, '#5d4037', 'center', 900);
  text(ctx, 'Bram 14->8 · Mother Arch 58->40 · rubble is height-1 cover now',
    512, 86, 19, INK, 'center', 800);
  unitAt(ctx, 3, 1, lift, drawBird, 1, 'WREN 16', 0.8);
  unitAt(ctx, 4, 2, lift, drawBadger, 1.05, 'BRAM 8', 0.27, '#ffcdd2');
  unitAt(ctx, 2, 3, 0, drawMole, 1, 'OSK 18', 0.9);
  const bossC = tileCenter(7, 1);
  drawBoss(ctx, bossC[0], bossC[1] + 22, 1.05);
  pill(ctx, 'MOTHER ARCH 40', bossC[0], bossC[1] + 98, '#263238', '#ffd54f', 13);
  pill(ctx, 'RUBBLE h1 · COVER', 512, 392, PAPER, INK, 14);
  ctx.fillStyle = '#263238'; ctx.fillRect(0, 574, 1024, 66);
  text(ctx, 'every collapse re-prices the next plan', 512, 596, 20, '#ffd54f', 'center', 900);
  text(ctx, SCALE_LINE, 512, 622, 16, '#ffffff', 'center', 800);
}

function drawCodex(ctx) {
  ctx.fillStyle = '#fff8e7'; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'KEYWARDEN CODEX — THREE LAWS', 512, 56, 32, '#5d4037', 'center', 900);
  const laws = [
    ['1 · LOAD', 'An arch bears the sum of weights on its span.',
      'Over the printed limit it cracks and drops its full height.'],
    ['2 · KEYSTONE', 'Pull the gold keystone: controlled drop of exactly 1.',
      'Collapse damage = 3 x height + rubble. No dice, ever.'],
    ['3 · HEIGHT', 'A shot gains +3 per level down, sees over lower tiles.',
      'Fallen rubble becomes height-1 cover for the next plan.'],
  ];
  laws.forEach((law, i) => {
    const y = 120 + i * 132;
    rr(ctx, 90, y, 844, 112, 14);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.35)'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, law[0], 130, y + 34, 26, '#b71c1c', 'left', 900);
    text(ctx, law[1], 130, y + 68, 20, INK, 'left', 800);
    text(ctx, law[2], 130, y + 94, 20, INK, 'left', 800);
  });
  text(ctx, 'BRACE · PULL · SHIFT · SHORE · TOPPLE · CLIMB',
    512, 552, 22, '#5d4037', 'center', 900);
  text(ctx, SCALE_LINE, 512, 590, 17, INK, 'center', 800);
}

function drawLedger(ctx) {
  ctx.fillStyle = '#263238'; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'CAMPAIGN LEDGER — 7 COURTS', 512, 56, 32, '#ffd54f', 'center', 900);
  DATA.courts.forEach((court, i) => {
    const y = 112 + i * 62;
    rr(ctx, 150, y, 724, 50, 10);
    ctx.fillStyle = i < 5 ? '#37474f' : '#2e3b42'; ctx.fill();
    text(ctx, court, 185, y + 26, 21, '#ffffff', 'left', 900);
    text(ctx, '12 maps · 36 stars', 700, y + 26, 18, '#b0bec5', 'left', 800);
    text(ctx, i < 5 ? 'CLEARED' : (i === 5 ? 'MAP 61 NOW' : 'LOCKED'),
      850, y + 26, 16, i === 5 ? '#ffd54f' : '#90a4ae', 'center', 900);
  });
  text(ctx, SCALE_LINE, 512, 578, 17, '#ffffff', 'center', 800);
  text(ctx, '15 bosses hold keystones — every one can be dropped on itself',
    512, 606, 16, '#b0bec5', 'center', 700);
}
