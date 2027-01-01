/* 言葉の切りかえ。もとの日本語を見出しにして、lang/ の訳を引く */
'use strict';
{
NK.LANGS=[['ja','日本語'],['en','English'],['zh','简体中文'],['tw','繁體中文'],['ko','한국어'],['es','Español'],['fr','Français'],['pt','Português'],['de','Deutsch'],['id','Bahasa Indonesia'],['vi','Tiếng Việt'],['hi','हिन्दी'],['ar','العربية']];
const HL={tw:'zh-Hant',zh:'zh-Hans'},ORG=new WeakMap();NK.lang='ja';NK.yomi='';NK.DIC={};NK.miss=new Set();let D=null;
NK.t=(s,v)=>{let r=s;if(D){if(D[s]!==undefined)r=D[s];else NK.miss.add(s)}return v?r.replace(/\{(\w+)\}/g,(m,k)=>v[k]!==undefined?v[k]:m):r};
NK.font=()=>NK.lang==='ja'?'"NK Kiwi","NK Klee",sans-serif':'"Hiragino Maru Gothic ProN","SF Pro Rounded",ui-rounded,system-ui,"Noto Sans","Noto Sans CJK SC",sans-serif';
/* 日本語の読み方：''=こども（ひらがな）　'k'=おとな（漢字入り。lang/jk.js） */
const load=k=>k==='ja'||NK.DIC[k]?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src='lang/'+k+'.js';s.onload=()=>r();s.onerror=()=>r();document.head.append(s)});
NK.setLang=async k=>{const q=k==='ja'&&NK.yomi==='k'?'jk':k;await load(q);if(k!=='ja'&&!NK.DIC[k])k='ja';NK.lang=k;D=null;const w=NK.DIC[k==='ja'?q:k];if(w){D={};NK.SRC.forEach((s,i)=>D[s]=w[i])}try{localStorage.setItem('eh-lang',k)}catch(e){}};
NK.setYomi=(y,oboe)=>{NK.yomi=y;if(oboe)try{localStorage.setItem('eh-yomi',y||'h')}catch(e){}return NK.lang==='ja'?NK.setLang('ja'):Promise.resolve()};
/* 使っている端末の言葉に合わせる。選んだことがあれば、そちらを優先 */
NK.initLang=()=>{let y='';try{y=localStorage.getItem('eh-yomi')||''}catch(e){}NK.yomiSet=!!y;NK.yomi=y==='k'?'k':'';let k='';try{k=localStorage.getItem('eh-lang')||''}catch(e){}if(!NK.LANGS.some(l=>l[0]===k)){k='en';for(const x of navigator.languages||[navigator.language||'ja']){const l=x.toLowerCase(),q=/^zh/.test(l)?(/hant|tw|hk|mo/.test(l)?'tw':'zh'):l.slice(0,2);if(NK.LANGS.some(a=>a[0]===q)){k=q;break}}}return NK.setLang(k)};
/* 画面の決まった文字を、入れかえる */
NK.apply=()=>{const R=document.documentElement;R.lang=HL[NK.lang]||NK.lang;R.dir=NK.lang==='ar'?'rtl':'ltr';R.dataset.y=NK.lang==='ja'?NK.yomi:'';for(const e of document.querySelectorAll('[data-i]')){if(!ORG.has(e))ORG.set(e,e.textContent);e.textContent=NK.t(ORG.get(e))}for(const e of document.querySelectorAll('[data-p]'))e.placeholder=NK.t(e.dataset.p);
  for(const[i,s]of[['oKot','過ちて改めざる、是を過ちと謂う。'],['oSrc','『論語』孔子の ことば']]){const e=document.getElementById(i);if(!ORG.has(e))ORG.set(e,[...e.childNodes]);if(NK.lang==='ja')e.replaceChildren(...ORG.get(e));else e.textContent=NK.t(s)}
  document.getElementById('txt').dataset.n=NK.t('つぎへ')+(NK.lang==='ar'?' ◀':' ▶');document.getElementById('geN').textContent=NK.LANGS.find(l=>l[0]===NK.lang)[1];document.title=NK.t('金のさかなと、ちいさなうそ');document.getElementById('aite').classList.toggle('noY',NK.lang!=='ja')};
}
