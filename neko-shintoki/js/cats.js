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
  /* 隠し結末で生まれる、金色の子猫 */
  kogane:{name:'金色の子猫',iris:['#7fc4e8','#3f7fb0'],nose:'#eba09a',head:(x,y,z)=>{const q=n3(x*2,y*2,z*2)*.12;let c=m3(hex('#fbe9bd'),hex('#eebd62'),smooth(-.1,.55,y+q));if(z>0)c=m3(c,W,smooth(.34,.14,Math.hypot(x*.9,(y+.42)*1.25)+q*.4));return c},body:(x,y,z)=>m3(m3(hex('#fbe3ae'),hex('#edb95c'),smooth(-.2,.6,Math.abs(x)+n3(x*2,y*2,z*2)*.2)),W,smooth(.48,.34,Math.hypot(x,(y-.05)*.6))*(z>0?1:0)),limb:t=>t>.66?W:hex('#f3cd84'),tail:t=>t>.82?W:hex('#eebd62'),ear:hex('#efc06a'),lid:hex('#f3d9a0')},
  shiro:{name:'白猫',iris:['#8ccbea','#3a79b0'],nose:'#eba09a',head:()=>W,body:()=>W,limb:()=>W,tail:()=>W,ear:W,lid:hex('#efe3d6')},
  mike:{name:'三毛',iris:['#b9c65a','#6d7d2a'],nose:'#e3978c',head:(x,y,z)=>{let c=W;const q=n3(x*1.3,y*1.4,z)*.16;const a=Math.hypot(x-.62,y-.62,(z-.25)*.7)+q,b=Math.hypot(x+.62,y-.6,(z-.1)*.6)+q;c=m3(c,B,smooth(.72,.66,a));c=m3(c,OR,smooth(.78,.72,b));if(z<-.2){c=m3(c,OR,smooth(.0,.1,n3(x*.9+1,y*.9,z)+.05));}return c},
    body:(x,y,z)=>{const n=n3(x*.8+2,y*.7,z*.8+1);return n>.16?OR:n<-.2?B:W},limb:t=>t<.35?OR:W,tail:t=>t%.4<.2?B:OR,ear:null,ears:[B,OR],lid:hex('#efe3d6')},
  hachi:{name:'ハチワレ',iris:['#a6cf62','#4f8a34'],nose:'#e08f88',head:(x,y,z)=>{const v=smooth(.03,-.03,Math.abs(x)-(.07+Math.max(0,.52-y)*.62));return z>-.05||y<-.5?m3(BL,W,v*smooth(-.1,.1,z+(y<-.5?.6:0))):BL},
    body:(x,y,z)=>m3(BL,W,smooth(.5,.4,Math.hypot(x,(y-.1)*.55))*(z>0?1:0)),limb:t=>t>.68?W:BL,tail:t=>t>.86?W:BL,ear:BL,lid:hex('#1c1819')}
};
/* ── 十二匹：新しい6匹 ── */
{const BK=hex('#241d1b'),SO=hex('#a0622f'),SY=hex('#c08a50'),CM=hex('#efe2cc'),SP=hex('#4a352c'),SV=hex('#a9adb2'),SS=hex('#34373d'),GR=hex('#7b8594'),GD=hex('#59616f'),KG=hex('#56402f'),KD=hex('#33241b'),SC=hex('#e2a566');
COATS.sabi={name:'サビ猫',tick:.35,iris:['#e6b040','#94641a'],nose:'#5a3f3a',
 head:(x,y,z)=>{const n=n3(x*2.1+1,y*2.3,z*2)+.55*n3(x*4.3+2,y*6.1+1,z*3.7+1);let c=m3(BK,SO,smooth(-.08,.30,n)*.9);c=m3(c,SY,smooth(.34,.5,n)*.7);/* 顔の半分ずつ、色がちがう */if(z>0&&y<.35)c=m3(c,x>0?SO:BK,smooth(.03,.12,Math.abs(x))*smooth(.62,.3,Math.hypot(x,y+.1))*.72);return c},
 body:(x,y,z)=>{const n=n3(x*2.4,y*2.2+2,z*2)+.35*n3(x*5+2,y*5,z*5);return m3(m3(BK,SO,smooth(-.10,.32,n)*.85),SY,smooth(.45,.7,n)*.5)},limb:t=>S(t*17)>.35?SO:BK,tail:t=>S(t*15+1)>.3?SO:BK,ear:null,ears:[SO,BK],lid:hex('#5a4032')};
COATS.siam={name:'シャム',tick:.1,iris:['#6db4ee','#2a62ae'],nose:'#4a3430',
 head:(x,y,z)=>{const q=n3(x*2,y*2,z*2)*.05;let c=m3(CM,hex('#d9c4a4'),smooth(.2,-.6,z)*.5);if(z>0)c=m3(c,SP,smooth(.60,.26,Math.hypot(x*1.02,(y+.10)*.98)+q)*.96);return c},
 body:(x,y,z)=>m3(CM,hex('#c9ae8a'),smooth(.2,-.7,y)*.55+smooth(.2,-.5,z)*.25),limb:t=>m3(hex('#d9c4a4'),SP,smooth(.35,.72,t)),tail:t=>m3(hex('#8a6a52'),SP,smooth(0,.4,t)),ear:SP,lid:hex('#4a362d')};
COATS.sabatora={name:'サバトラ',tick:.6,iris:['#c6d06a','#6b8038'],nose:'#c07a70',...tabby(SV,SS,hex('#f3f2ee'))};
COATS.hai={name:'灰色猫',tick:.12,iris:['#8fd47a','#3c8a4a'],nose:'#5b6270',head:(x,y,z)=>m3(GR,GD,clamp(.35+n3(x*1.5,y*1.5,z)*.5)),body:(x,y,z)=>m3(GR,GD,clamp(.35+.4*y+n3(x,y,z)*.4)),limb:()=>GR,tail:()=>GD,ear:GR,lid:hex('#646d7b')};
COATS.shirocha={name:'茶白',tick:.2,iris:['#e9b54a','#a8701e'],nose:'#e8988c',
 head:(x,y,z)=>{const v=smooth(.03,-.03,Math.abs(x)-(.10+Math.max(0,.30-y)*.85));const j=n3(x*2,y*2,z*2)*.12;const o=m3(SC,hex('#c47c3c'),smooth(.35,.75,Math.cos((x+j*.3)*19))*smooth(.2,.5,y)*.7);return z>-.05||y<-.5?m3(o,W,v*smooth(-.1,.1,z+(y<-.5?.6:0))):o},
 body:(x,y,z)=>{const n=n3(x*.9+5,y*.8+1,z*.8);return m3(W,SC,z<0?smooth(-.35,-.2,n+.1):smooth(.12,.2,n+Math.abs(x)*.35-.1))},limb:t=>t<.3?SC:W,tail:t=>t>.88?W:m3(SC,hex('#c47c3c'),smooth(0,.5,S(t*30))*.7),ear:SC,lid:hex('#e8b983')};
COATS.koge={name:'こげ茶猫',tick:.2,iris:['#f0b23a','#b06a12'],nose:'#6e4038',head:(x,y,z)=>{let c=m3(KG,KD,clamp(.4+n3(x*1.5,y*1.5,z)*.5));if(z>0)c=m3(c,hex('#7a5c46'),smooth(.34,.16,Math.hypot(x*1.05,(y+.36)*1.3))*.8);return c},body:(x,y,z)=>m3(m3(KG,KD,.45+n3(x,y,z)*.3),hex('#70533e'),smooth(.45,.2,Math.hypot(x,(y-.1)*.6))*(z>0?.7:0)),limb:t=>m3(KG,KD,t),tail:()=>KD,ear:KG,lid:hex('#58382a')}}
NK.COATS=COATS;
/* ── 毛（薄い層を重ねる） ── */
let shells=15;const MAXS=15;
let baseN=15,curN=15;NK.setShells=n=>{baseN=n;applyN(n)};
/* 画面で小さく見えるときは、毛の層を減らす。行ったり来たりしないよう、境目に幅をもたせる */
let lv=1;NK.furLOD=ppu=>{if(lv===1&&ppu<235)lv=.8;else if(lv===.8&&ppu>270)lv=1;else if(lv===.8&&ppu<135)lv=.6;else if(lv===.6&&ppu>165)lv=.8;const k=lv,n=Math.max(5,Math.round(baseN*k));if(n!==curN)applyN(n)};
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
  constructor(coat,role){this.role=role;this.P={...REST};this.C={...REST};this.D={...REST};this.rate=14;this.act='';this.acc=Math.random()*.08;this.t=Math.random()*9;this.blink=1+Math.random()*3;this.bl=0;this.tw=2;this.look=null;this.speed=0;this.taps=0;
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
    {const b=new T.Mesh(new T.PlaneGeometry(1.25,1.1).rotateX(-PI/2),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,opacity:.62,depthWrite:false}));b.position.set(0,.014,.02);tl.add(b);b.material.opacity=.38;this.blob=b}this.out=new T.Group();this.out.scale.set(.985,1,1.02);sq.add(this.out);this.hat=new T.Group();head.add(this.hat);this.props=new T.Group();sq.add(this.props);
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
  snap(){Object.assign(this.C,this.P);Object.assign(this.D,this.P);return this}
  face(k){const F={normal:{lid:0,tilt:0,pup:.36,el:0,er:0,elf:0,mouth:0,smile:0},happy:{lid:1,tilt:0,mouth:0,smile:1,el:0,er:0,elf:0},shock:{lid:-.1,pup:1,mouth:.8,elf:.15,tilt:0,smile:0},angry:{lid:.35,tilt:.45,pup:.35,elf:.7,mouth:.3,smile:0},flat:{lid:.5,tilt:0,pup:.4,elf:.25,mouth:0,smile:0},sad:{lid:.3,tilt:-.45,pup:.8,elf:.8,mouth:0,smile:0},sleep:{lid:1,tilt:0,mouth:0,smile:0},wide:{lid:-.1,pup:.95,mouth:0,elf:0,tilt:0,smile:0},hunt:{lid:0,pup:1,elf:.1,mouth:0,tilt:.1,smile:0}};this.P={...this.P,...F[k]};return this}
  at(x,z,yaw=0,y=0){this.root.position.set(x,y,z);this.root.rotation.y=yaw;this.act='';this.moving=0;this.mv=0;this.saki=null;this.hopId=(this.hopId||0)+1;this.turnId=(this.turnId||0)+1;this.tn=0;this.kick=0;this.tiltG.rotation.set(0,0,0);this.tiltG.position.set(0,0,0);return this}
  /* 歩く・走る */
  /* なめらかに歩き出し、なめらかに止まる。ほかの猫は、よけて通る */
  go(x,z,sp=2.2,yaw){const r=this.root,id=this.moveId=(this.moveId||0)+1,g=NK.aki(this,x,z);this.turnId=(this.turnId||0)+1;this.tn=0;this.saki=g;this.yoko={};this.muki=null;let v=0,av=0,tm=0,best=9,st=0;const lim=Math.hypot(g.x-r.position.x,g.z-r.position.z)/sp*2.2+1.6;
    return NK.until(dt=>{if(this.moveId!==id)return true;const dx=g.x-r.position.x,dz=g.z-r.position.z,d=Math.hypot(dx,dz);tm+=dt;/* 相手がいて、それ以上進めない時は、そこで止まる */if(d<best-.006){best=d;st=0}else st+=dt;if(st>.7&&d>.45){for(const q in this.yoko)this.yoko[q]*=-1;st=0;best=d}if(d<.02||tm>lim||(d<.45&&st>.12)){this.moving=0;this.saki=null;if(yaw!==undefined)this.turn(yaw);return true}
      const w=Math.min(sp,Math.sqrt(sp*7*d)+.12);v+=clamp(w-v,-sp*12*dt,sp*6*dt);const u=NK.yokeru(this,dx/d,dz/d,d,dt),s=Math.min(d,v*dt);
      if(!this.tn){if(Math.hypot(u[0],u[1])>.15){let da=Math.atan2(u[0],u[1])-r.rotation.y;da=Math.atan2(S(da),Math.cos(da));const wv=clamp(da*9,-8,8);av+=clamp(wv-av,-55*dt,55*dt);r.rotation.y+=Math.abs(av*dt)>Math.abs(da)&&av*da>0?da:av*dt}}
      r.position.x+=u[0]*s;r.position.z+=u[1]*s;this.moving=Math.max(.4,v);return false})}
  turn(a,d=.35){const r=this.root,b=r.rotation.y,id=this.turnId=(this.turnId||0)+1;let da=a-b;da=Math.atan2(S(da),Math.cos(da));d=Math.max(d,Math.abs(da)*.2);this.tn=1;return NK.tween(d,(k,t)=>{if(this.turnId!==id)return;r.rotation.y=b+da*k;if(t>=1)this.tn=0})}
  hopUp(h=.5,d=.4){const id=this.hopId=(this.hopId||0)+1,y0=this.tiltG.position.y;d=Math.max(d,.58*Math.sqrt(Math.max(0,h)));return NK.tween(d,(k,t)=>{if(this.hopId!==id)return;this.tiltG.position.y=y0*(1-t)+h*4*t*(1-t);this.kick=t<1?S(t*PI):0},'lin')}
  headPos(o=.75){const v=new T.Vector3(0,o,0);this.head.updateWorldMatrix(true,false);return v.applyMatrix4(this.head.matrixWorld)}
  update(dt){this.t+=dt;if(!this.root.visible)return;const h=Math.min(dt,.05);
    const P=this.P,C=this.C,t=this.t,D=this.D,k=1-Math.exp(-this.rate*1.7*h);/* 二段でならして、動き出しの急な変化をなくす */for(const q in P){D[q]+=(P[q]-(D[q]??0))*k;C[q]+=(D[q]-C[q])*k}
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
    this.mv=(this.mv||0)+((this.moving||0)-(this.mv||0))*(1-Math.exp(-11*h));if(this.mv<.01)this.mv=0;const mv=this.mv;this.wp=(this.wp||0)+h*(6+mv*2.6);const wk=this.wp,wa=Math.min(1,.45+mv*.16)*smooth(0,1.1,mv);
    if(mv){alx+=S(wk)*.7*wa;arx-=S(wk)*.7*wa;lx+=.06*smooth(0,1,mv)+.16*smooth(1.6,6,mv)}
    const kc=this.kick||0;
    this.feet.forEach((f,i)=>{const ph=wk+(i?PI:0);f.position.z=.07+S(ph)*.17*wa;f.position.y=.11+Math.max(0,Math.cos(ph))*.12*wa;f.rotation.x=kc*.9+(A==='sit'?-1.1:0)});
    const bob=Math.abs(S(wk))*.05*wa;this.sqG.position.y=bob+C.hop+(A==='sit'?-.12:0);this.sqG.scale.set(1/Math.sqrt(C.sq*sq),C.sq*sq,1/Math.sqrt(C.sq*sq));this.sqG.rotation.set(lx,0,C.lz+S(wk)*.04*wa);
    this.neck.rotation.set(hp,hy,hr);this.arms[0].rotation.set(alx,0,-alz);this.arms[1].rotation.set(arx,0,arz);
    this.ears.forEach((e,i)=>{const v=i?C.er:C.el,s=i?1:-1;e.rotation.set(-.5*C.elf+(this.twS===i?this.twV*.5:0),s*(.12+C.elf*.5),-s*(C.elf*.75)+v)});
    const zz=COATS[this.coat].sleepy;if(zz&&lid>=0&&C.mouth<.6)lid=Math.max(lid,zz);const L=Math.max(clamp(Math.max(lid,C.pup>.9?-.1:.24),-.1,1),bl);
    this.eyes.forEach(e=>{e.ball.rotation.set(-ey,ex*.9-e.s*.1,0);const w=mix(.4,1.02,clamp(C.pup));e.pu.scale.set(w,mix(.93,1.03,C.pup),1);const cl=L>.86;e.ball.visible=e.up.visible=e.lo.visible=e.g.children[3].visible=!cl;e.up.rotation.set(mix(-1.25,.36,L),0,e.s*C.tilt*(L>.8?0:1));e.lo.rotation.set(mix(.95,-.12,L),0,0);e.arc.visible=cl;e.arc.rotation.z=C.smile>.5?0:PI;e.arc.position.y=C.smile>.5?-.045:.005;e.g.children[1].visible=e.g.children[2].visible=!cl});
    const mo=clamp(mouth,0,1);this.mouth.visible=mo>.04;this.mouth.scale.set(.6+mo*.5,.25+mo*.95,.55);this.cheek.forEach(c=>c.material.opacity=C.smile*.55+.08);
    this.whisk.forEach((w,i)=>w.rotation.z=S(t*3+i)*.05+(i?1:-1)*mo*.15);
    this.bendTail()}
};
/* ── ぶつからない工夫 ── need：二匹の間に必要なすき間。aki：行き先がふさがっていたら、となりへずらす。yokeru：歩く向きを、相手のわきへ曲げる。hanasu：ならべる時に、重ならない場所へ少しずつずらす */
const need=NK.need=(a,b)=>((a.sc||.9)+(b.sc||.9))*.5*NK.SUKIMA,onaji=(a,b)=>Math.abs(a.root.position.y-b.root.position.y)<.75*Math.max(a.sc||.9,b.sc||.9);NK.SUKIMA=1.12;
const hoka=k=>Object.values(NK.cats).filter(o=>o!==k&&o.on&&!o.nuke&&(o.fold||0)<.9&&onaji(k,o));
NK.aki=(k,x,z)=>{const g={x,z};if(Math.abs(x)>3||k.nuke)return g;const L=hoka(k);for(let i=0;i<30;i++){let ok=1;for(const o of L){const p=o.saki||o.root.position;if(Math.abs(p.x)>3.1)continue;let ex=g.x-p.x,ez=g.z-p.z,q=Math.hypot(ex,ez);const n=need(k,o);if(q<n-.004){ok=0;if(q<.02){ex=k.root.position.x<p.x?-1:1;ez=.2;q=Math.hypot(ex,ez)}g.x+=ex/q*(n-q+.01);g.z+=ez/q*(n-q+.01)}}g.x=clamp(g.x,-2.8,2.8);g.z=clamp(g.z,.9,4.15);if(ok)break}return g};
NK.yokeru=(k,ux,uz,d,dt)=>{if(k.nuke)return[ux,uz];const p=k.root.position,no=Object.values(NK.cats);let vx=ux,vz=uz;const near=[];for(const o of hoka(k)){const e=o.root.position,ex=e.x-p.x,ez=e.z-p.z,q=Math.hypot(ex,ez)||.01,n=need(k,o)*1.05,nx=ex/q,nz=ez/q,id=o.role||o.coat;if(q>n*1.6){delete k.yoko[id];continue}const ap=ux*nx+uz*nz;if(ap<=0&&q>=n)continue;
    let sd=k.yoko[id];if(sd===undefined){const c=nx*uz-nz*ux;/* 進む向きが、相手のどちら側へそれているか */if(Math.abs(c)>.25)sd=c>0?1:-1;else{let mae=o.saki?no.indexOf(k)<no.indexOf(o):true;if(e.z+n>4.2)mae=false;if(e.z-n<.9)mae=true;sd=(nx>0)===mae?1:-1}k.yoko[id]=sd}
    const w=smooth(n*1.45,n*1.02,q),a=Math.max(0,ap)*w,tx=-nz*sd,tz=nx*sd;vx+=(tx-nx)*a;vz+=(tz-nz)*a;near.push([nx,nz,q,n])}
  if(p.z>4.15&&vz>0)vz=0;if(p.z<.85&&vz<0)vz=0;
  /* 向きの変化をならす */const m=k.muki||(k.muki={x:ux,z:uz}),f=1-Math.exp(-12*(dt||.033));m.x+=(vx-m.x)*f;m.z+=(vz-m.z)*f;let x=m.x,z=m.z;if(d<.35){const g=d/.35;x=mix(ux,x,g);z=mix(uz,z,g)}
  for(const[nx,nz,q,n]of near)if(q<n){const a=x*nx+z*nz,g=(n-q)/n*2.5;if(a>-g){x-=nx*(a+g);z-=nz*(a+g)}}
  const l=Math.hypot(x,z);return l>1?[x/l,z/l]:[x,z]};
/* 見はり番：おじぎや引っぱるしぐさで頭どうしが近づいたら、当たる前に少しずつ離れる */
NK.hanareru=dt=>{if(!dt)return;const L=Object.values(NK.cats).filter(k=>k.on&&!k.nuke&&k.blob.visible&&(k.fold||0)<.3&&k.root.position.y<.9&&!k.tomare);for(const k of L)k.atama=k.headPos(0);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],p=a.root.position,q=b.root.position;if(Math.abs(p.y-q.y)>.3)continue;const s=(a.sc||.9)+(b.sc||.9),g=s*.55-a.atama.distanceTo(b.atama);if(g<=0)continue;let dx=p.x-q.x,dz=p.z-q.z,r=Math.hypot(dx,dz);if(r<.05){dx=.05;r=.05}const m=Math.min(g*8*dt,2.4*dt),wa=a.saki&&!b.saki?.85:b.saki&&!a.saki?.15:.5;p.x+=dx/r*m*wa;p.z+=dz/r*m*wa*.7;q.x-=dx/r*m*(1-wa);q.z-=dz/r*m*(1-wa)*.7}};
/* 後ろの列をのせる、低い舞台 */
NK.dan=(col='#a8683a',nuno='#c8372f',z=1.55,h=.5,w=6.0,d=.86)=>{const T=THREE,g=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.85}),a=new T.Mesh(NK.box(w,h,d),m(col)),b=new T.Mesh(NK.box(w+.06,.07,d+.06),m(nuno));a.position.y=h/2;b.position.y=h-.03;for(const o of[a,b]){o.castShadow=o.receiveShadow=true;o.userData.keep=1;g.add(o)}g.position.set(0,0,z);g.userData.tata=1;NK.B.G.add(g);NK.tween(.45,k=>g.scale.y=Math.max(.01,k)).then(()=>g.ty=1);return g};
NK.hanasu=(L,F=[])=>{/* L=[{x,z,y,s}] を動かす。F=もう立っている猫（動かさない） */const A=L.concat(F),n0=L.length;for(let i=0;i<140;i++){let mv=0;for(let a=0;a<n0;a++)for(let b=a+1;b<A.length;b++){const p=A[a],q=A[b];if(Math.abs(p.y-q.y)>.75*Math.max(p.s,q.s))continue;let dx=p.x-q.x,dz=p.z-q.z;const s=(p.s+q.s)/2,n=s*NK.SUKIMA+.01,r=Math.hypot(dx,dz)||.01;const wb=b<n0?.5:0,wa=1-wb;
      if(r<n){if(Math.abs(dx)<.03)dx=a%2?.03:-.03;const m=(n-r),ux=dx/r,uz=dz/r;p.x+=ux*m*wa;p.z+=uz*m*wa*.6;q.x-=ux*m*wb;q.z-=uz*m*wb*.6;mv=1;continue}
      /* 後ろの猫の顔が、前の猫にかくれないようにする */const dv=Math.abs(dz)*.30,h=Math.hypot(dx,dv),hn=s*.90;if(h<hn&&L.length<9){const g=Math.sqrt(Math.max(0,hn*hn-dv*dv))-Math.abs(dx),sg=dx<0?-1:1,m=Math.min(.03,g);if(g>.01){p.x+=sg*m*wa;q.x-=sg*m*wb;mv=1}}}
    for(let a=0;a<n0;a++){const p=A[a];if(p.f)continue;p.x=clamp(p.x,-2.72,2.72);p.z=clamp(p.z,.95,4.0)}if(!mv)break}return L};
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

/* ━━ 昔話の衣装 ━━ 形はここ、だれが何を着るかは wear.js */
const surf=(a,Y,o)=>{const r=Math.sqrt(Math.max(0,1-Y*Y)),p=bodyShape(S(a)*r,Y,Math.cos(a)*r,o);return new T.Vector3(p[0],p[1]+.6,p[2])};
/* 体にそった帯状の布：角度a0〜a1、高さY0〜Y1 */
const wrap=(a0,a1,Y0,Y1,o,na=40,ny=6,flare=0)=>{const P=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=na;i++){const v=j/ny,Y=mix(Y0,Y1,v),p=surf(mix(a0,a1,i/na),Y,o+flare*(1-v));P.push(p.x,p.y,p.z);U.push(i/na*(a1-a0)/(PI*2),v*(Y1-Y0)*.5)}for(let j=0;j<ny;j++)for(let i=0;i<na;i++){const a=j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
const PAT={
  shima:(g,b)=>{g.fillStyle=b;for(let x=0;x<128;x+=32){g.fillRect(x,0,10,128);g.globalAlpha=.6;g.fillRect(x+16,0,3,128);g.globalAlpha=1}},
  ichimatsu:(g,b)=>{g.fillStyle=b;for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2)g.fillRect(x*32,y*32,32,32)},
  kasuri:(g,b)=>{g.fillStyle=b;for(const[x,y]of[[32,32],[96,96]]){g.fillRect(x-14,y-4,28,8);g.fillRect(x-4,y-14,8,28)}for(const[x,y]of[[96,32],[32,96]])g.fillRect(x-4,y-4,8,8)},
  ume:(g,b,c)=>{for(const[x,y,r]of[[34,36,17],[98,92,20],[100,28,10],[26,100,11]]){g.fillStyle=b;for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257-1.57)*r*.6,y+S(k*1.257-1.57)*r*.6,r*.5,0,7);g.fill()}g.fillStyle=c||'#ffe08a';g.beginPath();g.arc(x,y,r*.3,0,7);g.fill()}},
  nami:(g,b)=>{g.strokeStyle=b;g.lineWidth=4;for(let y=0;y<6;y++)for(let x=-1;x<4;x++)for(const r of[8,17,26]){g.beginPath();g.arc(x*52+(y%2)*26+12,y*25.6+26,r,PI,0);g.stroke()}},
  uroko:(g,b)=>{g.fillStyle=b;for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.beginPath();g.moveTo(x*32,y*32+32);g.lineTo(x*32+16,y*32);g.lineTo(x*32+32,y*32+32);g.fill()}},
  yabane:(g,b)=>{g.fillStyle=b;for(let x=0;x<4;x++)for(let y=-1;y<3;y++){const q=y*64+(x%2)*32;g.beginPath();g.moveTo(x*32,q);g.lineTo(x*32+16,q+16);g.lineTo(x*32+32,q);g.lineTo(x*32+32,q+32);g.lineTo(x*32+16,q+48);g.lineTo(x*32,q+32);g.fill()}},
  mame:(g,b)=>{g.fillStyle=b;for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.beginPath();g.arc(x*32+(y%2)*16+8,y*32+16,6.5,0,7);g.fill()}},
  muji:()=>{}};
const kire=(a,b,pat,c,rx=5,ry=5)=>{const[k,g]=NK.cv(128,128);g.fillStyle=a;g.fillRect(0,0,128,128);PAT[pat||'muji'](g,b,c);for(let y=0;y<128;y+=2)for(let x=(y/2)%2*2;x<128;x+=4){g.globalAlpha=NK.rnd(.02,.13);g.fillStyle=NK.rnd()<.5?'#000':'#fff';g.fillRect(x,y,2,2)}g.globalAlpha=1;const t=NK.tex(k,rx,ry);return std({map:t,side:2,roughness:.92})};
const tube=(pts,r,m,p,seg=26)=>M(new T.TubeGeometry(new T.CatmullRomCurve3(pts),seg,r,7),m,p);
/* 着物：身ごろ・えり・おび・そで */
const KI={
  kimono(c,w){const o=c.out,m=kire(w.a,w.b,w.pat,w.c,6,4),e=kire(w.eri||'#fff6e6','#fff');M(wrap(-PI,PI,-.86,.90,.052,44,16,.035),m,o);
    for(const s of[-1,1]){const L=[];for(let i=0;i<=9;i++){const t=i/9;L.push(surf(s*mix(2.6,s>0?-.42:-.02,t),mix(.93,s>0?.02:.18,Math.pow(t,1.4)),.066+(s>0?.012:0)))}const q=tube(L,.031,e,o);q.renderOrder=0}
    const ob=kire(w.obi,w.obi2||'#ffe7a8',w.op||'muji',0,8,3);M(wrap(-PI,PI,-.20,.14,.088,40,3),ob,o);M(wrap(-PI,PI,-.05,-.01,.098,40,1),std({color:w.himo||'#fff1c0',side:2}),o);
    const kn=M(NK.box(.26,.22,.1),ob,o,0,.62,-.42);for(const s of[-1,1])M(NK.box(.16,.2,.05),ob,o,s*.17,.62,-.42,0,0,s*.35);
    c.sl=c.arms.map(a=>{const s=M(new T.CylinderGeometry(.128,.205,.36,18,1,true),m,a,0,-.17,0);M(new T.TorusGeometry(.203,.013,6,20),e,a,0,-.35,0,PI/2);return s})},
  haori(c,w){const o=c.out,m=kire(w.a,w.b,w.pat,w.c,6,4),e=kire(w.eri||w.a,'#fff');M(wrap(.62,PI*2-.62,-.66,.90,.098,40,12,.05),m,o);for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const t=i/8;L.push(surf(s*mix(2.5,.60,Math.min(1,t*1.8)),mix(.93,-.64,Math.pow(t,1.3)),.108))}tube(L,.027,e,o)}
    c.arms.forEach(a=>M(new T.CylinderGeometry(.15,.225,.30,18,1,true),m,a,0,-.145,0))},
  kake(c,w){const o=c.out,m=kire(w.a,w.b,w.pat,w.c,4,4);M(wrap(-.78,.78,-.72,-.06,.112,20,8,.03),m,o);M(wrap(-PI,PI,-.08,-.02,.108,40,1),std({color:w.b,side:2}),o);if(w.ji){const[k,g]=NK.cv(128,128);g.fillStyle=w.jc||'#fff6e0';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.fillStyle=w.a;g.font='700 74px "NK Kiwi",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(w.ji,64,68);const t=NK.tex(k);const p=M(new T.PlaneGeometry(.25,.25),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.9}),o,0,.415,.474,-.10)}},
  hachimaki(c,w){const m=kire(w.a,w.b||'#fff',w.pat,0,14,1),h=c.hat,r=M(new T.TorusGeometry(.418,.043,8,34),m,h,0,.285,-.01,PI/2-.10);r.scale.set(1.08,1.06,1.15);const k=M(new T.SphereGeometry(.052,10,8),m,h,.33,.27,.30);for(const s of[-1,1]){const l=M(new T.ConeGeometry(.055,.19,6),m,h,.40+s*.02,.27+s*.075,.31,0,.5,s*-1.0-1.57+(s>0?.6:2.5));l.scale.z=.45}},
  kasa(c){/* 背中にかけた、すげ笠 */const o=c.out,[k,g]=NK.cv(256,64);g.fillStyle='#d9b36a';g.fillRect(0,0,256,64);for(let i=0;i<220;i++){g.globalAlpha=NK.rnd(.1,.45);g.fillStyle=NK.rnd()<.6?'#8a6428':'#ffe9b0';g.fillRect(NK.rnd(256),0,NK.rnd(1,2.4),64)}const m=std({map:NK.tex(k,3,1),side:2,roughness:1});const u=M(new T.ConeGeometry(.52,.30,34,1,true),m,o,0,.80,-.52,-PI/2-.18);M(new T.TorusGeometry(.52,.016,6,36),std({color:'#8a5a24'}),o,0,.773,-.372,-.18);const L=[];for(let i=0;i<=8;i++)L.push(surf(mix(2.7,-.5,i/8),mix(.86,.32,i/8),.10));tube(L,.014,std({color:'#c8372f'}),o)},
  eri(c,w){/* 首にまく布 */const m=yarn(w.a,w.b,12,2);M(new T.TorusGeometry(.275,.082,10,28),m,c.out,0,.965,.03,PI/2+.12);M(new T.CylinderGeometry(.06,.095,.36,10),m,c.out,.15,.76,.40,-.18,0,.2)},
  hana(c,w){const h=c.hat,g=new T.Group();g.position.set(w.x??.33,.33,.20);g.rotation.set(-.25,.55,-.2);h.add(g);for(let k=0;k<5;k++){const p=M(new T.SphereGeometry(.074,12,8),std({color:w.a}),g,Math.cos(k*1.257)*.082,S(k*1.257)*.082,0);p.scale.z=.38}M(new T.SphereGeometry(.038,10,8),std({color:'#ffd257'}),g,0,0,.03);for(let i=0;i<3;i++)M(new T.SphereGeometry(.026,8,6),std({color:w.a}),g,.09,-.13-i*.055,.02)},
  zukin(c,w){/* 語り部の、肩かけ */const m=kire(w.a,w.b,w.pat,0,7,3);M(wrap(-PI,PI,.42,.93,.125,40,6,.05),m,c.out);for(const s of[-1,1])M(new T.ConeGeometry(.085,.26,8),m,c.out,s*.05,.70,.46,-.1,0,s*.35).scale.z=.5},
  kanmuri(c){/* 池の主：銀のかんむり・青い玉・羽衣 */const h=c.hat,g=std({color:'#f0d27a',metalness:1,roughness:.22,envMap:NK.env,envMapIntensity:1.3}),j=new T.MeshStandardMaterial({color:'#46b8e8',roughness:.06,metalness:.1,envMap:NK.env,envMapIntensity:1.6,emissive:'#0b5a86',emissiveIntensity:.7});const r=M(new T.TorusGeometry(.405,.024,8,40),g,h,0,.335,-.02,PI/2-.16);r.scale.set(1.05,1.04,1);for(let i=0;i<5;i++){const a=(i-2)*.36,y=.40+(i===2?.16:i%2?.09:.03);const k=M(new T.ConeGeometry(.05,i===2?.36:.24,4),g,h,S(a)*.42,y,Math.cos(a)*.40-.01,-.1,a,0);k.scale.z=.35}M(new T.SphereGeometry(.058,16,12),j,h,0,.435,.425);for(const s of[-1,1]){const t=M(new T.SphereGeometry(.032,10,8),j,h,s*.40,.22,.20);t.scale.y=1.7}
    const v=new T.MeshStandardMaterial({color:'#bfeaff',transparent:true,opacity:.62,side:2,roughness:.35,emissive:'#3f9ccc',emissiveIntensity:.25,depthWrite:false}),L=[];for(let i=0;i<=16;i++){const a=mix(-1.25,1.25,i/16);L.push(new T.Vector3(S(a)*.86,.62+Math.cos(a)*1.05+(Math.abs(a)>1?-.2*(Math.abs(a)-1):0),-.36-.1*Math.cos(a)))}const cu=new T.CatmullRomCurve3(L),P=[],I=[];for(let i=0;i<=48;i++){const p=cu.getPoint(i/48),w=.085+.03*S(i*.7);P.push(p.x*(1-w*.5),p.y-w,p.z,p.x*(1+w*.5),p.y+w,p.z+.08);if(i<48){const a=i*2;I.push(a,a+1,a+2,a+2,a+1,a+3)}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();c.hago=M(q,v,c.out)},
  karasu(c){/* カラス役：くちばしの帽子・黒い羽 */const o=c.out,h=c.hat,b=kire('#23242e','#3b4664','uroko',0,9,7),k=std({color:'#1b1c25',roughness:.6,side:2}),y=std({color:'#f0a52a',roughness:.45});M(wrap(-PI,PI,-.80,.92,.07,44,16,.05),b,o);
    const cp=M(new T.SphereGeometry(.44,26,12,0,PI*2,0,PI*.36),k,h,0,.075,-.03,-.12);cp.scale.set(1.04,1.02,1.04);const be=M(new T.ConeGeometry(.165,.50,16),y,h,0,.405,.50,PI/2+.24);be.scale.set(1.15,1,.62);for(const s of[-1,1]){M(new T.SphereGeometry(.052,12,10),std({color:'#fffdf4',roughness:.3}),h,s*.17,.475,.325);M(new T.SphereGeometry(.027,10,8),std({color:'#111',roughness:.2}),h,s*.178,.485,.372)}for(let i=0;i<3;i++){const f=M(new T.ConeGeometry(.045,.24,6),k,h,(i-1)*.07,.61,-.02,-.25,0,-(i-1)*.45);f.scale.z=.4}
    const sh=new T.Shape();sh.moveTo(0,.04);sh.lineTo(.16,0);for(let i=0;i<5;i++){const x=.17-.0*i,yy=-.12-i*.105;sh.quadraticCurveTo(x+.17-i*.012,yy+.02,x+.10-i*.03,yy-.075);sh.lineTo(x-.02-i*.018,yy-.03)}sh.lineTo(-.04,-.60);sh.lineTo(-.05,0);const g=new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false});c.arms.forEach((a,i)=>{const s=i?1:-1,w=M(g,b,a,s*.06,.03,-.03);w.scale.x=s;w.material=b;M(new T.CylinderGeometry(.125,.135,.30,14,1,true),b,a,0,-.15,0)});M(wrap(-1.0,1.0,-.62,.60,.085,20,8),kire('#4a4f63','#6b7390','uroko',0,9,7),o)},
  megane(c){const m=std({color:'#3a2a1c',roughness:.4});for(const s of[-1,1])M(new T.TorusGeometry(.142,.014,8,28),m,c.hat,s*.205,.035,.515,0,s*.24);M(new T.CylinderGeometry(.012,.012,.12,6),m,c.hat,0,.055,.555,0,0,PI/2)},
  boshi(c,w){/* 学者の帽子 */const m=std({color:w.a,roughness:.8});const h=c.hat;const b=M(new T.CylinderGeometry(.20,.25,.24,20),m,h,0,.50,-.03,-.06);M(new T.TorusGeometry(.25,.022,6,26),std({color:w.b}),h,0,.395,-.025,PI/2-.06);M(NK.box(.12,.28,.03),m,h,0,.60,-.24,.35)},
  mon(c,w){/* 背と胸の、丸い紋 */const[k,g]=NK.cv(128,128);g.fillStyle='#fff6e0';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.fillStyle=w.a;g.font='700 76px "NK Kiwi",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(w.ji,64,68);const p=M(new T.PlaneGeometry(.17,.17),new T.MeshStandardMaterial({map:NK.tex(k),transparent:true}),c.out,.235,.79,.405,-.12,.55)}
};
NK.KI=KI;NK.KH={surf,wrap,kire,tube,M,std,yarn,cloth,hex,n3,m3};
NK.wear=(c,list)=>{c.thigh.forEach(t=>t.visible=false);for(const[k,w]of list)KI[k](c,w||{});c.out.visible=c.hat.visible=true;c.furBody.uniforms.uLen.value=.02;for(const g of[c.out,c.hat]){g.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=false}});NK.fuse(g,[c.hago])}};
NK.makeCats=()=>{const cats=NK.cats={};for(const[r,co]of[['boss','kurokiji'],['chatora','chatora'],['kuro','kuro'],['shiro','shiro'],['mike','mike'],['hachi','hachi'],['sabi','sabi'],['siam','siam'],['saba','sabatora'],['hai','hai'],['chashiro','shirocha'],['koge','koge']]){const c=new NK.Cat(co,r);c.ny=new T.Group();c.nySl=[];cats[r]=c}
  /* すす汚れ */
  const s=cats.shiro;s.setSoot=v=>{for(const m of[s.furHead,s.furBody,...s.furEar])m.color.setScalar(1);const k=mix(1,.02,v);s.furHead.color.setRGB(k,k,k);s.furBody.color.setRGB(k,k,k);s.lidMat.color.set(v>.5?'#2a2728':'#efe3d6');s.furEar.forEach(m=>m.color.setRGB(k,k*.98,k*.95));s.armMesh[0].material.color.setRGB(k,k,k);s.footMesh[0].material.color.setRGB(k,k,k);s.tail.material.color.setRGB(k,k,k);s.out.traverse(o=>{if(o.material&&o.material.color){o.userData.c=o.userData.c||o.material.color.clone();o.material.color.copy(o.userData.c).multiplyScalar(mix(1,.1,v))}});s.hat.traverse(o=>{if(o.material&&o.material.color){o.userData.c=o.userData.c||o.material.color.clone();o.material.color.copy(o.userData.c).multiplyScalar(mix(1,.25,v))}})};
  NK.wearAll()};
/* 服・帽子・着物はつけない（素の猫の姿で統一） */
NK.setOutfit=()=>{for(const k in NK.cats){const c=NK.cats[k];c.out.visible=c.ny.visible=c.hat.visible=false;(c.sl||[]).concat(c.nySl).forEach(s=>s.visible=false)}};
/* 主人公の毛色を選んだら、その毛色の猫と入れ替える（役柄と衣装はそのまま） */
NK.setHero=key=>{const base={boss:'kurokiji',chatora:'chatora',kuro:'kuro',shiro:'shiro',mike:'mike',hachi:'hachi'};if(!COATS[key])key='kurokiji';for(const r in NK.cats)NK.cats[r].setCoat(r==='boss'?key:base[r]===key?'kurokiji':base[r])};
}
