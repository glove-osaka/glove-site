/* 人材スカウト：会員企業の画面（人材さがし・スカウト・求人票）。元は medical-src/jinzai/kigyo.js */
(function () {
  var J = window.JZ, C = window.JZC, $ = J.$, esc = J.esc, KEY = "jz-c", JOBS = [], EDIT = "";
  function api(a, d) { return J.api(a, d, KEY); }
  window.JZ_ON_LOGOUT = function () { start(); };
  function start() {
    $("app").hidden = true; $("loginBox").hidden = false;
    if (J.has(KEY)) return load();
    J.login({ key: KEY, kind: "co", box: "loginBox", title: "会員企業のログイン", lead: "会員登録（事業所・法人・協賛会員）のときのメールアドレスで入ります。パスワードは要りません。個人会員の方は使えません。", demoHint: "メールアドレスは <b>kigyo@example.jp</b> を入れてください。", done: load });
  }
  function load() {
    $("loginBox").hidden = true; $("app").hidden = false;
    api("co.me").then(function (r) { $("who").innerHTML = "<b>" + esc(r.company) + "</b>　" + esc(r.person) + " 様"; $("left").textContent = "今月あと " + r.left + " 件スカウトできます（毎月 " + r.limit + " 件まで）"; loadJobs(true); document.querySelector('[data-t="sr"]').click(); })
      .catch(function (e) { J.msg("appErr", e.message); });
  }
  function me() { api("co.me").then(function (r) { $("left").textContent = "今月あと " + r.left + " 件スカウトできます（毎月 " + r.limit + " 件まで）"; }).catch(function () { }); }
  /* ---- 人材をさがす ---- */
  function prof(w) {
    return '<div class="jz-top"><b>' + esc(w.id) + '</b>' + (w.licensed ? '<span class="jz-badge">資格確認済み</span>' : '') + '<small>' + J.dt(w.updated) + ' 更新</small></div>' +
      '<p class="jz-chips">' + w.quals.map(function (q) { return '<span>' + esc(q) + '</span>'; }).join("") + '</p>' +
      '<dl class="jz-dl"><dt>経験</dt><dd>' + esc(w.exp || "―") + '</dd><dt>働き方</dt><dd>' + esc(w.styles.join("、") || "―") + '</dd><dt>地域</dt><dd>' + esc(w.areas) + '</dd><dt>希望の給与</dt><dd>' + esc(w.wage || "―") + '</dd><dt>働き始め</dt><dd>' + esc(w.start || "―") + '</dd>' + (w.pr ? '<dt>ひとこと</dt><dd style="white-space:pre-wrap">' + esc(w.pr) + '</dd>' : '') + '</dl>';
  }
  function search() {
    $("srList").innerHTML = '<p class="hint">さがしています…</p>'; J.msg("srErr", "");
    api("co.search", { filter: { qual: $("fQ").value, pref: $("fP").value, style: $("fS").value, licensed: $("fL").checked } }).then(function (r) {
      $("srCount").textContent = r.list.length + " 人";
      var jo = JOBS.filter(function (j) { return j.status === "公開"; }).map(function (j) { return '<option value="' + esc(j.id) + '">' + esc(j.title) + '</option>'; }).join("");
      $("srList").innerHTML = r.list.length ? r.list.map(function (w) {
        var sent = w.sent ? '<p class="jz-tag ' + (w.sent === "承諾" ? "ok" : "") + '">' + (w.sent === "送信済み" ? "スカウト済み（返事待ち）" : w.sent === "承諾" ? "受けてもらいました（「送ったスカウト」に連絡先があります）" : w.sent === "辞退" ? "断られました" : esc(w.sent)) + '</p>' :
          '<details class="jz-ap"><summary class="btn btn-p">スカウトを送る</summary><div class="fld" style="margin-top:12px"><label for="sm_' + esc(w.id) + '">スカウトの文章 <span class="req">※必須</span></label><textarea id="sm_' + esc(w.id) + '" maxlength="800" placeholder="例：当デイサービスで、週3日からの介護職を募集しています。経験を生かしていただけると助かります。見学だけでも歓迎です。"></textarea></div>' +
          (jo ? '<div class="fld"><label for="sj_' + esc(w.id) + '">一緒に見せる求人票（任意）</label><select id="sj_' + esc(w.id) + '"><option value="">付けない</option>' + jo + '</select></div>' : '') +
          '<p class="fine">相手が「受ける」を選ぶと、お名前と連絡先がメールで届きます。同じ方へのスカウトは1回だけです。</p><button type="button" class="btn btn-p" data-sc="' + esc(w.id) + '">この内容で送る</button></details>';
        return '<article class="card jz-card">' + prof(w) + sent + '</article>';
      }).join("") : '<p class="note-box">条件に合う登録者は、いまはいません。条件をゆるめてさがしてください。</p>';
    }).catch(function (e) { $("srList").innerHTML = ""; J.msg("srErr", e.message); });
  }
  /* ---- 送ったスカウト・届いた応募 ---- */
  function sent() {
    $("stList").innerHTML = '<p class="hint">読み込み中…</p>';
    api("co.sent").then(function (r) {
      $("stList").innerHTML = r.list.length ? r.list.map(function (s) {
        var st = s.kind === "apply" ? '<span class="jz-tag new">求人に「話を聞きたい」が届いた</span>' : s.status === "送信済み" ? '<span class="jz-tag">返事待ち</span>' : s.status === "承諾" ? '<span class="jz-tag ok">受けてもらった</span>' : '<span class="jz-tag">断られた</span>';
        return '<article class="card jz-card"><div class="jz-top"><b>' + esc(s.jz) + '</b>' + st + '<small>' + J.dt(s.created) + '</small></div>' + (s.job ? '<p class="fine">求人：' + esc(s.job) + '</p>' : '') +
          (s.contact ? '<p class="note-box"><b>' + esc(s.contact.name) + '</b> 様　' + esc(s.contact.email) + (s.contact.phone ? '　' + esc(s.contact.phone) : '') + '<br><span class="fine">直接ご連絡ください。労働条件は、書面などではっきり示してください。</span></p>' : '') +
          (s.message ? '<details><summary>' + (s.kind === "apply" ? "相手からのひとこと" : "送った文章") + '</summary><p style="white-space:pre-wrap">' + esc(s.message) + '</p></details>' : '') +
          (s.profile ? '<details><summary>登録内容を見る</summary>' + prof(s.profile) + '</details>' : '<p class="fine">この方は退会しました。</p>') +
          (s.contact && !s.hired ? '<p><button type="button" class="small-btn" data-hire="' + esc(s.id) + '">採用が決まった（支援会へ報告）</button></p>' : s.hired ? '<p class="fine">採用の報告を受け付けました。</p>' : '') + '</article>';
      }).join("") : '<p class="note-box">まだありません。「人材をさがす」からスカウトを送れます。</p>';
    }).catch(function (e) { $("stList").innerHTML = ""; J.msg("stErr", e.message); });
  }
  /* ---- 求人票 ---- */
  var JF = { title: "jT", qual: "jQ", style: "jS", area: "jA", wage: "jW", hours: "jH", holidays: "jD", body: "jB" };
  function loadJobs(quiet) {
    if (!quiet) $("jbList").innerHTML = '<p class="hint">読み込み中…</p>';
    return api("co.jobs").then(function (r) {
      JOBS = r.list;
      $("jbList").innerHTML = JOBS.length ? JOBS.map(function (j) { return '<article class="card jz-card"><div class="jz-top"><b>' + esc(j.title) + '</b><span class="jz-tag ' + (j.status === "公開" ? "ok" : "") + '">' + esc(j.status) + '</span><small>' + J.dt(j.updated) + '</small></div><p class="fine">' + esc(j.qual) + '／' + esc(j.style) + '／' + esc(j.area) + '</p><p><button type="button" class="small-btn" data-ed="' + esc(j.id) + '">直す</button> <button type="button" class="small-btn" data-del="' + esc(j.id) + '">消す</button></p></article>'; }).join("") : '<p class="note-box">まだ求人票はありません。下のフォームから作ると、登録者が見て「話を聞きたい」を送れるようになります。</p>';
    }).catch(function (e) { if (!quiet) { $("jbList").innerHTML = ""; J.msg("jbErr", e.message); } });
  }
  function setJob(j) { EDIT = j ? j.id : ""; Object.keys(JF).forEach(function (k) { $(JF[k]).value = j ? j[k] || "" : ""; }); $("jPub").checked = !j || j.status === "公開"; $("jSave").textContent = j ? "この内容で直す" : "この内容で作る"; $("jCancel").hidden = !j; }
  function saveJob() {
    var p = { id: EDIT, status: $("jPub").checked ? "公開" : "非公開" }; Object.keys(JF).forEach(function (k) { p[k] = $(JF[k]).value.trim(); });
    if (!$("ag").checked) { J.msg("jErr", "「求人票を出すときの約束」を読んで、チェックを入れてください"); return; }
    var b = $("jSave"); J.busy(b, true, "保存しています…");
    api("co.jobSave", { job: p }).then(function () { J.busy(b, false); setJob(null); J.msg("jErr", "保存しました。", true); loadJobs(); }).catch(function (e) { J.busy(b, false); J.msg("jErr", e.message); });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.dataset.sc) { var id = t.dataset.sc; J.busy(t, true, "送っています…"); api("co.scout", { jz: id, message: $("sm_" + id).value, job: ($("sj_" + id) || {}).value || "" }).then(function () { me(); search(); }).catch(function (x) { J.busy(t, false); J.msg("srErr", x.message); }); }
    if (t.dataset.hire) { if (!confirm("この方の採用が決まったことを、支援会に報告しますか？")) return; J.busy(t, true); api("co.hired", { id: t.dataset.hire }).then(sent).catch(function (x) { J.busy(t, false); J.msg("stErr", x.message); }); }
    if (t.dataset.ed) { setJob(JOBS.filter(function (j) { return j.id === t.dataset.ed; })[0]); $("jT").scrollIntoView({ block: "center", behavior: "smooth" }); }
    if (t.dataset.del) { if (!confirm("この求人票を消しますか？")) return; api("co.jobSave", { job: { id: t.dataset.del, remove: true } }).then(function () { loadJobs(); }).catch(function (x) { J.msg("jbErr", x.message); }); }
  });
  document.addEventListener("DOMContentLoaded", function () {
    $("fQ").innerHTML = J.opts(C.quals, "職種・資格（すべて）"); $("fP").innerHTML = J.opts(J.prefs(), "都道府県（すべて）"); $("fS").innerHTML = J.opts(C.styles, "働き方（すべて）");
    $("jQ").innerHTML = J.opts(C.quals, "選んでください"); $("jS").innerHTML = J.opts(C.styles, "選んでください");
    J.tabs(document, function (t) { if (t === "sr") search(); if (t === "st") sent(); if (t === "jb") loadJobs(); });
    $("fGo").addEventListener("click", search); $("jSave").addEventListener("click", saveJob); $("jCancel").addEventListener("click", function () { setJob(null); });
    $("rpSend").addEventListener("click", function () { var b = this; J.busy(b, true); api("co.report", { target: $("rpT").value, text: $("rpB").value }).then(function () { J.busy(b, false); $("rpB").value = ""; J.msg("rpErr", "支援会に送りました。内容を確かめて、ご連絡します。", true); }).catch(function (x) { J.busy(b, false); J.msg("rpErr", x.message); }); });
    $("logout").addEventListener("click", function () { J.out(KEY); start(); });
    start();
  });
})();
