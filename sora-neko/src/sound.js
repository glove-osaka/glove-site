// 音。最初のタップで有効にし、鳴らせない端末では音なしで進む
import { store } from './util.js';
const DIR = 'assets/';
export class Sound {
  constructor() { this.buf = {}; this.on = store.get('sound', true); this.vol = store.get('vol', .8); }
  start() {
    if (!this.ctx) try {
      const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C();
      this.main = this.ctx.createGain(); this.main.connect(this.ctx.destination); this.bg = this.ctx.createGain(); this.bg.gain.value = .0001; this.bg.connect(this.main); this.level();
    } catch { return; }
    this.ctx.resume?.().catch(() => {});
  }
  level() { if (this.main) this.main.gain.setTargetAtTime(this.on ? this.vol : 0, this.ctx.currentTime, .05); }
  toggle(v = !this.on) { this.on = v; store.set('sound', v); this.level(); }
  volume(v) { this.vol = v; store.set('vol', v); this.level(); }
  raw(n) { return this.buf[n] ||= fetch(DIR + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); }
  async get(n) { const b = await this.raw(n); if (!b || !this.ctx) return null; if (b instanceof AudioBuffer) return b; try { const a = await new Promise((r, x) => this.ctx.decodeAudioData(b.slice(0), r, x)); this.buf[n] = Promise.resolve(a); return a; } catch { return null; } }
  async se(n, g = 1, rate = 1) { const t = performance.now(), b = await this.get(n); if (!b || performance.now() - t > 700) return; const s = this.ctx.createBufferSource(), v = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = rate; v.gain.value = g; s.connect(v); v.connect(this.main); s.start(); }
  async music(n, len, g = .42) {
    const b = await this.get(n); if (!b) return; this.stop();
    const s = this.src = this.ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .09; s.loopEnd = .09 + len; s.connect(this.bg); s.start(0, .09);
    this.bg.gain.setValueAtTime(.0001, this.ctx.currentTime); this.bg.gain.linearRampToValueAtTime(g, this.ctx.currentTime + 2.5);
  }
  stop() { try { this.src?.stop(); } catch { /* 停止済み */ } this.src = null; }
  hide(h) { if (this.ctx) h ? this.ctx.suspend?.() : this.ctx.resume?.(); }
}
// 曲どうしを重ねて切り替える・風の音の強さを変える
Sound.prototype.cross = async function (n, len, g = .5, fade = 1.6, loop = true) {
  const k = this.want = n, b = await this.get(n); if (!b || !this.ctx || this.want !== k) return; const c = this.ctx, t = c.currentTime;
  if (this.now) { const o = this.now; o.v.gain.cancelScheduledValues(t); o.v.gain.setValueAtTime(o.v.gain.value, t); o.v.gain.linearRampToValueAtTime(.0001, t + fade); try { o.s.stop(t + fade + .1); } catch { /* 停止済み */ } }
  const s = c.createBufferSource(), v = c.createGain(); s.buffer = b; s.loop = loop; s.loopStart = .09; s.loopEnd = .09 + len; v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(g, t + fade * .6); s.connect(v); v.connect(this.main); s.start(0, .09); this.now = { s, v, n };
};
Sound.prototype.wind = async function (g) { const b = await this.get('wind'); if (!b || !this.ctx) return; if (!this.w) { const s = this.ctx.createBufferSource(), v = this.ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .09; s.loopEnd = 3.55; v.gain.value = 0; s.connect(v); v.connect(this.main); s.start(0, .09); this.w = { s, v }; } this.w.v.gain.setTargetAtTime(g, this.ctx.currentTime, .5); };
Sound.prototype.quiet = function () { this.want = null; if (this.now) { try { this.now.s.stop(); } catch { /* 停止済み */ } this.now = null; } if (this.w) this.w.v.gain.value = 0; };
