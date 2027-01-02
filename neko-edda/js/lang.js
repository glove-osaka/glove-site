/* 言葉の切りかえ。もとの日本語を見出しにして、lang/ の訳を引く */
'use strict';
{
NK.LANGS=[['ja','日本語'],['en','English'],['zh','简体中文'],['ko','한국어'],['es','Español'],['fr','Français']];
const HL={tw:'zh-Hant',zh:'zh-Hans'},ORG=new WeakMap();NK.lang='ja';NK.yomi='';NK.DIC={};NK.miss=new Set();let D=null;
/* 決まった形の文（あと3つ、〜みならい など）は、部分ごとに訳す */
let RU=null;const hiku=s=>{if(D[s]!==undefined)return D[s];if(!RU)return;let m;
if(m=/^([^]*?)\n（あと ?\{n\}[^）]*）$/.exec(s))return hiku2(m[1])+'\n'+RU['あと'];
if(m=/^だい(\d)もん。\n([^]*)$/.exec(s))return RU['もん'].replace('{n}',m[1])+hiku2(m[2]);
if(m=/^せいかい！\n([^]*)$/.exec(s))return RU['せいかい']+hiku2(m[1]);
if(m=/^(.+) (みならい|がかり|めいじん)$/.exec(s))return RU[m[2]].replace('{t}',hiku2(m[1]));
if(m=/^つぎは 「(.+)」！$/.exec(s))return RU['つぎ'].replace('{t}',hiku2(m[1]));
if(m=/^(\d+)かい つづいた！$/.exec(s))return RU['かい'].replace('{n}',m[1]);
const k=s.replace(/\n/g,'');if(k!==s&&D[k]!==undefined)return D[k]};
const hiku2=s=>{const r=hiku(s);if(r===undefined){NK.miss.add(s);return s}return r};
/* 字の幅：全角を1、英字などを0.55と数える */
NK.hw=s=>{let n=0;for(const c of s)n+=c.charCodeAt(0)<0x2000?.55:1;return n};
/* 長い文を、幅に合わせて行に分ける（絵の中の字用） */
NK.oru=(s,w)=>{if(s.includes('\n')||NK.hw(s)<=w)return s;const S=s.includes(' ')?s.split(' '):[...s],j=s.includes(' ')?' ':'',T=NK.hw(s),n=Math.ceil(T/w),L=[''];for(const a of S){const q=L[L.length-1];if(q&&L.length<n&&NK.hw(q+j+a)>T/n*1.12)L.push(a);else L[L.length-1]=q?q+j+a:a}return L.join('\n')};
NK.t=(s,v)=>{let r=s;if(D){const x=RU||D===NK.JK?hiku(s):D[s];if(x!==undefined)r=x;else NK.miss.add(s)}return v?r.replace(/\{(\w+)\}/g,(m,k)=>v[k]!==undefined?v[k]:m):r};
NK.font=()=>NK.lang==='ja'?'"NK Kiwi","NK Klee",sans-serif':'"Hiragino Maru Gothic ProN","SF Pro Rounded",ui-rounded,system-ui,"Noto Sans","Noto Sans CJK SC",sans-serif';
/* 日本語の読み方：''=こども（ひらがな）　'k'=おとな（漢字入り。lang/jk.js） */
const load=k=>k==='ja'||NK.DIC[k]?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src='lang/'+k+'.js';s.onload=()=>r();s.onerror=()=>r();document.head.append(s)});
NK.setLang=async k=>{if(k!=='ja')await load(k);if(k!=='ja'&&!NK.DIC[k])k='ja';NK.lang=k;D=RU=null;if(k==='ja'){if(NK.yomi==='k')D=NK.JK}else{D=NK.DIC[k].D;RU=NK.DIC[k].R}try{localStorage.setItem('eh-lang',k)}catch(e){}};
NK.setYomi=(y,oboe)=>{NK.yomi=y;if(oboe)try{localStorage.setItem('eh-yomi',y||'h')}catch(e){}return NK.lang==='ja'?NK.setLang('ja'):Promise.resolve()};
/* 使っている端末の言葉に合わせる。選んだことがあれば、そちらを優先 */
NK.initLang=()=>{let y='';try{y=localStorage.getItem('eh-yomi')||''}catch(e){}NK.yomiSet=!!y;NK.yomi=y==='k'?'k':'';let k='';try{k=localStorage.getItem('eh-lang')||''}catch(e){}if(!NK.LANGS.some(l=>l[0]===k)){k=NK.LANGS[1]?'en':'ja';for(const x of navigator.languages||[navigator.language||'ja']){const l=x.toLowerCase(),q=/^zh/.test(l)?(/hant|tw|hk|mo/.test(l)?'tw':'zh'):l.slice(0,2);if(NK.LANGS.some(a=>a[0]===q)){k=q;break}}}return NK.setLang(k)};
/* 画面の決まった文字を、入れかえる */
NK.apply=()=>{const R=document.documentElement;R.lang=HL[NK.lang]||NK.lang;R.dir=NK.lang==='ar'?'rtl':'ltr';R.dataset.y=NK.lang==='ja'?NK.yomi:'';for(const e of document.querySelectorAll('[data-i]')){if(!ORG.has(e))ORG.set(e,e.textContent);e.textContent=NK.t(ORG.get(e))}for(const e of document.querySelectorAll('[data-p]'))e.placeholder=NK.t(e.dataset.p);
  /* ふりがな付きの日本語は、ほかの言葉では普通の文にする */for(const e of document.querySelectorAll('[data-r]')){if(!ORG.has(e))ORG.set(e,[...e.childNodes]);if(NK.lang==='ja')e.replaceChildren(...ORG.get(e));else e.textContent=NK.t(e.dataset.r)}
  document.getElementById('txt').dataset.n=NK.t('つぎへ')+(NK.lang==='ar'?' ◀':' ▶');document.getElementById('geN').textContent=NK.LANGS.find(l=>l[0]===NK.lang)[1];document.title=NK.t(NK.EP.title);document.getElementById('aite').classList.toggle('noY',NK.lang!=='ja')};
}

/* 日本語以外では、絵の中の字も その言葉の書体で書く（アクセント付きの字だけ別の書体になるのを防ぐ）。「"NK Kiwi"」で終わる指定だけが対象 */
(()=>{const P=CanvasRenderingContext2D.prototype,d=Object.getOwnPropertyDescriptor(P,'font');if(d&&d.set)Object.defineProperty(P,'font',{configurable:true,enumerable:d.enumerable,get:d.get,set(v){d.set.call(this,NK.lang!=='ja'?String(v).replace(/"NK Kiwi"$/,()=>NK.font()):v)}})})();
