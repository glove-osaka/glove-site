/* 箱の明かりが、壁に文字を映す（映写機のように、ぼやけた光がだんだん像を結ぶ） */
const Beam = (() => {
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, FONT='"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=k=>k*k*(3-2*k); let M=null, T0=0, done=false;
  function build(lines,W,top,maxH,H){ const s0=Math.min(W*.20,H*.12), c=document.createElement('canvas'), x=c.getContext('2d'); let s=s0; x.font=`700 ${s}px ${FONT}`; s*=Math.min(1,W*.86/Math.max(...lines.map(l=>x.measureText(l).width))); if(maxH) s=Math.min(s,maxH/(lines.length*1.24)); const lh=s*1.22, ch=[];
    x.font=`700 ${s}px ${FONT}`; lines.forEach((l,i)=>{ let w=x.measureText(l).width, p=W/2-w/2; for(const q of Array.from(l)){ const a=x.measureText(q).width; ch.push({q,x:p+a/2,y:top+lh*(i+.5)+s*.05}); p+=a; } });
    // 1文字ごとに、くっきり・ぼやけ・大ぼやけ の3枚を用意しておく（毎コマのぼかし計算をしない）
    const D=2, pad=s*1.0, sz=Math.ceil(s+pad*2); for(const h of ch){ h.im=[0,.10,.32].map(b=>{ const k=document.createElement('canvas'); k.width=k.height=sz*D; const g=k.getContext('2d'); g.scale(D,D); g.font=`700 ${s}px ${FONT}`; g.textAlign='center'; g.textBaseline='middle'; const off=sz*3; const put=(col,blur,n)=>{ g.shadowColor=col; g.shadowBlur=blur*D; g.shadowOffsetX=off*D; g.fillStyle='#000'; for(let i=0;i<n;i++) g.fillText(h.q,sz/2-off,sz/2); };
        if(b){ put('#ffe3a6',s*b,3); } else { put('rgba(255,170,70,.75)',s*.30,1); put('rgba(255,214,140,.9)',s*.09,1); g.shadowColor='transparent'; g.fillStyle='#fff6dc'; g.fillText(h.q,sz/2,sz/2); } return k; }); }
    return {ch,s,sz,top,bottom:top+lh*lines.length,cx:W/2}; }
  function start(lines,W,H,top,t,fast,maxH){ M=build(lines,W,top,maxH,H); T0=t; done=false; M.gap=calm?0:fast?.10:.30; M.len=calm?.3:fast?.9:1.7; M.sec=M.gap*(M.ch.length-1)+M.len; }
  function draw(g,W,H,T,dpr,src){ if(!M) return; const e=T-T0; g.save(); g.globalCompositeOperation='screen';
    // 箱から壁へのびる光のすじ
    if(src){ const a=.17*cl(e/1.2)*(done?.75:1)*(calm?1:.93+.07*Math.sin(T*2.1)), y=M.bottom+M.s*.1, q=g.createLinearGradient(0,src.y,0,M.top); q.addColorStop(0,`rgba(255,206,130,${a*1.7})`); q.addColorStop(.6,`rgba(255,206,130,${a*.55})`); q.addColorStop(1,'rgba(255,206,130,0)'); g.fillStyle=q; g.beginPath(); g.moveTo(src.x-W*.10,src.y); g.lineTo(W*.02,M.top); g.lineTo(W*.98,M.top); g.lineTo(src.x+W*.10,src.y); g.closePath(); g.fill();
      for(let i=0;i<(calm?0:16);i++){ const u=((T*.06+i*.0625)%1), sp=(i*.618%1-.5), x=src.x+sp*W*(.18+.8*u)+Math.sin(T*.7+i)*5, yy=src.y+(M.top-src.y)*u; g.fillStyle=`rgba(255,232,180,${.55*Math.sin(u*Math.PI)*cl(e)})`; g.beginPath(); g.arc(x,yy,1+(i%3)*.5,0,7); g.fill(); } }
    M.ch.forEach((h,i)=>{ const k=cl((e-i*M.gap)/M.len); if(k<=0) return; const f=ease(k), z=1+.55*(1-f), w=M.sz*z, y=h.y+(1-f)*M.s*.5, A=[cl((f-.55)/.45),cl(1-Math.abs(f-.55)/.40),cl(1-f/.60)]; A.forEach((a,j)=>{ if(a>.01){ g.globalAlpha=a*(j===2?.8*cl(k*6):1)*(calm||j?1:.96+.04*Math.sin(T*1.7+i)); g.drawImage(h.im[j],h.x-w/2,y-w/2,w,w); } }); }); g.restore(); if(e>M.sec) done=true; }
  return { start, draw, get done(){return done}, get box(){return M}, relay(l,W,H,top,t,m){ start(l,W,H,top,t-99,true,m); done=true; }, clear(){ M=null; done=false; } };
})();
