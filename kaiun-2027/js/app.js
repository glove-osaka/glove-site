/* 開運 ― 2027　進行と操作 */
(() => {
  const C = window.NENGA, S = window.Sound, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const stage = $("#stage"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches, Q = new URLSearchParams(location.search);
  const sc = { open: $("#s-open"), awake: $("#s-awake"), walk: $("#s-walk"), door: $("#s-door"), sunrise: $("#s-sun"), finale: $("#s-final"), omikuji: $("#s-omi") };
  let now = "open", W = 1, H = 1, k = 1, run = 0;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  // もう一度見る、で古い進行を止める
  const wait = ms => { const r = run; return new Promise(ok => setTimeout(() => r === run && ok(), ms)); };
  const on = (el, v = true) => (typeof el === "string" ? $(el) : el).classList.toggle("on", v);
  const show = n => { for (const i in sc) on(sc[i], i === n); now = n; };

  /* ---------- 縦書き：1文字ずつ縦に積む ---------- */
  const cells = t => t.split(/([0-9]+)/).flatMap(p => /^[0-9]{2,3}$/.test(p) ? [p] : Card.chars(p)); // 2〜3桁の数字は横に並べる
  const stack = (t, gold) => cells(t).map(c => { const i = document.createElement("i"); i.textContent = c; i.className = "、。，．".includes(c) ? "k" : "ー－〜～―…‥".includes(c) ? "r" : /^[（）()「」『』【】〈〉]$/.test(c) ? "b" : /^[ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]$/.test(c) ? "s" : /^[0-9]{2,3}$/.test(c) ? "n" : ""; if (gold && !i.className) i.className = "gold"; return i; });
  let COLS = [];
  // 挨拶文を組む：宛名、一言、日付、差出人。長い名前や多い列は、収まる大きさへ自動で縮める
  function letter() {
    const v = Card.view(), t = $(".tate"), make = (cls, rows, gold) => { const p = document.createElement("p"); p.className = cls; p.setAttribute("role", "text"); p.setAttribute("aria-label", rows.join("")); rows.forEach(r => { const c = document.createElement("span"), a = stack(r, gold); c.className = "col"; if (!gold) c.style.setProperty("--z", cls === "to" ? Math.min(1, 10.5 / a.length) : cls === "by" ? Math.min(1, 11.5 / a.length) : 1); c.append(...a); p.append(c); }); return p; };
    t.replaceChildren(make("kinga", ["謹賀新年"], true)); if (v.to) t.append(make("to", [v.to]));
    const G = v.std ? [[0, 1], [1, 4], [4, 7], [7, 9]] : [[0, v.rows.length]]; G.forEach(([a, b], i) => t.append(make(i || v.to ? "gap" : "", v.rows.slice(a, b))));
    t.append(make("date", ["令和九年　元旦"])); if (v.by) t.append(make("by", [v.by]));
    COLS = [$(".letter .y"), ...$$(".tate .col")]; fitLetter();
  }
  function fitLetter() { const l = $(".letter"), t = $(".tate"); if (!t || !t.firstChild) return; l.style.removeProperty("--f"); const f = parseFloat(getComputedStyle(t).fontSize), w = [...t.children].reduce((a, e) => a + e.getBoundingClientRect().width + parseFloat(getComputedStyle(e).marginRight || 0), 0), r = Math.min(1, (stage.clientWidth - 22) / w); if (r < 1) l.style.setProperty("--f", (f * r).toFixed(2) + "px"); }
  { const b = $("#big"), t = b.textContent; b.textContent = ""; b.append(...stack(t, true)); }

  /* ---------- 大きさ ---------- */
  function fit() {
    W = stage.clientWidth; H = stage.clientHeight; k = Math.max(W / 756, H / 1344); stage.style.setProperty("--s", k);
    const d = Math.min(devicePixelRatio || 1, 2); fx.width = W * d; fx.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  }
  const toStage = (x, y) => [W / 2 + (x - 378) * k, H / 2 + (y - 672) * k];

  /* ---------- 素材の読み込み（無ければ次の候補へ） ---------- */
  const loaded = {};
  function image(el, list) {
    list = [].concat(list || []); const key = list.join("|");
    return loaded[key] || (loaded[key] = new Promise(ok => {
      let i = 0; const next = () => { if (i >= list.length) { el.removeAttribute("src"); return ok(false); } el.src = list[i++]; };
      el.onload = () => ok(true); el.onerror = next; next();
    }));
  }
  const map = {
    door: { arch: ".arch", left: ".leaf.l img", right: ".leaf.r img", whole: ".whole", crop: ".cat .c0", cat: ".cut .c0", catLit: ".cut .c1", view: ".gate .view" },
    sunrise: { skyNight: ".k0", skyMid: ".k1", skyDawn: ".k2", fgNight: ".f0", fgDawn: ".f1", cloud: ".cloud .p", sheep: ".cloud .h" },
    finale: { bg: ".fbg", crop: ".cat .c0" },
    omikuji: { box: ".case", stick: ".stick" }
  };
  function load(n) {
    const c = C.scenes[n]; if (!c) return Promise.resolve();
    if (map[n]) {
      const fv = $("video", sc[n]); if (fv && c.video && c.video.length && !fv.dataset.i) setVideo(fv, c.video, 0);
      return Promise.all(Object.keys(map[n]).map(i => image($(map[n][i], sc[n]), c[i]))).then(() => {
        const h = $(".cat", sc[n]); if (!h || !$(".c0", h).naturalWidth) return;
        if (on3.catMotion && Cat.make(n, h, calm)) catGo();
      });
    }
    const v = $("video", sc[n]); if (c.video && c.video.length && !v.dataset.i) setVideo(v, c.video, 0);
    return image($("img", sc[n]), c.still);
  }
  function setVideo(v, list, i) { v.dataset.i = i + 1; if (i >= list.length) { v.dataset.bad = 1; v.dispatchEvent(new Event("bad")); return; } v.onerror = () => setVideo(v, list, i + 1); v.preload = "auto"; v.src = list[i]; v.load(); }
  const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);

  // 映像を流す。始まらなければ静止画へ切り替え、途中で止まっても必ず先へ進む
  function film(n, onStart) {
    const s = sc[n], c = C.scenes[n], v = $("video", s), r = run, len = (c.seconds || 6) * 1000;
    s.classList.remove("play", "hold");
    return new Promise(ok => {
      let begun = false, over = false;
      const end = () => { if (over) return; over = true; if (r === run) ok(); };
      const still = () => { if (begun || r !== run) return; begun = true; v.pause(); s.classList.add("hold"); show(n); onStart && onStart(false); setTimeout(end, Math.min(len, 5500)); };
      const start = () => { if (begun || r !== run) return; begun = true; s.classList.add("play"); show(n); onStart && onStart(true); v.onended = end; setTimeout(end, len + 200); setTimeout(end, len + 4000); };
      if (!v.dataset.i || v.dataset.bad || calm) return still();
      v.addEventListener("bad", still, { once: true }); v.muted = true;
      try { v.currentTime = 0; } catch (e) {}
      v.addEventListener("playing", start, { once: true });
      const p = v.play(); if (p) p.catch(() => setTimeout(still, 300));
      setTimeout(still, 6000); // 低速通信の時は待たせない
    });
  }

  /* ---------- 猫を動かす ---------- */
  const on3 = Object.assign({ realSunrise: true, crane: true, fireworks: true, catMotion: true }, C.show); let cr = 0;
  function catGo() { if (!cr) cr = requestAnimationFrame(catTick); }
  function catTick(t) { const c = Cat.get(now); if (c) { if (now === "door") { c.mix = clamp(door * 1.4); c.lift = -door * .05; } if (now === "sunrise") { c.mix = smooth(.12, 1, sun); c.lift = sun * .055; } c.draw(t); } cr = requestAnimationFrame(catTick); }
  // 場面にいる間だけ、決まった間隔で自動の演出を起こす
  function every(n, first, gap, f) { const r = run, go_ = () => { if (r !== run || now !== n) return; if (!document.hidden && f() === false) return; setTimeout(go_, gap * (.8 + Math.random() * .4)); }; setTimeout(go_, first); }

  /* ---------- 金の粒子 ---------- */
  const fx = $("#fx"), g = fx.getContext("2d"); let P = [], air = 0, raf = 0, last = 0;
  const dot = (() => { const c = document.createElement("canvas"); c.width = c.height = 48; const x = c.getContext("2d"), r = x.createRadialGradient(24, 24, 0, 24, 24, 24); r.addColorStop(0, "rgba(255,247,214,1)"); r.addColorStop(.16, "rgba(255,214,128,.95)"); r.addColorStop(.42, "rgba(214,142,48,.28)"); r.addColorStop(1, "rgba(190,110,30,0)"); x.fillStyle = r; x.fillRect(0, 0, 48, 48); return c; })();
  const rnd = (a, b) => a + Math.random() * (b - a);
  function mote(o) { P.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, r: rnd(1.6, 5), t: 0, life: rnd(2.4, 6), a: rnd(.35, 1), w: rnd(0, 6.3), q: rnd(.4, 1.8), foil: Math.random() < .1 }, o)); }
  function burst(x, y, n, f = 1) { if (calm) n = n * .2 | 0; for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), v = rnd(10, 210) * f; mote({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 24, life: rnd(1.2, 3.8), drag: 1.5 }); } go(); }
  function swirl(n) { if (calm) n = 30; for (let i = 0; i < n; i++) { const L = i % 2; mote({ x: L ? rnd(-70, 0) : rnd(W, W + 70), y: rnd(H * .1, H * 1.05), vx: (L ? 1 : -1) * rnd(40, 210), vy: rnd(-130, -20), life: rnd(3, 8), drag: .42, turn: (L ? -1 : 1) * rnd(.15, .75), t: -rnd(0, 2.4) }); } go(); }
  function word(text) { // 金の粒が集まって数字になる
    const c = document.createElement("canvas"), el = $("#year"), st = getComputedStyle(el), b = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); c.width = W; c.height = Math.ceil(b.height);
    const x = c.getContext("2d"); x.font = `800 ${st.fontSize} Mincho,serif`; x.textAlign = "center"; x.textBaseline = "middle"; try { x.letterSpacing = st.letterSpacing; } catch (e) {} x.fillText(text, W / 2 + parseFloat(st.letterSpacing || 0) / 2, c.height * .5);
    const d = x.getImageData(0, 0, c.width, c.height).data, pt = []; for (let j = 0; j < c.height; j += 2) for (let i = 0; i < c.width; i += 2) if (d[(j * c.width + i) * 4 + 3] > 120) pt.push([i, j + b.top - s.top]);
    if (!pt.length) return; const cx = W / 2, cy = H * .46;
    for (let i = 0; i < 850; i++) { const q = pt[Math.random() * pt.length | 0], a = rnd(0, 6.283), R = rnd(10, W * .75); mote({ x: cx, y: cy, home: q, far: [cx + Math.cos(a) * R, cy + Math.sin(a) * R * .8], r: rnd(1.2, 3), life: rnd(4.2, 5.6), dl: rnd(0, .7), a: rnd(.4, .9), foil: false }); } go();
  }
  function go() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  let airDebt = 0, acts = [];
  const act = (sec, f) => { if (calm) return; acts.push({ t: 0, sec, f }); go(); };
  // 流れ星
  const meteor = () => { const x = real ? rnd(W * .6, W * .8) : rnd(W * .35, W * 1.05), y = real ? rnd(H * .14, H * .22) : rnd(H * .02, H * .2), L = real ? W * .34 : rnd(.45, .75) * W; act(1.1, q => { const e = q * q * (3 - 2 * q), x2 = x - L * e, y2 = y + L * .42 * e, tl = .32 * Math.sin(q * 3.14), gr = g.createLinearGradient(x2, y2, x2 + L * tl, y2 - L * .42 * tl); gr.addColorStop(0, "rgba(255,250,230," + Math.sin(q * 3.14) + ")"); gr.addColorStop(1, "rgba(255,210,130,0)"); g.globalAlpha = 1; g.strokeStyle = gr; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 + L * tl, y2 - L * .42 * tl); g.stroke(); g.globalAlpha = Math.sin(q * 3.14); g.drawImage(dot, x2 - 9, y2 - 9, 18, 18); }); };
  // またたく星
  const SKY = Array.from({ length: 34 }, () => [Math.random(), Math.random() * .27, rnd(1.6, 4.4), rnd(.5, 1.7), rnd(0, 6)]);
  const stars = () => act(600, (q, t) => { if (now !== "sunrise") return false; const v = 1 - smooth(.05, .4, sun); if (v <= 0) return; SKY.forEach(([x, y, r, w, f]) => { g.globalAlpha = v * (.45 + .4 * Math.sin(t * w * 2 + f)); g.drawImage(dot, x * W - r, y * H - r, r * 2, r * 2); }); });
  function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t; g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
    if (air && !calm) { airDebt += air * dt; while (airDebt > 1) { airDebt--; mote({ x: rnd(0, W), y: rnd(H * .15, H * 1.03), vx: rnd(-8, 8), vy: rnd(-26, -5), life: rnd(4, 9), a: rnd(.2, .75) }); } }
    P = P.filter(p => {
      p.t += dt; if (p.t < 0) return true; if (p.t > p.life) return false; let al = p.a * smooth(0, .5, p.t) * smooth(p.life, p.life - 1.1, p.t);
      if (p.home) { const e = smooth(.0, 1.1, p.t), h = smooth(.9 + p.dl, 2.3 + p.dl, p.t), z = smooth(3.6, p.life, p.t), sx = W / 2, sy = H * .46; const fx_ = sx + (p.far[0] - sx) * e, fy = sy + (p.far[1] - sy) * e; p.x = fx_ + (p.home[0] - fx_) * h; p.y = fy + (p.home[1] - fy) * h - z * z * 60 * p.q; }
      else { if (p.turn) { const a = p.turn * dt, x = p.vx; p.vx = x * Math.cos(a) - p.vy * Math.sin(a); p.vy = x * Math.sin(a) + p.vy * Math.cos(a); } if (p.drag) { const f = Math.exp(-p.drag * dt); p.vx *= f; p.vy *= f; } p.x += (p.vx + Math.sin(p.t * p.q + p.w) * 9) * dt; p.y += p.vy * dt; }
      al *= .72 + .28 * Math.sin(p.t * 3.1 * p.q + p.w); g.globalAlpha = Math.max(0, al);
      if (p.foil) { g.save(); g.translate(p.x, p.y); g.rotate(p.w + p.t * p.q); g.scale(1, Math.abs(Math.cos(p.t * 2.2 * p.q + p.w)) + .08); g.fillStyle = "#eebf68"; g.fillRect(-p.r * .6, -p.r * .5, p.r * 1.2, p.r); g.restore(); }
      else { const r = p.r * 2.1; g.drawImage(dot, p.x - r, p.y - r, r * 2, r * 2); }
      return true;
    });
    // おみくじの紙は粒子より手前に見せ、文字を読みやすく保つ
    if (now === "omikuji" && drawn && sc.omikuji.classList.contains("read")) { const a = $(".paper").getBoundingClientRect(), b = stage.getBoundingClientRect(); g.clearRect(a.left - b.left, a.top - b.top, a.width, a.height); }
    acts = acts.filter(a => { a.t += dt; return a.t < a.sec && a.f(a.t / a.sec, a.t) !== false; }); g.globalAlpha = 1;
    if (P.length || acts.length || (air && !calm)) raf = requestAnimationFrame(tick); else { raf = 0; g.clearRect(0, 0, W, H); }
  }
  const setAir = v => { air = v; if (v) go(); };

  /* ---------- 肉球（大きな肉球ひとつ＋指球四つ） ---------- */
  const PAW = '<svg viewBox="0 0 100 96"><path d="M50 45c13 0 27 17 27 31 0 9-6 13-13 13-6 0-9-3-14-3s-8 3-14 3c-7 0-13-4-13-13 0-14 14-31 27-31z"/><ellipse cx="15" cy="46" rx="9.5" ry="13.5" transform="rotate(-24 15 46)"/><ellipse cx="36" cy="21" rx="10" ry="15" transform="rotate(-7 36 21)"/><ellipse cx="64" cy="21" rx="10" ry="15" transform="rotate(7 64 21)"/><ellipse cx="85" cy="46" rx="9.5" ry="13.5" transform="rotate(24 85 46)"/></svg>';
  function paw(box, x, y, w, h, rot = 0, delay = 0) { const e = document.createElement("div"); e.className = "pw"; e.style.cssText = `left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;--r:rotate(${rot}deg);animation-delay:${delay}ms`; e.innerHTML = PAW; box.append(e); return e; }

  /* ---------- 扉の連続画像（指の動きで進める） ---------- */
  function Seq(cv, conf) {
    const x = cv.getContext("2d"), o = { im: [], ok: 0, live: false, n: conf ? conf.count : 0 };
    o.load = () => {
      if (!conf || o.go || calm) return; o.go = true; const n = o.n, order = [n - 1]; for (const st of [5, 1]) for (let i = 0; i < n; i += st) if (!order.includes(i)) order.push(i);
      let k = 0; const next = () => { if (k >= n) return; const i = order[k++], im = new Image(); im.onload = () => { (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { o.im[i] = im; o.ok++; next(); }); }; im.onerror = next; im.src = conf.path + String(i).padStart(2, "0") + ".webp"; }; next(); next(); next();
    };
    o.ready = () => o.n > 0 && o.ok >= Math.ceil(o.n / 5) + 1 && !!o.im[0] && !!o.im[o.n - 1];
    const near = (i, d) => { while (i >= 0 && i < o.n) { if (o.im[i]) return i; i += d; } return -1; };
    o.draw = (v, ease = .8) => { const f = Math.pow(v, ease) * (o.n - 1), a = near(Math.floor(f), -1), b = near(Math.ceil(f), 1); x.globalAlpha = 1; if (a >= 0) x.drawImage(o.im[a], 0, 0, 648, 1152); if (b >= 0 && b !== a) { x.globalAlpha = a < 0 ? 1 : (f - a) / (b - a); x.drawImage(o.im[b], 0, 0, 648, 1152); } };
    return o;
  }
  const RC = C.scenes.real || {}, seq = Seq($(".seq"), C.scenes.door.frames), sunSeq = Seq($(".seq2"), RC.frames), exitV = $(".exit"), gazeV = $(".gaze"), sheepV = $(".sheepv"), turnV = $(".turnv");
  let real = false; // 初日の出を本物の映像で進めているか
  const vid = (v, list) => { if (list && list.length && !v.dataset.i && !calm) setVideo(v, list, 0); };
  function loadSeq() { seq.load(); vid(exitV, C.scenes.door.exit); }
  function loadReal() { if (!on3.realSunrise) return; sunSeq.load(); vid(gazeV, RC.gaze); }
  // 映像を始める。始まらなければ false
  const startV = (v, ms = 2500) => !v.dataset.i || v.dataset.bad ? Promise.resolve(false) : within(new Promise(ok => { v.addEventListener("playing", () => ok(true), { once: true }); v.muted = true; try { v.currentTime = 0; } catch (e) {} const p = v.play(); if (p) p.catch(() => ok(false)); }), ms).then(x => !!x);
  function drawSeq(v) {
    if (!seq.live) { if (!seq.ready() || v > .3) return; seq.live = true; }
    sc.door.classList.toggle("real", v > .012); sc.door.classList.remove("old"); $(".seq").style.opacity = smooth(.004, .05, v); if (v > .004) seq.draw(v);
  }

  /* ---------- 三　扉 ---------- */
  let door = 0, doorTo = 0, doorDone = null, sun = 0, sunTo = 0, sunDone = null, anim = 0;
  const setDoor = v => { door = v; drawSeq(v); if (!seq.live) sc.door.classList.toggle("old", v > .002); sc.door.style.setProperty("--p", v); $(".seam").classList.toggle("off", v > .015); $(".flood").style.opacity = v ? .35 + .6 * smooth(0, .5, v) : 0; };
  const setSun = v => {
    sun = v; if (real) { $(".seq2").classList.toggle("on", v > .004); if (v > .004) sunSeq.draw(v, .85); return; } const s = sc.sunrise.style; s.setProperty("--sy", 190 - v * 232 + "px"); s.setProperty("--so", smooth(0, .12, v));
    $(".k1").style.opacity = smooth(0, .5, v); $(".k2").style.opacity = smooth(.42, 1, v); $(".f1").style.opacity = smooth(.12, 1, v);
    $(".rays").style.opacity = smooth(.38, 1, v) * .85; $(".flare").style.opacity = Math.exp(-Math.pow((v - .56) / .13, 2)) * .95;
  };
  function follow() { // 指の動きに、わずかに遅れてなめらかに追う
    let busy = false;
    if (now === "door" && Math.abs(doorTo - door) > .0008) { setDoor(door + (doorTo - door) * (doorDone ? .16 : .045)); S.creak(.09); busy = true; } else if (now === "door" && doorTo === 1 && door > .99) setDoor(1);
    if (now === "sunrise" && Math.abs(sunTo - sun) > .0008) { setSun(sun + (sunTo - sun) * (sunDone ? .16 : .04)); busy = true; }
    anim = busy ? requestAnimationFrame(follow) : 0;
  }
  const moveOn = () => { if (!anim) anim = requestAnimationFrame(follow); };
  const pushDoor = v => { if (!doorDone) return; doorTo = clamp(v); if (doorTo > .8) { doorTo = 1; const f = doorDone; doorDone = null; f(); } moveOn(); };
  const pushSun = v => { if (!sunDone) return; sunTo = clamp(v); if (sunTo > .86) { sunTo = 1; const f = sunDone; sunDone = null; f(); } moveOn(); };

  /* ---------- 指の操作 ---------- */
  let d0 = null;
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button,a,.paper")) return; d0 = { x: e.clientX, y: e.clientY, d: doorTo, s: sunTo, id: e.pointerId, t: Date.now() }; try { stage.setPointerCapture(e.pointerId); } catch (_) {} });
  stage.addEventListener("pointermove", e => {
    if (!d0 || e.pointerId !== d0.id) return; const dx = e.clientX - d0.x, dy = d0.y - e.clientY; if (Math.hypot(dx, dy) > 9) d0.moved = true; if (!d0.moved) return;
    if (now === "door") pushDoor(d0.d + Math.abs(dx) / (W * .62)); if (now === "sunrise") pushSun(d0.s + dy / (H * .46));
  });
  const up = e => { if (!d0) return; const a = d0; d0 = null; if (!a.moved && e.type === "pointerup" && Date.now() - a.t < 600) tap(e.clientX, e.clientY); };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  document.addEventListener("touchmove", e => { if (!e.target.closest(".paper,#form")) e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", e => { if (now === "door" && /^Arrow(Left|Right)$/.test(e.key)) pushDoor(doorTo + .14); if (now === "sunrise" && e.key === "ArrowUp") pushSun(sunTo + .12); });
  $(".guide button", sc.door).onclick = () => { pushDoor(1); }; $(".guide button", sc.sunrise).onclick = () => { pushSun(1); };

  /* ---------- 五　隠し演出：猫 ---------- */
  let taps = [], vt = 0;
  function tap(px, py) {
    const a = now === "finale" && sc.finale.classList.contains("play") ? C.scenes.finale.catArea : real && now === "sunrise" ? RC.catArea : (C.catArea || {})[now]; if (!a) return; const s = stage.getBoundingClientRect(), x = px - s.left, y = py - s.top, [l, t] = toStage(a[0], a[1]);
    if (x < l || y < t || x > l + a[2] * k || y > t + a[3] * k) return;
    const n = Date.now(); taps = taps.filter(i => n - i < 2600).concat(n); if (taps.length === 1 || taps.length % 3 === 0) S.meow(); else S.step();
    const cc = Cat.get(now); if (cc) cc.react(); if (now === "finale") Pose.touch(); const e = paw($("#paws"), x, y - 6, 46, 44, rnd(-24, 24)); setTimeout(() => e.remove(), 1800); burst(x, y, 7, .35);
    if (taps.length >= 5) { taps = []; const v = $("#voice"); v.textContent = "今年もよろしくお願いするニャ。"; on(v); clearTimeout(vt); vt = setTimeout(() => on(v, false), 3600); S.meow(); }
  }

  /* ---------- 八　共有 ---------- */
  function shareUrl() {
    if (C.publicUrl) return C.publicUrl;
    if (!/^https?:$/.test(location.protocol) || /claudeusercontent|claude\.ai|^localhost$|^127\./.test(location.hostname) || self !== top) return "";
    return location.origin + location.pathname.replace(/index\.html$/, "");
  }
  let tt; const toast = m => { const t = $("#toast"); t.textContent = m; on(t); clearTimeout(tt); tt = setTimeout(() => on(t, false), 3200); };
  const copy = async u => { try { await navigator.clipboard.writeText(u); return true; } catch (e) { const i = document.createElement("textarea"); i.value = u; i.style.cssText = "position:fixed;opacity:0;font-size:16px"; document.body.append(i); i.select(); i.setSelectionRange(0, 99999); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} i.remove(); return ok; } };
  const NOT = "ただいま試作版です。公開後の正式URLで共有できます。";
  $$(".share").forEach(b => { const c = document.createElement("button"), r = document.createElement("button"); c.type = r.type = "button"; c.className = "mk"; c.textContent = "名前を入れて送る"; c.onclick = Card.open; r.textContent = "もう一度見る"; r.onclick = replay; b.append(c, r); });
  // できあがりを見る：挨拶の場面から、その場で再生する
  Card.init({ url: shareUrl, not: NOT, copy, preview() { $$(".mk").forEach(e => { e.textContent = "この内容で送る"; }); reset(); S.start(); $("#seed").classList.add("go"); letter(); finale(true); } }); letter();
  $("#snd").onclick = () => { const v = !S.on; S.setOn(v); $("#snd").setAttribute("aria-pressed", v); };

  /* ---------- 進行 ---------- */
  function reset() {
    run++; Show.stop(); acts = []; on("#dusk", false); on("#big", false); d0 = null; door = doorTo = sun = sunTo = 0; doorDone = sunDone = null; setDoor(0); setSun(0); setAir(0); P = [];
    $$(".line,.guide,.foot,.letter .on,#year,#voice,#toast").forEach(e => e.classList.remove("on", "late")); sc.door.classList.remove("through", "done"); $(".cloud").classList.remove("go"); $(".paws").innerHTML = ""; sc.door.classList.remove("real", "from", "join"); [exitV, gazeV, sheepV, turnV, $(".seq2")].forEach(e => { e.classList.remove("on"); if (e.pause) e.pause(); }); seq.live = false; real = false; sc.sunrise.classList.remove("real");
    sc.omikuji.classList.remove("read", "special"); $("#box").classList.remove("shake", "out"); $("#seed").classList.remove("go"); drawn = false; S.bright(false);
    $$(".film").forEach(f => { $$("video", f).forEach(v => v.pause()); }); sc.finale.classList.remove("play"); Pose.stop();
  }
  function replay() { reset(); on("#omiMsg", false); show("open"); $("#seed").focus({ preventScroll: true }); }

  let walked = false;
  async function begin() {
    if ($("#seed").classList.contains("go")) return; run++; $("#seed").classList.add("go"); S.start(); S.drum(.5); S.bell();
    // iPhoneの省電力時にも後の動画を流せるよう、最初の操作の中で許可を取る
    const wv = $("video", sc.walk); load("walk"); if (wv.dataset.i && !wv.dataset.bad && !calm) { const p = wv.play(); if (p) p.then(() => { if (now !== "walk") wv.pause(); }).catch(() => {}); }
    if (!calm) word("2027"); else burst(W / 2, H * .46, 60);
    await wait(calm ? 300 : 2300); on("#year"); setAir(5); await wait(1300); on("#wake"); load("door");
    await wait(4200); on("#year", false); on("#wake", false); await wait(700);
    await film("awake", () => { S.sweep(3, 260, 2400, .05); setTimeout(() => now === "awake" && S.bell(.1, 587), 2300); });
    setAir(3);
    await film("walk", live => {
      loadSeq(); setTimeout(loadReal, 3500); setTimeout(() => now === "walk" && on($(".line", sc.walk)), 400); setTimeout(() => on($(".line", sc.walk), false), 4500); walked = live; [210, 450, 690, 980].forEach(t => setTimeout(() => now === "walk" && S.bell(.035, 900), t));
      (live ? [1350, 2080, 2880, 3870, 4780, 5360, 5860, 6280, 6740, 7100, 7600, 8150] : [900, 1800, 2700, 3600]).forEach((t, i) => setTimeout(() => { if (now !== "walk") return; S.step(); if (!live) { const [x, y] = toStage(320 + (i % 2) * 110, 850 + i * 62), e = paw($("#paws"), x, y, 60, 24); setTimeout(() => e.remove(), 1800); } }, t));
    });
    await within(load("door"), 9000); await wait(0); on($(".line", sc.walk), false); load("sunrise").then(() => load("finale"));
    if (walked) { // 歩いてきた映像の構図のまま受け継ぎ、ゆっくり引く
      sc.door.classList.add("from", "join"); show("door"); [[370, 1296, 48], [443, 1227, 43], [363, 1171, 39]].forEach(([x, y, w]) => paw($(".paws"), x, y, w * 1.25, w * .56).classList.add("pre")); await wait(650); sc.door.classList.remove("from");
    } else show("door");
    if (!walked)
    [[352, 1318, 104], [416, 1282, 92], [350, 1248, 82], [408, 1218, 73]].forEach(([x, y, w], i) => { paw($(".paws"), x, y, w, w * .36, 0, 700 + i * 420); setTimeout(() => now === "door" && S.step(), 700 + i * 420); });
    await wait(walked ? 1300 : 1500); on($(".line", sc.door)); await wait(900);
    // 待っている間も、扉が内側から光にたたかれ、ひとりでにわずかに開く
    every("door", 2600, 5200, () => { if (!doorDone) return false; if (d0 || door > .03) return; doorTo = .055; moveOn(); S.drum(.28); S.wing(.05); const [x, y] = toStage(379, 700); burst(x, y, 34, .55); setTimeout(() => { if (doorDone && !d0 && doorTo < .06) { doorTo = 0; moveOn(); } }, 750); });
    const dg = $(".guide", sc.door); on(dg); setTimeout(() => dg.classList.add("late"), 3500);
    await new Promise(ok => { const r = run; doorDone = () => r === run && ok(); });
    on(dg, false); dg.classList.remove("late"); S.openDone(); setAir(16); $("#stage").classList.add("quake"); setTimeout(() => $("#stage").classList.remove("quake"), 800); burst(W / 2, H * .5, 90, 1.5); if (!calm) Show.gush(sc.door, $(".vig", sc.door)); S.boom(.5);
    if (seq.live || seq.ready()) { // 本物の映像の扉：開ききったら、猫が外へ歩き出す
      for (let i = 0; i < 40 && door < .985; i++) await wait(80); sc.door.classList.add("done"); on($(".line", sc.door), false); setAir(5);
      const go2 = await startV(exitV); await wait(0); if (go2) { exitV.classList.add("on"); [1250, 1750, 2350, 2900].forEach(t => setTimeout(() => now === "door" && S.step(), t)); }
      await within(load("sunrise"), 9000); await wait(go2 ? 3300 : 1200);
      if (go2 && on3.realSunrise && sunSeq.ready()) { real = true; sc.sunrise.classList.add("real"); sunSeq.draw(0); if (await startV(gazeV, 1500)) gazeV.classList.add("on"); else $(".seq2").classList.add("on"); await wait(0); }
    } else { await wait(1700); sc.door.classList.add("done"); on($(".line", sc.door), false); await within(load("sunrise"), 9000); await wait(2300); }
    vid(sheepV, RC.sheep); vid(turnV, RC.turn); setAir(3);
    if (!real) { sc.door.classList.add("through"); await wait(1500); } show("sunrise"); S.bright(true); if (!real) stars(); every("sunrise", 1500, 4200, () => { if (sun > .3) return false; meteor(); });
    every("sunrise", 5200, 5200, () => { if (!sunDone) return false; if (d0 || sun > .02) return; sunTo = .11; moveOn(); setTimeout(() => { if (sunDone && !d0 && sunTo < .12) { sunTo = 0; moveOn(); } }, 1700); });
    await wait(real ? 1100 : 2200); on($(".line", sc.sunrise)); await wait(800);
    const sg = $(".guide", sc.sunrise); on(sg); setTimeout(() => sg.classList.add("late"), 3500);
    await new Promise(ok => { const r = run; sunDone = () => r === run && ok(); });
    on(sg, false); sg.classList.remove("late"); S.sun(); setAir(9); await wait(real ? 1100 : 2200); on($(".line", sc.sunrise), false);
    load("omikuji"); load("finale"); const canFly = !calm && on3.crane && Show.warm();
    const fly = async () => { // 朝日から、黄金の鶴が飛び立つ
      setAir(0); on("#dusk"); S.sweep(2.4, 200, 1800, .09); S.drum(.6); await wait(900); S.chord([294, 440, 587, 880, 1175], .16, .24);
      for (let i = 1; i < 7; i++) setTimeout(() => now === "sunrise" && S.wing(.03 + i * .018), i * 880);
      let at; if (real) { const [x, y] = toStage(...RC.sunAt); at = [x / W * 2 - 1, 1 - y / H * 2]; }
      const c = Show.crane(stage, $("#fx"), real ? 5.7 : 6.2, at); await wait(real ? 4300 : 4700); S.sweep(1.5, 900, 5000, .14); await c; await wait(0);
    };
    if (real) {
      if (await startV(sheepV)) { await wait(0); sheepV.classList.add("on"); S.chord([392, 494, 587, 784], .3, .14); await wait(4300); }
      await wait(0); if (canFly) await fly(); const tv = await startV(turnV); await wait(0);
      if (tv) { turnV.classList.add("on"); on("#dusk", false); burst(W * .6, H * .5, 120, 1.6); S.bell(.13, 587); setAir(10); await wait(1500); S.chord([294, 392, 440, 587], .4, .14); await wait(4900); } else on("#dusk", false);
    } else {
      await wait(200); $(".cloud").classList.add("go"); await wait(4600);
      if (canFly) await fly(); else { swirl(260); setAir(22); S.sweep(3, 500, 4200, .07); await wait(1300); }
    }
    finale(true);
  }
  // 文字「謹賀新年」の形を、花火の粒が集まる目標にする
  function bigPoints() {
    const e = $("#big"), b = e.getBoundingClientRect(), s = stage.getBoundingClientRect(), st = getComputedStyle(e), f = parseFloat(st.fontSize), c = document.createElement("canvas"); c.width = Math.ceil(b.width); c.height = Math.ceil(b.height); const x = c.getContext("2d"), o = [];
    x.font = `800 ${f}px Mincho,"Hiragino Mincho ProN",serif`; x.textAlign = "center"; x.textBaseline = "middle"; [..."謹賀新年"].forEach((ch, i) => x.fillText(ch, c.width / 2, c.height / 2 + (i - 1.5) * f)); const d = x.getImageData(0, 0, c.width, c.height).data;
    for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) if (d[(j * c.width + i) * 4 + 3] > 130) o.push([(b.left - s.left + i) / W * 2 - 1, 1 - (b.top - s.top + j) / H * 2]); return o;
  }
  const idle = () => { every("finale", 2500, 5200, () => { const L = Math.random() < .5; for (let i = 0; i < 46; i++) mote({ x: L ? rnd(-50, 0) : rnd(W, W + 50), y: rnd(H * .5, H * .78), vx: (L ? 1 : -1) * rnd(50, 170), vy: rnd(-90, -30), life: rnd(3, 6), drag: .35, turn: (L ? -1 : 1) * rnd(.2, .6), t: -rnd(0, 1.1) }); go(); }); };
  // ご挨拶は、おみくじの後でも、いつでも全文を読める
  $("#back").onclick = () => { if ("activeElement" in document && document.activeElement) document.activeElement.blur(); on("#big", false); COLS.forEach(e => on(e)); show("finale"); setAir(8); on($(".foot", sc.finale)); idle(); };
  // 挨拶文が出そろった後、猫が寝そべる（動画が無ければ座ったまま）
  async function lieDown() {
    const v = $("video", sc.finale); if (!v.dataset.i || calm || !await startV(v)) return; await wait(0); sc.finale.classList.add("play"); const r = run; v.addEventListener("ended", () => r === run && Pose.start(), { once: true });
    await within(new Promise(ok => { const t = setInterval(() => { if (r !== run || v.currentTime > 6.3 || v.ended) { clearInterval(t); ok(); } }, 150); }), 8000); await wait(0); S.meow(); await wait(400);
  }
  // 寝そべった猫をさわると、姿勢に合った動画が順番に流れる。前の動画を下に残し、次を重ねて切れ目なくつなぐ
  const Pose = (() => {
    const c = C.scenes.finale, L = $$(".lv", sc.finale); let pose = null, cur = null, busy = false, turn = {}, z = 1, autoN = 0, timer = 0, gen = 0;
    const abs = u => new URL(u, location.href).href;
    const get = u => { let v = L.find(e => e.dataset.u === u && e !== cur); if (!v) { v = L.filter(e => e !== cur).sort((a, b) => (a.dataset.t || 0) - (b.dataset.t || 0))[0]; v.classList.remove("on"); v.dataset.u = u; v.src = abs(u); v.load(); } v.dataset.t = ++z; return v; };
    async function play(u, loop) {
      const g = gen, v = get(u); v.loop = loop; v.muted = true; v.classList.remove("on"); v.style.zIndex = 0; try { if (v.currentTime) v.currentTime = 0; } catch (e) {}
      const ok = await within(new Promise(done => { v.addEventListener("timeupdate", () => done(true), { once: true }); v.addEventListener("error", () => done(false), { once: true }); const p = v.play(); if (p) p.catch(() => done(false)); }), 4000);
      if (g !== gen) { v.pause(); return null; } if (!ok) { v.pause(); return null; }
      const old = cur; cur = v; L.forEach(e => e.style.zIndex = e === v ? 1 : 0); void v.offsetWidth; v.classList.add("on"); setTimeout(() => { if (old && old !== cur && g === gen) { old.classList.remove("on"); old.pause(); } }, 320); return v;
    }
    const act = () => { const a = c.poses[pose].acts; return a[(turn[pose] || 0) % a.length]; };
    async function idle(p) { const g = gen; pose = p; const v = await play(c.poses[p].idle, true); if (g !== gen) return; busy = false; if (v) setTimeout(() => { if (g === gen && !busy) get(act().video); }, 500); arm(); }
    function arm() { clearTimeout(timer); if (c.auto && autoN < c.autoMax) timer = setTimeout(() => { if (now === "finale" && !document.hidden) { autoN++; touch(true); } else arm(); }, c.auto * 1000); }
    async function touch(self) {
      if (!pose || busy) return; busy = true; clearTimeout(timer); if (!self) { autoN = 0; on($(".touch"), false); } const g = gen, a = act(); turn[pose] = (turn[pose] || 0) + 1; const v = await play(a.video, false); if (g !== gen) return; if (!v) { busy = false; return arm(); }
      get(c.poses[a.next].idle); v.addEventListener("ended", () => g === gen && idle(a.next), { once: true });
    }
    return { start() { if (c.poses) { busy = true; idle(c.start).then(() => { if (pose && cur) on($(".touch")); }); } }, touch, stop() { gen++; on($(".touch"), false); pose = cur = null; busy = false; turn = {}; autoN = 0; clearTimeout(timer); L.forEach(v => { v.pause(); v.classList.remove("on"); }); }, resume() { if (cur && cur.paused && !cur.ended) { const p = cur.play(); if (p) p.catch(() => {}); } }, get state() { return pose + (busy ? "*" : ""); } };
  })();
  async function finale(full) {
    await within(load("finale"), 8000); if (Card.made && document.fonts && document.fonts.load) { const v = Card.view(); await within(document.fonts.load("600 16px MinchoW", v.to + v.rows.join("") + v.by).catch(() => {}), 2500); } fitLetter(); sc.finale.classList.remove("play"); Pose.stop(); show("finale"); on("#dusk", false); S.bell(.12, 587);
    if (!calm && on3.fireworks && Show.warm()) { // 金の花火。最後の一発が「謹賀新年」になる
      if (document.fonts && document.fonts.load) await within(document.fonts.load('800 60px Mincho', "謹賀新年").catch(() => {}), 1500);
      await wait(200); const fl = $(".flash"), sh = [[0, -.42, .52, .36], [.4, .46, .66, .32], [.8, 0, .50, .50]]; sh.forEach(s => setTimeout(() => now === "finale" && S.sweep(.95, 700, 2600, .06), s[0] * 1000));
      Show.fireworks(sc.finale, $(".front", sc.finale), sh, bigPoints(), (i, x, y) => { fl.style.setProperty("--fx", (x + 1) * 50 + "%"); fl.style.setProperty("--fy", (1 - y) * 50 + "%"); fl.classList.remove("go"); void fl.offsetWidth; fl.classList.add("go"); S.boom(i === 2 ? .95 : .6); });
      await wait(3350); on("#big"); S.chord([294, 440, 587, 740, 880, 1175], .12, .28); S.bell(.16, 880); await wait(2100); on("#big", false); await wait(450);
    } else await wait(1500);
    // 一列ずつ、ゆっくり浮かび上がり、そのまま残る
    const step = Math.min(850, 7600 / COLS.length); for (const [i, e] of COLS.entries()) { on(e); await wait(i === 0 ? 350 : i === 1 ? 1200 : step); }
    setAir(8); idle(); await wait(900); await lieDown(); on($(".foot", sc.finale));
  }

  /* ---------- 七　おみくじ ---------- */
  let drawn = false, hits = 0, lastA = null, lastHit = 0, sensor = false;
  function motion(e) {
    const a = e.accelerationIncludingGravity || e.acceleration; if (!a || a.x == null) return; sensor = true;
    if (lastA) { const d = Math.abs(a.x - lastA.x) + Math.abs(a.y - lastA.y) + Math.abs(a.z - lastA.z), t = Date.now(); if (d > 17) { hits = t - lastHit < 900 ? hits + 1 : 1; lastHit = t; if (hits >= 3 && now === "omikuji") draw(); } }
    lastA = { x: a.x, y: a.y, z: a.z };
  }
  $("#toOmi").onclick = async () => {
    // iPhoneは、ボタンを押した時にだけ動きセンサーの許可を求められる
    const D = window.DeviceMotionEvent; let ask = null; try { if (D && D.requestPermission) ask = D.requestPermission(); } catch (e) {}
    const hook = () => window.addEventListener("devicemotion", motion); if (ask) ask.then(s => s === "granted" && hook()).catch(() => {}); else if (D) hook();
    S.start(); load("omikuji"); hits = 0; show("omikuji"); setAir(6); $("#omiMsg").textContent = "箱を振るか、タップしてください。"; if (!drawn) every("omikuji", 2600, 4200, () => { if (drawn) return false; const b = $("#box"); b.classList.remove("stir"); void b.offsetWidth; b.classList.add("stir"); S.step(); burst(W / 2, H * .36, 16, .4); }); setTimeout(() => on("#omiMsg", !drawn), 800);
    if (ask) await ask.catch(() => {}); setTimeout(() => { if (!sensor && !drawn) $("#omiMsg").textContent = "箱をタップしてください。"; }, 1300);
  };
  $("#box").onclick = () => draw();
  function pick() { const l = C.fortunes, w = Q.get("fortune"), f = w && l.find(i => i.name === w); if (f) return f; let n = Math.random() * l.reduce((a, i) => a + i.weight, 0); return l.find(i => (n -= i.weight) < 0) || l[0]; }
  async function draw() {
    if (drawn || now !== "omikuji") return; drawn = true; const f = pick(), b = $("#box"); on("#omiMsg", false); S.rattle(); b.classList.remove("stir"); b.classList.add("shake"); if (navigator.vibrate) try { navigator.vibrate([40, 60, 40]); } catch (e) {}
    await wait(1200); b.classList.remove("shake"); b.classList.add("out"); S.bell(.16, f.special ? 880 : 740); burst(W / 2, H * .34, f.special ? 160 : 34, .8);
    await wait(1500); const s = $("#slip"); $(".name", s).replaceChildren(...stack(f.name)); $(".name", s).setAttribute("aria-label", f.name); $(".msg", s).textContent = f.message; const dl = $("dl", s); dl.textContent = "";
    [["仕事運", f.work], ["金運", f.money], ["人とのご縁", f.people], ["健康運", f.health]].forEach(([a, c]) => { const d = document.createElement("div"), t = document.createElement("dt"), e = document.createElement("dd"); t.textContent = a; e.textContent = c; d.append(t, e); dl.append(d); });
    $(".paper").scrollTop = 0; sc.omikuji.classList.toggle("special", !!f.special); sc.omikuji.classList.add("read");
    if (f.special) { S.openDone(); swirl(420); setAir(46); for (let i = 0; i < 4; i++) setTimeout(() => now === "omikuji" && burst(rnd(W * .15, W * .85), rnd(H * .15, H * .6), 90, 1.2), i * 650); } else if (f.name === "猫吉") S.meow();
    await wait(1500); on($(".foot", sc.omikuji));
  }

  /* ---------- 開始 ---------- */
  addEventListener("resize", () => { fit(); fitLetter(); }); if (window.visualViewport) visualViewport.addEventListener("resize", fit);
  document.addEventListener("visibilitychange", () => { if (document.hidden) return; const s = sc[now], v = s && $("video", s); if (v && s.classList.contains("play") && v.paused && !v.ended) { const p = v.play(); if (p) p.catch(() => {}); } if (now === "finale") Pose.resume(); if (now === "sunrise" && gazeV.classList.contains("on") && gazeV.paused) { const p = gazeV.play(); if (p) p.catch(() => {}); } });
  if (/[?&]scene=/.test(location.search)) window.__pose = () => Pose.state;
  fit(); reset(); $("#seed").onclick = begin; load("awake");
  if (document.fonts && document.fonts.load) document.fonts.load('800 40px Mincho', "2027").catch(() => {});
  // 確認用：?scene=door など、途中の場面から始められる
  const j = Q.get("scene") || window.NENGA_SCENE;
  if (j && sc[j] && j !== "open") load(j).then(() => { if (j === "finale") finale(true); else { show(j); if (j === "door") { loadSeq(); on($(".line", sc.door)); on($(".guide", sc.door)); doorDone = () => {}; } if (j === "sunrise") { on($(".line", sc.sunrise)); on($(".guide", sc.sunrise)); sunDone = () => $(".cloud").classList.add("go"); } if (j === "omikuji") on("#omiMsg"); } });
})();
