class Snd {
  constructor() {
    this.on = true;
    this.mode = null;
  }
  start() {
    if (this.x) {
      this.x.resume && this.x.resume();
      return;
    }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const x = this.x = new A();
    this.m = x.createGain();
    this.m.gain.value = this.on ? 0.8 : 0;
    const c = x.createDynamicsCompressor();
    c.threshold.value = -14;
    c.ratio.value = 5;
    this.m.connect(c);
    c.connect(x.destination);
    const n = x.sampleRate * 2.6 | 0, b = x.createBuffer(2, n, x.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = b.getChannelData(k);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8);
    }
    const r = x.createConvolver();
    r.buffer = b;
    const rg = x.createGain();
    rg.gain.value = 0.34;
    this.rv = x.createGain();
    this.rv.connect(r);
    r.connect(rg);
    rg.connect(this.m);
    this.mu = x.createGain();
    this.mu.gain.value = 0.42;
    this.mu.connect(this.m);
    this.mu.connect(this.rv);
    this.fx = x.createGain();
    this.fx.gain.value = 0.55;
    this.fx.connect(this.m);
    this.fx.connect(this.rv);
    const nb = x.createBuffer(1, x.sampleRate * 2, x.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.nb = nb;
    this.kc = {};
  }
  // 曲：最初に触れた時から流し、場面が進む時は同じ曲の先へ、なめらかにつなぐ
  async load(u) {
    try {
      this.raw = await (await fetch(u)).arrayBuffer();
    } catch (e) {
    }
  }
  async song(at) {
    const x = this.x;
    if (!x) return;
    const me = this.sid = (this.sid || 0) + 1;
    if (this.cur) {
      const c = this.cur, q = x.currentTime;
      c.g.gain.cancelScheduledValues(q);
      c.g.gain.setValueAtTime(c.g.gain.value, q);
      c.g.gain.linearRampToValueAtTime(0, q + 0.7);
      c.s.stop(q + 0.8);
      this.cur = null;
    }
    if (at < 0) return;
    const t0 = x.currentTime;
    if (!this.buf && this.raw) try {
      this.buf = await new Promise((a, b) => {
        const p = x.decodeAudioData(this.raw.slice(0), a, b);
        p && p.then && p.then(a, b);
      });
    } catch (e) {
    }
    if (!this.buf || me !== this.sid) return;
    const s = x.createBufferSource(), g = x.createGain(), n = x.currentTime;
    s.buffer = this.buf;
    s.connect(g);
    g.connect(this.m);
    g.gain.setValueAtTime(0, n);
    g.gain.linearRampToValueAtTime(0.55, n + (at ? 0.6 : 0.05));
    s.start(n, Math.min(at + n - t0, this.buf.duration - 1));
    this.cur = { s, g };
  }
  set(v) {
    this.on = v;
    if (this.x) {
      this.m.gain.setTargetAtTime(v ? 0.8 : 0, this.x.currentTime, 0.05);
      v && this.x.resume();
    }
  }
  hush(h) {
    if (!this.x) return;
    h ? this.x.suspend() : this.on && this.x.resume();
  }
  noise(t, d, f0, f1, g, q, type, to) {
    const x = this.x, s = x.createBufferSource();
    s.buffer = this.nb;
    s.loop = true;
    const f = x.createBiquadFilter();
    f.type = type || "bandpass";
    f.Q.value = q || 1;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d);
    const a = x.createGain();
    a.gain.setValueAtTime(g, t);
    a.gain.exponentialRampToValueAtTime(8e-4, t + d);
    s.connect(f);
    f.connect(a);
    a.connect(to || this.fx);
    s.start(t, Math.random());
    s.stop(t + d + 0.02);
  }
  tone(t, f, d, g, type, to, f1) {
    const x = this.x, o = x.createOscillator(), a = x.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(f, t);
    f1 && o.frequency.exponentialRampToValueAtTime(f1, t + d * 0.6);
    a.gain.setValueAtTime(0, t);
    a.gain.linearRampToValueAtTime(g, t + 5e-3);
    a.gain.exponentialRampToValueAtTime(6e-4, t + d);
    o.connect(a);
    a.connect(to || this.fx);
    o.start(t);
    o.stop(t + d + 0.05);
  }
  taiko(t, g, to) {
    this.tone(t, 128, 0.75, 0.95 * g, "sine", to, 48);
    this.noise(t, 0.09, 900, 180, 0.5 * g, 0.7, "lowpass", to);
  }
  koto(t, m, g) {
    const x = this.x, f = 440 * Math.pow(2, (m - 69) / 12);
    let b = this.kc[m];
    if (!b) {
      const sr = x.sampleRate, N = Math.round(sr / f), L = sr * 2.1 | 0;
      b = x.createBuffer(1, L, sr);
      const d = b.getChannelData(0), q = new Float32Array(N);
      let p = 0;
      for (let i = 0; i < N; i++) {
        const r = Math.random() * 2 - 1;
        p = p * 0.35 + r * 0.65;
        q[i] = p;
      }
      for (let i = 0; i < L; i++) {
        const j = i % N, k = (i + 1) % N;
        d[i] = q[j];
        q[j] = (q[j] * 0.5 + q[k] * 0.5) * 0.9965;
      }
      for (let i = 0; i < L; i++) d[i] *= Math.min(1, i / 30) * Math.min(1, (L - i) / 2e3);
      this.kc[m] = b;
    }
    const s = x.createBufferSource();
    s.buffer = b;
    const a = x.createGain();
    a.gain.value = g;
    s.connect(a);
    a.connect(this.mu);
    s.start(t);
  }
  pad(t, ms, d, g) {
    const x = this.x;
    for (const m of ms) for (const de of [-5, 6]) {
      const o = x.createOscillator(), f = x.createBiquadFilter(), a = x.createGain();
      o.type = "sawtooth";
      o.frequency.value = 440 * Math.pow(2, (m - 69) / 12);
      o.detune.value = de;
      f.type = "lowpass";
      f.frequency.setValueAtTime(380, t);
      f.frequency.linearRampToValueAtTime(1300, t + d * 0.5);
      f.frequency.linearRampToValueAtTime(420, t + d);
      a.gain.setValueAtTime(0, t);
      a.gain.linearRampToValueAtTime(g, t + d * 0.3);
      a.gain.linearRampToValueAtTime(0, t + d * 1.15);
      o.connect(f);
      f.connect(a);
      a.connect(this.mu);
      o.start(t);
      o.stop(t + d * 1.2);
    }
  }
  lamp(t, m) {
    [m, m + 12].forEach((q, i) => this.tone(t + i * 0.05, 440 * Math.pow(2, (q - 69) / 12), 1.3, 0.075 / (i + 1)));
  }
  meh(t) {
    const x = this.x, d = 0.85, o = x.createOscillator(), e = x.createGain(), lf = x.createOscillator(), lg = x.createGain(), am = x.createGain(), l2 = x.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(190, t);
    o.frequency.linearRampToValueAtTime(236, t + 0.12);
    o.frequency.linearRampToValueAtTime(178, t + d);
    lf.frequency.value = 8.5;
    lg.gain.value = 13;
    lf.connect(lg);
    lg.connect(o.frequency);
    am.gain.value = 0.7;
    l2.gain.value = 0.3;
    lf.connect(l2);
    l2.connect(am.gain);
    e.gain.setValueAtTime(0, t);
    e.gain.linearRampToValueAtTime(0.34, t + 0.06);
    e.gain.setValueAtTime(0.3, t + d * 0.65);
    e.gain.linearRampToValueAtTime(0, t + d);
    [[620, 5, 1], [1550, 8, 0.7], [2600, 9, 0.35]].forEach(([f, q, g]) => {
      const b = x.createBiquadFilter(), a = x.createGain();
      b.type = "bandpass";
      b.frequency.setValueAtTime(f * 0.6, t);
      b.frequency.linearRampToValueAtTime(f, t + 0.13);
      b.Q.value = q;
      a.gain.value = g;
      o.connect(b);
      b.connect(a);
      a.connect(am);
    });
    am.connect(e);
    e.connect(this.fx);
    o.start(t);
    lf.start(t);
    o.stop(t + d);
    lf.stop(t + d);
  }
  play(k) {
    if (!this.x || !this.on) return;
    const t = this.x.currentTime + 0.01, R = Math.random;
    const F = {
      tap: () => {
        this.tone(t, 880, 0.5, 0.14);
        this.tone(t, 1318, 0.6, 0.09);
      },
      meh: () => this.meh(t),
      hoof: () => {
        this.noise(t, 0.1, 500, 130, 0.5, 1.2, "bandpass");
        this.tone(t, 150, 0.12, 0.3, "sine", null, 70);
      },
      gallop: () => {
        for (const q of [0, 0.09, 0.17]) this.tone(t + q, 120 + R() * 30, 0.1, 0.2, "sine", null, 60);
      },
      crack: () => {
        this.taiko(t, 1);
        this.noise(t, 0.22, 5200, 1400, 0.55, 0.8, "highpass");
        for (let i = 0; i < 7; i++) this.tone(t + R() * 0.12, 2200 + R() * 3800, 0.22, 0.05);
      },
      creak: () => {
        for (let i = 0; i < 13; i++) {
          const q = t + 0.05 * i + R() * 0.03;
          this.noise(q, 0.05, 3200 + R() * 3500, 1500, 0.1 + 0.018 * i, 3);
          this.tone(q, 2600 + R() * 3e3, 0.09, 0.025);
        }
      },
      shatter: () => {
        this.taiko(t, 1.15);
        this.noise(t, 1.1, 7e3, 1500, 0.65, 0.5, "highpass");
        for (let i = 0; i < 42; i++) {
          const q = t + Math.pow(R(), 2) * 1.7;
          this.tone(q, 1700 + R() * 5200, 0.25 + R() * 0.5, 0.05 * (1 - (q - t) / 2));
        }
      },
      land: () => {
        this.taiko(t, 0.9);
        this.noise(t, 0.7, 700, 150, 0.25, 0.6, "lowpass");
      },
      sun: () => {
        this.taiko(t, 1);
        this.tone(t, 73.4, 3.2, 0.32, "triangle");
        [293.7, 440, 587.3, 740, 880].forEach((f, i) => this.tone(t + 0.05 * i, f, 3.4, 0.075, "triangle"));
      },
      suzu: () => {
        for (let i = 0; i < 16; i++) {
          const q = t + i * 0.055 + R() * 0.02;
          [3900, 5230, 6410].forEach((f) => this.tone(q, f * (0.97 + R() * 0.06), 0.13, 0.022));
        }
      },
      gather: () => {
        for (let i = 0; i < 24; i++) this.tone(t + i * 0.055 + R() * 0.03, 1200 * Math.pow(2, [0, 2, 4, 7, 9, 12][i % 6] / 12) * (i > 12 ? 2 : 1), 0.35, 0.022);
        this.noise(t, 1.5, 600, 5200, 0.07, 0.8);
      },
      bell: () => [587.3, 880, 1174.7, 1760].forEach((f, i) => this.tone(t, f * (1 + i * 1e-3), 2.6, 0.09 / (i + 1))),
      done: () => [74, 78, 81, 86].forEach((m, i) => this.tone(t + i * 0.09, 440 * Math.pow(2, (m - 69) / 12), 1.6, 0.08)),
      flap: () => {
        this.noise(t, 0.09, 700, 2400, 0.16, 0.9);
        this.tone(t, 180 + R() * 90, 0.09, 0.1, "triangle", null, 110);
      },
      lamp0: () => this.lamp(t, 74),
      lamp1: () => this.lamp(t, 78),
      lamp2: () => this.lamp(t, 81),
      lamp3: () => this.lamp(t, 86),
      sunrise: () => [587.3, 880, 1174.7].forEach((f, i) => this.tone(t + 0.06 * i, f, 3, 0.05, "triangle")),
      paper: () => this.noise(t, 0.2, 1800, 4200, 0.22, 0.7),
      pop: () => [81, 86].forEach((m, i) => this.tone(t + i * 0.08, 440 * Math.pow(2, (m - 69) / 12), 0.7, 0.09))
    };
    F[k] && F[k]();
  }
  music(m) {
    if (!this.x) return;
    const was = this.mode;
    this.mode = m;
    if (m === "stop") {
      this.mode = null;
      clearInterval(this.iv);
      this.iv = null;
      return;
    }
    this.b = 0;
    this.nt = this.x.currentTime + (m === "run" ? 0.55 : 0.05);
    if (!this.iv) this.iv = setInterval(() => this.tick(), 60);
  }
  tick() {
    const x = this.x;
    if (!x || x.state !== "running" || !this.mode) return;
    if (this.nt < x.currentTime - 1) this.nt = x.currentTime + 0.05;
    const Q = { quiet: 0.36, run: 0.178, sun: 0.27, calm: 0.33 }[this.mode];
    while (this.nt < x.currentTime + 0.25) {
      const t = this.nt, b = this.b++, o = this.mode;
      if (o === "quiet") {
        const s = [62, 0, 69, 0, 74, 0, 0, 76, 0, 0, 71, 0, 69, 0, 0, 0];
        const n = s[b % 16];
        n && this.koto(t, n, 0.3);
        if (b % 16 === 0) this.pad(t, [50, 57, 64], 5.2, 0.018);
      }
      if (o === "run") {
        const s = [74, 81, 78, 81, 86, 81, 78, 76, 71, 78, 76, 78, 83, 78, 76, 74, 69, 76, 74, 76, 81, 78, 76, 74, 71, 74, 76, 78, 81, 83, 86, 90];
        this.koto(t, s[b % 32], b % 4 === 0 ? 0.42 : 0.28);
        if (b % 8 === 0) this.taiko(t, 0.42, this.mu);
        if (b % 8 === 5 || b % 8 === 6) this.taiko(t, 0.17, this.mu);
        if (b % 16 === 0) this.pad(t, b % 32 ? [47, 59, 66] : [50, 62, 69], 2.7, 0.03);
      }
      if (o === "sun" || o === "calm") {
        const A = [86, 0, 0, 83, 81, 0, 78, 0, 81, 0, 0, 83, 81, 0, 0, 0, 78, 0, 81, 0, 83, 0, 86, 0, 88, 0, 86, 83, 81, 0, 0, 0, 90, 0, 0, 88, 86, 0, 83, 0, 86, 0, 83, 0, 81, 0, 78, 0, 76, 0, 78, 0, 81, 0, 78, 76, 74, 0, 0, 0, 0, 0, 0, 0], n = A[b % 64];
        const g = o === "sun" ? 1 : 0.62;
        n && this.koto(t, n - (o === "calm" ? 12 : 0), 0.4 * g);
        const ch = [[50, 57, 62, 66], [47, 54, 59, 66], [43, 55, 59, 62], [45, 57, 61, 64]][(b >> 3) % 4];
        if (b % 2 === 0) this.koto(t, ch[(b >> 1) % 4] + 12, 0.17 * g);
        if (b % 8 === 0) {
          this.pad(t, ch.slice(0, 3).map((m) => m + 12), 8 * Q, 0.024 * g);
          if (o === "sun") this.taiko(t, 0.36, this.mu);
        }
      }
      this.nt += Q;
    }
  }
}
