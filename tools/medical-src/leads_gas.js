
/* ================================================================
   営業台帳（大阪の全介護事業所）
   厚生労働省「介護サービス情報の公表システム」のオープンデータ（CC BY 4.0）を取り込み、
   会員／未会員／商談中を管理する。取込は数回に分けて自動で続ける（1回6分の上限があるため）。
   ================================================================ */
var LD = "営業台帳", LD_TMP = "営業台帳_取込";
var LD_COLS = ["key", "no", "svc", "name", "corp", "corp_no", "city", "addr", "lat", "lng", "tel", "fax", "cap", "url", "seen", "status", "memo", "updated", "by"];
var LD_STATUS = ["未接触", "案内済み", "商談中", "会員", "対象外"];
var LD_SRC = "https://www.mhlw.go.jp/stf/kaigo-kouhyou_opendata.html";
var LD_PREF = "大阪府";

function ldList_() {
  var html = UrlFetchApp.fetch(LD_SRC, { muteHttpExceptions: true }).getContentText("UTF-8");
  var m = html.match(/https?:\/\/[^"']*jigyosho_\d+_all_\d+\.csv|\/content\/\d+\/jigyosho_\d+_all_\d+\.csv/g) || [], best = {};
  m.forEach(function (u) {
    if (u.charAt(0) === "/") u = "https://www.mhlw.go.jp" + u;
    var p = u.match(/jigyosho_(\d+)_all_(\d+)\.csv/); if (!p) return;
    if (!best[p[1]] || best[p[1]].t < p[2]) best[p[1]] = { u: u, t: p[2] };
  });
  return Object.keys(best).sort().map(function (k) { return best[k].u; });
}
function ldSheet_(name) {
  var sh = sheetOf_(name, LD_COLS);
  if (sh.getLastColumn() < LD_COLS.length) sh.getRange(1, 1, 1, LD_COLS.length).setValues([LD_COLS]);
  return sh;
}
/* 取込を始める（管理画面のボタン、または編集画面から） */
function leadsImport() {
  var files = ldList_();
  if (!files.length) throw new Error("厚生労働省のページからデータの場所を読み取れませんでした。少しおいてもう一度お試しください。");
  var tmp = ldSheet_(LD_TMP); if (tmp.getLastRow() > 1) tmp.getRange(2, 1, tmp.getLastRow() - 1, LD_COLS.length).clearContent();
  PropertiesService.getScriptProperties().setProperty("LD_IMPORT", JSON.stringify({ files: files, i: 0, rows: 0, started: new Date().toISOString() }));
  hist_("", "営業台帳の取込を始めた", files.length + " 種類のサービスのデータ", "", null, "設定");
  return leadsImportCont();
}
function leadsImportCont() {
  var pr = PropertiesService.getScriptProperties(), st = parse_(pr.getProperty("LD_IMPORT"), null);
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "leadsImportCont") ScriptApp.deleteTrigger(t); });
  if (!st || st.done) return { ok: true, done: true };
  var t0 = Date.now(), tmp = ldSheet_(LD_TMP), today = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd");
  while (st.i < st.files.length && Date.now() - t0 < 240000) {
    var u = st.files[st.i], code = (u.match(/jigyosho_(\d+)_/) || [])[1];
    try {
      var res = UrlFetchApp.fetch(u, { muteHttpExceptions: true });
      if (res.getResponseCode() === 200) {
        var txt = res.getContentText("UTF-8");
        if (txt.indexOf("都道府県") < 0) txt = res.getContentText("Shift_JIS");
        var lines = txt.split(/\r?\n/), head = Utilities.parseCsv(lines[0])[0], pick = lines.filter(function (l, k) { return k > 0 && l.indexOf("," + LD_PREF + ",") >= 0; });
        if (pick.length) {
          var H = {}; head.forEach(function (h, k) { H[h.replace(/^\uFEFF/, "")] = k; });
          var col = function (r, n) { var k = H[n]; return k == null ? "" : String(r[k] || "").trim(); };
          var out = Utilities.parseCsv(pick.join("\n")).filter(function (r) { return col(r, "都道府県名") === LD_PREF; }).map(function (r) {
            var no = col(r, "事業所番号") || col(r, "No");
            return [code + "-" + no, no, col(r, "サービスの種類"), col(r, "事業所名"), col(r, "法人の名称"), col(r, "法人番号"), col(r, "市区町村名"), col(r, "住所") + (col(r, "方書（ビル名等）") ? " " + col(r, "方書（ビル名等）") : ""),
              +col(r, "緯度") || "", +col(r, "経度") || "", "'" + col(r, "電話番号"), "'" + col(r, "FAX番号"), col(r, "定員"), col(r, "URL"), today, "", "", "", ""];
          });
          if (out.length) tmp.getRange(tmp.getLastRow() + 1, 1, out.length, LD_COLS.length).setValues(out);
          st.rows += out.length;
        }
      }
    } catch (e) { Logger.log(u + " " + e); st.err = (st.err || 0) + 1; }
    st.i++;
    pr.setProperty("LD_IMPORT", JSON.stringify(st));
  }
  if (st.i < st.files.length) {
    ScriptApp.newTrigger("leadsImportCont").timeBased().after(60 * 1000).create();
    return { ok: true, done: false, i: st.i, n: st.files.length, rows: st.rows };
  }
  ldMerge_();
  st.done = true; st.finished = new Date().toISOString(); pr.setProperty("LD_IMPORT", JSON.stringify(st));
  hist_("", "営業台帳の取込が終わった", st.rows + " 件（" + st.files.length + " 種類）" + (st.err ? "／読めなかったデータ " + st.err + " 件" : ""), "", null, "設定");
  return { ok: true, done: true, rows: st.rows };
}
/* 取込分を本台帳にまとめる（状態・メモは残す） */
function ldMerge_() {
  var main = ldSheet_(LD), tmp = ldSheet_(LD_TMP);
  var old = main.getLastRow() > 1 ? main.getRange(2, 1, main.getLastRow() - 1, LD_COLS.length).getValues() : [];
  var keep = {}; old.forEach(function (r) { keep[r[0]] = r; });
  var nv = tmp.getLastRow() > 1 ? tmp.getRange(2, 1, tmp.getLastRow() - 1, LD_COLS.length).getValues() : [];
  var seen = {}, out = [];
  nv.forEach(function (r) {
    if (seen[r[0]]) return; seen[r[0]] = 1;
    var o = keep[r[0]]; if (o) { r[15] = o[15]; r[16] = o[16]; r[17] = o[17]; r[18] = o[18]; }
    r[10] = "'" + String(r[10]).replace(/^'/, ""); r[11] = "'" + String(r[11]).replace(/^'/, "");
    out.push(r);
  });
  old.forEach(function (r) { if (!seen[r[0]] && (r[15] || r[16])) { r[10] = "'" + String(r[10]).replace(/^'/, ""); r[11] = "'" + String(r[11]).replace(/^'/, ""); out.push(r); } }); // 公表から消えても、手を付けた先は残す
  if (main.getLastRow() > 1) main.getRange(2, 1, main.getLastRow() - 1, LD_COLS.length).clearContent();
  for (var i = 0; i < out.length; i += 5000) main.getRange(2 + i, 1, Math.min(5000, out.length - i), LD_COLS.length).setValues(out.slice(i, i + 5000));
  tmp.getRange(2, 1, Math.max(1, tmp.getLastRow() - 1), LD_COLS.length).clearContent();
  CacheService.getScriptCache().remove("ld_all");
}
/* 会員かどうか（電子契約で入金済み・退会していない会員と、法人名・事業所名が合うか） */
function ldMembers_() {
  var n = function (s) { return String(s || "").replace(/[\s　]/g, "").replace(/株式会社|有限会社|合同会社|一般社団法人|社会福祉法人|医療法人社団|医療法人|特定非営利活動法人|NPO法人|（株）|\(株\)|（有）|\(有\)/g, "").toLowerCase(); };
  var set = {};
  rows_().forEach(function (r) { if (String(r.template).indexOf("kaiin") === 0 && String(r.status) === "締結済み" && !r.stopped) { var v = n(r.party_company); if (v.length >= 2) set[v] = 1; } });
  return { norm: n, set: set };
}
function ldAll_() {
  var sh = ldSheet_(LD); if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, LD_COLS.length).getValues();
}
function leadsAdmin_(a, d) {
  if (a === "admin.leadsImport") return leadsImport();
  if (a === "admin.leadsState") {
    var st = parse_(PropertiesService.getScriptProperties().getProperty("LD_IMPORT"), null);
    return { ok: true, import: st ? { done: !!st.done, i: st.i, n: st.files.length, rows: st.rows, started: st.started, finished: st.finished || "", err: st.err || 0 } : null };
  }
  if (a === "admin.leads") {
    var f = d.filter || {}, q = String(f.q || "").trim().toLowerCase(), M = ldMembers_(), rows = ldAll_(), cities = {}, svcs = {}, cnt = {};
    LD_STATUS.forEach(function (s) { cnt[s] = 0; });
    var hit = [];
    rows.forEach(function (r, i) {
      var st = r[15] || "未接触"; if (st !== "会員" && (M.set[M.norm(r[4])] || M.set[M.norm(r[3])])) st = "会員";
      cities[r[6]] = 1; svcs[r[2]] = 1; cnt[st] = (cnt[st] || 0) + 1;
      if (f.city && r[6] !== f.city) return; if (f.svc && r[2] !== f.svc) return; if (f.status && st !== f.status) return;
      if (q && (r[3] + " " + r[4] + " " + r[7] + " " + r[10]).toLowerCase().indexOf(q) < 0) return;
      hit.push({ row: i + 2, key: r[0], no: String(r[1]), svc: r[2], name: r[3], corp: r[4], city: r[6], addr: r[7], lat: r[8], lng: r[9], tel: String(r[10]), fax: String(r[11]), cap: r[12], url: r[13], seen: iso_(r[14]) || String(r[14]), status: st, memo: String(r[16] || ""), updated: iso_(r[17]), by: String(r[18] || "") });
    });
    var corp = {}; hit.forEach(function (h) { if (h.corp) corp[h.corp] = (corp[h.corp] || 0) + 1; });
    return { ok: true, total: rows.length, count: cnt, hit: hit.length, list: hit.slice(0, 600), points: hit.slice(0, 4000).filter(function (h) { return h.lat && h.lng; }).map(function (h) { return [h.lat, h.lng, h.status, h.name, h.key]; }),
      cities: Object.keys(cities).filter(Boolean).sort(), svcs: Object.keys(svcs).filter(Boolean).sort(), statuses: LD_STATUS, corps: Object.keys(corp).length };
  }
  if (a === "admin.leadSet") {
    var sh = ldSheet_(LD), r = +d.row; if (!(r >= 2)) throw new Error("対象が見つかりません");
    var cur = sh.getRange(r, 1, 1, LD_COLS.length).getValues()[0]; if (cur[0] !== d.key) throw new Error("台帳が更新されています。画面を読み込み直してください。");
    if (d.status != null) { if (LD_STATUS.indexOf(d.status) < 0) throw new Error("状態の指定が正しくありません"); cur[15] = d.status; }
    if (d.memo != null) cur[16] = String(d.memo).slice(0, 500);
    cur[17] = new Date(); cur[18] = ACTOR_ || ""; cur[10] = "'" + String(cur[10]).replace(/^'/, ""); cur[11] = "'" + String(cur[11]).replace(/^'/, "");
    sh.getRange(r, 1, 1, LD_COLS.length).setValues([cur]);
    hist_(d.key, "営業台帳を更新", cur[3] + "：" + (d.status || "") + (d.memo ? "（メモ）" : ""), "", null, "設定");
    return { ok: true };
  }
  throw new Error("不明な操作です");
}
