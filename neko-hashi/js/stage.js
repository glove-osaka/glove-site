/* 舞台：昼の岸・夜の岸・つながった世界・橋・おみやげ */
'use strict';
NK.loadPics=async on=>{const T=THREE,ks=Object.keys(PICS);let n=0;NK.pic={};NK.px={};await Promise.all(ks.map(k=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.needsUpdate=true;t.anisotropy=4;t.minFilter=T.LinearMipmapLinearFilter;NK.pic[k]=t;NK.px[k]=i;on(++n/ks.length);r()};i.onerror=()=>j(Error(k));i.src=PICS[k];PICS[k]=null})))};
NK.makeStage=()=>{
const T=THREE,{rnd,mix,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,scene=NK.scene,F=NK.F={},V=(x,y,z)=>new T.Vector3(x,y,z);
scene.fog.near=400;scene.fog.far=900;
/* ── 絵を貼った板。画面の外側は、絵の端をくり返して自然につなぐ ── */
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const pic=(name,o={})=>new T.ShaderMaterial({transparent:!!o.alpha,side:2,depthWrite:o.dw!==false,uniforms:{m:{value:NK.pic[name]},uB:{value:1},uT:{value:V(1,1,1)},uE:{value:o.edge||1},uN:{value:o.n||1},uV:{value:o.v||0},uA:{value:1},uBl:{value:0},uY:{value:o.ext||0},uS:{value:0}},vertexShader:VS,fragmentShader:`uniform sampler2D m;uniform float uB,uE,uN,uV,uA,uBl,uY,uS;uniform vec3 uT;varying vec2 vU;
 void main(){float x=(vU.x-.5)*uN+.5,e=uE,o=0.;if(x<0.){o=-x;float t=mod(-x,2.*e);x=t<e?t:2.*e-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.*e);x=1.-(t<e?t:2.*e-t);}
 vec4 c=texture2D(m,vec2(x,abs(vU.y*(1.+uY)-uY)),uBl);if(c.a*uA<.02)discard;vec3 q=c.rgb;if(uS>3.5)q=vec3(min(1.,q.r*1.10+.05),mix(q.g,q.r,.52)+.03,mix(q.b,q.r,.58)+.03);else if(uS>2.5)q=vec3(q.r,q.r*.80,q.b);else if(uS>1.5)q=mix(q.brg,vec3(q.r),.22)+vec3(0.,.16*q.r,0.);else if(uS>.5)q=mix(q.gbr,vec3(q.r),.18)+vec3(.10*q.r,0.,0.);vec3 k=q*uB*uT*(1.-uV*smoothstep(0.,1.1,o));gl_FragColor=vec4(k,c.a*uA);}`});
const Z=-1.3,N=5;
/* ぼかし（古い機種でも動く、影を使った方法） */
const blurry=(x,b,col,fn)=>{x.save();x.shadowColor=col;x.shadowBlur=b*2;x.shadowOffsetX=4000;x.translate(-4000,0);fn();x.restore()};
const back=(name,H,y0,o={})=>{const i=NK.px[name],W=H*i.naturalWidth/i.naturalHeight,m=pic(name,{n:N,...o}),ex=o.ext||0,q=new T.Mesh(new T.PlaneGeometry(W*N,H*(1+ex)),m);q.position.set(0,-H*(1-y0)+H/2-H*ex/2,o.z??Z);q.visible=false;q.renderOrder=-5;scene.add(q);return{q,m,W,H,ex,y0:-H*(1-y0),z:o.z??Z}};


/* 三つの景色。a=いまの景色、b=次の景色。uF=次の景色が広がる大きさ。画面の外は、岸の側は岸を、雲の側は雲だけを続ける */
for(const n of['hiru','yoru','asa']){NK.pic[n].generateMipmaps=false;NK.pic[n].minFilter=T.LinearFilter}
const Mm=new T.ShaderMaterial({side:2,uniforms:{a:{value:NK.pic.hiru},b:{value:NK.pic.asa},uF:{value:0},uT:{value:0},uB:{value:1},uN:{value:N},uY:{value:.25},uS:{value:0},uS2:{value:2},uO:{value:new T.Vector2(.5,.5)},uC:{value:V(1,1,1)},h:{value:NK.pic.hiru},g:{value:NK.pic.yoru}},vertexShader:VS,fragmentShader:`uniform sampler2D a,b,h,g;uniform float uF,uT,uB,uN,uY,uS,uS2;uniform vec2 uO;uniform vec3 uC;varying vec2 vU;
 float pp(float v,float n){v=mod(v,2.*n);return v<n?v:2.*n-v;}
 float fx(float x,float s){if(s<.5)return x<0.?pp(-x,.40):x>1.?1.-pp(x-1.,.38):x;if(s<1.5)return x<0.?pp(-x,.38):x>1.?1.-pp(x-1.,.40):x;return x<0.?pp(-x,.20):x>1.?1.-pp(x-1.,.20):x;}
 vec3 ns(vec3 c,float X,float yy,float s){if(s<.5||s>1.5||X>0.)return c;return mix(c,texture2D(g,vec2(.98-pp(-X,.44),yy)).rgb,smoothstep(0.,.14,-X)*smoothstep(.60,.70,yy));}
 vec3 wd(vec3 c,float X,float yy,float s){if(s<1.5)return c;c=mix(texture2D(h,vec2(fx(X,0.),yy)).rgb,c,smoothstep(0.,.11,X));return mix(c,texture2D(g,vec2(fx(X,1.),yy)).rgb,smoothstep(.89,1.,X));}
 void main(){float X=(vU.x-.5)*uN+.5,y=vU.y*(1.+uY)-uY;float yy=abs(y);vec3 A=wd(ns(texture2D(a,vec2(fx(X,uS),yy)).rgb,X,yy,uS),X,yy,uS)*uC,c=A;
  if(uF>0.){vec3 B=wd(ns(texture2D(b,vec2(fx(X,uS2),yy)).rgb,X,yy,uS2),X,yy,uS2);vec2 q=vec2((X-uO.x)*.5625,y-uO.y);float r=length(q),z=1.-smoothstep(uF-.10,uF,r),e=exp(-pow((r-uF+.04)/.045,2.))*step(uF,1.5);c=mix(A,B*(1.+.012*sin(uT*1.4+X*5.)),z)+e*vec3(.55,.42,.26);}
  gl_FragColor=vec4(c*uB,1.);}`});
{const H=8.6,W=H*1260/2240,q=new T.Mesh(new T.PlaneGeometry(W*N,H*1.25),Mm);q.renderOrder=-5;scene.add(q);const y0=-H*(1-.5215);q.position.set(0,y0+H/2-H*.125,Z);F.sets={koba:{q,m:Mm,W,H,ex:.25,y0,z:Z}};F.M=Mm.uniforms}
F.at=(n,u,v)=>{const s=F.sets[n];return V((u-.5)*s.W,s.y0+s.H*(1-v),s.z+.03)};
F.pt=(px,py,n)=>F.at('koba',px/576,py/1024);
/* 台や机の上に置く物：カメラが動いても、絵からずれないよう毎回そろえる */
const seats=new Map();F.seat=(o,px,py,z=-.62,s=1)=>{seats.set(o,{p:F.pt(px,py),z,s});o.root?o.root.scale.setScalar(s):o.scale.setScalar(s)};F.unseat=o=>seats.delete(o);
F.seatPos=(px,py,z=-.62)=>{const p=F.pt(px,py),c=NK.camera.position,t=(z-c.z)/(p.z-c.z);return V(c.x+(p.x-c.x)*t,c.y+(p.y-c.y)*t,z)};
F.post=()=>{const c=NK.camera.position;for(const[o,q]of seats){const t=(q.z-c.z)/(q.p.z-c.z),x=c.x+(q.p.x-c.x)*t,y=c.y+(q.p.y-c.y)*t;if(o.root){o.root.position.set(x,y,q.z);o.gy=y}else o.position.set(x,y+(o.hh||0)*q.s+(o.dy||0),q.z)}};
/* ── 光 ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={hiru:['#e6f0ff','#7a8a5a',.86,'#fff6e0',.95,[-3,8,6],'#fff2d0',.3,[-2,3,2],'#ffffff',.6,[0,4,0]],yoru:['#8fb0ea','#20304a',.62,'#c8dcff',.55,[-4,7,4],'#ffb060',0,[0,1,1],'#a8c8ff',.7,[-1.5,4,0]],yami:['#6f90cc','#141f36',.36,'#a8c4f0',.30,[-4,7,4],'#ffb060',0,[0,1,1],'#90b4f0',.4,[-1.5,4,0]],asa:['#ffe8dc','#a07868',.84,'#ffe0c0',.95,[0,5,-3],'#ffc890',.7,[0,2,2],'#ffd8b0',1.2,[0,3,-1]]};
const num=(a,b,k)=>a+(b-a)*k,cA=new T.Color(),cB=new T.Color();
/* a から b へ k だけ変えた光を当てる（目・鼻と毛で同じ光になる） */
F.light=(a,b=a,k=0)=>{const l=LT[a],m=LT[b],U=NK.furU,co=i=>cA.set(l[i]).lerp(cB.set(m[i]),k).clone(),v=i=>num(l[i],m[i],k),p=i=>l[i].map((x,j)=>num(x,m[i][j],k)),cp=(u,c,i)=>u.value.copy(c).multiplyScalar(i);const h=co(0),g=co(1),kc=co(3),q=co(6),r=co(9);hemi.color.copy(h);hemi.groundColor.copy(g);hemi.intensity=v(2);key.color.copy(kc);key.intensity=v(4);key.position.set(...p(5));p1.color.copy(q);p1.intensity=v(7);p1.position.set(...p(8));cp(U.uHs,h,v(2));cp(U.uHg,g,v(2));cp(U.uDc,kc,v(4));U.uDd.value.set(...p(5)).normalize();cp(U.uC1,q,v(7));U.uP1.value.set(...p(8));cp(U.uC2,r,v(10));U.uP2.value.set(...p(11));U.uFn.value=400;U.uFf.value=900};
F.glowAt=(p,c,i)=>{p1.position.copy(p);p1.color.set(c);p1.intensity=i;NK.furU.uP1.value.copy(p);NK.furU.uC1.value.set(c).multiplyScalar(i)};

/* ── 足もとの影 ── */
F.sh={};for(const k in NK.cats){const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';



/* ── 小物 ── */
const mesh=(n,h)=>{const m=new T.Mesh(new T.PlaneGeometry(h*NK.px[n].naturalWidth/NK.px[n].naturalHeight,h),pic(n,{alpha:true}));m.visible=false;m.hh=h/2;return m};
F.P={};for(const[n,h]of[['ita',.17],['cho',.52],['hana',.60],['suzu',.52],['sakana',.42]]){F.P[n]=mesh(n,h);scene.add(F.P[n])}
F.give=(n,c,x,y,z,rz=0,s=1)=>{const m=F.P[n];c.sqG.add(m);m.position.set(x,y,z);m.rotation.set(0,0,rz);m.scale.setScalar(s);m.visible=true;return m};
F.drop=m=>{m.updateWorldMatrix(true,false);const p=V(0,0,0).applyMatrix4(m.matrixWorld);scene.add(m);m.position.copy(p);m.rotation.set(0,0,0);return m};
/* ── 紙の花（6色） ── */
const FC=[['#d8322f','#f0675c','#f4c542'],['#e8688c','#f7a3b8','#fff0c0'],['#f0a92c','#fbd264','#fff4cc'],['#4fb0ac','#8ed6cf','#fff0b0'],['#9a7cc8','#c4aee6','#ffe9a0'],['#ee7a48','#fbae82','#ffe08a']],fc={};
F.flowerCv=i=>fc[i]||(fc[i]=(()=>{const[c,x]=NK.cv(200,200),[a,b,m]=FC[i];x.translate(100,100);for(let l=0;l<4;l++){const R=94-l*20,n=14-l*2;for(let k=0;k<n;k++){x.save();x.rotate(k/n*PI*2+l*.23);const g=x.createLinearGradient(0,-R,0,-R*.2);g.addColorStop(0,b);g.addColorStop(1,a);x.fillStyle=g;x.shadowColor='rgba(60,10,10,.42)';x.shadowBlur=5;x.shadowOffsetY=2;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-R*.26,-R*.45,-R*.20,-R*.92,0,-R);x.bezierCurveTo(R*.20,-R*.92,R*.26,-R*.45,0,0);x.fill();x.restore()}}x.shadowBlur=3;x.fillStyle=m;for(let k=0;k<26;k++){const r=Math.sqrt(k)*2.7,t=k*2.4;x.beginPath();x.arc(Co(t)*r,S(t)*r,2.7,0,7);x.fill()}return c})());
/* ── 橋：昼の半分(0)と、夜の半分(1)。c0〜c1 の部分だけ見せて、のびていくように見せる ── */
F.rowsOf=w=>{const a=[...w];if(!a.length)return['・'];const k=NK.CUT[w]||(a.length>7?Math.floor(a.length/2):a.length);return k<a.length?[a.slice(0,k).join(''),a.slice(k).join('')]:[w]};
const BW=150/576*F.sets.koba.W,BH=BW*NK.px.hasi.naturalHeight/NK.px.hasi.naturalWidth;F.BW=BW;F.BH=BH;F.DY=F.pt(0,533).y;
const bm=()=>new T.ShaderMaterial({transparent:true,side:2,uniforms:{m:{value:NK.pic.hasi},c:{value:new T.Vector2(0,1)},uB:{value:1},uT:{value:V(1,1,1)},uG:{value:0}},vertexShader:VS,fragmentShader:'uniform sampler2D m;uniform vec2 c;uniform float uB,uG;uniform vec3 uT;varying vec2 vU;void main(){if(vU.x<c.x||vU.x>c.y)discard;vec4 q=texture2D(m,vU);if(q.a<.04)discard;gl_FragColor=vec4(q.rgb*uB*uT+uG*vec3(.6,.42,.18)*q.a,q.a);}'});
F.br=[0,1,2].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(BW*1.10,BH*1.10),bm());m.visible=false;scene.add(m);return m});
/* i=どちらの半分、px=左の端（絵の目盛り）、c0〜c1=見せる範囲 */
F.bridge=(i,px,c0=0,c1=1)=>{const m=F.br[i];m.visible=c1>c0+.001;m.position.set(F.pt(px,0).x+BW/2,F.DY+BH*.156,Z+.12+i*.004);m.material.uniforms.c.value.set(c0,c1);return m};
/* 飛んでくる板 */
F.ita=[];for(let i=0;i<8;i++){const m=mesh('ita',.13);m.scale.set(.62,1,1);scene.add(m);F.ita.push(m)}
/* ゲームの橋 */
F.gb=[];for(let i=0;i<14;i++){const m=new T.Mesh(new T.PlaneGeometry(1.545,1.545*BH/BW),bm());m.visible=false;scene.add(m);F.gb.push(m)}F.bells=[];for(let i=0;i<8;i++){const m=mesh('suzu',.42);scene.add(m);F.bells.push(m)}
/* 手紙 */
{const[c,x]=NK.cv(300,200),t=new T.CanvasTexture(c);x.fillStyle='#fffaf0';x.strokeStyle='#d9c6a2';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(6,6,288,188,10):x.rect(6,6,288,188);x.fill();x.stroke();x.fillStyle='#f4e8d2';x.beginPath();x.moveTo(8,10);x.lineTo(150,116);x.lineTo(292,10);x.closePath();x.fill();x.stroke();x.fillStyle='#c8372f';x.beginPath();x.moveTo(150,140);x.bezierCurveTo(108,112,118,84,138,88);x.quadraticCurveTo(148,90,150,102);x.quadraticCurveTo(152,90,162,88);x.bezierCurveTo(182,84,192,112,150,140);x.fill();NK.pic.fumi=t;NK.px.fumi={naturalWidth:300,naturalHeight:200};F.P.fumi=mesh('fumi',.40);scene.add(F.P.fumi)}
/* ちょうちんの明かり */
F.lamp=NK.glow('#ff9a4a',2.6,0);scene.add(F.lamp);F.lampK=0;
F.beam=NK.glow('#ffd98a',4,0);scene.add(F.beam);
/* 生花の花びらがふる */
const PET=NK.calm?70:170;{const[c,x]=NK.cv(64,64),q0=x.createLinearGradient(0,4,0,60);q0.addColorStop(0,'#ffffff');q0.addColorStop(.6,'#e8dcdc');q0.addColorStop(1,'#a88f8a');x.fillStyle=q0;x.beginPath();x.moveTo(32,61);x.bezierCurveTo(2,44,4,8,24,5);x.quadraticCurveTo(32,11,40,5);x.bezierCurveTo(60,8,62,44,32,61);x.fill();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const geo=new T.PlaneGeometry(.10,.11,2,1),q=geo.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.abs(q.getX(i))*.35);F.pets=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:t,alphaTest:.35,side:2,color:'#fff'}),PET);const pc=['#d8283a','#f590a8','#ffc98a','#ffd9d2','#c79ade','#f7a07a'].map(k=>new T.Color(k));for(let i=0;i<PET;i++)F.pets.setColorAt(i,pc[i%6]);F.pets.frustumCulled=false;scene.add(F.pets)}
const PB=[];for(let i=0;i<PET;i++)PB.push({l:0});let pbi=0;F.fall=0;const m4=new T.Matrix4(),qq=new T.Quaternion(),eu=new T.Euler(),v1=V(0,0,0),v2=V(0,0,0);
const petal=(x,y,z,v,l)=>{Object.assign(PB[pbi++%PET],{x,y,z,v,l,m:l,r:[rnd(6),rnd(6),rnd(6)],w:[rnd(-4,4),rnd(-3,3),rnd(-4,4)],s:rnd(.7,1.35),ph:rnd(6)})};
/* 金箔：光を受けて、きらきら返る */
const GN=NK.calm?40:120,GB=[];{const g=new T.PlaneGeometry(.052,.052);F.gold=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#ffd36a',metalness:1,roughness:.22,envMap:NK.env,envMapIntensity:2.6,emissive:'#a8691a',emissiveIntensity:.55,side:2}),GN);F.gold.frustumCulled=false;scene.add(F.gold);for(let i=0;i<GN;i++)GB.push({l:0})}let gbi=0;F.goldFall=0;
const leaf=(x,y,z,v,l)=>{Object.assign(GB[gbi++%GN],{x,y,z,v,l,m:l,r:[rnd(6),rnd(6),rnd(6)],w:[rnd(-7,7),rnd(-5,5),rnd(-6,6)],s:rnd(.6,1.5),ph:rnd(6)})};
/* 左右から、金箔が吹き上がる */
F.goldUp=(n,x=2.4,y=.3,z=-.2,up=6.2)=>{for(let i=0;i<n;i++){const s=i%2?1:-1;leaf(s*x+rnd(-.2,.2),y,z+rnd(-.2,.3),[-s*rnd(.1,2.2),rnd(.55,1)*up,rnd(-.2,1.4)],rnd(5,8))}};
/* 後光：文字の後ろから広がる、金色の光のすじ */
{const p=F.pt(288,470),m=F.halo=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:VS,fragmentShader:`uniform float uA,uT;varying vec2 vU;void main(){vec2 p=(vU-.5)*2.;float r=length(p),a=atan(p.y,p.x);float k=pow(.5+.5*sin(a*14.+uT*.35),3.)*.65+pow(.5+.5*sin(a*9.-uT*.22+1.),4.)*.5;float f=smoothstep(.07,.24,r)*pow(max(0.,1.-r),1.7);gl_FragColor=vec4(vec3(1.,.80,.50)*(k*f*.42)*uA,1.);}`}));m.position.set(p.x,p.y,p.z+.04);m.renderOrder=-1;m.visible=false;scene.add(m)}
/* 壁から、紙の花が吹き出す */
F.burst=n=>{for(let i=0;i<n;i++){const p=F.pt(rnd(150,430),rnd(480,560));petal(p.x,p.y,-1.0,[rnd(-1.4,1.4),rnd(1.2,3.6),rnd(.1,1.2)],rnd(4.5,8))}};
/* ── ハートの光 ── */
const[hc,hx]=NK.cv(128,128);{hx.shadowColor='#fff';hx.shadowBlur=14;hx.fillStyle='#fff';hx.beginPath();hx.moveTo(64,104);hx.bezierCurveTo(8,64,20,22,46,24);hx.bezierCurveTo(56,25,62,34,64,42);hx.bezierCurveTo(66,34,72,25,82,24);hx.bezierCurveTo(108,22,120,64,64,104);hx.fill()}const hT=new T.CanvasTexture(hc),HS=[];for(let i=0;i<60;i++){const s=new T.Sprite(new T.SpriteMaterial({map:hT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,color:['#ff7a8a','#ffb45a','#ffd98a','#ff9aa8'][i%4]}));s.visible=false;scene.add(s);HS.push({s,l:0})}let hi=0;F.rise=0;
F.heart=(x,y,z,n=1,o={})=>{for(let i=0;i<n;i++){const h=HS[hi++%HS.length],a=rnd(6.283),v=rnd(.2,1)*(o.v||0);Object.assign(h,{x:x+rnd(-1,1)*(o.w||.1),y:y+rnd(-1,1)*(o.h||.1),z:z+rnd(-.2,.4),vx:Co(a)*v,vy:S(a)*v+rnd(.5,1.1)*(o.up??1),l:rnd(2,4),ph:rnd(6),q:rnd(.14,.34)*(o.s||1)});h.m=h.l}};
const soft=(n,sz,col,op)=>{const p=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:sz,color:col,transparent:true,opacity:op,depthWrite:false}));o.frustumCulled=false;o.visible=false;scene.add(o);o.p=p;o.n=n;return o};

const du=F.air=soft(80,.05,'#fff0cc',.6),DB=[];for(let i=0;i<du.n;i++)DB.push([rnd(-4,4),rnd(.2,5),rnd(-1,2.4),rnd(6.28)]);
/* ── 煙と光の粒 ── */
F.puffs=[];for(let i=0;i<72;i++){const s=new T.Sprite(new T.SpriteMaterial({map:NK.puffTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);F.puffs.push({s,life:0})}let pi=0;
F.puff=(x,y,z,o={})=>{const p=F.puffs[pi++%F.puffs.length];p.s.material.color.set(o.col||'#efe6dc');p.s.position.set(x,y,z);p.s.material.rotation=rnd(6.28);p.v=[(o.vx||0)+rnd(-.35,.35),(o.vy??1)+rnd(-.2,.3),(o.vz||0)+rnd(-.2,.2)];p.max=p.life=o.life||rnd(1,1.8);p.sz=o.size||rnd(.5,.9);p.s.visible=true};
F.poof=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){const a=rnd(6.28);F.puff(x+Co(a)*.2,y+rnd(.3),z+rnd(-.1,.3),{vx:Co(a)*(o.v||1.4),vy:rnd(.3,1.3)*(o.up||1),...o})}};
const PN=240,pp=new Float32Array(PN*3).fill(-99),pc=new Float32Array(PN*3),ps=[];for(let i=0;i<PN;i++)ps.push({life:0});const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pts=new T.Points(pg,new T.PointsMaterial({map:NK.glowTex,size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pts.frustumCulled=false;scene.add(pts);let si=0;
F.spark=(x,y,z,n=10,o={})=>{for(let i=0;i<n;i++){const k=si++%PN,p=ps[k],a=rnd(6.28),b=rnd(-1,1),s=rnd(.4,1)*(o.sp??2.4);p.v=[Co(a)*s,b*s+(o.up??1.2),S(a)*s*.6];p.g=o.g??5;p.max=p.life=rnd(.5,1)*(o.life||.8);p.c=new T.Color(o.col||'#ffc860');pp[k*3]=x+rnd(-1,1)*(o.w||0);pp[k*3+1]=y+rnd(-1,1)*(o.h||0);pp[k*3+2]=z}};



const SI={hiru:0,yoru:1,asa:2};
F.set=(n,b='asa',o=[.5,.49])=>{const k=F.sets.koba,M=F.M;k.q.visible=true;NK.bound={y0:k.y0,h:k.H,z:k.z};F.cur=n;M.a.value=NK.pic[n];M.b.value=NK.pic[b];M.uS.value=SI[n];M.uS2.value=SI[b];M.uF.value=0;M.uO.value.set(...o);M.uB.value=1;F.light(n);du.visible=true;F.shOp=.42;F.low=v=>{NK.bound.y0=k.y0-(v?k.H*k.ex:0);NK.bound.h=k.H*(1+(v?k.ex:0))}};
F.vw=()=>2*NK.cam.d*Math.tan(NK.camera.fov*PI/360)*NK.camera.aspect;
F.dim=v=>F.M.uB.value=v;
F.tone=(v,r=1,g=1,b=1)=>{for(const m of[...Object.values(F.P),...F.br,...F.ita,...F.gb,...F.bells]){m.material.uniforms.uB.value=v;m.material.uniforms.uT.value.set(r,g,b)}};
F.clear=()=>PB.forEach(b=>{if(b.l>.6)b.l=.6});
/* つながった状態 */
F.full=()=>{F.set('asa');F.tone(1.02,1.04,.98,.94);F.fall=1.6;F.goldFall=1;F.halo.material.uniforms.uA.value=.25;F.bridge(0,138);F.bridge(1,288)};
F.update=dt=>{const t=NK.time,M=F.M;M.uT.value=t;{const g=F.P.cho;F.lamp.visible=F.lampK>.01;if(F.lamp.visible){g.updateWorldMatrix(true,false);v1.setFromMatrixPosition(g.matrixWorld);F.lamp.position.set(v1.x,v1.y,v1.z+.05);F.lamp.material.opacity=F.lampK*(.62+.05*S(t*7)+.03*S(t*11.3));F.glowAt(v2.set(v1.x-.1,v1.y+.1,v1.z+.7),'#ffa860',F.lampK*.24);g.material.uniforms.uB.value=mix(F.lampB||1,1.35,F.lampK)}}
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.015,r.position.z-.03);s.scale.set((1.25*f+.1)*r.scale.x,(.30*f+.05)*r.scale.x*1.1,1);s.material.opacity=F.shOp*f}
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 if(F.fall>0){F._f=(F._f||0)+dt*F.fall;while(F._f>1){F._f--;const w=F.vw()/2+.8;petal(rnd(-w,w),NK.camera.position.y+NK.cam.d*.30+rnd(.5),rnd(-1.0,2.0),[rnd(-.4,.4),-.6,rnd(-.1,.3)],rnd(7,10))}}
 if(F.goldFall>0){F._g=(F._g||0)+dt*F.goldFall;while(F._g>1){F._g--;const w=F.vw()/2+.5;leaf(rnd(-w,w),NK.camera.position.y+NK.cam.d*.30+rnd(.5),rnd(-1.0,1.8),[rnd(-.4,.4),-.5,rnd(-.1,.3)],rnd(6,9))}}
 for(const[M,B,n,vy]of[[F.pets,PB,PET,-.62],[F.gold,GB,GN,-.80]]){let on=0;for(let i=0;i<n;i++){const b=B[i];if(b.l>0){on=1;b.l-=dt;const f=Math.exp(-.9*dt);b.v[0]=b.v[0]*f+S(t*1.7+b.ph)*.55*dt;b.v[1]=mix(vy,b.v[1],b.v[1]>0&&vy<-.7?Math.exp(-1.7*dt):f);b.v[2]*=f;b.x+=(b.v[0]+S(t*1.3+b.ph)*.35)*dt;b.y+=b.v[1]*dt;b.z+=b.v[2]*dt;if(NK.camera.position.z-b.z<4)b.l=0;for(let j=0;j<3;j++)b.r[j]+=b.w[j]*dt;const s=b.s*Math.min(1,b.l*1.5,(b.m-b.l)*6);eu.set(...b.r);qq.setFromEuler(eu);m4.compose(v1.set(b.x,b.y,b.z),qq,v2.setScalar(Math.max(.0001,s)))}else m4.makeScale(0,0,0);M.setMatrixAt(i,m4)}if(on||M.visible)M.instanceMatrix.needsUpdate=true;M.visible=!!on}
 F.halo.visible=F.halo.material.uniforms.uA.value>.003;F.halo.material.uniforms.uT.value=t;
 if(F.rise>0){F._h=(F._h||0)+dt*F.rise;while(F._h>1){F._h--;const w=F.vw()/2+.3;F.heart(rnd(-w,w),rnd(-.3,1.2),rnd(-1,1.2),1)}}
 for(const h of HS)if(h.l>0){h.l-=dt;const f=Math.exp(-1.4*dt);h.vx*=f;h.vy=mix(h.vy,.75,1-f);h.x+=(h.vx+S(t*1.4+h.ph)*.22)*dt;h.y+=h.vy*dt;const s=h.s,a=Math.min(1,h.l*1.2,(h.m-h.l)*4);s.visible=h.l>0;s.position.set(h.x,h.y,h.z);s.scale.setScalar(h.q*(1+.08*S(t*3+h.ph)));s.material.rotation=S(t*1.1+h.ph)*.22;s.material.opacity=.85*a}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;};

F.reset=()=>{F.shOn=true;seats.clear();for(const n in F.P){const m=F.P[n];scene.add(m);m.visible=false;m.rotation.set(0,0,0);m.scale.setScalar(1);m.renderOrder=0;m.dy=0;m.material.uniforms.uA.value=1}F.lampK=0;for(const m of[...F.br,...F.ita,...F.gb,...F.bells]){m.visible=false;m.rotation.set(0,0,0);m.material.uniforms.uG&&(m.material.uniforms.uG.value=0)}for(const m of F.ita)m.scale.set(.62,1,1);F.beam.material.opacity=0;PB.forEach(b=>b.l=0);GB.forEach(b=>b.l=0);F.goldFall=0;F.halo.material.uniforms.uA.value=0;F.fall=0;HS.forEach(h=>{h.l=0;h.s.visible=false});F.rise=0;F.puffs.forEach(p=>{p.life=0;p.s.visible=false});F.dim(1);F.tone(1);0};
};
