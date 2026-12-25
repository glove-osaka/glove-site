/* 音響：音声ファイルが無くても鳴るよう、すべてブラウザー内で合成する */
window.Sound = (() => {
  const A = window.NENGA.audio || {};
  let crack, ac, master, dry, wet, on = true, timer, step = 0, bright = false, bgmEl;
  const files = {}, plucks = {};
  const noise = s => { const b = ac.createBuffer(1, ac.sampleRate * s, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
  function start() {
    if (ac) { ac.resume && ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try {
      ac = new C(); ac.resume && ac.resume();
      master = ac.createGain(); master.gain.value = on ? .8 : 0;
      const lim = ac.createDynamicsCompressor(); master.connect(lim); lim.connect(ac.destination);
      crack = noise(.06); dry = ac.createGain(); dry.connect(master);
      wet = ac.createConvolver(); const n = ac.sampleRate * 2.6, ir = ac.createBuffer(2, n, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
      wet.buffer = ir; const wg = ac.createGain(); wg.gain.value = .5; wet.connect(wg); wg.connect(master);
      for (const k in A) if (A[k] && k !== "bgm") fetch(A[k]).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b, x => files[k] = x)).catch(() => {});
      if (A.bgm) { bgmEl = new Audio(A.bgm); bgmEl.loop = true; bgmEl.volume = .6; bgmEl.muted = !on; bgmEl.onerror = () => { bgmEl = null; music(); }; bgmEl.play().catch(() => {}); }
      else music();
    } catch (e) { ac = null; }
  }
  const out = (node, w = .5) => { node.connect(dry); if (w) { const g = ac.createGain(); g.gain.value = w; node.connect(g); g.connect(wet); } };
  const env = (t, a, p, d) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); return g; };
  function file(k) { if (!files[k]) return false; const s = ac.createBufferSource(); s.buffer = files[k]; s.connect(master); s.start(); return true; }
  // 琴に近い撥弦音
  function pluck(f, t, v) {
    let b = plucks[f];
    if (!b) {
      const sr = ac.sampleRate, n = Math.round(sr * 2.8), N = Math.round(sr / f), r = new Float32Array(N); b = ac.createBuffer(1, n, sr); const d = b.getChannelData(0);
      let p = 0; for (let i = 0; i < N; i++) { p = p * .45 + (Math.random() * 2 - 1) * .55; r[i] = p; }
      for (let i = 0, j = 0; i < n; i++) { const k = (j + 1) % N, y = r[j]; d[i] = y; r[j] = (y * .5 + r[k] * .5) * .9965; j = k; }
      plucks[f] = b;
    }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); out(g, .7); s.start(t);
  }
  function tone(f, t, v, d, type = "sine", w = .7) { const o = ac.createOscillator(), g = env(t, .006, v, d); o.type = type; o.frequency.value = f; o.connect(g); out(g, w); o.start(t); o.stop(t + d + .1); }
  function bell(v = .16, f = 740) { if (!ac || file("bell")) return; const t = ac.currentTime; [1, 2.71, 5.18, 8.2].forEach((m, i) => tone(f * m, t, v / (1 + i * 1.7), 3.6 / (1 + i * .7))); }
  function drum(v = .55) { if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = env(t, .004, v, 1.1); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(48, t + .22); o.connect(g); out(g, .6); o.start(t); o.stop(t + 1.3); }
  function sweep(d, f0, f1, v) { if (!ac) return; const t = ac.currentTime, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise(d); q.type = "bandpass"; q.Q.value = .8; q.frequency.setValueAtTime(f0, t); q.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .55); g.gain.linearRampToValueAtTime(.0001, t + d); s.connect(q); q.connect(g); out(g, .6); s.start(t); }
  function boom(v = .8) { if (!ac) return; drum(v); const t = ac.currentTime + .05; for (let i = 0; i < 26; i++) { const a = t + .15 + Math.random() * 1.5, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = env(a, .001, .05 * v, .05); s.buffer = crack; q.type = "highpass"; q.frequency.value = 2200; s.connect(q); q.connect(g); out(g, .6); s.start(a); } }
  function wing(v = .1) { sweep(.42, 520, 170, v); }
  let lastCreak = 0;
  function creak(v = .1) { // 木の扉のきしみ。動かした時だけ鳴る
    if (!ac || files.open || ac.currentTime - lastCreak < .13) return; const t = lastCreak = ac.currentTime;
    const o = ac.createOscillator(), q = ac.createBiquadFilter(), g = env(t, .02, v, .2); o.type = "sawtooth"; o.frequency.setValueAtTime(46 + Math.random() * 24, t); q.type = "bandpass"; q.frequency.value = 320 + Math.random() * 420; q.Q.value = 5; o.connect(q); q.connect(g); out(g, .7); o.start(t); o.stop(t + .3);
  }
  function openDone() { if (!ac || file("open")) return; drum(.7); sweep(2.6, 300, 3200, .1); [294, 440, 587, 880].forEach((f, i) => pluck(f, ac.currentTime + i * .13, .3)); }
  function sun() { if (!ac || file("sunrise")) return; bell(.14, 587); sweep(3.4, 400, 5200, .07); [294, 370, 440, 587, 740, 880].forEach((f, i) => pluck(f, ac.currentTime + .2 + i * .16, .26)); const t = ac.currentTime; [147, 220, 294, 370].forEach(f => { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045, t + 2); g.gain.linearRampToValueAtTime(.0001, t + 7); o.connect(g); out(g, .8); o.start(t); o.stop(t + 7.1); }); }
  function meow() {
    if (!ac || file("meow")) return; const t = ac.currentTime, k = .94 + Math.random() * .12, d = .5;
    const o = ac.createOscillator(), g = ac.createGain(); o.type = "sawtooth";
    [[0, 520], [.12, 760], [.3, 690], [d, 470]].forEach(([a, f], i) => i ? o.frequency.linearRampToValueAtTime(f * k, t + a) : o.frequency.setValueAtTime(f * k, t));
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.2, t + .07); g.gain.linearRampToValueAtTime(.15, t + .3); g.gain.linearRampToValueAtTime(.0001, t + d);
    [[700, 1500, 900, 5], [2100, 2700, 1700, 7]].forEach(([a, b, c, q], i) => { const f = ac.createBiquadFilter(), m = ac.createGain(); f.type = "bandpass"; f.Q.value = q; f.frequency.setValueAtTime(a, t); f.frequency.linearRampToValueAtTime(b, t + .16); f.frequency.linearRampToValueAtTime(c, t + d); m.gain.value = i ? .5 : 1; o.connect(f); f.connect(m); m.connect(g); });
    out(g, .25); o.start(t); o.stop(t + d + .05);
  }
  function rattle() { if (!ac || file("rattle")) return; for (let i = 0; i < 9; i++) { const t = ac.currentTime + i * .11 + Math.random() * .03, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = env(t, .002, .3, .06); s.buffer = noise(.08); q.type = "bandpass"; q.Q.value = 6; q.frequency.value = 1100 + Math.random() * 1300; s.connect(q); q.connect(g); out(g, .3); s.start(t); } }
  const step_ = () => { if (!ac) return; tone(196 + Math.random() * 20, ac.currentTime, .05, .5); pluck([587, 784, 880, 1175][Math.random() * 4 | 0], ac.currentTime, .09); };
  // 背景の調べ：覚醒～扉は都節（陰）、日の出以降は明るい陽音階へ
  function music() {
    const lo = [147, 220], dark = [294, 311, 392, 440, 466, 587], lite = [294, 330, 392, 440, 494, 587, 659];
    let i = 2; const pat = [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0];
    const dr = [73.4, 110].map(f => { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.0001, ac.currentTime); g.gain.linearRampToValueAtTime(.045, ac.currentTime + 5); o.connect(g); out(g, .6); o.start(); return o; });
    timer = setInterval(() => {
      if (ac.state !== "running") return; const s = bright ? lite : dark, t = ac.currentTime + .05;
      if (step % 12 === 0) pluck(lo[(step / 12) % 2], t, .24);
      if (pat[step % 12]) { i = Math.max(0, Math.min(s.length - 1, i + (Math.random() * 5 | 0) - 2)); pluck(s[i], t, .13 + Math.random() * .07); if (bright && Math.random() < .3) pluck(s[i] * 2, t + .21, .06); }
      step++;
    }, 430);
  }
  function setOn(v) { on = v; if (master) master.gain.setTargetAtTime(v ? .8 : 0, ac.currentTime, .08); if (bgmEl) bgmEl.muted = !v; }
  document.addEventListener("visibilitychange", () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume(); if (bgmEl) document.hidden ? bgmEl.pause() : bgmEl.play().catch(() => {}); });
  const safe = f => (...a) => { try { return f(...a); } catch (e) {} };
  return { start: safe(start), setOn, get on() { return on; }, bell: safe(bell), boom: safe(boom), wing: safe(wing), chord: safe((l, g = .14, v = .28) => l.forEach((f, i) => pluck(f, ac.currentTime + i * g, v))), drum: safe(drum), sweep: safe(sweep), creak: safe(creak), openDone: safe(openDone), sun: safe(sun), meow: safe(meow), rattle: safe(rattle), step: safe(step_), bright: v => bright = v };
})();
