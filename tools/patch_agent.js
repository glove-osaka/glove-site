/* 代理店の機能を台帳のプログラムへ入れる（Apps Script の画面で実行） 2026-12-26
   使い方：BASE に raw の場所を入れて実行。'ok' が返れば成功（保存とデプロイは別） */
(async function (BASE) {
  var M = monaco.editor.getModels(), out = [];
  var mK = M.filter(function (m) { return m.getValue().indexOf('家じまい123　管理画面') >= 0 && m.getValue().indexOf('var K_TABLES') >= 0; })[0];
  var mC = M.filter(function (m) { return m.getValue().indexOf('var TEMPLATES = {') >= 0; })[0];
  if (!mK || !mC) return 'NG: ファイルが見つからない';
  if (mK.getValue().indexOf('function agDispatch_') >= 0) return 'already';
  var SRC = await (await fetch(BASE + 'tools/gas_agent.js')).text(), TPL = await (await fetch(BASE + 'tools/gas_agent_tpl.js')).text();
  if (SRC.indexOf('function agDispatch_') < 0 || TPL.indexOf('dairi_k') < 0) return 'NG: 取り込み失敗';
  function ap(t, L) { for (var i = 0; i < L.length; i++) { var n = t.split(L[i][0]).length - 1; if (n !== 1) out.push('NG ' + n + ': ' + L[i][0].slice(0, 70)); else t = t.replace(L[i][0], function () { return L[i][1]; }); } return t; }
  var AGT = "  agent: {\n    sheet: '代理店', prefix: 'AG',\n    cols: ['id', 'created', 'kind', 'name', 'person', 'phone', 'email', 'address', 'rate_type', 'rate', 'rate_note', 'active', 'code', 'login_id', 'pass_salt', 'pass_hash', 'bank', 'memo', 'updated', 'last_login', 'log']\n  },\n  agentpay: {\n    sheet: '代理店報酬の支払い', prefix: 'AP',\n    cols: ['id', 'created', 'agent_id', 'agent_name', 'ym', 'amount', 'status', 'paid_at', 'memo', 'log']\n  },\n";
  var KL = [
    ["'last_login', 'meet_url', 'payout_bank']", "'last_login', 'meet_url', 'payout_bank', 'agent']"],
    ["'pg_token', 'matome', 'line_uid']", "'pg_token', 'matome', 'line_uid', 'agent']"],
    ["  staff: {\n    sheet: '担当者'", AGT + "  staff: {\n    sheet: '担当者'"],
    ["    case 'kanri.report.send': return kReportSend_(req);\n    default:", "    case 'kanri.report.send': return kReportSend_(req);\n    case 'kanri.agents': case 'kanri.agentView': case 'kanri.agentSave': case 'kanri.agentPass': case 'kanri.agentPay': case 'kanri.agentLink': return kanriAgent_(action, req);\n    default:"],
    ["registered_by: kRefName_(g('ref', 20)),", "registered_by: kRefName_(g('ref', 20)), agent: (function () { var ag = agByCode_(g('ag', 20)); return ag && String(ag.kind) === '提携店紹介' ? String(ag.id) : ''; })(),"],
    ["    introFromForm_(o);\n    o.last_activity = o.created;", "    introFromForm_(o);\n    agentFromForm_(o);\n    o.last_activity = o.created;"],
    ["else if (kind === 'partner') o = kFind_('partner', req.id);", "else if (kind === 'partner') o = kFind_('partner', req.id); else if (kind === 'agent') o = kFind_('agent', req.id);"],
    ["kRows_('partner').some(function (x) { return String(x.login_id) === id && String(x.id) !== String(p.id); });", "kRows_('partner').some(function (x) { return String(x.login_id) === id && String(x.id) !== String(p.id); }) || kRows_('agent').some(function (x) { return String(x.login_id) === id; });"]
  ];
  var CL = [
    ["  if (!me) { C.put(fk, String(fails + 1)", "  if (!me && id) {\n    var ag = kRows_('agent').filter(function (x) { return String(x.login_id) === id && x.pass_hash && String(x.active) !== '停止'; })[0];\n    if (ag && hash_(pass, String(ag.pass_salt)) === String(ag.pass_hash)) { me = { r: 'agent', n: String(ag.name), g: String(ag.id), k: String(ag.kind) }; ag.last_login = kNow_(); kPut_('agent', ag); }\n  }\n  if (!me) { C.put(fk, String(fails + 1)"],
    ["a.indexOf('staff.') === 0 || a.indexOf('pt.') === 0) {", "a.indexOf('staff.') === 0 || a.indexOf('pt.') === 0 || a.indexOf('ag.') === 0) {"],
    ["            if (me.r === 'partner') {\n", "            if (me.r === 'agent') {\n              if (!(a.indexOf('ag.') === 0 || a === 'admin.me')) return { ok: false, error: '代理店のアカウントでは使えない操作です' };\n              var ra = a === 'admin.me' ? { ok: true, me: me } : agDispatch_(a, req);\n              return ra;\n            }\n            if (a.indexOf('ag.') === 0) return { ok: false, error: '代理店のアカウントで使う操作です' };\n            if (me.r === 'partner') {\n"],
    ["'kanri.gmLimit', 'kanri.backup'];", "'kanri.gmLimit', 'kanri.backup', 'kanri.agentSave', 'kanri.agentPass', 'kanri.agentPay', 'kanri.agentLink', 'ag.bank'];"],
    ["  mimawari: {\n", TPL + "  mimawari: {\n"]
  ];
  var tK = ap(mK.getValue(), KL), tC = ap(mC.getValue(), CL);
  if (out.length) return out.join('\n');
  mK.setValue(tK + '\n' + SRC); mC.setValue(tC);
  return 'ok';
})
