/* 言葉の切りかえ。ja=大人用の日本語（もとの文） k=子供用（ひらがな） en zh ko es fr
   js/lang/○○.js に「もとの日本語: 訳」の表がある。表にない文は、もとの日本語のまま出る */
'use strict';
{
const LIST=[['ja','日本語'],['k','ひらがな'],['en','English'],['zh','中文'],['ko','한국어'],['es','Español'],['fr','Français']],IDS=LIST.map(a=>a[0]),$=i=>document.getElementById(i);
NK.L={};NK.lang='ja';NK.gaikoku=()=>NK.lang!=='ja'&&NK.lang!=='k';
NK.t=(s,o)=>{const d=NK.L[NK.lang];let r=s;if(d&&typeof s==='string'){const v=d[s];if(v!==undefined)r=v}if(NK.rec&&typeof s==='string')NK.rec(s);return o?r.replace(/\{(\w+)\}/g,(m,k)=>k in o?o[k]:m):r};
/* 黒板の書体。中国語と韓国語は、スマホに入っている書体を使う */
NK.fude=()=>({zh:'"Kaiti SC","STKaiti","KaiTi","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif',ko:'"Apple SD Gothic Neo","Noto Sans KR","Noto Sans CJK KR","Malgun Gothic",sans-serif'})[NK.lang]||'"NK Klee",serif';
/* 読む速さ：英語などは1字が軽く、ひらがなだけの文は少し長めに見せる */
NK.hayasa=()=>({ja:.17,k:.19,zh:.26,ko:.18})[NK.lang]||.075;
/* 画面に最初から書いてある文。送る画面（#form）は日本語だけ */
let koko=null;const atsume=()=>{koko=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(!n.nodeValue.trim()||p.closest('script,style,#form,#kyoyu,.kotoba,#at,#mkl,#stage'))continue;koko.push([n,0,n.nodeValue.trim()])}for(const e of document.querySelectorAll('[aria-label],[placeholder]'))if(!e.closest('#form')&&!e.closest('.kotoba'))for(const a of['aria-label','placeholder'])if(e.hasAttribute(a))koko.push([e,a,e.getAttribute(a)])};
const haru=()=>{if(!koko)atsume();for(const[n,a,s]of koko)if(a)n.setAttribute(a,NK.t(s));else if(n.isConnected)n.nodeValue=NK.t(s);document.documentElement.lang=NK.lang==='k'?'ja':NK.lang==='zh'?'zh-Hans':NK.lang;document.body.dataset.l=NK.lang;for(const b of document.querySelectorAll('[data-lg]'))b.setAttribute('aria-checked',b.dataset.lg===NK.lang)};
const yomu=l=>l==='ja'||NK.L[l]?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='js/lang/'+l+'.js';s.onload=()=>NK.L[l]?r():j();s.onerror=j;document.head.append(s)});
/* もどり値：かえられたら true。読めない時は、今の言葉のまま */
NK.kaeru=async(l,nokosu)=>{if(!IDS.includes(l))return false;try{await yomu(l)}catch(e){return false}NK.lang=l;haru();if(nokosu)try{localStorage.setItem('ns-lang',l)}catch(e){}NK.kaeta&&NK.kaeta();return true};
/* はじめの言葉：リンクの ?l=en → 前に選んだ言葉 → スマホの言葉（日本語なら大人用） */
NK.hajimeKotoba=async()=>{for(const box of document.querySelectorAll('.kotoba'))for(const[l,n]of LIST){const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.lg=l;b.lang=l==='k'?'ja':l==='zh'?'zh-Hans':l;b.textContent=n;b.onclick=()=>NK.erabu(l);box.append(b)}
 let l=(location.search.match(/[?&]l=(\w+)/)||[])[1];if(!IDS.includes(l)){l='';try{l=localStorage.getItem('ns-lang')||''}catch(e){}}if(!IDS.includes(l)){const c=(navigator.language||'ja').slice(0,2);l=c==='ja'||IDS.includes(c)&&c.length===2?c:'en'}if(!await NK.kaeru(l))haru()};
NK.erabu=async l=>{const mae=NK.lang;if(await NK.kaeru(l,true)&&mae!==l&&$('load').hidden)NK.story.yarinaosu()};
}
