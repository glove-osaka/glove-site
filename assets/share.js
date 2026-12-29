/* 家じまい123：各カードに「このカードを紹介する」（X・Facebook・Threads・LINE・スマホの共有・リンクのコピー）を付ける 2026-12-30
   ・共有するのはカードの紹介ページ（/カード名/）だけ。受け取った手紙の中身（#以降）は共有しない
   ・作る画面を開いている間（下に「LINEで送る」が出ている間）はかくす */
(function () {
  if (window.__iejShare) return; window.__iejShare = 1;
  var D = document, dir = (location.pathname.split('/')[1] || ''); if (!dir) return;
  var base = location.origin + '/' + dir + '/';
  function title() { return (D.title || '').replace(/\s*[｜|].*$/, '').trim() || '家じまい123のWEBカード'; }
  function url(src) { return base + '?utm_source=' + src + '&utm_medium=social&utm_campaign=card_share'; }
  function text() { return '普段は言えない「ありがとう」や「ごめんね」を、動くカードで届けられます。\n『' + title() + '』'; }
  function track(n) { try { if (window.gtag) gtag('event', 'card_share', { card: dir, network: n }); } catch (e) { } }
  var css = D.createElement('style');
  css.textContent = '#iej-share-btn{position:fixed;right:calc(env(safe-area-inset-right,0px) + 10px);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:2147482990;height:40px;padding:0 14px 0 11px;border-radius:20px;border:1px solid rgba(255,255,255,.35);background:rgba(20,20,20,.62);color:#fff;font:700 13px/40px sans-serif;letter-spacing:.04em;display:flex;align-items:center;gap:6px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:0 3px 12px rgba(0,0,0,.3);-webkit-tap-highlight-color:transparent}'
    + '#iej-share-btn svg{width:17px;height:17px}'
    + '#iej-share{position:fixed;inset:0;z-index:2147483100;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45)}'
    + '#iej-share.on{display:flex}'
    + '#iej-share .pn{width:min(100%,460px);box-sizing:border-box;background:#fff;color:#222;border-radius:18px 18px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px);font:15px/1.6 sans-serif;text-align:left}'
    + '#iej-share h2{margin:0 0 4px;font-size:17px}#iej-share p{margin:0 0 12px;font-size:12.5px;color:#555}'
    + '#iej-share .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'
    + '#iej-share .gr a,#iej-share .gr button{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:12px;border:0;font:700 14px/1.2 sans-serif;color:#fff;text-decoration:none;cursor:pointer;text-align:center;padding:4px}'
    + '#iej-share .x{background:#000}#iej-share .fb{background:#1877F2}#iej-share .th{background:#101010}#iej-share .ln{background:#06C755}#iej-share .ot{background:#5b6470}#iej-share .cp{background:#1f7a4d}'
    + '#iej-share .cl{display:block;width:100%;margin-top:12px;min-height:46px;border-radius:12px;border:1px solid #ccc;background:#f4f4f4;color:#222;font:700 15px sans-serif;cursor:pointer}';
  // カードの画面にあるボタンと重ならない位置（ふつうは右上）
  var POS = { 'neko-mirai': 'right:auto;left:calc(env(safe-area-inset-left,0px) + 10px)', 'kaiun-2027': 'top:calc(env(safe-area-inset-top,0px) + 62px)', 'nenga-neko': 'top:calc(env(safe-area-inset-top,0px) + 62px)', 'nenmatsu-neko': 'top:calc(env(safe-area-inset-top,0px) + 62px)' };
  if (POS[dir]) css.textContent += '#iej-share-btn{' + POS[dir] + '}';
  D.head.appendChild(css);
  var b = D.createElement('button'); b.type = 'button'; b.id = 'iej-share-btn'; b.setAttribute('aria-label', 'このカードを紹介する');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/></svg>紹介する';
  var sh = D.createElement('div'); sh.id = 'iej-share'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', 'このカードを紹介する');
  sh.innerHTML = '<div class="pn"><h2>このカードを紹介する</h2><p>カードの紹介ページを共有します。受け取った手紙の中身やお名前は共有されません。</p><div class="gr">'
    + '<a class="x" data-n="x" target="_blank" rel="noopener">X</a>'
    + '<a class="fb" data-n="facebook" target="_blank" rel="noopener">Facebook</a>'
    + '<a class="th" data-n="threads" target="_blank" rel="noopener">Threads</a>'
    + '<a class="ln" data-n="line" target="_blank" rel="noopener">LINE</a>'
    + '<button type="button" class="ot" data-n="native">そのほか<br>（インスタ等）</button>'
    + '<button type="button" class="cp" data-n="copy">リンクを<br>コピー</button>'
    + '</div><button type="button" class="cl">閉じる</button></div>';
  function fill() {
    var t = text();
    sh.querySelector('.x').href = 'https://x.com/intent/post?text=' + encodeURIComponent(t + '\n#WEBカード') + '&url=' + encodeURIComponent(url('x'));
    sh.querySelector('.fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url('facebook'));
    sh.querySelector('.th').href = 'https://www.threads.net/intent/post?text=' + encodeURIComponent(t + '\n' + url('threads'));
    sh.querySelector('.ln').href = 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(url('line_share')) + '&text=' + encodeURIComponent(t);
  }
  function open() { fill(); sh.classList.add('on'); track('open'); }
  function close() { sh.classList.remove('on'); }
  b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
  sh.addEventListener('click', function (e) {
    if (e.target === sh || e.target.classList.contains('cl')) { close(); return; }
    var a = e.target.closest('[data-n]'); if (!a) return;
    var n = a.dataset.n; track(n);
    if (n === 'native') {
      e.preventDefault();
      if (navigator.share) navigator.share({ title: title(), text: text(), url: url('native') }).catch(function () { });
      else { n = 'copy'; }
    }
    if (n === 'copy') {
      e.preventDefault();
      var u = url('copy'), done = function () { a.innerHTML = 'コピー<br>しました'; setTimeout(function () { a.innerHTML = 'リンクを<br>コピー'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(done, function () { prompt('このリンクをコピーしてください', u); });
      else prompt('このリンクをコピーしてください', u);
    }
  });
  // 作る画面（下の「LINEで送る」）が出ている間はかくす
  function sync() { var bar = D.getElementById('iej-linebar'); var busy = bar && bar.style.display !== 'none' && bar.offsetParent !== null; b.style.display = busy ? 'none' : 'flex'; }
  function start() { D.body.appendChild(b); D.body.appendChild(sh); sync(); setInterval(sync, 600); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
