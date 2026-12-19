/* 管理画面：お客様の注意点（成約につながるための共有メモ・お客様には見せない） */
(function () {
  var DEC = ['ご本人', '配偶者', 'お子さま', 'ご兄弟・ご親族', 'ご本人とご家族で相談して決める', 'まだ分からない'];
  function P(o) { try { return JSON.parse(o.cust_note || '{}') || {}; } catch (e) { return {}; } }
  window.custNoteHtml = function (o) {
    var c = P(o), has = c.dec || c.pers || c.ng || c.tips;
    var v = function (k) { return esc(c[k] || ''); };
    return '<div id="cnBox">' + (has ? '' : '<p class="hint">まだ書かれていません。お客様と話して分かったことを書いておくと、取次ぎ先が最初の連絡を合わせやすくなります。</p>') +
      '<div class="grid"><div class="fld"><label for="cnDecA">決める人</label><select id="cnDecA"><option value="">（未記入）</option>' + DEC.map(function (d) { return '<option' + (c.dec === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="cnDecWA">決める人について補足</label><input type="text" id="cnDecWA" maxlength="100" value="' + v('decw') + '"></div></div>' +
      '<div class="fld"><label for="cnPersA">人柄・話し方</label><input type="text" id="cnPersA" maxlength="300" value="' + v('pers') + '"></div>' +
      '<div class="fld"><label for="cnNgA">嫌がること・避けたい話題</label><input type="text" id="cnNgA" maxlength="300" value="' + v('ng') + '"></div>' +
      '<div class="fld"><label for="cnTipsA">うまく進めるコツ</label><input type="text" id="cnTipsA" maxlength="500" value="' + v('tips') + '"></div>' +
      (c.by ? '<p class="hint">最後に書いた人：' + esc(c.by) + '（' + esc(c.t || '') + '）</p>' : '') +
      '<p class="hint">取次ぎ先へ送るときは、「取次ぎ先に内容を送る」で「お客様の注意点」に印を付けると本文に入ります。</p>' +
      '<div class="btns"><button type="button" class="small-btn" id="cnSaveA">注意点を保存</button></div></div>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target; if (!b || b.id !== 'cnSaveA' || !CUR || !CUR.row) return;
    b.disabled = true;
    api('kanri.custNote', { case_id: CUR.row.id, cust: { dec: $('cnDecA').value, decw: $('cnDecWA').value, pers: $('cnPersA').value, ng: $('cnNgA').value, tips: $('cnTipsA').value } })
      .then(function (r) { CUR.row.cust_note = r.cust_note; toast('お客様の注意点を保存しました'); }).catch(function (x) { toast(x.message); }).then(function () { b.disabled = false; });
  });
})();
