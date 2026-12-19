/* 管理画面：LINE公式アカウントの自動の紐づけ（⑤）の設定の確認 2026-12-20 */
(function () {
  var $l = function (i) { return document.getElementById(i); };
  var dlg = document.createElement('dialog'); dlg.id = 'lnDlg'; dlg.className = 'rep'; dlg.setAttribute('aria-labelledby', 'lnT');
  dlg.innerHTML = '<h2 id="lnT">LINEの自動の紐づけ</h2><div id="lnBody"></div><div class="btns"><button type="button" class="btn o" id="lnClose">閉じる</button></div>';
  document.body.appendChild(dlg);
  setInterval(function () { var a = $l('acBar'); if (a && !$l('lnOpen')) a.insertAdjacentHTML('beforeend', '<button type="button" class="small-btn" id="lnOpen">LINEの自動の紐づけ</button>'); }, 1500);
  function draw(r) {
    $l('lnBody').innerHTML = '<p class="note">公式LINEにお客様からメッセージが届くと、自動で「お客様の相談」に受け付けます。メッセージに紹介コードがあれば、紹介元の提携先にも自動で紐づけます。最初のメッセージには、自動で「担当者からご連絡します」と返します。</p>' +
      '<table class="tbl"><tr><th>チャネルアクセストークン</th><td>' + (r.hasToken ? '設定済み' + (r.botName ? '（' + esc(r.botName) + '）' : '') : '<b>まだです</b>（MAさんが入れます）') + '</td></tr>' +
      '<tr><th>Webhook URL</th><td>' + (r.hookUrl ? '<span style="word-break:break-all">' + esc(r.hookUrl) + '</span><br><button type="button" class="small-btn" id="lnCopy">コピー</button>' : '<button type="button" class="small-btn" id="lnKey">Webhook URL を作る</button>') + '</td></tr></table>' +
      '<p class="hint">Webhook URL は合言葉が入った大事なURLです。LINE Developers の設定画面にだけ貼ってください。</p>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b || !b.id) return;
    if (b.id === 'lnOpen') { $l('lnBody').innerHTML = '<p class="hint">読み込み中…</p>'; try { dlg.showModal(); } catch (x) { dlg.setAttribute('open', ''); } api('kanri.lineInfo', {}).then(draw).catch(function (x) { $l('lnBody').innerHTML = '<p class="err">' + esc(x.message) + '</p>'; }); }
    if (b.id === 'lnKey') { b.disabled = true; api('kanri.lineInfo', { makeKey: true }).then(draw).catch(function (x) { toast(x.message); b.disabled = false; }); }
    if (b.id === 'lnCopy') { var t = $l('lnBody').querySelector('span').textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('コピーしました'); }).catch(function () { toast('コピーできませんでした'); }); }
    if (b.id === 'lnClose') { try { dlg.close(); } catch (x) { dlg.removeAttribute('open'); } }
  });
})();
