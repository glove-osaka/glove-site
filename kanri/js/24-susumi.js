/* 管理画面：お客様の進み具合ページ（②）と、まとめ見積り（③） 2026-12-20 */
(function () {
  var SITE = 'https://iejimai123.jp/susumi/?t=';
  function url(o) { return o.pg_token ? SITE + o.pg_token : ''; }
  function mt(o) { try { return JSON.parse(o.matome || '{}') || {}; } catch (e) { return {}; } }
  window.susumiHtml = function (o) {
    var u = url(o), m = mt(o);
    return '<div id="sgBox"><p class="hint">お客様が、ご相談の段階・ご依頼ごとの状況・まとめ見積りを、スマホでいつでも見られるページです。取次ぎ先の会社名や、社内のメモは出ません。</p>' +
      '<div id="sgUrl">' + (u ? '<p style="word-break:break-all"><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u) + '</a></p><div class="btns"><button type="button" class="small-btn" data-sg="copy">URLをコピー</button><button type="button" class="small-btn" data-sg="renew">URLを作り直す</button><button type="button" class="small-btn" data-sg="stop">ページを止める</button></div><p class="hint">「お客様への進捗報告」の文章にも、このURLが自動で入ります。</p>'
        : '<div class="btns"><button type="button" class="small-btn" data-sg="make">進み具合ページのURLを作る</button></div>') + '</div>' +
      '<h4 style="margin:14px 0 4px">まとめ見積り</h4><p class="hint">いくつもの会社の見積りを、1つの表にまとめてお客様に見せます。' + (m.items && m.items.length ? (m.pub ? '<b>いま、お客様のページに出ています。</b>' : 'いまは保存だけで、お客様には見せていません。') : 'まだ作っていません。') + '</p>' +
      '<div class="btns"><button type="button" class="small-btn" data-sg="mt">まとめ見積りを' + (m.items && m.items.length ? '直す' : '作る') + '</button></div><div id="sgMt" hidden></div></div>';
  };
  function row(x) {
    x = x || {};
    return '<div class="sg-row" style="border:1px solid #e3dccd;border-radius:10px;padding:8px 10px;margin:6px 0">' +
      '<div class="grid"><div class="fld"><label>内容</label><input type="text" class="sg-svc" maxlength="60" value="' + esc(x.svc || '') + '" placeholder="例：家財の整理・不用品の回収"></div>' +
      '<div class="fld"><label>金額（円・買取の差し引きは -50000 のようにマイナス）</label><input type="text" inputmode="text" class="sg-amt" value="' + esc(x.amount || '') + '"></div></div>' +
      '<div class="grid"><div class="fld"><label>税</label><select class="sg-tax"><option value="ex"' + (x.tax !== 'in' ? ' selected' : '') + '>税別</option><option value="in"' + (x.tax === 'in' ? ' selected' : '') + '>税込</option></select></div>' +
      '<div class="fld"><label>担当（空でもよい）</label><input type="text" class="sg-who" maxlength="60" value="' + esc(x.who || '') + '" placeholder="例：専門の会社（片付け）"></div></div>' +
      '<div class="fld"><label>補足</label><input type="text" class="sg-note" maxlength="200" value="' + esc(x.note || '') + '" placeholder="例：買取の金額は差し引く前の額です"></div>' +
      '<button type="button" class="small-btn" data-sg="del">この行を消す</button></div>';
  }
  function collect(pub) {
    var items = [].map.call(document.querySelectorAll('#sgMt .sg-row'), function (r) { return { svc: r.querySelector('.sg-svc').value, amount: r.querySelector('.sg-amt').value, tax: r.querySelector('.sg-tax').value, who: r.querySelector('.sg-who').value, note: r.querySelector('.sg-note').value }; });
    return { items: items, valid: $('sgValid').value, memo: $('sgMemo').value, pub: pub };
  }
  function total() {
    var ex = 0, inc = 0;
    [].forEach.call(document.querySelectorAll('#sgMt .sg-row'), function (r) { var a = +String(r.querySelector('.sg-amt').value).replace(/[^0-9.\-]/g, '') || 0; if (r.querySelector('.sg-tax').value === 'in') inc += a; else ex += a; });
    var t = $('sgTot'); if (t) t.textContent = '合計（税込の目安）：' + (Math.round(ex * 1.1) + inc).toLocaleString('ja-JP') + '円';
  }
  function setUrl(u) { CUR.row.pg_token = u ? u.split('t=')[1] : ''; var b = $('sgBox'); if (b) b.outerHTML = susumiHtml(CUR.row); }
  document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('#sgMt')) total(); });
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('#sgMt')) total(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-sg]') : null; if (!b || !CUR || !CUR.row) return;
    var k = b.dataset.sg, id = CUR.row.id;
    if (k === 'copy') { var u = url(CUR.row); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('URLをコピーしました'); }).catch(function () { toast('コピーできませんでした。URLを長押ししてコピーしてください'); }); return; }
    if (k === 'make' || k === 'renew' || k === 'stop') {
      if (k === 'renew' && !confirm('URLを作り直すと、前のURLは開けなくなります。よろしいですか？')) return;
      if (k === 'stop' && !confirm('お客様がページを見られなくなります。よろしいですか？')) return;
      b.disabled = true;
      api('kanri.pgLink', { id: id, renew: k === 'renew', stop: k === 'stop' }).then(function (r) { setUrl(r.url); toast(k === 'stop' ? 'ページを止めました' : 'URLを作りました'); }).catch(function (x) { toast(x.message); b.disabled = false; });
      return;
    }
    if (k === 'mt') {
      b.disabled = true;
      api('kanri.matome', { id: id }).then(function (r) {
        var m = r.matome || {}, items = m.items && m.items.length ? m.items : (r.draft || []);
        var box = $('sgMt'); box.hidden = false;
        box.innerHTML = (m.items && m.items.length ? '' : '<p class="hint">取次ぎの内容から下書きを作りました。金額は、各社の見積りを見て入れてください。</p>') +
          '<div id="sgRows">' + (items.length ? items.map(row).join('') : row()) + '</div><button type="button" class="small-btn" data-sg="add">＋ 行を足す</button>' +
          '<p id="sgTot" style="font-weight:700;margin:8px 0"></p>' +
          '<div class="fld"><label for="sgValid">有効期限（空でもよい）</label><input type="text" id="sgValid" maxlength="40" value="' + esc(m.valid || '') + '" placeholder="例：2027年1月末まで"></div>' +
          '<div class="fld"><label for="sgMemo">お客様へのひとこと（空でもよい）</label><textarea id="sgMemo" rows="3" maxlength="600">' + esc(m.memo || '') + '</textarea></div>' +
          '<p class="hint">お客様のページには「目安」として出し、「正式なお見積もりとご契約は各社から」と添えます。</p>' +
          '<div class="btns"><button type="button" class="small-btn" data-sg="save">保存だけ（お客様には見せない）</button><button type="button" class="btn" data-sg="pub">お客様のページに出す</button></div>';
        total();
      }).catch(function (x) { toast(x.message); }).then(function () { b.disabled = false; });
      return;
    }
    if (k === 'add') { $('sgRows').insertAdjacentHTML('beforeend', row()); return; }
    if (k === 'del') { b.closest('.sg-row').remove(); total(); return; }
    if (k === 'save' || k === 'pub') {
      b.disabled = true;
      api('kanri.matome', { id: id, save: true, matome: collect(k === 'pub') }).then(function (r) {
        CUR.row.matome = JSON.stringify(r.matome); if (r.url) CUR.row.pg_token = r.url.split('t=')[1];
        $('sgBox').outerHTML = susumiHtml(CUR.row);
        toast(k === 'pub' ? 'お客様のページに出しました' : '保存しました');
      }).catch(function (x) { toast(x.message); b.disabled = false; });
    }
  });
})();
