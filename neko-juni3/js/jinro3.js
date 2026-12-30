/* 第三夜の仕組み：七匹が、三十分おきに一匹ずつ廊下へ出た。足音の時刻に出た猫（うそつき）と、すぐ前に出た証人をさがす */
'use strict';
(function(g){
const nd=typeof module!=='undefined',J=nd?require('./jinro.js'):g.NKJ,K=nd?require('./jinro2.js'):g.NKK,ALL=J.ALL,HO=K.HO,N=7,TK=['十時','十時半','十一時','十一時半','十二時','十二時半','一時'];
/* 話の種類：ban=出た時刻　ato/mae=aより後・前　sato/smae=aのすぐ後・すぐ前　aida=aとbの間　hiki=aとの間に二匹　san=aはbより前 */
const ok=(s,p,i,I)=>{const a=s.a?p[I[s.a]]:0,b=s.b?p[I[s.b]]:0,q=i<0?0:p[i];switch(s.t){case'ban':return q===s.n;case'ato':return q>a;case'mae':return q<a;case'sato':return q===a+1;case'smae':return q===a-1;case'aida':return(a<q&&q<b)||(b<q&&q<a);case'hiki':return Math.abs(q-a)===3;case'san':return a<b}return true};
let PM=null;const perms=()=>{if(PM)return PM;PM=[];const p=[],u=Array(N).fill(0),go=i=>{if(i===N){PM.push(p.slice());return}for(let v=0;v<N;v++)if(!u[v]){u[v]=1;p[i]=v;go(i+1);u[v]=0}};go(0);return PM};
/* つじつまの合う「足音の主と証人」の組を、ぜんぶ数える */
const kotae=(L,B,T,k)=>{const I={};L.forEach((n,i)=>I[n]=i);const out=new Map(),MT=L.map(n=>T[n]),BT=B.map(n=>T[n]);for(const p of perms()){let y=true;for(const s of BT)if(!ok(s,p,-1,I)){y=false;break}if(!y)continue;let v=-1,c=0;for(let i=0;i<N;i++)if(!ok(MT[i],p,i,I)){v=i;if(++c>1)break}if(c!==1||p[v]!==k)continue;const w=p.indexOf(k-1),q=L[v]+'>'+L[w];out.set(q,(out.get(q)||0)+1)}return out};
const awanai=(L,T,x,y)=>{const I={};L.forEach((n,i)=>I[n]=i);const a=I[x],b=I[y];return!perms().some(p=>ok(T[x],p,a,I)&&ok(T[y],p,b===undefined?-1:b,I))};
/* 前の二夜の結果。残っていない時は、二匹とも見破ったことにして始める */
const mae=(seed,r)=>{const al=n=>ALL.includes(n);let p,q,s=seed,hit=1,oi;try{if(r&&+r.seed>0&&r.p&&al(r.p.oi)&&al(r.p.V)&&al(r.p.K)&&Array.isArray(r.p.b)&&r.p.b.length===2&&r.p.b.every(al)&&al(r.oi)){s=+r.seed;p=r.p;q=K.niya(s,p);hit=r.hit?1:0;if(!q||r.V!==q.V||r.oi!==(hit?q.B:q.A))p=null}}catch(e){p=null}
 if(!p){s=seed;p=K.mae(s,null);q=K.niya(s,p);hit=1}oi=hit?q.B:q.A;const e=[];if(!p.hit&&!(hit&&q.B===p.K))e.push(p.V);if(!hit)e.push(q.V);return{h:[p.oi,oi],e,b:p.b,hits:[p.hit?1:0,hit]}};
const sanya=(seed,m)=>{const H=ALL.filter(n=>!m.h.includes(n)&&!m.e.includes(n));
 for(let z=0;z<6000;z++){const R=J.mk(seed*31+z*7331+17),C=R.mix(H.filter(n=>!m.b.includes(n)&&!HO.includes(n))),F=C[0],V=C[1],S=R.mix(H.filter(n=>n!==F&&n!==V)),hn=S.filter(n=>HO.includes(n))[0],L=R.mix([F,hn,...S.filter(n=>n!==hn)].slice(0,N)),B=S.filter(n=>!L.includes(n)),k=2+Math.floor(R.r()*4),od=R.mix(L.filter(n=>n!==F));od.splice(k,0,F);const w={};od.forEach((n,i)=>w[n]=i);const T={};let nb=0;
  const ot=(x,f)=>{const o=R.mix(L.filter(n=>n!==x&&f(n)));return o[0]};
  const gen=(x,tr)=>{for(let q=0;q<60;q++){const t=R.pick(['ato','mae','ato','mae','sato','smae','aida','hiki','aida','ban']);let s;const a=ot(x,()=>1),b=ot(x,n=>n!==a);if(t==='ban'){if(tr&&nb>=1)continue;const n=tr?w[x]:Math.floor(R.r()*N);if(tr&&(Math.abs(n-k)<=1))continue;if(!tr&&n===k)continue;s={t,n}}else if(t==='aida')s={t,a,b};else s={t,a};const I={},p=[];L.forEach((n,i)=>{I[n]=i;p[i]=w[n]});if(ok(s,p,I[x],I)===tr){if(t==='ban'&&tr)nb++;return s}}return null};
  let bad=0;for(const x of L){T[x]=gen(x,x!==F);if(!T[x])bad=1}if(bad)continue;for(const x of B){const a=ot('',()=>1),b=ot('',n=>n!==a);T[x]=w[a]<w[b]?{t:'san',a,b}:{t:'san',a:b,b:a}}
  const A=kotae(L,B,T,k);if(A.size!==1)continue;const W=od[k-1];if(!A.has(F+'>'+W))continue;if([...L,...B].some(y=>y!==F&&awanai(L,T,F,y)))continue;/* 一匹の話だけでは、うそと分からない */
  return{F,W,V,L,B,k,T,od}}return null};
const api={TK,ok,kotae,mae,sanya,HO};if(nd)module.exports=api;else g.NKT=api;
})(typeof window!=='undefined'?window:globalThis);
