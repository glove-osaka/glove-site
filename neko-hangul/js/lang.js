/* 言葉の切りかえ。もとの日本語を見出しにして、lang/ の訳を引く */
'use strict';
{
NK.LANGS=[['ja','日本語'],['en','English'],['zh','简体中文'],['ko','한국어'],['es','Español'],['fr','Français'],['pt','Português']];
const HL={tw:'zh-Hant',zh:'zh-Hans'},ORG=new WeakMap();NK.lang='ja';NK.yomi='';NK.DIC={};NK.miss=new Set();let D=null;
NK.t=(s,v)=>{let r=s;if(D){if(D[s]!==undefined)r=D[s];else NK.miss.add(s)}return v?r.replace(/\{(\w+)\}/g,(m,k)=>v[k]!==undefined?v[k]:m):r};
NK.font=()=>NK.lang==='ja'?'"NK Kiwi","NK Klee","NK Han",sans-serif':'"Hiragino Maru Gothic ProN","SF Pro Rounded",ui-rounded,system-ui,"Noto Sans","Noto Sans CJK SC",sans-serif';
/* 絵や札の中の字：ほかの言葉は、幅と高さに入るまで 行を分け、字を小さくする */
NK.gyo=(g,s,w,h,fm,wt=500)=>{const cj=NK.lang==='zh',W=s.replace(/\n/g,' ').split(cj?/(?=[^，。！？：；”》」）、])/:/ +/),j=cj?'':' ',M=x=>g.measureText(x).width;const wr=w=>{const L=[];let c='';for(const x of W){const n=c?c+j+x:x;if(c&&M(n)>w){L.push(c);c=x}else c=n}L.push(c);return L};let f=fm,L;for(;f>8;f*=.95){g.font=`${wt} ${f}px ${NK.font()}`;L=wr(w);if(L.length*f*1.2<=h&&Math.max(...L.map(M))<=w)break}
  /* 行の長さをそろえる（最後の行に1字だけ残さない） */if(L.length>1)for(let q=w*.96;q>w*.4;q*=.96){const N=wr(q);if(N.length>L.length||Math.max(...N.map(M))>w)break;L=N}return{L,f}};
NK.kaku9=(g,s,x,y,w,h,fm,wt)=>{const r=NK.gyo(g,s,w,h,fm,wt);r.L.forEach((l,i)=>g.fillText(l,x,y+(i-(r.L.length-1)/2)*r.f*1.2))};
/* 日本語の読み方：''=こども（ひらがな）　'k'=おとな（漢字入り。lang/jk.js） */
const load=k=>k==='ja'||NK.DIC[k]?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src='lang/'+k+'.js';s.onload=()=>r();s.onerror=()=>r();document.head.append(s)});
NK.setLang=async k=>{if(!NK.LANGS.some(l=>l[0]===k))k='ja';if(k!=='ja'){await load(k);if(!NK.DIC[k])k='ja'}NK.lang=k;D=k!=='ja'?NK.DIC[k]:NK.yomi==='k'?NK.JK:null;try{localStorage.setItem('eh-lang',k)}catch(e){}};
NK.setYomi=(y,oboe)=>{NK.yomi=y;if(oboe)try{localStorage.setItem('eh-yomi',y||'h')}catch(e){}return NK.lang==='ja'?NK.setLang('ja'):Promise.resolve()};
/* 使っている端末の言葉に合わせる。選んだことがあれば、そちらを優先 */
NK.initLang=()=>{let y='';try{y=localStorage.getItem('eh-yomi')||''}catch(e){}NK.yomiSet=!!y;NK.yomi=y==='k'?'k':'';let k='';try{k=localStorage.getItem('eh-lang')||''}catch(e){}if(!NK.LANGS.some(l=>l[0]===k)){k='en';for(const x of navigator.languages||[navigator.language||'ja']){const l=x.toLowerCase(),q=/^zh/.test(l)?'zh':l.slice(0,2);if(NK.LANGS.some(a=>a[0]===q)){k=q;break}}}return NK.setLang(k)};
/* 画面の決まった文字を、入れかえる */
NK.apply=()=>{const R=document.documentElement;R.lang=HL[NK.lang]||NK.lang;R.dir=NK.lang==='ar'?'rtl':'ltr';R.dataset.y=NK.lang==='ja'?NK.yomi:'';for(const e of document.querySelectorAll('[data-i]')){if(!ORG.has(e))ORG.set(e,e.textContent);e.textContent=NK.t(ORG.get(e))}for(const e of document.querySelectorAll('[data-p]'))e.placeholder=NK.t(e.dataset.p);
  /* ふりがな付きの日本語は、ほかの言葉では普通の文にする */for(const e of document.querySelectorAll('[data-r]')){if(!ORG.has(e))ORG.set(e,[...e.childNodes]);if(NK.lang==='ja')e.replaceChildren(...ORG.get(e));else e.textContent=NK.t(e.dataset.r)}
  document.getElementById('txt').dataset.n=NK.t('つぎへ')+(NK.lang==='ar'?' ◀':' ▶');document.getElementById('geN').textContent=NK.LANGS.find(l=>l[0]===NK.lang)[1];document.title=NK.t(NK.EP.title);document.getElementById('aite').classList.toggle('noY',NK.lang!=='ja')};
}
/* 絵の中の字：ほかの言葉では、書体を替え、入りきらない時は 字を小さくするか、行を分ける */
{const P=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText']){const o=P[k];P[k]=function(s,x,y,mw){s=String(s);if(NK.lang==='ja'||[...s].length<2||this.__n)return mw===undefined?o.call(this,s,x,y):o.call(this,s,x,y,mw);const f0=this.font,m=/([\d.]+)px/.exec(f0),f=m?+m[1]:10,W=this.canvas.width,H=this.canvas.height,ma=this.getTransform().a||1,wt=(/^(\d+)/.exec(f0)||[0,500])[1],w=(mw||(this.textAlign==='center'?2*Math.min(x,W/ma-x)*.93:W/ma-x));this.font=`${wt} ${f}px ${NK.font()}`;if(this.measureText(s).width<=w)o.call(this,s,x,y);else{let q=f,L=[s];for(;q>f*.62&&this.measureText(s).width>w;){q*=.95;this.font=`${wt} ${q}px ${NK.font()}`}if(this.measureText(s).width>w){const r=NK.gyo(this,s,w,Math.max(f*1.25,Math.min(f*2.6,2*Math.min(y,H/ma-y)*.94)),f*.8,wt);q=r.f;L=r.L;this.font=`${wt} ${q}px ${NK.font()}`}L.forEach((l,i)=>o.call(this,l,x,y+(i-(L.length-1)/2)*q*1.16))}this.font=f0}}}
