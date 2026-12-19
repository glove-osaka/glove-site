
/* お客様の注意点（成約につながるための共有メモ。お客様には見せない） 2026-12-19 */
var CN_DEC = ['ご本人', '配偶者', 'お子さま', 'ご兄弟・ご親族', 'ご本人とご家族で相談して決める', 'まだ分からない'];
function cnClean_(d, by) {
  d = d || {}; var g = function (k, n) { return String(d[k] || '').trim().slice(0, n); };
  var o = { dec: g('dec', 30), decw: g('decw', 100), pers: g('pers', 300), ng: g('ng', 300), tips: g('tips', 500), by: String(by || '').slice(0, 40), t: kNow_() };
  if (o.dec && CN_DEC.indexOf(o.dec) < 0) o.dec = '';
  return o;
}
function cnText_(c) {
  var o = {}; try { o = JSON.parse(c.cust_note || '{}') || {}; } catch (e) { o = {}; }
  var l = [];
  if (o.dec || o.decw) l.push('決める人：' + (o.dec || '') + (o.decw ? '（' + o.decw + '）' : ''));
  if (o.pers) l.push('人柄・話し方：' + o.pers);
  if (o.ng) l.push('嫌がること・避けたい話題：' + o.ng);
  if (o.tips) l.push('うまく進めるコツ：' + o.tips);
  return l.join('\n');
}
function kCustNote_(req) {
  var c = kFind_('case', req.case_id); if (!c) throw new Error('案件が見つかりません');
  var o = cnClean_(req.cust, (req._me || {}).n || '管理画面');
  c.cust_note = JSON.stringify(o); kLogAdd_(c, 'お客様の注意点を書き直した'); c.updated = kNow_(); kPut_('case', c);
  return { ok: true, cust_note: c.cust_note };
}
