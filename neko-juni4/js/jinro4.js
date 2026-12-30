/* 第四夜の仕組み：本当の事しか言わない「本物」3匹と、うそしか言わない「うつし身」4匹。本物と、出口のふすまを見つける */
'use strict';
(function(g){
const nd=typeof module!=='undefined',J=nd?require('./jinro.js'):g.NKJ,T3=nd?require('./jinro3.js'):g.NKT,ALL=J.ALL,HO=T3.HO,N=7,HON=3,FU=['桜','朝顔','紅葉','松'];
/* 話の種類：hon/utu=aは本物・うつし身　on/ch=aとbは同じ仲間・ちがう仲間　fu/nf=出口はd・dではない　hi/mi=左の二枚・右の二枚　ha/na=端の二枚・中の二枚 */
const naru=(s,w,d,I)=>{switch(s.t){case'hon':return!!w[I[s.a]];case'utu':return!w[I[s.a]];case'on':return w[I[s.a]]===w[I[s.b]];case'ch':return w[I[s.a]]!==w[I[s.b]];case'fu':return d===s.d;case'nf':return d!==s.d;case'hi':return d<2;case'mi':return d>1;case'ha':return d===0||d===3;case'na':return d===1||d===2}return true};
const KM=[];for(let m=0;m<1<<N;m++){const w=[];let c=0;for(let i=0;i<N;i++){w.push(m>>i&1);c+=m>>i&1}if(c===HON)KM.push(w)}
/* つじつまの合う「本物の組と、出口」を、ぜんぶ数え上げる */
const sekai=(L,T)=>{const I={},o=[];L.forEach((n,i)=>I[n]=i);for(const w of KM)for(let d=0;d<4;d++){let y=true;for(let i=0;i<N;i++){const s=T[L[i]];if(s&&naru(s,w,d,I)!==!!w[i]){y=false;break}}if(y)o.push([w,d])}return o};
/* 前の三夜の結果。残っていない時は、すべて見破ったことにして始める */
const mae=(seed,r)=>{const al=n=>ALL.includes(n),ar=(L,k)=>Array.isArray(L)&&L.every(al)&&new Set(L).size===L.length&&(k===undefined||L.length===k);try{if(r&&+r.seed>0&&r.m&&ar(r.m.h,2)&&ar(r.m.b,2)&&ar(r.m.e)&&r.m.e.length<3&&Array.isArray(r.m.hits)&&al(r.F)&&al(r.V))return{h:r.m.h.slice(),b:r.m.b.slice(),hits:[r.m.hits[0]?1:0,r.m.hits[1]?1:0,r.hit?1:0],F:r.F}}catch(e){}const m=T3.mae(seed,null),q=T3.sanya(seed,m);return{h:m.h,b:m.b,hits:[1,1,1],F:q.F}};
const yonya=(seed,m)=>{const H=ALL.filter(n=>!m.h.includes(n)),ho=HO.find(n=>H.includes(n)&&n!==m.F)||H[0];
 for(let z=0;z<9000;z++){const R=J.mk(seed*37+z*8123+23),L=R.mix(H.filter(n=>n!==ho)).slice(0,N),w=R.mix([1,1,1,0,0,0,0]),d=Math.floor(R.r()*4),I={},T={};L.forEach((n,i)=>I[n]=i);const kz={};let fk=0;
  for(const n of R.mix(L)){let s=null;for(let q=0;q<40;q++){const o=L.filter(x=>x!==n),x=R.mix(o),t=R.pick(fk<3?['fu','nf','hi','mi','ha','na','utu','hon','on','ch','ch','on']:['utu','hon','on','ch','ch','on']);if((kz[t]||0)>=2)continue;const v=t==='hon'||t==='utu'?{t,a:x[0]}:t==='on'||t==='ch'?{t,a:x[0],b:x[1]}:t==='fu'||t==='nf'?{t,d:Math.floor(R.r()*4)}:{t};if(naru(v,w,d,I)===!!w[I[n]]){s=v;kz[t]=(kz[t]||0)+1;if('fu nf hi mi ha na'.split(' ').includes(t))fk++;break}}if(!s){T.x=1;break}T[n]=s}
  if(T.x||fk<2)continue;const S=sekai(L,T);if(S.length!==1)continue;
  /* 本物でもうつし身でも言える話がつづくだけの、浅い問題は使わない：どの1匹の話をぬいても、答えが決まらなくなる話が5つ以上 */
  let n5=0;for(const n of L){const T2={...T};delete T2[n];if(sekai(L,T2).length>1)n5++}if(n5<5)continue;
  const X=new Set();if(Object.values(T).some(s=>{const k=JSON.stringify(s);if(X.has(k))return true;X.add(k)}))continue;
  return{ho,L,w:Object.fromEntries(L.map((n,i)=>[n,w[i]])),d,T,nk:H.filter(n=>n!==ho&&!L.includes(n))}}return null};
const api={FU,HON,naru,sekai,mae,yonya};if(nd)module.exports=api;else g.NKY=api;
})(typeof window!=='undefined'?window:globalThis);
