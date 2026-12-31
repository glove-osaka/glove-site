/* 家じまい123　代理店ページ（ログイン・成績・紹介リンク） 2026-12-26 */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var PAGE = document.body.getAttribute('data-kind') || '';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function yen(n) { return Math.round(Number(n) || 0).toLocaleString('ja-JP') + '円'; }
  function day(s) { var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[1] + '年' + (+m[2]) + '月' + (+m[3]) + '日' : esc(s); }
  function show(v) { $('login').hidden = v !== 'login'; $('dash').hidden = v !== 'dash'; if ($('about')) $('about').hidden = v === 'dash'; }
  function err(id, m) { var e = $(id); if (e) e.textContent = m || ''; }

  /* ---------- ログイン ---------- */
  $('lshow').addEventListener('change', function () { $('lpw').type = this.checked ? 'text' : 'password'; });
  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); var b = $('lbtn'); b.disabled = true; err('errL');
    if (window.KEIYAKU_DEMO) { err('errL', 'このページは、本番の場所（iejimai123.jp）で使えます'); b.disabled = false; return; }
    keiyakuApi('admin.login', { id: $('lid').value.trim(), pass: $('lpw').value }).then(function (r) {
      if (!r.me || r.me.r !== 'agent') {
        keiyakuSession(r.session); keiyakuApi('admin.logout').catch(function () { }).then(function () { keiyakuSession(''); });
        throw new Error('このページは代理店の方のログイン用です。提携先の方は「提携先ページ」から、管理者・担当者の方は管理画面からログインしてください');
      }
      keiyakuSession(r.session); $('lpw').value = ''; load();
    }).catch(function (x) { err('errL', x.message); }).then(function () { b.disabled = false; });
  });
  function logout() { keiyakuApi('admin.logout').catch(function () { }).then(function () { keiyakuSession(''); show('login'); err('errL', 'ログアウトしました'); }); }
  document.addEventListener('ij-relogin', function () { show('login'); err('errL', 'ログインの有効時間が切れました。もう一度ログインしてください'); });

  /* ---------- 成績 ---------- */
  function load() {
    $('dashBody').innerHTML = '<p class="hint">読み込み中…</p>'; show('dash');
    keiyakuApi('ag.home', {}).then(render).catch(function (x) { if (/ログイン|有効時間/.test(x.message)) { show('login'); err('errL', x.message); } else $('dashBody').innerHTML = '<p class="err">' + esc(x.message) + '</p>'; });
  }
  function render(r) {
    var a = r.agent, c = r.calc, isT = a.kind === '提携店紹介';
    var rateTxt = a.rate_type === '定額' ? (isT ? '紹介した会社が提携を始めたら、1社につき ' : 'ご紹介のお客様の相談が完了したら、1件につき ') + yen(a.rate) : (isT ? '紹介した会社が家じまい123に払った紹介料（税抜）の ' : 'ご紹介のお客様の案件で家じまい123に入った紹介料（税抜）の ') + esc(a.rate) + '％';
    var h = '';
    if (PAGE && PAGE !== a.kind) h += '<p class="note">このアカウントは「' + esc(a.kind) + '代理店」です。<a href="../' + (isT ? 'teikei' : 'kokyaku') + '/">' + esc(a.kind) + '代理店のページ</a>でも同じ内容を見られます。</p>';
    h += '<div class="who"><div><b>' + esc(a.name) + '</b> 様<br><small>' + esc(a.kind) + '代理店（代理店番号 ' + esc(a.id) + '）</small></div><button type="button" class="btn o small" id="logoutBtn">ログアウト</button></div>';
    h += '<p class="rate"><b>報酬の決め方：</b>' + rateTxt + (a.rate_note ? '<br><small>' + esc(a.rate_note) + '</small>' : '') + '</p>';
    h += '<div class="tiles">' +
      '<div class="tile"><span>ご紹介の数</span><b>' + c.count + '</b><small>' + (isT ? '社' : '件') + '（うち進行中・成立 ' + c.active + '）</small></div>' +
      '<div class="tile"><span>報酬の見込み</span><b>' + yen(c.estimate) + '</b><small>入金・完了の前の分</small></div>' +
      '<div class="tile"><span>確定した報酬</span><b>' + yen(c.fixed) + '</b><small>入金・完了した分</small></div>' +
      '<div class="tile"><span>お支払い済み</span><b>' + yen(c.paid) + '</b><small>これまでの合計</small></div>' +
      '<div class="tile hl"><span>まだお支払いしていない額</span><b>' + yen(c.unpaid) + '</b><small>確定した報酬 − お支払い済み</small></div></div>';
    h += '<h2>ご紹介の一覧</h2>';
    if (!c.items.length) h += '<p class="hint">まだご紹介はありません。下の「あなた専用の紹介リンク」から案内してください。</p>';
    else h += '<div class="tbl"><table><thead><tr><th>受付日</th><th>' + (isT ? '会社名' : 'お客様') + '</th><th>今の状況</th><th>報酬</th></tr></thead><tbody>' + c.items.map(function (it) {
      var lines = it.lines.length ? it.lines.map(function (l) { return '<div>' + esc(l.what) + (l.base !== '' ? '<small>（' + yen(l.base) + 'に対して）</small>' : '') + '：<b>' + yen(l.amount) + '</b> <span class="st ' + (l.fixed ? 'ok' : 'wait') + '">' + (l.fixed ? '確定' : '見込み') + '</span></div>'; }).join('') : '<small>まだありません</small>';
      return '<tr><td>' + day(it.created) + '</td><td>' + esc(it.name) + '</td><td><span class="st">' + esc(it.status) + '</span></td><td>' + lines + '</td></tr>';
    }).join('') + '</tbody></table></div>';
    if (!isT) h += '<p class="hint">お客様のお名前と相談の中身は、プライバシーを守るため表示していません。</p>';
    h += '<h2>お支払いの記録</h2>' + (c.pays.length ? '<div class="tbl"><table><thead><tr><th>対象の月</th><th>金額</th><th>お支払い日</th><th>メモ</th></tr></thead><tbody>' + c.pays.map(function (p) { return '<tr><td>' + esc(p.ym) + '</td><td>' + yen(p.amount) + '</td><td>' + day(p.paid_at) + '</td><td>' + esc(p.memo) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="hint">まだお支払いの記録はありません。</p>');
    h += '<h2>あなた専用の紹介リンク</h2><p class="hint">このリンクから' + (isT ? '登録・申し込みをした会社' : '相談したお客様') + 'が、自動であなたのご紹介として記録されます（リンクを開いてから90日以内なら、あとで' + (isT ? '申し込んでも' : '相談しても') + '記録されます）。</p>';
    h += a.links.map(function (l, i) {
      return '<div class="lk"><div class="lkt"><b>' + esc(l.label) + '</b><input type="text" readonly value="' + esc(l.url) + '" aria-label="' + esc(l.label) + 'のリンク"><div class="btns"><button type="button" class="btn small" data-copy="' + i + '">コピー</button><a class="btn small line" target="_blank" rel="noopener" href="https://line.me/R/share?text=' + encodeURIComponent((isT ? '家じまい123の提携先の登録はこちらから（無料）\n' : '家じまい123（家じまいの無料相談）はこちら\n') + l.url) + '">LINEで送る</a><button type="button" class="btn small o" data-qr="' + i + '">QRコード</button></div></div><div class="qr" id="qr' + i + '" hidden></div></div>';
    }).join('');
    if (!isT) { var agm = String((a.links[0] || {}).url || '').match(/[?&]ag=([0-9a-f]{8})/); h += '<h2>代わりに相談を申し込む</h2><p class="hint">ご本人かご家族の同意をいただいたうえで、あなたが代わりに状況を入力して家じまい123へつなぐこともできます。このボタンから申し込むと、あなたのご紹介として記録されます。</p><p><a class="btn small" href="../../shokai-moto/' + (agm ? '?ag=' + agm[1] : '') + '" target="_blank" rel="noopener">紹介のフォームを開く</a></p>'; }
    h += '<h2>報酬のお振込先</h2><p class="hint">銀行名・支店名・口座の種類・口座番号・名義を入れてください。</p><textarea id="bank" rows="3">' + esc(a.bank) + '</textarea><div class="btns"><button type="button" class="btn small" id="bankBtn">保存する</button><span id="bankMsg" class="hint" role="status"></span></div>';
    h += '<p style="margin-top:24px"><button type="button" class="btn o small" id="aboutBtn">代理店制度の説明を見る</button></p><p class="hint" style="margin-top:12px">内容についてのお問い合わせは、家じまい123（info@iejimai123.jp）までお知らせください。</p>';
    $('dashBody').innerHTML = h;
    $('logoutBtn').onclick = logout;
    if ($('aboutBtn')) $('aboutBtn').onclick = function () { $('about').hidden = !$('about').hidden; };
    $('dashBody').querySelectorAll('[data-copy]').forEach(function (b) { b.onclick = function () { var u = a.links[+b.dataset.copy].url; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = 'コピーしました'; setTimeout(function () { b.textContent = 'コピー'; }, 1800); }).catch(function () { var inp = b.closest('.lkt').querySelector('input'); inp.select(); document.execCommand('copy'); b.textContent = 'コピーしました'; }); }; });
    $('dashBody').querySelectorAll('[data-qr]').forEach(function (b) { b.onclick = function () { var q = $('qr' + b.dataset.qr); if (!q.innerHTML && window.iejQR) q.innerHTML = window.iejQR(a.links[+b.dataset.qr].url) + '<p class="hint">チラシや名刺に印刷するときは、この画面を長押しして保存するか、画面を写してお使いください。</p>'; q.hidden = !q.hidden; }; });
    $('bankBtn').onclick = function () { var bb = this; bb.disabled = true; $('bankMsg').textContent = ''; keiyakuApi('ag.bank', { bank: $('bank').value }).then(function () { $('bankMsg').textContent = '保存しました'; }).catch(function (x) { $('bankMsg').textContent = x.message; }).then(function () { bb.disabled = false; }); };
  }
  if (window.keiyakuHasSession && keiyakuHasSession() && !window.KEIYAKU_DEMO) {
    keiyakuApi('admin.me', {}).then(function (r) { if (r.me && r.me.r === 'agent') load(); else show('login'); }).catch(function () { show('login'); });
  } else show('login');
})();
