/* 管理画面：私立六猫学園「授業の希望」のお手紙（管理者だけ） 2027-01-02
   お手紙はだれでも書ける文なので、必ず textContent で文字として出す（innerHTML に入れない） */
(function () {
  var $g = function (i) { return document.getElementById(i); };
  var tabs = $g('tabs'); if (!tabs) return;
  var KAMOKU = { '': 'おまかせ', nihonshi: '日本史', sekaishi: '世界史', nihonbun: '日本文学', sekaibun: '世界文学', kokugo: '国語', sansu: '算数・数学', rika: '理科', shakai: '社会', eigo: '英語', uchu: '宇宙・科学', horitsu: '法律・経済', iryo: '医療・健康', bunka: '世界の文化', sonota: 'その他 専門知識' };
  /* 14科目の前に届いたお手紙は、先生の記号でたまっている */
  var SENSEI = { shiro: 'しろ先生', mike: 'ぶち先生', hachi: 'イブ先生', kijitora: 'える先生', kuro: 'くろ先生', chatora: 'とら先生', '': 'おまかせ' };
  function kamoku(r) { return r.kamoku != null ? (KAMOKU[r.kamoku] || String(r.kamoku)) : (SENSEI[r.sensei || ''] || String(r.sensei || '')); }
  var KOTOBA = { ja: '日本語（ひらがな）', k: '日本語（漢字）', en: '英語', zh: '中国語', ko: '韓国語', es: 'スペイン語', fr: 'フランス語' };
  var JOTAI = [['mi', '未'], ['suru', '授業にする'], ['natta', '授業になった'], ['miokuri', '見送り']];
  var JN = {}; JOTAI.forEach(function (x) { JN[x[0]] = x[1]; });
  var tb = document.createElement('button'); tb.type = 'button'; tb.dataset.v = 'kibou'; tb.className = 'adm-only'; tb.textContent = '授業の希望';
  tabs.insertBefore(tb, tabs.querySelector('[data-v="staff"]') || null);
  var v = document.createElement('div'); v.className = 'view'; v.id = 'v-kibou'; v.hidden = true;
  v.innerHTML = '<details class="howto"><summary>この画面の使い方（授業の希望）</summary><ol>' +
    '<li>私立六猫学園（/neko-sensei/#kibou）から届いた、授業の希望のお手紙です。新しい順に出ます。</li>' +
    '<li>状態は「未」「授業にする」「授業になった」「見送り」の4つです。行ごとに変えられます。いらないお手紙は「消す」で消せます（元に戻せません）。</li>' +
    '<li>「未をまとめてコピー」を押すと、状態が「未」のお手紙が文になってコピーされます。「6匹の猫先生」のチャットへ貼ってください。</li>' +
    '<li>送った人の番地（IP）は残していません。同じ人は1日5通、全体で1日300通までです。</li></ol></details>' +
    '<div class="bar"><button class="btn" type="button" id="kbCopy">未をまとめてコピー</button> <button class="small-btn" type="button" id="kbReload">読み直す</button> <label>状態<select id="kbF"><option value="">すべて</option>' +
    JOTAI.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</select></label> <span id="kbCount"></span></div>' +
    '<p class="err" id="kbErr" role="alert"></p>' +
    '<section class="card"><div class="tbl"><table class="list"><thead><tr><th>日時</th><th>科目</th><th>お手紙</th><th>ペンネーム</th><th>言葉</th><th>状態</th><th></th></tr></thead><tbody id="kbRows"><tr><td colspan="7">読み込み中…</td></tr></tbody></table></div></section>';
  document.querySelector('main').appendChild(v);
  function sess() { try { return sessionStorage.getItem('ij-admin-session') || window.__ijs || ''; } catch (e) { return window.__ijs || ''; } }
  function call(d) {
    d.session = sess();
    return fetch('/api/kibou-admin.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d), credentials: 'same-origin' })
      .then(function (r) { return r.json().catch(function () { throw new Error('通信がうまくいきませんでした（' + r.status + '）'); }); })
      .then(function (j) { if (!j.ok) { if (j.relogin) { document.dispatchEvent(new Event('ij-relogin')); } throw new Error(j.error || 'うまくいきませんでした'); } return j; });
  }
  function hiduke(s) { var t = new Date(s); if (isNaN(t)) return String(s || ''); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return t.getFullYear() + '/' + p(t.getMonth() + 1) + '/' + p(t.getDate()) + ' ' + p(t.getHours()) + ':' + p(t.getMinutes()); }
  var ROWS = [];
  function td(tr, text) { var c = document.createElement('td'); c.textContent = text; tr.appendChild(c); return c; }
  function draw() {
    var f = $g('kbF').value, body = $g('kbRows'); body.textContent = '';
    var L = ROWS.filter(function (r) { return !f || (r.jotai || 'mi') === f; });
    $g('kbCount').textContent = '全' + ROWS.length + '通（未 ' + ROWS.filter(function (r) { return (r.jotai || 'mi') === 'mi'; }).length + '通）';
    if (!L.length) { var tr0 = document.createElement('tr'); var c0 = td(tr0, ROWS.length ? 'この状態のお手紙はありません。' : 'まだお手紙は届いていません。'); c0.colSpan = 7; body.appendChild(tr0); return; }
    L.forEach(function (r) {
      var tr = document.createElement('tr');
      td(tr, hiduke(r.at)); td(tr, kamoku(r));
      var q = td(tr, String(r.q || '')); q.style.whiteSpace = 'pre-wrap'; q.style.overflowWrap = 'anywhere'; q.style.minWidth = '14em';
      td(tr, String(r.pen || '')); td(tr, KOTOBA[r.lang] || String(r.lang || ''));
      var c = document.createElement('td'), s = document.createElement('select'); s.setAttribute('aria-label', '状態');
      JOTAI.forEach(function (x) { var o = document.createElement('option'); o.value = x[0]; o.textContent = x[1]; if ((r.jotai || 'mi') === x[0]) o.selected = true; s.appendChild(o); });
      s.onchange = function () { var old = r.jotai; s.disabled = true; call({ do: 'set', id: r.id, jotai: s.value }).then(function () { r.jotai = s.value; toast('状態を「' + JN[s.value] + '」にしました'); draw(); }).catch(function (x) { r.jotai = old; $g('kbErr').textContent = x.message; draw(); }); };
      c.appendChild(s); tr.appendChild(c);
      var c2 = document.createElement('td'), b = document.createElement('button'); b.type = 'button'; b.className = 'small-btn'; b.style.whiteSpace = 'nowrap'; b.textContent = '消す';
      b.onclick = function () { if (!confirm('このお手紙を消します。元に戻せません。よろしいですか？')) return; b.disabled = true; call({ do: 'del', id: r.id }).then(function () { ROWS = ROWS.filter(function (x) { return x !== r; }); toast('消しました'); draw(); }).catch(function (x) { b.disabled = false; $g('kbErr').textContent = x.message; }); };
      c2.appendChild(b); tr.appendChild(c2); body.appendChild(tr);
    });
  }
  function load() {
    $g('kbErr').textContent = ''; $g('kbRows').innerHTML = '<tr><td colspan="7">読み込み中…</td></tr>';
    call({ do: 'list' }).then(function (j) { ROWS = j.rows || []; draw(); if (j.outside === false) $g('kbErr').textContent = '注意：お手紙の置き場所が、公開フォルダの中になっています。担当のチャットに知らせてください。'; })
      .catch(function (x) { $g('kbRows').textContent = ''; $g('kbErr').textContent = x.message; });
  }
  $g('kbReload').onclick = load; $g('kbF').onchange = draw;
  $g('kbCopy').onclick = function () {
    var L = ROWS.filter(function (r) { return (r.jotai || 'mi') === 'mi'; }).slice().reverse();
    if (!L.length) { toast('「未」のお手紙はありません'); return; }
    var t = '私立六猫学園に届いた、授業の希望のお手紙（未 ' + L.length + '通）\n\n' + L.map(function (r, i) {
      return (i + 1) + '. ' + hiduke(r.at) + '／科目：' + kamoku(r) + '／言葉：' + (KOTOBA[r.lang] || r.lang) + (r.pen ? '／ペンネーム：' + r.pen : '') + '\n' + String(r.q || '');
    }).join('\n\n');
    var done = function () { toast(L.length + '通をコピーしました'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(fb); else fb();
    function fb() { var a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) { $g('kbErr').textContent = 'コピーできませんでした'; } a.remove(); }
  };
  tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.dataset.v === 'kibou') load(); });
})();
