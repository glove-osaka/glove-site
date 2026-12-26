/* 音。どれかが読めなくても、映像と操作は止めない */
(function () {
  "use strict";
  function Sound(files, vol) { this.f = files; this.vol = vol; this.buf = {}; this.wait = {}; this.on = true; this.ctx = null; this.loops = {}; }
  var P = Sound.prototype;
  P.fetch = function (k, url) { if (this.wait[k]) return this.wait[k]; return this.wait[k] = fetch(url).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(function () { return null; }); };
  P.unlock = function () {
    if (this.ctx) { if (this.ctx.state !== "running") this.ctx.resume().catch(function () {}); return; }
    var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { this.ctx = new A(); this.out = this.ctx.createGain(); this.out.gain.value = this.on ? 1 : 0; this.out.connect(this.ctx.destination); this.ctx.resume().catch(function () {}); } catch (e) { this.ctx = null; }
  };
  P.get = function (k, url) {
    var s = this; if (!this.ctx) return Promise.resolve(null); if (this.buf[k]) return Promise.resolve(this.buf[k]);
    return this.fetch(k, url).then(function (a) { if (!a) return null; return new Promise(function (ok) { s.ctx.decodeAudioData(a.slice(0), function (b) { s.buf[k] = b; ok(b); }, function () { ok(null); }); }); });
  };
  P.play = function (k, url, v, offset) {
    var s = this;
    return this.get(k, url).then(function (b) {
      if (!b || !s.ctx) return null; var o = typeof offset === "function" ? offset() : offset || 0; if (o >= b.duration) return null;
      var n = s.ctx.createBufferSource(), g = s.ctx.createGain(); n.buffer = b; g.gain.value = v; n.connect(g); g.connect(s.out); n.start(0, Math.max(0, o)); return { n: n, g: g };
    });
  };
  /* 余韻を重ねながらくり返す */
  P.loop = function (k, url, every, v, fade) {
    var s = this; if (this.loops[k] || !this.ctx) return; var L = this.loops[k] = { dead: false };
    this.get(k, url).then(function (b) {
      if (!b || L.dead) return; var g = L.g = s.ctx.createGain(); g.gain.value = .0001; g.connect(s.out); g.gain.linearRampToValueAtTime(L.v == null ? v : L.v, s.ctx.currentTime + (fade || 1)); var t = s.ctx.currentTime + .05;
      (function next() { if (L.dead) return; while (t < s.ctx.currentTime + 4) { var n = s.ctx.createBufferSource(); n.buffer = b; n.connect(g); n.start(t); t += every; } L.t = setTimeout(next, 1000); })();
    });
  };
  P.level = function (k, v, sec) { var L = this.loops[k]; if (!L) return; L.v = v; if (L.g) { var t = this.ctx.currentTime; L.g.gain.cancelScheduledValues(t); L.g.gain.setTargetAtTime(v, t, (sec || .6) / 3); } };
  P.stop = function (k, sec) { var L = this.loops[k]; if (!L) return; this.level(k, .0001, sec || .8); delete this.loops[k]; setTimeout(function () { L.dead = true; clearTimeout(L.t); if (L.g) L.g.disconnect(); }, (sec || .8) * 1500); };
  P.set = function (on) { this.on = on; if (this.el && !this.sg) this.el.muted = !on; if (this.ctx) this.out.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, .06); };
  P.sleep = function (z) { this.zz = z; if (this.el) { if (z) this.el.pause(); else this.run(); } if (this.ctx) (z ? this.ctx.suspend() : this.ctx.resume()).catch(function () {}); };
  /* 曲。長いので少しずつ読み込みながら流す。最初にふれた時に準備し、映像が動き出したら頭から流す */
  P.prime = function (url) {
    if (!this.el) { var e = this.el = new Audio(); e.src = url; e.preload = "auto"; e.loop = true; e.setAttribute("playsinline", ""); if (this.ctx) try { var n = this.ctx.createMediaElementSource(e); this.sg = this.ctx.createGain(); this.sg.gain.value = 0; n.connect(this.sg); this.sg.connect(this.out); } catch (x) { this.sg = null; } }
    this.want = true; this.vol0(0, 0); this.run();
  };
  P.run = function () { var p = this.el && this.want && !this.zz && this.el.play(); if (p) p.catch(function () {}); };
  P.vol0 = function (v, sec) { this.sv = v; if (this.sg) { var g = this.sg.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); if (sec) g.setTargetAtTime(v, t, sec / 3); else g.setValueAtTime(v, t); } else if (this.el) { this.el.volume = v; this.el.muted = !this.on; } };
  P.song = function (at, v, sec) { if (!this.el || !this.want) return; if (at != null) try { this.el.currentTime = at; } catch (e) {} this.vol0(v, sec || 0); this.run(); };
  P.songOff = function (sec) { if (!this.el) return; var s = this; this.want = false; this.vol0(0, sec); setTimeout(function () { if (!s.want) s.el.pause(); }, sec * 1200); };
  window.CardSound = Sound;
})();
