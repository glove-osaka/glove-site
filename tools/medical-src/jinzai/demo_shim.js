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
