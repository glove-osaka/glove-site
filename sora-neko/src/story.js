// 『空からの、さいごの配達』進行
import { World } from './world.js';
import { Color } from './three.module.min.js';
import { Cat, PC } from './cat.js';
import { Sound } from './sound.js';
import { maker } from './make.js?v=1226';
import { clamp, ease, store, readLink, el, calm } from './util.js';
const WHITE = new Color(.97, .97, .97);
const $ = s => document.querySelector(s), R = (a, b) => a + Math.random() * (b - a);
class Stop extends Error {}
const MSG = { to: 'あなた', from: 'える', lines: ['今年も、たくさんの思い出を', 'ありがとうございました。', '来年も、あなたの空に', 'やさしい風が吹きますように。', 'どうぞ、良いお年を。'] };
const link = readLink(), got = !!(link.to || link.message), msg = { to: link.to || MSG.to, from: link.from || MSG.from, lines: link.message ? link.message.split('\n').slice(0, 9) : MSG.lines };
const w = new World($('#sky')), cat = new Cat(), snd = new Sound(); w.root.add(cat.g);
for (const n of ['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'wind', 'whoosh', 'boom', 'hanabi', 'rise', 'se03_nya1', 'se03_nya2', 'se03_nya3', 'se04_jump', 'se05_paw', 'se06_suzu', 'se07_kira', 'se11_letter', 'se14_swish', 'se10_goro', 'm1_kumo']) snd.raw(n);
cat.queue(['IDLE', 'KASHIGE', 'V02', 'FALL', 'GOMEN', 'SMILE', 'NEMU']).then(() => ['m2_ochiru', 'm3_shizuka', 'm4_yoake'].forEach(n => snd.raw(n)));
const G = { tok: 0, mode: '', tx: 0, x: 0, vx: 0, y: 0, S: 3, k: 1, got: 0, spin: 0, rub: 0, waiter: null, free: false, lx: 0, combo: 0 };
let W = innerWidth, H = innerHeight;
function size() { W = innerWidth; H = innerHeight; w.size(W, H); G.S = Math.min(w.vw * .84, w.vh * .4); G.ground = -w.vh / 2 + w.vh * .13; document.documentElement.style.setProperty('--w', Math.min(W, H * .62) / 100 + 'px'); }
size(); addEventListener('resize', size);
const g = async p => { const t = G.tok, r = await p; if (t !== G.tok) throw new Stop(); return r; };
const wait = ms => g(w.tween(ms, () => {}));
const tw = (ms, f) => g(w.tween(ms, f));
const say = (t, cls = '') => { const c = $('#cap'); clearTimeout(c.t); c.classList.remove('on'); if (!t) return; c.t = setTimeout(() => { c.textContent = t; c.className = 'on ' + cls; }, 260); };
const bubble = t => { const b = $('#bub'); b.classList.toggle('on', !!t); if (t) b.textContent = t; };
const hint = t => { const h = $('#hint'); if (t) h.textContent = t; h.classList.toggle('on', !!t); };
const flash = (a = 1, ms = 700, col = '#fff') => { const f = $('#flash'); f.style.transition = 'none'; f.style.background = col; f.style.opacity = calm ? a * .35 : a; void f.offsetWidth; f.style.transition = `opacity ${ms}ms ease-out`; f.style.opacity = 0; };
const waitTap = (t, auto = 9) => g(new Promise(r => { const a = setTimeout(() => t && hint(t), 700), b = setTimeout(() => done(null), auto * 1000), done = G.waiter = p => { clearTimeout(a); clearTimeout(b); G.waiter = null; hint(null); r(p); }; }));
// ---- 指の操作 ----
let drag = null; const st = $('#stage'), wx = x => (x / W - .5) * w.vw, wy = y => (.5 - y / H) * w.vh;
st.addEventListener('pointerdown', e => { if (e.target.closest('button,input,.panel')) return; drag = { x: e.clientX, y: e.clientY, sx: e.clientX, tx: G.tx, d: 0, t: performance.now() }; });
st.addEventListener('pointermove', e => {
  if (!drag) return; const dx = e.clientX - drag.x; drag.d += Math.abs(dx) + Math.abs(e.clientY - drag.y);
  if (G.mode === 'fall') G.tx = clamp(drag.tx + (e.clientX - drag.sx) / W * w.vw * 1.35, -G.lim, G.lim);
  if (G.mode === 'rub' || G.free) { const m = Math.hypot(dx, e.clientY - drag.y); G.rub += m; if (m > 2 && Math.random() < .5) w.burst(wx(e.clientX), wy(e.clientY), 2, ['#ffd78a', '#fff', '#ff9fa8'], .9, .5, .7); if (G.free && drag.d > 90 && !G.busy) react('pet'); }
  drag.x = e.clientX; drag.y = e.clientY;
});
const up = e => {
  if (!drag) return; const d = drag; drag = null; snd.start(); if (!G.un) { G.un = 1; cat.unlock(); if (G.song) snd.cross(...G.song); if (G.wind) snd.wind(G.wind); }
  if (d.d > 14) return; const p = { x: wx(e.clientX), y: wy(e.clientY) };
  if (G.waiter) { ring(e); return G.waiter(p); }
  if (G.mode === 'fall') { if (!G.spin) { G.spin = 1; snd.se('se14_swish', .7, 1.1); snd.se('se03_nya3', .35, 1.15); w.burst(G.x, G.y, 26, ['#fff', '#ffe08a'], 3, .3, 1); } if (G.summer) boom(p.x, p.y); return; }
  if (G.mode === 'rub') { G.rub += 90; w.burst(p.x, p.y, 12, ['#ffd78a', '#fff'], 1.5); snd.se('se05_paw', .6); return; }
  if (G.free) { ring(e); snd.se('se05_paw', .7); if (Math.abs(p.x - G.x) < G.S * .4 && !G.busy) react(G.asleep ? 'wake' : 'jump'); else boom(p.x, Math.max(p.y, 0), .9); }
};
st.addEventListener('pointerup', up); st.addEventListener('pointercancel', () => { drag = null; });
addEventListener('keydown', e => { if ($('#mk').hidden && G.mode === 'fall' && e.key.startsWith('Arrow')) { G.tx = clamp(G.tx + (e.key === 'ArrowLeft' ? -.5 : e.key === 'ArrowRight' ? .5 : 0), -G.lim, G.lim); return; } if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest?.('button,input,textarea') && $('#mk').hidden) { drag = { x: W / 2, y: H / 2, d: 0 }; up({ clientX: W / 2, clientY: H * .6 }); } });
function ring(e) { const r = el('i', 'ring'); r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; st.append(r); setTimeout(() => r.remove(), 800); }
const FC = [['#ffd27a', '#ff5a6e'], ['#9fe0ff', '#5a7bff'], ['#ffb0e0', '#b05aff'], ['#c8ffb0', '#3fd07a'], ['#fff2c0', '#ff9a3c']];
function boom(x, y, z = R(1.4, 2.4)) { const c = FC[Math.random() * FC.length | 0]; w.firework(x, y, R(-3.5, -1.5), ...c, z); snd.se('hanabi', .5, R(.85, 1.2)); G.lit = 1; }
const song = (n, len, v, f) => { G.song = [n, len, v, f]; snd.cross(n, len, v, f); }, wind = v => { G.wind = v; snd.wind(v); };
// ---- 毎コマ ----
let last = performance.now(), orbT = 0;
function pose(dt, now) {
  const m = cat.g, S = G.S * G.k; m.scale.setScalar(S); G.lf = (G.lf || 0) + (cat.lift - (G.lf || 0)) * Math.min(1, dt * 22); w.cord.visible = !!G.held;
  if (G.mode === 'fall') {
    G.lim = Math.max(.2, w.vw / 2 - S * .6); const auto = !drag && now - (G.touch || 0) > 2600; if (drag) G.touch = now;
    if (auto) { const o = G.aim; if (o) G.tx += (clamp(o.x, -G.lim, G.lim) - G.tx) * dt * 1.5; }
    const ax = (G.tx + (G.push || 0) - G.x) * 34 - G.vx * 8.5; G.vx += ax * dt; G.x += G.vx * dt; G.x = clamp(G.x, -G.lim - .1, G.lim + .1); if (G.spin) { G.spin = Math.max(0, G.spin - dt * 1.55); }
    m.position.set(G.x, G.y + Math.sin(now / 520) * .1 + Math.sin(now / 173) * .025, 0); m.rotation.set(Math.sin(now / 700) * .13 - .1, clamp(G.vx * .13, -.5, .5), clamp(-G.vx * .16, -.6, .6) + Math.sin(now / 640) * .05 - ease.io(1 - G.spin) * Math.PI * 2 * (G.spin ? 1 : 0));
    if (G.held) { const l = w.letter; l.visible = true; const c = Math.cos(m.rotation.z), s = Math.sin(m.rotation.z), oy = (.43 + G.lf * .84 - PC) * S; l.position.set(m.position.x - oy * s, m.position.y + oy * c, .2); l.scale.setScalar(.36 * S); l.rotation.set(Math.sin(now / 90) * .12, m.rotation.y, m.rotation.z + .08 + Math.sin(now / 120) * .04); }
    orbs(dt, now);
  } else { m.position.set(G.x, G.y + PC * S, 0); m.rotation.set(0, 0, G.rz || 0); m.scale.set(S * (1 + (G.sq || 0) * .5), S * (1 - (G.sq || 0) + Math.sin(now / 900) * .004), S); if (w.sh.visible) { w.sh.position.set(G.x, G.fl + .02, -.1); w.sh.scale.setScalar(S * .95); w.sh.material.opacity = clamp(1 - (G.y - G.fl) * .5, .1, .9); } }
  if (G.held && G.mode !== 'fall') { const l = w.letter; l.visible = true; l.material.opacity = 1; l.position.set(G.x, G.y + (.43 + G.lf * .84) * S, .2); l.scale.setScalar(.36 * S); l.rotation.set(0, 0, Math.sin(now / 800) * .025); }
  const p = w.pal; cat.u.tint.value.copy(p.c[4]).lerp(WHITE, .4); // 光の色が変わっても、毛色が別の猫に見えない範囲にとどめる
  cat.u.rim.value.copy(p.c[5]); cat.u.wind.value += ((G.mode === 'fall' ? clamp(w.vsp / 9, 0, 1.4) : 0) - cat.u.wind.value) * Math.min(1, dt * 4); G.lit = Math.max(0, (G.lit || 0) - dt * 1.7); G.gl = (G.gl || 0) + ((G.warm || 0) - (G.gl || 0)) * dt * 2; cat.u.glow.value = Math.min(.5, G.lit * .38 + G.gl * .6);
}
function orbs(dt, now) {
  orbT -= dt; if (G.orb && orbT < 0) { orbT = .5; const o = w.orbs.find(o => !o.visible); if (o) { G.ph = (G.ph || 0) + R(.5, .95); o.visible = true; o.position.set(clamp(Math.sin(G.ph) * G.lim * 1.05, -G.lim, G.lim), -w.vh * .62, .1); o.userData.x = o.position.x; o.material.opacity = 1; } }
  let aim = null; for (const o of w.orbs) if (o.visible) {
    o.position.y += w.vsp * .46 * dt; const dx = G.x - o.position.x, dy = G.y - o.position.y, d = Math.hypot(dx, dy * .8), r = G.S * G.k; if (d < r * .85) { o.position.x += dx * dt * 7; o.position.y += dy * dt * 5; }
    const s = (.62 + Math.sin(now / 130 + o.id) * .07); o.scale.setScalar(s); if (o.position.y < G.y + .3 && (!aim || o.position.y > aim.position.y)) aim = o;
    if (d < r * .36) { o.visible = false; G.got++; G.combo++; $('#num').textContent = G.got; $('#cnt').classList.remove('pop'); void $('#cnt').offsetWidth; $('#cnt').classList.add('pop'); snd.se('n' + (G.combo - 1) % 8, .55); w.burst(o.position.x, o.position.y, 16, ['#ffe39a', '#fff', '#ffb35a'], 2.4, .3, .5); G.lit = Math.max(G.lit, .45); }
    else if (o.position.y > w.vh * .62) o.visible = false;
  } G.aim = aim && { x: aim.position.x };
}
function loop(now) { const dt = Math.min(.05, (now - last) / 1000) * (G.slow || 1); last = now; pose(dt, now); cat.tick(dt, now); w.tick(dt, now); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { snd.hide(document.hidden); last = performance.now(); });
// ---- 物語 ----
async function office() {
  w.sky('kumo', .01); w.speed = 0; w.cloudy = 1; G.k = .86; G.fl = G.y = G.ground; w.sh.visible = true; G.held = 1; cat.still('IDLE', 0); cat.play('IDLE', { loop: true, fade: 0 }); w.cy = 3.6; w.weather({}); $('#write').hidden = got && !G.mine; $('#write').textContent = '名前と文章を書く'; song('m1_kumo', 25.263, .5);
  $('#ttl').classList.add('on'); tw(5200, u => { w.cy = 3.6 * (1 - ease.io(u)); }).catch(() => {}); await wait(4200); $('#ttl').classList.remove('on'); await wait(900);
  say('雲の上の、ちいさな郵便局。\nえるちゃんは、配達員です。'); await wait(3300); say(`今年さいごの手紙の、\nあて先は、\n「${msg.to}」`); cat.play('KASHIGE', { from: 0, to: 2.7, fade: 200 }).then(() => { if (!G.live) cat.play('IDLE', { loop: true, fade: 320 }); }); await wait(700);
  await waitTap('「いってらっしゃい」と、送り出す', 9); G.live = 1; $('#write').hidden = true; snd.se('se03_nya2', .8); say(null);
}
async function leap() {
  $('#skip').hidden = false; const v = cat.play('V02', { from: .9, to: 2.35, rate: 1.05, fade: 200 }); await wait(760); snd.se('se04_jump'); w.sh.visible = false; await tw(620, u => { G.y = G.fl + ease.out(u) * 1.7; w.kick = ease.out(u) * 1.2; });
  say('いってきまーす！', 'big'); snd.se('whoosh', .9); song('m2_ochiru', 27.826, .55, .5); wind(.32); const y0 = G.y + PC * G.S * G.k, k0 = G.k; G.x = G.tx = G.vx = 0; G.y = y0; G.mode = 'fall'; G.held = 1; w.sky('haru', 1.6); w.speed = 9; w.vsp = 3; cat.play('FALL', { loop: true, fade: 120 }); w.shake = .25;
  await tw(900, u => { G.k = k0 + (.64 - k0) * ease.io(u); G.y = y0 * (1 - ease.io(u)) + .25 * ease.io(u); }); say(null); $('#cnt').classList.add('on'); hint('ゆびで左右に。光をあつめて！'); setTimeout(() => hint(null), 3600); G.orb = 1; void v;
}
async function season(ch, col, sky, wx_, line, ms) { w.sky(sky, 1.8); w.weather(wx_); w.big(ch, col); snd.se('whoosh', .55, .8); snd.se('se06_suzu', .6); await wait(1300); say(line, ch === '春' ? 'dk' : ''); $('#cnt').classList.toggle('dk', ch === '春'); await wait(ms - 1300); }
async function fall() {
  await season('春', '#ff8fab', 'haru', { hana: 1 }, 'はじめましての、風がふいて', 6400);
  G.summer = 1; const t = G.tok; (async () => { for (let i = 0; i < 9 && t === G.tok && G.summer; i++) { await w.tween(i ? R(450, 850) : 900, () => {}); if (t === G.tok && G.summer) { boom(R(-1.6, 1.6), R(-1, 3.2)); w.shake = Math.max(w.shake, .05); } } })();
  await season('夏', '#ffd27a', 'natsu', {}, '夜ふかしを、いっぱいして', 7200); G.summer = 0;
  (async () => { for (const d of [1, -1, 1]) { await w.tween(1500, () => {}); if (t !== G.tok) return; snd.se('whoosh', .6, 1.2); await w.tween(900, u => { G.push = Math.sin(u * Math.PI) * d * .7; }); } G.push = 0; })();
  await season('秋', '#fff0cf', 'aki', { ha: 1 }, 'ちょっぴり、さみしくもなって', 6600);
  await season('冬', '#ffffff', 'fuyu', { yuki: .8 }, 'それでも、となりにいて', 5200);
}
// 吹雪で手紙が飛ばされ、追いかける
async function storm() {
  G.orb = 0; w.sky('arashi', 1.4); w.weather({ yuki: 1 }); w.fall.yuki.material.uniforms.swing.value = 1.3; wind(1.0); w.speed = 13; say('……風が、つよくなってきた'); await wait(1900); w.shake = .4; snd.se('whoosh', 1, .7); snd.se('se03_nya1', .9, 1.2); G.held = 0; const l = w.letter; flash(.5, 500);
  await tw(520, u => { l.position.set(G.x + u * 1.1, G.y - .3 + ease.out(u) * 2.4, .6); l.rotation.z = u * 7; }); say('あっ、手紙が！', 'big'); hint('手紙を、おいかけて！'); let near = 0, n = 0; const t0 = w.t; G.aim = null;
  for (;;) {
    const t = w.t - t0; const px = Math.sin(t * 1.5 + 1) * G.lim * .95 + Math.sin(t * 3.7) * .25, py = 1.75 - Math.min(1.25, t * .16) + Math.sin(t * 2.6) * .4; l.position.x += (px - l.position.x) * .1; l.position.y += (py - l.position.y) * .1; l.rotation.set(Math.sin(t * 7) * .8, Math.cos(t * 5) * .8, Math.sin(t * 3) * .7); l.scale.setScalar(.42 * G.S * .64 + .1); if (performance.now() - (G.touch || 0) > 2600) G.tx = clamp(l.position.x, -G.lim, G.lim);
    if (Math.abs(l.position.x - G.x) < .42) near += .033; if (near > .65) { near = 0; n++; if (n < 2) { snd.se('se14_swish', .8, 1.3); say('あと、すこし……！', 'big'); w.burst(l.position.x, l.position.y, 14, ['#fff', '#cfe4ff'], 2); G.push = -G.push || (G.x > 0 ? -.8 : .8); setTimeout(() => { G.push = 0; }, 500); } else break; }
    if (t > 9) break; await wait(33);
  }
  hint(null); G.push = 0; G.slow = .3; say(null); const a = l.position.clone(); await tw(330, u => { const e = ease.io(u); G.tx = G.x = G.x + (a.x - G.x) * e * .5; l.position.lerpVectors(a, { x: G.x, y: G.y - .3, z: .3 }, e); w.kick = e * 1.6; w.roll = e * .08; });
  G.held = 1; G.lit = 1.6; w.burst(G.x, G.y, 70, ['#ffe39a', '#fff', '#ffc36b'], 4.5, .4, 0); snd.se('se07_kira'); snd.se('se06_suzu'); say('つかまえた！', 'big'); await wait(500); G.slow = 1; await tw(500, u => { w.roll = .08 * (1 - u); });
  say(null); $('#cnt').classList.remove('on'); w.speed = 16; w.sky('shiro', .9); await wait(950);
}
async function land() {
  flash(1, 1600); G.mode = ''; G.push = 0; w.sky('yoru', .01); w.weather({ yuki: .45 }); w.fall.yuki.material.uniforms.swing.value = .3; w.speed = 0; w.vsp = 0; w.shake = 0; w.cloudy = 0; wind(.09); snd.quiet(); G.wind = .09; snd.wind(.09); G.song = null;
  G.x = 0; G.k = .86; G.fl = G.ground; w.sh.visible = true; const y0 = w.vh * .6; G.y = y0; cat.play('V02', { from: 3.02, to: 4.6, rate: .9, fade: 0 }); await tw(560, u => { G.y = y0 + (G.fl - y0) * u * u; }); snd.se('boom', .9); w.shake = .35; w.burst(0, G.fl + .1, 80, ['#ffffff', '#cfdcff'], 3.6, .4, -2.4); await tw(110, u => { G.sq = .13 * u; }); await tw(300, u => { G.sq = .13 * (1 - ease.back(u)); }); G.sq = 0; await wait(900); say('……とうちゃく。'); song('m3_shizuka', 14.545, .55, 1.2); await wait(1900);
  cat.play('IDLE', { loop: true, fade: 260 }); say('さいごの手紙を、\nおとどけします。'); const p = w.paper, l = w.letter, ly = l.position.y; G.held = 0; l.visible = true; snd.se('se11_letter'); await tw(1100, u => { const e = ease.out(u); l.position.set(0, ly + e * (G.fl + G.S * G.k * 1.25 + .72 - ly), .5); l.scale.setScalar(.36 * G.S * G.k * (1 - e) + 1.25 * e); l.rotation.set(0, 0, Math.sin(u * 9) * .1 * (1 - u)); l.material.opacity = 1; });
  p.position.set(0, G.fl + G.S * G.k * 1.25 + .72, .4); p.visible = true; snd.se('se11_letter', .8, .8); await tw(900, u => { const e = ease.io(u); p.scale.set(1.2 + e * .75, .1 + e * .92, 1); p.material.opacity = Math.min(1, u * 3); l.material.opacity = 1 - e; }); l.visible = false; l.material.opacity = 1; await wait(1500);
  say('……あれ？'); cat.play('KASHIGE', { from: 0, to: 2.7, fade: 240 }); await wait(1500); say('文字が、ぜんぶ、\n風にとばされていました。'); cat.still('IDLE', 300); await wait(2900); say(null); await tw(700, u => { p.material.opacity = 1 - u; }); p.visible = false; bubble('……ごめんね'); await g(cat.play('GOMEN', { from: 0, to: 5.2, fade: 260 })); await wait(700); bubble(null);
}
// 目を細めて、ゆらゆら喜ぶ
const smile = () => cat.play('SMILE', { from: 0, to: 5.45, fade: 180 });
// なでると、思い出が光になる
async function rub() {
  say('えるちゃんを、\nなでてあげて'); G.mode = 'rub'; G.rub = 0; hint('ゆびで、なでなで'); cat.play('IDLE', { loop: true, fade: 300 }); let p = 0, st_ = 0, t0 = w.t, gor = 0; w.mem.visible = true; w.mu.src.value.set(0, G.fl + G.S * .5, .2);
  while (p < 1) { await wait(33); const m = G.rub; G.rub = 0; p = Math.min(1, p + m / 1500 + (w.t - t0 > 4.5 ? .0075 : 0)); G.warm = p * .5; if (m > 3 && w.t - gor > 2.7) { gor = w.t; snd.se('se10_goro', .9); } if (p > .25 && !st_) { st_ = 1; hint(null); say('……あったかい。'); smile(); } if (Math.random() < p * .7) w.burst(R(-.8, .8), G.fl + G.S * R(.3, 1), 2, ['#ffd78a', '#fff1c4', '#ffb0a0'], .7, .4, 1.2); }
  G.mode = ''; hint(null); say(null); await wait(500);
}
async function memory() {
  snd.se('rise', .9); song('m4_yoake', 49.231, .62, .8); say('えるちゃんは、\nぜんぶ、おぼえていました。'); w.weather({}); wind(0); w.shape('ありがとう', w.vh * .27); w.shake = .12; await tw(3800, u => { w.mu.A.value = u; G.warm = .5 + Math.sin(u * 3.14) * .35; w.kick = ease.io(u) * -.9; });
  say(null); snd.se('se07_kira'); cat.still('IDLE', 400); await tw(2400, u => { w.mu.B.value = u; w.kick = -.9; }); snd.se('hanabi', .7, .8); snd.se('se03_nya2', .8); flash(.35, 900, '#ffe6b0'); w.burst(0, w.vh * .27, 90, ['#ffe39a', '#fff', '#ffb0a0'], 5, .4, -.4); for (let i = 0; i < 7; i++) setTimeout(() => G.tk === G.tok && boom(R(-1.7, 1.7), R(.4, 3.4), R(1.4, 2.3)), i * 330); G.tk = G.tok; cat.play('V02', { from: 1.3, to: 4.4, fade: 160 });
  await wait(2500); say(`ふたりで拾った思い出　${G.got}こ`, 'low'); await wait(2100); say(null); w.sky('asa', 6);
}
async function message(quick) {
  if (quick) { w.sky('asa', 1.2); w.weather({}); } w.mem.visible = !quick; w.mu.dst.value.set(0, w.vh * .2, .3); const L = $('#let'), B = $('#body'); B.replaceChildren(el('p', 'to', msg.to + ' へ'), ...msg.lines.map(t => el('p', 'ln', t || '　')), el('p', 'fr', msg.from + ' より')); L.style.setProperty('--z', 1); for (let z = 1; z > .74 && L.scrollHeight > L.clientHeight + 2; z -= .04) L.style.setProperty('--z', z); L.classList.add('on'); document.body.classList.add('done'); snd.se('se11_letter');
  cat.play('IDLE', { loop: true, fade: 300 }); const k0 = G.k, bt = L.offsetTop + L.offsetHeight, k1 = clamp(((H - bt) / H - .15) * w.vh / (1.25 * G.S), .3, .66); tw(1200, u => { G.k = k0 + (k1 - k0) * ease.io(u); w.kick = -.9 * (1 - u); G.warm = .5 - .36 * u; }).catch(() => {}); if (!quick) tw(3600, u => { w.mu.D.value = u; if (u === 1) w.mem.visible = false; }).catch(() => {});
  await wait(quick ? 700 : 1300); for (const p of B.children) { p.classList.add('in'); if (p.className.startsWith('ln')) snd.se('n' + (Math.random() * 4 | 0), .16); await wait(p.className.startsWith('ln') ? 900 : 500); }
  await wait(1400); bubble('はいたつ、おしまい！'); w.burst(0, w.vh * .3, 40, ['#fff', '#ffd78a'], 3); snd.se('se06_suzu'); G.free = true; $('#skip').hidden = true; $('#again').hidden = $('#write').hidden = false; $('#write').textContent = G.mine ? '書き直す・送る' : '大切な人に、送る'; store.set('seen', 1); await wait(2800); bubble(null); await wait(3200); if (!G.busy) react('sleep');
}
async function react(k) {
  const t = G.tok; clearTimeout(G.nap); G.busy = true; try {
    if (k === 'pet') { G.asleep = false; bubble(null); snd.se('se10_goro'); w.burst(0, G.fl + G.S * .6, 26, ['#ff9fa8', '#ffd78a', '#fff'], 2, .4, .8); await g(smile()); }
    if (k === 'jump') { snd.se('se03_nya2', .8); setTimeout(() => snd.se('se04_jump'), 300); await g(cat.play('V02', { from: 1.3, to: 4.4, rate: 1.15, fade: 140 })); }
    if (k === 'wake') { G.asleep = false; bubble(null); setTimeout(() => snd.se('se03_nya1', .8), 900); await g(cat.play('V02', { from: .1, to: 1.3, rate: .9, fade: 260 })); }
    if (k === 'sleep') { G.asleep = true; cat.play('NEMU', { loop: true, fade: 700 }); await wait(900); bubble('すぅ……すぅ……'); await wait(2600); bubble(null); } else { cat.play('IDLE', { loop: true, fade: 260 }); G.nap = setTimeout(() => t === G.tok && !G.busy && react('sleep'), 14000); }
  } catch (e) { if (!(e instanceof Stop)) console.error(e); } if (t === G.tok) G.busy = false;
}
function reset() { G.tok++; clearTimeout(G.nap); G.waiter = null; Object.assign(G, { mode: '', x: 0, tx: 0, vx: 0, got: 0, spin: 0, combo: 0, held: 0, orb: 0, summer: 0, push: 0, slow: 1, free: false, busy: false, asleep: false, warm: 0, rz: 0, sq: 0, k: .86, live: 0 }); G.fl = G.y = G.ground; w.clear(); w.speed = w.vsp = 0; w.weather({}); w.letter.material.opacity = 1; cat.job++; say(null); bubble(null); hint(null); $('#let').classList.remove('on'); document.body.classList.remove('done'); $('#ttl').classList.remove('on'); $('#cnt').classList.remove('on'); $('#num').textContent = 0; $('#again').hidden = $('#write').hidden = true; }
async function run(steps) { reset(); const t = G.tok; try { for (const s of steps) await s(); } catch (e) { if (!(e instanceof Stop)) { console.error(e); if (t === G.tok && !G.bad) { G.bad = 1; run([() => message(true)]); } } } }
const ALL = [office, leap, fall, storm, land, rub, memory, message]; window.SORA = { G, w, cat, snd, run, ALL, message };
$('#skip').onclick = () => { snd.start(); if (!G.un) { G.un = 1; cat.unlock(); } $('#skip').hidden = true; w.cloudy = 0; run([async () => { w.sh.visible = true; song('m4_yoake', 49.231, .62, .8); wind(0); await message(true); }]); };
$('#again').onclick = () => { $('#skip').hidden = false; run(ALL); };
const write = maker({
  open() { reset(); snd.quiet(); G.song = null; $('#skip').hidden = true; w.sky('kumo', .4); G.k = .86; w.sh.visible = true; cat.play('IDLE', { loop: true, fade: 0 }); },
  preview(m, only) { G.mine = 1; msg.to = m.to || MSG.to; msg.from = m.from || MSG.from; msg.lines = m.message.split('\n'); snd.start(); if (!G.un) { G.un = 1; cat.unlock(); } if (only) $('#skip').onclick(); else { $('#skip').hidden = false; run(ALL); } },
  close() { $('#skip').hidden = false; run(ALL); }
}); $('#write').onclick = write;
const s = $('#snd'), pn = $('#vol'), rg = $('#rg'), mt = $('#mt'), sync = () => { s.classList.toggle('off', !snd.on); mt.textContent = snd.on ? '音を消す' : '音を出す'; rg.value = snd.vol * 100; }; s.onclick = () => { pn.hidden = !pn.hidden; }; mt.onclick = () => { snd.start(); snd.toggle(); sync(); }; rg.oninput = () => { snd.start(); if (!snd.on) snd.toggle(true); snd.volume(rg.value / 100); sync(); }; document.addEventListener('pointerdown', e => { if (!e.target.closest('#vol,#snd')) pn.hidden = true; }); sync();
const F = document.fonts?.load ? Promise.race([Promise.all([document.fonts.load('800 60px "Shippori Mincho B1"', '春夏秋冬ありがとう空'), document.fonts.load('500 20px "Shippori Mincho B1"', '雲の上')]), new Promise(r => setTimeout(r, 2500))]) : 0;
Promise.all([F, cat.image('V02_130')]).then(() => { document.body.classList.add('ready'); requestAnimationFrame(loop); if (new URLSearchParams(location.search).get('at')) run(ALL.slice(+new URLSearchParams(location.search).get('at'))); else if (link.name === 'make') write(); else run(ALL); });
