var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, ss = (a, b, x) => {
  x = cl((x - a) / (b - a));
  return x * x * (3 - 2 * x);
}, mix = (a, b, t) => a + (b - a) * t;
const NEWYEAR = new Date(2027, 0, 1).getTime();
const SEASONS = [["春", [1.1, 0.84, 0.98], [1, 0.6, 0.7], [1, 0.9, 0.92], 0], ["夏", [0.74, 1.06, 1.16], [0.55, 0.95, 0.45], [1, 1, 0.6], 1], ["秋", [1.24, 0.86, 0.62], [0.92, 0.22, 0.08], [1, 0.62, 0.16], 0], ["冬", [0.9, 1, 1.22], [0.92, 0.95, 1], [1, 1, 1], 1]];
class Toshikoshi extends Nenga {
  async load(progress) {
    const A = ["night", "dawn", "art", "stand", "dress", "dtalk", "horse2", "hplain", "hdress", "hrear", "cover"];
    let n = 0;
    this.t = {};
    const nv = navigator, small = this.small = nv.deviceMemory && nv.deviceMemory <= 4 || this.R.capabilities.maxTextureSize <= 4096 || Math.min(screen.width, screen.height) <= 375;
    const an = Math.min(8, this.R.capabilities.getMaxAnisotropy());
    await Promise.all(A.map((k) => new Promise((ok, ng) => new THREE.TextureLoader().load("assets/" + k + (small && ["night", "dawn", "horse2"].includes(k) ? "-s" : "") + ".webp", (t) => {
      t.premultiplyAlpha = !["night", "dawn", "art", "cover"].includes(k);
      t.anisotropy = an;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      this.t[k] = t;
      progress && progress(++n / A.length);
      ok();
    }, void 0, ng))));
    this.t.cardbg = this.t.cover;
    this.build();
    for (const k of A) if (k !== "cover") this.R.initTexture(this.t[k]);
  }
  // 破片は使わず、金の粒だけで文字を作る
  shards() {
    let s = 20270101;
    this.rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    const T = THREE;
    this.sU = { p: { value: new T.Vector4() }, T: { value: 0 }, sw: { value: new T.Vector3(0.5, 0.25, 0) }, W: { value: 1 } };
    this.extra();
  }
  extra() {
    const T = THREE, sc = this.sc, V = "varying vec2 vUv;";
    const g = new T.PlaneGeometry(570 / 540, 1, 20, 16);
    g.translate(0, 0.5, 0);
    this.ho = new T.Mesh(g, new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      uniforms: { M: { value: this.t.horse2 }, A: { value: 0 }, B: { value: 0 }, m: { value: 0 }, T: { value: 0 }, al: { value: 0 }, star: { value: 0 }, tint: { value: new T.Vector3(1, 1, 1) }, wv: { value: 0 } },
      vertexShader: `${V}uniform float T,wv;void main(){vUv=uv;vec3 p=position;float t=smoothstep(.12,.42,p.x)*smoothstep(.2,.5,p.y);p.y+=t*wv*.035*sin(T*9.+p.x*9.);float mn=smoothstep(.62,.9,p.y)*smoothstep(-.28,-.1,p.x);p.x+=mn*wv*.012*sin(T*12.+p.y*22.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `precision highp float;${V}uniform sampler2D M;uniform float A,B,m,al,star,T;uniform vec3 tint;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      vec4 f(float i,vec2 u){vec2 c=vec2(mod(i,5.),floor(i/5.));return texture2D(M,vec2((c.x+clamp(u.x,.004,.996))/5.,1.-(c.y+1.-clamp(u.y,.004,.996))/5.));}
      void main(){vec4 a=mix(f(A,vUv),f(B,vUv),m);vec2 d=vec2(.009,.0);float hl=0.;for(int i=0;i<8;i++){float g=float(i)*.7854;hl+=mix(f(A,vUv+vec2(cos(g),sin(g))*.020).a,f(B,vUv+vec2(cos(g),sin(g))*.020).a,m);}hl/=8.;
        vec3 c=a.rgb*tint;float up=mix(f(A,vUv+vec2(-.006,.014)).a,f(B,vUv+vec2(-.006,.014)).a,m);c+=vec3(1.,.82,.52)*max(0.,a.a-up)*.75;
        vec2 q=floor(vUv*vec2(74.,70.));float s=step(.80,h(q))*(.5+.5*sin(T*6.+h(q+3.)*40.));vec2 w=fract(vUv*vec2(74.,70.))-.5;float dt=smoothstep(.42,.05,length(w));
        vec3 st=vec3(1.,.86,.56)*dt*s*1.6+vec3(.75,.82,1.)*.12;vec4 o=vec4(c,a.a);o=mix(o,vec4(st*a.a,a.a*.05),star);
        o.rgb+=vec3(1.,.78,.42)*hl*(1.-a.a)*(.30+.3*star);gl_FragColor=o*al;}`
    }));
    this.ho.renderOrder = 21;
    sc.add(this.ho);
    const sg = new T.PlaneGeometry(864 / 1138, 1152 / 1138, 34, 44);
    sg.translate(0, 576 / 1138, 0);
    this.hq = new T.Mesh(sg, new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      uniforms: { A: { value: this.t.hdress }, B: { value: this.t.hplain }, w: { value: 0 }, bd: { value: 0 }, T: { value: 0 }, al: { value: 0 }, star: { value: 0 }, tint: { value: new T.Vector3(1, 1, 1) }, wv: { value: 0 } },
      vertexShader: `${V}uniform float T,wv,bd;void main(){vUv=uv;vec3 p=position;vec2 q=vec2(uv.x*864.,(1.-uv.y)*1152.);
        float t=smoothstep(660.,840.,q.x)*smoothstep(1000.,560.,q.y);p.y+=t*wv*.022*sin(T*2.6+q.x*.012);p.x+=t*wv*.012*sin(T*2.1);
        float mn=smoothstep(330.,480.,q.x)*smoothstep(520.,420.,q.y);p.x+=mn*wv*.012*sin(T*3.+q.y*.03);
        float br=smoothstep(900.,650.,q.y);p.y+=br*.004*sin(T*1.8);
        vec2 v=vec2(420.,500.);float d=(v.x-q.x)*.62+(v.y-q.y)*.78;float w=smoothstep(10.,250.,d);float a=bd*w;vec2 pv=vec2((v.x/864.-.5)*.7592,(1.-v.y/1152.)*1.0123);vec2 r=p.xy-pv;p.xy=pv+vec2(cos(a)*r.x-sin(a)*r.y,sin(a)*r.x+cos(a)*r.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `precision highp float;${V}uniform sampler2D A,B;uniform float w,al,star,T;uniform vec3 tint;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      vec4 f(vec2 u){vec2 q=clamp(u,.001,.999);float e=u.y+sin(u.x*26.+T*4.)*.012+sin(u.x*9.)*.018,L=1.02-w*1.1;return mix(texture2D(A,q),texture2D(B,q),smoothstep(L-.012,L+.012,e)*step(.001,w));}
      void main(){vec4 a=f(vUv);float hl=0.;for(int i=0;i<8;i++){float g=float(i)*.7854;hl+=f(vUv+vec2(cos(g)*1.33,sin(g))*.017).a;}hl/=8.;vec3 c=a.rgb*tint;c+=vec3(1.,.82,.52)*max(0.,a.a-f(vUv+vec2(-.007,.011)).a)*.65;
        float e=vUv.y+sin(vUv.x*26.+T*4.)*.012+sin(vUv.x*9.)*.018,L=1.02-w*1.1,on=step(.001,w)*step(w,.999);c+=vec3(1.,.72,.28)*exp(-abs(e-L)*46.)*1.6*a.a*on;vec2 g=vUv*vec2(120.,160.);float dd=smoothstep(.45,.05,length(fract(g)-.5));c+=vec3(1.,.82,.42)*dd*step(.86,h(floor(g)+floor(T*9.)))*exp(-abs(e-L-.05)*13.)*1.8*a.a*on;
        vec2 q=floor(vUv*vec2(84.,112.));float s=step(.80,h(q))*(.5+.5*sin(T*6.+h(q+3.)*40.)),dt=smoothstep(.42,.05,length(fract(vUv*vec2(84.,112.))-.5));vec3 st=vec3(1.,.86,.56)*dt*s*1.6+vec3(.75,.82,1.)*.12;vec4 o=mix(vec4(c,a.a),vec4(st*a.a,a.a*.05),star);o.rgb+=vec3(1.,.78,.42)*hl*(1.-a.a)*(.26+.3*star);gl_FragColor=o*al*smoothstep(0.,.02,vUv.y);}`
    }));
    this.hq.renderOrder = 21;
    sc.add(this.hq);
    this.hs = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform float a;void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(.06,.03,.12,a*smoothstep(1.,.1,r));}` }));
    this.hs.renderOrder = 12;
    sc.add(this.hs);
    const glow = (k) => new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: T.AdditiveBlending, uniforms: { a: { value: 0 }, T: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform float a,T;void main(){vec2 q=(vUv-.5)*2.;float r=length(q);${k}gl_FragColor=vec4(c*a*smoothstep(1.,.7,r),1.);}` }));
    this.orb = glow("float n=atan(q.y,q.x);vec3 c=vec3(1.,.95,.78)*smoothstep(.17,.13,r)+vec3(1.,.72,.30)*(exp(-r*5.5)*1.3)+vec3(1.,.8,.4)*pow(abs(cos(n*2.+T*.6)),40.)*exp(-r*4.)*.9;");
    this.orb.renderOrder = 40;
    sc.add(this.orb);
    this.rip = [0, 1, 2, 3].map(() => {
      const m = glow("float w=abs(r-.8);vec3 c=vec3(1.,.80,.45)*(exp(-w*42.)*.8+exp(-w*9.)*.16);");
      m.renderOrder = 9;
      sc.add(m);
      return m;
    });
    sc.add(this.hl = new T.HemisphereLight(10465535, 5911576, 0.75));
    const d = this.dl = new T.DirectionalLight(16767392, 1.25);
    d.position.set(-1.6, 1.8, 2.4);
    sc.add(d);
    const d2 = new T.DirectionalLight(8363263, 0.6);
    d2.position.set(2.2, 0.4, 0.6);
    sc.add(d2);
    const pr = [[0, 1], [0.05, 1], [0.12, 0.985], [0.2, 0.94], [0.245, 0.86], [0.262, 0.74], [0.272, 0.6], [0.282, 0.46], [0.292, 0.33], [0.3, 0.22], [0.312, 0.12], [0.335, 0.04], [0.345, 0], [0.325, -0.01], [0.3, 0]].map((p) => new T.Vector2(p[0], p[1]));
    const bg = new T.LatheGeometry(pr, 72);
    const cv = (w, h, f) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      f(c.getContext("2d"), w, h);
      const t = new T.CanvasTexture(c);
      t.wrapS = T.RepeatWrapping;
      t.anisotropy = 8;
      return t;
    };
    const line = (x, w, h, hi, lo) => {
      for (const y of [0.1, 0.3, 0.315, 0.52, 0.62, 0.635, 0.8, 0.9]) {
        x.fillStyle = hi;
        x.fillRect(0, y * h, w, h * 7e-3);
        x.fillStyle = lo;
        x.fillRect(0, y * h + h * 7e-3, w, h * 5e-3);
      }
      for (let i = 0; i < 4; i++) {
        const X = (i + 0.5) * w / 4;
        x.fillStyle = hi;
        x.fillRect(X - w * 0.012, h * 0.12, w * 6e-3, h * 0.5);
        x.fillRect(X + w * 8e-3, h * 0.12, w * 6e-3, h * 0.5);
      }
      for (let i = 0; i < 4; i++) for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) {
        const X = (i + 0.5) * w / 4 + w * 0.045 + a * w * 0.053, Y = h * (0.355 + b * 0.055);
        const g2 = x.createRadialGradient(X - 2, Y - 3, 1, X, Y, h * 0.018);
        g2.addColorStop(0, hi);
        g2.addColorStop(1, lo);
        x.fillStyle = g2;
        x.beginPath();
        x.arc(X, Y, h * 0.016, 0, 7);
        x.fill();
      }
      for (let i = 0; i < 2; i++) {
        const X = (i + 0.25) * w / 2;
        x.strokeStyle = hi;
        x.lineWidth = h * 8e-3;
        x.beginPath();
        x.arc(X, h * 0.71, h * 0.052, 0, 7);
        x.stroke();
        for (let k = 0; k < 8; k++) {
          x.beginPath();
          x.ellipse(X + Math.cos(k * 0.785) * h * 0.028, h * 0.71 + Math.sin(k * 0.785) * h * 0.028, h * 0.015, h * 8e-3, k * 0.785, 0, 7);
          x.stroke();
        }
      }
    };
    const col = cv(2048, 1024, (x, w, h) => {
      const g2 = x.createLinearGradient(0, 0, 0, h);
      g2.addColorStop(0, "#8c7a4c");
      g2.addColorStop(0.5, "#6f6a48");
      g2.addColorStop(1, "#8f7440");
      x.fillStyle = g2;
      x.fillRect(0, 0, w, h);
      let s = 3;
      const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 2600; i++) {
        x.fillStyle = r() < 0.5 ? `rgba(60,110,92,${r() * 0.13})` : `rgba(30,18,8,${r() * 0.15})`;
        x.beginPath();
        x.ellipse(r() * w, r() * h, 3 + r() * 26, 4 + r() * 40, 0, 0, 7);
        x.fill();
      }
      line(x, w, h, "rgba(236,204,128,.85)", "rgba(20,12,4,.65)");
    }), bmp = cv(2048, 1024, (x, w, h) => {
      x.fillStyle = "#808080";
      x.fillRect(0, 0, w, h);
      line(x, w, h, "#ffffff", "#303030");
    });
    const uv = bg.attributes.uv, po = bg.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setY(i, cl(po.getY(i)));
    this.bellM = new T.MeshStandardMaterial({ map: col, bumpMap: bmp, bumpScale: 0.012, roughness: 0.46, metalness: 0.55, side: T.DoubleSide, transparent: true });
    const wd = this.woodM = new T.MeshStandardMaterial({ color: 5056275, roughness: 0.8, transparent: true }), rp = new T.MeshStandardMaterial({ color: 13215077, roughness: 0.9, transparent: true }), rd = new T.MeshStandardMaterial({ color: 10691612, roughness: 0.7, transparent: true });
    this.bellMs = [this.bellM, wd, rp, rd];
    const B = this.bell = new T.Group();
    sc.add(B);
    this.sw = new T.Group();
    this.sw.position.y = 1.16;
    B.add(this.sw);
    const bm = new T.Mesh(bg, this.bellM);
    bm.position.y = -1.16;
    this.sw.add(bm);
    const top = new T.Mesh(new T.TorusGeometry(0.055, 0.02, 12, 28), this.bellM);
    top.position.y = -0.12;
    this.sw.add(top);
    const box = (w, h, z, m, x, y, q) => {
      const e = new T.Mesh(new T.BoxGeometry(w, h, z), m);
      e.position.set(x, y, q);
      B.add(e);
      return e;
    };
    box(1.16, 0.075, 0.1, wd, 0, 1.17, 0);
    for (const s of [-1, 1]) {
      const c = new T.Mesh(new T.CylinderGeometry(0.036, 0.042, 1.36, 20), wd);
      c.position.set(s * 0.52, 0.5, 0);
      B.add(c);
    }
    box(1.02, 0.05, 0.05, wd, 0, 1.05, -0.03);
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
      const c = new T.Mesh(new T.TorusGeometry(0.049, 0.01, 8, 24), k ? rp : rd);
      c.rotation.x = PI / 2;
      c.position.set(s * 0.52, 0.96 - k * 0.03, 0);
      B.add(c);
    }
    this.log = new T.Group();
    const lg = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.22, 24), wd);
    lg.rotation.z = PI / 2;
    this.log.add(lg);
    const cap = new T.Mesh(new T.CylinderGeometry(0.042, 0.042, 0.035, 24), rp);
    cap.rotation.z = PI / 2;
    cap.position.x = -0.1;
    this.log.add(cap);
    B.add(this.log);
    this.ropes = [0, 1].map(() => {
      const r = new T.Mesh(new T.CylinderGeometry(6e-3, 6e-3, 1, 8), rp);
      B.add(r);
      return r;
    });
    B.traverse((o) => {
      if (o.isMesh) o.renderOrder = 15;
    });
    this.dg = new T.Group();
    sc.add(this.dg);
    const di = (s) => {
      const t = new T.CanvasTexture(brushDigit(s));
      t.anisotropy = 4;
      return t;
    };
    this.digT = () => {
      const set = "2026".split("").concat("7").map(di);
      return set;
    };
    this.digs = [0, 1, 2, 3, 4].map((i) => {
      const m = new T.Mesh(new T.PlaneGeometry(0.75, 1), new T.MeshBasicMaterial({ transparent: true, depthTest: false, side: T.DoubleSide, opacity: 0 }));
      m.position.x = (Math.min(i, 3) - 1.5) * 0.62;
      m.renderOrder = 41;
      this.dg.add(m);
      return m;
    });
  }
  // 年が明けたか（確かめる時は、どちらかを選べる）
  get after() {
    return this.force != null ? this.force : Date.now() >= NEWYEAR;
  }
  setCard(d) {
    this.src = d;
    const T = THREE, W = this.W, af = this.isAfter = this.after, c = this.d = __spreadProps(__spreadValues({}, d), { g: af ? d.g2 : d.g, m: af ? d.m2 : d.m, d: af ? "令和九年 元旦" : "令和八年 師走" }), land = W > 1.5;
    this.nw = Math.min(W * 0.92, 2.5);
    this.nh = land ? 0.7 : 0.66;
    this.ny = 1 - (land ? 0.12 : Math.min(0.24, 58 / (this.phh / 2))) - this.nh / 2;
    const to = (d.to || "").trim(), ls = [];
    if (d.co) ls.push({ s: d.co, k: 0.46 });
    ls.push({ s: to ? to + (d.hon ? " " + d.hon : "") : "あなたへ", k: 1 });
    const mk = (lines, mesh, at) => {
      const G = goldText(lines, this.nw / this.nh);
      (this.thin = this.thin || {})[at] = cl((0.32 - G.size) / 0.14);
      const tx = new T.CanvasTexture(G.c);
      tx.anisotropy = 4;
      const u2 = mesh.material.uniforms;
      if (u2.M.value) u2.M.value.dispose();
      u2.M.value = tx;
      mesh.scale.set(this.nw, this.nh, 1);
      mesh.position.set(0, this.ny, 0);
      const P = G.pts.length ? G.pts : [[0, 0]], n = this.nD, b = this.dG.attributes[at].array;
      for (let i = 0; i < n; i++) {
        const q = P[Math.min(P.length - 1, (i * 7919 % n + this.rnd()) / n * P.length | 0)];
        b.set([q[0] * this.nw, q[1] * this.nh + this.ny, 0.05], i * 3);
      }
      this.dG.attributes[at].needsUpdate = true;
    };
    mk(ls, this.g1, "t1");
    mk([{ s: cut(c.g || (af ? "謹賀新年" : "良いお年を"), " "), k: 1 }, { s: af ? "令和九年 ひつじ年" : "令和八年 うま年", k: 0.5 }], this.g2, "t2");
    this.lc = drawLetter(c, this.lc);
    this.lt.dispose();
    this.lt = new T.CanvasTexture(this.lc);
    this.lt.anisotropy = this.R.capabilities.getMaxAnisotropy();
    const u = this.let.material.uniforms;
    u.F.value = this.lt;
    if (!this.seal) {
      const k = document.createElement("canvas");
      k.width = 864;
      k.height = 1152;
      this.sealT = new T.CanvasTexture(k);
      this.seal = k;
    }
    const x = this.seal.getContext("2d"), f = "400 $px " + BRUSH;
    x.drawImage(this.t.cover.image, 0, 0, 864, 1152);
    x.fillStyle = foil(x, 250, 250, 620, 880);
    vdraw(x, vtok("年が明けると"), 520, 300, 72, f);
    vdraw(x, vtok("この手紙は変わります"), 390, 300, 52, f);
    this.sealT.needsUpdate = true;
    u.B.value = af ? this.t.art : this.sealT;
    const D = this.digT();
    this.digs.forEach((m, i) => {
      if (m.material.map) m.material.map.dispose();
      m.material.map = D[i];
      m.material.needsUpdate = true;
    });
  }
  resize(w, h) {
    super.resize(w, h);
    const L = this.L, W = this.W;
    L.bs = Math.min(W * 0.92 / 1.36, 1.02);
    L.by = -0.7;
    L.dy = 1 - (W > 1.5 ? 0.13 : Math.min(0.24, 62 / (h / 2))) - 0.2;
    L.ds = Math.min(0.4, W * 0.8 / 2.7);
    L.hs = Math.min(W * 0.75, 0.98);
    L.cy = L.by + L.bs * 0.6;
    L.ch = L.bs * 1.2;
    if (this.src) this.setCard(this.src);
  }
  go(s) {
    if (s === "notice") s = "show";
    if (s === "idle") this.tk = 0;
    super.go(s);
  }
  hr(i, j, m) {
    const u = this.ho.material.uniforms;
    u.A.value = i;
    u.B.value = j == null ? i : j;
    u.m.value = m || 0;
  }
  step(dt) {
    const PI2 = Math.PI, sin = Math.sin, cos = Math.cos, L = this.L, W = this.W, sn = this.snd;
    let S = this.state;
    this.st += dt;
    this.T += dt;
    this.hop += dt;
    const Tm = this.T;
    this.px += (this.tx - this.px) * Math.min(1, dt * 3.5);
    this.py += (this.ty - this.py) * Math.min(1, dt * 3.5);
    this.shake *= Math.exp(-dt * 5);
    this.flash *= Math.exp(-dt * 3.2);
    const t = S === "idle" ? -1 : S === "letter" ? 60 + this.st : this.st, af = this.isAfter, su = this.sh.material.uniforms, hu = this.ho.material.uniforms, bu = this.bg.material.uniforms, p = this.sU.p.value;
    p.set(0, 0, 0, 0);
    if (S === "letter" && !af && this.after && this.force == null) {
      this.flipT = 0;
      this.setCard(this.src);
      this.go("show");
      this.st = 10.8;
      this.ev = { g: 1, mu: 1, run: 1 };
      for (let k2 = 0; k2 < 18; k2++) this.ev["k" + k2] = 1;
      this.flash = 0.7;
      sn.play("gong");
      this.on.cross && this.on.cross();
      return;
    }
    const hit = 0.42, bv = t < 0 ? 1 : 1 - ss(1.6, 2.7, t);
    this.bell.visible = bv > 0;
    if (bv > 0) {
      this.bell.scale.setScalar(L.bs);
      this.bell.position.set(0, L.by + (1 - ss(0, 1.4, S === "idle" ? this.st : 9)) * -0.05 + (1 - bv) * 0.12, -0.05);
      this.bell.rotation.y = this.px * 0.35 + sin(Tm * 0.4) * 0.05;
      this.bell.rotation.x = this.py * 0.1;
      const k2 = t - hit;
      this.sw.rotation.z = t < 0 ? sin(Tm * 1.1) * 6e-3 : k2 > 0 ? 0.075 * Math.exp(-k2 * 0.9) * sin(k2 * 5.2) : 0;
      const pull = t < 0 ? 0.02 + 0.015 * sin(Tm * 1.1) : t < 0.27 ? mix(0.02, 0.12, ss(0, 0.27, t)) : t < hit ? mix(0.12, 0, Math.pow((t - 0.27) / (hit - 0.27), 2)) : 0.09 * ss(0, 0.4, k2) * Math.exp(-k2 * 0.5);
      this.log.position.set(0.315 + 0.115 + pull, 0.12 + pull * 0.18, 0);
      this.ropes.forEach((r, i) => {
        const x2 = this.log.position.x - 0.06 + i * 0.12, y2 = this.log.position.y + 0.04, tx = 0.445 + (i - 0.5) * 0.08, ty = 1.12, ln = Math.hypot(tx - x2, ty - y2);
        r.position.set((x2 + tx) / 2, (y2 + ty) / 2, 0);
        r.scale.y = ln;
        r.rotation.z = -Math.atan2(tx - x2, ty - y2);
      });
      this.bellMs.forEach((m) => m.opacity = bv);
    }
    if (S === "show") {
      this.once("g", hit, () => {
        sn.play("gong");
        this.shake = 0.5;
        this.flash = 0.16;
      });
      this.once("mu", 1.6, () => sn.music("quiet"));
      this.once("run", 3, () => sn.music("run"));
    }
    this.rip.forEach((m, i) => {
      const k2 = (t - hit - i * 0.34) / 2.3, k22 = (t - (af ? 14.35 : 22.3) - i * 0.2) / 1.9, q = k2 > 0 && k2 < 1 ? k2 : k22 > 0 && k22 < 1 && t < 26 ? k22 : -1;
      m.visible = q > 0;
      if (q > 0) {
        m.position.set(0, k2 < 1 ? L.by + L.bs * 0.5 : L.dy, -0.3);
        m.scale.setScalar(0.3 + q * 3.6);
        m.material.uniforms.a.value = (1 - q) * (1 - q) * 0.75;
      }
    });
    const dv = ss(1.5, 2.3, t) * (1 - ss(16.3, 16.9, t));
    this.dg.visible = dv > 0;
    if (dv > 0) {
      this.dg.position.set(0, L.dy, 0);
      const f = af ? ss(14, 14.75, t) : 0, pop = 1 + 0.35 * Math.exp(-Math.pow((t - 14.8) * 5, 2));
      this.digs.forEach((m, i) => {
        const e = ss(1.5 + i * 0.12, 2.2 + i * 0.12, t);
        m.scale.setScalar(L.ds * (i === 4 ? pop : 1) * (0.7 + 0.3 * e));
        m.position.y = 0;
        m.position.x = (Math.min(i, 3) - 1.5) * 0.62 * L.ds * 1.25;
        m.material.opacity = dv * (i === 3 ? f < 0.5 ? 1 : 0 : i === 4 ? f >= 0.5 ? 1 : 0 : 1) * e;
        m.rotation.x = i === 3 ? f * PI2 : i === 4 ? (f - 1) * PI2 : 0;
        const g = 1 + (i === 4 ? 0.5 * Math.exp(-Math.pow((t - 14.9) * 3, 2)) : 0);
        m.material.color.setRGB(g, g, g);
      });
    }
    const t0 = 2.9, t1 = 10.3, HS = L.hs, gy = -0.86, hx1 = af ? Math.min(W * 0.5 - HS * 0.4, 0.52) : 0;
    let hv = 0, x = 0, y = gy, z = 0, s = HS, fl = 1, star = 0, wv = 0, pit = 0, trail = 0, spd = 0.02, tn = [1, 1, 1], pet = 0;
    let si = -1, still = 0, hw = 0, bd = 0;
    if (t > 1.9 && (t < 21 || !af)) {
      hv = ss(1.9, 2.7, t);
      star = 1 - ss(2.1, 3.2, t);
      if (t < t1 + 0.35) {
        const q = cl((t - t0) / (t1 - t0)), e = q < 0.06 ? q * q / 0.12 : q - 0.03, a = PI2 / 2 - 0 + e / 0.97 * PI2 * 4;
        const Rx = Math.max(0.16, Math.min(W * 0.5 - HS * 0.36, 1.05));
        const sa = sin(a);
        x = mix(cos(a) * Rx, hx1, ss(0.93, 1, q));
        if (q === 0) x = 0;
        z = -1.5 + sa * 1.5;
        z = mix(z, 0, ss(0.93, 1, q));
        y = gy + (1 - sa) * 0.36 * (1 - ss(0.95, 1, q)) + Math.abs(sin(Tm * 7.4)) * 0.03 * (q > 0 && q < 1 ? 1 : 0);
        const v = sa * 1;
        fl = cl(v * 4.5, -1, 1);
        if (Math.abs(fl) < 0.12) fl = 0.12 * (fl < 0 ? -1 : 1);
        if (q > 0.93) fl = mix(fl, 1, ss(0.93, 0.97, q));
        const ph = Tm * 1.95 * 12 % 12, i = Math.floor(ph);
        this.hr(i, (i + 1) % 12, ph - i);
        wv = 1;
        pit = 0.05 * sin(Tm * 12.2);
        trail = ss(3.1, 3.6, t) * (1 - ss(10, 11, t));
        spd = 0.02 + 0.3 * ss(3, 3.8, t) * (1 - ss(9.6, 10.4, t));
        if (q === 0) {
          still = 1;
          wv = 1;
          pit = 0;
        }
        for (let k2 = 0; k2 < 18; k2++) this.once("k" + k2, 3.1 + k2 * 0.4, () => sn.play("gallop"));
        const sq2 = cl((t - 3) / 7.2) * 4;
        const s1 = Math.min(3, Math.floor(sq2));
        si = t > 3.1 && t < 10.2 ? s1 : -1;
        const fq = sq2 - s1, A = SEASONS[s1], B = SEASONS[Math.min(3, s1 + 1)], w = ss(0.8, 1, fq), on = ss(3, 3.7, t) * (1 - ss(9.9, 11, t));
        tn = A[1].map((v2, i2) => mix(1, mix(v2, B[1][i2], w), on));
        pet = on * (1 - 0.75 * Math.exp(-Math.pow((fq - (fq > 0.5 ? 1 : 0)) * 9, 2)) * (t > 3.6 ? 1 : 0));
        this.pU.k1.value.set(...A[2]);
        this.pU.k2.value.set(...A[3]);
        this.pU.sn.value = A[4];
      } else if (t < 15 || !af) {
        x = hx1;
        still = 1;
        wv = 1;
        y = gy;
        if (af) {
          hw = ss(11.75, 12.75, t);
          bd = 0.42 * ss(11.6, 12.5, t) * (1 - ss(13.6, 14.5, t));
          this.once("hs", 11.8, () => sn.play("suzu"));
        } else {
          bd = 0.5 * ss(11.2, 12, t) * (1 - ss(12.5, 13, t));
          this.once("ne", 13, () => {
            sn.play("neigh");
            this.st += 1.5;
          });
          const gr = ss(17.6, 18.9, t), m = ss(25.7, 27.3, t);
          s = mix(mix(HS, HS * 1.1, gr), L.fs * (L.over ? 0.84 : 1.12), m);
          x = mix(0, L.fx - (L.over ? 0.02 : 0), m);
          y = mix(gy, L.fy, m) + Math.abs(sin(m * PI2 * 3)) * 0.05 * (m < 1 ? 1 : 0);
          if (S === "letter") bd = 0.42 * Math.sin(cl(this.hop / 1.5) * PI2);
        }
      } else {
        const k2 = t - 15;
        x = hx1;
        if (k2 < 1.25) {
          still = 2;
          y = gy - 0 + sin(cl(k2 / 1.25) * PI2) * 0.05;
          wv = 0.5;
          this.once("ne", 15.05, () => sn.play("neigh"));
        } else {
          const e = ss(0, 1, (k2 - 1.25) / 2.6);
          const ph = Tm * 1.95 * 12 % 12, i = Math.floor(ph);
          this.hr(12 + i, 12 + (i + 1) % 12, ph - i);
          wv = 1;
          x = mix(hx1, -W * 0.16, e);
          y = mix(gy, 0.02, e);
          z = -2 * e;
          star = ss(0, 0.35, e);
          hv = 1 - ss(0.62, 1, e);
          trail = ss(0, 0.1, e) * (1 - ss(0.7, 1, e)) * 0.8;
          pit = -0.22 * sin(e * PI2);
        }
      }
    }
    this.ho.visible = hv > 0 && !still;
    this.hq.visible = hv > 0 && !!still;
    if (this.hq.visible) {
      const u = this.hq.material.uniforms, r = still === 2;
      u.A.value = r ? this.t.hrear : this.t.hdress;
      u.B.value = r ? this.t.hrear : this.t.hplain;
      u.w.value = r ? 0 : hw;
      u.bd.value = bd;
      u.T.value = Tm;
      u.al.value = hv;
      u.star.value = star;
      u.wv.value = this.calm ? 0 : wv;
      this.hq.position.set(x + (r ? -0.016 : -0.026) * s, y + (r ? 5e-3 : -0.029) * s, z);
      this.hq.scale.set(s, s, s);
    }
    hu.al.value = hv;
    hu.star.value = star;
    hu.wv.value = this.calm ? 0 : wv;
    hu.T.value = Tm;
    const hz = z;
    this.ho.position.set(x, y, z);
    this.ho.scale.set(s * fl, s, s);
    this.ho.rotation.z = pit * (fl < 0 ? -1 : 1);
    this.ho.renderOrder = 21;
    this.hs.visible = hv > 0 && star < 0.6;
    this.hs.position.set(x + 0.02 * s, y + 0.045 * s, z - 0.01);
    this.hs.scale.set(s * 0.72, s * 0.09, 1);
    this.hs.material.uniforms.a.value = 0.4 * hv * (1 - star);
    if (si !== this.si) {
      this.si = si;
      this.on.season && this.on.season(si < 0 ? "" : SEASONS[si][0]);
    }
    this.once("ar", 10.9, () => {
      sn.music("calm");
      this.on.thanks && this.on.thanks();
    });
    const sf = L.sy + 0.03, SS = Math.min(HS * 0.92, L.ss * 0.8), sx0 = -Math.min(W * 0.5 - SS * 0.31, 0.44);
    let vx = sx0, vy = gy, vs = SS, sq = 0, shv = af ? ss(11, 11.3, t) : 0, wipe = 0, sfl = 1;
    if (af) {
      this.once("sj", 11.05, () => sn.play("hoof"));
      this.once("sm", 12.15, () => sn.play("meh"));
    }
    if (t < 11.9) {
      const q = cl((t - 11) / 0.9);
      vx = mix(-W * 0.5 - 0, sx0, ss(0, 1, q)) * 1;
      vx = Math.max(vx, -W * 0.5 + SS * 0.3);
      vy = gy + Math.abs(sin(q * PI2 * 2)) * 0.1;
      this.pose("stand");
    } else {
      wipe = ss(13.35, 14.35, t);
      const j = cl((t - 14.9) / 0.7);
      if (j > 0 && j < 1) vy += sin(j * PI2) * 0.12;
      this.pose(t > 12.15 && t < 12.9 ? "stand" : "stand");
    }
    if (af) this.once("dr", 13.4, () => sn.play("suzu"));
    const o0 = 12.55, o1 = 13.45, oq = cl((t - o0) / (o1 - o0));
    this.orb.visible = af && t > 11.9 && t < 14;
    if (this.orb.visible) {
      const a = [hx1 - HS * 0.2, gy + HS * 0.42], b = [sx0 + SS * 0.1, gy + SS * 0.52], e = ss(0, 1, oq);
      this.orb.position.set(mix(a[0], b[0], e), mix(a[1], b[1], e) + sin(e * PI2) * 0.16, 0.05);
      this.orb.scale.setScalar(0.62 * ss(11.9, 12.5, t) * (1 + 0.9 * ss(13.4, 13.9, t)));
      this.orb.material.uniforms.a.value = 1 - ss(13.5, 14, t);
      this.orb.material.uniforms.T.value = Tm;
      this.once("ob", 12.5, () => sn.play("gather"));
    }
    if (af) this.once("fl", 14.35, () => {
      this.flash = 0.8;
      this.shake = 0.4;
      sn.play("gong");
      sn.play("bell");
    });
    let dawn = ss(14.3, 17.8, t) * (af ? 1 : 0.16), sun = af ? ss(15.2, 16.4, t) : 0, sunY = mix(0.486, 0.458, ss(15.2, 18.5, t));
    this.once("mm", 15.6, () => sn.music(af ? "sun" : "calm"));
    this.once("cs", 15.6, () => this.on.season && this.on.season(""));
    const n0 = 16.4, g0 = 21, l0 = 25.6;
    p.y = cl((t - n0) / 1.9);
    p.z = cl((t - g0) / 1.7);
    p.w = cl((t - l0) / 2);
    const dust = ss(14.4, 15.2, t);
    [[n0 + 0.1, "gather", "a1"], [n0 + 1.8, "bell", "a2"], [g0, "gather", "a3"], [g0 + 1.6, "bell", "a4"], [l0, "gather", "a5"], [l0 + 1.8, "done", "a6"]].forEach(([a, k2, i]) => this.once(i, a, () => sn.play(k2)));
    const g1 = ss(n0 + 1.3, n0 + 2, t) * (1 - ss(g0 - 0.05, g0 + 0.35, t)), g2 = ss(g0 + 1.1, g0 + 1.7, t) * (1 - ss(l0 - 0.05, l0 + 0.35, t));
    this.once("lc", l0, () => sn.music("calm"));
    this.g1.material.uniforms.s.value = -0.3 + (t - n0 - 1.9) / 1.8;
    this.g2.material.uniforms.s.value = -0.3 + (t - g0 - 1.6) / 1.8;
    const cx = ss(17.6, 18.9, t), mv = ss(l0 + 0.1, l0 + 1.7, t), la = ss(l0 + 0.9, l0 + 1.9, t);
    if (cx > 0) {
      vx = mix(sx0, 0, cx);
      vy = gy + Math.abs(sin(cx * PI2 * 2)) * 0.06 * (cx < 1 ? 1 : 0);
      vs = mix(SS, L.ss * 0.86, cx);
    }
    if (mv > 0) {
      vx = mix(0, L.fx, mv);
      vy = mix(gy, L.fy, mv) + Math.abs(sin(mv * PI2 * 3)) * 0.06 * (mv < 1 ? 1 : 0);
      vs = mix(L.ss * 0.86, L.fs, mv);
    }
    if (wipe >= 1 && t > 15.8) {
      wipe = 0;
      this.tk = (this.tk || 0) + ((S === "letter" && this.hop < 1.2 || t > 18.9 && t < 19.9 ? 1 : 0) - (this.tk || 0)) * Math.min(1, dt * 12);
      this.pose("dress", "dtalk", this.tk);
    }
    if (!af && S === "show") this.once("g3", 22.3, () => {
      sn.play("gong");
      this.flash = 0.18;
    });
    if (af) this.once("m2", 19, () => sn.play("meh"));
    if (S === "letter") {
      const h = cl(this.hop / 0.9);
      if (h < 1) {
        vy += Math.abs(sin(h * PI2 * 2)) * 0.07 * (1 - h * 0.5);
        sq += 0.05 * sin(h * PI2 * 4);
      }
    }
    if (S === "show" && t > l0 + 2.3) this.go("letter");
    const night = [0.8, 0.78, 1.08], wm = [1.06, 0.97, 0.9], tt = night.map((v, i) => mix(v, wm[i], dawn) * tn[i] ** 0.4);
    hu.tint.value.set(...tt.map((v) => Math.min(1.1, v * 1.04)));
    this.hq.material.uniforms.tint.value.copy(hu.tint.value);
    this.sh.visible = shv > 0;
    su.al.value = shv;
    this.sh.position.set(vx, vy, 0.02);
    this.sh.rotation.set(0, 0, 0);
    this.sh.scale.set(vs * sfl, vs, vs);
    this.sh.renderOrder = 22;
    su.sq.value = sq;
    su.ln.value = 0;
    su.br.value = this.calm ? 0 : 1;
    su.T.value = Tm;
    su.w.value = wipe;
    su.tint.value.set(...tt);
    su.rim.value = 0.8 + 0.4 * dawn;
    su.gl.value = 0.35 * Math.exp(-Math.pow((t - 13.6) * 2.4, 2));
    this.shadow.visible = shv > 0;
    this.hs.renderOrder = 12;
    this.shadow.position.set(vx, vy + 0.015 * vs, 0);
    this.shadow.rotation.set(0, 0, 0);
    this.shadow.scale.set(vs * 0.66, vs * 0.1, 1);
    this.shadow.material.uniforms.a.value = 0.35 * shv;
    su.ft.value = 0;
    if (!af) {
      const near = cl(1 - (NEWYEAR - Date.now()) / (4 * 864e5)), v = ss(9.6, 12.2, t), m = ss(25.7, 27.3, t), z0 = mix(0.24, 0.4, near), land = !L.over, x1 = -W * 0.5 + W * (land ? 0.12 : 0.2), x2 = land ? (L.lx - L.lh * 0.375 - W * 0.5) / 2 : -W * 0.22, y2 = land ? -0.45 : Math.min(L.ly - L.lh / 2 - 0.27, L.fy + 0.27);
      this.sh.visible = v > 0;
      const k2 = mix(z0, Math.min(z0, land ? 0.4 : 0.27), m);
      this.sh.scale.set(k2, k2, k2);
      this.sh.position.set(mix(x1, x2, m) + sin(Tm * 0.22) * 0.012, mix(land ? -0.42 : -0.3 - 0.06 * near, y2, m) + sin(Tm * 0.5) * 5e-3, -0.02);
      this.sh.renderOrder = 8;
      this.pose("stand");
      su.w.value = 0;
      su.gl.value = 0;
      su.sq.value = 0;
      su.ft.value = 1;
      su.tint.value.set(mix(0.1, 0.22, near), mix(0.08, 0.17, near), mix(0.22, 0.32, near));
      su.rim.value = mix(0.55, 1, near);
      su.al.value = v * mix(0.72, 0.95, near);
      this.shadow.visible = false;
    }
    const F = THREE;
    this.flip = (this.flip || 0) + ((this.flipT || 0) - (this.flip || 0)) * Math.min(1, dt * 6);
    const lu = this.let.material.uniforms;
    this.let.visible = la > 0;
    this.let.position.set(L.lx, L.ly + (1 - la) * -0.35 + sin(Tm * 0.7) * 4e-3, 0);
    this.let.rotation.set(-this.py * 0.05 + (1 - la) * 0.7, this.px * 0.09 + this.flip * PI2, 0);
    this.let.scale.setScalar(L.lh * (0.55 + 0.45 * la));
    lu.a.value = la;
    lu.s.value = S === "letter" ? -0.4 + this.st % 7 / 7 * 4 : -1;
    const fw = Math.max(0.05, Math.abs(cos(this.flip * PI2)));
    this.lsh.position.set(L.lx + 0.01, L.ly - 0.025, -0.02);
    this.lsh.scale.set(L.lh * 0.75 * 1.18 * fw, L.lh * 1.13, 1);
    this.lsh.material.uniforms.a.value = 0.42 * la * la;
    this.sU.T.value = Tm;
    this.dU.a.value = dust * (S === "letter" ? 0.5 : 1) * (1 - 0.85 * Math.max(g1 * this.thin.t1, g2 * this.thin.t2));
    this.dm.visible = dust > 0;
    this.dm.renderOrder = p.w > 0.4 ? 9 : 43;
    const pe = Math.max(pet, ss(15.5, 17, t) * (af ? 1 : 0.75));
    if (t > 14.8) {
      this.pU.k1.value.set(...af ? [1, 0.6, 0.68] : [0.92, 0.95, 1]);
      this.pU.k2.value.set(1, af ? 0.9 : 1, af ? 0.9 : 1);
      this.pU.sn.value = af ? 0 : 1;
    }
    this.pU.a.value = pe;
    this.pU.m.value = dawn;
    this.pm.visible = pe > 0;
    this.g1.visible = g1 > 0;
    this.g2.visible = g2 > 0;
    this.g1.material.uniforms.a.value = g1;
    this.g2.material.uniforms.a.value = g2;
    if (trail > 0) {
      this.th.unshift([x + 0.14 * s * fl, y + s * 0.46, z - 0.03]);
      if (this.th.length > this.nT) this.th.pop();
    } else this.th = [];
    this.tm.visible = trail > 0 && this.th.length > 2;
    if (this.tm.visible) {
      const a = this.tm.geometry.attributes.position.array, n = this.th.length;
      for (let i = 0; i < this.nT; i++) {
        const q = this.th[Math.min(i, n - 1)], q2 = this.th[Math.min(i + 4, n - 1)], q0 = this.th[Math.max(0, Math.min(i - 4, n - 1))], w = 0.02 + 0.11 * sin(Math.min(1, i / this.nT * 1.1 + 0.05) * PI2);
        let ux = q0[0] - q2[0], uy = q0[1] - q2[1];
        const ul = Math.hypot(ux, uy) + 0.03;
        if (ux < 0) uy = -uy, ux = -ux;
        const vx2 = -uy / ul * w, vy2 = (ux + 0.03) / ul * w;
        a.set([q[0] - vx2, q[1] - vy2, q[2], q[0] + vx2, q[1] + vy2, q[2]], i * 6);
      }
      this.tm.geometry.attributes.position.needsUpdate = true;
      this.tm.material.uniforms.a.value = trail;
      this.tm.renderOrder = 19;
    }
    const pf = t < 0 ? 0.75 : 1;
    this.puffs.forEach((e, i) => {
      const q = e.q, u = e.material.uniforms;
      e.visible = true;
      u.a.value = pf * 0.95;
      u.m.value = dawn;
      u.T.value = Tm + i * 40;
      const ww = Math.max(W, 1);
      e.scale.set(ww * q[2] * 0.62, 0.44, 1);
      e.position.set(q[0] * ww + sin(Tm * 0.13 + i * 2) * 0.05 * ww, 1 - 2 * q[1] - 0.16 - 0.04 * i + sin(Tm * 0.4 + i) * 6e-3, 0.02);
    });
    this.ph += dt * spd;
    bu.ph.value = this.ph;
    bu.T.value = Tm;
    bu.m.value = dawn;
    bu.sun.value = sun * mix(1, 0.75, mv);
    bu.sy.value = sunY;
    bu.dim.value = mix(0.22, 0.04, dawn);
    bu.fl.value = this.calm ? 0 : this.flash * 0.7;
    bu.tn.value.set(...tn);
    const c = bu.c.value;
    c.z = 0.5 + this.px * 0.012;
    c.w = 0.5 + this.py * 8e-3;
    const k = this.calm ? 0 : this.shake * 0.02;
    this.cam.position.set(this.px * 0.05 + (Math.random() - 0.5) * k, -this.py * 0.03 + (Math.random() - 0.5) * k, this.D);
    this.cam.lookAt(this.cam.position.x * 0.4, this.cam.position.y * 0.4, 0);
  }
  tap(x, y) {
    if (this.state === "idle" && this.st > 0.4) this.go("show");
    else return super.tap(x, y);
  }
  bow() {
    this.hop = 0;
    this.snd.play(this.isAfter ? "meh" : "neigh");
  }
  skip() {
    if (this.state !== "letter") {
      this.on.season && this.on.season("");
      this.snd.music("calm");
      this.go("letter");
      this.flash = 0.3;
    }
  }
}
const PI = Math.PI;
