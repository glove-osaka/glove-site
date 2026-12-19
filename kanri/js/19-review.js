/* 管理画面：完了した案件のお客様へ、Googleのクチコミをお願いする（下書き → 確認 → 送る）。自動では送らない */
(function () {
  var RV = null;
  var dlg = document.createElement('dialog');
  dlg.id = 'rvDlg'; dlg.className = 'rep'; dlg.setAttribute('aria-labelledby', 'rvT');
  dlg.innerHTML =
    '<div id="rvStep1"><h2 id="rvT">クチコミのお願いを送る</h2>' +
    '<p class="note">下書きを確かめて、必要なら直してください。送る前に、もう一度確認の画面が出ます。<br><small>割引・特典・「高い評価を」などの言葉は入れられません（Googleの決まりで禁止されています）。</small></p>' +
    '<div class="fld"><label for="rvTo">送り先（メールアドレス）</label><input type="email" id="rvTo"></div>' +
    '<div class="fld"><label for="rvSub">件名</label><input type="text" id="rvSub"></div>' +
    '<div class="fld"><label for="rvBody">本文（自由に直せます）</label><textarea id="rvBody" rows="18"></textarea></div>' +
    '<p class="err" id="rvErr" role="alert"></p>' +
    '<div class="btns"><button type="button" class="btn" id="rvNext">送る内容を確認する</button><button type="button" class="btn o" id="rvCopy">文面をコピーする（LINEで送るとき）</button><button type="button" class="btn o" id="rvClose">送らずに閉じる</button></div></div>' +
    '<div id="rvStep2" hidden><h2>この内容で送ります。最後の確認です</h2><p class="note">まだ送っていません。</p>' +
    '<dl class="kv"><dt>送り先</dt><dd id="rvCTo"></dd><dt>件名</dt><dd id="rvCSub"></dd></dl>' +
    '<pre id="rvCBody" style="white-space:pre-wrap;word-break:break-word;background:#fff;border:1px solid #ccc;border-radius:8px;padding:14px;font:inherit;line-height:1.8;max-height:50vh;overflow:auto"></pre>' +
    '<p class="err" id="rvErr2" role="alert"></p>' +
    '<div class="btns"><button type="button" class="btn" id="rvSend">この内容で送る</button><button type="button" class="btn o" id="rvBack">戻って直す</button></div></div>';
  document.body.appendChild(dlg);
  var $r = function (i) { return document.getElementById(i); };
  var NG = /割引|値引|特典|プレゼント|謝礼|お礼の品|クーポン|ポイント|キャッシュバック|星5|星５|★5|★５|5つ星|５つ星|高評価|満点/;
  function step(n) { $r('rvStep1').hidden = n !== 1; $r('rvStep2').hidden = n !== 2; dlg.scrollTop = 0; }
  function check() {
    var to = $r('rvTo').value.trim(), s = $r('rvSub').value, b = $r('rvBody').value, m = (s + '\n' + b).match(NG);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) return '送り先のメールアドレスをご確認ください';
    if (!RV.url) return 'クチコミ投稿用のURLが、まだ設定されていません';
    if (b.indexOf(RV.url) < 0) return '本文にクチコミ投稿用のURLが入っていません';
    if (m) return '「' + m[0] + '」は使えません（特典や高い評価をお願いする言葉は禁止されています）';
    return '';
  }
  window.reviewInit = function (o) {
    var box = $r('rvBox'); if (!box) return;
    box.innerHTML = '<p class="hint">読み込み中…</p>';
    api('kanri.review', { case_id: o.id }).then(function (r) {
      RV = r; RV.case_id = o.id;
      var h = '';
      h += '<p>' + (r.sent ? '<span class="tag done">お願い済み</span> ' + esc(r.sent) : '<span class="tag">まだお願いしていません</span>') + '</p>';
      if (!r.url) h += '<p class="err">クチコミ投稿用のURLが、まだ設定されていません。下で設定すると送れるようになります。</p>';
      h += '<div class="btns">' + (r.url ? '<button type="button" class="btn" id="rvOpen">' + (r.sent ? 'もう一度お願いを作る' : 'クチコミのお願いを作る（確認してから送ります）') + '</button>' : '') +
        (r.url && !r.sent ? ' <button type="button" class="small-btn" id="rvMark">LINE・手渡しでお願いした（印だけ付ける）</button>' : '') + '</div>' +
        '<details style="margin-top:10px"' + (r.url ? '' : ' open') + '><summary>クチコミ投稿用のURL（すべての案件で共通）</summary>' +
        '<div class="fld"><label for="rvUrl">Googleビジネスプロフィールの「クチコミを書いてもらうためのURL」</label><input type="url" id="rvUrl" value="' + esc(r.url || '') + '" placeholder="例：https://g.page/r/……/review"></div>' +
        '<p class="err" id="rvUErr" role="alert"></p><button type="button" class="small-btn" id="rvUSave">URLを保存</button></details>' +
        '<p class="hint">お願いは、実際にご相談いただいたお客様にだけ送れます。満足していそうな方だけを選んで送ること（よい評価だけを集めること）は、Googleの決まりで禁止されています。ご相談が終わった方には、同じように声をかけてください。</p>';
      box.innerHTML = h;
    }).catch(function (e) { box.innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  };
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b || !b.id || b.id.indexOf('rv') !== 0) return;
    if (b.id === 'rvOpen') {
      if (RV.sent && !confirm('この方には ' + RV.sent + ' にお願いを送っています。もう一度送りますか？')) return;
      $r('rvTo').value = RV.to || ''; $r('rvSub').value = RV.subject || ''; $r('rvBody').value = RV.body || ''; $r('rvErr').textContent = '';
      step(1); try { dlg.showModal(); } catch (x) { dlg.setAttribute('open', ''); }
      if (!RV.to) $r('rvErr').textContent = 'この案件にはメールアドレスがありません。LINEで送るときは「文面をコピーする」を使ってください。';
    }
    if (b.id === 'rvClose') { try { dlg.close(); } catch (x) { dlg.removeAttribute('open'); } }
    if (b.id === 'rvCopy') {
      var t = $r('rvBody'); t.select();
      var ok = function () { toast('文面をコピーしました。LINEで送ったら「LINE・手渡しでお願いした」を押してください'); };
      try { navigator.clipboard.writeText(t.value).then(ok, function () { document.execCommand('copy'); ok(); }); } catch (x) { document.execCommand('copy'); ok(); }
    }
    if (b.id === 'rvNext') {
      var er = check(); $r('rvErr').textContent = er; if (er) return;
      $r('rvCTo').textContent = $r('rvTo').value.trim(); $r('rvCSub').textContent = $r('rvSub').value; $r('rvCBody').textContent = $r('rvBody').value; $r('rvErr2').textContent = ''; step(2);
    }
    if (b.id === 'rvBack') step(1);
    if (b.id === 'rvSend') {
      b.disabled = true;
      api('kanri.reviewSend', { case_id: RV.case_id, to: $r('rvTo').value.trim(), subject: $r('rvSub').value, body: $r('rvBody').value, confirmed: true, again: !!RV.sent })
        .then(function () { try { dlg.close(); } catch (x) { } toast('クチコミのお願いを送りました'); window.reviewInit({ id: RV.case_id }); })
        .catch(function (x) { $r('rvErr2').textContent = x.message; }).then(function () { b.disabled = false; });
    }
    if (b.id === 'rvMark') {
      if (!confirm('メール以外（LINE・手渡しなど）でお願いした印を付けます。よろしいですか？')) return;
      b.disabled = true; api('kanri.reviewMark', { case_id: RV.case_id, how: 'LINE・手渡しなど' }).then(function () { toast('印を付けました'); window.reviewInit({ id: RV.case_id }); }).catch(function (x) { toast(x.message); b.disabled = false; });
    }
    if (b.id === 'rvUSave') {
      var u = $r('rvUrl').value.trim(); $r('rvUErr').textContent = '';
      b.disabled = true; api('kanri.review', { setUrl: u }).then(function () { toast('URLを保存しました'); window.reviewInit({ id: RV.case_id }); }).catch(function (x) { $r('rvUErr').textContent = x.message; b.disabled = false; });
    }
  });
})();
