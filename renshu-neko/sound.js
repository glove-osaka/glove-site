// 曲（いただいた歌）と、効果音（その場で合成）
// 曲は最初のタップから流し続け、場面が変わっても止めない。前足にさわると、次の拍でサビに入る
//   song_pre ＝出だし → 静かな歌 → 盛り上がり → 一度静まる（サビの直前まで。51.26秒から先は予備）
//   song_main＝サビから終わりまで（元の曲のまま）
const Snd = (() => {
  const BAR = 3.2, FIRST = .06, END = { pre: 74, main: 113.9 }; // 1小節の秒数、最初の拍の位置、曲の長さ
  const MOOD = { story: 1, plea: .95, joy: 1, letter: .7 };
  let ac, out, bus, moodG, on = true, vol = MUSIC / 100, mood = 1, cur = null, want = false, purrG; const song = {};
  // さわる前に読み込んで、すぐ鳴らせるようにしておく
  const load = async n => { try { const r = await fetch('assets/song_' + n + '.mp3'); if (!r.ok) return; const a = await r.arrayBuffer(), O = window.OfflineAudioContext || window.webkitOfflineAudioContext, o = new O(2, 1, 44100); song[n] = await new Promise((y, x) => { const p = o.decodeAudioData(a, y, x); p && p.catch && p.catch(x); }); } catch { /* 曲が読めない時は、効果音だけで進む */ } };
  load('pre').then(() => { if (want && !cur) play(); return load('main'); });
  function start() {
    if (ac) { ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); out = ac.createGain(); out.gain.value = on ? .9 : 0; out.connect(ac.destination); bus = ac.createGain(); bus.gain.value = vol; bus.connect(out); moodG = ac.createGain(); moodG.gain.value = mood; moodG.connect(bus); ac.resume(); setInterval(tick, 300);
  }
  function put(n, at, fade) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = song[n]; s.connect(g).connect(moodG); g.gain.setValueAtTime(fade ? 0 : .62, at); if (fade) g.gain.linearRampToValueAtTime(.62, at + fade); s.start(at); return { n, s, g, t0: at }; }
  function out1(c, at, sec) { const { s, g } = c; g.gain.cancelScheduledValues(at); g.gain.setValueAtTime(.62, at); g.gain.linearRampToValueAtTime(0, at + sec); try { s.stop(at + sec + .05); } catch { /* もう止まっている */ } }
  function play() { want = true; if (ac && song.pre && !cur) cur = put('pre', ac.currentTime + .03, .2); }
  function rest() { want = false; if (cur) { out1(cur, ac.currentTime, 1.2); cur = null; } } // もう一度見る時だけ使う
  // サビへ。拍（2拍ごと）に合わせて切り替え、切り替わるまでの時間（ミリ秒）を返す
  function chorus() {
    if (!ac || !song.main || ac.state !== 'running') return 300; const t = ac.currentTime; if (cur && cur.n === 'main') return 0; let at = t + .3;
    if (cur) { const p = at - cur.t0 - FIRST, h = BAR / 2; at += (h - ((p % h) + h) % h) % h; out1(cur, at - .03, .05); } cur = put('main', at - .025); want = true; return (at - t) * 1000;
  }
  function tick() { if (cur && ac.currentTime > cur.t0 + END[cur.n] - 4 && song.pre) cur = put('pre', cur.t0 + END[cur.n] - 2, .3); } // 終わりの余韻に重ねて、頭へ
  function feel(m) { mood = MOOD[m]; if (moodG) moodG.gain.setTargetAtTime(mood, ac.currentTime, .9); }
  // 曲の、その秒数になるまでの時間（ミリ秒）。過ぎていれば0
  const till = p => cur && cur.n === 'pre' && ac.state === 'running' ? Math.max(0, cur.t0 + p - ac.currentTime) * 1000 : 0;
  // 次の小節の頭までの時間（ミリ秒）。場面を曲に合わせるために使う
  function toBar() { if (!cur || ac.state !== 'running') return 0; const p = ac.currentTime - cur.t0 - FIRST, d = BAR - ((p % BAR) + BAR) % BAR; return d * 1000; }
  let nb; const noise = () => { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; return s; };
  function scratch(ms, v = .11) { // 鉛筆を走らせる音
    if (!ac) return; const s = noise(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime, n = Math.ceil(ms / 95);
    b.type = 'bandpass'; b.Q.value = .9; g.gain.value = 0;
    for (let i = 0; i < n; i++) { const a = t + i * .095; b.frequency.setValueAtTime(i % 2 ? 3300 : 2500, a); g.gain.setValueAtTime(.001, a); g.gain.linearRampToValueAtTime(v * (.7 + Math.random() * .3), a + .035); g.gain.linearRampToValueAtTime(.001, a + .09); }
    s.connect(b).connect(g).connect(out); s.start(t); s.stop(t + ms / 1000 + .1);
  }
  function wash(ms) { // 水彩がにじむ音
    if (!ac) return; const s = noise(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime, e = ms / 1000; b.type = 'lowpass'; b.frequency.setValueAtTime(300, t); b.frequency.linearRampToValueAtTime(1500, t + e * .5); b.frequency.linearRampToValueAtTime(250, t + e + .3); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + e * .4); g.gain.linearRampToValueAtTime(0, t + e + .4); s.connect(b).connect(g).connect(out); s.start(t); s.stop(t + e + .5);
  }
  function clap(n = 5, v = .3) { // 拍手。短い音を、少しずつずらして重ねる
    if (!ac) return; for (let i = 0; i < n; i++) { const s = noise(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + Math.random() * .28 + i * .03; b.type = 'bandpass'; b.frequency.value = 1100 + Math.random() * 900; b.Q.value = .8; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * (.5 + Math.random() * .5), t + .004); g.gain.exponentialRampToValueAtTime(.001, t + .07); s.connect(b).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + .1); }
  }
  function pop(up = 1) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(up ? 260 : 420, t); o.frequency.exponentialRampToValueAtTime(up ? 620 : 210, t + .1); g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(out); o.start(t); o.stop(t + .2); }
  function purr(v) { // のどを鳴らす音
    if (!ac) return; if (!purrG) { const s = noise(), l = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), m = ac.createGain(); purrG = ac.createGain(); purrG.gain.value = 0; l.frequency.value = 190; g.gain.value = .5; o.frequency.value = 24; m.gain.value = .5; o.connect(m).connect(g.gain); s.connect(l).connect(g).connect(purrG).connect(out); s.start(); o.start(); }
    purrG.gain.setTargetAtTime(v, ac.currentTime, .5);
  }
  return { wake() { if (ac && ac.state === 'suspended' && !document.hidden) ac.resume(); }, start, play, rest, chorus, till, feel, toBar, scratch, wash, pop, clap, purr, volume(v) { vol = v; if (bus) bus.gain.setTargetAtTime(v, ac.currentTime, .05); }, toggle() { on = !on; if (out) out.gain.setTargetAtTime(on ? .9 : 0, ac.currentTime, .05); return on; }, hush(h) { if (ac) h ? ac.suspend() : ac.resume(); }, now: () => cur ? cur.n + ' ' + (ac.currentTime - cur.t0).toFixed(1) : null };
})();
document.addEventListener('visibilitychange', () => Snd.hush(document.hidden));
