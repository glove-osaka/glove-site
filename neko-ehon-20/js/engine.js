/* 描画の土台：時計・カメラ・質感づくり */
'use strict';
const NK={};
{
const T=THREE;
T.ColorManagement.legacyMode=false;
/* 全体の色を少し落ち着かせ、写真のような階調にする */
T.ShaderChunk.encodings_fragment+='\n{float l_=dot(gl_FragColor.rgb,vec3(.299,.587,.114));gl_FragColor.rgb=mix(vec3(l_),gl_FragColor.rgb,.94);}';
NK.calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7;
const rnd=NK.rnd=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
const clamp=NK.clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const mix=NK.mix=(a,b,t)=>a+(b-a)*t;
const smooth=NK.smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
/* 点数の文字どうしが重ならないように、上へずらす */
{let P=[];NK.pokasane=(p,e)=>{const n=performance.now();P=P.filter(q=>n-q.n<850);let x=p.x,y=p.y,b=1,i=0;while(b&&i++<6){b=0;for(const q of P)if(Math.abs(q.x-x)<105&&Math.abs(q.y-y)<34){y=q.y-36;b=1}}P.push({x,y,n});return{x,y:Math.max(70,y)}}}
/* 流れる景色は、端で急に消えたり出たりせず、小さくなって入れかわる */
NK.hashi=(g,lx=3.0,w=.35,y0,y1)=>{if(!g.s9)g.s9=g.scale.clone();let k=1-smooth(lx,lx+w,Math.abs(g.position.x));if(y1!==undefined)k*=smooth(y0,y0+.35,g.position.y)*(1-smooth(y1-.45,y1,g.position.y));g.scale.copy(g.s9).multiplyScalar(Math.max(.001,k));g.visible=k>.01};
NK.ease={lin:t=>t,io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3),in:t=>t*t,back:t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2),
  bounce:t=>{const n=7.5625,d=2.75;return t<1/d?n*t*t:t<2/d?n*(t-=1.5/d)*t+.75:t<2.5/d?n*(t-=2.25/d)*t+.9375:n*(t-=2.625/d)*t+.984375}};

/* ── 時計：場面が切り替わると古い待ちは自動で無効になる ── */
let jobs=[],run=0;NK.time=0;
NK.run=()=>run;NK.newRun=()=>{run++;jobs=jobs.filter(j=>j.keep)};
const job=(fn,keep)=>jobs.push({fn,keep});
NK.wait=s=>new Promise(r=>{let t=0;job(dt=>{t+=dt;if(t>=s){r();return true}})});
NK.tween=(d,fn,e='io')=>new Promise(r=>{let t=0;const f=NK.ease[e]||e;fn(f(0),0);job(dt=>{t+=dt;const k=Math.min(1,t/d);fn(f(k),k);if(k>=1){r();return true}})});
NK.until=(fn)=>new Promise(r=>job(dt=>{if(fn(dt)){r();return true}}));
NK.each=(fn,keep)=>{const j={fn,keep};jobs.push(j);return()=>{j.fn=()=>true}};
NK.tick=dt=>{NK.time+=dt;const now=jobs;jobs=[];const left=now.filter(j=>!j.fn(dt));jobs=left.concat(jobs)};

/* ── 描画 ── */
NK.init=canvas=>{
  const r=NK.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const s=NK.scene=new T.Scene();s.background=new T.Color('#0a1022');s.fog=new T.Fog('#1a1222',60,160);
  NK.camera=new T.PerspectiveCamera(34,1,.3,160);
  /* 真鍮の映り込み用の小さな環境 */
  const es=new T.Scene();es.background=new T.Color('#2a1c14');
  const add=(c,i,x,y,z,sx,sy)=>{const m=new T.Mesh(new T.PlaneGeometry(sx,sy),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
  add('#ffd9a0',7,3,6,4,4,2);add('#ff9a4a',3,-6,2,3,2,5);add('#8fb4ff',2,6,1,5,2,4);add('#5a3820',1.5,0,-6,0,14,14);add('#fff2d8',6,-2,4,7,1.2,1.2);add('#ffd9a8',1.5,0,1,8,8,6);
  const pm=new T.PMREMGenerator(r);NK.env=pm.fromScene(es,.03).texture;pm.dispose();
};
NK.dpr=()=>Math.min(devicePixelRatio||1,NK.quality===2?2:NK.quality===1?1.7:1.2);NK.quality=2;
NK.resize=()=>{const w=innerWidth,h=innerHeight;NK.renderer.setPixelRatio(NK.dpr());NK.renderer.setSize(w,h,false);NK.camera.aspect=w/h;NK.camera.updateProjectionMatrix()};

/* ── カメラ：見せたい範囲（幅w×高さh）が必ず画面に収まる距離を自動計算 ── */
const C=NK.cam={x:0,y:2,z:0,w:5,h:6,yaw:0,pitch:0,shake:0,follow:null,fs:4,sx:0};
const KEYS=['x','y','z','w','h','yaw','pitch'];
NK.shot=(to,d=1.6,e='io')=>{if(NK.fit)to=NK.fit(to);C.follow=null;const a={};KEYS.forEach(k=>a[k]=C[k]);C.id=(C.id||0)+1;const id=C.id;
  if(!d){Object.assign(C,to);return Promise.resolve()}
  return NK.tween(d,k=>{if(C.id!==id||C.follow)return;KEYS.forEach(q=>{if(to[q]!==undefined)C[q]=mix(a[q],to[q],k)})},e)};
NK.follow=(fn,o={},speed=4)=>{C.id=(C.id||0)+1;C.follow=fn;C.fs=speed;C.fo=o};
const tmp=new T.Vector3();
NK.pad={top:58,bottom:210};
NK.updateCam=dt=>{
  if(C.follow){const p=C.follow(),k=1-Math.exp(-C.fs*dt);C.x+=(p.x-C.x)*k;C.y+=(p.y-C.y)*k}
  const cam=NK.camera,W=innerWidth,H=innerHeight,P=NK.pad,t=Math.tan(cam.fov*Math.PI/360),use=Math.max(120,H-P.top-P.bottom);
  const d=Math.max(C.h*H/use/(2*t),C.w/(2*t*W/H));C.d=d;
  NK.furLOD&&NK.furLOD(H*NK.dpr()/(2*t*d));
  C.shake=0;/* 画面は揺らさない（見づらくなるため） */const ox=0,oy=0;
  tmp.set(Math.sin(C.yaw)*Math.cos(C.pitch),Math.sin(C.pitch),Math.cos(C.yaw)*Math.cos(C.pitch)).multiplyScalar(d);
  cam.position.set(C.x+tmp.x+ox,C.y+tmp.y+oy,C.z+tmp.z);cam.lookAt(C.x+ox*.5,C.y+oy*.5,C.z);
  cam.setViewOffset(W,H,0,(P.bottom-P.top)/2,W,H);cam.updateMatrixWorld();
};
NK.project=(v)=>{tmp.copy(v).project(NK.camera);return{x:(tmp.x+1)/2*innerWidth,y:(1-tmp.y)/2*innerHeight,z:tmp.z}};
/* 指の位置を、奥行きzの面の上の座標に直す */
NK.unproject=(px,py,z)=>{const v=new T.Vector3(px/innerWidth*2-1,1-py/innerHeight*2,.5).unproject(NK.camera),o=NK.camera.position,d=v.sub(o);const k=(z-o.z)/d.z;return new T.Vector3(o.x+d.x*k,o.y+d.y*k,z)};

/* ── 質感（すべてその場で描く。画像素材は使わない） ── */
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
NK.cv=cv;
const tex=NK.tex=(c,rx=1,ry=1)=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
NK.texDir=(fn,w=256,h=128)=>{const[c,g]=cv(w,h),im=g.createImageData(w,h),d=im.data;let i=0;
  for(let y=0;y<h;y++){const th=(y+.5)/h*Math.PI,st=Math.sin(th),ct=Math.cos(th);for(let x=0;x<w;x++){const p=(x+.5)/w*Math.PI*2,X=-Math.cos(p)*st,Z=Math.sin(p)*st;const o=fn(-Z,ct,X*-1*-1);d[i++]=o[0];d[i++]=o[1];d[i++]=o[2];d[i++]=255}}
  g.putImageData(im,0,0);return tex(c)};
const wood=(base,dark,n=1,vertical=false,size=512)=>{const[c,g]=cv(size,size);g.fillStyle=base;g.fillRect(0,0,size,size);const ph=size/n;
  for(let k=0;k<n;k++){const y0=k*ph,s=rnd(.86,1.1);g.save();g.beginPath();g.rect(0,y0,size,ph);g.clip();g.globalAlpha=Math.abs(s-1)*1.6;g.fillStyle=s<1?'#1c0d04':'#ffdba6';g.fillRect(0,y0,size,ph);
    for(let i=0;i<ph/2.2;i++){g.globalAlpha=rnd(.05,.3);g.strokeStyle=rnd()<.8?dark:'#e8bd86';g.lineWidth=rnd(.5,2.2);const y=y0+rnd(ph),a=rnd(1,5),f=rnd(PI2);g.beginPath();for(let x=0;x<=size;x+=16)g.lineTo(x,y+Math.sin(x/size*Math.PI*4+f)*a+Math.sin(x/size*Math.PI*2)*a);g.stroke()}
    if(rnd()<.5){const kx=rnd(40,size-40),ky=y0+ph*rnd(.3,.7);for(let r=1;r<9;r++){g.globalAlpha=.28;g.strokeStyle=dark;g.lineWidth=1.2;g.beginPath();g.ellipse(kx,ky,r*2.6,r*1.3,0,0,7);g.stroke()}}
    g.globalAlpha=.85;g.fillStyle='#140a05';g.fillRect(0,y0,size,2.5);g.globalAlpha=.3;g.fillStyle='#ffdca8';g.fillRect(0,y0+3,size,1.5);g.restore()}
  if(vertical){const[c2,g2]=cv(size,size);g2.translate(size,0);g2.rotate(Math.PI/2);g2.drawImage(c,0,0);return c2}return c};
const PI2=Math.PI*2;
const weave=(a,b,s=128,step=4)=>{const[c,g]=cv(s,s);g.fillStyle=a;g.fillRect(0,0,s,s);for(let y=0;y<s;y+=step)for(let x=0;x<s;x+=step){g.globalAlpha=rnd(.1,.45);g.fillStyle=((x+y)/step)%2?b:'#fff';g.fillRect(x,y,((x+y)/step)%2?step:step*.6,step*.5)}return c};
const knit=(a,b)=>{const[c,g]=cv(64,64);g.fillStyle=b;g.fillRect(0,0,64,64);g.strokeStyle=a;g.lineWidth=5.5;g.lineCap='round';for(let y=-8;y<72;y+=8)for(let x=0;x<64;x+=16){g.beginPath();g.moveTo(x+1,y);g.lineTo(x+8,y+7);g.lineTo(x+15,y);g.stroke()}return c};
const brick=()=>{const N=1024,[c,g]=cv(N,N);g.fillStyle='#6b6058';g.fillRect(0,0,N,N);const spk=(n,a,b,al,w,h,x=0,y=0)=>{for(let i=0;i<n;i++){g.globalAlpha=rnd(.03,al);g.fillStyle=rnd()<.5?a:b;g.fillRect(x+rnd(w),y+rnd(h),rnd(1,3.5),rnd(1,3))}g.globalAlpha=1};spk(26000,'#2c2622','#a89c8e',.3,N,N);
  for(let r=0;r<16;r++)for(let k=-1;k<8;k++){const x=k*128+(r%2)*64+rnd(-2,2),y=r*64+rnd(-1.5,1.5),w=128-9,h=64-10;const hu=rnd(10,24),li=rnd(20,38),sa=rnd(18,34);const e=()=>rnd(-2.6,2.6);g.beginPath();const P=[];for(let i=0;i<=10;i++)P.push([x+5+w*i/10,y+5+e()]);for(let i=1;i<=4;i++)P.push([x+5+w+e(),y+5+h*i/4]);for(let i=9;i>=0;i--)P.push([x+5+w*i/10,y+5+h+e()]);for(let i=3;i>0;i--)P.push([x+5+e(),y+5+h*i/4]);P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.save();g.fillStyle='rgba(20,12,8,.55)';g.translate(2,3.5);g.fill();g.translate(-2,-3.5);g.fillStyle=`hsl(${hu},${sa}%,${li}%)`;g.fill();g.clip();
    for(let i=0;i<7;i++){const q=g.createRadialGradient(0,0,0,0,0,1),R=rnd(14,52);q.addColorStop(0,rnd()<.55?'rgba(18,10,8,.42)':`hsla(${hu+6},30%,${li+16}%,.42)`);q.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(x+rnd(w),y+rnd(h));g.scale(R,R*rnd(.4,.9));g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
    spk(170,'#120a07','#cdb7a2',.34,w+8,h+8,x,y);g.globalAlpha=.3;g.fillStyle='#e8d2ba';g.fillRect(x,y+5,w+8,1.6);g.restore();g.globalAlpha=1}
  for(let i=0;i<16;i++){const x=rnd(N),y=rnd(N),R=rnd(80,240),q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,rnd()<.6?'rgba(12,8,6,.26)':'rgba(214,190,160,.12)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,N,N)}return c};
const metal=()=>{const[c,g]=cv(512,512);g.fillStyle='#b4b4b4';g.fillRect(0,0,512,512);for(let i=0;i<130;i++){const x=rnd(512),y=rnd(512),R=rnd(12,90),q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,rnd()<.6?'rgba(40,30,22,.22)':'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(120,120,120,0)');g.fillStyle=q;g.fillRect(0,0,512,512)}g.lineCap='round';for(let i=0;i<420;i++){g.globalAlpha=rnd(.04,.2);g.strokeStyle=rnd()<.5?'#2a2018':'#fff';g.lineWidth=rnd(.4,1.3);const x=rnd(512),y=rnd(512),a=rnd(6.28),l=rnd(5,46);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}for(let i=0;i<900;i++){g.globalAlpha=rnd(.05,.3);g.fillStyle='#1c140e';g.fillRect(rnd(512),rnd(512),rnd(1,2.4),rnd(1,2.4))}g.globalAlpha=1;return c};
NK.draw={wood,weave,knit,brick,metal};
/* 丸い光・煙の絵 */
const glowCv=(st)=>{const[c,g]=cv(128,128),r=g.createRadialGradient(64,64,0,64,64,64);st.forEach(([p,col])=>r.addColorStop(p,col));g.fillStyle=r;g.fillRect(0,0,128,128);return c};
NK.makeTextures=()=>{
  NK.glowTex=tex(glowCv([[0,'rgba(255,255,255,1)'],[.12,'rgba(255,240,205,.85)'],[.35,'rgba(255,190,100,.28)'],[1,'rgba(255,150,60,0)']]));
  NK.softTex=tex(glowCv([[0,'rgba(255,255,255,1)'],[.5,'rgba(255,255,255,.5)'],[1,'rgba(255,255,255,0)']]));
  const[c,g]=cv(128,128);for(let i=0;i<46;i++){const a=rnd(PI2),d=rnd(30),x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=rnd(12,28);const q=g.createRadialGradient(x-r*.2,y-r*.3,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.7,'rgba(215,210,212,.22)');q.addColorStop(1,'rgba(200,195,200,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}NK.puffTex=tex(c);
};
NK.glow=(color,size,op=1)=>{const s=new T.Sprite(new T.SpriteMaterial({map:NK.glowTex,color,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:op,fog:false}));s.scale.setScalar(size);return s};

/* ── 動かない物は質感ごとに一つへまとめ、軽くする ── */
NK.Batch=class{
  constructor(){this.m=new Map()}
  add(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,col='#fff',s){const g=geo.index?geo.toNonIndexed():geo.clone();const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),s?new T.Vector3(...s):new T.Vector3(1,1,1));g.applyMatrix4(m);
    const n=g.attributes.position.count,c=new T.Color(col),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));
    if(!this.m.has(mat))this.m.set(mat,[]);this.m.get(mat).push(g);return this}
  build(parent,cast=true){for(const[mat,gs]of this.m){const o=new T.BufferGeometry();for(const k of['position','normal','uv','color']){const sz=k==='uv'?2:3;let n=0;gs.forEach(g=>n+=g.attributes.position.count);const a=new Float32Array(n*sz);let p=0;gs.forEach(g=>{a.set(g.attributes[k].array,p);p+=g.attributes.position.count*sz});o.setAttribute(k,new T.BufferAttribute(a,sz))}
      const me=new T.Mesh(o,mat);me.castShadow=cast&&!mat.transparent;me.receiveShadow=true;parent.add(me)}this.m.clear()}
};
/* 動かない部品どうしを、質感ごとに一つへまとめる（描く回数を減らして、なめらかにする） */
NK.fuse=(g,skip=[])=>{const by=new Map();for(const o of g.children){if(!o.isMesh||o.isInstancedMesh||o.children.length||o.geometry.isInstancedBufferGeometry||skip.includes(o)||!o.visible||o.renderOrder)continue;const k=o.material.uuid+o.castShadow;if(!by.has(k))by.set(k,[]);by.get(k).push(o)}
  for(const L of by.values()){if(L.length<2)continue;const D={position:[],normal:[],uv:[],color:[]};let n=0;const gs=L.map(o=>{o.updateMatrix();const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrix);n+=q.attributes.position.count;return q});const out=new T.BufferGeometry();for(const[k,z]of[['position',3],['normal',3],['uv',2],['color',3]]){const a=new Float32Array(n*z);if(k==='color')a.fill(1);let p=0;for(const q of gs){if(q.attributes[k])a.set(q.attributes[k].array,p);p+=q.attributes.position.count*z}out.setAttribute(k,new T.BufferAttribute(a,z))}
    const m=new T.Mesh(out,L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;L.forEach(o=>g.remove(o));g.add(m)}};
/* 木箱など：面の大きさに合わせて木目を貼る箱 */
NK.box=(w,h,d,u=.25)=>{const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<uv.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i));const a=nx>.5?d:w,b=ny>.5?d:h;uv.setXY(i,uv.getX(i)*a*u,uv.getY(i)*b*u)}return g};
}
