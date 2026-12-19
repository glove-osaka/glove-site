
/* ==========================================================
   提携先からのお客様紹介（逆紹介）と取次手数料　2026-12-19
   - 提携先が、自社のお客様を家じまい123へ紹介できる（提携先ページから）
   - 紹介元の業務（登録の対応分野）は「独占業務」：家じまいからは提案しない・他社へ取り次がない
     （ただし、契約で決めた貴金属・ブランド品・時計などの買取は、自社グループの買取大吉が受ける）
   - そのお客様で家じまい123に入った収益 × 紹介元の紹介手数料率 ＝ 取次手数料（紹介元へ支払う）
   ========================================================== */
var INTRO_EXEMPT = ['DAIKICHI', 'SELF'];
function introExcl_(c) { return kSplit_(c && c.exclusive); }
function introOf_(c) { return c && c.intro_partner ? kFind_('partner', c.intro_partner) : null; }
/* 取次ぎを作る・直すときの確認（独占業務は紹介元だけ） */
function introCheckRef_(o) {
  if (!o || !o.case_id) return;
  var c = kFind_('case', o.case_id); if (!c || !c.intro_partner) return;
  var ex = introExcl_(c); if (ex.indexOf(String(o.service || '')) < 0) return;
  if (String(o.partner_id) === String(c.intro_partner) || INTRO_EXEMPT.indexOf(String(o.partner_id)) >= 0) return;
  throw new Error('「' + o.service + '」は、紹介元（' + (c.intro_name || '提携先') + '）の独占業務です。ほかの会社へは取り次げません');
}
/* 案件の画面に、紹介元・独占業務・取次手数料の情報を足す */
function introDecorate_(res) {
  try {
    var c = res && res.row; if (!c || !c.intro_partner || !c.id || !/^C-/.test(String(c.id))) return res;
    var ex = introExcl_(c), ip = introOf_(c);
    res.intro = { partner_id: String(c.intro_partner), name: String(c.intro_name || (ip && ip.name) || ''), rate: String(c.intro_rate || ''), exclusive: ex };
    (res.row.suggest || res.suggest || []).forEach(function (x) {
      if (ex.indexOf(String(x.service)) < 0) return;
      x.exclusive = true;
      x.partners = (x.partners || []).filter(function (p) { return String(p.id) === String(c.intro_partner); });
      if (!x.partners.length && ip) x.partners = [{ id: String(ip.id), name: String(ip.name) + '（紹介元）' }];
      x.builtins = (x.builtins || []).filter(function (p) { return INTRO_EXEMPT.indexOf(String(p.id)) >= 0; });
    });
  } catch (e) { console.log('introDecorate_: ' + e); }
  return res;
}
/* ---- 提携先ページ：紹介する ---- */
function ptIntro_(p, req) {
  var d = req.form || {}, g = function (k, n) { return String(d[k] || '').trim().slice(0, n || 300); };
  if (!d.consent) throw new Error('お客様から「家じまい123へ紹介してよい」と同意をいただいたか確かめて、印を付けてください');
  if (!g('name', 60)) throw new Error('お客様のお名前を入れてください');
  if (!g('phone', 30) && !g('email', 120)) throw new Error('電話番号かメールアドレスのどちらかを入れてください');
  var svc = (d.services || []).map(String).filter(function (s) { return K_SERVICES.indexOf(s) >= 0; });
  var ex = kSplit_(p.fields).filter(function (s) { return K_SERVICES.indexOf(s) >= 0; });
  var rate = feeRate_(p.id);
  var o = { id: kId_('case'), created: kNow_(), log: '[]', reports: '0', source: '提携先の紹介', status: '新規',
    name: g('name', 60), relation: g('relation', 40), phone: kTel_(g('phone', 30)), email: g('email', 120), contact_pref: g('contact_pref', 40), area: g('area', 120),
    housing: g('housing', 120), timing: g('timing', 60), services: svc.join('、'), worries: g('worries', 2000), detail: g('detail', 3000),
    referrer: 'partner:' + p.id, intro_partner: String(p.id), intro_name: String(p.name), intro_rate: rate, exclusive: ex.join('、'), intro_note: g('note', 1000) };
  kLogAdd_(o, '提携先からの紹介：' + p.name + '（取次手数料の率：' + (rate ? rate + '％' : '未設定') + '／独占業務：' + (ex.join('、') || 'なし') + '）');
  o.updated = kNow_(); kPut_('case', o);
  try {
    var to = prop_('NOTIFY_TO') || REPLY_TO;
    sendMail_({ to: to, name: ISSUER.service, subject: '【家じまい123】提携先からお客様の紹介がありました（' + p.name + '）',
      body: '提携先「' + p.name + '」から、お客様の紹介がありました。\n\nお客様：' + o.name + ' 様\nご希望：' + (o.services || '（未選択）') + '\n独占業務（家じまいから提案しない・他社へ取り次がない）：' + (o.exclusive || 'なし') + '\n取次手数料の率：' + (rate ? rate + '％' : '未設定（業務提携契約書を確認してください）') + '\n\n管理画面の「案件」から確認してください。\n' + (prop_('SITE_URL') || 'https://iejimai123.jp/') + 'kanri/' });
  } catch (e) { console.log('紹介の通知を送れませんでした：' + e); }
  return { ok: true, id: o.id };
}
function ptIntroList_(p) {
  var refs = kRows_('ref'), pays = kRows_('payout').filter(function (x) { return String(x.partner_id) === String(p.id) && String(x.status) !== '取り消し'; });
  var list = kRows_('case').filter(function (c) { return String(c.intro_partner) === String(p.id); }).map(function (c) {
    var used = refs.filter(function (r) { return String(r.case_id) === String(c.id) && String(r.partner_id) !== String(p.id); }).map(function (r) { return String(r.service || ''); }).filter(String);
    var mine = pays.filter(function (x) { return String(x.case_id) === String(c.id); });
    return { id: String(c.id), created: String(kOut_(c).created || '').slice(0, 10), name: String(c.name), status: String(c.status || ''),
      services: String(c.services || ''), used: used, exclusive: String(c.exclusive || ''),
      pay: mine.map(function (x) { return { id: String(x.id), name: String(x.name), amount: Number(x.amount) || 0, status: String(x.status), paid_at: String(x.paid_at || '') }; }) };
  }).reverse();
  var cat = {}; Object.keys(K_SVC_CAT).forEach(function (k) { cat[k] = K_SVC_CAT[k].slice(); });
  return { ok: true, list: list, rate: feeRate_(p.id), mine: kSplit_(p.fields), catalog: cat,
    total: { unpaid: pays.filter(function (x) { return String(x.status) === '未払い'; }).reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0),
      paid: pays.filter(function (x) { return String(x.status) === '支払い済み'; }).reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0) } };
}
/* ---- 管理画面：取次手数料 ---- */
function introIncome_(c) {
  /* この案件で、紹介元以外の提携先から入った紹介料（紹介料請求書の明細） */
  var inv = {}; kRows_('invoice').forEach(function (v) { if (String(v.case_id) === String(c.id) && String(v.partner_id) !== String(c.intro_partner)) inv[String(v.id)] = v; });
  var out = [];
  kRows_('fee').forEach(function (f) {
    if (String(f.status) === '取り消し') return;
    var items = []; try { items = JSON.parse(f.items || '{}').list || []; } catch (e) { }
    items.forEach(function (it) { if (it.src && inv[it.src]) out.push({ src: 'fee:' + f.id + ':' + it.src, name: '紹介料（' + (f.partner_name || '') + '・' + String(it.name || '').slice(0, 40) + '）', base: Number(it.fee) || 0, paid: String(f.status) === '入金済み' }); });
  });
  return out;
}
function kIntroCalc_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var c = kFind_('case', req.case_id); if (!c) throw new Error('案件が見つかりません');
  var pays = kRows_('payout').filter(function (x) { return String(x.case_id) === String(c.id); });
  var done = {}; pays.forEach(function (x) { if (String(x.status) !== '取り消し' && x.src) done[String(x.src)] = String(x.id); });
  return { ok: true, rate: String(c.intro_rate || feeRate_(c.intro_partner) || ''), partner: String(c.intro_name || ''), exclusive: introExcl_(c),
    income: introIncome_(c).map(function (x) { x.done = done[x.src] || ''; return x; }),
    payouts: pays.map(function (x) { return kOut_(x); }).reverse() };
}
function kPayoutAdd_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var c = kFind_('case', req.case_id); if (!c || !c.intro_partner) throw new Error('提携先から紹介された案件ではありません');
  var rate = Number(String(req.rate || c.intro_rate || '').replace(/[％%\s]/g, ''));
  if (!(rate > 0 && rate <= 100)) throw new Error('取次手数料の率を、0より大きく100以下の数字で入れてください');
  if (String(req.rate || '') && String(req.rate) !== String(c.intro_rate)) { c.intro_rate = String(rate); kLogAdd_(c, '取次手数料の率を ' + rate + '％ にした'); }
  var done = {}; kRows_('payout').forEach(function (x) { if (String(x.status) !== '取り消し' && x.src) done[String(x.src)] = 1; });
  var made = [];
  (req.items || []).forEach(function (it) {
    var base = Math.round(Number(String(it.base).replace(/[,，円\s]/g, '')) || 0), name = String(it.name || '').trim().slice(0, 120), src = String(it.src || '').slice(0, 120);
    if (!name || base <= 0) return; if (src && done[src]) return;
    var o = { id: kId_('payout'), created: kNow_(), partner_id: String(c.intro_partner), partner_name: String(c.intro_name || ''), case_id: String(c.id), case_name: String(c.name || ''),
      kind: String(it.kind || (src ? '紹介料' : 'その他の収益')).slice(0, 40), src: src, name: name, base: base, rate: rate, amount: Math.floor(base * rate / 100), status: '未払い', paid_at: '', memo: String(it.memo || '').slice(0, 500), log: '[]' };
    kLogAdd_(o, '取次手数料を計上（' + base + '円 × ' + rate + '％ ＝ ' + o.amount + '円）'); kPut_('payout', o); made.push(o.id); if (src) done[src] = 1;
  });
  if (!made.length) throw new Error('計上できる明細がありません（金額が0円か、すでに計上済みです）');
  kLogAdd_(c, '取次手数料を ' + made.length + ' 件計上（紹介元：' + (c.intro_name || '') + '）'); c.updated = kNow_(); kPut_('case', c);
  return { ok: true, ids: made };
}
function kPayoutMark_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  if (['支払い済み', '取り消し', '未払い'].indexOf(req.status) < 0) throw new Error('状態が正しくありません');
  var o = kFind_('payout', req.id); if (!o) throw new Error('見つかりません');
  o.status = req.status; o.paid_at = req.status === '支払い済み' ? kNow_() : ''; kLogAdd_(o, '状態：' + req.status); kPut_('payout', o);
  return { ok: true };
}
function kPayoutList_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  return { ok: true, list: kRows_('payout').filter(function (x) { return !req.partner_id || String(x.partner_id) === String(req.partner_id); }).map(kOut_).reverse() };
}
function kIntroSet_(req) {
  if ((req._me || {}).r !== 'admin') throw new Error('管理者だけができる操作です');
  var c = kFind_('case', req.case_id); if (!c || !c.intro_partner) throw new Error('提携先から紹介された案件ではありません');
  var ex = (req.exclusive || []).map(String).filter(function (s) { return K_SERVICES.indexOf(s) >= 0; });
  c.exclusive = ex.join('、'); kLogAdd_(c, '独占業務を変更：' + (c.exclusive || 'なし')); c.updated = kNow_(); kPut_('case', c);
  return { ok: true };
}
