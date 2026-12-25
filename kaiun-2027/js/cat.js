/* 猫の動き：写真の猫を、耳としっぽだけ動かす（形や模様は変えない） */
window.Cat = (() => {
  const VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
  const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform float mixv;uniform vec4 box;uniform vec4 reg[6];uniform vec3 piv[6];uniform vec4 br;uniform float brA;
  void main(){vec2 q=box.xy+v*box.zw;
    vec2 d=(q-br.xy)/br.zw;q-=(q-br.xy)*brA*smoothstep(1.,.2,length(d));
    for(int i=0;i<6;i++){if(piv[i].z==0.)continue;vec2 e=(q-reg[i].xy)/reg[i].zw;float a=-piv[i].z*smoothstep(1.,.35,length(e));vec2 r=q-piv[i].xy;q=piv[i].xy+vec2(r.x*cos(a)-r.y*sin(a),r.x*sin(a)+r.y*cos(a));}
    vec2 t=(q-box.xy)/box.zw;vec4 c=mix(texture2D(A,t),texture2D(B,t),mixv);
    if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)c=vec4(0.);gl_FragColor=c;}`;
  // 座標は元画像 756×1344。reg＝動く範囲（中心x,y,半径x,y）、piv＝支点
  const RIG = {
    door:    { box: [200, 780, 330, 430], br: [330, 1040, 110, 125], head: [[405, 880, 95, 88], [388, 950]], ears: [[[377, 846, 22, 22], [384, 866]], [[447, 850, 19, 28], [440, 876]]], tail: [[466, 1140, 52, 36], [405, 1155]], tilt: .05 },
    sunrise: { box: [310, 730, 380, 530], br: [535, 1010, 120, 140], head: [[388, 812, 98, 92], [432, 885]], ears: [[[366, 768, 24, 24], [384, 790]], [[408, 766, 24, 22], [414, 790]]], tail: [[520, 1207, 100, 52], [608, 1200]], tilt: .045 },
    finale:  { box: [200, 640, 540, 650], br: [405, 1020, 165, 170], head: [[330, 795, 135, 135], [336, 915]], ears: [[[258, 700, 34, 44], [272, 738]], [[402, 700, 34, 44], [390, 738]]], tail: [[640, 1212, 80, 60], [570, 1180]], tilt: .034 }
  };
  const M = Object.assign({ head: false, breath: false }, (window.NENGA.show || {}).catParts), live = {};
  function make(name, host, calm) {
    const R = RIG[name], im = [...host.querySelectorAll("img")]; if (live[name] || calm || !im[0].naturalWidth) return live[name];
    const c = document.createElement("canvas"), q = 1.5; c.width = R.box[2] * q; c.height = R.box[3] * q;
    const g = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return;
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw g.getShaderInfoLog(o); return o; };
    try {
      const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); g.useProgram(p);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "p"); g.linkProgram(p); g.useProgram(p); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      const second = im[1] && im[1].naturalWidth ? im[1] : im[0];
      [im[0], second].forEach((s, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, s); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); });
      const U = n => g.getUniformLocation(p, n), u = {}; ["A", "B", "mixv", "box", "reg", "piv", "br", "brA"].forEach(n => u[n] = U(n)); g.uniform1i(u.A, 0); g.uniform1i(u.B, 1); g.uniform4fv(u.box, R.box); g.uniform4fv(u.br, R.br);
      const parts = [R.ears[0], R.ears[1], R.head, R.tail], reg = new Float32Array(24); parts.forEach((x, i) => reg.set(x[0], i * 4)); g.uniform4fv(u.reg, reg); g.viewport(0, 0, c.width, c.height);
      c.addEventListener("webglcontextlost", () => { host.classList.remove("live"); c.remove(); delete live[name]; });
      const piv = new Float32Array(18), ev = { e0: -9, e1: -9, t: -9, look: 0, lookTo: 0 }, T0 = performance.now(); let next = 1.5, nl = 3, nt = 2.5;
      const twitch = (t, s) => t < 0 || t > .75 ? 0 : Math.sin(t * 26) * Math.exp(-t * 5.5) * s;
      const o = {
        mix: 0, lift: 0,
        react() { const t = (performance.now() - T0) / 1000; ev.e0 = t; ev.e1 = t + .09; ev.t = t; ev.lookTo = (Math.random() < .5 ? -1 : 1); nl = t + 2; },
        draw(now) {
          const t = (now - T0) / 1000;
          if (t > next) { Math.random() < .5 ? ev.e0 = t : ev.e1 = t; if (Math.random() < .3) { ev.e0 = t; ev.e1 = t + .12; } next = t + 1.8 + Math.random() * 3.2; }
          if (t > nl) { ev.lookTo = Math.random() * 2 - 1; nl = t + 2.4 + Math.random() * 3; }
          if (t > nt) { ev.t = t; nt = t + 4 + Math.random() * 3; }
          ev.look += (ev.lookTo - ev.look) * .035;
          const set = (i, k, a) => { piv[i * 3] = parts[i][1][0]; piv[i * 3 + 1] = parts[i][1][1]; piv[i * 3 + 2] = a || 1e-5; };
          set(0, 0, twitch(t - ev.e0, -.34)); set(1, 0, twitch(t - ev.e1, .34)); set(2, 0, !M.head ? 0 : ev.look * R.tilt + Math.sin(t * .7) * .008 + o.lift);
          const tt = t - ev.t, fl = tt > 0 && tt < 2.6 ? Math.sin(tt * 4.8) * Math.sin(tt / 2.6 * Math.PI) * .16 : 0; set(3, 0, Math.sin(t * 1.25) * .055 + fl);
          g.uniform3fv(u.piv, piv); g.uniform1f(u.brA, M.breath ? .016 * Math.sin(t * 1.9) : 0); g.uniform1f(u.mixv, o.mix); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        }
      };
      o.draw(performance.now()); host.append(c); host.classList.add("live"); return live[name] = o;
    } catch (e) { return; }
  }
  return { make, get: n => live[n] };
})();
