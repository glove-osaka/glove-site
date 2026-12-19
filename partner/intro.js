/* 提携先ページ：お客様を家じまい123へ紹介する（貴社の業務は独占・それ以外で入った収益を取次手数料としてお支払い） */
(function () {
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function yen(n) { return (Number(n) || 0).toLocaleString('ja-JP') + '円'; }
  function api(a, d) { return window.keiyakuApi(a, d); }
  var DESC = {
    '家財・持ち物の整理': '家の中の片付け、遺品整理、生前整理、使える物の買取',
    '暮らし・住み替え': '施設への入居や引越し、次の住まい探し、退去の手続き、毎月の支出の見直し',
    '住まい・不動産': '空き家の管理、売却や活用、自宅を活かした資金づくり、修繕・建替え・解体',
    '相続・各種手続き': '相続や遺言、名義変更などの手続き（専門家へおつなぎします）',
    'シニアライフサポート': '身元保証・身元引受、見守り、緊急連絡先の代行、亡くなった後の手続き、終活・生活の支え',
    '業者選び・家族のサポート': '業者選びと連絡の調整、ご家族の話し合いの手伝い、将来への備え'
  };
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
      '<li><b>それ以外のサービスで家じまい123に入った収益の ' + (rate ? '<b>' + esc(rate) + '％</b>' : '（業務提携契約書で決めた率）') + ' を、「取次手数料」として貴社へお支払いします。</b>率は、提携のときに家じまい123へ提示いただいた紹介手数料の率と同じです。</li>' +
      '<li>貴金属・ブランド品・時計などの買取は、業務提携契約書のとおり家じまい123（買取大吉）で承ります。</li></ul>' +
      '<div class="tbl"><table class="list"><thead><tr><th>分野</th><th>ご案内できるサービス</th><th>内容</th></tr></thead><tbody>' +
      Object.keys(r.catalog || {}).map(function (k) {
        return '<tr><td><b>' + esc(k) + '</b></td><td>' + r.catalog[k].map(function (s) { return mine.indexOf(s) >= 0 ? '<span class="tag done" title="家じまい123からは提案しません">' + esc(s) + '（貴社の業務）</span>' : esc(s); }).join('、') + '</td><td><small>' + esc(DESC[k] || '') + '</small></td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="hint">お客様へは「家じまい123なら、ほかのお困りごともまとめて相談できます」とお伝えください。相談は無料です。</p></section>';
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
        return '<label style="display:inline-block;margin:4px 14px 4px 0' + (m ? ';opacity:.5' : '') + '"><input type="checkbox" class="inSvc" value="' + esc(s) + '"' + (m ? ' disabled title="貴社の業務です"' : '') + '> ' + esc(s) + (m ? '（貴社の業務）' : '') + '</label>';
      }).join('') + '</fieldset>' +
      '<div class="fld"><label for="inWorry">お困りごと・お客様のご様子</label><textarea id="inWorry" rows="4" maxlength="2000"></textarea></div>' +
      '<div class="fld"><label for="inNote">家じまい123への申し送り（お客様には見せません）</label><textarea id="inNote" rows="2" maxlength="1000" placeholder="例：平日の午前中がつながりやすい"></textarea></div>' +
      '<label style="display:block;margin:10px 0"><input type="checkbox" id="inOk"> お客様から、家じまい123へ紹介し、連絡先を伝えることの同意をいただきました（必須）</label>' +
      '<p class="err" id="inErr" role="alert"></p><div class="btns"><button type="button" class="btn" id="inGo">家じまい123へ紹介する</button></div></section>';
    h += '<section class="card"><h2>紹介したお客様と取次手数料</h2>' +
      '<p>お支払い予定：<b>' + yen(r.total && r.total.unpaid) + '</b>　お支払い済み：<b>' + yen(r.total && r.total.paid) + '</b></p>' +
      (r.list && r.list.length ? '<div class="tbl"><table class="list"><thead><tr><th>紹介した日</th><th>お客様</th><th>状況</th><th>家じまい123が対応したサービス</th><th>取次手数料</th></tr></thead><tbody>' +
        r.list.map(function (c) {
          return '<tr><td>' + esc(c.created) + '</td><td>' + esc(c.name) + ' 様</td><td>' + esc(c.status) + '</td><td>' + (c.used.length ? esc(c.used.join('、')) : '<small>これから</small>') + '</td><td>' +
            (c.pay.length ? c.pay.map(function (x) { return esc(yen(x.amount)) + ' <span class="tag' + (x.status === '支払い済み' ? ' done' : '') + '">' + esc(x.status) + '</span>'; }).join('<br>') : '<small>まだありません</small>') + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<p class="hint">まだ紹介したお客様はいません。</p>') + '</section>';
    $('v-intro').innerHTML = h;
    $('inGo').onclick = send;
  }
  function send() {
    var b = $('inGo'); $('inErr').textContent = '';
    var f = { name: $('inName').value, relation: $('inRel').value, phone: $('inTel').value, email: $('inMail').value, contact_pref: $('inPref').value, area: $('inArea').value,
      services: [].slice.call(document.querySelectorAll('.inSvc:checked')).map(function (x) { return x.value; }), worries: $('inWorry').value, note: $('inNote').value, consent: $('inOk').checked };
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
