/* 舞台：背景の絵・小物・明かり・虫めがね・足あと・町の明かり */
'use strict';
NK.loadPics=async on=>{const T=THREE,ks=Object.keys(PICS);let n=0;NK.pic={};NK.px={};await Promise.all(ks.map(k=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.needsUpdate=true;t.anisotropy=4;t.minFilter=T.LinearMipmapLinearFilter;NK.pic[k]=t;NK.px[k]=i;on(++n/ks.length);r()};i.onerror=()=>j(Error(k));i.src=PICS[k];PICS[k]=null})))};
NK.makeStage=()=>{
const T=THREE,{rnd,mix,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,scene=NK.scene,F=NK.F={},V=(x,y,z)=>new T.Vector3(x,y,z);
scene.fog.near=400;scene.fog.far=900;
/* ── 絵を貼った板。画面の外側は、絵の端をくり返して自然につなぐ ── */
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const pic=(name,o={})=>new T.ShaderMaterial({transparent:!!o.alpha,side:2,depthWrite:o.dw!==false,uniforms:{m:{value:NK.pic[name]},uB:{value:1},uT:{value:V(1,1,1)},uE:{value:o.edge||1},uN:{value:o.n||1},uV:{value:o.v||0},uA:{value:1},uBl:{value:0},uY:{value:o.ext||0},uS:{value:0}},vertexShader:VS,fragmentShader:`uniform sampler2D m;uniform float uB,uE,uN,uV,uA,uBl,uY,uS;uniform vec3 uT;varying vec2 vU;
 void main(){float x=(vU.x-.5)*uN+.5,e=uE,o=0.;if(x<0.){o=-x;float t=mod(-x,2.*e);x=t<e?t:2.*e-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.*e);x=1.-(t<e?t:2.*e-t);}
 vec4 c=texture2D(m,vec2(x,abs(vU.y*(1.+uY)-uY)),uBl);if(c.a*uA<.02)discard;vec3 q=c.rgb;if(uS>3.5)q=vec3(q.r,mix(q.g,q.r,.5),mix(q.b,q.r,.68));else if(uS>2.5)q=vec3(q.r,q.r*.80,q.b);else if(uS>1.5)q=mix(q.brg,vec3(q.r),.22)+vec3(0.,.16*q.r,0.);else if(uS>.5)q=mix(q.gbr,vec3(q.r),.18)+vec3(.10*q.r,0.,0.);vec3 k=q*uB*uT*(1.-uV*smoothstep(0.,1.1,o));gl_FragColor=vec4(k,c.a*uA);}`});
const Z=-1.3,N=5;
/* ぼかし（古い機種でも動く、影を使った方法） */
const blurry=(x,b,col,fn)=>{x.save();x.shadowColor=col;x.shadowBlur=b*2;x.shadowOffsetX=4000;x.translate(-4000,0);fn();x.restore()};
const back=(name,H,y0,o={})=>{const i=NK.px[name],W=H*i.naturalWidth/i.naturalHeight,m=pic(name,{n:N,...o}),ex=o.ext||0,q=new T.Mesh(new T.PlaneGeometry(W*N,H*(1+ex)),m);q.position.set(0,-H*(1-y0)+H/2-H*ex/2,o.z??Z);q.visible=false;q.renderOrder=-5;scene.add(q);return{q,m,W,H,ex,y0:-H*(1-y0),z:o.z??Z}};


const quad=(m,H,ex)=>{const W=H*1400/2489,q=new T.Mesh(new T.PlaneGeometry(W*N,H*(1+ex)),m);q.visible=false;q.renderOrder=-5;scene.add(q);return{q,m,W,H,ex}};
const put0=(s,y0)=>{s.y0=-s.H*(1-y0);s.z=Z;s.q.position.set(0,s.y0+s.H/2-s.H*s.ex/2,Z);return s};
const HEAD=`varying vec2 vU;vec4 fold(float uN,float uY){float x=(vU.x-.5)*uN+.5,o=0.;if(x<0.){o=-x;float t=mod(-x,2.);x=t<1.?t:2.-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.);x=1.-(t<1.?t:2.-t);}float y=vU.y*(1.+uY)-uY;return vec4(x,abs(y),o,(vU.x-.5)*uN+.5);}`;

/* 町：明かりの消えた通りと、ともった通り。光の輪が、手前から坂の上へ走る */
const Mm=new T.ShaderMaterial({side:2,uniforms:{a:{value:NK.pic.town},b:{value:NK.pic.lit},uR:{value:-1},uT:{value:0},uP:{value:new T.Vector2(.5,.24)},uN:{value:N},uY:{value:.3},uB:{value:1}},vertexShader:VS,fragmentShader:`uniform sampler2D a,b;uniform float uR,uT,uN,uY,uB;uniform vec2 uP;`+HEAD+`
 void main(){vec4 f=fold(uN,uY);vec3 A=texture2D(a,f.xy).rgb,B=texture2D(b,f.xy).rgb;vec2 p=vec2(f.w,f.y);float l=distance(p*vec2(.5625,1.),uP*vec2(.5625,1.));float w=1.-smoothstep(uR-.10,uR,l);float r=exp(-pow((l-uR+.04)/.045,2.))*step(.01,uR)*step(uR,2.4);vec3 d=max(B-A,0.);float k=smoothstep(.10,.5,max(d.r,d.g));float tw=1.+.14*sin(uT*2.3+f.x*47.+f.y*31.)*k;vec3 c=mix(A*vec3(.80,.82,.92),B*tw+d*k*.25,w)+d*r*1.6+r*vec3(.20,.12,.04);gl_FragColor=vec4(c*uB*(1.-.45*smoothstep(0.,1.1,f.z)),1.);}`});
F.sets={shop:back('shop',8.6,.735,{v:.6,ext:.3}),attic:back('attic',8.6,.735,{v:.7,ext:.3}),town:put0(quad(Mm,10.4,.3),.745),dan:back('dan',8.6,.725,{v:.6,ext:.3})};F.M=Mm.uniforms;
F.at=(n,u,v)=>{const s=F.sets[n];return V((u-.5)*s.W,s.y0+s.H*(1-v),s.z+.03)};
/* ── 光 ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={shop:['#fff0dc','#8a6648',.74,'#ffe6be',1.02,[5,8,6],'#ffb468',.5,[-2,3,3],'#ffe4b4',.9,[1.6,4,-.8]],yume:['#a89ac8','#3a3050',.22,'#c8b8ea',.16,[2,8,7],'#ffdca0',3.2,[0,4.2,2.6],'#ff9ab0',.8,[0,2,3]],attic:['#a4b6e4','#5e5c74',.72,'#c8d8ff',.95,[1,7,8],'#ffa850',1.5,[-1.9,1.5,1.2],'#9fc0ff',1.4,[.3,4.2,-.9]],town:['#b4b2dc','#6e6a84',.56,'#d2cdf0',.62,[2,8,7],'#c8b0ff',.3,[0,2,4],'#fff',0,[0,4,4]],lit:['#ffe2c0','#8a6a54',.66,'#ffd49a',.86,[2,7,8],'#ffb452',1.1,[-2.0,3.2,2.2],'#ffc878',.9,[2,3.6,.6]],dan:['#ffdcb4','#7a4434',.52,'#ffd0a0',.72,[2,8,8],'#ff8a3c',1.9,[0,1.5,-.9],'#ffb060',.8,[0,2.6,3]]};
const num=(a,b,k)=>a+(b-a)*k,cA=new T.Color(),cB=new T.Color();let now=LT.shop;
/* a から b へ k だけ変えた光を当てる（目・鼻と毛で同じ光になる） */
F.light=(a,b=a,k=0)=>{const l=LT[a],m=LT[b],U=NK.furU,co=i=>cA.set(l[i]).lerp(cB.set(m[i]),k).clone(),v=i=>num(l[i],m[i],k),p=i=>l[i].map((x,j)=>num(x,m[i][j],k)),cp=(u,c,i)=>u.value.copy(c).multiplyScalar(i);const h=co(0),g=co(1),kc=co(3),q=co(6),r=co(9);hemi.color.copy(h);hemi.groundColor.copy(g);hemi.intensity=v(2);key.color.copy(kc);key.intensity=v(4);key.position.set(...p(5));p1.color.copy(q);p1.intensity=v(7);p1.position.set(...p(8));cp(U.uHs,h,v(2));cp(U.uHg,g,v(2));cp(U.uDc,kc,v(4));U.uDd.value.set(...p(5)).normalize();cp(U.uC1,q,v(7));U.uP1.value.set(...p(8));cp(U.uC2,r,v(10));U.uP2.value.set(...p(11));U.uFn.value=400;U.uFf.value=900};
F.glowAt=(p,c,i)=>{p1.position.copy(p);p1.color.set(c);p1.intensity=i;NK.furU.uP1.value.copy(p);NK.furU.uC1.value.set(c).multiplyScalar(i)};

/* ── 足もとの影 ── */
F.sh={};for(const k in NK.cats){const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';



/* ── 小物 ── */
const mesh=(n,h)=>{const m=new T.Mesh(new T.PlaneGeometry(h*NK.px[n].naturalWidth/NK.px[n].naturalHeight,h),pic(n,{alpha:true}));m.visible=false;return m};
F.P={};for(const[n,h]of[['box',.80],['lens',1.0],['heart',.42]]){F.P[n]=mesh(n,h);scene.add(F.P[n])}
F.give=(n,c,x,y,z,rz=0,s=1)=>{const m=F.P[n];c.sqG.add(m);m.position.set(x,y,z);m.rotation.set(0,0,rz);m.scale.setScalar(s);m.visible=true;return m};
F.drop=n=>{const m=F.P[n];m.updateWorldMatrix(true,false);const p=V(0,0,0).applyMatrix4(m.matrixWorld);scene.add(m);m.position.copy(p);m.rotation.set(0,0,0);m.scale.setScalar(1);return m};
/* 荷札：受け取る人の名前が書いてある。箱に付いて動く */
{const g=F.tag=new T.Group(),h=.34,m=mesh('tag',h),W=h*460/226;m.visible=true;g.add(m);const[c,x]=NK.cv(512,340),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;F.tagT=new T.Mesh(new T.PlaneGeometry(W*.54,h*.70),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));F.tagT.position.set(W*.20,h*.105,.006);g.add(F.tagT);g.m=m;g.visible=false;F.P.box.add(g);g.position.set(.36,-.24,.02);g.rotation.z=-.10;
 F.setName=n=>{x.clearRect(0,0,512,340);let ls=[n];const a=[...n],q=n.match(/^(.+?)[\s\u3000]+(.+)$/);if(a.length>5&&q)ls=[q[1],q[2]];else if(a.length>6){const h=Math.ceil(a.length/2);ls=[a.slice(0,h).join(''),a.slice(h).join('')]}let s=ls.length>1?120:140;const F1=()=>x.font=`600 ${s}px "NK Klee","Hiragino Mincho ProN",serif`;F1();while(s>36&&Math.max(...ls.map(l=>x.measureText(l).width))>490){s-=4;F1()}x.textAlign='center';x.textBaseline='middle';x.fillStyle=x.strokeStyle='#3a1e0e';x.lineWidth=s*.03;ls.forEach((l,i)=>{const y=175+(i-(ls.length-1)/2)*s*1.12;x.fillText(l,256,y);x.strokeText(l,256,y)});t.needsUpdate=true}}
/* 虫めがね：箱のリボンを大きく映す。黒い毛が一本 */
{const L=F.P.lens;F.lensM=new T.ShaderMaterial({transparent:true,uniforms:{m:{value:NK.pic.box},uC:{value:new T.Vector2(.5,.7)},uZ:{value:.16},uH:{value:1}},vertexShader:VS,fragmentShader:`uniform sampler2D m;uniform vec2 uC;uniform float uZ,uH;varying vec2 vU;void main(){vec2 p=vU*2.-1.;float r=length(p);if(r>1.)discard;vec2 q=uC+p*uZ*(.72+.28*r*r)*vec2(1.09,1.);vec4 t=texture2D(m,q);vec3 c=mix(vec3(.45,.33,.22),t.rgb,t.a);c*=1.06;
  vec2 h=q-vec2(.545,.775);float y=h.x*.55+.030*sin(h.x*38.)-.05*h.x*h.x*20.;float d=abs(h.y-y);float w=.0034*(1.-pow(abs(h.x)/.115,2.));float k=step(abs(h.x),.115)*(1.-smoothstep(w,w+.0016,d))*uH;c=mix(c,vec3(.035,.03,.035)+.25*smoothstep(.0008,.0,abs(h.y-y-.0012)),k);
  c+=vec3(.9)*smoothstep(.30,.0,length(p-vec2(-.45,.52)))*.35;c*=1.-.45*smoothstep(.75,1.,r);gl_FragColor=vec4(c,1.);}`});const o=new T.Mesh(new T.CircleGeometry(.270,48),F.lensM);o.position.set((.704-.5)*480/481,.5-.301,.004);L.add(o)}
/* 木の丸いす：箱を置く台 */
{const g=F.stool=new T.Group(),wd=new T.MeshStandardMaterial({map:NK.tex(NK.draw.wood('#8a5a34','#4a2a14',3,false,256)),roughness:.8});const t=new T.Mesh(new T.CylinderGeometry(.50,.48,.09,32),wd);t.position.y=.60;g.add(t);for(let i=0;i<4;i++){const a=i*PI/2+PI/4,l=new T.Mesh(new T.CylinderGeometry(.045,.055,.58,10),wd);l.position.set(Co(a)*.33,.28,S(a)*.33);l.rotation.set(S(a)*.12,0,-Co(a)*.12);g.add(l)}const r=new T.Mesh(new T.TorusGeometry(.33,.025,6,28).rotateX(PI/2),wd);r.position.y=.24;g.add(r);g.visible=false;scene.add(g)}
/* 小さな贈り物（その後の物語とゲームで使う） */
F.gifts=[];for(let i=0;i<10;i++){const m=mesh('box',.42);scene.add(m);F.gifts.push(m)}
/* 開いた箱のチョコ */
F.open=mesh('open',.95);scene.add(F.open);F.beam=NK.glow('#ffcf7a',2.6,0);scene.add(F.beam);
/* 書き損じの紙くず */
F.papers=[];for(let i=0;i<26;i++){const m=mesh('paper',.26);const r=i<14?1:0;m.home=[(i%2?1:-1)*rnd(.55,2.1),.13,rnd(-.7,1.7)-(r?0:.2)];scene.add(m);F.papers.push(m)}
F.paper=(i,from)=>{const m=F.papers[i],h=m.home;m.visible=true;m.scale.setScalar(rnd(.8,1.15));if(!from){m.position.set(...h);m.rotation.z=rnd(6);return}const p=from;NK.tween(.55,(k,q)=>{m.position.set(mix(p.x,h[0],q),mix(p.y,h[1],q)+.5*S(q*PI),mix(p.z,h[2],q));m.rotation.z=q*7},'lin')};
/* チョコの足あと */
{const[c,x]=NK.cv(96,96);x.fillStyle='#4a2412';x.shadowColor='rgba(255,220,180,.35)';x.shadowBlur=3;x.shadowOffsetY=-1;x.beginPath();x.ellipse(48,60,19,15,0,0,7);x.fill();for(const[a,b,r]of[[24,40,-.4],[39,26,-.12],[57,26,.12],[72,40,.4]]){x.beginPath();x.ellipse(a,b,7.5,10,r,0,7);x.fill()}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;F.steps=[];for(let i=0;i<11;i++){const k=i/10,u=mix(.56,1.08,k),v=mix(.90,.755,k)+(i%2?.013:-.009),s=mix(.46,.30,k);const m=new T.Mesh(new T.PlaneGeometry(s,s*.62),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:0}));m.position.copy(F.at('shop',u,v));m.renderOrder=-3;m.rotation.z=-1.05;m.visible=false;scene.add(m);F.steps.push(m)}}
/* ── ハートの光 ── */
const[hc,hx]=NK.cv(128,128);{hx.shadowColor='#fff';hx.shadowBlur=14;hx.fillStyle='#fff';hx.beginPath();hx.moveTo(64,104);hx.bezierCurveTo(8,64,20,22,46,24);hx.bezierCurveTo(56,25,62,34,64,42);hx.bezierCurveTo(66,34,72,25,82,24);hx.bezierCurveTo(108,22,120,64,64,104);hx.fill()}const hT=new T.CanvasTexture(hc),HS=[];for(let i=0;i<60;i++){const s=new T.Sprite(new T.SpriteMaterial({map:hT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,color:['#ff7a8a','#ffb45a','#ffd98a','#ff9aa8'][i%4]}));s.visible=false;scene.add(s);HS.push({s,l:0})}let hi=0;F.rise=0;
F.heart=(x,y,z,n=1,o={})=>{for(let i=0;i<n;i++){const h=HS[hi++%HS.length],a=rnd(6.283),v=rnd(.2,1)*(o.v||0);Object.assign(h,{x:x+rnd(-1,1)*(o.w||.1),y:y+rnd(-1,1)*(o.h||.1),z:z+rnd(-.2,.4),vx:Co(a)*v,vy:S(a)*v+rnd(.5,1.1)*(o.up??1),l:rnd(2,4),ph:rnd(6),q:rnd(.14,.34)*(o.s||1)});h.m=h.l}};
const soft=(n,sz,col,op)=>{const p=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:sz,color:col,transparent:true,opacity:op,depthWrite:false}));o.frustumCulled=false;o.visible=false;scene.add(o);o.p=p;o.n=n;return o};

const du=F.air=soft(60,.055,'#fff0cc',.6),DB=[];for(let i=0;i<du.n;i++)DB.push([rnd(-4,4),rnd(.2,5),rnd(-1,2.4),rnd(6.28)]);
const sn=F.snow=soft(150,.085,'#ffffff',.85),SB=[];for(let i=0;i<sn.n;i++)SB.push([rnd(-5,5),rnd(0,7),rnd(-1.1,3),rnd(6.28),rnd(.5,1)]);F.gust=0;

/* だんろの火の明るさ */
const fr=F.fire=[NK.glow('#ff9a3c',2.2,0),NK.glow('#ffcf6a',1.1,0)];fr.forEach(f=>scene.add(f));
/* ── 煙と光の粒 ── */
F.puffs=[];for(let i=0;i<72;i++){const s=new T.Sprite(new T.SpriteMaterial({map:NK.puffTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);F.puffs.push({s,life:0})}let pi=0;
F.puff=(x,y,z,o={})=>{const p=F.puffs[pi++%F.puffs.length];p.s.material.color.set(o.col||'#efe6dc');p.s.position.set(x,y,z);p.s.material.rotation=rnd(6.28);p.v=[(o.vx||0)+rnd(-.35,.35),(o.vy??1)+rnd(-.2,.3),(o.vz||0)+rnd(-.2,.2)];p.max=p.life=o.life||rnd(1,1.8);p.sz=o.size||rnd(.5,.9);p.s.visible=true};
F.poof=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){const a=rnd(6.28);F.puff(x+Co(a)*.2,y+rnd(.3),z+rnd(-.1,.3),{vx:Co(a)*(o.v||1.4),vy:rnd(.3,1.3)*(o.up||1),...o})}};
const PN=240,pp=new Float32Array(PN*3).fill(-99),pc=new Float32Array(PN*3),ps=[];for(let i=0;i<PN;i++)ps.push({life:0});const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pts=new T.Points(pg,new T.PointsMaterial({map:NK.glowTex,size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pts.frustumCulled=false;scene.add(pts);let si=0;
F.spark=(x,y,z,n=10,o={})=>{for(let i=0;i<n;i++){const k=si++%PN,p=ps[k],a=rnd(6.28),b=rnd(-1,1),s=rnd(.4,1)*(o.sp??2.4);p.v=[Co(a)*s,b*s+(o.up??1.2),S(a)*s*.6];p.g=o.g??5;p.max=p.life=rnd(.5,1)*(o.life||.8);p.c=new T.Color(o.col||'#ffc860');pp[k*3]=x+rnd(-1,1)*(o.w||0);pp[k*3+1]=y+rnd(-1,1)*(o.h||0);pp[k*3+2]=z}};



F.set=n=>{for(const k in F.sets)F.sets[k].q.visible=k===n;const b=F.sets[n];NK.bound={y0:b.y0,h:b.H,z:b.z};F.cur=n;F.light(n);du.visible=n==='shop'||n==='attic';sn.visible=n==='town';F.shOp=n==='town'?.42:.5;F.low=v=>{NK.bound.y0=b.y0-(v?b.H*b.ex:0);NK.bound.h=b.H*(1+(v?b.ex:0))};const p=F.at('dan',.5,.575);fr.forEach((f,i)=>{f.visible=n==='dan';f.position.set(p.x,p.y-i*.1,p.z+.02)})};
F.vw=()=>2*NK.cam.d*Math.tan(NK.camera.fov*PI/360)*NK.camera.aspect;
/* 部屋を暗くする（想像の場面） */
F.dim=v=>{for(const k of['shop','attic','dan'])F.sets[k].m.uniforms.uB.value=v;F.M.uB.value=v};
F.tone=v=>{for(const n in F.P)F.P[n].material.uniforms.uB.value=v;F.open.material.uniforms.uB.value=v;F.tag.m.material.uniforms.uB.value=v;for(const m of[...F.papers,...F.gifts])m.material.uniforms.uB.value=v};
F.update=dt=>{const t=NK.time;F.M.uT.value=t;
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.03,r.position.z-.12);s.scale.set((1.25*f+.1)*r.scale.x,.30*f+.05,1);s.material.opacity=F.shOp*f}
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 if(sn.visible){for(let i=0;i<sn.n;i++){const b=SB[i];b[1]-=b[4]*dt*(.8+F.gust*.6);b[0]+=(S(t*.8+b[3])*.25-F.gust*2.2)*dt;if(b[1]<0){b[1]=7;b[0]=rnd(-5,5)}if(b[0]<-5)b[0]+=10;sn.p[i*3]=b[0];sn.p[i*3+1]=b[1];sn.p[i*3+2]=b[2]}sn.geometry.attributes.position.needsUpdate=true}
 if(F.cur==='dan'){const k=.82+.10*S(t*7.3)+.06*S(t*13.1)+.05*S(t*21.7);fr[0].material.opacity=.42*k;fr[1].material.opacity=.36*k;F.sets.dan.m.uniforms.uB.value=(F.dB??1)*(.95+.06*k);NK.furU.uC1.value.set('#ff8a3c').multiplyScalar(1.9*k*1.1)}
 if(F.rise>0){F._h=(F._h||0)+dt*F.rise;while(F._h>1){F._h--;const w=F.vw()/2+.3;F.heart(rnd(-w,w),rnd(-.3,1.2),rnd(-1,1.2),1)}}
 for(const h of HS)if(h.l>0){h.l-=dt;const f=Math.exp(-1.4*dt);h.vx*=f;h.vy=mix(h.vy,.75,1-f);h.x+=(h.vx+S(t*1.4+h.ph)*.22)*dt;h.y+=h.vy*dt;const s=h.s,a=Math.min(1,h.l*1.2,(h.m-h.l)*4);s.visible=h.l>0;s.position.set(h.x,h.y,h.z);s.scale.setScalar(h.q*(1+.08*S(t*3+h.ph)));s.material.rotation=S(t*1.1+h.ph)*.22;s.material.opacity=.85*a}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;};

F.reset=()=>{F.shOn=true;for(const n in F.P){scene.add(F.P[n]);F.P[n].visible=false;F.P[n].rotation.set(0,0,0);F.P[n].scale.setScalar(1);F.P[n].material.uniforms.uA.value=1;F.P[n].renderOrder=0}F.tag.visible=false;F.tag.scale.setScalar(1);F.stool.visible=false;F.open.visible=false;F.open.scale.setScalar(1);F.open.rotation.set(0,0,0);F.beam.material.opacity=0;F.papers.forEach(m=>m.visible=false);F.gifts.forEach(m=>{m.visible=false;m.rotation.z=0;m.scale.setScalar(1)});F.steps.forEach(m=>{m.visible=false;m.material.opacity=0});HS.forEach(h=>{h.l=0;h.s.visible=false});F.rise=0;F.gust=0;F.puffs.forEach(p=>{p.life=0;p.s.visible=false});F.M.uR.value=-1;F.dB=1;F.dim(1);F.tone(1);sn.material.opacity=.85};
};
