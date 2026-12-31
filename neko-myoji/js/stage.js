/* 舞台：背景の絵・手紙・小物・雪・光 */
'use strict';
NK.loadPics=async on=>{const T=THREE,ks=Object.keys(PICS);let n=0;NK.pic={};NK.px={};await Promise.all(ks.map(k=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.needsUpdate=true;t.anisotropy=4;if(i.naturalWidth>=600){t.minFilter=T.LinearFilter;t.generateMipmaps=false}else t.minFilter=T.LinearMipmapLinearFilter;NK.pic[k]=t;NK.px[k]=i;on(++n/ks.length);r()};i.onerror=()=>j(Error(k));i.src=PICS[k];PICS[k]=null})))};
NK.makeStage=()=>{
const T=THREE,{rnd,mix,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,scene=NK.scene,F=NK.F={},V=(x,y,z)=>new T.Vector3(x,y,z);
scene.fog.near=400;scene.fog.far=900;
/* ── 絵を貼った板。画面の外側は、絵の端をくり返して自然につなぐ ── */
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const pic=(name,o={})=>new T.ShaderMaterial({transparent:!!o.alpha,side:2,depthWrite:o.dw!==false,uniforms:{uK:{value:0},uP:{value:[...Array(6)].map(()=>new T.Vector3(.5,.5,0))},m:{value:NK.pic[name]},uB:{value:1},uT:{value:V(1,1,1)},uE:{value:o.edge||1},uN:{value:o.n||1},uV:{value:o.v||0},uA:{value:1},uBl:{value:0},uY:{value:o.ext||0},uS:{value:o.soft||0},uG:{value:0}},vertexShader:VS,fragmentShader:`uniform float uK;uniform vec3 uP[6];uniform sampler2D m;uniform float uB,uE,uN,uV,uA,uBl,uY,uS,uG;uniform vec3 uT;varying vec2 vU;
 void main(){float x=(vU.x-.5)*uN+.5,e=uS>0.?1.:uE,o=0.;if(x<0.){o=-x;float t=mod(-x,2.*e);x=t<e?t:2.*e-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.*e);x=1.-(t<e?t:2.*e-t);}
 float yy=vU.y*(1.+uY)-uY;if(yy<0.){/* 絵の下のつづき */yy=-yy;if(uG>0.){float t=mod(yy,2.*uG);yy=t<uG?t:2.*uG-t;}}if(uS>0.)x=mix(.006,.994,x);vec4 c=texture2D(m,vec2(x,yy),uBl);if(uS>0.&&o>0.){/* 横長の両わき：景色をぼかして、同じ形が並んで見えないようにする */float w=smoothstep(0.,.35,o),y=yy;vec4 a=vec4(0.);for(int i=-3;i<=3;i++)for(int j=-2;j<=2;j++){vec2 q=vec2(x+float(i)*.045*uS*w,y+float(j)*.03*uS*w);q.x=1.-abs(1.-abs(q.x));q.y=clamp(q.y,0.,1.);a+=texture2D(m,q);}c=mix(c,a/35.,smoothstep(0.,.05,o));}if(c.a*uA<.02)discard;vec3 k=c.rgb*uB*uT*(1.-uV*smoothstep(0.,1.1,o));if(uK>0.){/* 墨絵。漢字がとどいた所から、色がつく */float g=dot(k,vec3(.3,.59,.11)),on=0.,hi=0.;vec3 s=mix(vec3(.09,.085,.12),vec3(.80,.76,.68),smoothstep(.03,.9,g));for(int i=0;i<6;i++){float d=length((vec2((vU.x-.5)*uN+.5,1.-vU.y*(1.+uY)+uY)-uP[i].xy)*vec2(.5625,1.)),r=uP[i].z;if(r>0.){on=max(on,1.-smoothstep(r*.55,r,d));hi=max(hi,(1.-smoothstep(0.,.05,abs(d-r*.8)))*step(r,1.45));}}k=mix(mix(k,s,uK),k,on)+vec3(1.,.78,.4)*hi*.35*uK;}gl_FragColor=vec4(k,c.a*uA);}`});
const Z=-1.3,N=5;
/* ぼかし（古い機種でも動く、影を使った方法） */
const blurry=(x,b,col,fn)=>{x.save();x.shadowColor=col;x.shadowBlur=b*2;x.shadowOffsetX=4000;x.translate(-4000,0);fn();x.restore()};
const back=(name,H,y0,o={})=>{const i=NK.px[name],W=H*i.naturalWidth/i.naturalHeight,m=pic(name,{n:N,...o}),ex=o.ext||0,q=new T.Mesh(new T.PlaneGeometry(W*N,H*(1+ex)),m);q.position.set(0,-H*(1-y0)+H/2-H*ex/2,o.z??Z);q.visible=false;q.renderOrder=-5;scene.add(q);return{q,m,W,H,ex,y0:-H*(1-y0),z:o.z??Z}};
const O={soft:1,v:.35,ext:.4,edge:.12};
F.sets={kura:back('kura',8.9,.84,O),sato:back('sato',8.9,.84,O),shiro:back('shiro',8.9,.84,O),toori:back('toori',8.9,.82,O),yashiro:back('yashiro',8.9,.84,O)};
/* 四本の柱に、字を書きこめるように 画用紙に写しておく */
{const i=NK.px.sato,[c2,x2]=NK.cv(900,1600),t=new T.CanvasTexture(c2);x2.drawImage(i,0,0,900,1600);t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.anisotropy=4;F.sets.sato.m.uniforms.m.value=t;F.hashi={c:c2,x:x2,t}}
/* 絵の中の位置（横・縦 0〜1）を、舞台の座標に直す */
F.at=(n,x,y,z=Z+.05)=>{const b=F.sets[n];return V((x-.5)*b.W,b.y0+b.H*(1-y),b.z+.04)};
/* ── 光（毛の専用の描き方と、目や鼻の光をそろえる） ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={kura:['#e4d4c0','#5a4030',.86,'#dfe6ff',.80,[-2,8,4],'#ffb060',1.2,[.6,1.4,1],'#a8c0ff',.7,[-3,5,-2]],sato:['#e8ecd8','#6a7438',.84,'#ffe6b8',.96,[-3,7,5],'#ffd890',.4,[0,3,1],'#fff0c8',.8,[-3,5,-2]],shiro:['#e6e2e0','#8a7458',.84,'#ffe0b0',.96,[-3,8,5],'#ffd8a0',.35,[0,3,1],'#fff0d0',.8,[3,5,-2]],toori:['#f0f0ee','#a08a68',.90,'#fff6e8',.98,[1,9,5],'#ffe8c0',.3,[0,3,1],'#ffffff',.7,[0,5,-2]],yashiro:['#f0e4cc','#7a6a50',.84,'#ffe2a8',1.0,[-3,8,4],'#ffd890',.5,[0,3,1],'#ffe8b0',1.1,[-2,5,-3]]};LT.room=LT.kura;
F.LT=LT;F.light=n=>{const l=LT[n]||LT.room,U=NK.furU,cp=(u,c,i)=>u.value.set(c).multiplyScalar(i);hemi.color.set(l[0]);hemi.groundColor.set(l[1]);hemi.intensity=l[2];key.color.set(l[3]);key.intensity=l[4];key.position.set(...l[5]);p1.color.set(l[6]);p1.intensity=l[7];p1.position.set(...l[8]);F.p1=p1;cp(U.uHs,l[0],l[2]);cp(U.uHg,l[1],l[2]);cp(U.uDc,l[3],l[4]);U.uDd.value.set(...l[5]).normalize();cp(U.uC1,l[6],l[7]);U.uP1.value.set(...l[8]);cp(U.uC2,l[9],l[10]);U.uP2.value.set(...l[11]);U.uFn.value=400;U.uFf.value=900};
F.glowAt=(p,c,i)=>{p1.position.copy(p);p1.color.set(c);p1.intensity=i;NK.furU.uP1.value.copy(p);NK.furU.uC1.value.set(c).multiplyScalar(i)};
/* ── 足もとの影 ── */
F.sh={};F.addSh=k=>{if(F.sh[k])return;const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';
const soft=(n,sz,col,op)=>{const p=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:sz,color:col,transparent:true,opacity:op,depthWrite:false}));o.frustumCulled=false;o.visible=false;scene.add(o);o.p=p;o.n=n;return o};

/* 雪 */
{const n=170,o=soft(n,.085,'#ffffff',.9),B=[];for(let i=0;i<n;i++)B.push([rnd(-5,5),rnd(0,1),rnd(-1.0,3),rnd(6.28),rnd(.5,1.3)]);F.yuki=o;o.upd=t=>{for(let i=0;i<n;i++){const b=B[i],u=(b[1]+t*.055*b[4])%1;o.p[i*3]=b[0]+S(t*.5*b[4]+b[3])*.35;o.p[i*3+1]=8.4-u*10.4;o.p[i*3+2]=b[2]}o.geometry.attributes.position.needsUpdate=true}}
/* 桜の花びら */
{const n=120,o=soft(n,.13,'#ffc4d4',.95),B=[];for(let i=0;i<n;i++)B.push([rnd(-5,5),rnd(0,1),rnd(-1.0,3),rnd(6.28),rnd(.5,1.2)]);F.hana=o;o.upd=t=>{for(let i=0;i<n;i++){const b=B[i],u=(b[1]+t*.05*b[4])%1;o.p[i*3]=((b[0]+t*.25*b[4]+S(t*.9*b[4]+b[3])*.5+5)%10)-5;o.p[i*3+1]=7.4-u*9.6;o.p[i*3+2]=b[2]}o.geometry.attributes.position.needsUpdate=true}}
const du=F.air=soft(60,.055,'#ffe2b0',.55),DB=[];for(let i=0;i<du.n;i++)DB.push([rnd(-4,4),rnd(.2,5),rnd(-1,2.4),rnd(6.28)]);
/* ── 煙と光の粒 ── */
F.puffs=[];for(let i=0;i<72;i++){const s=new T.Sprite(new T.SpriteMaterial({map:NK.puffTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);F.puffs.push({s,life:0})}let pi=0;
F.puff=(x,y,z,o={})=>{const p=F.puffs[pi++%F.puffs.length];p.s.material.color.set(o.col||'#efe6dc');p.s.position.set(x,y,z);p.s.material.rotation=rnd(6.28);p.v=[(o.vx||0)+rnd(-.35,.35),(o.vy??1)+rnd(-.2,.3),(o.vz||0)+rnd(-.2,.2)];p.max=p.life=o.life||rnd(1,1.8);p.sz=o.size||rnd(.5,.9);p.s.visible=true};
F.poof=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){const a=rnd(6.28);F.puff(x+Co(a)*.2,y+rnd(.3),z+rnd(-.1,.3),{vx:Co(a)*(o.v||1.4),vy:rnd(.3,1.3)*(o.up||1),...o})}};
const PN=240,pp=new Float32Array(PN*3).fill(-99),pc=new Float32Array(PN*3),ps=[];for(let i=0;i<PN;i++)ps.push({life:0});const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pts=new T.Points(pg,new T.PointsMaterial({map:NK.glowTex,size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pts.frustumCulled=false;scene.add(pts);let si=0;
F.spark=(x,y,z,n=10,o={})=>{for(let i=0;i<n;i++){const k=si++%PN,p=ps[k],a=rnd(6.28),b=rnd(-1,1),s=rnd(.4,1)*(o.sp??2.4);p.v=[Co(a)*s,b*s+(o.up??1.2),S(a)*s*.6];p.g=o.g??5;p.max=p.life=rnd(.5,1)*(o.life||.8);p.c=new T.Color(o.col||'#ffc860');pp[k*3]=x+rnd(-1,1)*(o.w||0);pp[k*3+1]=y+rnd(-1,1)*(o.h||0);pp[k*3+2]=z}};
/* 使っていない場面の絵を、画面用のメモリから外す（必要になれば自動でまた載る） */
F.free=()=>{const keep=new Set(),tx=(q,f)=>{for(const m of[].concat(q.material||[])){m.map&&f(m.map);if(m.uniforms)for(const k in m.uniforms){const v=m.uniforms[k].value;v&&v.isTexture&&f(v)}}};NK.scene.traverseVisible(q=>tx(q,t=>keep.add(t)));const drop=t=>{const i=t.image;if(!keep.has(t)&&!t.isVideoTexture&&i&&(i.naturalWidth||i.width||0)*(i.naturalHeight||i.height||0)>4e5)t.dispose()};NK.scene.traverse(q=>tx(q,drop));};

F.set=n=>{setTimeout(()=>F.free(),0);for(const k in F.sets)F.sets[k].q.visible=k===n;const b=F.sets[n];NK.bound={y0:b.y0,h:b.H,z:b.z};F.cur=n;F.light(n);du.visible=n==='kura'||n==='sato'||n==='yashiro';F.yuki.visible=false;F.hana.visible=false;F.shC=n==='sato'?'#1a2208':'#160c06';for(const k in F.sh)F.sh[k].material.color.set(F.shC);F.shOp=n==='kura'?.6:.42;};
F.update=dt=>{const t=NK.time;
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;if(!s)continue;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.03,r.position.z-.12);s.scale.set(1.25*f+.1,.30*f+.05,1);s.material.opacity=F.shOp*f}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 if(F.yuki.visible)F.yuki.upd(t);if(F.hana.visible)F.hana.upd(t)};
F.reset=()=>{F.shOn=true;for(const k in F.sets){const u=F.sets[k].m.uniforms;u.uB.value=1;u.uA.value=1;u.uT.value.set(1,1,1)}F.puffs.forEach(p=>{p.life=0;p.s.visible=false});for(const k in NK.cats){const c=NK.cats[k];c.gy=0;c.eyes.forEach(e=>e.g.scale.set(1.16,1.08,1))}};
};
