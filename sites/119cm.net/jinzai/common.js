/* 人材スカウト：共通（通信・ログイン・部品）。元は medical-src/jinzai/common.js */
(function () {
  var URL_ = window.KEIYAKU_API_URL || "", DEMO = !URL_ || /[?&]demo=1/.test(location.search), demoP = null;
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function demoReady() {
    if (!demoP) demoP = new Promise(function (ok, ng) { var s = document.createElement("script"); s.src = "demo.js?v=" + (window.JZ_V || ""); s.onload = ok; s.onerror = function () { ng(new Error("見本を読み込めませんでした")); }; document.head.appendChild(s); });
    return demoP;
  }
  function api(a, d, key) {
    d = Object.assign({ action: a }, d || {});
    if (key) { try { d.sess = sessionStorage.getItem(key) || ""; } catch (e) { } }
    var p = DEMO ? demoReady().then(function () { return window.JZ_DEMO(a, d); }) :
      fetch(URL_, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d), redirect: "follow" })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j.ok) { var e = new Error(j.error || "うまくいきませんでした"); e.needLogin = !!j.needLogin; throw e; } return j; });
    return p.catch(function (e) {
      if (e && /Failed to fetch|NetworkError|Load failed/i.test(e.message)) e = new Error("通信できませんでした。電波のよい所で、もう一度お試しください。");
      else if (e && !/[ぁ-んァ-ヶ一-龥]/.test(String(e.message))) { var nl = e.needLogin; e = new Error("うまくいきませんでした。少しおいて、もう一度お試しください。"); e.needLogin = nl; }
      if (e.needLogin && key) { try { sessionStorage.removeItem(key); } catch (x) { } if (window.JZ_ON_LOGOUT) window.JZ_ON_LOGOUT(); }
      throw e;
    });
  }
  function busy(btn, on, label) { if (!btn) return; if (on) { btn.dataset.l = btn.textContent; btn.disabled = true; btn.textContent = label || "処理中…"; } else { btn.disabled = false; if (btn.dataset.l) btn.textContent = btn.dataset.l; } }
  function msg(el, t, ok) { if (typeof el === "string") el = $(el); if (!el) return; el.textContent = t || ""; el.hidden = !t; el.className = ok ? "jz-ok" : "err"; if (t && !ok) el.scrollIntoView({ block: "center", behavior: "smooth" }); }
  function dt(s) { if (!s) return ""; var d = new Date(s); return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日"; }
  /* メールの6けたの数字でログイン */
  function login(o) {
    var key = o.key, box = $(o.box);
    box.innerHTML = '<h2 class="jz-h2">' + esc(o.title) + '</h2><p class="hint">' + o.lead + '</p>' +
      '<div class="fld"><label for="lgMail">メールアドレス <span class="req">※必須</span></label><input type="email" id="lgMail" autocomplete="email" maxlength="120" placeholder="例：yamada@example.jp"></div>' +
      '<button type="button" class="btn btn-p" id="lgSend">確認コードを送る</button>' +
      '<div id="lgStep2" hidden style="margin-top:22px"><div class="fld"><label for="lgCode">メールに届いた6けたの数字 <span class="req">※必須</span></label><input type="text" id="lgCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="例：123456"></div>' +
      '<button type="button" class="btn btn-p" id="lgGo">入る</button> <button type="button" class="small-btn" id="lgBack">メールアドレスを入れ直す</button></div>' +
      (DEMO ? '<p class="note-box" style="margin-top:18px">お試し表示です（この端末の中だけで動きます）。確認コードは <b>123456</b> です。' + (o.demoHint || "") + '</p>' : '') +
      '<p class="err" id="lgErr" role="alert" hidden></p>';
    var mail = $("lgMail"), code = $("lgCode");
    $("lgSend").addEventListener("click", function () {
      var m = mail.value.trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { msg("lgErr", "メールアドレスを正しく入れてください（例：yamada@example.jp）"); mail.focus(); return; }
      var b = this; busy(b, true, "送っています…"); msg("lgErr", "");
      api(o.kind + ".otp", { email: m }).then(function () { busy(b, false); $("lgStep2").hidden = false; mail.readOnly = true; msg("lgErr", m + " に確認コードを送りました。15分以内に入れてください。届かないときは、迷惑メールのフォルダも見てください。", true); code.focus(); })
        .catch(function (e) { busy(b, false); msg("lgErr", e.message); });
    });
    $("lgBack").addEventListener("click", function () { mail.readOnly = false; $("lgStep2").hidden = true; msg("lgErr", ""); mail.focus(); });
    function go() {
      var c = code.value.replace(/\D/g, ""); if (c.length !== 6) { msg("lgErr", "メールに届いた6けたの数字を入れてください"); code.focus(); return; }
      var b = $("lgGo"); busy(b, true, "確認しています…");
      api(o.kind + ".verify", { email: mail.value.trim(), code: c }).then(function (r) { try { sessionStorage.setItem(key, r.sess); } catch (e) { } busy(b, false); o.done(); })
        .catch(function (e) { busy(b, false); msg("lgErr", e.message); });
    }
    $("lgGo").addEventListener("click", go);
    code.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    mail.addEventListener("keydown", function (e) { if (e.key === "Enter") $("lgSend").click(); });
  }
  function has(key) { try { return !!sessionStorage.getItem(key); } catch (e) { return false; } }
  function out(key) { try { sessionStorage.removeItem(key); } catch (e) { } }
  /* タブ */
  function tabs(root, cb) {
    var bs = root.querySelectorAll("[data-t]");
    bs.forEach(function (b) { b.addEventListener("click", function () { bs.forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); x.classList.toggle("on", x === b); }); document.querySelectorAll("[data-tv]").forEach(function (v) { v.hidden = v.dataset.tv !== b.dataset.t; }); if (cb) cb(b.dataset.t); }); });
  }
  function prefs() { var Z = window.ZONE_TREE || {}, o = []; Object.keys(Z).forEach(function (a) { Object.keys(Z[a]).forEach(function (p) { if (p !== "全国" && o.indexOf(p) < 0) o.push(p); }); }); return o; }
  function opts(list, ph) { return '<option value="">' + esc(ph) + '</option>' + list.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join(""); }
  /* 写真を小さくしてから送る（長い辺 1600px・JPEG） */
  function shrink(file) {
    return new Promise(function (ok, ng) {
      if (!file) return ok("");
      if (!/^image\/(jpeg|png|heic|heif|webp)/.test(file.type) && !/\.(jpe?g|png|heic|webp)$/i.test(file.name)) return ng(new Error("写真（JPEG・PNG）を選んでください"));
      var fr = new FileReader(); fr.onerror = function () { ng(new Error("写真を読み込めませんでした")); };
      fr.onload = function () { var im = new Image(); im.onerror = function () { ng(new Error("この写真は読み込めませんでした。スマホのカメラで撮り直すか、JPEGの写真を選んでください。")); };
        im.onload = function () { var r = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", 0.85)); };
        im.src = fr.result; };
      fr.readAsDataURL(file);
    });
  }
  window.JZ = { DEMO: DEMO, $: $, esc: esc, api: api, busy: busy, msg: msg, dt: dt, login: login, has: has, out: out, tabs: tabs, prefs: prefs, opts: opts, shrink: shrink };
  /* 受付を始める前は、その旨を出す */
  document.addEventListener("DOMContentLoaded", function () {
    var bar = $("jzClosed"); if (!bar) return;
    api("jz.status").then(function (r) { bar.hidden = !!r.open; document.documentElement.classList.toggle("jz-closed", !r.open); }).catch(function () { });
  });
})();
