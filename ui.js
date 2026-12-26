/* 주사위 영어 여행 — 문제 창과 미니게임 */
(function () {
'use strict';
const DT = window.DT, el = DT.el, rnd = DT.rnd, shuffle = DT.shuffle;
const SPK = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15 8a5 5 0 010 8M17.5 5.5a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
DT.SPK = SPK;
function btn(cls, html, fn) { const b = el('button', cls, html); b.type = 'button'; if (html === SPK) b.setAttribute('aria-label', '다시 듣기'); if (fn) b.addEventListener('pointerdown', e => { e.preventDefault(); if (b.disabled) return; DT.unlockAudio(); fn(e); }); if (fn) b.addEventListener('click', e => { if (e.detail === 0 && !b.disabled) fn(e); }); return b; }
DT.btn = btn;
const same = (a, b) => ENGR.core(a).toLowerCase() === ENGR.core(b).toLowerCase(); // The 와 the 처럼 똑같아 보이는 조각은 어느 것을 눌러도 맞아요
DT.maskTok = (ch, first) => { let t = String(ch).replace(/[.?!,]+$/, ''); if (ch === first && !/^I($|')/.test(t)) t = t[0].toLowerCase() + t.slice(1); return t; };
let pov = null, pcard = null;
function openPanel(cls) { pov = DT.$('#pov'); pcard = DT.$('#pcard'); pcard.className = 'pcard ' + (cls || ''); pcard.innerHTML = ''; pov.classList.add('show'); return pcard; }
DT.openPanel = openPanel;
DT.closePanel = () => { const p = DT.$('#pov'); if (p) p.classList.remove('show'); const c = DT.$('#pcard'); if (c) c.innerHTML = ''; };
function timerBar(card, cls) { const t = el('div', 'tbar ' + (cls || ''), '<i></i>'); card.appendChild(t); return t; }
function autoDrive(step, first, gap) { // 자동 시험용: 게임 시간으로 일정 간격마다 한 동작
  if (!DT.AUTO || DT.AUTO === 'idle') return () => {};
  const slow = DT.SLOWISH; let t = slow ? (DT.PACE ? 1.5 + Math.random() + (DT.readN || 0) / DT.PACE : 2.5 + Math.random() * 2.5) : (first == null ? .5 + Math.random() * .7 : first); const un = DT.reg(dt => { t -= dt; if (t <= 0) { t = (gap || .3) * (slow ? 3 : 1); step(); } }); return un;
}

/* ============ 문제 창 ============ */
DT.askQ = function (spec, o) {
  o = o || {}; const time = o.time || 10; DT.qn = (DT.qn || 0) + 1;
  return new Promise(resolve => {
    DT.readN = ENGR.extra([spec.prompt].concat(spec.cards ? spec.cards.map(c => c.t) : [], spec.answer || ''), 1, 999);
    const card = openPanel('q k-' + spec.kind + (spec.long ? ' long' : '') + (o.cls ? ' ' + o.cls : ''));
    card.appendChild(el('div', 'tag', o.tag || '문제'));
    const body = el('div', 'qbody'); card.appendChild(body);
    if (spec.big) body.appendChild(el('div', 'bigem', spec.big));
    if (spec.prompt) body.appendChild(el('div', 'ptxt' + (spec.prompt.length > 20 ? ' sm' : ''), spec.prompt));
    if (spec.pattern) body.appendChild(el('div', 'pat', spec.pattern));
    if (spec.sub) body.appendChild(el('div', 'sub', spec.sub));
    const sayBtn = spec.say ? btn('spk', SPK, () => DT.say(spec.say)) : null;
    if (sayBtn) { const sr = el('div', 'sayrow'); sr.appendChild(sayBtn); body.appendChild(sr);
      if (/^listen/.test(spec.kind)) { const tx = el('div', 'lstxt' + (DT.canSay() ? '' : ' show'), spec.say); const tg = btn('spk aa', 'Aa', () => tx.classList.toggle('show')); tg.setAttribute('aria-label', '글자로 보기'); sr.appendChild(tg); body.appendChild(tx); } }
    if (spec.emoji === 0 && spec.kind === 'tf') { /* 글자 모드 */ }
    let done = false, elapsed = 0, mistakes = 0, pos = 0, touched = false, unAuto = null, unTick = null; const wrongQ = DT.AUTO === 'bad' || (DT.AUTO === 'mid' && Math.random() < .25);
    const bar = timerBar(card); const fill = bar.firstChild;
    let oppBar = null; if (o.opp) { oppBar = el('div', 'tbar opp', '<i></i><span>' + (o.opp.name || '') + '</span>'); card.appendChild(oppBar); }
    function end(ok, timeout, lost) {
      if (done) return; done = true; if (unAuto) unAuto(); if (unTick) unTick();
      card.classList.add(ok ? 'good' : 'bad'); ok ? DT.sfx.good() : DT.sfx.bad();
      if (ok) { const bu = el('div', 'burst', ['⭐','✨','⭐','✨','⭐','✨','⭐','✨'].map((c, i) => '<i style="--a:' + (i * 45) + 'deg">' + c + '</i>').join('')); card.appendChild(bu); }
      const rush = !ok && !timeout && window.LIVE && LIVE.on && elapsed < 1.1 + .025 * String(spec.prompt || '').length; // 반 대결: 읽지 않고 눌러 틀리면 정답을 더 오래 봐요
      const fb = el('div', 'fb', ok ? (o.praise || '정답!') : (timeout ? (lost ? '앗, 먼저 당했어요' : '시간 끝!') : rush ? '천천히 읽고 골라요' : '아쉬워요')); card.appendChild(fb);
      if (!ok && spec.ans != null) card.appendChild(el('div', 'rightans', spec.kind === 'listenPic' ? spec.ans : (spec.answer || spec.ans)));
      if (!ok && spec.answer && !spec.ans) card.appendChild(el('div', 'rightans', spec.answer));
      let gone = false; const go = () => { if (gone) return; gone = true; resolve({ ok, timeout: !!timeout, lost: !!lost, idle: !!timeout && !touched }); };
      DT.sleep(ok ? 520 : rush ? 4200 : 1700).then(go, () => {});
      if (!ok && !rush && !DT.AUTO) setTimeout(() => { if (!gone) card.addEventListener('pointerdown', go, { once: true }); }, 900); // 정답을 읽었으면 눌러서 바로 다음으로
    }
    let optBtns = [], chipBtns = [], slots = [];
    const finishCard = (b, ok) => { optBtns.forEach(x => x.disabled = true); b.classList.add(ok ? 'ok' : 'no'); if (!ok) optBtns.forEach(x => { if (x.dataset.ok) x.classList.add('ok'); }); end(ok, false); };
    if (spec.cards) {
      const opts = el('div', 'opts n' + spec.cards.length + (spec.grid ? ' grid' : '') + (spec.letters ? ' letters' : '')); card.insertBefore(opts, bar);
      spec.cards.forEach(c => { const b = btn('opt' + (c.emoji ? ' emo' : ''), c.t, () => { if (done) return; DT.sfx.tap(); finishCard(b, c.ok); }); if (c.ok) b.dataset.ok = 1; opts.appendChild(b); optBtns.push(b); });
      unAuto = autoDrive(() => { if (done) return; const b = optBtns.find(x => wrongQ ? !x.dataset.ok : x.dataset.ok); if (b) b.dispatchEvent(new Event('pointerdown')); });
    } else if (spec.kind === 'tf') {
      const pair = el('div', 'tfpair', '<div class="tfl' + (spec.emoji ? ' emo' : '') + '">' + spec.left + '</div><div class="tfeq">=</div><div class="tfr">' + spec.en + '</div>'); body.appendChild(pair);
      const row = el('div', 'tfrow'); card.insertBefore(row, bar);
      ['O', 'X'].forEach(v => { const b = btn('tfb ' + (v === 'O' ? 'yes' : 'no'), v, () => { if (done) return; DT.sfx.tap(); row.querySelectorAll('button').forEach(x => x.disabled = true); const ok = v === spec.ans; b.classList.add(ok ? 'ok' : 'no2'); end(ok, false); }); b.dataset.v = v; if (v === spec.ans) b.dataset.ok = 1; row.appendChild(b); optBtns.push(b); });
      unAuto = autoDrive(() => { if (done) return; const b = optBtns.find(x => DT.badStep() ? !x.dataset.ok : x.dataset.ok); if (b) b.dispatchEvent(new Event('pointerdown')); });
    } else if (spec.chips) {
      const isSpell = spec.kind === 'spell'; const exp = isSpell ? spec.answer.split('') : spec.answer.split(' '); let paths = isSpell ? [{ t: exp, d: exp }] : ENGR.orders(exp);
      const line = el('div', 'slots' + (isSpell ? ' sp' : '')); exp.forEach(() => { const s = el('div', 'slot', ''); line.appendChild(s); slots.push(s); }); body.appendChild(line);
      const tray = el('div', 'chips' + (isSpell ? ' sp' : '')); card.insertBefore(tray, bar);
      spec.chips.forEach(ch => { const b = btn('ch', isSpell ? ch : DT.maskTok(ch, exp[0]), () => {
        if (done || b.disabled) return; touched = true; DT.sfx.tap();
        const go = paths.filter(p => same(p.t[pos], ch));
        if (go.length) { paths = go; for (let k = 0; k <= pos; k++) slots[k].textContent = paths[0].d[k]; slots[pos].classList.add('on'); b.disabled = true; b.classList.add('used'); pos++; if (pos >= exp.length) end(true, false); }
        else { mistakes++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 300); DT.sfx.bad(); if (mistakes >= 2) { b.classList.add('no'); end(false, false); } }
      }); b.dataset.t = ch; tray.appendChild(b); chipBtns.push(b); });
      let badClicks = 0;
      unAuto = autoDrive(() => { if (done) return; const left = chipBtns.filter(x => !x.disabled);
        if (wrongQ) { const w = left.find(x => !same(x.dataset.t, paths[0].t[pos])) || left[0]; if (w) w.dispatchEvent(new Event('pointerdown')); return; }
        const b = left.find(x => same(x.dataset.t, paths[0].t[pos])); if (b) b.dispatchEvent(new Event('pointerdown')); }, .6, .22);
    }
    if (spec.say && /^(listen|mean|first|spell|order|qa|tf)/.test(spec.kind) && !o.noSay) setTimeout(() => DT.say(spec.say), 250);
    unTick = DT.reg(dt => {
      if (done) return; elapsed += dt; const left = Math.max(0, time - elapsed); fill.style.width = (left / time * 100) + '%'; bar.classList.toggle('urgent', left < 3);
      if (oppBar) { oppBar.firstChild.style.width = Math.min(100, elapsed / o.opp.t * 100) + '%'; if (elapsed >= o.opp.t) { end(false, true, true); return; } }
      if (left <= 0) end(false, true);
    });
    if (o.onShow) o.onShow(card);
  });
};

/* ============ 미니게임 ============ */
const MINI = {};
DT.MINI_NAMES = { listenTap: '듣고 쏙', letterOrder: '글자 줄 세우기', wordOrder: '말 길 잇기', pairMatch: '짝 맞추기', memory: '뒤집어 짝', qaFire: '대답 배달', fake: '가짜 찾기', whack: '두더지 콕', trueFalse: 'O X 번개' };
const DUR = { listenTap: 24, letterOrder: 30, wordOrder: 30, pairMatch: 26, memory: 32, qaFire: 28, fake: 26, whack: 20, trueFalse: 22 };
const thr3 = (n, a, b, c) => n >= a ? 3 : n >= b ? 2 : n >= c ? 1 : 0;

DT.runMini = function (kind, g, u, o) {
  o = o || {};
  return new Promise(resolve => {
    const data = DT.QG.mini(kind, g, u); if (!data) { resolve(-1); return; }
    const card = openPanel('mini m-' + kind + ' g' + g);
    card.appendChild(el('div', 'tag mini', '미니게임 · ' + DT.MINI_NAMES[kind]));
    const body = el('div', 'mbody'); card.appendChild(body);
    const bar = timerBar(card); const fill = bar.firstChild;
    const dur = Math.round((DUR[kind] || 24) * (o.slow || 1)); let left = dur, done = false; const laters = [], drives = [];
    const A = { g, mode: data.mode, box: body, pen(s) { left -= s; bar.classList.add('hit'); setTimeout(() => bar.classList.remove('hit'), 250); }, later(s, f) { laters.push({ t: s, f }); }, say: DT.say, sfx: DT.sfx, auto: DT.AUTO,
      drive(step, f, g) { drives.push(autoDrive(() => { if (!done) step(); }, f, g)); }, left: () => left,
      fin(score) { if (done) return; done = true; unTick(); drives.forEach(f => f()); const ban = el('div', 'mres', score >= 3 ? '대성공!' : score >= 1 ? '좋아요!' : '아쉬워요'); card.appendChild(ban); score > 0 ? DT.sfx.good() : DT.sfx.bad(); DT.sleep(900).then(() => resolve(score), () => {}); } };
    const ctl = MINI[kind](data, A);
    const unTick = DT.reg(dt => {
      if (done) return; left -= dt; fill.style.width = Math.max(0, left / dur * 100) + '%'; bar.classList.toggle('urgent', left < 5);
      for (let i = laters.length - 1; i >= 0; i--) { laters[i].t -= dt; if (laters[i].t <= 0) { const f = laters[i].f; laters.splice(i, 1); f(); } }
      if (ctl.tick) ctl.tick(dt);
      if (left <= 0) A.fin(ctl.score());
    });
  });
};
const ck = (b, f) => btn('opt', b, f);

/* 듣고 쏙 */
MINI.listenTap = (d, A) => {
  let step = 0, hits = 0, locked = false, target = d.seq[0]; const dots = el('div', 'dots'); d.seq.forEach(() => dots.appendChild(el('i', ''))); A.box.appendChild(dots);
  const lt = el('div', 'lstxt' + (DT.canSay() ? '' : ' show'), target.en);
  const row = el('div', 'mrow'); row.appendChild(btn('spk lg', SPK, () => A.say(target.en))); row.appendChild(btn('spk aa', 'Aa', () => lt.classList.toggle('show'))); A.box.appendChild(row); A.box.appendChild(lt);
  const grid = el('div', 'grid g3'); A.box.appendChild(grid); const bs = [];
  d.cards.forEach((w, i) => { const b = btn('opt crd', d.mode === 'pic' ? '<span class="em">' + w.emoji + '</span>' : w.ko, () => {
    if (locked) return; locked = true; const ok = w === target; b.classList.add(ok ? 'ok' : 'no'); dots.children[step].className = ok ? 'ok' : 'no'; if (ok) { hits++; A.sfx.coin(); } else { A.sfx.bad(); bs[d.cards.indexOf(target)].classList.add('ok'); }
    A.later(.55, () => { step++; if (step >= d.seq.length) return A.fin(ctl.score()); target = d.seq[step]; lt.textContent = target.en; bs.forEach(x => x.className = 'opt crd'); locked = false; A.say(target.en); }); }); bs.push(b); grid.appendChild(b); });
  setTimeout(() => A.say(target.en), 300);
  A.drive(() => { if (locked) return; const t = DT.badStep() ? bs[(d.cards.indexOf(target) + 1) % 6] : bs[d.cards.indexOf(target)]; t.dispatchEvent(new Event('pointerdown')); }, .7, .5);
  const ctl = { score: () => thr3(hits, 5, 3, 1) }; return ctl;
};

/* 글자 줄 세우기 / 말 길 잇기 (칩 놀이 공통) */
function chipGame(d, A, isSpell) {
  let idx = 0, pos = 0, done = 0; const total = d.items.length; const dots = el('div', 'dots'); d.items.forEach(() => dots.appendChild(el('i', ''))); A.box.appendChild(dots);
  const hint = el('div', 'ptxt sm', ''); A.box.appendChild(hint); const line = el('div', 'slots' + (isSpell ? ' sp' : '')); A.box.appendChild(line); const tray = el('div', 'chips' + (isSpell ? ' sp' : '')); A.box.appendChild(tray);
  let exp = [], paths = [], chipBtns = [];
  function load() {
    const it = d.items[idx]; exp = isSpell ? it.answer.split('') : it.s.en.split(' '); paths = isSpell ? [{ t: exp, d: exp }] : ENGR.orders(exp); line.innerHTML = ''; tray.innerHTML = ''; chipBtns = []; pos = 0;
    hint.innerHTML = isSpell ? ((it.w.emoji ? '<span class="em">' + it.w.emoji + '</span> ' : '') + it.w.ko) : it.s.ko; A.say(isSpell ? it.w.en : it.s.en);
    const slots = exp.map(() => { const s = el('div', 'slot', ''); line.appendChild(s); return s; });
    it.chips.forEach(ch => { const b = btn('ch', isSpell ? ch : DT.maskTok(ch, exp[0]), () => { if (b.disabled) return; A.sfx.tap(); const go = paths.filter(p => same(p.t[pos], ch));
      if (go.length) { paths = go; for (let k = 0; k <= pos; k++) slots[k].textContent = paths[0].d[k]; slots[pos].classList.add('on'); b.disabled = true; b.classList.add('used'); pos++; if (pos >= exp.length) { done++; dots.children[idx].className = 'ok'; A.sfx.coin(); idx++; if (idx >= total) return A.later(.3, () => A.fin(ctl.score())); A.later(.5, load); } }
      else { A.pen(3); A.sfx.bad(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 300); } }); b.dataset.t = ch; tray.appendChild(b); chipBtns.push(b); });
  }
  load();
  A.drive(() => { const left = chipBtns.filter(x => !x.disabled); if (!left.length) return; const nx = paths[0].t[pos]; const b = DT.badStep() ? (left.find(x => !same(x.dataset.t, nx)) || left[0]) : left.find(x => same(x.dataset.t, nx)); if (b) b.dispatchEvent(new Event('pointerdown')); }, .8, .22);
  const ctl = { score: () => Math.min(3, Math.round(3 * done / total)) }; return ctl;
}
MINI.letterOrder = (d, A) => chipGame(d, A, true);
MINI.wordOrder = (d, A) => chipGame(d, A, false);

/* 짝 맞추기 */
MINI.pairMatch = (d, A) => {
  let selL = null, found = 0; const cols = el('div', 'pcols'); A.box.appendChild(cols); const L = el('div', 'pcol'), R = el('div', 'pcol'); cols.appendChild(L); cols.appendChild(R);
  const lb = [], rb = [], ls = shuffle(d.pairs.map((_, i) => i)), rs = shuffle(d.pairs.map((_, i) => i));
  ls.forEach(i => { const w = d.pairs[i]; const b = btn('opt crd' + (d.mode === 'pic' ? ' emo' : ''), d.mode === 'pic' ? w.emoji : w.ko, () => { if (b.classList.contains('gone')) return; A.sfx.tap(); lb.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); selL = i; A.say(w.en); }); b.dataset.i = i; L.appendChild(b); lb.push(b); });
  rs.forEach(i => { const w = d.pairs[i]; const b = btn('opt crd', w.en, () => { if (b.classList.contains('gone') || selL == null) return;
    if (selL === i) { found++; A.sfx.coin(); b.classList.add('gone'); lb.find(x => +x.dataset.i === i).classList.add('gone'); lb.forEach(x => x.classList.remove('sel')); selL = null; if (found >= d.pairs.length) A.later(.3, () => A.fin(ctl.score())); }
    else { A.pen(3); A.sfx.bad(); b.classList.add('shake'); lb.forEach(x => x.classList.remove('sel')); selL = null; setTimeout(() => b.classList.remove('shake'), 300); } }); b.dataset.i = i; R.appendChild(b); rb.push(b); });
  A.drive(() => { const i = d.pairs.findIndex((_, k) => !rb.find(x => +x.dataset.i === k).classList.contains('gone')); if (i < 0) return;
    const bd = DT.badStep(); const l = lb.find(x => +x.dataset.i === i); if (selL !== i && !bd) { l.dispatchEvent(new Event('pointerdown')); return; }
    if (bd) { if (selL == null) { l.dispatchEvent(new Event('pointerdown')); return; } const w = rb.find(x => !x.classList.contains('gone') && +x.dataset.i !== selL); (w || rb[0]).dispatchEvent(new Event('pointerdown')); return; }
    rb.find(x => +x.dataset.i === i).dispatchEvent(new Event('pointerdown')); }, .7, .25);
  const ctl = { score: () => found >= 4 ? 3 : found >= 3 ? 2 : found >= 2 ? 1 : 0 }; return ctl;
};

/* 뒤집어 짝 */
MINI.memory = (d, A) => {
  const cards = []; d.pairs.forEach((w, i) => { cards.push({ i, t: d.mode === 'pic' ? w.emoji : w.ko, emo: d.mode === 'pic' }); cards.push({ i, t: w.en }); });
  const order = shuffle(cards); let open = [], found = 0, lock = false; const grid = el('div', 'grid g4'); A.box.appendChild(grid); const bs = [];
  order.forEach((c, k) => { const b = btn('opt mem', '<span class="back">?</span><span class="face' + (c.emo ? ' emo' : '') + '">' + c.t + '</span>', () => {
    if (lock || b.classList.contains('up') || b.classList.contains('gone')) return; A.sfx.tap(); b.classList.add('up'); open.push(k);
    if (open.length === 2) { lock = true; const [a, z] = open; if (order[a].i === order[z].i) { found++; A.sfx.coin(); A.later(.45, () => { bs[a].classList.add('gone'); bs[z].classList.add('gone'); open = []; lock = false; if (found >= 4) A.fin(ctl.score()); }); }
      else { A.later(.8, () => { bs[a].classList.remove('up'); bs[z].classList.remove('up'); open = []; lock = false; }); } } }); bs.push(b); grid.appendChild(b); });
  const seen = {}; let autoI = 0;
  A.drive(() => { if (lock) return; const un = order.map((c, k) => k).filter(k => !bs[k].classList.contains('gone') && !bs[k].classList.contains('up'));
    if (DT.badStep()) { bs[un[0]].dispatchEvent(new Event('pointerdown')); return; }
    if (open.length === 1) { const m = un.find(k => order[k].i === order[open[0]].i && k !== open[0]); bs[m].dispatchEvent(new Event('pointerdown')); return; }
    const k = un[0]; bs[k].dispatchEvent(new Event('pointerdown')); }, .6, .35);
  const ctl = { score: () => found >= 4 ? 3 : found >= 3 ? 2 : found >= 2 ? 1 : 0 }; return ctl;
};

/* 대답 배달 */
MINI.qaFire = (d, A) => {
  let idx = 0, hits = 0, locked = false; const dots = el('div', 'dots'); d.items.forEach(() => dots.appendChild(el('i', ''))); A.box.appendChild(dots);
  const qb = el('div', 'ptxt', ''); A.box.appendChild(qb); const sub = el('div', 'sub', ''); A.box.appendChild(sub); const opts = el('div', 'opts n3 long'); A.box.appendChild(opts); let bs = [];
  function load() { const it = d.items[idx]; locked = false; qb.textContent = it.prompt; sub.textContent = it.sub || ''; opts.innerHTML = ''; bs = []; A.say(it.say);
    opts.className = 'opts long n' + it.cards.length;
    it.cards.forEach(c => { const b = btn('opt', c.t, () => { if (locked) return; locked = true; A.sfx.tap(); b.classList.add(c.ok ? 'ok' : 'no'); dots.children[idx].className = c.ok ? 'ok' : 'no'; if (c.ok) { hits++; A.sfx.coin(); } else { A.sfx.bad(); bs.forEach(x => { if (x.dataset.ok) x.classList.add('ok'); }); }
      A.later(.8, () => { idx++; if (idx >= d.items.length) A.fin(ctl.score()); else load(); }); }); if (c.ok) b.dataset.ok = 1; opts.appendChild(b); bs.push(b); }); }
  load();
  A.drive(() => { if (locked) return; const b = bs.find(x => DT.badStep() ? !x.dataset.ok : x.dataset.ok); if (b) b.dispatchEvent(new Event('pointerdown')); }, .8, .4);
  const ctl = { score: () => Math.min(3, hits) }; return ctl;
};

/* 가짜 찾기 */
MINI.fake = (d, A) => {
  let idx = 0, hits = 0, locked = false; const dots = el('div', 'dots'); d.rounds.forEach(() => dots.appendChild(el('i', ''))); A.box.appendChild(dots);
  A.box.appendChild(el('div', 'ptxt sm', d.mode === 'pic' ? '이름이 틀린 카드는?' : '말이 이상한 문장은?'));
  const grid = el('div', 'grid ' + (d.mode === 'pic' ? 'g3' : 'g1')); A.box.appendChild(grid); let bs = [];
  function load() { const r = d.rounds[idx]; locked = false; grid.innerHTML = ''; bs = [];
    r.cards.forEach(c => { const isFake = d.mode === 'pic' ? c.fake : c.ok; const b = btn('opt crd' + (d.mode === 'pic' ? '' : ' sent'), d.mode === 'pic' ? '<span class="em">' + c.emoji + '</span><small>' + c.label + '</small>' : c.t, () => {
      if (locked) return; locked = true; A.sfx.tap(); b.classList.add(isFake ? 'ok' : 'no'); dots.children[idx].className = isFake ? 'ok' : 'no'; if (isFake) { hits++; A.sfx.coin(); } else { A.sfx.bad(); bs.forEach(x => { if (x.dataset.f) x.classList.add('ok'); }); }
      A.later(.8, () => { idx++; if (idx >= d.rounds.length) A.fin(ctl.score()); else load(); }); }); if (isFake) b.dataset.f = 1; grid.appendChild(b); bs.push(b); }); }
  load();
  A.drive(() => { if (locked) return; const b = bs.find(x => DT.badStep() ? !x.dataset.f : x.dataset.f); if (b) b.dispatchEvent(new Event('pointerdown')); }, .9, .5);
  const ctl = { score: () => Math.min(3, hits) }; return ctl;
};

/* 두더지 콕 */
MINI.whack = (d, A) => {
  let hits = 0, target = d.words[0], spawn = .4, tLeft = 6; const holes = []; const pic = d.mode === 'pic';
  const pr = el('div', 'mrow'); const word = el('div', 'ptxt', ''); pr.appendChild(btn('spk lg', SPK, () => A.say(target.en))); pr.appendChild(word); A.box.appendChild(pr);
  const sc = el('div', 'hits', '0'); A.box.appendChild(sc); const grid = el('div', 'grid g3 holes'); A.box.appendChild(grid);
  function setTarget(w) { target = w; word.innerHTML = pic ? w.en : w.ko; A.say(w.en); tLeft = 6; }
  setTarget(target);
  for (let i = 0; i < 6; i++) { const h = { w: null, t: 0, b: null }; h.b = btn('hole', '<span class="mound"></span><span class="pop"></span>', () => {
    if (!h.w) return; if (h.w === target) { hits++; A.sfx.coin(); h.b.classList.add('hit'); setTimeout(() => h.b.classList.remove('hit'), 250); setTarget(d.words[(d.words.indexOf(target) + 1 + rnd(5)) % 6]); }
    else { hits = Math.max(0, hits - 1); A.sfx.bad(); h.b.classList.add('miss'); setTimeout(() => h.b.classList.remove('miss'), 250); } h.w = null; h.b.classList.remove('up'); sc.textContent = hits; }); h.b.setAttribute('aria-label', (i + 1) + '번 구멍'); holes.push(h); grid.appendChild(h.b); }
  const life = A.g === 4 ? 1.7 : 1.3;
  A.drive(() => { const h = holes.find(x => x.w && ((DT.badStep()) ? x.w !== target : x.w === target)); if (h) h.b.dispatchEvent(new Event('pointerdown')); }, .6, .22);
  const ctl = { score: () => thr3(hits, 5, 3, 1), tick(dt) {
    tLeft -= dt; if (tLeft <= 0) setTarget(d.words[rnd(6)]);
    holes.forEach(h => { if (h.w) { h.t -= dt; if (h.t <= 0) { h.w = null; h.b.classList.remove('up'); } } });
    spawn -= dt; if (spawn <= 0) { spawn = .75 + Math.random() * .35; const free = holes.filter(x => !x.w); if (free.length) { const h = free[rnd(free.length)]; const w = Math.random() < .5 ? target : d.words[rnd(6)]; h.w = w; h.t = life; h.b.querySelector('.pop').innerHTML = pic ? w.emoji : w.en; h.b.classList.add('up'); } } } };
  return ctl;
};

/* O X 번개 */
MINI.trueFalse = (d, A) => {
  let idx = 0, hits = 0, locked = false; const cnt = el('div', 'hits', '0 / ' + d.items.length); A.box.appendChild(cnt);
  const pair = el('div', 'tfpair', ''); A.box.appendChild(pair); const row = el('div', 'tfrow'); A.box.appendChild(row); const bs = [];
  function load() { const it = d.items[idx]; locked = false; pair.innerHTML = '<div class="tfl' + (it.emoji ? ' emo' : '') + '">' + it.left + '</div><div class="tfeq">=</div><div class="tfr">' + it.en + '</div>'; A.say(it.en); }
  ['O', 'X'].forEach(v => { const b = btn('tfb ' + (v === 'O' ? 'yes' : 'no'), v, () => { if (locked) return; const it = d.items[idx]; const ok = (v === it.ans); A.sfx.tap();
    if (ok) { hits++; A.sfx.coin(); cnt.textContent = hits + ' / ' + d.items.length; } else { A.pen(3); A.sfx.bad(); pair.classList.add('shake'); setTimeout(() => pair.classList.remove('shake'), 300); }
    locked = true; A.later(.2, () => { idx++; if (idx >= d.items.length) A.fin(ctl.score()); else load(); }); }); b.dataset.v = v; row.appendChild(b); bs.push(b); });
  load();
  A.drive(() => { if (locked) return; const it = d.items[idx]; const want = DT.badStep() ? (it.ans === 'O' ? 'X' : 'O') : it.ans; bs.find(x => x.dataset.v === want).dispatchEvent(new Event('pointerdown')); }, .6, .45);
  const ctl = { score: () => thr3(hits, 6, 4, 2) }; return ctl;
};

/* ============ 가게 ============ */
DT.ITEMS = { dice2: { name: '두 배 주사위', cost: 3, svg: '<svg viewBox="0 0 40 40"><rect x="2" y="12" width="20" height="20" rx="5" fill="#fff" stroke="#35405f" stroke-width="2"/><rect x="18" y="6" width="20" height="20" rx="5" fill="#fff" stroke="#35405f" stroke-width="2"/><circle cx="8" cy="18" r="2" fill="#35405f"/><circle cx="16" cy="26" r="2" fill="#35405f"/><circle cx="24" cy="12" r="2" fill="#35405f"/><circle cx="32" cy="20" r="2" fill="#35405f"/><circle cx="28" cy="16" r="2" fill="#35405f"/></svg>' },
  shield: { name: '방패', cost: 2, svg: '<svg viewBox="0 0 40 40"><path d="M20 4l14 5v10c0 9-6 15-14 18C12 34 6 28 6 19V9z" fill="#5aa8ff" stroke="#264a8a" stroke-width="2.4"/><path d="M20 10v22c-5-2-9-7-9-13V12z" fill="#9fd0ff"/></svg>' },
  swap: { name: '자리 바꾸기', cost: 3, svg: '<svg viewBox="0 0 40 40"><path d="M8 14h20l-5-5M32 26H12l5 5" fill="none" stroke="#e0527d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' } };
DT.shopPanel = function (p, maxItem) {
  return new Promise(resolve => {
    const card = openPanel('shop'); card.appendChild(el('div', 'tag shop', '가게')); const star = el('div', 'shopstar', '★ ' + p.score); card.appendChild(star);
    const row = el('div', 'shoprow'); card.appendChild(row); const bar = timerBar(card, 'shopbar'); let t = 0, done = false;
    const upd = () => { star.textContent = '★ ' + p.score; Array.from(row.children).forEach(b => { const k = b.dataset.k; b.querySelector('.own').textContent = '×' + p.items[k]; b.classList.toggle('dim', p.score < DT.ITEMS[k].cost || p.items[k] >= maxItem); }); };
    const live = !!(window.LIVE && LIVE.on), max = live ? 5 : 8; // 반 대결에서는 자리 바꾸기를 팔지 않고 빨리 닫혀요
    Object.keys(DT.ITEMS).filter(k => !live || k !== 'swap').forEach(k => { const it = DT.ITEMS[k]; const b = btn('sitem', '<div class="ic">' + it.svg + '</div><b>' + it.name + '</b><span class="pr">★ ' + it.cost + '</span><span class="own"></span>', () => {
      if (p.score < it.cost || p.items[k] >= maxItem) { DT.sfx.bad(); return; } p.score -= it.cost; p.items[k]++; DT.sfx.coin(); t = 0; upd(); if (DT.onScore) DT.onScore(); }); b.dataset.k = k; row.appendChild(b); });
    const out = btn('big go', '나가기', () => { if (done) return; done = true; un(); resolve(); }); card.appendChild(out); upd();
    const un = DT.reg(dt => { if (done) return; t += dt; bar.firstChild.style.width = Math.max(0, 100 - t / max * 100) + '%'; if (t >= max) { done = true; un(); resolve(); } });
    if (DT.AUTO && DT.AUTO !== 'idle') { setTimeout(() => { const k = p.score >= 2 && !p.items.shield ? 'shield' : null; if (k) row.querySelector('[data-k=shield]').dispatchEvent(new Event('pointerdown')); setTimeout(() => out.dispatchEvent(new Event('pointerdown')), 200); }, 150); }
  });
};
DT.choice2 = function (title, a, b, defaultA, secs) { // 지름길 등 두 갈래 선택
  return new Promise(resolve => {
    const card = openPanel('choice'); card.appendChild(el('div', 'tag', title)); const row = el('div', 'crow'); card.appendChild(row); let done = false, t = 0; const bar = timerBar(card);
    const fin = v => { if (done) return; done = true; un(); resolve(v); };
    row.appendChild(btn('big yes', a, () => fin(true))); row.appendChild(btn('big', b, () => fin(false)));
    const un = DT.reg(dt => { t += dt; bar.firstChild.style.width = Math.max(0, 100 - t / (secs || 5) * 100) + '%'; if (t >= (secs || 5)) fin(defaultA); });
    if (DT.AUTO && DT.AUTO !== 'idle') setTimeout(() => fin(true), 150);
  });
};
})();
