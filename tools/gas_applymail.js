
/* ==========================================================
   提携・協業の申し込み：面談日程などのメール（AIで下書き → 担当者が直す → 確認して送る）
   - AIは Gemini（スクリプトのプロパティ GEMINI_KEY）。無いときは決まった文章で下書きを作る
   - Zoomのときは、会議のURL・ID・パスコードを本文に入れる（申し込みごと meet_url、いつもの会議室 ZOOM_DEFAULT）
   ========================================================== */
var AM_PURPOSES = ['面談日程の調整（候補日をお送りする）', '面談日時の確定のご連絡', '申し込みのお礼と今後の流れ', '書類のお願い（許可証・保険など）', 'その他（下の指示に書く）', '提携開始のお知らせ（ログインID・パスワード）'];
function amIsOnline_(m) { return /オンライン|zoom|ズーム|画面越し/i.test(String(m || '')); }
function amMe_(req) {
  var me = req._me || {}; if (me.r === 'staff') { var s = staffRow_(me); if (s && s.name) return String(s.name); }
  return '';
}
function amCtx_(p, req) {
  var cats = []; try { cats = JSON.parse(p.categories || '[]').map(function (x) { return [x.l1, x.l2, x.l3].filter(String).join('／'); }); } catch (e) { if (p.categories) cats = [String(p.categories)]; }
  var zoom = String(req.meet_url != null && String(req.meet_url).trim() ? req.meet_url : (p.meet_url || prop_('ZOOM_DEFAULT') || '')).trim();
  return {
    company: String(p.name || ''), person: String(p.person || ''), kind: String(p.kind || ''), cats: cats.join('、') || String(p.fields || ''),
    area: String(p.area || ''), wish: String(p.meet_dates || ''), meeting: String(req.meeting || p.meeting || ''), meetDate: String(req.meet_date || p.meet_date || ''),
    zoom: zoom, online: amIsOnline_(req.meeting || p.meeting), staff: amMe_(req) || String(p.staff || ''), status: String(p.apply_status || ''),
    loginId: String(p.login_id || ''), url: (prop_('SITE_URL') || 'https://iejimai123.jp/') + 'partner/', sepPass: req.sepPass !== false && req.sepPass !== 'false'
  };
}
function amSign_(c) {
  return '\n\n――――――――――――\n家じまい123　提携窓口' + (c.staff ? '\n担当：' + c.staff : '') + '\nTEL：0120-659-470（受付 10:00〜18:00）\nメール：info@iejimai123.jp\nhttps://iejimai123.jp/';
}
function amDay_(s) {
  var d = new Date(String(s || '').replace(' ', 'T')); if (isNaN(d)) return String(s || '');
  return Utilities.formatDate(d, 'Asia/Tokyo', 'M月d日') + '（' + '日月火水木金土'.charAt(+Utilities.formatDate(d, 'Asia/Tokyo', 'u') % 7) + '）' + Utilities.formatDate(d, 'Asia/Tokyo', 'H:mm');
}
function amZoomText_(c) { return c.zoom ? '【Zoom会議の参加方法】\n' + c.zoom + '\n※お時間になりましたら、上記からご参加ください。' : '【Zoom会議の参加方法】\n（ここにZoom会議のURL・ID・パスコードを入れてください）'; }
/* AIが使えないときの下書き */
function amLoginBlock_(c) {
  return '【提携先ページ】\n' + c.url + '\nログインID：' + (c.loginId || '（未設定）') + '\nパスワード：' + (c.sepPass ? 'セキュリティのため、別のメールでお送りします' : '{{パスワード}}') + '\n※パスワードは、ログイン後に変更できます。\n※ログインしなくても、見本の案件で使い方を練習できます：' + c.url + '?renshu=1';
}
function amTemplate_(c, purpose, hint) {
  var to = c.company + '\n' + (c.person ? c.person + ' 様' : 'ご担当者様') + '\n\n';
  var head = 'このたびは、家じまい123の提携・協業にお申し込みいただき、誠にありがとうございます。\n家じまい123 提携窓口' + (c.staff ? 'の' + c.staff : '') + 'でございます。\n\n';
  var body, subj;
  if (/提携開始/.test(purpose)) {
    subj = '【家じまい123】提携開始のお知らせと提携先ページのご案内';
    head = 'このたびは、家じまい123と提携いただき、誠にありがとうございます。\n家じまい123 提携窓口' + (c.staff ? 'の' + c.staff : '') + 'でございます。\n\n';
    body = '本日より提携を開始いたします。今後、お客様のご相談の中から、貴社に合う案件をご紹介いたします。\n\n貴社専用の「提携先ページ」をご用意しました。ご紹介した案件の確認、進み具合のご報告、お客様へのご連絡、請求書の作成などができます。\n\n' + amLoginBlock_(c) + '\n\n初めてログインされたら、基本料金（作業代など）のご登録をお願いいたします。\nご不明な点は、このメールにご返信ください。今後ともどうぞよろしくお願いいたします。';
  } else if (/確定/.test(purpose)) {
    subj = '【家じまい123】面談日時のご案内';
    body = '面談の日時が決まりましたので、ご案内いたします。\n\n【日時】' + (c.meetDate ? amDay_(c.meetDate) + '〜（30分ほど）' : '（日時）') + '\n【方法】' + (c.meeting || '（方法）') + (c.online ? '\n\n' + amZoomText_(c) : '') + '\n\nご都合が悪くなった場合は、お手数ですがこのメールにご返信ください。\n当日はどうぞよろしくお願いいたします。';
  } else if (/お礼/.test(purpose)) {
    subj = '【家じまい123】お申し込みのお礼と今後の流れ';
    body = '今後の流れは次のとおりです。\n1. 面談（30分ほど。オンライン・お電話・ご来社から選べます）\n2. 許可・保険などの確認\n3. 秘密保持契約と業務提携契約の締結（電子契約）\n4. 提携開始・ご紹介\n\nまずは面談の日程を調整させてください。ご都合のよい日時をいくつかお知らせいただけますと幸いです。';
  } else if (/書類/.test(purpose)) {
    subj = '【家じまい123】書類のご提出のお願い';
    body = '提携に向けて、次の書類の写しをお送りいただけますでしょうか。\n・事業に必要な許可・登録の証（お持ちのもの）\n・損害保険の加入がわかるもの\n\nこのメールへの添付でお送りください。どうぞよろしくお願いいたします。';
  } else {
    subj = '【家じまい123】面談日程のご相談';
    body = '面談（30分ほど）の日程を調整させていただきたく、ご連絡いたしました。\n' + (c.wish ? '\nいただいたご希望：\n' + c.wish + '\n' : '') + '\n次の候補からご都合のよい日時をお知らせください。\n・（候補日1）\n・（候補日2）\n・（候補日3）\n\n面談の方法：' + (c.meeting || 'オンライン（Zoom）・お電話・ご来社から選べます') + (c.online ? '\n※Zoomの参加方法は、日時が決まりましたらお送りします。' : '') + '\n\nどうぞよろしくお願いいたします。';
  }
  if (hint) body += '\n\n' + hint;
  return { subject: subj, body: to + head + body + amSign_(c) };
}
/* Gemini を呼ぶ（使えなければ null） */
function amAi_(prompt, temp) {
  var key = prop_('GEMINI_KEY'); if (!key) return null;
  var models = [prop_('GEMINI_MODEL') || 'gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.0-flash'], last = '';
  for (var i = 0; i < models.length; i++) {
    try {
      var r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + models[i] + ':generateContent?key=' + encodeURIComponent(key), {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: temp == null ? 0.7 : temp, responseMimeType: 'application/json' } })
      });
      var code = r.getResponseCode(), txt = r.getContentText();
      if (code === 404) { last = 'モデルが見つかりません'; continue; }
      if (code !== 200) { last = code + ' ' + txt.slice(0, 160); break; }
      var j = JSON.parse(txt), out = (((j.candidates || [])[0] || {}).content || {}).parts || [];
      var s = out.map(function (p) { return p.text || ''; }).join('').replace(/^```json\s*|```\s*$/g, '');
      return JSON.parse(s);
    } catch (e) { last = String(e).slice(0, 160); }
  }
  console.log('AIが使えませんでした：' + last); return { _err: last };
}
function kApplyMailDraft_(req) {
  var p = kFind_('partner', req.id); if (!p) throw new Error('申し込みが見つかりません');
  var c = amCtx_(p, req), purpose = AM_PURPOSES.indexOf(req.purpose) >= 0 ? req.purpose : AM_PURPOSES[0], hint = String(req.hint || '').slice(0, 2000);
  var res = { ok: true, to: String(p.email || ''), purposes: AM_PURPOSES, zoom: c.zoom, online: c.online, meeting: c.meeting, ai: false };
  var pr = 'あなたは「家じまい123」（実家の片付け・遺品整理・空き家・相続などの総合相談窓口）の提携窓口の担当者です。\n' +
    '提携・協業を申し込んでくれた事業者へ送るメールを、日本語のビジネスメールとして作ってください。\n' +
    '# 用件\n' + purpose + '\n# 相手\n会社名：' + c.company + '\n担当者：' + (c.person || '（不明。「ご担当者様」とする）') + '\n種類：' + c.kind + '\n分野：' + c.cats + '\n対応地域：' + c.area +
    '\n面談の希望日（相手が申し込み時に書いたもの）：' + (c.wish || 'なし') + '\n面談の方法：' + (c.meeting || '未定') + '\n決まった面談日時：' + (c.meetDate ? amDay_(c.meetDate) : '未定') +
    (c.online ? '\nZoom会議の情報：' + (c.zoom || '（未登録。本文に「（ここにZoom会議のURL・ID・パスコードを入れてください）」と書く）') : '') +
    '\n# 担当者からの指示（最優先で反映）\n' + (hint || 'なし') +
    '\n# 決まり\n- 書き出しは「会社名」改行「担当者名 様」。担当者名が不明なら「ご担当者様」\n- 名乗りは「家じまい123 提携窓口' + (c.staff ? 'の' + c.staff : '') + '」\n- 丁寧で、短く、読みやすく。1文を長くしない\n- 日付には曜日を正しく付ける（今日は ' + Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy年M月d日') + '）\n- 面談は30分ほど' +
    (/提携開始/.test(purpose) ? '\n- 提携開始のお知らせ。次の【提携先ページ】の案内を、本文にそのまま一字一句変えずに入れる：\n' + amLoginBlock_(c) + '\n- 提携先ページでできること（紹介案件の確認・進み具合の報告・お客様への連絡・請求書の作成）と、最初に基本料金（作業代など）を登録してほしいことを伝える' : '') +
    (c.online && /確定/.test(purpose) ? '\n- Zoom会議の情報（URL・ID・パスコード）を、本文の中に【Zoom会議の参加方法】として必ずそのまま入れる' : '') +
    '\n- 候補日が指示にないときは「・（候補日1）」のように空欄の印を残す。事実を作らない\n- 紹介料や手数料の具体的な数字は書かない\n- 末尾の署名は書かない（こちらで付ける）\n- 前回の案と違う言い回しにする：' + String(req.prev || '').slice(0, 600) +
    '\n# 出力\nJSONで {"subject":"件名（【家じまい123】で始める）","body":"本文"} のみ';
  var a = amAi_(pr, req.prev ? 0.95 : 0.7);
  if (a && a.subject && a.body) { res.subject = String(a.subject).slice(0, 200); res.body = String(a.body).replace(/\s+$/, '') + amSign_(c); res.ai = true; }
  else { var t = amTemplate_(c, purpose, hint); res.subject = t.subject; res.body = t.body; res.note = prop_('GEMINI_KEY') ? 'AIが使えなかったため、決まった文章で下書きを作りました（' + ((a || {})._err || '') + '）' : 'AIの設定（GEMINI_KEY）がまだないため、決まった文章で下書きを作りました'; }
  if (/提携開始/.test(purpose)) { if (!c.loginId) throw new Error('先に提携先ページのログインID・パスワードを設定してください'); if (res.body.indexOf('ログインID：' + c.loginId) < 0) res.body = res.body.replace(/\n\n――――――――――――/, '\n\n' + amLoginBlock_(c) + '\n\n――――――――――――'); res.sepPass = c.sepPass; }
  if (c.online && /確定/.test(purpose) && c.zoom && res.body.indexOf(c.zoom.split('\n')[0]) < 0) res.body = res.body.replace(/\n\n――――――――――――/, '\n\n' + amZoomText_(c) + '\n\n――――――――――――');
  return res;
}
/* 誤字・脱字・おかしな文章の指摘 */
function amRules_(subject, body, c) {
  var out = [], all = subject + '\n' + body, add = function (b, a, r) { out.push({ before: b, after: a, reason: r, by: 'しくみ' }); };
  var m, re;
  re = /([。、！？])\1+/g; while ((m = re.exec(all))) add(m[0], m[1], '句読点が重なっています');
  re = /(をを|がが|にに|はは|へへ|でで|とと)/g; while ((m = re.exec(all))) add(m[0], m[0].charAt(0), '助詞が重なっています（脱字・入力ミスの可能性）');
  re = /[\uFF61-\uFF9F]+/g; while ((m = re.exec(all))) add(m[0], '', '半角カタカナが入っています。全角にしてください');
  re = /(〇〇|○○|ＸＸ|XX|＊＊|\*\*|（候補日\d）|（日時）|（方法）|ここにZoom会議|（未設定）)/g; while ((m = re.exec(all))) add(m[0], '', 'まだ埋めていない所があります');
  re = /(\d{1,2})月(\d{1,2})日\s*[（(]([日月火水木金土])[）)]/g;
  while ((m = re.exec(all))) {
    var now = new Date(), y = now.getFullYear(), d = new Date(y, +m[1] - 1, +m[2]);
    if (d < new Date(now.getTime() - 60 * 864e5)) d = new Date(y + 1, +m[1] - 1, +m[2]);
    var w = '日月火水木金土'.charAt(d.getDay()); if (w !== m[3]) add(m[0], m[0].replace(/[（(][日月火水木金土][）)]/, '（' + w + '）'), m[1] + '月' + m[2] + '日は' + w + '曜日です');
  }
  [['「', '」'], ['（', '）'], ['【', '】']].forEach(function (k) { var a = all.split(k[0]).length, b = all.split(k[1]).length; if (a !== b) add(k[0] + '…' + k[1], '', 'かっこ「' + k[0] + k[1] + '」の開きと閉じの数が合っていません'); });
  if (!/様|御中/.test(body.split('\n').slice(0, 4).join(''))) add('（宛名）', '', '書き出しに宛名（〇〇 様）がありません');
  if (c && c.online && !/zoom\.us|zoom\.com|ミーティングID|ミーティング ID/i.test(body) && /確定|日時/.test(subject + body.slice(0, 300))) add('（Zoom）', '', 'オンライン面談ですが、Zoom会議のURL・IDが本文に見当たりません');
  if (!subject.trim()) add('（件名）', '', '件名がありません');
  return out;
}
function kApplyMailCheck_(req) {
  var p = req.id ? kFind_('partner', req.id) : null, c = p ? amCtx_(p, req) : null;
  var subject = String(req.subject || ''), body = String(req.body || '').slice(0, 20000);
  var issues = amRules_(subject, body, c), ai = false, note = '';
  var a = amAi_('次の日本語ビジネスメールを校正してください。誤字・脱字・変換ミス・敬語の誤り・文法のおかしな所・意味が通りにくい所・曜日と日付の食い違いだけを指摘します。好みの問題の言い換えはしないでください。署名・URL・電話番号は直さないでください。\n' +
    '今日は ' + Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy年M月d日（E）') + '。\n# 件名\n' + subject + '\n# 本文\n' + body +
    '\n# 出力\nJSONの配列のみ：[{"before":"本文にそのままある問題の部分（短く）","after":"直した形","reason":"理由（短く、やさしい日本語で）"}]。問題がなければ []', 0.1);
  if (a && a.length !== undefined && !a._err) {
    ai = true; a.slice(0, 30).forEach(function (x) { if (x && x.before && (subject + body).indexOf(x.before) >= 0 && x.before !== x.after) issues.push({ before: String(x.before), after: String(x.after || ''), reason: String(x.reason || ''), by: 'AI' }); });
  } else note = prop_('GEMINI_KEY') ? 'AIでの文章チェックができなかったため、しくみのチェックだけ行いました' : 'AIの設定（GEMINI_KEY）がまだないため、しくみのチェックだけ行いました';
  var seen = {}; issues = issues.filter(function (x) { var k = x.before + '>' + x.after; if (seen[k]) return false; seen[k] = 1; return true; });
  return { ok: true, issues: issues, ai: ai, note: note };
}
function kApplyMailSend_(req) {
  var p = kFind_('partner', req.id); if (!p) throw new Error('申し込みが見つかりません');
  if (!req.confirmed) throw new Error('確認の画面で「この内容で送る」を押してください');
  var to = String(req.to || '').trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) throw new Error('送り先のメールアドレスをご確認ください');
  var subject = String(req.subject || '').trim().slice(0, 200), body = String(req.body || '').trim().slice(0, 20000);
  if (!subject || !body) throw new Error('件名と本文を入れてください');
  if (/（候補日\d）|（日時）|（方法）|ここにZoom会議/.test(body)) throw new Error('まだ埋めていない所（「（候補日1）」などの印）が残っています。直してから送ってください');
  var pw = '', sep = req.sepPass !== false && req.sepPass !== 'false', isLogin = /提携開始/.test(String(req.purpose || '')) || body.indexOf('{{パスワード}}') >= 0;
  if (isLogin) {
    if ((req._me || {}).r !== 'admin') throw new Error('ID・パスワードのお知らせは管理者だけが送れます');
    pw = pvRead_('partner', p.id); if (!pw || !p.login_id) throw new Error('提携先ページのログインID・パスワードが設定されていません');
  }
  var logBody = body;
  if (body.indexOf('{{パスワード}}') >= 0) body = body.split('{{パスワード}}').join(pw);
  sendMail_({ to: to, name: ISSUER.service, replyTo: REPLY_TO, subject: subject, body: body });
  if (isLogin && sep) {
    var c2 = amCtx_(p, req);
    sendMail_({ to: to, name: ISSUER.service, replyTo: REPLY_TO, subject: '【家じまい123】提携先ページのパスワードのお知らせ', body: String(p.name || '') + '\n' + (p.person ? p.person + ' 様' : 'ご担当者様') + '\n\n先ほどお送りした「提携開始のお知らせ」の、提携先ページのパスワードをお知らせします。\n\nパスワード：' + pw + '\n\nログインIDとページの場所は、先ほどのメールをご覧ください。\nパスワードは、ログイン後に変更できます。このメールは、ほかの方に見られないよう大切に保管してください。' + amSign_(c2) });
  }
  var who = amMe_(req) || '管理者';
  kLogAdd_(p, 'メールを送った（' + who + '→' + to + '）件名：' + subject + (isLogin ? (sep ? '（パスワードは別のメールで送信）' : '（パスワード入り）') : '') + '\n' + logBody.slice(0, 1500));
  if (req.meet_url != null && String(req.meet_url).trim()) p.meet_url = String(req.meet_url).trim().slice(0, 1000);
  if (!isLogin && String(p.apply_status || '新規申込') === '新規申込') p.apply_status = '連絡済み';
  if (/確定/.test(String(req.purpose || '')) && String(p.apply_status) !== '提携開始') p.apply_status = '面談予定';
  p.updated = kNow_(); kPut_('partner', p);
  return { ok: true, apply_status: p.apply_status };
}
function kZoomDefault_(req) {
  if ((req._me || {}).r === 'staff') throw new Error('いつもの会議室は管理者だけが設定できます');
  PropertiesService.getScriptProperties().setProperty('ZOOM_DEFAULT', String(req.zoom || '').trim().slice(0, 1000));
  return { ok: true };
}
