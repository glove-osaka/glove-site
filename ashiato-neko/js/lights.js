/* 夜空の光。文字の形に集まる光の粒と、猫にふれるたびに灯る星を描く */
(function () {
  "use strict";
  var MAX = 48;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function Sky(cv, scene) {
    this.cv = cv; this.scene = scene; this.g = cv.getContext("2d"); this.p = []; this.stars = [];
    var s = this.dot = document.createElement("canvas"); s.width = s.height = 64; var c = s.getContext("2d"), q = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, "rgba(255,252,238,1)"); q.addColorStop(.12, "rgba(255,238,190,.95)"); q.addColorStop(.32, "rgba(255,196,110,.32)"); q.addColorStop(1, "rgba(255,150,70,0)"); c.fillStyle = q; c.fillRect(0, 0, 64, 64);
  }
  var P = Sky.prototype;
  P.size = function () { var d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(this.scene.clientWidth * d), h = Math.round(this.scene.clientHeight * d); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } };
  P.clear = function () { this.p = []; this.stars = []; this.blank = false; this.g.clearRect(0, 0, this.cv.width, this.cv.height); };
  /* 画面の文字と同じ位置・同じ書体で形を読み取り、そこへ光を集める */
  P.write = function (title, area) {
    var r = this.scene.getBoundingClientRect(), W = 360, k = W / r.width, H = Math.round(r.height * k), c = document.createElement("canvas"); c.width = W; c.height = H; var g = c.getContext("2d", { willReadFrequently: true }), cs = getComputedStyle(title), now = performance.now(), me = this;
    g.font = cs.fontWeight + " " + parseFloat(cs.fontSize) * k + "px " + cs.fontFamily; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; var all = [];
    Array.prototype.forEach.call(title.children, function (e, i) {
      var b = e.getBoundingClientRect(), x = (b.left + b.width / 2 - r.left) * k, y = (b.top + b.height / 2 - r.top) * k, s = Math.ceil(b.height * k); g.clearRect(0, 0, W, H); g.fillText(e.textContent, x, y);
      var x0 = Math.max(0, Math.floor(x - s / 2)), y0 = Math.max(0, Math.floor(y - s / 2)), d = g.getImageData(x0, y0, s, s).data, a = []; for (var j = 0; j < s * s; j++) if (d[j * 4 + 3] > 130) a.push(j);
      for (var n = 0, N = Math.min(90, a.length); n < N; n++) { var q = a[Math.floor((n + Math.random()) / N * a.length)]; all.push([(x0 + q % s) / W * 100, (y0 + Math.floor(q / s)) / H * 100, i]); }
    });
    all.forEach(function (t) { me.p.push({ x0: rnd(area.launch[0], area.launch[2]), y0: rnd(area.launch[1], area.launch[3]), x1: t[0], y1: t[1], bend: rnd(-12, 12), t0: now + t[2] * 320 + rnd(0, 900), ms: rnd(1500, 2300), r: rnd(.7, 1.35), ph: rnd(0, 6.3), word: true }); });
  };
  P.lift = function (x, y, area) {
    if (this.stars.length >= MAX) this.stars.shift();
    this.stars.push({ x0: x, y0: y, x1: rnd(area.left, area.right), y1: area.top + (area.bottom - area.top) * Math.pow(Math.random(), 1.1), bend: rnd(-9, 9), t0: performance.now(), ms: rnd(1500, 2100), r: rnd(1.5, 2.6), ph: rnd(0, 6.3) }); return true;
  };
  P.draw = function (now) {
    var L = this.p.length + this.stars.length; if (!L) { if (!this.blank) { this.g.clearRect(0, 0, this.cv.width, this.cv.height); this.blank = true; } return; } this.blank = false; this.size();
    var g = this.g, W = this.cv.width, H = this.cv.height, u = W / 100, me = this; g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
    function one(o) {
      var t = (now - o.t0) / o.ms; if (t <= 0) return; var k = Math.min(1, t), e = 1 - Math.pow(1 - k, 3), x = o.x0 + (o.x1 - o.x0) * e + o.bend * Math.sin(Math.PI * e), y = o.y0 + (o.y1 - o.y0) * e, tw = .78 + .22 * Math.sin(now / 520 + o.ph), a = Math.min(1, t * 5), r = o.r;
      if (o.word) { if (t > 1) { a *= Math.max(.16, 1 - (t - 1) * .9); } a *= tw; r *= 1.5; } else { if (t < 1) r *= 2.1 - 1.1 * e; else r *= tw; }
      g.globalAlpha = a; r *= u * 1.7; g.drawImage(me.dot, x * u - r, y / 100 * H - r, r * 2, r * 2);
    }
    this.p.forEach(one); this.stars.forEach(one); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  };
  window.SkyLights = Sky;
})();
