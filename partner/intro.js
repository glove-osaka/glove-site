/* 提携先ページ：お客様を家じまい123へ紹介する（貴社の業務は独占・それ以外で入った収益を取次手数料としてお支払い） */
(function () {
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function yen(n) { return (Number(n) || 0).toLocaleString('ja-JP') + '円'; }
  function api(a, d) { return window.keiyakuApi(a, d); }
  var DESC = {
    '家財・持ち物の整理': '家の中や外のお片付けや整理・不用品の処分・価値があるか分からない物の鑑定と売りたい物の買取・遺品整理・生前整理',
    '暮らし・住み替え': '自分に合った施設やサポートの相談、施設探し、施設への入居や引越し、次の住まい探し、退去の手続き、毎月の支出の見直し（電気・ガス、インターネット・食事）',
    '住まい・不動産': '空き家の管理、売却や活用、自宅を活かした資金づくり、修繕・建替え・解体・住まいを使った運用提案',
    '相続・各種手続き': '相続や遺言、名義変更や現金化などの相談と手続き（専門家へおつなぎします）',
    'シニアライフサポート': '身元保証・身元引受、見守り、緊急連絡先の代行、亡くなった後の手続き、終活・生活の支え',
    '業者選び・家族のサポート': '業者選びと連絡の調整、業者へのお断りの代行、ご家族の話し合いの手伝い、将来への備え'
  };
  // 提携先ページでの見せ方（中の名前はそのまま。1つの項目を、分かりやすい言葉に分けて見せる）
  // SHOW：分野ごとに [見せる言葉, 中の名前] の順で並べる。ない分野は中の名前をそのまま出す
  var SHOW = {
    '家財・持ち物の整理': [['不用品回収', '家財整理・不用品買取'], ['お片付け代行', '家財整理・不用品買取'], ['鑑定と買取', '家財整理・不用品買取'], ['生前整理', '生前整理'], ['遺品整理', '遺品整理']],
    '暮らし・住み替え': [['施設探し', '次の住まい探し'], ['住まい探し', '次の住まい探し'], ['毎月の支出の見直し', '毎月の支出の見直し'], ['引越し・施設入居', '引越し・施設入居'], ['退去・住まいの整理', '退去・住まいの整理'], ['引越し後のインフラ整備', '引越し・施設入居']],
    '住まい・不動産': [['空き家管理', '空き家管理'], ['不動産の売却・活用', '不動産の売却・活用'], ['自宅を活かした資金づくり', '自宅を活かした資金づくり'], ['修繕・建替え・解体・運用', '修繕・建替え・解体']],
    '業者選び・家族のサポート': [['業者選び・連絡調整', '業者選び・連絡調整'], ['ご家族への支援', 'ご家族への支援'], ['将来への備え', '将来への備え'], ['お断り代行', '業者選び・連絡調整'], ['その他のご相談', 'その他のご相談']]
  };
  function show(k, keys) { return SHOW[k] ? SHOW[k].filter(function (x) { return keys.indexOf(x[1]) >= 0; }) : keys.map(function (s) { return [s, s]; }); }
  function lab(s) { var o = []; Object.keys(SHOW).forEach(function (k) { SHOW[k].forEach(function (x) { if (x[1] === s) o.push(x[0]); }); }); return o.length ? o : [s]; }
  var D = null;
  window.introView = function () {
    var v = $('v-intro'); v.innerHTML = '<section class="card"><p class="hint">読み込み中…</p></section>';
    api('pt.introList', {}).then(function (r) { D = r; draw(); }).catch(function (e) { v.innerHTML = '<section class="card"><p class="err">' + esc(e.message) + '</p></section>'; });
  };
  function draw() {
    var r = D, mine = r.mine || [], rate = r.rate;
    var h = '<section class="card"><h2>お客様を家じまい123へ紹介する</h2>' +
      '<p>貴社のお客様に、家じまい123のさまざまなサービスをご案内いただけます。ご紹介いただいたお客様は、次の決まりで対応します。</p>' +
      '<ul class="ul"><li><b>貴社の業務は、貴社だけのものです。</b>貴社が登録している業務（下の表で「貴社の業務」と出ているもの）は、家じまい123からそのお客様にご提案せず、ほかの会社へも取り次ぎません。</li>' +
      '<li><b>それ以外のサービスで家じまい123に入った収益の ' + (rate ? '<b>' + esc(rate) + '％</b>' : '（業務提携契約書で決めた率）') + ' を、「取次手数料」として貴社へお支払いします。</b>基本の率は、提携のときに家じまい123へ提示いただいた紹介手数料の率と同じです。紹介が多いと、率が上乗せされます。</li>' +
      '<li>貴金属・ブランド品・時計などの買取は、業務提携契約書のとおり家じまい123（買取大吉）で承ります。</li></ul>' +
      '<div class="tbl"><table class="list"><thead><tr><th>分野</th><th>ご案内できるサービス</th><th>内容</th></tr></thead><tbody>' +
      Object.keys(r.catalog || {}).map(function (k) {
        return '<tr><td><b>' + esc(k) + '</b></td><td>' + show(k, r.catalog[k]).map(function (x) { return mine.indexOf(x[1]) >= 0 ? '<span class="tag done" title="家じまい123からは提案しません">' + esc(x[0]) + '（貴社の業務）</span>' : esc(x[0]); }).join('、') + '</td><td><small>' + esc(DESC[k] || '') + '</small></td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="hint">お客様へは「家じまい123なら、ほかのお困りごともまとめて相談できます」とお伝えください。相談は無料です。</p></section>';
    var site = (window.KEIYAKU_SITE_URL || 'https://iejimai123.jp/'), url = site + 'shokai/?p=' + encodeURIComponent(r.code || ''), pn = encodeURIComponent(String(window.PT_NAME || '').slice(0, 30)), tp = r.tier || { count: 0, plus: 0 }, ts = (r.tiers || []).slice().sort(function (a, b) { return a.min - b.min; });
    var nx = ts.filter(function (t) { return tp.count < Number(t.min); })[0];
    h += '<section class="card"><h2>貴社の取次手数料の率</h2>' +
      '<p>今の率：<b style="font-size:1.3em">' + (rate ? esc(rate) + '％' : '（業務提携契約書で決めた率）') + '</b>' + (tp.plus ? '<br><small>基本 ' + esc(r.base) + '％ ＋ 紹介実績の上乗せ ' + esc(tp.plus) + '％（直近1年の紹介 ' + esc(tp.count) + '件）</small>' : '<br><small>直近1年の紹介 ' + esc(tp.count) + '件</small>') + '</p>' +
      (ts.length ? '<p>紹介が多いほど、率が上がります：' + ts.map(function (t) { return '<span class="tag' + (tp.count >= Number(t.min) ? ' done' : '') + '">' + esc(t.min) + '件以上で ＋' + esc(t.plus) + '％</span>'; }).join(' ') + '</p>' : '') +
      (nx ? '<p class="hint">あと <b>' + (Number(nx.min) - tp.count) + '件</b> の紹介で ＋' + esc(nx.plus) + '％ になります。率は、紹介を受けた時点のものが、そのお客様に使われます。</p>' : '') + '</section>';
    h += '<section class="card"><h2>貴社専用の紹介用URL・紹介カード</h2>' +
      '<p>お客様が下のURL（またはQRコード）から家じまい123に相談すると、LINE・フォーム・電話のどれで相談しても、<b>貴社からの紹介</b>として記録されます。メールやLINEでお客様に送ってください。</p>' +
      '<div class="fld"><label for="inUrl">紹介用URL</label><input type="text" id="inUrl" readonly value="' + esc(url) + '"></div>' +
      (window.iejQR && r.code ? '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:8px 0"><div style="width:132px;background:#fff;border:1px solid #d8ded9;border-radius:12px;padding:6px">' + window.iejQR(url, '#1D4A3D') + '</div><p class="hint" style="margin:0;flex:1;min-width:180px">お客様のスマートフォンで、この画面のQRコードを読み取ってもらうこともできます。読み取った先の相談は、貴社からのご紹介として記録されます。</p></div>' : '') +
      '<div class="btns"><button type="button" class="btn o" id="inCopy">URLをコピーする</button> <a class="btn" href="' + esc(site + 'partner/qr.html?p=' + encodeURIComponent(r.code || '') + '&n=' + pn) + '" target="_blank" rel="noopener">スマホでQRを見せる</a> <a class="btn o" href="' + esc(site + 'partner/card.html?p=' + encodeURIComponent(r.code || '') + '&n=' + pn) + '" target="_blank" rel="noopener">紹介カードを印刷する</a></div>' +
      '<p class="hint">電話で相談するお客様には「紹介コード <b>' + esc(r.code || '') + '</b>」をお伝えください。同じお客様が先に家じまい123へ相談していた場合は、先の受付が優先になります。</p></section>';
    if (window.talkHtml) h += window.talkHtml(url, r.code || '', mine);
    var all = []; Object.keys(r.catalog || {}).forEach(function (k) { r.catalog[k].forEach(function (s) { all.push(s); }); });
    h += '<section class="card"><h2>紹介する</h2>' +
      '<div class="fld"><label for="inName">お客様のお名前（必須）</label><input type="text" id="inName" maxlength="60" autocomplete="off"></div>' +
      '<div class="fld"><label for="inRel">ご相談者とのご関係</label><input type="text" id="inRel" maxlength="40" placeholder="例：ご本人、娘、息子"></div>' +
      '<div class="fld"><label for="inTel">電話番号</label><input type="tel" id="inTel" maxlength="30" inputmode="tel"></div>' +
      '<div class="fld"><label for="inMail">メールアドレス</label><input type="email" id="inMail" maxlength="120"></div>' +
      '<div class="fld"><label for="inPref">ご希望の連絡方法</label><select id="inPref"><option>お電話</option><option>メール</option><option>LINE</option><option>どれでもよい</option></select></div>' +
      '<div class="fld"><label for="inArea">地域</label><input type="text" id="inArea" maxlength="120" placeholder="例：大阪府 堺市"></div>' +
      '<fieldset class="fld"><legend>ご案内したいサービス（いくつでも）</legend>' + all.map(function (s, i) {
        var m = mine.indexOf(s) >= 0;
        return '<label style="display:inline-block;margin:4px 14px 4px 0' + (m ? ';opacity:.5' : '') + '"><input type="checkbox" class="inSvc" value="' + esc(s) + '"' + (m ? ' disabled title="貴社の業務です"' : '') + '> ' + esc(lab(s).join('・')) + (m ? '（貴社の業務）' : '') + '</label>';
      }).join('') + '</fieldset>' +
      '<div class="fld"><label for="inWorry">お困りごと・お客様のご様子</label><textarea id="inWorry" rows="4" maxlength="2000"></textarea></div>' +
      '<fieldset style="border:2px solid #E5DAC6;border-radius:12px;padding:12px 14px;margin:14px 0;background:#FFFBF3"><legend style="font-weight:700;padding:0 6px">このお客様の注意点（成約につながるための共有・お客様には見せません）</legend>' +
      '<p class="hint" style="margin:0 0 8px">ここに書いたことは、家じまい123と、おつなぎする専門の会社だけが見ます。最初の連絡のしかたを合わせられるので、話がまとまりやすくなります。病気や家庭の事情など、くわしい個人の事情は必要なことだけにしてください。</p>' +
      '<div class="grid"><div class="fld"><label for="cnDec">決める人（必須）</label><select id="cnDec"><option value="">選んでください</option><option>ご本人</option><option>配偶者</option><option>お子さま</option><option>ご兄弟・ご親族</option><option>ご本人とご家族で相談して決める</option><option>まだ分からない</option></select></div>' +
      '<div class="fld"><label for="cnDecW">決める人について補足</label><input type="text" id="cnDecW" maxlength="100" placeholder="例：最後は東京の長男が決める。費用は長男が出す"></div></div>' +
      '<div class="fld"><label for="cnPers">人柄・話し方</label><input type="text" id="cnPers" maxlength="300" placeholder="例：ていねいな説明が好き。急かされるのが苦手。耳が少し遠いのでゆっくり話す"></div>' +
      '<div class="cn-q" style="margin:-4px 0 8px">' + ['ていねいな説明が好き', '話は短く要点だけ', 'じっくり考えて決める', '費用をよく比べる', '電話より会って話したい', '書類で残したい'].map(function (t) { return '<button type="button" class="small-btn" data-cnq="' + esc(t) + '" style="margin:2px">＋' + esc(t) + '</button>'; }).join('') + '</div>' +
      '<div class="fld"><label for="cnNg">嫌がること・避けたい話題</label><input type="text" id="cnNg" maxlength="300" placeholder="例：家を「処分」と言われるのを嫌がる。売る話は息子さんがいるときに"></div>' +
      '<div class="fld"><label for="cnTips">うまく進めるコツ</label><input type="text" id="cnTips" maxlength="500" placeholder="例：先に仏壇の扱いを決めると安心される。見積りは2社くらいで比べたい"></div></fieldset>' +
      '<div class="fld"><label for="inNote">家じまい123への申し送り（連絡のしかたなど・お客様には見せません）</label><textarea id="inNote" rows="2" maxlength="1000" placeholder="例：平日の午前中がつながりやすい"></textarea></div>' +
      '<label style="display:block;margin:10px 0"><input type="checkbox" id="inOk"> お客様から、家じまい123へ紹介し、お名前・連絡先・ご相談の内容と上の「注意点」を伝えること、また家じまい123がおつなぎする専門の会社とそれらを共有することに、同意をいただきました（必須）</label>' +
      '<p class="err" id="inErr" role="alert"></p><div class="btns"><button type="button" class="btn" id="inGo">家じまい123へ紹介する</button></div></section>';
    h += '<section class="card"><h2>紹介したお客様と取次手数料</h2>' +
      moneyHtml(r) + claimHtml(r) + claimsHtml(r) +
      (r.list && r.list.length ? '<div class="tbl"><table class="list"><thead><tr><th>紹介した日</th><th>お客様</th><th>状況</th><th>家じまい123が対応したサービス</th><th>取次手数料</th></tr></thead><tbody>' +
        r.list.map(function (c) {
          var rq = (c.reqs || []).filter(function (x) { return x.status === '了承待ち'; });
          return (rq.length ? rq.map(function (x) { return '<tr class="req"><td colspan="5" style="background:#fff7e6"><b>了承のお願い：</b>' + esc(c.name) + ' 様の「' + esc(x.service) + '」を、ほかの会社へおつなぎしてよいですか？<br><small>理由：' + esc(x.reason) + '</small><br><button type="button" class="btn" data-exok="1" data-cid="' + esc(c.id) + '" data-rid="' + esc(x.id) + '">了承する</button> <button type="button" class="btn o" data-exok="0" data-cid="' + esc(c.id) + '" data-rid="' + esc(x.id) + '">お断りする（貴社で対応）</button></td></tr>'; }).join('') : '') +
            '<tr><td>' + esc(c.created) + '</td><td>' + esc(c.name) + ' 様</td><td>' + esc(c.status) + '</td><td>' + (c.used.length ? esc(c.used.join('、')) : '<small>これから</small>') + '</td><td>' +
            (c.pay.length ? c.pay.map(function (x) { return esc(yen(x.amount)) + ' <span class="tag' + (x.status === '支払い済み' ? ' done' : '') + '">' + esc(x.status) + '</span>'; }).join('<br>') : '<small>まだありません</small>') + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<p class="hint">まだ紹介したお客様はいません。</p>') + '</section>';
    $('v-intro').innerHTML = h; if (window.talkInit) window.talkInit();
    $('inGo').onclick = send;
    [].forEach.call(document.querySelectorAll('[data-cnq]'), function (b) { b.onclick = function () { var i = $('cnPers'), t = b.dataset.cnq; if (i.value.indexOf(t) < 0) i.value = (i.value ? i.value + '。' : '') + t; }; });
    if ($('clGo')) $('clGo').onclick = function () {
      var b = this, ids = [].slice.call(document.querySelectorAll('.inClaim:checked')).map(function (x) { return x.value; });
      $('clErr').textContent = ''; if (!ids.length) { $('clErr').textContent = '請求する分に印を付けてください'; return; }
      if (!confirm(ids.length + '件の取次手数料で請求書を発行し、家じまい123へ請求します。よろしいですか？')) return;
      b.disabled = true;
      api('pt.payoutClaim', { ids: ids }).then(function (x) { alertBox('請求書を発行して請求しました（' + x.n + '件）。翌月末日までにお振込みします。'); window.introView(); if (x.claim_id) showDoc(x.claim_id); }).catch(function (e) { $('clErr').textContent = e.message; b.disabled = false; });
    };
    [].forEach.call(document.querySelectorAll('[data-cldoc]'), function (b) { b.onclick = function () { showDoc(b.dataset.cldoc); }; });
    $('inCopy').onclick = function () { var i = $('inUrl'); i.select(); try { navigator.clipboard.writeText(i.value).then(function () { alertBox('URLをコピーしました'); }, function () { document.execCommand('copy'); alertBox('URLをコピーしました'); }); } catch (e) { document.execCommand('copy'); alertBox('URLをコピーしました'); } };
    [].forEach.call(document.querySelectorAll('[data-exok]'), function (b) {
      b.onclick = function () {
        var ok = b.dataset.exok === '1';
        if (!confirm(ok ? 'ほかの会社へおつなぎすることを了承します。よろしいですか？' : 'お断りして、貴社で対応します。よろしいですか？')) return;
        b.disabled = true;
        api('pt.exclAnswer', { case_id: b.dataset.cid, req_id: b.dataset.rid, ok: ok }).then(function () { alertBox(ok ? '了承しました' : 'お断りしました。引き続き貴社で対応をお願いします'); window.introView(); }).catch(function (e) { alertBox(e.message); b.disabled = false; });
      };
    });
  }
  function moneyHtml(r) {
    var t = r.total || {}, owe = (r.owe || []).reduce(function (a, x) { return a + (Number(x.total) || 0); }, 0), claimedTax = Math.floor((Number(t.claimed) || 0) * 1.1);
    var tile = function (lb, v, sub, col) { return '<div style="flex:1;min-width:150px;background:#fff;border:1px solid #E1E6E2;border-left:6px solid ' + col + ';border-radius:12px;padding:10px 12px"><div style="font-size:13px;color:#5f6e66">' + lb + '</div><div style="font-size:22px;font-weight:700">' + v + '</div><div style="font-size:12px;color:#5f6e66">' + sub + '</div></div>'; };
    return '<div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0">' +
      tile('入金予定額', yen(claimedTax), '請求済み・家じまい123から貴社へ（税込）', '#1D4A3D') +
      tile('まだ請求していない分', yen(t.unpaid), '前の月までの分は請求できます（税別）', '#C99A45') +
      tile('支払予定額', yen(owe), '貴社から家じまい123へ（紹介手数料・税込）', '#B5523B') +
      tile('入金済み', yen(Math.floor((Number(t.paid) || 0) * 1.1)), 'これまでに受け取った取次手数料（税込）', '#8AA79A') + '</div>' +
      ((r.owe || []).length ? '<details style="margin:-2px 0 8px"><summary><small>支払予定（紹介手数料の請求書）の中身を見る</small></summary><ul class="ul">' + r.owe.map(function (x) { return '<li>' + esc(x.date) + '　請求書 ' + esc(x.id) + '　<b>' + esc(yen(x.total)) + '</b>' + (x.due ? '　お支払い期日 ' + esc(x.due) : '') + '</li>'; }).join('') + '</ul></details>' : '');
  }
  function claimsHtml(r) {
    var l = r.claims || []; if (!l.length) return '';
    return '<h3 style="margin:14px 0 6px;font-size:1rem">発行した請求書</h3><div class="tbl"><table class="list"><thead><tr><th>発行日</th><th>請求書番号</th><th>件数</th><th>金額（税込）</th><th>状況</th><th></th></tr></thead><tbody>' +
      l.map(function (c) { return '<tr><td>' + esc(c.date) + '</td><td>' + esc(c.id) + '</td><td>' + esc(c.n) + '件</td><td>' + esc(yen(c.total)) + '</td><td><span class="tag' + (c.status === '支払い済み' ? ' done' : '') + '">' + esc(c.status === '支払い済み' ? '入金済み' : '入金待ち') + '</span>' + (c.paid_at ? '<br><small>' + esc(String(c.paid_at).slice(0, 10)) + '</small>' : '') + '</td><td><button type="button" class="small-btn" data-cldoc="' + esc(c.id) + '">請求書を見る・印刷</button></td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function showDoc(id) {
    var w = window.open('', '_blank'); if (!w) { alertBox('新しい画面が開けませんでした。ポップアップを許可してください'); return; }
    w.document.write('<p style="font-family:sans-serif;padding:20px">請求書を作っています…</p>');
    api('pt.claimDoc', { claim_id: id }).then(function (d) {
      var E = esc, b = d.bank || {}, f = d.from || {};
      var rows = d.items.map(function (x) { return '<tr><td>' + E(x.date) + '</td><td>' + E(x.case_name) + ' 様</td><td>' + E(x.name) + '</td><td class="n">' + E(yen(x.base)) + '</td><td class="n">' + E(x.rate) + '％</td><td class="n">' + E(yen(x.amount)) + '</td></tr>'; }).join('');
      var h = '<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>請求書 ' + E(d.id) + '</title><style>body{font-family:"BIZ UDPGothic","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;color:#222;max-width:760px;margin:24px auto;padding:0 18px;line-height:1.7}h1{text-align:center;letter-spacing:.5em;font-size:26px;border-bottom:3px double #333;padding-bottom:6px}.top{display:flex;justify-content:space-between;gap:20px;margin:18px 0}.to{font-size:18px;border-bottom:1px solid #333}.big{font-size:22px;font-weight:700;border:2px solid #333;padding:8px 14px;display:inline-block;margin:10px 0}table{width:100%;border-collapse:collapse;font-size:14px}th,td{border:1px solid #999;padding:5px 7px}th{background:#f2f2f2}.n{text-align:right;white-space:nowrap}.sum td{font-weight:700}.pb{margin-top:14px;border:1px solid #999;padding:8px 12px;font-size:14px}.btn{margin:16px 0;padding:10px 20px;font-size:16px}.st{color:#1d4a3d;font-weight:700}@media print{.btn{display:none}}</style></head><body>' +
        '<button class="btn" onclick="window.print()">印刷する／PDFで保存する</button><h1>請求書</h1>' +
        '<div class="top"><div><p class="to">' + E(d.to.name) + '（' + E(d.to.service) + '）御中</p><p>下記のとおり、取次手数料をご請求申し上げます。</p><p class="big">ご請求額　' + E(yen(d.total)) + '（税込）</p><p>お支払い期日：発行日の翌月末日</p></div>' +
        '<div style="text-align:right;font-size:14px"><p>請求書番号：' + E(d.id) + '<br>発行日：' + E(d.date) + '</p><p><b>' + E(f.name) + '</b>' + (f.person ? '<br>' + E(f.person) : '') + (f.address ? '<br>' + E(f.address) : '') + (f.phone ? '<br>TEL ' + E(f.phone) : '') + (f.reg_no ? '<br>登録番号 ' + E(f.reg_no) : '') + '</p></div></div>' +
        '<table><thead><tr><th>計上日</th><th>お客様</th><th>内容</th><th>家じまい123の収益</th><th>率</th><th>取次手数料</th></tr></thead><tbody>' + rows + '</tbody>' +
        '<tfoot><tr><td colspan="5" class="n">小計（税別）</td><td class="n">' + E(yen(d.subtotal)) + '</td></tr><tr><td colspan="5" class="n">消費税（10％）</td><td class="n">' + E(yen(d.tax)) + '</td></tr><tr class="sum"><td colspan="5" class="n">合計（税込）</td><td class="n">' + E(yen(d.total)) + '</td></tr></tfoot></table>' +
        '<div class="pb"><b>お振込先</b><br>' + (b.number ? E(b.bank) + '　' + E(b.branch) + '　' + E(b.type) + '　' + E(b.number) + '<br>口座名義　' + E(b.holder) : '（振込先口座が未登録です）') + '</div>' +
        '<p class="st">' + (d.status === '支払い済み' ? '入金済み（' + E(String(d.paid_at).slice(0, 10)) + '）' : '入金待ち') + '</p>' +
        (f.reg_no ? '' : '<p style="font-size:12px;color:#666">※適格請求書発行事業者の登録番号がない場合は、区分記載請求書としてお取り扱いください。</p>') + '</body></html>';
      w.document.open(); w.document.write(h); w.document.close();
    }).catch(function (e) { w.document.body.innerHTML = '<p style="color:#a12a2a;padding:20px;font-family:sans-serif">' + esc(e.message) + '</p>'; });
  }
  function claimable(r) { var o = []; (r.list || []).forEach(function (c) { (c.pay || []).forEach(function (x) { if (x.status === '未払い' && x.ym && r.curYm && x.ym < r.curYm) o.push({ x: x, c: c }); }); }); return o; }
  function claimHtml(r) {
    var l = claimable(r), tot = l.reduce(function (a, y) { return a + (Number(y.x.amount) || 0); }, 0);
    var h = '<div class="note" style="margin:10px 0"><b>取次手数料の請求</b><br><small>取次手数料は毎月末日で締めます。前の月までの分を、ここから請求してください。請求した分がお支払いの対象として確定し、翌月末日までにお振込みします。今月の分は、月末で締めてから請求できます（締め日の翌日から1年以内に請求してください）。</small>';
    if (!l.length) return h + '<p class="hint" style="margin:6px 0 0">今、請求できる取次手数料はありません。</p></div>';
    if (!r.bankOk) return h + '<p class="err" style="margin:6px 0 0">請求できる取次手数料が ' + esc(yen(tot)) + ' あります。先に「設定」で、取次手数料の振込先口座を登録してください。</p></div>';
    return h + '<ul class="ul">' + l.map(function (y) { return '<li><label><input type="checkbox" class="inClaim" value="' + esc(y.x.id) + '" checked> ' + esc(y.x.ym.replace('-', '年')) + '月　' + esc(y.c.name) + ' 様　' + esc(y.x.name) + '　<b>' + esc(yen(y.x.amount)) + '</b>（税別）</label></li>'; }).join('') + '</ul>' +
      '<p class="err" id="clErr" role="alert"></p><button type="button" class="btn" id="clGo">請求書を発行して請求する（合計 ' + esc(yen(tot)) + '・税別）</button></div>';
  }
  function send() {
    var b = $('inGo'); $('inErr').textContent = '';
    var f = { name: $('inName').value, relation: $('inRel').value, phone: $('inTel').value, email: $('inMail').value, contact_pref: $('inPref').value, area: $('inArea').value,
      services: [].slice.call(document.querySelectorAll('.inSvc:checked')).map(function (x) { return x.value; }), worries: $('inWorry').value, note: $('inNote').value, consent: $('inOk').checked,
      cust: { dec: $('cnDec').value, decw: $('cnDecW').value, pers: $('cnPers').value, ng: $('cnNg').value, tips: $('cnTips').value } };
    if (!f.cust.dec) { $('inErr').textContent = '「決める人」を選んでください（分からないときは「まだ分からない」）'; $('cnDec').focus(); return; }
    if (!f.name.trim()) { $('inErr').textContent = 'お客様のお名前を入れてください'; return; }
    if (!f.phone.trim() && !f.email.trim()) { $('inErr').textContent = '電話番号かメールアドレスのどちらかを入れてください'; return; }
    if (!f.consent) { $('inErr').textContent = 'お客様の同意をいただいたら、印を付けてください'; return; }
    b.disabled = true;
    api('pt.intro', { form: f }).then(function () {
      alertBox('ご紹介ありがとうございます。家じまい123からお客様へご連絡します。進み具合は、この画面の下で確かめられます。');
      window.introView();
    }).catch(function (e) { $('inErr').textContent = e.message; }).then(function () { b.disabled = false; });
  }
  function alertBox(t) { var d = document.createElement('div'); d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d4a3d;color:#fff;padding:14px 20px;border-radius:10px;z-index:60;max-width:90%;font-weight:700'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 5000); }
})();
