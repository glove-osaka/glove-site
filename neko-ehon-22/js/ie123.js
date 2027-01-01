/* 家じまい123の標準部品：利用数の計測／LINEで送る時の短いリンク／「紹介する」ボタン。
   ・iejimai123.jp の上でだけ動く。確認用の画面では何もしない
   ・計測には、名前や文章が入る # 以降を送らない
   ・短いリンクは「LINEで送る」を押した時だけ作る（書いている途中の文章は送らない）。作れない時は、長いリンクのまま送る */
'use strict';
(()=>{
if(!/(^|\.)iejimai123\.jp$/.test(location.hostname)||window.__ie123)return;window.__ie123=1;
const card=location.pathname.split('/')[1]||'',D=document,add=(src,o)=>{const s=D.createElement('script');s.src=src;Object.assign(s,o||{});D.head.append(s)};
/* ── 利用数の計測 ── */
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
gtag('js',new Date());gtag('config','G-SNP2M55C5M',{page_location:location.origin+location.pathname+location.search.replace(/[?&]ag=[^&]*/,''),page_title:D.title});
gtag('event','card_open',{card,received:/^#(c-|2)/.test(location.hash)?'yes':'no',make:location.hash==='#make'?'yes':'no'});
add('https://www.googletagmanager.com/gtag/js?id=G-SNP2M55C5M',{async:true});
/* ── 短いリンク ── */
const C={},P={},parts=h=>{let u;try{u=new URL(h)}catch(e){return null}if(u.hostname!=='line.me'||!/^\/R\/share/.test(u.pathname))return null;const t=u.searchParams.get('text')||'',m=t.match(/https:\/\/iejimai123\.jp\/[a-z0-9-]+\/[^\s]*#[^\s]+/);if(!m)return null;const R=t.split(m[0]).join('').replace(/\n{2,}/g,'\n').trim();return{L:m[0],K:m[0]+'|'+R,R,make:s=>'https://line.me/R/share?text='+encodeURIComponent(s===m[0]?t:s)}};
const shorten=p=>P[p.K]=P[p.K]||Promise.race([fetch('/api/s.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({u:p.L,t:p.R})}).then(r=>r.json()).then(j=>j&&j.ok&&j.url?C[p.K]=j.url:p.L),new Promise(r=>setTimeout(()=>r(p.L),2500))]).catch(()=>p.L).then(s=>{if(s===p.L)delete P[p.K];return s});
D.addEventListener('click',e=>{const a=e.target&&e.target.closest&&e.target.closest('a[href^="https://line.me/R/"]');if(!a||e.defaultPrevented)return;gtag('event','card_line',{card});const p=parts(a.href);if(!p)return;e.preventDefault();if(C[p.K])window.open(p.make(C[p.K]),'_blank','noopener');else shorten(p).then(s=>location.href=p.make(s))});
/* ── 紹介する（X・Facebook など）。サイト共通の部品を読む ── */
add('/assets/share.js?v=20261230a',{defer:true});
})();
