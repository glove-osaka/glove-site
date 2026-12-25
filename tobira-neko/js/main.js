(function () {
  "use strict";
  var C = window.CARD_CONFIG, $ = function (i) { return document.getElementById(i); }, stage = $("stage"), scene = $("scene");
  var card, data, T, cc, view, snd, state = "none", backTo = "cover", timers = [], personal = false, warmed = false;
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function toast(s) { var t = $("toast"); t.textContent = s; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 1900); }

  /* 9:16の場面を、縦長でも横長でも足りない所が出ないように置く */
  function fit() {
    var W = innerWidth, H = innerHeight, r = 9 / 16, w = W / H > .72 ? H * r : Math.max(W, H * r), h = w / r, vw = Math.min(W, w), vh = Math.min(H, h);
    stage.style.width = vw + "px"; stage.style.height = vh + "px"; scene.style.width = w + "px"; scene.style.height = h + "px";
    stage.style.setProperty("--w", vw + "px"); stage.style.setProperty("--sh", h + "px"); var oy = h > vh ? (vh - h) * .78 : 0; scene.style.top = oy + h / 2 + "px"; stage.style.setProperty("--oy", oy + "px"); if (state === "back") fitText();  /* 画面が短い時は、猫の足元が見えるよう上側を多めに隠す */
  }
  addEventListener("resize", fit);

  function set(d) {
    data = d; card = window.CARDS[d.card]; T = card.text;
    document.title = T.title + "｜Webカード";
    var who = function (n) { return n ? n + (d.honor ? " " + d.honor : "") : ""; };
    $("f-to").textContent = who(d.to); $("f-title").textContent = T.title;
    $("s-title").textContent = ""; $("s-title").setAttribute("aria-label", T.sky || ""); Array.from(T.sky || "").forEach(function (c, i) { var x = document.createElement("span"); x.textContent = c; x.style.transitionDelay = i * .32 + "s"; $("s-title").appendChild(x); }); $("s-year").textContent = T.skyYear || ""; $("s-msg").textContent = CardLink.preset(d.card, d.type).sky || T.skyMsg || "";
    $("f-year").textContent = T.year; $("f-msg").textContent = d.front; $("f-from").textContent = d.from; $("f-tap").textContent = T.tap;
    $("b-to").textContent = who(d.to); $("b-msg").textContent = d.back; $("b-from").textContent = d.from;
    $("back").dataset.size = d.size; $("back").dataset.align = d.align;
    $("open").setAttribute("aria-label", T.tap); $("skip").textContent = T.skip; $("letter").textContent = T.letter; $("touch").setAttribute("aria-label", T.touch);
    $("b-cat").textContent = T.toCat; $("b-again").textContent = T.again; $("b-line").textContent = T.line; $("b-copy").textContent = T.copy; $("credit").textContent = T.credit;
    var url = CardLink.base() + "#" + CardLink.make(d); $("b-line").href = "https://line.me/R/share?text=" + encodeURIComponent(T.share + "\n" + url);
    $("b-copy").onclick = function () { copy(url); };
    if ($("cover").getAttribute("src") !== card.img.cover) { $("cover").src = card.img.cover; $("back-img").src = card.img.back; $("bg0").src = card.img.bg; $("opening").src = card.opening; $("bg").src = card.bgLoop; }
    var b = card.cat.box, t = card.cat.touch; ["left", "top", "width", "height"].forEach(function (k, i) { $("cat").style[k] = b[i] + "%"; $("touch").style[k] = t[i] + "%"; });
    if (!snd) snd = new CardSound(card.audio, C.volume);
    soundOn(d.sound); if (d.sound) { snd.fetch("opening", card.audio.opening); snd.fetch("paper", card.audio.paper); }
  }
  function copy(s) {
    function old() { var a = document.createElement("textarea"); a.value = s; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); toast(ok ? "コピーしました" : "コピーできませんでした"); }
    try { navigator.clipboard.writeText(s).then(function () { toast("コピーしました"); }, old); } catch (e) { old(); }
  }
  window.cardCopy = copy;
  function soundOn(v) { snd.set(v); $("sound").setAttribute("aria-pressed", v); $("sound").setAttribute("aria-label", v ? "音を消す" : "音を出す"); }

  /* ── 表紙 ── */
  function cover() {
    timers.forEach(clearTimeout); timers = []; state = "cover"; stage.dataset.scene = "cover"; $("sky").classList.remove("on"); autoDone = false; lastTouch = 0; if (cc) cc.touched = false;
    if (cc) cc.stop(); if (view) view.opacity = 0;
    ["purr", "bgm", "wind"].forEach(function (k) { snd.stop(k, .5); }); if (snd.op) { try { snd.op.g.gain.setTargetAtTime(0, snd.ctx.currentTime, .1); } catch (e) {} snd.op = null; }
    var v = $("opening"); v.pause(); try { v.currentTime = 0; } catch (e) {} v.classList.remove("on"); $("bg").pause();
    $("back").hidden = true; $("letter").hidden = true; $("skip").hidden = true; $("touch").hidden = true; $("hint").classList.remove("on"); $("open").hidden = false; $("c-make").hidden = !C.showMaker || personal;
  }

  /* ── 扉がひらく ── */
  function open_() {
    if (state !== "cover") return; state = "opening"; $("open").hidden = true; $("c-make").hidden = true; snd.unlock(); if (data.sound || snd.on) snd.play("paper", card.audio.paper, C.volume.paper);
    stage.dataset.scene = "leave";
    var v = $("opening"), started = false, over = false, slow = later(function () { hint(T.waiting); }, 900), giveUp = later(end, 25000);
    function begin() {
      if (started || over) return; started = true; clearTimeout(slow); clearTimeout(giveUp); hint(""); v.classList.add("on"); stage.dataset.scene = "opening"; $("skip").hidden = false; warm();
      var tk = snd.tk = {}; snd.play("opening", card.audio.opening, C.volume.opening, function () { return v.currentTime; }).then(function (n) { if (!n) return; if (snd.tk !== tk || state !== "opening") { n.n.stop(); return; } snd.op = n; });
    }
    function end(skip) {
      if (over || state !== "opening") return; over = true; v.removeEventListener("ended", end); v.ontimeupdate = null; $("skip").hidden = true; clearTimeout(slow); clearTimeout(giveUp);
      if (skip === true && snd.op) { snd.op.g.gain.setTargetAtTime(0, snd.ctx.currentTime, .25); snd.op = null; }
      room(skip === true || !started);
    }
    v.onplaying = function () { if (FR) v.requestVideoFrameCallback(begin); else begin(); if (started && snd.on) snd.sleep(false); };
    v.onwaiting = function () { if (started && !over) snd.sleep(true); }; v.onerror = function () { end(false); };
    v.addEventListener("ended", end, { once: true }); $("skip").onclick = function () { end(true); }; v.ontimeupdate = function () { if (v.currentTime > 14 && $("bg").preload !== "auto") { $("bg").preload = "auto"; $("bg").load(); } };
    var p = v.play(); if (p) p.catch(function (e) { if (e.name !== "AbortError") end(false); });
  }
  var FR = "requestVideoFrameCallback" in HTMLVideoElement.prototype;

  function warm() { if (warmed) return; warmed = true; cats(); ["settle", "idle", "ear", "look", "stand"].reduce(function (p, c) { return p.then(function () { return cc.load(c); }); }, Promise.resolve());
    if (snd.on) ["bgm", "wind", "purr"].forEach(function (k) { snd.fetch(k, card.audio[k]); }); card.audio.meow.forEach(function (u, i) { snd.fetch("meow" + i, u); }); }

  function cats() {
    if (cc) return; view = new CatView($("cat"));
    var cfg = Object.assign({}, C, { clips: card.cat.clips, idleFps: card.cat.idleFps, idlePose: card.cat.idlePose });
    cc = window.CAT = new CatController(cfg, $("pool"), view, function (ev, d) {
      if (ev === "state") {
        $("touch").hidden = /^(init|settle|hold)$/.test(d); if (d === "idle" && state === "room") { finale(); $("letter").hidden = false; snd.loop("purr", card.audio.purr, card.audio.purrEvery, C.volume.purr, 3); }
      }
      if (ev === "arrive") arrive();       if (ev === "refused") { hint(T.resume); stage.addEventListener("pointerup", function () { hint(""); cc.show(cc.cur, 0).catch(function () {}); }, { once: true }); }
      if (ev === "react") { if (Math.random() < (C.meow[d] || 0)) later(function () { meow(); }, d === "stand" ? 5200 : 900); }
    });
    (function loop(t) { requestAnimationFrame(loop); if (!document.hidden) view.draw(t); })(0); setInterval(function () { if (!document.hidden && state === "room") cc.tick(); }, 250);
    if (!view.ok) { var im = new Image(); im.src = card.img.catStill; im.id = "still"; im.alt = ""; im.style.cssText = $("cat").style.cssText; $("cat").after(im); }
  }
  function meow() { var i = Math.floor(Math.random() * card.audio.meow.length); snd.play("meow" + i, card.audio.meow[i], C.volume.meow); }

  /* ── 富士山の見える部屋 ── */
  function room(quick) {
    state = "room"; stage.dataset.scene = "room"; warm(); var b = $("bg"), p = b.play(); if (p) p.catch(function () {});
    function show() { b.classList.add("on"); $("opening").classList.remove("on"); }
    if (quick) $("opening").classList.remove("on"); if (FR) b.requestVideoFrameCallback(show); else later(show, 400);
    snd.sleep(false); snd.loop("bgm", card.audio.bgm, card.audio.bgmEvery, C.volume.bgm, quick ? 2.5 : .6); snd.loop("wind", card.audio.wind, card.audio.windEvery, C.volume.wind, 2);
    later(function () { cc.toSettle(); }, quick ? 500 : card.catLightAt * 1000);
  }
  /* 光が満ちて、その中に猫が現れる */
  function arrive() { var g = $("glow"), t0; g.classList.remove("on"); void g.offsetWidth; g.classList.add("on"); view.opacity = 0;
    (function up(t) { t0 = t0 || t; var k = Math.min(1, Math.max(0, (t - t0 - 420) / 620)); view.opacity = k * k * (3 - 2 * k); if (k < 1 && state === "room") requestAnimationFrame(up); })(performance.now()); later(function () { if (card.audio.light) snd.play("light", card.audio.light, .4); }, 0); }
  /* 左上のボタンに気づかない人のために、挨拶を読み終わるころ、自動で裏面へ移る。猫とあそんでいる間は移らない */
  var lastTouch = 0, autoDone = false;
  function autoLetter(sec) {
    if (!C.autoLetter.on || autoDone) return;
    later(function go() {
      if (autoDone || state !== "room") return; var left = C.autoLetter.quietSec * 1000 - (performance.now() - lastTouch);
      if (lastTouch && left > 0) return later(go, left + 50); if (document.hidden || cc.state !== "idle" || cc.holding) return later(go, 400); back();
    }, sec * 1000);
  }
  /* 締めくくり：猫が寝そべったら、空に新年の言葉が一文字ずつ浮かぶ。操作の案内はその後に出す */
  function finale() {
    function ask() { if (state === "room" && cc.state === "idle" && !cc.touched) hint(T.hint); }
    if ($("sky").classList.contains("on") || !T.sky) { ask(); return; }
    later(function () { if (state !== "room" && state !== "back") return; $("sky").classList.add("on"); if (card.audio.light) snd.play("light", card.audio.light, .4); later(ask, 5200); autoLetter(C.autoLetter.afterSec); }, 700);
  }
  function hint(s) { var h = $("hint"); if (s) h.textContent = s; h.classList.toggle("on", !!s); }

  /* ── 猫とのふれあい ── */
  (function () {
    var t = $("touch"), st = null;
    function spark(e) { var r = stage.getBoundingClientRect(), s = document.createElement("i"); s.className = "spark"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px"; stage.appendChild(s); setTimeout(function () { s.remove(); }, 700); }
    function react(kind) { var n = cc.react(kind); if (n) { cc.touched = true; hint(""); cc.on("react", n); } return n; }
    t.addEventListener("pointerdown", function (e) { lastTouch = performance.now(); snd.unlock(); st = { x: e.clientX, y: e.clientY, d: 0 }; try { t.setPointerCapture(e.pointerId); } catch (x) {} });
    t.addEventListener("pointermove", function (e) { if (!st) return; st.d += Math.abs(e.clientX - st.x) + Math.abs(e.clientY - st.y); st.x = e.clientX; st.y = e.clientY;
      if (st.d > 46) { if (!st.s) { st.s = true; cc.touched = true; hint(""); snd.level("purr", C.volume.purrStroke, .5); } if (st.d - (st.l || 0) > 60) { st.l = st.d; spark(e); } } });
    function up(e) {
      if (!st) return; lastTouch = performance.now(); var s = st; st = null; if (s.s) { later(function () { snd.level("purr", C.volume.purr, 2.5); }, 2500); if (s.d > 420) react("head"); return; } if (e.type === "pointercancel") return;
      var r = scene.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100, h = card.cat.head; if (react(x > h[0] && x < h[0] + h[2] && y > h[1] && y < h[1] + h[3] ? "head" : "body")) spark(e);
    }
    t.addEventListener("pointerup", up); t.addEventListener("pointercancel", up);
    t.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); lastTouch = performance.now(); react("body"); } });
  })();

  /* ── 裏面 ── */
  /* 長い文章は、枠に収まるまで少しずつ小さくする。それでも長ければ指で送って読める */
  function fitText() { var e = $("paper"), k = 1; do { e.style.setProperty("--k", k); k -= .04; } while (e.scrollHeight > e.clientHeight + 1 && k > .7); }
  function back() { autoDone = true; var b = $("back"); b.hidden = false; fitText(); void b.offsetWidth; b.classList.add("on"); state = "back"; snd.play("paper", card.audio.paper, C.volume.paper); hint(""); $("letter").hidden = true; $("touch").hidden = true; snd.level("bgm", C.volume.bgm * .7, 1); later(function () { if (state === "back" && cc) { cc.pause(); $("bg").pause(); } }, 750); }
  function toCat() { var b = $("back"); snd.play("paper", card.audio.paper, C.volume.paper); cc.resume().catch(function () {}); var p = $("bg").play(); if (p) p.catch(function () {}); state = "room"; b.classList.remove("on"); later(function () { b.hidden = true; }, 700); $("letter").hidden = false; $("touch").hidden = false; snd.level("bgm", C.volume.bgm, 1); if (!cc.touched) later(function () { if (state === "room") hint(T.hint); }, 900); }
  $("open").onclick = open_; $("letter").onclick = back; $("b-cat").onclick = toCat;
  $("b-again").onclick = function () { $("back").classList.remove("on"); cc.paused = false; cover(); };
  $("sound").onclick = function () { snd.unlock(); var v = !snd.on; soundOn(v); if (v && state === "room") { snd.loop("bgm", card.audio.bgm, card.audio.bgmEvery, C.volume.bgm, 1); snd.loop("wind", card.audio.wind, card.audio.windEvery, C.volume.wind, 1); } };

  document.addEventListener("visibilitychange", function () {
    if (stage.hidden) return; var z = document.hidden; if (snd.ctx) snd.sleep(z);
    if (z) { $("opening").pause(); $("bg").pause(); if (cc) cc.pause(); }
    else { if (state === "opening") $("opening").play().catch(function () {}); if (state === "room") { var p = $("bg").play(); if (p) p.catch(function () {}); cc.resume().catch(function () {}); } }
  });

  /* ── 表示の切り替え：#make は作成画面、#c-… は個別カード ── */
  function route() {
    var h = location.hash, m = h === "#make"; $("make").hidden = !m; stage.hidden = m; document.documentElement.classList.toggle("making", m);
    if (m) { if (snd && state !== "none") cover(); window.CardMaker($("make"), preview, closeMaker); return; }
    var r = CardLink.read(h); personal = !!r; $("to-make").hidden = true; stage.classList.remove("pv"); start(r || CardLink.fill({ from: C.siteFrom }));
  }
  function start(d) { set(d); fit(); cover(); }
  function preview(d) { personal = true; $("make").hidden = true; stage.hidden = false; document.documentElement.classList.remove("making"); $("to-make").hidden = false; stage.classList.add("pv"); start(d); }
  $("to-make").onclick = function () { cover(); snd.sleep(true); $("to-make").hidden = true; stage.classList.remove("pv"); $("back").classList.remove("on"); $("make").hidden = false; stage.hidden = true; document.documentElement.classList.add("making"); };
  /* 作成画面を開く。受け取った人も、自分のカードを作れる */
  function openMaker() { $("back").classList.remove("on"); cover(); if (snd.ctx) snd.sleep(true); $("to-make").hidden = true; stage.classList.remove("pv"); $("make").hidden = false; stage.hidden = true; document.documentElement.classList.add("making"); scrollTo(0, 0); window.CardMaker($("make"), preview, closeMaker); }
  function closeMaker() { document.documentElement.classList.remove("making"); if (location.hash === "#make") { location.hash = ""; return; } $("make").hidden = true; stage.hidden = false; start(data); }
  if (C.showMaker) { var a = document.createElement("button"); a.type = "button"; a.id = "b-make"; a.textContent = "自分もカードを作る（無料）"; a.onclick = openMaker; $("credit").before(a); $("c-make").onclick = openMaker; }
  addEventListener("hashchange", route); route(); window.NENGA = { state: function () { return state; }, sound: function () { return snd; } };
})();
