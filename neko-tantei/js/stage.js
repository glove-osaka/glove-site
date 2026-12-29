/* 舞台：背景の絵・手紙・小物・雪・光 */
'use strict';
NK.loadPics=async on=>{const T=THREE,ks=Object.keys(PICS);let n=0;NK.pic={};NK.px={};await Promise.all(ks.map(k=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.needsUpdate=true;t.anisotropy=4;if(i.naturalWidth>=600){t.minFilter=T.LinearFilter;t.generateMipmaps=false}else t.minFilter=T.LinearMipmapLinearFilter;NK.pic[k]=t;NK.px[k]=i;on(++n/ks.length);r()};i.onerror=()=>j(Error(k));i.src=PICS[k];PICS[k]=null})))};
NK.makeStage=()=>{
const T=THREE,{rnd,mix,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,scene=NK.scene,F=NK.F={},V=(x,y,z)=>new T.Vector3(x,y,z);
scene.fog.near=400;scene.fog.far=900;
/* ── 絵を貼った板。画面の外側は、絵の端をくり返して自然につなぐ ── */
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const pic=(name,o={})=>new T.ShaderMaterial({transparent:!!o.alpha,side:2,depthWrite:o.dw!==false,uniforms:{m:{value:NK.pic[name]},uB:{value:1},uT:{value:V(1,1,1)},uE:{value:o.edge||1},uN:{value:o.n||1},uV:{value:o.v||0},uA:{value:1},uBl:{value:0},uY:{value:o.ext||0},uS:{value:o.soft||0},uG:{value:0}},vertexShader:VS,fragmentShader:`uniform sampler2D m;uniform float uB,uE,uN,uV,uA,uBl,uY,uS,uG;uniform vec3 uT;varying vec2 vU;
 void main(){float x=(vU.x-.5)*uN+.5,e=uS>0.?1.:uE,o=0.;if(x<0.){o=-x;float t=mod(-x,2.*e);x=t<e?t:2.*e-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.*e);x=1.-(t<e?t:2.*e-t);}
 float yy=vU.y*(1.+uY)-uY;if(yy<0.){/* 絵の下のつづき */yy=-yy;if(uG>0.){float t=mod(yy,2.*uG);yy=t<uG?t:2.*uG-t;}}if(uS>0.)x=mix(.006,.994,x);vec4 c=texture2D(m,vec2(x,yy),uBl);if(uS>0.&&o>0.){/* 横長の両わき：景色をぼかして、同じ形が並んで見えないようにする */float w=smoothstep(0.,.35,o),y=yy;vec4 a=vec4(0.);for(int i=-3;i<=3;i++)for(int j=-2;j<=2;j++){vec2 q=vec2(x+float(i)*.045*uS*w,y+float(j)*.03*uS*w);q.x=1.-abs(1.-abs(q.x));q.y=clamp(q.y,0.,1.);a+=texture2D(m,q);}c=mix(c,a/35.,smoothstep(0.,.05,o));}if(c.a*uA<.02)discard;vec3 k=c.rgb*uB*uT*(1.-uV*smoothstep(0.,1.1,o));gl_FragColor=vec4(k,c.a*uA);}`});
const Z=-1.3,N=5;
/* ぼかし（古い機種でも動く、影を使った方法） */
const blurry=(x,b,col,fn)=>{x.save();x.shadowColor=col;x.shadowBlur=b*2;x.shadowOffsetX=4000;x.translate(-4000,0);fn();x.restore()};
const back=(name,H,y0,o={})=>{const i=NK.px[name],W=H*i.naturalWidth/i.naturalHeight,m=pic(name,{n:N,...o}),ex=o.ext||0,q=new T.Mesh(new T.PlaneGeometry(W*N,H*(1+ex)),m);q.position.set(0,-H*(1-y0)+H/2-H*ex/2,o.z??Z);q.visible=false;q.renderOrder=-5;scene.add(q);return{q,m,W,H,ex,y0:-H*(1-y0),z:o.z??Z}};
const O={soft:1,v:.35,ext:.4,edge:.12};
F.sets={heya:back('heya',8.9,.785,O),engawa:back('engawa',8.9,.80,O),yane:back('yane',8.9,.80,O),toko:back('toko',8.9,.785,O),seki:back('seki',8.9,.80,O)};
/* 絵の中の位置（横・縦 0〜1）を、舞台の座標に直す */
F.at=(n,x,y,z=Z+.05)=>{const b=F.sets[n];return V((x-.5)*b.W,b.y0+b.H*(1-y),b.z+.04)};
/* ── 光（毛の専用の描き方と、目や鼻の光をそろえる） ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={heya:['#f0d8b8','#4a3420',.66,'#ffe6c0',.92,[3,7,6],'#ffc070',.8,[1.8,2.4,1],'#ffd8a0',.7,[2,5,-2]],kura:['#7c86c0','#2a2838',.34,'#a8b4f0',.36,[-3,6,5],'#ffb050',0,[0,2,1],'#8fa8ff',.5,[-3,4,-2]],engawa:['#93a4e0','#3a3448',.56,'#c8d4ff',.72,[-2,8,5],'#ffb050',.2,[-1.6,2.6,.6],'#8fa8ff',.9,[3,4,-3]],yane:['#b0a898','#3a2c20',.56,'#e8f0ff',.72,[2,8,4],'#ffc890',.3,[0,3,1.2],'#c0d0ff',.7,[2,5,-3]],toko:['#f4dcc0','#5a3a24',.70,'#fff0d4',.95,[3,8,6],'#ffc070',.9,[1.6,2,1],'#ffd8a0',.7,[2,5,-2]],seki:['#fff0dc','#6a4a30',.82,'#fff4e0',1.0,[1,8,6],'#ffd8a0',.6,[0,4,1],'#ffe8c0',.8,[2,5,-2]]};LT.room=LT.heya;
F.LT=LT;F.light=n=>{const l=LT[n]||LT.room,U=NK.furU,cp=(u,c,i)=>u.value.set(c).multiplyScalar(i);hemi.color.set(l[0]);hemi.groundColor.set(l[1]);hemi.intensity=l[2];key.color.set(l[3]);key.intensity=l[4];key.position.set(...l[5]);p1.color.set(l[6]);p1.intensity=l[7];p1.position.set(...l[8]);F.p1=p1;cp(U.uHs,l[0],l[2]);cp(U.uHg,l[1],l[2]);cp(U.uDc,l[3],l[4]);U.uDd.value.set(...l[5]).normalize();cp(U.uC1,l[6],l[7]);U.uP1.value.set(...l[8]);cp(U.uC2,l[9],l[10]);U.uP2.value.set(...l[11]);U.uFn.value=400;U.uFf.value=900};
F.glowAt=(p,c,i)=>{p1.position.copy(p);p1.color.set(c);p1.intensity=i;NK.furU.uP1.value.copy(p);NK.furU.uC1.value.set(c).multiplyScalar(i)};
/* ── 足もとの影 ── */
F.sh={};for(const k in NK.cats){const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';
const soft=(n,sz,col,op)=>{const p=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:sz,color:col,transparent:true,opacity:op,depthWrite:false}));o.frustumCulled=false;o.visible=false;scene.add(o);o.p=p;o.n=n;return o};

/* ── 小物 ── */
const pl=(w,h,m)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.visible=false;scene.add(q);return q};
for(const k of['tai','komono']){NK.pic[k].encoding=T.sRGBEncoding;NK.pic[k].needsUpdate=true}
const PW=(n,h)=>h*NK.px[n].naturalWidth/NK.px[n].naturalHeight;
/* 鯛。皿にのせる時は、少し寝かせて見せる */
{/* 平らな絵に、体の丸み・反り・陰をつける。頭と尾が上がった、お祝いの形 */const w=PW('tai',1),g=new T.PlaneGeometry(w,1,40,20),P=g.attributes.position,C=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const u=P.getX(i)/w*2,v=P.getY(i)*2,b=Math.sqrt(Math.max(0,1-Math.pow(Math.min(1,Math.abs(u+.12)),2.4)))*Math.sqrt(Math.max(0,1-v*v*.86));P.setXYZ(i,w/2*(u-.05*u*u*u),v/2*(1-.05*u*u)+.20*u*u+(u>0?.07*u*u*u:0),.34*b);/* 背は明るく、腹の下と はしは暗く */const k=.50+.36*b+.17*v*(1-Math.abs(u)*.4);C[i*3]=k*1.04;C[i*3+1]=k;C[i*3+2]=k*.95}g.setAttribute('color',new T.BufferAttribute(C,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({map:NK.pic.tai,transparent:true,depthWrite:false,vertexColors:true}));m.visible=false;scene.add(m);F.tai=m;const q=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#0a0502',transparent:true,depthWrite:false,opacity:.6}));q.visible=false;scene.add(q);F.taiS=q}
F.tai.renderOrder=1;F.taiH=NK.glow('#ffd890',2.2,0);F.taiH.renderOrder=0;scene.add(F.taiH);F.taiW=PW('tai',1);
F.sara=(n,y=0)=>{const[x,v,w]={heya:[.5,.402,.25],seki:[.4965,.592,.29]}[n],b=F.sets[n],p=F.at(n,x,v,-1.2),s=w*b.W/F.taiW;F.tai.position.set(p.x+s*.10,p.y+s*.07+y,p.z+.02);F.tai.scale.set(s,s*.86,s);F.tai.rotation.set(-.10,.34,.05);F.tai.visible=true;F.taiS.position.set(p.x+s*.10,p.y-s*.20,p.z+.01);F.taiS.scale.set(s*F.taiW*.98,s*.46,1);F.taiS.on=1;F.taiH.position.set(p.x,p.y+.1,p.z+.01);return p};
/* 行灯の明かり */
F.andon=NK.glow('#ffc070',2.6,0);F.andon.position.copy(F.at('heya',.797,.322,-1.1));scene.add(F.andon);
/* ゲームで使う小物 */
F.mono=[];for(let i=0;i<6;i++){const t=NK.pic.komono.clone();t.needsUpdate=true;const q=pl(.5,.5,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));q.renderOrder=6;q.set=k=>{t.repeat.set(.25,1/3);t.offset.set((k%4)/4,1-(Math.floor(k/4)+1)/3)};F.mono.push(q)}

/* ━━ 宙に舞った小物。見る角度で、形になる ━━
   一つの小物は、正面から見た横の位置 u1 と、真横から見た横の位置 u2 を持つ。
   ph だけ回した時の横の位置は u1*cos(ph)+u2*sin(ph)。だから ph=0 で一枚目の絵、ph=90度で二枚目の絵がそろう */
{const N=F.N=2400,g=new T.BufferGeometry(),mk=(n,k)=>{const a=new Float32Array(N*k);g.setAttribute(n,new T.BufferAttribute(a,k));return a};mk('position',3);const a1=mk('a1',2),a2=mk('a2',2),c1=mk('c1',3),c2=mk('c2',3),rz=mk('rz',4);for(let i=0;i<N;i++){rz[i*4]=rnd(12)|0;rz[i*4+1]=rnd(6.28);rz[i*4+2]=rnd(.6,1.35);rz[i*4+3]=rnd()}
 const m=new T.ShaderMaterial({transparent:true,depthWrite:true,uniforms:{m:{value:NK.pic.komono},ph:{value:0},sg:{value:1},k1:{value:0},k2:{value:0},two:{value:0},inn:{value:1},oout:{value:0},px:{value:100},t:{value:0},s1:{value:.12},s2:{value:.1},big:{value:.34},gl:{value:0},cy:{value:2.75}},
 vertexShader:`attribute vec2 a1,a2;attribute vec3 c1,c2;attribute vec4 rz;uniform float ph,sg,k1,k2,two,inn,oout,px,t,s1,s2,big,cy;varying vec3 vC;varying float vK,vR,vI,vD;
 float eo(float x){return 1.-pow(1.-x,3.);}
 void main(){float c=cos(ph),s=sin(ph),K=max(k1,k2),fr=1.-K;float x=a1.x*c+a2.x*s*sg,z=-a1.x*s+a2.x*c*sg;float y=mix(a1.y,a2.y,two>.5?s*s:0.);
 y+=fr*(rz.z-.95)*1.1*(two>.5?.35:1.)+fr*sin(t*.9+rz.y)*.05;float i=clamp(inn*1.7-rz.w*.7,0.,1.);y=mix(-3.2,y-cy,eo(i))+cy;x*=mix(.25,1.,eo(i));z*=mix(.3,1.,i);
 float o=clamp(oout*1.5-rz.w*.5,0.,1.);y-=o*o*7.;x+=o*(rz.z-.95)*2.;
 float sz=mix(big*(rz.w<.24?1.:rz.w<.5?.62:.26)*rz.z*(1.+.16*z),k1>k2?s1:s2,smoothstep(0.,1.,K));vK=K;vC=k1>k2?c1:c2;vI=rz.x;vR=rz.y*(1.-K)+t*(.15+.2*(rz.w-.5))*fr;vD=.72+.16*z;
 vec4 p=modelViewMatrix*vec4(x,y,z*.55,1.);gl_Position=projectionMatrix*p;gl_PointSize=sz*px/-p.z;}`,
 fragmentShader:`uniform sampler2D m;uniform float gl;varying vec3 vC;varying float vK,vR,vI,vD;
 void main(){vec2 p=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);p=mat2(c,-s,s,c)*p*1.05;if(abs(p.x)>.5||abs(p.y)>.5)discard;vec2 q=vec2((mod(vI,4.)+p.x+.5)/4.,1.-(floor(vI/4.)+p.y+.5)/3.);vec4 a=texture2D(m,q);
 a.rgb=pow(a.rgb,vec3(.4545));float l=dot(a.rgb,vec3(.3,.59,.11));float rr=length(gl_PointCoord-.5);float al=mix(a.a,max(a.a,step(rr,.44)),step(.6,vK));if(al<.45)discard;vec3 tc=vC*(a.a>.45?(.72+.62*l):.86);vec3 k=mix(a.rgb*clamp(vD,.35,1.15),tc,vK*.92);k+=gl*vec3(1.,.8,.4);gl_FragColor=vec4(k,1.);}`});
 const q=F.mai=new T.Points(g,m);q.frustumCulled=false;q.renderOrder=8;q.visible=false;q.position.z=.2;scene.add(q);q.u=m.uniforms;/* うしろの明かり。黒い猫でも、形がはっきり見える */F.ushiro=[NK.glow('#ff9a3c',7.2,0),NK.glow('#ffdf9a',4.6,0)];F.ushiro.forEach((g,i)=>{g.renderOrder=-1;g.position.set(0,2.75,-.9+i*.02);scene.add(g)});
 const mix2=(a,seed)=>{let k=seed;for(let n=a.length-1;n>0;n--){k=(k*16807)%2147483647;const j=k%(n+1);[a[n],a[j]]=[a[j],a[n]]}return a};
 /* 点の並び（横・縦・色）を、900個の小物に割り当てる。上から順にそろえるので、高さはほとんど動かない */
 const wari=(L,A,C,sd)=>{const n=L.length,o=[];for(let i=0;i<N;i++)o.push(L[Math.floor(i*n/N)]);const by=o.map((p,i)=>[p,i]).sort((a,b)=>a[0][1]-b[0][1]);const R=44;let i=0;for(let r=0;r<R;r++){const e=Math.floor((r+1)*N/R),z=mix2(by.slice(i,e),sd+r*7);z.forEach((b,j)=>{const k=i+j,p=b[0];A[k*2]=p[0];A[k*2+1]=p[1];C[k*3]=p[2][0];C[k*3+1]=p[2][1];C[k*3+2]=p[2][2]});i=e}};
 q.neko=L=>{wari(L,a1,c1,11);for(let i=0;i<N;i++){a2[i*2]=rnd(-1.55,1.55);a2[i*2+1]=a1[i*2+1]}for(const k of['a1','a2','c1','c2'])g.attributes[k].needsUpdate=true};
 q.na=L=>{wari(L,a2,c2,29);g.attributes.a2.needsUpdate=g.attributes.c2.needsUpdate=true};
 /* 猫の姿を写しとって、小物の並びにする */
 q.utsusu=(k,H=3.9,cy=2.75)=>{const w=240,h=264,rt=new T.WebGLRenderTarget(w,h),cam=new T.OrthographicCamera(-.98,.98,2.10,-.06,.1,40),vis=[],bg=scene.background,R=NK.renderer;scene.children.forEach(o=>{vis.push([o,o.visible]);if(!o.isLight)o.visible=o===k.root});k.root.visible=true;const P0={...k.P},C0={...k.C},lk=k.look;k.look=null;k.pose(null).face('normal');k.P.lid=0;k.snap();k.blink=3;k.bl=0;const mv=k.moving;k.moving=0;k.update(1/60);k.root.updateMatrixWorld(true);const p=k.root.position.clone(),r=k.root.rotation.y,sc=k.root.scale.x;k.root.position.set(0,0,0);k.root.rotation.y=0;k.root.scale.setScalar(1);cam.position.set(0,0,12);scene.background=null;const oc=R.getClearColor(new T.Color()),oa=R.getClearAlpha();R.setClearColor(0,0);R.setRenderTarget(rt);R.clear();R.render(scene,cam);const b=new Uint8Array(w*h*4);R.readRenderTargetPixels(rt,0,0,w,h,b);R.setRenderTarget(null);R.setClearColor(oc,oa);scene.background=bg;k.P=P0;k.C=C0;k.look=lk;k.moving=mv;k.root.position.copy(p);k.root.rotation.y=r;k.root.scale.setScalar(sc);vis.forEach(([o,v])=>o.visible=v);rt.dispose();
  const n=62,st=h/n,L=[],un=H/n;for(let j=0;j<n;j++)for(let i=0;i<w/st;i++){let r=0,g=0,l=0,a=0,z=0;for(let y=Math.floor(j*st);y<(j+1)*st&&y<h;y++)for(let x=Math.floor(i*st);x<(i+1)*st&&x<w;x++){const o=(y*w+x)*4;z++;if(b[o+3]>110){a++;r+=b[o];g+=b[o+1];l+=b[o+2]}}if(a/z>.45)L.push([((i+.5)*st-w/2)/st*un,cy-H/2+(j+.5)*un,[r,g,l].map(v=>Math.pow(v/a/255,1/1.5)*1.12)])}m.uniforms.s1.value=un*1.6;q.n1=L.length;return L};
 /* 名前を、小物の並びにする。長い名前は、2行か3行に分ける */
 q.moji=(s,Wd=3.7,cy=2.75)=>{const a=[...s];let R=a.length<=3?1:a.length<=8?2:3;const per=Math.ceil(a.length/R),ln=[];let sp=s.trim().split(/[\s\u3000]+/);if(sp.length>1&&sp.length<=3)ln.push(...sp);else for(let i=0;i<a.length;i+=per)ln.push(a.slice(i,i+per).join(''));const mx=Math.max(...ln.map(l=>[...l].length)),fs=60,[c,x]=NK.cv(Math.ceil(mx*fs*1.06)+8,Math.ceil(ln.length*fs*1.14)+8);x.font=`600 ${fs}px "NK Klee",serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=2.2;ln.forEach((l,i)=>{const y=(i+.5)*fs*1.14+4;x.fillText(l,c.width/2,y);x.strokeText(l,c.width/2,y)});const d=x.getImageData(0,0,c.width,c.height).data;let stp=1.6,L;do{L=[];stp+=.2;for(let y=stp/2;y<c.height;y+=stp)for(let X=stp/2;X<c.width;X+=stp){if(d[((y|0)*c.width+(X|0))*4+3]>120)L.push([X,y])}}while(L.length>N*.8&&stp<9);const u=Math.min(Wd/c.width,3.0/c.height);m.uniforms.s2.value=stp*u*1.5;q.w2=c.width*u;q.h2=c.height*u;return L.map(([X,y])=>[(X-c.width/2)*u,cy-(y-c.height/2)*u,[1,.80+.16*(1-y/c.height),.36+.3*(1-y/c.height)]])}}
/* 朝の光の中のほこり */
const du=F.air=soft(60,.055,'#ffe2b0',.55),DB=[];for(let i=0;i<du.n;i++)DB.push([rnd(-4,4),rnd(.2,5),rnd(-1,2.4),rnd(6.28)]);
/* ── 煙と光の粒 ── */
F.puffs=[];for(let i=0;i<72;i++){const s=new T.Sprite(new T.SpriteMaterial({map:NK.puffTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);F.puffs.push({s,life:0})}let pi=0;
F.puff=(x,y,z,o={})=>{const p=F.puffs[pi++%F.puffs.length];p.s.material.color.set(o.col||'#efe6dc');p.s.position.set(x,y,z);p.s.material.rotation=rnd(6.28);p.v=[(o.vx||0)+rnd(-.35,.35),(o.vy??1)+rnd(-.2,.3),(o.vz||0)+rnd(-.2,.2)];p.max=p.life=o.life||rnd(1,1.8);p.sz=o.size||rnd(.5,.9);p.s.visible=true};
F.poof=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){const a=rnd(6.28);F.puff(x+Co(a)*.2,y+rnd(.3),z+rnd(-.1,.3),{vx:Co(a)*(o.v||1.4),vy:rnd(.3,1.3)*(o.up||1),...o})}};
const PN=240,pp=new Float32Array(PN*3).fill(-99),pc=new Float32Array(PN*3),ps=[];for(let i=0;i<PN;i++)ps.push({life:0});const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pts=new T.Points(pg,new T.PointsMaterial({map:NK.glowTex,size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pts.frustumCulled=false;scene.add(pts);let si=0;
F.spark=(x,y,z,n=10,o={})=>{for(let i=0;i<n;i++){const k=si++%PN,p=ps[k],a=rnd(6.28),b=rnd(-1,1),s=rnd(.4,1)*(o.sp??2.4);p.v=[Co(a)*s,b*s+(o.up??1.2),S(a)*s*.6];p.g=o.g??5;p.max=p.life=rnd(.5,1)*(o.life||.8);p.c=new T.Color(o.col||'#ffc860');pp[k*3]=x+rnd(-1,1)*(o.w||0);pp[k*3+1]=y+rnd(-1,1)*(o.h||0);pp[k*3+2]=z}};
/* 使っていない場面の絵を、画面用のメモリから外す（必要になれば自動でまた載る） */
F.free=()=>{const keep=new Set(),tx=(q,f)=>{for(const m of[].concat(q.material||[])){m.map&&f(m.map);if(m.uniforms)for(const k in m.uniforms){const v=m.uniforms[k].value;v&&v.isTexture&&f(v)}}};NK.scene.traverseVisible(q=>tx(q,t=>keep.add(t)));const drop=t=>{const i=t.image;if(!keep.has(t)&&!t.isVideoTexture&&i&&(i.naturalWidth||i.width||0)*(i.naturalHeight||i.height||0)>4e5)t.dispose()};NK.scene.traverse(q=>tx(q,drop));};

F.set=n=>{setTimeout(()=>F.free(),0);for(const k in F.sets)F.sets[k].q.visible=k===n;const b=F.sets[n];NK.bound={y0:b.y0,h:b.H,z:b.z};F.cur=n;F.light(n);du.visible=n==='yane';F.shC=n==='engawa'?'#05070f':'#1a0e06';for(const k in F.sh)F.sh[k].material.color.set(F.shC);F.shOp=.55;F.andon.visible=n==='heya'};
F.update=dt=>{const t=NK.time;
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.03,r.position.z-.12);s.scale.set(1.25*f+.1,.30*f+.05,1);s.material.opacity=F.shOp*f}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 F.andon.material.opacity=F.andonV*(.55+.05*S(t*7)+.03*S(t*11.3));F.taiS.visible=F.tai.visible&&!!F.taiS.on;F.taiS.renderOrder=F.tai.renderOrder;F.taiS.material.opacity=.62*F.tai.material.opacity*(1-clamp((F.tai.position.y-F.taiS.position.y)/F.tai.scale.y-.45));F.taiH.visible=F.tai.visible&&F.taiH.material.opacity>.01;
 F.ushiro.forEach((g,i)=>{const u=F.mai.u;g.visible=F.mai.visible;g.material.opacity=Math.max(u.k1.value*[.95,.85][i],u.k2.value*[.35,0][i])*(1-u.oout.value);g.position.y=F.mai.position.y+2.75*F.mai.scale.y;g.scale.setScalar([7.2,4.6][i]*F.mai.scale.y)});F.mai.u.t.value=t;F.mai.u.px.value=innerHeight*NK.dpr()/(2*Math.tan(NK.camera.fov*PI/360))};
F.andonV=1;
F.reset=()=>{F.andonV=1;F.mai.visible=false;const u=F.mai.u;u.k1.value=u.k2.value=u.two.value=u.oout.value=u.gl.value=0;u.inn.value=1;u.sg.value=1;F.tai.visible=false;F.taiS.on=0;F.tai.rotation.set(0,0,0);F.tai.material.opacity=1;F.tai.renderOrder=1;F.taiH.material.opacity=0;F.mono.forEach(q=>{q.visible=false;q.material.opacity=1;q.scale.setScalar(1)});F.shOn=true;for(const k in F.sets){const u=F.sets[k].m.uniforms;u.uB.value=1;u.uA.value=1;u.uT.value.set(1,1,1)}F.puffs.forEach(p=>{p.life=0;p.s.visible=false});for(const k in NK.cats){const c=NK.cats[k];c.gy=0;c.eyes.forEach(e=>e.g.scale.set(1.16,1.08,1))}};
};
