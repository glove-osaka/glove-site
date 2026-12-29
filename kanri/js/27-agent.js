/* 管理画面：代理店（提携店紹介・顧客紹介）の登録・ID発行・成績・支払い 2026-12-26 */
(function () {
  var $g = function (i) { return document.getElementById(i); };
  function yen(n) { return Math.round(Number(n) || 0).toLocaleString('ja-JP') + '円'; }
  function rateTxt(a) { return a.rate_type === '定額' ? yen(a.rate) + '（定額）' : (a.rate || '—') + '％'; }
  // タブとビューを足す
  var tabs = $g('tabs'); if (!tabs) return;
  var tb = document.createElement('button'); tb.type = 'button'; tb.dataset.v = 'agent'; tb.className = 'adm-only'; tb.textContent = '代理店';
  var ref = tabs.querySelector('[data-v="staff"]'); tabs.insertBefore(tb, ref || null);
  var v = document.createElement('div'); v.className = 'view'; v.id = 'v-agent'; v.hidden = true;
  v.innerHTML = '<details class="howto"><summary>この画面の使い方（代理店）</summary><ol>' +
    '<li>「＋ 代理店を登録する」で、種類（提携店紹介／顧客紹介）・名前・報酬の決め方（率か定額）を入れます。</li>' +
    '<li>行を押して、「ログインIDとパスワードを発行」します。発行したIDとパスワードと、代理店ページのアドレスを代理店へ知らせます。</li>' +
    '<li>代理店契約書は「電子契約」から送ります（ひな形「提携店紹介代理店契約書」「顧客紹介代理店契約書」）。</li>' +
    '<li>代理店の紹介リンクから来た提携先の申し込み・お客様の相談は、自動でその代理店の紹介になります。リンクを使わなかったときは、行の画面の「紹介先を手で付ける」で付けます。</li>' +
    '<li>報酬は、紹介料の請求が「入金済み」になると確定します（定額のときは、提携開始・相談の完了で確定）。お支払いしたら「支払いを記録」に入れます。</li></ol></details>' +
    '<div class="bar"><button class="btn" type="button" id="agNew">＋ 代理店を登録する</button> <a class="small-btn" href="../dairiten/" target="_blank" rel="noopener">代理店ページを開く</a></div>' +
    '<section class="card"><div class="tbl"><table class="list"><thead><tr><th>名前</th><th>種類</th><th>報酬の決め方</th><th>紹介</th><th>見込み</th><th>確定</th><th>未払い</th><th>ログイン</th></tr></thead><tbody id="agRows"><tr><td colspan="8">読み込み中…</td></tr></tbody></table></div></section><p class="err" id="agErr" role="alert"></p>';
  var main = document.querySelector('main'); main.appendChild(v);
  var dlg = document.createElement('dialog'); dlg.className = 'rep'; dlg.id = 'agDlg'; dlg.setAttribute('aria-labelledby', 'agT');
  dlg.innerHTML = '<h2 id="agT"></h2><div id="agBody"></div><p class="err" id="agDErr" role="alert"></p><div class="btns"><button type="button" class="btn o" id="agClose">閉じる</button></div>';
  document.body.appendChild(dlg);
  function open(t, h) { $g('agT').textContent = t; $g('agBody').innerHTML = h; $g('agDErr').textContent = ''; try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
  function close() { try { dlg.close(); } catch (e) { dlg.removeAttribute('open'); } }
  $g('agClose').onclick = close;
  function derr(x) { $g('agDErr').textContent = x && x.message || String(x || ''); }
  var LIST = [];
  function load() {
    $g('agErr').textContent = '';
    api('kanri.agents').then(function (r) {
      LIST = r.list || [];
      $g('agRows').innerHTML = LIST.length ? LIST.map(function (a) {
        return '<tr class="click" tabindex="0" data-ag="' + esc(a.id) + '"><td><b>' + esc(a.name) + '</b>' + (a.active === '停止' ? ' <span class="tag">停止中</span>' : '') + '<br><small>' + esc(a.id) + '</small></td><td>' + esc(a.kind) + '</td><td>' + esc(rateTxt(a)) + '</td><td>' + a.count + '</td><td>' + yen(a.estimate) + '</td><td>' + yen(a.fixed) + '</td><td><b>' + yen(a.unpaid) + '</b></td><td>' + (a.has_pass ? esc(a.login_id) : '<b style="color:#B3261E">未発行</b>') + '</td></tr>';
      }).join('') : '<tr><td colspan="8">まだ代理店はありません。「＋ 代理店を登録する」から登録してください。</td></tr>';
    }).catch(function (x) { $g('agErr').textContent = x.message; });
  }
  function form(a) {
    a = a || { kind: '顧客紹介', rate_type: '率', active: '有効' };
    var f = function (k, l, t, ph) { return '<div class="fld"><label for="agf_' + k + '">' + l + '</label>' + (t === 'ta' ? '<textarea id="agf_' + k + '" rows="3">' + esc(a[k] || '') + '</textarea>' : '<input type="text" id="agf_' + k + '" value="' + esc(a[k] || '') + '" placeholder="' + esc(ph || '') + '">') + '</div>'; };
    var sel = function (k, l, opts) { return '<div class="fld"><label for="agf_' + k + '">' + l + '</label><select id="agf_' + k + '">' + opts.map(function (o) { return '<option' + (String(a[k]) === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></div>'; };
    open(a.id ? '代理店の内容を直す' : '代理店を登録する', sel('kind', '種類', ['提携店紹介', '顧客紹介']) + f('name', '名前（会社名・屋号・お名前）') + f('person', 'ご担当者') + f('phone', '電話') + f('email', 'メール') + f('address', '住所') +
      sel('rate_type', '報酬の決め方', ['率', '定額']) + f('rate', '率（％）または金額（円）', '', '例：10（率のとき）／10000（定額のとき）') + f('rate_note', '報酬についてのメモ（代理店にも見えます）', '', '例：提携開始から1年間') + f('bank', '報酬の振込先', 'ta') + f('memo', '社内メモ（代理店には見えません）', 'ta') + (a.id ? sel('active', '状態', ['有効', '停止']) : '') +
      '<div class="btns"><button type="button" class="btn" id="agSave">保存する</button></div>');
    $g('agSave').onclick = function () {
      var b = this, row = { id: a.id || '' }; ['kind', 'name', 'person', 'phone', 'email', 'address', 'rate_type', 'rate', 'rate_note', 'bank', 'memo', 'active'].forEach(function (k) { var e = $g('agf_' + k); if (e) row[k] = e.value; });
      b.disabled = true; api('kanri.agentSave', { row: row }).then(function (r) { load(); view(r.id); }).catch(derr).then(function () { b.disabled = false; });
    };
  }
  function genPass() { var c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ', d = '23456789', s = ''; for (var i = 0; i < 8; i++) s += c[Math.floor(Math.random() * c.length)]; return s + d[Math.floor(Math.random() * d.length)] + d[Math.floor(Math.random() * d.length)]; }
  function view(id) {
    api('kanri.agentView', { id: id }).then(function (r) {
      var a = r.agent, c = r.calc, isT = a.kind === '提携店紹介', page = 'https://iejimai123.jp/dairiten/' + (isT ? 'teikei/' : 'kokyaku/');
      var h = '<p><b>' + esc(a.kind) + '代理店</b>　報酬：' + esc(rateTxt(a)) + (a.rate_note ? '（' + esc(a.rate_note) + '）' : '') + '　状態：' + esc(a.active) + '　<button type="button" class="small-btn" id="agEdit">内容を直す</button></p>' +
        '<p class="hint">' + esc(a.person) + ' ' + esc(a.phone) + ' ' + esc(a.email) + '<br>' + esc(a.address) + '</p>' +
        '<div class="tiles"><div class="tile"><b>' + c.count + '</b>紹介</div><div class="tile"><b>' + yen(c.estimate) + '</b>見込み</div><div class="tile"><b>' + yen(c.fixed) + '</b>確定</div><div class="tile"><b>' + yen(c.paid) + '</b>支払い済み</div><div class="tile"><b>' + yen(c.unpaid) + '</b>未払い</div></div>' +
        '<h3>ログイン</h3><p>代理店ページ：<a href="' + page + '" target="_blank" rel="noopener">' + page + '</a><br>ログインID：' + (a.has_pass ? '<b>' + esc(a.login_id) + '</b> <button type="button" class="small-btn" id="agPv">パスワードを見る</button> <span id="agPvOut"></span>' : '<b style="color:#B3261E">まだ発行していません</b>') + (a.last_login ? '<br><small>最後のログイン：' + esc(a.last_login) + '</small>' : '') + '</p>' +
        '<details' + (a.has_pass ? '' : ' open') + '><summary>ログインIDとパスワードを' + (a.has_pass ? '作り直す' : '発行する') + '</summary><div class="fld"><label for="agLid">ログインID（半角英数字3〜30文字）</label><input type="text" id="agLid" value="' + esc(a.login_id || ('ag' + String(a.id).replace(/\D/g, '').slice(-6))) + '"></div><div class="fld"><label for="agPw">パスワード（英字と数字をまぜて8文字以上）</label><input type="text" id="agPw" value="' + genPass() + '"></div><div class="btns"><button type="button" class="btn" id="agPass">この内容で発行する</button></div><p class="hint">発行したら、ID・パスワード・代理店ページのアドレスを代理店へ知らせてください。</p></details>' +
        '<h3>紹介リンク</h3>' + a.links.map(function (l) { return '<p><small>' + esc(l.label) + '</small><br><code>' + esc(l.url) + '</code></p>'; }).join('') +
        '<h3>紹介の一覧</h3>' + (c.items.length ? '<div class="tbl"><table class="list"><thead><tr><th>受付</th><th>' + (isT ? '提携先' : 'お客様') + '</th><th>状況</th><th>報酬</th><th></th></tr></thead><tbody>' + c.items.map(function (it) {
          return '<tr><td>' + day(it.created) + '</td><td>' + esc(it.name) + '<br><small>' + esc(it.id) + '</small></td><td>' + esc(it.status) + '</td><td>' + (it.lines.map(function (l) { return esc(l.what) + '：' + yen(l.amount) + '（' + (l.fixed ? '確定' : '見込み') + '）'; }).join('<br>') || '—') + '</td><td><button type="button" class="small-btn" data-unlink="' + esc(it.id) + '">外す</button></td></tr>';
        }).join('') + '</tbody></table></div>' : '<p class="hint">まだありません。</p>') +
        '<details><summary>紹介先を手で付ける（リンクを使わずに紹介されたとき）</summary><div class="fld"><label for="agTg">' + (isT ? '提携先の番号（P-…）' : 'お客様の相談の番号（C-…）') + '</label><input type="text" id="agTg" placeholder="' + (isT ? 'P-261226-1234' : 'C-261226-1234') + '"></div><div class="btns"><button type="button" class="btn" id="agLink">この代理店の紹介にする</button></div></details>' +
        '<h3>支払いの記録</h3>' + (c.pays.length ? '<div class="tbl"><table class="list"><thead><tr><th>対象の月</th><th>金額</th><th>支払日</th><th>メモ</th><th></th></tr></thead><tbody>' + c.pays.map(function (p) { return '<tr><td>' + esc(p.ym) + '</td><td>' + yen(p.amount) + '</td><td>' + day(p.paid_at) + '</td><td>' + esc(p.memo) + '</td><td><button type="button" class="small-btn" data-paycancel="' + esc(p.id) + '">取り消す</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="hint">まだありません。</p>') +
        '<details><summary>支払いを記録する</summary><div class="fld"><label for="agYm">対象の月</label><input type="text" id="agYm" value="' + new Date().toISOString().slice(0, 7) + '"></div><div class="fld"><label for="agAmt">支払った金額（円）</label><input type="text" id="agAmt" value="' + (c.unpaid || '') + '"></div><div class="fld"><label for="agMemo">メモ</label><input type="text" id="agMemo"></div><div class="btns"><button type="button" class="btn" id="agPay">記録する</button></div></details>' +
        '<h3>振込先</h3><p>' + (a.bank ? esc(a.bank).replace(/\n/g, '<br>') : '<span class="hint">未登録（代理店ページからも入れられます）</span>') + '</p>' +
        '<h3>代理店契約書</h3><p>「電子契約」のタブから、ひな形「' + (isT ? '提携店紹介代理店契約書' : '顧客紹介代理店契約書') + '」を選んで送ってください。 <button type="button" class="small-btn" id="agK">電子契約を開く</button></p>' +
        (a.memo ? '<h3>社内メモ</h3><p>' + esc(a.memo).replace(/\n/g, '<br>') + '</p>' : '') +
        '<h3>代理店の削除</h3><p class="hint">一時的に止めるだけなら「内容を直す」で状態を「停止」にしてください（記録は残り、ログインだけできなくなります）。削除すると代理店の登録は元に戻せません。紹介の記録と支払いの記録は消えずに残ります。</p><div class="btns"><button type="button" class="btn o" id="agDel" style="color:#B3261E;border-color:#B3261E">この代理店を削除する</button></div>';
      open(a.name, h);
      $g('agEdit').onclick = function () { form(a); };
      if ($g('agPv')) $g('agPv').onclick = function () { api('kanri.passview', { kind: 'agent', id: a.id }).then(function (x) { $g('agPvOut').textContent = 'パスワード：' + (x.pass || '（控えなし）'); }).catch(derr); };
      $g('agPass').onclick = function () { var b = this; b.disabled = true; var lid = $g('agLid').value.trim(), pw = $g('agPw').value; api('kanri.agentPass', { id: a.id, login_id: lid, pass: pw }).then(function () { load(); view(a.id); setTimeout(function () { alertBox('発行しました。代理店へ次の内容を知らせてください。\n\n代理店ページ：' + page + '\nログインID：' + lid + '\nパスワード：' + pw); }, 300); }).catch(derr).then(function () { b.disabled = false; }); };
      $g('agLink').onclick = function () { var b = this; b.disabled = true; api('kanri.agentLink', { id: a.id, target: $g('agTg').value }).then(function () { load(); view(a.id); }).catch(derr).then(function () { b.disabled = false; }); };
      $g('agBody').querySelectorAll('[data-unlink]').forEach(function (b) { b.onclick = function () { if (!confirm('この紹介を、代理店の紹介から外しますか？')) return; api('kanri.agentLink', { id: a.id, target: b.dataset.unlink, remove: true }).then(function () { load(); view(a.id); }).catch(derr); }; });
      $g('agPay').onclick = function () { var b = this; b.disabled = true; api('kanri.agentPay', { id: a.id, ym: $g('agYm').value, amount: $g('agAmt').value, memo: $g('agMemo').value }).then(function () { load(); view(a.id); }).catch(derr).then(function () { b.disabled = false; }); };
      $g('agBody').querySelectorAll('[data-paycancel]').forEach(function (b) { b.onclick = function () { if (!confirm('この支払いの記録を取り消しますか？')) return; api('kanri.agentPay', { id: a.id, cancel: b.dataset.paycancel }).then(function () { load(); view(a.id); }).catch(derr); }; });
      $g('agK').onclick = function () { close(); go('keiyaku'); };
      $g('agDel').onclick = function () {
        var b = this, warn = (c.count ? '\n\nこの代理店には紹介が ' + c.count + ' 件あります。' : '') + (c.unpaid ? '\n未払いの報酬が ' + yen(c.unpaid) + ' 残っています。' : '');
        if (!confirm('代理店「' + a.name + '」を削除しますか？' + warn + '\n\n削除すると元に戻せません。')) return;
        if ((c.count || c.unpaid) && !confirm('本当に削除してよろしいですか？（もう一度確認しています）')) return;
        b.disabled = true;
        api('kanri.remove', { table: 'agent', id: a.id }).then(function () { close(); load(); if (window.toast) toast('代理店を削除しました'); }).catch(function (x) { derr(x); b.disabled = false; });
      };
    }).catch(function (x) { $g('agErr').textContent = x.message; });
  }
  function alertBox(t) { var p = document.createElement('p'); p.className = 'note'; p.style.whiteSpace = 'pre-wrap'; p.textContent = t; $g('agBody').insertBefore(p, $g('agBody').firstChild); }
  $g('agNew').onclick = function () { form(null); };
  $g('agRows').addEventListener('click', function (e) { var r = e.target.closest('[data-ag]'); if (r) view(r.dataset.ag); });
  $g('agRows').addEventListener('keydown', function (e) { if (e.key === 'Enter') { var r = e.target.closest('[data-ag]'); if (r) view(r.dataset.ag); } });
  var _go = window.go; window.go = function (vv) { _go(vv); if (vv === 'agent') load(); };
})();
