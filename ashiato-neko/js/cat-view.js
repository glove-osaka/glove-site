/* 猫の映像を、動いている背景の上に透かして描く。
   動画は「上半分＝猫の色、下半分＝透け具合」。背景を止めずに猫だけを切り替えられる */
(function () {
  "use strict";
  var VS = "attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  var FS = "precision mediump float;varying vec2 u;uniform sampler2D a,b;uniform float m,o;uniform vec3 q;vec4 g(sampler2D t){float y=clamp(u.y,.0016,.9984)*.5;vec3 c=texture2D(t,vec2(u.x,y)).rgb;float k=texture2D(t,vec2(u.x,y+.5)).g;k=clamp((k-.018)*1.03,0.,1.);return vec4(min(c,vec3(k+.02))*step(.004,k),k);}void main(){vec4 c=(m>=1.?g(a):mix(g(b),g(a),m))*o;gl_FragColor=vec4(c.rgb*q,c.a);}";
  function View(cv) { this.cv = cv; this.tint = [1, 1, 1]; this.opacity = 0; this.cur = null; this.old = null; this.ok = this.init(); var s = this;
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); s.ok = false; }); cv.addEventListener("webglcontextrestored", function () { s.ok = s.init(); s.dirty = true; }); }
  var P = View.prototype;
  P.init = function () {
    var g = this.gl = this.cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return false;
    function sh(t, s) { var x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return false; g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "p"); var l = g.getAttribLocation(p, "p"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    this.u = { a: g.getUniformLocation(p, "a"), b: g.getUniformLocation(p, "b"), m: g.getUniformLocation(p, "m"), o: g.getUniformLocation(p, "o"), q: g.getUniformLocation(p, "q") };
    this.tex = [0, 1].map(function () { var t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (q) { g.texParameteri(g.TEXTURE_2D, q[0], q[1]); }); return t; });
    this.last = [-1, -1]; return true;
  };
  P.swap = function (v, ms) { if (!this.ok) { this.cur = v; return; } this.old = this.cur; this.cur = v; this.tex.reverse(); this.last.reverse(); this.last[0] = -1; this.t0 = performance.now(); this.ms = this.old && ms ? ms : 0; this.dirty = true; };
  P.up = function (i, v) { var g = this.gl; if (!v || v.readyState < 2 || v.currentTime === this.last[i]) return false; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, this.tex[i]); try { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, v); } catch (e) { return false; } this.last[i] = v.currentTime; return true; };
  P.draw = function (now) {
    if (!this.ok || !this.cur) return; var g = this.gl, m = this.ms ? Math.min(1, (now - this.t0) / this.ms) : 1, c = this.up(0, this.cur);
    if (m < 1 && this.old) this.up(1, this.old);
    if (!c && !this.dirty && m >= 1 && this.pm === 1 && this.po === this.opacity && this.pq === this.tint) return;
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.tex[0]); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.tex[1]);
    g.viewport(0, 0, this.cv.width, this.cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform1i(this.u.a, 0); g.uniform1i(this.u.b, 1); g.uniform1f(this.u.m, m); g.uniform1f(this.u.o, this.opacity); g.uniform3fv(this.u.q, this.tint); this.pq = this.tint; g.drawArrays(g.TRIANGLE_STRIP, 0, 4); this.pm = m; this.po = this.opacity; this.dirty = false;
  };
  window.CatView = View;
})();
