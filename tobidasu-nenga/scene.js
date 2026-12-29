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
const spring = (x) => x <= 0 ? 0 : 1 - Math.exp(-5.2 * x) * Math.cos(9.5 * x);
class Nenga {
  constructor(cv, snd) {
    this.snd = snd;
    this.on = {};
    const T = THREE, R = this.R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R.outputEncoding = T.sRGBEncoding;
    R.toneMapping = T.ACESFilmicToneMapping;
    R.toneMappingExposure = 1.15;
    R.shadowMap.enabled = true;
    R.shadowMap.type = T.PCFSoftShadowMap;
    this.sc = new T.Scene();
    this.cam = new T.PerspectiveCamera(46, 1, 0.1, 30);
    this.sc.add(this.cam);
    this.tan = Math.tan(23 * Math.PI / 180);
    this.calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    this.px = this.py = this.tx = this.ty = 0;
    this.T = 0;
    this.state = "idle";
    this.st = 0;
    this.hop = 9;
    this.ev = {};
    this.D = 2;
    this.CW = 1.5;
  }
  async load(progress) {
    const A = ["night", "dawn", "art", "cover", "dress", "dtalk", "jump", "back", "torii", "fuji", "pine", "plum", "cloud1", "cloud2", "cloud3", "cloud4"];
    for (const k of ["m1", "m2", "m3", "ryokan", "kura", "chaya", "pagoda"]) A.push(k, k + "_g");
    this.t = {};
    let n = 0;
    const tot = A.length + 1, an = Math.min(8, this.R.capabilities.getMaxAnisotropy()), tick = () => progress && progress(++n / tot);
    await Promise.all([...A.map((k) => new Promise((ok, ng) => new THREE.TextureLoader().load("assets/" + k + ".webp", (t) => {
      t.encoding = THREE.sRGBEncoding;
      t.anisotropy = an;
      this.t[k] = t;
      tick();
      ok();
    }, void 0, ng))), this.snd.load("assets/song.mp3").then(tick)]);
    this.build();
    for (const k of A) this.R.initTexture(this.t[k]);
  }
  tex(w, h, f, rep) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 8;
    if (rep) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(...rep);
    }
    return t;
  }
  // 紙の切り抜き。relief(u,v)＝手前への盛り上がり
  cut(k, h, o = {}) {
    const T = THREE, t = this.t[k], w = h * t.image.width / t.image.height, g = new T.Group(), nx = o.nx || 1, ny = o.ny || 1, ge = new T.PlaneGeometry(w, h, nx, ny);
    ge.translate(0, h / 2, 0);
    if (o.relief) {
      const p = ge.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, o.relief(p.getX(i) / w + 0.5, p.getY(i) / h) * h);
      ge.computeVertexNormals();
      const n = ge.attributes.normal;
      for (let i = 0; i < n.count; i++) {
        const v = new T.Vector3(n.getX(i) * 0.5, n.getY(i) * 0.35, 1).normalize();
        n.setXYZ(i, v.x, v.y, v.z);
      }
    }
    const m = new T.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0, alphaTest: 0.35, transparent: false, side: T.DoubleSide });
    m.alphaToCoverage = true;
    if (this.t[k + "_g"]) {
      m.emissiveMap = this.t[k + "_g"];
      m.emissive = new T.Color(1, 1, 1);
      m.emissiveIntensity = 0;
      (this.lit[o.lv] = this.lit[o.lv] || []).push(m);
    }
    const a = new T.Mesh(ge, m);
    a.castShadow = a.receiveShadow = true;
    a.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: t, alphaTest: 0.5 });
    g.add(a);
    const bm = this.edge[k] || (this.edge[k] = (() => {
      const q = new T.MeshStandardMaterial({ map: t, roughness: 1, alphaTest: 0.45, side: T.DoubleSide });
      q.alphaToCoverage = true;
      q.onBeforeCompile = (s) => {
        s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "vec4 tx=texture2D(map,vUv);diffuseColor=vec4(.86,.80,.70,tx.a);");
      };
      q.customProgramCacheKey = () => "edge";
      return q;
    })());
    for (let i = 1; i <= (o.th || 3); i++) {
      const b = new T.Mesh(ge, bm);
      b.position.z = -5e-3 * i;
      b.receiveShadow = true;
      g.add(b);
    }
    g.position.set(o.x || 0, o.y || 0, o.z || 0);
    if (o.ry) g.rotation.y = o.ry;
    if (o.flip) g.scale.x = -1;
    g.userData = { w, h };
    return g;
  }
  build() {
    const T = THREE, sc = this.sc, t = this.t;
    this.lit = [];
    this.edge = {};
    const D = this.D, CW = this.CW;
    let sd = 5;
    const rnd = this.rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const V = "varying vec2 vUv;";
    this.bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { m: { value: 0 }, T: { value: 0 }, a: { value: 1 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}", fragmentShader: `precision highp float;${V}uniform float m,T,a;float h(float n){return fract(sin(n*91.3)*43758.5);}
      void main(){vec2 p=vUv;vec3 n=mix(vec3(.035,.03,.085),vec3(.10,.085,.23),smoothstep(.2,1.,p.y));vec3 d=mix(vec3(.93,.52,.30),vec3(.42,.30,.50),smoothstep(.35,1.1,p.y));vec3 c=mix(n,d,m);
        for(int i=0;i<16;i++){float f=float(i);vec2 q=vec2(h(f)+.02*sin(T*.1+f),.45+.62*h(f+20.));float r=(.025+.055*h(f+40.));float k=length((p-q)*vec2(a,1.));float b=smoothstep(r,r*.82,k)*(.35+.65*smoothstep(.2*r,r,k));c+=mix(vec3(.55,.36,.18),vec3(1.,.82,.55),m)*b*(.10+.13*h(f+60.))*(.7+.3*sin(T*.6+f*3.));}
        c*=1.-.35*length((p-vec2(.5,.55))*vec2(.8,1.));gl_FragColor=vec4(c,1.);}` }));
    this.bg.frustumCulled = false;
    this.bg.renderOrder = -100;
    sc.add(this.bg);
    this.hemi = new T.HemisphereLight(9413887, 3813456, 0.6);
    sc.add(this.hemi);
    const dl = this.dir = new T.DirectionalLight(11451903, 0.9);
    dl.position.set(-2, 3.4, 3.2);
    dl.castShadow = true;
    dl.shadow.mapSize.set(2048, 2048);
    Object.assign(dl.shadow.camera, { left: -1.7, right: 1.7, top: 2.1, bottom: -1.5, near: 0.5, far: 9 });
    dl.shadow.bias = -12e-4;
    dl.shadow.normalBias = 0.012;
    dl.shadow.radius = 3;
    dl.target.position.set(0, 0.3, 0);
    sc.add(dl, dl.target);
    this.pl = [[0, 0.34, 0.62], [0, 0.36, 0.18], [0, 0.46, -0.2], [0, 0.62, -0.5]].map((p) => {
      const l = new T.PointLight(16751164, 0, 1.25, 1.6);
      l.position.set(...p);
      sc.add(l);
      return l;
    });
    this.sunL = new T.PointLight(16756832, 0, 3.4, 1.4);
    this.sunL.position.set(0, 1.25, -0.62);
    sc.add(this.sunL);
    const wood = this.tex(1024, 1024, (x, w, h) => {
      x.fillStyle = "#5a2c26";
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        const y = rnd() * h;
        x.strokeStyle = `rgba(${rnd() < 0.5 ? "150,80,60" : "30,12,14"},${0.05 + rnd() * 0.12})`;
        x.lineWidth = 0.6 + rnd() * 2;
        x.beginPath();
        x.moveTo(0, y);
        x.bezierCurveTo(w * 0.3, y + rnd() * 20 - 10, w * 0.7, y + rnd() * 20 - 10, w, y + rnd() * 8 - 4);
        x.stroke();
      }
    });
    const fade = this.tex(256, 256, (x, w) => {
      const g = x.createRadialGradient(w / 2, w / 2, w * 0.16, w / 2, w / 2, w * 0.5);
      g.addColorStop(0, "#fff");
      g.addColorStop(1, "#000");
      x.fillStyle = g;
      x.fillRect(0, 0, w, w);
    });
    this.tb = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshStandardMaterial({ map: wood, color: 9205362, alphaMap: fade, transparent: true, roughness: 0.42, metalness: 0.12 }));
    this.tb.rotation.x = -Math.PI / 2;
    this.tb.position.y = -0.022;
    this.tb.receiveShadow = true;
    this.tb.renderOrder = -10;
    sc.add(this.tb);
    const washi = (base, a) => (x, w, h) => {
      x.fillStyle = base;
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < w * 2.2; i++) {
        const X = rnd() * w, Y2 = rnd() * h, l = 5 + rnd() * 24, q = rnd() * 7;
        x.strokeStyle = rnd() < 0.55 ? `rgba(255,255,255,${0.2 + rnd() * 0.4})` : `rgba(120,120,150,${a * rnd()})`;
        x.lineWidth = 0.5 + rnd();
        x.beginPath();
        x.moveTo(X, Y2);
        x.lineTo(X + Math.cos(q) * l, Y2 + Math.sin(q) * l);
        x.stroke();
      }
    };
    const snowT = this.tex(512, 512, washi("#eceaf0", 0.14)), snow = new T.MeshStandardMaterial({ map: snowT, roughness: 1 });
    const stT = this.tex(1024, 128, (x, w, h) => {
      x.fillStyle = "#4b4a55";
      x.fillRect(0, 0, w, h);
      for (let j = 0; j < 4; j++) for (let i = -1; i < 20; i++) {
        const X = i * 56 + j % 2 * 28 + rnd() * 8, Y2 = j * 33 + 2, g = 120 + rnd() * 60 | 0;
        x.fillStyle = `rgb(${g},${g - 4},${g + 4})`;
        x.beginPath();
        x.moveTo(X + 5, Y2 + rnd() * 4);
        x.lineTo(X + 49, Y2 + rnd() * 4);
        x.lineTo(X + 53, Y2 + 27);
        x.lineTo(X + 2, Y2 + 29);
        x.fill();
        x.fillStyle = "rgba(255,255,255,.16)";
        x.fillRect(X + 6, Y2 + 3, 42, 3);
      }
      x.fillStyle = "#f4f2f7";
      x.beginPath();
      x.moveTo(0, 0);
      for (let i = 0; i <= w; i += 16) x.lineTo(i, 8 + Math.sin(i * 0.05) * 4 + rnd() * 7);
      x.lineTo(w, 0);
      x.fill();
    });
    const stone = new T.MeshStandardMaterial({ map: stT, roughness: 1 }), step = new T.MeshStandardMaterial({ color: 12039360, roughness: 1 });
    const gold = this.gold = new T.MeshStandardMaterial({ color: 14263361, roughness: 0.35, metalness: 0.75 });
    const box = (w, h, d, m, x, y, z, p) => {
      const q = new T.Mesh(new T.BoxGeometry(w, h, d), m);
      q.position.set(x, y, z);
      q.castShadow = q.receiveShadow = true;
      p.add(q);
      return q;
    };
    this.base = new T.Group();
    sc.add(this.base);
    box(CW + 0.03, 0.018, D + 0.03, gold, 0, -0.012, 0, this.base);
    box(CW, 0.02, D, snow, 0, -6e-3, 0, this.base);
    this.pg = new T.Group();
    this.pg.position.set(0, 0.012, -D / 2);
    sc.add(this.pg);
    const face = (z, m, fv) => {
      const g = new T.PlaneGeometry(CW, D);
      g.translate(0, D / 2, 0);
      const u = g.attributes.uv;
      if (fv) for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i));
      const q = new T.Mesh(g, m);
      q.position.z = z;
      this.pg.add(q);
      return q;
    };
    this.skyM = new T.ShaderMaterial({ toneMapped: false, side: T.FrontSide, uniforms: { N: { value: t.night }, S: { value: t.dawn }, m: { value: 0 }, l: { value: 1 }, T: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform sampler2D N,S;uniform float m,l,T;
      void main(){vec2 e=min(vUv,1.-vUv)*vec2(1.5,2.);float d=min(e.x,e.y);float y=max(0.,vUv.y-.22)/.78;vec2 p=vec2(.5+(vUv.x-.5)*.40,.545+y*.44);p.x+=sin(T*.05+vUv.y*4.)*.004;vec3 n=texture2D(N,p).rgb,s=texture2D(S,p).rgb;float tw=max(0.,n.b-.4)*sin(T*2.+p.x*300.+p.y*200.)*.5;vec3 c=mix(n*1.15+tw,s,m);
        c=mix(c,mix(vec3(.62,.42,.20),vec3(.93,.72,.38),.5+.5*sin((vUv.x+vUv.y)*9.)),smoothstep(.030,.026,d)*smoothstep(.014,.018,d)+smoothstep(.006,.003,d));c*=l;gl_FragColor=vec4(c,1.);}` });
    face(4e-3, this.skyM);
    this.cvC = document.createElement("canvas");
    this.cvC.width = 864;
    this.cvC.height = 1152;
    this.cvT = new T.CanvasTexture(this.cvC);
    this.cvT.encoding = T.sRGBEncoding;
    this.cvT.anisotropy = 8;
    const cm = new T.MeshStandardMaterial({ map: this.cvT, roughness: 0.6, metalness: 0.15, side: T.BackSide });
    this.cover = face(-0.012, cm, 1);
    this.cover.castShadow = true;
    this.cover.receiveShadow = true;
    box(CW, D, 0.014, new T.MeshStandardMaterial({ color: 1783128, roughness: 0.9 }), 0, D / 2, -4e-3, this.pg);
    const rows = this.rows = [];
    const row = () => {
      const g = new T.Group();
      g.matrixAutoUpdate = false;
      sc.add(g);
      rows.push(g);
      return g;
    };
    const Y = [0, 0.1, 0.22, 0.36], Z = [0.36, 0.02, -0.34];
    const roof = (...k) => (u, v) => {
      for (let i = 1; i < k.length; i++) if (v <= k[i][0]) {
        const a = k[i - 1], b = k[i];
        return mix(a[1], b[1], (v - a[0]) / Math.max(1e-4, b[0] - a[0]));
      }
      return k[k.length - 1][1];
    };
    const mach = roof([0, 0], [0.325, 0], [0.345, 0.075], [0.45, 0.01], [0.7, 0.01], [0.722, 0.1], [1, -0.06]);
    const H = (r, k, h, o) => {
      const g = this.cut(k, h, o);
      r.add(g);
      return g;
    }, ho = { nx: 1, ny: 80, relief: mach };
    const te = row();
    this.terr = te;
    for (let i = 0; i < 3; i++) {
      const zf = Z[i], dp = zf + D / 2;
      for (const s of [-1, 1]) {
        const w = (CW - 0.3) / 2, h2 = Y[i + 1] - Y[i];
        const g = new T.BoxGeometry(w, h2, dp);
        const q = new T.Mesh(g, [stone, stone, snow, stone, stone, stone]);
        q.position.set(s * (0.15 + w / 2), Y[i] + h2 / 2, zf - dp / 2);
        q.castShadow = q.receiveShadow = true;
        te.add(q);
      }
      const h = Y[i + 1] - Y[i], n = 4;
      for (let j = 0; j < n; j++) {
        const y = h * (j + 1) / n;
        box(0.3, h / n, 0.05, step, 0, Y[i] + y - h / n / 2, zf + 0.075 - 0.05 * j - 0.025, te);
        const c = box(0.3, 6e-3, 0.046, snow, 0, Y[i] + y + 2e-3, zf + 0.075 - 0.05 * j - 0.028, te);
      }
      box(0.3, h, D / 2 + zf - 0.12, snow, 0, Y[i] + h / 2, (zf - 0.1 - D / 2) / 2, te);
    }
    const r0 = row(), r1 = row(), r2 = row(), r3 = row(), r4 = row(), r5 = row();
    H(r0, "pine", 0.46, { x: -0.56, z: 0.8, ry: 0.12 });
    H(r0, "plum", 0.44, { x: 0.56, z: 0.8, ry: -0.12 });
    H(r1, "torii", 0.46, { z: 0.52, th: 7 });
    H(r1, "m1", 0.5, __spreadProps(__spreadValues({}, ho), { x: -0.51, z: 0.43, lv: 0 }));
    H(r1, "ryokan", 0.5, { nx: 1, ny: 80, relief: roof([0, 0], [0.27, 0], [0.29, 0.07], [0.37, 0.01], [0.62, 0.01], [0.64, 0.05], [0.69, 0.02], [0.71, 0.09], [1, -0.04]), x: 0.5, z: 0.43, lv: 0 });
    H(r2, "torii", 0.35, { y: Y[1], z: 0.17, th: 6 });
    H(r2, "kura", 0.47, { nx: 1, ny: 60, relief: roof([0, 0], [0.31, 0], [0.33, 0.08], [0.42, 0.01], [0.7, 0], [1, 0.05]), x: -0.41, y: Y[1], z: 0.1, lv: 1 });
    H(r2, "m2", 0.49, __spreadProps(__spreadValues({}, ho), { x: 0.42, y: Y[1], z: 0.1, lv: 1 }));
    H(r3, "torii", 0.27, { y: Y[2], z: -0.17, th: 5 });
    H(r3, "chaya", 0.38, { nx: 1, ny: 60, relief: roof([0, 0], [0.46, 0], [0.48, 0.08], [0.58, 0.01], [0.68, 0], [0.7, 0.09], [1, -0.06]), x: -0.4, y: Y[2], z: -0.24, lv: 2 });
    H(r3, "pagoda", 0.98, { nx: 1, ny: 160, relief: (u, v) => {
      const f = [0.17, 0.3, 0.42, 0.53, 0.64];
      let z = 0;
      for (const q of f) {
        const d = v - q;
        if (d > -0.012 && d < 0.05) z = Math.max(z, 0.04 * (1 - d / 0.05));
      }
      return z;
    }, x: 0.4, y: Y[2], z: -0.24, lv: 2, th: 6 });
    H(r4, "torii", 0.21, { y: Y[3], z: -0.5, th: 4 });
    H(r4, "m3", 0.36, __spreadProps(__spreadValues({}, ho), { x: -0.29, y: Y[3], z: -0.52, lv: 3 }));
    H(r4, "m1", 0.33, __spreadProps(__spreadValues({}, ho), { x: -0.6, y: Y[3], z: -0.56, lv: 3, flip: 1 }));
    H(r4, "m2", 0.34, __spreadProps(__spreadValues({}, ho), { x: 0.29, y: Y[3], z: -0.56, lv: 3, flip: 1 }));
    H(r4, "pine", 0.32, { x: 0.63, y: Y[3], z: -0.5 });
    H(r5, "fuji", 0.62, { nx: 40, ny: 16, y: Y[3] + 0.1, z: -0.84, relief: (u, v) => 0.22 * (1 - v * 0.8) * Math.max(0, 1 - Math.pow((u - 0.5) * 2 / (1.02 - 0.8 * v), 2)) });
    this.clouds = [["cloud1", 0.17, -0.5, 0.98, -0.7], ["cloud2", 0.17, 0.52, 1.16, -0.74], ["cloud3", 0.15, 0.44, 0.8, -0.66], ["cloud4", 0.17, -0.6, 1.36, -0.8]].map(([k, h, x, y, z], i) => {
      const g = H(r5, k, h, { x, y, z });
      g.userData.p = [x, y, z, i];
      return g;
    });
    const an = new T.BoxGeometry(0.034, 0.052, 0.034), pol = new T.BoxGeometry(8e-3, 0.07, 8e-3), cap = new T.ConeGeometry(0.034, 0.02, 4);
    cap.rotateY(Math.PI / 4);
    const dk = new T.MeshStandardMaterial({ color: 2824726, roughness: 0.9 });
    this.spots = [];
    [[0.62, 0, 0], [0.44, 0, 0], [0.27, 1, 1], [0.09, 1, 1], [-0.07, 2, 2], [-0.26, 2, 2], [-0.4, 3, 3], [-0.58, 3, 3]].forEach(([z, l, r]) => {
      for (const s of [-1, 1]) {
        const x = s * (0.205 - 0 * r), y = Y[l], m = new T.MeshStandardMaterial({ color: 14919525, roughness: 1, emissive: 16745508, emissiveIntensity: 0 });
        (this.lit[l] = this.lit[l] || []).push(m);
        m.userData.k = 1.25;
        const g = [r1, r2, r3, r4][r];
        const a = new T.Mesh(an, m), b = new T.Mesh(pol, dk), c = new T.Mesh(cap, dk);
        a.position.set(x, y + 0.092, z);
        b.position.set(x, y + 0.034, z);
        c.position.set(x, y + 0.127, z);
        a.castShadow = b.castShadow = true;
        g.add(a, b, c);
        this.spots.push([x, y + 0.095, z + 0.02, l]);
      }
    });
    for (const [x, y, z, l] of [[-0.51, 0.12, 0.46, 0], [-0.5, 0.34, 0.46, 0], [0.42, 0.12, 0.46, 0], [0.6, 0.12, 0.46, 0], [0.48, 0.3, 0.46, 0], [-0.41, 0.42, 0.14, 1], [0.36, 0.22, 0.14, 1], [0.44, 0.44, 0.14, 1], [-0.44, 0.32, -0.2, 2], [-0.34, 0.32, -0.2, 2], [0.4, 0.32, -0.2, 2], [0.4, 0.62, -0.2, 2], [0.4, 0.82, -0.2, 2], [-0.3, 0.45, -0.48, 3], [-0.6, 0.45, -0.52, 3], [0.3, 0.45, -0.52, 3], [0.28, 0.6, -0.52, 3]]) this.spots.push([x, y, z + 0.03, l]);
    const gg = new T.BufferGeometry(), gn = this.spots.length;
    gg.setAttribute("position", new T.BufferAttribute(new Float32Array(this.spots.flatMap((s) => s.slice(0, 3))), 3));
    gg.setAttribute("l", new T.BufferAttribute(new Float32Array(this.spots.map((s) => s[3])), 1));
    this.gU = { L: { value: new T.Vector4() }, px: { value: 1 }, T: { value: 0 }, d: { value: 0 } };
    this.gl = new T.Points(gg, new T.ShaderMaterial({ toneMapped: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: this.gU, vertexShader: "attribute float l;uniform vec4 L;uniform float px,T,d;varying float a;void main(){a=(l<.5?L.x:l<1.5?L.y:l<2.5?L.z:L.w)*(.85+.15*sin(T*3.+position.x*40.+position.z*20.))*(1.-.6*d);vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_Position.z-=.02*gl_Position.w*.1;gl_PointSize=px*.26/-m.z;}", fragmentShader: "precision highp float;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.52,.18)*pow(max(0.,1.-r),2.4)*a*.5,1.);}" }));
    this.gl.frustumCulled = false;
    this.gl.renderOrder = 5;
    sc.add(this.gl);
    this.sun = new T.Group();
    sc.add(this.sun);
    this.sunM = new T.MeshBasicMaterial({ color: 16773316, toneMapped: false });
    const sd1 = new T.Mesh(new T.CircleGeometry(0.15, 64), this.sunM);
    this.sun.add(sd1);
    this.halo = new T.Mesh(new T.PlaneGeometry(3.4, 3.4), new T.ShaderMaterial({ toneMapped: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { a: { value: 0 }, T: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform float a,T;void main(){vec2 q=(vUv-.5)*3.4;float r=length(q),n=atan(q.y,q.x);float ry=(.5+.5*sin(n*13.+T*.25))*(.5+.5*sin(n*7.-T*.17));vec3 c=vec3(1.,.70,.34)*(exp(-max(0.,r-.14)*7.)*.95+exp(-r*2.6)*.28)+vec3(1.,.66,.3)*ry*exp(-r*2.7)*.42*smoothstep(.1,.25,r);c*=smoothstep(1.7,.9,r);gl_FragColor=vec4(c*a,1.);}` }));
    this.halo.position.z = 0.01;
    this.sun.add(this.halo);
    this.sh = new T.Group();
    sc.add(this.sh);
    this.poses = {};
    const bh = 0.45;
    [["dress", bh * 1152 / 800, -(1152 - 988) / 800 * bh, -0], ["dtalk", bh * 1152 / 800, -(1152 - 988) / 800 * bh, 0], ["jump", bh * 0.94, 0, 0], ["back", bh * 1.05, 0, 0]].forEach(([k, h, y]) => {
      const g = this.cut(k, h, { y, th: 3 });
      g.children[0].material.emissiveMap = this.t[k];
      g.children[0].material.emissive = new T.Color(1, 1, 1);
      g.children[0].material.emissiveIntensity = 0.12;
      this.sh.add(g);
      this.poses[k] = g;
    });
    this.cord = new T.Group();
    sc.add(this.cord);
    this.cordM = [];
    const cz = 0.62, cy = 0.04;
    [[9178134, -2], [9178134, -1], [15253609, 0], [16183782, 1], [16183782, 2]].forEach(([c, i]) => {
      const m = new T.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: i ? 0 : 0.55 }), o = i * 0.0125, tube = (pts, cl0, seg) => {
        const q = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), false, "centripetal"), seg, 62e-4, 7), m);
        q.castShadow = true;
        this.cord.add(q);
        const n = q.geometry.index.count;
        this.cordM.push([q, n]);
        return q;
      };
      const e = CW / 2 + 0.02;
      tube([[0, cy + 4e-3, cz + o], [-0.3, cy, cz + o], [-e + 0.03, cy, cz + o], [-e, cy - 0.02, cz + o], [-e, -0.03, cz + o]], 0, 40);
      tube([[0, cy + 4e-3, cz + o], [0.3, cy, cz + o], [e - 0.03, cy, cz + o], [e, cy - 0.02, cz + o], [e, -0.03, cz + o]], 0, 40);
      for (const s of [-1, 1]) {
        const k = 1 + i * 0.075;
        tube([[0, cy + 0.012, cz], [s * 0.1, cy + 0.05, cz - 0.05 * k], [s * 0.25 * k, cy + 0.075, cz - 0.13 * k], [s * 0.36 * k, cy + 0.05, cz - 0.05 * k], [s * 0.27 * k, cy + 0.03, cz + 0.05 * k], [s * 0.1, cy + 0.02, cz + 0.02 * k], [0, cy + 0.02, cz]], 0, 70);
        tube([[0, cy + 0.02, cz], [s * 0.07, cy + 0.02, cz + 0.07], [s * (0.13 + i * 0.012), cy + 0.012, cz + 0.18], [s * (0.2 + i * 0.02), cy + 6e-3, cz + 0.29 - Math.abs(i) * 8e-3]], 0, 40);
      }
    });
    this.knot = new T.Mesh(new T.TorusGeometry(0.03, 0.014, 10, 24), new T.MeshStandardMaterial({ color: 15253609, roughness: 0.4, metalness: 0.6 }));
    this.knot.scale.set(1.25, 1, 1.5);
    this.knot.rotation.x = Math.PI / 2;
    this.knot.position.set(0, cy + 0.022, cz);
    this.cord.add(this.knot);
    this.motes();
    const gm = () => {
      const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ toneMapped: false, transparent: true, depthTest: false, depthWrite: false, uniforms: { M: { value: null }, a: { value: 0 }, s: { value: -1 }, w: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform sampler2D M;uniform float a,s,w;void main(){vec4 c=texture2D(M,vUv);float q=vUv.x+vUv.y*.25-s;float g=smoothstep(.35,.7,c.r);c.rgb+=vec3(1.,.95,.75)*exp(-q*q*90.)*.8*g*c.a+vec3(1.,.62,.22)*w*g*.28;gl_FragColor=vec4(c.rgb,c.a*a);}` }));
      m.renderOrder = 42;
      sc.add(m);
      return m;
    };
    this.g1 = gm();
    this.g2 = gm();
    const lg = new T.PlaneGeometry(0.75, 1, 1, 60);
    this.lt = null;
    this.let = new T.Mesh(lg, new T.ShaderMaterial({
      toneMapped: false,
      side: T.DoubleSide,
      transparent: true,
      depthTest: true,
      uniforms: { F: { value: null }, B: { value: t.art }, f: { value: 0 }, a: { value: 0 }, s: { value: -1 } },
      vertexShader: `varying vec2 vUv;varying float vS;uniform float f;void main(){vUv=uv;vec3 p=position;float k=1./6.;float a1=(1.-smoothstep(.45,1.,f))*2.95,a2=(1.-smoothstep(0.,.6,f))*2.85;vS=1.;if(p.y>k){float d=p.y-k;p.y=k+d*cos(a1);p.z=d*sin(a1)+.002;vS=.62+.38*abs(cos(a1));}if(p.y<-k){float d=-k-p.y;p.y=-k-d*cos(a2);p.z=d*sin(a2)+.006;vS=.62+.38*abs(cos(a2));}gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `precision highp float;${V}varying float vS;uniform sampler2D F,B;uniform float a,s;void main(){vec3 c=gl_FrontFacing?texture2D(F,vUv).rgb:texture2D(B,vec2(1.-vUv.x,vUv.y)).rgb;float q=vUv.x+vUv.y*.4-s;c+=vec3(1.,.9,.6)*exp(-q*q*60.)*.08;float cr=min(abs(vUv.y-1./3.),abs(vUv.y-2./3.));c*=1.-.06*smoothstep(.004,.0,cr);gl_FragColor=vec4(c*vS,a);}`
    }));
    this.let.renderOrder = 60;
    this.let.frustumCulled = false;
    this.cam.add(this.let);
    this.lsh = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ toneMapped: false, transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform float a;void main(){vec2 q=max(abs(vUv-.5)-.36,0.)/.14;gl_FragColor=vec4(.05,.02,.08,a*smoothstep(1.,0.,length(q)));}` }));
    this.lsh.renderOrder = 55;
    this.cam.add(this.lsh);
  }
  motes() {
    const T = THREE, n = this.nM = innerWidth < 700 ? 2600 : 3800, g = this.mG = new T.BufferGeometry(), h = new Float32Array(n * 3), r = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const s2 = this.spots[i % this.spots.length];
      h.set([s2[0] + (this.rnd() - 0.5) * 0.07, s2[1] + (this.rnd() - 0.5) * 0.05, s2[2] + 0.01], i * 3);
      for (let k = 0; k < 4; k++) r[i * 4 + k] = this.rnd();
    }
    g.setAttribute("position", new T.BufferAttribute(h, 3));
    g.setAttribute("rn", new T.BufferAttribute(r, 4));
    g.setAttribute("t1", new T.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("t2", new T.BufferAttribute(new Float32Array(n * 3), 3));
    this.mU = { p: { value: new T.Vector4() }, e: { value: 0 }, T: { value: 0 }, px: { value: 1 }, a: { value: 0 }, f: { value: 0 }, wd: { value: 0 } };
    this.mm = new T.Points(g, new T.ShaderMaterial({
      toneMapped: false,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: this.mU,
      vertexShader: `attribute vec4 rn;attribute vec3 t1,t2;uniform vec4 p;uniform float e,T,px,a,f;varying float vA,vS;
      float es(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
      vec3 riv(float o){float g=6.2832*(rn.x+o)+T*(.5+rn.w*.25);float R=.62+rn.z*.34;return vec3(cos(g)*R,.72+.16*sin(g*2.+rn.y*2.)+(rn.y-.5)*.34,sin(g)*R*.75-.05);}
      void main(){float A=es(p.x*1.8-rn.x*.8),B=es(p.y*1.5-rn.y*.5),C=es(p.z*1.5-rn.z*.5),D=es(p.w*1.6-rn.w*.6);vec3 cu=vec3(sin(rn.x*31.),cos(rn.y*37.),sin(rn.z*41.));
        vec3 up=position+vec3(sin(T*1.1+rn.y*20.)*.05,.55+rn.z*.5,.05*cu.z);vec3 q=mix(position,up,A);q=mix(q,t1,B)+cu*sin(B*3.1416)*.12;q=mix(q,riv(0.),C)+cu.yzx*sin(C*3.1416)*.1;q=mix(q,t2,D)+cu.zxy*sin(D*3.1416)*.16;
        float st=max(B*(1.-C),D);vec3 fl=q+vec3(cu.x*.5,.25+rn.y*.7,cu.z*.5);q=mix(q,fl,es(e*1.3-rn.x*.3));q+=cu*.004*sin(T*2.4+rn.w*50.);
        float tw=.55+.45*sin(T*(2.+rn.x*5.)+rn.y*60.);vS=step(.93,rn.x)*(1.-st);vA=a*tw*(1.-es(e*1.3-rn.x*.3))*smoothstep(0.,.08,A)*mix(1.,.8,st);
        vec4 mv=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;float big=mix(.020+rn.z*rn.z*.03,.0145+rn.z*.007,st);gl_PointSize=px*(big+vS*.05)/-mv.z;}`,
      fragmentShader: "precision highp float;varying float vA,vS;void main(){vec2 p=(gl_PointCoord-.5)*2.;float r=length(p);float k=exp(-r*r*4.5)*.8+.7*smoothstep(.36,.05,r);vec2 q=abs(p*vec2(1.,.8));float bx=smoothstep(.36,.30,max(q.x,q.y))*(.75+.35*p.y);k=mix(k,exp(-r*r*5.)*.55+bx,vS);gl_FragColor=vec4(mix(vec3(1.,.60,.22),vec3(1.,.72,.36),vS)*k*vA,1.);}"
    }));
    this.mm.frustumCulled = false;
    this.mm.renderOrder = 43;
    this.sc.add(this.mm);
    const m = 170, s = new T.BufferGeometry(), q = new Float32Array(m * 4);
    for (let i = 0; i < m * 4; i++) q[i] = this.rnd();
    s.setAttribute("position", new T.BufferAttribute(new Float32Array(m * 3), 3));
    s.setAttribute("rn", new T.BufferAttribute(q, 4));
    this.fU = { T: this.mU.T, px: this.mU.px, a: { value: 0 }, m: { value: 0 } };
    this.fall = new T.Points(s, new T.ShaderMaterial({ toneMapped: false, transparent: true, depthWrite: false, uniforms: this.fU, vertexShader: "attribute vec4 rn;uniform float T,px,m;varying float v,g;void main(){float t=T*(.045+rn.x*.05)+rn.y;vec3 c=vec3((rn.z-.5)*3.4+sin(T*.5+rn.w*20.)*.12,2.6-fract(t)*2.7,(rn.w-.5)*2.6+.3);v=.5+.5*rn.x;g=T*(1.+rn.x)+rn.y*20.;vec4 mv=viewMatrix*vec4(c,1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*mix(.012+rn.x*.016,.03+rn.x*.022,m)/-mv.z;}", fragmentShader: "precision highp float;varying float v,g;uniform float a,m;void main(){vec2 p=(gl_PointCoord-.5)*2.;float s=smoothstep(1.,.1,length(p));p=mat2(cos(g),sin(g),-sin(g),cos(g))*p;p.x/=.35+.65*abs(cos(g*.7));float w=.6*sqrt(max(0.,1.-p.y*p.y));float t=smoothstep(w,w-.2,abs(p.x));vec3 c=mix(vec3(.92,.94,1.),mix(vec3(1.,.66,.72),vec3(1.,.9,.9),p.y*.5+.5),m);gl_FragColor=vec4(c,a*v*mix(s*.8,t*.95,m));}" }));
    this.fall.frustumCulled = false;
    this.fall.renderOrder = 44;
    this.sc.add(this.fall);
  }
  // カメラ（t:注視点, el:見下ろす角度, d:距離）
  camAt(o, az = 0, ex = 0) {
    const e = o.el + ex, v = new THREE.Vector3(Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e)).multiplyScalar(o.d);
    return v.add(new THREE.Vector3(...o.t));
  }
  setCard(d) {
    this.d = d;
    const T = THREE, to = (d.to || "").trim(), nm = to ? to + (d.hon ? " " + d.hon : "") : "";
    const x = this.cvC.getContext("2d"), W = 864, H = 1152, f = "400 $px " + BRUSH;
    x.drawImage(this.t.cover.image, 0, 0, W, H);
    x.fillStyle = foil(x, W * 0.3, H * 0.2, W * 0.7, H * 0.75);
    x.shadowColor = "rgba(0,0,0,.45)";
    x.shadowBlur = 5;
    x.shadowOffsetY = 3;
    const s = nm || "あけましておめでとう", tk = vtok(s);
    let cols = [tk];
    const fit = (c) => {
      let q = 112;
      while (q > 26 && (Math.max(...c.map((k) => vheight(x, k, q, f))) > 650 || c.length * q * 1.3 > 330)) q -= 2;
      return q;
    };
    let fs = fit(cols);
    if (fs < 62 && /[ 　]/.test(to)) {
      const w = to.split(/[ 　]+/);
      let b = null;
      for (let i = 1; i < w.length; i++) {
        const p2 = [w.slice(0, i).join(" "), w.slice(i).join(" ") + (d.hon ? " " + d.hon : "")], m = Math.max(...p2.map((q2) => q2.length));
        if (!b || m < b.m) b = { m, p: p2 };
      }
      const c2 = b.p.map(vtok), q = fit(c2);
      if (q > fs) {
        fs = q;
        cols = c2;
      }
    }
    let cx = W / 2 + (cols.length - 1) * fs * 0.68 - (d.co ? 20 : 0);
    const x0 = cx;
    cols.forEach((c, i) => {
      const hh = vheight(x, c, fs, f);
      vdraw(x, c, cx - i * fs * 1.36, cols.length > 1 ? 190 + i * fs * 0.9 : 170 + (650 - hh) / 2, fs, f);
    });
    cx = x0;
    if (d.co) {
      const c = vtok(d.co);
      let q = 46;
      while (vheight(x, c, q, f) > 640 && q > 18) q--;
      vdraw(x, c, Math.min(W * 0.71, cx + fs * 0.62 + q * 0.8), 180, q, f);
    }
    x.shadowColor = "transparent";
    this.cvT.needsUpdate = true;
    const B = this.cB, p = this.camAt(B), fw = new T.Vector3(...B.t).sub(p).normalize(), up = new T.Vector3(0, 1, 0).addScaledVector(fw, -fw.y).normalize(), dist = B.d - 0.15, vh = 2 * dist * this.tan, vw = vh * this.W / 2;
    const nw = Math.min(vw * 0.92, vh * 1.25), nh = Math.min(vh * 0.235, 0.8), top = 1 - 2 * 62 / this.phh, ce = p.clone().addScaledVector(fw, dist).addScaledVector(up, top * vh / 2 - nh / 2);
    const mk = (lines, mesh, at) => {
      const G = goldText(lines, nw / nh), tx = new T.CanvasTexture(G.c);
      tx.anisotropy = 4;
      const u = mesh.material.uniforms;
      if (u.M.value) u.M.value.dispose();
      u.M.value = tx;
      mesh.scale.set(nw, nh, 1);
      mesh.position.copy(ce);
      mesh.up.copy(up);
      mesh.lookAt(p);
      const P = G.pts.length ? G.pts : [[0, 0]], a = this.mG.attributes[at].array, n = this.nM;
      for (let i = 0; i < n; i++) {
        const q = P[(i * 7919 % n + this.rnd()) / n * P.length | 0] || P[0];
        a.set([ce.x + q[0] * nw, ce.y + up.y * q[1] * nh, ce.z + up.z * q[1] * nh], i * 3);
      }
      this.mG.attributes[at].needsUpdate = true;
    };
    const ls = [];
    if (d.co) ls.push({ s: d.co, k: 0.46 });
    ls.push({ s: nm || "あなたへ", k: 1 });
    mk(ls, this.g1, "t1");
    mk([{ s: cut(d.g || "謹賀新年", " "), k: 1 }, { s: "令和九年 ひつじ年", k: [...d.g || ""].length > 6 ? 0.55 : 0.34 }], this.g2, "t2");
    this.lc = drawLetter(d, this.lc);
    this.lt && this.lt.dispose();
    this.lt = new T.CanvasTexture(this.lc);
    this.lt.anisotropy = this.R.capabilities.getMaxAnisotropy();
    this.let.material.uniforms.F.value = this.lt;
  }
  resize(w, h) {
    this.R.setSize(w, h, false);
    this.pw = w;
    this.phh = h;
    const W = this.W = 2 * w / h, as = w / h;
    this.cam.aspect = as;
    this.bg.material.uniforms.a.value = as;
    const need = (wd, ht) => Math.max(wd / (2 * this.tan * as), ht / (2 * this.tan));
    this.cA = { t: [0, 0, 0.02], el: 0.98, d: need(1.72, 2.35) + 0.35 };
    const ty = as < 1 ? 1.11 : 1.06;
    this.cB = { t: [0, ty, 0], el: 0.37, d: need(1.7, 3.16) + 0.84 };
    this.cC = { t: [0, ty, 0], el: 0.27, d: need(1.7, 3.16) + 0.84 };
    const px = h / 2, L = this.L = {}, btm = Math.min(0.42, 88 / px), top = 56 / px;
    if (W > 1.75) {
      L.lh = Math.min(2 - top - btm + 0.02, 1.72);
      L.lx = -Math.min(0.46, W * 0.15);
      L.ly = 1 - top - L.lh / 2;
      const l = L.lx + L.lh * 0.375;
      L.fx = l + (W / 2 - l) * 0.5;
      L.fy = -1 + btm + 0.1;
      L.over = 0;
    } else {
      L.lh = Math.min(W * 0.92 / 0.75, 2 - top - btm - 0.44);
      L.lx = 0;
      L.ly = 1 - top - L.lh / 2;
      L.fx = 0;
      L.fy = -1 + btm + 0.09;
      L.over = 1;
    }
    const v = this.R.getPixelRatio() * h / (2 * this.tan);
    this.mU.px.value = v;
    this.gU.px.value = v;
    if (this.d) this.setCard(this.d);
  }
  place($) {
    const h = this.phh, L = this.L;
    this.cam.updateProjectionMatrix();
    const q = this.camAt(this.cA);
    this.cam.position.copy(q);
    this.cam.lookAt(...this.cA.t);
    this.cam.updateMatrixWorld();
    const y = (z) => (1 - new THREE.Vector3(0, 0, z).project(this.cam).y) * h / 2;
    $("who").style.top = Math.max(54, y(-1) - 52) + "px";
    $("hint").style.top = Math.min(h - 44, y(1) + 16) + "px";
    const t = $("tips").style;
    if (this.L.over) {
      t.left = "0";
      t.right = "0";
      t.bottom = "70px";
    } else {
      t.left = "calc(50% + 165px)";
      t.right = "0";
      t.bottom = "14px";
    }
    t.top = "auto";
  }
  go(s) {
    this.state = s;
    this.st = 0;
    this.ev = {};
    this.on[s] && this.on[s]();
    if (s === "idle") {
      this.flip = this.flipT = 0;
    }
  }
  once(k, t, f) {
    if (this.st >= t && !this.ev[k]) {
      this.ev[k] = 1;
      f && f();
    }
  }
  tap(x, y) {
    if (this.state === "idle" && this.st > 0.4) this.go("notice");
    else if (this.state === "notice" && this.st > 3.7) this.go("show");
    else if (this.state === "letter") {
      const p = this.hit(x, y);
      if (p === "letter") {
        this.flipT = this.flipT ? 0 : 1;
        this.snd.play("paper");
      }
      return p;
    }
  }
  hit(x, y) {
    const wx = (x / this.pw - 0.5) * this.W, wy = 1 - 2 * y / this.phh, L = this.L;
    if (Math.abs(wx - L.lx) < L.lh * 0.375 && Math.abs(wy - L.ly) < L.lh / 2) return "letter";
    const f = this.foot;
    if (f && Math.abs(wx - f[0]) < f[2] * 0.55 && wy > f[1] - 0.03 && wy < f[1] + f[2] * 1.1) return "sheep";
    return null;
  }
  bow() {
    this.hop = 0;
    this.snd.play("meh");
  }
  skip() {
    if (this.state !== "letter") {
      this.snd.song(43.5);
      this.go("letter");
    }
  }
  step(dt) {
    const T = THREE, PI = Math.PI, S0 = this.state, sn = this.snd, L = this.L;
    this.st += dt;
    this.T += dt;
    this.hop += dt;
    const t = this.st, Tm = this.T;
    this.px += (this.tx - this.px) * Math.min(1, dt * 3);
    this.py += (this.ty - this.py) * Math.min(1, dt * 3);
    let cord = 1, pg = 0, rs = [0, 0, 0, 0, 0, 0, 0], lv = [0, 0, 0, 0], dawn = 0, sunY = 0.62, sun = 0, c0 = this.cA, c1 = this.cA, ck = 0, az = this.px * 0.3, ex = -this.py * 0.06, sheep = 0, pose = "dress", sx = 0, sy = 0, sz = 0.74, sq = 0, ss_ = 1, sfl = 1, mo = [0, 0, 0, 0], me = 0, ma = 0, g1 = 0, g2 = 0, lf = 0, la = 0, lk = 0, snow = 1, sway = 0;
    if (S0 === "idle") {
      az += Math.sin(Tm * 0.4) * 0.05;
    }
    if (S0 === "notice") {
      this.once("a", 0.02, () => {
        sn.play("tap");
        sn.song(0);
      });
      this.once("c", 0.25, () => sn.play("suzu"));
      cord = 1 - ss(0.15, 1.35, t);
      this.once("p", 1.05, () => sn.play("paper"));
      pg = ss(1, 3.1, t);
      pg = pg + 0.035 * Math.sin(cl((t - 3) / 0.9) * PI) * (1 - cl((t - 3) / 0.9));
      rs = rs.map((_, i) => spring((t - 1.55 - (6 - i) * 0.17) / 1.05));
      for (let i = 0; i < 6; i++) this.once("r" + i, 1.75 + i * 0.17, () => sn.play("flap"));
      c1 = this.cB;
      ck = ss(0.9, 3.5, t);
      sheep = spring((t - 3.05) / 0.8);
      this.once("m", 3.35, () => sn.play("meh"));
      if (t > 3.35 && t < 4.5) pose = "dtalk";
      const j = cl((t - 3.35) / 0.4);
      sy = Math.sin(j * PI) * 0.07;
      this.once("rd", 3.9, () => this.on.ready && this.on.ready());
      if (t > 10.6) this.go("show");
    }
    if (S0 === "show" || S0 === "letter") {
      const t2 = S0 === "letter" ? 60 + this.st : this.st;
      this.once("s", 0, () => {
        if (S0 === "show") sn.song(18);
      });
      cord = 0;
      pg = 1;
      rs = rs.map(() => 1);
      c0 = this.cB;
      c1 = this.cC;
      ck = ss(17, 21, t2);
      sheep = 1;
      const P = [[0.74, 0], [0.46, 0], [0.2, 0.1], [-0.02, 0.1], [-0.2, 0.22], [-0.4, 0.22], [-0.6, 0.36], [-0.68, 0.36]], hd = 0.6, h0 = 0.25, q = (t2 - h0) / hd, i = Math.floor(q);
      if (q < 0) {
        pose = "dtalk";
      } else if (i < 7) {
        const a2 = P[i], b2 = P[i + 1], f2 = q - i, e = ss(0.12, 0.88, f2);
        pose = "back";
        sz = mix(a2[0], b2[0], e);
        sy = mix(a2[1], b2[1], ss(0.05, 0.6, f2)) + Math.sin(cl((f2 - 0.1) / 0.8) * PI) * 0.085;
        sq = 0.08 * Math.sin(cl(f2 / 0.14) * PI) + 0.07 * Math.sin(cl((f2 - 0.86) / 0.14) * PI);
        ss_ = mix(1, 0.72, q / 7);
        sx = 0.012 * Math.sin(q * PI);
        for (let k2 = 0; k2 < 7; k2++) this.once("h" + k2, h0 + hd * k2 + 0.5, () => sn.play("hoof"));
      } else {
        sz = -0.68;
        sy = 0.36;
        ss_ = 0.72;
        pose = t2 < 5.4 ? "back" : "dress";
      }
      const on = [0.75, 1.95, 3.15, 4.35];
      lv = on.map((o2, i2) => ss(o2, o2 + 0.55, t2) * (1 - 0.25 * Math.exp(-Math.pow((t2 - o2 - 0.7) * 3, 2))));
      on.forEach((o2, i2) => this.once("l" + i2, o2, () => sn.play("lamp" + i2)));
      ma = ss(4.8, 5.6, t2);
      mo = [cl((t2 - 4.7) / 2.2), cl((t2 - 5.7) / 1.9), cl((t2 - 12.7) / 2.4), cl((t2 - 18.3) / 1.8)];
      me = cl((t2 - 24.8) / 2.6);
      this.once("up", 4.8, () => sn.play("gather"));
      this.once("nm", 7, () => {
        sn.play("bell");
        this.on.name && this.on.name();
      });
      g1 = ss(6.9, 7.8, t2) * (1 - ss(12.6, 13.2, t2));
      g2 = ss(19.6, 20.2, t2) * (1 - ss(25.2, 25.8, t2));
      this.g1.material.uniforms.s.value = -0.3 + (t2 - 7.9) / 2.2;
      this.g2.material.uniforms.s.value = -0.3 + (t2 - 20.3) / 2.2;
      az += ss(7.8, 10.5, t2) * (1 - ss(16.5, 19, t2)) * 0.21 * Math.sin((t2 - 7.8) * 0.62);
      dawn = ss(13.6, 20.6, t2) * 0.72 + ss(19.4, 21.4, t2) * 0.28;
      sun = ss(15.5, 20.2, t2);
      sunY = mix(0.62, 1.17, ss(15.8, 20.6, t2));
      this.once("sun", 19.9, () => sn.play("sunrise"));
      const w = (t2 - 19.7) / 1.9;
      if (w >= 0) {
        const e = cl(w);
        if (e < 1) {
          pose = "jump";
          sz = mix(-0.62, 0.74, ss(0, 1, e));
          sy = 0.36 * (1 - e) + Math.sin(e * PI) * 0.72;
          sx = 0.34 * Math.sin(e * PI * 1) * (1 - e * 0.35);
          ss_ = mix(0.72, 1, e);
          sfl = 1;
        } else {
          sz = 0.74;
          sy = 0;
          ss_ = 1;
          sx = 0;
          pose = "dress";
          const k2 = t2 - 21.6;
          sq = 0.13 * Math.exp(-k2 * 7) * Math.cos(k2 * 14);
          if (k2 > 0.5 && k2 < 1.6) pose = "dtalk";
        }
        this.once("ld", 21.55, () => sn.play("land"));
        this.once("me", 22.1, () => sn.play("meh"));
      } else if (t2 > 17.8) {
        const k2 = t2 - 17.8;
        sy = 0.36 + Math.abs(Math.sin(k2 * PI / 0.5)) * 0.05 * (k2 < 1 ? 1 : 0);
      }
      this.once("lt", 25.4, () => sn.play("paper"));
      this.once("lt2", 26.4, () => sn.play("paper"));
      lk = ss(25.3, 27.1, t2);
      la = ss(25.3, 25.6, t2);
      lf = cl((t2 - 26.1) / 1.5);
      this.once("dn", 27.6, () => sn.play("done"));
      if (S0 === "show" && t2 > 28) this.go("letter");
      if (S0 === "letter") {
        const h = cl(this.hop / 0.9);
        if (h < 1) {
          sy += Math.abs(Math.sin(h * PI * 2)) * 0.07 * (1 - h * 0.5);
          sq += 0.06 * Math.sin(h * PI * 4);
        }
        pose = this.hop < 1.2 ? "dtalk" : "dress";
      }
    }
    this.pg.rotation.x = PI / 2 - pg * PI / 2 * 1.03;
    this.skyM.uniforms.m.value = dawn;
    this.skyM.uniforms.l.value = 0.3 + 0.7 * ss(0.25, 0.9, pg);
    this.skyM.uniforms.T.value = Tm;
    this.rows.forEach((g, i) => {
      const lim = pg < 1 ? pg * PI / 2 * 1.03 : 9, a2 = Math.min(cl(rs[i], 0, 1.3) * PI / 2, Math.max(0, lim - 0.03)), s = Math.sin(a2), c = Math.cos(a2);
      g.visible = a2 > 0.05;
      g.matrix.set(1, 0, 0, 0, 0, Math.max(s, 0.01), 0, 0, 0, c, 1, 0, 0, 0, 0, 1);
      g.matrixWorldNeedsUpdate = true;
    });
    this.clouds.forEach((g) => {
      const p = g.userData.p;
      g.position.x = p[0] + Math.sin(Tm * 0.25 + p[3] * 1.7) * 0.035;
      g.position.y = p[1] + Math.sin(Tm * 0.4 + p[3]) * 8e-3;
    });
    this.cord.visible = cord > 0;
    if (cord > 0) {
      for (const [q, n] of this.cordM) q.geometry.setDrawRange(0, Math.floor(n / 42 * cord) * 42);
      this.knot.scale.set(1.25 * cl(cord * 2), cl(cord * 2), 1.5 * cl(cord * 2) + 1e-3);
    }
    const sh = this.sh;
    sh.visible = sheep > 0;
    for (const k2 in this.poses) this.poses[k2].visible = k2 === pose;
    const sc = Math.max(1e-3, cl(sheep, 0, 1.25));
    sh.position.set(sx, sy + 4e-3, sz);
    const br = this.calm ? 0 : 8e-3 * Math.sin(Tm * 2);
    sh.scale.set(ss_ * sfl * (1 + sq * 0.6), ss_ * (1 - sq + br) * Math.max(0.02, sc), ss_);
    const flick = 0.94 + 0.06 * Math.sin(Tm * 7) * Math.sin(Tm * 3.1), dk = 1 - dawn * 0.72;
    this.lit.forEach((a2, i) => a2.forEach((m) => m.emissiveIntensity = (m.userData.k || 1.55) * lv[i] * flick * dk));
    this.pl.forEach((l, i) => l.intensity = 1.15 * lv[i] * flick * dk);
    this.gU.L.value.set(...lv);
    this.gU.T.value = Tm;
    this.gU.d.value = dawn;
    this.gl.visible = lv[0] > 0;
    const N = [0.42, 0.5, 0.92], G = [1.12, 0.8, 0.66];
    this.hemi.color.setRGB(...N.map((v, i) => mix(v, G[i], dawn)));
    this.hemi.groundColor.setRGB(mix(0.14, 0.52, dawn), mix(0.12, 0.34, dawn), mix(0.26, 0.34, dawn));
    this.hemi.intensity = mix(0.62, 0.82, dawn);
    this.dir.color.setRGB(mix(0.62, 1, dawn), mix(0.7, 0.8, dawn), mix(1, 0.58, dawn));
    this.dir.intensity = mix(S0 === "idle" ? 1 : mix(1, 0.6, ck), 0.92, dawn);
    this.dir.position.set(mix(-2, -2.9, dawn), mix(3.4, 2.5, dawn), mix(3.2, 2.2, dawn));
    this.sun.visible = sun > 0;
    this.sun.position.set(0, sunY, -0.93);
    this.halo.material.uniforms.a.value = sun * ss(0.7, 1, sunY);
    this.halo.material.uniforms.T.value = Tm;
    this.sunM.color.setRGB(1, mix(0.62, 0.95, ss(0.75, 1.1, sunY)), mix(0.3, 0.78, ss(0.75, 1.1, sunY)));
    this.sunL.intensity = 2.2 * sun * ss(0.8, 1.1, sunY);
    this.mU.p.value.set(...mo);
    this.mU.e.value = me;
    this.mU.T.value = Tm;
    this.mU.a.value = ma * (1 - 0.55 * Math.max(g1, g2));
    this.mm.visible = ma > 0 && me < 1;
    [[this.g1, g1], [this.g2, g2]].forEach(([m, a2], i) => {
      m.visible = a2 > 0;
      m.material.uniforms.a.value = a2;
      m.material.uniforms.w.value = i ? 0 : 1;
    });
    this.fU.a.value = ss(1.5, 3, S0 === "idle" ? t + 0 : 9) * 0.85;
    this.fU.m.value = ss(0.55, 0.9, dawn);
    this.bg.material.uniforms.m.value = dawn;
    this.bg.material.uniforms.T.value = Tm;
    const o = { t: c0.t.map((v, i) => mix(v, c1.t[i], ck)), el: mix(c0.el, c1.el, ck), d: mix(c0.d, c1.d, ck) };
    if (S0 === "show" && this.st < 8) o.d *= 1 - 0.05 * ss(0.2, 3.5, this.st) * (1 - ss(4.8, 6.6, this.st));
    this.cam.position.copy(this.camAt(o, az, ex));
    this.cam.lookAt(...o.t);
    this.cam.updateProjectionMatrix();
    this.cam.updateMatrixWorld();
    const f = new T.Vector3(0, 0, 0.74).project(this.cam);
    if (lk > 0) {
      this.cam.projectionMatrix.elements[8] -= lk * (L.fx / (this.W / 2) - f.x) * (L.over ? 0 : 1);
      this.cam.projectionMatrix.elements[9] -= lk * (L.fy - f.y);
      this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert();
    }
    const a = sh.position.clone().project(this.cam), b = sh.position.clone().add(new T.Vector3(0, 0.4, 0)).project(this.cam);
    this.foot = [a.x * this.W / 2, a.y, b.y - a.y];
    this.flip = (this.flip || 0) + ((this.flipT || 0) - (this.flip || 0)) * Math.min(1, dt * 6);
    const oxx = this.cam.projectionMatrix.elements[8] * this.cam.aspect * this.tan, oyy = this.cam.projectionMatrix.elements[9] * this.tan, k = this.tan, zz = -1.6;
    const st = [a.x * this.W / 2, a.y + 0.12], lx = mix(st[0], L.lx, lk), ly = mix(st[1], L.ly, lk) + Math.sin(lk * PI) * 0.18, lh = mix(0.16, 1, lk) * L.lh;
    this.let.visible = la > 0;
    this.let.position.set((lx * k + oxx) * -zz, (ly * k + oyy + Math.sin(Tm * 0.7) * 2e-3) * -zz, zz);
    this.let.scale.setScalar(lh * k * -zz);
    this.let.rotation.set(-this.py * 0.05 + (1 - lk) * -0.5, this.px * 0.09 + this.flip * PI + (1 - lk) * 2.2, (1 - lk) * 0.5);
    const u = this.let.material.uniforms;
    u.f.value = lf;
    u.a.value = la;
    u.s.value = S0 === "letter" ? -0.4 + this.st % 7 / 7 * 4 : -1;
    const fw = Math.max(0.05, Math.abs(Math.cos(this.flip * PI)));
    this.lsh.visible = lf > 0;
    this.lsh.position.set((L.lx + 0.01) * k * -zz + oxx * -zz, (L.ly - 0.02) * k * -zz + oyy * -zz, zz - 0.01);
    this.lsh.scale.set(L.lh * 0.75 * 1.18 * fw * k * -zz, L.lh * 1.12 * k * -zz, 1);
    this.lsh.material.uniforms.a.value = 0.5 * lf;
  }
  render() {
    this.R.clear();
    this.R.render(this.sc, this.cam);
  }
}
