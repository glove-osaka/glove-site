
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
  } catch (err) { return { ok: false, error: String(err && err.message || err), needLogin: !!(err && err.needLogin) }; }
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
