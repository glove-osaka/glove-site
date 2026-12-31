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
