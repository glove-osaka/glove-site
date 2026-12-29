/* 家じまい123：6匹の猫シリーズの「つづきから見る」 2026-12-30
   ・どこまで見たか（物語の区切り・手紙・もくじ）を、その人のスマホの中だけに覚えておく。サーバーには送らない
   ・受け取った手紙ごとに分けて覚える（別の手紙を開いても混ざらない）
   ・次に開いたとき「つづきから見る／はじめから見る」を選べる
   ・ミニゲームの最高点や、見つけた肉球などは、もともと各カードが覚えている */
(function () {
  if (window.__iejResume) return; window.__iejResume = 1;
  var D = document, dir = (location.pathname.split('/')[1] || '');
  if (!dir || location.hash === '#make') return;
  var KEY = 'iej-resume-' + dir, DAYS = 60;
  function letterId() { var h = location.hash.slice(1); if (!h || h === 'make' || h === 'mihon') return ''; var n = 0; for (var i = 0; i < h.length; i++) n = (n * 31 + h.charCodeAt(i)) >>> 0; return n.toString(36) + h.length; }
  var LID = letterId();
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || '{}'); return a[LID] || null; } catch (e) { return null; } }
  function save(k) { try { var a = JSON.parse(localStorage.getItem(KEY) || '{}'), now = Date.now(); a[LID] = { k: k, t: now }; for (var x in a) if (now - a[x].t > DAYS * 864e5) delete a[x]; localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { } }
  function sceneOf(fn) { var m = fn && String(fn).match(/X\.scene\s*=\s*'([^']+)'/); return m ? m[1] : ''; }
  var NAME = { letter: '手紙から', after: '手紙のあとから', menu: 'もくじから（ミニゲームなど）', explore: 'ありがとう製造所の中から' };
  function label(k) { var m = /^s?(\d+)$/.exec(k); return m ? 'お話のつづきから（' + m[1] + '番目の場面）' : (NAME[k] || 'つづきから'); }
  function setup(X) {
    var J = {}, S = {};
    if (X.jump && typeof X.jump === 'object') {
      Object.keys(X.jump).forEach(function (k) {
        if (/^\d+$/.test(k)) { if (k !== '0' && k !== '1') { J[k] = X.jump[k]; S[k] = k; } return; }
        if (!/^(s\d+|letter|after|menu|game)$/.test(k)) return;
        var f = X[k]; if (!f) { var m = String(X.jump[k]).match(/X\.([a-zA-Z0-9_]+)\(/); f = m && X[m[1]]; }
        var sc = sceneOf(f); if (!sc || sc === '0' || sc === '1') return;
        J[k] = X.jump[k]; S[k] = sc;
      });
    }
    // ありがとう製造所：手紙を見たあと（お祝い・もくじ・探検）は「製造所の中から」
    if (dir === 'thanks-cat' && X.explore) { J.explore = function () { X.explore(); }; S.explore = 'explore'; }
    var keys = Object.keys(J); if (!keys.length) return;
    // 今の場面を見て、区切りに来たら覚える（ミニゲームはもくじから入るので、もくじとして覚える）
    var last = '';
    setInterval(function () {
      var sc = X.scene; if (sc === last) return; last = sc;
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i]; if (S[k] && S[k] === sc) {
          if (k === 'game') k = J.menu ? 'menu' : k;
          if (dir === 'thanks-cat' && (sc === 'menu' || sc === 'party')) k = 'explore';
          save(k); return;
        }
      }
      if (dir === 'thanks-cat' && (sc === 'menu' || sc === 'party' || sc === 'explore') && J.explore) save('explore');
    }, 700);
    var sv = load(); if (!sv || !J[sv.k]) return;
    ask(sv.k, J[sv.k]);
  }
  function ask(k, go) {
    var css = D.createElement('style');
    css.textContent = '#iej-resume{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);transform:translateX(-50%);z-index:2147483000;width:min(92vw,400px);box-sizing:border-box;background:rgba(255,253,247,.97);color:#3a2a1a;border-radius:16px;padding:14px 14px 12px;box-shadow:0 8px 28px rgba(0,0,0,.35);font:15px/1.5 sans-serif;text-align:center}'
      + '#iej-resume p{margin:0 0 10px;font-weight:700}#iej-resume button{display:block;width:100%;min-height:50px;margin:8px 0 0;border-radius:12px;font:700 16px/1.3 sans-serif;cursor:pointer}'
      + '#iej-resume .go{background:#c0392b;color:#fff;border:0}#iej-resume .go small{display:block;font-weight:400;font-size:12px;opacity:.9}#iej-resume .no{background:#fff;color:#3a2a1a;border:1px solid #c9b8a3}';
    D.head.appendChild(css);
    var box = D.createElement('div'); box.id = 'iej-resume'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'つづきから見る');
    box.innerHTML = '<p>前回のつづきから見ますか？</p><button type="button" class="go">つづきから見る<small></small></button><button type="button" class="no">はじめから見る</button>';
    box.querySelector('small').textContent = label(k);
    D.body.appendChild(box);
    var done = function () { box.remove(); };
    box.querySelector('.go').onclick = function () { done(); try { if (typeof NK !== 'undefined' && NK.audio && NK.audio.unlock) NK.audio.unlock(); } catch (e) { } try { go(); } catch (e) { console.error(e); } try { if (window.gtag) gtag('event', 'card_resume', { card: dir, at: k }); } catch (e) { } };
    box.querySelector('.no').onclick = done;
  }
  // 読み込みが終わり、物語が始まったら（最初の場面のうちに）たずねる
  var n = 0;
  (function wait() {
    var K = (typeof NK !== 'undefined') ? NK : null, X = K && K.story, ld = D.getElementById('load');
    var ready = X && X.scene && (!ld || ld.hidden || ld.classList.contains('out'));
    if (ready) { if (X.scene === '1' || X.scene === '0') setup(X); else setup0(X); return; }
    if (n++ < 240) setTimeout(wait, 250);
  })();
  // 最初の場面でなかったとき（手紙から直接など）は、覚えるだけにする
  function setup0(X) { var a = load; load = function () { return null; }; setup(X); load = a; }
})();
