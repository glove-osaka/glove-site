// 絵：景色、色鉛筆の塗り広げ、猫、舞うもの
const POSE = {"glance": [193, 64, 559, 682, 1.13], "side": [158, 81, 594, 671, 1.009], "right": [158, 79, 593, 672, 1.046], "front": [184, 73, 579, 666, 0.958], "tilt": [171, 48, 596, 674, 0.983], "wave": [157, 56, 646, 676, 0.966], "up": [166, 60, 589, 676, 1.056], "up2": [160, 71, 593, 674, 1.0], "lie": [24, 236, 742, 538, 1.0], "sphinx": [65, 106, 696, 643, 0.904], "roll": [119, 57, 649, 659, 1.046], "roll2": [141, 50, 639, 681, 1.076], "sleep": [170, 70, 629, 649, 0.883], "leap": [89, 63, 689, 658, 1.097], "joy": [144, 51, 616, 654, 1.153]};
// 動画の中で猫が動く範囲。画面からはみ出さない大きさを決めるのに使う
const BOX = {"up": [149, 45, 605, 682], "front": [168, 33, 598, 671], "love": [28, 34, 632, 676], "joy": [71, 42, 693, 699], "leap": [21, 35, 742, 712], "wave": [61, 34, 698, 685], "swat": [40, 38, 709, 676], "look": [62, 64, 601, 676], "wash": [155, 52, 601, 676], "scratch": [112, 40, 602, 676], "stretch": [48, 65, 607, 737], "paw": [149, 36, 609, 676], "calm": [79, 47, 601, 710]};
const $ = i => document.getElementById(i), stage = $('stage'), cv = $('cv'), g = cv.getContext('2d'), bv = $('bv'), bc = bv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = (a, b) => a + Math.random() * (b - a), IMG = {};
const load = n => IMG[n] ? IMG[n].p : (IMG[n] = new Image(), IMG[n].p = new Promise(r => { IMG[n].onload = IMG[n].onerror = r; IMG[n].src = 'assets/' + n + '.webp'; }), IMG[n].p);
let W, H, D;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let mask, tmp, mask2, art, lay;
function size() { W = stage.clientWidth; H = stage.clientHeight; D = Math.min(2, devicePixelRatio || 1); stage.style.setProperty('--u', Math.min(W, H * .56, 460) / 100 + 'px'); cv.width = bv.width = W * D; cv.height = bv.height = H * D; tmp = mk(cv.width, cv.height); art = mk(cv.width, cv.height); lay = mk(cv.width, cv.height); mask2 = mk(Math.ceil(W / 2), Math.ceil(H / 2)); if (sized) primer(); sized = true; const old = mask; mask = mk(Math.ceil(W / 2), Math.ceil(H / 2)); if (old && old.width) mask.getContext('2d').drawImage(old, 0, 0, mask.width, mask.height); }
let sized = false; addEventListener('resize', size); size();

/* 景色 */
let scene = 'plaza', coming = null, zoom = 0;
function drawBg(c, n, z) { const i = IMG['bg_' + n]; if (!i || !i.naturalWidth) { c.fillStyle = '#fbf7ee'; c.fillRect(0, 0, W, H); return; } const s = Math.max(W / 1080, H / 2160) * (1 + z), w = 1080 * s, h = 2160 * s; c.drawImage(i, (W - w) / 2, (H - h) * .66, w, h); }
// 水彩のにじみの形（ふちが不ぞろいの丸）を4種類つくっておく
const BLOT = [0, 1, 2, 3].map(() => { const c = mk(200, 200), x = c.getContext('2d'), h = [3, 5, 8, 13, 21].map(n => [n, rnd(.02, .3 / Math.sqrt(n)), rnd(0, 6)]); for (let l = 0; l < 7; l++) { x.fillStyle = 'rgba(0,0,0,.3)'; x.beginPath(); for (let a = 0; a < 6.3; a += .05) { let r = 64 + l * 4; for (const [n, m, o] of h) r += Math.sin(a * n + o + l * .13) * m * 34; x.lineTo(100 + Math.cos(a) * Math.min(r, 98), 100 + Math.sin(a) * Math.min(r, 98)); } x.fill(); } return c; });
// 水彩がにじんで、次の景色が広がる。from を渡すと、そこから広がる
function paintTo(n, ms, from) {
  if (coming) { scene = coming.n; const d = coming.done; coming = null; d(); }
  const w = mask.width, h = mask.height, o = from ? [from[0] / 2, from[1] / 2] : [rnd(-.1, .5) * w, rnd(.0, .35) * h], far = Math.max(...[[0, 0], [w, 0], [0, h], [w, h]].map(c => Math.hypot(c[0] - o[0], c[1] - o[1]))), q = w * .19, dots = [];
  mask.getContext('2d').clearRect(0, 0, w, h);
  for (let y = 0; y < h + q; y += q) for (let x = 0; x < w + q; x += q) { const a = x + rnd(-.4, .4) * q, b = y + rnd(-.4, .4) * q; dots.push([a, b, q * rnd(1, 1.7), Math.hypot(a - o[0], b - o[1]) / far * (ms - 650) * rnd(.8, 1.1), rnd(0, 6), BLOT[Math.random() * 4 | 0]]); }
  dots.push([o[0], o[1], q * 1.6, 0, 1, BLOT[0]]); Snd.wash(ms);
  return new Promise(done => { coming = { n, t: 0, ms, dots, done }; });
}
function stepPaint(dt) {
  const k = coming; if (!k) return; k.t += dt; const m = mask.getContext('2d');
  for (const [x, y, r, t0, a, i] of k.dots) { const p = (k.t - t0) / 700; if (p <= 0 || p > 1.1) continue; const R = r * 1.35 * (1 - (1 - Math.min(1, p)) ** 2.2); m.save(); m.globalAlpha = .55; m.translate(x, y); m.rotate(a); m.drawImage(i, -R, -R, R * 2, R * 2); m.restore(); }
  if (k.t > k.ms + 450) { scene = k.n; coming = null; zoom = k.z || 0; k.done(); }
}

/* 半分だけの絵：塗られた所だけ、景色の色が出る */
let whole = false, half = true, base = mk(4, 4); const dabs = []; const seed = []; for (let i = 0; i < 260; i++) seed.push([Math.random(), Math.random(), Math.random() * 6, i % 4]);
// 左半分の下塗り。境目は水彩らしく、少しだけ不ぞろいにする
function primer() { base = mk(Math.ceil(W / 2), Math.ceil(H / 2)); if (!half) return; const x = base.getContext('2d'), w = base.width, h = base.height, r = w * .13; x.fillStyle = '#000'; x.fillRect(0, 0, w * .43, h); let k = 0; for (let y = -r * .3; y < h + r; y += r * .5, k++) { const s = seed[k % 260], c = w * (.385 + s[0] * .035); x.save(); x.translate(c, y); x.rotate(s[2]); for (let j = 0; j < 3; j++) x.drawImage(BLOT[s[3]], -r, -r, r * 2, r * 2); x.restore(); } }
// 指でぬる。stay＝消えずに残る
function dab(x, y, r, stay) { if (dabs.length < 420) dabs.push({ x: x / 2, y: y / 2, r: r / 2, t: 0, a: rnd(0, 6), i: BLOT[Math.random() * 4 | 0], stay }); }
// 触れた所から、残り全部に色が広がる
function fillAll(ms, x, y) { const q = W * .19, far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)); for (let b = 0; b < H + q; b += q) for (let a = W * .36; a < W + q; a += q) { const u = a + rnd(-.4, .4) * q, v = b + rnd(-.4, .4) * q; dab(u, v, q * rnd(1.3, 2.1), true); dabs[dabs.length - 1].t = -Math.hypot(u - x, v - y) / far * (ms - 700) * rnd(.85, 1.1); } Snd.wash(ms); return new Promise(done => { filling = { t: 0, ms: ms + 250, done }; }); }
let filling = null;
function drawMask(dt) {
  if (filling && (filling.t += dt) > filling.ms) { whole = true; dabs.length = 0; const d = filling.done; filling = null; d(); }
  const m = mask2.getContext('2d'); m.globalAlpha = 1; m.clearRect(0, 0, mask2.width, mask2.height); m.drawImage(base, 0, 0, mask2.width, mask2.height);
  for (let n = dabs.length; n--;) { const d = dabs[n]; d.t += dt; if (d.t < 0) continue; const e = 1 - (1 - Math.min(1, d.t / 700)) ** 2.4, al = d.stay ? 1 : Math.max(0, Math.min(1, (2100 - d.t) / 900)); if (!d.stay && d.t > 2100) { dabs.splice(n, 1); continue; } const q = d.r * 1.3 * e; m.globalAlpha = al; m.save(); m.translate(d.x, d.y); m.rotate(d.a); m.drawImage(d.i, -q, -q, q * 2, q * 2); m.drawImage(d.i, -q, -q, q * 2, q * 2); m.restore(); }
}

/* 動画の猫：絵、透け具合、部位の3段が入った動画を、重ねられる絵に直す */
const CLIP = {}, CLIPOF = { look: 'front', wash: 'front', up: 'up', front: 'front', love: 'front', joy: 'joy', leap: 'leap', wave: 'wave', swat: 'front', scratch: 'front', stretch: 'front', paw: 'front', calm: 'front' };
const glc = mk(640, 640), gl = glc.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true });
let U, maskTex, srcTex;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  // 動画は上から「絵・透け・部位」の3段。静止画は絵と部位が別の画像。部位：赤=目 緑=リボン 赤+青=耳
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 u;uniform sampler2D t,m;uniform bool still,dyed,own,line;uniform float stripe,pale,eyeOn,ribOn;uniform vec3 r0,r1,r2,r3,eyeC,ribC;
  float cy(float y){return clamp(y,.003,.997);}
  vec4 src(vec2 q){if(still)return texture2D(t,q);float y=cy(q.y);vec3 c=texture2D(t,vec2(q.x,y/3.)).rgb;return vec4(c,smoothstep(.05,.95,texture2D(t,vec2(q.x,(y+1.)/3.)).g));}
  vec3 part(vec2 q){vec3 k=still?texture2D(m,q).rgb:texture2D(t,vec2(q.x,(cy(q.y)+2.)/3.)).rgb;return smoothstep(.1,.9,k);}
  float lum(vec3 c){return dot(c,vec3(.333));}
  vec3 mean(vec2 q,float r,vec3 base){vec3 s=base*.6;float w=.6;for(int i=0;i<10;i++){float a=float(i)*2.4,d=r*sqrt((float(i)+.7)/10.);vec2 v=q+vec2(cos(a),sin(a))*d;vec4 c=src(v);vec3 k=part(v);float g=c.a*(1.-max(k.r,k.g))+.001;s+=c.rgb*g;w+=g;}return s/w;}
  vec3 ramp(float x){return x<.3?mix(r0,r1,x/.3):x<.62?mix(r1,r2,(x-.3)/.32):mix(r2,r3,min(1.,(x-.62)/.38));}
  // 毛の色は、その場所の元の明るさだけから決める（範囲を決めて載せないので、動いてもずれない）
  void main(){vec4 s=src(u);vec3 c=s.rgb;if(dyed&&s.a>.01){vec3 k=part(u),f=c;float ear=min(k.r,k.b),eye=k.r-ear,L=lum(c);
    if(!own||stripe<.99){vec3 A=mean(u,.034,c),B=mean(u,.0055,c);float hiA=max(A.r,max(A.g,A.b)),loA=min(A.r,min(A.g,A.b)),tan=own?0.:1.-.5*smoothstep(.13,.29,hiA-loA);if(own)tan=1.;
      float big=lum(A)*tan,sm=lum(B)*tan,l=L*tan,N=clamp(l+(big-sm)*(1.-stripe),0.,1.);f=own?c*(N+.02)/(L+.02):ramp(clamp((N-.05)/.55,0.,1.));}
    f=mix(f,mix(c,vec3(.98,.76,.72)*(.62+.5*L),pale),ear);
    float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),sat=(hi-lo)/(hi+.001);vec3 e=mix(c,eyeC*hi*1.05,eyeOn*smoothstep(.3,.55,sat)*step(c.b,c.r));f=mix(f,e,eye);
    vec3 r=ribC*clamp(L*1.22,0.,1.08);r=mix(r,vec3(1.),smoothstep(.86,1.,L)*.35);f=mix(f,mix(c,r,ribOn),k.g);c=clamp(f,0.,1.);}
  // 色のない線画：細かい暗い所だけを、鉛筆の線として残す
  if(line){vec3 A=mean(u,.012,s.rgb);vec3 k=part(u);float e=clamp((lum(A)-lum(s.rgb))*4.2,0.,.75)+.10*(1.-lum(s.rgb))+k.r*(1.-k.b)*(1.-lum(s.rgb))*.45,ed=smoothstep(.0,.6,s.a)*(1.-smoothstep(.6,1.,s.a));c=mix(vec3(.985,.97,.94),vec3(.36,.33,.32),clamp(e+ed*.5,0.,.85));}
  gl_FragColor=vec4(c*s.a,s.a);}`));
  gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const l = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const tx = u => { const t = gl.createTexture(); gl.activeTexture(u); gl.bindTexture(gl.TEXTURE_2D, t); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return t; };
  maskTex = tx(gl.TEXTURE1); srcTex = tx(gl.TEXTURE0); U = {}; for (const n of ['line', 't', 'm', 'still', 'dyed', 'own', 'stripe', 'pale', 'eyeOn', 'ribOn', 'r0', 'r1', 'r2', 'r3', 'eyeC', 'ribC']) U[n] = gl.getUniformLocation(P, n); gl.uniform1i(U.t, 0); gl.uniform1i(U.m, 1);
}
/* 毛色の塗り替え。look＝[毛, しま, 欠番, 目, リボン] の番号 */
let look = [0, 0, 0, 0, 0]; const DYED = {}, plain = k => k.every(v => !v), rgb = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
function paintCat(img, msk, k, line) {
  gl.uniform1i(U.line, line ? 1 : 0);
  gl.uniform1i(U.still, msk ? 1 : 0); gl.uniform1i(U.dyed, plain(k) || line ? 0 : 1); const c = LOOK[0].of[k[0]][2], e = LOOK[3].of[k[3]][2], r = LOOK[4].of[k[4]][2];
  gl.uniform1i(U.own, c ? 0 : 1); if (c) c.forEach((h, i) => gl.uniform3fv(U['r' + i], rgb(h))); gl.uniform1f(U.stripe, [1, .5, .08][k[1]]); gl.uniform1f(U.pale, [0, 0, 1, .4, .3, .8, 0][k[0]]); gl.uniform1f(U.eyeOn, e ? 1 : 0); if (e) gl.uniform3fv(U.eyeC, rgb(e)); gl.uniform1f(U.ribOn, r ? 1 : 0); if (r) gl.uniform3fv(U.ribC, rgb(r));
  if (msk) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, msk); }
  gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.viewport(0, 0, 640, 640); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return glc;
}
const ok = n => IMG[n] && IMG[n].naturalWidth;
// 静止画は一度だけ塗って、とっておく
function stillCat(n, k = look, line) { if (!gl || (plain(k) && !line) || !ok(n) || !ok(n + '_m')) return IMG[n]; const id = n + (line ? 'L' : k.join('')); if (!DYED[id]) { try { paintCat(IMG[n], IMG[n + '_m'], k, line); } catch { return IMG[n]; } const c = DYED[id] = mk(640, 640); c.getContext('2d').drawImage(glc, 0, 0); } return DYED[id]; }
function setLook(a, b) { for (const i in DYED) delete DYED[i]; me.look = a; pal.look = b; }
const loadClip = async n => { if (!gl || CLIP[n]) return; const v = CLIP[n] = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; try { const r = await fetch('assets/' + n + '.mp4'); if (!r.ok) throw 0; v.src = URL.createObjectURL(await r.blob()); v.load(); } catch { delete CLIP[n]; } };
// 動画が使えない時は null を返し、静止画のまま進む
function clipFrame(line) { const v = cat.clip; if (!v || v.readyState < 2 || v.seeking || v.currentTime < .02) return null; try { return paintCat(v, null, cat.look, line); } catch { return null; } }

/* 猫 */
// 2匹いる。me＝送る人の猫（左）、pal＝受け取る人の猫（右）。cat は、いま動かしている方
const HOME = { me: { x: .265, lo: 0, hi: .5 }, pal: { x: .735, lo: .5, hi: 1 } }, BASE = { pose: 'front', next: null, clip: null, nextClip: null, box: '', top: 0, look: [0, 0, 0, 0, 0], y: .86, s: .6, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, t: 0, show: 1, flip: 1, hop: 0, hv: 0, shadow: 1, mode: '' };
const me = { ...BASE, ...HOME.me }, pal = { ...BASE, ...HOME.pal, t: 1.7, show: 0 }; let cat = me;
const on2 = (c, f) => { const k = cat; cat = c; try { return f(); } finally { cat = k; } };
const off = mk(600, 600), oc = off.getContext('2d');
const unit = () => Math.min(W * 1.02, H * .52);
function pose(n, o = {}) { const cat = o.who || me; cat.next = CLIPOF[o.clip] || n; cat.nextClip = CLIP[o.clip]; cat.boxNext = cat.nextClip ? o.clip : ''; cat.sv = -4.500; cat.nt = o.quick ? 0 : .07; cat.kick = o.bend ?? rnd(-1, 1) * 2; cat.jump = o.hop ?? .25; }
const tweens = new Set();
function move(o, ms, cat = me, ease = t => t * t * (3 - 2 * t)) { return new Promise(done => { const from = {}; for (const k in o) from[k] = cat[k]; tweens.add({ cat, o, from, t: 0, ms, ease, done }); }); }
function stepCat(dt) {
  const s = dt / 1000; cat.t += s;
  if (cat.next) { cat.nt -= s; if (cat.nt <= 0) { cat.pose = cat.next; cat.next = null; cat.box = cat.boxNext; const o2 = cat === me ? pal : me; cat.clip && cat.clip !== o2.clip && cat.clip.pause(); cat.clip = cat.nextClip; cat.nextClip = null; if (cat.clip && (cat.clip !== o2.clip || cat.clip.ended)) { cat.clip.currentTime = 0; cat.clip.play().catch(() => { cat.clip = null; }); } cat.sq = Math.min(cat.sq, .86); cat.sv = 3.4; cat.bv += cat.kick; cat.hv = -cat.jump * 2.2; } }
  cat.sv += ((1 - cat.sq) * 300 - cat.sv * 13) * s; cat.sq += cat.sv * s; cat.bv += ((cat.aim - cat.b) * 80 - cat.bv * 6) * s; cat.b += cat.bv * s;
  if (cat.hv || cat.hop < 0) { cat.hv += 5.6 * s; cat.hop += cat.hv * s; if (cat.hop >= 0) { if (cat.hv > .5) cat.sv -= 2.2; cat.hop = 0; cat.hv = 0; } }
}
function stepTweens(dt) {
  for (const w of tweens) { w.t += dt; const p = Math.min(1, w.t / w.ms), e = w.ease(p); for (const k in w.o) w.cat[k] = w.from[k] + (w.o[k] - w.from[k]) * e; if (p >= 1) { tweens.delete(w); w.done(); } }
}
function catBox() {
  // 耳、前足、尻尾まで、必ず画面の内側に入れる
  const p = POSE[cat.pose], b0 = BOX[cat.box] || p, c = (p[0] + p[2]) / 2, b = cat.flip < 0 ? [2 * c - b0[2], b0[1], 2 * c - b0[0], b0[3]] : b0, L = W * (cat.lo + (cat.lo ? .005 : .025)), Q = W * (cat.hi - (cat.hi < 1 ? .005 : .025)), u = Math.min(unit() * cat.s * p[4] / 760, (Q - L) / (b[2] - b[0]), (cat.y * H - (cat.top || H * .06)) / (p[3] - b[1]));
  const fx = Math.min(Q - (b[2] - c) * u, Math.max(L + (c - b[0]) * u, cat.x * W)), fy = Math.max((cat.top || H * .02) + (p[3] - b[1]) * u, (cat.y + cat.hop) * H);
  return { u, p, fx, fy, edge: [fx - (c - b[0]) * u, fy - (p[3] - b[1]) * u, fx + (b[2] - c) * u, fy + (b[3] - p[3]) * u] };
}
// 絵の中の位置（0〜760）を画面の位置へ
function spot(px, py) { const { u, p, fx, fy } = catBox(); return [fx + (px - (p[0] + p[2]) / 2) * u * cat.flip, fy + (py - p[3]) * u]; }
function hitCat(x, y) { const { u, p, fx, fy } = catBox(), w = (p[2] - p[0]) * u / 2 + 14; return Math.abs(x - fx) < w && y < fy + 20 && y > fy - (p[3] - p[1]) * u - 14; }
function drawCat() {
  const still = IMG[cat.pose]; if (!cat.show || !still || !still.naturalWidth) return; const { u, p, fx, fy } = catBox();
  if (cat.shadow && !(cat.mode && !whole)) { const k = 1 / (1 - cat.hop * 9), w = (p[2] - p[0]) * u * .46 * k; g.save(); g.translate(fx, cat.y * H - 2); g.scale(1, .13); const r = g.createRadialGradient(0, 0, w * .2, 0, 0, w); r.addColorStop(0, 'rgba(50,38,34,' + .38 * k * cat.shadow + ')'); r.addColorStop(1, 'rgba(50,38,34,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, w, 0, 7); g.fill(); g.restore(); }
  if (!cat.mode || whole) { sprite(g, false, u, p, fx, fy); return; }
  if (cat.mode === 'line') sprite(g, true, u, p, fx, fy);
  const l = lay.getContext('2d'); l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, lay.width, lay.height); l.setTransform(D, 0, 0, D, 0, 0); sprite(l, false, u, p, fx, fy); l.globalCompositeOperation = 'destination-in'; l.drawImage(mask2, 0, 0, W, H); g.drawImage(lay, 0, 0, W, H);
}
function sprite(g, line, u, p, fx, fy) {
  const mv = clipFrame(line), i = mv || stillCat(cat.pose, cat.look, line), iq = (i.naturalWidth || i.width) / 760, foot = p[3], N = 100, rh = 760 / N;
  oc.clearRect(0, 0, 600, 600); const br = Math.sin(cat.t * 2.1) * .009, sway = calm ? 0 : Math.sin(cat.t * .9) * .05, q = 600 / 760;
  // 横に細く切ってずらし、呼吸と体のしなりを付ける
  for (let r = 0; r < N; r++) { const y = r * rh, h = Math.max(0, (foot - y) / 620), dx = (cat.b + sway) * h * h * 40, w = 1 + br * Math.exp(-((h - .35) ** 2) * 14), c = (p[0] + p[2]) / 2; oc.drawImage(i, 0, y * iq, 760 * iq, rh * iq, (c - c * w + dx) * q, r * 6, 760 * w * q, 6); }
  g.save(); g.translate(fx, fy); g.rotate(cat.rot); g.scale(cat.flip * (1 + (1 - cat.sq) * .7), cat.sq); g.drawImage(off, -(p[0] + p[2]) / 2 * u, -foot * u, 760 * u, 760 * u); g.restore();
}

/* 舞うもの */
const bits = [], KIND = { petal: ['#f9b8cc', '#fbd3df', '#f4a0ba'], maple: ['#d9481f', '#f39a2b', '#ec6a1f', '#f7bf45'], snow: ['#ffffff', '#eef4ff'], light: ['#fff4b8', '#ffe07a', '#ffffff'], flower: ['#f9b8cc', '#ffffff', '#ffc928', '#f0643c', '#8fb8ee', '#c9a4e6'], heart: ['#ee6f86', '#f59aab'] };
let fall = null, fallT = 0;
function bit(k, x, y, vx, vy, r, life) { if (bits.length < 260) bits.push({ k, x, y, vx, vy, r, a: rnd(0, 6), va: rnd(-2, 2), l: life, L: life, c: KIND[k][Math.random() * KIND[k].length | 0], p: rnd(0, 6) }); }
function burst(k, x, y, n, v = 1) { if (calm) n = n / 3 | 0; for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), s = rnd(60, 330) * v; bit(k, x, y, Math.cos(a) * s, Math.sin(a) * s - 90 * v, rnd(6, 13) * W / 390, rnd(1.3, 2.6)); } }
function stepBits(dt) { const s = dt / 1000; if (fall) { fallT -= s; if (fallT < 0) { fallT = (calm ? .5 : .09); const up = fall === 'light'; bit(fall, rnd(-20, W + 40), up ? H * rnd(.6, 1) : -20, up ? 0 : rnd(-30, 5), up ? rnd(-50, -20) : rnd(45, 110), rnd(5, 11) * W / 390 * (up ? .5 : 1), up ? 5 : 16); } }
  for (let i = bits.length; i--;) { const b = bits[i]; b.l -= s; b.a += b.va * s; b.p += s * 2; if (b.L < 4) { b.vx *= 1 - 1.6 * s; b.vy = b.vy * (1 - 1.6 * s) + 130 * s * (b.k === 'light' || b.k === 'heart' ? -.3 : 1); } b.x += (b.vx + Math.sin(b.p) * 22) * s; b.y += b.vy * s; if (b.l < 0 || b.y > H + 30) bits.splice(i, 1); } }
let floor = 9e9;
function drawBits(back) { for (const b of bits) { if (b.y > floor || (b.L > 4 || b.k === 'flower' || b.k === 'maple') !== back) continue; const r = b.r; g.save(); g.globalAlpha = Math.min(1, b.l * 1.5, (b.L - b.l) * 5); g.translate(b.x, b.y); g.rotate(b.k === 'heart' ? Math.sin(b.p) * .3 : b.a); g.fillStyle = b.c; g.beginPath();
  if (b.k === 'snow' || b.k === 'light') { g.arc(0, 0, r * .5, 0, 7); g.fill(); if (b.k === 'light') { g.globalAlpha *= .25; g.beginPath(); g.arc(0, 0, r * 1.5, 0, 7); g.fill(); } }
  else if (b.k === 'petal') { g.scale(1, .6 + .4 * Math.sin(b.p)); g.moveTo(0, r); g.bezierCurveTo(-r, r * .3, -r * .7, -r, 0, -r * .7); g.bezierCurveTo(r * .7, -r, r, r * .3, 0, r); g.fill(); }
  else if (b.k === 'maple') { g.scale(1, .55 + .45 * Math.sin(b.p)); for (let i = -2; i < 3; i++) { const a = i * .8, l = r * 1.6 * (1 - .12 * Math.abs(i)); g.moveTo(0, 0); g.lineTo(Math.sin(a - .3) * l * .5, -Math.cos(a - .3) * l * .5); g.lineTo(Math.sin(a) * l, -Math.cos(a) * l); g.lineTo(Math.sin(a + .3) * l * .5, -Math.cos(a + .3) * l * .5); } g.fill(); }
  else if (b.k === 'heart') { g.moveTo(0, r); g.bezierCurveTo(-r * 1.6, -r * .2, -r * .7, -r * 1.3, 0, -r * .4); g.bezierCurveTo(r * .7, -r * 1.3, r * 1.6, -r * .2, 0, r); g.fill(); }
  else { for (let i = 0; i < 5; i++) { const a = i * 1.257; g.moveTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); g.arc(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .45, 0, 7); } g.fill(); g.fillStyle = '#f0b429'; g.beginPath(); g.arc(0, 0, r * .28, 0, 7); g.fill(); }
  g.restore(); } }

/* 白い所に置いた花。しばらくすると、色が抜けて消える */
const pots = [];
function plant() { for (let i = 0; i < 34; i++) { const y = rnd(.70, .90); pots.push({ x: rnd(.56, .95), y, r: rnd(.022, .036) * (.6 + (y - .7) * 3), a: rnd(0, 6), c: KIND.flower[Math.random() * 6 | 0], t: -i * 38 - rnd(0, 60) }); } pots.sort((a, b) => a.y - b.y); }
function drawPots(dt) { for (let i = pots.length; i--;) if ((pots[i].t += dt) > 4300) pots.splice(i, 1); for (const f of pots) { if (f.t < 0) continue; const z = Math.min(1, f.t / 260), r = f.r * W * (1 + .25 * Math.sin(z * 3.14)) * z, col = Math.max(0, Math.min(1, (2300 - f.t) / 900)), al = Math.max(0, Math.min(1, (4200 - f.t) / 800)); g.save(); g.translate(f.x * W, f.y * H); g.rotate(f.a); g.globalAlpha = al; const pt = () => { for (let k = 0; k < 5; k++) { const a = k * 1.257; g.moveTo(Math.cos(a) * r * .6 + r * .5, Math.sin(a) * r * .6); g.arc(Math.cos(a) * r * .6, Math.sin(a) * r * .6, r * .5, 0, 7); } }; g.beginPath(); pt(); g.fillStyle = '#fbf7ee'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = 'rgba(110,100,96,.55)'; g.stroke(); g.globalAlpha = al * col; g.fillStyle = f.c; g.beginPath(); pt(); g.fill(); g.fillStyle = '#f0b429'; g.beginPath(); g.arc(0, 0, r * .3, 0, 7); g.fill(); g.restore(); } }

/* さわる所のしるし */
let ring = null, ringT = 0;
function drawRing(dt) { if (!ring) return; ringT += dt / 1000; const [x, y] = ring(); g.lineCap = 'round'; for (let k = 0; k < 2; k++) { const p = (ringT * .7 + k * .5) % 1; g.strokeStyle = 'rgba(79,120,184,' + (1 - p) * .9 + ')'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, W * (.05 + p * .09), k, k + 5.8); g.stroke(); } }

let last = 0;
function frame(now) {
  const dt = Math.min(50, now - last || 16); last = now; if (!calm) zoom = Math.min(.07, zoom + dt * .000014); if (coming && !calm) coming.z = Math.min(.07, (coming.z || 0) + dt * .000014);
  stepPaint(dt); stepTweens(dt); for (const c of [me, pal]) on2(c, () => stepCat(dt)); stepBits(dt); drawMask(dt);
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
  const a = art.getContext('2d'); a.setTransform(D, 0, 0, D, 0, 0); a.globalCompositeOperation = 'source-over'; drawBg(a, scene, zoom);
  if (coming) { const t = tmp.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, tmp.width, tmp.height); t.drawImage(mask, 0, 0, tmp.width, tmp.height); const e = (coming.t - coming.ms) / 450; if (e > 0) { t.fillStyle = 'rgba(0,0,0,' + Math.min(1, e) + ')'; t.fillRect(0, 0, tmp.width, tmp.height); } t.globalCompositeOperation = 'source-in'; t.setTransform(D, 0, 0, D, 0, 0); drawBg(t, coming.n, coming.z || 0); a.drawImage(tmp, 0, 0, W, H); }
  bc.setTransform(D, 0, 0, D, 0, 0); if (whole) bc.drawImage(art, 0, 0, W, H); else { drawBg(bc, 'white', 0); a.globalCompositeOperation = 'destination-in'; a.drawImage(mask2, 0, 0, W, H); bc.drawImage(art, 0, 0, W, H); }
  drawPots(dt); drawBits(true); on2(me, drawCat); on2(pal, drawCat); drawBits(false); drawRing(dt); requestAnimationFrame(frame);
}
