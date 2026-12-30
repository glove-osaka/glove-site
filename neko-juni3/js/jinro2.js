/* 第二夜の仕組み：三つの間のどこで寝たか。二匹の占い猫の、どちらかが、うそを一つついている */
'use strict';
(function(g){
const J=typeof module!=='undefined'?require('./jinro.js'):g.NKJ,ALL=J.ALL,NEW=J.NEW,MA=['月の間','雪の間','花の間'],HO=['boss','mike','hachi'];
/* 話の種類：to=同じ間　chi=ちがう間　ka=自分の間の数　ni=自分の間の しるし　pa=二匹が同じ間　pd=二匹が ちがう間 */
const ok=(s,i,w,I)=>{switch(s.t){case'to':return w[I[s.a]]===w[i];case'chi':return w[I[s.a]]!==w[i];case'ka':{let c=0;for(const v of w)if(v===w[i])c++;return c===s.n}case'ni':return w[i]===s.r;case'pa':return w[I[s.a]]===w[I[s.b]];case'pd':return w[I[s.a]]!==w[I[s.b]]}return true};
/* 話と、台所・湯殿で分かった数に合う 寝かたを、ぜんぶ数え上げる */
const sekai=(L,T,kz)=>{const I={},n=L.length,w=Array(n).fill(-1),out=[],at=Array.from({length:n},()=>[]);L.forEach((k,i)=>I[k]=i);L.forEach((k,i)=>{const s=T[k];if(!s)return;const m=s.t==='ka'?n-1:Math.max(i,s.a?I[s.a]:0,s.b?I[s.b]:0);at[m].push([s,i])});const c=[0,0,0],go=i=>{if(i===n){if(c[0]===kz[0]&&c[1]===kz[1])out.push(w.slice());return}for(let r=0;r<3;r++){if(c[r]>=kz[r])continue;w[i]=r;c[r]++;let y=true;for(const[s,j]of at[i])if(!ok(s,j,w,I)){y=false;break}if(y)go(i+1);c[r]--}w[i]=-1};go(0);return out};
/* 前の夜の結果。残っていない時は、見破ったことにして始める */
const mae=(seed,r)=>{const s=r&&+r.seed>0?+r.seed:seed,y=J.haiyaku(s),q=J.ichiya(s,y),b=ALL.filter(n=>y[n]==='bake');if(r&&+r.seed>0&&!r.hit&&ALL.includes(r.oi)&&!b.includes(r.oi)&&r.oi!==q.V)return{hit:0,oi:r.oi,V:q.V,K:q.K,b};return{hit:1,oi:q.K,V:q.V,K:q.K,b}};
const niya=(seed,p)=>{const L0=ALL.filter(n=>n!==p.oi&&(p.hit||n!==p.V)),bk=p.b.filter(n=>L0.includes(n));
 for(let q=0;q<4000;q++){const R=J.mk(seed*29+q*6971+11),B=R.pick(bk),F=R.mix(L0.filter(n=>!p.b.includes(n)&&!HO.includes(n))),A=F[0],V=F[1],S=R.mix(L0.filter(n=>n!==A&&n!==B&&n!==V)),n=S.length;
  const sz=R.pick(n===8?[[3,3,2],[4,2,2],[3,2,3],[2,3,3],[2,4,2],[2,2,4],[4,3,1],[3,4,1]]:[[3,2,2],[2,3,2],[2,2,3],[4,2,1],[3,3,1],[2,4,1]]);const w={};let i=0;sz.forEach((k,r)=>{for(let j=0;j<k;j++)w[S[i++]]=r});const T={},M=R.mix(S),ot=(k,f)=>{const o=M.filter(m=>m!==k&&f(m));return o.length?R.pick(o):''};
  const nz=R.r()<.45?1:2;let nk=0;M.forEach((k,j)=>{const sm=ot(k,m=>w[m]===w[k]),df=ot(k,m=>w[m]!==w[k]);if(j<nz){T[k]={t:'ni',r:w[k]};return}const o=[];if(sm)o.push({t:'to',a:sm});o.push({t:'chi',a:df},{t:'chi',a:df});if(nk<2)o.push({t:'ka',n:sz[w[k]]});const x=R.mix(M.filter(m=>m!==k)),a=x[0],b=x[1];o.push(w[a]===w[b]?{t:'pa',a,b}:{t:'pd',a,b});T[k]=R.pick(o);if(T[k].t==='ka')nk++});
  const W=sekai(S,T,sz);if(W.length<4||W.length>60)continue;const I={};S.forEach((k,j)=>I[k]=j);
  for(let z=0;z<14;z++){const X=R.mix(S),ra=X.slice(0,3),rb=X.slice(3,6),u=rb[0],v=(w[u]+1+Math.floor(R.r()*2))%3;
   const fA=x=>ra.every(k=>x[I[k]]===w[k]),fB=x=>rb.every((k,j)=>x[I[k]]===(j?w[k]:v));
   if(W.some(fB))continue;/* にせの3つは、同時には成り立たない */
   if(!W.some(x=>x[I[u]]===v))continue;/* うそ一つだけを見ても、くずれない */
   const WA=W.filter(fA);if(!WA.every(x=>rb.every(k=>x[I[k]]===w[k])))continue;/* 本物の占いと話をつなぐと、にせの1つが決まる */
   if(ra.some(k=>W.every(x=>x[I[k]]===w[k])&&rb.some(m=>W.every(x=>x[I[m]]===w[m]))))continue;
   const mz=R.mix(rb);return{A,B,V,L:S,T,W:w,kz:sz,ra:R.mix(ra).map(k=>[k,w[k]]),rb:mz.map(k=>[k,k===u?v:w[k]]),u,v,n:W.length,saki:R.r()<.5?A:B}}}
 return null};
/* みんなの話だけで、もう決まっている猫 */
const kimari=Q=>{const W=sekai(Q.L,Q.T,Q.kz);return Q.L.map((k,i)=>[k,W.every(x=>x[i]===W[0][i])?W[0][i]:-1]).filter(x=>x[1]>=0)};
const api={MA,ok,sekai,mae,niya,kimari,HO};if(typeof module!=='undefined')module.exports=api;else g.NKK=api;
})(typeof window!=='undefined'?window:globalThis);
