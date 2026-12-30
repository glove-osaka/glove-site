/* 人狼の仕組み：配役、夜のできごと、証言づくり、解けるかの検算 */
'use strict';
(function(g){
const ALL=['boss','chatora','kuro','shiro','mike','hachi','sabi','siam','saba','hai','chashiro','koge'],NEW=ALL.slice(6),PL=['広間','台所','湯殿','二階の廊下'];
const mk=seed=>{let s=(seed%2147483646)+1;const r=()=>(s=s*48271%2147483647)/2147483647,pick=a=>a[Math.floor(r()*a.length)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return{r,pick,mix}};
/* 配役。化け猫2、占い猫1、夜回り猫1、鼻きき猫1、うそつき猫1、ふつうの猫6 */
const haiyaku=seed=>{const R=mk(seed),L=R.mix(ALL),o={};['bake','bake','uranai','yomawari','hana','usotsuki'].forEach((k,i)=>o[L[i]]=k);L.slice(6).forEach(n=>o[n]='futsu');return o};
/* 話の種類：to=いっしょにいた猫　kazu=その場の数　yoso=よその数　awase=二か所をあわせた数　inai=いなかった猫。h=1 は、自分の場所を言わない話 */
const hontou=(s,n,w)=>{if(w[n]==='x'||(!s.h&&w[n]!==s.p))return false;const c=p=>ALL.filter(k=>w[k]===p).length;switch(s.t){case'to':return w[s.a]===w[n];case'kazu':return c(w[n])===s.n;case'yoso':return c(s.q)===s.n;case'awase':return c(s.q)+c(s.q2)===s.n;case'inai':return w[s.a]!==w[n]}return true};
/* つじつまの合う世界が あるか。x=うそつき　nashi=考えに入れない話 */
const sekai=(T,x,nashi)=>{const L=Object.keys(T),H=L.filter(n=>n!==x&&(T[n].h||n===nashi)),w={};L.forEach(n=>w[n]=n===x?'x':T[n].p);const go=i=>{if(i===H.length)return L.every(n=>n===x||n===nashi||hontou(T[n],n,w));for(let p=0;p<4;p++){w[H[i]]=p;if(go(i+1))return true}return false};return go(0)};
/* 「うそは1匹だけ」として、だれがうそつきなら つじつまが合うか */
const kotae=T=>Object.keys(T).filter(k=>sekai(T,k));
/* 決め手：全員が本当だとすると起きる食いちがいが、その話を外すと消える、数の話 */
const kimete=(T,K)=>Object.keys(T).filter(n=>n!==K&&['kazu','yoso','awase'].includes(T[n].t)&&sekai(T,'',n));
/* 第一夜：10匹は本当の事を話し、手を下した化け猫だけが 居場所をごまかす */
const ichiya=(seed,yaku)=>{for(let q=0;q<3000;q++){const R=mk(seed*31+q*7919+5),bk=ALL.filter(n=>yaku[n]==='bake'),K=R.pick(bk),V=R.pick(NEW.filter(n=>yaku[n]==='futsu'||yaku[n]==='usotsuki').concat(NEW.filter(n=>yaku[n]==='futsu')));if(!V)continue;
  const H=R.mix(ALL.filter(n=>n!==K&&n!==V)),P=R.mix([0,1,2,3]),X=P[0],T={},sz=R.pick([[3,3,2,2],[3,3,3,1],[3,4,2,1],[4,3,2,1],[4,2,2,2],[2,3,3,2]]);let i=0;const G=sz.map(n=>H.slice(i,i+=n)),w={[K]:'x'};G.forEach((L,g)=>L.forEach(n=>w[n]=P[g]));
  /* 輪になるように「いっしょにいた」をつなぐ。どの猫も、だれかに見られている */
  const wa=(L,j)=>L[(j+1)%L.length];const kt=R.pick(['yoso','awase','awase','kazu']);const g0=G[0],gk=R.pick([1,2,3]),kime=kt==='kazu'?g0[0]:R.pick(G[gk]);
  G.forEach((L,gi)=>L.forEach((n,j)=>{const p=P[gi],o=[];if(L.length>1)for(let z=0;z<3;z++)o.push({p,t:'to',a:wa(L,j)});if(gi>0){const oth=[1,2,3].filter(z=>z!==gi);o.push({p,t:'kazu',n:L.length});const z=R.pick(oth);o.push({p,t:'yoso',q:P[z],n:G[z].length},{p,t:'awase',q:P[oth[0]],q2:P[oth[1]],n:G[oth[0]].length+G[oth[1]].length})}o.push({p,t:'inai',a:R.pick(H.filter(m=>w[m]!==p))});T[n]=gi===0?(L.length>1?{p,t:'to',a:wa(L,j)}:o[0]):R.pick(o)}));
  if(kt==='kazu')T[kime]={p:X,t:'kazu',n:g0.length};else{const p=w[kime],oth=[1,2,3].filter(z=>P[z]!==p),z=R.pick(oth);T[kime]=kt==='yoso'?{p,t:'yoso',q:X,n:g0.length}:{p,t:'awase',...(R.r()<.5?{q:X,q2:P[z]}:{q:P[z],q2:X}),n:g0.length+G[z].length}}
  T[K]={p:X,t:'to',a:R.pick(g0.filter(n=>n!==kime))};
  /* 場所を言わない猫を 3匹。いっしょにいた猫の話だけから、場所を割り出す */
  const hd=R.mix(Object.keys(T).filter(n=>n!==K&&T[n].t==='to')).slice(0,3);if(hd.length<3)continue;hd.forEach(n=>T[n]={...T[n],h:1});if(!hd.some(n=>w[n]===X))continue;
  const cnt=Object.values(T).filter(s=>s.t!=='to').length;if(cnt<4||cnt>6)continue;
  const A=kotae(T);if(A.length!==1||A[0]!==K)continue;const km=kimete(T,K);if(km.length!==1||km[0]!==kime)continue;return{K,V,T,X,kime,W:w}}
 return null};
const api={ALL,NEW,PL,mk,haiyaku,hontou,kotae,kimete,sekai,ichiya};if(typeof module!=='undefined')module.exports=api;else g.NKJ=api;
})(typeof window!=='undefined'?window:globalThis);
