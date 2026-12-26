/* 窓の外の景色。1枚の画像と「動かす場所の地図」から、流れる雲・水のゆらぎ・灯りの明滅を作り、時間帯の間をなじませる。
   地図は、赤＝空ともや、緑＝水、青＝灯りと星 */
(function () {
  "use strict";
  var VS = "attribute vec2 p;varying vec2 u;uniform float z;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);u=(u-vec2(.5,.62))/z+vec2(.5,.62);gl_Position=vec4(p,0.,1.);}";
  var FS = "precision highp float;varying vec2 u;uniform sampler2D a,ma,b,mb;uniform float t,m;" +
    "float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}" +
    "vec3 s(sampler2D i,sampler2D k){vec3 M=texture2D(k,u).rgb;float f=fract(t/18.),g=fract(t/18.+.5);vec2 d=vec2(-.034,.002)*M.r,w=M.g*vec2(sin(u.y*310.+t*1.6)+sin(u.y*170.-t*1.1+u.x*30.),.5*sin(u.x*90.+t*1.3))*.0013;" +
    "vec3 c=mix(texture2D(i,u+d*(f-.5)+w).rgb,texture2D(i,u+d*(g-.5)+w).rgb,abs(2.*f-1.));" +
    "float q=h(floor(u*vec2(46.,82.)));c*=1.+M.b*(.17*sin(t*(1.4+q*2.2)+q*40.)+.08*sin(t*7.+q*90.));" +
    "float r=h(floor(u*vec2(210.,420.))+floor(t*3.));c+=M.g*step(.985,r)*smoothstep(.35,.8,dot(c,vec3(.33)))*vec3(.35,.31,.24);return c;}" +
    "void main(){vec3 c=m<=0.?s(a,ma):m>=1.?s(b,mb):mix(s(a,ma),s(b,mb),m);gl_FragColor=vec4(c,1.);}";
  function View(cv, low, high) { this.cv = cv; this.im = [low, high]; this.list = []; this.i = 0; this.z = 1; this.m = 0; this.on = false; this.ok = this.init(); var s = this;
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); s.ok = false; s.still(); }); cv.addEventListener("webglcontextrestored", function () { s.ok = s.init(); if (s.ok) { s.list.forEach(function (o) { o.tx = null; }); cv.style.visibility = ""; } }); }
  var P = View.prototype;
  P.init = function () {
    var g = this.g = this.cv.getContext("webgl", { alpha: false, antialias: false }); if (!g) return false;
    function sh(t, s) { var x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return false; g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); var l = g.getAttribLocation(p, "p"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    var U = this.u = {}; ["a", "ma", "b", "mb", "t", "m", "z"].forEach(function (k) { U[k] = g.getUniformLocation(p, k); }); ["a", "ma", "b", "mb"].forEach(function (k, i) { g.uniform1i(U[k], i); }); return true;
  };
  P.set = function (urls) { var k = urls.join(); if (this.key === k) return; var s = this, g = this.g; if (this.ok) this.list.forEach(function (o) { if (o.tx) o.tx.forEach(function (t) { g.deleteTexture(t); }); }); this.key = k; this.list = urls.map(function (u) { return { u: u }; }); this.i = 0; this.m = 0; };
  function img(u) { return new Promise(function (ok, ng) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = ng; i.src = u; }); }
  P.load = function (n) { var o = this.list[n], s = this; if (!o) return Promise.resolve(); return o.w = o.w || Promise.all([img(o.u), s.ok ? img(o.u.replace(".webp", "m.webp")).catch(function () { return null; }) : null]).then(function (r) { o.im = r; }, function () { o.bad = true; }); };
  P.tex = function (o) {
    var g = this.g; if (o.tx || !o.im) return !!o.tx;
    o.tx = o.im.map(function (im) { var t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (q) { g.texParameteri(g.TEXTURE_2D, q[0], q[1]); }); if (im) g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); else g.texImage2D(g.TEXTURE_2D, 0, g.RGB, 1, 1, 0, g.RGB, g.UNSIGNED_BYTE, new Uint8Array(3)); return t; }); return true;
  };
  /* 描画機能がない端末では、画像をそのまま重ねて切り替える */
  P.still = function () { this.cv.style.visibility = "hidden"; var o = this.list[this.i]; if (o) { this.im[0].src = o.u; this.im[1].style.opacity = 0; } };
  P.first = function () { this.i = 0; this.m = 0; this.go_ = 0; this.zt = performance.now(); if (!this.ok) this.still(); };
  P.go = function (n, ms) { var s = this, id = s.go_ = (s.go_ || 0) + 1; if (!s.list[n] || n === s.i) return; return s.load(n).then(function () { if (id !== s.go_ || s.list[n].bad) return; 
    if (!s.ok) { var a = s.im[0], b = s.im[1]; if (s.i !== n) { a.src = s.list[s.i].u; b.style.transition = "none"; b.style.opacity = 0; b.src = s.list[n].u; void b.offsetWidth; b.style.transition = "opacity " + ms + "ms"; b.style.opacity = 1; } s.i = n; return; }
    if (s.nx != null) s.i = s.nx; s.nx = n; s.t0 = performance.now(); s.ms = ms; }); };
  P.play = function () { this.on = true; }; P.pause = function () { this.on = false; };
  P.draw = function (now) {
    if (!this.ok || !this.on || !this.list.length) return; if (now - (this.pt || 0) < 30) return; this.pt = now;
    var g = this.g, d = Math.min(2, window.devicePixelRatio || 1), W = Math.min(1080, Math.round(this.cv.clientWidth * d)), H = Math.round(W * 16 / 9), A = this.list[this.i], B = this.nx != null ? this.list[this.nx] : null, m = 0; if (!A.im) return;
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; g.viewport(0, 0, W, H); }
    if (B) { m = Math.min(1, (now - this.t0) / this.ms); m = Math.max(0, m); if (m >= 1) { this.i = this.nx; this.nx = null; A = B; B = null; m = 0; } } this.tex(A); if (B) this.tex(B); if (!A.tx || (B && !B.tx)) return;
    [A.tx[0], A.tx[1], (B || A).tx[0], (B || A).tx[1]].forEach(function (t, i) { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); });
    var z = Math.min(1, (now - (this.zt || 0)) / 2600); g.uniform1f(this.u.z, 1 + .13 * Math.pow(1 - z, 3)); g.uniform1f(this.u.t, now / 1000 % 3600); g.uniform1f(this.u.m, m * m * (3 - 2 * m)); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  };
  window.SceneView = View;
})();
