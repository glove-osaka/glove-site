/* 管理画面：台帳の控え（バックアップ）のダウンロード。今やること（管理者）とホーム（許可された担当者）の一番上に出す */
(function () {
  function can() { return (window.isAdm && isAdm()) || (window.PERMS && PERMS.indexOf('backup') >= 0); }
  function box() {
    var d = document.createElement('section'); d.className = 'card bk-box'; d.style.borderLeft = '6px solid #1D4A3D';
    d.innerHTML = '<h2 style="margin-bottom:4px">台帳の控え（バックアップ）</h2><p class="hint" style="margin:0 0 8px">相談・取次ぎ・契約・お金の記録を、まるごと Excel の形でダウンロードします。毎日の終わりに1回押して、会社のパソコンや保存用のフォルダにしまってください。</p>' +
      '<p class="bk-last" style="margin:0 0 8px">最後に控えを取った日時：確認中…</p><div class="btns"><button type="button" class="btn bk-go">控えをダウンロードする</button></div>';
    return d;
  }
  function info() {
    api('kanri.backup', { info: true }).then(function (r) {
      var t = r.last ? r.last + (r.by ? '（' + r.by + '）' : '') : 'まだ取っていません';
      var old = !r.last || (Date.now() - new Date(String(r.last).replace(/-/g, '/')).getTime()) > 864e5 * 1.5;
      [].forEach.call(document.querySelectorAll('.bk-last'), function (p) { p.innerHTML = '最後に控えを取った日時：<b' + (old ? ' style="color:#b3261e"' : '') + '>' + esc(t) + '</b>' + (old ? '　<b style="color:#b3261e">今日の控えを取ってください</b>' : ''); });
    }).catch(function () { });
  }
  function place() {
    if (!can()) return;
    var ok = false;
    ['v-dash', 'v-home'].forEach(function (id) {
      var v = document.getElementById(id); if (!v || v.querySelector('.bk-box')) return;
      if (id === 'v-dash' && !(window.isAdm && isAdm())) return;
      if (id === 'v-home' && window.isAdm && isAdm()) return;
      v.insertBefore(box(), v.firstChild); ok = true;
    });
    if (ok) info();
  }
  setInterval(place, 1500);
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b || !b.classList || !b.classList.contains('bk-go')) return;
    b.disabled = true; var o = b.textContent; b.textContent = '作っています…（少し時間がかかります）';
    api('kanri.backup', {}).then(function (r) {
      var bin = atob(r.b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([u], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); a.download = r.name; document.body.appendChild(a); a.click(); a.remove();
      toast('控えをダウンロードしました（' + r.name + '）'); info();
    }).catch(function (x) { toast(x.message); }).then(function () { b.disabled = false; b.textContent = o; });
  });
})();
