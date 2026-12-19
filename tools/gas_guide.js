
/* 提携先ページから、お客様へ家じまい123の案内を送る（定型文だけ・名前だけ差し込める） 2026-12-19 */
var GM_DAY_MAX = 20;
function gmClean_(s, n) { s = String(s || '').replace(/[\r\n\t]/g, ' ').trim().slice(0, n); if (/https?:|www\.|@|[<>{}\[\]\\]/i.test(s)) throw new Error('お名前に使えない文字（URL・@・記号など）が入っています'); return s; }
function gmText_(o) {
  var who = o.co + (o.st ? 'の' + o.st : ''), url = 'https://iejimai123.jp/shokai/?p=' + o.code + (o.st ? '&s=' + encodeURIComponent(o.st) : '');
  return {
    subject: '家じまいのご相談窓口のご案内（' + o.co + 'より）',
    body: (o.cn ? o.cn + ' 様\n\n' : '') + who + 'です。いつもありがとうございます。\n\n' +
      'お話しの中で出ました、お住まいやお手続きのことについて、私どもが提携している「家じまい123」という相談窓口をご案内いたします。\n\n' +
      '片付けだけでなく、住み替え・空き家・相続の手続き・身元保証など、家じまいに関わることをまとめて無料で相談できます。内容に合わせて、専門の会社や専門家におつなぎしてもらえます。\n\n' +
      'なお、私どもでお受けしているお仕事は、これまでどおり私どもが担当いたします。\n\n' +
      '▼ご相談はこちら（LINE・フォーム・電話から選べます）\n' + url + '\n\n' +
      '▼お電話の場合\n0120-659-470（受付 10:00〜18:00）\n紹介コード「' + o.code + '」とお伝えいただくとスムーズです。\n\n' +
      'ご不明な点がございましたら、' + (o.st ? o.st : '私ども') + 'までお気軽にお声がけください。\n\n' + o.co + (o.st ? '\n' + o.st : '') +
      '\n\n――――――――――――\nこのメールは、' + o.co + ' のご依頼により、家じまい123（家じまい相談窓口）のシステムからお送りしています。お心当たりがない場合は、お手数ですが破棄してください。'
  };
}
function ptGuideMail_(p, req) {
  var to = String(req.to || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to) || to.length > 120) throw new Error('お客様のメールアドレスをご確認ください');
  if (!req.consent) throw new Error('お客様から、ご案内をメールで送ってよいと同意をいただいたか確かめて、印を付けてください');
  var o = { co: gmClean_(req.co || p.name, 30), st: gmClean_(req.st, 12), cn: gmClean_(req.cn, 20), code: String(p.id) };
  if (!o.co) throw new Error('会社名を入れてください');
  var c = CacheService.getScriptCache(), day = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd'), kd = 'gm:' + p.id + ':' + day, ka = 'gm:' + p.id + ':' + to.toLowerCase();
  var n = Number(c.get(kd) || 0); if (n >= GM_DAY_MAX) throw new Error('ご案内メールは、1日に' + GM_DAY_MAX + '通までです。明日またお送りください');
  if (c.get(ka)) throw new Error('このメールアドレスには、24時間以内にご案内を送っています');
  var t = gmText_(o);
  if (req.preview) return { ok: true, subject: t.subject, body: t.body };
  sendMail_({ to: to, name: '家じまい123（' + o.co + 'からのご案内）', replyTo: String(p.email || REPLY_TO), subject: t.subject, body: t.body });
  c.put(kd, String(n + 1), 21600 * 4); c.put(ka, '1', 21600 * 4);
  kLogAdd_(p, 'お客様へ家じまい123のご案内メールを送った（' + to.replace(/^(.{2}).*(@.*)$/, '$1***$2') + '）'); p.updated = kNow_(); kPut_('partner', p);
  return { ok: true };
}
