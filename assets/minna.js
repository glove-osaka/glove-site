/* 家じまい123：カードの作る画面に「みんなに送る／ひとりに送る」を付ける（全カード共通） 2026-12-29
   ・みんなに送る：宛名の欄をかくし、空にする。文面は、そのカードの文例から「どなたに送っても失礼のないもの」を選ぶ
   ・ひとりに送る：これまでどおり。宛名を入れても、入れなくても送れる
   ・選んだほうはカードごとに覚えておく */
(function () {
  if (window.__iejMinna) return; window.__iejMinna = 1;
  var D = document, dir = (location.pathname.split('/')[1] || '');
  var md = new Date(), mo = md.getMonth() + 1, dy = md.getDate();
  // 年末（12/1〜12/31）・年始（1/1〜1/31）・それ以外
  var SEASON = mo === 12 ? 'n' : mo === 1 ? 's' : '';
  // カードごとの設定：to＝宛名の欄、def＝はじめに選ぶほう、chip＝みんなに送るときに選ぶ文例（ボタンの文字の頭、またはセレクトの値）
  var C = {
    'hatsuhinode-2027': { to: 'to', def: 'minna', chip: 'ご近所' },
    'hitsuji-2027': { to: 'to', def: 'minna', chip: 'ご近所' },
    'toshikoshi-2026': { to: 'to', def: 'minna', chip: 'ご近所' },
    'hitsuji-nenga': { to: 'to', def: 'minna' },
    'tobidasu-nenga': { to: 'to', def: 'minna' },
    'toshikoshi': { to: 'to', def: 'minna' },
    'hoshi-nenga': { to: 'to', def: 'minna', chip: 'ご近所・仲間' },
    'keito-hitsuji': { to: 'to', def: 'minna', chip: 'ご近所・仲間' },
    'yukidama-hitsuji': { to: 'to', def: 'minna', chip: 'ご近所・仲間' },
    'kumori-mado': { to: 'to', def: 'minna', chip: 'ご近所・仲間' },
    'kaiun-2027': { to: 'fr', def: 'minna', chip: '仕事関係の方へ' },
    'koneko-nenga': { to: 'fr', def: 'minna', chip: '仕事関係の方へ' },
    'nenga-neko': { to: 'fr', def: 'minna', chip: '仕事関係の方へ' },
    'nenmatsu-neko': { to: 'fr', def: 'minna', chip: '仕事関係の方へ' },
    'thanks-cat': { to: 'fr', def: 'minna', chip: '仕事関係の方へ' },
    'red-thread': { to: 'fTo', def: 'minna', chip: 'お仕事の方へ' },
    'omochi': { to: 'fTo', def: 'minna', chip: 'あけまして' },
    'sora-neko': { to: 'f-to', def: 'minna', chip: 'お世話になった方', force: 1 },
    'xmas': { to: 'fTo', def: 'minna' },
    'xmas-kuma': { to: 'fTo', def: 'minna' },
    'oyasumi-machi': { to: 'f-to', def: 'minna', chip: 's' },
    'ushiromuki-neko': { to: 'f-to', def: 'minna', chip: SEASON || 'a' },
    'senaka-neko': { to: 'f-to', chip: SEASON || '' },
    'hanbun-no-e': { to: 'f-to', chip: SEASON || '' },
    'michi-neko': { to: 'f-to', chip: SEASON || '' },
    'renshu-neko': { to: 'f-to', chip: SEASON || '' },
    'otoshimono-neko': { to: 'f-to', chip: SEASON === 'n' ? 'n' : '' },
    'candle': { to: 'fTo', chip: 'お仕事の方へ' },
    'itodenwa': { to: 'fTo' },
    'kinenshashin': { to: 'fTo' },
    'mikan': { to: 'fTo', chip: '冬のごあいさつ' },
    'nidomiru': { to: 'fTo', chip: 'ありがとう' },
    'okurimono': { to: 'fTo' },
    'birthday': { to: 'fTo' },
    'birthday-waltz': { to: 'fTo' },
    'neko-choco': { to: 'fr', chip: 'お世話になった方へ' },
    'neko-mamemaki': { to: 'fr', chip: 'お世話になった方へ' },
    'neko-naisho': { to: 'fr', chip: 'お世話になった方へ' },
    'neko-tegami': { to: 'fr', chip: 'お世話になった方へ' },
    'neko-bijutsukan': { to: 'fr', chip: 'お礼' },
    'neko-hashi': { to: 'fr', chip: 'お礼' },
    'neko-uragawa': { to: 'fr', chip: 'お礼' },
    'neko-hina': { to: 'fr' },
    'neko-haha': { to: 'fr' },
    'neko-mirai': { to: 'fr' }
  };
  var cfg = C[dir]; if (!cfg) return;
  var SENDER = ['fFrom', 'f-from', 'from', 'fs', 'f'];
  var KEY = 'iej-mode-' + dir;
  function store(v) { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (e) { return null; } }
  function fire(e) { e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  function msgBox() { return [].slice.call(D.querySelectorAll('textarea')).filter(function (t) { return t.id !== 'url' && t.offsetParent !== null; }); }
  function msgVal() { return msgBox().map(function (t) { return t.value; }).join('\u0001'); }
  function chipGroup() { return D.querySelector('#rels,#types,#kinds,#f-g,#chips'); }
  function chipEl(g, name) {
    return [].slice.call(g.querySelectorAll('button,label')).filter(function (b) { return b.textContent.replace(/\s/g, '').indexOf(name) === 0; })[0];
  }
  function chipNow(g) {
    if (g.tagName === 'SELECT') return g.value;
    var b = [].slice.call(g.querySelectorAll('button,label')).filter(function (b) { return b.getAttribute('aria-checked') === 'true' || b.getAttribute('aria-pressed') === 'true' || /(^|\s)(on|sel|active|is-on)(\s|$)/.test(b.className); })[0];
    return b || null;
  }
  function pick(g, v) { if (g.tagName === 'SELECT') { g.value = v; fire(g); } else if (v && v.click) v.click(); }
  // みんなに送るの文例を選ぶ。はじめて開いたときは、書きかけの文面があれば変えない
  function applyChip(first) {
    var g = chipGroup(); if (!cfg.chip || !g) return;
    var target = g.tagName === 'SELECT' ? cfg.chip : chipEl(g, cfg.chip); if (!target) return;
    if (g.tagName === 'SELECT' && ![].some.call(g.options, function (o) { return o.value === cfg.chip; })) return;
    if (first && !cfg.force) {
      var v0 = msgVal(), cur = chipNow(g);
      if (cur === null && v0.replace(/\u0001/g, '').trim()) return;
      if (cur !== null) { pick(g, cur); if (msgVal() !== v0) { msgBox().forEach(function (t, i) { t.value = v0.split('\u0001')[i] || ''; fire(t); }); return; } }
    }
    pick(g, target);
  }
  function wait(n) {
    var inp = D.getElementById(cfg.to);
    if (!inp || inp.tagName !== 'INPUT') { if (n < 60) setTimeout(function () { wait(n + 1); }, 250); return; }
    setup(inp);
  }
  function setup(inp) {
    var form = inp.form || inp.closest('form,section,dialog,.sheet') || D.body;
    var hasSender = function (el) { return SENDER.some(function (id) { var s = D.getElementById(id); return s && s !== inp && s.tagName === 'INPUT' && el.contains(s); }) || !!el.querySelector('textarea'); };
    // 宛名だけを包んでいる、いちばん外側のまとまり
    var box = inp;
    while (box.parentElement && box.parentElement !== form && box.parentElement !== D.body && !hasSender(box.parentElement)) box = box.parentElement;
    var hide = [box];
    var lab = D.querySelector('label[for="' + cfg.to + '"]'); if (lab && !box.contains(lab)) hide.push(lab);
    // 宛名の欄の説明（直後の小さな注意書き）もいっしょにかくす
    var nx = box.nextElementSibling; if (nx && nx.tagName === 'P' && /(姓|名の間|お名前|宛名|あて名)/.test(nx.textContent) && !hasSender(nx)) hide.push(nx);
    var first = hide.slice().sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; })[0];
    // 切りかえのボタン
    var sw = D.createElement('div');
    sw.className = 'iej-mode'; sw.setAttribute('role', 'radiogroup'); sw.setAttribute('aria-label', '送り方');
    sw.style.cssText = 'display:flex;gap:8px;margin:10px 0 6px;flex-wrap:wrap;font-size:15px;line-height:1.35';
    var opts = [['minna', 'みんなに送る', '自分の名前だけ。何人に送っても大丈夫'], ['hitori', 'ひとりに送る', '相手のお名前を入れる']];
    var btns = opts.map(function (o) {
      var b = D.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.m = o[0];
      b.style.cssText = 'flex:1 1 140px;min-height:52px;padding:8px 10px;border-radius:12px;border:2px solid rgba(127,127,127,.45);background:rgba(127,127,127,.10);color:inherit;font:inherit;font-weight:700;cursor:pointer;text-align:center';
      b.innerHTML = o[1] + '<small style="display:block;margin:2px 0 0;font-weight:400;font-size:12px;line-height:1.5;opacity:.85;color:inherit">' + o[2] + '</small>';
      b.addEventListener('click', function () { set(o[0], false); });
      sw.appendChild(b); return b;
    });
    var note = D.createElement('p');
    note.style.cssText = 'margin:0 0 10px;font-size:13px;line-height:1.6;opacity:.9';
    note.textContent = '宛名は入りません。どなたに送っても失礼のない文面にしています（文面は自由に書き換えられます）。できたリンクは、何人に送っても、グループに貼っても大丈夫です。';
    first.parentNode.insertBefore(sw, first); sw.parentNode.insertBefore(note, sw.nextSibling);
    var saved = '';
    // 作る画面が開いて、文例が並んでから選ぶ
    function whenShown(fn, n) { n = n || 0; var g = chipGroup(); if (sw.offsetParent !== null && (!cfg.chip || (g && (g.tagName === 'SELECT' || g.children.length)))) { setTimeout(fn, 200); return; } if (n < 600) setTimeout(function () { whenShown(fn, n + 1); }, 300); }
    function set(m, initial) {
      var minna = m === 'minna';
      btns.forEach(function (b) {
        var on = b.dataset.m === m; b.setAttribute('aria-checked', on ? 'true' : 'false');
        b.style.background = on ? '#1f7a4d' : 'rgba(127,127,127,.10)'; b.style.color = on ? '#fff' : 'inherit'; b.style.borderColor = on ? '#1f7a4d' : 'rgba(127,127,127,.45)';
      });
      note.hidden = !minna;
      hide.forEach(function (e) { e.hidden = minna; if (minna) e.style.setProperty('display', 'none', 'important'); else e.style.removeProperty('display'); });
      if (minna) { if (inp.value) { saved = inp.value; inp.value = ''; fire(inp); } if (initial) whenShown(function () { if (sw.querySelector('[aria-checked="true"]').dataset.m === 'minna') applyChip(true); }); else applyChip(false); }
      else if (!initial && saved && !inp.value) { inp.value = saved; fire(inp); }
      if (!initial) store(m);
      try { if (window.gtag && !initial) gtag('event', 'card_mode', { card: dir, mode: m }); } catch (e) { }
    }
    var m0 = store() || cfg.def || 'hitori';
    // 受け取った人のアドレスから作る画面を開いたときも同じ
    setTimeout(function () { set(m0, true); }, 150);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { wait(0); }); else wait(0);
})();
