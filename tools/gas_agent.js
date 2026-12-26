
/* ==========================================================
   代理店（提携店紹介代理店・顧客紹介代理店）　2026-12-26
   - 代理店ごとに、報酬の決め方（率 or 定額）を管理画面で決める
   - 提携店紹介代理店：専用リンク（/touroku/?ag=コード 等）から申し込んだ提携先を記録
       率　：その提携先が家じまい123に払った紹介料（税抜）× 率
       定額：その提携先が「提携開始」になったら1社ごとに定額
   - 顧客紹介代理店：専用リンク（/?ag=コード 等）から来たお客様の相談を記録
       率　：そのお客様の案件で家じまい123に入った紹介料（税抜）× 率
       定額：その相談が「完了」になったら1件ごとに定額
   - 見込み＝まだ入金・完了していない分、確定＝入金・完了した分。支払いは管理者が記録する
   ========================================================== */
var AG_KINDS = ['提携店紹介', '顧客紹介'];
function agCode_() { var c; do { c = Utilities.getUuid().replace(/-/g, '').slice(0, 8); } while (kRows_('agent').some(function (x) { return String(x.code) === c; })); return c; }
function agByCode_(c) { if (!/^[0-9a-f]{8}$/.test(String(c || ''))) return null; return kRows_('agent').filter(function (x) { return String(x.code) === String(c) && ['停止'].indexOf(String(x.active)) < 0; })[0] || null; }
function agNum_(v) { return Number(String(v == null ? '' : v).replace(/[,，円％%\s]/g, '')) || 0; }
function agSite_() { return 'https://iejimai123.jp/'; }
function agLinks_(a) {
  var s = agSite_(), c = String(a.code || '');
  return String(a.kind) === '提携店紹介'
    ? [{ label: '提携先の登録ページ（面談なし）', url: s + 'touroku/?ag=' + c }, { label: '提携・協業の申し込み（面談あり）', url: s + 'kyoryoku/?ag=' + c }, { label: '提携先の募集の説明ページ', url: s + 'teikei/?ag=' + c }]
    : [{ label: '家じまい123のトップページ', url: s + '?ag=' + c }, { label: 'ご相談フォーム', url: s + 'contact/?ag=' + c }];
}
/* 申し込み・相談に代理店を付ける */
function agFromApply_(o, code) {
  var a = agByCode_(code); if (!a || String(a.kind) !== '提携店紹介') return;
  o.agent = String(a.id); kLogAdd_(o, '代理店（' + a.name + '）の紹介リンクから申し込み');
}
function agentFromForm_(o) {
  try {
    var txt = String((o.detail || '') + '\n' + (o.memo || '')), m = txt.match(/代理店コード[：:]?\s*([0-9a-f]{8})/); if (!m) return;
    var a = agByCode_(m[1]); if (!a || String(a.kind) !== '顧客紹介') return;
    if (o.intro_partner) { kLogAdd_(o, '代理店コード（' + a.name + '）付きでしたが、提携先からの紹介を優先しました'); return; }
    var dup = introDup_(o.phone, o.email);
    if (dup && String(dup.id) !== String(o.id)) { kLogAdd_(o, '代理店コード（' + a.name + '）付きでしたが、同じお客様が先に受付済み（' + dup.id + '）のため、紹介元にしませんでした'); return; }
    o.agent = String(a.id); kLogAdd_(o, '代理店（' + a.name + '）の紹介リンクからの相談');
  } catch (e) { console.log('agentFromForm_: ' + e); }
}
/* 1つの代理店の成績（見込み・確定） */
function agCalc_(a) {
  var type = String(a.rate_type || '率'), rate = agNum_(a.rate), items = [], aid = String(a.id);
  if (String(a.kind) === '提携店紹介') {
    var ps = kRows_('partner').filter(function (p) { return String(p.agent) === aid; });
    var fees = kRows_('fee').filter(function (f) { return String(f.status) !== '取り消し'; });
    ps.forEach(function (p) {
      var st = String(p.apply_status || ''), started = st === '提携開始', lost = st === '見送り' || String(p.active) === '停止';
      var row = { type: 'partner', id: String(p.id), name: String(p.name), created: kDay_(p.created), status: lost ? '見送り' : (started ? '提携中' : (st || '申込中')), lines: [] };
      if (type === '定額') { if (!lost) row.lines.push({ what: '提携1社の報酬', base: '', amount: Math.floor(rate), fixed: started, ym: started ? String(p.updated || p.created).slice(0, 7) : '' }); }
      else fees.forEach(function (f) { if (String(f.partner_id) !== String(p.id)) return; var b = agNum_(f.subtotal); if (!b) return; row.lines.push({ what: '紹介料 ' + String(f.period || f.issue_date || ''), base: b, amount: Math.floor(b * rate / 100), fixed: String(f.status) === '入金済み', ym: String(f.paid_at || f.issue_date || '').slice(0, 7) }); });
      items.push(row);
    });
  } else {
    var cs = kRows_('case').filter(function (c) { return String(c.agent) === aid; });
    var inv = {}; kRows_('invoice').forEach(function (v) { inv[String(v.id)] = String(v.case_id); });
    var feeByCase = {}; kRows_('fee').forEach(function (f) { if (String(f.status) === '取り消し') return; var list = []; try { list = JSON.parse(f.items || '{}').list || []; } catch (e) { } list.forEach(function (it) { var cid = it.src && inv[it.src]; if (!cid) return; (feeByCase[cid] = feeByCase[cid] || []).push({ name: String(it.name || '').slice(0, 40), base: Number(it.fee) || 0, paid: String(f.status) === '入金済み', ym: String(f.paid_at || f.issue_date || '').slice(0, 7) }); }); });
    cs.forEach(function (c) {
      var st = String(c.status || ''), done = st === '完了', lost = st === '見送り';
      var row = { type: 'case', id: String(c.id), name: agMaskName_(c.name), created: kDay_(c.created), status: st || '新規', lines: [] };
      if (type === '定額') { if (!lost) row.lines.push({ what: '紹介1件の報酬', base: '', amount: Math.floor(rate), fixed: done, ym: done ? String(c.updated || '').slice(0, 7) : '' }); }
      else (feeByCase[String(c.id)] || []).forEach(function (x) { row.lines.push({ what: '紹介料（' + x.name + '）', base: x.base, amount: Math.floor(x.base * rate / 100), fixed: x.paid, ym: x.ym }); });
      items.push(row);
    });
  }
  var est = 0, fix = 0; items.forEach(function (r) { r.lines.forEach(function (l) { if (l.fixed) fix += l.amount; else est += l.amount; }); });
  var pays = kRows_('agentpay').filter(function (p) { return String(p.agent_id) === aid && String(p.status) !== '取り消し'; }).map(function (p) { return { id: String(p.id), ym: String(p.ym), amount: agNum_(p.amount), paid_at: kDay_(p.paid_at), memo: String(p.memo || '') }; });
  var paid = pays.reduce(function (s, p) { return s + p.amount; }, 0);
  return { items: items, estimate: est, fixed: fix, paid: paid, unpaid: Math.max(0, fix - paid), pays: pays, count: items.length, active: items.filter(function (r) { return r.status !== '見送り'; }).length };
}
/* 代理店に見せるお客様の名前は、名字の1文字＋様だけ */
function agMaskName_(n) { n = String(n || '').trim(); return n ? n.charAt(0) + '〇〇 様' : 'お客様'; }
function agOut_(a, admin) {
  var o = { id: String(a.id), kind: String(a.kind), name: String(a.name), person: String(a.person || ''), phone: String(a.phone || ''), email: String(a.email || ''), address: String(a.address || ''), rate_type: String(a.rate_type || '率'), rate: String(a.rate || ''), rate_note: String(a.rate_note || ''), active: String(a.active || '有効'), code: String(a.code || ''), login_id: String(a.login_id || ''), has_pass: !!a.pass_hash, bank: String(a.bank || ''), created: kDay_(a.created), last_login: String(a.last_login || '') };
  if (admin) { o.memo = String(a.memo || ''); o.log = String(a.log || '[]'); }
  o.links = agLinks_(a); return o;
}
function agAdmin_(req) { if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です'); }
function kAgents_(req) {
  agAdmin_(req);
  return { ok: true, kinds: AG_KINDS, list: kRows_('agent').map(function (a) { var c = agCalc_(a), o = agOut_(a, false); o.count = c.count; o.active_n = c.active; o.estimate = c.estimate; o.fixed = c.fixed; o.paid = c.paid; o.unpaid = c.unpaid; return o; }) };
}
function kAgentView_(req) { agAdmin_(req); var a = kFind_('agent', req.id); if (!a) throw new Error('代理店が見つかりません'); return { ok: true, agent: agOut_(a, true), calc: agCalc_(a) }; }
function kAgentSave_(req) {
  agAdmin_(req);
  var d = req.row || {}, t = function (k, n) { return String(d[k] == null ? '' : d[k]).trim().slice(0, n || 200); };
  var a = d.id ? kFind_('agent', d.id) : null; if (d.id && !a) throw new Error('代理店が見つかりません');
  var kind = t('kind', 20); if (AG_KINDS.indexOf(kind) < 0) throw new Error('代理店の種類を選んでください');
  if (!t('name', 100)) throw new Error('代理店の名前（会社名・屋号・お名前）を入れてください');
  var type = t('rate_type', 10) === '定額' ? '定額' : '率', rate = agNum_(t('rate', 20));
  if (type === '率' && !(rate > 0 && rate <= 100)) throw new Error('報酬の率を、0より大きく100以下の数字（％）で入れてください');
  if (type === '定額' && !(rate > 0)) throw new Error('報酬の金額（円）を入れてください');
  var email = t('email', 120); if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('メールアドレスの形をご確認ください');
  if (!a) a = { id: kId_('agent'), created: kNow_(), code: agCode_(), log: '[]', active: '有効' };
  var before = a.rate_type ? a.rate_type + ' ' + a.rate : '';
  a.kind = kind; a.name = t('name', 100); a.person = t('person', 60); a.phone = kTel_(t('phone', 30)); a.email = email; a.address = t('address', 200);
  a.rate_type = type; a.rate = String(rate); a.rate_note = t('rate_note', 300); a.bank = t('bank', 300); a.memo = t('memo', 2000);
  a.active = ['有効', '停止'].indexOf(t('active', 10)) >= 0 ? t('active', 10) : (a.active || '有効'); a.updated = kNow_();
  if (before !== type + ' ' + String(rate)) kLogAdd_(a, '報酬の決め方を「' + (type === '率' ? rate + '％' : rate + '円（定額）') + '」にした');
  kPut_('agent', a); return { ok: true, id: a.id };
}
function kAgentPass_(req) {
  agAdmin_(req);
  var a = kFind_('agent', req.id); if (!a) throw new Error('代理店が見つかりません');
  var id = String(req.login_id || '').trim(), n = String(req.pass || '');
  if (!/^[A-Za-z0-9._-]{3,30}$/.test(id)) throw new Error('ログインIDは、半角の英字と数字で3〜30文字にしてください');
  var used = id === PropertiesService.getScriptProperties().getProperty('ADMIN_ID') || kRows_('staff').some(function (x) { return String(x.login_id) === id; }) || kRows_('partner').some(function (x) { return String(x.login_id) === id; }) || kRows_('agent').some(function (x) { return String(x.login_id) === id && String(x.id) !== String(a.id); });
  if (used) throw new Error('このログインIDは、ほかの人が使っています');
  if (n.length < 8 || !/[A-Za-z]/.test(n) || !/[0-9]/.test(n)) throw new Error('パスワードは、英字と数字をまぜて8文字以上にしてください');
  a.login_id = id; a.pass_salt = Utilities.getUuid(); a.pass_hash = hash_(n, a.pass_salt); pvSave_('agent', a.id, n); a.updated = kNow_(); kLogAdd_(a, 'ログインIDとパスワードを発行した'); kPut_('agent', a);
  return { ok: true };
}
function kAgentPay_(req) {
  agAdmin_(req);
  var a = kFind_('agent', req.id); if (!a) throw new Error('代理店が見つかりません');
  if (req.cancel) { var p0 = kFind_('agentpay', req.cancel); if (!p0 || String(p0.agent_id) !== String(a.id)) throw new Error('支払いの記録が見つかりません'); p0.status = '取り消し'; kLogAdd_(p0, '取り消し'); kPut_('agentpay', p0); return { ok: true }; }
  var amt = Math.round(agNum_(req.amount)); if (!(amt > 0)) throw new Error('支払った金額（円）を入れてください');
  var ym = String(req.ym || '').trim(); if (!/^\d{4}-\d{2}$/.test(ym)) throw new Error('対象の月を「2026-12」の形で入れてください');
  var p = { id: kId_('agentpay'), created: kNow_(), agent_id: String(a.id), agent_name: String(a.name), ym: ym, amount: amt, status: '支払い済み', paid_at: String(req.paid_at || kNow_()).slice(0, 10), memo: String(req.memo || '').slice(0, 500), log: '[]' };
  kLogAdd_(p, '支払いを記録（' + amt + '円）'); kPut_('agentpay', p); return { ok: true, id: p.id };
}
/* 紹介先を手で付ける・外す（リンクを使わずに紹介された場合） */
function kAgentLink_(req) {
  agAdmin_(req);
  var a = req.id ? kFind_('agent', req.id) : null; if (req.id && !a) throw new Error('代理店が見つかりません');
  var tid = String(req.target || '').trim(), t = /^P-/.test(tid) ? 'partner' : /^C-/.test(tid) ? 'case' : '';
  if (!t) throw new Error('提携先の番号（P-…）か、お客様の相談の番号（C-…）を入れてください');
  if (a && String(a.kind) === '提携店紹介' && t !== 'partner') throw new Error('提携店紹介代理店には、提携先（P-…）を付けてください');
  if (a && String(a.kind) === '顧客紹介' && t !== 'case') throw new Error('顧客紹介代理店には、お客様の相談（C-…）を付けてください');
  var o = kFind_(t, tid); if (!o) throw new Error('その番号が見つかりません');
  if (req.remove) { if (String(o.agent) !== String(req.id)) throw new Error('この代理店の紹介ではありません'); o.agent = ''; kLogAdd_(o, '代理店の紹介から外した'); }
  else { if (o.agent && String(o.agent) !== String(a.id)) throw new Error('すでに別の代理店（' + o.agent + '）の紹介になっています。先に外してください'); o.agent = String(a.id); kLogAdd_(o, '代理店（' + a.name + '）の紹介にした'); }
  kPut_(t, o); return { ok: true };
}
function kanriAgent_(action, req) {
  switch (action) {
    case 'kanri.agents': return kAgents_(req);
    case 'kanri.agentView': return kAgentView_(req);
    case 'kanri.agentSave': return kAgentSave_(req);
    case 'kanri.agentPass': return kAgentPass_(req);
    case 'kanri.agentPay': return kAgentPay_(req);
    case 'kanri.agentLink': return kAgentLink_(req);
  }
  return null;
}
/* ---------- 代理店のログイン後（ag.） ---------- */
function agMe_(req) {
  var me = req._me || {}; if (me.r !== 'agent') throw new Error('代理店のアカウントで使う操作です');
  var a = kFind_('agent', me.g); if (!a || !a.pass_hash || String(a.active) === '停止') throw new Error('このアカウントは使えません。家じまい123にお問い合わせください');
  return a;
}
function agDispatch_(action, req) {
  var a = agMe_(req);
  switch (action) {
    case 'ag.home': var c = agCalc_(a); return { ok: true, agent: agOut_(a, false), calc: c };
    case 'ag.bank': a.bank = String(req.bank || '').trim().slice(0, 300); a.updated = kNow_(); kLogAdd_(a, '代理店が振込先を変えた'); kPut_('agent', a); return { ok: true };
  }
  throw new Error('不明な操作です');
}
