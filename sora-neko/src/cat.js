// えるちゃん。色と透明度を上下に並べた動画を、立体空間の中で合成する
import * as T from './three.module.min.js';
import { clamp, ease } from './util.js';
// すべて「跳ぶ」の動画1本（V02）から作った、同じ一匹（加工用プログラム gomen.py）
const K = { V02: 1.24, FALL: 1.24, IDLE: 1.24, GOMEN: 1.24, SMILE: 1.24, NEMU: 1.24, KASHIGE: 1.24 }, STILL = { V02: 'V02_130', FALL: 'V02_62', IDLE: 'V02_130', GOMEN: 'GOMEN_s', SMILE: 'SMILE_s', NEMU: 'NEMU_s', KASHIGE: 'V02_130' };
const EYE = [618, 624, 640, 690, 751, 655, 465, 371, 359, 407, 557, 744, 725, 661, 629, 618, 618, 618, 618]; // V02の目の高さ（8コマごと）
export const PC = .74; // 回転の中心（足元からの高さ）
const VS = `varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,-position.y-${PC.toFixed(2)},0.,1.);}`;
const FS = `precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec4 m;uniform float mixv,wind,t,op,glow;uniform vec3 tint,rim;uniform vec2 rd;
vec2 uv(vec2 p,float k){return vec2(.5+p.x/k,.9375+p.y/k*.56338);}
float al(sampler2D s,vec2 u,float v){if(u.x<.004||u.x>.996||u.y<.002||u.y>.998)return 0.;return v<.5?texture2D(s,u).a:smoothstep(.1,.95,texture2D(s,vec2(u.x,.5+u.y*.5)).r);}
vec3 co(sampler2D s,vec2 u,float v){return v<.5?texture2D(s,u).rgb:texture2D(s,vec2(u.x,min(u.y*.5,.4985))).rgb;}
void main(){vec2 p=q;float e=smoothstep(.12,.62,length((p-vec2(0.,-.7))*vec2(1.,.7)));
 p.x+=wind*e*(sin(p.y*34.+t*31.)*.006+sin(p.y*13.-t*19.)*.007);p.y+=wind*e*(sin(p.x*30.+t*27.)*.006);
 vec2 a=uv(p,m.x),b=uv(p,m.y);float aa=al(A,a,m.z),ab=al(B,b,m.w),al_=mix(aa,ab,mixv);if(al_<.004)discard;
 vec3 c=mix(co(A,a,m.z)*aa,co(B,b,m.w)*ab,mixv)/max(al_,.001);
 vec2 d=rd*.02;float r=clamp(al_-mix(al(A,uv(p+d,m.x),m.z),al(B,uv(p+d,m.y),m.w),mixv),0.,1.);
 float l=dot(c,vec3(.3,.59,.11));c=c*tint+rim*r*(.35+l)*1.15+rim*glow*(l*.55+.12);gl_FragColor=vec4(c,al_*op);}`;
const tex = src => { const t = new T.Texture(src); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; };
export class Cat {
  constructor() {
    this.im = {}; this.vi = {}; this.pool = document.getElementById('pool'); this.job = 0; this.mixv = 1; this.fms = 1; const n = tex(null);
    this.u = { A: { value: n }, B: { value: n }, m: { value: new T.Vector4(1, 1, 0, 0) }, mixv: { value: 1 }, wind: { value: 0 }, t: { value: 0 }, op: { value: 1 }, glow: { value: 0 }, tint: { value: new T.Color(1, 1, 1) }, rim: { value: new T.Color(0, 0, 0) }, rd: { value: new T.Vector2(.7, -1) } };
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -2.15, 0, 1, -2.15, 0, -1, .5, 0, 1, .5, 0]), 3)); g.setIndex([0, 2, 1, 1, 2, 3]);
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: this.u, transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 50;
    this.g = new T.Group(); this.g.add(this.mesh); this.g.visible = false;
  }
  image(n) { return this.im[n] ||= new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => { delete this.im[n]; r(null); }; i.src = 'assets/' + n + '.webp'; }); }
  load(n) {
    if (this.vi[n]) return this.vi[n]; const v = document.createElement('video'); v.muted = v.defaultMuted = v.playsInline = true; v.width = 640; v.height = 2272; v.preload = 'auto'; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); this.pool.append(v);
    const ok = new Promise(r => { const url = 'assets/' + n + '.mp4'; let d = false; const direct = () => { if (d) return r(null); d = true; v.src = url; v.load(); }; v.addEventListener('loadeddata', () => r(v), { once: true }); v.addEventListener('loadedmetadata', () => setTimeout(() => r(v), 400), { once: true }); v.addEventListener('error', () => d ? r(null) : direct()); fetch(url).then(q => { if (!q.ok) throw 0; return q.blob(); }).then(b => { v.src = URL.createObjectURL(new Blob([b], { type: 'video/mp4' })); v.load(); }).catch(direct); });
    return this.vi[n] = { v, ok };
  }
  async queue(l) { for (const n of l) await Promise.race([this.load(n).ok, new Promise(r => setTimeout(r, 15000))]); }
  unlock() { for (const n in this.vi) { const v = this.vi[n].v; if (v.paused && v.readyState > 0) v.play().then(() => { if (this.cur?.v !== v) v.pause(); }).catch(() => {}); } }
  swap(o, ms) { if (this.prev && this.prev.tex !== this.cur?.tex) this.free(this.prev); this.prev = this.cur; this.cur = o; this.mixv = this.prev && ms ? 0 : 1; this.fms = ms || 1; this.g.visible = true; o.n = this.nm; if (this.mixv === 1) { this.free(this.prev); this.prev = null; } }
  free(o) { if (!o) return; o.tex.dispose(); if (o.v && !o.ice && o.v !== this.cur?.v) o.v.pause(); }
  get lift() { const c = this.cur; if (!c) return 0; if (c.n === 'FALL') return .49; if (c.n !== 'V02' || !c.v) return 0; const f = c.v.currentTime * 3, i = Math.min(17, f | 0); return (618 - (EYE[i] + (EYE[i + 1] - EYE[i]) * Math.min(1, f - i))) * 1.24 / 640; } // 体が上下した分
  async still(n, ms = 200) { this.nm = n; const j = ++this.job, i = await this.image(STILL[n]); if (i && j === this.job) this.swap({ tex: tex(i), k: K[n] || 1 }, ms); }
  async play(n, { from = 0, to = 6, rate = 1, loop = false, fade = 200 } = {}) {
    const j = ++this.job, L = this.load(n), v = await Promise.race([L.ok, new Promise(r => setTimeout(() => r(null), 6000))]), dur = (to - from) / rate * 1000; if (j !== this.job) return;
    const fail = async () => { const i = await this.image(STILL[n]); if (i && j === this.job) this.swap({ tex: tex(i), k: K[n] || 1 }, fade); await new Promise(r => setTimeout(r, Math.min(dur, 1500))); };
    if (!v) return fail(); v.loop = loop; v.playbackRate = rate;
    try {
      if (Math.abs(v.currentTime - from) > .09) { if (this.cur?.v === v) { this.prev && this.free(this.prev); this.prev = { ...this.cur, ice: true }; this.cur = { n, v, tex: tex(v), k: K[n] || 1, seen: -1 }; this.mixv = 0; this.fms = fade || 1; } v.currentTime = from; await Promise.race([new Promise(r => v.addEventListener('seeked', r, { once: true })), new Promise(r => setTimeout(r, 700))]); }
      if (j !== this.job) return; await Promise.race([v.play(), new Promise((_, x) => setTimeout(() => x(0), 2500))]); v.playbackRate = rate;
    } catch { return j === this.job ? fail() : undefined; }
    if (j !== this.job) return; this.nm = n; if (this.cur?.v !== v) this.swap({ v, tex: tex(v), k: K[n] || 1, seen: -1 }, this.g.visible ? fade : 0); if (loop) return;
    const t0 = performance.now(); await new Promise(r => { const f = () => { if (j !== this.job) return r(); if (v.currentTime >= Math.min(to, v.duration - .07) || v.ended || performance.now() - t0 > dur + 2500) { v.pause(); return r(); } setTimeout(f, 24); }; f(); });
  }
  tick(dt, now) {
    const { u, cur, prev } = this; u.t.value = now / 1000; if (!cur) return; let ready = true;
    for (const o of [cur, prev]) if (o?.v && !o.ice) { if (o.v.readyState >= 2 && !o.v.seeking) { if (o.v.currentTime !== o.seen) { o.tex.needsUpdate = true; o.seen = o.v.currentTime; } } if (o === cur && !(o.seen >= 0)) ready = false; }
    if (ready && this.mixv < 1) { this.mixv = Math.min(1, this.mixv + dt * 1000 / this.fms); if (this.mixv === 1) { this.free(prev); this.prev = null; } }
    const p = this.prev || cur; u.A.value = p.tex; u.B.value = cur.tex; u.m.value.set(p.k, cur.k, p.v ? 1 : 0, cur.v ? 1 : 0); u.mixv.value = this.prev ? (ready ? ease.io(clamp(this.mixv, 0, 1)) : 0) : 1;
  }
}
