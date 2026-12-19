/* 管理画面：経理・成績のまとめ（相殺精算・会計ソフト用の書き出し・提携先の成績・月のまとめ） */
(function () {
  var $a = function (i) { return document.getElementById(i); };
  function yen(n) { return Math.round(Number(n) || 0).toLocaleString('ja-JP') + '円'; }
  var dlg = document.createElement('dialog'); dlg.id = 'acDlg'; dlg.className = 'rep'; dlg.setAttribute('aria-labelledby', 'acT');
  dlg.innerHTML = '<h2 id="acT"></h2><div id="acBody"></div><div class="btns"><button type="button" class="btn o" id="acClose">閉じる</button></div>';
  document.body.appendChild(dlg);
  function open(t, h) { $a('acT').textContent = t; $a('acBody').innerHTML = h; try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
  function ym(i) { var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  // 管理者だけ：今やることの下に道具を出す
  function bar() {
    if (!window.isAdm || !isAdm() || $a('acBar')) return;
    var t = $a('todoList'); if (!t) return;
    var d = document.createElement('div'); d.id = 'acBar'; d.className = 'btns'; d.style.margin = '10px 0 0';
    d.innerHTML = '<b style="align-self:center;margin-right:6px">経理・成績：</b><button type="button" class="small-btn" data-claims="1">取次手数料の請求</button><button type="button" class="small-btn" id="acOff">相殺で精算</button><button type="button" class="small-btn" id="acCsv">会計ソフト用の書き出し</button><button type="button" class="small-btn" id="acSc">提携先の成績</button><button type="button" class="small-btn" id="acMon">先月のまとめを送る</button>';
    t.parentNode.insertBefore(d, t.nextSibling);
  }
  setInterval(bar, 1500);
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b || (!b.id && !(b.dataset && b.dataset.offgo))) return;
    if (b.id === 'acClose') { try { dlg.close(); } catch (x) { dlg.removeAttribute('open'); } }
    if (b.id === 'acCsv') {
      open('会計ソフト用の書き出し', '<p class="note">紹介手数料（売上）と取次手数料（経費）を、仕訳の形（日付・借方・貸方・金額・摘要・税区分）で書き出します。freee・マネーフォワード・弥生の「仕訳の取り込み」で、項目を合わせて取り込めます。勘定科目は会社の決まりに合わせて直してください。</p>' +
        '<div class="fld"><label for="acYm">月</label><select id="acYm">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<option' + (i === 1 ? ' selected' : '') + '>' + ym(i) + '</option>'; }).join('') + '</select></div><p class="err" id="acErr"></p><button type="button" class="btn" id="acCsvGo">CSVをダウンロード</button>');
    }
    if (b.id === 'acCsvGo') {
      b.disabled = true; api('kanri.acct', { ym: $a('acYm').value }).then(function (r) {
        var blob = new Blob(['\ufeff' + r.csv], { type: 'text/csv' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '家じまい123_仕訳_' + $a('acYm').value + '.csv'; document.body.appendChild(a); a.click(); a.remove();
        toast(r.n + '件の仕訳を書き出しました');
      }).catch(function (x) { $a('acErr').textContent = x.message; }).then(function () { b.disabled = false; });
    }
    if (b.id === 'acSc') {
      open('提携先の成績（直近1年・管理者だけが見られます）', '<p class="hint">読み込み中…</p>');
      api('kanri.scores', {}).then(function (r) {
        var l = r.list || [];
        $a('acBody').innerHTML = '<p class="note">紹介の数・成約率・最初の報告までの早さから点数を付けています。点数の高い会社を優先して取り次ぐと、成約しやすくなります。この表は提携先には見えません。</p>' + (l.length ? '<div class="tbl"><table class="list"><thead><tr><th>順位</th><th>提携先</th><th>紹介してくれた</th><th>取り次いだ</th><th>成約／見送り／対応中</th><th>成約率</th><th>最初の報告まで</th><th>点数</th></tr></thead><tbody>' +
          l.map(function (o, i) { return '<tr><td>' + (i + 1) + '</td><td><button type="button" class="lnk" data-open="partner" data-id="' + esc(o.id) + '">' + esc(o.name) + '</button></td><td>' + o.intro + '件</td><td>' + o.ref + '件</td><td>' + o.won + '／' + o.lost + '／' + o.open + '</td><td>' + (o.rate === null ? '－' : o.rate + '％') + '</td><td>' + (o.speed === null ? '－' : o.speed + '日') + '</td><td><b>' + Math.round(o.score) + '</b></td></tr>'; }).join('') + '</tbody></table></div>' : '<p>まだ提携先がありません。</p>');
      }).catch(function (x) { $a('acBody').innerHTML = '<p class="err">' + esc(x.message) + '</p>'; });
    }
    if (b.id === 'acMon') {
      if (!confirm('先月のまとめを、今すぐ管理者のメールへ送ります。よろしいですか？（毎月1日には自動で届きます）')) return;
      b.disabled = true; api('kanri.monthly', {}).then(function (r) { open('先月のまとめ（メールで送りました）', '<pre style="white-space:pre-wrap;font:inherit;line-height:1.8">' + esc(r.body) + '</pre>'); }).catch(function (x) { toast(x.message); }).then(function () { b.disabled = false; });
    }
    if (b.id === 'acOff') {
      open('紹介手数料と取次手数料の相殺精算', '<p class="note">同じ提携先に「受け取る紹介手数料」と「払う取次手数料」の両方があるとき、差し引きして差額だけをやりとりします。</p><p class="hint">読み込み中…</p>');
      api('kanri.claims', {}).then(function (r) {
        var ids = {}; (r.list || []).forEach(function (c) { ids[c.partner_id] = c.partner_name; });
        var ks = Object.keys(ids);
        if (!ks.length) { $a('acBody').innerHTML = '<p class="ok-msg">支払い待ちの取次手数料がないため、相殺できるものはありません。</p>'; return; }
        return Promise.all(ks.map(function (k) { return api('kanri.offset', { partner_id: k }).then(function (o) { o.pid = k; o.name = ids[k]; return o; }); })).then(function (L) {
          L = L.filter(function (o) { return o.feeT > 0 && o.payT > 0; });
          $a('acBody').innerHTML = '<p class="note">同じ提携先に「受け取る紹介手数料」と「払う取次手数料」の両方があるとき、差し引きして差額だけをやりとりします。</p>' + (L.length ? '<div class="tbl"><table class="list"><thead><tr><th>提携先</th><th>受け取る（紹介手数料）</th><th>払う（取次手数料）</th><th>差し引き</th><th></th></tr></thead><tbody>' + L.map(function (o) {
            var t = o.net > 0 ? '家じまい123が ' + yen(o.net) + ' 払う' : o.net < 0 ? '提携先から ' + yen(-o.net) + ' 受け取る' : '0円';
            return '<tr><td>' + esc(o.name) + '</td><td>' + yen(o.feeT) + '</td><td>' + yen(o.payT) + '</td><td><b>' + esc(t) + '</b></td><td><button type="button" class="small-btn" data-offgo="' + esc(o.pid) + '" data-offt="' + esc(t) + '" data-offn="' + esc(o.name) + '">相殺で精算する</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="ok-msg">今、相殺できる提携先はありません。</p>');
        });
      }).catch(function (x) { $a('acBody').innerHTML = '<p class="err">' + esc(x.message) + '</p>'; });
    }
    if (b.dataset && b.dataset.offgo) {
      if (!confirm(b.dataset.offn + '：' + b.dataset.offt + '。\n差額のお振込み（またはご入金の確認）を済ませましたか？\n「OK」で、両方を精算済みにし、提携先へお知らせのメールを送ります。')) return;
      b.disabled = true; api('kanri.offset', { partner_id: b.dataset.offgo, run: true, confirmed: true }).then(function () { toast('相殺で精算しました'); b.closest('tr').remove(); if (window.dash) dash(true); }).catch(function (x) { toast(x.message); b.disabled = false; });
    }
  });
})();
