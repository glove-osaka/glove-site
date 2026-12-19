
/* ==========================================================
   逆紹介の強化　2026-12-19
   ②紹介用URL（ホームページから相談しても紹介元を記録） ⑤二重紹介の防止 ⑥独占業務の例外は紹介元の了承制
   ⑦紹介実績に応じた率の加算 ④月ごとの精算書（紹介料と取次手数料の差し引き）
   ========================================================== */
var INTRO_TIERS_DEF = [{ min: 5, plus: 2 }, { min: 10, plus: 5 }];
function introTiers_() { try { var t = JSON.parse(prop_('INTRO_TIERS') || 'null'); if (t && t.length !== undefined) return t; } catch (e) { } return INTRO_TIERS_DEF; }
function introCount_(pid) { var lim = Date.now() - 365 * 864e5; return kRows_('case').filter(function (c) { return String(c.intro_partner) === String(pid) && kTime_(c.created) >= lim; }).length; }
function introPlus_(pid) { var n = introCount_(pid), plus = 0; introTiers_().forEach(function (t) { if (n >= Number(t.min) && Number(t.plus) > plus) plus = Number(t.plus); }); return { count: n, plus: plus }; }
function introRateNow_(pid, base) { var b = Number(String(base || feeRate_(pid) || '').replace(/[％%\s]/g, '')) || 0; if (!b) return ''; return String(Math.round((b + introPlus_(pid).plus) * 100) / 100); }
function kTiers_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  if (req.set) {
    var t = (req.tiers || []).map(function (x) { return { min: Math.floor(Number(x.min) || 0), plus: Math.round((Number(x.plus) || 0) * 100) / 100 }; }).filter(function (x) { return x.min > 0 && x.plus > 0 && x.plus <= 50; });
    t.sort(function (a, b) { return a.min - b.min; });
    PropertiesService.getScriptProperties().setProperty('INTRO_TIERS', JSON.stringify(t));
  }
  return { ok: true, tiers: introTiers_() };
}
/* ⑤ 同じお客様がすでにいるか（電話・メールが同じ） */
function introNorm_(s) { return String(s || '').replace(/[^0-9a-zA-Z@._+-]/g, '').toLowerCase(); }
function introDup_(phone, email) {
  var t = introNorm_(phone), m = introNorm_(email); if (!t && !m) return null;
  return kRows_('case').filter(function (c) { return (t && t.length >= 9 && introNorm_(c.phone) === t) || (m && introNorm_(c.email) === m); })[0] || null;
}
/* 紹介元の情報を案件に付ける */
function introApply_(o, p, how) {
  var ex = kSplit_(p.fields).filter(function (s) { return K_SERVICES.indexOf(s) >= 0; });
  o.referrer = 'partner:' + p.id; o.intro_partner = String(p.id); o.intro_name = String(p.name); o.intro_rate = String(introRateNow_(p.id) || ''); o.exclusive = ex.join('、');
  kLogAdd_(o, '提携先からの紹介（' + how + '）：' + p.name + '（紹介手数料の率：' + (o.intro_rate ? o.intro_rate + '％' : '未設定') + '／独占業務：' + (ex.join('、') || 'なし') + '）');
}
/* ② ホームページの相談フォームに付いた紹介コード（P-xxxxxx-xxxx）を読む。先に同じお客様がいれば付けない */
function introFromForm_(o) {
  try {
    var m = String(o.detail || '').match(/紹介コード[：:]\s*(P-\d{6}-\d{4})/); if (!m) return;
    var p = kFind_('partner', m[1]); if (!p || !p.login_id) { kLogAdd_(o, '紹介コード ' + m[1] + ' は提携中の会社ではないため、紹介元にしませんでした'); return; }
    var dup = introDup_(o.phone, o.email);
    if (dup) { kLogAdd_(o, '紹介コード（' + p.name + '）付きの相談でしたが、同じお客様が先に受付済み（' + dup.id + '）のため、紹介元にしませんでした'); return; }
    introApply_(o, p, 'ホームページの紹介用URL');
  } catch (e) { console.log('introFromForm_: ' + e); }
}
/* ⑥ 独占業務の例外：紹介元に了承をお願いする */
function introReqs_(c) { try { return JSON.parse(c.excl_req || '[]') || []; } catch (e) { return []; } }
function kExclAsk_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var c = kFind_('case', req.case_id); if (!c || !c.intro_partner) throw new Error('提携先から紹介された案件ではありません');
  var svc = String(req.service || ''); if (introExcl_(c).indexOf(svc) < 0) throw new Error('独占業務ではありません');
  var why = String(req.reason || '').trim().slice(0, 500); if (!why) throw new Error('理由を書いてください（例：お客様が急いでいて、貴社の予定が合わないため）');
  var l = introReqs_(c); if (l.some(function (x) { return x.service === svc && x.status === '了承待ち'; })) throw new Error('この業務は、すでに了承をお願いしています');
  var r = { id: 'X' + Date.now().toString(36), service: svc, reason: why, status: '了承待ち', t: kNow_() }; l.push(r);
  c.excl_req = JSON.stringify(l); kLogAdd_(c, '紹介元へ「' + svc + '」をほかの会社へ回す了承をお願いした：' + why); c.updated = kNow_(); kPut_('case', c);
  var p = introOf_(c);
  if (p && p.email) {
    try { sendMail_({ to: String(p.email), name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】ご紹介のお客様について、了承のお願い', body: String(p.name) + '\n' + (p.person ? p.person + ' 様' : 'ご担当者様') + '\n\nご紹介いただいた ' + c.name + ' 様について、貴社の業務「' + svc + '」を、ほかの会社へおつなぎしてよいか、了承をお願いいたします。\n\n理由：' + why + '\n\n提携先ページの「お客様を紹介する」で「了承する」または「お断りする」を押してください。お断りの場合は、これまでどおり貴社だけで対応いただきます。\n' + (prop_('SITE_URL') || 'https://iejimai123.jp/') + 'partner/' + amSign_({ staff: '' }) }); } catch (e) { console.log(e); }
  }
  return { ok: true };
}
function ptExclAnswer_(p, req) {
  var c = kFind_('case', req.case_id); if (!c || String(c.intro_partner) !== String(p.id)) throw new Error('案件が見つかりません');
  var l = introReqs_(c), r = l.filter(function (x) { return x.id === req.req_id; })[0]; if (!r || r.status !== '了承待ち') throw new Error('お返事の必要なお願いが見つかりません');
  r.status = req.ok ? '了承' : 'お断り'; r.answered = kNow_();
  if (req.ok) { c.exclusive = introExcl_(c).filter(function (s) { return s !== r.service; }).join('、'); }
  c.excl_req = JSON.stringify(l); kLogAdd_(c, '紹介元（' + p.name + '）が「' + r.service + '」を' + (req.ok ? 'ほかの会社へ回すことを了承しました' : 'お断りしました（紹介元だけで対応）')); c.updated = kNow_(); kPut_('case', c);
  try { sendMail_({ to: prop_('NOTIFY_TO') || REPLY_TO, name: ISSUER.service, subject: '【家じまい123】紹介元のお返事：' + (req.ok ? '了承' : 'お断り') + '（' + c.name + ' 様・' + r.service + '）', body: p.name + ' から、' + c.name + ' 様の「' + r.service + '」について「' + r.status + '」のお返事がありました。\n管理画面の案件 ' + c.id + ' を確認してください。' }); } catch (e) { }
  return { ok: true, status: r.status };
}
/* ④ 月ごとの精算書（家じまい123が受け取る紹介料 と 家じまい123が支払う取次手数料 の差し引き） */
function settleOf_(pid, ym) {
  if (!/^\d{4}-\d{2}$/.test(String(ym))) throw new Error('月の形が正しくありません（例：2026-12）');
  var p = kFind_('partner', pid); if (!p) throw new Error('提携先が見つかりません');
  var inM = function (d) { return String(feeDay_(d)).slice(0, 7) === ym; };
  var fees = kRows_('fee').filter(function (f) { return String(f.partner_id) === String(p.id) && String(f.status) !== '取り消し' && inM(f.issue_date || f.created); }).map(function (f) {
    return { id: String(f.id), date: feeDay_(f.issue_date || f.created), subtotal: Number(f.subtotal) || 0, tax: Number(f.tax) || 0, total: Number(f.total) || 0, status: String(f.status || '') };
  });
  var pays = kRows_('payout').filter(function (x) { return String(x.partner_id) === String(p.id) && String(x.status) !== '取り消し' && inM(x.created); }).map(function (x) {
    return { id: String(x.id), date: feeDay_(x.created), name: String(x.name), case_name: String(x.case_name), amount: Number(x.amount) || 0, status: String(x.status) };
  });
  var fSub = fees.reduce(function (a, x) { return a + x.subtotal; }, 0), fTot = fees.reduce(function (a, x) { return a + x.total; }, 0);
  var pSub = pays.reduce(function (a, x) { return a + x.amount; }, 0), pTax = Math.floor(pSub * 0.1), pTot = pSub + pTax;
  return { p: p, ym: ym, fees: fees, pays: pays, fSub: fSub, fTot: fTot, pSub: pSub, pTax: pTax, pTot: pTot, net: fTot - pTot };
}
function settleText_(s) {
  var y = function (n) { return Number(n || 0).toLocaleString('ja-JP') + '円'; }, ym = s.ym.replace('-', '年') + '月';
  var t = String(s.p.name) + '\n' + (s.p.person ? s.p.person + ' 様' : 'ご担当者様') + '\n\n' + ym + '分の精算のお知らせです。\n\n' +
    '■ 貴社から家じまい123へ（紹介手数料）\n' + (s.fees.length ? s.fees.map(function (x) { return '・' + x.date + '　請求書 ' + x.id + '　' + y(x.total) + '（税込）' + (x.status ? '［' + x.status + '］' : ''); }).join('\n') : '・ありません') + '\n　合計 ' + y(s.fTot) + '（税込）\n\n' +
    '■ 家じまい123から貴社へ（取次手数料）\n' + (s.pays.length ? s.pays.map(function (x) { return '・' + x.date + '　' + x.case_name + ' 様　' + x.name + '　' + y(x.amount) + '（税別）［' + x.status + '］'; }).join('\n') : '・ありません') + '\n　小計 ' + y(s.pSub) + '　消費税 ' + y(s.pTax) + '　合計 ' + y(s.pTot) + '（税込）\n\n' +
    '■ 差し引き\n' + (s.net > 0 ? '貴社から家じまい123へ ' + y(s.net) + ' のお支払いをお願いします。' : s.net < 0 ? '家じまい123から貴社へ ' + y(-s.net) + ' をお支払いします。' : '差し引き 0円です。') +
    '\n\n※紹介手数料と取次手数料は、差し引きして精算します。お支払い済みの分は、差し引きの対象から除いて精算します。\n※内容に違いがあれば、このメールにご返信ください。';
  return t;
}
function kSettle_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var s = settleOf_(req.partner_id, req.ym);
  return { ok: true, ym: s.ym, fees: s.fees, pays: s.pays, fTot: s.fTot, pSub: s.pSub, pTax: s.pTax, pTot: s.pTot, net: s.net, text: settleText_(s), to: String(s.p.email || '') };
}
function kSettleSend_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  if (!req.confirmed) throw new Error('確認してから送ってください');
  var s = settleOf_(req.partner_id, req.ym), to = String(req.to || s.p.email || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) throw new Error('送り先のメールアドレスをご確認ください');
  var body = String(req.body || settleText_(s)).slice(0, 20000) + amSign_({ staff: '' });
  sendMail_({ to: to, name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】' + s.ym.replace('-', '年') + '月分の精算のお知らせ', body: body });
  kLogAdd_(s.p, s.ym + ' の精算書を送った（' + to + '）差し引き ' + s.net + '円'); s.p.updated = kNow_(); kPut_('partner', s.p);
  return { ok: true };
}

/* 取次手数料の請求（提携先ページから。月末締め・前月までの分） 2026-12-19 */
function ptYmNow_() { return Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM'); }
function ptPayoutClaim_(p, req) {
  var cur = ptYmNow_(), ids = (req.ids || []).map(String), n = 0, tot = 0, now = kNow_();
  if (!ids.length) throw new Error('請求する取次手数料を選んでください');
  kRows_('payout').forEach(function (x) {
    if (String(x.partner_id) !== String(p.id) || ids.indexOf(String(x.id)) < 0) return;
    if (String(x.status) !== '未払い') return;
    if (String(feeDay_(x.created)).slice(0, 7) >= cur) return;
    x.status = '請求済み'; x.claimed_at = now; kLogAdd_(x, '提携先ページから請求'); kPut_('payout', x); n++; tot += Number(x.amount) || 0;
  });
  if (!n) throw new Error('請求できる取次手数料がありません（今月分は、月末で締めてから請求できます）');
  try { sendMail_({ to: prop_('NOTIFY_TO') || REPLY_TO, name: ISSUER.service, subject: '【家じまい123】取次手数料の請求がありました（' + p.name + '）', body: '提携先「' + p.name + '」から、取次手数料 ' + n + '件・' + tot.toLocaleString('ja-JP') + '円（税別）の請求がありました。\n業務提携契約書のとおり、翌月末日までに支払ってください。\n管理画面の提携先「月の精算」から確認できます。' }); } catch (e) { }
  return { ok: true, n: n, total: tot };
}

/* 取次手数料の振込先口座（提携先が自分で登録） 2026-12-19 */
function pbOut_(p) { try { var b = JSON.parse(p.payout_bank || 'null'); return b && b.number ? b : null; } catch (e) { return null; } }
function pbMask_(b) { return b ? b.bank + ' ' + b.branch + ' ' + b.type + ' ****' + String(b.number).slice(-4) + ' ' + b.holder : '未登録'; }
function pbKana_(s) { return String(s || '').replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); }).replace(/\s+/g, ' ').trim(); }
function ptPayoutBank_(p, req) {
  var d = req.bank || {}, z = function (k, n) { return String(d[k] || '').trim().slice(0, n); };
  var num = z('number', 20).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/[^0-9]/g, '');
  var b = { bank: z('bank', 40), branch: z('branch', 40), type: z('type', 10), number: num, holder: pbKana_(z('holder', 60)), t: kNow_() };
  if (!b.bank) throw new Error('銀行名を入れてください');
  if (!b.branch) throw new Error('支店名を入れてください（ゆうちょ銀行は、振込用の店名。例：〇一八）');
  if (['普通', '当座', '貯蓄'].indexOf(b.type) < 0) throw new Error('口座の種類を選んでください');
  if (!/^\d{1,8}$/.test(num)) throw new Error('口座番号は数字で入れてください（ふつう7けた）');
  if (num.length < 7) b.number = ('0000000' + num).slice(-7);
  if (!b.holder || !/^[\u30A0-\u30FF\uFF66-\uFF9F A-Za-z0-9（）()．.・ー\-]+$/.test(b.holder)) throw new Error('口座名義は、通帳のとおりカタカナで入れてください（例：カ）ヤマダシヨウテン）');
  var old = pbOut_(p); p.payout_bank = JSON.stringify(b); kLogAdd_(p, '取次手数料の振込先口座を' + (old ? '変更' : '登録') + '：' + pbMask_(b)); p.updated = kNow_(); kPut_('partner', p);
  var body = String(p.name) + ' の取次手数料の振込先口座が' + (old ? '変更' : '登録') + 'されました。\n\n' + (old ? '変更前：' + pbMask_(old) + '\n' : '') + (old ? '変更後：' : '口座：') + pbMask_(b) + '\n日時：' + b.t;
  try { sendMail_({ to: prop_('NOTIFY_TO') || REPLY_TO, name: ISSUER.service, subject: '【家じまい123】振込先口座の' + (old ? '変更' : '登録') + '（' + p.name + '）', body: body + '\n\n管理画面の提携先で確認できます。' }); } catch (e) { }
  if (p.email) { try { sendMail_({ to: String(p.email), name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】振込先口座を' + (old ? '変更' : '登録') + 'しました', body: (p.person ? p.person + ' 様\n\n' : '') + body + '\n\nお心当たりがない場合は、すぐに 0120-659-470 へご連絡ください。' + amSign_({ staff: '' }) }); } catch (e) { } }
  return { ok: true, bank: b };
}

/* ⑨ クチコミのお願い（完了した案件だけ。確認してから送る） 2026-12-19 */
var RV_SUBJECT = '【家じまい123】ご相談のお礼とクチコミのお願い';
var RV_NG = /割引|値引|特典|プレゼント|謝礼|お礼の品|クーポン|ポイント|キャッシュバック|星5|星５|★5|★５|5つ星|５つ星|高評価|満点/;
function rvUrlOk_(u) { return /^https:\/\/(g\.page\/r\/|search\.google\.com\/local\/writereview|www\.google\.com\/maps|maps\.app\.goo\.gl\/|goo\.gl\/maps\/|g\.co\/kgs\/)/.test(String(u || '')); }
function rvBody_(c, url) {
  return (c.name ? c.name + ' 様\n\n' : '') + 'このたびは「家じまい123」へご相談いただき、誠にありがとうございました。\n\n' +
    '今後のサービスの改善と、同じお悩みをお持ちの方の参考にさせていただくため、よろしければ率直なご感想を、Googleのクチコミでお聞かせいただけますと幸いです。\n\n' +
    '・良かった点も、分かりにくかった点も、短いひと言で構いません。\n・ご住所・お名前・くわしいご事情など、個人の情報は書かないようお願いいたします。\n・ご投稿は任意です。投稿されなくても、今後のご相談には何も変わりはありません。\n\n' +
    '▼ご投稿はこちら\n' + (url || '（クチコミ投稿用のURLが、まだ設定されていません）') + '\n\n今後もお困りのことがありましたら、いつでもお気軽にご連絡ください。';
}
function rvRules_(subject, body, url) {
  var iss = [];
  if (!url) iss.push('クチコミ投稿用のURLが、まだ設定されていません');
  else if (body.indexOf(url) < 0) iss.push('本文にクチコミ投稿用のURLが入っていません');
  var m = (subject + '\n' + body).match(RV_NG); if (m) iss.push('「' + m[0] + '」は使えません（特典や高い評価をお願いする言葉は、Googleの決まりで禁止されています）');
  return iss;
}
function kReview_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  if (req.setUrl !== undefined) {
    var u = String(req.setUrl || '').trim();
    if (u && !rvUrlOk_(u)) throw new Error('Googleのクチコミ投稿用URLを入れてください（例：https://g.page/r/…/review）');
    PropertiesService.getScriptProperties().setProperty('REVIEW_URL', u);
  }
  var url = prop_('REVIEW_URL') || '', out = { ok: true, url: url };
  if (req.case_id) {
    var c = kFind_('case', req.case_id); if (!c) throw new Error('案件が見つかりません');
    out.to = String(c.email || ''); out.status = String(c.status || ''); out.subject = RV_SUBJECT; out.body = rvBody_(c, url) + amSign_({ staff: '' }).replace(/^\n\n/, '\n\n'); out.sent = String(c.review_sent || '');
  }
  return out;
}
function kReviewSend_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  if (!req.confirmed) throw new Error('確認してから送ってください');
  var c = kFind_('case', req.case_id); if (!c) throw new Error('案件が見つかりません');
  if (String(c.status) !== '完了') throw new Error('クチコミのお願いは、状態が「完了」の案件だけに送れます');
  if (c.review_sent && !req.again) throw new Error('この方には、すでにお願いを送っています（' + c.review_sent + '）');
  var url = prop_('REVIEW_URL') || '', to = String(req.to || '').trim(), subject = String(req.subject || RV_SUBJECT).trim().slice(0, 200), body = String(req.body || '').slice(0, 20000);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) throw new Error('送り先のメールアドレスをご確認ください');
  var iss = rvRules_(subject, body, url); if (iss.length) throw new Error(iss.join('／'));
  sendMail_({ to: to, name: ISSUER.service, replyTo: REPLY_TO, subject: subject, body: body });
  c.review_sent = kNow_(); kLogAdd_(c, 'クチコミのお願いをメールで送った（' + to + '）'); c.updated = kNow_(); kPut_('case', c);
  return { ok: true, sent: c.review_sent };
}
function kReviewMark_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var c = kFind_('case', req.case_id); if (!c) throw new Error('案件が見つかりません');
  if (String(c.status) !== '完了') throw new Error('状態が「完了」の案件だけです');
  c.review_sent = kNow_(); kLogAdd_(c, 'クチコミのお願いを、メール以外（' + String(req.how || 'LINE・手渡しなど').slice(0, 40) + '）で伝えた'); c.updated = kNow_(); kPut_('case', c);
  return { ok: true, sent: c.review_sent };
}
