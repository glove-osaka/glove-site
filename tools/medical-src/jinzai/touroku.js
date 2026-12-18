/* 人材スカウト：働く人の画面（登録・届いたスカウト・求人さがし）。元は medical-src/jinzai/touroku.js */
(function () {
  var J = window.JZ, C = window.JZC, $ = J.$, esc = J.esc, KEY = "jz-w", ME = null, ZN = null;
  function api(a, d) { return J.api(a, d, KEY); }
  window.JZ_ON_LOGOUT = function () { start(); };
  function start() {
    ME = null; $("app").hidden = true; $("loginBox").hidden = false;
    if (J.has(KEY)) { $("loginBox").hidden = true; return load(); }
    J.login({ key: KEY, kind: "jz", box: "loginBox", title: "登録・ログイン", lead: "はじめての方も、登録済みの方も、メールアドレスで入ります。パスワードは要りません。", demoHint: "メールアドレスは何を入れても試せます。", done: function () { $("loginBox").hidden = true; load(); } });
  }
  function load() {
    $("loginBox").hidden = true; $("app").hidden = false; $("who").textContent = "読み込み中…";
    api("jz.me").then(function (r) {
      ME = r.me; $("who").textContent = r.email + " でログイン中";
      $("tabBar").hidden = !ME; $("newHead").hidden = !!ME; $("leaveBox").hidden = !ME;
      fill(ME || {}); if (ME) { document.querySelector('[data-t="sc"]').click(); } else { document.querySelectorAll("[data-tv]").forEach(function (v) { v.hidden = v.dataset.tv !== "pf"; }); }
    }).catch(function (e) { J.msg("appErr", e.message); });
  }
  /* ---- 登録内容 ---- */
  function cks(id, name, list, max) { $(id).innerHTML = list.map(function (v) { return '<label><input type="checkbox" name="' + name + '" value="' + esc(v) + '"><span>' + esc(v) + '</span></label>'; }).join(""); if (max) $(id).addEventListener("change", function (e) { var on = $(id).querySelectorAll("input:checked"); if (on.length > max) { e.target.checked = false; J.msg("pfErr", "選べるのは " + max + " つまでです"); } }); }
  function vals(name) { return [].map.call(document.querySelectorAll('input[name="' + name + '"]:checked'), function (x) { return x.value; }); }
  function setVals(name, l) { document.querySelectorAll('input[name="' + name + '"]').forEach(function (x) { x.checked = (l || []).indexOf(x.value) >= 0; }); }
  function fill(m) {
    $("pName").value = m.name || ""; $("pPhone").value = m.phone || ""; setVals("q", m.quals); setVals("s", m.styles);
    $("pExp").value = m.exp || ""; $("pStart").value = m.start || ""; $("pWage").value = m.wage || ""; $("pPr").value = m.pr || "";
    var bl = m.block || []; [0, 1, 2].forEach(function (i) { $("pBl" + i).value = bl[i] || ""; });
    ZN.set(m.areas || ""); if (!m.areas) { var b = document.querySelector("#pZones [data-zadd]"); if (b && !document.querySelector("#pZones .zr")) b.click(); }
    document.querySelectorAll('input[name="pub"]').forEach(function (x) { x.checked = x.value === (m.status || "公開"); });
    $("pLic").value = ""; $("licState").innerHTML = m.license === "確認済み" ? '<span class="jz-badge">資格確認済み</span>' : m.license === "確認待ち" ? '<span class="jz-tag">確認中（支援会が見ています）</span>' : m.license === "差し戻し" ? '<span class="jz-tag warn">確認できませんでした。もう一度送ってください</span>' : '';
    $("agreeBox").hidden = !!m.id; $("pSave").textContent = m.id ? "この内容で保存する" : "この内容で登録する";
  }
  function save() {
    var b = $("pSave"), p = { name: $("pName").value.trim(), phone: $("pPhone").value.trim(), quals: vals("q"), styles: vals("s"), exp: $("pExp").value, start: $("pStart").value, wage: $("pWage").value.trim(), pr: $("pPr").value.trim(), block: [0, 1, 2].map(function (i) { return $("pBl" + i).value.trim(); }).filter(Boolean), areas: ZN.get(), status: (document.querySelector('input[name="pub"]:checked') || {}).value || "公開" };
    if (!p.name) { J.msg("pfErr", "お名前を入れてください"); $("pName").focus(); return; }
    if (!p.quals.length) { J.msg("pfErr", "職種・資格を1つ以上選んでください"); return; }
    if (!ZN.ok() || !p.areas) { J.msg("pfErr", "働きたい地域を、地方と都道府県まで選んでください"); return; }
    if (!ME && !($("ag1").checked && $("ag2").checked)) { J.msg("pfErr", "「ご利用の約束」と「個人情報の取り扱い」を読んで、2つのチェックを入れてください"); return; }
    J.busy(b, true, "保存しています…"); J.msg("pfErr", "");
    J.shrink($("pLic").files[0]).then(function (img) { return api("jz.save", { profile: p, license: img }); })
      .then(function (r) { var first = !ME; ME = r.me; J.busy(b, false); fill(ME); $("tabBar").hidden = false; $("newHead").hidden = true; $("leaveBox").hidden = false; J.msg("pfErr", first ? "登録しました。会員の病院・事業所から、名前を伏せたスカウトが届くと、メールでお知らせします。" : "保存しました。", true); })
      .catch(function (e) { J.busy(b, false); J.msg("pfErr", e.message); });
  }
  /* ---- 届いたスカウト ---- */
  function jobHtml(j) { return j ? '<dl class="jz-dl"><dt>求人</dt><dd><b>' + esc(j.title) + '</b></dd><dt>職種</dt><dd>' + esc(j.qual) + '</dd><dt>働き方</dt><dd>' + esc(j.style) + '</dd><dt>勤務地</dt><dd>' + esc(j.area) + '</dd><dt>給与</dt><dd>' + esc(j.wage) + '</dd><dt>勤務時間</dt><dd>' + esc(j.hours) + '</dd><dt>休日</dt><dd>' + esc(j.holidays) + '</dd>' + (j.body ? '<dt>仕事の内容</dt><dd style="white-space:pre-wrap">' + esc(j.body) + '</dd>' : '') + '</dl>' : ''; }
  function loadScouts() {
    $("scList").innerHTML = '<p class="hint">読み込み中…</p>';
    api("jz.scouts").then(function (r) {
      $("scList").innerHTML = r.list.length ? r.list.map(function (s) {
        var st = s.kind === "apply" ? '<span class="jz-tag">あなたが「話を聞きたい」を送った</span>' : s.status === "送信済み" ? '<span class="jz-tag new">返事を待っています</span>' : s.status === "承諾" ? '<span class="jz-tag ok">受けました（連絡先を伝えました）</span>' : '<span class="jz-tag">断りました</span>';
        return '<article class="card jz-card"><div class="jz-top"><b>' + esc(s.company) + '</b>' + st + '<small>' + J.dt(s.created) + '</small></div>' +
          (s.message ? '<p style="white-space:pre-wrap">' + esc(s.message) + '</p>' : '') + jobHtml(s.job) +
          (s.contact ? '<p class="note-box">連絡先：' + esc(s.contact.person) + '　' + esc(s.contact.email) + (s.contact.phone ? '　' + esc(s.contact.phone) : '') + '<br><span class="fine">ここからは、先方と直接やりとりしてください。</span></p>' : '') +
          (s.kind === "scout" && s.status === "送信済み" ? '<div class="btns"><button type="button" class="btn btn-p" data-acc="' + esc(s.id) + '">受ける（名前と連絡先を伝える）</button><button type="button" class="btn btn-o" data-dec="' + esc(s.id) + '">断る</button></div>' : '') +
          (s.contact && !s.hired ? '<p><button type="button" class="small-btn" data-hire="' + esc(s.id) + '">ここに決まった（支援会へ報告）</button></p>' : s.hired ? '<p class="fine">決まったと報告済みです。おめでとうございます。</p>' : '') +
          '</article>';
      }).join("") : '<p class="note-box">まだスカウトは届いていません。届いたらメールでお知らせします。「求人をさがす」から、自分で話を聞きに行くこともできます。</p>';
    }).catch(function (e) { $("scList").innerHTML = ""; J.msg("scErr", e.message); });
  }
  /* ---- 求人をさがす ---- */
  function loadJobs() {
    $("jbList").innerHTML = '<p class="hint">さがしています…</p>';
    api("jz.jobs", { filter: { qual: $("fQ").value, pref: $("fP").value, style: $("fS").value } }).then(function (r) {
      $("jbList").innerHTML = r.list.length ? r.list.map(function (j) {
        return '<article class="card jz-card"><div class="jz-top"><b>' + esc(j.company) + '</b><small>' + J.dt(j.updated) + ' 更新</small></div>' + jobHtml(j) +
          (j.applied ? '<p class="jz-tag ok">「話を聞きたい」を送りました。先方から連絡があります。</p>' : '<details class="jz-ap"><summary class="btn btn-p">話を聞きたい</summary><div class="fld" style="margin-top:12px"><label for="am_' + esc(j.id) + '">ひとこと（任意）</label><textarea id="am_' + esc(j.id) + '" maxlength="400" placeholder="例：見学してから考えたいです。平日の夕方なら電話に出られます。"></textarea></div><p class="fine">送ると、あなたのお名前・メール・電話番号が ' + esc(j.company) + ' に伝わります。</p><button type="button" class="btn btn-p" data-apply="' + esc(j.id) + '">名前と連絡先を伝えて送る</button></details>') +
          '</article>';
      }).join("") : '<p class="note-box">条件に合う求人は、いまはありません。条件をゆるめてさがすか、スカウトをお待ちください。</p>';
    }).catch(function (e) { $("jbList").innerHTML = ""; J.msg("jbErr", e.message); });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.dataset.acc || t.dataset.dec) {
      var acc = !!t.dataset.acc, id = t.dataset.acc || t.dataset.dec;
      if (!confirm(acc ? "このスカウトを受けますか？\n受けると、あなたのお名前・メール・電話番号が先方に伝わり、先方から直接連絡があります。" : "このスカウトを断りますか？\n先方には「断った」とだけ伝わります（名前や連絡先は伝わりません）。")) return;
      J.busy(t, true); api("jz.reply", { id: id, accept: acc }).then(loadScouts).catch(function (x) { J.busy(t, false); J.msg("scErr", x.message); });
    }
    if (t.dataset.hire) { if (!confirm("ここに決まったことを支援会に報告しますか？")) return; J.busy(t, true); api("jz.hired", { id: t.dataset.hire }).then(loadScouts).catch(function (x) { J.busy(t, false); J.msg("scErr", x.message); }); }
    if (t.dataset.apply) { J.busy(t, true, "送っています…"); api("jz.apply", { job: t.dataset.apply, message: ($("am_" + t.dataset.apply) || {}).value || "" }).then(loadJobs).catch(function (x) { J.busy(t, false); J.msg("jbErr", x.message); }); }
  });
  document.addEventListener("DOMContentLoaded", function () {
    cks("pQuals", "q", C.quals, 8); cks("pStyles", "s", C.styles, 0);
    $("pExp").innerHTML = J.opts(C.exp, "選んでください"); $("pStart").innerHTML = J.opts(C.start, "選んでください");
    $("fQ").innerHTML = J.opts(C.quals, "職種・資格（すべて）"); $("fP").innerHTML = J.opts(J.prefs(), "都道府県（すべて）"); $("fS").innerHTML = J.opts(C.styles, "働き方（すべて）");
    ZN = window.makeZones("pZones", 5);
    J.tabs(document, function (t) { if (t === "sc") loadScouts(); if (t === "jb") loadJobs(); });
    $("pSave").addEventListener("click", save);
    $("fGo").addEventListener("click", loadJobs);
    $("logout").addEventListener("click", function () { J.out(KEY); start(); });
    $("leave").addEventListener("click", function () { if (!confirm("退会しますか？\n登録した内容と資格証の写真を消し、会員企業から見えなくなります。元に戻せません。")) return; var b = this; J.busy(b, true); api("jz.leave").then(function () { J.out(KEY); alert("退会しました。ご利用ありがとうございました。"); location.href = "index.html"; }).catch(function (x) { J.busy(b, false); J.msg("pfErr", x.message); }); });
    start();
  });
})();
