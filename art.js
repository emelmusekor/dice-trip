/* 주사위 영어 여행 — 직접 그린 그림(말·배경·스티커) */
(function () {
'use strict';
const DT = window.DT;
/* ---------- 말(캐릭터) ---------- */
DT.SKINS = {
  4: [
    { id: 'bear', name: '밤톨이', body: '#b9803f', belly: '#f4d9a8', ears: 'round', cost: 0 },
    { id: 'rabbit', name: '토순이', body: '#f6f0ea', belly: '#ffd9e0', ears: 'long', cost: 15 },
    { id: 'fox', name: '여우돌이', body: '#f0883a', belly: '#fff0d6', ears: 'point', cost: 30 },
    { id: 'hedge', name: '가시', body: '#8a6a52', belly: '#f2dcc0', ears: 'spike', cost: 45 },
    { id: 'squirrel', name: '다람이', body: '#c8793a', belly: '#ffe9c8', ears: 'tuft', cost: 60 },
    { id: 'owl', name: '부엉이', body: '#9a7ab8', belly: '#eadcf6', ears: 'horn', cost: 80 }
  ],
  6: [
    { id: 'robo', name: '볼트', body: '#8fb3d9', belly: '#e0eefc', ears: 'antenna', cost: 0 },
    { id: 'astro', name: '스텔라', body: '#f4f4f8', belly: '#bfe3ff', ears: 'helmet', cost: 15 },
    { id: 'alien', name: '모모', body: '#7ad16e', belly: '#d9f7c8', ears: 'twin', cost: 30 },
    { id: 'cat', name: '나비호', body: '#ffb35a', belly: '#fff0d0', ears: 'point', cost: 45 },
    { id: 'ufo', name: '유포', body: '#b58cf0', belly: '#efe0ff', ears: 'dome', cost: 60 },
    { id: 'comet', name: '혜성이', body: '#ff7aa8', belly: '#ffe0ec', ears: 'tail', cost: 80 }
  ]
};
DT.HATS = [
  { id: 'none', name: '없음', cost: 0 }, { id: 'ribbon', name: '리본', cost: 10 }, { id: 'glasses', name: '안경', cost: 20 },
  { id: 'crown', name: '왕관', cost: 35 }, { id: 'star', name: '별 모자', cost: 50 }
];
function circ(c, x, y, r, f, s, lw) { c.beginPath(); c.arc(x, y, r, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } }
DT.drawPiece = function (c, x, y, r, skin, hat, z) {
  z = z || 0;
  c.save(); c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(x, y + r * .72, r * .8, r * .26, 0, 0, 7); c.fill(); c.restore();
  y += z; const dark = 'rgba(40,30,30,.55)'; const k = skin.ears;
  if (k === 'round') { circ(c, x - r * .62, y - r * .72, r * .3, skin.body, dark); circ(c, x + r * .62, y - r * .72, r * .3, skin.body, dark); }
  if (k === 'long') { [-1, 1].forEach(s => { c.beginPath(); c.ellipse(x + s * r * .38, y - r * 1.2, r * .2, r * .62, s * .12, 0, 7); c.fillStyle = skin.body; c.fill(); c.strokeStyle = dark; c.lineWidth = 2; c.stroke(); c.beginPath(); c.ellipse(x + s * r * .38, y - r * 1.2, r * .09, r * .4, s * .12, 0, 7); c.fillStyle = skin.belly; c.fill(); }); }
  if (k === 'point') { [-1, 1].forEach(s => { c.beginPath(); c.moveTo(x + s * r * .25, y - r * .75); c.lineTo(x + s * r * .8, y - r * .72); c.lineTo(x + s * r * .72, y - r * 1.35); c.closePath(); c.fillStyle = skin.body; c.fill(); c.strokeStyle = dark; c.lineWidth = 2; c.stroke(); }); }
  if (k === 'spike') { for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x + i * r * .2 - r * .1, y - r * .65); c.lineTo(x + i * r * .26, y - r * 1.3 + Math.abs(i) * r * .1); c.lineTo(x + i * r * .2 + r * .12, y - r * .65); c.fillStyle = '#5b4333'; c.fill(); } }
  if (k === 'tuft') { circ(c, x - r * .5, y - r * .85, r * .22, skin.body, dark); circ(c, x + r * .5, y - r * .85, r * .22, skin.body, dark); }
  if (k === 'horn') { [-1, 1].forEach(s => { c.beginPath(); c.moveTo(x + s * r * .3, y - r * .8); c.lineTo(x + s * r * .72, y - r * 1.25); c.lineTo(x + s * r * .82, y - r * .65); c.closePath(); c.fillStyle = '#7a5aa0'; c.fill(); }); }
  if (k === 'antenna') { c.strokeStyle = '#46567a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y - r * .85); c.lineTo(x, y - r * 1.3); c.stroke(); circ(c, x, y - r * 1.38, r * .14, '#ff5a5a'); }
  if (k === 'twin') { [-1, 1].forEach(s => { c.strokeStyle = '#4a9a40'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + s * r * .4, y - r * .8); c.lineTo(x + s * r * .7, y - r * 1.3); c.stroke(); circ(c, x + s * r * .7, y - r * 1.34, r * .13, '#ffe14a'); }); }
  if (k === 'dome') { c.beginPath(); c.arc(x, y - r * .45, r * .72, Math.PI, 0); c.fillStyle = 'rgba(190,240,255,.8)'; c.fill(); c.strokeStyle = dark; c.lineWidth = 2; c.stroke(); }
  if (k === 'tail') { c.beginPath(); c.moveTo(x - r * .5, y - r * .6); c.quadraticCurveTo(x - r * 1.1, y - r * 1.4, x - r * 1.5, y - r * 1.1); c.quadraticCurveTo(x - r * 1.0, y - r * .9, x - r * .2, y - r * .8); c.fillStyle = '#ffd24a'; c.fill(); }
  circ(c, x, y, r, skin.body, dark, 2.4);
  if (k === 'helmet') { c.beginPath(); c.arc(x, y, r * 1.12, 0, 7); c.strokeStyle = 'rgba(160,210,255,.95)'; c.lineWidth = 3; c.stroke(); }
  c.beginPath(); c.ellipse(x, y + r * .3, r * .55, r * .42, 0, 0, 7); c.fillStyle = skin.belly; c.fill();
  circ(c, x - r * .32, y - r * .12, r * .15, '#2a2233'); circ(c, x + r * .32, y - r * .12, r * .15, '#2a2233'); circ(c, x - r * .28, y - r * .17, r * .05, '#fff'); circ(c, x + r * .36, y - r * .17, r * .05, '#fff');
  c.strokeStyle = '#2a2233'; c.lineWidth = 2; c.beginPath(); c.arc(x, y + r * .12, r * .16, .15, Math.PI - .15); c.stroke();
  circ(c, x - r * .55, y + r * .12, r * .11, 'rgba(255,120,120,.5)'); circ(c, x + r * .55, y + r * .12, r * .11, 'rgba(255,120,120,.5)');
  if (hat === 'ribbon') { c.fillStyle = '#ff5a8a'; c.beginPath(); c.moveTo(x, y - r * .95); c.lineTo(x - r * .5, y - r * 1.2); c.lineTo(x - r * .5, y - r * .7); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x, y - r * .95); c.lineTo(x + r * .5, y - r * 1.2); c.lineTo(x + r * .5, y - r * .7); c.closePath(); c.fill(); circ(c, x, y - r * .95, r * .13, '#ffd0e0'); }
  if (hat === 'glasses') { c.strokeStyle = '#222'; c.lineWidth = 2.5; circ(c, x - r * .32, y - r * .12, r * .26, 'rgba(255,255,255,.35)', '#222', 2.5); circ(c, x + r * .32, y - r * .12, r * .26, 'rgba(255,255,255,.35)', '#222', 2.5); c.beginPath(); c.moveTo(x - r * .06, y - r * .12); c.lineTo(x + r * .06, y - r * .12); c.stroke(); }
  if (hat === 'crown') { c.fillStyle = '#ffcf3a'; c.strokeStyle = '#a8761a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - r * .55, y - r * .85); c.lineTo(x - r * .55, y - r * 1.4); c.lineTo(x - r * .25, y - r * 1.1); c.lineTo(x, y - r * 1.5); c.lineTo(x + r * .25, y - r * 1.1); c.lineTo(x + r * .55, y - r * 1.4); c.lineTo(x + r * .55, y - r * .85); c.closePath(); c.fill(); c.stroke(); }
  if (hat === 'star') { c.fillStyle = '#6a5cff'; c.beginPath(); c.moveTo(x - r * .6, y - r * .8); c.lineTo(x, y - r * 1.7); c.lineTo(x + r * .6, y - r * .8); c.closePath(); c.fill(); star(c, x, y - r * 1.15, r * .2, '#ffe14a'); }
};
function star(c, x, y, r, f) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fillStyle = f; c.fill(); }
DT.star = star;
DT.pieceCanvas = function (skin, hat, size) { const cv = document.createElement('canvas'); const d = Math.min(2, window.devicePixelRatio || 1); cv.width = cv.height = size * d; cv.style.width = cv.style.height = size + 'px'; const c = cv.getContext('2d'); c.scale(d, d); DT.drawPiece(c, size / 2, size * .58, size * .3, skin, hat); return cv; };
DT.skinById = (g, id) => DT.SKINS[g].find(s => s.id === id) || DT.SKINS[g][0];

/* ---------- 배경 ---------- */
DT.CHAPTERS = {
  4: [{ n: '도토리 숲', c1: '#c9f2a6', c2: '#f2fbc0', ground: '#e8d6a8', tile: '#fff8e0' }, { n: '반짝 시냇가', c1: '#a8e4ff', c2: '#d8f6e8', ground: '#cfe9f0', tile: '#f4fdff' }, { n: '구름 언덕', c1: '#9fd0ff', c2: '#ffe0f0', ground: '#fff0f4', tile: '#ffffff' }, { n: '달빛 호수', c1: '#2f3a7a', c2: '#6a5ca8', ground: '#7a73b8', tile: '#f0ecff' }],
  6: [{ n: '달 기지', c1: '#1c2440', c2: '#3a4666', ground: '#56607e', tile: '#e4ecff' }, { n: '화성 항로', c1: '#3a1c1c', c2: '#7a3a2a', ground: '#9a5a44', tile: '#ffe8da' }, { n: '성운 지대', c1: '#2a1450', c2: '#7a2a88', ground: '#8a5aa8', tile: '#f6e8ff' }, { n: '블랙홀 게이트', c1: '#05060f', c2: '#1d1f4a', ground: '#34376a', tile: '#e6e8ff' }]
};
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
DT.drawBG = function (c, W, H, g, ch, seed) {
  const T = DT.CHAPTERS[g][ch], R = rng(seed * 7 + ch * 13 + g);
  const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, T.c1); gr.addColorStop(1, T.c2); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  const u = Math.min(W, H) / 10;
  if (g === 4) {
    if (ch === 0) { for (let i = 0; i < 16; i++) { const x = R() * W, y = R() * H; c.fillStyle = '#7a5230'; c.fillRect(x - u * .08, y, u * .16, u * .5); circ(c, x, y - u * .1, u * (.35 + R() * .2), ['#4fb050', '#6cc85a', '#3f9a48'][i % 3]); }
      for (let i = 0; i < 12; i++) { const x = R() * W, y = R() * H; c.fillStyle = '#f4e8d0'; c.fillRect(x - 3, y, 6, 9); c.beginPath(); c.arc(x, y, 12, Math.PI, 0); c.fillStyle = i % 2 ? '#ff6a6a' : '#ffb04a'; c.fill(); } }
    if (ch === 1) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = R() * W, y = R() * H; c.beginPath(); c.moveTo(x - u, y); c.quadraticCurveTo(x - u * .5, y - u * .3, x, y); c.quadraticCurveTo(x + u * .5, y + u * .3, x + u, y); c.stroke(); }
      for (let i = 0; i < 10; i++) { const x = R() * W, y = R() * H; c.beginPath(); c.ellipse(x, y, u * .5, u * .28, 0, 0, 7); c.fillStyle = '#58b86a'; c.fill(); } for (let i = 0; i < 8; i++) circ(c, R() * W, R() * H, u * .2, '#b7c3cc'); }
    if (ch === 2) { for (let i = 0; i < 9; i++) { const x = R() * W, y = R() * H * .8; c.fillStyle = 'rgba(255,255,255,.9)'; [[0, 0, .5], [.5, .1, .4], [-.5, .1, .4], [.2, -.2, .35]].forEach(a => circ(c, x + a[0] * u, y + a[1] * u, a[2] * u, 'rgba(255,255,255,.92)')); }
      for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(W * .8, H * 1.05, u * (5 + k * .5), Math.PI, 0); c.strokeStyle = ['#ff7a7a', '#ffd24a', '#5ad27a', '#5aaaff'][k]; c.lineWidth = u * .3; c.globalAlpha = .45; c.stroke(); c.globalAlpha = 1; } }
    if (ch === 3) { for (let i = 0; i < 40; i++) circ(c, R() * W, R() * H * .8, 1 + R() * 2, 'rgba(255,255,230,' + (.4 + R() * .6) + ')'); circ(c, W * .82, H * .16, u * .9, '#fff6c8'); circ(c, W * .82 + u * .3, H * .16 - u * .1, u * .8, T.c1);
      c.strokeStyle = 'rgba(200,210,255,.4)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { const x = R() * W, y = H * (.6 + R() * .4); c.beginPath(); c.ellipse(x, y, u * (.4 + R() * .6), u * .15, 0, 0, 7); c.stroke(); } }
  } else {
    for (let i = 0; i < 60; i++) circ(c, R() * W, R() * H, .6 + R() * 1.8, 'rgba(255,255,255,' + (.3 + R() * .7) + ')');
    if (ch === 0) { for (let i = 0; i < 9; i++) { const x = R() * W, y = H * (.55 + R() * .45); circ(c, x, y, u * (.3 + R() * .5), 'rgba(110,125,160,.5)', 'rgba(255,255,255,.2)', 2); } c.beginPath(); c.arc(W * .85, H * .85, u * 1.2, Math.PI, 0); c.fillStyle = '#8c9ac4'; c.fill(); c.fillStyle = '#c6d2f6'; c.fillRect(W * .85 - 5, H * .85 - u * 1.9, 10, u * .8); }
    if (ch === 1) { for (let i = 0; i < 8; i++) { const x = R() * W, y = R() * H; c.beginPath(); c.ellipse(x, y, u * (.4 + R() * .5), u * .3, R(), 0, 7); c.fillStyle = 'rgba(150,70,50,.7)'; c.fill(); } circ(c, W * .15, H * .2, u * .9, '#e0905a'); circ(c, W * .15 - u * .25, H * .2 - u * .2, u * .22, '#c8703c'); }
    if (ch === 2) { for (let i = 0; i < 7; i++) { const x = R() * W, y = R() * H; const rg = c.createRadialGradient(x, y, 0, x, y, u * 2.5); rg.addColorStop(0, ['rgba(255,90,200,.45)', 'rgba(110,120,255,.4)', 'rgba(255,160,90,.35)'][i % 3]); rg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = rg; c.fillRect(x - u * 3, y - u * 3, u * 6, u * 6); } }
    if (ch === 3) { const x = W / 2, y = H / 2; for (let k = 8; k >= 1; k--) { c.beginPath(); c.arc(x, y, u * k * .6, 0, 7); c.strokeStyle = 'rgba(' + (120 + k * 15) + ',90,255,' + (.07 + k * .02) + ')'; c.lineWidth = u * .25; c.stroke(); } circ(c, x, y, u * 1.3, '#000'); }
  }
};
DT.drawBoss = function (c, x, y, r, g, t, rage) {
  c.save(); c.translate(x, y + Math.sin(t * 2) * r * .05);
  if (g === 4) { circ(c, 0, 0, r, '#7a4a28', '#2e1a0c', 4); circ(c, -r * .7, -r * .75, r * .32, '#7a4a28', '#2e1a0c', 3); circ(c, r * .7, -r * .75, r * .32, '#7a4a28', '#2e1a0c', 3); c.beginPath(); c.ellipse(0, r * .3, r * .5, r * .38, 0, 0, 7); c.fillStyle = '#d8aa78'; c.fill();
    circ(c, -r * .35, -r * .2, r * .13, '#fff'); circ(c, r * .35, -r * .2, r * .13, '#fff'); circ(c, -r * .35, -r * .18, r * .06, '#c01010'); circ(c, r * .35, -r * .18, r * .06, '#c01010'); c.strokeStyle = '#2e1a0c'; c.lineWidth = 5; c.beginPath(); c.moveTo(-r * .55, -r * .45); c.lineTo(-r * .15, -r * .32); c.moveTo(r * .55, -r * .45); c.lineTo(r * .15, -r * .32); c.stroke(); circ(c, 0, r * .18, r * .13, '#2e1a0c'); c.beginPath(); c.arc(0, r * .4, r * .2, 0, Math.PI); c.stroke();
    c.fillStyle = '#ffcf3a'; c.beginPath(); c.moveTo(-r * .45, -r * .95); c.lineTo(-r * .45, -r * 1.35); c.lineTo(-r * .15, -r * 1.1); c.lineTo(0, -r * 1.45); c.lineTo(r * .15, -r * 1.1); c.lineTo(r * .45, -r * 1.35); c.lineTo(r * .45, -r * .95); c.closePath(); c.fill(); }
  else { for (let k = 5; k >= 1; k--) { c.beginPath(); c.arc(0, 0, r * (.5 + k * .12), 0, 7); c.strokeStyle = 'rgba(160,110,255,' + (.2 + k * .06) + ')'; c.lineWidth = r * .1; c.stroke(); } circ(c, 0, 0, r * .62, '#000'); c.save(); c.rotate(t * 1.3); for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(r * .2, 0); c.quadraticCurveTo(r * .7, r * .3, r * 1.0, r * .05); c.strokeStyle = 'rgba(220,170,255,.7)'; c.lineWidth = 4; c.stroke(); } c.restore();
    circ(c, -r * .22, -r * .08, r * .12, '#ff5aff'); circ(c, r * .22, -r * .08, r * .12, '#ff5aff'); circ(c, -r * .22, -r * .08, r * .05, '#000'); circ(c, r * .22, -r * .08, r * .05, '#000'); c.strokeStyle = '#ff5aff'; c.lineWidth = 4; c.beginPath(); c.arc(0, r * .15, r * .2, .2, Math.PI - .2); c.stroke(); }
  c.restore();
};

/* ---------- 스티커(도감) ---------- */
DT.stickerSVG = function (g, b, gold) {
  const hue = (b * 41 + (g === 4 ? 20 : 220)) % 360, ch = b <= 5 ? 0 : b <= 10 ? 1 : b <= 15 ? 2 : 3, bg = 'hsl(' + hue + ',75%,70%)', fg = 'hsl(' + hue + ',70%,32%)';
  const shapes = g === 4 ? [
    '<ellipse cx="20" cy="23" rx="8" ry="10" fill="' + fg + '"/><path d="M12 17q8-9 16 0z" fill="#fff" opacity=".85"/>',
    '<path d="M20 8c8 8 9 14 0 20c-9-6-8-12 0-20z" fill="' + fg + '"/><path d="M20 12v14" stroke="#fff" stroke-width="2"/>',
    '<circle cx="14" cy="22" r="6" fill="#fff"/><circle cx="22" cy="19" r="8" fill="#fff"/><circle cx="27" cy="24" r="5" fill="#fff"/>',
    '<path d="M24 8a10 10 0 100 24 8 8 0 010-24z" fill="#fff"/>'] : [
    '<circle cx="20" cy="20" r="9" fill="' + fg + '"/><circle cx="16" cy="17" r="2.5" fill="#fff" opacity=".6"/><circle cx="24" cy="23" r="3" fill="#fff" opacity=".6"/>',
    '<path d="M20 7c5 5 5 12 3 18h-6c-2-6-2-13 3-18z" fill="#fff"/><circle cx="20" cy="17" r="2.5" fill="' + fg + '"/><path d="M17 25l-4 5 5-2zM23 25l4 5-5-2z" fill="' + fg + '"/>',
    '<circle cx="24" cy="16" r="5" fill="#fff"/><path d="M20 20L8 30" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    '<circle cx="20" cy="20" r="3" fill="#000"/><circle cx="20" cy="20" r="8" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="20" r="12" fill="none" stroke="#fff" stroke-width="1.4" opacity=".6"/>'];
  return '<svg viewBox="0 0 40 40" class="stk"><circle cx="20" cy="20" r="18" fill="' + bg + '" stroke="' + (gold ? '#ffc21a' : '#fff') + '" stroke-width="' + (gold ? 3.2 : 2) + '"/>' + shapes[ch] + (b === 18 ? '<path d="M20 2l2.5 5h5.5l-4.5 3.5 1.8 5.5-5.3-3.4-5.3 3.4 1.8-5.5L12 7h5.5z" fill="#ffc21a" transform="translate(0 -1) scale(1)"/>' : '') + '</svg>';
};
})();
