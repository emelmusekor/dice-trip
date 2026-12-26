/* 문제 만들기 (순수 함수 — 화면 없음). 낱말·문장은 content.js 에 있는 것만 쓰고, 조각·빈칸·섞기는 거기서 파생해요. */
(function (root) {
'use strict';
const rnd = n => Math.floor(Math.random() * n);
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
const koTok = s => String(s).replace(/\(.*?\)/g, '').split(/[,\s.?!]+/).map(x => x.trim()).filter(Boolean);
const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function wordConflict(a, b) {
  const x = a.en.toLowerCase(), y = b.en.toLowerCase();
  if (x === y) return true;
  if (new RegExp('\\b' + esc(y) + '\\b').test(x) || new RegExp('\\b' + esc(x) + '\\b').test(y)) return true;
  if (a.ko === b.ko || a.ko.includes(b.ko) || b.ko.includes(a.ko)) return true;
  const t = koTok(a.ko), u = koTok(b.ko);
  if (t.some(z => u.includes(z))) return true;
  if (a.emoji && a.emoji === b.emoji) return true;
  return false;
}
const E = root.ENGR || (typeof globalThis !== 'undefined' && globalThis.ENGR);
const picClash = (a, b) => wordConflict(a, b) || E.near(a.en, b.en); // 그림으로 보여 줄 때는 헷갈리는 짝도 피해요
const isI = t => /^I($|')/.test(t);
const strip = t => t.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
const lower = s => s.toLowerCase();

const koSame = (a, b) => { const x = koTok(a), y = koTok(b); return x.every(t => y.includes(t)) || y.every(t => x.includes(t)); }; // 우리말 뜻이 거의 같은 문장

function make(C) {
  const units = g => C['g' + g];
  function ctx(g, u) {
    const U = units(g)[u - 1];
    const W = U.words.map(w => Object.assign({ u }, w));
    const S = U.sentences.map(s => Object.assign({ u }, s));
    const Q = U.qa;
    const GW = []; units(g).forEach((x, i) => x.words.forEach(w => GW.push(Object.assign({ u: i + 1 }, w))));
    const GS = []; units(g).forEach((x, i) => x.sentences.forEach(s => GS.push(Object.assign({ u: i + 1 }, s))));
    const GQ = []; units(g).forEach((x, i) => x.qa.forEach(q => GQ.push(Object.assign({ u: i + 1 }, q))));
    return { g, u, U, W, S, Q, GW, GS, GQ, N: g === 4 ? 3 : 4 };
  }
  // 서로 뜻이 겹치지 않는 낱말 n개 (w 와도 안 겹침)
  function distract(c, w, n, needEmoji, extraOK) {
    const out = [];
    const pools = [shuffle(c.W), shuffle(c.GW)];
    for (const pool of pools) for (const x of pool) {
      if (out.length >= n) break;
      if (x.en === w.en || wordConflict(w, x)) continue;
      if (needEmoji && !x.emoji) continue;
      if (needEmoji && (E.vague(x.en) || E.near(w.en, x.en) || out.some(y => E.near(y.en, x.en)))) continue;
      if (extraOK && !extraOK(x)) continue;
      if (out.some(y => wordConflict(y, x))) continue;
      out.push(x);
    }
    return out;
  }
  const spellable = (w, g) => /^[A-Za-z ]+$/.test(w.en) && w.en.replace(/ /g, '').length >= 3 && w.en.replace(/ /g, '').length <= (g === 4 ? 7 : 12);
  const tokens = s => s.en.split(' ');
  function scrambleList(arr, same) {
    if (arr.length < 2) return arr.slice();
    for (let k = 0; k < 30; k++) { const r = shuffle(arr); if (r.join('\u0001') !== arr.join('\u0001')) return r; }
    return arr.slice();
  }
  const opt = (t, ok, extra) => Object.assign({ t: typeof t === 'string' ? t.replace(/^\([^)]*\)\s*/, '') : t, ok: !!ok }, extra || {});

  /* ----- 문제 종류별 만들기: 못 만들면 null ----- */
  const K = {};
  K.listenPic = (c, w) => { if (!w.emoji || E.vague(w.en)) return null; const d = distract(c, w, c.N - 1, true); if (d.length < c.N - 1) return null;
    return { kind: 'listenPic', say: w.en, key: 'w:' + w.en, prompt: '', ans: w.en, cards: shuffle([opt(w.emoji, true, { emoji: 1 })].concat(d.map(x => opt(x.emoji, false, { emoji: 1 })))), grid: 1 }; };
  K.listenKo = (c, w) => { const d = distract(c, w, c.N - 1); if (d.length < c.N - 1) return null;
    return { kind: 'listenKo', say: w.en, key: 'w:' + w.en, prompt: '', ans: w.ko, cards: shuffle([opt(w.ko, true)].concat(d.map(x => opt(x.ko, false)))) }; };
  K.mean = (c, w) => { const d = distract(c, w, c.N - 1); if (d.length < c.N - 1) return null;
    return { kind: 'mean', say: w.en, key: 'w:' + w.en, prompt: w.en, emoji: w.emoji || '', ans: w.ko, cards: shuffle([opt(w.ko, true)].concat(d.map(x => opt(x.ko, false)))) }; };
  K.meanRev = (c, w) => { const d = distract(c, w, c.N - 1); if (d.length < c.N - 1) return null;
    return { kind: 'meanRev', key: 'w:' + w.en, prompt: w.ko, ans: w.en, cards: shuffle([opt(w.en, true)].concat(d.map(x => opt(x.en, false)))) }; };
  K.pic = (c, w) => { if (!w.emoji) return null; const d = distract(c, w, c.N - 1, false, x => !E.near(w.en, x.en)); if (d.length < c.N - 1) return null;
    if (Math.random() < .6 && d.every(x => x.en.length < w.en.length)) { const l = distract(c, w, 1, false, x => x.en.length >= w.en.length && !E.near(w.en, x.en) && !d.some(y => wordConflict(y, x) || E.near(y.en, x.en)))[0]; if (l) d[d.length - 1] = l; } // 정답만 길면 길이로 찍을 수 있어서, 하나는 정답만큼 긴 낱말로
    return { kind: 'pic', key: 'w:' + w.en, prompt: E.vague(w.en) ? w.ko : '', // 뜻이 바로 안 떠오르는 그림에는 우리말을 붙여요
      big: w.emoji, ans: w.en, cards: shuffle([opt(w.en, true)].concat(d.map(x => opt(x.en, false)))) }; };
  K.first = (c, w) => { const a = w.en; if (!/^[A-Za-z]/.test(a)) return null; const L = lower(a[0]);
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('').filter(x => x !== L);
    const pool = shuffle(c.GW.map(x => lower(x.en[0])).filter(x => /[a-z]/.test(x) && x !== L)); const ds = [];
    pool.concat(shuffle(alphabet)).forEach(x => { if (ds.length < c.N - 1 && !ds.includes(x) && x !== L) ds.push(x); });
    return { kind: 'first', say: null, key: 'w:' + w.en, prompt: w.ko, big: w.emoji || '', pattern: '＿' + a.slice(1), ans: L, cards: shuffle([opt(L, true)].concat(ds.map(x => opt(x, false)))), letters: 1 }; };
  K.missing = (c, w) => { const a = w.en; if (!/^[A-Za-z]+$/.test(a) || a.length < 3) return null; const i = 1 + rnd(a.length - 1); const L = lower(a[i]);
    const vow = 'aeiou', cons = 'bcdfghjklmnprstw'; const set = vow.includes(L) ? vow : cons; const ds = [];
    shuffle(set.split('')).forEach(x => { if (ds.length < c.N - 1 && x !== L && !ds.includes(x)) ds.push(x); });
    return { kind: 'missing', key: 'w:' + w.en, prompt: w.ko, big: w.emoji || '', pattern: a.slice(0, i) + '＿' + a.slice(i + 1), ans: L, cards: shuffle([opt(L, true)].concat(ds.map(x => opt(x, false)))), letters: 1 }; };
  K.spell = (c, w) => { if (!spellable(w, c.g)) return null; const a = w.en.replace(/ /g, '').toLowerCase(); const ch = a.split('');
    if (new Set(ch).size < 2) return null;
    return { kind: 'spell', key: 'w:' + w.en, say: w.en, prompt: w.ko, big: w.emoji || '', answer: a, chips: scrambleList(ch) }; };
  K.tf = (c, w) => { const truth = Math.random() < .5; const em = !!w.emoji && !E.vague(w.en); const d = distract(c, w, 1, em)[0]; if (!d) return null;
    return { kind: 'tf', key: 'w:' + w.en, say: w.en, left: em ? (truth ? w.emoji : d.emoji) : (truth ? w.ko : d.ko), emoji: em ? 1 : 0, en: w.en, truth, ans: truth ? 'O' : 'X' }; };
  K.sentKo = (c, s) => { const d = shuffle(c.S).filter(x => x.en !== s.en && x.ko !== s.ko && !koSame(x.ko, s.ko)); if (d.length < c.N - 1) return null;
    return { kind: 'sentKo', say: s.en, key: 's:' + s.en, prompt: s.en, ans: s.ko, cards: shuffle([opt(s.ko, true)].concat(d.slice(0, c.N - 1).map(x => opt(x.ko, false)))), long: 1 }; };
  K.listenSent = (c, s) => { const q = K.sentKo(c, s); if (!q) return null; q.kind = 'listenSent'; q.prompt = ''; q.auto = 0; return q; };
  K.sentEn = (c, s) => { const d = shuffle(c.S).filter(x => x.en !== s.en && x.ko !== s.ko && !koSame(x.ko, s.ko)); if (d.length < c.N - 1) return null;
    return { kind: 'sentEn', key: 's:' + s.en, prompt: s.ko, ans: s.en, cards: shuffle([opt(s.en, true)].concat(d.slice(0, c.N - 1).map(x => opt(x.en, false)))), long: 1 }; };
  K.order = (c, s) => { const t = tokens(s); if (t.length < (c.g === 4 ? 2 : 3) || t.length > 9) return null; if (new Set(t).size < 2) return null;
    return { kind: 'order', key: 's:' + s.en, say: s.en, prompt: s.ko, answer: s.en, chips: scrambleList(t) }; };
  // 문장 가운데서도 대문자로 쓰는 말(요일·이름 등)
  const PROPER = {}; ['g4', 'g6'].forEach(g => C[g].forEach(U => { U.words.forEach(w => { if (/^[A-Z][a-z]+$/.test(w.en)) PROPER[w.en] = 1; });
    U.sentences.forEach(s => { const t = tokens(s); t.forEach((x, i) => { const w = strip(x); if (i > 0 && !/[.?!]$/.test(t[i - 1]) && /^[A-Z][a-z]+$/.test(w)) PROPER[w] = 1; }); }); }));
  const plain = x => { const w = strip(x); return PROPER[w] || isI(w) ? w : lower(w); };
  K.blank = (c, s) => {
    const t = tokens(s); const wordsLow = c.W.map(w => lower(w.en));
    let idx = -1, choices = null;
    const capOf = x => /^[A-Z]/.test(x);
    const ci = t.map((x, i) => i).filter(i => wordsLow.includes(lower(strip(t[i]))));
    shuffle(ci).some(i => { const w = c.W.find(x => lower(x.en) === lower(strip(t[i])));
      const sk = koTok(s.ko); const d = distract(c, w, c.N - 1, false, x => !koTok(x.ko).some(z => sk.includes(z)) && !/ /.test(x.en) && capOf(x.en) === capOf(w.en)); if (d.length < c.N - 1 || / /.test(w.en)) return false;
      idx = i; choices = [w.en].concat(d.map(x => x.en)); return true; });
    if (idx < 0) {
      const mine = t.map(plain); const pool = shuffle([...new Set(c.S.flatMap(x => tokens(x).map(plain)))]).filter(x => x && !mine.includes(x) && !isI(x));
      const cand = shuffle(t.map((x, i) => i).filter(i => strip(t[i]).length >= 2 && !isI(strip(t[i]))));
      for (const i of cand) { const w = plain(t[i]), same = pool.filter(x => capOf(x) === capOf(w)); if (same.length >= c.N - 1) { idx = i; choices = [w].concat(same.slice(0, c.N - 1)); break; } }
    }
    if (idx < 0) return null;
    const cap = idx === 0; const fix = x => cap ? x[0].toUpperCase() + x.slice(1) : x;
    const cut = t.slice(); const tk = t[idx]; const pre = tk.match(/^[^A-Za-z']*/)[0], suf = tk.match(/[^A-Za-z']*$/)[0]; cut[idx] = pre + '＿＿＿' + suf;
    if (new Set(choices).size !== choices.length) return null;
    const right = fix(choices[0]);
    return { kind: 'blank', key: 's:' + s.en, say: null, prompt: cut.join(' '), sub: s.ko, ans: right, cards: shuffle([opt(right, true)].concat(choices.slice(1).map(x => opt(fix(x), false)))), long: 1 };
  };
  K.qa = (c, item) => {
    const same = new Set(c.GQ.filter(x => x.q === item.q).map(x => x.a));
    let wrong = (item.wrong || []).concat(shuffle(c.GQ.map(x => x.a)));
    wrong = wrong.filter(a => !same.has(a) && a !== item.a && !E.fits(item.q, a)); // 질문에 맞는 대답이 될 수 있으면 빼요
    const ds = []; wrong.forEach(a => { if (ds.length < c.N - 1 && !ds.includes(a)) ds.push(a); });
    if (ds.length < c.N - 1) return null;
    return { kind: 'qa', key: null, say: item.q, prompt: item.q, sub: c.g === 4 ? item.ko[0] : '', ans: item.a, cards: shuffle([opt(item.a, true)].concat(ds.map(x => opt(x, false)))), long: 1 };
  };
  K.spot = (c) => {
    const all3 = c.S.filter(s => tokens(s).length >= 3); let pool = shuffle(all3.filter(s => { const t = tokens(s); return t.length <= 8 && new Set(t).size >= 2 && !/[,.?!]\s/.test(s.en); })); if (!pool.length || all3.length < 3) return null; // 쉼표 있는 문장은 섞으면 쉼표가 빠져 바로 드러나요
    const all = new Set(c.GS.map(x => x.en));
    for (let k = 0; k < 10; k++) {
      const bad = pool[0], t = tokens(bad); const term = (bad.en.match(/[.?!]$/) || [''])[0];
      const bare = t.map((x, i) => { x = x.replace(/[.?!,]+$/, ''); return i === 0 && !isI(x) && !PROPER[x] ? x[0].toLowerCase() + x.slice(1) : x; });
      let sh = ''; for (let z = 0; z < 24; z++) { sh = scrambleList(bare).join(' '); if (/^[A-Za-z]/.test(sh) && !E.alsoOK(bad.en, sh)) break; sh = ''; }
      if (!/^[A-Za-z]/.test(sh)) { pool.push(pool.shift()); continue; }
      sh = sh[0].toUpperCase() + sh.slice(1) + term;
      if (sh === bad.en || all.has(sh) || E.alsoOK(bad.en, sh)) { pool.push(pool.shift()); continue; }
      const cards = shuffle([opt(sh, true)].concat(shuffle(all3.filter(x => x !== bad)).slice(0, 2).map(x => opt(x.en, false))));
      return { kind: 'spot', key: 's:' + bad.en, say: null, prompt: '이상한 문장은?', ans: sh, cards, long: 1, orig: bad.en };
    }
    return null;
  };

  // 종류 이름 → 어떤 재료를 쓰는지
  const W_KINDS = ['listenPic', 'listenKo', 'mean', 'meanRev', 'pic', 'first', 'missing', 'spell', 'tf'];
  const S_KINDS = ['listenSent', 'sentKo', 'sentEn', 'order', 'blank'];
  function makeQ(c, kind, item) { try { return K[kind] ? K[kind](c, item) : null; } catch (e) { return null; } }
  function item(c, kind, usedKeys) {
    const ws = W_KINDS.includes(kind), qa = kind === 'qa', sp = kind === 'spot';
    if (sp) return K.spot(c);
    const list = qa ? shuffle(c.Q) : shuffle(ws ? c.W : c.S);
    list.sort((a, b) => ((usedKeys && usedKeys[(ws ? 'w:' : 's:') + a.en]) || 0) - ((usedKeys && usedKeys[(ws ? 'w:' : 's:') + b.en]) || 0));
    if (qa) { list.sort((a, b) => ((usedKeys && usedKeys['q:' + a.a]) || 0) - ((usedKeys && usedKeys['q:' + b.a]) || 0)); }
    for (const it of list) { const q = K[kind](c, it); if (q) { if (qa) q.useKey = 'q:' + it.a; else q.useKey = (ws ? 'w:' : 's:') + it.en; return q; } }
    return null;
  }
  // 못 만들면 다음 종류로
  function gen(g, u, kinds, usedKeys) {
    const c = ctx(g, u);
    for (const k of kinds) { const q = item(c, k, usedKeys); if (q) { q.ctxKey = k; return q; } }
    return item(c, 'mean', usedKeys) || item(c, 'meanRev', usedKeys);
  }

  /* ----- 미니게임 재료 ----- */
  const M = {};
  const emoWords = c => { const a = []; c.W.filter(w => w.emoji && !E.vague(w.en)).forEach(w => { if (!a.some(x => picClash(x, w))) a.push(w); }); shuffle(c.GW).forEach(w => { if (a.length < 8 && w.emoji && !E.vague(w.en) && !a.some(x => picClash(x, w))) a.push(w); }); return a; };
  function pickSet(c, pool, n, needEmoji) { const out = []; shuffle(pool).concat(shuffle(c.GW)).forEach(w => { if (out.length < n && (!needEmoji || (w.emoji && !E.vague(w.en))) && !out.some(x => (needEmoji ? picClash : wordConflict)(x, w))) out.push(w); }); return out; }
  M.listenTap = c => { // 카드 6장, 들려주는 차례 5개
    const pic = c.g === 4; let pool = pic ? emoWords(c) : c.W.slice();
    const cards = []; shuffle(pool).forEach(w => { if (cards.length < 6 && !cards.some(x => wordConflict(x, w))) cards.push(w); });
    if (cards.length < 6) shuffle(c.GW).forEach(w => { if (cards.length < 6 && (!pic || (w.emoji && !E.vague(w.en))) && !cards.some(x => (pic ? picClash : wordConflict)(x, w))) cards.push(w); });
    const seq = []; for (let i = 0; i < 6; i++) { let t; do { t = cards[rnd(cards.length)]; } while (seq.length && seq[seq.length - 1] === t); seq.push(t); }
    return { mode: pic ? 'pic' : 'ko', cards, seq };
  };
  M.letterOrder = c => { const ws = shuffle(c.W.filter(w => spellable(w, c.g))); const a = ws.slice(0, 3).map(w => ({ w, answer: w.en.replace(/ /g, '').toLowerCase(), chips: null })); a.forEach(x => { x.chips = scrambleList(x.answer.split('')); }); return { items: a }; };
  M.wordOrder = c => { const ss = shuffle(c.S.filter(s => { const t = tokens(s); return t.length >= (c.g === 4 ? 2 : 3) && t.length <= (c.g === 4 ? 4 : 7) && new Set(t).size >= 2; })); if (ss.length < 2) return null; return { items: ss.slice(0, 2).map(s => ({ s, chips: scrambleList(tokens(s)) })) }; };
  M.pairMatch = c => { const pic = c.g === 4; const pool = shuffle(pic ? emoWords(c) : c.W); const a = []; pool.forEach(w => { if (a.length < 4 && !a.some(x => wordConflict(x, w))) a.push(w); }); if (a.length < 4) return null; return { mode: pic ? 'pic' : 'ko', pairs: a }; };
  M.memory = c => { const m = M.pairMatch(c); return m; };
  M.qaFire = c => { const items = []; const qs = shuffle(c.Q); for (const it of qs) { const q = K.qa(c, it); if (q && items.length < 3) items.push(q); } return items.length >= 2 ? { items } : null; };
  M.fake = c => {
    const rounds = [];
    if (c.g === 4) {
      const pool = emoWords(c);
      for (let r = 0; r < 3; r++) {
        const six = pickSet(c, pool, 6, true); if (six.length < 6) return null;
        const fi = rnd(6); const other = distract(c, six[fi], 1, true, x => !six.some(y => y.en === x.en))[0] || shuffle(six.filter((x, i) => i !== fi))[0];
        rounds.push({ cards: six.map((w, i) => ({ emoji: w.emoji, label: i === fi ? other.en : w.en, fake: i === fi })) });
      }
    } else {
      for (let r = 0; r < 3; r++) { const q = K.spot(c); if (!q) return null; rounds.push({ cards: q.cards.concat([]), long: 1 }); }
    }
    return { mode: c.g === 4 ? 'pic' : 'sent', rounds };
  };
  M.whack = c => { const pic = c.g === 4; const set = pickSet(c, pic ? emoWords(c) : c.W, 6, pic); if (set.length < 6) return null; return { mode: pic ? 'pic' : 'ko', words: set }; };
  M.trueFalse = c => { const items = []; const ws = shuffle(c.W); for (const w of ws) { const q = K.tf(c, w); if (q && items.length < 8) items.push(q); } return items.length >= 5 ? { items } : null; };

  function miniOK(kind, g, u) { const c = ctx(g, u); try { return !!M[kind](c); } catch (e) { return false; } }
  function mini(kind, g, u) { return M[kind](ctx(g, u)); }

  return { ctx, K, M, gen, item, makeQ, mini, miniOK, W_KINDS, S_KINDS, shuffle, rnd, wordConflict, spellable, tokens, strip, units };
}
const api = { make, shuffle, rnd };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QGEN = api;
})(typeof window !== 'undefined' ? window : globalThis);
