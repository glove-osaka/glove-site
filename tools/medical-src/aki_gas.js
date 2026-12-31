
/* ================================================================
   空き即時照会板
   病院の退院調整の担当者・ケアマネジャーが条件を入れると、条件に合う会員施設へ一斉に照会する。
   施設はメールのボタンで「受けられる／検討する／今回は難しい」を返し、照会した人は結果を一覧で見る。
   支援会は照会の取り次ぎだけを行い、施設を選んで薦めることはしない。
   ご本人の名前など、個人が分かる情報は入れない決まり。
   ================================================================ */
var AK = "空き照会", AK_COLS = ["id", "token", "status", "org", "person", "email", "tel", "kinds", "areas", "care", "med", "when", "sex", "budget", "note", "sent", "answers", "created", "confirmed", "log"];
var AK_KINDS = {
  "特別養護老人ホーム": ["510", "540"], "介護老人保健施設": ["520"], "介護医療院": ["550"], "有料老人ホーム": ["331", "335", "361"], "サービス付き高齢者向け住宅": ["334", "337", "364"],
  "ケアハウス・軽費老人ホーム": ["332", "336", "362"], "グループホーム": ["320"], "ショートステイ": ["210", "220", "230", "551"], "小規模多機能・看護小規模多機能": ["730", "770"],
  "訪問介護": ["110", "710", "760"], "訪問看護": ["130"], "デイサービス": ["150", "780", "720"], "デイケア": ["160"], "居宅介護支援（ケアマネジャー）": ["430"]
};
var AK_MED = ["胃ろう・経管栄養", "たんの吸引", "在宅酸素", "インスリン", "人工透析", "床ずれ（褥瘡）の処置", "尿の管（バルーン）", "ストーマ", "認知症の症状が強い", "看取り"];
var AK_ANS = { yes: "受け入れられる", maybe: "検討する（相談したい）", no: "今回は難しい" };
function akUrl_(f) { return "https://119cm.net/aki/" + f; }
function akCut_(x, m) { return String(x == null ? "" : x).trim().slice(0, m || 120); }
/* 会員施設の一覧（営業台帳の「会員」の事業所と、電子契約の連絡先を結ぶ） */
function akMembers_() {
  var M = ldMembers_(), mail = {};
  rows_().forEach(function (r) { if (String(r.template).indexOf("kaiin") === 0 && String(r.status) === "締結済み" && !r.stopped && r.party_email) { var v = M.norm(r.party_company); if (v.length >= 2) mail[v] = { email: String(r.party_email), company: String(r.party_company), name: String(r.party_name || "") }; } });
  var out = [];
  ldAll_().forEach(function (r) {
    var c = mail[M.norm(r[4])] || mail[M.norm(r[3])]; if (!c) return;
    out.push({ key: r[0], code: String(r[0]).split("-")[0], name: String(r[3]), corp: String(r[4]), city: String(r[6]), addr: String(r[7]), tel: String(r[10]), email: c.email, contact: c.name });
  });
  return out;
}
function akMatch_(o) {
  var codes = [], kinds = parse_(o.kinds, []), areas = String(o.areas || "");
  kinds.forEach(function (k) { (AK_KINDS[k] || []).forEach(function (c) { codes.push(c); }); });
  // 地域は「大阪府 大阪市北区」「大阪府 全域」などを「、」でつないだもの。市区町村名の頭が合えば対象（「大阪市」なら市内の全区）
  var toks = areas.split("、").map(function (t) { t = t.replace(/（.*?）/g, "").trim(); var m = t.match(/^大阪府\s*(.*)$/); return m ? (m[1] || "全域") : null; }).filter(function (t) { return t != null; });
  return akMembers_().filter(function (m) { return codes.indexOf(m.code) >= 0 && toks.some(function (t) { return t === "全域" || m.city.indexOf(t) === 0; }); });
}
function akFind_(t) { return tRows_(AK, AK_COLS).filter(function (x) { return x.token === t && t; })[0] || null; }
function akView_(o) {
  return { id: o.id, status: String(o.status), org: String(o.org), kinds: parse_(o.kinds, []), areas: String(o.areas), care: String(o.care), med: parse_(o.med, []), when: String(o.when), sex: String(o.sex), budget: String(o.budget), note: String(o.note), created: iso_(o.created) };
}
function aki_(a, d) {
  try {
    if (a === "aki.create") {
      var em = akCut_(d.email, 120).toLowerCase(); if (!jzMailOk_(em)) throw new Error("メールアドレスを正しく入れてください");
      var kinds = jzList_(d.kinds, 14, 40).filter(function (k) { return AK_KINDS[k]; }); if (!kinds.length) throw new Error("さがしている施設・サービスを1つ以上選んでください");
      if (!akCut_(d.org, 80)) throw new Error("病院・事業所名を入れてください"); if (!akCut_(d.person, 40)) throw new Error("ご担当者のお名前を入れてください");
      if (!akCut_(d.areas, 300)) throw new Error("地域を選んでください");
      var note = akCut_(d.note, 600); if (/様|殿|\d{4}[\/年.-]\d{1,2}[\/月.-]\d{1,2}|昭和|平成|大正/.test(note)) throw new Error("補足に、ご本人のお名前や生年月日など個人が分かることは書かないでください");
      var cache = CacheService.getScriptCache(), n = +(cache.get("akn_" + em) || 0); if (n >= 5) throw new Error("今日はたくさん照会しています。明日またお試しください。"); cache.put("akn_" + em, String(n + 1), 86400);
      var all = tRows_(AK, AK_COLS), o = { id: tNewId_("AK-", all), token: newToken_(), status: "確認待ち", org: akCut_(d.org, 80), person: akCut_(d.person, 40), email: em, tel: akCut_(d.tel, 20), kinds: kinds, areas: akCut_(d.areas, 300),
        care: akCut_(d.care, 20), med: jzList_(d.med, 10, 30).filter(function (m) { return AK_MED.indexOf(m) >= 0; }), when: akCut_(d.when, 30), sex: akCut_(d.sex, 10), budget: akCut_(d.budget, 40), note: note, sent: [], answers: {}, created: new Date() };
      var cnt = akMatch_(o).length; jzLog_(o, "照会を受け付けた（候補 " + cnt + " 件）"); tSave_(AK, AK_COLS, o);
      sendMail_({ to: em, name: ISSUER.service, subject: "【" + ISSUER.service + "】空き照会の確認（" + o.id + "）", body: o.org + "　" + o.person + " 様\n\n空き照会を受け付けました（番号 " + o.id + "）。\n下のボタン（リンク）を押すと、条件に合う会員施設 " + cnt + " 件へ照会を送ります。\n\n" + akUrl_("kekka.html?t=" + o.token + "&go=1") + "\n\n施設からの返事は、同じページで見られます。\n※支援会は照会の取り次ぎだけを行います。施設を選んで薦めることはしません。" });
      hist_(o.id, "空き照会を受け付けた", o.org + "：" + kinds.join("、") + "／" + o.areas + "（候補 " + cnt + "）", "", "照会者", "受付");
      return { ok: true, id: o.id, count: cnt };
    }
    var o2 = akFind_(String(d.t || ""));
    if (a === "aki.result") {
      if (!o2) throw new Error("照会が見つかりません。メールのリンクから開き直してください。");
      if (d.go && o2.status === "確認待ち") akSend_(o2);
      var ans = parse_(o2.answers, {}), sent = parse_(o2.sent, []);
      return { ok: true, req: akView_(o2), total: sent.length, list: sent.map(function (s) { var x = ans[s.key] || {}; return { name: s.name, corp: s.corp, city: s.city, addr: s.addr, tel: x.a === "yes" || x.a === "maybe" ? s.tel : "", answer: x.a ? AK_ANS[x.a] : "返事待ち", code: x.a || "", comment: x.c || "", at: x.at || "" }; }) };
    }
    if (a === "aki.answerView") {
      if (!o2) throw new Error("照会が見つかりません");
      var s0 = parse_(o2.sent, []).filter(function (s) { return s.key === d.k && s.sig === d.s; })[0]; if (!s0) throw new Error("このリンクは使えません");
      var x0 = parse_(o2.answers, {})[d.k] || {};
      return { ok: true, req: akView_(o2), facility: s0.name, answer: x0.a || "", comment: x0.c || "", contact: x0.a === "yes" || x0.a === "maybe" ? { org: String(o2.org), person: String(o2.person), email: String(o2.email), tel: String(o2.tel) } : null, closed: o2.status === "終了" };
    }
    if (a === "aki.answer") {
      if (!o2) throw new Error("照会が見つかりません");
      if (o2.status === "終了") throw new Error("この照会は終わりました");
      var s1 = parse_(o2.sent, []).filter(function (s) { return s.key === d.k && s.sig === d.s; })[0]; if (!s1) throw new Error("このリンクは使えません");
      if (!AK_ANS[d.a]) throw new Error("返事を選んでください");
      var A = parse_(o2.answers, {}), first = !A[d.k]; A[d.k] = { a: d.a, c: akCut_(d.c, 300), at: new Date().toISOString() }; o2.answers = A;
      jzLog_(o2, s1.name + "：" + AK_ANS[d.a]); tSave_(AK, AK_COLS, o2);
      if (d.a !== "no") sendMail_({ to: o2.email, name: ISSUER.service, subject: "【" + ISSUER.service + "】" + s1.name + " から返事がありました（" + AK_ANS[d.a] + "）", body: o2.org + "　" + o2.person + " 様\n\n空き照会（" + o2.id + "）に返事がありました。\n\n" + s1.name + "（" + s1.corp + "）\n" + s1.addr + "\n電話 " + s1.tel + "\n返事：" + AK_ANS[d.a] + (A[d.k].c ? "\nひとこと：" + A[d.k].c : "") + "\n\n先方と直接ご連絡ください。ほかの返事はこちら：\n" + akUrl_("kekka.html?t=" + o2.token) });
      if (first) hist_(o2.id, "空き照会に返事", s1.name + "：" + AK_ANS[d.a], "", s1.name, "受付");
      return { ok: true, contact: d.a === "no" ? null : { org: String(o2.org), person: String(o2.person), email: String(o2.email), tel: String(o2.tel) } };
    }
    if (a === "aki.close") { if (!o2) throw new Error("照会が見つかりません"); o2.status = "終了"; jzLog_(o2, "照会者が終了した"); tSave_(AK, AK_COLS, o2); return { ok: true }; }
    throw new Error("不明な操作です");
  } catch (err) { return { ok: false, error: jaErr(err && err.message || err) }; }
}
function akSend_(o) {
  var list = akMatch_(o), v = akView_(o), sent = [];
  var cond = "さがしている施設・サービス：" + v.kinds.join("、") + "\n地域：" + v.areas + "\n要介護度など：" + (v.care || "―") + "\n医療的なこと：" + (v.med.join("、") || "特になし") + "\n希望の時期：" + (v.when || "―") + "\n性別：" + (v.sex || "―") + "\n費用の目安：" + (v.budget || "―") + (v.note ? "\n補足：" + v.note : "");
  list.forEach(function (m) {
    var sig = newToken_().slice(0, 12), base = akUrl_("kaito.html?t=" + o.token + "&k=" + encodeURIComponent(m.key) + "&s=" + sig);
    sent.push({ key: m.key, sig: sig, name: m.name, corp: m.corp, city: m.city, addr: m.addr, tel: m.tel, email: m.email });
  });
  var byMail = {}; sent.forEach(function (s) { (byMail[s.email] = byMail[s.email] || []).push(s); });
  Object.keys(byMail).forEach(function (em) {
    var L = byMail[em];
    sendMail_({ to: em, name: ISSUER.service, subject: "【" + ISSUER.service + "】空きの照会が届きました（" + o.org + "・" + o.id + "）", body: L[0].corp + " ご担当者様\n\n会員の皆さまへ、医療介護支援会の空き照会をお届けします。\n照会元：" + o.org + "（" + o.person + " 様）\n\n" + cond + "\n\n受け入れられるかどうか、下のリンクから返事を選んでください（1分で終わります）。\n「受け入れられる」「検討する」を選ぶと、照会元の連絡先が表示され、照会元にも貴施設の連絡先が届きます。\n\n" + L.map(function (s) { return "■" + s.name + "\n" + akUrl_("kaito.html?t=" + o.token + "&k=" + encodeURIComponent(s.key) + "&s=" + s.sig); }).join("\n\n") + "\n\n※ご本人のお名前などは、照会元と直接やりとりしてください。\n※支援会は照会の取り次ぎだけを行っています。" });
  });
  o.sent = sent; o.status = sent.length ? "照会中" : "候補なし"; o.confirmed = new Date(); jzLog_(o, "会員施設 " + sent.length + " 件へ照会を送った"); tSave_(AK, AK_COLS, o);
  hist_(o.id, sent.length ? "空き照会を送った" : "空き照会：条件に合う会員施設なし", o.org + "：" + sent.length + " 件", "", "照会者", "受付");
  sendMail_({ to: P("NOTIFY_TO"), name: ISSUER.service, subject: "［空き照会］" + o.id + "　" + o.org + "（送付 " + sent.length + " 件）", body: cond + "\n\n照会元：" + o.org + "　" + o.person + "　" + o.email + "　" + o.tel + (sent.length ? "" : "\n\n条件に合う会員施設がありませんでした。支援会から照会元へ連絡してください。") });
}
function akAdmin_(a, d) {
  if (a === "admin.akiList") return { ok: true, list: tRows_(AK, AK_COLS).reverse().slice(0, 300).map(function (o) { var v = akView_(o), A = parse_(o.answers, {}), S = parse_(o.sent, []); v.person = String(o.person); v.email = String(o.email); v.tel = String(o.tel); v.sent = S.length; v.yes = Object.keys(A).filter(function (k) { return A[k].a === "yes"; }).length; v.maybe = Object.keys(A).filter(function (k) { return A[k].a === "maybe"; }).length; v.no = Object.keys(A).filter(function (k) { return A[k].a === "no"; }).length; v.log = String(o.log || ""); return v; }), members: akMembers_().length };
  throw new Error("不明な操作です");
}
