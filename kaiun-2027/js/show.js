/* 見せ場：黄金の鶴、扉からあふれる光、金の花火（粒子をすべて端末の描画装置で動かす） */
window.Show = (() => {
  const N = 15000, F = 1.8, VS = `
  attribute vec4 a;attribute vec4 b;attribute vec2 to;
  uniform float mode,t,asp,px,prog,k0;uniform vec3 pos;uniform mat3 rot;uniform vec3 path[24];uniform vec4 shell;uniform vec2 rise;
  varying vec4 col;const float F=1.8;
  vec3 wing(float sd,float s,float c,float ph){
    float up=sin(ph),t1=.12+.62*up,t2=t1+.42*sin(ph-1.15)-.12;float k=.42;
    vec2 q=s<k?vec2(cos(t1),sin(t1))*s:vec2(cos(t1),sin(t1))*k+vec2(cos(t2),sin(t2))*(s-k);
    float w=.40*(1.-.42*pow(s,2.4));float z=-c*w-.16*s*s+.07*sin(s*3.1);q.y-=.05*c*c;return vec3(q.x*sd*1.18,q.y,z+.12);}
  void main(){
    vec3 P;float al=1.,sz=1.;vec3 cl=mix(vec3(1.,.62,.20),vec3(1.,.90,.62),b.x);
    if(mode<.5){ // 鶴
      float ph=t*5.4+k0;vec3 m;
      if(a.x<.66){float s=pow(a.y,.82),c=a.z;
        if(s>.62){float f=(floor(c*7.)+.5)/7.;c=f+(fract(a.z*7.)-.5)*.055;s=.62+(s-.62)*(1.12-.55*abs(f-.22)-.25*f);}
        else{float f=(floor(s*15.)+.5)/15.;s=mix(s,f+(fract(s*15.)-.5)*.022,step(.45,c)*.85);if(a.w>.8)c*=.06;}
        m=wing(b.y<.5?-1.:1.,s,c,ph);cl=mix(cl,vec3(1.,.96,.80),smoothstep(.1,.0,c)*.8);cl=mix(cl,vec3(.86,.34,.07),smoothstep(.55,1.,c)*.55);al=.8;}
      else if(a.x<.80){float u=a.y*2.-1.,r=.105*sqrt(1.-u*u)*(1.-.25*u);m=vec3(cos(a.z*6.283)*r,sin(a.z*6.283)*r,u*.34);al=.75;}
      else if(a.x<.90){float u=a.y;float r=.034*(1.-.35*u);m=vec3(cos(a.z*6.283)*r,sin(a.z*6.283)*r+.05*sin(u*3.1)+.07*u,.30+u*.60);
        if(u>.86){m=vec3(cos(a.z*6.283)*.04,.075+sin(a.z*6.283)*.04,.86+(a.w-.5)*.09);if(sin(a.z*6.283)>.2)cl=vec3(1.,.10,.05);}
        if(u>.95){m=vec3(0.,.065,.90+a.w*.17);cl=vec3(1.,.8,.4);}}
      else if(a.x<.95){float f=(floor(a.y*6.)+.5)/6.-.5;m=vec3(f*.34*a.z,.0,-.3-a.z*.24);}
      else{m=vec3((a.y<.5?-.03:.03),-.02-.05*a.z,-.3-a.z*.72);al=.8;}
      m.y-=.05*sin(ph);m+=(b.xyz-.5)*.012;P=pos+rot*m;sz=.0165*(.45+1.1*b.w*b.w);al*=.75+.45*sin(t*9.*b.z+b.w*40.);al*=clamp(5.2/-P.z,.16,1.)*.62;if(b.w>.985){sz*=2.2;al*=1.5;}
      al*=smoothstep(.55,1.4,-P.z);
    }else if(mode<1.5){ // 鶴の軌跡に残る金粉
      float age=pow(a.x,1.6)*.42,u=prog-age;if(u<0.||u>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
      float f=u*22.;int i=int(floor(f));vec3 A,B;for(int j=0;j<23;j++)if(j==i){A=path[j];B=path[j+1];}
      P=mix(A,B,fract(f))+(b.xyz-.5)*vec3(1.3,.5,1.3)*(.25+age*4.5);P.y-=age*age*5.;sz=.022*(.4+b.w);al=(1.-age/.42)*.75*(.6+.4*sin(t*11.*b.z+b.w*30.));if(-P.z<.4)al=0.;
    }else if(mode<2.5){ // 扉からあふれる光
      float dl=a.w*.7,q=t-dl;if(q<0.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
      float e=1.-exp(-1.15*q);vec3 v=vec3((a.x-.5)*7.,(a.y-.42)*7.5,2.+a.z*7.4);P=vec3((b.x-.5)*1.7*asp,(b.y-.45)*1.7,-7.)+v*e;P.x+=sin(q*2.+b.z*30.)*.12;P.y-=q*q*.10;
      sz=.030*(.35+b.w*1.3);al=smoothstep(0.,.15,q)*(1.-smoothstep(1.6,3.6,q))*.9*(.7+.3*sin(t*12.*b.z+b.w*50.));if(-P.z<.35)al=0.;
    }else{ // 花火
      float lag=a.w*a.w*.50,q=t-shell.w-lag;vec2 c=shell.xy;float R=shell.z;
      if(t<shell.w){ float z=clamp(t/shell.w,0.,1.),y=1.-pow(1.-z,2.);float back=a.x*.20;float yy=1.-pow(1.-max(0.,z-back),2.);
        vec2 s=mix(rise,c,yy);s.x+=sin(yy*9.)*.012+(b.x-.5)*.02*back*8.;gl_Position=vec4(s,0.,1.);gl_PointSize=px*(1.+2.2*b.w)*(1.-back*3.);float o=(a.y<.16?1.:0.)*(1.-back*5.)*(1.-smoothstep(.9,1.,z));col=vec4(vec3(1.,.75,.38)*o,o);return;}
      if(q<0.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
      float id=floor(a.x*190.),h1=fract(sin(id*12.9898+shell.x*7.)*43758.5),h2=fract(sin(id*78.233+shell.y*5.)*24634.6);float th=h1*6.2832,z=h2*2.-1.,r=sqrt(1.-z*z);vec2 d=vec2(cos(th)*r,z);float sp=.9+.1*fract(h1*17.);bool core=h2*9.-floor(h2*9.)>.70;if(core)sp*=.5;
      float e=1.-exp(-2.5*q);vec2 s=c+d*R*sp*e*vec2(1./asp,1.);s.y-=.055*q*q;s.x+=sin(q*3.+b.z*20.)*.004*q;
      float hold=k0;float m=0.;if(hold>0.){float st=.70+b.z*.40;m=smoothstep(st,st+.90,t-shell.w);s=mix(s,to,m);}
      gl_Position=vec4(s,0.,1.);float fade=1.-smoothstep(1.1,2.7,q);float tw=.62+.38*sin(q*22.*(.4+b.z)+b.w*60.);
      if(hold>0.)fade=mix(max(fade,smoothstep(.9,1.3,q)*.55),.62,m)*(1.-smoothstep(2.5,3.3,t-shell.w));
      gl_PointSize=px*mix((1.7+1.6*b.w)*(1.35-a.w*.7),1.3+1.5*b.w,m)*(1.+1.8*exp(-6.*q));vec3 h=mix(vec3(1.,.96,.82),mix(vec3(1.,.70,.26),vec3(.92,.32,.08),smoothstep(.7,2.4,q)),smoothstep(0.,.35,q));if(core&&m<.5)h=mix(h,vec3(1.,.90,.72),.6);h=mix(h,vec3(1.,.80,.42),m);
      float o=fade*tw*(1.-a.w*.72*(1.-m))*mix(1.25,.8,m);col=vec4(h*o,o);return;
    }
    float dd=max(-P.z,.05);gl_Position=vec4(P.x*F/dd/asp,P.y*F/dd,0.,1.);gl_PointSize=clamp(px*sz*F*420./dd,1.,px*13.);al=clamp(al,0.,1.);col=vec4(cl*al,al);
  }`, FS = "precision mediump float;varying vec4 col;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.0,r);gl_FragColor=col*(k*k*.75+smoothstep(.45,.0,r)*.6);}";
  let cv, g, p, u = {}, tb, raf = 0, job = null, bad = false;
  function init() {
    if (g || bad) return !!g; cv = document.createElement("canvas"); cv.id = "gl"; g = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
    if (!g) { bad = true; return false; }
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); return o; };
    p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); ["a", "b", "to"].forEach((n, i) => g.bindAttribLocation(p, i, n)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { bad = true; g = null; return false; } g.useProgram(p);
    const d = new Float32Array(N * 4); for (let j = 0; j < 2; j++) { for (let i = 0; i < d.length; i++) d[i] = Math.random(); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, d, g.STATIC_DRAW); g.enableVertexAttribArray(j); g.vertexAttribPointer(j, 4, g.FLOAT, false, 0, 0); }
    tb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, tb); g.bufferData(g.ARRAY_BUFFER, new Float32Array(N * 2), g.STATIC_DRAW); g.enableVertexAttribArray(2); g.vertexAttribPointer(2, 2, g.FLOAT, false, 0, 0);
    ["mode", "t", "asp", "px", "prog", "k0", "pos", "rot", "path", "shell", "rise"].forEach(n => u[n] = g.getUniformLocation(p, n)); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE);
    cv.addEventListener("webglcontextlost", () => { bad = true; stop(); }); return true;
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; if (job) { const f = job.end; job = null; f && f(); } if (cv) cv.remove(); }
  function play(host, before, sec, draw) {
    if (!init()) return Promise.resolve(false); stop(); host.insertBefore(cv, before || null);
    const w = host.clientWidth, h = host.clientHeight, d = Math.min(devicePixelRatio || 1, 2); cv.width = w * d; cv.height = h * d; g.viewport(0, 0, cv.width, cv.height); g.uniform1f(u.asp, w / h); g.uniform1f(u.px, d * h / 844);
    return new Promise(ok => { const j = job = { end: () => ok(true) }, t0 = performance.now(); const tick = n => { if (job !== j) return; const t = Math.max(0, (n - t0) / 1000); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); if (t > sec) return stop(); g.uniform1f(u.t, t); draw(t, w / h); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); });
  }
  /* 鶴の飛ぶ道：画面上の位置(x,y)と奥行き。朝日から生まれ、富士をめぐり、手前へ */
  const K = [[.05, .36, 34], [.05, .36, 30], [.45, .62, 20], [.72, .42, 12.5], [.12, .12, 9.2], [-.62, .22, 7.6], [-.5, .62, 6.2], [.12, .55, 4.7], [.12, .16, 2.9], [0, .55, .7], [0, 1.2, -1.5]];
  const V = { sub: (a, b) => a.map((x, i) => x - b[i]), n: a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
  function at(q, asp) { const f = Math.max(0, Math.min(.9999, q)) * (K.length - 3), i = Math.floor(f) + 1, t = f - i + 1, c = j => { const [a, b, z] = K[j]; return [a * z / F * asp, b * z / F, -z]; }, [a, b, d, e] = [c(i - 1), c(i), c(i + 1), c(i + 2)]; return b.map((_, k) => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t)); }
  function crane(host, before, sec = 6.2, from) {
    if (from) { K[0] = [from[0], from[1], 34]; K[1] = [from[0], from[1], 30]; }
    const pt = new Float32Array(72); let ready = false;
    return play(host, before, sec, (t, asp) => {
      if (!ready) { for (let i = 0; i < 24; i++) pt.set(at(i / 22, asp), i * 3); g.uniform3fv(u.path, pt); ready = true; }
      const q = Math.pow(t / sec, .92); g.uniform1f(u.mode, 1); g.uniform1f(u.prog, q); g.drawArrays(g.POINTS, 0, N * .55 | 0);
      [[0, 0, 0, 1, 0], [-1.35, -.35, -.055, .74, 1.3], [1.35, -.15, -.085, .74, 2.6]].forEach(([dx, dy, lag, sc, ph], i) => {
        const z = q + lag; if (z < 0) return; const e = .012, P = at(z, asp), v = V.sub(at(z + e, asp), at(z - e, asp)), fw = V.n(v), v2 = V.n(V.sub(at(z + e * 4, asp), at(z + e * 2, asp))), turn = V.x(fw, v2)[1];
        const ro = Math.max(-.9, Math.min(.9, turn * -2.6)); let rt = V.n(V.x([0, 1, 0], fw)), up = V.x(fw, rt); const c = Math.cos(ro), s = Math.sin(ro), r2 = rt.map((x, j) => x * c + up[j] * s), u2 = up.map((x, j) => x * c - rt[j] * s);
        P[0] += rt[0] * dx; P[1] += dy; P[2] += rt[2] * dx - (i ? .6 : 0); g.uniform1f(u.mode, 0); g.uniform1f(u.k0, ph); g.uniform3fv(u.pos, P); g.uniformMatrix3fv(u.rot, false, new Float32Array([...r2, ...u2, ...fw].map(x => x * sc))); g.drawArrays(g.POINTS, 0, i ? N * .5 | 0 : N);
      });
    });
  }
  const gush = (host, before) => play(host, before, 4.3, () => { g.uniform1f(u.mode, 2); g.drawArrays(g.POINTS, 0, N * .6 | 0); });
  /* 花火：shots=[打上時刻, x, y, 半径]。最後の一発が文字になる */
  function fireworks(host, before, shots, targets, onBurst) {
    if (!init()) return Promise.resolve(false); const last = shots.length - 1, d = new Float32Array(N * 2), fl = [];
    if (targets && targets.length) for (let i = 0; i < N; i++) { const q = targets[Math.random() * targets.length | 0]; d[i * 2] = q[0] + (Math.random() - .5) * .004; d[i * 2 + 1] = q[1] + (Math.random() - .5) * .003; }
    g.bindBuffer(g.ARRAY_BUFFER, tb); g.bufferData(g.ARRAY_BUFFER, d, g.STATIC_DRAW); const up = .95;
    return play(host, before, shots[last][0] + up + 3.4, t => shots.forEach(([s, x, y, R], i) => {
      const q = t - s; if (q < 0 || (i < last && q > up + 3.4)) return; if (q > up && !fl[i]) { fl[i] = 1; onBurst && onBurst(i, x, y); }
      g.uniform1f(u.mode, 3); g.uniform1f(u.t, q); g.uniform1f(u.k0, i === last && targets ? 1 : 0); g.uniform4f(u.shell, x, y, R, up); g.uniform2f(u.rise, x * .5, -.35); g.drawArrays(g.POINTS, 0, i === last ? N : N * .62 | 0);
    }));
  }
  return { crane, gush, fireworks, stop, warm: init };
})();
