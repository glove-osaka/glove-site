/* 空き即時照会板：照会・結果・施設の返事の3画面。元は medical-src/aki/aki.js */
(function () {
  var J = window.JZ, $ = J.$, esc = J.esc, C = window.AKC || {}, q = new URLSearchParams(location.search);
  function ck(id, list, name) { var el = $(id); if (el) el.innerHTML = list.map(function (v) { return '<label><input type="checkbox" name="' + name + '" value="' + esc(v) + '">' + esc(v) + '</label>'; }).join(""); }
  function vals(name) { return [].map.call(document.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; }); }
  function cond(r) {
    var row = function (k, v) { return v ? "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>" : ""; };
    return '<dl class="jz-dl">' + row("照会番号", r.id) + row("照会元", r.org) + row("さがしている", (r.kinds || []).join("、")) + row("地域", r.areas) + row("要介護度など", r.care) + row("医療的なこと", (r.med || []).join("、") || "特になし") + row("希望の時期", r.when) + row("性別", r.sex) + row("費用の目安", r.budget) + row("補足", r.note) + "</dl>";
  }
  function contact(c) { return c ? '<div class="card" style="margin-top:16px;background:var(--pine-soft)"><h2 class="jz-h2">照会元の連絡先</h2><dl class="jz-dl"><dt>病院・事業所</dt><dd>' + esc(c.org) + "</dd><dt>ご担当者</dt><dd>" + esc(c.person) + " 様</dd><dt>メール</dt><dd><a href=\"mailto:" + esc(c.email) + "\">" + esc(c.email) + "</a></dd>" + (c.tel ? "<dt>電話</dt><dd><a href=\"tel:" + esc(c.tel.replace(/[^\d+]/g, "")) + "\">" + esc(c.tel) + "</a></dd>" : "") + "</dl><p class=\"fine\">ここから先は、照会元と直接やりとりしてください。照会元にも、貴施設の連絡先をお知らせしました。</p></div>" : ""; }

  /* ---- 1. 照会する ---- */
  if ($("akForm")) {
    ck("aKinds", C.kinds, "ak_k"); ck("aMed", C.med, "ak_m");
    var ZN = window.makeZones("aZones", 5);
    try { ZN.set("大阪府 全域"); } catch (e) { }
    $("aSend").addEventListener("click", function () {
      var b = this, d = { org: $("aOrg").value, person: $("aPerson").value, email: $("aEmail").value, tel: $("aTel").value, kinds: vals("ak_k"), areas: ZN.get(), care: $("aCare").value, med: vals("ak_m"), when: $("aWhen").value, sex: $("aSex").value, budget: $("aBudget").value, note: $("aNote").value };
      if (!$("aAg").checked) return J.msg("aErr", "「ご本人のお名前など、個人が分かることは書かない」に印をつけてください");
      if (!ZN.ok()) return J.msg("aErr", "地域の選び方が途中です。都道府県まで選んでください");
      J.msg("aErr", ""); J.busy(b, true, "送っています…");
      J.api("aki.create", d).then(function (r) {
        $("akForm").hidden = true; $("akDone").hidden = false;
        $("akDoneMsg").textContent = "受け付けました（照会番号 " + r.id + "）。条件に合う会員施設は " + r.count + " 件です。";
        $("akDoneMsg2").textContent = r.count ? "ご入力のメールアドレスに確認のメールを送りました。メールのリンクを押すと、会員施設へ照会が届きます。" : "いま条件に合う会員施設がありません。確認のメールのリンクを押していただくと、支援会の担当から折り返しご連絡します。";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }).catch(function (e) { J.msg("aErr", e.message); }).then(function () { J.busy(b, false); });
    });
  }

  /* ---- 2. 結果を見る（照会した方） ---- */
  if ($("akRes")) {
    var T = q.get("t") || "", go = q.get("go") === "1";
    var load = function (first) {
      return J.api("aki.result", { t: T, go: first && go ? 1 : 0 }).then(function (r) {
        if (first && go) history.replaceState(null, "", location.pathname + "?t=" + encodeURIComponent(T));
        var R = r.req, L = r.list, yes = L.filter(function (x) { return x.code === "yes"; }).length, may = L.filter(function (x) { return x.code === "maybe"; }).length, no = L.filter(function (x) { return x.code === "no"; }).length;
        $("akReq").innerHTML = cond(R);
        $("akSum").innerHTML = R.status === "候補なし" ? "条件に合う会員施設がありませんでした。支援会の担当から折り返しご連絡します。" :
          R.status === "確認待ち" ? "まだ照会を送っていません。確認のメールのリンクから開いてください。" :
            "照会先 " + r.total + " 件　／　受け入れられる <b>" + yes + "</b>　検討する <b>" + may + "</b>　難しい " + no + "　返事待ち " + (r.total - yes - may - no) + (R.status === "終了" ? "　（この照会は終了しました）" : "");
        var ord = { yes: 0, maybe: 1, "": 2, no: 3 };
        L.sort(function (a, b) { return ord[a.code] - ord[b.code]; });
        $("akList").innerHTML = L.length ? L.map(function (x) {
          var tag = x.code === "yes" ? "ok" : x.code === "maybe" ? "new" : x.code === "no" ? "" : "";
          return '<div class="card jz-card"><div class="jz-top"><b style="font-size:1.12rem">' + esc(x.name) + '</b><span class="jz-tag ' + tag + '">' + esc(x.answer) + "</span>" + (x.at ? "<small>" + esc(J.dt(x.at)) + "</small>" : "") + "</div><p class=\"fine\" style=\"margin:0 0 6px\">" + esc(x.corp) + "　" + esc(x.addr) + "</p>" + (x.comment ? "<p style=\"margin:6px 0\">ひとこと：" + esc(x.comment) + "</p>" : "") + (x.tel ? '<p style="margin:8px 0 0"><a class="btn btn-p" href="tel:' + esc(x.tel.replace(/[^\d+]/g, "")) + '">電話する　' + esc(x.tel) + "</a></p>" : "") + "</div>";
        }).join("") : "";
        $("akClose").hidden = R.status !== "照会中";
        $("akRes").hidden = false;
      }).catch(function (e) { J.msg("akErr", e.message); });
    };
    if (!T) J.msg("akErr", "メールのリンクから開いてください。"); else load(true);
    $("akReload").addEventListener("click", function () { var b = this; J.busy(b, true, "読み込み中…"); load(false).then(function () { J.busy(b, false); }); });
    $("akClose").addEventListener("click", function () {
      var b = this; if (!confirm("この照会を終わりにしますか？（施設は返事ができなくなります）")) return;
      J.busy(b, true); J.api("aki.close", { t: T }).then(function () { return load(false); }).catch(function (e) { J.msg("akErr", e.message); }).then(function () { J.busy(b, false); });
    });
  }

  /* ---- 3. 返事をする（会員施設） ---- */
  if ($("akAns")) {
    var P = { t: q.get("t") || "", k: q.get("k") || "", s: q.get("s") || "" };
    var show = function (r) {
      $("akFac").textContent = r.facility; $("akReq2").innerHTML = cond(r.req);
      [].forEach.call(document.querySelectorAll("[data-a]"), function (b) { b.classList.toggle("btn-p", b.dataset.a === r.answer); b.disabled = r.closed; });
      $("akNow").textContent = r.answer ? "いまの返事：" + ({ yes: "受け入れられる", maybe: "検討する（相談したい）", no: "今回は難しい" })[r.answer] + "（選び直せます）" : "";
      if (r.comment) $("akC").value = r.comment;
      $("akCon").innerHTML = contact(r.contact);
      if (r.closed) J.msg("akAErr", "この照会は、照会元が終了しました。");
      $("akAns").hidden = false;
    };
    if (!P.t || !P.k || !P.s) J.msg("akAErr", "メールのリンクから開いてください。");
    else J.api("aki.answerView", P).then(show).catch(function (e) { J.msg("akAErr", e.message); });
    [].forEach.call(document.querySelectorAll("[data-a]"), function (b) {
      b.addEventListener("click", function () {
        J.msg("akAErr", ""); J.busy(b, true, "送っています…");
        J.api("aki.answer", Object.assign({ a: b.dataset.a, c: $("akC").value }, P)).then(function () { return J.api("aki.answerView", P); }).then(function (r) {
          b.dataset.l = ({ yes: "受け入れられる", maybe: "検討する（相談したい）", no: "今回は難しい" })[b.dataset.a];
          J.busy(b, false); show(r); J.msg("akAOk", "返事を送りました。ありがとうございました。", true);
        }).catch(function (e) { J.busy(b, false); J.msg("akAErr", e.message); });
      });
    });
  }
})();
