
/* 業務と経理の自動化（F 紹介後の追いかけ・D 期日のお知らせ・E 月のまとめ・B 相殺精算・C 会計ソフト用・H 提携先の成績） 2026-12-19 */
function opDays_(t) { var x = kTime_(t); return x ? Math.floor((Date.now() - x) / 864e5) : 0; }
function opDue_(d) { var t = new Date(String(feeDay_(d)).replace(/-/g, '/')); if (isNaN(t)) return ''; var e = new Date(t.getFullYear(), t.getMonth() + 2, 0); return Utilities.formatDate(e, 'Asia/Tokyo', 'yyyy-MM-dd'); }
function opToday_() { return Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd'); }
function dailyExtra_() {
  var out = [], today = opToday_(), url = (prop_('SITE_URL') || 'https://iejimai123.jp/') + 'partner/';
  // F 取次ぎ後の追いかけ：3日動きなし → 取次ぎ先へお願い（1回）／7日 → 管理者へ
  var late3 = [], late7 = [];
  kRows_('ref').forEach(function (r) {
    if (String(r.status) !== '依頼済み' || !r.sent_at || r.pg_updated) return;
    var d = opDays_(r.sent_at); if (d < 3) return;
    if (d >= 7) late7.push(r); else late3.push(r);
    if (!r.nudge && !kBuiltin_(r.partner_id)) {
      var p = kFind_('partner', r.partner_id);
      if (p && p.email) { try { sendMail_({ to: String(p.email), name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】お取次ぎしたお客様のご状況を教えてください（' + r.id + '）', body: String(p.name) + '\n' + (p.person ? p.person + ' 様' : 'ご担当者様') + '\n\n' + feeDay_(r.sent_at) + ' にお取次ぎしたご相談（' + (r.service || '') + '）について、ご状況の報告がまだ届いていません。\nお客様と連絡が取れたか、提携先ページの「進捗を報告する」から一言お知らせください。\n' + url + amSign_({ staff: '' }) }); r.nudge = kNow_(); kLogAdd_(r, '3日動きがないため、取次ぎ先へ状況の報告をお願いした'); kPut_('ref', r); } catch (e) { } }
    }
  });
  if (late7.length) out.push('■ 取次ぎ後7日以上、報告がない（' + late7.length + '件）\n' + late7.map(function (r) { return '・' + r.partner_name + '　' + r.case_name + ' 様（' + r.service + '）' + opDays_(r.sent_at) + '日'; }).join('\n'));
  if (late3.length) out.push('■ 取次ぎ後3日、報告がない（取次ぎ先へお願い済み・' + late3.length + '件）\n' + late3.map(function (r) { return '・' + r.partner_name + '　' + r.case_name + ' 様（' + r.service + '）'; }).join('\n'));
  // D 取次手数料の支払期日（3日前・当日・過ぎたもの）
  var cl = {}; kRows_('payout').forEach(function (x) { if (String(x.status) === '請求済み' && x.claim_id) { var k = String(x.claim_id); cl[k] = cl[k] || { id: k, name: x.partner_name, sub: 0, due: opDue_(x.claimed_at || x.created) }; cl[k].sub += Number(x.amount) || 0; } });
  var near = Object.keys(cl).map(function (k) { return cl[k]; }).filter(function (c) { var d = Math.round((new Date(c.due.replace(/-/g, '/')) - new Date(today.replace(/-/g, '/'))) / 864e5); c.left = d; return d <= 3; });
  if (near.length) out.push('■ 取次手数料の支払期日が近い・過ぎた（' + near.length + '件）\n' + near.map(function (c) { return '・' + c.name + '　請求書 ' + c.id + '　' + Math.floor(c.sub * 1.1).toLocaleString('ja-JP') + '円　期日 ' + c.due + (c.left < 0 ? '（' + (-c.left) + '日過ぎています）' : c.left === 0 ? '（今日）' : '（あと' + c.left + '日）'); }).join('\n'));
  // D 紹介手数料の入金遅れ：期日の翌日と7日後に、提携先へお知らせ
  var lateFee = [];
  kRows_('fee').forEach(function (f) {
    if (['入金済み', '取り消し'].indexOf(String(f.status)) >= 0 || !f.due_date) return;
    var due = String(feeDay_(f.due_date)); if (due >= today) return;
    var over = Math.round((new Date(today.replace(/-/g, '/')) - new Date(due.replace(/-/g, '/'))) / 864e5); lateFee.push({ f: f, over: over });
    var n = Number(f.remind || 0);
    if ((n === 0 && over >= 1) || (n === 1 && over >= 7)) {
      var p = kFind_('partner', f.partner_id);
      if (p && p.email) { try { sendMail_({ to: String(p.email), name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】紹介手数料のお支払いのご確認（請求書 ' + f.id + '）', body: String(p.name) + '\n' + (p.person ? p.person + ' 様' : 'ご担当者様') + '\n\n請求書 ' + f.id + '（' + (Number(f.total) || 0).toLocaleString('ja-JP') + '円・お支払い期日 ' + due + '）のご入金が、まだ確認できていません。\nすでにお振込みいただいている場合は、行き違いですのでご容赦ください。\nご不明な点があれば、このメールにご返信ください。' + amSign_({ staff: '' }) }); f.remind = String(n + 1); kLogAdd_(f, '入金の確認のお知らせを送った（' + (n + 1) + '回目）'); kPut_('fee', f); } catch (e) { } }
    }
  });
  if (lateFee.length) out.push('■ 紹介手数料の入金が遅れている（' + lateFee.length + '件）\n' + lateFee.map(function (x) { return '・' + x.f.partner_name + '　請求書 ' + x.f.id + '　' + (Number(x.f.total) || 0).toLocaleString('ja-JP') + '円　' + x.over + '日過ぎ'; }).join('\n'));
  // E 毎月1日：先月のまとめ
  if (today.slice(8, 10) === '01') { try { monthlyReport_(); } catch (e) { console.error(e); } }
  return { text: out.join('\n\n') };
}
function kScores_() {
  var m = {}, refs = kRows_('ref'), cases = kRows_('case');
  kRows_('partner').forEach(function (p) { if (String(p.apply_status) === '提携開始' || p.login_id) m[String(p.id)] = { id: String(p.id), name: String(p.name), intro: 0, ref: 0, won: 0, lost: 0, days: [], open: 0 }; });
  var lim = Date.now() - 365 * 864e5;
  cases.forEach(function (c) { var o = m[String(c.intro_partner)]; if (o && kTime_(c.created) >= lim) o.intro++; });
  refs.forEach(function (r) {
    var o = m[String(r.partner_id)]; if (!o || kTime_(r.created) < lim) return; o.ref++;
    var st = String(r.status); if (st === '成約' || st === '完了') o.won++; else if (st === '不成約' || st === '取り下げ') o.lost++; else o.open++;
    if (r.sent_at && r.pg_updated) { var d = (kTime_(r.pg_updated) - kTime_(r.sent_at)) / 864e5; if (d >= 0) o.days.push(d); }
  });
  var list = Object.keys(m).map(function (k) { var o = m[k], done = o.won + o.lost; o.rate = done ? Math.round(o.won / done * 100) : null; o.speed = o.days.length ? Math.round(o.days.reduce(function (a, b) { return a + b; }, 0) / o.days.length * 10) / 10 : null; delete o.days;
    o.score = (o.rate || 0) + Math.min(o.intro, 10) * 3 + (o.speed !== null ? Math.max(0, 10 - o.speed) * 2 : 0); return o; });
  list.sort(function (a, b) { return b.score - a.score; });
  return list;
}
function monthlyReport_() {
  var d = new Date(); d.setDate(0); var ym = Utilities.formatDate(d, 'Asia/Tokyo', 'yyyy-MM'), inM = function (t) { return String(feeDay_(t)).slice(0, 7) === ym; };
  var cases = kRows_('case').filter(function (c) { return inM(c.created); }), refs = kRows_('ref');
  var won = refs.filter(function (r) { return ['成約', '完了'].indexOf(String(r.status)) >= 0 && inM(r.pg_updated || r.updated); });
  var fees = kRows_('fee').filter(function (f) { return String(f.status) !== '取り消し' && inM(f.issue_date || f.created); }), feePaid = kRows_('fee').filter(function (f) { return String(f.status) === '入金済み' && inM(f.paid_at); });
  var pay = kRows_('payout'), claimed = pay.filter(function (x) { return x.claimed_at && inM(x.claimed_at); }), paid = pay.filter(function (x) { return String(x.status) === '支払い済み' && inM(x.paid_at); });
  var y = function (n) { return Math.round(n).toLocaleString('ja-JP') + '円'; }, sum = function (a, k) { return a.reduce(function (s, x) { return s + (Number(x[k]) || 0); }, 0); };
  var src = {}; cases.forEach(function (c) { var k = c.intro_partner ? '提携先の紹介' : (c.source || 'その他'); src[k] = (src[k] || 0) + 1; });
  var top = kScores_().slice(0, 5);
  var body = '家じまい123　' + ym.replace('-', '年') + '月のまとめ\n\n' +
    '■ 相談\n新しい相談：' + cases.length + '件（' + Object.keys(src).map(function (k) { return k + ' ' + src[k]; }).join('、') + '）\n提携先からの紹介：' + cases.filter(function (c) { return c.intro_partner; }).length + '件\n成約の報告：' + won.length + '件（契約金額の合計 ' + y(sum(won, 'amount')) + '）\n\n' +
    '■ お金\n紹介手数料の請求：' + fees.length + '件　' + y(sum(fees, 'total')) + '（税込）\n紹介手数料の入金：' + feePaid.length + '件　' + y(sum(feePaid, 'total')) + '\n取次手数料の請求を受けた：' + y(sum(claimed, 'amount') * 1.1) + '（税込）\n取次手数料を支払った：' + y(sum(paid, 'amount') * 1.1) + '（税込）\n\n' +
    '■ 提携先の成績（直近1年・上位5社）\n' + (top.length ? top.map(function (o, i) { return (i + 1) + '. ' + o.name + '　紹介 ' + o.intro + '件／取次ぎ ' + o.ref + '件／成約率 ' + (o.rate === null ? '－' : o.rate + '％') + '／最初の報告まで ' + (o.speed === null ? '－' : o.speed + '日'); }).join('\n') : 'まだありません') +
    '\n\n管理画面：https://iejimai123.jp/kanri/\n※ このメールは毎月1日に自動で送られます。';
  sendMail_(prop_('NOTIFY_TO'), '【家じまい123】' + ym.replace('-', '年') + '月のまとめ', body);
  return body;
}
function kScoresCall_(req) { if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です'); return { ok: true, list: kScores_() }; }
function kMonthly_(req) { if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です'); return { ok: true, body: monthlyReport_() }; }
// B 相殺精算
function offCalc_(p) {
  var fees = kRows_('fee').filter(function (f) { return String(f.partner_id) === String(p.id) && ['入金済み', '取り消し'].indexOf(String(f.status)) < 0; });
  var pays = kRows_('payout').filter(function (x) { return String(x.partner_id) === String(p.id) && String(x.status) === '請求済み'; });
  var feeT = fees.reduce(function (a, f) { return a + (Number(f.total) || 0); }, 0), paySub = pays.reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0), payT = paySub + Math.floor(paySub * 0.1);
  return { fees: fees, pays: pays, feeT: feeT, payT: payT, net: payT - feeT };
}
function kOffset_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var p = kFind_('partner', req.partner_id); if (!p) throw new Error('提携先が見つかりません');
  var o = offCalc_(p);
  if (!req.run) return { ok: true, feeT: o.feeT, payT: o.payT, net: o.net, fees: o.fees.map(function (f) { return f.id; }), claims: o.pays.map(function (x) { return x.claim_id; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }) };
  if (!o.fees.length || !o.pays.length) throw new Error('相殺できるのは、受け取る紹介手数料と払う取次手数料の両方があるときだけです');
  if (!req.confirmed) throw new Error('差額のやりとりを済ませてから押してください');
  var now = kNow_();
  o.fees.forEach(function (f) { f.status = '入金済み'; f.paid_at = now; kLogAdd_(f, '取次手数料と相殺して精算'); kPut_('fee', f); });
  o.pays.forEach(function (x) { x.status = '支払い済み'; x.paid_at = now; x.memo = ((x.memo || '') + ' 相殺').trim(); kLogAdd_(x, '紹介手数料と相殺して精算'); kPut_('payout', x); });
  var y = function (n) { return Math.abs(n).toLocaleString('ja-JP') + '円'; }, msg = '紹介手数料 ' + y(o.feeT) + ' と 取次手数料 ' + y(o.payT) + ' を相殺。' + (o.net > 0 ? '差額 ' + y(o.net) + ' を家じまい123から支払い' : o.net < 0 ? '差額 ' + y(o.net) + ' を貴社から受け取り' : '差額なし');
  kLogAdd_(p, msg); p.updated = now; kPut_('partner', p);
  if (p.email) { try { sendMail_({ to: String(p.email), name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】紹介手数料と取次手数料を相殺して精算しました', body: String(p.name) + '\n' + (p.person ? p.person + ' 様' : 'ご担当者様') + '\n\n次のとおり、差し引きして精算いたしました。\n\n・貴社から家じまい123へ（紹介手数料）：' + y(o.feeT) + '（税込）\n・家じまい123から貴社へ（取次手数料）：' + y(o.payT) + '（税込）\n・差し引き：' + (o.net > 0 ? '家じまい123から貴社へ ' + y(o.net) + '（お振込み済み）' : o.net < 0 ? '貴社から家じまい123へ ' + y(o.net) + '（ご入金を確認しました）' : '0円') + '\n\n提携先ページでも、どちらも精算済みと表示されます。' + amSign_({ staff: '' }) }); } catch (e) { } }
  return { ok: true, net: o.net };
}
// C 会計ソフト用の書き出し（汎用の仕訳CSV）
function kAcct_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var ym = String(req.ym || ''); if (!/^\d{4}-\d{2}$/.test(ym)) throw new Error('月の形が正しくありません');
  var inM = function (t) { return String(feeDay_(t)).slice(0, 7) === ym; }, rows = [];
  var add = function (d, dr, cr, amt, memo, tax) { if (amt) rows.push([feeDay_(d), dr, amt, cr, amt, memo, tax]); };
  kRows_('fee').forEach(function (f) {
    if (String(f.status) === '取り消し') return;
    if (inM(f.issue_date || f.created)) add(f.issue_date || f.created, '売掛金', '売上高', Number(f.total) || 0, '紹介手数料 ' + f.partner_name + '（' + f.id + '）', '課税売上10%');
    if (String(f.status) === '入金済み' && inM(f.paid_at)) { var off = String(f.log || '').indexOf('相殺') >= 0; add(f.paid_at, off ? '未払金' : '普通預金', '売掛金', Number(f.total) || 0, (off ? '相殺 ' : '入金 ') + f.partner_name + '（' + f.id + '）', '対象外'); }
  });
  var cl = {}; kRows_('payout').forEach(function (x) {
    if (String(x.status) === '取り消し' || !x.claim_id) return; var k = String(x.claim_id);
    cl[k] = cl[k] || { id: k, name: x.partner_name, sub: 0, at: x.claimed_at, paid: x.paid_at, st: String(x.status), off: String(x.memo || '').indexOf('相殺') >= 0 };
    cl[k].sub += Number(x.amount) || 0; if (String(x.status) !== '支払い済み') cl[k].st = '請求済み';
  });
  Object.keys(cl).forEach(function (k) { var c = cl[k], t = c.sub + Math.floor(c.sub * 0.1);
    if (inM(c.at)) add(c.at, '支払手数料', '未払金', t, '取次手数料 ' + c.name + '（' + c.id + '）', '課税仕入10%');
    if (c.st === '支払い済み' && inM(c.paid) && !c.off) add(c.paid, '未払金', '普通預金', t, '支払 ' + c.name + '（' + c.id + '）', '対象外');
  });
  rows.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
  var q = function (v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  var csv = [['日付', '借方勘定科目', '借方金額', '貸方勘定科目', '貸方金額', '摘要', '税区分']].concat(rows).map(function (r) { return r.map(q).join(','); }).join('\r\n');
  return { ok: true, csv: csv, n: rows.length };
}
