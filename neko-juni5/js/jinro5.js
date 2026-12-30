/* 夜明けの仕組み：十二枚の名札から、宿の主の名前（三文字）をさがす。一文字ずつ、四匹が思い出を話し、そのうち ちょうど一匹だけが思いちがいをしている */
'use strict';
(function(g){
const nd=typeof module!=='undefined',J=nd?require('./jinro.js'):g.NKJ,T3=nd?require('./jinro3.js'):g.NKT,K4=nd?require('./jinro4.js'):g.NKY,ALL=J.ALL,HO=T3.HO;
/* 名札。頭の一文字は、ぜんぶちがう */
const FUDA=['こむぎ','はっか','るり','ゆず','きなこ','ちよ','よもぎ','ひすい','なぎ','たけ','みお','つばき'];
/* 主の名前と、その名にちなむもの */
const NA=[['こはる','春'],['ちはる','春'],['みはる','春'],['こなつ','夏'],['ちなつ','夏'],['こゆき','雪'],['みゆき','雪'],['ゆきな','雪'],['ひなた','日の光'],['みつき','月'],['みちる','月'],['こよみ','月日']];
const MO=['月','雪','花'],RT=['上','中','下'],CT=['左はしの列','左から2列目','右から2列目','右はしの列'];
/* 話の種類 r段 nr段でない c列 ha両はし na中の二列 m紋 nm紋でない z字の色 l文字数 sr/sc/sm＝前の札（p番目）と同じ段・列・紋 nx＝となり（上下左右） */
const naru=(s,f,W,Z)=>{switch(s.t){case'r':return f.r===s.v;case'nr':return f.r!==s.v;case'c':return f.c===s.v;case'ha':return f.c===0||f.c===3;case'na':return f.c===1||f.c===2;case'm':return f.m===s.v;case'nm':return f.m!==s.v;case'z':return f.z===s.v;case'l':return f.k.length===s.v;case'sr':return f.r===W[s.p].r;case'sc':return f.c===W[s.p].c;case'sm':return f.m===W[s.p].m;case'nx':{const q=Z[s.v];return Math.abs(q.r-f.r)+Math.abs(q.c-f.c)===1}}return true};
const KE={r:'r',nr:'r',c:'c',ha:'c',na:'c',m:'m',nm:'m',z:'z',l:'l',sr:'sr',sc:'sc',sm:'sm',nx:'nx'};
/* k文字目の候補：ちょうど3匹の話に合う札 */
const koho=(Q,k,W)=>Q.Z.filter(f=>!W.slice(0,k).includes(f)&&Q.D[k].filter(d=>naru(d.s,f,W,Q.Z)).length===3);
/* 三文字ぜんぶの組み合わせを数え上げる */
const kotae=Q=>{const o=[];for(const a of koho(Q,0,[]))for(const b of koho(Q,1,[a]))for(const c of koho(Q,2,[a,b]))o.push([a,b,c]);return o};
const mae=(seed,r)=>{const al=n=>ALL.includes(n),ar=(L,k)=>Array.isArray(L)&&L.length===k&&L.every(al)&&new Set(L).size===k;try{if(r&&+r.seed>0&&r.m&&ar(r.m.h,2)&&al(r.m.F)&&Array.isArray(r.m.hits)&&r.m.hits.length===3)return{h:r.m.h.slice(),F:r.m.F,hits:[...r.m.hits.map(v=>v?1:0),r.hit?1:0]}}catch(e){}const m=K4.mae(seed,null);return{h:m.h,F:m.F,hits:[1,1,1,1]}};
const yoake=(seed,m)=>{const ho=HO.find(n=>!m.h.includes(n)&&n!==m.F)||HO.find(n=>!m.h.includes(n))||'boss';
 for(let z=0;z<4000;z++){const R=J.mk(seed*41+z*7411+29),na=R.pick(NA),ks=R.mix(FUDA),ms=R.mix([0,0,0,0,1,1,1,1,2,2,2,2]),zs=R.mix([0,0,0,0,0,0,1,1,1,1,1,1]),Z=ks.map((k,i)=>({i,k,r:Math.floor(i/4),c:i%4,m:ms[i],z:zs[i]})),W=[...na[0]].map(ch=>Z.find(f=>f.k[0]===ch)),L=R.mix(ALL),D=[],Q={ho,na:na[0],chi:na[1],Z,W:W.map(f=>f.i),D};let ok=1;
  for(let k=0;k<3&&ok;k++){const f=W[k];let got=null;for(let y=0;y<160&&!got;y++){const used=new Set(),d=[],uso=Math.floor(R.r()*4);let bad=0;for(let i=0;i<4;i++){let s=null;for(let q=0;q<30&&!s;q++){const t=R.pick(k?['r','nr','c','ha','na','m','nm','z','l','nx',...(['sr','sc','sm','sr','sc','sm'])]:['r','nr','c','ha','na','m','nm','z','l','nx','nx']);if(used.has(KE[t]))continue;const p=k===2&&R.r()<.6?1:0,v=t==='r'||t==='nr'||t==='m'||t==='nm'?Math.floor(R.r()*3):t==='c'?Math.floor(R.r()*4):t==='z'?Math.floor(R.r()*2):t==='l'?2+Math.floor(R.r()*2):t==='nx'?Math.floor(R.r()*12):0,x=t[0]==='s'?{t,p}:t==='ha'||t==='na'?{t}:{t,v};if(t==='nx'&&v===f.i)continue;if(naru(x,f,W,Z)===(i!==uso)){s=x;used.add(KE[t])}}if(!s){bad=1;break}d.push({n:L[k*4+i],s,u:i===uso?1:0})}
    if(bad)continue;/* 後ろの文字ほど、前の札とくらべる話を入れる */if(k&&!d.some(o=>o.s.t[0]==='s'))continue;D[k]=d;const C=koho(Q,k,W);if(C.length!==1||C[0]!==f)continue;/* 4匹ぜんぶに合う札は作らない（ルールを読みちがえても、答えが2つに見えないように） */if(Z.some(q=>!W.slice(0,k).includes(q)&&d.every(o=>naru(o.s,q,W,Z))))continue;/* どの1匹の話をぬいても、決まらなくなる */let need=0;for(let i=0;i<4;i++){const e=d.filter((_,j)=>j!==i);if(Z.filter(q=>!W.slice(0,k).includes(q)&&e.filter(o=>naru(o.s,q,W,Z)).length>=2).length>1)need++}if(need<4)continue;got=d}
   if(!got)ok=0;else D[k]=got}
  if(!ok)continue;const A=kotae(Q);if(A.length!==1)continue;return Q}return null};
const api={FUDA,NA,MO,RT,CT,naru,koho,kotae,mae,yoake};if(nd)module.exports=api;else g.NKN=api;
})(typeof window!=='undefined'?window:globalThis);
