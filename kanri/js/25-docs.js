/* 管理画面：提携先の資料室（⑦）の資料を登録する 2026-12-20 */
(function () {
  var $d = function (i) { return document.getElementById(i); };
  var dlg = document.createElement('dialog'); dlg.id = 'dcDlg'; dlg.className = 'rep'; dlg.setAttribute('aria-labelledby', 'dcT');
  dlg.innerHTML = '<h2 id="dcT">提携先の資料室</h2><div id="dcBody"></div><div class="btns"><button type="button" class="btn" id="dcSave">保存する</button><button type="button" class="btn o" id="dcClose">閉じる</button></div>';
  document.body.appendChild(dlg);
  function row(x) {
    x = x || {};
    return '<div class="dc-row" style="border:1px solid #e3dccd;border-radius:10px;padding:8px 10px;margin:6px 0"><div class="grid">' +
      '<div class="fld"><label>資料の名前</label><input type="text" class="dc-t" maxlength="80" value="' + esc(x.t || '') + '" placeholder="例：家じまい123のご案内チラシ"></div>' +
      '<div class="fld"><label>分類（空なら「そのほかの資料」）</label><input type="text" class="dc-c" maxlength="30" value="' + esc(x.cat || '') + '" placeholder="例：チラシ・パンフレット"></div></div>' +
      '<div class="fld"><label>URL（https:// で始まるもの）</label><input type="url" class="dc-u" maxlength="500" value="' + esc(x.url || '') + '" placeholder="例：Googleドライブの共有URL"></div>' +
      '<div class="fld"><label>説明</label><input type="text" class="dc-n" maxlength="200" value="' + esc(x.note || '') + '"></div>' +
      '<button type="button" class="small-btn" data-dcdel="1">この資料を消す</button></div>';
  }
  function bar() {
    var a = $d('acBar'); if (!a || $d('dcOpen')) return;
    a.insertAdjacentHTML('beforeend', '<button type="button" class="small-btn" id="dcOpen">提携先の資料室</button>');
  }
  setInterval(bar, 1500);
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b) return;
    if (b.id === 'dcOpen') {
      $d('dcBody').innerHTML = '<p class="hint">読み込み中…</p>'; try { dlg.showModal(); } catch (x) { dlg.setAttribute('open', ''); }
      api('kanri.docs', {}).then(function (r) {
        $d('dcBody').innerHTML = '<p class="note">提携先ページの「資料室」に出す資料です。紹介カード・トーク例・お客様向けのチェックリスト（PDF）は、最初から出ています。<br>Googleドライブなどに置いた資料は、<b>「リンクを知っている全員が閲覧可」</b>にしてからURLを入れてください。お客様の個人情報が入った資料は入れないでください。</p>' +
          '<div id="dcRows">' + ((r.list || []).map(row).join('') || row()) + '</div><button type="button" class="small-btn" id="dcAdd">＋ 資料を足す</button><p class="err" id="dcErr"></p>';
      }).catch(function (x) { $d('dcBody').innerHTML = '<p class="err">' + esc(x.message) + '</p>'; });
    }
    if (b.id === 'dcAdd') $d('dcRows').insertAdjacentHTML('beforeend', row());
    if (b.dataset && b.dataset.dcdel) b.closest('.dc-row').remove();
    if (b.id === 'dcClose') { try { dlg.close(); } catch (x) { dlg.removeAttribute('open'); } }
    if (b.id === 'dcSave') {
      var list = [].map.call(document.querySelectorAll('#dcRows .dc-row'), function (r) { return { t: r.querySelector('.dc-t').value.trim(), cat: r.querySelector('.dc-c').value.trim(), url: r.querySelector('.dc-u').value.trim(), note: r.querySelector('.dc-n').value.trim() }; }).filter(function (x) { return x.t || x.url; });
      var bad = list.filter(function (x) { return !x.t || !/^https:\/\/\S+$/.test(x.url); });
      if (bad.length) { $d('dcErr').textContent = '名前と、https:// で始まるURLを両方入れてください（' + esc(bad[0].t || bad[0].url) + '）'; return; }
      b.disabled = true;
      api('kanri.docs', { set: true, list: list }).then(function (r) { toast('資料室を保存しました（' + r.list.length + '件）'); try { dlg.close(); } catch (x) { dlg.removeAttribute('open'); } }).catch(function (x) { $d('dcErr').textContent = x.message; }).then(function () { b.disabled = false; });
    }
  });
})();
