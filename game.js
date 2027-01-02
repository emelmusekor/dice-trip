/* 주사위 영어 여행 — 말판 놀이 */
(function () {
'use strict';
const DT = window.DT, $ = DT.$, el = DT.el, rnd = DT.rnd, shuffle = DT.shuffle, QG = DT.QG, store = DT.store, C = DT.C;
const units = g => C['g' + g];
const NB = 18;

/* ================= 판 설정 ================= */
const MIX4 = ['listenPic', 'pic', 'mean', 'meanRev', 'spell', 'missing', 'first', 'listenKo', 'tf', 'sentKo', 'order'];
const MIX6 = ['mean', 'meanRev', 'blank', 'order', 'qa', 'spot', 'sentEn', 'spell', 'tf', 'listenSent', 'sentKo'];
const ALLM = ['listenTap', 'letterOrder', 'wordOrder', 'pairMatch', 'memory', 'qaFire', 'fake', 'whack', 'trueFalse'];
const B4 = [
  { n: '듣기판', k: ['listenPic', 'listenPic', 'listenKo'], m: ['listenTap', 'pairMatch'], r: 7, t: 12 },
  { n: '그림판', k: ['pic', 'pic', 'listenPic'], m: ['pairMatch', 'memory'], r: 8, t: 11 },
  { n: '첫글자판', k: ['first', 'first', 'pic'], m: ['listenTap', 'letterOrder'], r: 8, t: 11 },
  { n: '뜻판', k: ['mean', 'meanRev', 'pic'], m: ['fake', 'trueFalse'], r: 8, t: 11, shop: 1 },
  { n: '황금 보너스판', k: ['pic', 'listenPic', 'mean'], m: ['memory', 'whack', 'listenTap'], r: 7, t: 12, gim: 'bonus' },
  { n: '철자판', k: ['spell', 'spell', 'missing'], m: ['letterOrder', 'whack'], r: 8, t: 14 },
  { n: '스피드판', k: ['mean', 'listenKo', 'pic'], m: ['trueFalse', 'whack'], r: 9, t: 6, gim: 'speed' },
  { n: '연타판', k: ['listenKo', 'pic'], m: ['listenTap', 'whack', 'trueFalse', 'fake'], r: 8, t: 10, gim: 'mini' },
  { n: '문장 듣기판', k: ['listenSent', 'sentKo'], m: ['wordOrder', 'qaFire'], r: 8, t: 13 },
  { n: '별비 보너스판', k: ['pic', 'mean', 'listenKo'], m: ['memory', 'whack', 'fake'], r: 7, t: 12, gim: 'bonus' },
  { n: '짝꿍판', k: ['pic', 'meanRev', 'tf'], m: ['pairMatch', 'memory'], r: 8, t: 10, gim: 'double' },
  { n: '빠진글자판', k: ['missing', 'missing', 'first', 'spell'], m: ['letterOrder', 'fake'], r: 8, t: 12 },
  { n: '안개판', k: ['mean', 'pic', 'listenKo', 'missing'], m: ALLM, r: 8, t: 10, gim: 'fog' },
  { n: '대화판', k: ['qa', 'qa', 'listenSent'], m: ['qaFire', 'wordOrder'], r: 8, t: 14 },
  { n: '복습판', k: MIX4, m: ALLM, r: 8, t: 11, gim: 'review' },
  { n: '섞기판', k: MIX4, m: ALLM, r: 9, t: 10, gim: 'double' },
  { n: '번개판', k: ['mean', 'listenKo', 'pic', 'tf'], m: ['trueFalse', 'whack', 'listenTap'], r: 10, t: 5, gim: 'speed' },
  { n: '큰 곰 대장', k: MIX4, m: ALLM, r: 10, t: 9, gim: 'boss' }
];
const B6 = [
  { n: '문장 듣기판', k: ['listenSent', 'listenKo', 'sentKo'], m: ['listenTap', 'wordOrder'], r: 8, t: 11 },
  { n: '어순판', k: ['order', 'order', 'sentEn'], m: ['wordOrder', 'letterOrder'], r: 8, t: 15 },
  { n: '빈칸판', k: ['blank', 'blank', 'sentKo'], m: ['qaFire', 'fake'], r: 8, t: 11 },
  { n: '뜻판', k: ['mean', 'meanRev', 'tf'], m: ['pairMatch', 'trueFalse'], r: 8, t: 9, shop: 1 },
  { n: '황금 위성판', k: ['mean', 'pic', 'sentKo'], m: ['memory', 'whack', 'listenTap'], r: 7, t: 11, gim: 'bonus' },
  { n: '묻답판', k: ['qa', 'qa', 'blank'], m: ['qaFire', 'wordOrder'], r: 9, t: 11 },
  { n: '긴 철자판', k: ['spell', 'spell', 'meanRev'], m: ['letterOrder', 'whack'], r: 9, t: 15 },
  { n: '틀린 문장판', k: ['spot', 'spot', 'order'], m: ['fake', 'wordOrder'], r: 9, t: 11 },
  { n: '스피드판', k: ['mean', 'meanRev', 'listenKo', 'sentKo'], m: ['trueFalse', 'whack'], r: 10, t: 6, gim: 'speed' },
  { n: '별똥별 보너스판', k: ['mean', 'sentKo', 'blank'], m: ['memory', 'pairMatch', 'qaFire'], r: 7, t: 12, gim: 'bonus' },
  { n: '이어 말하기판', k: ['qa', 'sentEn', 'blank'], m: ['qaFire', 'wordOrder'], r: 9, t: 11, gim: 'double' },
  { n: '빈칸 심화판', k: ['blank', 'blank', 'order', 'spell'], m: ['fake', 'letterOrder'], r: 9, t: 12 },
  { n: '안개판', k: ['mean', 'blank', 'listenSent', 'order'], m: ALLM, r: 9, t: 10, gim: 'fog' },
  { n: '연타판', k: ['listenKo', 'tf', 'mean'], m: ['listenTap', 'whack', 'trueFalse', 'fake', 'pairMatch'], r: 9, t: 9, gim: 'mini' },
  { n: '복습판', k: MIX6, m: ALLM, r: 9, t: 11, gim: 'review' },
  { n: '섞기판', k: MIX6, m: ALLM, r: 9, t: 10, gim: 'double' },
  { n: '번개판', k: ['mean', 'listenKo', 'sentKo', 'tf'], m: ['trueFalse', 'whack', 'listenTap'], r: 10, t: 5, gim: 'speed' },
  { n: '블랙홀 함장', k: MIX6, m: ALLM, r: 10, t: 9, gim: 'boss' }
];
[B4[0], B4[1]] = [B4[1], B4[0]];
[B6[0], B6[3]] = [B6[3], B6[0]];
B4.forEach(b => { b.r += 1; });
[[B4, .6], [B6, .5]].forEach(x => x[0].forEach(b => { b.r = Math.max(4, Math.round(b.r * x[1])); }));
const BOARDS = { 4: B4, 6: B6 };
const ENDLESS = g => ({ n: '끝없는 여행', k: g === 4 ? MIX4 : MIX6, m: ALLM, r: 8, t: g === 4 ? 10 : 8, gim: 'review', endless: 1 });
const chOf = b => b <= 5 ? 0 : b <= 10 ? 1 : b <= 15 ? 2 : 3;
const MIXW = { '': { Q: .38, M: .17, C: .13, T: .1, $: .08, G: .05 }, bonus: { Q: .3, M: .27, C: .25, T: 0, $: .08, G: .1 }, mini: { Q: .2, M: .42, C: .1, T: .08, $: .08, G: .05 }, speed: { Q: .5, M: .15, C: .1, T: .1, $: .05, G: .05 }, boss: { Q: .42, M: .15, C: .1, T: .13, $: .07, G: .05 }, live: { Q: .38, M: .07, C: .16, T: .12, $: .07, G: .08 } };
const TILE_COL = { S: '#46c26a', Q: '#4a8cff', M: '#a66bff', C: '#ff6fa8', T: '#ff6a5a', $: '#ffa629', G: '#ffc81f', J: '#25b8a8' };
const TILE_GLYPH = { S: 'GO', Q: '?', M: '▶', C: '!', T: '⚠', $: '$', G: '★', J: '➜' };

/* ================= 기록 ================= */
const sel = store.get('sel', { g: 4, u: 1 });
const prog = { 4: store.get('prog4', {}), 6: store.get('prog6', {}) };
const saveProg = g => store.set('prog' + g, prog[g]);
function up(g, u) { const o = prog[g][u] || (prog[g][u] = { st: [], mast: {}, end: 0 }); while (o.st.length < NB) o.st.push(0); if (!o.mast) o.mast = {}; return o; }
const cleared = (g, u) => up(g, u).st.filter(x => x > 0).length;
const starSum = (g, u) => up(g, u).st.reduce((a, b) => a + b, 0);
const mastN = (g, u) => Object.keys(up(g, u).mast).length;
const unitTotal = (g, u) => units(g)[u - 1].words.length + units(g)[u - 1].sentences.length;
let coins = store.get('coins', 0); const addCoins = n => { coins = Math.max(0, coins + n); store.set('coins', coins); };
let own = store.get('own', { skins: ['bear', 'robo'], hats: ['none'] });
let dress = { 4: store.get('dress4', { skin: 'bear', hat: 'none' }), 6: store.get('dress6', { skin: 'robo', hat: 'none' }) };
let bag = store.get('bag', 0);
let humans = store.get('humans', 1);
const BAGCOST = [20, 45, 90];
function bagItems() { const o = { dice2: 0, shield: 0, swap: 0 }; if (bag >= 1) o.shield = 1; if (bag >= 2) o.dice2 = 1; if (bag >= 3) { o.swap = 1; o.shield = 2; } return o; }
const maxItem = () => 2 + (bag >= 3 ? 1 : 0);

/* ================= 화면 ================= */
let cur = 'title', backTo = 'title';
function show(id) { cur = id; DT.$$('.screen').forEach(s => s.classList.toggle('show', s.id === id)); document.body.classList.toggle('g4', sel.g === 4); document.body.classList.toggle('g6', sel.g === 6); DT.grade = sel.g; }
const SPK = DT.SPK;
const sndIcon = on => on ? '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15 8a5 5 0 010 8M17.5 5.5a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' : '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function refreshSnd() { DT.$$('.sndBtn').forEach(b => b.innerHTML = sndIcon(DT.snd)); }
function toggleSnd() { DT.setSnd(!DT.snd); if (!DT.snd) DT.stopSay(); refreshSnd(); }

const WORLD = { 4: { name: '숲속 마을 여행', sub: '친구들과 도토리 숲을 지나요' }, 6: { name: '별빛 우주 여행', sub: '우주 정거장에서 출발해요' } };
function renderTitle() {
  show('title'); const g = sel.g;
  $('#coinsT').textContent = coins;
  DT.$$('#gBtns .gcard').forEach(b => b.classList.toggle('on', +b.dataset.g === g));
  const grid = $('#unitGrid'); grid.innerHTML = '';
  units(g).forEach((U, i) => { const u = i + 1, n = cleared(g, u); const b = DT.btn('uc' + (n >= NB ? ' full' : '') + (sel.u === u ? ' last' : ''), '<span class="no">' + u + '</span><b>' + U.title + '</b><small>' + U.titleKo + '</small><span class="pin"><i style="width:' + Math.round(n / NB * 100) + '%"></i></span>', () => { DT.sfx.tap(); openStages(u); }); grid.appendChild(b); });
}
function openStages(u) {
  sel.u = u; store.set('sel', sel); show('stages'); const g = sel.g; const U = units(g)[u - 1], P = up(g, u);
  try { CL.open({ grade: g, unit: u, done: cleared(g, u), starSum: starSum(g, u), learned: mastN(g, u), total: unitTotal(g, u) }); } catch (e) {}
  $('#stTitle').innerHTML = U.title + '<small>' + U.titleKo + '</small>'; $('#stCoins').textContent = coins;
  const mr = $('#modeRow'); mr.innerHTML = '';
  [['혼자', 1], ['둘이', 2], ['셋이', 3], ['넷이', 4]].forEach(m => { const b = DT.btn('mb' + (humans === m[1] ? ' on' : ''), m[0], () => { humans = m[1]; store.set('humans', humans); DT.sfx.tap(); openStages(u); }); mr.appendChild(b); });
  const ch = $('#chapters'); ch.innerHTML = ''; const CH = DT.CHAPTERS[g];
  let nextOpen = false;
  for (let c = 0; c < 4; c++) {
    const sec = el('div', 'chap c' + c); sec.appendChild(el('div', 'chh', '<b>' + (c + 1) + '</b> ' + CH[c].n)); const row = el('div', 'nodes');
    const lo = c === 0 ? 1 : c === 1 ? 6 : c === 2 ? 11 : 16, hi = c === 0 ? 5 : c === 1 ? 10 : c === 2 ? 15 : 18;
    for (let b = lo; b <= hi; b++) {
      const open = b === 1 || P.st[b - 2] > 0, s = P.st[b - 1], cfg = BOARDS[g][b - 1];
      const nd = DT.btn('node' + (open ? '' : ' lock') + (b === NB ? ' boss' : '') + (cfg.gim === 'bonus' ? ' bonus' : '') + (open && s === 0 ? ' next' : ''),
        '<span class="nn">' + b + '</span><span class="nm">' + cfg.n + '</span><span class="ss">' + [1, 2, 3].map(i => '<i class="' + (s >= i ? 'on' : '') + '"></i>').join('') + '</span>', () => { if (!open) { DT.sfx.bad(); return; } DT.sfx.tap(); startBoard(g, u, b); });
      row.appendChild(nd);
    }
    sec.appendChild(row); ch.appendChild(sec);
  }
  const sec = el('div', 'chap cE'); const lockE = !(P.st[NB - 1] > 0);
  sec.appendChild(el('div', 'chh', '<b>★</b> 다 깬 뒤에도'));
  const nd = DT.btn('node wide' + (lockE ? ' lock' : ' next'), '<span class="nn">∞</span><span class="nm">끝없는 여행</span><span class="ss2">' + (lockE ? '보스를 이기면 열려요' : '최고 ★ ' + (P.end || 0)) + '</span>', () => { if (lockE) { DT.sfx.bad(); return; } DT.sfx.tap(); startBoard(g, u, 19); });
  const row = el('div', 'nodes'); row.appendChild(nd); sec.appendChild(row); ch.appendChild(sec);
  const sc = $('#stage-scroll'); if (sc) sc.scrollTop = 0;
}

/* ---- 내 말·가방 ---- */
function renderMy() {
  show('my'); const g = sel.g; $('#myCoins').textContent = coins;
  const d = dress[g], sk = DT.skinById(g, d.skin), pv = $('#myPreview'); pv.innerHTML = ''; pv.appendChild(DT.pieceCanvas(sk, d.hat, 150)); pv.appendChild(el('div', 'pvn', sk.name));
  const sl = $('#skinList'); sl.innerHTML = '';
  DT.SKINS[g].forEach(s => { const has = own.skins.includes(s.id); const b = DT.btn('mi' + (d.skin === s.id ? ' on' : '') + (has ? '' : ' lock'), '', () => {
    if (has) { dress[g].skin = s.id; store.set('dress' + g, dress[g]); DT.sfx.tap(); renderMy(); }
    else if (coins >= s.cost) { addCoins(-s.cost); own.skins.push(s.id); store.set('own', own); dress[g].skin = s.id; store.set('dress' + g, dress[g]); DT.sfx.good(); renderMy(); } else DT.sfx.bad(); });
    b.appendChild(DT.pieceCanvas(s, 'none', 64)); b.appendChild(el('span', 'mn', s.name)); if (!has) b.appendChild(el('span', 'cost', '● ' + s.cost)); sl.appendChild(b); });
  const hl = $('#hatList'); hl.innerHTML = '';
  DT.HATS.forEach(h => { const has = own.hats.includes(h.id); const b = DT.btn('mi' + (d.hat === h.id ? ' on' : '') + (has ? '' : ' lock'), '', () => {
    if (has) { dress[g].hat = h.id; store.set('dress' + g, dress[g]); DT.sfx.tap(); renderMy(); }
    else if (coins >= h.cost) { addCoins(-h.cost); own.hats.push(h.id); store.set('own', own); dress[g].hat = h.id; store.set('dress' + g, dress[g]); DT.sfx.good(); renderMy(); } else DT.sfx.bad(); });
    b.appendChild(DT.pieceCanvas(sk, h.id, 64)); b.appendChild(el('span', 'mn', h.name)); if (!has) b.appendChild(el('span', 'cost', '● ' + h.cost)); hl.appendChild(b); });
  const br = $('#bagRow'); br.innerHTML = '';
  const lv = ['빈 가방', '방패 1', '방패 1 · 두 배 주사위 1', '방패 2 · 두 배 주사위 1 · 자리 바꾸기 1'];
  br.appendChild(el('div', 'bagnow', '가방 ' + bag + '단계<small>' + lv[bag] + ' 들고 시작</small>'));
  if (bag < 3) br.appendChild(DT.btn('big bagup' + (coins < BAGCOST[bag] ? ' dim' : ''), '가방 키우기 <b>● ' + BAGCOST[bag] + '</b>', () => { if (coins >= BAGCOST[bag]) { addCoins(-BAGCOST[bag]); bag++; store.set('bag', bag); DT.sfx.good(); renderMy(); } else DT.sfx.bad(); }));
  else br.appendChild(el('div', 'bagmax', '가방이 가득 컸어요!'));
}

/* ---- 여행 스티커 도감 ---- */
function renderColl() {
  show('coll'); const g = sel.g; const body = $('#cBody'); body.innerHTML = ''; let tot = 0, got = 0;
  units(g).forEach((U, i) => { const u = i + 1, P = up(g, u); const row = el('div', 'crowU'); row.appendChild(el('div', 'cu', '<b>' + u + '</b> ' + U.title));
    const st = el('div', 'stks'); for (let b = 1; b <= NB; b++) { const s = P.st[b - 1]; tot++; if (s > 0) got++; const d = el('div', 'stkw' + (s > 0 ? '' : ' empty'), s > 0 ? DT.stickerSVG(g, b, s >= 3) : '<span>' + b + '</span>'); st.appendChild(d); }
    row.appendChild(st); body.appendChild(row); });
  $('#cCount').textContent = got + ' / ' + tot;
}

/* ================= 판 만들기 ================= */
let B = null, rollRes = null, armed = false;
const WATCH = DT.q.has('watch'); // 선생님 화면 안에서 모두의 말판을 보여 줄 때
const stage = () => $('#stage');
function mkPlayers(g, b, cfg) {
  const H = humans, sk = DT.SKINS[g], mine = DT.skinById(g, dress[g].skin);
  const others = shuffle(sk.filter(s => s !== mine)); const list = [];
  const ncpu = H === 1 ? (g === 4 ? 2 : 3) : 0;
  for (let i = 0; i < H; i++) list.push({ human: true, skin: i === 0 ? mine : others.shift(), hat: i === 0 ? dress[g].hat : 'none', name: H === 1 ? '나' : (i + 1) + 'P' });
  const base = (g === 4 ? .56 + .011 * b : .58 + .012 * b) + (cfg.gim === 'boss' ? .06 : 0) - (cfg.gim === 'speed' ? .04 : 0);
  for (let i = 0; i < ncpu; i++) { const s = others.shift(); list.push({ human: false, skin: s, hat: ['none', 'ribbon', 'glasses', 'crown', 'star'][rnd(5)], name: s.name, skill: Math.min(.9, base + (i - (ncpu - 1) / 2) * .07) }); }
  const inv = bagItems();
  list.forEach((p, i) => { p.id = i; p.score = 0; p.pos = 0; p.dist = 0; p.items = p.human ? Object.assign({}, inv) : { dice2: 0, shield: 0, swap: 0 }; p.x = 0; p.y = 0; p.z = 0; });
  return list;
}
function genTiles(N, cfg, g) {
  const w = MIXW[cfg.gim] || MIXW['']; let best = null;
  for (let tries = 0; tries < 60; tries++) {
    const t = ['S']; const rest = []; const n = N - 1;
    ['M', 'C', 'T', '$', 'G'].forEach(k => { const c = Math.round(w[k] * n); for (let i = 0; i < c; i++) rest.push(k); });
    while (rest.length < n) rest.push('Q'); const r = shuffle(rest); r.forEach(x => t.push(x));
    let ok = true; for (let i = 1; i < N; i++) { const a = t[i], b = t[(i + 1) % N]; if (a === b && a !== 'Q' && a !== 'M') ok = false; if (a === '$' && (t[i - 1] === '$')) ok = false; }
    if (ok) { best = t; break; } best = t;
  }
  const t = best; const nJ = g === 4 ? 1 : 2, jump = g === 4 ? 6 : 8; B.jumps = {};
  const cands = shuffle(Array.from({ length: N - jump - 3 }, (_, i) => i + 2)); const used = [];
  for (const i of cands) { if (Object.keys(B.jumps).length >= nJ) break; const d = i + jump; if (d >= N || used.some(x => Math.abs(x - i) < jump + 2)) continue; if (t[i] === 'S') continue; t[i] = 'J'; B.jumps[i] = d; used.push(i); }
  return t;
}
async function startBoard(g, u, b) {
  DT.abort(); DT.closePanel(); rollRes = null; canRoll = false; armed = false; sel.g = g; sel.u = u; store.set('sel', sel); DT.grade = g;
  const cfg = b === 19 ? ENDLESS(g) : BOARDS[g][b - 1];
  const N = g === 4 ? 18 : 24;
  B = { g, u, b, cfg, N, R: cfg.r, round: 0, used: {}, missed: [], learned: [], redo: 0, newMast: 0, over: false, seed: (u * 31 + b * 7 + rnd(1000)), reveal: {}, qTurn: 0, minis: [], t0: DT.gameTime, q0: DT.qn || 0 };
  B.players = mkPlayers(g, b, cfg); B.tiles = genTiles(N, cfg, g); B.hero = B.players[0];
  B.bossBlink = 0;
  show('play'); $('#resultBox').classList.remove('show'); $('#pauseBox').classList.remove('show'); $('#hudBoard').innerHTML = '<b>' + cfg.n + '</b>';
  buildChips(); layoutBoard(); updateBar(null); refreshChips(); $('#rollBtn').innerHTML = '<span class="rd">' + dieSVG(1) + '</span><b>굴리기</b>';
  try { CL.begin(); } catch (e) {}
  if (!(DT.AUTO)) DT.unlockAudio();
  const run = DT.RUN;
  try { await runBoard(); } catch (e) { if (!(e && e.abort)) { if (DT.AUTO) document.title = 'ERR ' + (e && e.message); DT.errs.push(String(e && e.stack)); throw e; } }
}

/* ================= 칠판(그리기) ================= */
const cv = $('#cv'), ctx = cv.getContext('2d'); let bg = null, W = 0, H = 0, CX = 0, CY = 0, tilePos = [], TR = 20, dpr = 1;
function roundRectPts(cx, cy, rx, ry, rc) {
  const pts = []; const arc = (x, y, a0, a1) => { for (let i = 0; i <= 12; i++) { const a = a0 + (a1 - a0) * i / 12; pts.push([x + rc * Math.cos(a), y + rc * Math.sin(a)]); } };
  pts.push([cx, cy + ry]); pts.push([cx - rx + rc, cy + ry]); arc(cx - rx + rc, cy + ry - rc, Math.PI / 2, Math.PI); pts.push([cx - rx, cy - ry + rc]); arc(cx - rx + rc, cy - ry + rc, Math.PI, Math.PI * 1.5);
  pts.push([cx + rx - rc, cy - ry]); arc(cx + rx - rc, cy - ry + rc, Math.PI * 1.5, Math.PI * 2); pts.push([cx + rx, cy + ry - rc]); arc(cx + rx - rc, cy + ry - rc, 0, Math.PI / 2); pts.push([cx, cy + ry]); return pts;
}
function layoutBoard() {
  if (!B) return; const st = stage(); W = st.clientWidth; H = st.clientHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const N = B.N, m = Math.min(W, H) * .1 + 10, pad = WATCH ? [W * .035, H * .12, W * .245, H * .05] : [0, 0, 0, 0], cx = CX = (pad[0] + W - pad[2]) / 2, cy = CY = (pad[1] + H - pad[3]) / 2, rx = Math.max(60, (W - pad[0] - pad[2]) / 2 - m * (WATCH ? .6 : 1)), ry = Math.max(60, (H - pad[1] - pad[3]) / 2 - m * (WATCH ? .6 : 1));
  let pts; if (B.g === 4) pts = roundRectPts(cx, cy, rx, ry, Math.min(rx, ry) * .5); else { pts = []; for (let i = 0; i <= 160; i++) { const a = Math.PI / 2 + i / 160 * Math.PI * 2; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } }
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const L = cum[cum.length - 1];
  tilePos = []; for (let k = 0; k < N; k++) { const s = L * k / N; let j = 1; while (j < cum.length - 1 && cum[j] < s) j++; const f = (s - cum[j - 1]) / ((cum[j] - cum[j - 1]) || 1); tilePos.push([pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * f, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * f]); }
  TR = Math.max(15, Math.min(L / N * .42, Math.min(W, H) * .075, WATCH ? 62 : 34));
  bg = document.createElement('canvas'); bg.width = W * dpr; bg.height = H * dpr; const bc = bg.getContext('2d'); bc.setTransform(dpr, 0, 0, dpr, 0, 0); DT.drawBG(bc, W, H, B.g, chOf(B.b === 19 ? 4 : B.b), B.seed);
  B.pts = pts; B.players.forEach(p => { if (!p.moving) { p.x = tilePos[p.pos][0]; p.y = tilePos[p.pos][1]; } });
  B.amb = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), ph: Math.random() * 6.28, sp: .3 + Math.random() * .7, r: 1.5 + Math.random() * 3 }));
}
window.addEventListener('resize', () => { if (cur === 'play') layoutBoard(); });
let fx = [], rings = [];
function drawAmb(c, t) {
  if (!B.amb) return; const ch = chOf(B.b === 19 ? 4 : B.b), g = B.g;
  c.save(); B.amb.forEach((a, i) => { const x = a.x * W, y = a.y * H;
    if (g === 4 && ch === 0) { // 반딧불·낙엽
      if (i < 12) { const fx_ = x + Math.sin(t * a.sp + a.ph) * 22, fy_ = y + Math.cos(t * a.sp * .8 + a.ph) * 16, al = .35 + .5 * Math.sin(t * 2 * a.sp + a.ph) ** 2; c.globalAlpha = al; c.fillStyle = '#fff6a0'; c.beginPath(); c.arc(fx_, fy_, a.r + 1, 0, 7); c.fill(); c.globalAlpha = al * .35; c.beginPath(); c.arc(fx_, fy_, a.r * 3.2, 0, 7); c.fill(); }
      else { const ly = (a.y + t * .02 * a.sp) % 1 * H, lx = x + Math.sin(t * a.sp + a.ph) * 26; c.globalAlpha = .75; c.fillStyle = i % 2 ? '#e8a23a' : '#d8683a'; c.save(); c.translate(lx, ly); c.rotate(t * a.sp + a.ph); c.beginPath(); c.ellipse(0, 0, 6, 3, 0, 0, 7); c.fill(); c.restore(); } }
    else if (g === 4 && ch === 1) { const by = H - ((a.y + t * .03 * a.sp) % 1) * H; c.globalAlpha = .55; c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.beginPath(); c.arc(x + Math.sin(t * a.sp * 2 + a.ph) * 8, by, a.r + 2, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.25)'; c.fill(); }
    else if (g === 4 && ch === 2) { if (i < 6) { const cx_ = ((a.x + t * .008 * a.sp) % 1.3 - .15) * W, cy_ = (.08 + a.y * .84) * H; c.globalAlpha = .5; c.fillStyle = '#fff'; [[0, 0, 26], [24, 5, 20], [-24, 5, 20], [8, -10, 18]].forEach(o => { c.beginPath(); c.arc(cx_ + o[0], cy_ + o[1], o[2], 0, 7); c.fill(); }); } else { c.globalAlpha = .4 + .6 * Math.sin(t * 3 * a.sp + a.ph) ** 2; DT.star(c, x, y, a.r + 2, '#fff4b0'); } }
    else if (g === 4) { c.globalAlpha = .3 + .7 * Math.sin(t * 1.6 * a.sp + a.ph) ** 2; c.fillStyle = i % 3 ? '#fffbd0' : '#bfe0ff'; c.beginPath(); c.arc(x, y * .9, a.r, 0, 7); c.fill(); if (i === 0) { const f = (t * .25) % 4; if (f < 1) { c.globalAlpha = 1 - f; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(W * (1 - f * .8), H * (.05 + f * .3)); c.lineTo(W * (1 - f * .8) + 50, H * (.05 + f * .3) - 22); c.stroke(); } } }
    else if (ch === 0) { c.globalAlpha = .25 + .75 * Math.sin(t * 2 * a.sp + a.ph) ** 2; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, a.r * .6, 0, 7); c.fill(); }
    else if (ch === 1) { const dx = ((a.x + t * .02 * a.sp) % 1) * W; c.globalAlpha = .5; c.fillStyle = '#ffb08a'; c.beginPath(); c.arc(dx, y + Math.sin(t + a.ph) * 6, a.r * .7, 0, 7); c.fill(); }
    else if (ch === 2) { c.globalAlpha = .3 + .5 * Math.sin(t * 1.5 * a.sp + a.ph) ** 2; c.fillStyle = i % 2 ? '#ff9aef' : '#9ab0ff'; c.beginPath(); c.arc(x + Math.sin(t * .6 * a.sp + a.ph) * 18, y + Math.cos(t * .5 * a.sp + a.ph) * 18, a.r + 1, 0, 7); c.fill(); }
    else { const ang = a.ph + t * .25 * a.sp, rad = (1 - ((t * .05 * a.sp + a.x) % 1)) * Math.min(W, H) * .55; c.globalAlpha = .7; c.fillStyle = i % 2 ? '#c8a0ff' : '#fff'; c.beginPath(); c.arc(W / 2 + Math.cos(ang) * rad * 1.1, H / 2 + Math.sin(ang) * rad, a.r * .7, 0, 7); c.fill(); }
  });
  const gm = B.cfg.gim;
  if (gm === 'bonus') B.amb.forEach((a, i) => { const y = ((a.y + t * .06 * a.sp) % 1) * H; c.globalAlpha = .5 + .5 * Math.sin(t * 5 * a.sp + a.ph) ** 2; DT.star(c, a.x * W, y, 3 + a.r * 1.4, i % 2 ? '#ffd34a' : '#fff3b0'); });
  else if (gm === 'fog') B.amb.slice(0, 8).forEach(a => { const fx_ = ((a.x + t * .015 * a.sp) % 1.4 - .2) * W; c.globalAlpha = .22; c.fillStyle = '#e8ecf6'; c.beginPath(); c.ellipse(fx_, a.y * H, 90, 34, 0, 0, 7); c.fill(); });
  else if (gm === 'speed') B.amb.slice(0, 10).forEach(a => { const sx = ((a.x - t * .5 * a.sp) % 1 + 1) % 1 * W; c.globalAlpha = .35; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx, a.y * H); c.lineTo(sx + 38, a.y * H); c.stroke(); });
  c.restore();
}
function drawHub(c, t) { // 말판 한가운데: 세계 그림과 여행 진행(라운드) 점
  const cx = CX, cy = CY, m = Math.min(W, H), hr = m * .12, g = B.g, ch = chOf(B.b === 19 ? 4 : B.b), bob = Math.sin(t * 1.6) * hr * .06;
  c.save(); c.translate(cx, cy + bob); c.globalAlpha = .9;
  if (g === 4) { const cols = [['#c98a46', '#7a4e24'], ['#58b86a', '#2f7a44'], ['#ffd0e0', '#e08aa8'], ['#fff6c8', '#d8c070']][ch]; c.beginPath(); c.ellipse(0, hr * .15, hr * .72, hr * .85, 0, 0, 7); c.fillStyle = cols[0]; c.fill(); c.strokeStyle = 'rgba(40,30,20,.5)'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.arc(0, -hr * .35, hr * .82, Math.PI, 0); c.fillStyle = cols[1]; c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -hr * 1.15); c.lineTo(hr * .12, -hr * 1.5); c.strokeStyle = '#5a3a1a'; c.lineWidth = 5; c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-hr * .3, hr * .05, hr * .12, hr * .32, .3, 0, 7); c.fill(); }
  else { const cols = ['#8c9ac4', '#e0905a', '#c27bff', '#6a5cff'][ch]; c.rotate(-.35); c.beginPath(); c.arc(0, 0, hr * .72, 0, 7); c.fillStyle = cols; c.fill(); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.arc(-hr * .22, -hr * .22, hr * .3, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = hr * .13; c.beginPath(); c.ellipse(0, 0, hr * 1.3, hr * .32, 0, 0, 7); c.stroke(); const mp = t * 1.2; c.fillStyle = '#9ff0ff'; c.beginPath(); c.arc(Math.cos(mp) * hr * 1.3, Math.sin(mp) * hr * .32, hr * .09, 0, 7); c.fill(); }
  c.restore(); c.save(); c.translate(cx, cy); const R = B.R, rr = hr * 1.75;
  for (let i = 0; i < R; i++) { const a = -Math.PI / 2 + i / R * Math.PI * 2, done = i < B.round - 1, now = i === B.round - 1 && !B.over, ps = now ? 1 + .25 * Math.sin(t * 6) : 1; c.beginPath(); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, (done || B.over ? 6 : now ? 7 : 4.5) * ps, 0, 7); c.fillStyle = done || B.over ? '#ffd34a' : now ? '#fff' : 'rgba(0,0,0,.28)'; c.fill(); c.strokeStyle = now ? '#ff9a2a' : 'rgba(255,255,255,.85)'; c.lineWidth = now ? 3 : 2; c.stroke(); }
  c.restore();
}
function draw(t) {
  requestAnimationFrame(draw); if (cur !== 'play' || !B || !bg) return; const c = ctx, T = DT.CHAPTERS[B.g][chOf(B.b === 19 ? 4 : B.b)];
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.drawImage(bg, 0, 0, W, H);
  const tt = t / 1000; drawAmb(c, tt);
  // 길
  c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = TR * 2.1; c.beginPath(); tilePos.forEach((p, i) => i ? c.lineTo(p[0], p[1] + 3) : c.moveTo(p[0], p[1] + 3)); c.closePath(); c.stroke();
  c.strokeStyle = T.ground; c.lineWidth = TR * 1.9; c.beginPath(); tilePos.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.stroke();
  // 지름길
  Object.keys(B.jumps).forEach(i => { const a = tilePos[+i], z = tilePos[B.jumps[i]]; c.setLineDash([8, 8]); c.strokeStyle = 'rgba(37,184,168,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + z[0]) / 2 + (CX - (a[0] + z[0]) / 2) * .25, (a[1] + z[1]) / 2 + (CY - (a[1] + z[1]) / 2) * .25, z[0], z[1]); c.stroke(); c.setLineDash([]); });
  if (B.cfg.gim !== 'boss') drawHub(c, tt);
  if (B.cfg.gim === 'boss') DT.drawBoss(c, CX, CY - Math.min(W, H) * .02, Math.min(W, H) * .17, B.g, DT.gameTime, B.bossBlink);
  // 칸
  const fog = B.cfg.gim === 'fog';
  B.tiles.forEach((k, i) => { const [x, y] = tilePos[i]; const hid = fog && !B.reveal[i] && k !== 'S'; const col = hid ? '#8d96ad' : TILE_COL[k];
    const pu = k === 'Q' || k === 'S' ? 1 : 1 + .05 * Math.sin(tt * 3 + i); c.save(); c.translate(x, y); c.scale(pu, pu); c.translate(-x, -y);
    c.beginPath(); c.arc(x, y + 3, TR, 0, 7); c.fillStyle = 'rgba(0,0,0,.25)'; c.fill(); c.beginPath(); c.arc(x, y, TR, 0, 7); c.fillStyle = T.tile; c.fill(); c.beginPath(); c.arc(x, y, TR * .82, 0, 7); c.fillStyle = col; c.fill();
    c.fillStyle = '#fff'; c.font = '900 ' + Math.round(TR * (k === 'S' ? .72 : 1.0)) + 'px "Malgun Gothic",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = Math.max(4, TR * .16); c.strokeStyle = 'rgba(24,18,66,.55)'; c.strokeText(hid ? '?' : TILE_GLYPH[k], x, y + 1); c.fillText(hid ? '?' : TILE_GLYPH[k], x, y + 1); c.restore();
    if (!hid && B.cfg.gim === 'double' && k === 'Q') { c.strokeStyle = '#ffd34a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, TR * .95, 0, 7); c.stroke(); } });
  const ap = B.active; if (ap && !B.over) { const gi = ap.moving ? -1 : ap.pos; if (gi >= 0) { const [gx, gy] = tilePos[gi], gp = .5 + .5 * Math.sin(tt * 5); c.beginPath(); c.arc(gx, gy, TR * (1.15 + .2 * gp), 0, 7); c.strokeStyle = 'rgba(255,255,255,' + (.55 + .35 * gp) + ')'; c.lineWidth = 3.5; c.stroke(); } }
  rings = rings.filter(f => f.t < 1); rings.forEach(f => { f.t += .035; c.beginPath(); c.arc(f.x, f.y, TR * (.9 + f.t * 1.6), 0, 7); c.strokeStyle = f.col; c.globalAlpha = (1 - f.t) * .9; c.lineWidth = 5 * (1 - f.t) + 1; c.stroke(); c.globalAlpha = 1; });
  if (B.live) drawPeers(c, t);
  // 말
  const byPos = {}; B.players.forEach(p => { (byPos[p.pos] = byPos[p.pos] || []).push(p); });
  const order = B.players.slice().sort((a, b) => a.y - b.y);
  order.forEach(p => { let ox = 0, oy = 0; if (!p.moving) { const g = byPos[p.pos]; if (g.length > 1) { const k = g.indexOf(p), a = k / g.length * Math.PI * 2 + .6; ox = Math.cos(a) * TR * .55; oy = Math.sin(a) * TR * .3; } }
    const r = TR * .95; if (p === B.active && !B.over) { c.beginPath(); c.arc(p.x + ox, p.y + oy + r * .7, r * 1.05, 0, 7); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]); }
    DT.drawPiece(c, p.x + ox, p.y + oy - r * .35, r, p.skin, p.hat, p.z || 0); });
  fx = fx.filter(f => f.t < 1); fx.forEach(f => { f.t += .03; c.globalAlpha = 1 - f.t; DT.star(c, f.x + f.vx * f.t * 60, f.y + f.vy * f.t * 60 + 40 * f.t * f.t, 6 + 4 * (1 - f.t), f.col); c.globalAlpha = 1; });
}
function dust(p) { for (let i = 0; i < 7; i++) fx.push({ x: p.x, y: p.y + TR * .1, vx: (i - 3) * .6, vy: -.2 - Math.random() * .4, t: .35, col: '#fff3d0' }); }
function sparkle(p, n) { for (let i = 0; i < (n || 6); i++) fx.push({ x: p.x, y: p.y - TR, vx: (Math.random() - .5) * 2, vy: -1 - Math.random() * 1.5, t: 0, col: ['#ffd34a', '#ff8ac0', '#7ad0ff'][i % 3] }); }

/* ================= HUD ================= */
function buildChips() { const bx = $('#chips'); bx.innerHTML = ''; B.players.forEach(p => { const c = el('div', 'chip'); c.appendChild(DT.pieceCanvas(p.skin, p.hat, 34)); c.appendChild(el('span', 'cn', p.name)); c.appendChild(el('b', 'cs', '★0')); p.chip = c; bx.appendChild(c); }); }
function refreshChips() { { const h = B.players.find(x => x.human); DT.curStreak = h ? (h.streak || 0) : 0; } B.players.forEach(p => { p.chip.querySelector('.cs').innerHTML = '★' + p.score + ((p.streak || 0) >= 2 ? ' <small class="stk">🔥' + p.streak + '</small>' : ''); p.chip.classList.toggle('act', p === B.active); }); $('#hudRound').textContent = Math.min(B.round, B.R) + ' / ' + B.R; }
DT.onScore = () => { refreshChips(); if (B && B.live) LIVE.score(B.hero.score); };
function floatTxt(p, text, cls) { const f = el('div', 'flt ' + (cls || ''), text); f.style.left = p.x + 'px'; f.style.top = (p.y - TR * 1.6) + 'px'; stage().appendChild(f); setTimeout(() => f.remove(), 1100); }
let toastT = null;
function toast(text, ms) { const t = $('#toast'); t.textContent = text; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms || 1200); }
function gain(p, n, cls) { const before = p.score; p.score = Math.max(0, p.score + n); const d = p.score - before; if (d && B.live) LIVE.score(p.score); if (d !== 0 || n !== 0) { floatTxt(p, (n > 0 ? '+' : '') + n + '★', n > 0 ? 'up' : 'dn'); if (n > 0) { sparkle(p, 6); if (p.human) DT.sfx.coin(); } } refreshChips(); }
const PIPS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.27, .27], [.5, .5], [.73, .73]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.27, .22], [.27, .5], [.27, .78], [.73, .22], [.73, .5], [.73, .78]] };
const dieSVG = n => '<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" rx="20" fill="#fff" stroke="#2d3a66" stroke-width="5"/>' + PIPS[n].map(p => '<circle cx="' + p[0] * 100 + '" cy="' + p[1] * 100 + '" r="8.5" fill="#2d3a66"/>').join('') + '</svg>';
function showDice(a, cls, sum) { const d = $('#dice'); d.innerHTML = a.map(n => '<span class="die ' + (cls || '') + '">' + dieSVG(n) + '</span>').join('') + (sum ? '<b class="dsum">' + sum + '</b>' : ''); d.classList.add('show'); }
function hideDice() { $('#dice').classList.remove('show'); }
const ITEMKEYS = ['dice2', 'shield', 'swap'];
function updateBar(p) {
  const bar = $('#items'); bar.innerHTML = ''; const owner = p && p.human ? p : B && B.hero; if (!B) return;
  ITEMKEYS.filter(k => !B.live || k !== 'swap').forEach(k => { const it = DT.ITEMS[k]; const b = DT.btn('item' + (armed && k === 'dice2' ? ' armed' : '') + (owner.items[k] ? '' : ' empty'), '<span class="ic">' + it.svg + '</span><b>' + owner.items[k] + '</b>', () => useItem(owner, k)); b.title = it.name; b.dataset.k = k; bar.appendChild(b); });
}
let canRoll = false;
function setRoll(on, p) { canRoll = on; const r = $('#rollBtn'); r.classList.toggle('ready', on); r.disabled = !on; if (on) { r.innerHTML = '<span class="rd">' + dieSVG(1 + rnd(6)) + '</span><b>' + (p && B.players.filter(x => x.human).length > 1 ? p.name + ' 굴리기' : '굴리기') + '</b>'; } }
function useItem(p, k) {
  if (!canRoll || !p.items[k]) { return; } DT.sfx.tap();
  if (k === 'shield') { toast('방패는 함정에서 저절로 써요', 1200); return; }
  if (k === 'dice2') { armed = !armed; updateBar(p); return; }
  if (k === 'swap') { const lead = B.players.filter(o => o !== p && o.dist > p.dist).sort((a, b) => b.dist - a.dist)[0]; if (!lead) { toast('앞선 친구가 없어요', 1200); return; } p.items.swap--; doSwap(p, lead); updateBar(p); }
}
async function doSwap(p, o) { toast(p.name + ' ↔ ' + o.name, 1000); DT.sfx.card(); const a = [p.pos, p.dist], b = [o.pos, o.dist]; p.pos = b[0]; p.dist = b[1]; o.pos = a[0]; o.dist = a[1]; sparkle(p, 8); sparkle(o, 8); const px = p.x, py = p.y, ox = o.x, oy = o.y; const [tx, ty] = tilePos[p.pos], [sx, sy] = tilePos[o.pos]; p.moving = o.moving = true;
  await DT.anim(450, t => { p.x = px + (tx - px) * t; p.y = py + (ty - py) * t; o.x = ox + (sx - ox) * t; o.y = oy + (sy - oy) * t; }); p.moving = o.moving = false; }

/* ================= 판 진행 ================= */
async function runBoard() {
  toast(B.cfg.n + (B.cfg.gim === 'bonus' ? ' · 잃는 것 없어요!' : B.cfg.gim === 'double' ? ' · 별 두 배!' : B.cfg.gim === 'fog' ? ' · 안개 속 칸' : B.cfg.gim === 'speed' ? ' · 빨리 빨리!' : B.cfg.gim === 'boss' ? ' · 보스가 나타났어요' : ''), 1500); await DT.sleep(600);
  for (let r = 1; r <= B.R; r++) {
    B.round = r; refreshChips();
    if (B.cfg.gim === 'boss' && (r === 3 || r === 6)) await bossStrike();
    for (const p of B.players) { await turn(p); if (gone()) return endBoard(); }
  }
  await endBoard();
}
async function turn(p) {
  B.active = p; refreshChips(); let again = 0;
  if (B.players.filter(x => x.human).length > 1) await passDevice(p);
  for (let k = 0; k < 2; k++) {
    B.extra = false; const steps = await rollFor(p, k === 0); await moveBy(p, steps); await landing(p);
    if (!B.extra || again++ >= 1) break;
  }
  B.active = null;
}
function passDevice(p) { return new Promise(res => { const c = DT.openPanel('pass'); c.appendChild(DT.el('div', 'tag', p.name + ' 차례')); c.appendChild(DT.btn('big go', '준비!', () => { DT.closePanel(); res(); })); if (DT.AUTO) setTimeout(() => { DT.closePanel(); res(); }, 100); }); }
function betPick(p) { // 굴리기 전 선택: 도전(+2★/틀리면 -1★) 또는 편하게(+1★). 영어를 믿는 만큼 건다
  if (DT.AUTO) return Promise.resolve(DT.AUTO === 'good' ? true : DT.AUTO === 'mid' ? Math.random() < .5 : false);
  return new Promise(res => { let fin = false; const pick = v => { if (fin) return; fin = true; un(); DT.closePanel(); res(v); };
    const c = DT.openPanel('chance betp'); c.appendChild(DT.el('div', 'tag chn', '이번 문제는?'));
    const row = DT.el('div', 'betrow'); row.appendChild(DT.btn('big go bt1', '<b>도전!</b><small>맞히면 +2★ · 틀리면 -1★</small>', () => { DT.sfx.tap(); pick(true); })); row.appendChild(DT.btn('big bt0', '<b>편하게</b><small>맞히면 +1★</small>', () => { DT.sfx.tap(); pick(false); })); c.appendChild(row);
    let t = 0; const un = DT.reg(dt => { t += dt; if (t >= (B.live ? 4 : 5)) pick(false); }); });
}
async function preQ(p) { // 굴리기 전 문제: 맞히면 별 1개(도전하면 2개, 틀리면 -1) + 주사위 두 개
  const bet = p.human && !bonusMode() ? await betPick(p) : false; const spec = nextQ();
  if (!p.human) { const ok = Math.random() < p.skill; if (ok) gain(p, 1); return ok; }
  const res = await DT.askQ(spec, { time: Math.max(5, qTime(spec) - 2), tag: spec.retry ? '한 번 더!' : bet ? '도전 문제!' : '굴림 문제', cls: 'pre' + (bet ? ' bet' : ''), praise: spec.retry ? '이제 알아요!' : bet ? '도전 성공! +2★' : '주사위 둘!' }); DT.closePanel();
  afterQ(spec, res);
  if (res.ok) gain(p, bet ? 2 : 1); else if (bet) gain(p, -1);
  return res.ok;
}
function streakUp(p, ok) { // 연속 정답: 3·5·7번째 연속 정답마다 +1★ (영어 실력이 운을 이기게)
  if (!p || !p.human) return;
  if (B.live) LIVE.answer(ok, p.score);
  B.asked = (B.asked || 0) + 1;
  if (!ok) { B.wrong = (B.wrong || 0) + 1; if (p.streak >= 3) toast('연속이 끊겼어요', 700); p.streak = 0; refreshChips(); return; }
  p.streak = (p.streak || 0) + 1; B.right = (B.right || 0) + 1;
  if (p.streak >= 3) { gain(p, 1); toast('🔥 연속 ' + p.streak + '! +1★', 900); DT.sfx.coin(); }
  refreshChips();
}
/* 손을 떼고 있으면 판이 끝나요: 아무것도 누르지 않고 세 문제를 이어서 넘기면 끝 */
function noteIdle(res) { B.idle = res.idle ? (B.idle || 0) + 1 : 0; }
const gone = () => B.players.filter(x => x.human).length === 1 && (B.idle || 0) >= 3;
function afterQ(spec, res) {
  noteIdle(res); streakUp(B.active, res.ok);
  if (res.ok) { if (spec.key) markLearn(spec); if (spec.retry) B.redo++; }
  else if (noteMiss(spec) && spec.key && !spec.retry && /^(w|s):/.test(spec.key) && spec.kind !== 'spot') B.missed.push({ key: spec.key, kind: spec.kind, u: spec.u || B.u, at: B.qTurn });
}
async function tileQ(p, tag, cls, secs) { // 칸에서 걸리는 문제. 컴퓨터는 실력대로
  if (!p.human) return Math.random() < p.skill;
  const spec = nextQ(); const res = await DT.askQ(spec, { time: Math.max(5, qTime(spec) - (secs || 0)), tag: spec.retry ? '한 번 더!' : tag, cls: cls || '', praise: spec.retry ? '이제 알아요!' : '정답!' }); DT.closePanel(); afterQ(spec, res); await DT.sleep(120); return res.ok;
}
async function rollFor(p, withQ) {
  let two = false, qok = false;
  if (withQ !== false) { qok = await preQ(p); B.qok = qok; }
  if (p.human) {
    updateBar(p); setRoll(true, p); armed = false;
    await new Promise(res => { let t = 0, fin = false; const done = () => { if (fin) return; fin = true; un(); rollRes = null; res(); }; rollRes = done; const un = DT.reg(dt => { t += dt; const lim = B.live ? 4 : 6; if (t >= lim || (DT.AUTO && DT.AUTO !== 'idle' && t > (DT.SLOWISH ? 1.2 : .35))) done(); }); });
    setRoll(false); two = armed && p.items.dice2 > 0; if (two) { p.items.dice2--; } armed = false; updateBar(p);
  } else { two = p.items.dice2 > 0 && Math.random() < .35; if (two) p.items.dice2--; }
  const n = Math.min(3, 1 + (two ? 1 : 0) + (qok ? 1 : 0)); if (p.human) DT.sfx.roll(); const dur = p.human ? 600 : 120;
  let lastF = 0; const faces = () => Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6));
  if (p.human) { showDice(faces(), 'roll'); await DT.anim(dur, t => { if (t - lastF > .11) { lastF = t; document.querySelectorAll('#dice .die').forEach(d => { d.innerHTML = dieSVG(1 + Math.floor(Math.random() * 6)); }); DT.sfx.tick(); } }); }
  else await DT.anim(dur, () => { if (Math.random() < .25) showDice(Array.from({ length: n }, () => 1 + rnd(6))); });
  const a = Array.from({ length: n }, () => 1 + rnd(6)); const sum = a.reduce((x, y) => x + y, 0);
  if (p.human) { showDice(a, 'land', n > 1 ? '= ' + sum : ''); DT.sfx.thump(); shakeStage(); if (n === 3) sparkle(p, 6); await DT.sleep(400); } else { showDice(a); await DT.sleep(60); }
  return sum;
}
async function moveBy(p, steps) {
  hideDice(); const ms = p.human ? 125 : 36; p.moving = true; tell(p, p.pos + steps, steps);
  for (let i = 0; i < steps; i++) { B.hopI = i; await hopTo(p, (p.pos + 1) % B.N, ms, true); }
  p.moving = false; B.reveal[p.pos] = true;
  if (p.human && steps > 0) { DT.sfx.thump(); dust(p); }
  { const k = B.tiles[p.pos]; rings.push({ x: p.x, y: p.y, t: 0, col: p.human ? TILE_COL[k] : 'rgba(255,255,255,.8)' }); if (p.human && k !== 'Q' && k !== 'S') sparkle(p, 5); }
}
async function hopTo(p, idx, ms, count) {
  const x0 = p.x, y0 = p.y, [x1, y1] = tilePos[idx]; if (count) { p.dist++; if (p.human) DT.sfx.hopN(B.hopI || 0); else DT.sfx.hop(); }
  await DT.anim(ms, t => { p.x = x0 + (x1 - x0) * t; p.y = y0 + (y1 - y0) * t; p.z = -Math.sin(Math.PI * t) * TR * .7; }); p.z = 0; p.pos = idx; p.x = x1; p.y = y1; B.reveal[idx] = true;
  if (count && idx === 0) { gain(p, 1); toast(p.human ? '출발점 통과! +1★' : p.name + ' 출발점 통과', 700); }
}
const skill = p => p.human ? .7 : p.skill;
function pickUnit() { const cfg = B.cfg; if (cfg.endless) return 1 + rnd(B.u); if (cfg.gim === 'review' && B.u > 1 && Math.random() < .6) return 1 + rnd(B.u - 1); return B.u; }
const QUICK = ['listenPic', 'pic', 'mean', 'meanRev', 'listenKo', 'tf', 'first'];
function nextQ(quick) { // quick: 대결·보스 번개처럼 짧은 시간에 푸는 문제는 낱말만
  const cfg = B.cfg; let spec = null;
  if (!quick && B.missed.length && B.qTurn - B.missed[0].at >= 2 && Math.random() < .55) { const m = B.missed.shift(); const c = QG.ctx(B.g, m.u); const items = m.key.startsWith('w:') ? c.W : c.S; const it = items.find(x => x.en === m.key.slice(2)); if (it) { spec = QG.makeQ(c, m.kind, it); if (spec) { spec.retry = 1; spec.u = m.u; } } }
  if (!spec) { const u = pickUnit(); const kinds = shuffle(quick ? (cfg.k.filter(k => QUICK.includes(k)).length ? cfg.k.filter(k => QUICK.includes(k)) : ['mean', 'meanRev']) : cfg.k); spec = QG.gen(B.g, u, kinds.concat(['mean']), B.used); if (spec) { spec.u = u; if (spec.useKey) B.used[spec.useKey] = (B.used[spec.useKey] || 0) + 1; } }
  B.qTurn++; return spec;
}
/* 영어를 1초에 대여섯 글자 읽는 학생도 끝까지 읽고 고를 수 있게 글자 수만큼 시간을 더 줘요 */
function readT(spec, cps, max) { return Math.round(ENGR.extra([spec.prompt].concat(spec.cards ? spec.cards.map(c => c.t) : [], spec.kind === 'listenSent' && !DT.canSay() ? spec.say : ''), cps, max)); }
function qTime(spec) { let t = B.cfg.t; if (spec.kind === 'spell' || spec.kind === 'order') t += 5; if (spec.kind === 'spot' || spec.kind === 'blank') t += 2;
  const fast = B.cfg.gim === 'speed'; t += readT(spec, fast ? 10 : 6, fast ? 9 : 24);
  return B.idle >= 2 ? Math.min(t, 8) : t; } // 두 문제를 이어서 손도 안 대고 보냈으면 짧게
const bonusMode = () => B.cfg.gim === 'bonus';
async function qEvent(p) {
  const dbl = B.cfg.gim === 'double'; const win = dbl ? 4 : 3, lose = bonusMode() ? 0 : -1;
  const spec = p.human ? nextQ() : null;
  if (!p.human) { await DT.sleep(60); const ok = Math.random() < p.skill; gain(p, ok ? win : lose); await DT.sleep(60); return; }
  const res = await DT.askQ(spec, { time: qTime(spec), tag: spec.retry ? '한 번 더!' : dbl ? '별 두 배 문제' : '문제', cls: dbl ? 'dbl' : '', praise: spec.retry ? '이제 알아요!' : '정답!' }); DT.closePanel();
  noteIdle(res); streakUp(p, res.ok);
  if (res.ok) { gain(p, win); if (spec.key && !p.mastSkip) markLearn(spec); } else { gain(p, lose); if (noteMiss(spec) && spec.key && !spec.retry && /^(w|s):/.test(spec.key) && spec.kind !== 'spot') B.missed.push({ key: spec.key, kind: spec.kind, u: spec.u || B.u, at: B.qTurn }); }
  if (res.ok && spec.retry) B.redo++;
  await DT.sleep(200);
}
function markLearn(spec, who) { if (B.endlessNoMast) return; if (B.players.indexOf(who || B.active) !== 0) return; const P = up(B.g, spec.u || B.u); if (!P.mast[spec.key]) { P.mast[spec.key] = 1; saveProg(B.g); B.newMast++; B.learned.push(spec.key.slice(2)); } }
function pickMini() { const ok = shuffle(B.cfg.m).filter(k => QG.miniOK(k, B.g, B.u)); const fresh = ok.filter(k => !B.minis.includes(k)); const k = (fresh[0] || ok[0] || ALLM.find(x => QG.miniOK(x, B.g, B.u))); B.minis.push(k); return k; }
const MREW = [-1, 1, 2, 4];
async function mEvent(p) {
  const kind = pickMini();
  if (!p.human) { await DT.sleep(80); let s = 0; for (let i = 0; i < 3; i++) if (Math.random() < p.skill) s++; const r = MREW[s]; gain(p, bonusMode() && r < 0 ? 0 : r); await DT.sleep(60); return; }
  const s = await DT.runMini(kind, B.g, B.u, { slow: B.live ? .6 : B.cfg.gim === 'speed' ? .9 : 1 }); DT.closePanel(); if (B.live) LIVE.answer(s > 0, p.score); if (s > 0) B.right = (B.right || 0) + 1; let r = MREW[Math.max(0, s)]; if (bonusMode() && r < 0) r = 0; gain(p, r); await DT.sleep(200);
}
const CARDS = [{ k: 'star2', w: 3, t: '별 비!', d: '+2★' }, { k: 'again', w: 2, t: '한 번 더!', d: '주사위를 또 굴려요' }, { k: 'jump3', w: 2, t: '바람 타고!', d: '앞으로 3칸' }, { k: 'swap', w: 1, t: '자리 바꾸기!', d: '누군가와 바뀌어요' }, { k: 'bag', w: 1, t: '별 주머니!', d: '+3★' }, { k: 'gift', w: 1, t: '선물 상자!', d: '방패를 얻어요' }];
async function cEvent(p) {
  if (!(await tileQ(p, '찬스 문제', 'chq'))) { if (p.human) toast('찬스를 놓쳤어요', 700); else toast(p.name + ': 놓쳤어요', 300); await DT.sleep(p.human ? 300 : 40); return; }
  const bag = []; CARDS.filter(c => !B.live || c.k !== 'swap').forEach(c => { for (let i = 0; i < c.w; i++) bag.push(c); }); const card = bag[rnd(bag.length)];
  if (p.human) { const c = DT.openPanel('chance'); c.appendChild(DT.el('div', 'tag chn', '찬스 카드')); const cd = DT.el('div', 'flip', '<div class="cf"><div class="cb">?</div><div class="cfr"><b>' + card.t + '</b><span>' + card.d + '</span></div></div>'); c.appendChild(cd); DT.sfx.card(); await DT.sleep(420); cd.classList.add('go'); await DT.sleep(900); DT.closePanel(); }
  else { toast(p.name + ': ' + card.t, 400); await DT.sleep(60); }
  if (card.k === 'star2') gain(p, 2); if (card.k === 'bag') gain(p, 3); if (card.k === 'again') B.extra = true;
  if (card.k === 'gift') { if (p.items.shield < maxItem()) p.items.shield++; else gain(p, 1); updateBar(p.human ? p : null); }
  if (card.k === 'jump3') { p.moving = true; tell(p, p.pos + 3, 3); for (let i = 0; i < 3; i++) await hopTo(p, (p.pos + 1) % B.N, 110, true); p.moving = false; }
  if (card.k === 'swap') { const o = shuffle(B.players.filter(x => x !== p))[0]; if (o) await doSwap(p, o); }
  await DT.sleep(p.human ? 150 : 30);
}
async function tEvent(p) {
  if (bonusMode()) return;
  if (await tileQ(p, '함정 피하기', 'trq')) { gain(p, 1); toast(p.human ? '폴짝 피했어요' : p.name + ' 피했어요', p.human ? 800 : 300); await DT.sleep(p.human ? 300 : 40); return; }
  if (p.items.shield > 0) { p.items.shield--; floatTxt(p, '방패!', 'up'); DT.sfx.good(); toast(p.human ? '방패가 막아 줬어요' : p.name + ' 방패!', p.human ? 900 : 400); if (p.human) updateBar(p); await DT.sleep(p.human ? 500 : 60); return; }
  DT.sfx.boom(); shakeStage(); toast(B.g === 4 ? '가시덤불에 걸렸어요' : '운석이 떨어졌어요', p.human ? 900 : 400); gain(p, -2); await DT.sleep(p.human ? 500 : 60);
}
function shakeStage() { const s = stage(); s.classList.remove('shk'); void s.offsetWidth; s.classList.add('shk'); }
async function gEvent(p) { if (!(await tileQ(p, '황금 문제', 'gdq'))) { if (p.human) toast('아깝다! 황금을 놓쳤어요', 800); await DT.sleep(p.human ? 300 : 40); return; } gain(p, 2); if (p.human) toast('황금 칸! 한 번 더 굴려요', 900); B.extra = true; await DT.sleep(p.human ? 450 : 40); }
async function sEvent(p) {
  if (!(await tileQ(p, '가게 문제', 'shq'))) { if (p.human) toast('가게 문이 닫혔어요', 800); await DT.sleep(p.human ? 300 : 40); return; }
  if (p.human) { await DT.shopPanel(p, maxItem()); DT.closePanel(); updateBar(p); refreshChips(); await DT.sleep(100); return; }
  await DT.sleep(40); const cap = 3; if (p.score >= 2 && p.items.shield < 1 && Math.random() < .7) { p.score -= 2; p.items.shield++; toast(p.name + ' 방패 샀어요', 600); } else if (p.score >= 5 && Math.random() < .4) { p.score -= 3; p.items.dice2++; } refreshChips(); await DT.sleep(40);
}
async function jEvent(p) {
  const d = B.jumps[p.pos]; if (d == null) return; let go;
  go = await tileQ(p, '지름길 문제', 'jmq');
  if (!go) { if (p.human) toast('지름길이 닫혔어요', 800); await DT.sleep(p.human ? 300 : 40); return; }
  if (go) { toast('슝!', 500); const from = p.pos; p.moving = true; tell(p, d, 0); await hopTo(p, d, 450, false); p.dist += (d - from + B.N) % B.N; p.moving = false; B.reveal[p.pos] = true; sparkle(p, 6); await DT.sleep(150); await tileEvent(p, B.tiles[p.pos], true); }
}
async function tileEvent(p, t, noDuel) {
  if (t === 'Q') await qEvent(p); else if (t === 'M') await mEvent(p); else if (t === 'C') await cEvent(p); else if (t === 'T') await tEvent(p); else if (t === '$') await sEvent(p); else if (t === 'G') await gEvent(p); else if (t === 'J') await jEvent(p);
}
async function landing(p) {
  const t = B.tiles[p.pos]; B.reveal[p.pos] = true;
  if (B.live) { await meet(p); return tileEvent(p, t); }
  const other = p.pos !== 0 ? B.players.find(o => o !== p && o.pos === p.pos && !o.moving) : null;
  if (other && B.players.filter(x => x.human).length === 1) await duel(p, other);
  await tileEvent(p, t);
}
async function duel(p, o) {
  toast('스피드 대결!', 800); DT.sfx.card(); await DT.sleep(500); let pw;
  const me = p.human ? p : o.human ? o : null, foe = me === p ? o : p;
  if (me) { const spec = nextQ(true), rd = readT(spec, 7, 6); const t = Math.random() < foe.skill ? 3.6 + Math.random() * 3 + rd : 99; const res = await DT.askQ(spec, { time: 8 + rd, tag: '대결! vs ' + foe.name, cls: 'duel', opp: { name: foe.name, t }, praise: '내가 먼저!' }); DT.closePanel(); pw = res.ok === (me === p); noteIdle(res); if (!res.lost) streakUp(me, res.ok); if (res.ok && spec.key) markLearn(spec, me); }
  else { pw = Math.random() < .5; await DT.sleep(300); }
  const w = pw ? p : o, l = pw ? o : p; gain(w, 1); gain(l, -1); await DT.sleep(300);
}
async function bossStrike() {
  B.bossBlink = 1; toast(B.g === 4 ? '으르렁! 곰 대장의 번개!' : '위잉! 블랙홀 번개!', 1500); DT.sfx.boom(); shakeStage(); await DT.sleep(1100);
  for (const p of B.players) { B.active = p; refreshChips();
    if (p.human) { const spec = nextQ(true); const res = await DT.askQ(spec, { time: 7 + readT(spec, 7, 6), tag: '보스 번개!', cls: 'boss', praise: '막아 냈어요!' }); DT.closePanel(); noteIdle(res); streakUp(p, res.ok); if (res.ok) { gain(p, 2); if (spec.key) markLearn(spec); } else if (p.items.shield > 0) { p.items.shield--; floatTxt(p, '방패!', 'up'); } else gain(p, -2); await DT.sleep(300); }
    else { if (Math.random() < p.skill) gain(p, 2); else if (p.items.shield > 0) p.items.shield--; else gain(p, -2); await DT.sleep(200); } }
  B.active = null; B.bossBlink = 0; updateBar(B.hero);
}

/* ================= 끝내기 ================= */
async function endBoard() {
  B.over = true; B.active = null; refreshChips(); hideDice(); setRoll(false); await DT.sleep(500);
  if (!B.cfg.endless) { const w = B.wrong || 0, n = B.asked || 0, h0 = B.hero; // 영어 문제를 다 맞히면 마지막에 보너스: 정답이 운을 이긴다
    const bn = n >= 6 && w === 0 ? 4 : n >= 8 && w === 1 ? 2 : 0;
    if (bn) { sparkle(h0, 14); DT.sfx.good(); toast(w === 0 ? '전부 맞혔어요! +' + bn + '★' : '하나만 틀렸어요! +' + bn + '★', 1700); await DT.sleep(300); gain(h0, bn); B.perfect = w === 0 ? 2 : 1; await DT.sleep(1400); } }
  const ps = B.players.slice(); const order = ps.slice().sort((a, b) => (b.score - a.score) || ((b.human ? 1 : 0) - (a.human ? 1 : 0)) || (a.id - b.id));
  const hero = B.hero, rank = order.indexOf(hero) + 1, n = ps.length; const asked = B.asked || 0, okQ = asked - (B.wrong || 0), enough = humans > 1 || okQ >= Math.ceil(asked * .4); // 아무거나 찍어서는 통과하지 못해요
  let stars = (rank < n && hero.score > 0 && (B.right || 0) > 0 && enough && !gone()) ? [3, 2, 1][rank - 1] || 1 : 0; const win = stars > 0; const g = B.g, u = B.u, b = B.b;
  let newSticker = false, gained = 0, bestNew = false;
  if (B.cfg.endless) { const P = up(g, u); stars = 0; gained = Math.floor(hero.score / 2); if (hero.score > (P.end || 0)) { P.end = hero.score; bestNew = true; saveProg(g); } }
  else { gained = win ? hero.score + stars * 2 : Math.floor(hero.score / 2); if (win) { const P = up(g, u); if (P.st[b - 1] === 0) newSticker = true; if (stars > P.st[b - 1]) P.st[b - 1] = stars; saveProg(g);
      try { CL.round({ grade: g, unit: u, round: b, stars, done: cleared(g, u), starSum: starSum(g, u), learned: mastN(g, u), total: unitTotal(g, u), redo: B.redo }); } catch (e) {} } }
  addCoins(gained); win ? DT.sfx.win() : DT.sfx.lose();
  const secs = Math.round(DT.gameTime - B.t0);
  if (DT.AUTO) document.title = 'END ' + (win ? 'win' : 'lose') + ' rank' + rank + '/' + n + ' stars' + stars + ' score' + hero.score + ' secs' + secs + ' b' + b;
  if (window.__log) window.__log.push({ g, u, b, name: B.cfg.n, win, rank, n, stars, score: hero.score, secs, qs: (DT.qn || 0) - B.q0, mast: B.newMast, errs: DT.errs.length, scores: ps.map(x => x.score) });
  showResult({ order, rank, n, stars, win, gained, newSticker, bestNew, hero, asked, okQ, enough });
  if (DT.AUTO && window.__chain) window.__chain();
}
function noteMiss(spec) { const en = spec.key ? spec.key.slice(2) : spec.answer; if (en && ENGR.koOf(B.g, en)) { B.missAll = (B.missAll || []).filter(x => x !== en).concat(en); } return true; }
function showResult(r) {
  const g = B.g, b = B.b, card = $('#resCard'); const multi = B.players.filter(x => x.human).length > 1; const top = r.order[0];
  const title = B.cfg.endless ? (r.bestNew ? '최고 기록!' : '끝없는 여행 끝!') : multi ? top.name + ' 우승!' : !r.win ? '아쉬워요!' : r.rank === 1 ? '우승!' : r.rank + '등!';
  let h = '<h2 class="' + (r.win || B.cfg.endless ? 'w' : 'l') + '">' + title + '</h2>';
  if (!B.cfg.endless) h += '<div class="rstars">' + [1, 2, 3].map(i => '<i class="' + (r.stars >= i ? 'on' : '') + '"></i>').join('') + '</div>';
  h += '<div class="rank">' + r.order.map((p, i) => '<div class="rk' + (p === r.hero ? ' me' : '') + '"><span class="no">' + (i + 1) + '</span><span class="pc" data-i="' + p.id + '"></span><span class="nm">' + p.name + '</span><b>★ ' + p.score + '</b></div>').join('') + '</div>';
  h += '<div class="rcoin">● +' + r.gained + '</div>';
  if (!B.cfg.endless && !multi && !B.perfect && r.asked) h += '<div class="rlearn">맞힌 문제 ' + r.okQ + '/' + r.asked + (r.enough ? '' : ' · 조금 더 맞히면 통과해요') + '</div>';
  if (B.perfect) h += '<div class="rlearn">' + (B.perfect === 2 ? '문제를 전부 맞혔어요!' : '딱 하나만 틀렸어요!') + '</div>';
  if (B.learned.length) h += '<div class="rlearn">새로 익혔어요 ' + B.learned.slice(0, 5).map(x => '<em>' + x + '</em>').join('') + (B.learned.length > 5 ? ' 외 ' + (B.learned.length - 5) : '') + '</div>';
  if (B.missAll && B.missAll.length) h += '<div class="rev"><b>다시 볼 말</b>' + B.missAll.slice(-3).map(x => '<button class="rvi"><span>' + x + '</span><small>' + ENGR.koOf(g, x) + '</small></button>').join('') + '</div>';
  if (r.newSticker) h += '<div class="rstk">' + DT.stickerSVG(g, b, r.stars >= 3) + '<span>새 스티커!</span></div>';
  card.innerHTML = h; card.querySelectorAll('.rvi').forEach(x => { x.onclick = () => DT.say(x.firstChild.textContent); }); card.querySelectorAll('.pc').forEach(s => { const p = B.players[+s.dataset.i]; s.appendChild(DT.pieceCanvas(p.skin, p.hat, 34)); });
  const row = el('div', 'rbtn'); const nextOK = !B.cfg.endless && r.win && b < NB;
  if (nextOK) row.appendChild(DT.btn('big go', '다음 판', () => { DT.sfx.tap(); startBoard(g, B.u, b + 1); }));
  row.appendChild(DT.btn('big' + (nextOK ? '' : ' go'), r.win && !B.cfg.endless ? '다시' : '한 번 더', () => { DT.sfx.tap(); startBoard(g, B.u, b); }));
  row.appendChild(DT.btn('pill', '판 목록', () => { DT.sfx.tap(); DT.abort(); $('#resultBox').classList.remove('show'); openStages(B.u); }));
  card.appendChild(row); $('#resultBox').classList.add('show');
}

/* ================= 반 대결: 반 모두가 한 말판 ================= */
const LIVEQ = { 4: ['listenPic', 'pic', 'mean', 'meanRev', 'listenKo', 'missing', 'first', 'tf', 'sentKo', 'order'], 6: ['mean', 'meanRev', 'listenKo', 'blank', 'sentKo', 'qa', 'tf', 'listenSent', 'order'] };
const LIVECFG = g => ({ n: '반 대결', k: LIVEQ[g], m: ['listenTap', 'whack', 'trueFalse', 'pairMatch', 'fake'], r: 12, t: g === 4 ? 11 : 10, gim: 'live' });
const jo = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return w + (c >= 0 && c <= 11171 && c % 28 ? a : b); }; // 받침이 있으면 a
function seeded(seed, fn) { // 같은 수를 받으면 반 모두 같은 말판이 나와요
  const old = Math.random; let a = seed >>> 0; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  try { return fn(); } finally { Math.random = old; }
}
function liveBoard(o) {
  DT.abort(); DT.paused = false; DT.closePanel(); hideDice(); rollRes = null; canRoll = false; armed = false; sel.g = o.g; sel.u = o.u; DT.grade = o.g;
  const cfg = LIVECFG(o.g); B = { live: 1, g: o.g, u: o.u, b: 1 + o.seed % 18, cfg, N: 28, R: cfg.r, round: 1, used: {}, missed: [], learned: [], redo: 0, newMast: 0, over: false, seed: o.seed % 1000, reveal: {}, qTurn: 0, minis: [], t0: DT.gameTime, q0: DT.qn || 0, peers: new Map(), players: [], fly: [], bossBlink: 0 };
  B.tiles = seeded(o.seed, () => genTiles(B.N, cfg, o.g)); fx = []; rings = [];
}
function livePrep(o) {
  liveBoard(o); store.set('sel', sel); const d = dress[o.g];
  const p = { human: true, id: 0, skin: DT.skinById(o.g, d.skin), hat: d.hat, name: o.me.k, score: o.sc || 0, pos: 0, dist: 0, items: { dice2: 1, shield: 1, swap: 0 }, x: 0, y: 0, z: 0 };
  B.players = [p]; B.hero = p; B.me = o.me.n; show('play'); $('#resultBox').classList.remove('show'); $('#pauseBox').classList.remove('show'); $('#hudBoard').innerHTML = '<b>모두의 말판</b>';
  buildChips(); layoutBoard(); setPeers(o.peers); updateBar(null); refreshChips(); setRoll(false); $('#rollBtn').innerHTML = '<span class="rd">' + dieSVG(1) + '</span><b>굴리기</b>'; tell(p, 0, 0);
}
async function liveGo(o) {
  const p = B.hero, my = B, secs = Math.max(1, LIVE.left() / 1000); DT.unlockAudio(); DT.reg(() => { my.round = Math.min(12, 1 + Math.floor((1 - LIVE.left() / 1000 / secs) * 12)); });
  try {
    while (!my.over) {
      if (my.idle >= 3) await restHere();
      my.active = p; refreshChips(); let again = 0;
      for (let k = 0; k < 2; k++) { my.extra = false; const steps = await rollFor(p, k === 0); await moveBy(p, steps); await landing(p); if (!my.extra || again++ >= 1) break; }
    }
  } catch (e) { if (!(e && e.abort)) { DT.errs.push(String(e && e.stack)); throw e; } }
}
function restHere() { return new Promise(res => { const c = DT.openPanel('pass'); c.appendChild(DT.el('div', 'tag', '쉬는 중')); c.appendChild(DT.btn('big go', '이어서 하기', () => { B.idle = 0; DT.closePanel(); res(); })); }); } // 자리를 비운 학생의 말이 혼자 돌아다니지 않게
function liveEnd() {
  if (!B || !B.live) return {}; const sc = B.hero.score, g = B.g; B.over = true; B.active = null; DT.abort(); DT.stopSay(); DT.closePanel(); hideDice(); setRoll(false);
  if (!B.paid) { B.paid = 1; addCoins(sc); }
  return { sc, review: (B.missAll || []).slice(-4).reverse().map(en => [en, ENGR.koOf(g, en)]) };
}
function tell(p, pos, steps) { if (B.live && p === B.hero) LIVE.send([p.skin.id, p.hat, pos % B.N, steps].join(',')); }
/* 친구 말: 서버가 전해 준 칸까지 스스로 걸어가요 */
function setPeers(l) {
  if (!B || !B.live || !l) return; const seen = new Set();
  l.forEach(([n, name, x, sc]) => { if (n === B.me) return; seen.add(n); let o = B.peers.get(n);
    if (!o) { const sk = DT.SKINS[B.g]; o = { n, skin: sk[n % sk.length], hat: 'none', pos: 0, to: 0, todo: 0, k: 0, x: 0, y: 0, z: 0, ox: 0, oy: 0, sc: 0, wet: 0, bump: 0 }; B.peers.set(n, o); if (x) { peerMove(n, x); o.pos = o.to; o.todo = 0; } [o.x, o.y] = tilePos[o.pos] || [0, 0]; }
    o.name = name; if (sc != null) o.sc = sc; });
  [...B.peers.keys()].forEach(n => { if (!seen.has(n)) B.peers.delete(n); });
}
function peerMove(n, d) {
  const o = B && B.live && B.peers.get(n); if (!o) return; const [s, h, to, st] = String(d).split(','), t = Math.abs(+to | 0) % B.N, k = Math.min(30, +st | 0);
  o.skin = DT.skinById(B.g, s); o.hat = DT.HATS.some(x => x.id === h) ? h : 'none'; o.to = t; const want = (t - o.pos + B.N) % B.N; o.todo = k > 0 && want === (o.todo + k) % B.N ? want : 0;
}
const fwd = (a, b) => (b - a + B.N) % B.N;
let peerT = 0;
function drawPeers(c, ts) {
  const dt = Math.min(.1, (ts - peerT) / 1000 || 0), tt = ts / 1000; peerT = ts; const all = [...B.peers.values()], me = B.hero, N = B.N, at = {};
  if (me && !me.moving) (at[me.pos] = []).push(me);
  let lead = null; if (all.length) lead = all.reduce((a, b) => b.sc > a.sc ? b : a); if (lead && (lead.sc <= 0 || (me && me.score >= lead.sc))) lead = null;
  all.forEach(o => {
    o.wet = Math.max(0, o.wet - dt / 2); o.bump = Math.max(0, o.bump - dt * 2.2); o.busy = false;
    if (o.todo > 0) { o.busy = true; o.k += dt / (o.todo > 9 ? .07 : .125); const a = tilePos[o.pos], b = tilePos[(o.pos + 1) % N], k = Math.min(1, o.k); o.x = a[0] + (b[0] - a[0]) * k; o.y = a[1] + (b[1] - a[1]) * k; o.z = -Math.sin(Math.PI * k) * TR * .6; if (k >= 1) { o.pos = (o.pos + 1) % N; o.k = 0; o.todo--; o.z = 0; } }
    else if (o.pos !== o.to) { o.busy = true; o.k += dt / .4; const a = tilePos[o.pos], b = tilePos[o.to], k = Math.min(1, o.k); o.x = a[0] + (b[0] - a[0]) * k; o.y = a[1] + (b[1] - a[1]) * k; o.z = -Math.sin(Math.PI * k) * TR * 2; if (k >= 1) { o.pos = o.to; o.k = 0; o.z = 0; } }
    else { [o.x, o.y] = tilePos[o.pos]; o.k = 0; }
    if (!o.busy) (at[o.pos] = at[o.pos] || []).push(o);
  });
  Object.keys(at).forEach(k => { // 같은 칸에 모이면 말판 안쪽으로 줄을 서요
    const l = at[k], [x, y] = tilePos[k], d = Math.hypot(CX - x, CY - y) || 1, ix = (CX - x) / d, iy = (CY - y) / d, many = l.length > 5, cols = many ? Math.min(8, Math.ceil(Math.sqrt(l.length * 2))) : 1, gx = TR * (WATCH ? 1.9 : 1.6), gy = TR * (WATCH ? 1.75 : 1.35);
    l.forEach((o, i) => { if (o === me) return; const j = me && l[0] === me && many ? i - 1 : i, r = many ? Math.floor(j / cols) + (me && l[0] === me ? 1 : 0) : i, q = many ? j % cols - (Math.min(cols, l.length - Math.floor(j / cols) * cols) - 1) / 2 : 0; o.tx = ix * r * gy - iy * q * gx; o.ty = iy * r * gy + ix * q * gx; });
  });
  all.forEach(o => { const e = Math.min(1, dt * 9), tx = o.busy ? 0 : o.tx || 0, ty = o.busy ? 0 : o.ty || 0; o.ox += (tx - o.ox) * e; o.oy += (ty - o.oy) * e; });
  const r = TR * (WATCH ? .86 : .78), near = o => !me || fwd(me.pos, o.pos) <= 6;
  all.sort((a, b) => a.y + a.oy - b.y - b.oy).forEach(o => {
    const x = o.x + o.ox + (o.bump ? Math.sin(tt * 60) * o.bump * r * .3 : 0), y = o.y + o.oy; c.globalAlpha = WATCH || near(o) ? 1 : .8; DT.drawPiece(c, x, y - r * .35, r, o.skin, o.hat, o.z || 0); c.globalAlpha = 1;
    if (o.wet > 0) { c.globalAlpha = .85 * Math.min(1, o.wet * 2); c.fillStyle = '#5cc0ff'; for (let i = 0; i < 6; i++) { const a = i * 1.05 + tt * 2, q = r * (1.05 + .15 * Math.sin(tt * 9 + i)); c.beginPath(); c.arc(x + Math.cos(a) * q, y - r * .4 + Math.sin(a) * q * .8 + (1 - o.wet) * r, r * .16, 0, 7); c.fill(); } c.globalAlpha = 1; }
    if (o === lead) crownAt(c, x, y - r * 1.55 + (o.z || 0), r * .42);
  });
  all.forEach(o => { if (!WATCH && !near(o) && o !== lead) return; nameTag(c, o.x + o.ox, o.y + o.oy + r * .92, o.name, WATCH ? Math.max(17, TR * .42) : 12.5, o === lead); });
  B.fly = B.fly.filter(f => f.t < 1); B.fly.forEach(f => { f.t += dt / f.d; const a = spotOf(f.a), b = spotOf(f.b); if (!a || !b) { f.t = 1; return; } const k = Math.min(1, f.t), x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k - Math.sin(Math.PI * k) * (TR * 3 + Math.hypot(b[0] - a[0], b[1] - a[1]) * .18);
    if (f.k === 'splash') { c.save(); c.translate(x, y); c.rotate(k * 9); c.fillStyle = '#3fa9ff'; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 0, TR * .34, TR * .44, 0, 0, 7); c.fill(); c.stroke(); c.restore(); if (f.t >= 1) { const o = B.peers.get(f.b); if (o) o.wet = 1; for (let i = 0; i < 12; i++) fx.push({ x: b[0], y: b[1], vx: Math.cos(i / 2) * 1.6, vy: -1.2 - Math.random(), t: .1, col: i % 2 ? '#8fd6ff' : '#fff' }); } }
    else { DT.star(c, x, y, TR * .42, '#ffd34a'); if (f.t >= 1) { const o = B.peers.get(f.b); if (o) o.bump = 1; } } });
}
function spotOf(n) { const o = B.peers.get(n); return o ? [o.x + o.ox, o.y + o.oy - TR * .5] : null; }
function crownAt(c, x, y, w) { c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * 1.12, y - w * .95); c.lineTo(x - w * .48, y - w * .48); c.lineTo(x, y - w * 1.25); c.lineTo(x + w * .48, y - w * .48); c.lineTo(x + w * 1.12, y - w * .95); c.lineTo(x + w, y); c.closePath(); c.fillStyle = '#ffc629'; c.strokeStyle = '#8a5200'; c.lineWidth = Math.max(1.5, w * .14); c.lineJoin = 'round'; c.fill(); c.stroke(); }
function nameTag(c, x, y, t, fs, gold) { c.font = '700 ' + fs + 'px ' + (WATCH ? 'Jua,' : '') + '"Malgun Gothic",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(t).width + fs * .8, hh = fs * 1.4; c.fillStyle = gold ? '#ffc629' : 'rgba(255,255,255,.93)'; c.beginPath(); c.moveTo(x - w / 2 + hh / 2, y - hh / 2); c.arcTo(x + w / 2, y - hh / 2, x + w / 2, y + hh / 2, hh / 2); c.arcTo(x + w / 2, y + hh / 2, x - w / 2, y + hh / 2, hh / 2); c.arcTo(x - w / 2, y + hh / 2, x - w / 2, y - hh / 2, hh / 2); c.arcTo(x - w / 2, y - hh / 2, x + w / 2, y - hh / 2, hh / 2); c.closePath(); c.fill(); c.fillStyle = '#1d2b57'; c.fillText(t, x, y + fs * .06); }
/* 친구가 있는 칸에 서면: 굴림 문제를 맞혔을 때만 별이 오가요 */
let metRes = null;
async function meet(p) {
  if (p.pos === 0) return; const l = [...B.peers.values()].filter(o => o.to === p.pos); if (!l.length) return; const o = l.sort((a, b) => b.sc - a.sc)[0];
  if (!B.qok) { LIVE.toast(jo(o.name, '을', '를') + ' 만났어요. 굴림 문제를 맞히면 별이 생겨요', 1500); await DT.sleep(500); return; }
  LIVE.hit('bump', o.n); let got = false; await Promise.race([new Promise(r => { metRes = () => { got = true; r(); }; }), DT.sleep(900)]); metRes = null; if (got) await DT.sleep(650);
}
window.LIVE_GAME = {
  id: 'dt', prep: livePrep, go: liveGo, end: liveEnd, peers: setPeers, x: peerMove,
  quit() { DT.paused = false; DT.abort(); DT.stopSay(); DT.closePanel(); hideDice(); setRoll(false); $('#pauseBox').classList.remove('show'); $('#resultBox').classList.remove('show'); if (B) B.over = true; if (cur === 'play') openStages(sel.u); },
  hit(k, m) {
    if (!B || !B.live || B.over) return; const p = B.hero;
    if (k === 'splash') { if (p.items.shield > 0) { p.items.shield--; updateBar(p); return true; } return; }
    if (k === 'bump') { gain(p, m.v); const o = B.peers.get(m.n); if (o) o.bump = 1; if (m.v < 0) { DT.sfx.bad(); shakeStage(); LIVE.toast(jo(m.by, '이', '가') + ' 내 별 하나를 가져갔어요', 1600); } else LIVE.toast(jo(m.by, '과', '와') + ' 하이파이브! 둘 다 +1★', 1500); }
  },
  did(k, m) { if (k !== 'bump' || !B || !B.live || B.over || m.no) return; gain(B.hero, 1); const o = B.peers.get(m.n); if (o) o.bump = 1; LIVE.toast(m.take ? m.to + '에게서 별 하나를 가져왔어요' : jo(m.to, '과', '와') + ' 하이파이브! 둘 다 +1★', 1500); if (metRes) metRes(); },
  sfx(n) { const f = { tap: 'tap', count: 'hop', go: 'win', got: 'coin', throw: 'card', splash: 'boom', up: 'coin', tick: 'tick', end: 'thump', win: 'win', fin: 'good', invite: 'card' }[n]; if (f && DT.sfx[f]) DT.sfx[f](); }
};
/* 선생님 화면(?watch=1): 모두의 말이 도는 판만 보여 줘요. 바깥 화면이 서버에서 받은 말을 그대로 넘겨요 */
function watchStart() {
  DT.snd = false; document.body.classList.add('watch'); if (!document.querySelector('link[href*="family=Jua"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Jua&display=swap'; document.head.appendChild(l); }
  requestAnimationFrame(draw); let R = null, L = [];
  const list = () => { if (B && B.live) { setPeers(L.filter(p => p[2]).map(p => [p[0], p[1], p[6], p[5]])); try { document.fonts.load('20px Jua', L.map(p => p[1]).join('')); } catch (e) {} } };
  window.addEventListener('message', e => {
    if (e.origin !== location.origin || e.source !== parent || !e.data) return; const m = e.data.live; if (!m || typeof m !== 'object') return;
    if (m.t === 'room') { const nu = !R || R.seed !== m.seed || R.u !== m.u || R.gr !== m.gr; R = m; if (m.g === 'dt' && nu && m.seed) { liveBoard({ g: m.gr, u: m.u, seed: m.seed }); show('play'); layoutBoard(); list(); } if (B && B.live && m.t1 && m.ph !== 'end') { clearInterval(watchStart.i); watchStart.i = setInterval(() => { const s = m.t1 - m.t0, l = m.t1 - (Date.now() + (m.off || 0)); B.round = Math.max(1, Math.min(13, 1 + Math.floor((1 - l / s) * 12))); }, 500); } }
    else if (m.t === 'ps') { L = m.l; list(); }
    else if (m.t === 'x') { const p = L.find(x => x[0] === m.n); if (p) p[6] = m.d; peerMove(m.n, m.d); }
    else if (m.t === 'sc' && B && B.live) m.l.forEach(a => { const o = B.peers.get(a[0]); if (o) o.sc = a[1]; })
    else if (m.t === 'ev' && B && B.live && (m.k === 'splash' || m.k === 'bump')) B.fly.push(m.k === 'bump' && m.v < 0 ? { k: 'star', a: m.b, b: m.a, t: 0, d: .6 } : { k: m.k === 'bump' ? 'star' : 'splash', a: m.a, b: m.b, t: 0, d: .8 });
  });
  parent.postMessage({ live: 'ready' }, location.origin);
}

/* ================= 멈춤 ================= */
function pause(on) { if (!B || cur !== 'play' || B.over || B.live) return; DT.paused = on; $('#pauseBox').classList.toggle('show', on); }
$('#bPause').onclick = () => pause(true);
$('#pResume').onclick = () => pause(false);
$('#pQuit').onclick = () => { DT.paused = false; DT.abort(); DT.closePanel(); $('#pauseBox').classList.remove('show'); if (B) B.over = true; openStages(sel.u); };
document.addEventListener('visibilitychange', () => { if (document.hidden && !DT.AUTO) pause(true); });
$('#rollBtn').addEventListener('pointerdown', e => { e.preventDefault(); if (canRoll && rollRes) { DT.unlockAudio(); DT.sfx.tap(); const f = rollRes; rollRes = null; f(); } });
$('#rollBtn').addEventListener('click', e => { if (e.detail === 0 && canRoll && rollRes) { const f = rollRes; rollRes = null; f(); } });
window.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && cur === 'play' && canRoll && rollRes && !DT.$('#pov').classList.contains('show')) { e.preventDefault(); const f = rollRes; rollRes = null; f(); } });

/* ================= 이어 주기 ================= */
DT.$$('#gBtns .gcard').forEach(b => b.onclick = () => { sel.g = +b.dataset.g; store.set('sel', sel); DT.sfx.tap(); renderTitle(); });
$('#bMy').onclick = () => { DT.sfx.tap(); backTo = cur === 'stages' ? 'stages' : 'title'; renderMy(); };
$('#stMy').onclick = () => { DT.sfx.tap(); backTo = 'stages'; renderMy(); };
$('#myBack').onclick = () => { DT.sfx.tap(); backTo === 'stages' ? openStages(sel.u) : renderTitle(); };
$('#bColl').onclick = () => { DT.sfx.tap(); backTo = 'title'; renderColl(); };
$('#stColl').onclick = () => { DT.sfx.tap(); backTo = 'stages'; renderColl(); };
$('#cBack').onclick = () => { DT.sfx.tap(); backTo === 'stages' ? openStages(sel.u) : renderTitle(); };
$('#stBack').onclick = () => { DT.sfx.tap(); renderTitle(); };
DT.$$('.sndBtn').forEach(b => b.onclick = () => { DT.unlockAudio(); toggleSnd(); });

/* ================= 시작 ================= */
(function init() {
  if (WATCH) { watchStart(); return; }
  const q = DT.q; const g0 = +q.get('g'); if (g0 === 4 || g0 === 6) sel.g = g0; DT.grade = sel.g;
  if (q.has('p')) humans = Math.max(1, Math.min(4, +q.get('p') || 1));
  refreshSnd(); requestAnimationFrame(draw); renderTitle();
  try { CL.mount($('#clHost')); CL.ready(function (i) { if (i.grade && !q.get('g') && cur === 'title') { sel.g = i.grade; store.set('sel', sel); renderTitle(); } });
    CL.back(() => { if (cur === 'title') return false; if (cur === 'play') { if (B && !B.over) { pause(!DT.paused); return true; } DT.abort(); $('#resultBox').classList.remove('show'); openStages(sel.u); return true; } (cur === 'my' || cur === 'coll') && backTo === 'stages' ? openStages(sel.u) : renderTitle(); return true; }); } catch (e) {}
  window.__dt = { cEvent, jEvent, mEvent, qEvent, get B() { return B; }, sel, prog, startBoard, up, openStages, units, BOARDS, get coins() { return coins; } };
  const u = +q.get('u'); if (u >= 1 && u <= 12) { sel.u = u; openStages(u); }
  const bb = +q.get('b');
  if (q.has('testq') || q.has('testmini')) { show('play'); B = { g: sel.g, u: sel.u, b: 1, cfg: B4[0], N: 18, players: [], jumps: {}, tiles: [], reveal: {}, used: {} }; setTimeout(() => testPanel(q), 100); return; }
  if (bb >= 1 && bb <= 19 && u >= 1) { if (DT.AUTO && q.has('all')) { window.__log = []; let cb = bb; window.__chain = () => { if (cb >= NB) { document.title = 'ALLEND ' + window.__log.length + ' errs' + DT.errs.length; return; } cb++; setTimeout(() => startBoard(sel.g, sel.u, cb), 400); }; } else if (DT.AUTO) window.__log = []; startBoard(sel.g, sel.u, bb); }
})();
async function testPanel(q) {
  const g = sel.g, u = sel.u;
  if (q.has('testq')) { const kind = q.get('testq'); const spec = QG.gen(g, u, [kind], {}); await DT.askQ(spec, { time: 99, tag: '문제', noSay: true }); }
  else { await DT.runMini(q.get('testmini'), g, u, { slow: 5 }); }
}
})();
