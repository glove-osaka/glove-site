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
{
  let fit2 = function() {
    if (N) {
      const r = stage.getBoundingClientRect();
      if (r.width) {
        N.resize(r.width, r.height);
        place2();
      }
    }
  }, place2 = function() {
    if (!N || !N.L) return;
    const h = N.phh / 2, L = N.L;
    $("who").style.top = Math.max(58, h * (1 - (L.by + L.bs * 1.24)) - 46) + "px";
    $("hint").style.top = Math.min(N.phh - 40, h * (1 - L.by) + 22) + "px";
    $("sea").style.top = h * (1 - (L.dy - L.ds * 0.62)) + 4 + "px";
    const t = $("tips").style;
    if (L.over) {
      t.left = "14px";
      t.right = "38%";
      t.textAlign = "left";
      t.bottom = (N.isAfter ? Math.max(76, h * (L.fy + 1 + L.fs * 0.3) - 34) : 74) + "px";
    } else {
      t.left = "calc(50% + 160px)";
      t.right = "0";
      t.textAlign = "center";
      t.bottom = "10px";
    }
  }, hint2 = function(s) {
    $("hint").textContent = s;
    $("hint").classList.toggle("on", !!s);
  }, loop2 = function(t) {
    if (!run) return;
    requestAnimationFrame(loop2);
    if (window.__manual) return;
    const d = Math.min(0.05, (t - last) / 1e3 || 0.016);
    const gap = t - last;
    last = t;
    try {
      N.step(d);
      N.render();
    } catch (e) {
      console.error(e);
      return light2();
    }
    if (++frames === 4 && black2()) return light2();
    if (frames > 5 && gap < 1e3) {
      slow = slow * 0.95 + gap * 0.05;
      if (slow > 48 && frames - cut0 > 40 && N.R.getPixelRatio() > 0.8) {
        cut0 = frames;
        N.R.setPixelRatio(Math.max(0.75, N.R.getPixelRatio() * 0.72));
        N.pw && N.R.setSize(N.pw, N.phh, false);
        N.dU.px.value = N.phh * N.R.getPixelRatio() / 2 * N.D;
        slow = 20;
      }
    }
  }, black2 = function() {
    try {
      const g = N.R.getContext(), w = g.drawingBufferWidth, h = g.drawingBufferHeight, b = new Uint8Array(w * 4);
      let m = 0;
      for (let k = 1; k < 12; k++) {
        g.readPixels(0, h * k / 12 | 0, w, 1, g.RGBA, g.UNSIGNED_BYTE, b);
        for (let i = 0; i < b.length; i += 16) m = Math.max(m, b[i], b[i + 1], b[i + 2]);
      }
      return m < 14;
    } catch (e) {
      return false;
    }
  }, watchGl2 = function() {
    $("cv").addEventListener("webglcontextlost", () => {
      const f = () => {
        if (document.hidden) return setTimeout(f, 1e3);
        if (!N || N.R.getContext().isContextLost()) light2();
      };
      setTimeout(f, 1800);
    });
  }, sea2 = function(v) {
    const e = $("sea");
    e.classList.remove("on");
    if (v) {
      e.textContent = v;
      e.className = v.length > 1 ? "long" : "";
      void e.offsetWidth;
      e.classList.add("on");
    }
  }, tick2 = function() {
    if (!N || stage.hidden) return;
    if (N.state === "idle") $("who").textContent = N.isAfter ? "新しい年になりました" : "新年まで " + (N.force === false && Date.now() >= NEWYEAR ? "あと少し" : left());
    if (N.state === "letter") $("tips").innerHTML = N.isAfter ? "<span>羊に触れると運勢、</span><span>手紙に触れると裏の絵</span>" : `<span>新年まで ${left()}</span><br><span>このハガキは年越しと共に年賀状に変わります。</span><br><span>年を越したら、再度開いてみて下さい</span>`;
  }, light2 = function() {
    const d = cur, af = curF;
    run = false;
    N = null;
    ready = null;
    try {
      snd.music("stop");
    } catch (e) {
    }
    const c = $("cv"), n = document.createElement("canvas");
    n.id = "cv";
    c.parentNode.replaceChild(n, c);
    stage.hidden = true;
    $("ld").classList.add("off");
    LIGHT.show(d, { after: af, back: preview ? () => openMaker2() : () => $("reply").onclick(), backText: preview ? "編集に戻る" : "お返しを送る" });
  }, omikuji2 = function() {
    const f = N.isAfter ? FORTUNES[Math.random() * FORTUNES.length | 0] : ["感謝", "一年間おつかれさまでした。来年の運勢は、年が明けてからのお楽しみです"], o = $("omi");
    o.hidden = true;
    void o.offsetWidth;
    o.children[0].textContent = f[0];
    o.children[1].textContent = f[1];
    setTimeout(() => {
      o.hidden = false;
      snd.play("pop");
    }, 420);
    clearTimeout(omiT);
    omiT = setTimeout(() => o.hidden = true, 5200);
  }, pickRel2 = function(r) {
    const o1 = S.m && !RELS.some((q) => preM(q.id).some((m) => m[1] === S.m)), o2 = S.m2 && !RELS.some((q) => q.m.some((m) => m[1] === S.m2));
    S.rel = r.id;
    S.hon = r.hon;
    S.g = PRE[r.id][0];
    S.g2 = r.g;
    if (!o1) S.m = PRE[r.id][1][1];
    if (!o2) S.m2 = r.m[0][1];
    say2(o1 || o2 ? "書き換えた文面はそのまま残しています。文例のボタンを押すと入れ替わります。" : "");
  }, say2 = function(t) {
    $("msg").textContent = t || "";
  }, fill2 = function() {
    for (const k of F) if ($(k).value !== S[k]) $(k).value = S[k];
    chips("rels", RELS, (r) => r.id === S.rel, pickRel2);
    chips("greets", PREG.map((g) => ({ n: g })), (g) => g.n === S.g, (g) => {
      S.g = g.n;
      side = 0;
    });
    chips("tpls", preM(S.rel).map((m) => ({ n: m[0], m: m[1] })), (x) => x.m === S.m, (x) => {
      S.m = x.m;
      side = 0;
      say2("");
    });
    chips("greets2", GREETS.map((g) => ({ n: g.t })), (g) => g.n === S.g2, (g) => {
      S.g2 = g.n;
      side = 1;
    });
    chips("tpls2", rel().m.map((m) => ({ n: m[0], m: m[1] })), (x) => x.m === S.m2, (x) => {
      S.m2 = x.m;
      side = 1;
      say2("");
    });
    chips("dirs", [{ n: "たて書き", v: 1 }, { n: "よこ書き", v: 0 }], (x) => x.v === S.v, (x) => S.v = x.v);
    upd2();
  }, upd2 = function() {
    $("onc").hidden = S.hon !== "御中";
    $("to").placeholder = S.hon === "御中" ? "株式会社 山田商店" : "山田 花子";
    $("mc").textContent = `${S.m.length}／200文字`;
    $("mc2").textContent = `${S.m2.length}／200文字`;
    $("gnote").hidden = !(rel().formal && GREETS.some((g) => g.short && g.t === S.g2));
    chips("sides", [{ n: "年内に開いた時", v: 0 }, { n: "年明けに開いた時", v: 1 }], (x) => x.v === side, (x) => side = x.v);
    $("play").textContent = side ? "年明けの動きを確かめる" : "年内の動きを確かめる";
    $("line").href = "https://line.me/R/share?text=" + encodeURIComponent((S.to ? S.to + (S.hon || "") + "へ\n" : "") + "年越しのご挨拶をお届けします。鐘に触れてみてください。年が明けてからもう一度開くと、羊年のご挨拶に変わります。\n" + linkOf(card()));
    try {
      localStorage.setItem("toshikoshi2027", JSON.stringify(S));
    } catch (e) {
    }
    clearTimeout(pt);
    pt = setTimeout(() => {
      const c = card(), d = __spreadProps(__spreadValues({}, c), { g: side ? c.g2 : c.g, m: side ? c.m2 : c.m, d: side ? "令和九年 元旦" : "令和八年 師走" }), f = () => {
        $("vnote").hidden = !drawLetter(d, $("pv")).auto;
      };
      f();
      loadFonts(c).then(f);
    }, 140);
  }, openMaker2 = function() {
    LIGHT.close();
    LIGHT.ready();
    if (location.hash === "#mihon") history.replaceState(null, "", "#make");
    run = false;
    snd.music("stop");
    cur = null;
    stage.hidden = true;
    maker.hidden = false;
    fill2();
  }, route2 = function() {
    const d = decodeCard(location.hash);
    if (d) {
      received = d;
      show(d);
    } else if (location.hash === "#mihon") show(__spreadValues({}, SAMPLE), true, true);
    else if (stage.hidden || !preview) openMaker2();
  };
  var fit = fit2, place = place2, hint = hint2, loop = loop2, black = black2, watchGl = watchGl2, sea = sea2, tick = tick2, light = light2, omikuji = omikuji2, pickRel = pickRel2, say = say2, fill = fill2, upd = upd2, openMaker = openMaker2, route = route2;
  const $ = (i) => document.getElementById(i), stage = $("stage"), maker = $("maker");
  const snd = new Snd();
  let N = null, ready = null, run = false, curF = null, frames = 0, slow = 20, cut0 = 0, preview = false, cur = null, last = 0, received = null;
  const claudeHost = /claude/.test(location.hostname);
  const pageUrl = () => PAGE_URL && (claudeHost || !/^https?:/.test(location.protocol)) ? PAGE_URL : location.href.split("#")[0];
  const linkOf = (d) => pageUrl() + "#" + encodeCard(d);
  const left = () => {
    let m = Math.max(0, Math.ceil((NEWYEAR - Date.now()) / 6e4));
    const d = m / 1440 | 0, h = m % 1440 / 60 | 0;
    m %= 60;
    return d ? `あと${d}日と${h}時間` : h ? `あと${h}時間${m}分` : `あと${m}分`;
  };
  setInterval(tick2, 15e3);
  async function show(d, isPrev, isDemo, force) {
    cur = d;
    curF = force == null ? null : force;
    preview = !!isPrev;
    LIGHT.close();
    LIGHT.wait();
    maker.hidden = true;
    stage.hidden = false;
    scrollTo(0, 0);
    $("ld").classList.remove("off");
    $("end").hidden = $("tips").hidden = true;
    $("omi").hidden = true;
    $("skip").hidden = true;
    $("back").hidden = !isPrev;
    hint2("");
    $("who").textContent = "";
    $("sr").textContent = "";
    $("home").hidden = true;
    $("back").textContent = isDemo ? "挨拶状を作る" : "編集に戻る";
    $("reply").textContent = isDemo ? "挨拶状を作る" : isPrev ? "編集に戻る" : "お返しを送る";
    try {
      if (!N) {
        N = new Toshikoshi($("cv"), snd);
        ready = N.load((p) => {
          LIGHT.prog();
          $("ld").style.setProperty("--p", p * 100 + "%");
        });
        watchGl2();
      }
      await Promise.all([ready, Promise.race([loadFonts(d).catch(() => 0), new Promise((r) => setTimeout(r, 5e3))])]);
    } catch (e) {
      console.error(e);
      return light2();
    }
    if (cur !== d || LIGHT.isOn()) return;
    Object.assign(N.on, {
      idle() {
        sea2("");
        hint2("鐘に、そっと触れてください");
        $("end").hidden = $("tips").hidden = true;
        $("home").hidden = true;
        $("skip").hidden = true;
        tick2();
      },
      show() {
        hint2("");
        $("who").textContent = "";
        $("end").hidden = $("tips").hidden = true;
        $("skip").hidden = false;
      },
      season(v) {
        sea2(v);
      },
      thanks() {
        sea2(N.isAfter ? "昨年は\nありがとうございました" : "一年間\nありがとうございました");
        setTimeout(() => sea2(""), 3e3);
      },
      letter() {
        hint2("");
        sea2("");
        $("who").textContent = "";
        $("skip").hidden = true;
        $("end").hidden = $("tips").hidden = false;
        $("home").hidden = preview && N.pw < 400;
        tick2();
        const c = N.d;
        $("sr").textContent = [c.g, c.co, (c.to || "") + (c.hon || ""), c.m, c.d, c.fco, c.from, c.ex].filter(Boolean).join("。");
      }
    });
    N.force = force == null ? null : force;
    N.src = N.d = d;
    fit2();
    N.go("idle");
    N.th = [];
    window.__card = N;
    if (!run) {
      run = true;
      last = performance.now();
      requestAnimationFrame(loop2);
    }
    frames = 0;
    LIGHT.ready();
    $("ld").classList.add("off");
    setTimeout(() => {
      if (cur === d && !document.hidden && !stage.hidden && !frames) light2();
    }, 7e3);
  }
  LIGHT.stop = () => {
    if (cur) light2();
    else LIGHT.show();
  };
  let omiT;
  stage.addEventListener("pointermove", (e) => {
    if (N && N.pw) {
      N.tx = (e.clientX / N.pw - 0.5) * 2;
      N.ty = (e.clientY / N.phh - 0.5) * 2;
    }
  });
  stage.addEventListener("click", (e) => {
    if (!N || !N.L || e.target.closest("button")) return;
    snd.start();
    if (!$("omi").hidden) {
      $("omi").hidden = true;
      return;
    }
    if (N.tap(e.clientX, e.clientY) === "sheep") {
      N.bow();
      omikuji2();
    }
  });
  addEventListener("keydown", (e) => {
    if (!stage.hidden && (e.key === "Enter" || e.key === " ") && e.target === document.body) {
      e.preventDefault();
      snd.start();
      N && N.tap(-1, -1);
    }
  });
  $("snd").onclick = () => {
    const v = !snd.on;
    snd.set(v);
    $("snd").textContent = v ? "音 入" : "音 切";
    $("snd").setAttribute("aria-pressed", v);
  };
  $("skip").onclick = () => N.skip();
  $("again").onclick = () => {
    $("omi").hidden = true;
    snd.music("stop");
    N.go("idle");
  };
  $("back").onclick = () => openMaker2();
  $("reply").onclick = () => {
    if (!preview && received) {
      S.to = received.from || "";
      S.co = received.fco || "";
      S.from = received.to || "";
      S.fco = received.co || "";
      S.hon = "様";
      fill2();
    }
    openMaker2();
  };
  document.addEventListener("visibilitychange", () => snd.hush(document.hidden));
  addEventListener("resize", () => {
    clearTimeout(fit2.t);
    fit2.t = setTimeout(fit2, 120);
  });
  const S = { rel: "client", to: "", hon: "様", co: "", g: "", m: "", g2: "", m2: "", from: "", fco: "", ex: "", v: 1 };
  let side = 0;
  const F = ["to", "hon", "co", "g", "m", "g2", "m2", "from", "fco", "ex"];
  const rel = () => RELS.find((r) => r.id === S.rel) || RELS[0], preM = (id) => PRE[id].slice(1);
  const chips = (id, a, on, cb) => {
    const b = $(id);
    b.textContent = "";
    b.append(...a.map((x) => {
      const e = document.createElement("button");
      e.type = "button";
      e.textContent = x.n;
      e.setAttribute("aria-pressed", !!on(x));
      e.onclick = () => {
        cb(x);
        fill2();
      };
      return e;
    }));
  };
  let pt;
  const card = () => {
    const d = {};
    for (const k of KEYS) d[k] = S[k];
    for (const k of ["to", "co", "g", "g2", "from", "fco", "ex"]) d[k] = d[k].trim();
    for (const k of ["m", "m2"]) d[k] = d[k].replace(/\s+$/, "");
    return d;
  };
  $("hon").append(...HONS.map((h) => new Option(h || "なし", h)));
  for (const k of F) $(k).addEventListener("input", () => {
    S[k] = $(k).value;
    if (k === "g" || k === "m") side = 0;
    if (k === "g2" || k === "m2") side = 1;
    /^[gm]/.test(k) ? (clearTimeout(fill2.t), fill2.t = setTimeout(fill2, 250), upd2()) : upd2();
  });
  $("f").addEventListener("submit", (e) => e.preventDefault());
  const need = () => false;
  $("play").onclick = () => {
    snd.start();
    show(card(), true, false, !!side);
  };
  $("demo").onclick = () => {
    snd.start();
    show(__spreadValues({}, SAMPLE), true, true, false);
  };
  $("demo2").onclick = () => {
    snd.start();
    show(__spreadValues({}, SAMPLE), true, true, true);
  };
  $("line").onclick = (e) => {
    if (need()) e.preventDefault();
  };
  $("copy").onclick = async () => {
    if (need()) return;
    const u = linkOf(card());
    $("url").value = u;
    try {
      await navigator.clipboard.writeText(u);
      say2("リンクをコピーしました。メールやメッセージに貼り付けて送れます。");
    } catch (e) {
      $("url").hidden = false;
      $("url").select();
      say2("下のリンクを長押ししてコピーしてください。");
    }
  };
  try {
    Object.assign(S, JSON.parse(localStorage.getItem("toshikoshi2027") || "{}"));
  } catch (e) {
  }
  if (!S.m) pickRel2(RELS[0]);
  addEventListener("hashchange", route2);
  route2();
}
