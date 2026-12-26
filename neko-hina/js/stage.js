/* 舞台：背景の絵・ひな段・木箱・屏風・明かり・花びら */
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

/* 座敷：明かりのない夜(a)・閉まった障子(c)・明かりがともり障子が開いた夜(b)・手前の物の形(k)。
   uL,uR=左右のぼんぼりの光の広がり　uS=段の明かり(0〜1、下から上へ)　uO=障子の開き(0〜1)　uD=昼の明るさ */
for(const n of['dan','lit','litc','mask']){NK.pic[n].generateMipmaps=false;NK.pic[n].minFilter=T.LinearFilter}
const Mm=new T.ShaderMaterial({side:2,uniforms:{a:{value:NK.pic.dan},b:{value:NK.pic.lit},c:{value:NK.pic.litc},k:{value:NK.pic.mask},uL:{value:0},uR:{value:0},uS:{value:0},uO:{value:0},uD:{value:0},uT:{value:0},uN:{value:N},uY:{value:.25},uB:{value:1}},vertexShader:VS,fragmentShader:`uniform sampler2D a,b,c,k;uniform float uL,uR,uS,uO,uD,uT,uN,uY,uB;`+HEAD+`
 vec3 at(sampler2D s,float x,float y){return texture2D(s,vec2(x/756.,1.-y/1344.)).rgb;}
 float ring(vec2 p,vec2 q,float r){return 1.-smoothstep(r-.10,r,distance(p,q)/1344.);}
 float pp(float v,float n){v=mod(v,2.*n);return v<n?v:2.*n-v;}
 void main(){vec4 f=fold(uN,uY);float x=f.x*756.,y=(1.-f.y)*1344.;vec3 m=texture2D(k,f.xy).rgb;
  /* 横長の画面で絵の外が見えるとき：ひな段と月をくり返さず、障子と畳だけを続ける */
  float X=f.w*756.,ot=step(.001,f.z),dx=f.z*756.;if(ot>.5){m=vec3(0.);if(y>318.&&y<806.)x=115.+mod(X-19.,48.);else if(y>=806.&&y<905.)x=pp(dx,44.);else if(y>=905.&&y<1072.){y+=205.;x=150.+pp(dx,300.);}else if(y>=1072.)x=dx<150.?dx:150.+pp(dx-150.,300.);}
  bool sj=ot>.5&&y>318.&&y<806.;vec3 A=at(a,x,y),B=at(b,x,y);if(sj){B=at(c,x,y);A=B/vec3(.988,.744,.664);}
  A=mix(A*vec3(.92,.96,1.08),min(A*vec3(1.74,1.60,1.42)+vec3(.02,.012,.0),vec3(1.25,1.2,1.1)),uD);
  float in_=(1.-ot)*step(318.,y)*step(y,806.)*step(78.,x)*step(x,680.),h=uO*300.,d=abs(x-378.);vec3 C=at(c,x,y);
  if(in_>.5&&uO>.001){if(d<h){C=B+vec3(.5,.36,.2)*exp(-(h-d)/26.)*(1.-uO)*1.2;}else{C=at(c,x<378.?x+h:x-h,y);C*=1.-.55*exp(-(d-h)/7.);}}
  C=mix(C,B,m.r);
  float w=0.;vec2 p=vec2(X,y);if(uL>0.)w=max(w,ring(p,vec2(73.,641.),uL));if(uR>0.)w=max(w,ring(p,vec2(683.,641.),uR));
  float top=mix(1006.,410.,uS);w=max(w,m.g*smoothstep(top-10.,top+16.,y)*step(.001,uS));
  vec3 o=mix(A,C,w);float e=m.g*exp(-abs(y-top)/16.)*step(.001,uS)*step(uS,.999);o+=vec3(1.,.62,.25)*e*.7;
  o*=1.+.03*sin(uT*3.1+x*.02)*w;gl_FragColor=vec4(o*uB*(1.-.45*smoothstep(0.,1.1,f.z)),1.);}`});
F.sets={kura:back('kura',8.6,.745,{v:.6,ext:.3}),dan:put0(quad(Mm,13,.25),.780),en:back('en',8.6,.745,{v:.6,ext:.3})};F.M=Mm.uniforms;
F.at=(n,u,v)=>{const s=F.sets[n];return V((u-.5)*s.W,s.y0+s.H*(1-v),s.z+.03)};
/* ひな段の上の位置（絵の縦横の目盛り）。step=0が畳、7が一番上 */
const ROW=[1002,880,787,702,628,555,487,421];F.pt=(px,py)=>F.at('dan',px/756,py/1344);
/* 段の上に座らせる：カメラが動いても、絵の段からずれないよう毎回そろえる */
const seats=new Map();F.seat=(o,step,px,z=-.62,s=1)=>{seats.set(o,{p:F.pt(px,ROW[step]+5),z,s});o.root?o.root.scale.setScalar(s):o.scale.setScalar(s)};F.unseat=o=>seats.delete(o);
F.seatPos=(step,px,z=-.62)=>{const p=F.pt(px,ROW[step]+5),c=NK.camera.position,t=(z-c.z)/(p.z-c.z);return V(c.x+(p.x-c.x)*t,c.y+(p.y-c.y)*t,z)};
F.post=()=>{if(F.cur!=='dan')return;const c=NK.camera.position;for(const[o,q]of seats){const t=(q.z-c.z)/(q.p.z-c.z),x=c.x+(q.p.x-c.x)*t,y=c.y+(q.p.y-c.y)*t;if(o.root){o.root.position.set(x,y,q.z);o.gy=y}else o.position.set(x,y+(o.hh||0)*q.s+(o.dy||0),q.z)}};
/* ── 光 ── */
const hemi=new T.HemisphereLight('#fff','#888',1),key=new T.DirectionalLight('#fff',1),p1=new T.PointLight('#fff',0,9,1.6);scene.add(hemi,key,p1);
const LT={kura:['#e8dcc6','#6a5238',.66,'#ffe8c4',.78,[-3,8,5],'#ffdca0',.7,[-.6,3.4,.6],'#cfe0ff',1.5,[-.2,3.6,.4]],day:['#fff4e4','#8a5a4a',.84,'#fff2dc',.96,[2,8,8],'#ffd9b0',.4,[-3,4,3],'#e8f0ff',.9,[0,6,-.9]],dan:['#9fb0dc','#4a3a4a',.50,'#b4c4ee',.46,[2,8,8],'#90a8e8',.6,[-3.4,3.6,.6],'#90a8e8',.6,[3.4,3.6,.6]],lit:['#ffdcbc','#8a4a3a',.64,'#ffd6a4',.70,[1,8,8],'#ffb452',1.7,[-3.0,3.0,.8],'#ffb45a',1.5,[3.0,3.0,.8]],en:['#fff0e4','#8a6a50',.74,'#ffe8c6',.96,[-3,7,7],'#ffd9a0',.7,[1.5,3.4,.4],'#ffd0d8',1.1,[0,4,-.9]]};
const num=(a,b,k)=>a+(b-a)*k,cA=new T.Color(),cB=new T.Color();
/* a から b へ k だけ変えた光を当てる（目・鼻と毛で同じ光になる） */
F.light=(a,b=a,k=0)=>{const l=LT[a],m=LT[b],U=NK.furU,co=i=>cA.set(l[i]).lerp(cB.set(m[i]),k).clone(),v=i=>num(l[i],m[i],k),p=i=>l[i].map((x,j)=>num(x,m[i][j],k)),cp=(u,c,i)=>u.value.copy(c).multiplyScalar(i);const h=co(0),g=co(1),kc=co(3),q=co(6),r=co(9);hemi.color.copy(h);hemi.groundColor.copy(g);hemi.intensity=v(2);key.color.copy(kc);key.intensity=v(4);key.position.set(...p(5));p1.color.copy(q);p1.intensity=v(7);p1.position.set(...p(8));cp(U.uHs,h,v(2));cp(U.uHg,g,v(2));cp(U.uDc,kc,v(4));U.uDd.value.set(...p(5)).normalize();cp(U.uC1,q,v(7));U.uP1.value.set(...p(8));cp(U.uC2,r,v(10));U.uP2.value.set(...p(11));U.uFn.value=400;U.uFf.value=900};
F.glowAt=(p,c,i)=>{p1.position.copy(p);p1.color.set(c);p1.intensity=i;NK.furU.uP1.value.copy(p);NK.furU.uC1.value.set(c).multiplyScalar(i)};

/* ── 足もとの影 ── */
F.sh={};for(const k in NK.cats){const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.5}));s.renderOrder=-2;scene.add(s);F.sh[k]=s}
F.shOn=true;F.shC='#1a0e06';



/* ── 小物 ── */
const mesh=(n,h)=>{const m=new T.Mesh(new T.PlaneGeometry(h*NK.px[n].naturalWidth/NK.px[n].naturalHeight,h),pic(n,{alpha:true}));m.visible=false;m.hh=h/2;return m};
F.P={};for(const[n,h]of[['hime',1.05],['dono',1.207],['mochi',.56],['arare',.44]]){F.P[n]=mesh(n,h);scene.add(F.P[n])}
/* 七段飾り：[絵, 高さ, 段(下から), 横の位置]。上から、内裏びな、三人官女（間にひなあられ）、五人ばやし（左から太鼓・大鼓・小鼓・笛・謡）、
   随身（向かって右が左大臣、左が右大臣。間にひし餅）、仕丁、嫁入り道具（たんす・鏡台）、お輿入れ道具（駕籠・牛車） */
F.D=[['kan1',.74,6,262],['kan2',.62,6,378],['kan3',.74,6,494],['arare',.27,6,320],['arare',.27,6,436],['hay1',.64,5,208],['hay2',.68,5,295],['hay3',.65,5,378],['hay4',.68,5,461],['hay5',.64,5,548],['zui2',.80,4,212],['mochi',.48,4,330],['mochi',.48,4,426],['zui1',.84,4,544],['shi1',.76,3,240],['shi2',.68,3,378],['shi3',.80,3,522],['tansu',.76,2,262],['kyodai',.82,2,494],['kago',.66,1,240],['gissha',.78,1,516]].map(([n,h,st,px])=>{const m=mesh(n,h);m.renderOrder=0;scene.add(m);return{m,st,px,b:n==='kyodai'?1.12:st<3?1.5:st===5||n==='zui1'?1.3:1.04}});
const DZ=[0,-.66,-.72,-.80,-.86,-.92,-.97];
/* その段の人形たちを出す。play=true のときは、光の中からふわっと現れる */
F.row=(st,play)=>F.D.filter(d=>d.st===st).forEach((d,i)=>{const m=d.m,u=m.material.uniforms;m.visible=true;u.uT.value.set(1.05,.98,.9);F.seat(m,st,d.px,DZ[st]);if(!play){u.uA.value=1;u.uB.value=d.b;m.dy=0;return}u.uA.value=0;m.dy=.28;NK.wait(.04+i*.05).then(()=>{NK.tween(.42,(a,q)=>{u.uA.value=Math.min(1,q*2.2);m.dy=.28*(1-a);u.uB.value=d.b+1.5*(1-q)*(1-q)},'back');F.spark(m.position.x,m.position.y,m.position.z+.05,5,{sp:.8,g:1,up:.5,w:.2,h:.2})})});
/* 一部分だけを切り出した板 */
const part=(n,h,v0,v1)=>{const i=NK.px[n],w=h*i.naturalWidth/i.naturalHeight,g=new T.PlaneGeometry(w,h*(v1-v0)),u=g.attributes.uv;for(let k=0;k<4;k++)u.setY(k,v0+(v1-v0)*u.getY(k));return new T.Mesh(g,pic(n,{alpha:true}))};
/* 古い木箱：本体・ふた・中・ほこり。原点は床 */
{const b=F.box=new T.Group(),h=1.0,L=.597,w=h*560/379;b.w=w;const body=b.body=part('box',h,0,L);body.position.y=h*L/2;const lid=b.lid=part('box',h,L,1);b.lid0=h*(L+1)/2;lid.position.set(0,b.lid0,.012);
 const[c,x]=NK.cv(512,96);x.fillStyle='#5a3a22';x.beginPath();x.moveTo(3,96);x.lineTo(28,3);x.lineTo(484,3);x.lineTo(509,96);x.fill();const g=x.createLinearGradient(0,8,0,96);g.addColorStop(0,'#2a180d');g.addColorStop(1,'#0c0604');x.fillStyle=g;x.beginPath();x.moveTo(18,96);x.lineTo(38,10);x.lineTo(474,10);x.lineTo(494,96);x.fill();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const inn=b.inn=new T.Mesh(new T.PlaneGeometry(w,.19),new T.MeshBasicMaterial({map:t,transparent:true}));inn.position.set(0,h*L+.088,-.16);
 const im=NK.px.box,W=im.naturalWidth,Hh=im.naturalHeight,[d,y]=NK.cv(W,Hh);y.drawImage(im,0,0);y.globalCompositeOperation='source-in';const q=y.createLinearGradient(0,0,0,Hh);q.addColorStop(0,'rgba(206,196,178,.96)');q.addColorStop(.22,'rgba(196,186,168,.90)');q.addColorStop(.5,'rgba(180,170,152,.66)');q.addColorStop(1,'rgba(170,160,142,.55)');y.fillStyle=q;y.fillRect(0,0,W,Hh);y.globalCompositeOperation='source-atop';for(let i=0;i<1500;i++){y.globalAlpha=rnd(.05,.4);y.fillStyle=rnd()<.6?'#ece4d4':'#8a7f6c';const r=rnd(.6,3.4);y.beginPath();y.arc(rnd(W),rnd(Hh),r,0,7);y.fill()}y.globalAlpha=.75;y.strokeStyle='#f6f2ea';y.lineWidth=1.3;for(let k=0;k<7;k++){const a=.05+k*.24;y.beginPath();y.moveTo(0,Hh*.02);y.lineTo(Co(a)*170,Hh*.02+S(a)*170);y.stroke()}for(let r=34;r<165;r+=25){y.beginPath();for(let k=0;k<7;k++){const a=.05+k*.24,X=Co(a)*r,Y=Hh*.02+S(a)*r;if(!k)y.moveTo(X,Y);else y.quadraticCurveTo(Co(a-.12)*r*.88,Hh*.02+S(a-.12)*r*.88,X,Y)}y.stroke()}
 const dt=new T.CanvasTexture(d);dt.encoding=T.sRGBEncoding;const du=b.dust=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:dt,transparent:true,depthWrite:false,color:'#c8c0b0'}));du.position.set(0,h/2,.02);const sh=new T.Mesh(new T.PlaneGeometry(w*1.35,.34),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,depthWrite:false,opacity:.62}));sh.position.set(0,.03,-.10);sh.renderOrder=-2;b.add(sh,inn,body,lid,du);b.visible=false;scene.add(b)}
/* 箱のふたの裏：受け取る人の名前が、筆で書いてある */
{const[c,x]=NK.cv(900,390),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;const m=F.lid=new T.Mesh(new T.PlaneGeometry(1.62,.702),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,side:2}));m.visible=false;m.renderOrder=3;scene.add(m);const im=NK.px.box;
 F.setName=n=>{x.clearRect(0,0,900,390);x.save();x.beginPath();x.rect(4,4,892,382);x.clip();x.drawImage(im,62,195,436,135,0,0,900,390);x.fillStyle='rgba(255,226,176,.46)';x.fillRect(0,0,900,390);x.restore();x.lineWidth=20;x.strokeStyle='rgba(52,28,14,.85)';x.strokeRect(12,12,876,366);x.lineWidth=2;x.strokeStyle='rgba(255,220,170,.35)';x.strokeRect(24,24,852,342);
  let s=150;const F1=()=>x.font=`600 ${s}px "NK Klee","Hiragino Mincho ProN",serif`;F1();while(s>40&&x.measureText(n).width>770){s-=4;F1()}x.textAlign='center';x.textBaseline='middle';x.fillStyle=x.strokeStyle='#22120a';x.lineWidth=s*.03;x.fillText(n,450,158);x.strokeText(n,450,158);x.font='600 56px "NK Klee","Hiragino Mincho ProN",serif';x.lineWidth=1.4;x.fillText('の、しあわせを ねがって',450,300);x.strokeText('の、しあわせを ねがって',450,300);t.needsUpdate=true}}
/* 金の屏風：六つに折れる。fold=1で閉じ、0で開く */
{const h=1.75,W=h*760/406,U0=[0,.18,.336,.50,.67,.823,1],n=6,p=new Float32Array(n*12),u=new Float32Array(n*8),ix=[];for(let i=0;i<n;i++){u.set([U0[i],0,U0[i+1],0,U0[i+1],1,U0[i],1],i*8);ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setIndex(ix);const m=F.byobu=new T.Mesh(g,pic('byobu',{alpha:true}));m.frustumCulled=false;m.visible=false;scene.add(m);m.fold=k=>{const a=k*1.44;let x=-W*Co(a)/2;for(let i=0;i<n;i++){const w=(U0[i+1]-U0[i])*W,x2=x+w*Co(a),z=w*S(a),z0=i%2?z:0,z1=i%2?0:z;p.set([x,0,z0,x2,0,z1,x2,h,z1,x,h,z0],i*12);x=x2}g.attributes.position.needsUpdate=true};m.fold(1)}
F.beam=NK.glow('#ffd98a',4,0);scene.add(F.beam);
/* ぼんぼりの明かり・月の光 */
F.bon=[73,683].map(x=>{const g=NK.glow('#ffb860',2.3,0),p=F.pt(x,641);g.position.set(p.x,p.y,p.z+.05);scene.add(g);return g});{const g=F.moon=NK.glow('#ffd6e0',3.4,0),p=F.pt(378,356);g.position.set(p.x,p.y,p.z+.02);scene.add(g)}
/* ひなあられの粒 */
F.balls=[];{const g=new T.IcosahedronGeometry(.055,2);const q=g.attributes.position;for(let i=0;i<q.count;i++){const a=q.getX(i),b=q.getY(i),c=q.getZ(i),k=1+.12*S(a*90)*S(b*80+c*70);q.setXYZ(i,a*k,b*k,c*k)}g.computeVertexNormals();for(let i=0;i<34;i++){const m=new T.Mesh(g,new T.MeshStandardMaterial({color:['#ff9fb4','#fff4e8','#ffe48a','#ffd0b0'][i%4],roughness:.8}));m.visible=false;scene.add(m);F.balls.push({m,l:0})}}let bi=0;
F.ball=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){const b=F.balls[bi++%34];b.m.visible=true;b.m.position.set(x+rnd(-1,1)*(o.w||.1),y,z);b.v=[rnd(-1,1)*(o.v||1.6),rnd(.5,1)*(o.up||2.6),rnd(.1,1)*(o.vz||.8)];b.l=rnd(4,6)}};
/* 桃の花びら：一枚ずつ、くるくる回りながら舞う */
const PET=NK.calm?70:170;{const[c,x]=NK.cv(64,64),g=x.createLinearGradient(0,8,0,60);g.addColorStop(0,'#ffd3e2');g.addColorStop(.55,'#ff93b6');g.addColorStop(1,'#e8487c');x.fillStyle=g;x.beginPath();x.moveTo(32,60);x.bezierCurveTo(2,44,4,12,26,6);x.quadraticCurveTo(32,10,32,13);x.quadraticCurveTo(32,10,38,6);x.bezierCurveTo(60,12,62,44,32,60);x.fill();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const geo=new T.PlaneGeometry(.15,.15,2,1),q=geo.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.abs(q.getX(i))*.35);F.pets=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:t,alphaTest:.35,side:2,color:'#fff'}),PET);F.pets.frustumCulled=false;scene.add(F.pets)}
const PB=[];for(let i=0;i<PET;i++)PB.push({l:0});let pbi=0;F.fall=0;const m4=new T.Matrix4(),qq=new T.Quaternion(),eu=new T.Euler(),v1=V(0,0,0),v2=V(0,0,0);
const petal=(x,y,z,v,l)=>{Object.assign(PB[pbi++%PET],{x,y,z,v,l,m:l,r:[rnd(6),rnd(6),rnd(6)],w:[rnd(-4,4),rnd(-3,3),rnd(-4,4)],s:rnd(.7,1.35),ph:rnd(6)})};
/* 金箔：光を受けて、きらきら返る */
const GN=NK.calm?40:120,GB=[];{const g=new T.PlaneGeometry(.085,.085);F.gold=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#ffd36a',metalness:1,roughness:.22,envMap:NK.env,envMapIntensity:2.6,emissive:'#a8691a',emissiveIntensity:.55,side:2}),GN);F.gold.frustumCulled=false;scene.add(F.gold);for(let i=0;i<GN;i++)GB.push({l:0})}let gbi=0;F.goldFall=0;
const leaf=(x,y,z,v,l)=>{Object.assign(GB[gbi++%GN],{x,y,z,v,l,m:l,r:[rnd(6),rnd(6),rnd(6)],w:[rnd(-7,7),rnd(-5,5),rnd(-6,6)],s:rnd(.6,1.5),ph:rnd(6)})};
/* 段の左右から、金箔が吹き上がる */
F.goldUp=(n,x=2.4,y=.3,z=-.2,up=6.2)=>{for(let i=0;i<n;i++){const s=i%2?1:-1;leaf(s*x+rnd(-.2,.2),y,z+rnd(-.2,.3),[-s*rnd(.1,2.2),rnd(.55,1)*up,rnd(-.2,1.4)],rnd(5,8))}};
/* 後光：おだいりさまの後ろから広がる、金色の光のすじ */
{const p=F.pt(378,392),m=F.halo=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:VS,fragmentShader:`uniform float uA,uT;varying vec2 vU;void main(){vec2 p=(vU-.5)*2.;float r=length(p),a=atan(p.y,p.x);float k=pow(.5+.5*sin(a*14.+uT*.35),3.)*.65+pow(.5+.5*sin(a*9.-uT*.22+1.),4.)*.5;float f=smoothstep(.07,.24,r)*pow(max(0.,1.-r),1.7);gl_FragColor=vec4(vec3(1.,.74,.34)*(k*f*.80)*uA,1.);}`}));m.position.set(p.x,p.y,p.z+.10);m.renderOrder=-1;m.visible=false;scene.add(m)}
/* 開いた障子から、花びらが吹き込む */
F.burst=n=>{for(let i=0;i<n;i++){const p=F.pt(rnd(90,666),rnd(330,560));petal(p.x,p.y,-1.15,[p.x*rnd(.2,.8)+rnd(-.7,.7),rnd(-.6,1.0),rnd(1.6,5.2)],rnd(4.5,8))}};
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
F.BT=0.3706;F.beat=0;F._b=0;
F.set=n=>{for(const k in F.sets)F.sets[k].q.visible=k===n;const b=F.sets[n];NK.bound={y0:b.y0,h:b.H,z:b.z};F.cur=n;F.light(n);du.visible=n!=='dan';F.shOp=n==='dan'?.42:.5;F.low=v=>{NK.bound.y0=b.y0-(v?b.H*b.ex:0);NK.bound.h=b.H*(1+(v?b.ex:0))}};
F.vw=()=>2*NK.cam.d*Math.tan(NK.camera.fov*PI/360)*NK.camera.aspect;
F.dim=v=>{F.sets.kura.m.uniforms.uB.value=v;F.sets.en.m.uniforms.uB.value=v;F.M.uB.value=v};
/* 小物の明るさと色（部屋の明かりに合わせる） */
const TN=[];F.tone=(v,r=1,g=1,b=1)=>{for(const m of[...Object.values(F.P),F.box.body,F.box.lid,F.byobu]){m.material.uniforms.uB.value=v;m.material.uniforms.uT.value.set(r,g,b)}F.lid.material.color.setRGB(Math.min(1,v),Math.min(1,v),Math.min(1,v));F.pets.material.color.setScalar(Math.min(1,v+.05))};
/* すべての明かりがともり、障子が開いた状態 */
F.full=()=>{const M=F.M;M.uL.value=M.uR.value=2.5;M.uS.value=1;M.uO.value=1;M.uD.value=0;F.light('lit');F.tone(1.04,1.05,.98,.9);F.fall=5;F.goldFall=1.6;F.halo.material.uniforms.uA.value=.45};
F.update=dt=>{const t=NK.time,M=F.M;M.uT.value=t;
 for(const k in NK.cats){const c=NK.cats[k],s=F.sh[k],r=c.root;s.visible=F.shOn&&r.visible&&(c.sy??0)<900;if(!s.visible)continue;const g=c.gy||0,h=Math.max(0,r.position.y+c.tiltG.position.y-g),f=1/(1+h*1.1);s.position.set(r.position.x,g+.03,r.position.z-.12);s.scale.set((1.25*f+.1)*r.scale.x,.30*f+.05,1);s.material.opacity=F.shOp*f}
 if(du.visible){for(let i=0;i<du.n;i++){const b=DB[i];du.p[i*3]=b[0]+S(t*.23+b[3])*.5;du.p[i*3+1]=b[1]+S(t*.31+b[3]*2)*.35;du.p[i*3+2]=b[2]}du.geometry.attributes.position.needsUpdate=true}
 const dn=F.cur==='dan',fl=1+.05*S(t*6.1)+.03*S(t*11.3);F.bon.forEach((g,i)=>{const v=(i?M.uR:M.uL).value;g.visible=dn&&v>.001;g.material.opacity=Math.min(1,v*5)*.55*fl});F.moon.visible=dn&&M.uO.value>.4;F.moon.material.opacity=Math.max(0,M.uO.value-.4)*(.42-.32*F.halo.material.uniforms.uA.value);
 for(const b of F.balls)if(b.l>0){b.l-=dt;const p=b.m.position;b.v[1]-=9*dt;p.x+=b.v[0]*dt;p.y+=b.v[1]*dt;p.z+=b.v[2]*dt;b.m.rotation.x+=dt*6;if(p.y<.06){p.y=.06;b.v[1]*=-.42;b.v[0]*=.7;b.v[2]*=.7}b.m.scale.setScalar(Math.min(1,b.l*2));if(b.l<=0)b.m.visible=false}
 if(F.fall>0){F._f=(F._f||0)+dt*F.fall;while(F._f>1){F._f--;const w=F.vw()/2+.8;petal(rnd(-w,w),NK.camera.position.y+NK.cam.d*.30+rnd(.5),rnd(-1.0,2.0),[rnd(-.4,.4),-.6,rnd(-.1,.3)],rnd(7,10))}}
 if(F.goldFall>0){F._g=(F._g||0)+dt*F.goldFall;while(F._g>1){F._g--;const w=F.vw()/2+.5;leaf(rnd(-w,w),NK.camera.position.y+NK.cam.d*.30+rnd(.5),rnd(-1.0,1.8),[rnd(-.4,.4),-.5,rnd(-.1,.3)],rnd(6,9))}}
 for(const[M,B,n,vy]of[[F.pets,PB,PET,-.62],[F.gold,GB,GN,-.80]]){let on=0;for(let i=0;i<n;i++){const b=B[i];if(b.l>0){on=1;b.l-=dt;const f=Math.exp(-.9*dt);b.v[0]=b.v[0]*f+S(t*1.7+b.ph)*.55*dt;b.v[1]=mix(vy,b.v[1],b.v[1]>0&&vy<-.7?Math.exp(-1.7*dt):f);b.v[2]*=f;b.x+=(b.v[0]+S(t*1.3+b.ph)*.35)*dt;b.y+=b.v[1]*dt;b.z+=b.v[2]*dt;if(b.y<.05){b.y=.05;b.v[0]=b.v[1]=b.v[2]=0}else for(let j=0;j<3;j++)b.r[j]+=b.w[j]*dt;const s=b.s*Math.min(1,b.l*1.5,(b.m-b.l)*6);eu.set(...b.r);qq.setFromEuler(eu);m4.compose(v1.set(b.x,b.y,b.z),qq,v2.setScalar(Math.max(.0001,s)))}else m4.makeScale(0,0,0);M.setMatrixAt(i,m4)}if(on||M.visible)M.instanceMatrix.needsUpdate=true;M.visible=!!on}
 F.halo.visible=F.halo.material.uniforms.uA.value>.003&&dn;F.halo.material.uniforms.uT.value=t;
 /* 人形たちが、曲の拍に合わせて小さく弾む */
 if(F.beat>0){F._b+=dt;const h=.075*F.beat;F.D.forEach((d,i)=>{if(d.st>2&&d.m.visible)d.m.dy=h*Math.pow(Math.abs(S((F._b/F.BT+(d.st%2)*.5)*PI)),1.4)})}
 if(F.rise>0){F._h=(F._h||0)+dt*F.rise;while(F._h>1){F._h--;const w=F.vw()/2+.3;F.heart(rnd(-w,w),rnd(-.3,1.2),rnd(-1,1.2),1)}}
 for(const h of HS)if(h.l>0){h.l-=dt;const f=Math.exp(-1.4*dt);h.vx*=f;h.vy=mix(h.vy,.75,1-f);h.x+=(h.vx+S(t*1.4+h.ph)*.22)*dt;h.y+=h.vy*dt;const s=h.s,a=Math.min(1,h.l*1.2,(h.m-h.l)*4);s.visible=h.l>0;s.position.set(h.x,h.y,h.z);s.scale.setScalar(h.q*(1+.08*S(t*3+h.ph)));s.material.rotation=S(t*1.1+h.ph)*.22;s.material.opacity=.85*a}
 for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;const f=Math.exp(-2.2*dt);p.v[0]*=f;p.v[1]*=f;p.v[2]*=f;p.s.scale.setScalar(p.sz*(.5+k*1.5));p.s.material.opacity=Math.min(1,(1-k)*1.4)*.62;if(p.life<=0)p.s.visible=false}
 let any=false;for(let k=0;k<PN;k++){const p=ps[k];if(p.life<=0)continue;any=true;p.life-=dt;p.v[1]-=p.g*dt;for(let j=0;j<3;j++)pp[k*3+j]+=p.v[j]*dt;const a=Math.max(0,p.life/p.max);pc[k*3]=p.c.r*a;pc[k*3+1]=p.c.g*a;pc[k*3+2]=p.c.b*a;if(p.life<=0)pp[k*3+1]=-99}if(any||F._a){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}F._a=any;};

F.reset=()=>{F.shOn=true;seats.clear();for(const n in F.P){const m=F.P[n];scene.add(m);m.visible=false;m.rotation.set(0,0,0);m.scale.setScalar(1);m.renderOrder=0;m.dy=0;m.material.uniforms.uA.value=1}F.D.forEach(d=>{d.m.visible=false;d.m.dy=0;d.m.material.uniforms.uA.value=1});const b=F.box;b.visible=false;b.rotation.set(0,0,0);b.scale.setScalar(1);b.lid.visible=true;b.lid.position.set(0,b.lid0,.012);b.lid.rotation.set(0,0,0);b.dust.visible=false;b.dust.material.opacity=1;F.lid.visible=false;F.lid.rotation.set(0,0,0);F.lid.scale.setScalar(1);scene.add(F.lid);F.byobu.visible=false;F.byobu.fold(1);F.byobu.scale.setScalar(1);F.beam.material.opacity=0;F.balls.forEach(b=>{b.l=0;b.m.visible=false});PB.forEach(b=>b.l=0);GB.forEach(b=>b.l=0);F.goldFall=0;F.beat=0;F.halo.material.uniforms.uA.value=0;F.fall=0;HS.forEach(h=>{h.l=0;h.s.visible=false});F.rise=0;F.puffs.forEach(p=>{p.life=0;p.s.visible=false});for(const k of['uL','uR','uS','uO','uD'])F.M[k].value=0;F.dim(1);F.tone(1)};
};
