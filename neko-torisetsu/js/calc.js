/* 採点。答え a は 0（とても）〜4（まったく）。すべて、このスマホの中だけで計算する */
'use strict';
{
const TV={3:3.182,4:2.776,5:2.571,6:2.447,7:2.365,8:2.306,9:2.262,1:12.706,2:4.303};
/* 平均と、答えのゆれから出した 幅（4問の時は80%、ほかは95%）。幅が まん中をまたぐ時は「どちらとも」にする */
const haba=v=>{const n=v.length,m=v.reduce((a,b)=>a+b,0)/n,s=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(n-1)),e=(n===4?1.638:TV[n-1])*Math.max(s,.45)/Math.sqrt(n),p=x=>Math.max(0,Math.min(100,(x-1)*25));return{n,p:p(m),lo:p(m-e),hi:p(m+e),lv:m-e>3?2:m+e<3?0:1}};
/* 遊びの記録から、行動の5つの点（0〜100）。E風船 A分け合い Cブレーキと待つ力 S損への構え O宝さがし */
NK.kodo=(b={},t={})=>{const c=x=>Math.max(0,Math.min(100,Math.round(x))),av=L=>{L=L.filter(x=>x!==null);return L.length?c(L.reduce((a,x)=>a+x,0)/L.length):null},n=x=>typeof x==='number';return[n(b.f)?c((b.f-1)/7*100):null,n(b.w)?c([0,20,40,60,76,90,100][b.w]):null,av([n(b.n)?c(b.n):null,n(t.m)?c(t.m/31*100):null]),n(t.s)?c(100-t.s/15*100):null,n(b.k)?c(b.k):null]};
NK.calc=(ans,ms={},b={},t={})=>{const R={f:[]},ten=q=>q.k>0?5-ans[q.id]:1+ans[q.id],has=q=>ans[q.id]!==undefined;
 for(let f=0;f<7;f++){const Q=NK.Q.filter(q=>q.f===f&&has(q));if(Q.length<4){R.f.push(null);continue}const r=haba(Q.map(ten)),me=v=>v.reduce((a,b)=>a+b,0)/v.length,P=Q.filter(q=>q.k>0).map(ten),M=Q.filter(q=>q.k<0).map(ten);{const m=me(Q.map(ten));r.bara=Q.reduce((a,q)=>a+(ten(q)-m)**2,0)/(Q.length-1)}r.zure=P.length&&M.length?Math.abs(me(P)-me(M)):0;
  /* 根拠：この見立てを、いちばん強く支えた答え */const d=r.p>=50?1:-1;r.why=[...Q].sort((a,b)=>(ten(b)-ten(a))*d).slice(0,2).filter(q=>(ten(q)-3)*d>0).map(q=>q.id);R.f.push(r)}
 const J=[7,8,9].map(f=>{const Q=NK.Q.filter(q=>q.f===f&&has(q));return Q.length===2?Math.round((ten(Q[0])+ten(Q[1])-2)/8*100):null});R.j=J.every(x=>x!==null)?J:null;
 if(R.f[5]&&R.f[6]){const a=R.f[5].lv,b=R.f[6].lv;R.ai=a===1||b===1?'m':a?b?'d':'b':b?'c':'a'}
 /* 答え方の たしかめ */const L=NK.Q.filter(has),T=L.map(q=>ms[q.id]).filter(x=>x>0).sort((a,b)=>a-b);let run=1,mx=1;for(let i=1;i<L.length;i++){run=ans[L[i].id]===ans[L[i-1].id]?run+1:1;mx=Math.max(mx,run)}
 const zu=R.f.slice(0,5).filter(r=>r&&r.zure>1.5).length,hayai=T.length>9&&T[T.length>>1]<900,onaji=mx>=10;/* でたらめに答えると、同じ要素の中で 点が ばらばらになる（実験値：でたらめ 約1.4、ふつう 0.7〜1.0） */const V=R.f.slice(0,5).filter(Boolean),bara=V.length===5&&Math.sqrt(V.reduce((a,r)=>a+r.bara,0)/5)>(L.length>=50?1.22:1.3);R.n=L.length;R.chui=[hayai&&'答えるのが とても早めでした',onaji&&'同じ答えが 長く続きました',(zu>1||bara)&&'似た質問で、答えが 分かれました'].filter(Boolean);R.kaku=R.chui.length?'低め':R.n>=50?'高め':'ふつう';
 R.lv=R.f.slice(0,5).map(r=>r?r.lv:1);const l=R.lv;R.na=[NK.NA[l[0]][l[3]],NK.NB[l[4]][l[2]]];{R.kotoba=R.f.slice(0,5).map(r=>r?r.p:50);R.kodo=NK.kodo(b,t);/* 質問7：旅の遊び2：さいごのゲーム1。ない物の分は、質問に入れる */R.nuki=Array.isArray(b.u)?b.u:null;const x=R.kotoba.map((p,i)=>{const k=R.kodo[i],u=R.nuki?R.nuki[i]:null,a=k===null?0:.2,c=typeof u==='number'?.1:0;return p*(1-a-c)+(a?k*a:0)+(c?u*c:0)});R.au=R.nuki?R.nuki.map((u,i)=>u===null?null:Math.abs(R.kotoba[i]-50)<8||u===50||(u>50)===(R.kotoba[i]>50)):null;R.ue=R.nuki?3+R.au.filter(v=>v).length:0;R.neko=NK.chikai(NK.NEKO,NK.OMOMI[0],x);R.shoku=NK.chikai(NK.SHOKU,NK.OMOMI[1],x);/* 職業を決めた いちばんの理由 */const v=NK.SHOKU[R.shoku].v.map((a,i)=>a*(x[i]-50));R.wake=[0,1,2,3,4].sort((a,b)=>v[b]-v[a]).slice(0,2).filter(i=>v[i]>4);R.x=x.map(v=>(v-50)/50);R.lvl=Math.min(100,NK.level(R)+R.ue)}R.kumi=NK.KUMI.filter(k=>k.l.every((x,i)=>x<0||x===l[i])).map(k=>k.t).slice(0,3);return R};
/* レベル（0〜100）：自分らしさの はっきり度60 ＋ 答えの まとまり20 ＋ 調べた深さ12 ＋ 言葉と行動の一致8 */
NK.level=R=>{const f=R.f.slice(0,5).filter(Boolean);if(!f.length)return 0;const c=x=>Math.max(0,Math.min(1,x)),h=f.reduce((a,r)=>a+Math.abs(r.p-50)/50,0)/f.length,sd=Math.sqrt(f.reduce((a,r)=>a+r.bara,0)/f.length);return Math.round(60*c((h-.06)/.56)+20*c((1.35-sd)/.75)+(R.chui&&R.chui.length?0:(R.n>=50?12:5)+(()=>{const d=(R.kodo||[]).map((k,i)=>k===null?null:Math.abs(k-R.kotoba[i])).filter(v=>v!==null);return d.length?8*c(1-d.reduce((a,v)=>a+v,0)/d.length/60):0})()))};
/* 称号：保証人の数 */
NK.shogo=n=>{let i=0;NK.SHOGO.forEach((s,k)=>{if(n>=s[0])i=k});return i};
/* 相性：補い合う外向性、近い誠実性と想像力、相手のやさしさと落ち着き。人気がかたよらないよう、平均を引く */
{const sc=(x,y)=>[-Math.abs(x[0]+y[0])*.7,y[1]*.5-Math.abs(x[1]-y[1])*.3,-Math.abs(x[2]-y[2]),y[3]*.5,-Math.abs(x[4]-y[4])*.9],sum=a=>a.reduce((p,q)=>p+q,0),df=(x,y)=>x.map((v,i)=>Math.abs(v-y[i])*[1,1.1,1,.9,1][i]),H={};
const hei=(L,f,k)=>H[k]||(H[k]=L.map(o=>{let t=0;NK.NEKO.concat(NK.SHOKU).forEach(q=>t+=f(q.v,o.v));return t/48}));
NK.aisho=(x,L,jibun)=>{const k=L===NK.NEKO?'n':'s',g=hei(L,(a,b)=>sum(sc(a,b)),k+1),t=hei(L,(a,b)=>sum(df(a,b)),k+2),top=(f)=>{let m=-1,d=-1e9;L.forEach((o,i)=>{if(i===jibun)return;const e=f(o,i);if(e>d){d=e;m=i}});return m},a=top((o,i)=>sum(sc(x,o.v))-g[i]),b=top((o,i)=>i===a?-1e9:sum(df(x,o.v))-t[i]),s=sc(x,L[a].v),r=[s[0]+.35,s[1]-.05,s[2]+.3,s[3]-.05,s[4]+.3],d=df(x,L[b].v);return{a,b,wa:'EACSO'[r.indexOf(Math.max(...r))],wb:d.indexOf(Math.max(...d))}}}
/* ふたりの相性（％）。相手は 猫と職業の番号だけで分かる */
NK.futari=(x,c,j)=>{const y=NK.NEKO[c].v.map((v,i)=>(v+NK.SHOKU[j].v[i])/2),p=[1-Math.abs(x[0]+y[0])/2,1-Math.abs(x[1]-y[1])/2,1-Math.abs(x[2]-y[2])/2,(y[3]+1)/2,1-Math.abs(x[4]-y[4])/2],m=p.indexOf(Math.max(...p)),n=p.indexOf(Math.min(...p));return{p:Math.round(45+54*Math.max(0,Math.min(1,(p.reduce((a,v)=>a+v,0)/5-.47)/.43))),m:'EACSO'[m],n}};
/* しぼりこみ：k(i) が「はい」なら大きい方へ */
NK.shibori=n=>{let lo=0,hi=n;return{get i(){return(lo+hi)>>1},get owari(){return lo>=hi},ue(){lo=((lo+hi)>>1)+1},shita(){hi=(lo+hi)>>1},get v(){return lo}}};
/* 送るリンク */
const en=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),de=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
const ji=NK.ji=(s,n)=>[...String(typeof s==='string'?s:'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,' ')].slice(0,n).join('').trim(),go=a=>Array.isArray(a)?[...new Set(a)].filter(x=>Number.isInteger(x)&&x>=0&&x<NK.KOTO.length).slice(0,5):[];
NK.tsutsumu=(k,o)=>'#2'+k+en(o);
NK.hodoku=h=>{const m=String(h).match(/^#2([hr])([\w-]{4,3000})$/);if(!m)return null;try{const o=de(m[2]),d={k:m[1],n:ji(o.n,16),w:go(o.w),i:ji(o.i,8)};for(const k of['c','j'])if(Number.isInteger(o[k])&&o[k]>=0&&o[k]<24)d[k]=o[k];if(d.w.length<5)return null;if(m[1]==='r'){d.f=go(o.f);d.g=ji(o.g,16);d.m=ji(o.m,60);if(d.f.length<5)return null}return d}catch(e){return null}};
}
