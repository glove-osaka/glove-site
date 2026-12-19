/* 提携先ページ：お客様へご案内するときの参考トーク・よくある場面の例（架空の例）・送れる文面 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var GAIN = [
    ['ご事情を最初から話し直さなくてよい', '貴社から家じまい123へ、お困りごとやご様子を伝えておけるので、お客様は同じ説明をくり返さずに済みます。'],
    ['相談は無料', '家じまい123への相談は無料です。頼むかどうかは、見積りの内容と金額を見てから決められます。'],
    ['今の担当はそのまま', '貴社の業務は、これまでどおり貴社が担当します。家じまい123から同じ内容をほかの会社に回すことはありません。'],
    ['窓口がひとつで済む', '住み替え・空き家・手続き・身元保証など、ばらばらに探すと大変なことを、まとめて相談できます。'],
    ['顔の見える紹介', '知らない会社を自分で探すのではなく、いつもの担当者からの紹介なので、安心して話を始められます。']
  ];
  var BASE = [
    ['提携していることを伝える', '「私どもは、家じまいの相談窓口『家じまい123』と提携しています。片付け以外のお困りごとも、私からご紹介できますよ。」'],
    ['紹介のよいところを伝える', '「私からご紹介すると、お客様のご事情を先に伝えておけるので、最初から説明し直さなくて大丈夫です。相談は無料ですし、こちらのお仕事はこれまでどおり私どもが担当します。」'],
    ['きっかけの一言', '「片付けのほかにも、家のことでお困りのことはありませんか？　家じまい123という窓口なら、住み替えや空き家、相続の手続きなども、まとめて無料で相談できますよ。」'],
    ['何をしてくれるところか聞かれたら', '「家じまいで出てくる『何から始めればいいか分からない』を、まとめて聞いてくれる相談窓口です。内容に合わせて、専門の会社や専門家におつなぎしてくれます。」'],
    ['お金のことを聞かれたら', '「相談は無料です。実際に何かを頼むときは、その前に見積りが出るので、内容と金額を見てから決められます。」'],
    ['しつこく営業されないか心配されたら', '「お客様が希望した内容についてだけ連絡が来ます。断っても大丈夫ですし、ご家族と相談してから決めることもできます。」'],
    ['ご家族が遠方のとき', '「ご家族が遠くにお住まいでも、電話やメール、LINEで相談できます。話し合いの手伝いもしてもらえます。」'],
    ['紹介してよいか確かめる', '「よろしければ、私から家じまい123にお名前と連絡先をお伝えして、連絡してもらうようにしましょうか？」（同意をいただいてから「紹介する」で送ってください）']
  ];
  var CASES = [
    { cat: '暮らし・住み替え', who: '片付けを頼まれた、一人暮らしの80代のお母様のご家族', scene: '片付けの見積りのときに「母を施設に入れようか迷っている。家はそのあとどうしたらいいのか」と相談された。', talk: '「施設のことや、そのあとの家のことも、家じまい123でまとめて相談できます。片付けは私どもで責任を持って担当しますので、ほかのことはそちらに聞いてみてはいかがでしょう。」', svc: '引越し・施設入居、次の住まい探し' },
    { cat: '住まい・不動産', who: '実家が空き家になっているご兄弟', scene: '遺品整理のあと「この家、しばらく空き家になるけど、どうしよう。売るかどうかもまだ決められない」と言われた。', talk: '「空き家の見回りや管理だけ先に頼むこともできますし、売る・貸すの相談もできます。決める前に話を聞くだけでも大丈夫です。」', svc: '空き家管理、不動産の売却・活用' },
    { cat: '相続・各種手続き', who: 'お父様を亡くされたばかりの娘様', scene: '作業中に「名義の変更とか、何をいつまでにやればいいのか分からない」とこぼされた。', talk: '「手続きは、家じまい123から専門家におつなぎしてもらえます。何から手を付けるかの整理だけでも相談できますよ。」', svc: '相続・遺言、各種手続き' },
    { cat: 'シニアライフサポート', who: 'お子様のいない70代のご夫婦', scene: '生前整理の打ち合わせで「入院や施設に入るとき、保証人を頼める人がいない」と聞いた。', talk: '「身元保証や、もしものときの手続きをお願いできるところも、家じまい123で一緒に探してもらえます。」', svc: '身元保証・身元引受、見守り・緊急連絡先代行、死後事務の手配' },
    { cat: '暮らし・住み替え', who: '施設に入る前の整理をしているお客様', scene: '「施設に入ると毎月の費用がかかるので、今の支出を見直したい」と言われた。', talk: '「毎月の支出の見直しも相談できます。保険や通信などを一度整理してみるのもよいと思います。」', svc: '毎月の支出の見直し' },
    { cat: '家財・持ち物の整理', who: '貴金属や着物、時計が出てきたお客様', scene: '作業中に、金のアクセサリーや古い腕時計が見つかった。', talk: '「こういったお品物は、家じまい123（買取の店）で査定できます。売るかどうかは、金額を見てから決めていただいて大丈夫です。」', svc: '貴金属・ブランド品・時計などの買取（業務提携契約書のとおり、家じまい123へ）' },
    { cat: '業者選び・家族のサポート', who: 'ご兄弟の意見がまとまらないご家族', scene: '「実家をどうするか、兄と意見が合わなくて進まない」と相談された。', talk: '「家じまい123には、ご家族の話し合いの手伝いや、業者選びの相談もできます。間に入ってもらうと、話が進みやすくなることもあります。」', svc: 'ご家族への支援、業者選び・連絡調整' }
  ];
  // 定型文（名前だけ差し込める。メールの本文は家じまい123のシステムと同じ文）
  function clean(t, n) { t = String(t || '').replace(/[\r\n\t]/g, ' ').trim().slice(0, n); return /https?:|www\.|@|[<>{}\[\]\\]/i.test(t) ? null : t; }
  function tpl(o) {
    var who = o.co + (o.st ? 'の' + o.st : ''), url = 'https://iejimai123.jp/shokai/?p=' + o.code + (o.st ? '&s=' + encodeURIComponent(o.st) : '');
    return {
      line: (o.cn ? o.cn + '様\n' : '') + who + 'です。先日お話しした、私どもの提携先「家じまい123」のご案内です。\n住み替え・空き家・相続の手続き・身元保証など、家のことをまとめて無料で相談できます。\n▼ご相談はこちら（LINE・フォーム・電話から選べます）\n' + url + '\nお電話は 0120-659-470（紹介コード ' + o.code + '）',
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
  var CODE = '', SV = {};
  try { SV = JSON.parse(localStorage.getItem('iej-guide') || '{}') || {}; } catch (e) { SV = {}; }
  function cur() {
    var reg = String(window.PT_NAME || ''), manual = document.getElementById('tkCoM') && document.getElementById('tkCoM').checked;
    var co = clean(manual ? document.getElementById('tkCo').value : reg, 30), st = clean(document.getElementById('tkSt').value, 12), cn = clean(document.getElementById('tkCn').value, 20);
    return { ok: co !== null && st !== null && cn !== null && !!co, co: co || '', st: st || '', cn: cn || '', code: CODE };
  }
  function redraw() {
    var o = cur(), e = document.getElementById('tkErr');
    e.textContent = o.ok ? '' : (o.co ? 'お名前に使えない文字（URL・@・記号など）が入っています' : '会社名を入れてください');
    var t = tpl(o); document.getElementById('tkLine').value = t.line; document.getElementById('tkSub').textContent = t.subject; document.getElementById('tkBody').value = t.body;
    document.getElementById('tkCo').disabled = !document.getElementById('tkCoM').checked;
    try { localStorage.setItem('iej-guide', JSON.stringify({ m: document.getElementById('tkCoM').checked, co: document.getElementById('tkCo').value, st: document.getElementById('tkSt').value })); } catch (x) { }
  }
  function sendBox(code) {
    CODE = code; var reg = String(window.PT_NAME || '');
    return '<details style="margin-top:12px"><summary><b>お客様へ案内を送る（メール・LINE）</b></summary>' +
      '<p class="hint" style="margin-top:8px">文面は決まった形です（悪用を防ぐため、変えられるのは会社名・担当者名・お客様のお名前だけです）。貴社の紹介用URLが自動で入ります。</p>' +
      '<div class="fld"><label>会社名・お店の名前</label><label class="chk" style="display:block;font-weight:400"><input type="radio" name="tkCoSel" id="tkCoR"' + (SV.m ? '' : ' checked') + '> 登録している名前（' + esc(reg || '未登録') + '）</label>' +
      '<label class="chk" style="display:block;font-weight:400"><input type="radio" name="tkCoSel" id="tkCoM"' + (SV.m ? ' checked' : '') + '> 自分で入れる（店舗名・屋号など）</label><input type="text" id="tkCo" maxlength="30" value="' + esc(SV.co || '') + '" placeholder="例：〇〇リフォーム 大阪店"></div>' +
      '<div class="grid"><div class="fld"><label for="tkSt">担当者のお名前（空でも大丈夫です）</label><input type="text" id="tkSt" maxlength="12" value="' + esc(SV.st || '') + '" placeholder="例：山田"></div>' +
      '<div class="fld"><label for="tkCn">お客様のお名前（空でも大丈夫です）</label><input type="text" id="tkCn" maxlength="20" placeholder="例：佐藤（「様」は自動で付きます）"></div></div>' +
      '<p class="err" id="tkErr" role="alert"></p>' +
      '<h4 style="margin:14px 0 6px">LINEで送る（短い文）</h4><textarea id="tkLine" rows="7" readonly></textarea>' +
      '<div class="btns"><button type="button" class="btn" id="tkLineGo" style="background:#06C755;border-color:#06C755">個人のLINEで送る</button> <button type="button" class="btn" id="tkOaGo" style="background:#fff;color:#067A36;border:2px solid #06C755">貴社の公式LINEで送る</button> <button type="button" class="btn o" data-tkcopy="tkLine">文面をコピーする</button></div>' +
      '<p class="hint"><b>個人のLINE</b>：LINEが開くので、送る相手を選んで送ります。<br><b>公式LINE</b>：文面をコピーして、LINE公式アカウントのチャット画面を開きます。お客様のトークを選んで、貼り付けて送ってください（スマホでは「LINE公式アカウント」アプリでも同じように送れます）。</p>' +
      '<h4 style="margin:18px 0 6px">メールで送る（ていねいな文）</h4><p><small>件名：</small><b id="tkSub"></b></p><textarea id="tkBody" rows="14" readonly></textarea>' +
      '<div class="fld"><label for="tkTo">お客様のメールアドレス</label><input type="email" id="tkTo" maxlength="120" placeholder="例：sato@example.com"></div>' +
      '<label class="chk" style="display:block;margin:8px 0"><input type="checkbox" id="tkOk"> お客様から、このご案内をメールで送ってよいと同意をいただきました（必須）</label>' +
      '<p class="err" id="tkMErr" role="alert"></p><button type="button" class="btn" id="tkMailGo">このメールを送る</button>' +
      '<p class="hint">メールは家じまい123のシステムから送られ、お客様が返信すると貴社のメールアドレスに届きます。1日20通まで、同じ方へは6時間あけて送れます。</p></details>';
  }
  document.addEventListener('input', function (e) { if (e.target && /^tk(Co|St|Cn)$/.test(e.target.id)) redraw(); });
  document.addEventListener('change', function (e) { if (e.target && e.target.name === 'tkCoSel') redraw(); });
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b) return;
    if (b.id === 'tkOaGo') {
      var oo = cur(); if (!oo.ok) return redraw();
      var tx = tpl(oo).line, w = window.open('https://chat.line.biz/', '_blank', 'noopener');
      var done = function () { alert('文面をコピーしました。開いたチャット画面でお客様のトークを選び、貼り付けて送ってください。'); };
      try { navigator.clipboard.writeText(tx).then(done, function () { var t = document.getElementById('tkLine'); t.select(); document.execCommand('copy'); done(); }); } catch (x) { var t2 = document.getElementById('tkLine'); t2.select(); document.execCommand('copy'); done(); }
    }
    if (b.id === 'tkLineGo') { var o = cur(); if (!o.ok) return redraw(); window.open('https://line.me/R/share?text=' + encodeURIComponent(tpl(o).line), '_blank', 'noopener'); }
    if (b.id === 'tkMailGo') {
      var o2 = cur(), er = document.getElementById('tkMErr'), to = document.getElementById('tkTo').value.trim(); er.textContent = '';
      if (!o2.ok) return redraw();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) { er.textContent = 'お客様のメールアドレスをご確認ください'; return; }
      if (!document.getElementById('tkOk').checked) { er.textContent = 'お客様の同意をいただいたら、印を付けてください'; return; }
      if (!confirm(to + ' へ、家じまい123のご案内メールを送ります。よろしいですか？')) return;
      b.disabled = true;
      window.keiyakuApi('pt.guideMail', { to: to, co: o2.co, st: o2.st, cn: o2.cn, consent: true }).then(function () { er.textContent = ''; document.getElementById('tkTo').value = ''; document.getElementById('tkOk').checked = false; alert('ご案内メールを送りました'); })
        .catch(function (x) { er.textContent = x.message; }).then(function () { b.disabled = false; });
    }
  });
  window.talkInit = function () { if (document.getElementById('tkLine')) redraw(); };
  window.talkHtml = function (url, code, mine) {
    mine = mine || [];
    var h = '<section class="card"><h2>お客様へのご案内のしかた（参考トーク・場面の例）</h2>' +
      '<p class="hint">そのまま読み上げる必要はありません。お客様の様子に合わせて、言いやすい言葉に変えてお使いください。</p>' +
      '<details open><summary><b>貴社からご紹介すると、お客様にこんなよいことがあります</b></summary><ul class="ul" style="margin-top:8px">' + GAIN.map(function (g) { return '<li><b>' + esc(g[0]) + '</b>　' + esc(g[1]) + '</li>'; }).join('') + '</ul>' +
      '<p class="hint">「提携先からの紹介なので話が早い」ことを、ひと言添えてお伝えください。割引など、決まっていないことはお約束しないでください。</p></details>' +
      '<details open style="margin-top:12px"><summary><b>基本の参考トーク</b></summary><dl class="kv" style="margin-top:8px">' + BASE.map(function (b) { return '<dt>' + esc(b[0]) + '</dt><dd>' + esc(b[1]) + '</dd>'; }).join('') + '</dl></details>' +
      '<details style="margin-top:12px"><summary><b>よくある場面の例（' + CASES.length + '件）</b></summary>' +
      '<p class="hint" style="margin-top:8px">※ご案内のしかたを考えるための<b>架空の例</b>です。実際のお客様の事例ではありません。</p>' +
      CASES.map(function (c, i) {
        var off = mine.some(function (s) { return c.svc.indexOf(s) >= 0; });
        return '<div class="note" style="margin:10px 0"><b>例' + (i + 1) + '　' + esc(c.cat) + '</b>' + (off ? ' <span class="tag done">貴社の業務を含みます</span>' : '') +
          '<br><small>お客様：' + esc(c.who) + '</small><p style="margin:6px 0"><b>こんな場面：</b>' + esc(c.scene) + '</p><p style="margin:6px 0"><b>ご案内の例：</b>' + esc(c.talk) + '</p><small>つなぐサービス：' + esc(c.svc) + '</small></div>';
      }).join('') + '<p class="hint">貴社の業務（独占業務）にあたる内容は、家じまい123からはご提案しません。安心して貴社でご対応ください。</p></details>' +
      sendBox(code) +
      '<details style="margin-top:12px"><summary><b>ご案内のときに気をつけること</b></summary><ul class="ul" style="margin-top:8px">' +
      '<li>お客様のお名前や連絡先を家じまい123に伝えるときは、<b>必ずお客様の同意</b>をいただいてください。</li>' +
      '<li>「必ず安くなる」「必ず売れる」など、結果を約束する言い方はしないでください。</li>' +
      '<li>家じまい123の名前やロゴを、貴社の広告やチラシに使うときは、先に家じまい123へご相談ください。</li>' +
      '<li>ご案内したあとの進み具合は、この画面の「紹介したお客様と取次手数料」で確かめられます。</li></ul></details></section>';
    return h;
  };
  document.addEventListener('click', function (e) {
    var id = e.target && e.target.dataset && e.target.dataset.tkcopy; if (!id) return;
    var t = document.getElementById(id), b = e.target; t.select();
    var done = function () { var o = b.textContent; b.textContent = 'コピーしました'; setTimeout(function () { b.textContent = o; }, 2000); };
    try { navigator.clipboard.writeText(t.value).then(done, function () { document.execCommand('copy'); done(); }); } catch (x) { document.execCommand('copy'); done(); }
  });
})();
