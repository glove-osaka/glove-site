/* 家じまい123：案内係「える」（第1期）
   ・表示するページ：トップページとサービスのページだけ
   ・ページを開いて20〜30秒後、またはページの半分まで読んだら1回だけ声をかける。閉じたらその日は声をかけない
   ・返事が止まったら、ページを開いている間に1回だけ追いメッセージ
   ・公開前のテスト中は、アドレスの最後に ?eru=1 を付けたときだけ動く（ERU_LIVE を true にすると全員に表示） */
(function () {
  'use strict';
  var ERU_LIVE = false;
  if (window.__eru) return; window.__eru = 1;
  var D = document, W = window;
  function store(t, k, v) { try { var s = t === 's' ? sessionStorage : localStorage; if (v === undefined) return s.getItem(k); s.setItem(k, v); } catch (e) { return null; } }
  if (/[?&]eru=1/.test(location.search)) store('s', 'eru-test', '1');
  if (/[?&]eru=0/.test(location.search)) store('s', 'eru-test', '');
  if (!ERU_LIVE && store('s', 'eru-test') !== '1') return;

  var p = location.pathname.replace(/index\.html$/, '');
  var kind = (p === '/' || p === '') ? 'top' : (/^\/services\//.test(p) ? 'service' : '');
  if (!kind) return;

  var src = (D.currentScript && D.currentScript.src) || '';
  var ROOT = src.replace(/assets\/eru\.js.*$/, '');
  var API = ROOT + 'api/eru.php';
  var IMG = ROOT + 'assets/eru/';
  var LINE = 'https://lin.ee/U8w26AP', TEL = 'tel:0120659470', FORM = ROOT + 'contact/';
  function jstHour() { try { return +new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', hour: 'numeric', hour12: false }).format(new Date()).replace(/\D/g, ''); } catch (e) { return new Date().getHours(); } }
  var night = (function () { var h = jstHour(); return h >= 18 || h < 10; })();
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var sid = store('s', 'eru-sid'); if (!sid) { sid = 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); store('s', 'eru-sid', sid); }
  var page = p + (D.title ? ' ' + D.title.split('｜')[0].slice(0, 40) : '');

  var OPEN = {
    top: { t: 'こんにちは、案内係の「える」です。何から考えればいいか分からなくても大丈夫です。いまの状況に近いものはありますか。', c: ['ご本人のこと', 'ご家族（親）のこと', 'まだ決めていない'] },
    service: { t: 'このページをご覧ですね。片付けで気になっていることはありますか。', c: ['何から始めるか', '費用の考え方', '買取できるもの'] }
  }[kind];
  var NIGHT = 'いまは受付時間外（10時〜18時）ですが、このままお話しいただけます。担当からのお返事は、翌朝10時以降になります。';

  /* ---------- 見た目 ---------- */
  var css = '' +
    '.eru-l{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:121;width:64px;height:64px;border-radius:50%;border:3px solid #fff;background:#f6f1e6 url(' + IMG + 'eru-face.webp) center/cover no-repeat;box-shadow:0 6px 20px rgba(0,0,0,.28);cursor:pointer;padding:0}' +
    '.eru-l span{position:absolute;left:50%;bottom:-10px;transform:translateX(-50%);background:#2b4a3e;color:#fff;font-size:12px;font-weight:700;border-radius:99px;padding:1px 8px;white-space:nowrap}' +
    '@media (max-width:760px){body.has-telbar .eru-l{bottom:calc(146px + env(safe-area-inset-bottom,0px))}}' +
    '.eru-b{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(160px + env(safe-area-inset-bottom,0px));z-index:122;width:min(370px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 200px));display:flex;flex-direction:column;background:#fffdf8;border:2px solid #2b4a3e;border-radius:16px;box-shadow:0 12px 34px rgba(0,0,0,.25);font-size:17px;line-height:1.65;color:#222;overflow:hidden}' +
    '@media (max-width:760px){body.has-telbar .eru-b{bottom:calc(220px + env(safe-area-inset-bottom,0px));max-height:calc(100vh - 260px)}}' +
    '.eru-b[hidden]{display:none}' +
    '.eru-h{display:flex;align-items:center;gap:10px;padding:8px 10px;background:#2b4a3e;color:#fff;font-weight:700}' +
    '.eru-h img{width:40px;height:40px;border-radius:50%;background:#f6f1e6}' +
    '.eru-h b{flex:1;font-size:16px}.eru-x{background:none;border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:4px 8px}' +
    '.eru-m{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px}' +
    '.eru-a,.eru-u{max-width:88%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-break:break-word}' +
    '.eru-a{background:#f1ece0;align-self:flex-start;border-top-left-radius:4px}.eru-u{background:#2b4a3e;color:#fff;align-self:flex-end;border-top-right-radius:4px}' +
    '.eru-n{font-size:14px;color:#6b5a3a;background:#fbf3df;border-radius:8px;padding:6px 10px}' +
    '.eru-c{display:flex;flex-wrap:wrap;gap:8px}.eru-c button{border:2px solid #2b4a3e;background:#fff;color:#2b4a3e;border-radius:99px;padding:6px 14px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}' +
    '.eru-e{display:grid;gap:8px}.eru-e a{display:block;text-align:center;border-radius:10px;padding:10px;font-weight:700;text-decoration:none;font-size:16px}' +
    '.eru-e .f{background:#c09a4d;color:#222}.eru-e .l{background:#06c755;color:#fff}.eru-e .t{background:#fff;color:#2b4a3e;border:2px solid #2b4a3e}' +
    '.eru-i{display:flex;gap:6px;padding:8px;border-top:1px solid #e5dccb;background:#fff}.eru-i input{flex:1;min-width:0;font:inherit;font-size:16px;padding:8px 10px;border:1px solid #bbb;border-radius:10px}' +
    '.eru-i button{background:#2b4a3e;color:#fff;border:0;border-radius:10px;padding:0 14px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}' +
    '.eru-w{font-size:13px;color:#777;padding:0 12px 8px;background:#fff}' +
    '.eru-dots{align-self:flex-start;color:#888}';
  var st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  var L = D.createElement('button'); L.className = 'eru-l'; L.type = 'button'; L.setAttribute('aria-label', '案内係のえるに相談する'); L.innerHTML = '<span>える</span>';
  var B = D.createElement('section'); B.className = 'eru-b'; B.hidden = true; B.setAttribute('aria-label', '案内係える'); B.setAttribute('role', 'dialog');
  B.innerHTML = '<div class="eru-h"><img src="' + IMG + 'eru-face.webp" alt=""><b>案内係 える</b><button type="button" class="eru-x" aria-label="閉じる">×</button></div>' +
    '<div class="eru-m" aria-live="polite"></div>' +
    '<form class="eru-i"><input maxlength="300" placeholder="ここに書いて送れます" aria-label="えるへのメッセージ"><button>送る</button></form>' +
    '<div class="eru-w">お名前やご住所などは、ここには書かなくて大丈夫です。</div>';
  function ready(f) { if (D.body) f(); else D.addEventListener('DOMContentLoaded', f); }
  ready(function () { D.body.appendChild(L); D.body.appendChild(B); });
  var M = B.querySelector('.eru-m'), F = B.querySelector('.eru-i'), I = F.querySelector('input');

  /* ---------- 記録 ---------- */
  function post(o) { o.sid = sid; o.page = page; o.kind = kind; return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o), credentials: 'omit' }).then(function (r) { return r.json(); }); }
  function log(ev, data) { try { post({ act: 'log', ev: ev, data: data || '' }).catch(function () {}); } catch (e) {} }

  /* ---------- 会話 ---------- */
  var hist = [], started = false, greeted = false, followed = false, idleT = 0, busy = false;
  function add(cls, t) { var d = D.createElement('div'); d.className = cls; d.textContent = t; M.appendChild(d); M.scrollTop = M.scrollHeight; return d; }
  function clearChoices() { Array.prototype.forEach.call(M.querySelectorAll('.eru-c'), function (c) { c.remove(); }); }
  function choices(list) {
    clearChoices(); if (!list || !list.length) return;
    var c = D.createElement('div'); c.className = 'eru-c';
    list.forEach(function (t) { var b = D.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = function () { log('choice', t); send(t); }; c.appendChild(b); });
    M.appendChild(c); M.scrollTop = M.scrollHeight;
  }
  function exits() {
    if (M.querySelector('.eru-e')) { M.appendChild(M.querySelector('.eru-e')); M.scrollTop = M.scrollHeight; return; }
    var e = D.createElement('div'); e.className = 'eru-e';
    e.innerHTML = '<a class="f" href="' + FORM + '" data-x="form">相談フォームで送る（24時間受付）</a><a class="l" href="' + LINE + '" target="_blank" rel="noopener" data-x="line">LINEで相談する</a><a class="t" href="' + TEL + '" data-x="tel">電話する 0120-659-470（10時〜18時・年中無休）</a>';
    e.addEventListener('click', function (ev) { var a = ev.target.closest('a'); if (a) log('exit', a.getAttribute('data-x')); });
    M.appendChild(e); M.scrollTop = M.scrollHeight;
  }
  function armIdle() { clearTimeout(idleT); if (followed) return; idleT = setTimeout(function () { if (B.hidden || busy || followed) return; followed = true; add('eru-a', '急がなくて大丈夫です。気になることを選ぶだけでも、お話しできますよ。'); log('followup'); }, 40000); }
  function send(t) {
    t = String(t || '').trim(); if (!t || busy) return;
    clearChoices(); add('eru-u', t); hist.push({ r: 'u', t: t }); busy = true; clearTimeout(idleT);
    var dots = add('eru-dots', '…'); I.value = '';
    post({ act: 'chat', msgs: hist }).then(function (j) {
      dots.remove(); busy = false;
      if (!j || !j.ok) { add('eru-a', 'すみません、うまくお返事できませんでした。下の窓口から、担当にお気軽にご連絡ください。'); exits(); return; }
      add('eru-a', j.reply); hist.push({ r: 'a', t: j.reply });
      choices(j.choices); if (j.exit) exits(); armIdle();
    }).catch(function () { dots.remove(); busy = false; add('eru-a', 'すみません、通信がうまくいきませんでした。下の窓口から、担当にお気軽にご連絡ください。'); exits(); });
  }
  function open(auto) {
    B.hidden = false; L.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true; add('eru-a', OPEN.t); hist.push({ r: 'a', t: OPEN.t });
      add('eru-n', '家じまい123は、売りつけや契約の押しつけはしません。適正な価格の業者をご紹介し、間に立ってサポートする無料の相談窓口です。安心してお話しください。');
      if (night) add('eru-n', NIGHT);
      choices(OPEN.c); armIdle();
    }
    log(auto ? 'greet_show' : 'open');
  }
  function close() { B.hidden = true; L.setAttribute('aria-expanded', 'false'); store('l', 'eru-closed', today()); clearTimeout(idleT); log('close'); }
  L.onclick = function () { if (B.hidden) open(false); else close(); };
  B.querySelector('.eru-x').onclick = close;
  F.onsubmit = function (e) { e.preventDefault(); send(I.value); };
  I.addEventListener('input', function () { clearTimeout(idleT); });

  /* ---------- 声かけ（1回の閲覧で1回だけ／閉じた日は出さない） ---------- */
  function greet() { if (greeted || started) return; greeted = true; if (store('l', 'eru-closed') === today()) return; open(true); }
  setTimeout(greet, 20000 + Math.floor(Math.random() * 10000));
  W.addEventListener('scroll', function onS() {
    var h = D.documentElement; if ((h.scrollTop + W.innerHeight) / Math.max(h.scrollHeight, 1) >= 0.5) { W.removeEventListener('scroll', onS); greet(); }
  }, { passive: true });
})();
