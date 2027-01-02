/* 「わたしの本」へ もどる ボタン。自分を知るシリーズの 8作品の 結果の画面に、1つだけ 付ける。
   作品の中身は 変えない。読むのは「終わっているか」だけで、どこにも 送らない */
'use strict';
(()=>{
const D=document,K=[['nk-seki',13],['nk-genki',15],['nk-ashiato',12],['nk-udemae',11],['nk-kasa',15],['nk-hoshi',12],['nk-tobira',15],['nk-kagami',10]],w=D.getElementById('hw');if(!w||D.getElementById('modoru-css'))return;
const kazu=()=>K.filter(([k,n])=>{try{const o=JSON.parse(localStorage.getItem(k)||'null');return o&&Array.isArray(o.a)&&o.a.length>=n}catch(e){return false}}).length;
const s=D.createElement('style');s.id='modoru-css';s.textContent='.modoru{display:block;box-sizing:border-box;width:100%;margin:0 0 14px;padding:11px 14px;border-radius:16px;background:linear-gradient(120deg,#7a2e1c,#4a1a10);color:#fff6e0;text-decoration:none;text-align:center;font-size:18px;line-height:1.45}.modoru small{display:block;font-size:15px;color:#ffe08a}';D.head.append(s);
const tsuku=()=>{const h=w.querySelector('.hero');if(!h||w.querySelector('.modoru'))return;const a=D.createElement('a'),m=D.createElement('small'),n=kazu();a.className='modoru';a.href='/neko-jibun/';m.textContent=n>7?'8ページ そろいました':'いま '+n+' / 8 ページ';a.append('「わたしの本」を 開く',m);const z=w.querySelector('.gz')||w.querySelector('.ni2')||h;z.after(a)};
new MutationObserver(tsuku).observe(w,{childList:true});tsuku();
})();
