/* 提携先ページ：使い方の練習（ログイン不要・この端末の中だけで動く。本番の台帳・メールには一切つながらない） */
(function () {
  var Q = location.search, ON = /[?&]renshu=1/.test(Q);
  try { if (ON) sessionStorage.setItem('ij-renshu', '1'); else if (/[?&]renshu=0/.test(Q)) sessionStorage.removeItem('ij-renshu'); ON = ON || sessionStorage.getItem('ij-renshu') === '1'; } catch (e) { }
  window.IJ_RENSHU = ON;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function on(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }

  /* ログイン画面に「練習する」ボタン */
  if (!ON) {
    on(function () {
      var g = document.getElementById('gate'); if (!g) return;
      var d = document.createElement('div'); d.className = 'renshu-in';
      d.innerHTML = '<hr style="margin:22px 0;border:0;border-top:1px solid #ddd"><h3 style="margin:0 0 6px">はじめての方へ：使い方を練習できます</h3><p class="hint">ログインしなくても、見本の案件で操作を練習できます。練習で行った操作は、本番の記録やお客様には一切届きません。</p><a class="btn o" href="?renshu=1">使い方を練習する（ログイン不要）</a>';
      g.appendChild(d);
    });
    return;
  }

  /* ---------- 見本のデータ ---------- */
  function d0(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function now() { var d = new Date(); return d0(0) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  var KEY = 'ij-renshu-data', TKEY = 'ij-renshu-tasks';
  var PROG = [['連絡', [['お客様に連絡した', ['お電話でお話しした', 'メールを送った']], ['つながらない', ['留守番電話に入れた', 'あとでかけ直す']]]],
    ['見積り', [['現地を見た', ['訪問して確かめた', '写真で確かめた']], ['見積りを出した', ['お客様が検討中', '見積りを出し直す']]]],
    ['作業', [['契約', ['契約した', '作業日が決まった']], ['作業', ['作業中', '作業を終えた']], ['完了', ['入金を確かめた', '作業が完了した']]]],
    ['見送り', [['お客様のご都合', ['断られた', '契約を取りやめた']]]]];
  var STAT = ['依頼済み', '見積もり中', '成約', '完了', '不成約', '取り下げ'];
  function fresh() {
    return {
      partner: { name: '練習用 株式会社みほん', person: '見本 一郎', address: '大阪府（練習用）', phone: '0120-000-000', email: 'renshu@example.com', bank: '', reg_no: '' },
      refs: [
        { id: 'R-練習1', date: d0(0), created: d0(0), service: '遺品整理', cat1: '片付け', cat2: '遺品整理', cat3: '一軒家', area: '大阪府 大阪市', status: '依頼済み', cust: '見本 花子', pg_updated: '',
          case: { sent: true, name: '見本 花子', relation: '娘', phone: '090-0000-0000', email: 'hanako@example.com', contact_pref: 'メール', area: '大阪府 大阪市', housing: '一軒家（2階建て）', timing: '1か月以内', services: '遺品整理・不用品の回収', worries: '遠方に住んでいて、立ち会いが難しい', detail: '（練習用の見本です。実在の方ではありません）' },
          files: [], log: [{ t: now(), by: '家じまい123', type: '取次ぎ', text: '案件を取り次ぎました（練習用）' }], contracts: [], invoices: [] },
        { id: 'R-練習2', date: d0(-5), created: d0(-5), service: '不用品回収', cat1: '片付け', cat2: '不用品回収', area: '大阪府 堺市', status: '見積もり中', cust: '見本 次郎', pg1: '見積り', pg2: '現地を見た', pg3: '訪問して確かめた', pg_updated: d0(-2), pg_next: '見積りを出す', pg_next_date: d0(0),
          case: { sent: true, name: '見本 次郎', relation: 'ご本人', phone: '090-1111-1111', email: 'jiro@example.com', contact_pref: 'お電話', area: '大阪府 堺市', housing: 'マンション', timing: 'なるべく早く', services: '不用品の回収', worries: '大型の家具が多い', detail: '（練習用の見本です。実在の方ではありません）' },
          files: [], log: [{ t: d0(-5) + ' 10:00', by: '家じまい123', type: '取次ぎ', text: '案件を取り次ぎました（練習用）' }, { t: d0(-2) + ' 15:00', by: '練習用 株式会社みほん', type: '進捗', text: '見積り › 現地を見た › 訪問して確かめた' }], contracts: [], invoices: [] }
      ],
      invoices: [], price: null, n: 0
    };
  }
  function load() { try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && s.refs) return s; } catch (e) { } return fresh(); }
  var S = load();
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function ref(id) { var r = S.refs.filter(function (x) { return x.id === id; })[0]; if (!r) throw new Error('案件が見つかりません'); return r; }
  function log(r, type, text) { r.log.push({ t: now(), by: S.partner.name, type: type, text: text }); }
  function wait(v) { return new Promise(function (res) { setTimeout(function () { res(Object.assign({ ok: true }, v)); }, 250); }); }
  function fail(m) { return new Promise(function (res, rej) { setTimeout(function () { rej(new Error(m)); }, 200); }); }
  function b64u(t) { return btoa(unescape(encodeURIComponent(t))); }
  function txtFile(name, text) { return { data: b64u(text), mime: 'text/plain', filename: name }; }
  var TPL = [{ key: 'ukeoi', title: '作業のご依頼についての契約書（練習用）', terms: [{ key: 'work_date', label: '作業の予定日', hint: '例：12月25日', def: '別途お知らせします' }, { key: 'pay', label: 'お支払い方法', hint: '例：作業後に銀行振込', def: '作業後に銀行振込' }], defaultFields: ['name', 'address', 'phone'] }];
  var FIELDS = { name: { label: 'お名前' }, kana: { label: 'ふりがな' }, address: { label: 'ご住所' }, phone: { label: '電話番号' }, birth: { label: '生年月日' } };
  function kBody(d) { return '【練習用の見本です。お客様には届きません】\n\n' + (TPL[0].title) + '\n\nお客様：' + d.party.name + ' 様\n提携先：' + S.partner.name + '\n\n作業の内容と代金\n' + (d.items || []).map(function (x) { return '・' + x.name + '　' + x.qty + '　' + Number(x.price).toLocaleString('ja-JP') + '円'; }).join('\n') + '\n\n特記事項：' + (d.note || 'なし'); }

  /* ---------- 練習の課題 ---------- */
  var TASKS = [['pt.ref', '新しい案件（R-練習1）を開く'], ['pt.progress', '「進捗を報告する」で報告する'], ['pt.mail', 'お客様へメールを送る（ひな形を使ってみる）'], ['pt.upload', '書類（写真など）を登録する'], ['pt.preview', '電子契約を「送る前に見る」'], ['pt.issue', '電子契約を送る'], ['pt.invoice', '請求書を作る'], ['pt.invpaid', '請求書の「入金を確かめた」を押す'], ['pt.priceSave', '基本料金を直して保存する'], ['pt.intro', 'お客様を家じまい123へ紹介する'], ['pt.profile', '登録番号・振込先を保存する']];
  var DONE = {}; try { DONE = JSON.parse(sessionStorage.getItem(TKEY) || '{}') || {}; } catch (e) { }
  function tick(a) { if (DONE[a] || !TASKS.some(function (t) { return t[0] === a; })) return; DONE[a] = 1; try { sessionStorage.setItem(TKEY, JSON.stringify(DONE)); } catch (e) { } drawTasks(true); }
  function drawTasks(flash) {
    var box = document.getElementById('rsTasks'); if (!box) return;
    var n = TASKS.filter(function (t) { return DONE[t[0]]; }).length;
    box.innerHTML = '<b>練習の課題（' + n + ' / ' + TASKS.length + '）</b>' + (n === TASKS.length ? '<p style="margin:6px 0;color:#1a6b3a"><b>すべてできました！</b>本番でも同じ操作で使えます。</p>' : '') +
      '<ol style="margin:6px 0 0;padding-left:1.4em">' + TASKS.map(function (t) { return '<li style="margin:2px 0' + (DONE[t[0]] ? ';color:#1a6b3a' : '') + '">' + (DONE[t[0]] ? '✔ ' : '') + esc(t[1]) + '</li>'; }).join('') + '</ol>';
    if (flash) { box.style.outline = '3px solid #c99a4b'; setTimeout(function () { box.style.outline = ''; }, 900); }
  }

  /* ---------- 本番の代わりに答える ---------- */
  function mock(a, d) {
    d = d || {};
    try {
      switch (a) {
        case 'admin.login': return wait({ session: 'renshu' });
        case 'admin.me': return wait({ me: { r: 'partner', n: S.partner.name } });
        case 'admin.logout': return wait({});
        case 'admin.password': return wait({});
        case 'pt.templates': return wait({ templates: TPL, fields: FIELDS });
        case 'pt.home': return wait({ partner: S.partner, refs: S.refs.map(function (r) { var o = Object.assign({}, r); delete o.case; delete o.log; return o; }), invoices: S.invoices, prog: PROG, statuses: STAT });
        case 'pt.ref': { var r = ref(d.id); r.invoices = S.invoices.filter(function (v) { return v.ref_id === r.id; }); return wait({ ref: JSON.parse(JSON.stringify(r)), prog: PROG, statuses: STAT }); }
        case 'pt.progress': { var r1 = ref(d.id); if (!d.pg1) return fail('報告の内容（いちばん上の欄）を選んでください'); r1.status = d.status || r1.status; r1.pg1 = d.pg1; r1.pg2 = d.pg2; r1.pg3 = d.pg3; r1.pg_next = d.next; r1.pg_next_date = d.next_date; r1.pg_updated = d0(0);
          log(r1, '進捗', [d.pg1, d.pg2, d.pg3].filter(Boolean).join(' › ') + (d.note ? '\n' + d.note : '')); save(); return wait({}); }
        case 'pt.mail': { var r2 = ref(d.id); log(r2, 'メール', '（練習なので送っていません）件名：' + d.subject); save(); return wait({}); }
        case 'pt.upload': { var r3 = ref(d.id); S.n++; r3.files.push({ fid: 'F' + S.n, kind: d.kind, name: d.name, t: now(), memo: d.memo || '' }); log(r3, '書類', d.kind + '「' + d.name + '」を登録（練習用。中身は保存していません）'); save(); return wait({}); }
        case 'pt.file': return wait(txtFile('練習用_' + d.fid + '.txt', '練習用の見本です。本番では、登録したファイルがそのまま保存されます。'));
        case 'pt.preview': return wait({ title: TPL[0].title, body: kBody(d) });
        case 'pt.issue': { var r4 = ref(d.ref_id); S.n++; var id = 'K-練習' + S.n; r4.contracts.push({ id: id, created: d0(0), title: TPL[0].title, party: d.party.name, status: d.draft ? '送付済み' : '送付済み', draft: d.draft ? 'yes' : '', body: kBody(d) }); log(r4, '電子契約', '電子契約を送った（練習なので送っていません）' + id); save(); return wait({ id: id }); }
        case 'pt.kview': { var k = null; S.refs.forEach(function (r) { r.contracts.forEach(function (x) { if (x.id === d.id) k = x; }); }); if (!k) return fail('見つかりません'); return wait({ id: k.id, title: k.title, status: k.status, body: k.body }); }
        case 'pt.kpdf': return wait(txtFile('練習用_契約書.txt', '練習用の見本です。本番では、締結した契約書のPDFが保存されます。'));
        case 'pt.kresend': return wait({});
        case 'pt.kcancel': { S.refs.forEach(function (r) { r.contracts.forEach(function (x) { if (x.id === d.id) x.status = '取り消し'; }); }); save(); return wait({}); }
        case 'pt.invoice': { var r5 = ref(d.ref_id), sub = 0, t10 = 0, t8 = 0, b10 = 0, b8 = 0; (d.items || []).forEach(function (x) { var v = Math.round(x.qty * x.price); sub += v; if (x.rate === 10) b10 += v; if (x.rate === 8) b8 += v; }); t10 = Math.floor(b10 * 0.1); t8 = Math.floor(b8 * 0.08);
          S.n++; var iv = { id: 'INV-練習' + S.n, ref_id: r5.id, created: d0(0), to_name: d.to_name, to_email: d.to_email, subject: d.subject, due_date: d.due_date, total: sub + t10 + t8, status: d.send ? '送付済み' : '作成済み' };
          S.invoices.push(iv); if (d.saveDefaults) { S.partner.bank = d.bank; S.partner.reg_no = d.reg_no; } log(r5, '請求書', '請求書を作った ' + iv.id + (d.send ? '（練習なので送っていません）' : '')); save(); return wait({ id: iv.id }); }
        case 'pt.invpdf': return wait(txtFile('練習用_請求書.txt', '練習用の見本です。本番では、請求書のPDFが保存されます。'));
        case 'pt.invsend': S.invoices.forEach(function (v) { if (v.id === d.id) v.status = '送付済み'; }); save(); return wait({});
        case 'pt.invpaid': S.invoices.forEach(function (v) { if (v.id === d.id) v.status = '入金済み'; }); save(); return wait({});
        case 'pt.profile': S.partner.reg_no = d.reg_no; S.partner.bank = d.bank; save(); return wait({});
        case 'pt.docs': return wait({ list: [] });
        case 'pt.introList': S.intros = S.intros || []; return wait({ list: S.intros.slice().reverse(), rate: S.intros.length >= 5 ? '12' : '10', base: '10', tier: { count: S.intros.length, plus: S.intros.length >= 5 ? 2 : 0 }, tiers: [{ min: 5, plus: 2 }, { min: 10, plus: 5 }], code: 'P-000000-0000', mine: ['遺品整理', '生前整理', '家財整理・不用品買取'], curYm: d0(0).slice(0, 7), total: { unpaid: 0, claimed: 0, paid: 0 },
          catalog: { '家財・持ち物の整理': ['家財整理・不用品買取', '生前整理', '遺品整理'], '暮らし・住み替え': ['次の住まい探し', '毎月の支出の見直し', '引越し・施設入居', '退去・住まいの整理'], '住まい・不動産': ['空き家管理', '不動産の売却・活用', '自宅を活かした資金づくり', '修繕・建替え・解体'], '相続・各種手続き': ['相続・遺言', '各種手続き'], 'シニアライフサポート': ['身元保証・身元引受', '見守り・緊急連絡先代行', '死後事務の手配', '終活・生活支援'], '業者選び・家族のサポート': ['業者選び・連絡調整', 'ご家族への支援', '将来への備え', 'その他のご相談'] } });
        case 'pt.claimDoc': return fail('練習では請求書はありません（本番では、請求すると請求書が出ます）');
        case 'pt.guideMail': return fail('練習では、お客様へのメールは送られません（本番では、このまま送られます）');
        case 'pt.payoutBank': { var bk = d.bank || {}; if (!/^\d{1,8}$/.test(bk.number || '')) return fail('口座番号は数字で入れてください'); S.partner.payout_bank = { bank: bk.bank, branch: bk.branch, type: bk.type, number: ('0000000' + bk.number).slice(-7), holder: bk.holder, t: d0(0) }; save(); return wait({ bank: S.partner.payout_bank }); }
        case 'pt.payoutClaim': return fail('練習では請求できる取次手数料がありません（本番では、前の月までの分をここから請求します）');
        case 'pt.exclAnswer': return wait({ status: d.ok ? '了承' : 'お断り' });
        case 'pt.intro': { var f = d.form || {}; if (!f.consent) return fail('お客様の同意をいただいたら、印を付けてください'); S.intros = S.intros || []; S.n++; S.intros.push({ id: 'C-練習' + S.n, created: d0(0), name: f.name, status: '新規', services: (f.services || []).join('、'), used: [], exclusive: '遺品整理、生前整理、家財整理・不用品買取', pay: [] }); save(); return wait({ id: 'C-練習' + S.n }); }
        case 'pt.price': if (!S.price) S.price = { saved: false, updated: '', items: [{ name: '遺品整理 1K・1R', unit: '一式', price: 60000, tax: '税込', kari: true, avg: 60000, avgN: 3 }, { name: '遺品整理 2LDK', unit: '一式', price: 150000, tax: '税込', kari: true, avg: 150000, avgN: 3 }, { name: '出張見積り', unit: '1回', price: 0, tax: '税込', kari: true }], sugg: [{ name: '遺品整理 一軒家', unit: '一式', avg: 300000, avgN: 2 }, { name: '供養（お焚き上げ）', unit: '一式', avg: 20000, avgN: 2 }] };
          return wait({ items: S.price.items, saved: S.price.saved, updated: S.price.updated, avgMin: 2, sugg: S.price.sugg });
        case 'pt.priceSave': S.price = S.price || { sugg: [] }; S.price.items = (d.items || []).map(function (x) { return { name: x.name, unit: x.unit, price: x.price, tax: x.tax, note: x.note }; }); S.price.saved = true; S.price.updated = now(); save(); return wait({});
      }
    } catch (e) { return fail(e.message); }
    return fail('練習では、この操作はできません');
  }
  window.keiyakuApi = function (a, d) { var p = mock(a, d); p.then(function () { tick(a); }, function () { }); return p; };
  window.KEIYAKU_DEMO = false;
  window.keiyakuHasSession = function () { return true; }; /* 練習中はログイン画面を出さずに始める */
  window.keiyakuSession = function () { };

  /* ---------- 練習中の表示 ---------- */
  on(function () {
    var css = document.createElement('style');
    css.textContent = '#rsBar{position:sticky;top:0;z-index:50;background:#c99a4b;color:#1b1b1b;padding:10px 14px;font-weight:700;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}#rsBar button,#rsBar a{background:#fff;border:1px solid #1b1b1b;border-radius:8px;padding:6px 12px;font:inherit;font-weight:700;color:#1b1b1b;text-decoration:none;cursor:pointer}#rsTasks{position:fixed;right:14px;bottom:14px;z-index:40;background:#fff;border:2px solid #1d4a3d;border-radius:12px;padding:12px 14px;max-width:330px;font-size:15px;line-height:1.6;box-shadow:0 6px 20px rgba(0,0,0,.15)}@media(max-width:700px){#rsTasks{position:static;max-width:none;margin:12px}}';
    document.head.appendChild(css);
    var bar = document.createElement('div'); bar.id = 'rsBar'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>練習中です。ここでの操作は本番には届きません（メールも送られません）</span><button type="button" id="rsHide">課題を隠す／出す</button><button type="button" id="rsReset">最初からやり直す</button><a href="?renshu=0">練習をやめてログインへ</a>';
    document.body.insertBefore(bar, document.body.firstChild);
    var t = document.createElement('aside'); t.id = 'rsTasks'; t.setAttribute('aria-label', '練習の課題'); document.body.appendChild(t); drawTasks();
    document.getElementById('rsHide').onclick = function () { t.hidden = !t.hidden; };
    document.getElementById('rsReset').onclick = function () { if (!confirm('練習の内容を消して、最初からやり直しますか？')) return; try { sessionStorage.removeItem(KEY); sessionStorage.removeItem(TKEY); } catch (e) { } location.reload(); };
    var lg = document.getElementById('logout'); if (lg) lg.textContent = '練習をやめる';
    if (lg) lg.addEventListener('click', function () { location.href = '?renshu=0'; }, true);
  });
})();
