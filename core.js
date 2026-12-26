/* 주사위 영어 여행 — 바탕(저장·시계·소리) */
(function () {
'use strict';
const DT = window.DT = {};
DT.$ = s => document.querySelector(s);
DT.$$ = s => Array.from(document.querySelectorAll(s));
DT.C = window.ENG_CONTENT;
DT.QG = window.QGEN.make(DT.C);
DT.rnd = DT.QG.rnd; DT.shuffle = DT.QG.shuffle;
DT.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const K = 'dice-trip:';
DT.store = {
  get(k, d) { try { const v = localStorage.getItem(K + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} }
};
window.onerror = (m, s, l) => { if (DT.AUTO) document.title = 'ERR ' + m + ' @' + l; if (DT.errs) DT.errs.push(m + '@' + l); };
DT.errs = [];
window.addEventListener('unhandledrejection', e => { if (e.reason && e.reason.abort) return; if (DT.AUTO) document.title = 'ERR ' + (e.reason && e.reason.message || e.reason); DT.errs.push(String(e.reason && e.reason.stack || e.reason)); });

const q = DT.q = new URLSearchParams(location.search);
DT.AUTO = q.has('auto') ? (q.get('auto') || 'good') : null;
DT.SLOWISH = DT.AUTO === 'slow' || DT.AUTO === 'mid';
DT.PACE = +q.get('pace') || 0;
DT.badStep = () => DT.AUTO === 'bad' || (DT.AUTO === 'mid' && Math.random() < .2);
DT.TS = DT.AUTO ? (+q.get('ts') || 6) : 1;
DT.paused = false; DT.RUN = 0; DT.gameTime = 0;
const ABORT = { abort: true }; DT.ABORT = ABORT;

/* ---------- 시계: 모든 기다림은 게임 시간(멈춤·배속 반영) ---------- */
let anims = []; const tickers = new Set();
DT.anim = (ms, fn) => new Promise((res, rej) => { anims.push({ t: 0, dur: Math.max(0.001, ms / 1000), fn, res, rej }); });
DT.sleep = ms => DT.anim(ms, null);
DT.reg = f => { tickers.add(f); return () => tickers.delete(f); };
DT.abort = () => { DT.RUN++; const a = anims; anims = []; a.forEach(x => x.rej(ABORT)); tickers.clear(); };
let last = performance.now();
setInterval(() => {
  const now = performance.now(); const dt = Math.min(0.1, (now - last) / 1000) * DT.TS; last = now;
  if (DT.paused) return;
  DT.gameTime += dt;
  const cur = anims; anims = [];
  cur.forEach(a => { a.t += dt; if (a.fn) a.fn(Math.min(1, a.t / a.dur)); if (a.t >= a.dur) a.res(); else anims.push(a); });
  Array.from(tickers).forEach(f => { try { f(dt); } catch (e) { if (DT.AUTO) document.title = 'ERR ' + e.message; DT.errs.push(e.stack); } });
}, 16);

/* ---------- 소리 ---------- */
let actx = null; DT.snd = DT.store.get('snd', true) !== false;
if (DT.AUTO || q.has('mute')) DT.snd = false;
function ac() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (actx && actx.state === 'suspended') actx.resume(); return actx; }
function tone(f, d, type, vol, delay) {
  if (!DT.snd) return; const a = ac(); if (!a) return;
  const t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.02);
}
DT.sfx = {
  tap() { tone(660, .06, 'triangle', .1); },
  roll() { for (let i = 0; i < 5; i++) tone(300 + Math.random() * 300, .05, 'square', .06, i * .07); },
  hop() { tone(520 + Math.random() * 60, .05, 'triangle', .08); },
  good() { const k = Math.pow(1.0595, Math.min(12, DT.curStreak || 0)); tone(660 * k, .1, 'triangle', .16); tone(880 * k, .14, 'triangle', .16, .09); tone(1175 * k, .18, 'triangle', .14, .18); if ((DT.curStreak || 0) >= 3) tone(1760 * k, .2, 'sine', .08, .27); },
  thump() { tone(110, .16, 'sine', .22); tone(70, .2, 'sine', .18, .03); },
  hopN(i) { tone(420 * Math.pow(1.0595, Math.min(14, i)), .05, 'triangle', .08); },
  tick() { tone(500 + Math.random() * 500, .03, 'square', .05); },
  bad() { tone(220, .18, 'sawtooth', .12); tone(165, .24, 'sawtooth', .12, .12); },
  coin() { tone(988, .06, 'square', .08); tone(1319, .12, 'square', .08, .06); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .2, 'triangle', .16, i * .12)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, .28, 'sine', .15, i * .16)); },
  boom() { tone(120, .3, 'sawtooth', .2); tone(90, .35, 'square', .12, .05); },
  card() { tone(880, .05, 'sine', .1); tone(1100, .08, 'sine', .1, .06); }
};
DT.unlockAudio = ac;
DT.setSnd = on => { DT.snd = on; DT.store.set('snd', on); };
let voice = null;
function pickVoice() { try { const v = speechSynthesis.getVoices(); voice = v.find(x => /^en[-_]US/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; } catch (e) {} }
try { speechSynthesis.onvoiceschanged = pickVoice; pickVoice(); } catch (e) {}
let silent = false, unhear = null; // 읽어 주기가 시작되지 않는 기기면 들을 말을 글자로 보여 줘요
DT.canSay = () => { try { return !!(DT.snd && !silent && window.speechSynthesis && speechSynthesis.getVoices().some(v => /^en/i.test(v.lang))); } catch (e) { return false; } };
DT.say = (text, rate) => {
  if (!DT.snd || !text) return; try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/＿+/g, ' blank '));
    u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = rate || (DT.grade === 4 ? .8 : .95); if (unhear) unhear();
    unhear = ENGR.hear(u, () => { silent = true; DT.$$('.lstxt').forEach(x => x.classList.add('show')); }, () => { silent = false; }); speechSynthesis.speak(u);
  } catch (e) {}
};
DT.stopSay = () => { try { if (unhear) unhear(); speechSynthesis.cancel(); } catch (e) {} };
})();
