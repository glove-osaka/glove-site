/* 舞台：1枚の板に、年ごとの町の絵を映す。年が変わると、地面から建物がのび上がるように組み変わる */
'use strict';
NK.makeStage=()=>{
const T=THREE,{rnd,mix,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,scene=NK.scene,F=NK.F={},V=(x,y,z)=>new T.Vector3(x,y,z);
scene.fog.near=400;scene.fog.far=900;
/* ── 絵は、使う時に読む。使い終わった絵は、画面のメモリから外す ── */
const CH={};let dame=0;/* 絵が 続けて読めない時は、やり直しを へらして 先へ進む */F.ch=CH;F.e=n=>CH[n]||(CH[n]=new Promise((r,j)=>{const i=new Image();let k=dame>1?2:0;i.onload=()=>{dame=0;r(i)};i.onerror=()=>{if(k++<2)setTimeout(()=>i.src='pic/'+n+'.webp?'+k,500*k);else{dame++;delete CH[n];j(Error(n))}};i.src='pic/'+n+'.webp'}));
const tx=i=>{const t=new T.Texture(i);t.needsUpdate=true;t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.anisotropy=4;return t},one=(()=>{const[c,x]=NK.cv(2,2);x.fillStyle='#0a0c18';x.fillRect(0,0,2,2);return new T.CanvasTexture(c)})();
const W0=5,H=8.9,W=H*9/16,Y0=.84,Z=-1.3,EX=.4;
const U=F.u={mA:{value:one},mB:{value:one},mC:{value:one},mS:{value:one},uK:{value:1},uC:{value:0},uX:{value:.5},uBr:{value:1},uT:{value:V(1,1,1)},uTm:{value:0},uPx:{value:0},uS:{value:0}};
const m=new T.ShaderMaterial({side:2,uniforms:U,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
uniform sampler2D mA,mB,mC,mS;uniform float uK,uC,uX,uBr,uTm,uPx,uS;uniform vec3 uT;varying vec2 vU;float gl=0.;
float h1(float n){return fract(sin(n*91.17)*43758.5453);}
/* A の町から B の町へ。細い柱ごとに、下から上へ組み変わる */
vec3 mk(vec2 p){if(uK>=1.)return texture2D(mB,p).rgb;if(uK<=0.)return texture2D(mA,p).rgb;
 float c=floor(p.x*17.),r=h1(c+3.),ed=1.-abs(p.x-.5)*2.,dl=ed*.34+r*.24,t=clamp((uK*1.62-dl)/1.,0.,1.);t=t*t*(3.-2.*t);float top=t*1.08,d=top-p.y;
 if(d>0.){float up=(1.-t)*.10*smoothstep(.25,.7,p.y);gl+=exp(-d*46.)*step(.001,1.-t);return texture2D(mB,vec2(p.x,max(0.,p.y-up))).rgb;}
 gl+=exp(d*26.)*.6*step(.001,t);return texture2D(mA,p).rgb;}
vec3 pk(vec2 p){if(uC<=0.)return mk(p);float s=uX+sin(p.y*7.+uTm*.7)*.012+sin(p.y*17.-uTm)*.005,w=p.x-s;vec3 a=mk(w<0.?vec2(p.x+uS,p.y):p);vec2 r=vec2(p.x-uS,p.y);if(uC<1.)return mix(a,texture2D(mC,r).rgb,uC*smoothstep(-.004,.004,w));vec3 q=w<0.?a:texture2D(mC,r).rgb;gl+=exp(-abs(w)*90.)*.9+exp(-abs(w)*18.)*.22;return q;}
void main(){float x=(vU.x-.5)*${W0}.+.5+uPx,rx=x,o=0.,e=1.;if(x<0.){o=-x;float t=mod(-x,2.);x=t<1.?t:2.-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.);x=1.-(t<1.?t:2.-t);}
 float yy=vU.y*1.4-.4;if(yy<0.)yy=-yy*.5;x=mix(.006,.994,x);vec3 c=pk(vec2(x,yy));
 if(o>0.){vec3 a=texture2D(mS,vec2(clamp(x*.94+.03,.03,.97),clamp(yy,.02,.98))).rgb;if(uC>0.&&rx>1.){a=vec3(0.);for(int i=0;i<6;i++)for(int j=0;j<6;j++)a+=texture2D(mC,clamp(vec2(x,yy)+(vec2(float(i),float(j))-3.+vec2(h1(x*917.+yy*331.),h1(x*271.-yy*733.)))*vec2(.05,.03),.02,.98)).rgb;a/=36.;}if(uC>0.)gl*=1.-smoothstep(0.,.04,o);c=mix(c,a,smoothstep(0.,.07,o));}
 c*=uBr*uT*(1.-.35*smoothstep(0.,1.1,o));c+=vec3(1.,.80,.42)*min(gl,1.)*.75;gl_FragColor=vec4(c,1.);}`});
const q=new T.Mesh(new T.PlaneGeometry(W*W0,H*(1+EX)),m);q.position.set(0,-H*(1-Y0)+H/2-H*EX/2,Z);q.renderOrder=-5;scene.add(q);NK.bound={y0:-H*(1-Y0),h:H,z:Z};
/* 絵の中の高さ（0〜1）を、舞台の高さに直す */F.y=v=>-H*(1-Y0)+H*(1-v);F.W=W;F.H=H;
/* 横長の両わき用の、ぼかした小さな絵 */const chi=i=>{const[a,x]=NK.cv(90,160),[b,y]=NK.cv(14,25),[c,z]=NK.cv(56,100);x.drawImage(i,0,0,90,160);y.imageSmoothingQuality='high';y.drawImage(a,0,0,14,25);z.imageSmoothingEnabled=true;z.imageSmoothingQuality='high';z.drawImage(b,0,0,56,100);const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;t.generateMipmaps=false;if(U.mS.value!==one)U.mS.value.dispose();U.mS.value=t};
let cur='',nb=0;F.ima=()=>cur;
F.miseru=async(n,d=1.5)=>{const id=++nb;if(n===cur&&U.uK.value>=1)return true;const i=await F.e(n);if(id!==nb)return false;const o=U.mA.value;U.mA.value=U.mB.value;if(o!==one&&o!==U.mA.value)o.dispose();U.mB.value=tx(i);chi(i);cur=n;if(!d||NK.calm){U.uK.value=1;return true}U.uK.value=0;await NK.tween(d,k=>{if(id===nb)U.uK.value=k},'lin');return id===nb};
F.tonari=async n=>{if(!n){U.uC.value=0;if(U.mC.value!==one)U.mC.value.dispose();U.mC.value=one;return}const i=await F.e(n),o=U.mC.value;U.mC.value=tx(i);if(o!==one)o.dispose()};
/* ── 光 ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={asa:['#b8c8c8','#3a4038',.78,'#fff0d4',.66,[0,7,5],'#ffd090',.5,[0,2.6,1.4],'#c8e0ff',.6,[0,5,-2]],hana2:['#c8b8d0','#4a4450',.78,'#ffe4e0',.66,[-2,6,5],'#ffd0b0',.7,[-.8,2.6,1.4],'#a8b8ff',.8,[3,5,-2]],mori:['#b8c8cc','#30443a',.74,'#e8f4ec',.62,[-2,7,4],'#b8e8dc',.35,[0,1.2,1.4],'#8ab8ff',.8,[3,5,-2]],mizu:['#b4c0e0','#5a5a78',.72,'#dce8ff',.72,[2,8,4],'#c0b0ff',.4,[-1,2,1.4],'#8ac8ff',.9,[-3,4,-2]],ichi:['#a8a4cc','#4a3430',.70,'#ffdcb0',.66,[-2,6,5],'#ffb870',1.1,[-.8,2.6,1.4],'#a890ff',.9,[3,5,-2]],shoko:['#c0b8b0','#4a3628',.68,'#ffe0b4',.66,[-2,6,5],'#ffb870',1.0,[-.8,2.6,1.4],'#ffd8a0',.7,[3,5,-2]],hiru:['#eef2f4','#8a8070',.88,'#fff4e2',.98,[-2,9,5],'#ffe8c0',.25,[0,3,1],'#ffffff',.7,[0,5,-2]],yuu:['#e8d4c4','#6a5040',.80,'#ffcf98',.92,[-3,6,4],'#ffb070',.6,[0,3,1],'#ffd0a0',.9,[2,5,-3]],yoru:['#a8b0d0','#3a3240',.62,'#ffd8a8',.62,[-2,6,5],'#ffb870',1.1,[-.8,2.6,1.4],'#8aa8ff',.8,[3,5,-2]],kumo:['#c8ccd2','#5a5650',.74,'#e8ecf4',.62,[-1,8,4],'#ffd8a0',.35,[0,2.6,1],'#dfe6ff',.5,[0,5,-2]]};
const EL=NK.S.akari;
F.light=n=>{const l=LT[EL[n]||n]||LT.hiru,U=NK.furU,cp=(u,c,i)=>u.value.set(c).multiplyScalar(i);hemi.color.set(l[0]);hemi.groundColor.set(l[1]);hemi.intensity=l[2];key.color.set(l[3]);key.intensity=l[4];key.position.set(...l[5]);p1.color.set(l[6]);p1.intensity=l[7];p1.position.set(...l[8]);cp(U.uHs,l[0],l[2]);cp(U.uHg,l[1],l[2]);cp(U.uDc,l[3],l[4]);U.uDd.value.set(...l[5]).normalize();cp(U.uC1,l[6],l[7]);U.uP1.value.set(...l[8]);cp(U.uC2,l[9],l[10]);U.uP2.value.set(...l[11]);U.uFn.value=400;U.uFf.value=900};F.yoru=n=>EL[n]==='yoru';
/* ── 足もとの影 ── */
F.sh={};F.addSh=k=>{if(F.sh[k])return;const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';
const soft=(n,sz,col,op)=>{const p=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:sz,color:col,transparent:true,opacity:op,depthWrite:false}));o.frustumCulled=false;o.visible=false;scene.add(o);o.p=p;o.n=n;return o};

/* 雪 */
{const n=170,o=soft(n,.085,'#ffffff',.9),B=[];for(let i=0;i<n;i++)B.push([rnd(-5,5),rnd(0,1),rnd(-1.0,3),rnd(6.28),rnd(.5,1.3)]);F.yuki=o;o.upd=t=>{for(let i=0;i<n;i++){const b=B[i],u=(b[1]+t*.055*b[4])%1;o.p[i*3]=b[0]+S(t*.5*b[4]+b[3])*.35;o.p[i*3+1]=8.4-u*10.4;o.p[i*3+2]=b[2]}o.geometry.attributes.position.needsUpdate=true}}
/* 桜の花びら */
{const n=120,o=soft(n,.13,'#ffc4d4',.95),B=[];for(let i=0;i<n;i++)B.push([rnd(-5,5),rnd(0,1),rnd(-1.0,3),rnd(6.28),rnd(.5,1.2)]);F.hana=o;o.upd=t=>{for(let i=0;i<n;i++){const b=B[i],u=(b[1]+t*.05*b[4])%1;o.p[i*3]=((b[0]+t*.25*b[4]+S(t*.9*b[4]+b[3])*.5+5)%10)-5;o.p[i*3+1]=7.4-u*9.6;o.p[i*3+2]=b[2]}o.geometry.attributes.position.needsUpdate=true}}
{const n=230,p=new Float32Array(n*6),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.LineSegments(g,new T.LineBasicMaterial({color:'#cfe0f4',transparent:true,opacity:.42,depthWrite:false}));o.frustumCulled=false;o.visible=false;scene.add(o);const B=[];for(let i=0;i<n;i++)B.push([rnd(-5,5),rnd(0,1),rnd(-1,2.6),rnd(.8,1.3)]);F.ame=o;o.upd=t=>{for(let i=0;i<n;i++){const b=B[i],u=(b[1]+t*.85*b[3])%1,y=8.4-u*10.4;p.set([b[0]-u*.5,y,b[2],b[0]-u*.5+.02,y+.34*b[3],b[2]],i*6)}o.geometry.attributes.position.needsUpdate=true}}
const du=F.air=soft(60,.055,'#ffe2b0',.55),DB=[];for(let i=0;i<du.n;i++)DB.push([rnd(-4,4),rnd(.2,5),rnd(-1,2.4),rnd(6.28)]);
/* ── 煙と光の粒 ── */
F.puffs=[];for(let i=0;i<72;i++){const s=new T.Sprite(new T.SpriteMaterial({map:NK.puffTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);F.puffs.push({s,life:0})}let pi=0;
F.puff=(x,y,z,o={})=>{const p=F.puffs[pi++%F.puffs.length];p.s.material.color.set(o.col||'#efe6dc');p.s.position.set(x,y,z);p.s.material.rotation=rnd(6.28);p.v=[(o.vx||0)+rnd(-.35,.35),(o.vy??1)+rnd(-.2,.3),(o.vz||0)+rnd(-.2,.2)];p.max=p.life=o.life||rnd(1,1.8);p.sz=o.size||rnd(.5,.9);p.s.visible=true};
F.poof=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){const a=rnd(6.28);F.puff(x+Co(a)*.2,y+rnd(.3),z+rnd(-.1,.3),{vx:Co(a)*(o.v||1.4),vy:rnd(.3,1.3)*(o.up||1),...o})}};
const PN=240,pp=new Float32Array(PN*3).fill(-99),pc=new Float32Array(PN*3),ps=[];for(let i=0;i<PN;i++)ps.push({life:0});const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pts=new T.Points(pg,new T.PointsMaterial({map:NK.glowTex,size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pts.frustumCulled=false;scene.add(pts);let si=0;
F.spark=(x,y,z,n=10,o={})=>{for(let i=0;i<n;i++){const k=si++%PN,p=ps[k],a=rnd(6.28),b=rnd(-1,1),s=rnd(.4,1)*(o.sp??2.4);p.v=[Co(a)*s,b*s+(o.up??1.2),S(a)*s*.6];p.g=o.g??5;p.max=p.life=rnd(.5,1)*(o.life||.8);p.c=new T.Color(o.col||'#ffc860');pp[k*3]=x+rnd(-1,1)*(o.w||0);pp[k*3+1]=y+rnd(-1,1)*(o.h||0);pp[k*3+2]=z}};

/* ── 絵の上に のせる印（足あと・花・星など）。u,v＝絵の中の場所（0〜1）、s＝高さ（絵の高さの何倍か） ── */
const ST=[];NK.TEX={};NK.tex=(n,w,h,f)=>{const[c,g]=NK.cv(w,h);g.lineCap=g.lineJoin='round';f(g,w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;t.r=w/h;return NK.TEX[n]=t};
/* 横長の画面では、絵の上の方が 見えない。o.sora の印は、見える高さに よせて 小さくする */F.so=(u,v)=>innerWidth>=innerHeight?[.5+(u-.5)*1.55,.40+v*.25]:[u,v];F.in=(n,u,v,s,o={})=>{if(o.sora&&innerWidth>=innerHeight){[u,v]=F.so(u,v);s*=.66}const t=NK.TEX[n],m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,color:o.col||'#fff',transparent:true,opacity:0,depthWrite:false,toneMapped:false,blending:o.add?T.AdditiveBlending:T.NormalBlending,fog:false}));m.position.set((u-.5)*W,F.y(v),Z+.02+(o.z||0));m.rotation.z=o.rz||0;m.renderOrder=o.ro??-4;scene.add(m);const d={m,u,v,s,w:t.r*s*(o.hira||1),a:0,to:o.a??1,k:NK.calm?1:0,pu:o.pu||0,ph:rnd(6.28),t:-(o.t||0),vy:o.vy||0};m.scale.set(.001,.001,1);ST.push(d);return d};
F.inKae=(d,n,col)=>{d.m.material.map=NK.TEX[n];d.w=NK.TEX[n].r*d.s;if(col)d.m.material.color.set(col);d.k=0;d.m.material.blending=T.NormalBlending;d.m.material.needsUpdate=true};
F.inKesu=()=>{ST.forEach(d=>{scene.remove(d.m);d.m.geometry.dispose();d.m.material.dispose()});ST.length=0};
const inUp=dt=>{for(const d of ST){d.t+=dt;if(d.t<0)continue;d.k=Math.min(1,d.k+dt*2.6);d.a+=(d.to-d.a)*Math.min(1,dt*5);const b=1+Math.sin(Math.min(1,d.k)*PI)*.28,q=d.pu?1+S(NK.time*2.2+d.ph)*d.pu:1;d.m.scale.set(d.w*H*d.k*b,d.s*H*d.k*b,1);d.m.material.opacity=Math.max(0,Math.min(1,d.a*q));if(d.vy)d.m.position.y=F.y(d.v)+S(NK.time*1.3+d.ph)*d.vy}};
F.shOp=.5;
F.update=dt=>{const t=NK.time;inUp(dt);U.uTm.value=t;
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;if(!s)continue;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.03,r.position.z-.12);s.scale.set(1.25*f+.1,.30*f+.05,1);s.material.opacity=F.shOp*f}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 F.kei&&(F.kei.upd(dt),F.kei.yure(t));if(F.ame.visible)F.ame.upd(t);if(F.yuki.visible)F.yuki.upd(t);if(F.hana.visible)F.hana.upd(t)};
F.reset=()=>{F.inKesu();U.uPx.value=0;U.uC.value=0;U.uS.value=0;if(F.kei){F.kei.kesu();F.kei.mado(false)}F.shOn=true;U.uBr.value=1;U.uT.value.set(1,1,1);F.ame.visible=F.yuki.visible=F.hana.visible=false;F.puffs.forEach(p=>{p.life=0;p.s.visible=false});for(const k in NK.cats)NK.cats[k].gy=0};
};
