/* 描く道具：紙・光・部品 */
'use strict';
const PI=Math.PI,S=Math.sin,Co=Math.cos,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let sd=1;const seed=n=>{sd=(n*7919+17)%2147483647},rnd=(a=1,b)=>{sd=sd*16807%2147483647;const r=sd/2147483647;return b===undefined?r*a:a+r*(b-a)};
const Art={R:2};
{
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return[c,c.getContext('2d')]};
/* 和紙：長い繊維と細かな粒 */
let washi;const makeWashi=()=>{const n=420,[c,g]=cv(n,n);seed(5);for(let i=0;i<420;i++){const x=rnd(n),y=rnd(n),l=rnd(12,64),a=rnd(6.28),k=rnd(-1,1);g.strokeStyle=rnd()<.6?`rgba(255,255,255,${rnd(.05,.2)})`:`rgba(30,18,10,${rnd(.03,.11)})`;g.lineWidth=rnd(.4,1.5);for(const[ox,oy]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+Co(a)*l*.5+k*14,y+oy+S(a)*l*.5-k*10,x+ox+Co(a)*l,y+oy+S(a)*l);g.stroke()}}
  for(let i=0;i<5200;i++){g.fillStyle=rnd()<.5?`rgba(255,255,255,${rnd(.02,.13)})`:`rgba(0,0,0,${rnd(.02,.10)})`;g.fillRect(rnd(n),rnd(n),rnd(.6,1.8),rnd(.6,1.8))}return c};
Art.washi=(g,x,y,w,h,k=.5)=>{washi=washi||makeWashi();g.save();g.globalCompositeOperation='source-atop';g.scale(k,k);g.fillStyle=g.createPattern(washi,'repeat');g.fillRect(x/k,y/k,w/k,h/k);g.restore()};
/* 一枚の紙：影・色・切り口の明るい縁 */
Art.paper=(g,path,col,o={})=>{g.save();const d=o.d??1;if(d){g.shadowColor=`rgba(6,8,28,${o.sa??.5})`;g.shadowBlur=11*d*Art.R;g.shadowOffsetY=5*d*Art.R;g.shadowOffsetX=1.5*d*Art.R}g.fillStyle=col;g.beginPath();path(g);g.fill(o.rule||'nonzero');g.restore();if(o.edge!==0){g.save();g.beginPath();path(g);g.clip(o.rule||'nonzero');g.strokeStyle=`rgba(255,250,235,${o.edge??.32})`;g.lineWidth=2.2;g.translate(0,.9);g.beginPath();path(g);g.stroke();g.restore()}};
const paper=Art.paper;
Art.sprite=(w,h,ox,oy,draw,tex=.5)=>{const R=Art.R,[c,g]=cv(w*R,h*R);g.scale(R,R);g.translate(ox,oy);draw(g);if(tex)Art.washi(g,-ox,-oy,w,h,tex);return{c,w,h,ox,oy}};
Art.put=(g,s,x,y,r=0,sx=1,sy=sx)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!==1||sy!==1)g.scale(sx,sy);g.drawImage(s.c,-s.ox,-s.oy,s.w,s.h);g.restore()};
Art.glowS=()=>{const[c,g]=cv(256,256),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(255,236,180,1)');r.addColorStop(.15,'rgba(255,205,110,.62)');r.addColorStop(.45,'rgba(255,160,60,.2)');r.addColorStop(1,'rgba(255,130,40,0)');g.fillStyle=r;g.fillRect(0,0,256,256);return c};
Art.glow=(g,x,y,r,a=1)=>{Art._g=Art._g||Art.glowS();g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a);g.drawImage(Art._g,x-r,y-r,r*2,r*2);g.restore()};
/* なめらかな曲線の形 */
const blob=pts=>g=>{const n=pts.length;for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];if(!i)g.moveTo(...p1);g.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,...p2)}g.closePath()};
Art.blob=blob;const ell=(x,y,a,b,r=0)=>g=>{g.moveTo(x+a*Co(r),y+a*S(r));g.ellipse(x,y,a,b,r,0,PI*2)};Art.ell=ell;


}
