/* 飛び出す絵本：机・本・ページめくり・立ち上がる紙の景色 */
'use strict';
{
const T=THREE,{mix,clamp,rnd,smooth,tween,wait}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos;
const W=6.6,D=5.0;/* ページの幅と、奥行き（＝立ったページの高さ） */
const B=NK.B={W,D,pops:[],cur:null};
let scene,hemi,key,lamp,moonL,floor,back,flipF,flipB,cover,backG,papM,book;

/* ── 紙 ── */
const grain=()=>{const[c,g]=NK.cv(256,256);g.fillStyle='#f4f4f4';g.fillRect(0,0,256,256);for(let i=0;i<5200;i++){g.globalAlpha=rnd(.03,.16);g.fillStyle=rnd()<.5?'#8d8d8d':'#fff';g.fillRect(rnd(256),rnd(256),rnd(1,5),rnd(.6,1.6))}for(let i=0;i<90;i++){g.globalAlpha=rnd(.05,.18);g.strokeStyle='#777';g.lineWidth=.7;const x=rnd(256),y=rnd(256),a=rnd(6.3);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Co(a)*9,y+S(a)*9,x+Co(a+.8)*17,y+S(a+.8)*17);g.stroke()}g.globalAlpha=1;return c};
/* 形づくり */
const poly=(p,cl=true)=>{const s=new T.Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));if(cl)s.closePath();return s};
const curve=(p)=>{/* なめらかに閉じた形 */const s=new T.Shape(),n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];const q=m(p[n-1],p[0]);s.moveTo(...q);for(let i=0;i<n;i++)s.quadraticCurveTo(...p[i],...m(p[i],p[(i+1)%n]));return s};
const circ=(r,k=1)=>{const s=new T.Shape();s.absellipse(0,0,r,r*k,0,PI*2);return s};
const cloud=(w,h,n=7)=>{/* もこもこ */const s=new T.Shape(),P=[];for(let i=0;i<n;i++){const a=i/n*PI*2+.3;P.push([Co(a)*w,S(a)*h])}const mid=i=>P[(i+n)%n];s.moveTo(...mid(0));for(let i=0;i<n;i++){const a=mid(i),b=mid(i+1),cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,l=Math.hypot(cx/w,cy/h)||1,k=.52;s.quadraticCurveTo(cx+cx/l*k,cy+cy/l*k,...b)}return s};
const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2;s.moveTo(x+r,0);s.lineTo(x+w-r,0);s.quadraticCurveTo(x+w,0,x+w,r);s.lineTo(x+w,h-r);s.quadraticCurveTo(x+w,h,x+w-r,h);s.lineTo(x+r,h);s.quadraticCurveTo(x,h,x,h-r);s.lineTo(x,r);s.quadraticCurveTo(x,0,x+r,0);return s};
B.sh={poly,curve,circ,cloud,rr};
const TH=.045;
/* 飛び出す部品：根もとを軸に、手前へ倒れた形から立ち上がる */
class Pop{
  constructor(x,z,o={}){this.g=new T.Group();this.g.position.set(x,o.y||0,z);this.in=new T.Group();this.in.rotation.y=o.ry||0;this.in.scale.setScalar(o.s||1);this.g.add(this.in);this.b=new NK.Batch();this.k=0;this.delay=o.d||0;this.hang=o.hang;this.o=o;this.sway=o.sway||0;this.ph=rnd(6)}
  add(sh,col,x=0,y=0,z=0,o={}){const g=new T.ExtrudeGeometry(sh,{depth:o.t||TH,bevelEnabled:!o.flat,bevelSize:.010,bevelThickness:.010,bevelSegments:1,curveSegments:o.seg||9});this.b.add(g,o.m||papM,x,y,z,o.rx||0,o.ry||0,o.r||0,col,o.s?[o.s,o.s,1]:undefined);return this}
  geo(g,col,x,y,z,rx=0,ry=0,rz=0,m){this.b.add(g,m||papM,x,y,z,rx,ry,rz,col);return this}
  done(G){this.b.build(this.in);G.add(this.g);B.pops.push(this);this.set(0);return this}
  set(k){this.k=k;const h=clamp(k,0,1.2);if(this.hang){this.g.position.y=(this.o.y||0)+(1-Math.min(1,k))*3.2;this.g.visible=k>.01;this.g.scale.y=1;return}this.g.rotation.x=(1-h)*PI/2;this.in.scale.z=(this.o.s||1)*Math.max(.02,Math.min(1,h*1.4));this.g.visible=k>.004}
}
B.pop=(G,x,z,o,f)=>{const p=new Pop(x,z,o);f(p);return p.done(G)};
/* 灯りのともる紙（窓など） */
const litM=(col,i=1)=>new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:i,roughness:1,vertexColors:false});
B.litM=litM;

/* ── よく使う部品 ── */
const K=B.kit={
  tree(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,sway:.012,...o},p=>{p.add(poly([[-.10,0],[.12,0],[.07,.9],[-.05,.9]]),c[3]||'#7a4f30',0,0,0);p.add(cloud(.50,.44,7),c[0],0,1.22,-.05);p.add(cloud(.38,.32,6),c[1],-.16,1.12,.05);p.add(cloud(.27,.23,6),c[2],.20,1.36,.11)})},
  pine(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,sway:.010,...o},p=>{p.add(poly([[-.07,0],[.07,0],[.05,.5],[-.05,.5]]),c[3]||'#5b3d28');for(let i=0;i<4;i++){const w=.58-i*.125,y=.32+i*.40;p.add(poly([[-w,y],[-w*.62,y+.05],[-w*.34,y-.04],[0,y+.05],[w*.34,y-.04],[w*.62,y+.05],[w,y],[.05,y+.66],[-.05,y+.66]]),c[i%3],0,0,.05*i-.04)}})},
  house(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,...o},p=>{const L=o.lit;p.add(rr(1.5,1.0,.03),c[0]);p.add(rr(.44,.68,.05),c[3]||'#6b4630',-.32,0,.05);p.add(rr(.36,.6,.03),'#efe0c0',-.32,.03,.085);p.add(rr(.03,.6,.01),c[3]||'#6b4630',-.32,.03,.12);p.add(rr(.46,.36,.04),c[3]||'#6b4630',.36,.38,.05);p.add(rr(.36,.26,.02),'#ffd98a',.36,.43,.09,{m:L?B.mado:papM});p.add(rr(.03,.26,.01),c[3]||'#6b4630',.36,.43,.12);p.add(rr(.36,.03,.01),c[3]||'#6b4630',.36,.55,.12);
    /* かやぶき屋根 */p.add(poly([[-1.02,.88],[1.02,.88],[.52,1.78],[-.52,1.78]]),c[1],0,0,.07);for(let i=0;i<3;i++)p.add(poly([[-1.05+i*.16,.86+i*.28],[1.05-i*.16,.86+i*.28],[.96-i*.16,1.04+i*.28],[-.96+i*.16,1.04+i*.28]]),i%2?c[1]:c[2],0,0,.115);p.add(rr(1.2,.15,.06),c[3]||'#6b4630',0,1.72,.09);for(const q of[-.36,0,.36])p.add(rr(.09,.30,.03),c[3]||'#6b4630',q,1.66,.13)})},
  grass(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,sway:.03,...o},p=>{for(let i=0;i<9;i++){const a=(i-4)*.10,h=.26+.2*S(i*2.3+1)*S(i*2.3+1);p.add(poly([[a-.045,0],[a+.045,0],[a+a*.6,h]]),c[i%c.length],0,0,(i%3)*.04)}})},
  reed(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,sway:.028,...o},p=>{for(let i=0;i<5;i++){const a=(i-2)*.13,h=.95+.34*S(i*1.9+.4);p.add(poly([[a-.018,0],[a+.018,0],[a+a*.35+.012,h],[a+a*.35-.012,h]]),c[0],0,0,(i%2)*.05);p.add(circ(.050,2.6),c[1],a+a*.35,h+.06,(i%2)*.05);p.add(poly([[a,0],[a+.05,0],[a+(i%2?-.32:.34),h*.72]]),c[2]||c[0],0,0,.03)}})},
  rock(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,...o},p=>{p.add(curve([[-.6,0],[-.55,.34],[-.12,.56],[.36,.42],[.62,.12],[.55,-.05]]),c[0]);p.add(curve([[-.30,0],[-.26,.22],[.06,.34],[.34,.14],[.30,-.04]]),c[1],.12,0,.06)})},
  kumo(G,x,y,z,s,c,o={}){return B.pop(G,x,z,{y,hang:1,s,...o},p=>{p.add(cloud(.62,.20,8),c[0]);p.add(cloud(.38,.13,7),c[1]||c[0],.22,-.10,.06);const h=(5.0-y)/s-.2;p.add(poly([[-.006,0],[.006,0],[.006,h],[-.006,h]]),'#d8cdb4',0,.2,.02)})},
  hana(G,x,z,s,c,o={}){return B.pop(G,x,z,{s,sway:.03,...o},p=>{for(let i=0;i<3;i++){const a=(i-1)*.24,h=.34+.13*(i%2);p.add(poly([[a-.012,0],[a+.012,0],[a+.012,h],[a-.012,h]]),'#5d8a48');for(let k=0;k<5;k++)p.add(circ(.058),c[i%c.length],a+Co(k*1.257)*.066,h+S(k*1.257)*.066,.03);p.add(circ(.04),'#ffe08a',a,h,.07)}})}
};

/* ── 小道具（紙ではなく、立体） ── */
const fishGeo=()=>{const pts=[];for(let i=0;i<=22;i++){const t=i/22;pts.push(new T.Vector2(Math.max(.002,.20*Math.pow(S(Math.pow(t,.72)*PI),.8)*(1-.25*t)+(t>.93?.0:.0)),t*1.0-.5))}const g=new T.LatheGeometry(pts,24);g.rotateZ(PI/2);g.scale(1,1.12,.62);return g};
const fin=(p)=>new T.ExtrudeGeometry(curve(p),{depth:.028,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:8});
const uroko=(a,b)=>{const[c,g]=NK.cv(256,256);g.fillStyle=a;g.fillRect(0,0,256,256);for(let y=0;y<17;y++)for(let x=-1;x<9;x++){const X=x*32+(y%2)*16,Y=y*16;const q=g.createRadialGradient(X+16,Y+2,2,X+16,Y+2,18);q.addColorStop(0,a);q.addColorStop(.8,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.arc(X+16,Y+2,17,0,PI);g.fill()}return NK.tex(c,2,2)};
B.sakana=(kind,s=1)=>{const kin=kind==='kin',gin=kind==='gin',g=new T.Group(),a=kin?'#ffd04a':gin?'#e6edf4':'#8c97a3',b=kin?'#b36c08':gin?'#7f92a6':'#46505c';
  const m=new T.MeshStandardMaterial({map:uroko(a,b),metalness:kin||gin?.85:.35,roughness:kin||gin?.24:.45,envMap:NK.env,envMapIntensity:kin||gin?1.35:.6,emissive:kin?'#6b3c00':gin?'#28333f':'#000',emissiveIntensity:.42}),f=new T.MeshStandardMaterial({color:kin?'#f7b32c':gin?'#c3d2e0':'#5d6874',metalness:kin||gin?.8:.2,roughness:.3,envMap:NK.env,envMapIntensity:1.2,side:2,emissive:kin?'#6b3c00':'#000',emissiveIntensity:.4});
  const add=(q,mm,x,y,z,rz=0)=>{const o=new T.Mesh(q,mm);o.position.set(x,y,z);o.rotation.z=rz;o.castShadow=true;g.add(o);return o};add(fishGeo(),m,0,0,0);
  add(fin([[.04,0],[-.12,.05],[-.30,.27],[-.22,.03],[-.22,-.03],[-.30,-.27],[-.12,-.05]]),f,-.44,0,-.014);
  if(kind!=='nibo'){add(fin([[.20,.0],[.04,.22],[-.24,.18],[-.26,.02]]),f,.0,.17,-.014);add(fin([[.05,0],[-.12,-.17],[-.20,-.05]]),f,.0,-.18,-.014)}
  const w=new T.MeshStandardMaterial({color:'#fff',roughness:.2}),k=new T.MeshStandardMaterial({color:'#15110f',roughness:.1});for(const q of[-1,1]){const e=add(new T.SphereGeometry(kind==='nibo'?.042:.05,12,10),w,.335,.045,q*.083);const p=add(new T.SphereGeometry(.028,10,8),k,.348,.047,q*.112)}
  if(kind==='nibo')g.children[0].scale.y=.72;g.scale.setScalar(s);return g};
/* 竹のざる（口が上） */
B.zaru=()=>{const[c,g]=NK.cv(128,64);g.fillStyle='#b98544';g.fillRect(0,0,128,64);for(let y=0;y<8;y++)for(let x=0;x<16;x++){g.fillStyle=(x+y)%2?'#e6bd77':'#c9954f';g.fillRect(x*8+1,y*8+1,7,6)}const m=new T.MeshStandardMaterial({map:NK.tex(c,3,2),side:2,roughness:.9}),G=new T.Group(),P=[];for(let i=0;i<=10;i++){const a=i/10*PI/2;P.push(new T.Vector2(.02+.60*S(a),.34*(1-Co(a))))}const o=new T.Mesh(new T.LatheGeometry(P,34),m);o.castShadow=o.receiveShadow=true;G.add(o);const r=new T.Mesh(new T.TorusGeometry(.62,.036,8,40).rotateX(PI/2),new T.MeshStandardMaterial({color:'#a8722f',roughness:.8}));r.position.y=.34;r.castShadow=true;G.add(r);return G};
/* ひなどり */
B.hina=()=>{const g=new T.Group(),k=new T.MeshStandardMaterial({color:'#2c2e3b',roughness:1}),y=new T.MeshStandardMaterial({color:'#f5b433',roughness:.5}),w=new T.MeshStandardMaterial({color:'#fff',roughness:.3}),b=new T.MeshStandardMaterial({color:'#111',roughness:.2});const add=(q,m,x,yy,z,rx=0,rz=0)=>{const o=new T.Mesh(q,m);o.position.set(x,yy,z);o.rotation.set(rx,0,rz);o.castShadow=true;g.add(o);return o};add(new T.SphereGeometry(.15,18,14),k,0,.15,0).scale.y=1.06;const be=add(new T.ConeGeometry(.042,.11,8),y,0,.17,.175,PI/2);for(const s of[-1,1]){add(new T.SphereGeometry(.036,10,8),w,s*.06,.21,.115);add(new T.SphereGeometry(.019,8,6),b,s*.062,.212,.145);add(new T.SphereGeometry(.07,10,8),k,s*.135,.13,0).scale.set(.45,1,.8)}for(let i=0;i<3;i++)add(new T.ConeGeometry(.014,.09,5),k,(i-1)*.025,.33,0,0,-(i-1)*.4);g.k=0;return g};

/* ── 絵を描く（切り紙を重ねたような、空と地面） ── */
const PX=1024,PY=Math.round(1024*D/W),U=PX/W;
const canv=f=>{const[c,g]=NK.cv(PX,PY);f(g);g.globalCompositeOperation='multiply';g.globalAlpha=.55;const p=g.createPattern(B.gr,'repeat');g.fillStyle=p;g.fillRect(0,0,PX,PY);g.globalCompositeOperation='source-over';g.globalAlpha=1;/* とじ目の影 */return c};
const cut=(g,col,f,b=16,al=.30)=>{g.save();g.shadowColor=`rgba(20,14,30,${al})`;g.shadowBlur=b;g.shadowOffsetY=5;g.fillStyle=col;g.beginPath();f(g);g.fill();g.restore()};
const hill=(g,col,y,a,n,ph=0,b)=>cut(g,col,q=>{q.moveTo(-40,PY+40);for(let x=-40;x<=PX+40;x+=8)q.lineTo(x,y+S(x/PX*PI*2*n+ph)*a+S(x/PX*PI*2*n*2.3+ph*2)*a*.3);q.lineTo(PX+40,PY+40)},b);
const sky=(g,a)=>{const q=g.createLinearGradient(0,0,0,PY);a.forEach((c,i)=>q.addColorStop(i/(a.length-1),c));g.fillStyle=q;g.fillRect(0,0,PX,PY)};
const stars=(g,n,h,c='#fff6d8')=>{for(let i=0;i<n;i++){const x=rnd(PX),y=rnd(h),r=rnd(1.2,4.2);g.globalAlpha=rnd(.4,1);g.fillStyle=c;g.beginPath();if(r>3)for(let k=0;k<8;k++){const a=k/8*PI*2,q=k%2?r*.7:r*2.3;g.lineTo(x+Co(a)*q,y+S(a)*q)}else g.arc(x,y,r*.8,0,7);g.fill()}g.globalAlpha=1};
const tsuki=(g,x,y,r,c='#ffe9a6')=>{for(let i=4;i>0;i--){g.globalAlpha=.07;g.fillStyle=c;g.beginPath();g.arc(x,y,r+i*r*.32,0,7);g.fill()}g.globalAlpha=1;cut(g,c,q=>q.arc(x,y,r,0,7),24,.2);g.globalAlpha=.16;g.fillStyle='#c78f3a';for(const[a,b,d]of[[-.3,-.2,.2],[.28,.12,.26],[-.12,.42,.15]]){g.beginPath();g.arc(x+a*r,y+b*r,d*r,0,7);g.fill()}g.globalAlpha=1};
const seig=(g,col,y0,y1,s=34)=>{g.strokeStyle=col;g.lineWidth=2.4;for(let j=0;y0+j*s*.5<y1;j++)for(let x=-s;x<PX+s;x+=s*2)for(const r of[s*.95,s*.62,s*.3]){g.beginPath();g.arc(x+(j%2)*s,y0+j*s*.5+s,r,PI,0);g.stroke()}};
const fuchi=(g,c)=>{/* ページの飾り枠 */g.strokeStyle=c;g.lineWidth=5;g.strokeRect(20,20,PX-40,PY-40);g.lineWidth=1.8;g.strokeRect(31,31,PX-62,PY-62)};
const ground=(g,a,b,n=60)=>{sky(g,[a,b]);for(let i=0;i<n;i++){g.globalAlpha=rnd(.05,.16);g.fillStyle=rnd()<.5?'#fff':'#000';g.beginPath();g.ellipse(rnd(PX),rnd(PY),rnd(12,70),rnd(4,16),0,0,7);g.fill()}g.globalAlpha=1};
const X=x=>(x+W/2)*U,Z=z=>z*U;/* 地面の座標 → 絵の座標 */
const pond=(g,cx,cz,rx,rz,c)=>{const e=(k,col,b)=>cut(g,col,q=>{for(let i=0;i<=60;i++){const a=i/60*PI*2,r=k*(1+.05*S(a*3+1)+.035*S(a*5));q.lineTo(X(cx)+Co(a)*rx*U*r,Z(cz)+S(a)*rz*U*r)}},b);e(1.10,c[0],18);e(1,c[1],10);e(.80,c[2],6);e(.54,c[3],4);g.save();g.beginPath();g.ellipse(X(cx),Z(cz),rx*U*.93,rz*U*.93,0,0,7);g.clip();g.globalAlpha=.30;seig(g,'#fff',Z(cz-rz),Z(cz+rz),40);g.restore();g.globalAlpha=1};
const michi=(g,c,pts,w)=>{g.save();g.lineCap='round';g.lineJoin='round';g.shadowColor='rgba(20,14,30,.25)';g.shadowBlur=10;g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach(([x,z],i)=>i?g.lineTo(X(x),Z(z)):g.moveTo(X(x),Z(z)));g.stroke();g.restore()};
B.draw={cut,hill,sky,stars,tsuki,seig,fuchi,ground,pond,michi,X,Z,PX,PY,U};

/* ── 舞台を組む ── */
const page=(tex)=>new T.MeshStandardMaterial({map:tex||null,roughness:.96,side:T.FrontSide});
const NS=18,flipG=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array((NS+1)*2*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array((NS+1)*2*3),3));const a=new Float32Array((NS+1)*4),b=new Float32Array((NS+1)*4);for(let i=0;i<=NS;i++){a.set([0,i/NS,1,i/NS],i*4);b.set([0,1-i/NS,1,1-i/NS],i*4)}const F=[],R=[];for(let i=0;i<NS;i++){const q=i*2;F.push(q,q+1,q+2,q+2,q+1,q+3);R.push(q,q+2,q+1,q+2,q+3,q+1)}g.userData={a,b,F,R};return g};
/* めくれるページの形：phi=0で立ち、PI/2で手前に倒れきる。先の方が遅れて、しなう */
const bend=(phi,curl)=>{for(const[m,off,sg]of[[flipF,.012,1],[flipB,-.012,-1]]){const p=m.geometry.attributes.position,n=m.geometry.attributes.normal;let y=.03,z=.02;const ds=D/NS;for(let i=0;i<=NS;i++){const t=i/NS,a=clamp(phi-curl*S(t*PI*.9)*1.0*(t),-.3,PI/2);if(i){y+=Co(a)*ds;z+=S(a)*ds}const nx=0,ny=-S(a)*sg,nz=Co(a)*sg;for(const k of[0,1]){p.setXYZ(i*2+k,(k?1:-1)*W/2,Math.max(.03,y)+ny*Math.abs(off),z+nz*Math.abs(off));n.setXYZ(i*2+k,nx,ny,nz)}}p.needsUpdate=n.needsUpdate=true;m.geometry.computeBoundingSphere()}};
B.init=()=>{scene=NK.scene;B.gr=grain();papM=new T.MeshStandardMaterial({map:NK.tex(B.gr,1.4,1.4),vertexColors:true,roughness:.97});B.papM=papM;B.mado=litM('#ffc766',.85);
  hemi=B.hemi=new T.HemisphereLight('#fff2dc','#a88c6c',.8);key=B.key=new T.DirectionalLight('#ffe9c8',1.4);key.position.set(-3.6,8.5,8);key.target.position.set(0,.8,1.8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);const c=key.shadow.camera;c.left=-5;c.right=5;c.top=6;c.bottom=-5;c.near=1;c.far=24;key.shadow.bias=-.0006;key.shadow.normalBias=.035;key.shadow.radius=3;scene.add(hemi,key,key.target);
  lamp=B.lamp=new T.PointLight('#ffb45a',0,7,1.7);moonL=B.moonL=new T.PointLight('#8fb6ff',0,9,1.5);moonL.position.set(1.5,4.2,1.6);scene.add(lamp,moonL);
  /* 机 */
  const tm=B.tableM=new T.MeshStandardMaterial({map:NK.tex(NK.draw.wood('#8a5a34','#3d2010',5),3,3),roughness:.62});const tb=new T.Mesh(new T.PlaneGeometry(46,34).rotateX(-PI/2),tm);tb.position.y=-.36;tb.receiveShadow=true;scene.add(tb);
  {const g=new T.Mesh(new T.PlaneGeometry(13,11).rotateX(-PI/2),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,opacity:.5,depthWrite:false}));g.position.set(.1,-.35,2.5);scene.add(g)}
  /* 本 */
  book=B.book=new T.Group();scene.add(book);const cl=new T.MeshStandardMaterial({map:NK.tex(NK.draw.weave('#a8352c','#7a1f1c'),6,5),roughness:.8}),ed=new T.MeshStandardMaterial({color:'#f3e7cb',roughness:1});{const[c2,g]=NK.cv(64,64);g.fillStyle='#f6ecd4';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=3){g.fillStyle=`rgba(120,90,50,${rnd(.12,.42)})`;g.fillRect(0,y,64,1)}ed.map=NK.tex(c2,2,2)}
  const box=(w,h,d,m,x,y,z,p=book)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  box(W+.36,.09,D+.24,cl,0,-.31,D/2+.05);box(W+.04,.24,D+.02,ed,0,-.135,D/2+.01);
  floor=new T.Mesh(new T.PlaneGeometry(W,D).rotateX(-PI/2),page());floor.position.set(0,.001,D/2);floor.receiveShadow=true;book.add(floor);
  backG=B.backG=new T.Group();backG.position.set(0,0,-.02);book.add(backG);box(W+.36,D+.24,.09,cl,0,D/2+.0,-.27,backG);box(W+.04,D,.20,ed,0,D/2,-.125,backG);back=new T.Mesh(new T.PlaneGeometry(W,D),page());back.position.set(0,D/2,-.018);back.receiveShadow=true;backG.add(back);
  const sp=box(W+.36,.36,.09,cl,0,-.17,-.24);
  cover=B.cover=new T.Mesh(new T.PlaneGeometry(W+.36,D+.24),new T.MeshStandardMaterial({roughness:.75}));cover.rotation.y=PI;cover.rotation.z=PI;cover.position.set(0,D/2,-.32);backG.add(cover);
  flipF=new T.Mesh(flipG(),page());flipB=new T.Mesh(flipG(),page());for(const[m,k,i]of[[flipF,'a','F'],[flipB,'b','R']]){const u=m.geometry.userData;m.geometry.setAttribute('uv',new T.BufferAttribute(u[k],2));m.geometry.setIndex(u[i]);m.castShadow=m.receiveShadow=true;m.visible=false;m.frustumCulled=false;book.add(m)}
  B.G=new T.Group();book.add(B.G)};
/* 灯り：L={h空の色,hg地面の色,hi強さ,k光の色,ki強さ} をなめらかに切りかえる */
const LT={h:new T.Color('#fff2dc'),hg:new T.Color('#a88c6c'),hi:.8,k:new T.Color('#ffe9c8'),ki:1.4,bg:new T.Color('#4a2c1c'),mi:0,tb:1};let to=null;
B.light=(o,d=1.2)=>{const a={h:LT.h.clone(),hg:LT.hg.clone(),hi:LT.hi,k:LT.k.clone(),ki:LT.ki,bg:LT.bg.clone(),mi:LT.mi,tb:LT.tb},id=to={},n={h:'#fff2dc',hg:'#a88c6c',hi:.8,k:'#ffe9c8',ki:1.4,bg:'#4a2c1c',mi:0,tb:1,...o};const f=k=>{if(to!==id)return;for(const q of['h','hg','k','bg'])LT[q].copy(a[q]).lerp(new T.Color(n[q]),k);for(const q of['hi','ki','mi','tb'])LT[q]=mix(a[q],n[q],k)};if(!d){f(1);return Promise.resolve()}return tween(d,f)};
B.LT={hiru:{h:'#fff6e4',hg:'#b79f7c',hi:.86,k:'#fff0d2',ki:1.42,bg:'#6b4428'},yugata:{h:'#ffdcb4',hg:'#9a6e56',hi:.78,k:'#ffc88c',ki:1.4,bg:'#5a3020'},yoru:{h:'#cfd6ee',hg:'#7a6f86',hi:.80,k:'#dfe4fb',ki:.92,bg:'#1d1a34',mi:.7,tb:.55},yami:{h:'#5868a8',hg:'#26264a',hi:.30,k:'#7f94e0',ki:.16,bg:'#08081a',mi:.10,tb:.22},fushigi:{h:'#a8e4f4',hg:'#3e6a8c',hi:.72,k:'#d4f6ff',ki:.86,bg:'#102c40',mi:1.0,tb:.45},asa:{h:'#fff2e0',hg:'#b3a68c',hi:.90,k:'#ffeac0',ki:1.5,bg:'#7a5636'},matsuri:{h:'#ffd2a0',hg:'#8a5662',hi:.72,k:'#ffd29a',ki:1.05,bg:'#2c1a34',mi:.3,tb:.7}};
const cc=(a,c,i)=>a.value.copy(c).multiplyScalar(i);
B.update=dt=>{hemi.color.copy(LT.h);hemi.groundColor.copy(LT.hg);hemi.intensity=LT.hi;key.color.copy(LT.k);key.intensity=LT.ki;moonL.intensity=LT.mi*1.4;B.tableM.color.setScalar(LT.tb);scene.background.copy(LT.bg);scene.fog.color.copy(LT.bg);const F=NK.furU;cc(F.uHs,LT.h,LT.hi);cc(F.uHg,LT.hg,LT.hi);cc(F.uDc,LT.k,LT.ki);F.uDd.value.copy(key.position).sub(key.target.position).normalize();F.uP1.value.copy(lamp.position);cc(F.uC1,lamp.color,lamp.intensity*.9);F.uP2.value.copy(moonL.position);cc(F.uC2,moonL.color,moonL.intensity*.45);F.uFc.value.copy(LT.bg);F.uFn.value=60;F.uFf.value=160;
  const t=NK.time;for(const p of B.pops)if(p.sway&&p.k>.9)p.in.rotation.z=S(t*1.3+p.ph)*p.sway;for(const f of B.fx)f(dt,t)};
B.fx=[];

/* ── ページをめくる ── */
B.spreads={};const TX=new Map();
const tx=(n)=>{if(!TX.has(n)){const s=B.spreads[n],m=c=>{const t=NK.tex(c);t.anisotropy=8;return t};TX.set(n,{f:m(canv(s.floor)),b:m(canv(s.back))})}return TX.get(n)};
const setM=(m,t)=>{m.material.map=t;m.material.needsUpdate=true};
const drop=(n)=>{for(const[k,v]of TX)if(!n.includes(k)){v.f.dispose();v.b.dispose();TX.delete(k)}};
const clearG=()=>{B.pops=[];B.fx=[];B.ref={};B.G.traverse(o=>{if(o.isMesh&&!o.userData.keep)o.geometry.dispose()});while(B.G.children.length)B.G.remove(B.G.children[0]);B.lamp.intensity=0};
/* めくらずに、すぐ出す */
B.put=(n,up=1)=>{clearG();flipF.visible=flipB.visible=false;backG.rotation.x=0;const t=tx(n);setM(floor,t.f);setM(back,t.b);drop([n]);const s=B.spreads[n];B.cur=n;s.build(B.G,B.ref);B.pops.forEach(p=>p.set(up));B.light(B.LT[s.light],0)};
const fold=k=>{B.pops.forEach(p=>p.set(1-k));B.onFold&&B.onFold(k)};
B.rise=()=>{const L=B.pops.slice();L.forEach(p=>{const d=p.delay+(D-p.g.position.z)*.05+rnd(.12);wait(d).then(()=>{if(!B.pops.includes(p))return;tween(.62,k=>p.set(k),p.hang?'out':'back')})});for(let i=0;i<4;i++)wait(.12+i*.14).then(()=>NK.audio.sfx(i%2?'pop':'paper'));return wait(1.15)};
B.turn=async n=>{const t=tx(n),s=B.spreads[n];setM(flipF,back.material.map);setM(flipB,t.f);bend(0,0);flipF.visible=flipB.visible=true;setM(back,t.b);NK.audio.sfx('whoosh');B.light(B.LT[s.light],1.5);
  await tween(1.25,(k,q)=>{const e=q*q*(3-2*q),phi=e*PI/2;bend(phi,S(q*PI)*.62);fold(clamp(smooth(.05,.62,q)))},'lin');NK.audio.sfx('slam');clearG();setM(floor,t.f);flipF.visible=flipB.visible=false;drop([n]);B.cur=n;s.build(B.G,B.ref);await wait(.12)};
/* 表紙 */
B.setCover=c=>{if(cover.material.map)cover.material.map.dispose();const t=NK.tex(c);t.anisotropy=8;setM(cover,t)};
B.close=()=>{clearG();backG.rotation.x=PI/2-.012;backG.position.y=.03;floor.visible=true;B.pops=[];B.cur=null};
B.open=async n=>{const t=tx(n),s=B.spreads[n];setM(floor,t.f);setM(back,t.b);NK.audio.sfx('creak');B.light(B.LT[s.light],1.8);await tween(1.7,k=>{backG.rotation.x=(PI/2-.012)*(1-k);backG.position.y=.03*(1-k)},'io');NK.audio.sfx('slam');B.cur=n;s.build(B.G,B.ref);await wait(.1)};
}
