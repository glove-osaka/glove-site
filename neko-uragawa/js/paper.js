/* 画面いっぱいの紙：指に合わせて、曲がりながらめくれる。曲がり方は、丸い筒に紙を巻きつける計算で、1点ずつ求める */
'use strict';
{
const T=THREE,P=NK.paper={on:true,k:0,tr:0},{clamp,mix}=NK;let sc,cam,U,cv,cx,tx,last='',paw={};
const sp={x:0,y:0,vx:0,vy:0,tx:0,ty:0,k:90};/* 紙の端は、ばねで指を追いかける */
P.init=()=>{
  sc=new T.Scene();cam=new T.OrthographicCamera(0,1,1,0,-10,10);cv=document.createElement('canvas');cx=cv.getContext('2d');tx=new T.CanvasTexture(cv);tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;
  U={m:{value:tx},S:{value:new T.Vector2(1,1)},L:{value:new T.Vector2()},n:{value:new T.Vector2(.7,-.7)},R:{value:20},uT:{value:0},uA:{value:1},uK:{value:new T.Vector4(0,0,0,60)},uD:{value:1}};
  const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,premultipliedAlpha:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:U,vertexShader:'varying vec2 vP;uniform vec2 S;void main(){vP=uv*S;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`precision highp float;uniform sampler2D m;uniform vec2 S,L,n;uniform float R,uT,uA,uD;uniform vec4 uK;varying vec2 vP;
  float box(vec2 q){vec2 h=S*.5,a=abs(q-h)-h;return length(max(a,0.))+min(max(a.x,a.y),0.);}
  void main(){vec2 p=vP;float d=dot(p-L,n),r=max(R,.5);vec4 o=vec4(0.);
   vec2 f=p-n*d;float ex=max(box(f),0.);
   /* めくれた紙が、下の舞台に落とす影 */
   if(d>-1.){float s=max(d-r,0.);o.a=.50*exp(-s/(r*1.1+8.))*exp(-ex/(r+10.))*smoothstep(0.,14.,r);}
   /* 下の段：まだ平らな紙と、巻きはじめ */
   if(d<r){float u=d>0.?r*asin(clamp(d/r,0.,1.)):d;vec2 q=p+n*(u-d);float s=box(q),a=smoothstep(.8,-.8,s)*smoothstep(0.,-1.2,d-r);
    if(a>0.){vec2 w=q-uK.xy;float g=exp(-dot(w,w)/(uK.w*uK.w));vec2 gr=-2.*w/uK.w*g*uK.z;vec3 c=texture2D(m,(q-gr*5.)/S).rgb;
     float l=1.+dot(gr,normalize(vec2(-.5,.8)))*.20;if(d>0.)l*=1.-.42*pow(d/r,2.2);
     float s2=box(p-n*max(d,0.)+n*(3.14159*r-2.*min(d,0.)));l*=1.-.34*exp(-max(s2,0.)/(r*.75+7.))*smoothstep(0.,14.,r)*(1.-smoothstep(0.,.9,d/r));
     float al=a*(1.-uT*(1.-smoothstep(0.,1.,clamp(d/r,0.,1.))));o=vec4(c*l*uD*al,al)+o*(1.-al);}}
   /* 上の段：うら返って重なった紙 */
   if(d<r){float u=d>0.?r*(3.14159-asin(clamp(d/r,0.,1.))):3.14159*r-d;vec2 q=p+n*(u-d);float s=box(q),a=smoothstep(.8,-.8,s)*smoothstep(0.,-1.2,d-r);
    if(a>0.){vec3 c=mix(vec3(.955,.925,.865),texture2D(m,q/S).rgb,.10);float t=d>0.?d/r:0.,far=clamp(-d/(S.x*.9),0.,1.);
     float l=d>0.?1.03-.40*pow(t,3.):1.03-.07*smoothstep(0.,1.,-d/(r*2.4+1.))-.05*far;l+=.05*exp(-pow((t-.38)/.22,2.));float e=1.-.10*smoothstep(-2.6,-.6,s);
     o=vec4(c*l*e*uD*a,a)+o*(1.-a);}}
   gl_FragColor=o*uA;}`});
  const q=P.q=new T.Mesh(new T.PlaneGeometry(1,1),m);q.frustumCulled=false;q.renderOrder=0;sc.add(q);
  for(const k in COL){const t=new T.CanvasTexture(pawCv(k));t.minFilter=T.LinearFilter;t.generateMipmaps=false;const g=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,transparent:true,depthTest:false,toneMapped:false}));g.renderOrder=2;g.visible=false;sc.add(g);paw[k]=g}
  P.fit()};
/* 猫の手（毛を一本ずつ描く） */
const COL={kuro:['#121114','#302e36','#000'],boss:['#5b4a38','#a08a6c','#1a130d'],chatora:['#d58a45','#f3bf83','#a85c22'],shiro:['#efe9e0','#ffffff','#c9bfb2'],mike:['#f1ebe2','#ffffff','#cbbfae'],hachi:['#f1ebe2','#ffffff','#cbbfae']};
const pawCv=k=>{const[b,h,s]=COL[k],[c,g]=NK.cv(220,560),rnd=NK.rnd;const hair=(x,y,a,l,w,col,al)=>{g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+rnd(-1.5,1.5),y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()};
  const inside=(x,y)=>y>120?Math.abs(x-110)<60+(y-120)*.02:Math.hypot((x-110)/82,(y-100)/74)<1;
  g.lineCap='round';g.fillStyle=b;g.beginPath();g.ellipse(110,100,82,74,0,0,7);g.fill();g.fillRect(48,110,124,450);
  for(let i=0;i<9000;i++){const x=rnd(20,200),y=rnd(20,560);if(!inside(x,y))continue;const e=(x-110)/90,u=y<110?Math.atan2(y-150,x-110):-PI/2+e*.5;const lt=clamp(.5-e*.5-(y-60)/500);hair(x,y,u+rnd(-.25,.25),rnd(5,12),rnd(.7,1.8),rnd()<lt*.75?h:rnd()<.35?s:b,rnd(.25,.8))}
  if(k==='boss'||k==='chatora')for(const y of[190,250,315,380,445,510]){for(let i=0;i<420;i++){const x=rnd(50,170);hair(x,y+rnd(-10,10)+Math.abs(x-110)*.12,-PI/2+(x-110)/200,rnd(8,16),1.7,s,.6)}}
  /* 指のみぞ */
  for(const[x,r]of[[70,-.22],[110,0],[150,.22]]){g.save();g.translate(x,40);g.rotate(r);for(let i=0;i<46;i++)hair(rnd(-1.6,1.6),rnd(-14,34),PI/2,rnd(8,14),1.5,k==='kuro'?'#000':s,.34);g.restore()}
  for(const x of[52,91,130,168]){const y=x<60||x>160?58:40,q=g.createRadialGradient(x-5,y,1,x,y,24);q.addColorStop(0,h);q.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=k==='kuro'?.34:.5;g.fillStyle=q;g.fillRect(x-26,y-26,52,52)}
  const q=g.createLinearGradient(40,0,180,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.38)');g.globalCompositeOperation='source-atop';g.globalAlpha=1;g.fillStyle=q;g.fillRect(0,0,220,560);return c};
const PI=Math.PI;P.pawUrl=k=>pawCv(k).toDataURL();
/* 手の位置：画面の目盛り(px,上から)、向き、大きさ */
P.paw=(k,x,y,rot=0,w=70)=>{const g=paw[k];if(x===null){g.visible=false;return}g.visible=true;const h=w*560/220;g.scale.set(w,h,1);g.rotation.z=rot;const o=h/2-w*.42;g.position.set(x+Math.sin(rot)*o,innerHeight-y-Math.cos(rot)*o,1)};
P.noPaw=()=>{for(const k in paw)paw[k].visible=false};
/* ── 表に書かれている文字 ── */
let mode='blank';const FN='"NK Klee","Hiragino Mincho ProN",serif';let grain;
P.face=(m=mode)=>{mode=m;const d=Math.min(2,NK.dpr()*1.0),W=innerWidth,H=innerHeight;cv.width=Math.round(W*d);cv.height=Math.round(H*d);const g=cx;g.setTransform(d,0,0,d,0,0);g.fillStyle='#fbf8f0';g.fillRect(0,0,W,H);
  if(!grain){const[c,x]=NK.cv(256,256),i=x.createImageData(256,256);for(let k=0;k<i.data.length;k+=4){const v=NK.rnd()*255;i.data[k]=i.data[k+1]=i.data[k+2]=v<128?90:255;i.data[k+3]=Math.abs(v-128)*.07}x.putImageData(i,0,0);x.strokeStyle='rgba(150,120,80,.10)';for(let k=0;k<40;k++){const a=NK.rnd(256),b=NK.rnd(256),r=NK.rnd(6.28);x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(r)*12,b+Math.sin(r)*12,a+Math.cos(r+.5)*24,b+Math.sin(r+.5)*24);x.stroke()}grain=c}g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,W,H);
  const s0=Math.min(34,W*.078,H*.075);g.textAlign='center';g.textBaseline='middle';const t=NK.card.data.r?NK.card.honor(NK.card.data.r)+'へ':'大切なあなたへ';let s=s0;const F1=()=>g.font=`600 ${s}px ${FN}`;F1();while(s>13&&g.measureText(t).width>W*.86){s-=1;F1()}g.fillStyle='#43291a';
  if(m==='blank'){g.fillText(t,W/2,H*.40)}
  else{const L=NK.F.rowsOf(NK.card.big()),n=Math.max(...L.map(r=>r.length)),b=Math.min(W*.86/n,H*.13,74),y0=H*.46-(L.length-1)*b*.72;g.fillText(t,W/2,y0-b*1.35);g.font=`600 ${b*.94}px ${FN}`;g.fillStyle='#b23a2c';L.forEach((r,i)=>[...r].forEach((ch,j)=>g.fillText(ch,W/2+(j-(r.length-1)/2)*b,y0+i*b*1.44)));
    const f=NK.F.flowerCv;[[.10,.09,60,0],[.24,.045,42,1],[.045,.19,38,2],[.90,.90,64,3],[.76,.95,44,4],[.965,.80,36,5]].forEach(([x,y,r,c])=>{r*=Math.min(1.5,Math.max(.8,Math.min(W,H)/420));g.drawImage(f(c),W*x-r/2,H*y-r/2,r,r)})}
  tx.needsUpdate=true};
P.fit=()=>{const W=innerWidth,H=innerHeight;cam.right=W;cam.top=H;cam.updateProjectionMatrix();U.S.value.set(W,H);P.q.scale.set(W,H,1);P.q.position.set(W/2,H/2,0);P.D=Math.hypot(W,H);if(NK.card&&P.ready)P.face();if(P.amt<=0||!P.on)P.hold(0,0)};
/* ── めくる：右下の角を (x,y)（画面の目盛り, 上から）へ運ぶ ── */
P.amt=0;const set=(x,y)=>{const W=innerWidth,vx=W-x,vy=0-y,l=Math.hypot(vx,vy);P.amt=l/P.D;const R=Math.min(Math.max(26,W*.13),l*.30),f=(l+PI*R)/2*Math.min(1,l/(PI*R));const nx=l>.5?vx/l:.7,ny=l>.5?vy/l:-.7;U.n.value.set(nx,ny);U.R.value=R;U.L.value.set(W-nx*f,-ny*f);P.f=f;P.nx=nx;P.ny=ny;if(l<=.5){U.L.value.set(W+99,-99);U.R.value=.5}};
P.hold=(x,y)=>{/* すぐその位置へ：x,y は角からの動き（左へ, 上へ） */sp.x=sp.tx=innerWidth-x;sp.y=sp.ty=y;sp.vx=sp.vy=0;set(sp.x,sp.y)};
P.to=(px,py,k=90)=>{sp.k=k;let x=px,y=innerHeight-py;const vx=innerWidth-x;if(vx<6)x=innerWidth-6;if(y<2)y=2;sp.tx=x;sp.ty=y};
/* めくれた紙の端（つまんでいる角）の、いまの位置 */
P.corner=()=>[sp.x,innerHeight-sp.y];
P.goal=()=>P.D*2.15;
/* 最後までめくる／もとに戻す */
P.away=(d=.95)=>{const x0=sp.x,y0=sp.y,G=P.goal(),a=2.55,x1=innerWidth+Math.cos(a)*G,y1=Math.sin(a)*G;P.auto=true;return NK.tween(d,k=>{sp.x=sp.tx=mix(x0,x1,k);sp.y=sp.ty=mix(y0,y1,k);set(sp.x,sp.y)},t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2).then(()=>{P.auto=false;P.on=false})};
P.back=(d=1.5)=>{P.on=true;P.auto=true;const G=P.goal(),a=2.7;return NK.tween(d,k=>{const l=G*(1-k),b=mix(a,2.35,k);sp.x=sp.tx=innerWidth+Math.cos(b)*l;sp.y=sp.ty=Math.sin(b)*l;set(sp.x,sp.y)},t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2).then(()=>{P.auto=false;P.hold(0,0)})};
/* うらから、こつんと押す */
P.knock=(x,y,a=1,r=54,d=.55)=>{const v=U.uK.value;v.x=x;v.y=innerHeight-y;v.w=r;return NK.tween(d,(k,t)=>v.z=a*Math.sin(Math.PI*Math.min(1,t*1.0))*(1-t*.3),'lin').then(()=>v.z=0)};
P.bump=(x,y,a,r=54)=>U.uK.value.set(x,innerHeight-y,a,r);
P.reset=()=>{P.on=false;P.auto=false;P.tr=0;U.uK.value.z=0;P.noPaw();P.hold(0,0);U.uA.value=1};
P.update=dt=>{if(!P.on)return;U.uT.value=P.tr;if(P.auto)return;let t=Math.min(dt,.05);while(t>0){const h=Math.min(t,1/120);t-=h;const c=2*Math.sqrt(sp.k)*.82;sp.vx+=((sp.tx-sp.x)*sp.k-sp.vx*c)*h;sp.vy+=((sp.ty-sp.y)*sp.k-sp.vy*c)*h;sp.x+=sp.vx*h;sp.y+=sp.vy*h}set(sp.x,Math.max(0,sp.y))};
P.draw=()=>{if(!P.on&&!Object.values(paw).some(g=>g.visible))return;P.q.visible=P.on;const r=NK.renderer;r.autoClear=false;r.clearDepth();r.render(sc,cam);r.autoClear=true};
}
