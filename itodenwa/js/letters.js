/* 字の骨組み（自作）。100×100の枠。つなぎの線を細く足して、言葉全体を一本の糸にする */
const KANA = {
  'あ':['M17 29C36 31 58 28 80 22','M45 10C42 34 43 62 52 86','M70 40C63 66 42 87 27 85C13 83 17 60 41 50C64 41 88 48 86 68C84 82 72 90 57 93'],
  'り':['M31 16C25 34 25 50 30 62C33 66 37 58 41 49','M66 13C74 38 73 70 45 93'],
  'が':['M13 39C34 34 50 29 57 31C67 34 59 66 50 82C46 89 40 84 34 78','M37 12C36 40 27 68 13 87','M69 34C80 42 87 52 90 64','M76 12C80 16 83 21 85 26','M88 7C92 11 95 16 97 21'],
  'と':['M35 14C37 28 41 39 46 49','M77 31C52 43 23 58 26 74C29 90 58 90 82 86'],
  'う':['M36 13C46 18 56 20 67 20','M25 44C44 36 66 32 72 46C78 62 62 82 43 94'],
  'だ':['M18 30C32 32 46 30 58 26','M36 10C32 34 24 62 14 86','M50 48C62 46 74 46 84 48','M48 66C52 80 68 84 88 78','M74 12C79 16 82 21 84 26','M87 7C91 11 95 16 97 21'],
  'い':['M20 22C18 44 22 64 32 78C38 82 42 72 45 62','M70 24C80 36 88 52 88 68'],
  'す':['M10 30C36 28 66 26 92 26','M56 10C57 24 58 38 57 50C52 64 36 62 36 50C37 38 54 38 57 50C59 68 50 82 36 92'],
  'き':['M20 26C40 28 62 25 78 20','M16 44C38 46 64 43 84 37','M40 8C48 28 60 46 74 60','M32 66C30 82 48 90 74 86'],
  'た':['M16 30C32 32 48 30 62 26','M38 10C34 34 26 62 15 86','M52 48C64 46 76 46 87 48','M50 66C54 80 70 84 90 78']
};
const buildLetters = (W, H, top, a, b, word) => { // a=左のクマの前足  b=右の猫の前足
  const N=Array.from(word).length, LET=Array.from(word).map(c=>KANA[c]); const cell=Math.min(W*.88/N,H*.125), x0=(W-cell*N)/2, ns='http://www.w3.org/2000/svg', el=document.createElementNS(ns,'path'); const pts=[]; let last=null;
  const push=(x,y,w,ink)=>pts.push({x,y,w,ink});
  const join=(p,q,tp,tq,ink)=>{ const d=Math.hypot(q.x-p.x,q.y-p.y), k=Math.min(d*.42,cell*.5), n=Math.max(6,d/3|0); for(let i=1;i<n;i++){ const u=i/n, v=1-u, c1={x:p.x+tp.x*k,y:p.y+tp.y*k}, c2={x:q.x-tq.x*k,y:q.y-tq.y*k}; push(v*v*v*p.x+3*v*v*u*c1.x+3*v*u*u*c2.x+u*u*u*q.x, v*v*v*p.y+3*v*v*u*c1.y+3*v*u*u*c2.y+u*u*u*q.y, ink, 0); } };
  const S=[]; LET.forEach((L,i)=>L.forEach(d=>{ el.setAttribute('d',d); const len=el.getTotalLength(), n=Math.max(8,len*cell/100/2.2|0), A=[]; for(let j=0;j<=n;j++){ const p=el.getPointAtLength(len*j/n); A.push({x:x0+cell*(i+.02)+p.x*cell/100*.96,y:top+p.y*cell/100}); } S.push(A); }));
  const dir=(p,q)=>{ const d=Math.hypot(q.x-p.x,q.y-p.y)||1; return {x:(q.x-p.x)/d,y:(q.y-p.y)/d}; };
  // 両端は画面の左右の端を通し、文章に重ねない
  const side=(P,Q,ink)=>{ for(let i=1;i<P.length-1;i++){ const a=P[i-1],b=P[i],c=P[i+1], m0={x:(a.x+b.x)/2,y:(a.y+b.y)/2}, m1={x:(b.x+c.x)/2,y:(b.y+c.y)/2}; const s=i===1?a:m0, e=i===P.length-2?c:m1; const n=26; for(let k=1;k<=n;k++){ const u=k/n,v=1-u; push(v*v*s.x+2*u*v*b.x+u*u*e.x,v*v*s.y+2*u*v*b.y+u*u*e.y,ink,0); } } };
  const A0={x:W*.045,y:a.y-H*.09}, B0={x:W*.955,y:b.y-H*.09}; push(A0.x,A0.y,.42,0); const f=S[0][0]; side([A0,{x:W*.02,y:(a.y+f.y)/2},{x:W*.03,y:f.y+cell*.35},f],0,.42);
  let p=null, tp=null;
  for(const A of S){ const tq=dir(A[0],A[Math.min(3,A.length-1)]); if(p) join(p,A[0],tp,tq,.24); A.forEach((q,i)=>{ const u=i/(A.length-1); push(q.x,q.y,.86+.22*Math.sin(Math.PI*u),1); }); p=A[A.length-1]; tp=dir(A[A.length-4],p); }
  side([p,{x:p.x-cell*.12,y:p.y+cell*.35},{x:W*.97,y:p.y+cell*.55},{x:W*.985,y:(p.y+b.y)/2},B0],0,.42);
  return {pts,cell,A0,B0};
};
