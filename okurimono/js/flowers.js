/* 花があふれて画面をおおい、降ってきた花が文字になる */
const Flowers = (() => {
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, FONT='"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';
  const N=8, S0=128, atlas=new Image(); atlas.src=ASSET('assets/img/flowers.png');
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=k=>k*k*(3-2*k), rnd=i=>{ const x=Math.sin(i*127.1+11.7)*43758.5453; return x-Math.floor(x); };
  const RED=[0,1,4,3,0,4]; let jet=null; let tiles=[], big=[], M=null, T0=0, done=false, cache=null;
  function build(lines,W,H,top,maxH){ const c=document.createElement('canvas'), g=c.getContext('2d',{willReadFrequently:true}); let s=Math.min(W*.21,H*.125); const f=()=>g.font=`700 ${s}px ${FONT}`; f(); s*=Math.min(1,W*.91/Math.max(...lines.map(l=>g.measureText(l).width))); if(maxH) s=Math.min(s,maxH/(lines.length*1.24)); const lh=s*1.22, h=Math.ceil(lh*lines.length+s*.2); c.width=W*2; c.height=h*2; g.scale(2,2); f(); g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=g.strokeStyle='#fff'; g.lineWidth=s*.030; g.lineJoin='round'; lines.forEach((l,i)=>{ g.fillText(l,W/2,lh*(i+.5)+s*.08); g.strokeText(l,W/2,lh*(i+.5)+s*.08); });
    const D=g.getImageData(0,0,c.width,c.height).data, A=[], st=s*.082; for(let y=st/2,r=0;y<h;y+=st*.9,r++) for(let x=(r%2)*st*.5;x<W;x+=st){ let n=0; for(const [a,b] of [[0,0],[-.3,0],[.3,0],[0,-.3],[0,.3]]) if(D[(((y+b*st)*2|0)*c.width+((x+a*st)*2|0))*4+3]>120) n++; if(n>=2) A.push({x,y:y+top}); }
    return {A,st,top,h,s,glyph:c,bottom:top+lh*lines.length}; }
  function start(lines,W,H,top,t,fast,maxH){ M=build(lines,W,H,top,maxH); M.W=W; M.H=H; T0=t; done=false; cache=null; M.sec=calm?1.2:fast?2.6:4.6; const sp=M.sec-1.0; tiles=M.A.map((p,i)=>({x:p.x,y:p.y,i:RED[i*5%6],r:rnd(i)*6.28,d:calm?0:sp*(.62*(M.bottom-p.y)/(M.h||1)+.38*rnd(i+500)),v:rnd(i+900)-.5}));
    big=calm||fast?[]:Array.from({length:34},(_,i)=>({x:W*(.04+.92*rnd(i+40)),d:1.9*rnd(i+70),s:W*(.10+.09*rnd(i+90)),i:i%N,r:rnd(i)*6.28,w:(rnd(i+20)-.5)*7})); }
  const put=(g,i,x,y,s,r,a=1)=>{ if(!atlas.naturalWidth){ g.fillStyle='#e0506e'; g.beginPath(); g.arc(x,y,s/2,0,7); g.fill(); return; } g.save(); g.globalAlpha=a; g.translate(x,y); g.rotate(r); g.drawImage(atlas,i*S0,0,S0,S0,-s/2,-s/2,s,s); g.restore(); };
  const tint=c=>{ const q=document.createElement('canvas'); q.width=M.glyph.width; q.height=M.glyph.height; const x=q.getContext('2d'); x.drawImage(M.glyph,0,0); x.globalCompositeOperation='source-in'; x.fillStyle=c; x.fillRect(0,0,q.width,q.height); return q; };
  const ZS=1.75;
  // 仕上がり：文字の形をくっきりさせ、クリーム色のふちを付ける
  function finish(W,dpr){ const h=M.bottom+30, gh=M.glyph.height/2, mk=()=>{ const c=document.createElement('canvas'); c.width=W*dpr; c.height=h*dpr; const x=c.getContext('2d'); x.scale(dpr,dpr); return [c,x]; }; const or=tint('#d8355a'), cr=tint('#ffffff');
    const [a,x]=mk(), e0=M.s*.010; for(let k=0;k<8;k++) x.drawImage(or,Math.cos(k*.785)*e0,M.top+Math.sin(k*.785)*e0,W,gh); const [m,z]=mk(); z.drawImage(a,0,0,W,h); for(const q of tiles) put(x,q.i,q.x,q.y,M.st*ZS,q.r); /* 小さい文字ほど色をそろえて、読みやすく */ x.fillStyle=`rgba(205,28,74,${cl(.62-M.s*.0075,.10,.42)})`; x.globalCompositeOperation='source-atop'; x.fillRect(0,0,W,h); x.globalCompositeOperation='destination-in'; x.drawImage(m,0,0,W,h);
    const [b,y]=mk(), e=Math.max(1.6,M.s*.036); y.shadowColor='rgba(120,50,40,.55)'; y.shadowBlur=9; y.drawImage(cr,0,M.top,W,gh); y.shadowColor='transparent'; for(let k=0;k<16;k++) y.drawImage(cr,Math.cos(k*.3927)*e,M.top+Math.sin(k*.3927)*e,W,gh); y.drawImage(a,0,0,W,h); return b; }
  function draw(g,W,H,T,dpr){ if(!M) return; const e=T-T0; if(done&&!cache) cache=finish(W,dpr); const m=done?cl((T-(M.t1??=T))/.7):0;
    if(!done||m<1){ const st=M.st; for(const q of tiles){ const t=e-q.d; if(t<0) continue; const F=.62, k=t/F; let y; if(k<1) y=-20+(q.y+20)*k*k; else { const b=t-F; y=q.y-Math.abs(Math.sin(b*9))*Math.exp(-b*6)*st*2.2; } const n=cl(k); put(g,q.i,q.x+q.v*W*.10*(1-n),y,st*ZS*(1+(1-n)*.9),q.r+(1-n)*q.v*9); } }
    if(done){ g.save(); g.globalAlpha=ease(m); g.drawImage(cache,0,0,W,M.bottom+30); g.restore(); }
    for(const q of big){ const t=e-q.d; if(t<0||t>1.6) continue; const y=-q.s+(H+q.s*2)*Math.pow(t/1.25,2); if(y<H+q.s) put(g,q.i,q.x,y,q.s,q.r+q.w*t); }
    if(e>M.sec) done=true; }
  // 小さな箱から、花が一気にあふれて画面をおおい、はらはらと散る
  function burst(x,y,t){ jet={x,y,t,open:null,p:Array.from({length:170},(_,i)=>({i:i%N,gx:(i%10+.5+(rnd(i)-.5)*.9)/10,gy:((i/10|0)+.5+(rnd(i+99)-.5)*.9)/17,d:rnd(i+200)*.42,s:.20+.12*rnd(i+300),r:rnd(i+400)*6.28,w:(rnd(i+500)-.5)*5,f:rnd(i+600)}))}; }
  function drawJet(g,W,H,T){ if(!jet) return; const e=T-jet.t; let live=false; for(const q of jet.p){ const k=cl((e-q.d)/.55); if(k<=0){ live=true; continue; } const z=1-Math.pow(1-k,2.4); let x=jet.x+(q.gx*W*1.06-W*.03-jet.x)*z, y=jet.y+(q.gy*H*1.06-H*.03-jet.y)*z, a=1; const s=W*q.s*(.15+.95*z)*1.25; let r=q.r+q.w*(1-k); if(jet.open!==null){ const o=T-jet.open-q.f*.75; if(o>0){ y+=H*1.05*o*o; x+=Math.sin(o*5+q.r)*W*.05; r+=q.w*o*.6; } } if(y<H+s){ live=true; put(g,q.i,x,y,s,r,a); } } if(!live&&jet.open!==null) jet=null; }
  return { start, burst, drawJet, open(t){ if(jet) jet.open=t; }, get jet(){return !!jet}, draw, get done(){return done}, get box(){return M}, relay(lines,W,H,top,t,maxH){ start(lines,W,H,top,t-99,true,maxH); done=true; }, clear(){ jet=null; tiles=[]; big=[]; M=null; done=false; cache=null; } };
})();
