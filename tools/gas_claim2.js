
/* 取次手数料の請求書・入金予定・支払予定と、管理側の支払い済み（連動） 2026-12-19 */
function clRows_(pid, cid) { return kRows_('payout').filter(function (x) { return String(x.partner_id) === String(pid) && String(x.claim_id) === String(cid) && String(x.status) !== '取り消し'; }); }
function clDoc_(p, cid) {
  var l = clRows_(p.id, cid); if (!l.length) throw new Error('請求書が見つかりません');
  var sub = l.reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0), tax = Math.floor(sub * 0.1), pb = pbOut_(p);
  return { ok: true, id: cid, date: String(feeDay_(l[0].claimed_at || l[0].created)), status: l.every(function (x) { return String(x.status) === '支払い済み'; }) ? '支払い済み' : '請求済み',
    paid_at: String(l[0].paid_at || ''), from: { name: String(p.name), person: String(p.person || ''), address: String(p.address || ''), phone: String(p.phone || ''), reg_no: String(p.reg_no || '') },
    to: { name: String(ISSUER.name || '株式会社グローブ'), service: String(ISSUER.service || '家じまい123') }, bank: pb,
    items: l.map(function (x) { return { date: String(feeDay_(x.created)), case_name: String(x.case_name), name: String(x.name), base: Number(x.base) || 0, rate: String(x.rate || ''), amount: Number(x.amount) || 0 }; }),
    subtotal: sub, tax: tax, total: sub + tax };
}
function clList_(pid) {
  var m = {}; kRows_('payout').forEach(function (x) {
    if (String(x.partner_id) !== String(pid) || !x.claim_id || String(x.status) === '取り消し') return;
    var k = String(x.claim_id), o = m[k] || (m[k] = { id: k, date: String(feeDay_(x.claimed_at || x.created)), n: 0, sub: 0, paid: true, paid_at: '' });
    o.n++; o.sub += Number(x.amount) || 0; if (String(x.status) !== '支払い済み') o.paid = false; else o.paid_at = String(x.paid_at || '');
  });
  return Object.keys(m).map(function (k) { var o = m[k]; o.total = o.sub + Math.floor(o.sub * 0.1); o.status = o.paid ? '支払い済み' : '請求済み'; return o; }).sort(function (a, b) { return a.id < b.id ? 1 : -1; });
}
function clOwe_(pid) {
  return kRows_('fee').filter(function (f) { return String(f.partner_id) === String(pid) && ['入金済み', '取り消し'].indexOf(String(f.status)) < 0; })
    .map(function (f) { return { id: String(f.id), date: String(feeDay_(f.issue_date || f.created)), due: String(feeDay_(f.due_date || '')), total: Number(f.total) || 0, status: String(f.status || '') }; });
}
function ptClaimDoc_(p, req) { return clDoc_(p, String(req.claim_id || '')); }
function kClaims_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var out = [], ps = {};
  kRows_('partner').forEach(function (p) { ps[String(p.id)] = p; });
  var seen = {};
  kRows_('payout').forEach(function (x) { if (x.claim_id) seen[String(x.partner_id)] = 1; });
  Object.keys(seen).forEach(function (pid) { var p = ps[pid]; if (!p) return; clList_(pid).forEach(function (c) { if (req.all || c.status !== '支払い済み') { c.partner_id = pid; c.partner_name = String(p.name); c.bank = pbOut_(p); out.push(c); } }); });
  out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  return { ok: true, list: out };
}
function kClaimPaid_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  if (!req.confirmed) throw new Error('振込を済ませてから押してください');
  var p = kFind_('partner', req.partner_id); if (!p) throw new Error('提携先が見つかりません');
  var l = clRows_(p.id, req.claim_id).filter(function (x) { return String(x.status) === '請求済み'; }); if (!l.length) throw new Error('支払い待ちの請求が見つかりません');
  var now = kNow_(), sub = 0;
  l.forEach(function (x) { x.status = '支払い済み'; x.paid_at = now; sub += Number(x.amount) || 0; kLogAdd_(x, '支払い済み（請求書 ' + req.claim_id + '）'); kPut_('payout', x); });
  var tot = sub + Math.floor(sub * 0.1);
  kLogAdd_(p, '取次手数料の請求書 ' + req.claim_id + ' を支払い済みにした（' + tot + '円）'); p.updated = now; kPut_('partner', p);
  if (p.email) { try { sendMail_({ to: String(p.email), name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】取次手数料をお支払いしました（請求書 ' + req.claim_id + '）', body: String(p.name) + '\n' + (p.person ? p.person + ' 様' : 'ご担当者様') + '\n\nご請求いただいた取次手数料をお振込みいたしました。\n\n請求書番号：' + req.claim_id + '\nお支払い額：' + tot.toLocaleString('ja-JP') + '円（税込）\n振込先：' + pbMask_(pbOut_(p)) + '\n\n提携先ページの「お客様を紹介する」でも「支払い済み」と表示されます。ご確認をお願いいたします。' + amSign_({ staff: '' }) }); } catch (e) { } }
  return { ok: true, total: tot };
}
