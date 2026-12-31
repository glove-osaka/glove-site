(function(){
/* 人材スカウトのお試し表示（この端末の中だけで動く）。本番と同じ処理（jinzai_gas.js）を、保存先とメールだけ置き換えて動かす */
var JZD_NS = "iryo-jz-demo:";
var JZD_ST = (typeof localStorage !== "undefined") ? localStorage : (function () { var m = {}; return { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; })();
function jzdL_(k, d) { try { var v = JZD_ST.getItem(JZD_NS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function jzdS_(k, v) { try { JZD_ST.setItem(JZD_NS + k, JSON.stringify(v)); } catch (e) { } }
var ISSUER = { service: "医療介護支援会", name: "株式会社グローブ", tel: "", hours: "" }, ACTOR_ = "見本 管理者", JZD_MAILS = [];
function P(k) { return k === "JZ_OPEN" ? (jzdL_("open", true) ? "1" : "0") : k === "NOTIFY_TO" ? "info@example.jp" : k === "JZ_FOLDER" ? "demo" : ""; }
var PropertiesService = { getScriptProperties: function () { return { getProperty: P, setProperty: function (k, v) { if (k === "JZ_OPEN") jzdS_("open", v === "1"); }, getProperties: function () { return {}; }, deleteProperty: function () { } }; } };
var CacheService = { getScriptCache: function () { return {
  get: function (k) { var o = jzdL_("c:" + k, null); if (!o || o.x < Date.now()) return null; return String(o.v); },
  put: function (k, v, sec) { jzdS_("c:" + k, { v: String(v), x: Date.now() + (sec || 600) * 1000 }); },
  remove: function (k) { try { JZD_ST.removeItem(JZD_NS + "c:" + k); } catch (e) { } } }; } };
var Utilities = {
  formatDate: function (d, tz, f) { var t = new Date(new Date(d).getTime() + 9 * 36e5), z = function (n) { return ("0" + n).slice(-2); };
    return f.replace("yyyy", t.getUTCFullYear()).replace("yy", String(t.getUTCFullYear()).slice(-2)).replace("MM", z(t.getUTCMonth() + 1)).replace("dd", z(t.getUTCDate())).replace("HH", z(t.getUTCHours())).replace("mm", z(t.getUTCMinutes())).replace("ss", z(t.getUTCSeconds())); },
  getUuid: function () { return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }); },
  newBlob: function (b, type, name) { return { b: b, type: type, name: name }; },
  base64Decode: function (s) { return s; }, base64Encode: function (s) { return s; } };
var DriveApp = {
  getFolderById: function () { return { createFile: function (bl) { var id = "f" + Date.now() + Math.floor(Math.random() * 1e4); jzdS_("file:" + id, { b: bl.b, type: bl.type }); return { getId: function () { return id; } }; } }; },
  getFileById: function (id) { var f = jzdL_("file:" + id, null); if (!f) throw new Error("見つかりません"); return { setTrashed: function () { try { JZD_ST.removeItem(JZD_NS + "file:" + id); } catch (e) { } }, getBlob: function () { return { getContentType: function () { return f.type; }, getBytes: function () { return f.b; } }; } }; } };
function newToken_() { return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ""); }
function parse_(s, d) { try { return s ? (typeof s === "string" ? JSON.parse(s) : s) : d; } catch (e) { return d; } }
function iso_(x) { return x ? new Date(x).toISOString() : ""; }
function hist_(no, kind, text) { var h = jzdL_("hist", []); h.push({ ts: new Date().toISOString(), no: no, kind: kind, text: text }); jzdS_("hist", h.slice(-100)); }
function sendMail_(o) { JZD_MAILS.push(o); var m = jzdL_("mails", []); m.push({ to: o.to, subject: o.subject, body: o.body }); jzdS_("mails", m.slice(-50)); }
function Logger() { }
/* 見本の会員（電子契約で締結済み） */
function rows_() {
  return [
    { id: "IKK-DEMO-0001", status: "締結済み", template: "kaiin", cond: JSON.stringify({ type: "jigyosho" }), party_company: "見本デイサービス", party_name: "見本 花子", party_email: "kigyo@example.jp", values: JSON.stringify({ phone: "06-0000-0001", address: "大阪府大阪市北区見本町1-1" }), stopped: "", paid: "2026-12-01" },
    { id: "IKK-DEMO-0002", status: "締結済み", template: "kaiin", cond: JSON.stringify({ type: "hojin" }), party_company: "医療法人 見本会", party_name: "見本 一郎", party_email: "houjin@example.jp", values: JSON.stringify({ phone: "06-0000-0002", address: "大阪府堺市堺区見本町2-2" }), stopped: "", paid: "2026-12-01" },
    { id: "IKK-DEMO-0003", status: "締結済み", template: "kojin", cond: "", party_company: "", party_name: "見本 個人", party_email: "kojin@example.jp", values: "{}", stopped: "" }];
}


/* ================================================================
   人材スカウト（働く人の登録・会員企業のスカウト・求人と応募）
   支援会は「場の提供」だけを行う（特定募集情報等提供事業）。
   個別の推薦・面接の取り持ち・雇用のあっせんはしない（職業紹介にならないように）。
   ================================================================ */
var JZ = "人材", JZ_COLS = ["id", "email", "name", "phone", "quals", "exp", "styles", "areas", "wage", "start", "pr", "block", "status", "license_file", "license_ok", "created", "updated", "confirmed", "notice", "hired", "log"];
var KY = "求人", KY_COLS = ["id", "cid", "company", "title", "qual", "style", "area", "wage", "hours", "holidays", "body", "status", "created", "updated"];
var SC = "スカウト", SC_COLS = ["id", "kind", "cid", "company", "jz", "job", "message", "status", "created", "answered", "hired", "log"];
var JZ_SCOUT_MONTH = 30;      // 会員企業1社が1か月に送れるスカウトの上限
var JZ_CONFIRM_DAYS = 180;    // 「まだ探していますか」の確認の間隔
var JZ_GRACE_DAYS = 14;       // 確認に返事がないとき、非公開にするまでの日数

function jzOpen_() { return P("JZ_OPEN") === "1"; }
function jzUrl_(f) { return "https://119cm.net/jinzai/" + f; }
function tbl_(name, cols) {
  var sh = sheetOf_(name, cols);
  if (sh.getLastColumn() < cols.length) sh.getRange(1, 1, 1, cols.length).setValues([cols]);
  return sh;
}
function tRows_(name, cols) {
  var v = tbl_(name, cols).getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) { var o = { _row: i + 1 }; cols.forEach(function (c, j) { o[c] = v[i][j]; }); out.push(o); }
  return out;
}
function tSave_(name, cols, o) {
  // 電話番号などの「数字だけ」の文字は、表計算ソフトが数に変えて先頭の0が消えるため、文字として保存する
  var sh = tbl_(name, cols), line = cols.map(function (c) { var v = o[c]; v = v == null ? "" : (typeof v === "object" && !(v instanceof Date) ? JSON.stringify(v) : v); return typeof v === "string" && /^[0-9０-９+＋=\-][0-9０-９\-ー－\s]*$/.test(v) ? "'" + v : v; });
  if (o._row) sh.getRange(o._row, 1, 1, cols.length).setValues([line]); else { sh.appendRow(line); o._row = sh.getLastRow(); }
}
function tNewId_(prefix, rows) {
  var d = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyMMdd"), n = rows.filter(function (r) { return String(r.id).indexOf(prefix + d) === 0; }).length + 1;
  return prefix + d + "-" + ("00" + n).slice(-3);
}
function jzCut_(x, m) { return String(x == null ? "" : x).trim().slice(0, m || 120); }
function jzList_(x, n, m) { return (Array.isArray(x) ? x : []).map(function (v) { return jzCut_(v, m || 60); }).filter(Boolean).slice(0, n || 10); }
function jzNorm_(s) { return String(s || "").replace(/[\s　]/g, "").replace(/株式会社|有限会社|合同会社|一般社団法人|社会福祉法人|医療法人社団|医療法人|特定非営利活動法人|NPO法人|（株）|\(株\)|（有）|\(有\)/g, "").toLowerCase(); }
/* 自己PRに書かれたメールアドレス・電話番号は伏せる（名前を伏せたまま見せるため） */
function jzMask_(t) { return String(t || "").replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "（連絡先は伏せました）").replace(/[0０][0-9０-９]{1,4}[-ー−‐\s]?[0-9０-９]{1,4}[-ー−‐\s]?[0-9０-９]{3,4}/g, "（連絡先は伏せました）"); }
function jzLog_(o, msg) { o.log = (o.log ? o.log + "\n" : "") + Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd HH:mm") + "　" + msg; }
function jzMailOk_(m) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(m || "")); }
function jzFoot_() { return "\n\n" + ISSUER.service + "（運営 " + ISSUER.name + "）\n" + P("NOTIFY_TO") + "\n※支援会は求人・求職の場を用意しています。職業紹介（雇用のあっせん）は行っていません。"; }

/* ---- 会員企業かどうか（電子契約で会員申込書を締結し、退会していない事業所・法人・協賛会員） ---- */
function jzMembers_() {
  return rows_().filter(function (r) {
    if (String(r.status) !== "締結済み" || r.stopped || !r.paid) return false;   // 入金を確認した（登録完了の）会員だけ
    if (String(r.template).indexOf("kaiin") !== 0) return false;
    var c = parse_(r.cond, null), t = c && c.type;
    return ["jigyosho", "hojin", "kyosan"].indexOf(t) >= 0;
  }).map(function (r) {
    var v = parse_(r.values, {}) || {};
    return { cid: r.id, company: String(r.party_company || v.company || ""), person: String(v.name || r.party_name || ""), email: String(r.party_email || ""), phone: String(v.phone || ""), address: String(v.address || "") };
  });
}
function jzMember_(cid) { return jzMembers_().filter(function (m) { return m.cid === cid; })[0] || null; }

/* ---- メールの6けたの数字でログイン（働く人・会員企業の共通） ---- */
function jzOtp_(kind, email) {
  if (!jzMailOk_(email)) throw new Error("メールアドレスを正しく入れてください");
  var cache = CacheService.getScriptCache(), k = kind + "_" + email.toLowerCase(), n1 = +(cache.get("jzn_" + k) || 0), n2 = +(cache.get("jzn_all") || 0);
  if (n1 >= 5 || n2 >= 300) throw new Error("確認コードを送る回数が多すぎます。1時間ほどおいてお試しください。");
  cache.put("jzn_" + k, String(n1 + 1), 3600); cache.put("jzn_all", String(n2 + 1), 3600);
  var code = ("00000" + Math.floor(Math.random() * 1000000)).slice(-6);
  cache.put("jzc_" + k, code, 900); cache.remove("jzt_" + k);
  return code;
}
function jzVerify_(kind, email, code) {
  var cache = CacheService.getScriptCache(), k = kind + "_" + String(email || "").toLowerCase(), t = +(cache.get("jzt_" + k) || 0);
  if (t >= 8) throw new Error("間違いが続いたため、しばらく入力できません。確認コードを送り直してください。");
  var c = cache.get("jzc_" + k);
  if (!c || c !== String(code || "").replace(/\D/g, "")) { cache.put("jzt_" + k, String(t + 1), 1800); throw new Error("確認コードが違います。メールの6けたの数字を入れてください。"); }
  cache.remove("jzc_" + k); cache.remove("jzt_" + k);
  var s = newToken_(); cache.put("jzs_" + s, JSON.stringify({ kind: kind, email: String(email).toLowerCase() }), 21600);
  return s;
}
function jzSess_(d, kind) {
  var cache = CacheService.getScriptCache(), v = d.sess && cache.get("jzs_" + d.sess), s = parse_(v, null);
  if (!s || s.kind !== kind) { var e = new Error("ログインの有効期限が切れました。もう一度メールの確認コードで入ってください。"); e.needLogin = true; throw e; }
  cache.put("jzs_" + d.sess, v, 21600);
  return s;
}

/* ---- 入口 ---- */
function jinzai_(a, d) {
  try {
    if (a === "jz.status") return { ok: true, open: jzOpen_() };
    if (!jzOpen_()) throw new Error("人材スカウトは、受付の開始準備中です。開始までお待ちください。");
    if (a === "jz.otp") {
      var em = jzCut_(d.email, 120).toLowerCase(), code = jzOtp_("w", em);
      sendMail_({ to: em, name: ISSUER.service, subject: "【" + ISSUER.service + "】人材スカウトの確認コード " + code, body: "人材スカウトの確認コードは " + code + " です（15分間有効）。\n開いている画面に入れてください。\n\nお心当たりがない場合は、このメールを破棄してください。" + jzFoot_() });
      return { ok: true };
    }
    if (a === "jz.verify") { var s = jzVerify_("w", d.email, d.code), w = jzFind_(String(d.email).toLowerCase()); if (w) { w.confirmed = new Date(); w.notice = ""; tSave_(JZ, JZ_COLS, w); } return { ok: true, sess: s }; }
    if (a === "co.otp") {
      var ce = jzCut_(d.email, 120).toLowerCase(), m = jzMembers_().filter(function (x) { return x.email.toLowerCase() === ce; })[0];
      if (!m) throw new Error("このメールアドレスは、登録が完了した会員（事業所・法人・協賛）として見つかりません。会員登録のときのメールアドレスを入れてください（会費の入金を確認したあとに使えます）。");
      var cc = jzOtp_("c", ce);
      sendMail_({ to: ce, name: ISSUER.service, subject: "【" + ISSUER.service + "】人材スカウト（会員企業）の確認コード " + cc, body: m.company + "　" + m.person + " 様\n\n人材スカウト（会員企業）の確認コードは " + cc + " です（15分間有効）。\n開いている画面に入れてください。" + jzFoot_() });
      return { ok: true };
    }
    if (a === "co.verify") { return { ok: true, sess: jzVerify_("c", d.email, d.code) }; }
    if (a.indexOf("jz.") === 0) return jzWorker_(a, d, jzSess_(d, "w"));
    if (a.indexOf("co.") === 0) {
      var S = jzSess_(d, "c"), mem = jzMembers_().filter(function (x) { return x.email.toLowerCase() === S.email; })[0];
      if (!mem) throw new Error("会員の契約が確認できなくなりました。支援会にお問い合わせください。");
      return jzCompany_(a, d, mem);
    }
    throw new Error("不明な操作です");
  } catch (err) { return { ok: false, error: jaErr(err && err.message || err), needLogin: !!(err && err.needLogin) }; }
}

/* ---- 働く人 ---- */
function jzFind_(email) { return tRows_(JZ, JZ_COLS).filter(function (r) { return String(r.email).toLowerCase() === email && r.status !== "退会"; })[0] || null; }
function jzView_(w, full) {
  var o = { id: w.id, quals: parse_(w.quals, []), exp: String(w.exp || ""), styles: parse_(w.styles, []), areas: String(w.areas || ""), wage: String(w.wage || ""), start: String(w.start || ""), pr: String(w.pr || ""), licensed: w.license_ok === "確認済み", updated: iso_(w.updated) };
  if (full) { o.name = String(w.name || ""); o.email = String(w.email || ""); o.phone = String(w.phone || ""); o.block = parse_(w.block, []); o.status = String(w.status || ""); o.license = String(w.license_ok || ""); o.hasLicense = !!w.license_file; }
  return o;
}
function jzWorker_(a, d, S) {
  var w = jzFind_(S.email);
  if (a === "jz.me") return { ok: true, me: w ? jzView_(w, true) : null, email: S.email };
  if (a === "jz.save") {
    var p = d.profile || {}, isNew = !w;
    if (!jzCut_(p.name, 40)) throw new Error("お名前を入れてください");
    var quals = jzList_(p.quals, 8, 40); if (!quals.length) throw new Error("職種・資格を1つ以上選んでください");
    var areas = jzCut_(p.areas, 300); if (!areas) throw new Error("働きたい地域を1つ以上選んでください");
    if (isNew) { var all = tRows_(JZ, JZ_COLS); w = { id: tNewId_("JZ-", all), email: S.email, created: new Date(), status: "公開", license_ok: "" }; }
    w.name = jzCut_(p.name, 40); w.phone = jzCut_(p.phone, 20); w.quals = quals; w.exp = jzCut_(p.exp, 20); w.styles = jzList_(p.styles, 10, 30);
    w.areas = areas; w.wage = jzCut_(p.wage, 60); w.start = jzCut_(p.start, 30); w.pr = jzMask_(jzCut_(p.pr, 600)); w.block = jzList_(p.block, 10, 80);
    if ((p.status === "公開" || p.status === "非公開") && w.status !== "停止") w.status = p.status;
    w.updated = new Date(); w.confirmed = new Date(); w.notice = "";
    if (d.license && /^data:image\/(jpeg|png);base64,/.test(d.license) && d.license.length < 3000000) {
      var blob = Utilities.newBlob(Utilities.base64Decode(d.license.split(",")[1]), d.license.indexOf("png") > 0 ? "image/png" : "image/jpeg", w.id + "_資格証");
      var f = jzFolder_().createFile(blob); if (w.license_file) { try { DriveApp.getFileById(w.license_file).setTrashed(true); } catch (x) { } }
      w.license_file = f.getId(); w.license_ok = "確認待ち"; jzLog_(w, "資格証の写真を受け取った");
    }
    jzLog_(w, isNew ? "登録" : "内容を更新"); tSave_(JZ, JZ_COLS, w);
    if (isNew) {
      hist_(w.id, "人材スカウトに登録", quals.join("、") + "　" + areas, "", "本人", "人材");
      sendMail_({ to: P("NOTIFY_TO"), name: ISSUER.service, subject: "［人材スカウト］新しい登録 " + w.id, body: quals.join("、") + "\n" + areas + (w.license_ok ? "\n資格証の写真あり（管理画面の「人材」で確認してください）" : "") });
      sendMail_({ to: S.email, name: ISSUER.service, subject: "【" + ISSUER.service + "】人材スカウトに登録しました", body: w.name + " 様\n\n人材スカウトへのご登録ありがとうございます（登録番号 " + w.id + "）。\n会員の病院・介護事業所などから、お名前と連絡先を伏せた状態でスカウトが届きます。\nスカウトを「受ける」を押したときだけ、お名前と連絡先が相手に伝わります。\n\n届いたスカウト・求人の確認、内容の変更、非公開や退会：\n" + jzUrl_("touroku.html") + jzFoot_() });
    } else if (w.license_ok === "確認待ち" && d.license) {
      sendMail_({ to: P("NOTIFY_TO"), name: ISSUER.service, subject: "［人材スカウト］資格証の確認 " + w.id, body: "資格証の写真が届きました。管理画面の「人材」で確認してください。" });
    }
    return { ok: true, me: jzView_(w, true) };
  }
  if (!w) throw new Error("まだ登録がありません。先に登録してください。");
  if (w.status === "停止" && a !== "jz.leave") throw new Error("この登録は、支援会が利用を止めています。お問い合わせは " + P("NOTIFY_TO") + " へ。");
  if (a === "jz.scouts") {
    var jobs = tRows_(KY, KY_COLS), list = tRows_(SC, SC_COLS).filter(function (s) { return s.jz === w.id; }).reverse().map(function (s) {
      var j = jobs.filter(function (x) { return x.id === s.job; })[0], m = s.status === "承諾" || s.kind === "apply" ? jzMember_(s.cid) : null;
      return { id: s.id, kind: s.kind, company: String(s.company), message: String(s.message || ""), status: String(s.status), created: iso_(s.created), job: j ? jzJobView_(j) : null, hired: !!s.hired, contact: m ? { person: m.person, email: m.email, phone: m.phone, address: m.address } : null };
    });
    return { ok: true, list: list };
  }
  if (a === "jz.reply") {
    var s = tRows_(SC, SC_COLS).filter(function (x) { return x.id === d.id && x.jz === w.id; })[0];
    if (!s || s.kind !== "scout") throw new Error("スカウトが見つかりません");
    if (s.status !== "送信済み") throw new Error("このスカウトには、もう返事をしています");
    var m2 = jzMember_(s.cid); if (!m2) throw new Error("この会員企業は、現在スカウトを使えません");
    s.status = d.accept ? "承諾" : "辞退"; s.answered = new Date(); jzLog_(s, d.accept ? "本人が受けた（連絡先を開示）" : "本人が断った"); tSave_(SC, SC_COLS, s);
    hist_(s.id, d.accept ? "スカウトを受けた" : "スカウトを断った", w.id + " ← " + s.company, "", "本人", "人材");
    if (d.accept) {
      sendMail_({ to: m2.email, name: ISSUER.service, replyTo: w.email, subject: "【" + ISSUER.service + "】スカウトが受け入れられました（" + w.id + "）", body: m2.company + "　" + m2.person + " 様\n\n送ったスカウトを、登録者が「受ける」を選びました。ここからは直接ご連絡ください。\n\n登録番号：" + w.id + "\nお名前：" + w.name + "\nメール：" + w.email + "\n電話：" + (w.phone || "（未登録）") + "\n職種・資格：" + parse_(w.quals, []).join("、") + "\n\nこのメールに返信すると、ご本人に届きます。\n採用が決まったら、人材スカウトの画面で「採用が決まった」を押してください。\n" + jzUrl_("kigyo.html") + jzFoot_() });
      sendMail_({ to: w.email, name: ISSUER.service, replyTo: m2.email, subject: "【" + ISSUER.service + "】" + m2.company + " にあなたの連絡先を伝えました", body: w.name + " 様\n\n" + m2.company + " からのスカウトを受けました。先方から直接ご連絡があります。\n\n" + m2.company + "\n担当：" + m2.person + "\nメール：" + m2.email + "\n電話：" + (m2.phone || "") + "\n\nこのメールに返信すると、先方に届きます。" + jzFoot_() });
    }
    return { ok: true };
  }
  if (a === "jz.jobs") {
    var mems = jzMembers_().map(function (x) { return x.cid; }), f = d.filter || {}, bl = parse_(w.block, []).map(jzNorm_).filter(Boolean);
    var out = tRows_(KY, KY_COLS).filter(function (j) {
      if (j.status !== "公開" || mems.indexOf(j.cid) < 0) return false;
      if (bl.some(function (b) { var n = jzNorm_(j.company); return n && (n.indexOf(b) >= 0 || b.indexOf(n) >= 0); })) return false;
      if (f.qual && String(j.qual).indexOf(f.qual) < 0) return false;
      if (f.pref && String(j.area).indexOf(f.pref) < 0) return false;
      if (f.style && String(j.style).indexOf(f.style) < 0) return false;
      return true;
    }).reverse().slice(0, 100).map(jzJobView_);
    var applied = tRows_(SC, SC_COLS).filter(function (x) { return x.jz === w.id && x.kind === "apply"; }).map(function (x) { return x.job; });
    out.forEach(function (j) { j.applied = applied.indexOf(j.id) >= 0; });
    return { ok: true, list: out };
  }
  if (a === "jz.apply") {
    var job = tRows_(KY, KY_COLS).filter(function (x) { return x.id === d.job && x.status === "公開"; })[0];
    if (!job) throw new Error("この求人は、現在募集していません");
    var mem = jzMember_(job.cid); if (!mem) throw new Error("この求人は、現在募集していません");
    var sc = tRows_(SC, SC_COLS);
    if (sc.some(function (x) { return x.jz === w.id && x.job === job.id && x.kind === "apply"; })) throw new Error("この求人には、もう「話を聞きたい」を送っています");
    var cache = CacheService.getScriptCache(), na = +(cache.get("jza_" + w.id) || 0); if (na >= 10) throw new Error("今日はたくさん送っています。明日またお試しください。");
    cache.put("jza_" + w.id, String(na + 1), 86400);
    var o = { id: tNewId_("SC-", sc), kind: "apply", cid: job.cid, company: job.company, jz: w.id, job: job.id, message: jzCut_(d.message, 400), status: "承諾", created: new Date(), answered: new Date() };
    jzLog_(o, "本人が求人に「話を聞きたい」を送った（連絡先の開示に同意）"); tSave_(SC, SC_COLS, o);
    hist_(o.id, "求人に「話を聞きたい」", w.id + " → " + job.company + "（" + job.title + "）", "", "本人", "人材");
    sendMail_({ to: mem.email, name: ISSUER.service, replyTo: w.email, subject: "【" + ISSUER.service + "】求人「" + job.title + "」に、話を聞きたい方がいます", body: mem.company + "　" + mem.person + " 様\n\n人材スカウトの求人「" + job.title + "」に、登録者から「話を聞きたい」が届きました。直接ご連絡ください。\n\n登録番号：" + w.id + "\nお名前：" + w.name + "\nメール：" + w.email + "\n電話：" + (w.phone || "（未登録）") + "\n職種・資格：" + parse_(w.quals, []).join("、") + "\n経験：" + (w.exp || "") + "\nひとこと：" + (o.message || "（なし）") + "\n\nこのメールに返信すると、ご本人に届きます。" + jzFoot_() });
    return { ok: true };
  }
  if (a === "jz.hired") { return jzHired_(d.id, function (s) { return s.jz === w.id; }, "本人"); }
  if (a === "jz.leave") {
    if (w.license_file) { try { DriveApp.getFileById(w.license_file).setTrashed(true); } catch (x) { } }
    var keepId = w.id; JZ_COLS.forEach(function (c) { if (["id", "created", "_row"].indexOf(c) < 0) w[c] = ""; });
    w.status = "退会"; w.updated = new Date(); jzLog_(w, "本人が退会（登録情報を消去）"); tSave_(JZ, JZ_COLS, w);
    hist_(keepId, "人材スカウトを退会", "登録情報を消去", "", "本人", "人材");
    return { ok: true };
  }
  throw new Error("不明な操作です");
}
function jzFolder_() {
  var id = P("JZ_FOLDER");
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { } }
  var f = DriveApp.createFolder("医療介護支援会 人材スカウト 資格証（非公開）"); PropertiesService.getScriptProperties().setProperty("JZ_FOLDER", f.getId()); return f;
}
function jzJobView_(j) { return { id: j.id, company: String(j.company), title: String(j.title), qual: String(j.qual), style: String(j.style), area: String(j.area), wage: String(j.wage), hours: String(j.hours), holidays: String(j.holidays), body: String(j.body), status: String(j.status), updated: iso_(j.updated) }; }
function jzHired_(id, own, who) {
  var s = tRows_(SC, SC_COLS).filter(function (x) { return x.id === id && own(x); })[0];
  if (!s) throw new Error("見つかりません");
  if (s.status !== "承諾") throw new Error("連絡先をやりとりした相手だけ、採用の報告ができます");
  if (s.hired) return { ok: true };
  s.hired = new Date(); jzLog_(s, who + "が採用決定を報告"); tSave_(SC, SC_COLS, s);
  hist_(s.id, "採用が決まった（報告）", s.jz + " ／ " + s.company, "", who, "人材");
  return { ok: true };
}

/* ---- 会員企業 ---- */
function jzCompany_(a, d, mem) {
  var NG = function (j) { return jzNorm_(j); };
  if (a === "co.me") {
    var month = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyyMM"), used = tRows_(SC, SC_COLS).filter(function (s) { return s.cid === mem.cid && s.kind === "scout" && Utilities.formatDate(new Date(s.created), "Asia/Tokyo", "yyyyMM") === month; }).length;
    return { ok: true, company: mem.company, person: mem.person, left: Math.max(0, JZ_SCOUT_MONTH - used), limit: JZ_SCOUT_MONTH };
  }
  if (a === "co.search") {
    var f = d.filter || {}, me = NG(mem.company), sc = tRows_(SC, SC_COLS).filter(function (s) { return s.cid === mem.cid; });
    var list = tRows_(JZ, JZ_COLS).filter(function (w) {
      if (w.status !== "公開") return false;
      var bl = parse_(w.block, []).map(NG).filter(Boolean);
      if (me && bl.some(function (b) { return me.indexOf(b) >= 0 || b.indexOf(me) >= 0; })) return false;   // 今の勤務先などには表示しない
      if (f.qual && parse_(w.quals, []).indexOf(f.qual) < 0) return false;
      if (f.pref && String(w.areas).indexOf(f.pref) < 0) return false;
      if (f.style && parse_(w.styles, []).indexOf(f.style) < 0) return false;
      if (f.licensed && w.license_ok !== "確認済み") return false;
      return true;
    }).reverse().slice(0, 200).map(function (w) {
      var v = jzView_(w, false), mine = sc.filter(function (s) { return s.jz === w.id; }).slice(-1)[0];
      v.sent = mine ? String(mine.status) : ""; return v;
    });
    return { ok: true, list: list };
  }
  if (a === "co.scout") {
    var w = tRows_(JZ, JZ_COLS).filter(function (x) { return x.id === d.jz && x.status === "公開"; })[0];
    if (!w) throw new Error("この方は、現在スカウトを受け付けていません");
    var bl2 = parse_(w.block, []).map(NG).filter(Boolean), me2 = NG(mem.company);
    if (me2 && bl2.some(function (b) { return me2.indexOf(b) >= 0 || b.indexOf(me2) >= 0; })) throw new Error("この方は、現在スカウトを受け付けていません");
    var msg = jzCut_(d.message, 800); if (msg.length < 20) throw new Error("スカウトの文章を20文字以上で書いてください（仕事の内容・条件など）");
    var all = tRows_(SC, SC_COLS), month = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyyMM");
    if (all.some(function (s) { return s.cid === mem.cid && s.jz === w.id && s.kind === "scout"; })) throw new Error("この方には、もうスカウトを送っています（同じ方へは1回だけです）");
    var used = all.filter(function (s) { return s.cid === mem.cid && s.kind === "scout" && Utilities.formatDate(new Date(s.created), "Asia/Tokyo", "yyyyMM") === month; }).length;
    if (used >= JZ_SCOUT_MONTH) throw new Error("今月送れるスカウトの数（" + JZ_SCOUT_MONTH + "件）に達しました。来月またお送りください。");
    var job = d.job ? tRows_(KY, KY_COLS).filter(function (x) { return x.id === d.job && x.cid === mem.cid; })[0] : null;
    var o = { id: tNewId_("SC-", all), kind: "scout", cid: mem.cid, company: mem.company, jz: w.id, job: job ? job.id : "", message: msg, status: "送信済み", created: new Date() };
    jzLog_(o, "会員企業がスカウトを送った"); tSave_(SC, SC_COLS, o);
    hist_(o.id, "スカウトを送った", mem.company + " → " + w.id, "", mem.company, "人材");
    sendMail_({ to: w.email, name: ISSUER.service, subject: "【" + ISSUER.service + "】" + mem.company + " からスカウトが届きました", body: w.name + " 様\n\n人材スカウトで、" + mem.company + " からスカウトが届きました。\nあなたのお名前と連絡先は、まだ先方に伝わっていません。\n\n" + (job ? "求人：" + job.title + "\n" : "") + "メッセージ：\n" + msg + "\n\n内容を見て「受ける」「断る」を選んでください（受けたときだけ、お名前と連絡先が先方に伝わります）。\n" + jzUrl_("touroku.html") + jzFoot_() });
    return { ok: true, left: JZ_SCOUT_MONTH - used - 1 };
  }
  if (a === "co.sent") {
    var jz = tRows_(JZ, JZ_COLS), jobs = tRows_(KY, KY_COLS);
    var list2 = tRows_(SC, SC_COLS).filter(function (s) { return s.cid === mem.cid; }).reverse().map(function (s) {
      var w2 = jz.filter(function (x) { return x.id === s.jz; })[0], j = jobs.filter(function (x) { return x.id === s.job; })[0];
      var r = { id: s.id, kind: s.kind, jz: s.jz, status: String(s.status), created: iso_(s.created), message: String(s.message || ""), job: j ? String(j.title) : "", hired: !!s.hired, profile: w2 && w2.status !== "退会" ? jzView_(w2, false) : null };
      if (s.status === "承諾" && w2 && w2.status !== "退会") r.contact = { name: String(w2.name), email: String(w2.email), phone: String(w2.phone || "") };
      return r;
    });
    return { ok: true, list: list2 };
  }
  if (a === "co.jobs") { return { ok: true, list: tRows_(KY, KY_COLS).filter(function (j) { return j.cid === mem.cid && j.status !== "削除"; }).reverse().map(jzJobView_) }; }
  if (a === "co.jobSave") {
    var p = d.job || {}, rows = tRows_(KY, KY_COLS), j2 = p.id ? rows.filter(function (x) { return x.id === p.id && x.cid === mem.cid; })[0] : null;
    if (p.id && !j2) throw new Error("求人が見つかりません");
    if (p.remove) { j2.status = "削除"; j2.updated = new Date(); tSave_(KY, KY_COLS, j2); return { ok: true }; }
    var need = { title: "求人のタイトル", qual: "募集する職種・資格", style: "働き方", area: "勤務地", wage: "給与", hours: "勤務時間", holidays: "休日" };
    Object.keys(need).forEach(function (k) { if (!jzCut_(p[k], 10)) throw new Error(need[k] + "を入れてください"); });
    if (rows.filter(function (x) { return x.cid === mem.cid && x.status === "公開"; }).length >= 20 && !j2) throw new Error("公開できる求人は20件までです");
    if (!j2) j2 = { id: tNewId_("KY-", rows), cid: mem.cid, created: new Date() };
    j2.company = mem.company; j2.title = jzCut_(p.title, 60); j2.qual = jzCut_(p.qual, 60); j2.style = jzCut_(p.style, 60); j2.area = jzCut_(p.area, 120);
    j2.wage = jzCut_(p.wage, 120); j2.hours = jzCut_(p.hours, 120); j2.holidays = jzCut_(p.holidays, 120); j2.body = jzCut_(p.body, 1500);
    j2.status = p.status === "非公開" ? "非公開" : "公開"; j2.updated = new Date(); tSave_(KY, KY_COLS, j2);
    hist_(j2.id, "求人票を保存", mem.company + "：" + j2.title + "（" + j2.status + "）", "", mem.company, "人材");
    return { ok: true, job: jzJobView_(j2) };
  }
  if (a === "co.hired") { return jzHired_(d.id, function (s) { return s.cid === mem.cid; }, mem.company); }
  if (a === "co.report") {
    var t = jzCut_(d.text, 600); if (!t) throw new Error("内容を書いてください");
    sendMail_({ to: P("NOTIFY_TO"), name: ISSUER.service, replyTo: mem.email, subject: "［人材スカウト］会員企業からの連絡", body: mem.company + "　" + mem.person + "\n対象：" + jzCut_(d.target, 40) + "\n\n" + t });
    return { ok: true };
  }
  throw new Error("不明な操作です");
}

/* ---- 1日1回：6か月ごとの「まだ探していますか」 ---- */
function jzDaily_() {
  if (!jzOpen_()) return;
  var now = Date.now(), D = 864e5;
  tRows_(JZ, JZ_COLS).forEach(function (w) {
    if (w.status !== "公開" || !w.email) return;
    var last = new Date(w.confirmed || w.updated || w.created).getTime();
    if (!w.notice && now - last > JZ_CONFIRM_DAYS * D) {
      w.notice = new Date(); jzLog_(w, "まだ探しているかの確認メールを送った"); tSave_(JZ, JZ_COLS, w);
      sendMail_({ to: w.email, name: ISSUER.service, subject: "【" + ISSUER.service + "】人材スカウト：今もお仕事を探していますか？", body: w.name + " 様\n\n人材スカウトにご登録いただいてから、しばらくたちました。\n今もお仕事を探している場合は、" + JZ_GRACE_DAYS + "日以内に下の画面にログインしてください（ログインするだけで、そのまま公開が続きます）。\nログインがない場合は、会員企業から見えないように自動で非公開にします。\n\n" + jzUrl_("touroku.html") + jzFoot_() });
    } else if (w.notice && now - new Date(w.notice).getTime() > JZ_GRACE_DAYS * D) {
      w.status = "非公開"; w.notice = ""; jzLog_(w, "返事がないため自動で非公開にした"); tSave_(JZ, JZ_COLS, w);
      sendMail_({ to: w.email, name: ISSUER.service, subject: "【" + ISSUER.service + "】人材スカウトを非公開にしました", body: w.name + " 様\n\nご返事がなかったため、登録を非公開にしました（会員企業からは見えません）。\nまた探すときは、画面にログインして「公開」に戻してください。\n" + jzUrl_("touroku.html") + jzFoot_() });
    }
  });
}

/* ---- 管理画面（管理者のみ） ---- */
function jzAdmin_(a, d) {
  if (a === "admin.jinzai") {
    var sc = tRows_(SC, SC_COLS);
    return { ok: true, open: jzOpen_(), limit: JZ_SCOUT_MONTH,
      workers: tRows_(JZ, JZ_COLS).filter(function (w) { return w.status !== "退会"; }).reverse().map(function (w) { var v = jzView_(w, true); v.created = iso_(w.created); v.scouts = sc.filter(function (s) { return s.jz === w.id; }).length; v.log = String(w.log || ""); return v; }),
      scouts: sc.reverse().slice(0, 500).map(function (s) { return { id: s.id, kind: s.kind, company: String(s.company), jz: s.jz, job: s.job, status: String(s.status), created: iso_(s.created), answered: iso_(s.answered), hired: iso_(s.hired), message: String(s.message || "") }; }),
      jobs: tRows_(KY, KY_COLS).filter(function (j) { return j.status !== "削除"; }).reverse().map(function (j) { var v = jzJobView_(j); v.cid = j.cid; return v; }),
      members: jzMembers_().map(function (m) { return { cid: m.cid, company: m.company, person: m.person, email: m.email }; }) };
  }
  if (a === "admin.jinzaiSet") {
    var w = tRows_(JZ, JZ_COLS).filter(function (x) { return x.id === d.id; })[0]; if (!w) throw new Error("見つかりません");
    if (d.license === "確認済み" || d.license === "差し戻し") { w.license_ok = d.license; jzLog_(w, "資格証を" + d.license + "にした（" + ACTOR_ + "）");
      if (d.license === "差し戻し") sendMail_({ to: w.email, name: ISSUER.service, subject: "【" + ISSUER.service + "】資格証の写真を確認できませんでした", body: w.name + " 様\n\n送っていただいた資格証の写真を確認できませんでした。" + (d.reason ? "\n理由：" + jzCut_(d.reason, 200) : "") + "\nお手数ですが、文字がはっきり読める写真を、画面から送り直してください。\n" + jzUrl_("touroku.html") + jzFoot_() }); }
    if (d.status === "公開" || d.status === "非公開" || d.status === "停止") { w.status = d.status; jzLog_(w, "状態を「" + d.status + "」にした（" + ACTOR_ + "）"); }
    w.updated = new Date(); tSave_(JZ, JZ_COLS, w); hist_(w.id, "人材の登録を変更", (d.license ? "資格証：" + d.license : "") + (d.status ? " 状態：" + d.status : ""), "", null, "人材");
    return { ok: true };
  }
  if (a === "admin.jinzaiLicense") {
    var w2 = tRows_(JZ, JZ_COLS).filter(function (x) { return x.id === d.id; })[0]; if (!w2 || !w2.license_file) throw new Error("資格証の写真がありません");
    var f = DriveApp.getFileById(w2.license_file), b = f.getBlob(); return { ok: true, image: "data:" + b.getContentType() + ";base64," + Utilities.base64Encode(b.getBytes()) };
  }
  if (a === "admin.jinzaiJob") {
    var j = tRows_(KY, KY_COLS).filter(function (x) { return x.id === d.id; })[0]; if (!j) throw new Error("見つかりません");
    j.status = d.status === "公開" ? "公開" : "非公開"; j.updated = new Date(); tSave_(KY, KY_COLS, j); hist_(j.id, "求人票の公開を変更", j.company + "：" + j.title + " → " + j.status, "", null, "人材");
    return { ok: true };
  }
  if (a === "admin.jinzaiOpen") {
    PropertiesService.getScriptProperties().setProperty("JZ_OPEN", d.open ? "1" : "0"); hist_("", "人材スカウトの受付", d.open ? "開始した" : "止めた", "", null, "人材");
    return { ok: true, open: jzOpen_() };
  }
  throw new Error("不明な操作です");
}


/* ---- ここから見本用の置き換え（同じ名前の関数は、後に書いたものが使われる） ---- */
function tbl_() { return null; }
function tRows_(name, cols) { return jzdL_("t:" + name, []).map(function (r, i) { var o = { _row: i + 2 }; cols.forEach(function (c) { o[c] = r[c] == null ? "" : r[c]; }); return o; }); }
function tSave_(name, cols, o) {
  var l = jzdL_("t:" + name, []), line = {};
  cols.forEach(function (c) { var v = o[c]; line[c] = v == null ? "" : (v instanceof Date ? v.toISOString() : typeof v === "object" ? JSON.stringify(v) : v); });
  if (o._row) l[o._row - 2] = line; else { l.push(line); o._row = l.length + 1; }
  jzdS_("t:" + name, l);
}
function jzFolder_() { return DriveApp.getFolderById("demo"); }
var jzOtpReal_ = jzOtp_;
jzOtp_ = function (kind, email) { jzOtpReal_(kind, email); CacheService.getScriptCache().put("jzc_" + kind + "_" + String(email).toLowerCase(), "123456", 900); return "123456"; };
/* 見本の登録者と求人（はじめて開いたときだけ作る） */
var JZD_LIC = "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";
(function seed() {
  if (jzdL_("seeded", false)) return; jzdS_("seeded", true);
  var D = function (days) { return new Date(Date.now() - days * 864e5); };
  [["見本 A", ["看護師"], "5〜10年", ["常勤", "夜勤のみ"], "大阪府 大阪市北区、大阪府 吹田市", "月給28万円以上", "3か月以内", "急性期病棟で7年。訪問看護にも興味があります。", "確認済み"],
   ["見本 B", ["介護福祉士", "初任者研修"], "3〜5年", ["非常勤（パート）", "扶養内"], "大阪府 堺市堺区", "時給1,300円以上", "すぐに", "子育て中のため、平日の日中を希望します。", ""],
   ["見本 C", ["理学療法士"], "1〜3年", ["常勤"], "兵庫県 尼崎市、大阪府 大阪市淀川区", "", "半年以内", "通所リハビリで経験を積みたいです。", "確認待ち"],
   ["見本 D", ["無資格（未経験歓迎）"], "未経験", ["非常勤（パート）", "ブランクあり"], "大阪府 大阪市北区", "", "1か月以内", "資格は働きながら取りたいです。", ""]].forEach(function (x, i) {
    tSave_(JZ, JZ_COLS, { id: "JZ-DEMO-00" + (i + 1), email: "w" + (i + 1) + "@example.jp", name: x[0], phone: "090-0000-000" + (i + 1), quals: x[1], exp: x[2], styles: x[3], areas: x[4], wage: x[5], start: x[6], pr: x[7], block: i === 1 ? ["医療法人 見本会"] : [], status: "公開", license_ok: x[8], license_file: x[8] ? jzFolder_().createFile({ b: JZD_LIC, type: "image/jpeg" }).getId() : "", created: D(20 - i), updated: D(10 - i), confirmed: D(10 - i) });
  });
  tSave_(KY, KY_COLS, { id: "KY-DEMO-001", cid: "IKK-DEMO-0002", company: "医療法人 見本会", title: "訪問看護ステーションの看護師（常勤）", qual: "看護師", style: "常勤", area: "大阪府 堺市堺区", wage: "月給30万〜36万円", hours: "8:30〜17:30（休憩60分）", holidays: "土日祝・年末年始（年間休日120日）", body: "1日4〜5件の訪問。電動自転車・社用車あり。オンコールは月4回程度。", status: "公開", created: D(5), updated: D(5) });
  tSave_(SC, SC_COLS, { id: "SC-DEMO-001", kind: "scout", cid: "IKK-DEMO-0002", company: "医療法人 見本会", jz: "JZ-DEMO-003", job: "", message: "当法人の通所リハビリで、理学療法士を募集しています。見学だけでも歓迎です。", status: "送信済み", created: D(1) });
})();
window.JZ_DEMO = function (a, d) {
  var r = a.indexOf("admin.") === 0 ? (function () { try { return jzAdmin_(a, d || {}); } catch (e) { return { ok: false, error: e.message }; } })() : jinzai_(a, d || {});
  return new Promise(function (ok, ng) { setTimeout(function () { if (r.ok) ok(r); else { var e = new Error(r.error); e.needLogin = r.needLogin; ng(e); } }, 250); });
};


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

/* 空き照会のお試し表示：台帳の代わりに見本の事業所を使う */
function jaErr(m) { return String(m || ""); }
function ldMembers_() {
  var n = function (s) { return String(s || "").replace(/[\s　]/g, "").replace(/株式会社|有限会社|合同会社|一般社団法人|社会福祉法人|医療法人社団|医療法人|特定非営利活動法人|NPO法人/g, ""); };
  return { norm: n, set: {} };
}
function ldAll_() {
  var R = function (k, svc, name, corp, city, addr, tel) { var r = []; r[0] = k; r[2] = svc; r[3] = name; r[4] = corp; r[6] = city; r[7] = addr; r[10] = tel; r[15] = "会員"; return r; };
  return [
    R("150-1", "通所介護", "見本デイサービス", "見本デイサービス", "大阪市北区", "大阪府大阪市北区見本町1-1", "06-0000-0001"),
    R("520-1", "介護老人保健施設", "見本会 老健さくら", "医療法人 見本会", "堺市堺区", "大阪府堺市堺区見本町2-2", "06-0000-0002"),
    R("210-1", "短期入所生活介護", "見本会 ショートステイ", "医療法人 見本会", "堺市堺区", "大阪府堺市堺区見本町2-3", "06-0000-0003"),
    R("130-1", "訪問看護", "見本会 訪問看護ステーション", "医療法人 見本会", "大阪市北区", "大阪府大阪市北区見本町3-1", "06-0000-0004")];
}
window.JZ_DEMO = function (a, d) {
  var r = aki_(a, d || {});
  return new Promise(function (ok, ng) { setTimeout(function () { if (r.ok) ok(r); else ng(new Error(r.error)); }, 250); });
};
window.AK_DEMO_MAILS = function () { return jzdL_("mails", []); };

})();
