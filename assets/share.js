/* 家じまい123：各カードに（2026-12-30 改：置き場所をカードごとに決め、ほかのボタンと重なったら自動でよける）「このカードを紹介する」（X・Facebook・Threads・LINE・スマホの共有・リンクのコピー）を付ける 2026-12-30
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
    + '#iej-share p.br{margin:12px 0 0;font-size:13px;line-height:1.7;color:#333}#iej-share p.br a{color:#1f6b45;font-weight:700}#iej-share .cl{display:block;width:100%;margin-top:12px;min-height:46px;border-radius:12px;border:1px solid #ccc;background:#f4f4f4;color:#222;font:700 15px sans-serif;cursor:pointer}';
  // 置き場所：tl＝左上 tr＝右上 br＝右下 bl＝左下 tc＝上の中央。全カードの各場面で、ほかのボタンと重ならない所を調べて決めた（2026-12-30）
  var PL = { tl: 'top:calc(env(safe-area-inset-top,0px) + 10px);left:calc(env(safe-area-inset-left,0px) + 10px);right:auto;bottom:auto;transform:none',
    tr: 'top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);left:auto;bottom:auto;transform:none',
    br: 'bottom:calc(env(safe-area-inset-bottom,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);top:auto;left:auto;transform:none',
    bl: 'bottom:calc(env(safe-area-inset-bottom,0px) + 10px);left:calc(env(safe-area-inset-left,0px) + 10px);top:auto;right:auto;transform:none',
    tc: 'top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;right:auto;bottom:auto;transform:translateX(-50%)' };
  var POS = {"omochi": "bl", "neko-ehon": "tl", "neko-ehon-2": "tl", "neko-ehon-3": "tl", "neko-ehon-4": "tl", "neko-ehon-5": "tl", "neko-ehon-6": "tl", "neko-ehon-7": "tl", "neko-ehon-8": "tl", "neko-ehon-9": "tl", "neko-ehon-10": "tl", "neko-ehon-11": "tl", "neko-ehon-12": "tl", "neko-ehon-13": "tl", "neko-ehon-14": "tl", "neko-ehon-15": "tl", "neko-ehon-16": "tl", "neko-ehon-17": "tl", "neko-ehon-18": "tl", "neko-ehon-19": "tl", "neko-ehon-20": "tl", "neko-ehon-21": "tl", "neko-ehon-22": "tl", "neko-ehon-23": "tl", "neko-ehon-24": "tl", "neko-ehon-25": "tl", "neko-ehon-26": "tl", "neko-ehon-27": "tl", "neko-ehon-28": "tl", "neko-ehon-29": "tl", "neko-ehon-30": "tl", "neko-himiko": "tl", "neko-shikotei": "tl", "neko-hangul": "tl", "neko-london": "tl", "neko-taishi": "tl", "neko-taika": "tl", "neko-daibutsu": "tl", "neko-murasaki": "tl", "neko-genji": "tl", "neko-kojiki1": "tl", "ashiato-neko": "bl", "birthday": "tl", "birthday-waltz": "tl", "candle": "br", "hanbun-no-e": "tl", "hatsuhinode-2027": "br", "hitsuji-2027": "br", "hitsuji-nenga": "br", "hoshi-nenga": "tl", "itodenwa": "br", "kaiun-2027": "tl", "keito-hitsuji": "tl", "kinenshashin": "br", "koneko-nenga": "br", "kumori-mado": "tl", "michi-neko": "tl", "mikan": "br", "neko-bijutsukan": "br", "neko-choco": "br", "neko-eki": "tl", "neko-haha": "br", "neko-hashi": "br", "neko-hina": "br", "neko-mamemaki": "br", "neko-mirai": "tl", "neko-naisho": "br", "neko-tegami": "br", "neko-uragawa": "br", "nenga-neko": "br", "nenmatsu-neko": "br", "nidomiru": "br", "okurimono": "br", "otoshimono-neko": "tl", "oyasumi-machi": "tl", "red-thread": "br", "renshu-neko": "tl", "senaka-neko": "tl", "sora-neko": "tc", "thanks-cat": "br", "tobidasu-nenga": "br", "tobira-neko": "bl", "toshikoshi": "tl", "toshikoshi-2026": "br", "ushiromuki-neko": "tl", "xmas": "tl", "xmas-kuma": "tl", "yukidama-hitsuji": "tl"};
  var HIDE = { 'neko-ehon': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-2': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-3': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-4': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-5': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-6': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-7': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-8': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-9': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-10': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-11': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-12': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-13': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-14': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-15': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-16': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-17': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-18': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-19': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-20': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-21': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-22': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-23': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-24': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-25': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-26': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-27': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-28': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-29': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-30': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-himiko': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-shikotei': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-hangul': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-london': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-taishi': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-taika': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-daibutsu': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-murasaki': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-genji': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-kojiki1': /(^|\s)(yomu|asobi)(\s|$)/ };
  var first = POS[dir] || 'tl', ORDER = [first].concat(['tl', 'tr', 'br', 'bl', 'tc'].filter(function (k) { return k !== first; })), cur = '';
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
    + '</div><p class="br">家族が集まるときに：<a href="/omoide/" target="_blank" rel="noopener">思い出の品の台帳</a>・<a href="/tetsuzuki/" target="_blank" rel="noopener">手続きのしおり</a>（どちらも無料）</p><button type="button" class="cl">閉じる</button></div>';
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
  function place(k) { cur = k; b.style.cssText = PL[k] + ';display:flex'; }
  // ボタンの下に、押せるもの（カードのボタンなど）があるか。画面いっぱいの「タップで開く」は数えない
  function covered() {
    var r = b.getBoundingClientRect(); if (!r.width) return false;
    var vw = innerWidth, vh = innerHeight, pts = [[r.left + 3, r.top + 3], [r.right - 3, r.top + 3], [r.left + 3, r.bottom - 3], [r.right - 3, r.bottom - 3], [(r.left + r.right) / 2, (r.top + r.bottom) / 2]];
    b.style.visibility = 'hidden';
    var hit = pts.some(function (p) {
      var e = D.elementFromPoint(p[0], p[1]); if (!e || sh.contains(e)) return false;
      var t = e.closest('button,a,input,select,textarea,label,[role=button],[onclick]');
      return t && !(t.offsetWidth >= vw * 0.9 && t.offsetHeight >= vh * 0.8);
    });
    b.style.visibility = ''; return hit;
  }
  function sync() {
    if (sh.classList.contains('on')) return;
    var bar = D.getElementById('iej-linebar'); var busy = bar && getComputedStyle(bar).display !== 'none' && bar.getClientRects().length > 0;
    // 物語やゲームの間はかくすカード（表紙の画面だけに出す）
    if (!busy && HIDE[dir] && HIDE[dir].test(D.body.className)) busy = true;
    if (busy) { b.style.display = 'none'; return; }
    if (!cur || b.style.display === 'none') place(cur || first);
    if (!covered()) return;
    // 重なったら、空いている角へ移す。どこも空いていなければ、いったんかくす
    for (var i = 0; i < ORDER.length; i++) { place(ORDER[i]); if (!covered()) return; }
    b.style.display = 'none';
  }
  function start() { D.body.appendChild(b); D.body.appendChild(sh); place(first); sync(); setInterval(sync, 500); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
