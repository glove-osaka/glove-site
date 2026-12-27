// 絵：景色、色鉛筆の塗り広げ、猫、舞うもの
const POSE = {"tatsu": [48, 86, 590, 676, 1], "suwaru": [157, 66, 597, 671, 0.9], "fuse": [48, 164, 582, 672, 0.92], "neru": [68, 281, 688, 672, 0.95], "yoko": [52, 90, 647, 674, 1], "mae": [93, 74, 545, 674, 0.95]};
// 動画の中で猫が動く範囲。画面からはみ出さない大きさを決めるのに使う
const BOX = {"calm": [45, 83, 590, 676], "shita": [45, 86, 604, 676], "kubi": [45, 70, 590, 676], "niko": [45, 83, 590, 677], "warau": [44, 78, 590, 676], "scalm": [154, 59, 597, 671], "miru": [154, 66, 597, 671], "ue": [156, 64, 597, 671], "te": [154, 61, 656, 671], "fcalm": [46, 162, 582, 672], "nemui": [46, 162, 582, 672], "neru": [68, 276, 688, 672], "yoko": [18, 90, 672, 680], "mae": [75, 74, 558, 698]};
const $ = i => document.getElementById(i), stage = $('stage'), cv = $('cv'), g = cv.getContext('2d'), bv = $('bv'), bc = bv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = (a, b) => a + Math.random() * (b - a), IMG = {};
const load = n => IMG[n] ? IMG[n].p : (IMG[n] = new Image(), IMG[n].p = new Promise(r => { IMG[n].onload = IMG[n].onerror = r; IMG[n].src = 'assets/' + n + '.webp'; }), IMG[n].p);
let W, H, D;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let mask, tmp;
function size() { W = stage.clientWidth; H = stage.clientHeight; D = Math.min(2, devicePixelRatio || 1); stage.style.setProperty('--u', Math.min(W, H * .56, 460) / 100 + 'px'); cv.width = bv.width = W * D; cv.height = bv.height = H * D; tmp = mk(cv.width, cv.height); const old = mask; mask = mk(Math.ceil(W / 2), Math.ceil(H / 2)); if (old && old.width) mask.getContext('2d').drawImage(old, 0, 0, mask.width, mask.height); }
addEventListener('resize', size); size();

/* 景色 */
let scene = 'machi', coming = null, zoom = 0;
// 目線の動き。遠くは少し、手前の地面は大きくずらして、奥行きを出す
const cam = { x: 0, k: 0, t: 0 }, HOR = .70;
const shift = y => W * (.003 + .021 * Math.max(0, (y - HOR) / (1 - HOR))) * cam.x;
const ground = () => shift(.86);
const bgRect = z => { const s = Math.max(W / 1080, H / 2160) * (1.065 + z), w = 1080 * s, h = 2160 * s; return [s, (W - w) / 2, (H - h) * .66, w, h]; };
function drawBg(c, n, z) {
  const i = IMG['bg_' + n]; if (!i || !i.naturalWidth) { c.fillStyle = '#fbf7ee'; c.fillRect(0, 0, W, H); return; }
  const [s, x, y, w, h] = bgRect(z), hy = HOR * 2160, N = 26, dh = (2160 - hy) / N;
  c.drawImage(i, 0, 0, 1080, hy + 1, x + shift(0), y, w, (hy + 1) * s);
  for (let k = 0; k < N; k++) { const a = hy + dh * k; c.drawImage(i, 0, a, 1080, dh, x + shift((a + dh / 2) / 2160), y + a * s, w, dh * s + .8); }
  alive(c, n, s, x + shift(0), y);
}
/* 景色の中で動くもの：雲、煙、水のきらめき、鳥、光、星 */
const HAZE = [0, 1, 2].map(k => { const c = mk(300, 130), x = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = rnd(50, 250), r = rnd(16, 44) * (1 - Math.abs(a - 150) / 190), b = rnd(62, 84) - r * .3; const G = x.createRadialGradient(a, b, 0, a, b, r); G.addColorStop(0, 'rgba(255,255,255,.55)'); G.addColorStop(.6, 'rgba(255,255,255,.28)'); G.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = G; x.fillRect(a - r, b - r, r * 2, r * 2); } return c; });
const GLINT = Array.from({ length: 46 }, () => { const v = Math.random(), y = 1492 + v * 240, l = v < .5 ? 880 - v * 680 : 540 - (v - .5) * 80; return [rnd(l, 1070 - v * 60), y, rnd(14, 24) * (1 + v), rnd(0, 6.3), rnd(1.4, 3.2)]; });
const STAR = Array.from({ length: 26 }, () => [rnd(30, 1050), rnd(60, 1000), rnd(7, 17), rnd(0, 6.3), rnd(.8, 2)]);
const SKY = { machi: .8, mise: .6, asa: .7, hana: .5, ki: .5, oka: .9, yuu: .35 }, SMOKE = { machi: [[190, 742]], mise: [[652, 128], [484, 624]], asa: [[190, 742]], yuu: [[652, 128], [484, 624]] };
function alive(c, n, s, x, y) {
  const t = cam.t; c.save(); c.translate(x, y); c.scale(s, s);
  if (SKY[n]) for (let k = 0; k < 3; k++) { const v = 10 + k * 7, w = 460 + k * 120, px = ((k * 610 + 300 + t * v) % 1800) - w, py = [560, 300, 860][k]; c.globalAlpha = SKY[n] * .75; c.drawImage(HAZE[k % 3], px, py, w, w * .42); }
  if (SMOKE[n]) SMOKE[n].forEach(([a, b], j) => { for (let k = 0; k < 7; k++) { const p = (t * .13 + k / 7 + j * .4) % 1, r = 12 + p * 46; c.globalAlpha = .5 * Math.sin(p * Math.PI); c.drawImage(HAZE[(k + j) % 3], a + Math.sin(p * 4 + k) * 12 + p * 70 - r * 1.6, b - p * 210 - r, r * 3.2, r * 2); } });
  if (n === 'river') { c.strokeStyle = '#fffdf0'; c.lineCap = 'round'; for (const [a, b, l, p, v] of GLINT) { const q = Math.sin(t * v + p); if (q < .1) continue; c.globalAlpha = q * .8; c.lineWidth = 3.4; const e = a + Math.sin(t * .6 + p) * 9; c.beginPath(); c.moveTo(e - l * q, b); c.lineTo(e + l * q, b); c.stroke(); } }
  if (n === 'oka' || n === 'machi') { c.strokeStyle = '#5b4a44'; c.lineWidth = 4; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const q = ((t * .055 + .25) % 1), a = 1200 - q * 1450 + k * 62, b = 900 + k * 34 - Math.sin(q * 5 + k) * 60, f = Math.sin(t * 7 + k * 1.9) * 11, z = 19 - k * 2; c.globalAlpha = .6; c.beginPath(); c.moveTo(a - z, b - f); c.quadraticCurveTo(a - z * .45, b - 7 - f * .3, a, b); c.quadraticCurveTo(a + z * .45, b - 7 - f * .3, a + z, b - f); c.stroke(); } }
  if (n === 'ki' || n === 'asa' || n === 'hana') { c.globalCompositeOperation = 'screen'; for (let k = 0; k < 5; k++) { const a = 300 + k * 125, q = .5 + .5 * Math.sin(t * (.5 + k * .13) + k * 2), d = (k - 2) * 90 + Math.sin(t * .2 + k) * 20, G = c.createLinearGradient(0, 200, 0, 1750); G.addColorStop(0, 'rgba(255,240,180,' + (n === 'ki' ? .32 : .18) * q + ')'); G.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = G; c.globalAlpha = 1; c.beginPath(); c.moveTo(a - 18, 0); c.lineTo(a + 26, 0); c.lineTo(a + 95 + d, 1750); c.lineTo(a - 75 + d, 1750); c.fill(); } }
  if (n === 'yuu') { const q = .5 + .5 * Math.sin(t * 1.7) * Math.sin(t * .9 + 1); c.globalCompositeOperation = 'screen'; for (const [a, b, z] of [[692, 1520, 190], [878, 1530, 150]]) { const G = c.createRadialGradient(a, b, 0, a, b, z); G.addColorStop(0, 'rgba(255,196,96,' + (.26 + .1 * q) + ')'); G.addColorStop(1, 'rgba(255,196,96,0)'); c.fillStyle = G; c.globalAlpha = 1; c.fillRect(a - z, b - z, z * 2, z * 2); } }
  if (n === 'star') { c.fillStyle = '#fffbe6'; for (const [a, b, r, p, v] of STAR) { const q = Math.max(0, Math.sin(t * v + p)); if (q < .05) continue; const z = r * q; c.globalAlpha = q; c.beginPath(); for (let k = 0; k < 8; k++) { const e = k % 2 ? z * .22 : z, f = k * Math.PI / 4; c.lineTo(a + Math.cos(f) * e, b + Math.sin(f) * e); } c.fill(); } }
  c.restore();
}
/* 手前でゆれる草花と、上の枝 */
const FRONT = { hana: 'fg_grass', ki: 'fg_grass', oka: 'fg_grass' };
function drawFront(n, al) {
  const t = cam.t, i = IMG[FRONT[n]]; if (al <= .01) return; g.save(); g.globalAlpha = al;
  if (i && i.naturalWidth) { const w = W * .43, h = Math.min(w * .656, H * .15), N = 16; for (const m of [0, 1]) for (let r = 0; r < N; r++) { const q = 1 - r / N, d = calm ? 0 : (Math.sin(t * 1.15 + m * 1.7 - q * .7) * .013 + Math.sin(t * 2.3 + m) * .004) * W * q ** 1.6 + cam.k * W * .02 * q, x = W * .05 * cam.x + d; g.save(); if (m) { g.translate(W, 0); g.scale(-1, 1); } g.drawImage(i, 0, 420 * r / N, 640, 420 / N, -W * .07 + (m ? -x : x), H - h + h * r / N, w, h / N + .7); g.restore(); } }
  const b = IMG.fg_branch; if (n === 'lane' && b && b.naturalWidth) { const w = W * .56; g.translate(W * 1.05 + W * .03 * cam.x, -H * .015); g.rotate(calm ? 0 : Math.sin(t * .8) * .018 + Math.sin(t * 1.9) * .006); g.drawImage(b, -w, 0, w, w * 560 / 608); }
  g.restore();
}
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

/* 動画の猫：絵、透け具合、部位の3段が入った動画を、重ねられる絵に直す */
const CLIP = {}, CLIPOF = {"calm": "tatsu", "shita": "tatsu", "kubi": "tatsu", "niko": "tatsu", "warau": "tatsu", "scalm": "suwaru", "miru": "suwaru", "ue": "suwaru", "te": "suwaru", "fcalm": "fuse", "nemui": "fuse", "neru": "neru", "yoko": "yoko", "mae": "mae"}, BASE = {"tatsu": "calm", "suwaru": "scalm", "fuse": "fcalm", "neru": "neru", "yoko": "yoko", "mae": "mae"};
const glc = mk(640, 640), gl = glc.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true });
let U, maskTex, srcTex;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  // 動画は上から「絵・透け・部位」の3段。静止画は絵と部位が別の画像。部位：赤=目 緑=リボン 赤+青=耳
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 u;uniform sampler2D t,m;uniform bool still,dyed,own;uniform float stripe,pale,eyeOn,ribOn;uniform vec3 r0,r1,r2,r3,eyeC,ribC;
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
  gl_FragColor=vec4(c*s.a,s.a);}`));
  gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const l = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const tx = u => { const t = gl.createTexture(); gl.activeTexture(u); gl.bindTexture(gl.TEXTURE_2D, t); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return t; };
  maskTex = tx(gl.TEXTURE1); srcTex = tx(gl.TEXTURE0); U = {}; for (const n of ['t', 'm', 'still', 'dyed', 'own', 'stripe', 'pale', 'eyeOn', 'ribOn', 'r0', 'r1', 'r2', 'r3', 'eyeC', 'ribC']) U[n] = gl.getUniformLocation(P, n); gl.uniform1i(U.t, 0); gl.uniform1i(U.m, 1);
}
/* 毛色の塗り替え。look＝[毛, しま, 欠番, 目, リボン] の番号 */
let look = [0, 0, 0, 0, 0]; const DYED = {}, plain = k => k.every(v => !v), rgb = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
function paintCat(img, msk, k) {
  gl.uniform1i(U.still, msk ? 1 : 0); gl.uniform1i(U.dyed, plain(k) ? 0 : 1); const c = LOOK[0].of[k[0]][2], e = LOOK[3].of[k[3]][2], r = LOOK[4].of[k[4]][2];
  gl.uniform1i(U.own, c ? 0 : 1); if (c) c.forEach((h, i) => gl.uniform3fv(U['r' + i], rgb(h))); gl.uniform1f(U.stripe, [1, .5, .08][k[1]]); gl.uniform1f(U.pale, [0, 0, 1, .4, .3, .8, 0][k[0]]); gl.uniform1f(U.eyeOn, e ? 1 : 0); if (e) gl.uniform3fv(U.eyeC, rgb(e)); gl.uniform1f(U.ribOn, r ? 1 : 0); if (r) gl.uniform3fv(U.ribC, rgb(r));
  if (msk) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, msk); }
  gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.viewport(0, 0, 640, 640); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return glc;
}
const ok = n => IMG[n] && IMG[n].naturalWidth;
// 静止画は一度だけ塗って、とっておく
function stillCat(n, k = look) { if (!gl || plain(k) || !ok(n) || !ok(n + '_m')) return IMG[n]; const id = n + k.join(''); if (!DYED[id]) { try { paintCat(IMG[n], IMG[n + '_m'], k); } catch { return IMG[n]; } const c = DYED[id] = mk(640, 640); c.getContext('2d').drawImage(glc, 0, 0); } return DYED[id]; }
function setLook(k) { for (const i in DYED) delete DYED[i]; look = k; }
const loadClip = async n => { if (!gl || CLIP[n]) return; const v = CLIP[n] = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; try { const r = await fetch('assets/' + n + '.mp4'); if (!r.ok) throw 0; v.src = URL.createObjectURL(await r.blob()); v.load(); } catch { delete CLIP[n]; } };
// 動画が使えない時は null を返し、静止画のまま進む
function clipFrame() { const v = cat.clip; if (v && v.seeking && cat.keep) return cat.keep; if (!v || v.readyState < 2 || v.seeking || v.currentTime < .02) return null; try { return paintCat(v, null, look); } catch { return null; } }

/* 猫 */
const cat = { pose: 'suwaru', x: .5, y: .86, s: 1, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, t: 0, show: 1, flip: 1, hop: 0, hv: 0, shadow: 1, mix: 1, mt: .2, al: 1, walk: '', wt: 0, low: 1, sw: 0 };
const mc_ = mk(600, 600), mc = mc_.getContext('2d'), old = { c: mk(600, 600), p: null, u: 1, f: 1 }, GRAV = 4.4;
// すわった姿勢どうしは、はねずに溶けるようにつなぐ

const off = mk(600, 600), oc = off.getContext('2d');
const unit = () => Math.min(W * 1.02, H * .52);
function pose(n, o = {}) {
  cat.next = CLIPOF[o.clip] || n; cat.nextClip = CLIP[o.clip]; cat.boxNext = cat.nextClip ? o.clip : ''; cat.o = o; cat.walk = '';
  const melt = !o.to && !o.air && (o.hop ?? .25) < .3 && cat.pose === cat.next && (o.flip || cat.flip) === cat.flip;
  cat.melt = melt; cat.nt = melt ? 0 : .15; if (!melt) cat.low = .84;
}
// 跳んでいる時間（秒）
const airOf = o => o.air || 2 * Math.sqrt(2 * Math.max(.012, Math.min(.052, (o.hop ?? .25) * .15)) / GRAV);
function swap() {
  const o = cat.o; if (old.last) { const x = old.c.getContext('2d'); x.clearRect(0, 0, 600, 600); x.drawImage(off, 0, 0); Object.assign(old, { p: old.last.p, u: old.last.u, f: cat.flip }); cat.mix = 0; cat.mt = cat.melt ? .26 : .045; }
  cat.pose = cat.next; cat.next = null; cat.box = cat.boxNext; if (cat.clip && cat.clip !== cat.nextClip) cat.clip.pause(); cat.clip = cat.nextClip; cat.nextClip = null; cat.low = 1; if (o.flip) cat.flip = o.flip; if (o.side) env.side = o.side;
  if (cat.clip) { cat.clip.currentTime = 0; cat.clip.playbackRate = 1; cat.clip.play().catch(() => { cat.clip = null; }); }
  if (cat.melt) { cat.sv -= .25; return; }
  const T = airOf(o); cat.hv = -GRAV * T / 2; cat.sv = 2.2; cat.bv += (o.bend ?? rnd(-1, 1) * 1.4); env.v = -Math.min(170, T * 420); if (o.to) move(o.to, T * 1000, cat, t => t);
}
const tweens = new Set();
function move(o, ms, who = cat, ease = t => t * t * (3 - 2 * t)) { return new Promise(done => { const from = {}; for (const k in o) from[k] = who[k]; tweens.add({ who, o, from, t: 0, ms, ease, done }); }); }
function stepCat(dt) {
  const s = dt / 1000; cat.t += s;
  cat.mix = Math.min(1, cat.mix + s / cat.mt); if (cat.next) { cat.nt -= s; if (cat.nt <= 0) swap(); }
  if (cat.walk) { cat.wt += s; const k = Math.floor(cat.wt / .22); if (k !== cat.step) { cat.step = k; Snd.step(cat.s * .8); } }
  // 動画が終わったら、止まらずに次のしぐさへ
  if (cat.clip && cat.clip.ended && !cat.next) { const n = BASE[cat.pose]; if (cat.clip === CLIP.nemui) { cat.stop = 1; } else if (CLIP[n] === cat.clip) { cat.clip.currentTime = 0; cat.clip.play().catch(() => {}); } else if (CLIP[n]) pose(cat.pose, { clip: n, hop: .05 }); }
  cat.sv += ((cat.low - cat.sq) * 340 - cat.sv * 17) * s; cat.sq += cat.sv * s; cat.bv += ((cat.aim - cat.b) * 80 - cat.bv * 6) * s; cat.b += cat.bv * s;
  if (cat.hv || cat.hop < 0) { cat.hv += GRAV * s; cat.hop += cat.hv * s; if (cat.hop >= 0) { cat.sv -= Math.min(4.2, cat.hv * 5); cat.hop = 0; cat.hv = 0; } }
  for (const w of tweens) { w.t += dt; const p = Math.min(1, w.t / w.ms), e = w.ease(p); for (const k in w.o) w.who[k] = w.from[k] + (w.o[k] - w.from[k]) * e; if (p >= 1) { tweens.delete(w); w.done(); } }
}
function catBox() {
  // 耳、前足、尻尾まで、必ず画面の内側に入れる
  const p = POSE[cat.pose]; let b = BOX[cat.box] || p; if (cat.flip < 0) { const z = p[0] + p[2]; b = [z - b[2], b[1], z - b[0], b[3]]; } const m = W * .035, c = (p[0] + p[2]) / 2, u = Math.min(unit() * cat.s * p[4] / 760, (W - m * 2) / (b[2] - b[0]), (cat.y * H - (cat.top || H * .06)) / (p[3] - b[1]));
  const fx = Math.min(W - m - (b[2] - c) * u, Math.max(m + (c - b[0]) * u, cat.x * W)), fy = Math.max((cat.top || H * .02) + (p[3] - b[1]) * u, (cat.y + cat.hop) * H);
  return { u, p, fx, fy, edge: [fx - (c - b[0]) * u, fy - (p[3] - b[1]) * u, fx + (b[2] - c) * u, fy + (b[3] - p[3]) * u] };
}
// 絵の中の位置（0〜760）を画面の位置へ
function spot(px, py) { const { u, p, fx, fy } = catBox(); return [fx + (px - (p[0] + p[2]) / 2) * u * cat.flip, fy + (py - p[3]) * u]; }
function hitCat(x, y) { const { u, p, fx, fy } = catBox(), w = (p[2] - p[0]) * u / 2 + 14; return Math.abs(x - fx) < w && y < fy + 20 && y > fy - (p[3] - p[1]) * u - 14; }
function drawCat() {
  const still = IMG[cat.pose]; if (!cat.show || cat.al <= .01 || !still || !still.naturalWidth) return; const mv = clipFrame(), i = mv || stillCat(cat.pose), iq = (i.naturalWidth || i.width) / 760; const { u, p, fx, fy } = catBox(), foot = p[3], N = 100, rh = 760 / N;
  if (cat.shadow && scene !== 'none') { const k = 1 / (1 - cat.hop * 9), w = (cat.sw += ((p[2] - p[0]) * u * .46 - cat.sw) * (cat.sw ? .22 : 1)) * k; g.save(); g.translate(fx, cat.y * H - 2); g.scale(1, .13); const r = g.createRadialGradient(0, 0, w * .2, 0, 0, w); r.addColorStop(0, 'rgba(50,38,34,' + .38 * k * cat.shadow * cat.al + ')'); r.addColorStop(1, 'rgba(50,38,34,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, w, 0, 7); g.fill(); g.restore(); }
  oc.clearRect(0, 0, 600, 600); const br = Math.sin(cat.t * 2.1) * .009, sway = calm ? 0 : Math.sin(cat.t * .9) * .05, q = 600 / 760;
  // 横に細く切ってずらし、呼吸と体のしなりを付ける
  for (let r = 0; r < N; r++) { const y = r * rh, h = Math.max(0, (foot - y) / 620), dx = (cat.b + sway) * h * h * 46, w = 1 + br * Math.exp(-((h - .35) ** 2) * 14), c = (p[0] + p[2]) / 2; oc.drawImage(i, 0, y * iq, 760 * iq, rh * iq, (c - c * w + dx) * q, r * 6, 760 * w * q, 6); }
  let pic = off; old.last = { p, u };
  // 前の姿とかさねて、なめらかに入れかえる
  if (cat.mix < 1 && old.p) { const t = cat.mix * cat.mix * (3 - 2 * cat.mix), a = old.p, z = old.u / u, q = 600 / 760, m = old.f * cat.flip; mc.setTransform(1, 0, 0, 1, 0, 0); mc.clearRect(0, 0, 600, 600); mc.globalCompositeOperation = 'source-over'; mc.globalAlpha = t; mc.drawImage(off, 0, 0); mc.globalCompositeOperation = 'lighter'; mc.globalAlpha = 1 - t; mc.translate((p[0] + p[2]) / 2 * q, foot * q); mc.scale(z * m, z); mc.drawImage(old.c, -(a[0] + a[2]) / 2 * q, -a[3] * q); pic = mc_; }
  const fast = cat.hop < 0 ? Math.min(.09, Math.abs(cat.hv) * .11) : 0;
  g.save(); g.globalAlpha = cat.al; g.translate(fx, fy); g.rotate(cat.rot); g.scale(cat.flip * (1 + (1 - cat.sq) * .7 - fast * .6), cat.sq + fast); g.drawImage(pic, -(p[0] + p[2]) / 2 * u, -foot * u, 760 * u, 760 * u); g.restore();
}

/* 舞うもの */
const bits = [], KIND = { petal: ['#f9b8cc', '#fbd3df', '#f4a0ba'], maple: ['#d9481f', '#f39a2b', '#ec6a1f', '#f7bf45'], snow: ['#ffffff', '#eef4ff'], light: ['#fff4b8', '#ffe07a', '#ffffff'], flower: ['#f9b8cc', '#ffffff', '#ffc928', '#f0643c', '#8fb8ee', '#c9a4e6'], heart: ['#ee6f86', '#f59aab'], awa: ['#ffe38a', '#fff1b8', '#ffd0a8', '#ffe9c9'] };
let fall = null, fallT = 0;
function bit(k, x, y, vx, vy, r, life) { if (bits.length < 260) bits.push({ k, x, y, vx, vy, r, a: rnd(0, 6), va: rnd(-2, 2), l: life, L: life, c: KIND[k][Math.random() * KIND[k].length | 0], p: rnd(0, 6) }); }
function burst(k, x, y, n, v = 1) { if (calm) n = n / 3 | 0; for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), s = rnd(60, 330) * v; bit(k, x, y, Math.cos(a) * s, Math.sin(a) * s - 90 * v, rnd(6, 13) * W / 390, rnd(1.3, 2.6)); } }
function stepBits(dt) { const s = dt / 1000; if (fall) { fallT -= s; if (fallT < 0) { fallT = (calm ? .5 : fall === 'awa' ? .2 : .09); const up = fall === 'light' || fall === 'awa'; bit(fall, rnd(-20, W + 40), up ? H * rnd(.6, 1) : -20, up ? 0 : rnd(-30, 5), up ? rnd(-50, -20) : rnd(45, 110), rnd(5, 11) * W / 390 * (fall === 'light' ? .5 : 1), up ? 5 : 16); } }
  for (let i = bits.length; i--;) { const b = bits[i]; b.l -= s; b.a += b.va * s; b.p += s * 2; if (b.L < 4) { b.vx *= 1 - 1.6 * s; b.vy = b.vy * (1 - 1.6 * s) + 130 * s * (b.k === 'light' || b.k === 'heart' || b.k === 'awa' ? -.3 : 1); } b.x += (b.vx + Math.sin(b.p) * 22) * s; b.y += b.vy * s; if (b.l < 0 || b.y > H + 30) bits.splice(i, 1); } }
let floor = 9e9;
function drawBits(back) { for (const b of bits) { if (b.y > floor || (b.L > 4 || b.k === 'flower' || b.k === 'maple') !== back) continue; const r = b.r; g.save(); g.globalAlpha = Math.min(1, b.l * 1.5, (b.L - b.l) * 5); g.translate(b.x, b.y); g.rotate(b.k === 'heart' ? Math.sin(b.p) * .3 : b.a); g.fillStyle = b.c; g.beginPath();
  if (b.k === 'snow' || b.k === 'light') { g.arc(0, 0, r * .5, 0, 7); g.fill(); if (b.k === 'light') { g.globalAlpha *= .25; g.beginPath(); g.arc(0, 0, r * 1.5, 0, 7); g.fill(); } }
  else if (b.k === 'awa') { g.rotate(-b.a + Math.sin(b.p) * .25); g.globalAlpha *= .92; g.arc(0, 0, r * 1.35, 0, 7); g.fill(); g.strokeStyle = '#d58a2c'; g.lineWidth = r * .16; g.lineCap = 'round'; g.beginPath(); g.arc(-r * .48, -r * .15, r * .26, 3.5, 5.9); g.moveTo(r * .72, -r * .22); g.arc(r * .48, -r * .15, r * .26, 5.9, 3.5, true); g.stroke(); g.beginPath(); g.arc(0, r * .12, r * .55, .35, 2.8); g.stroke(); }
  else if (b.k === 'petal') { g.scale(1, .6 + .4 * Math.sin(b.p)); g.moveTo(0, r); g.bezierCurveTo(-r, r * .3, -r * .7, -r, 0, -r * .7); g.bezierCurveTo(r * .7, -r, r, r * .3, 0, r); g.fill(); }
  else if (b.k === 'maple') { g.scale(1, .55 + .45 * Math.sin(b.p)); for (let i = -2; i < 3; i++) { const a = i * .8, l = r * 1.6 * (1 - .12 * Math.abs(i)); g.moveTo(0, 0); g.lineTo(Math.sin(a - .3) * l * .5, -Math.cos(a - .3) * l * .5); g.lineTo(Math.sin(a) * l, -Math.cos(a) * l); g.lineTo(Math.sin(a + .3) * l * .5, -Math.cos(a + .3) * l * .5); } g.fill(); }
  else if (b.k === 'heart') { g.moveTo(0, r); g.bezierCurveTo(-r * 1.6, -r * .2, -r * .7, -r * 1.3, 0, -r * .4); g.bezierCurveTo(r * .7, -r * 1.3, r * 1.6, -r * .2, 0, r); g.fill(); }
  else { for (let i = 0; i < 5; i++) { const a = i * 1.257; g.moveTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); g.arc(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .45, 0, 7); } g.fill(); g.fillStyle = '#f0b429'; g.beginPath(); g.arc(0, 0, r * .28, 0, 7); g.fill(); }
  g.restore(); } }

/* 流れ星 */
const mets = []; let metT = 0, metOn = false;
function drawMeteor(dt) { const s = dt / 1000; if (metOn && (metT -= s) < 0 && !calm) { metT = rnd(.35, .8); mets.push({ x: rnd(.35, 1.05) * W, y: rnd(.03, .3) * H, t: 0, v: rnd(.8, 1.2) }); } for (let i = mets.length; i--;) { const m = mets[i]; m.t += s; if (m.t > .9) { mets.splice(i, 1); continue; } const q = m.t * W * .75 * m.v, x = m.x - q, y = m.y + q * .5, l = W * .2 * Math.min(1, m.t * 4), a = Math.sin(m.t / .9 * 3.14), G = g.createLinearGradient(x, y, x + l, y - l * .5); G.addColorStop(0, 'rgba(255,253,230,' + a + ')'); G.addColorStop(1, 'rgba(255,253,230,0)'); g.strokeStyle = G; g.lineWidth = W * .007; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y - l * .5); g.stroke(); } }

/* 木箱と、落とし物のびん */
const hako = { k: 0, x: .735, lid: 1, shake: 0 }, bin = [1, 2, 3].map(n => ({ n, h: 0, x: 0, s: 1, g: 0 }));
const boxW = () => Math.min(W * .4, H * .235), boxAt = () => [Math.min(W * hako.x, W - W * .035 - boxW() * .52), H * .895];
const pic = n => { const i = IMG[n]; return i && i.naturalWidth ? i : null; };
// びんの見える高さ。箱の中にいる時は0
const binTop = () => { const [, y] = boxAt(), w = boxW(); return Math.min(...bin.map(b => y - w * .5 - b.h * w * .5 * 1.445 * b.s)); };
function drawHako() {
  if (hako.k <= 0) return; const [x, y] = boxAt(), w = boxW(), h = w * .5625, B = pic('hako_b'), F = pic('hako_f'), L = pic('futa'), t = cam.t; hako.shake *= .955; if (!F || !B) return;
  g.save(); g.globalAlpha = Math.min(1, hako.k); g.translate(x, y); g.rotate(Math.sin(t * 34) * hako.shake * .035); const z = .8 + .2 * hako.k; g.scale(z, z);
  g.fillStyle = 'rgba(50,38,34,.3)'; g.beginPath(); g.ellipse(0, -h * .04, w * .53, w * .05, 0, 0, 7); g.fill();
  g.drawImage(B, -w * .47, -h - w * .05, w * .94, w * .2);
  for (const b of bin) { if (b.h <= .01) continue; const i = pic('bin' + b.n), bw = w * .5 * b.s, bh = bw * 1.445, by = -h * .82 - b.h * (bh + h * .15) + Math.sin(t * 1.6 + b.n * 2) * w * .012 * b.h; if (!i) continue;
    if (b.g > .01) { const G = g.createRadialGradient(b.x * w, by + bh * .6, 0, b.x * w, by + bh * .6, bw * 1.15), c = ['255,214,90', '150,170,240', '255,176,130'][b.n - 1]; G.addColorStop(0, 'rgba(' + c + ',' + .75 * b.g + ')'); G.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = G; g.fillRect(b.x * w - bw * 1.2, by - bh * .3, bw * 2.4, Math.min(bh * 1.7, -h * .3 - by + bh * .3)); }
    g.save(); g.beginPath(); g.rect(-w, -H, w * 2, H - h * .6); g.clip(); g.translate(b.x * w, by + bh / 2); g.rotate(Math.sin(t * 1.3 + b.n) * .035 * b.h); g.drawImage(i, -bw / 2, -bh / 2, bw, bh); g.restore(); }
  g.drawImage(F, -w / 2, -h, w, h);
  if (hako.lid > .01 && L) { const q = 1 - hako.lid; g.save(); g.globalAlpha *= Math.min(1, hako.lid * 2.5); g.translate(w * .1 * q, -h - w * .015 - Math.sin(q * 2.2) * w * .5); g.rotate(q * .7); g.drawImage(L, -w * .52, -w * .1, w * 1.04, w * .146); g.restore(); }
  g.restore();
}
const FONT = '"Klee One","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif';
function round(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
/* 猫が運ぶ手紙。猫のとなりを、はねながら付いてくる */
const env = { k: 0, side: 1, x: null, h: 0, v: 0, a: 0 };
function drawEnv(dt) {
  if (env.k <= 0) return; const s = dt / 1000, e = catBox().edge, w = W * .17 * Math.max(.45, Math.min(1, cat.s / .72)), h = w * .66, want = Math.max(w * .62 + W * .022, Math.min(W - w * .62 - W * .022, env.side > 0 ? e[2] + w * .42 : e[0] - w * .42)); if (env.x === null) env.x = want; const vx = (want - env.x) * Math.min(1, s * 7); env.x = Math.max(w * .62 + W * .022, Math.min(W - w * .62 - W * .022, env.x + vx)); env.w = w;
  env.v += 420 * s; env.h = Math.min(0, env.h + env.v * s * W / 390); if (env.h === 0) env.v = env.v > 60 ? -env.v * .35 : 0; env.a += ((env.side * .09 + env.h / W * .8) - env.a) * Math.min(1, s * 9);
  const y = cat.y * H + H * .012; g.save(); g.globalAlpha = Math.min(1, env.k) * cat.al; g.fillStyle = 'rgba(50,38,34,.25)'; g.beginPath(); g.ellipse(env.x, y, w * .5, w * .07, 0, 0, 7); g.fill(); g.translate(env.x, y - h * .52 + env.h); g.rotate(env.a); const z = .5 + .5 * Math.min(1, env.k); g.scale(z, z); envelope(w, h); g.restore();
}
function envelope(w, h) {
  g.lineJoin = 'round'; g.lineWidth = Math.max(1.2, w * .02); g.strokeStyle = '#b99c78'; g.fillStyle = '#fff9ea'; round(g, -w / 2, -h / 2, w, h, w * .05); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-w / 2, h / 2); g.lineTo(-w * .08, 0); g.moveTo(w / 2, h / 2); g.lineTo(w * .08, 0); g.stroke();
  g.fillStyle = '#fdf0d4'; g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(0, h * .14); g.lineTo(w / 2, -h / 2); g.closePath(); g.fill(); g.stroke(); g.save(); g.translate(0, h * .08); heart(g, w * .1); g.fillStyle = '#e0566b'; g.fill(); g.restore();
}
function heart(c, r) { c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 1.6, -r * .2, -r * .7, -r * 1.3, 0, -r * .4); c.bezierCurveTo(r * .7, -r * 1.3, r * 1.6, -r * .2, 0, r); }

/* あずかり証。ひらくと、とどけてくれた人の名前が書かれる */
const map = { k: 0, open: 0, p: 0, glow: 0, al: 1, to: '', from: '' }, mapSize = () => Math.min(W * .86, H * .41);
const tagAt = () => { const [x, y] = boxAt(), w = boxW(); return [x - w * .37, y - w * .2]; };
function fitText(t, x, y, f, max, al = 'left') { g.textAlign = al; let z = f; do g.font = '600 ' + z + 'px ' + FONT; while (g.measureText(t).width > max && (z -= .5) > 7); g.fillText(t, x, y); return Math.min(max, g.measureText(t).width); }
function drawMap() {
  if (map.k <= 0) return; const M = mapSize(), q = Math.max(0, map.k - 1), a = tagAt(), sc = .2 + .8 * q, cx = a[0] + (W / 2 - a[0]) * q, cy = a[1] + (H * .5 - a[1]) * q, i = pic('fuda'); if (!i) return;
  g.save(); g.globalAlpha = Math.min(1, map.k) * map.al; g.translate(cx, cy); g.rotate((1 - q) * (.12 + Math.sin(cam.t * 2) * .05) - .012 * q); g.scale(sc, sc); g.shadowColor = 'rgba(60,40,20,.4)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.drawImage(i, -M / 2, -M / 2, M, M); g.shadowColor = 'transparent'; g.textBaseline = 'middle';
  g.fillStyle = '#5a3c28'; fitText('あずかり証', 0, -M * .335, M * .098, M * .7, 'center'); g.strokeStyle = '#c9a676'; g.lineWidth = 1.5; const L = -M * .375, X = -M * .085, E = M * .375;
  const row = (y, t) => { g.fillStyle = '#8a6242'; fitText(t, L, y, M * .046, M * .28); g.beginPath(); g.moveTo(X, y + M * .048); g.lineTo(E, y + M * .048); g.stroke(); };
  if (q > .05) { g.globalAlpha *= Math.min(1, map.open * 1.5); [1, 2, 3].forEach(n => { const b = pic('bin' + n), z = M * .105; if (b) g.drawImage(b, X + (n - 1) * M * .16 - M * .005, -M * .235, z, z * 1.445); }); row(-M * .13, '落とし物'); row(M * .035, '落とした人'); g.fillStyle = '#4a3527'; fitText(map.to || 'あなた', X + M * .015, M * .032, M * .066, E - X - M * .02);
    row(M * .185, 'とどけた人'); if (map.p < .02) { g.fillStyle = '#b9a083'; fitText('？？？', X + M * .015, M * .182, M * .066, E - X); } else { g.save(); g.beginPath(); g.rect(X - 2, M * .09, (E - X + 4) * map.p, M * .15); g.clip(); g.fillStyle = '#c23b50'; fitText(map.from || 'この手紙を くれた人', X + M * .015, M * .182, M * .074, E - X - M * .02); g.restore(); }
    g.fillStyle = '#8a6242'; g.globalAlpha *= Math.min(1, map.open * 1.2); fitText('ねこの落とし物屋', L, M * .345, M * .046, M * .46);
    if (map.glow > 0) { const z = 1 + (1 - map.glow) * 1.2, R = M * .05; g.save(); g.globalAlpha *= Math.min(1, map.glow * 1.4) * .9; g.translate(M * .265, M * .318); g.rotate(-.2); g.scale(z, z); g.strokeStyle = g.fillStyle = '#d0384e'; g.lineWidth = M * .009; g.beginPath(); g.arc(0, 0, M * .083, 0, 7); g.stroke(); g.beginPath(); g.ellipse(0, R * .42, R * .72, R * .58, 0, 0, 7); g.fill(); for (const [u, v] of [[-.86, -.28], [-.32, -.78], [.32, -.78], [.86, -.28]]) { g.beginPath(); g.ellipse(u * R, v * R, R * .25, R * .33, u * .4, 0, 7); g.fill(); } g.restore(); } }
  g.restore();
}

/* さわる所のしるし */
let ring = null, ringT = 0;
function drawRing(dt) { if (!ring) return; ringT += dt / 1000; const [x, y] = ring(); g.lineCap = 'round'; for (let k = 0; k < 2; k++) { const p = (ringT * .7 + k * .5) % 1; g.strokeStyle = 'rgba(79,120,184,' + (1 - p) * .9 + ')'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, W * (.05 + p * .09), k, k + 5.8); g.stroke(); } }

let last = 0, front = 1, nb = null;
function frame(now) {
  const dt = Math.min(50, now - last || 16); last = now; if (!calm) zoom = Math.min(.07, zoom + dt * .000014); if (coming && !calm) coming.z = Math.min(.07, (coming.z || 0) + dt * .000014);
  cam.t += dt / 1000; cam.k *= Math.exp(-dt / 620); cam.x = calm ? 0 : Math.sin(cam.t * .42) * .4 + cam.k;
  stepPaint(dt); stepCat(dt); stepBits(dt);
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); bc.setTransform(D, 0, 0, D, 0, 0); drawBg(bc, scene, zoom);
  if (coming) { const t = tmp.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, tmp.width, tmp.height); t.drawImage(mask, 0, 0, tmp.width, tmp.height); const e = (coming.t - coming.ms) / 450; if (e > 0) { t.fillStyle = 'rgba(0,0,0,' + Math.min(1, e) + ')'; t.fillRect(0, 0, tmp.width, tmp.height); } if (!nb || nb.width !== tmp.width || nb.height !== tmp.height) nb = mk(tmp.width, tmp.height); const u = nb.getContext('2d'); u.setTransform(D, 0, 0, D, 0, 0); drawBg(u, coming.n, coming.z || 0); t.globalCompositeOperation = 'source-in'; t.drawImage(nb, 0, 0); bc.drawImage(tmp, 0, 0, W, H); }
  drawMeteor(dt); drawBits(true); g.save(); g.translate(ground(), 0); drawHako(); if (map.k <= 1) drawMap(); drawCat(); drawEnv(dt); g.restore(); { const e = coming ? Math.min(1, coming.t / coming.ms) : 0; drawFront(scene, (1 - e) * front); if (coming) drawFront(coming.n, e * front); } if (map.k > 1) drawMap(); drawBits(false); drawRing(dt); requestAnimationFrame(frame);
}
