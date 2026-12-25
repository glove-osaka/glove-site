/* 赤い糸：重さ・張り・たるみ・摩擦・反動をその場で計算する */
class Rope {
  constructor(n=30){ this.n=n; this.p=[]; this.grab=-1; this.finger={x:0,y:0}; this.tight=0; this.seg=10; this.tail=null; this.alive=false; }
  lay(a,b,sway=.10,keep=false){ // a=結び先 b=手前の端。床の上でゆるくたるんだ形に置く
    const dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy), nx=-dy/L, ny=dx/L; this.home=u=>{ const k=Math.sin(u*Math.PI*2.1)*L*sway*Math.sin(u*Math.PI)**.6; return {x:a.x+dx*u+nx*k,y:a.y+dy*u+ny*k*.6}; };
    const old=keep&&this.p.length===this.n?this.p.map(q=>({x:q.x,y:q.y,px:q.x,py:q.y})):null; this.p=Array.from({length:this.n},(_,i)=>{ const q=this.home(i/(this.n-1)); return {x:q.x,y:q.y,px:q.x,py:q.y}; }); let s=0; for(let i=1;i<this.n;i++) s+=Math.hypot(this.p[i].x-this.p[i-1].x,this.p[i].y-this.p[i-1].y); this.seg=s/(this.n-1); this.a={...a}; this.b={...b}; this.alive=true; if(old) this.p=old; }  // keep: 今の形から、ゆっくりたるんで落ち着く
  step(dt,anchor,end){ // anchor: 動く結び先, end: 手前の端を固定する位置（引かれている時）
    const P=this.p, n=this.n; const K=Math.min(3,Math.max(1,Math.round(dt*120)));
    const ax=anchor?anchor.x-this.a.x:0, ay=anchor?anchor.y-this.a.y:0;
    for(let k=0;k<K;k++){
      for(let i=1;i<n;i++){ const q=P[i], vx=(q.x-q.px)*.90, vy=(q.y-q.py)*.90; q.px=q.x; q.py=q.y; let gx=0,gy=.035; if(this.grab<0&&!end){ const h=this.home(i/(n-1)), w=1-i/(n-1); gx=(h.x+ax*w-q.x)*.012; gy=(h.y+ay*w-q.y)*.012; } q.x+=vx+gx; q.y+=vy+gy; }
      for(let it=0;it<18;it++){
        if(anchor){ P[0].x=anchor.x; P[0].y=anchor.y; } if(end){ P[n-1].x=end.x; P[n-1].y=end.y; } if(this.grab>=0){ const g=P[this.grab]; g.x=this.finger.x; g.y=this.finger.y; }
        for(let i=1;i<n;i++){ const a=P[i-1],b=P[i]; let dx=b.x-a.x,dy=b.y-a.y; const d=Math.hypot(dx,dy)||1e-4; if(d<=this.seg) continue; const f=(d-this.seg)/d*.5; dx*=f; dy*=f; const fa=(i-1===0&&anchor)||i-1===this.grab, fb=(i===n-1&&end)||i===this.grab; if(!fa){ a.x+=fb?dx*2:dx; a.y+=fb?dy*2:dy; } if(!fb){ b.x-=fa?dx*2:dx; b.y-=fa?dy*2:dy; } }
      }
    }
    if(this.grab>0&&anchor){ const d=Math.hypot(this.finger.x-anchor.x,this.finger.y-anchor.y); this.tight=Math.min(1,Math.max(0,(d/(this.seg*this.grab)-.9)/.25)); } else this.tight=end&&anchor?Math.min(1,Math.max(0,(Math.hypot(end.x-anchor.x,end.y-anchor.y)/(this.seg*(n-1))-.8)/.2)):this.tight*.93;
  }
  near(x,y){ let b=1e9,k=-1; for(let i=3;i<this.n;i++){ const d=Math.hypot(this.p[i].x-x,this.p[i].y-y); if(d<b){b=d;k=i;} } return [b,k]; }
}
const Draw = {
  smooth(P,per=5){ const o=[]; const n=P.length; for(let i=0;i<n-1;i++){ const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)]; for(let k=0;k<per;k++){ const t=k/per,t2=t*t,t3=t2*t; o.push({x:.5*(2*b.x+(c.x-a.x)*t+(2*a.x-5*b.x+4*c.x-d.x)*t2+(3*b.x-a.x-3*c.x+d.x)*t3),y:.5*(2*b.y+(c.y-a.y)*t+(2*a.y-5*b.y+4*c.y-d.y)*t2+(3*b.y-a.y-3*c.y+d.y)*t3)}); } } o.push(P[n-1]); return o; },
  /* 撚りのある毛糸。w0→w1: 奥から手前へ太くなる  glow: 0=ふつうの糸 1=光の糸 */
  yarn(g,P,w0,w1,{glow=0,shadow=.4,alpha=1,time=0}={}){
    if(P.length<2) return; const n=P.length, W=i=>w0+(w1-w0)*(i/(n-1)); g.save(); g.lineCap='round'; g.lineJoin='round'; g.globalAlpha=alpha;
    const run=(off,mul,style,step=6,add=0)=>{ g.strokeStyle=style; for(let i=0;i<n-1;i+=step){ g.lineWidth=Math.max(.4,W(i)*mul+add); g.beginPath(); g.moveTo(P[i].x+off,P[i].y+off*1.5); for(let j=i+1;j<=Math.min(n-1,i+step);j++) g.lineTo(P[j].x+off,P[j].y+off*1.5); g.stroke(); } };
    if(shadow>0){ run(w1*.55,1.7,`rgba(20,6,0,${.13*shadow})`); run(w1*.45,1.05,`rgba(20,6,0,${.32*shadow})`); }
    if(glow>0){ g.globalCompositeOperation='lighter'; const b=.85+.15*Math.sin(time*2.4); run(0,1,`rgba(255,40,40,${.055*glow*b})`,8,26); run(0,1,`rgba(255,50,45,${.12*glow*b})`,8,12); run(0,1,`rgba(255,80,60,${.22*glow*b})`,8,4.5); g.globalCompositeOperation='source-over'; }
    run(0,1,'#6d0a10'); run(0,.80,glow>.5?'#e8303a':'#b5131f'); run(-w1*.10,.36,glow>.5?'#ff8a78':'#dd3a42');
    // 撚りの目と毛羽
    let s=0,next=0,k=0; for(let i=1;i<n;i++){ const a=P[i-1],b=P[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1; const tx=dx/d,ty=dy/d; while(s+d>next){ const u=(next-s)/d,x=a.x+dx*u,y=a.y+dy*u,w=W(i); g.strokeStyle='rgba(70,4,10,.55)'; g.lineWidth=Math.max(.5,w*.16); g.beginPath(); g.moveTo(x-ty*w*.42-tx*w*.34,y+tx*w*.42-ty*w*.34); g.lineTo(x+ty*w*.42+tx*w*.34,y-tx*w*.42+ty*w*.34); g.stroke(); if(k++%3===0&&w>2.4){ const r=((k*7919)%17)/17-.5; g.strokeStyle='rgba(214,50,56,.5)'; g.lineWidth=.6; g.beginPath(); g.moveTo(x-ty*w*.4*Math.sign(r),y+tx*w*.4*Math.sign(r)); g.lineTo(x-ty*w*(1.0+Math.abs(r))*Math.sign(r)+tx*w*r,y+tx*w*(1.0+Math.abs(r))*Math.sign(r)+ty*w*r); g.stroke(); } next+=Math.max(2.2,w*.78); } s+=d; }
    if(glow>.3){ g.globalCompositeOperation='lighter'; run(-w1*.05,.22,`rgba(255,225,205,${.75*glow})`); }
    g.restore();
  },
  spark(g,x,y,r,a=1){ g.save(); g.globalCompositeOperation='lighter'; const q=g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,`rgba(255,240,220,${a})`); q.addColorStop(.18,`rgba(255,120,90,${.7*a})`); q.addColorStop(1,'rgba(255,30,30,0)'); g.fillStyle=q; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.restore(); }
};
/* 「ありがとう」を一本の糸で描く。描いた分は別の画面にためて軽くする */
class Writer {
  constructor(W,H,dpr,top,a,b){ this.W=W; this.H=H; this.dpr=dpr; const {pts,cell,A0,B0}=buildLetters(W,H,top,a,b); this.A0=A0; this.B0=B0; this.top=top; this.P=pts; this.cell=cell; this.c=document.createElement('canvas'); this.c.width=W*dpr; this.c.height=H*dpr; this.g=this.c.getContext('2d'); this.g.scale(dpr,dpr); this.h=document.createElement('canvas'); this.h.width=this.c.width; this.h.height=this.c.height; this.hg=this.h.getContext('2d'); this.hg.scale(dpr,dpr); const mk=()=>{ const c=document.createElement('canvas'); c.width=this.c.width; c.height=this.c.height; const x=c.getContext('2d'); x.scale(dpr,dpr); x.lineCap='round'; return [c,x]; }; [this.b,this.bg]=mk(); [this.l,this.lg]=mk(); this.len=[0]; let s=0; for(let i=1;i<pts.length;i++){ s+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y)*(pts[i].ink?1:.55); this.len.push(s); } this.total=s; this.i=0; this.dust=[]; }
  to(k){ // k:0→1
    const s=this.total*k; const P=this.P, g=this.g, hg=this.hg, B=this.cell*.072; g.lineCap=hg.lineCap='round';
    while(this.i<P.length-1&&this.len[this.i+1]<=s+.01){ const a=P[this.i], b=P[this.i+1], w=Math.max(1.1,b.w*B), ink=b.ink; hg.globalCompositeOperation='lighter'; for(const [m,c] of ink?[[w+30,'rgba(255,20,30,.0065)'],[w+15,'rgba(255,30,34,.013)'],[w+5,'rgba(255,60,48,.030)']]:[[w+9,'rgba(255,30,40,.014)']]){ hg.strokeStyle=c; hg.lineWidth=m; hg.beginPath(); hg.moveTo(a.x,a.y); hg.lineTo(b.x,b.y); hg.stroke(); }
      const seg=(m,c,ox=0,g=this.g)=>{ g.strokeStyle=c; g.lineWidth=m; g.beginPath(); g.moveTo(a.x+ox,a.y+ox); g.lineTo(b.x+ox,b.y+ox); g.stroke(); }; if(ink){ seg(w*1.16,'#8c0a16',0,this.bg); seg(w*.90,'#f43a3e'); seg(w*.46,'#ff8a78',-w*.06,this.lg); seg(w*.17,'#ffeadd',-w*.09,this.lg); if(this.len[this.i]-(this.tw||0)>w*.95){ this.tw=this.len[this.i]; const d=Math.hypot(b.x-a.x,b.y-a.y)||1,tx=(b.x-a.x)/d,ty=(b.y-a.y)/d; g.strokeStyle='rgba(150,8,20,.34)'; g.lineWidth=Math.max(.5,w*.12); g.beginPath(); g.moveTo(b.x-ty*w*.42-tx*w*.3,b.y+tx*w*.42-ty*w*.3); g.lineTo(b.x+ty*w*.42+tx*w*.3,b.y-tx*w*.42+ty*w*.3); g.stroke(); } } else { g.globalAlpha=.60; seg(w,'#a81824'); seg(w*.5,'#e2555a'); g.globalAlpha=1; }
      this.i++; if(this.i%2===0) this.dust.push({x:b.x,y:b.y,vx:(Math.random()-.5)*14,vy:8+Math.random()*16,l:1,r:.6+Math.random()*1.3}); }
    return P[Math.min(this.i,P.length-1)];
  }
  draw(g,t,dt,head,a=1){ g.save(); g.globalAlpha=a*(.86+.14*Math.sin(t*1.5)); g.globalCompositeOperation='lighter'; g.drawImage(this.h,0,0,this.W,this.H); g.restore(); g.save(); g.globalAlpha=a; g.drawImage(this.b,0,0,this.W,this.H); g.drawImage(this.c,0,0,this.W,this.H); g.globalAlpha=a*.80; g.drawImage(this.l,0,0,this.W,this.H); g.globalAlpha=a; g.globalCompositeOperation='lighter'; this.dust=this.dust.filter(d=>(d.l-=dt*.75)>0); for(const d of this.dust){ d.x+=d.vx*dt; d.y+=d.vy*dt; g.globalAlpha=a*d.l; g.fillStyle='#ffb09a'; g.beginPath(); g.arc(d.x,d.y,d.r,0,7); g.fill(); } g.restore(); if(head){ const p=this.P[this.i]; Draw.spark(g,p.x,p.y,26,.95); } }
}
