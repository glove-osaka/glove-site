// 絵：景色、色鉛筆の塗り広げ、猫、舞うもの
const POSE = {"tatsu": [48, 86, 590, 676, 1], "suwaru": [157, 66, 597, 671, 0.9], "fuse": [48, 164, 582, 672, 0.92], "neru": [68, 281, 688, 672, 0.95], "ushiro": [157, 66, 597, 671, 0.9], "tegami": [62, 158, 714, 664, 1.13]};
// 動画の中で猫が動く範囲。画面からはみ出さない大きさを決めるのに使う
const BOX = {"calm": [45, 83, 590, 676], "kubi": [45, 70, 590, 676], "niko": [45, 83, 590, 677], "warau": [44, 78, 590, 676], "scalm": [154, 59, 597, 671], "miru": [154, 66, 597, 671], "ue": [156, 64, 597, 671], "te": [154, 61, 656, 671], "fcalm": [46, 162, 582, 672], "nemui": [46, 162, 582, 672], "neru": [68, 276, 688, 672], "sback": [157, 45, 597, 678], "furi": [148, 59, 650, 729], "modoru": [148, 59, 650, 729], "tegami": [46, 154, 720, 666]};
const $ = i => document.getElementById(i), stage = $('stage'), cv = $('cv'), g = cv.getContext('2d'), bv = $('bv'), bc = bv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = (a, b) => a + Math.random() * (b - a), IMG = {};
const load = n => IMG[n] ? IMG[n].p : (IMG[n] = new Image(), IMG[n].p = new Promise(r => { IMG[n].onload = IMG[n].onerror = r; IMG[n].src = 'assets/' + n + '.webp'; }), IMG[n].p);
let W, H, D;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let mask, tmp;
function size() { W = stage.clientWidth; H = stage.clientHeight; D = Math.min(2, devicePixelRatio || 1); stage.style.setProperty('--u', Math.min(W, H * .56, 460) / 100 + 'px'); cv.width = bv.width = W * D; cv.height = bv.height = H * D; tmp = mk(cv.width, cv.height); const old = mask; mask = mk(Math.ceil(W / 2), Math.ceil(H / 2)); if (old && old.width) mask.getContext('2d').drawImage(old, 0, 0, mask.width, mask.height); }
addEventListener('resize', size); size();

/* 景色 */
let scene = 'yoru', coming = null, zoom = 0;
// 目線の動き。遠くは少し、手前の地面は大きくずらして、奥行きを出す
const cam = { x: 0, k: 0, t: 0 }, HOR = .70;
const shift = y => W * (.003 + .021 * Math.max(0, (y - HOR) / (1 - HOR))) * cam.x;
const ground = () => shift(.86);
const bgRect = z => { const s = Math.max(W / 1080, H / 2160) * (1.065 + z), w = 1080 * s, h = 2160 * s; return [s, (W - w) / 2, (H - h) * .66, w, h]; };
function drawBg(c, n, z) {
  const i = IMG['bg_' + n]; if (!i || !i.naturalWidth) { c.fillStyle = '#fbf7ee'; c.fillRect(0, 0, W, H); return; }
  const [s, x, y, w, h] = bgRect(z), hy = HOR * 2160, N = 26, dh = (2160 - hy) / N;
  if (n === 'mado') { c.drawImage(i, x + shift(0), y, w, h); const o = IMG.bg_mado2; if (map.open > 0 && o && o.naturalWidth) { c.save(); c.globalAlpha = map.open; c.drawImage(o, x + shift(0), y, w, h); c.restore(); } alive(c, n, s, x + shift(0), y); return; }
  c.drawImage(i, 0, 0, 1080, hy + 1, x + shift(0), y, w, (hy + 1) * s);
  for (let k = 0; k < N; k++) { const a = hy + dh * k; c.drawImage(i, 0, a, 1080, dh, x + shift((a + dh / 2) / 2160), y + a * s, w, dh * s + .8); }
  alive(c, n, s, x + shift(0), y);
}
/* 景色の中で動くもの：雲、煙、水のきらめき、鳥、光、星 */
const HAZE = [0, 1, 2].map(k => { const c = mk(300, 130), x = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = rnd(50, 250), r = rnd(16, 44) * (1 - Math.abs(a - 150) / 190), b = rnd(62, 84) - r * .3; const G = x.createRadialGradient(a, b, 0, a, b, r); G.addColorStop(0, 'rgba(255,255,255,.55)'); G.addColorStop(.6, 'rgba(255,255,255,.28)'); G.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = G; x.fillRect(a - r, b - r, r * 2, r * 2); } return c; });
const GLINT = Array.from({ length: 46 }, () => { const v = Math.random(), y = 1492 + v * 240, l = v < .5 ? 880 - v * 680 : 540 - (v - .5) * 80; return [rnd(l, 1070 - v * 60), y, rnd(14, 24) * (1 + v), rnd(0, 6.3), rnd(1.4, 3.2)]; });
const STAR = Array.from({ length: 26 }, () => [rnd(30, 1050), rnd(60, 1000), rnd(7, 17), rnd(0, 6.3), rnd(.8, 2)]);
const SKY = { asa: .6 }, SMOKE = {};
function alive(c, n, s, x, y) {
  const t = cam.t; c.save(); c.translate(x, y); c.scale(s, s);
  if (SKY[n]) for (let k = 0; k < 3; k++) { const v = 10 + k * 7, w = 460 + k * 120, px = ((k * 610 + 300 + t * v) % 1800) - w, py = [560, 300, 860][k]; c.globalAlpha = SKY[n] * .75; c.drawImage(HAZE[k % 3], px, py, w, w * .42); }
  if (SMOKE[n]) SMOKE[n].forEach(([a, b], j) => { for (let k = 0; k < 7; k++) { const p = (t * .13 + k / 7 + j * .4) % 1, r = 12 + p * 46; c.globalAlpha = .5 * Math.sin(p * Math.PI); c.drawImage(HAZE[(k + j) % 3], a + Math.sin(p * 4 + k) * 12 + p * 70 - r * 1.6, b - p * 210 - r, r * 3.2, r * 2); } });
  if (n === 'river') { c.strokeStyle = '#fffdf0'; c.lineCap = 'round'; for (const [a, b, l, p, v] of GLINT) { const q = Math.sin(t * v + p); if (q < .1) continue; c.globalAlpha = q * .8; c.lineWidth = 3.4; const e = a + Math.sin(t * .6 + p) * 9; c.beginPath(); c.moveTo(e - l * q, b); c.lineTo(e + l * q, b); c.stroke(); } }
  if (n === 'asa') { c.strokeStyle = '#5b4a44'; c.lineWidth = 4; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const q = ((t * .055 + .25) % 1), a = 1200 - q * 1450 + k * 62, b = 900 + k * 34 - Math.sin(q * 5 + k) * 60, f = Math.sin(t * 7 + k * 1.9) * 11, z = 19 - k * 2; c.globalAlpha = .6; c.beginPath(); c.moveTo(a - z, b - f); c.quadraticCurveTo(a - z * .45, b - 7 - f * .3, a, b); c.quadraticCurveTo(a + z * .45, b - 7 - f * .3, a + z, b - f); c.stroke(); } }
  if (n === 'asa') { c.globalCompositeOperation = 'screen'; for (let k = 0; k < 5; k++) { const a = 300 + k * 125, q = .5 + .5 * Math.sin(t * (.5 + k * .13) + k * 2), d = (k - 2) * 90 + Math.sin(t * .2 + k) * 20, G = c.createLinearGradient(0, 200, 0, 1750); G.addColorStop(0, 'rgba(255,240,180,' + (n === 'ki' ? .32 : .18) * q + ')'); G.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = G; c.globalAlpha = 1; c.beginPath(); c.moveTo(a - 18, 0); c.lineTo(a + 26, 0); c.lineTo(a + 95 + d, 1750); c.lineTo(a - 75 + d, 1750); c.fill(); } }
  if (n === 'yuu') { const q = .5 + .5 * Math.sin(t * 1.7) * Math.sin(t * .9 + 1); c.globalCompositeOperation = 'screen'; for (const [a, b, z] of [[692, 1520, 190], [878, 1530, 150]]) { const G = c.createRadialGradient(a, b, 0, a, b, z); G.addColorStop(0, 'rgba(255,196,96,' + (.26 + .1 * q) + ')'); G.addColorStop(1, 'rgba(255,196,96,0)'); c.fillStyle = G; c.globalAlpha = 1; c.fillRect(a - z, b - z, z * 2, z * 2); } }
  if (n === 'mado') { const q = .5 + .3 * Math.sin(t * 1.5) + .2 * Math.sin(t * 3.7), o = map.open; c.globalCompositeOperation = 'lighter'; c.globalAlpha = .2 + .07 * q + .03 * o; const z = 1050 + 330 * o; c.drawImage(HALO, PANE[0] - z / 2, PANE[1] - z / 2, z, z); c.globalAlpha = .12 + .04 * q + .13 * o; c.drawImage(HALO, 90, 1770, 900, 420); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  if (n === 'yoru') lamps(c, s);
  if (n === 'yoru') { c.fillStyle = '#fffbe6'; for (const [a, b, r, p, v] of STAR) { const q = Math.max(0, Math.sin(t * v + p)); if (q < .05) continue; const z = r * q; c.globalAlpha = q; c.beginPath(); for (let k = 0; k < 8; k++) { const e = k % 2 ? z * .22 : z, f = k * Math.PI / 4; c.lineTo(a + Math.cos(f) * e, b + Math.sin(f) * e); } c.fill(); } }
  c.restore();
}
/* 町の窓の明かり。組ごとに消していく。9 は、最後まで消さない一軒 */
const LAMP = [[146.3, 1457.9, 9.5, 22.1, 1], [181.6, 1458.9, 10.5, 22.1, 2], [146.3, 1506.3, 9.5, 22.1, 3], [184.2, 1508.9, 10.5, 22.1, 1], [174.7, 1551.6, 10.5, 23.2, 4], [69.5, 1476.8, 7.4, 14.7, 4], [89.5, 1476.8, 6.3, 14.7, 2], [113.2, 1476.8, 6.3, 14.7, 1], [67.9, 1508.9, 7.4, 17.9, 3], [105.8, 1508.9, 7.4, 17.9, 2], [351.1, 1474.7, 7.4, 21.1, 0], [379.5, 1476.8, 8.4, 22.1, 0], [411.6, 1477.9, 9.5, 23.2, 2], [377.9, 1518.4, 9.5, 22.1, 3], [410.5, 1520.0, 9.5, 23.2, 1], [357.9, 1557.9, 15.8, 23.2, 0], [415.8, 1567.4, 14.7, 23.2, 4], [452.6, 1422.1, 16.8, 24.2, 0], [493.7, 1422.1, 18.9, 25.3, 3], [456.8, 1470.0, 14.7, 26.3, 2], [492.6, 1471.1, 20.0, 27.4, 9], [576.3, 1422.1, 16.8, 25.3, 1], [566.8, 1465.8, 13.7, 28.4, 4], [592.6, 1464.7, 9.5, 24.2, 0], [473.7, 1526.3, 12.6, 30.5, 4], [498.9, 1527.4, 12.6, 27.4, 0], [624.2, 1353.7, 9.5, 17.9, 2], [661.6, 1353.7, 9.5, 18.9, 4], [708.4, 1354.2, 11.6, 21.1, 0], [661.6, 1392.6, 9.5, 17.9, 1], [637.9, 1409.5, 11.6, 18.9, 3], [288.4, 1305.3, 11.6, 14.7, 4], [247.4, 1357.9, 5.3, 13.7, 2], [258.9, 1358.9, 5.3, 15.8, 2], [292.6, 1365.3, 7.4, 14.7, 1], [510.5, 1145.3, 8.4, 16.8, 1], [537.4, 1144.2, 7.4, 15.8, 3], [587.4, 1146.3, 8.4, 17.9, 4], [518.9, 1236.8, 8.4, 16.8, 4], [563.7, 1235.8, 10.5, 18.9, 2], [605.3, 1255.3, 11.6, 20.0, 3], [652.6, 1246.3, 8.4, 14.7, 1], [696.3, 1248.4, 6.3, 13.7, 3], [443.2, 1208.4, 7.4, 17.9, 3], [462.1, 1207.9, 6.3, 17.9, 3], [677.9, 1063.2, 7.4, 14.7, 4], [676.8, 1089.5, 5.3, 8.4, 4], [627.9, 1122.1, 13.7, 10.5, 2], [692.1, 1147.4, 7.4, 10.5, 1], [774.7, 1144.2, 5.3, 12.6, 3], [818.4, 1150.5, 5.3, 15.8, 2], [664.2, 1170.5, 7.4, 13.7, 3], [992.1, 1185.3, 6.3, 13.7, 4], [757.9, 1290.5, 8.4, 18.9, 1], [788.4, 1290.5, 11.6, 17.9, 2], [851.6, 1293.7, 7.4, 16.8, 3], [761.6, 1321.1, 6.3, 13.7, 1], [927.9, 1280.0, 7.4, 13.7, 2], [947.4, 1280.5, 7.4, 13.7, 4], [924.2, 1310.5, 17.9, 21.1, 3], [949.5, 1314.7, 14.7, 16.8, 1]].map(([x, y, w, h, n]) => ({ x, y, w, h, n, on: 1, p: Math.random() * 6 })), HERO = LAMP.find(l => l.n === 9); let heroK = 0;
const HALO = (() => { const c = mk(128, 128), x = c.getContext('2d'), G = x.createRadialGradient(64, 64, 0, 64, 64, 64); G.addColorStop(0, 'rgba(255,196,92,.75)'); G.addColorStop(.35, 'rgba(255,170,66,.28)'); G.addColorStop(1, 'rgba(255,160,60,0)'); x.fillStyle = G; x.fillRect(0, 0, 128, 128); return c; })();
const lampAt = l => { const [s, x, y] = bgRect(zoom); return [x + l.x * s + shift(l.y / 2160), y + l.y * s]; };
function lamps(c, s) {
  const t = cam.t; for (const l of LAMP) { if (l.on <= .01) continue; const h = l === HERO ? heroK : 0, f = l.on * (.9 + .1 * Math.sin(t * 2.3 + l.p) * Math.sin(t * 1.1 + l.p * 2)), x = l.x + (shift(l.y / 2160) - shift(0)) / s, z = (l.h * 4.2 + 26) * (1 + h * (.9 + .25 * Math.sin(t * 2.6)));
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = f * (.62 + .38 * h); c.drawImage(HALO, x - z / 2, l.y - z / 2, z, z); c.globalCompositeOperation = 'source-over'; c.globalAlpha = f; c.fillStyle = '#ffd67e'; c.fillRect(x - l.w / 2, l.y - l.h / 2, l.w, l.h); c.fillStyle = '#fff2c4'; c.fillRect(x - l.w * .3, l.y - l.h * .1, l.w * .6, l.h * .42); c.fillStyle = 'rgba(120,72,30,.75)'; c.fillRect(x - .8, l.y - l.h / 2, 1.6, l.h); c.fillRect(x - l.w / 2, l.y - l.h * .12, l.w, 1.6); }
  c.globalCompositeOperation = 'source-over';
}
/* 手前でゆれる草花と、上の枝 */
const FRONT = { asa: 'fg_grass' };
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
const CLIP = {}, CLIPOF = {"calm": "tatsu", "kubi": "tatsu", "niko": "tatsu", "warau": "tatsu", "scalm": "suwaru", "miru": "suwaru", "ue": "suwaru", "te": "suwaru", "fcalm": "fuse", "nemui": "fuse", "neru": "neru", "sback": "ushiro", "furi": "suwaru", "modoru": "ushiro", "tegami": "tegami"}, BASE = {"tatsu": "calm", "suwaru": "scalm", "fuse": "fcalm", "neru": "neru", "ushiro": "sback", "tegami": "tegami"};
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
const cat = { pose: 'ushiro', x: .5, y: .86, s: 1, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, t: 0, show: 1, flip: 1, hop: 0, hv: 0, shadow: 1, mix: 1, mt: .2, al: 1, walk: '', wt: 0, low: 1, sw: 0 };
const mc_ = mk(600, 600), mc = mc_.getContext('2d'), old = { c: mk(600, 600), p: null, u: 1, f: 1 }, GRAV = 4.4;
// すわった姿勢どうしは、はねずに溶けるようにつなぐ

const GR = n => n === 'ushiro' ? 'suwaru' : n;
// ふり返る動画の出だしは、背中の絵から始まる
const stillOf = () => { const v = cat.clip; return v && (v.ended || v.currentTime > 1) ? cat.pose : cat.box === 'furi' ? 'ushiro' : cat.box === 'modoru' ? 'suwaru' : cat.pose; };
const off = mk(600, 600), oc = off.getContext('2d');
const unit = () => Math.min(W * 1.02, H * .52);
function pose(n, o = {}) {
  cat.next = CLIPOF[o.clip] || n; cat.nextClip = CLIP[o.clip]; cat.boxNext = cat.nextClip ? o.clip : ''; cat.o = o; cat.walk = '';
  const melt = !o.to && !o.air && (o.hop ?? .25) < .3 && GR(cat.pose) === GR(cat.next) && (o.flip || cat.flip) === cat.flip;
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
  const still = IMG[stillOf()]; if (!cat.show || cat.al <= .01 || !still || !still.naturalWidth) return; const mv = clipFrame(), i = mv || stillCat(stillOf()), iq = (i.naturalWidth || i.width) / 760; const { u, p, fx, fy } = catBox(), foot = p[3], N = 100, rh = 760 / N;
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

/* 消えた明かりから浮かぶ、この一年の思い出 */
const omo = { k: 0, n: 'haru', x: 0, y: 0 }, OMO = { haru: ['#f7a9c4', '#fbd0df'], natsu: ['#ffe58a', '#fff6c8'], aki: ['#e0581f', '#f6a63a'], fuyu: ['#ffffff', '#eaf2ff'] }, KONA = Array.from({ length: 16 }, () => [Math.random(), Math.random(), rnd(.6, 1.3), rnd(0, 6)]);
const omoR = () => Math.min(W * .3, H * .128), omoY = () => H * .432;
const pic = n => { const i = IMG[n]; return i && i.naturalWidth ? i : null; };
function drawOmo() {
  if (omo.k <= 0) return; const i = pic('shiki_' + omo.n), q = Math.min(1, omo.k), o = Math.max(0, omo.k - 1), t = cam.t, R = omoR() * (.06 + .94 * q) * (1 - o * .25), x = omo.x + (W * .5 - omo.x) * q + Math.sin(t * .9) * W * .006 * q, y = omo.y + (omoY() - omo.y) * q + Math.sin(t * 1.3) * H * .004 * q - o * H * .06; if (!i) return;
  g.save(); g.globalAlpha = Math.min(1, q * 2) * (1 - o); g.translate(x, y); g.globalCompositeOperation = 'lighter'; g.drawImage(HALO, -R * 1.75, -R * 1.75, R * 3.5, R * 3.5); g.globalCompositeOperation = 'source-over'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.save(); g.clip(); const z = 1.08 + .05 * Math.sin(t * .5); g.drawImage(i, -R * z, -R * z, R * 2 * z, R * 2 * z);
  KONA.forEach(([a, b, c, p], k) => { const up = omo.n === 'natsu', v = (b + t * .1 * c * (up ? -1 : 1)) % 1, X = (a * 2 - 1) * R + Math.sin(t * c + p) * R * .1, Y = ((v + 1) % 1 * 2.2 - 1.1) * R; g.save(); g.translate(X, Y); g.rotate(t * c + p); g.fillStyle = OMO[omo.n][k % 2]; g.beginPath(); if (omo.n === 'haru' || omo.n === 'aki') g.ellipse(0, 0, R * .065 * c, R * .036 * c, 0, 0, 7); else g.arc(0, 0, R * (up ? .018 : .026) * c, 0, 7); g.fill(); g.restore(); });
  const G = g.createRadialGradient(0, 0, R * .72, 0, 0, R); G.addColorStop(0, 'rgba(255,214,130,0)'); G.addColorStop(1, 'rgba(255,206,110,.75)'); g.fillStyle = G; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); g.strokeStyle = 'rgba(255,240,190,.95)'; g.lineWidth = Math.max(1.5, R * .022); g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); g.restore();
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

/* 残した明かりの窓。表札に名前が書かれ、窓がひらく */
const map = { k: 0, open: 0, p: 0, glow: 0, al: 1, to: '', from: '' }, PLATE = [540, 1538, 520, 128], PANE = [538, 1070];
const plateAt = () => { const [s, x, y] = bgRect(zoom); return [x + shift(0) + PLATE[0] * s, y + PLATE[1] * s, PLATE[2] * s, PLATE[3] * s]; };
function fitText(t, x, y, f, max, al = 'left') { g.textAlign = al; let z = f; do g.font = '600 ' + z + 'px ' + FONT; while (g.measureText(t).width > max && (z -= .5) > 7); g.fillText(t, x, y); return Math.min(max, g.measureText(t).width); }
function drawMap() {
  if (scene !== 'mado' || map.p < .02) return; const [x, y, w, h] = plateAt();
  g.save(); g.globalAlpha = coming ? Math.max(0, 1 - coming.t / coming.ms * 1.6) : 1; g.beginPath(); g.rect(x - w / 2, y - h / 2, w * map.p, h); g.clip(); g.textBaseline = 'middle'; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#4a2a16'; const t = map.from || 'あなたを 思う人'; g.shadowColor = 'rgba(70,36,14,.45)'; g.shadowBlur = h * .05; fitText(t, x, y + h * .03, h * .56, w * .9, 'center'); g.restore();
}

/* さわる所のしるし */
let ring = null, ringT = 0;
function drawRing(dt) { if (!ring) return; ringT += dt / 1000; const [x, y] = ring(); g.lineCap = 'round'; for (let k = 0; k < 2; k++) { const p = (ringT * .7 + k * .5) % 1; g.strokeStyle = (scene === 'yoru' ? 'rgba(255,238,176,' : 'rgba(79,120,184,') + (1 - p) * .95 + ')'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, W * (.05 + p * .09), k, k + 5.8); g.stroke(); } }

let last = 0, front = 1, nb = null;
function frame(now) {
  const dt = Math.min(50, now - last || 16); last = now; if (!calm) zoom = Math.min(.07, zoom + dt * .000014); if (coming && !calm) coming.z = Math.min(.07, (coming.z || 0) + dt * .000014);
  cam.t += dt / 1000; cam.k *= Math.exp(-dt / 620); cam.x = calm ? 0 : Math.sin(cam.t * .42) * .4 + cam.k;
  stepPaint(dt); stepCat(dt); stepBits(dt);
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); bc.setTransform(D, 0, 0, D, 0, 0); drawBg(bc, scene, zoom);
  if (coming) { const t = tmp.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, tmp.width, tmp.height); t.drawImage(mask, 0, 0, tmp.width, tmp.height); const e = (coming.t - coming.ms) / 450; if (e > 0) { t.fillStyle = 'rgba(0,0,0,' + Math.min(1, e) + ')'; t.fillRect(0, 0, tmp.width, tmp.height); } if (!nb || nb.width !== tmp.width || nb.height !== tmp.height) nb = mk(tmp.width, tmp.height); const u = nb.getContext('2d'); u.setTransform(D, 0, 0, D, 0, 0); drawBg(u, coming.n, coming.z || 0); t.globalCompositeOperation = 'source-in'; t.drawImage(nb, 0, 0); bc.drawImage(tmp, 0, 0, W, H); }
  drawMeteor(dt); drawOmo(); drawBits(true); g.save(); g.translate(ground(), 0); drawCat(); drawEnv(dt); g.restore(); { const e = coming ? Math.min(1, coming.t / coming.ms) : 0; drawFront(scene, (1 - e) * front); if (coming) drawFront(coming.n, e * front); } drawMap(); drawBits(false); drawRing(dt); requestAnimationFrame(frame);
}
