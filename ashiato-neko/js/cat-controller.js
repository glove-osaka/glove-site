/* 猫の動画の切り替えを受け持つ。
   ・次の動画の1コマ目が実際に表示されるまで、前の動画の最後のコマを残す（黒い画面を出さない）
   ・反応中は次の反応を受け付けない（重なって再生しない） */
(function () {
  "use strict";
  var FRAME = "requestVideoFrameCallback" in HTMLVideoElement.prototype;

  /* 反応を選ぶ。同じ反応が続きすぎないようにする */
  function Picker(reactions, maxSame, rnd) {
    var last = null, run = 0; rnd = rnd || Math.random;
    return function (kind, ready) {
      var names = Object.keys(reactions).filter(function (n) {
        return (reactions[n][kind] || 0) > 0 && ready(n) && !(n === last && run >= maxSame);
      });
      if (!names.length) return null;
      var sum = names.reduce(function (s, n) { return s + reactions[n][kind]; }, 0), r = rnd() * sum, i = 0;
      while (i < names.length - 1 && (r -= reactions[names[i]][kind]) >= 0) i++;
      if (names[i] === last) run++; else { last = names[i]; run = 1; }
      return names[i];
    };
  }

  function CatController(cfg, layers, view, on) {
    this.cfg = cfg; this.layers = layers; this.view = view; this.on = on || function () {};
    this.v = {}; this.state = "init"; this.cur = null; this.z = 1; this.token = 0; this.log = [];
    this.pick = Picker(cfg.reactions, cfg.maxSameInRow);
    this.idleTurn = 0; this.autoAt = 0; this.paused = false; this.loading = {}; this.epoch = 0;
  }
  var P = CatController.prototype;

  P.note = function (e, d) { this.log.push([Math.round(performance.now()), e, d]); if (this.log.length > 400) this.log.shift(); };

  P.make = function (key, url) {
    var v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
    v.src = url; this.layers.appendChild(v); this.v[key] = v;
    var self = this;
    v.addEventListener("ended", function () { if (self.cur === key) self.finished(key); });
    return v;
  };

  /* 丸ごと読み込んでから使う（切り替え時に通信を待たない）。だめなら通常の読み込みに替える */
  P.load = function (clip) {
    var self = this, url = this.cfg.clips[clip];
    if (this.loading[clip]) return this.loading[clip];
    function get(n) {
      return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b.type ? b : new Blob([b], { type: "video/mp4" })); })
        .catch(function (e) { if (n > 0) return new Promise(function (r) { setTimeout(r, 900); }).then(function () { return get(n - 1); }); return url; });
    }
    return this.loading[clip] = get(2).then(function (src) {
      var keys = clip === "idle" ? ["idle0", "idle1"] : [clip];
      return Promise.all(keys.map(function (k) { return self.prime(self.make(k, src)); }));
    }).then(function () { self.note("ready", clip); return true; }).catch(function (e) { self.note("load-error", clip + " " + e.message); delete self.v[clip]; if (clip === "idle") { delete self.v.idle0; delete self.v.idle1; } return false; });
  };

  /* 1コマ目を先に描いておく */
  P.prime = function (v) {
    return new Promise(function (ok, ng) {
      var t = setTimeout(function () { v.readyState >= 2 ? ok() : ng(new Error("timeout")); }, 45000);
      v.addEventListener("error", function () { clearTimeout(t); ng(new Error("video")); }, { once: true });
      function go() {
        clearTimeout(t); var p = v.play();
        if (!p) return ok();
        p.then(function () { v.pause(); v.currentTime = 0; ok(); }).catch(function () { ok(); });
      }
      v.readyState >= 2 ? go() : v.addEventListener("loadeddata", go, { once: true });
      v.load();
    });
  };
  P.has = function (c) { return !!this.v[c === "idle" ? "idle0" : c] && this.note1(c); };
  P.note1 = function (c) { var v = this.v[c === "idle" ? "idle0" : c]; return v.readyState >= 2; };

  P.show = function (key, blend) {
    var self = this, v = this.v[key], old = this.cur && this.v[this.cur], tk = ++this.token, t0 = performance.now(), done = false;
    if (v.currentTime > 0.02) v.currentTime = 0;
    this.cur = key;
    function reveal() {
      if (done || tk !== self.token) return; done = true;
      self.view.swap(v, blend);
      self.note("show", key + " " + Math.round(performance.now() - t0) + "ms");
      setTimeout(function () {
        if (old && old !== v && self.v[self.cur] !== old) { old.pause(); try { old.currentTime = 0; } catch (e) {} }
      }, (blend || 0) + 90);
    }
    if (FRAME) v.requestVideoFrameCallback(reveal);
    else v.addEventListener("timeupdate", reveal, { once: true });
    setTimeout(function () { if (v.readyState >= 2 && !v.paused) reveal(); }, 260);
    var p = v.play();
    return p ? p.catch(function (e) { if (e && e.name === "AbortError") return; self.note("play-refused", key); self.on("refused", key); throw e; }) : Promise.resolve();
  };

  P.setState = function (s) { this.state = s; this.note("state", s); this.on("state", s); };

  P.finished = function (key) { this.toIdle(!/^idle/.test(key)); };
  P.toSettle = function () {
    var self = this; if (this.state === "settle") return; this.setState("settle"); this.on("waiting", !this.has("settle"));
    this.load("settle").then(function (ok) { self.on("waiting", false); self.on("arrive"); ok ? self.show("settle", 0).catch(function () {}) : self.finished("settle"); });
  };
  P.toIdle = function (fresh) {
    var self = this;
    if (!this.has("idle")) { this.setState("hold"); this.load("idle").then(function (ok) { if (ok) self.toIdle(true); }); return; }
    this.idleTurn ^= 1; if (this.state !== "idle" && !this.holding) this.setState("idle");
    if (fresh) this.armAuto();
    this.show("idle" + this.idleTurn, 0).catch(function () {});
  };
  P.armAuto = function () { var a = this.cfg.autoReaction; this.autoAt = performance.now() + (a.minSec + Math.random() * (a.maxSec - a.minSec)) * 1000; };

  /* 今のコマから window ミリ秒以内で、反応の始まりに最も姿勢が近い時点までの待ち時間 */
  P.poseDelay = function (win) {
    var d = this.cfg.idlePose, f = this.cfg.idleFps, i = Math.floor(this.v[this.cur].currentTime * f), n = Math.floor(win / 1000 * f), best = i, k;
    for (k = i; k <= i + n && k < d.length; k++) if (d[k] < d[best] - .05) best = k;
    return Math.max(0, (best - i) / f * 1000);
  };

  P.react = function (kind) {
    var self = this;
    if (this.state !== "idle" || this.paused) { this.note("ignored", kind); return false; }
    var name = this.pick(kind, function (n) { return self.has(n); });
    if (!name) return false;
    this.setState(name); this.autoAt = 0;
    var wait = this.poseDelay(kind === "auto" ? this.cfg.autoReaction.poseWaitMs : this.cfg.tap.poseWaitMs), ep = this.epoch; this.holding = true;
    this.note("react", kind + " " + name + " wait" + Math.round(wait));
    setTimeout(function () {
      if (ep !== self.epoch) return; self.holding = false; self.pendingReaction = null;
      if (self.paused) { self.pendingReaction = name; return; }
      self.show(name, self.cfg.tap.blendMs).catch(function () {});
    }, wait);
    return name;
  };
  P.tick = function () {
    if (this.cfg.autoReaction.on && this.state === "idle" && this.autoAt && performance.now() >= this.autoAt) this.react("auto") || this.armAuto();
  };
  P.stop = function () { this.token++; this.epoch = (this.epoch || 0) + 1; this.holding = false; this.autoAt = 0; this.pendingReaction = null; Object.keys(this.v).forEach(function (k) { this.v[k].pause(); try { this.v[k].currentTime = 0; } catch (e) {} }, this); this.cur = null; this.setState("init"); };
  P.pause = function () { if (this.paused) return; this.paused = true; this.pausedAt = performance.now(); Object.keys(this.v).forEach(function (k) { this.v[k].pause(); }, this); this.note("pause"); };
  P.resume = function () {
    if (!this.paused) return Promise.resolve(); this.paused = false; this.note("resume");
    if (this.autoAt) this.autoAt += performance.now() - this.pausedAt;
    if (this.pendingReaction) { var n = this.pendingReaction; this.pendingReaction = null; return this.show(n, 0); }
    var v = this.v[this.cur], self = this; if (!v) return Promise.resolve();
    if (v.ended) { this.finished(this.cur); return Promise.resolve(); }
    return v.play().catch(function (e) { if (e.name !== "AbortError") { self.on("refused", self.cur); throw e; } });
  };

  window.CatController = CatController; window.NengaPicker = Picker;
})();
