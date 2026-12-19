/* 管理画面：提携先からの取次手数料の請求（アラート → 振込 → 支払い済み。提携先ページにも連動） */
(function () {
  var dlg = document.createElement('dialog'); dlg.id = 'clDlg'; dlg.className = 'rep'; dlg.setAttribute('aria-labelledby', 'clT');
  dlg.innerHTML = '<h2 id="clT">取次手数料の請求（支払い待ち）</h2><p class="note">提携先が請求書を発行した分です。振込先へお振込みしたら「支払い済みにする」を押してください。提携先ページにも「入金済み」と出て、提携先へお知らせのメールが届きます。</p>' +
    '<label class="chk" style="display:block;margin:6px 0"><input type="checkbox" id="clAll"> 支払い済みのものも見る</label><div id="clBody"><p class="hint">読み込み中…</p></div><div class="btns"><button type="button" class="btn o" id="clClose">閉じる</button></div>';
  document.body.appendChild(dlg);
  var $c = function (i) { return document.getElementById(i); };
  function yen(n) { return (Number(n) || 0).toLocaleString('ja-JP') + '円'; }
  function load() {
    $c('clBody').innerHTML = '<p class="hint">読み込み中…</p>';
    api('kanri.claims', { all: $c('clAll').checked }).then(function (r) {
      var l = r.list || [];
      if (!l.length) { $c('clBody').innerHTML = '<p class="ok-msg">支払い待ちの請求はありません。</p>'; return; }
      var due = function (d) { var t = new Date(String(d).replace(/-/g, '/')); if (isNaN(t)) return ''; var e = new Date(t.getFullYear(), t.getMonth() + 2, 0); return e.getFullYear() + '-' + ('0' + (e.getMonth() + 1)).slice(-2) + '-' + ('0' + e.getDate()).slice(-2); };
      $c('clBody').innerHTML = '<div class="tbl"><table class="list"><thead><tr><th>請求日</th><th>提携先</th><th>請求書</th><th>金額（税込）</th><th>振込先</th><th>支払期日</th><th></th></tr></thead><tbody>' + l.map(function (c) {
        var b = c.bank || {}, d = due(c.date), late = c.status !== '支払い済み' && d && d < new Date().toISOString().slice(0, 10);
        return '<tr><td>' + esc(c.date) + '</td><td>' + esc(c.partner_name) + '</td><td>' + esc(c.id) + '<br><small>' + esc(c.n) + '件</small></td><td><b>' + esc(yen(c.total)) + '</b></td><td><small>' + (b.number ? esc(b.bank + ' ' + b.branch + ' ' + b.type + ' ' + b.number + ' ' + b.holder) : '<span class="err">未登録</span>') + '</small></td>' +
          '<td' + (late ? ' class="err"' : '') + '>' + esc(d) + (late ? '<br><b>期日を過ぎています</b>' : '') + '</td><td>' + (c.status === '支払い済み' ? '<span class="tag done">支払い済み</span><br><small>' + esc(String(c.paid_at).slice(0, 10)) + '</small>' : '<button type="button" class="small-btn" data-clpaid="' + esc(c.id) + '" data-clp="' + esc(c.partner_id) + '" data-clt="' + esc(c.total) + '">支払い済みにする</button>') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }).catch(function (e) { $c('clBody').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  }
  window.openClaims = function () { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } load(); };
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b) return;
    if (b.id === 'clClose') { try { dlg.close(); } catch (x) { dlg.removeAttribute('open'); } }
    if (b.dataset && b.dataset.clpaid) {
      if (!confirm('請求書 ' + b.dataset.clpaid + '（' + yen(b.dataset.clt) + '）を、振込が済んだものとして「支払い済み」にします。提携先へお知らせのメールが届きます。よろしいですか？')) return;
      b.disabled = true;
      api('kanri.claimPaid', { partner_id: b.dataset.clp, claim_id: b.dataset.clpaid, confirmed: true }).then(function () { toast('支払い済みにしました'); load(); if (window.dash) dash(true); }).catch(function (x) { toast(x.message); b.disabled = false; });
    }
    if (b.dataset && b.dataset.claims !== undefined) window.openClaims();
  });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'clAll') load(); });
})();
