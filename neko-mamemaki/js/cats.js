/* 猫の人形：羊毛フェルト風の毛・表情・しぐさ */
'use strict';
{
const T=THREE,{clamp,mix,smooth}=NK,S=Math.sin,PI=Math.PI;
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const m3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const n3=(x,y,z)=>S(x*7+S(y*5))*S(y*8+S(z*6)*1.3)*S(z*7+S(x*6));
/* ── 毛色と模様（全場面でこの設定だけを使う） ── */
const tabby=(base,str,cream)=>({
  head:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.12;let c=m3(base,cream,.12);let s=0;
    if(y>.12)s=Math.max(s,smooth(.25,.7,Math.cos((x+j*.3)*19))*smooth(.2,.5,y)*(z>0?smooth(.62,.45,Math.abs(x)):1)*(z>0?1:.9));
    if(Math.abs(x)>.5)s=Math.max(s,smooth(.35,.75,S(y*13+Math.abs(x)*4+j*5))*smooth(.55,.75,Math.abs(x))*smooth(.75,.2,y));
    if(z<0)s=Math.max(s,smooth(.3,.8,S(y*14+j*6)));
    c=m3(c,str,s*.9);
    const mz=Math.hypot(x*1.05,(y+.33)*1.25);if(z>0)c=m3(c,cream,smooth(.46,.3,mz));
    for(const e of[-1,1]){const d=Math.hypot(x-e*.41,(y-.08)*1.05);if(z>0)c=m3(c,cream,smooth(.29,.24,d)*.55)}
    return c},
  body:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.1;let c=m3(base,str,smooth(.25,.7,S(y*15+j*8+Math.abs(x)*2))*.85);if(z>0)c=m3(c,cream,smooth(.55,.35,Math.hypot(x,(y-.1)*.6)));return c},
  limb:t=>t>.86?cream:m3(base,str,smooth(.2,.6,S(t*24))*.8),tail:t=>t>.9?str:m3(base,str,smooth(0,.5,S(t*34))*.9),ear:base,lid:m3(base,cream,.3)});
const K=hex('#a08463'),KS=hex('#33261b'),CR=hex('#efe3d0'),OR=hex('#d6935a'),OS=hex('#a9602c'),W=hex('#f4efe8'),B=hex('#26211f'),BL=hex('#1d1a1a');
const GB=hex('#4c463f'),GL=hex('#6c655b'),GK=hex('#1f1b1a'),GN=hex('#5a4736'),GM=hex('#7f6b54'),GW=hex('#d9cfc0'),GT=hex('#8d7049'),GO=hex('#ad7a38');
const COATS={
  kijitora:{name:'キジトラ',tick:.55,iris:['#d9c24a','#7d8a2a'],nose:'#b8685a',...tabby(K,KS,CR)},
  /* 写真の子：灰みの濃いキジトラ。頭のてっぺんと足先・尻尾の先が黒く、いつも少し眠そうな目 */
  kurokiji:{name:'黒キジトラ',tick:.8,iris:['#bdb04a','#6d6a28'],nose:'#b5664e',sleepy:.44,
    head:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.12;let c=m3(GB,GL,clamp(.35+n3(x*1.5,y*2,z)*.5));let s=smooth(.62,.86,y+j*.3)*.92;
      if(y>.14&&z>0)s=Math.max(s,smooth(.1,.6,Math.cos((x+j*.25)*27))*smooth(.2,.42,y)*smooth(.5,.34,Math.abs(x)));
      if(Math.abs(x)>.48)s=Math.max(s,smooth(.4,.8,S(y*15+Math.abs(x)*5+j*5))*smooth(.52,.72,Math.abs(x))*smooth(.7,.2,y)*.85);
      if(z<0)s=Math.max(s,smooth(.2,.7,S(y*15+j*6)));
      if(z>0){for(const e of[-1,1]){const u=(x*e-.2)*1.0,w=y-.02;s=Math.max(s,smooth(.055,.02,Math.abs(u+w*.35))*smooth(-.26,-.12,w)*smooth(.1,-.02,w)*.8)}c=m3(c,GN,smooth(.2,.08,Math.abs(x))*smooth(.2,0,y)*.7);const mz=Math.hypot(x*1.1,(y+.36)*1.4);c=m3(c,GM,smooth(.4,.24,mz)*.75);s*=1-smooth(.36,.24,mz)}
      c=m3(c,GK,s);if(z>0)c=m3(c,GW,smooth(.17,.08,Math.hypot(x*.8,(y+.6)*1.3))*.75);return c},
    /* お腹：黄金色がかった薄茶。下ほど濃い。斑点は入れない。しまは脇だけ */
    body:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.12;const base=m3(GB,GL,clamp(.3+n3(x,y*2,z)*.5));const st=smooth(.1,.6,S(y*19+j*9+Math.abs(x)*2))*.92;let c=m3(base,GK,st);if(z<=0)return c;
      const e=n3(x*1.7+1,y*1.5,z)*.035,m=smooth(.68,.40,Math.hypot(x,(y+.30)*.66)+e)*smooth(0,.25,z);
      let b=m3(m3(GT,GO,smooth(.15,-.55,y)),GW,.18*smooth(-.5,.3,y));
      const bars=smooth(.35,.8,S(y*19+j*9+Math.abs(x)*2))*smooth(.30,.44,Math.abs(x))*.6;
      b=m3(b,GK,bars);return m3(c,b,m)},
    limb:t=>t>.74?GK:m3(GB,GK,smooth(.1,.6,S(t*30))*.9),tail:t=>t>.66?GK:m3(GL,GK,smooth(-.1,.5,S(t*36))*.92),ear:hex('#4c4744'),lid:hex('#3e3833')},
  chatora:{name:'茶トラ',tick:.3,iris:['#e8a93a','#a5661a'],nose:'#d98873',...tabby(OR,OS,hex('#fbe6c6'))},
  kuro:{name:'黒猫',iris:['#f2cf4a','#b88a12'],nose:'#3a2c30',head:(x,y,z)=>m3(BL,hex('#3b343c'),clamp(.25+n3(x,y,z)*.5)),body:(x,y,z)=>m3(BL,hex('#38323a'),.3),limb:()=>BL,tail:()=>BL,ear:BL,lid:hex('#1e1a1b')},
  shiro:{name:'白猫',iris:['#8ccbea','#3a79b0'],nose:'#eba09a',head:()=>W,body:()=>W,limb:()=>W,tail:()=>W,ear:W,lid:hex('#efe3d6')},
  mike:{name:'三毛',iris:['#b9c65a','#6d7d2a'],nose:'#e3978c',head:(x,y,z)=>{let c=W;const q=n3(x*1.3,y*1.4,z)*.16;const a=Math.hypot(x-.62,y-.62,(z-.25)*.7)+q,b=Math.hypot(x+.62,y-.6,(z-.1)*.6)+q;c=m3(c,B,smooth(.72,.66,a));c=m3(c,OR,smooth(.78,.72,b));if(z<-.2){c=m3(c,OR,smooth(.0,.1,n3(x*.9+1,y*.9,z)+.05));}return c},
    body:(x,y,z)=>{const n=n3(x*.8+2,y*.7,z*.8+1);return n>.16?OR:n<-.2?B:W},limb:t=>t<.35?OR:W,tail:t=>t%.4<.2?B:OR,ear:null,ears:[B,OR],lid:hex('#efe3d6')},
  hachi:{name:'ハチワレ',iris:['#a6cf62','#4f8a34'],nose:'#e08f88',head:(x,y,z)=>{const v=smooth(.03,-.03,Math.abs(x)-(.07+Math.max(0,.52-y)*.62));return z>-.05||y<-.5?m3(BL,W,v*smooth(-.1,.1,z+(y<-.5?.6:0))):BL},
    body:(x,y,z)=>m3(BL,W,smooth(.5,.4,Math.hypot(x,(y-.1)*.55))*(z>0?1:0)),limb:t=>t>.68?W:BL,tail:t=>t>.86?W:BL,ear:BL,lid:hex('#1c1819')}
};
NK.COATS=COATS;
/* ── 毛（薄い層を重ねる） ── */
let shells=15;const MAXS=15;
let baseN=15,curN=15;NK.setShells=n=>{baseN=n;applyN(n)};
/* 画面で小さく見えるときは、毛の層を減らす */
NK.furLOD=ppu=>{const k=ppu>250?1:ppu>150?.8:.6,n=Math.max(5,Math.round(baseN*k));if(n!==curN)applyN(n)};
const applyN=n=>{curN=n;shells=n;NK.furGeos.forEach(g=>{g.instanceCount=n;const a=g.attributes.aS;for(let k=0;k<MAXS;k++)a.setX(k,Math.max(0,1-k/(n-1)));a.needsUpdate=true})};NK.furGeos=[];
/* 毛の専用の描き方。光の計算は頂点で一度だけ行い、重なった層は外側から描いて無駄を省く
   flow: 0=体(下へ寝る) 1=顔(鼻から後ろへ) 2=尻尾・耳(立てぎみ)  uTick: 一本の毛の中の濃淡 */
const V3=()=>({value:new T.Vector3()}),CO=()=>({value:new T.Color()});
const FU=NK.furU={uHs:CO(),uHg:CO(),uDc:CO(),uDd:V3(),uP1:V3(),uC1:CO(),uP2:V3(),uC2:CO(),uFc:CO(),uFn:{value:22},uFf:{value:60}};
const furMat=(o,len=.05,dens=30,flow=0,lean=1)=>{const u={...FU,uMap:{value:null},uCol:{value:new T.Color('#fff')},uLen:{value:len},uD:{value:dens},uLean:{value:lean},uTick:{value:0}};
  const m=new T.ShaderMaterial({uniforms:u,defines:{FLOW:flow,...(o.vertexColors?{VC:1}:{}),...('map'in o?{MAPPED:1}:{})},vertexShader:`
  attribute float aS;attribute vec3 aR;
  #ifdef VC
  attribute vec3 color;
  #endif
  uniform float uLen,uLean,uD,uTick,uFn,uFf;uniform vec3 uHs,uHg,uDc,uDd,uP1,uC1,uP2,uC2,uCol;
  varying vec3 vQ,vLit,vRim;varying vec2 vU;varying float vS,vCl,vFog;
  float att(float d,float c){return pow(clamp(1.-d/c,0.,1.),1.6);}
  void main(){vU=uv;vS=aS;vQ=aR*uD+50.;vQ+=sin(vQ.yzx*.31)*.7;
   vCl=.5+.3*sin(aR.x*47.+3.*sin(aR.y*39.))+.2*sin(aR.y*53.+2.5*sin(aR.z*44.+aR.x*31.));
   vec3 p=position,n=normalize(normal);float L=uLen;vec3 fl=vec3(0.,-1.,0.);
  #if FLOW==1
   vec3 np=position-vec3(0.,-.09,.60);float nd=length(np);fl=np/max(nd,.001)+vec3(0.,-.25,0.);L*=mix(.16,1.,smoothstep(.10,.62,nd));
   float ed=length(vec3(abs(position.x)-.205,(position.y-.045)*1.1,position.z-.40));L*=mix(.10,1.,smoothstep(.10,.24,ed));
   L*=1.+.75*smoothstep(.1,-.35,position.y)*smoothstep(.12,.45,abs(position.x));
  #elif FLOW==2
   fl=vec3(0.);
  #endif
   fl-=n*dot(fl,n);p+=n*aS*L*(1.-.45*uLean*aS)+fl*pow(aS,1.35)*L*uLean;p.y-=aS*aS*L*.18;
   vec4 w=modelMatrix*vec4(p,1.);vec3 N=normalize(mat3(modelMatrix)*n);vec4 mv=viewMatrix*w;
   vec3 lit=mix(uHg,uHs,.5*N.y+.5)+uDc*clamp(dot(N,uDd)*.86+.14,0.,1.);
   vec3 a=uP1-w.xyz;float d=length(a);lit+=uC1*att(d,9.)*max(0.,dot(N,a/d));a=uP2-w.xyz;d=length(a);lit+=uC2*att(d,11.)*max(0.,dot(N,a/d));
   float band=smoothstep(.35,.6,aS)*(1.-smoothstep(.74,.95,aS));
   float sh=mix(.34,1.12,smoothstep(0.,.75,aS));sh*=mix(1.,.62+band*.95,uTick);
   vLit=lit*sh*uCol;
  #ifdef VC
   vLit*=color;
  #endif
   vec3 V=normalize(cameraPosition-w.xyz);float rim=pow(1.-abs(dot(N,V)),3.)*.5*aS;vRim=vec3(1.,.93,.84)*rim;
   vFog=smoothstep(uFn,uFf,-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`
  uniform sampler2D uMap;uniform vec3 uFc;varying vec3 vQ,vLit,vRim;varying vec2 vU;varying float vS,vCl,vFog;
  void main(){vec3 c=floor(vQ),f=vQ-c-.5;vec3 h=fract(c*.1031);h+=dot(h,h.zyx+31.32);float r=fract((h.x+h.y)*h.z);
   if(vS>.01&&(mix(.45,1.,r)*(.72+.36*vCl)<vS||dot(f,f)>mix(.9,.09,vS)))discard;
  #ifdef MAPPED
   vec3 d=texture2D(uMap,vU).rgb;
  #else
   vec3 d=vec3(1.);
  #endif
   float k=(.80+.40*fract(r*57.3))*(.86+.24*vCl);vec3 o=d*k*(vLit+vRim*.75*(vLit+.2))+.012*vRim;
   gl_FragColor=vec4(mix(o,uFc,vFog),1.);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
  }`});m.color=u.uCol.value;m.userData.tick=u.uTick;Object.defineProperty(m,'map',{get:()=>u.uMap.value,set:v=>{u.uMap.value=v}});return m};
const furGeo=g=>{const i=new T.InstancedBufferGeometry();i.index=g.index;for(const k in g.attributes)i.setAttribute(k,g.attributes[k]);i.setAttribute('aR',new T.BufferAttribute(g.attributes.position.array.slice(),3));const a=new Float32Array(MAXS);for(let k=0;k<MAXS;k++)a[k]=Math.max(0,1-k/(shells-1));i.setAttribute('aS',new T.InstancedBufferAttribute(a,1));i.instanceCount=shells;NK.furGeos.push(i);return i};
const once=f=>{let v;return()=>v||(v=f())};
const g2=(a,b,sa,sb)=>Math.exp(-(a*a)/(sa*sa)-(b*b)/(sb*sb));
const gHead=once(()=>{const W=46,H=36,g=new T.SphereGeometry(.5,W,H).rotateY(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/.5,y=p.getY(i)/.5,z=p.getZ(i)/.5,f=z>0?smooth(0,.5,z):0;
  let r=1;r+=f*(.17*g2(x,y+.30,.34,.24)+.075*(g2(x-.15,y+.36,.14,.13)+g2(x+.15,y+.36,.14,.13))+.09*g2(x,y+.12,.15,.3)+.05*g2(x,y+.60,.17,.12)); /* 鼻筋・ひげ袋・あご */
  r-=f*(.055*(g2(x-.40,y-.06,.17,.15)+g2(x+.40,y-.06,.17,.15))+.05*g2(x,y-.52,.4,.25)); /* 目のくぼみ・ひたい */
  const ch=1+.10*smooth(.25,-.25,y)*smooth(-.85,-.1,y)*Math.abs(x);
  p.setXYZ(i,x*r*.5*.965*ch*(1-.10*smooth(-.2,-.75,y)),y*r*.5*.93,z*r*.5*(z>0?.98:1.02))}g.computeVertexNormals();fixSeam(g,W,H);return furGeo(g)});
const fixSeam=(g,w,h)=>{const n=g.attributes.normal;for(let y=0;y<=h;y++){const a=y*(w+1),b=a+w;const v=new T.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}};
const bodyShape=(x,y,z,o=0)=>{const w=(y<0?1+.17*Math.sin(-y*PI*.9):1-.24*y*y);const f=z>0?.07*Math.exp(-Math.pow((y-.42)/.34,2))*(1-Math.min(1,Math.abs(x)*1.1)):0;return[x*(.305+o)*w,y*(.48+o),z*(.285+o)*w+f]};
const gBody=(o=0,p0=0,pl=PI*2,t0=0,tl=PI,seg=26)=>{const g=new T.SphereGeometry(1,seg,20,p0,pl,t0,tl);if(pl>=PI*2)g.rotateY(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...bodyShape(p.getX(i),p.getY(i),p.getZ(i),o));g.computeVertexNormals();if(pl>=PI*2)fixSeam(g,seg,20);return g};
const fBody=once(()=>furGeo(gBody()));
const limb=(r0,r1,len,rings,seg,colf,end=.09)=>{const pts=[];const pos=[],col=[],idx=[],nor=[];for(let i=0;i<=rings;i++){const t=i/rings;let r=mix(r0,r1,t)*(1-.2*Math.sin(clamp(t/.8)*PI))*(t>.78?1+.16*Math.sin((t-.78)/.22*PI):1);const cap=(1-t)*len;if(cap<end)r*=Math.sqrt(Math.max(0,1-Math.pow(1-cap/end,2)));const tp=Math.min(.12,len*.3);if(t*len<tp)r*=Math.sqrt(Math.max(0,1-Math.pow(1-t*len/tp,2)));for(let k=0;k<=seg;k++){const a=k/seg*PI*2;pos.push(Math.cos(a)*r,-t*len,S(a)*r);nor.push(Math.cos(a),0,S(a));const c=colf(t);const cc=new T.Color(c[0]/255,c[1]/255,c[2]/255).convertSRGBToLinear();col.push(cc.r,cc.g,cc.b)}}
  for(let i=0;i<rings;i++)for(let k=0;k<seg;k++){const a=i*(seg+1)+k,b=a+seg+1;idx.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);return g};
const gEar=once(()=>{const g=new T.SphereGeometry(1,16,14),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const t=(y+1)/2,w=(1-t)*.98+.05;const c=Math.sqrt(1-y*y)||1e-3;p.setXYZ(i,x/c*w*.19*Math.min(1,c*2.4),t*.43,z/c*w*.06*Math.min(1,c*2.4)-Math.abs(x/c)*w*.05)}g.computeVertexNormals();return g});
const tuft=once(()=>new T.ConeGeometry(.006,.2,4).translate(0,.1,0));
const corM=once(()=>new T.MeshStandardMaterial({color:'#000',transparent:true,opacity:.16,roughness:.02,metalness:0,envMap:NK.env,envMapIntensity:3.2,blending:T.AdditiveBlending,depthWrite:false}));
const fEar=once(()=>furGeo(gEar()));
const thighGeo=colf=>{const g=new T.SphereGeometry(1,14,12),p=g.attributes.position,col=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const c=colf(clamp((.5-y*.5)*.62)),k=new T.Color(c[0]/255,c[1]/255,c[2]/255).convertSRGBToLinear();col.push(k.r,k.g,k.b);p.setXYZ(i,x*.135,y*.235,z*(.20-.03*y))}g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return g};
const std=(o)=>new T.MeshStandardMaterial({roughness:.85,envMapIntensity:.4,...o});
const brass=once(()=>std({color:'#d8a24a',metalness:1,roughness:.28,envMap:NK.env}));
const cloth=(a,b,rx=3,ry=3)=>std({map:NK.tex(NK.draw.weave(a,b),rx,ry),side:2,roughness:.95});
const yarn=(a,b,rx=10,ry=2)=>std({map:NK.tex(NK.draw.knit(a,b),rx,ry),roughness:1});
const M=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.receiveShadow=true;p.add(o);return o};

const eyeTex=(a,b)=>NK.texDir((x,y,z)=>{const d=Math.hypot(x,y);const A=hex(a),Bk=hex(b);let c=m3(A,Bk,smooth(.35,.85,d));const f=.5+.5*S(Math.atan2(y,x)*26);c=m3(c,Bk,f*.18);if(y<-.1)c=m3(c,[255,250,200],smooth(.1,.6,-y)*.35);return z<0||d>.93?[40,28,20]:c},128,64);
/* 目線・姿勢のつまみ。どれも滑らかに追いつく */
const REST={hy:0,hp:0,hr:0,alx:0,alz:.12,arx:0,arz:.12,lx:0,lz:0,hop:0,sq:1,lid:0,tilt:0,mouth:0,pup:.36,el:0,er:0,elf:0,tc:.9,ts:.25,ex:0,ey:0,tw:0,smile:0};

NK.Cat=class{
  constructor(coat,role){this.role=role;this.P={...REST};this.C={...REST};this.rate=14;this.act='';this.acc=Math.random()*.08;this.t=Math.random()*9;this.blink=1+Math.random()*3;this.bl=0;this.tw=2;this.look=null;this.speed=0;this.taps=0;
    const r=this.root=new T.Group(),tl=this.tiltG=new T.Group(),sq=this.sqG=new T.Group();r.add(tl);tl.add(sq);
    this.tailPivot=new T.Vector3(0,.3,-.26);
    /* 毛 */
    this.furHead=furMat({map:null},.078,105,1,1.0);this.furBody=furMat({map:null},.062,96,0,1.0);
    const body=this.body=M(fBody(),this.furBody,sq,0,.6,0);
    const neck=this.neck=new T.Group();neck.position.set(0,.93,.03);sq.add(neck);
    const head=this.head=new T.Group();head.position.set(0,.335,.02);head.scale.setScalar(.9);neck.add(head);
    M(gHead(),this.furHead,head);
    /* 影だけを落とす簡単な形 */
    const pm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});for(const[p,rr,y,s]of[[head,.52,0,.95],[sq,.42,.55,1.1]]){const o=new T.Mesh(new T.SphereGeometry(rr,10,8),pm);o.position.y=y;o.scale.y=s;o.castShadow=true;p.add(o)}
    this.furEar=[furMat({color:'#fff'},.026,115,2),furMat({color:'#fff'},.026,115,2)];this.inner=std({color:'#e6a79a',roughness:.75});this.tuftM=std({color:'#f3e8da',roughness:1});const rs=k=>{const v=Math.sin(k*91.7+3)*43758.5;return v-Math.floor(v)};
    this.ears=[-1,1].map((s,i)=>{const g=new T.Group();g.position.set(s*.285,.285,-.03);g.rotation.z=-s*.30;g.rotation.y=s*.28;head.add(g);const e=new T.Group();g.add(e);M(fEar(),this.furEar[i],e);const n=M(gEar(),this.inner,e,0,.02,.034);n.scale.set(.74,.82,.5);for(let k=0;k<11;k++){const h=M(tuft(),this.tuftM,e,(k/10-.5)*.17,.02,.062,-.12-rs(k)*.25,0,-(k/10-.5)*1.5+rs(k+9)*.25);h.scale.setScalar(.75+rs(k+3)*.6)}return e});
    /* 顔 */
    this.lidMat=std({color:'#fff',roughness:1,envMapIntensity:.12});const dark=this.dark=std({color:'#2a1a18',roughness:.7});this.arcM=std({color:'#2a1a18',roughness:.8});this.linerM=std({color:'#1c1312',roughness:.45});
    this.eyes=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.198,.045,.372);g.rotation.set(-.04,s*.36,s*.2,'YXZ');g.scale.set(1.16,1.08,1.0);head.add(g);const ball=new T.Group();g.add(ball);const e=M(new T.SphereGeometry(.112,24,18).rotateY(-PI/2),new T.MeshStandardMaterial({roughness:.08,envMap:NK.env,envMapIntensity:.7}),ball);
      const pu=M(new T.SphereGeometry(.1145,20,8,0,PI*2,0,.74).rotateX(PI/2),new T.MeshBasicMaterial({color:'#070505',polygonOffset:true,polygonOffsetFactor:-14,polygonOffsetUnits:-160}),ball);
      const hl=M(new T.SphereGeometry(.0155,8,8),new T.MeshBasicMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:-20,polygonOffsetUnits:-320}),g,-.03,.042,.106);const h2=M(new T.SphereGeometry(.005,6,6),hl.material,g,.03,-.03,.111);
      const rim=M(new T.TorusGeometry(.107,.0088,8,36),this.linerM,g,0,0,.052);rim.scale.set(1.0,.93,1);const cn=M(new T.SphereGeometry(.02,10,8),this.linerM,g,-s*.1,-.045,.06);cn.scale.set(1.5,.7,.6);cn.rotation.z=s*.55;const cor=M(new T.SphereGeometry(.117,20,14),corM(),ball);cor.scale.z=1.04;
      const up=new T.Group();up.scale.set(1,1,.98);g.add(up);M(new T.SphereGeometry(.125,20,10,0,PI*2,0,PI/2),this.lidMat,up);
      const lo=new T.Group();g.add(lo);M(new T.SphereGeometry(.122,20,10,0,PI*2,0,PI/2).rotateX(PI),this.lidMat,lo);
      const arc=M(new T.TorusGeometry(.082,.0085,6,18,PI),this.arcM,g,0,-.03,.105);arc.rotation.x=-.12;
      return{g,ball,e,pu,up,lo,arc,s}});
    this.noseM=std({color:'#d98873',roughness:.38,envMap:NK.env,envMapIntensity:.5});const ng=new T.SphereGeometry(.05,18,14),np=ng.attributes.position;for(let i=0;i<np.count;i++){const y=np.getY(i)/.05;np.setX(i,np.getX(i)*(y>-.1?1.0+.12*y:1.0+.85*(y+.1)))}ng.computeVertexNormals();const nose=M(ng,this.noseM,head,0,-.082,.583);nose.scale.set(1.12,.72,.62);
    for(const s of[-1,1]){const h=M(new T.SphereGeometry(.0125,8,6),dark,head,s*.028,-.09,.607);h.scale.set(1.25,.7,.6);h.rotation.z=s*.5}
    M(new T.CylinderGeometry(.0042,.0042,.055,5),dark,head,0,-.14,.598,.12);for(const s of[-1,1])M(new T.TorusGeometry(.06,.0055,6,14,PI*.62),dark,head,s*.056,-.152,.585,-.12,s*.42,s>0?PI*1.02:PI*1.36);
    this.mouth=M(new T.SphereGeometry(.075,14,10),std({color:'#7a2a2a',roughness:.6}),head,0,-.215,.53);const tg=M(new T.SphereGeometry(.05,10,8),std({color:'#e58a84'}),this.mouth,0,-.03,.04);
    const wm=new T.MeshBasicMaterial({color:'#efe8dc'});const wk=(L,dr)=>new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0,0,0),new T.Vector3(L*.5,.035,0),new T.Vector3(L,-dr,-L*.28)),9,.0024,4);const wgs=[.5,.56,.6,.54,.46].map((l,i)=>wk(l,.03+i*.035));wm.side=2;
    this.whisk=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.105,-.165,.575);head.add(g);for(let i=0;i<5;i++){const w=M(wgs[i],wm,g,s*(i%2)*.035,.03-i*.017,-.02*(i%2));w.scale.x=s;w.rotation.z=s*(.2-i*.14);w.receiveShadow=false}return g});
    for(const s of[-1,1])for(let i=0;i<2;i++){const w=M(wgs[4],wm,head,s*(.19+i*.03),.17,.42);w.scale.set(s*.5,.6,.5);w.rotation.z=s*(1.05-i*.22);w.receiveShadow=false}
    this.cheek=[-1,1].map(s=>{const c=new T.Sprite(new T.SpriteMaterial({map:NK.softTex,color:'#ff7a6a',transparent:true,opacity:0,depthWrite:false}));c.position.set(s*.33,-.1,.5);c.scale.setScalar(.2);head.add(c);return c});
    /* 手足・尻尾 */
    this.arms=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.232,.9,.06);sq.add(g);return g});
    this.feet=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.155,.11,.07);sq.add(g);for(const q of[-.042,.0,.042]){const l=M(new T.CapsuleGeometry(.0055,.05,3,6),this.linerM,g,q,.02,.208-Math.abs(q)*.4,.55);l.receiveShadow=false}return g});
    {const b=new T.Mesh(new T.PlaneGeometry(1.25,1.1).rotateX(-PI/2),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,opacity:.62,depthWrite:false}));b.position.set(0,.014,.02);b.visible=false;tl.add(b)}this.out=new T.Group();this.out.scale.set(.985,1,1.02);sq.add(this.out);this.hat=new T.Group();head.add(this.hat);this.props=new T.Group();sq.add(this.props);
    [...this.ears,...this.whisk,...this.feet,head].forEach(g=>NK.fuse(g,[this.mouth,nose]));this.tailN=20;this.setCoat(coat);NK.scene.add(r)}
  setCoat(key){if(this.coat===key)return;this.coat=key;const c=COATS[key];c._h=c._h||NK.texDir(c.head,512,256);c._b=c._b||NK.texDir(c.body,512,256);const tk=c.tick||0;[this.furHead,this.furBody,...this.furEar].forEach(m=>m.userData.tick.value=tk);this.furHead.map=c._h;this.furBody.map=c._b;this.furHead.needsUpdate=this.furBody.needsUpdate=true;
    const rgb=a=>new T.Color(a[0]/255,a[1]/255,a[2]/255).convertSRGBToLinear();
    [0,1].forEach(i=>this.furEar[i].color.copy(rgb(c.ears?c.ears[i]:c.ear)));this.lidMat.color.copy(rgb(c.lid));this.noseM.color.set(c.nose);this.inner.color.set(key==='kuro'?'#4a3638':key==='kurokiji'?'#a27f74':'#d99c8f');this.tuftM.color.set({kuro:'#3a3436',kurokiji:'#b3a698',hachi:'#8d8583'}[key]||'#f3e8da');this.arcM.color.set(key==='kuro'?'#8d7466':'#2a1a18');
    c._e=c._e||eyeTex(...c.iris);this.eyes.forEach(e=>{e.e.material.map=c._e;e.e.material.needsUpdate=true});
    c._l=c._l||{arm:furGeo(limb(.1,.105,.53,20,12,c.limb,.1)),foot:furGeo(limb(.092,.118,.33,12,14,t=>c.limb(.6+t*.4),.13)),thigh:furGeo(thighGeo(c.limb)),m:furMat({vertexColors:true},.04,98,0,.9),mf:furMat({vertexColors:true},.024,110,2)};
    if(this.armMesh)[...this.armMesh,...this.footMesh,...this.thigh,this.tail].forEach(o=>o.parent.remove(o));
    this.armMesh=this.arms.map(a=>M(c._l.arm,c._l.m,a));this.thigh=[-1,1].map(q=>{const t=M(c._l.thigh,c._l.m,this.sqG,q*.175,.33,.075,-.12,0,q*.10);return t});this.footMesh=this.feet.map(a=>M(c._l.foot,c._l.mf,a,0,.0,-.12,-PI/2+.1));
    const g=limb(.075,.068,1,this.tailN,9,c.tail,.08);this.tailBase=g.attributes.position.array.slice();g.attributes.position.usage=g.attributes.normal.usage=T.DynamicDrawUsage;this.tail=M(furGeo(g),furMat({vertexColors:true},.055,95,2),this.sqG);c._l.mf.userData.tick.value=c._l.m.userData.tick.value=this.tail.material.userData.tick.value=tk;this.tail.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.7,-.4),1.3);this.bendTail()}
  bendTail(){const p=this.tail.geometry.attributes.position,n=this.tail.geometry.attributes.normal,N=this.tailN,R=10,L=.98,b=this.tailBase;let x=0,y=.3,z=-.27,a=-1.15;const cu=this.C.tc,sw=this.C.ts,ds=L/N;
    for(let i=0;i<=N;i++){const t=i/N;const ang=a+cu*2.1*t*(1.35-t*.5)-(cu>1?Math.pow(t,3)*2:0);const side=S(this.t*2.6-t*2.6)*sw*t+this.C.tw*t;const dy=S(ang),dz=-Math.cos(ang)*Math.cos(side),dx=S(side)*Math.cos(ang)*.9+S(side)*.5;const l=Math.hypot(dx,dy,dz);const d=[dx/l,dy/l,dz/l];
      if(i){x+=d[0]*ds;y+=d[1]*ds;z+=d[2]*ds}if(y<.09)y=.09;
      const ul=Math.hypot(d[1],d[2])||1,u=[1,0,0],v=[0,-d[2]/ul,d[1]/ul];
      for(let k=0;k<R;k++){const j=i*R+k,bx=b[j*3],bz=b[j*3+2],ca=Math.cos(k/9*PI*2),sa=S(k/9*PI*2);p.setXYZ(j,x+u[0]*bx+v[0]*bz,y+v[1]*bz,z+v[2]*bz);n.setXYZ(j,ca,v[1]*sa,v[2]*sa)}}
    p.needsUpdate=n.needsUpdate=true}
  pose(o,rate){if(o===null)this.P={...REST};else Object.assign(this.P,o);if(rate)this.rate=rate;return this}
  snap(){Object.assign(this.C,this.P);return this}
  face(k){const F={normal:{lid:0,tilt:0,pup:.36,el:0,er:0,elf:0,mouth:0,smile:0},happy:{lid:1,tilt:0,mouth:0,smile:1,el:0,er:0,elf:0},shock:{lid:-.1,pup:1,mouth:.8,elf:.15,tilt:0,smile:0},angry:{lid:.35,tilt:.45,pup:.35,elf:.7,mouth:.3,smile:0},flat:{lid:.5,tilt:0,pup:.4,elf:.25,mouth:0,smile:0},sad:{lid:.3,tilt:-.45,pup:.8,elf:.8,mouth:0,smile:0},sleep:{lid:1,tilt:0,mouth:0,smile:0},wide:{lid:-.1,pup:.95,mouth:0,elf:0,tilt:0,smile:0},hunt:{lid:0,pup:1,elf:.1,mouth:0,tilt:.1,smile:0}};this.P={...this.P,...F[k]};return this}
  at(x,z,yaw=0,y=0){this.root.position.set(x,y,z);this.root.rotation.y=yaw;this.act='';this.moving=0;this.tiltG.rotation.set(0,0,0);this.tiltG.position.set(0,0,0);return this}
  /* 歩く・走る */
  go(x,z,sp=2.2,yaw){const r=this.root,id=this.moveId=(this.moveId||0)+1;return NK.until(dt=>{if(this.moveId!==id)return true;const dx=x-r.position.x,dz=z-r.position.z,d=Math.hypot(dx,dz);if(d<.05){this.moving=0;if(yaw!==undefined)this.turn(yaw);return true}const s=Math.min(d,sp*dt),a=Math.atan2(dx,dz);let da=a-r.rotation.y;da=Math.atan2(S(da),Math.cos(da));r.rotation.y+=da*Math.min(1,dt*10);r.position.x+=dx/d*s;r.position.z+=dz/d*s;this.moving=sp;return false})}
  turn(a,d=.35){const r=this.root,b=r.rotation.y;let da=a-b;da=Math.atan2(S(da),Math.cos(da));return NK.tween(d,k=>r.rotation.y=b+da*k)}
  hopUp(h=.5,d=.4){return NK.tween(d,(k,t)=>{this.tiltG.position.y=h*4*t*(1-t);this.kick=t<1?1-Math.abs(t-.5):0},'lin')}
  headPos(o=.75){const v=new T.Vector3(0,o,0);this.head.updateWorldMatrix(true,false);return v.applyMatrix4(this.head.matrixWorld)}
  update(dt){this.t+=dt;if(!this.root.visible)return;const h=Math.min(dt,.05);
    const P=this.P,C=this.C,t=this.t,k=1-Math.exp(-this.rate*h);for(const q in P)C[q]+=(P[q]-C[q])*k;
    this.blink-=h;if(this.blink<0){this.bl=1;this.blink=NK.rnd(1.6,5)}const bl=this.bl;this.bl=Math.max(0,this.bl-h*7);
    this.tw-=h;if(this.tw<0){this.tw=NK.rnd(1.5,4.5);this.twS=NK.rnd()<.5?0:1;this.twV=.7}this.twV=(this.twV||0)*Math.exp(-8*h);
    let hy=C.hy,hp=C.hp,hr=C.hr,alx=C.alx,alz=C.alz,arx=C.arx,arz=C.arz,lid=C.lid,sq=1+S(t*2.4)*.012,lx=C.lx,mouth=C.mouth,ex=C.ex,ey=C.ey;
    if(this.look){const w=this.look.isVector3?this.look:this.look.position;const hpz=this.root.position;const dx=w.x-hpz.x,dy=w.y-hpz.y-1.25,dz=w.z-hpz.z,d=Math.hypot(dx,dz);let a=Math.atan2(dx,dz)-this.root.rotation.y;a=Math.atan2(S(a),Math.cos(a));const lk=1-Math.exp(-9*h);this.lh=mix(this.lh||0,clamp(a,-1.05,1.05),lk);this.lp=mix(this.lp||0,clamp(Math.atan2(dy,Math.max(.6,d)),-.6,.65),lk);hy+=this.lh*.8;hp-=this.lp*.7;ex+=clamp(a-this.lh*.8,-.5,.5)*.8;ey+=this.lp*.35}else{const lk=Math.exp(-7*h);this.lh=(this.lh||0)*lk;this.lp=(this.lp||0)*lk;hy+=this.lh;hp-=this.lp}
    const A=this.act;
    if(A==='groom'){arx=-2.35+S(t*7)*.22;arz=-.35;hp+=.12+S(t*7)*.1;hr=.22;lid=1}
    if(A==='sleep'){sq=1+S(t*1.7)*.035;lid=1}
    if(A==='eat'){alx=arx=-1.85+S(t*9)*.12;alz=arz=-.32;mouth=.25+.3*Math.abs(S(t*9));hp+=.08}
    if(A==='work'){arx=-1.5+S(t*8)*.7;alx=-1.3;hp+=.18+S(t*8)*.05}
    if(A==='write'){arx=-1.25+S(t*11)*.06;arz=-.1+S(t*5)*.12;hp+=.3}
    if(A==='panic'){alx=-2.4+S(t*16)*.5;arx=-2.4+S(t*16+2)*.5;alz=arz=.35;hy+=S(t*8)*.35}
    if(A==='pull'){alx=arx=-1.7;alz=arz=-.2;lx=-.42+S(t*13)*.05;hp+=.2;lid=Math.max(lid,.8)}
    if(A==='drink'){alx=arx=-1.5+S(t*1.4)*.25;alz=arz=-.4;lid=Math.max(lid,.6+.3*S(t*1.4))}
    if(A==='dance'){hr=S(t*5)*.18;alx=-1.2+S(t*5)*.8;arx=-1.2-S(t*5)*.8;sq+=Math.abs(S(t*5))*.04}
    if(A==='tap'){arx=-.2;hp+=.05}
    const mv=this.moving||0,wk=t*(6+mv*2.6),wa=mv?Math.min(1,.45+mv*.16):0;
    if(mv){alx+=S(wk)*.7*wa;arx-=S(wk)*.7*wa;lx+=mv>3?.26:.06}
    const kc=this.kick||0;
    this.feet.forEach((f,i)=>{const ph=wk+(i?PI:0);f.position.z=.07+S(ph)*.17*wa;f.position.y=.11+Math.max(0,Math.cos(ph))*.12*wa;f.rotation.x=kc*.9+(A==='sit'?-1.1:0)});
    const bob=Math.abs(S(wk))*.05*wa;this.sqG.position.y=bob+C.hop+(A==='sit'?-.12:0);this.sqG.scale.set(1/Math.sqrt(C.sq*sq),C.sq*sq,1/Math.sqrt(C.sq*sq));this.sqG.rotation.set(lx,0,C.lz+S(wk)*.04*wa);
    this.neck.rotation.set(hp,hy,hr);this.arms[0].rotation.set(alx,0,-alz);this.arms[1].rotation.set(arx,0,arz);
    this.ears.forEach((e,i)=>{const v=i?C.er:C.el,s=i?1:-1;e.rotation.set(-.5*C.elf+(this.twS===i?this.twV*.5:0),s*(.12+C.elf*.5),-s*(C.elf*.75)+v)});
    const zz=COATS[this.coat].sleepy;if(zz&&lid>=0&&C.mouth<.6)lid=Math.max(lid,zz);const L=Math.max(clamp(Math.max(lid,C.pup>.9?-.1:.24),-.1,1),bl);
    this.eyes.forEach(e=>{e.ball.rotation.set(-ey,ex*.9-e.s*.1,0);const w=mix(.4,1.02,clamp(C.pup));e.pu.scale.set(w,mix(.93,1.03,C.pup),1);const cl=L>.86;e.ball.visible=e.up.visible=e.lo.visible=e.g.children[3].visible=!cl;e.up.rotation.set(mix(-1.25,.36,L),0,e.s*C.tilt*-1*(L>.8?0:1));e.lo.rotation.set(mix(.95,-.12,L),0,0);e.arc.visible=cl;e.arc.rotation.z=C.smile>.5?0:PI;e.arc.position.y=C.smile>.5?-.045:.005;e.g.children[1].visible=e.g.children[2].visible=!cl});
    const mo=clamp(mouth,0,1);this.mouth.visible=mo>.04;this.mouth.scale.set(.6+mo*.5,.25+mo*.95,.55);this.cheek.forEach(c=>c.material.opacity=C.smile*.55+.08);
    this.whisk.forEach((w,i)=>w.rotation.z=S(t*3+i)*.05+(i?1:-1)*mo*.15);
    this.bendTail()}
};
/* ── 衣装（普段着と正月） ── */
const kimono=(cat,a,b,obi,pat)=>{const[c,g]=NK.cv(256,256);g.drawImage(NK.draw.weave(a,b,256,4),0,0);if(pat){for(let i=0;i<26;i++){const x=NK.rnd(256),y=NK.rnd(256),r=NK.rnd(9,17);g.fillStyle=pat[i%pat.length];for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257)*r*.6,y+S(k*1.257)*r*.6,r*.48,0,7);g.fill()}g.fillStyle='#ffe9a8';g.beginPath();g.arc(x,y,r*.28,0,7);g.fill()}}
  const m=std({map:NK.tex(c,2,1.2),side:2}),o=cat.ny=new T.Group();o.scale.set(.985,1,1.02);cat.sqG.add(o);M(gBody(.05,0,PI*2,.42,PI*.78),m,o,0,.6,0);const ob=M(new T.CylinderGeometry(.45,.475,.2,28,1,true),std({map:NK.tex(NK.draw.weave(obi,'#fff1c0'),6,1),side:2}),o,0,.55,0);ob.scale.z=.87;M(NK.box(.2,.2,.1),std({color:obi}),o,0,.58,-.42);
  const w=std({color:'#fdf8ee',side:2});for(const s of[-1,1]){const l=M(new T.TorusGeometry(.33,.028,6,14,1.5),w,o,s*.1,.72,.14,.15,s*.25,s>0?2.1:-.45);l.scale.set(.8,1,.8)}
  cat.nySl=cat.arms.map(ar=>{const s=M(new T.CylinderGeometry(.13,.2,.3,14,1,true),m,ar,0,-.17,0);return s})};
const sleeves=(cat,m,len=.24)=>cat.sl=cat.arms.map(a=>M(new T.CylinderGeometry(.118,.138,len,14,1,true),m,a,0,-len/2-.01,0));
const DRESS={
  boss(c){const o=c.out,v=cloth('#6b4427','#3c2413',2,2);M(gBody(.045,PI*.62,PI*1.76,.5,1.9),v,o,0,.6,0);/* 革の前掛け */
    sleeves(c,cloth('#e9dcc0','#b8a27c'));const s=yarn('#c8372f','#7d1a18',14,2);const sc=M(new T.TorusGeometry(.26,.085,10,28),s,o,0,.95,.03,PI/2+.12);M(new T.CylinderGeometry(.07,.1,.34,10),yarn('#c8372f','#7d1a18',3,3),o,.13,.76,.34,-.2,0,.18);
    const cap=cloth('#24375c','#131f38',3,2),h=c.hat;const cp=M(new T.SphereGeometry(.36,24,12,0,PI*2,0,PI*.5),cap,h,0,.34,-.04,-.12);cp.scale.set(1,.72,1);M(new T.CylinderGeometry(.365,.37,.08,28,1,true),std({color:'#16233f',side:2}),h,0,.34,-.04,-.12);const br=M(new T.CylinderGeometry(.3,.3,.03,24,1,false,-PI/2,PI),std({color:'#101a30',roughness:.4}),h,0,.335,.25,.2);br.scale.z=.7;M(new T.CylinderGeometry(.055,.055,.03,16),brass(),h,0,.45,.27,PI/2-.35)},
  chatora(c){const o=c.out,d=cloth('#4a6c94','#2b4566',3,3);M(gBody(.045,0,PI*2,1.55,PI-1.55),d,o,0,.6,0);M(gBody(.05,PI*.5-.6,1.2,.95,.75,14),d,o,0,.6,0);for(const s of[-1,1]){M(new T.TorusGeometry(.4,.03,6,18,PI),d,o,s*.19,.58,0,0,PI/2,0).scale.set(.85,1.12,1);M(new T.CylinderGeometry(.03,.03,.02,12),brass(),o,s*.17,.8,.33,PI/2)}M(NK.box(.24,.14,.02),cloth('#3d5b80','#2b4566'),o,0,.56,.42,-.05);M(new T.TorusGeometry(.25,.045,8,24),cloth('#d8b13c','#a37d1d',8,1),o,0,.96,.03,PI/2+.1)},
  kuro(c){const o=c.out,v=cloth('#3f5f4a','#243a2c',3,3);M(gBody(.045,PI*.62,PI*1.76,.55,1.55),v,o,0,.6,0);const b=M(new T.CylinderGeometry(.43,.445,.09,26,1,true),std({color:'#7a4a22',side:2,roughness:.6}),o,0,.45,0);b.scale.z=.87;M(NK.box(.1,.09,.03),brass(),o,0,.45,.39);M(NK.box(.12,.15,.08),std({color:'#6a3f1d'}),o,.33,.42,.2,0,.8);
    const h=c.hat;const st=M(new T.CylinderGeometry(.485,.5,.06,28,1,true),std({color:'#5a3518',side:2}),h,0,.24,-.02,-.2);for(const s of[-1,1]){M(new T.TorusGeometry(.1,.028,8,20),brass(),h,s*.13,.33,.41,-.65,s*.25);const l=M(new T.SphereGeometry(.09,14,8,0,PI*2,0,1.2),new T.MeshStandardMaterial({color:'#5aa7a0',roughness:.05,metalness:.3,envMap:NK.env,transparent:true,opacity:.85}),h,s*.13,.305,.38,PI/2-.65,0,0);l.scale.y=.5}},
  shiro(c){const o=c.out,v=cloth('#b7d3e6','#86a9c4',3,3);M(gBody(.05,0,PI*2,.55,PI*.72),v,o,0,.6,0);sleeves(c,v,.3);const f=std({color:'#fff7ea',side:2});const col=M(new T.TorusGeometry(.24,.06,8,24),f,o,0,.95,.03,PI/2+.1);const r=std({color:'#d8586a'});for(const s of[-1,1]){const w=M(new T.SphereGeometry(.09,12,8),r,o,s*.09,.88,.33);w.scale.set(1.1,.75,.5)}M(new T.SphereGeometry(.04,10,8),r,o,0,.88,.36);
    const h=c.hat,b=M(new T.SphereGeometry(.3,24,12),yarn('#a38bc9','#71599a',10,6),h,.1,.44,-.02,-.05,0,-.25);b.scale.set(1.1,.35,1.05);M(new T.CylinderGeometry(.015,.02,.09,6),std({color:'#71599a'}),h,.13,.57,-.02,0,0,-.25)},
  mike(c){const o=c.out,v=yarn('#d9a13a','#96661a',8,7);v.side=2;M(gBody(.05,PI*.56,PI*1.88,.5,PI*.6),v,o,0,.6,0);sleeves(c,v,.3);for(let i=0;i<3;i++)M(new T.SphereGeometry(.025,8,6),std({color:'#5a3518'}),o,.075,.75-i*.12,.375+(.02*i));
    const h=c.hat;for(const s of[-1,1])M(new T.TorusGeometry(.142,.013,8,26),brass(),h,s*.205,.03,.51,0,s*.24);M(new T.CylinderGeometry(.01,.01,.12,6),brass(),h,0,.05,.55,0,0,PI/2);
    const cb=c.clip=new T.Group();cb.position.set(0,-.5,.1);cb.rotation.set(1.5,0,0);c.arms[0].add(cb);M(NK.box(.36,.48,.025),std({color:'#8a5a30'}),cb);M(NK.box(.31,.4,.01),std({color:'#fbf4e2'}),cb,0,-.02,.02);M(NK.box(.12,.05,.04),brass(),cb,0,.22,.02)},
  hachi(c){const o=c.out,v=cloth('#49a39a','#2b736d',3,3);M(gBody(.045,PI*.5-1.0,2.0,.75,1.7,18),v,o,0,.6,0);M(new T.TorusGeometry(.25,.035,8,24),v,o,0,.96,.03,PI/2+.1);const[t,g]=NK.cv(128,64);g.fillStyle='#fff8e4';g.fillRect(0,0,128,64);g.strokeStyle='#c8372f';g.lineWidth=6;g.strokeRect(3,3,122,58);g.fillStyle='#b32a22';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('新人',64,47);M(new T.PlaneGeometry(.22,.11),std({map:NK.tex(t),side:2}),o,-.13,.77,.392,-.1,-.32);
    const h=c.hat,y=std({color:'#f2b92c',roughness:.35,envMap:NK.env,envMapIntensity:.35});const d=M(new T.SphereGeometry(.4,28,14,0,PI*2,0,PI*.5),y,h,.03,.3,-.03,-.06,0,-.1);d.scale.y=.8;M(new T.TorusGeometry(.41,.03,8,30),y,h,.03,.3,-.03,PI/2-.06,.1);M(new T.TorusGeometry(.385,.025,6,16,PI),y,h,.03,.31,-.03,0,PI/2,.0).scale.y=.85}
};
const NYD={boss:['#2b2630','#111','#b08a3a',null],chatora:['#c8492c','#8a2a18','#f0d060',['#f7c948','#fff3d0']],kuro:['#3c4f86','#22305a','#c8b0e0',['#e8ecff','#9fb4ff']],shiro:['#f0a5b8','#cc6f88','#c8372f',['#fff','#e5536b']],mike:['#5a8a5a','#335a38','#e8a13a',['#ffd66a','#ffffff']],hachi:['#54b0c8','#2a7488','#f2c14a',['#fff','#ff9e7a']]};
NK.makeCats=()=>{const cats=NK.cats={};for(const[r,co]of[['boss','kurokiji'],['chatora','chatora'],['kuro','kuro'],['shiro','shiro'],['mike','mike'],['hachi','hachi']]){const c=new NK.Cat(co,r);if(r==='mike')DRESS.mike(c);c.ny=new T.Group();c.nySl=[];cats[r]=c}
  /* すす汚れ */
  const s=cats.shiro;s.setSoot=v=>{for(const m of[s.furHead,s.furBody,...s.furEar])m.color.setScalar(1);const k=mix(1,.02,v);s.furHead.color.setRGB(k,k,k);s.furBody.color.setRGB(k,k,k);s.lidMat.color.set(v>.5?'#2a2728':'#efe3d6');s.furEar.forEach(m=>m.color.setRGB(k,k*.98,k*.95));s.armMesh[0].material.color.setRGB(k,k,k);s.footMesh[0].material.color.setRGB(k,k,k);s.tail.material.color.setRGB(k,k,k);s.out.traverse(o=>{if(o.material&&o.material.color){o.userData.c=o.userData.c||o.material.color.clone();o.material.color.copy(o.userData.c).multiplyScalar(mix(1,.1,v))}});s.hat.traverse(o=>{if(o.material&&o.material.color){o.userData.c=o.userData.c||o.material.color.clone();o.material.color.copy(o.userData.c).multiplyScalar(mix(1,.25,v))}})};
  NK.makeOni();NK.setOutfit(false)};
/* ── 子おに：猫と同じ骨組みを使い、顔・髪・角・牙・虎じまの腰まわりを作り替える ── */
const SK=hex('#e0705c'),SL=hex('#f09a80'),TY=hex('#e9b43c'),TB=hex('#2a2018');
COATS.oni={name:'子おに',iris:['#8a5a34','#3a2114'],nose:'#c4483a',head:(x,y,z)=>m3(SK,SL,z>0?smooth(.62,.25,Math.hypot(x*.9,y+.25)):0),
  body:(x,y,z)=>{const e=y+.13*z*0+S(Math.atan2(x,z)*2)*.015;if(e>-.12)return m3(SK,SL,z>0?smooth(.5,.2,Math.hypot(x,(y-.25)*.8))*.8:0);const j=n3(x*3,y*3,z*3)*.35;return m3(TY,TB,smooth(.35,.62,S(Math.atan2(x,z)*9+y*9+j*6))*(S(y*21+x*5)>-.35?1:.0))},
  limb:t=>t>.86?SL:SK,tail:()=>SK,ear:SK,lid:hex('#d2604d')};
const oHead=once(()=>{const W=46,H=36,g=new T.SphereGeometry(.5,W,H).rotateY(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/.5,y=p.getY(i)/.5,z=p.getZ(i)/.5,f=z>0?smooth(0,.5,z):0;let r=1+f*(.085*g2(x,y+.32,.30,.22)+.06*(g2(x-.46,y+.30,.24,.24)+g2(x+.46,y+.30,.24,.24)));r-=f*.05*(g2(x-.40,y-.06,.17,.15)+g2(x+.40,y-.06,.17,.15));p.setXYZ(i,x*r*.5*1.0*(1+.05*smooth(.1,-.4,y)),y*r*.5*.92,z*r*.5*.97)}g.computeVertexNormals();fixSeam(g,W,H);return furGeo(g)});
const merge=gs=>{const o=new T.BufferGeometry();for(const[k,z]of[['position',3],['normal',3],['uv',2]]){let n=0;gs=gs.map(g=>g.index?g.toNonIndexed():g);gs.forEach(g=>n+=g.attributes.position.count);const a=new Float32Array(n*z);let p=0;gs.forEach(g=>{a.set(g.attributes[k].array,p);p+=g.attributes.position.count*z});o.setAttribute(k,new T.BufferAttribute(a,z))}const n=o.attributes.position.count,ix=new Uint16Array(n);for(let i=0;i<n;i++)ix[i]=i;o.setIndex(new T.BufferAttribute(ix,1));return o};
NK.makeOni=()=>{const c=new NK.Cat('oni','oni'),h=c.head,wm=c.whisk[0].children[0].material;h.children[0].geometry=oHead();
  for(const o of h.children)if(o.isMesh&&o.material===wm)o.visible=false;c.whisk.forEach(w=>w.visible=false);c.ears.forEach(e=>e.parent.visible=false);c.tail.visible=false;c.feet.forEach(f=>f.children.forEach(m=>{if(m.material===c.linerM)m.visible=false}));
  c.furHead.uniforms.uLen.value=.030;c.furBody.uniforms.uLen.value=.028;c.furHead.uniforms.uD.value=150;c.furBody.uniforms.uD.value=140;
  /* 鼻と口は、低くなった顔に合わせて少し後ろへ */
  for(const o of h.children){if(!o.isMesh||o===h.children[0])continue;if(o.material===c.noseM){o.position.set(0,-.085,.515);o.scale.set(1.25,.95,.8)}else if(o.material===c.dark)o.visible=false}c.mouth.position.z=.475;c.mouth.position.y=-.225;
  const L=std({color:'#6e2a22',roughness:.7});c.lip=M(new T.TorusGeometry(.062,.008,6,16,PI*.8),L,h,0,-.185,.523,-.1,0,PI*1.1);
  /* 牙 */
  const tk=std({color:'#fff6e0',roughness:.35});for(const s of[-1,1])M(new T.ConeGeometry(.017,.052,8),tk,h,s*.052,-.232,.532,PI-.1);
  /* もじゃもじゃの髪 */
  const R=k=>{const v=S(k*127.1+11)*43758.5;return v-Math.floor(v)},cs=[];let n=0;for(let i=0;i<120;i++){const y=1-(i+.5)/120*1.25,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,x=Math.cos(a)*r,z=S(a)*r;if(z>.25&&y<.60+.10*Math.abs(x)-.0)continue;if(z>-.1&&y<.12)continue;if(y<-.22)continue;const q=.082+R(i)*.045;cs.push(new T.SphereGeometry(q,9,7).translate(x*.505,y*.475+.015,z*.485-.01));n++}
  const hm=furMat({color:'#fff'},.055,62,2);hm.color.set('#4a2c1c').convertSRGBToLinear();hm.color.setRGB(.095,.040,.018);M(furGeo(merge(cs)),hm,h);
  /* 角：根もとから先へ細くなる、しま入り */
  const[cv,g]=NK.cv(16,128);const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#e58a3a');gr.addColorStop(.35,'#f6d992');gr.addColorStop(1,'#fff2d0');g.fillStyle=gr;g.fillRect(0,0,16,128);g.fillStyle='rgba(120,70,20,.30)';for(let i=0;i<5;i++)g.fillRect(0,52+i*15,16,3);const ht=NK.tex(cv);const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(new T.Vector2(Math.max(.002,.078*Math.pow(1-t,.72)),t*.27))}
  const hg=new T.LatheGeometry(pts,18);const hmt=std({map:ht,roughness:.42,envMap:NK.env,envMapIntensity:.45});c.horns=[-1,1].map(s=>M(hg,hmt,h,s*.175,.475,.09,.10,0,-s*.24));
  /* 耳と、太いまゆ */
  const em=std({color:'#d9644f',roughness:.9});for(const s of[-1,1]){const e=M(new T.SphereGeometry(.09,14,10),em,h,s*.505,-.04,.02,0,s*.35,-s*.35);e.scale.set(.55,1.1,.8)}
  c.brow=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.205,.205,.415);h.add(g);const b=M(new T.CapsuleGeometry(.021,.085,4,8),std({color:'#3a2214',roughness:1}),g,0,0,0,0,s*.35,PI/2);b.scale.z=.7;return g});
  /* 涙 */
  const tm=new T.MeshStandardMaterial({color:'#3fa4ee',roughness:.05,envMap:NK.env,envMapIntensity:.55,transparent:true,opacity:.80});c.tears=[-1,1].map(s=>{const t=M(new T.SphereGeometry(.034,14,10),tm,h,s*.225,-.055,.50);t.visible=false;return t});c.tear=0;c.drops=[];for(let i=0;i<30;i++){const d=new T.Mesh(new T.SphereGeometry(.021,10,8).scale(1,1.35,1),tm);d.visible=false;NK.scene.add(d);c.drops.push({m:d,l:0})}let di=0,dt0=0;
  const up=c.update;c.update=function(dt){const A=this.act;if(A==='cry'){this.P.alx=this.P.arx=-2.05+S(this.t*9)*.10;this.P.alz=this.P.arz=-.42;this.P.hp=.16+S(this.t*9)*.04;this.P.mouth=.55+.3*S(this.t*9);this.P.lid=1;this.P.smile=1}
    up.call(this,dt);for(const d of this.drops)if(d.l>0){d.l-=dt;d.v[1]-=9*dt;d.m.position.x+=d.v[0]*dt;d.m.position.y+=d.v[1]*dt;d.m.position.z+=d.v[2]*dt;if(d.l<=0||d.m.position.y<this.gy+.02){d.l=0;d.m.visible=false}}
    if(!this.root.visible){return}this.brow.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*(this.C.tilt*-.9+(this.act==='cry'?-.45:0)*-1);b.rotation.z=-s*(this.act==='cry'?.5:-this.C.tilt*1.0);b.position.y=.205+(this.C.pup>.9&&this.C.lid<.1?.035:0)});
    this.lip.visible=this.C.mouth<.12;const w=this.act==='cry'?1:this.tear;this.tears.forEach((t,i)=>{t.visible=w>.02;t.scale.set(w*(1+.12*S(this.t*8+i)),w*(1.15+.12*S(this.t*7+i)),w*.6)});
    if(this.act==='cry'){dt0-=dt;if(dt0<0){dt0=.045;for(const s of[-1,1]){const d=this.drops[di++%30],p=new T.Vector3(s*.24,-.02,.52).applyMatrix4(h.matrixWorld);d.m.position.copy(p);d.v=[s*NK.rnd(.5,1.3),NK.rnd(1.2,2.2),NK.rnd(.1,.6)];d.l=.9;d.m.visible=true}}}};
  c.ny=new T.Group();c.nySl=[];c.root.scale.setScalar(.80);NK.cats.oni=c;return c};
/* 服・帽子・着物はつけない（素の猫の姿で統一） */
NK.setOutfit=()=>{for(const k in NK.cats){const c=NK.cats[k];c.out.visible=c.ny.visible=c.hat.visible=false;(c.sl||[]).concat(c.nySl).forEach(s=>s.visible=false)}};
/* 主人公の毛色を選んだら、その毛色の猫と入れ替える（役柄と衣装はそのまま） */
NK.setHero=key=>{const base={boss:'kurokiji',chatora:'chatora',kuro:'kuro',shiro:'shiro',mike:'mike',hachi:'hachi'};if(!COATS[key])key='kurokiji';for(const r in NK.cats)NK.cats[r].setCoat(r==='boss'?key:base[r]===key?'kurokiji':base[r])};
}
