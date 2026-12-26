/* 舞台：止まった製造所・回る歯車・大きな輪・ハートの部品・花 */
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


const quad=(m,H,ex)=>{const W=H*1400/2489,q=new T.Mesh(new T.PlaneGeometry(W*N,H*(1+ex)),m);q.visible=false;q.renderOrder=-5;scene.add(q);return{q,m,W,H,ex}};
const put0=(s,y0)=>{s.y0=-s.H*(1-y0);s.z=Z;s.q.position.set(0,s.y0+s.H/2-s.H*s.ex/2,Z);return s};
const HEAD=`varying vec2 vU;vec4 fold(float uN,float uY){float x=(vU.x-.5)*uN+.5,o=0.;if(x<0.){o=-x;float t=mod(-x,2.);x=t<1.?t:2.-t;}else if(x>1.){o=x-1.;float t=mod(x-1.,2.);x=1.-(t<1.?t:2.-t);}float y=vU.y*(1.+uY)-uY;return vec4(x,abs(y),o,(vU.x-.5)*uN+.5);}`;

/* 製造所：止まった絵(a)と、花が咲いた絵(b)。歯車(g)は絵の中で本当に回る。k=歯車の見える所(赤)と花(緑)
   uG=回転の角度　uGo=歯車を回っている絵に切り替える　uL=ともったランプの数　uF=花と明かりが広がる大きさ */
for(const n of['stop','move','mask','gears']){NK.pic[n].generateMipmaps=false;NK.pic[n].minFilter=T.LinearFilter}
const LAMP=[[378,388],[430,404],[485,405],[529,424],[69,545],[685,545]];
const Mm=new T.ShaderMaterial({side:2,uniforms:{a:{value:NK.pic.stop},b:{value:NK.pic.move},g:{value:NK.pic.gears},k:{value:NK.pic.mask},uG:{value:0},uGo:{value:0},uL:{value:0},uF:{value:0},uT:{value:0},uD:{value:0},uN:{value:N},uY:{value:.25},uB:{value:1},P:{value:LAMP.map(p=>new T.Vector2(...p))}},vertexShader:VS,fragmentShader:`uniform sampler2D a,b,g,k;uniform float uG,uGo,uL,uF,uT,uD,uN,uY,uB;uniform vec2 P[6];`+HEAD+`
 float pp(float v,float n){v=mod(v,2.*n);return v<n?v:2.*n-v;}
 bool gear(vec2 p,vec2 c,float r,float r2,float an,float i,inout vec3 q){vec2 d=(p-c)/r2;float l=length(d);if(l>1.)return false;d.y=-d.y;float s=sin(an),o=cos(an);d=vec2(d.x*o-d.y*s,d.x*s+d.y*o)*.985;q=texture2D(g,vec2((i+.5+d.x*.4961)/4.,.5+d.y*.4961)).rgb;return true;}
 void main(){vec4 f=fold(uN,uY);float x=f.x*756.,y=(1.-f.y)*1344.,X=f.w*756.,ot=step(.001,f.z),dx=f.z*756.;vec3 m=texture2D(k,f.xy).rgb;if(ot>.5){m=vec3(0.);x=y>950.||y<430.?pp(dx,756.):pp(dx,40.);if(X>756.)x=756.-x;}
  vec2 uv=vec2(x/756.,1.-y/1344.);vec3 A=texture2D(a,uv).rgb,B=texture2D(b,uv).rgb;vec2 p=vec2(x,y);
  if(m.r>.02&&uGo>.001){vec3 q=A;bool h=gear(p,vec2(377.5,654.),37.5,37.5,uG*2.2,2.,q);if(!h&&y>553.)h=gear(p,vec2(272.,490.5),95.,105.,-uG,0.,q);if(!h&&y>553.)h=gear(p,vec2(350.,591.5),33.,33.,-uG*2.6,3.,q);if(!h&&y<553.)h=gear(p,vec2(272.,490.5),95.,95.,-uG,0.,q);if(!h)h=gear(p,vec2(444.,533.),74.5,74.5,uG*1.3,1.,q);
   if(h){float u=m.r*uGo;A=mix(A,q,u);B=mix(B,q*vec3(1.22,1.10,.92),u*(1.-m.g));}}
  A*=mix(vec3(1.),vec3(1.12,1.04,.94),uD);
  float w=0.;for(int i=0;i<6;i++){float o=clamp(uL-float(i),0.,1.);w=max(w,o*(1.-smoothstep(22.,58.,distance(p,P[i]))));}
  float r=distance(vec2(X,y),vec2(378.,640.))/1344.+.018*sin(x*.31)*sin(y*.27);float z=uF>0.?1.-smoothstep(uF-.07,uF,r):0.;float e=uF>0.?exp(-pow((r-uF+.03)/.03,2.))*step(uF,1.4):0.;w=max(w,z);
  vec3 c=mix(A,B,w);c+=e*vec3(.55,.34,.14);c*=1.+.04*sin(uT*3.3+x*.03)*w;gl_FragColor=vec4(c*uB*(1.-.78*smoothstep(0.,.75,f.z)),1.);}`});
F.sets={fac:put0(quad(Mm,11.5,.25),.712),ura:back('ura',8.6,.725,{v:.6,ext:.3}),sho:back('sho',8.6,.735,{v:.6,ext:.3})};F.M=Mm.uniforms;
F.at=(n,u,v)=>{const s=F.sets[n];return V((u-.5)*s.W,s.y0+s.H*(1-v),s.z+.03)};
/* 絵の上の位置（絵の縦横の目盛り） */
F.pt=(px,py,n)=>F.at(n||F.cur||'fac',px/756,py/1344);
/* 台や机の上に置く物：カメラが動いても、絵からずれないよう毎回そろえる */
const seats=new Map();F.seat=(o,px,py,z=-.62,s=1)=>{seats.set(o,{p:F.pt(px,py),z,s});o.root?o.root.scale.setScalar(s):o.scale.setScalar(s)};F.unseat=o=>seats.delete(o);
F.seatPos=(px,py,z=-.62)=>{const p=F.pt(px,py),c=NK.camera.position,t=(z-c.z)/(p.z-c.z);return V(c.x+(p.x-c.x)*t,c.y+(p.y-c.y)*t,z)};
F.post=()=>{const c=NK.camera.position;for(const[o,q]of seats){const t=(q.z-c.z)/(q.p.z-c.z),x=c.x+(q.p.x-c.x)*t,y=c.y+(q.p.y-c.y)*t;if(o.root){o.root.position.set(x,y,q.z);o.gy=y}else o.position.set(x,y+(o.hh||0)*q.s+(o.dy||0),q.z)}F.wheelPost()};
/* ── 光 ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={fac:['#aab6cc','#54443a',.60,'#c2d0ea',.62,[1,8,7],'#a8b8d8',.5,[-2.5,4,2],'#b8c8ea',.9,[1.5,4.4,-.7]],asa:['#c0c4cc','#64503e',.70,'#dcd8d8',.76,[1,8,7],'#ffd9a8',.4,[-2.5,4,2],'#c8d4ea',.9,[1.5,4.4,-.7]],ura:['#a09078','#4a3828',.58,'#c8a878',.34,[1,8,7],'#ffd08a',2.0,[0,3.2,.9],'#ffc87a',.9,[0,3.0,-.8]],lit:['#ffe2c0','#8a6248',.70,'#ffdcaa',.86,[1,8,8],'#ffb860',1.4,[-2.6,3.6,1.6],'#ffcf8a',1.3,[2.2,4,-.5]],sho:['#fff2e0','#8a6a4c',.76,'#fff0d8',.92,[1,8,8],'#ffe0b0',.6,[-2.5,3.6,1.4],'#e8f0ff',1.0,[0,4,-.9]]};
const num=(a,b,k)=>a+(b-a)*k,cA=new T.Color(),cB=new T.Color();
/* a から b へ k だけ変えた光を当てる（目・鼻と毛で同じ光になる） */
F.light=(a,b=a,k=0)=>{const l=LT[a],m=LT[b],U=NK.furU,co=i=>cA.set(l[i]).lerp(cB.set(m[i]),k).clone(),v=i=>num(l[i],m[i],k),p=i=>l[i].map((x,j)=>num(x,m[i][j],k)),cp=(u,c,i)=>u.value.copy(c).multiplyScalar(i);const h=co(0),g=co(1),kc=co(3),q=co(6),r=co(9);hemi.color.copy(h);hemi.groundColor.copy(g);hemi.intensity=v(2);key.color.copy(kc);key.intensity=v(4);key.position.set(...p(5));p1.color.copy(q);p1.intensity=v(7);p1.position.set(...p(8));cp(U.uHs,h,v(2));cp(U.uHg,g,v(2));cp(U.uDc,kc,v(4));U.uDd.value.set(...p(5)).normalize();cp(U.uC1,q,v(7));U.uP1.value.set(...p(8));cp(U.uC2,r,v(10));U.uP2.value.set(...p(11));U.uFn.value=400;U.uFf.value=900};
F.glowAt=(p,c,i)=>{p1.position.copy(p);p1.color.set(c);p1.intensity=i;NK.furU.uP1.value.copy(p);NK.furU.uC1.value.set(c).multiplyScalar(i)};

/* ── 足もとの影 ── */
F.sh={};for(const k in NK.cats){const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';



/* ── 小物 ── */
const mesh=(n,h)=>{const m=new T.Mesh(new T.PlaneGeometry(h*NK.px[n].naturalWidth/NK.px[n].naturalHeight,h),pic(n,{alpha:true}));m.visible=false;m.hh=h/2;return m};
F.P={};for(const[n,h]of[['cush',.95],['bud',1.15],['hana',1.16],['taba',1.25],['lever',1.15],['towel',.62],['plate',.60]]){F.P[n]=mesh(n,h);scene.add(F.P[n])}
F.give=(n,c,x,y,z,rz=0,s=1)=>{const m=F.P[n];c.sqG.add(m);m.position.set(x,y,z);m.rotation.set(0,0,rz);m.scale.setScalar(s);m.visible=true;return m};
F.drop=n=>{const m=F.P[n];m.updateWorldMatrix(true,false);const p=V(0,0,0).applyMatrix4(m.matrixWorld);scene.add(m);m.position.copy(p);m.rotation.set(0,0,0);return m};
/* ハートの部品：表は届いた絵、裏には受け取る人の名前がほってある */
{const g=F.H=new T.Group(),h=.72,f=mesh('kokoro',h),w=h*368/329;f.visible=true;f.material.side=0;g.add(f);g.hh=h/2;g.f=f;const[c,x]=NK.cv(736,658),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;const bk=g.b=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));bk.rotation.y=PI;g.add(bk);const gl=g.gl=NK.glow('#ffcf7a',1.9,0);gl.position.z=-.06;g.add(gl);g.visible=false;scene.add(g);g.headPos=()=>V(g.position.x,g.position.y+.55*g.scale.y,g.position.z);
 F.setName=n=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,736,658);x.save();x.translate(736,0);x.scale(-1,1);x.drawImage(NK.px.kokoro,0,0,736,658);x.restore();x.globalCompositeOperation='source-atop';const gd=x.createLinearGradient(0,0,500,658);gd.addColorStop(0,'rgba(255,226,150,.35)');gd.addColorStop(1,'rgba(150,100,30,.20)');x.fillStyle=gd;x.fillRect(0,0,736,658);x.globalCompositeOperation='source-over';
  let ls=[n];const a=[...n],q=n.match(/^(.+?)[\s\u3000]+(.+)$/);if(a.length>5&&q)ls=[q[1],q[2]];else if(a.length>7){const k=Math.ceil(a.length/2);ls=[a.slice(0,k).join(''),a.slice(k).join('')]}let s=ls.length>1?112:156;const F1=()=>x.font=`600 ${s}px "NK Klee","Hiragino Mincho ProN",serif`;F1();while(s>34&&Math.max(...ls.map(l=>x.measureText(l).width))>(ls.length>1?470:480)){s-=3;F1()}x.textAlign='center';x.textBaseline='middle';ls.forEach((l,i)=>{const y=275+(i-(ls.length-1)/2)*s*1.12;x.lineWidth=s*.035;x.fillStyle=x.strokeStyle='rgba(255,240,190,.75)';x.fillText(l,370,y+3);x.fillStyle=x.strokeStyle='#3a2208';x.fillText(l,368,y);x.strokeText(l,368,y)});x.font='600 40px "NK Klee","Hiragino Mincho ProN",serif';x.fillStyle='#4a2c0c';x.fillText('いつも、ありがとう',368,ls.length>1?424:412);t.needsUpdate=true}}
/* 機械のうらの、小さな扉。すきまから明かりがもれる */
{const g=F.door=new T.Group(),w=1.05,h=1.12;const arch=(x,W,H)=>{x.beginPath();x.moveTo(6,H);x.lineTo(6,H*.36);x.quadraticCurveTo(6,6,W/2,6);x.quadraticCurveTo(W-6,6,W-6,H*.36);x.lineTo(W-6,H);x.closePath()};
 const[c0,x0]=NK.cv(300,320);arch(x0,300,320);const g0=x0.createRadialGradient(150,190,10,150,190,210);g0.addColorStop(0,'#ffe9ae');g0.addColorStop(.5,'#f0a94c');g0.addColorStop(1,'#5a2c10');x0.fillStyle=g0;x0.fill();x0.lineWidth=16;x0.strokeStyle='#2c190d';x0.stroke();x0.lineWidth=5;x0.strokeStyle='#8a6232';x0.stroke();const t0=new T.CanvasTexture(c0);t0.encoding=T.sRGBEncoding;const fr=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t0,transparent:true}));fr.position.y=h/2;g.add(fr);
 const[c1,x1]=NK.cv(300,320);x1.save();arch(x1,300,320);x1.clip();x1.drawImage(NK.draw.wood('#6a4224','#2c1709',5,true,320),0,0,300,320);const g1=x1.createLinearGradient(0,0,0,320);g1.addColorStop(0,'rgba(0,0,0,.10)');g1.addColorStop(1,'rgba(0,0,0,.42)');x1.fillStyle=g1;x1.fillRect(0,0,300,320);for(const y of[112,240]){x1.fillStyle='#2a2320';x1.fillRect(0,y,210,20);x1.fillStyle='#8c6b3a';for(let i=0;i<4;i++){x1.beginPath();x1.arc(22+i*54,y+10,5,0,7);x1.fill()}}x1.restore();x1.fillStyle='#c89a48';x1.beginPath();x1.arc(250,186,13,0,7);x1.fill();x1.fillStyle='#6a4a1c';x1.beginPath();x1.arc(253,189,6,0,7);x1.fill();const t1=new T.CanvasTexture(c1);t1.encoding=T.sRGBEncoding;const pv=g.pv=new T.Group(),lf=g.lf=new T.Mesh(new T.PlaneGeometry(w*.93,h*.95),new T.MeshBasicMaterial({map:t1,transparent:true,side:2}));lf.position.set(w*.465,h*.475,0);pv.position.set(-w*.465,0,.02);pv.add(lf);g.add(pv);const gl=g.gl=NK.glow('#ffb458',2.2,0);gl.position.set(0,.5,.10);g.add(gl);g.visible=false;scene.add(g)}
/* 大きな輪：6匹が中を走る。木の踏み板と、真ちゅうの枠。花も咲く */
{const g=F.wheel=new T.Group(),sp=g.sp=new T.Group(),R=g.R=1.62,D=.72;g.add(sp);const br=new T.MeshStandardMaterial({color:'#b98a3e',metalness:.85,roughness:.34,envMap:NK.env,envMapIntensity:1.1}),wd=new T.MeshStandardMaterial({map:NK.tex(NK.draw.wood('#8a5a34','#4a2a14',2,false,256)),roughness:.8});
 for(const z of[-D,D]){const t=new T.Mesh(new T.TorusGeometry(R+.05,.062,10,72),br);t.position.z=z;sp.add(t)}const N=30;for(let i=0;i<N;i++){const a=i/N*PI*2,m=new T.Mesh(new T.BoxGeometry(.27,.045,D*2),wd);m.position.set(S(a)*(R+.035),-Co(a)*(R+.035),0);m.rotation.z=a;sp.add(m)}for(let i=0;i<8;i++){const a=i/8*PI*2,m=new T.Mesh(new T.CylinderGeometry(.03,.04,R,8),br);m.position.set(S(a)*R/2,-Co(a)*R/2,-D);m.rotation.z=a;sp.add(m)}const hub=new T.Mesh(new T.CylinderGeometry(.17,.17,.14,20).rotateX(PI/2),br);hub.position.z=-D;sp.add(hub);
 for(const s of[-1,1])for(const z of[-D,D]){const l=new T.Mesh(new T.BoxGeometry(.46,.16,.18),wd);l.position.set(s*.52,-R-.06,z);l.rotation.z=s*.20;g.add(l)}
 g.fl=[];for(let i=0;i<14;i++){const a=i/14*PI*2+.2,m=mesh('head',.27+.06*(i%3));m.visible=true;m.material.uniforms.uS.value=i%2?4:0;m.position.set(S(a)*(R+.05),-Co(a)*(R+.05),D+.09);m.s0=0;m.scale.setScalar(.001);sp.add(m);g.fl.push(m)}
 g.visible=false;scene.add(g);g.spd=0;g.ang=0;g.run=[];g.sit=null;g.off=V(0,0,0)}
/* 輪と、中を走る猫の位置（毎コマ、台の上にそろえる） */
F.wheelPost=()=>{const g=F.wheel;if(!g.visible)return;const b=F.seatPos(378,800,-.10);g.position.set(b.x+g.off.x,b.y+g.R+.10+g.off.y,b.z);g.sp.rotation.z=-g.ang;const R=g.R-.02;for(const q of g.run){const r=q.k.root,h=q.h||0;r.rotation.order='ZYX';r.position.set(g.position.x+S(q.a)*(R-h),g.position.y-Co(q.a)*(R-h),g.position.z+q.z);r.rotation.set(0,q.yaw,q.a);r.scale.setScalar(q.s);q.k.sy=900}};
/* 大きく咲くカーネーション：[横, 縦, 大きさ, 色] */
F.blooms=[[168,500,.62,0],[214,478,.50,1],[322,498,.56,1],[352,520,.44,0],[500,478,.52,0],[548,500,.66,1],[592,512,.50,0],[150,742,.62,1],[196,766,.52,0],[232,752,.42,1],[540,756,.54,0],[584,742,.64,1],[626,768,.50,0],[178,600,.44,0],[584,610,.46,1],[172,680,.42,1],[596,694,.44,0],[258,396,.46,1],[446,470,.44,0],[116,640,.42,1],[648,660,.44,0],[106,720,.50,0],[668,730,.50,1],[378,512,.40,1]].map(([x,y,h,c],i)=>{const m=mesh('head',h*.80);m.material.uniforms.uS.value=c?4:0;const p=F.pt(x,y,'fac');m.position.set(p.x,p.y,p.z+.06+(i%5)*.03);m.px=x;m.ph=rnd(6);m.on=0;scene.add(m);return m});
F.bloom=(m,d=0)=>NK.wait(d).then(()=>{m.visible=true;m.on=1;NK.tween(.6,q=>m.scale.setScalar(Math.max(.001,q)),'back');F.puff(m.position.x,m.position.y,m.position.z+.2,{col:'#ffd0d4',size:.3,vy:.2,life:.6})});
/* ゲームと、その後の物語で使う、お皿と洗濯物 */
F.it=[];for(let i=0;i<26;i++){const m=mesh(i%2?'plate':'towel',i%2?.46:.48);m.kind=i%2;scene.add(m);F.it.push(m)}
F.beam=NK.glow('#ffd98a',4,0);scene.add(F.beam);
/* ランプの明かり */
F.lamp=LAMP.map(([x,y],i)=>{const g=NK.glow('#ffb860',i<4?1.0:1.5,0),p=F.pt(x,y+(i>3?0:4),'fac');g.position.set(p.x,p.y,p.z+.05);scene.add(g);return g});F.uraL=NK.glow('#ffd08a',1.8,0);{const p=F.pt(378,458,'ura');F.uraL.position.set(p.x,p.y,p.z+.06);scene.add(F.uraL)}
/* 蒸気 */
F.steam=(px,py,n=6,o={})=>{const p=F.pt(px,py);for(let i=0;i<n;i++)F.puff(p.x+rnd(-.1,.1),p.y,p.z+.4,{col:'#eef0f2',size:rnd(.3,.6),vx:(o.vx||0)+rnd(-.4,.4),vy:rnd(.8,1.8),life:rnd(.8,1.5)})};
/* 花びら：カーネーションのふちのギザギザ。赤と桃色 */
const PET=NK.calm?70:170;{const[c,x]=NK.cv(64,64),g=x.createLinearGradient(0,6,0,60);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#f2d8d8');g.addColorStop(1,'#c89a9a');x.fillStyle=g;x.beginPath();x.moveTo(32,60);x.bezierCurveTo(8,46,2,24,6,14);for(let i=0;i<9;i++){const u=6+i*6.5;x.lineTo(u+3.2,i%2?12:5);x.lineTo(u+6.5,14)}x.bezierCurveTo(62,24,56,46,32,60);x.fill();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const geo=new T.PlaneGeometry(.17,.17,2,1),q=geo.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.abs(q.getX(i))*.35);F.pets=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:t,alphaTest:.35,side:2,color:'#fff'}),PET);const pc=['#e0202c','#ff8fa6','#c8141f','#ffb3c0','#f04a5a'].map(k=>new T.Color(k));for(let i=0;i<PET;i++)F.pets.setColorAt(i,pc[i%5]);F.pets.frustumCulled=false;scene.add(F.pets)}
const PB=[];for(let i=0;i<PET;i++)PB.push({l:0});let pbi=0;F.fall=0;const m4=new T.Matrix4(),qq=new T.Quaternion(),eu=new T.Euler(),v1=V(0,0,0),v2=V(0,0,0);
const petal=(x,y,z,v,l)=>{Object.assign(PB[pbi++%PET],{x,y,z,v,l,m:l,r:[rnd(6),rnd(6),rnd(6)],w:[rnd(-4,4),rnd(-3,3),rnd(-4,4)],s:rnd(.7,1.35),ph:rnd(6)})};
/* 金箔：光を受けて、きらきら返る */
const GN=NK.calm?40:120,GB=[];{const g=new T.PlaneGeometry(.085,.085);F.gold=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#ffd36a',metalness:1,roughness:.22,envMap:NK.env,envMapIntensity:2.6,emissive:'#a8691a',emissiveIntensity:.55,side:2}),GN);F.gold.frustumCulled=false;scene.add(F.gold);for(let i=0;i<GN;i++)GB.push({l:0})}let gbi=0;F.goldFall=0;
const leaf=(x,y,z,v,l)=>{Object.assign(GB[gbi++%GN],{x,y,z,v,l,m:l,r:[rnd(6),rnd(6),rnd(6)],w:[rnd(-7,7),rnd(-5,5),rnd(-6,6)],s:rnd(.6,1.5),ph:rnd(6)})};
/* 左右から、金箔が吹き上がる */
F.goldUp=(n,x=2.4,y=.3,z=-.2,up=6.2)=>{for(let i=0;i<n;i++){const s=i%2?1:-1;leaf(s*x+rnd(-.2,.2),y,z+rnd(-.2,.3),[-s*rnd(.1,2.2),rnd(.55,1)*up,rnd(-.2,1.4)],rnd(5,8))}};
/* 後光：機械の後ろから広がる、金色の光のすじ */
{const p=F.pt(378,470,'fac'),m=F.halo=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:VS,fragmentShader:`uniform float uA,uT;varying vec2 vU;void main(){vec2 p=(vU-.5)*2.;float r=length(p),a=atan(p.y,p.x);float k=pow(.5+.5*sin(a*14.+uT*.35),3.)*.65+pow(.5+.5*sin(a*9.-uT*.22+1.),4.)*.5;float f=smoothstep(.07,.24,r)*pow(max(0.,1.-r),1.7);gl_FragColor=vec4(vec3(1.,.74,.34)*(k*f*.80)*uA,1.);}`}));m.position.set(p.x,p.y,p.z+.10);m.renderOrder=-1;m.visible=false;scene.add(m)}
/* 機械から、花びらが吹き出す */
F.burst=n=>{for(let i=0;i<n;i++){const p=F.pt(rnd(170,590),rnd(400,760));petal(p.x,p.y,-1.05,[p.x*rnd(.2,.9)+rnd(-.8,.8),rnd(-.2,2.2),rnd(1.6,5.2)],rnd(4.5,8))}};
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



F.rows=(...L)=>L.forEach(n=>F.row(n));
F.set=n=>{for(const k in F.sets)F.sets[k].q.visible=k===n;const b=F.sets[n];NK.bound={y0:b.y0,h:b.H,z:b.z};F.cur=n;F.light(n);du.visible=true;F.shOp=n==='ura'?.6:.5;F.low=v=>{NK.bound.y0=b.y0-(v?b.H*b.ex:0);NK.bound.h=b.H*(1+(v?b.ex:0))}};
F.vw=()=>2*NK.cam.d*Math.tan(NK.camera.fov*PI/360)*NK.camera.aspect;
F.dim=v=>{F.sets.ura.m.uniforms.uB.value=v;F.sets.sho.m.uniforms.uB.value=v;F.M.uB.value=v};
/* 小物の明るさと色（部屋の明かりに合わせる） */
F.tone=(v,r=1,g=1,b=1)=>{for(const m of[...Object.values(F.P),F.H.f]){m.material.uniforms.uB.value=v;m.material.uniforms.uT.value.set(r,g,b)}F.H.b.material.color.setScalar(Math.min(1,v))};
/* 製造所が動き、花が咲ききった状態 */
F.full=()=>{const M=F.M;M.uL.value=6;M.uF.value=2.5;M.uGo.value=1;F.spin=.55;F.light('lit');F.tone(1.06,1.05,.98,.9);F.fall=5;F.goldFall=1.6;F.halo.material.uniforms.uA.value=.4;F.blooms.forEach(m=>{m.visible=true;m.on=1;m.scale.setScalar(1)});F.wheel.fl.forEach(m=>m.scale.setScalar(1))};
F.update=dt=>{const t=NK.time,M=F.M;M.uT.value=t;
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.03,r.position.z-.12);s.scale.set((1.25*f+.1)*r.scale.x,.30*f+.05,1);s.material.opacity=F.shOp*f}
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 const dn=F.cur==='fac',fl=1+.05*S(t*6.1)+.03*S(t*11.3);F.lamp.forEach((g,i)=>{const v=Math.max(clamp(M.uL.value-i),M.uF.value>1?1:0);g.visible=dn&&v>.01;g.material.opacity=v*.50*fl});F.uraL.visible=F.cur==='ura';F.uraL.material.opacity=.42*fl;
 F.H.gl.position.z=Co(F.H.rotation.y)>0?-.06:.06;F._sp=mix(F._sp||0,F.spin,1-Math.exp(-1.6*dt));M.uG.value+=F._sp*dt;const W=F.wheel;W.ang+=W.spd*dt;W.fl.forEach(m=>m.rotation.z=W.ang);F.blooms.forEach(m=>{if(m.on)m.rotation.z=S(t*1.2+m.ph)*.07});
 if(F.fall>0){F._f=(F._f||0)+dt*F.fall;while(F._f>1){F._f--;const w=F.vw()/2+.8;petal(rnd(-w,w),NK.camera.position.y+NK.cam.d*.30+rnd(.5),rnd(-1.0,2.0),[rnd(-.4,.4),-.6,rnd(-.1,.3)],rnd(7,10))}}
 if(F.goldFall>0){F._g=(F._g||0)+dt*F.goldFall;while(F._g>1){F._g--;const w=F.vw()/2+.5;leaf(rnd(-w,w),NK.camera.position.y+NK.cam.d*.30+rnd(.5),rnd(-1.0,1.8),[rnd(-.4,.4),-.5,rnd(-.1,.3)],rnd(6,9))}}
 for(const[M,B,n,vy]of[[F.pets,PB,PET,-.62],[F.gold,GB,GN,-.80]]){let on=0;for(let i=0;i<n;i++){const b=B[i];if(b.l>0){on=1;b.l-=dt;const f=Math.exp(-.9*dt);b.v[0]=b.v[0]*f+S(t*1.7+b.ph)*.55*dt;b.v[1]=mix(vy,b.v[1],b.v[1]>0&&vy<-.7?Math.exp(-1.7*dt):f);b.v[2]*=f;b.x+=(b.v[0]+S(t*1.3+b.ph)*.35)*dt;b.y+=b.v[1]*dt;b.z+=b.v[2]*dt;if(b.y<.05){b.y=.05;b.v[0]=b.v[1]=b.v[2]=0}else for(let j=0;j<3;j++)b.r[j]+=b.w[j]*dt;const s=b.s*Math.min(1,b.l*1.5,(b.m-b.l)*6);eu.set(...b.r);qq.setFromEuler(eu);m4.compose(v1.set(b.x,b.y,b.z),qq,v2.setScalar(Math.max(.0001,s)))}else m4.makeScale(0,0,0);M.setMatrixAt(i,m4)}if(on||M.visible)M.instanceMatrix.needsUpdate=true;M.visible=!!on}
 F.halo.visible=F.halo.material.uniforms.uA.value>.003&&dn;F.halo.material.uniforms.uT.value=t;
 if(F.rise>0){F._h=(F._h||0)+dt*F.rise;while(F._h>1){F._h--;const w=F.vw()/2+.3;F.heart(rnd(-w,w),rnd(-.3,1.2),rnd(-1,1.2),1)}}
 for(const h of HS)if(h.l>0){h.l-=dt;const f=Math.exp(-1.4*dt);h.vx*=f;h.vy=mix(h.vy,.75,1-f);h.x+=(h.vx+S(t*1.4+h.ph)*.22)*dt;h.y+=h.vy*dt;const s=h.s,a=Math.min(1,h.l*1.2,(h.m-h.l)*4);s.visible=h.l>0;s.position.set(h.x,h.y,h.z);s.scale.setScalar(h.q*(1+.08*S(t*3+h.ph)));s.material.rotation=S(t*1.1+h.ph)*.22;s.material.opacity=.85*a}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;};

F.reset=()=>{F.shOn=true;seats.clear();for(const n in F.P){const m=F.P[n];scene.add(m);m.visible=false;m.rotation.set(0,0,0);m.scale.setScalar(1);m.renderOrder=0;m.dy=0;m.material.uniforms.uA.value=1}const H=F.H;scene.add(H);H.visible=false;H.rotation.set(0,0,0);H.scale.setScalar(1);H.dy=0;H.gl.material.opacity=0;const d=F.door;d.visible=false;d.pv.rotation.y=0;d.gl.material.opacity=0;d.scale.setScalar(1);const W=F.wheel;W.visible=false;W.run=[];W.spd=0;W.ang=0;W.off.set(0,0,0);W.fl.forEach(m=>m.scale.setScalar(.001));F.blooms.forEach(m=>{m.visible=false;m.on=0;m.scale.setScalar(.001)});F.it.forEach(m=>{m.visible=false;m.rotation.set(0,0,0);m.scale.setScalar(1);m.material.uniforms.uA.value=1});F.beam.material.opacity=0;PB.forEach(b=>b.l=0);GB.forEach(b=>b.l=0);F.goldFall=0;F.halo.material.uniforms.uA.value=0;F.fall=0;F.spin=0;F._sp=0;HS.forEach(h=>{h.l=0;h.s.visible=false});F.rise=0;F.puffs.forEach(p=>{p.life=0;p.s.visible=false});for(const k of['uG','uGo','uL','uF','uD'])F.M[k].value=0;F.dim(1);F.tone(1)};
};
