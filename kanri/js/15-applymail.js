/* 管理画面：提携・協業の申し込みへメールを送る（AIで下書き → 直す → 確認して送る） */
(function () {
  var AM = null;
  var dlg = document.createElement('dialog');
  dlg.id = 'amDlg'; dlg.className = 'rep'; dlg.setAttribute('aria-labelledby', 'amT');
  dlg.innerHTML =
    '<div id="amStep1">' +
    '<h2 id="amT">申し込んだ方へメールを送る</h2>' +
    '<p class="note">AIが下書きを作ります。内容を確かめて、自由に直してください。送る前に、もう一度確認の画面が出ます。</p>' +
    '<div class="grid"><div class="fld"><label for="amPur">用件</label><select id="amPur"></select></div>' +
    '<div class="fld"><label for="amTo">送り先（メールアドレス）</label><input type="email" id="amTo"></div></div>' +
    '<div class="fld"><label for="amHint">AIへの指示（候補日・伝えたいことなど。なければ空のまま）</label><textarea id="amHint" rows="3" placeholder="例：候補日は 12月22日 14時、23日 10時、24日 16時。面談は30分。"></textarea></div>' +
    '<label class="chk" id="amSepBox" hidden style="display:block;margin:8px 0"><input type="checkbox" id="amSep" checked> パスワードは別のメールで送る（おすすめ。1通目にページの場所とID、2通目にパスワードが届きます）</label>' +
    '<div class="fld" id="amZoomBox"><label for="amZoom">Zoom会議の情報（URL・ミーティングID・パスコード）</label><textarea id="amZoom" rows="3" placeholder="例：https://us06web.zoom.us/j/12345678901?pwd=…&#10;ミーティングID：123 4567 8901&#10;パスコード：123456"></textarea>' +
    '<small class="hint">オンライン（Zoom）面談のとき、この内容が本文に入ります。<span id="amZoomDef"></span></small></div>' +
    '<div class="btns"><button type="button" class="btn" id="amGen">AIで下書きを作る</button><button type="button" class="btn o" id="amRegen" hidden>気に入らないので作り直す</button></div>' +
    '<p class="hint" id="amNote"></p>' +
    '<div class="fld"><label for="amSub">件名</label><input type="text" id="amSub"></div>' +
    '<div class="fld"><label for="amBody">本文（自由に直せます）</label><textarea id="amBody" rows="16"></textarea></div>' +
    '<div class="btns"><button type="button" class="small-btn" id="amChk">誤字・脱字・おかしな文章をチェック</button></div>' +
    '<div id="amIss"></div>' +
    '<p class="err" id="amErr" role="alert"></p>' +
    '<div class="btns"><button type="button" class="btn" id="amNext">送る内容を確認する</button><button type="button" class="btn o" id="amClose">送らずに閉じる</button></div>' +
    '</div>' +
    '<div id="amStep2" hidden>' +
    '<h2>この内容で送ります。最後の確認です</h2>' +
    '<p class="note">まだ送っていません。直す所があれば「戻って直す」を押してください。</p>' +
    '<dl class="kv"><dt>送り先</dt><dd id="amCTo"></dd><dt>件名</dt><dd id="amCSub"></dd></dl>' +
    '<pre id="amCBody" style="white-space:pre-wrap;word-break:break-word;background:#fff;border:1px solid #ccc;border-radius:8px;padding:14px;font:inherit;line-height:1.8;max-height:50vh;overflow:auto"></pre>' +
    '<p class="note" id="amCPw" hidden></p>' +
    '<div id="amCIss"></div>' +
    '<p class="err" id="amErr2" role="alert"></p>' +
    '<div class="btns"><button type="button" class="btn" id="amSend">この内容で送る</button><button type="button" class="btn o" id="amBack">戻って直す</button></div>' +
    '</div>';
  document.body.appendChild(dlg);
  var $a = function (i) { return document.getElementById(i); };
  function open_() { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
  function close_() { try { dlg.close(); } catch (e) { dlg.removeAttribute('open'); } }
  function step(n) { $a('amStep1').hidden = n !== 1; $a('amStep2').hidden = n !== 2; dlg.scrollTop = 0; }
  function online() { return /オンライン|zoom|画面越し/i.test(AM.meeting || ''); }
  function req(extra) {
    return Object.assign({ id: AM.id, sepPass: $a('amSep').checked, purpose: $a('amPur').value, hint: $a('amHint').value, meet_url: $a('amZoom').value, meeting: AM.meeting, meet_date: AM.meet_date }, extra || {});
  }
  function issHtml(r, apply) {
    var l = r.issues || [];
    var h = '<div class="note" style="margin-top:10px"><b>' + (l.length ? '直したほうがよい所が ' + l.length + ' 件あります' : '気になる所は見つかりませんでした') + '</b>' + (r.note ? '<br><small>' + esc(r.note) + '</small>' : '');
    if (l.length) h += '<ul class="ul">' + l.map(function (x, i) {
      return '<li><small>［' + esc(x.by || '') + '］</small> <b>' + esc(x.before) + '</b>' + (x.after ? ' → <b>' + esc(x.after) + '</b>' : '') + '<br><small>' + esc(x.reason) + '</small>' +
        (apply && x.after && x.before.charAt(0) !== '（' ? ' <button type="button" class="small-btn" data-amfix="' + i + '">このとおり直す</button>' : '') + '</li>';
    }).join('') + '</ul>';
    return h + '</div>';
  }
  function check(target, apply) {
    var box = $a(target); box.innerHTML = '<p class="hint">チェックしています…</p>';
    return api('kanri.applyMail.check', req({ subject: $a('amSub').value, body: $a('amBody').value })).then(function (r) { AM.iss = r.issues || []; box.innerHTML = issHtml(r, apply); return r; })
      .catch(function (e) { box.innerHTML = '<p class="err">' + esc(e.message) + '</p>'; return { issues: [] }; });
  }
  function gen(again) {
    var b = again ? $a('amRegen') : $a('amGen'); b.disabled = true; $a('amErr').textContent = ''; $a('amNote').textContent = 'AIが下書きを作っています…（10〜20秒ほど）'; $a('amIss').innerHTML = '';
    if (AM.edited && !confirm('本文を手で直しています。新しい下書きに置きかえますか？')) { b.disabled = false; $a('amNote').textContent = ''; return; }
    api('kanri.applyMail.draft', req(again ? { prev: $a('amBody').value } : {})).then(function (r) {
      $a('amSub').value = r.subject || ''; $a('amBody').value = r.body || ''; AM.edited = false;
      if (!$a('amTo').value && r.to) $a('amTo').value = r.to;
      $a('amNote').textContent = r.ai ? 'AIが作った下書きです。内容を確かめて直してください。' : (r.note || '');
      $a('amRegen').hidden = false;
    }).catch(function (e) { $a('amErr').textContent = e.message; $a('amNote').textContent = ''; }).then(function () { b.disabled = false; });
  }
  function login() { return /提携開始/.test($a('amPur').value); }
  function syncPur() { $a('amSepBox').hidden = !login(); $a('amZoomBox').hidden = login() || !online(); }
  window.openApplyMail = function (o, opt) {
    opt = opt || {};
    AM = { id: o.id, meeting: ($('wMeeting') || {}).value || o.meeting || '', meet_date: ($('wMeet') || {}).value || o.meet_date || '', edited: false, iss: [] };
    step(1); $a('amErr').textContent = ''; $a('amNote').textContent = ''; $a('amIss').innerHTML = ''; $a('amSub').value = ''; $a('amBody').value = ''; $a('amHint').value = ''; $a('amRegen').hidden = true;
    $a('amTo').value = o.email || '';
    var st = o.apply_status || '新規申込';
    var pur = ['面談日程の調整（候補日をお送りする）', '面談日時の確定のご連絡', '申し込みのお礼と今後の流れ', '書類のお願い（許可証・保険など）', 'その他（下の指示に書く）'];
    if (o.login_id && isAdm()) pur.push('提携開始のお知らせ（ログインID・パスワード）');
    $a('amPur').innerHTML = pur.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('');
    $a('amPur').value = AM.meet_date && ['面談日調整中', '連絡済み', '新規申込'].indexOf(st) >= 0 ? pur[1] : st === '面談済み・確認中' ? pur[3] : pur[0];
    $a('amZoom').value = ($('wMeetUrl') || {}).value || o.meet_url || '';
    if (opt.purpose && pur.indexOf(opt.purpose) >= 0) $a('amPur').value = opt.purpose;
    $a('amSep').checked = true; syncPur();
    $a('amZoomDef').innerHTML = isAdm() ? ' <button type="button" class="lnk" id="amZoomSave">この内容を「いつもの会議室」として保存</button>（次から自動で入ります）' : '';
    open_();
    gen(false);
  };
  $a('amPur').onchange = function () { syncPur(); };
  $a('amSep').onchange = function () { if (login()) { $a('amNote').textContent = 'パスワードの送り方を変えたので、下書きを作り直してください'; } };
  $a('amGen').onclick = function () { gen(false); };
  $a('amRegen').onclick = function () { gen(true); };
  $a('amBody').addEventListener('input', function () { if (AM) AM.edited = true; });
  $a('amClose').onclick = function () { if ((AM && AM.edited) && !confirm('直した本文は残りません。閉じますか？')) return; close_(); };
  $a('amChk').onclick = function () { check('amIss', true); };
  dlg.addEventListener('click', function (e) {
    var f = e.target.closest('[data-amfix]');
    if (f) { var x = AM.iss[+f.dataset.amfix]; if (!x) return; ['amSub', 'amBody'].forEach(function (k) { var el = $a(k); if (el.value.indexOf(x.before) >= 0) el.value = el.value.replace(x.before, x.after); }); AM.edited = true; f.closest('li').style.opacity = .45; f.remove(); return; }
    if (e.target.id === 'amZoomSave') { api('kanri.zoomDefault', { zoom: $a('amZoom').value }).then(function () { toast('いつもの会議室として保存しました'); }).catch(function (x) { $a('amErr').textContent = x.message; }); }
  });
  $a('amNext').onclick = function () {
    $a('amErr').textContent = '';
    var to = $a('amTo').value.trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) { $a('amErr').textContent = '送り先のメールアドレスをご確認ください'; return; }
    if (!$a('amSub').value.trim() || !$a('amBody').value.trim()) { $a('amErr').textContent = '件名と本文を入れてください'; return; }
    $a('amCTo').textContent = to; $a('amCSub').textContent = $a('amSub').value; $a('amCBody').textContent = $a('amBody').value; $a('amErr2').textContent = '';
    var pwNote = '';
    if (login()) pwNote = $a('amSep').checked ? '※このあと続けて、2通目「提携先ページのパスワードのお知らせ」（パスワードだけを書いたメール）も同じ送り先へ自動で送られます。' : ($a('amBody').value.indexOf('{{パスワード}}') >= 0 ? '※本文の {{パスワード}} の所に、送るときに本当のパスワードが自動で入ります。' : '');
    $a('amCPw').textContent = pwNote; $a('amCPw').hidden = !pwNote;
    step(2); check('amCIss', false).then(function (r) { if ((r.issues || []).length) $a('amErr2').textContent = 'チェックで見つかった所があります。直すときは「戻って直す」を押してください。このまま送ることもできます。'; });
  };
  $a('amBack').onclick = function () { step(1); };
  $a('amSend').onclick = function () {
    var b = this; b.disabled = true; $a('amErr2').textContent = '';
    api('kanri.applyMail.send', req({ to: $a('amCTo').textContent, subject: $a('amCSub').textContent, body: $a('amCBody').textContent, confirmed: true }))
      .then(function (r) { close_(); toast('メールを送りました（進み具合：' + (r.apply_status || '') + '）'); if (CUR && CUR.row && CUR.row.id === AM.id) openEd(CUR.t, AM.id); })
      .catch(function (e) { $a('amErr2').textContent = e.message; }).then(function () { b.disabled = false; });
  };
})();
