/* 提携先ページ：資料室（⑦） 2026-12-20 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var PDF = [
    ['jikka-jimai-checklist.pdf', '実家じまいチェックリスト', 'やることを上から順に並べた一覧です。ご家族で担当と期限を書き込めます。'],
    ['kazoku-kaigi-sheet.pdf', '家族会議シート（実家じまい）', 'もめないために、最初に家族で決めておきたいことをまとめたシートです。'],
    ['akiya-kanri-checklist.pdf', '空き家管理チェックリスト', '月に1回ほどの見回りで確かめることを、日付を書いて使える表です。'],
    ['gyosha-erabi-checklist.pdf', '片付け業者選びのチェックリスト', '高額請求などのトラブルを防ぐため、頼む前と作業の当日に確かめることの一覧です。']
  ];
  function item(t, note, href, btn) {
    return '<li style="padding:12px 0;border-top:1px solid #eee"><b>' + esc(t) + '</b><br><span class="hint">' + esc(note || '') + '</span><br>' + btn.replace('{H}', esc(href)) + '</li>';
  }
  window.docsView = function () {
    var v = document.getElementById('v-docs');
    var h = '<section class="card"><h2>資料室</h2><p class="hint">お客様への案内に使える資料をまとめています。印刷して渡したり、URLを送ったりして使ってください。</p>' +
      '<h3 style="margin-top:14px">ご紹介の道具</h3><ul style="list-style:none;padding:0">' +
      '<li style="padding:12px 0"><b>紹介カード・スマホで見せる紹介QR</b><br><span class="hint">御社の名前とQRが入った紹介カードを印刷できます。</span><br><button type="button" class="btn o" data-docgo="intro">「お客様を紹介する」を開く</button></li>' +
      '<li style="padding:12px 0;border-top:1px solid #eee"><b>案内のトーク例・事例集・お客様へ送る文面</b><br><span class="hint">お客様に家じまい123を案内するときの話し方の例です。</span><br><button type="button" class="btn o" data-docgo="intro">「お客様を紹介する」を開く</button></li></ul>' +
      '<h3 style="margin-top:14px">お客様に渡せる資料（PDF・無料）</h3><ul style="list-style:none;padding:0">' +
      PDF.map(function (p, i) { return item(p[1], p[2], '../dl/' + p[0], '<a class="btn o" href="{H}" target="_blank" rel="noopener">開く・印刷する</a>').replace(i ? '' : 'border-top:1px solid #eee', ''); }).join('') + '</ul>' +
      '<div id="docsMore"><p class="hint">読み込み中…</p></div></section>';
    v.innerHTML = h;
    window.keiyakuApi('pt.docs', {}).then(function (r) {
      var l = r.list || [], g = {};
      l.forEach(function (x) { var c = x.cat || 'そのほかの資料'; (g[c] = g[c] || []).push(x); });
      document.getElementById('docsMore').innerHTML = Object.keys(g).map(function (c) {
        return '<h3 style="margin-top:14px">' + esc(c) + '</h3><ul style="list-style:none;padding:0">' + g[c].map(function (x) { return item(x.t, x.note, x.url, '<a class="btn o" href="{H}" target="_blank" rel="noopener noreferrer">開く</a>'); }).join('') + '</ul>';
      }).join('') || '';
    }).catch(function (e) { document.getElementById('docsMore').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  };
  document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-docgo]') : null; if (b) { var t = document.querySelector('#tabs button[data-v="' + b.dataset.docgo + '"]'); if (t) t.click(); } });
})();
