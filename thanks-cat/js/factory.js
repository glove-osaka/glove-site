/* 工場：外観・室内・カラクリ装置・製造装置・粒子 */
'use strict';
{
const T=THREE,{rnd,mix,clamp,smooth,box}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos;
const std=({bs,...o})=>{const m=new T.MeshStandardMaterial({roughness:.85,vertexColors:true,envMapIntensity:.45,...o});if(o.map){m.bumpMap=o.map;m.bumpScale=bs||(o.metalness?.02:.012)}return m};
const F=NK.F={};
NK.makeFactory=()=>{
const scene=NK.scene,D=NK.draw,tex=NK.tex;scene.environment=NK.env;
const mat=F.mat={
  wood:std({map:tex(D.wood('#a9845c','#5e4026',2),1,1)}),
  floor:std({map:tex(D.wood('#8a6a4a','#3d2716',6),1,1),roughness:.5}),
  plank:std({map:tex(D.wood('#7f6143','#38240f',5,true),1,1)}),
  brick:std({map:tex(D.brick(),1,1),roughness:.9,bs:.03}),
  brass:std({color:'#e8b45e',map:tex(D.metal()),metalness:.92,roughness:.36,envMap:NK.env,envMapIntensity:2.5}),
  copper:std({color:'#e08a5c',map:tex(D.metal()),metalness:.92,roughness:.4,envMap:NK.env,envMapIntensity:2.2}),
  iron:std({color:'#a09ca4',map:tex(D.metal()),metalness:.85,roughness:.55,envMap:NK.env,envMapIntensity:1.4}),
  paint:std({roughness:.5}),matte:std({roughness:.95}),
  snow:std({color:'#eef3ff',roughness:.95}),
  glass:new T.MeshStandardMaterial({color:'#cfe8f0',transparent:true,opacity:.2,roughness:.05,envMap:NK.env,envMapIntensity:1.6,depthWrite:false}),
  rope:std({map:tex(D.knit('#c8a878','#7a5a34'),1,6)}),
  card:std({color:'#c99a62',map:tex(D.weave('#dcb27c','#c4935a',128,8))})};
const mk=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0,col)=>{if(col||m.vertexColors){const c=new T.Color(col||'#fff'),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3))}const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=!m.transparent;o.receiveShadow=true;p&&p.add(o);return o};
F.mk=mk;const cyl=(a,b,h,s=20,o)=>new T.CylinderGeometry(a,b,h,s,1,!!o),sph=(r,a=18,b=14)=>new T.SphereGeometry(r,a,b),tor=(r,t,a=8,b=28,arc=PI*2)=>new T.TorusGeometry(r,t,a,b,arc);
const G=()=>new T.Group();
const worldUV=(g,u)=>{const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)*u,p.getY(i)*u);return g};
const wallShape=(x0,y0,x1,y1,holes)=>{const s=new T.Shape([[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(a=>new T.Vector2(...a)));holes.forEach(h=>s.holes.push(h));return s};
const rectHole=(a,b,c,d)=>new T.Path([[a,b],[a,d],[c,d],[c,b]].map(q=>new T.Vector2(...q)));
const gearGeo=(r,n,th=.16,hub=.3,spokes=5)=>{const s=new T.Shape(),d=.1,ro=r+d*.5,ri=r-d*.55;for(let i=0;i<n;i++){const a=i/n*PI*2,w=PI*2/n;const pt=(rr,k)=>[Co(a+w*k)*rr,S(a+w*k)*rr];const q=[pt(ri,-.32),pt(ro,-.17),pt(ro,.17),pt(ri,.32)];q.forEach((p,k)=>i||k?s.lineTo(...p):s.moveTo(...p))}s.closePath();
  const r1=ri-.1,r0=Math.max(.12,r*hub);if(r1-r0>.12)for(let i=0;i<spokes;i++){const a0=(i+.14)/spokes*PI*2,a1=(i+.86)/spokes*PI*2,h=new T.Path();h.absarc(0,0,r1,a0,a1,false);h.absarc(0,0,r0,a1-.06,a0+.06,true);h.closePath();s.holes.push(h)}
  const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:14});g.translate(0,0,-th/2);return worldUV(g,.6)};
F.gearGeo=gearGeo;
const gear=(r,n,m,p,x,y,z,th)=>{const g=G();g.position.set(x,y,z);p.add(g);mk(gearGeo(r,n,th),m,g);mk(cyl(.09,.09,(th||.16)+.14,14).rotateX(PI/2),mat.iron,g);g.r=r;g.n=n;return g};

/* ━━━ 室内 ━━━ */
const room=F.room=G();scene.add(room);const st=new NK.Batch(),nc=new NK.Batch();
{ /* 壁・床・梁 */
  const fl=new T.PlaneGeometry(26,12);{const uv=fl.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*26*.16,uv.getY(i)*12*.16)}nc.add(fl,mat.floor,-1,0,1,-PI/2);
  const circ=new T.Path();circ.absarc(5.2,1.75,.72,0,PI*2);
  nc.add(worldUV(new T.ExtrudeGeometry(wallShape(-13,0,11,2.35,[rectHole(-8.1,2.349,-6.4,2.3501),circ].slice(1)),{depth:.3,bevelEnabled:false,curveSegments:24}),.16),mat.plank,0,0,-4.3);
  const circ2=new T.Path();circ2.absarc(5.2,1.75,.72,0,PI*2);
  nc.add(worldUV(new T.ExtrudeGeometry(wallShape(-13,2.35,11,11.6,[rectHole(-8.1,2.45,-6.4,4.6)]),{depth:.3,bevelEnabled:false}),.19),mat.brick,0,0,-4.3,0,0,0,'#d8c4b8');
  nc.add(box(24,.16,.14),mat.wood,-1,2.38,-3.95);nc.add(box(24,.3,.1),mat.wood,-1,.15,-3.95,0,0,0,'#7a5a44');
  for(const x of[-13,11]){nc.add(worldUV(new T.PlaneGeometry(12,11.6).translate(0,5.8,0),.19),mat.brick,x,0,1.5,0,x<0?PI/2:-PI/2,0,'#c8b0a4')}
  for(const x of[-11.9,-5.9,.4,4.5,9.9]){nc.add(box(.34,11.4,.3),mat.wood,x,5.7,-3.85,0,0,0,'#8a6a52')}
  for(const x of[-11.9,-5.9,.4,4.5,9.9]){nc.add(box(.34,.34,11),mat.wood,x,10.4,1.2,0,0,0,'#8a6a52');for(const s of[-1,1])nc.add(box(.2,1.6,.2),mat.wood,x+s*.55,9.8,-3.7,0,0,s*.8,'#8a6a52')}
  nc.add(box(24,.34,.34),mat.wood,-1,10.75,-2.6,0,0,0,'#8a6a52');nc.add(box(24,.3,.3),mat.wood,-1,10.75,1.4,0,0,0,'#8a6a52');
  const ce=new T.PlaneGeometry(26,36);{const uv=ce.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*4,uv.getY(i)*5)}nc.add(ce,mat.plank,-1,11.5,13,PI/2,0,0,'#c4a588');
  /* 敷物 */
  st.add(cyl(1.5,1.5,.03,40),new T.MeshStandardMaterial({map:tex(D.knit('#a8433a','#6a2420'),7,7),vertexColors:true,roughness:1}),1.3,.015,1.7,0,0,0,'#fff',[1.25,1,.95]);
}
{const g=new T.PlaneGeometry(26,22),uv=g.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*4.16,uv.getY(i)*3.52);F.floor2=mk(g,mat.floor,room,-1,-.001,17.9,-PI/2)}
{ /* 窓と雪景色 */
  const[c,g]=NK.cv(256,320),gr=g.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#0e1b42');gr.addColorStop(.6,'#2d4a80');gr.addColorStop(1,'#7f9ac4');g.fillStyle=gr;g.fillRect(0,0,256,320);g.fillStyle='#fff6d8';g.beginPath();g.arc(180,70,22,0,7);g.fill();g.globalAlpha=.2;g.beginPath();g.arc(180,70,44,0,7);g.fill();g.globalAlpha=1;
  for(let l=0;l<3;l++){g.fillStyle=['#5d7bb0','#9db4d8','#e6eefc'][l];g.beginPath();g.moveTo(0,320);for(let x=0;x<=256;x+=8)g.lineTo(x,210+l*34+S(x/40+l*2)*14);g.lineTo(256,320);g.fill()}for(let i=0;i<7;i++){const x=20+i*36,y=250+rnd(24),h=rnd(34,60);g.fillStyle='#26406a';g.beginPath();g.moveTo(x,y-h);g.lineTo(x-14,y);g.lineTo(x+14,y);g.fill();g.fillStyle='#eaf1ff';g.beginPath();g.moveTo(x,y-h);g.lineTo(x-7,y-h*.5);g.lineTo(x+6,y-h*.55);g.fill()}
  const w=mk(new T.PlaneGeometry(2.6,3),new T.MeshBasicMaterial({map:tex(c)}),room,-7.25,3.5,-4.9);w.castShadow=false;
  for(const[x,y,a,b]of[[-7.25,2.42,1.95,.12],[-7.25,4.64,1.95,.12],[-8.14,3.53,.12,2.3],[-6.36,3.53,.12,2.3],[-7.25,3.53,.07,2.2],[-7.25,3.7,1.7,.07]])st.add(box(a,b,.16),mat.wood,x,y,-3.95,0,0,0,'#d8b088');
  st.add(box(2.1,.1,.55),mat.wood,-7.25,2.36,-3.72,0,0,0,'#d8b088');st.add(sph(.5,18,10),mat.snow,-7.25,2.42,-4.25,0,0,0,'#fff',[1.6,.28,.3]);
  const cu=new T.MeshStandardMaterial({map:tex(D.weave('#b8453a','#7a2a24'),3,5),vertexColors:true,side:2,roughness:1});for(const s of[-1,1]){const cg=new T.PlaneGeometry(.55,2.4,14,8),p=cg.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,S(p.getX(i)*32)*.05);cg.computeVertexNormals();st.add(cg,cu,-7.25+s*1.0,3.6,-3.72)}st.add(cyl(.035,.035,2.7,8).rotateZ(PI/2),mat.brass,-7.25,4.85,-3.7);
  /* 植木鉢 */
  const pot=F.pot=G();pot.position.set(-6.85,2.42,-3.55);room.add(pot);mk(cyl(.2,.14,.3,18),mat.matte,pot,0,.15,0,0,0,0,'#c4663c');mk(tor(.2,.03,8,20).rotateX(PI/2),mat.matte,pot,0,.29,0,0,0,0,'#b5562e');for(let i=0;i<9;i++){const a=i*2.4,l=mk(sph(.13,10,6),mat.matte,pot,Co(a)*.13,.42+i*.035,S(a)*.13,S(a)*.6,0,-Co(a)*.6,i%2?'#4f8a4a':'#6aa35a');l.scale.set(.55,1.25,.3)}for(let i=0;i<3;i++)mk(sph(.055,8,6),mat.matte,pot,-.1+i*.1,.75+S(i*2)*.05,.05,0,0,0,'#ff8a8a');
}
{ /* 写真立て・棚 */
  st.add(box(1.25,.07,.42),mat.wood,-1.62,2.3,-3.7,0,0,0,'#e0b88c');for(const s of[-1,1])st.add(box(.06,.3,.3),mat.wood,-1.62+s*.45,2.13,-3.75);
  const f=F.photo=G();f.position.set(-1.62,2.34,-3.62);room.add(f);const[c,g]=NK.cv(256,200);g.fillStyle='#d8bd8c';g.fillRect(0,0,256,200);g.fillStyle='#b8935c';g.fillRect(0,140,256,60);[['#6d5030',60],['#a8713a',100],['#2c2622',140],['#efe4d0',180],['#8a6440',214]].forEach(([k,x],i)=>{g.fillStyle=k;g.beginPath();g.ellipse(x,150,17,28,0,0,7);g.fill();g.beginPath();g.arc(x,112,18,0,7);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*16,108);g.lineTo(x+s*14,84);g.lineTo(x+s*3,97);g.fill()}});g.globalAlpha=.25;g.fillStyle='#6a3c12';g.fillRect(0,0,256,200);
  mk(box(.95,.78,.06),mat.wood,f,0,.4,0,-.16,0,0,'#c08848');mk(new T.PlaneGeometry(.78,.61),new T.MeshStandardMaterial({map:tex(c),roughness:.5}),f,0,.405,.038,-.16);
  for(const[x,h,k]of[[-2.1,.34,'#7a3c34'],[-1.12,.4,'#3f5a72']])st.add(box(.1,h,.26),mat.matte,x,2.34+h/2,-3.68,0,0,0,k);
  /* 壁の小物 */
  for(let i=0;i<4;i++){st.add(cyl(.12,.14,.34,14),mat.glass,2.4+i*.34,2.72,-3.72);st.add(cyl(.1,.12,.16+.04*i,12),mat.paint,2.4+i*.34,2.64,-3.72,0,0,0,['#d86a4a','#e8b84a','#6a9ac0','#8ab06a'][i])}st.add(box(1.5,.06,.4),mat.wood,2.9,2.52,-3.72);
}
/* 時計 */
{const c=F.clock=G();c.position.set(1.55,4.15,-3.75);room.add(c);mk(cyl(.72,.72,.2,36).rotateX(PI/2),mat.wood,c,0,0,0,0,0,0,'#a87448');mk(tor(.66,.055,10,40),mat.brass,c,0,0,.12);const[k,g]=NK.cv(256,256);g.fillStyle='#fbf1d8';g.fillRect(0,0,256,256);g.fillStyle='#3a2414';g.font='bold 34px Georgia,serif';g.textAlign='center';g.textBaseline='middle';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i*PI/6;g.save();g.translate(128+S(a)*96,128-Co(a)*96);g.rotate(a);g.fillText(t,0,0);g.restore()});
  mk(new T.CircleGeometry(.63,36),new T.MeshStandardMaterial({map:tex(k),roughness:.6}),c,0,0,.115);F.hh=G();F.mh=G();F.hh.position.z=.14;F.mh.position.z=.16;c.add(F.hh,F.mh);mk(box(.055,.34,.02),mat.iron,F.hh,0,.14,0,0,0,0,'#1a1410');mk(box(.035,.52,.02),mat.iron,F.mh,0,.22,0,0,0,0,'#1a1410');mk(sph(.05,10,8),mat.brass,c,0,0,.17);F.hh.rotation.z=-PI*2*(11.88/12);F.mh.rotation.z=-PI*2*(53/60)}
/* 机と工場長のいす */
{const d=F.desk=G();d.position.set(1.3,0,1.6);room.add(d);mk(box(2.2,.12,1.1),mat.wood,d,0,1.02,0,0,0,0,'#e2b586');for(const s of[-1,1])mk(box(.62,.96,.92),mat.wood,d,s*.72,.48,0,0,0,0,'#c08a5c');mk(box(.9,.5,.06),mat.wood,d,0,.72,-.4,0,0,0,'#a87448');
  const dr=F.drawer=G();dr.position.set(.72,.74,.0);d.add(dr);mk(box(.5,.24,.06),mat.wood,dr,0,0,.49,0,0,0,'#e8c096');mk(box(.46,.02,.7),mat.wood,dr,0,-.1,.14);for(const s of[-1,1])mk(box(.02,.18,.7),mat.wood,dr,s*.22,-.02,.14);mk(sph(.045,12,10),mat.brass,dr,0,0,.55);
  mk(box(.5,.24,.03),mat.wood,d,.72,.42,.47,0,0,0,'#d8ac80');mk(sph(.04),mat.brass,d,.72,.42,.51);for(const y of[.74,.42]){mk(box(.5,.24,.03),mat.wood,d,-.72,y,.47,0,0,0,'#d8ac80');mk(sph(.04),mat.brass,d,-.72,y,.51)}
  for(let i=0;i<5;i++)mk(box(.42,.012,.56),mat.matte,d,-.78+rnd(-.03,.03),1.09+i*.014,.05,0,rnd(-.2,.2),0,'#fdf6e4');mk(box(.3,.012,.4),mat.matte,d,.36,1.09,.28,0,-.35,0,'#fdf6e4');
  mk(cyl(.09,.11,.13,14),mat.paint,d,.62,1.15,.3,0,0,0,'#2c3c5c');mk(cyl(.008,.02,.4,6),mat.matte,d,.66,1.36,.3,.1,0,-.3,'#fff');
  mk(cyl(.16,.2,.05,18),mat.brass,d,.88,1.1,-.2);mk(cyl(.02,.02,.62,8),mat.brass,d,.88,1.4,-.2);const sh=mk(new T.CylinderGeometry(.12,.28,.24,22,1,true),new T.MeshStandardMaterial({color:'#3f7a58',side:2,roughness:.4,vertexColors:true,emissive:'#ffb050',emissiveIntensity:.12}),d,.8,1.72,-.16,0,0,.2);mk(sph(.07),new T.MeshBasicMaterial({color:'#ffe9b0'}),d,.78,1.66,-.16);F.lampGlow=NK.glow('#ffb860',1.6,.5);F.lampGlow.position.set(.78,1.64,-.05);d.add(F.lampGlow);
  mk(cyl(.075,.065,.16,14),mat.paint,d,-.42,1.16,.36,0,0,0,'#e8dcc4');
  const ch=F.chair=G();ch.position.set(1.3,0,.72);room.add(ch);mk(cyl(.36,.36,.08,20),mat.wood,ch,0,.42,0,0,0,0,'#c08050');for(let i=0;i<4;i++)mk(cyl(.03,.035,.42,8),mat.wood,ch,Co(i*PI/2+.8)*.26,.2,S(i*PI/2+.8)*.26);}
/* 木箱の台・荷物 */
{const c=F.crate=G();c.position.set(-1.85,0,.55);room.add(c);mk(box(2.0,.86,1.0),mat.wood,c,0,.43,0,0,0,0,'#c89464');for(const y of[.12,.43,.74])mk(box(2.06,.17,1.06),mat.wood,c,0,y,0,0,0,0,'#e0b080');for(const x of[-.92,.92])for(const s of[-1,1])mk(box(.14,.9,.05),mat.wood,c,x,.45,s*.55,0,0,0,'#a87448');
  for(const[x,y,z,s,r]of[[6.6,.45,-2.6,.9,.1],[7.6,.4,-2.9,.8,-.2],[7.05,1.2,-2.7,.62,.4],[-12.3,.4,3.0,.8,.3],[-6.2,.3,-.95,1.0,.06],[8.9,.5,.2,1,.2]]){const hh=y*2>s?s:Math.min(s,y*2);st.add(box(s,hh,s),mat.wood,x,y,z,0,r,0,'#c89464');for(const k of[-1,1]){st.add(box(s+.04,.1,s+.04),mat.wood,x,y+k*hh*.42,z,0,r,0,'#a87448')}}
  for(const[x,z]of[[9.1,-2.4],[-5.6,-3.1]]){st.add(cyl(.42,.36,1,20),mat.wood,x,.5,z,0,0,0,'#a06c40');for(const y of[.2,.8])st.add(tor(.41,.03,6,24).rotateX(PI/2),mat.iron,x,y,z)}
  /* 封筒の束・手紙かご */
  st.add(box(1.5,.95,.7),mat.wood,-3.7,.475,-3.2,0,0,0,'#b07c50');for(let i=0;i<10;i++)st.add(box(.42,.03,.3),mat.matte,-4.05+(i%3)*.4,.97+Math.floor(i/3)*.032,-3.1+rnd(-.05,.05),0,rnd(-.3,.3),0,i%2?'#f6ead0':'#efd9b8')}
/* レバー */
{const l=F.leverBase=G();l.position.set(-4.4,0,.5);room.add(l);mk(box(.9,.5,.9),mat.iron,l,0,.25,0);mk(box(.34,1.1,.2),mat.iron,l,0,.95,-.2);mk(box(.34,1.1,.2),mat.iron,l,0,.95,.2);mk(cyl(.2,.2,.62,20).rotateX(PI/2),mat.brass,l,0,1.4,0);const lv=F.lever=G();lv.position.set(0,1.4,0);l.add(lv);mk(box(1.75,.15,.13),mat.iron,lv,.85,0,0);mk(cyl(.105,.105,.75,18).rotateZ(PI/2),mat.paint,lv,1.62,0,0,0,0,0,'#d8231c');mk(sph(.17,18,14),mat.paint,lv,2.02,0,0,0,0,0,'#e83226');mk(cyl(.13,.13,.05,16).rotateZ(PI/2),mat.brass,lv,1.24,0,0);
  mk(gearGeo(.42,10,.08),mat.brass,l,0,1.4,.36);const[c,g]=NK.cv(128,64);g.fillStyle='#f0c040';g.fillRect(0,0,128,64);g.fillStyle='#22180e';for(let i=-2;i<9;i++){g.beginPath();g.moveTo(i*22,64);g.lineTo(i*22+11,64);g.lineTo(i*22+43,0);g.lineTo(i*22+32,0);g.fill()}mk(new T.PlaneGeometry(.8,.2),new T.MeshStandardMaterial({map:tex(c)}),l,0,.28,.456);
  F.setLever=k=>lv.rotation.z=mix(.52,-.42,k)}

/* ━━━ カラクリ（奥の壁ぎわ） ━━━ */
const Z=F.Z=-2.2,k=F.k=G();room.add(k);const BR=F.BR=.18;
const rail=(x1,y1,x2,y2,z=Z,n=3)=>{const L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),mx=(x1+x2)/2,my=(y1+y2)/2;for(const s of[-1,1])st.add(box(L+.1,.07,.07),mat.wood,mx,my-BR*.75,z+s*.13,0,0,a,'#e6b67e');for(let i=0;i<Math.round(L/.42);i++){const t=(i+.5)/Math.round(L/.42);st.add(box(.08,.04,.34),mat.wood,mix(x1,x2,t),mix(y1,y2,t)-BR*.75-.05,z,0,0,a,'#b98350')}
  for(let i=0;i<n;i++){const t=(i+.5)/n,x=mix(x1,x2,t),y=mix(y1,y2,t)-.2;if(z<-1){st.add(box(.09,.09,1.7),mat.wood,x,y-.05,z-.85,0,0,0,'#8a5c38');st.add(box(.07,1.0,.07),mat.wood,x,y-.35,z-1.1,.85,0,0,'#8a5c38')}else{st.add(box(.1,y,.1),mat.wood,x,y/2,z,0,0,0,'#a87448');st.add(box(.4,.08,.5),mat.wood,x,.04,z)}}};
F.r1=[[-4.75,8.72],[1.35,7.62]];F.r2=[[2.35,6.95],[-1.25,6.05]];rail(...F.r1[0],...F.r1[1],Z,4);rail(...F.r2[0],...F.r2[1],Z,3);
/* 玉の置き場と開閉板 */
st.add(box(.12,.8,.6),mat.wood,-5.1,8.95,Z);st.add(box(.7,.1,.6),mat.wood,-4.85,8.48,Z);for(const s of[-1,1])st.add(box(.7,.5,.06),mat.wood,-4.85,8.75,Z+s*.27,0,0,0,'#c89464');
F.gate=mk(box(.07,.62,.46),mat.paint,k,-4.48,8.85,Z,0,0,0,'#c8372f');
st.add(cyl(.02,.02,6.4,6),mat.rope,-4.4,5.6,-1.4,.17,0,.0);/* レバーと開閉板をつなぐ綱 */
st.add(box(.1,1.0,.5),mat.wood,2.95,7.15,Z,0,0,-.12,'#d8a068');st.add(box(.09,.09,1.7),mat.wood,2.98,7.0,Z-.85);/* 受け板 */
const ballM=new T.MeshStandardMaterial({color:'#ffc44a',metalness:1,roughness:.16,envMap:NK.env,envMapIntensity:1.7,emissive:'#7a4400',emissiveIntensity:.35});
const mkBall=(m=ballM)=>{const g=G();const b=mk(sph(BR,24,18),m,g);const rg=mk(tor(BR*.98,.012,6,28),mat.brass,g);rg.rotation.y=.4;const gl=NK.glow('#ffb040',.9,.4);g.add(gl);g.glow=gl;room.add(g);g.roll=dx=>{b.rotation.z-=dx/BR;rg.rotation.z-=dx/BR;rg.rotation.x+=Math.abs(dx)*2};return g};
F.A=mkBall();F.B=mkBall(new T.MeshStandardMaterial({color:'#e8703a',metalness:.9,roughness:.2,envMap:NK.env,envMapIntensity:1.6,emissive:'#5a1c00',emissiveIntensity:.35}));F.Cb=mkBall();
/* ドミノ */
st.add(box(3.6,.1,.62),mat.wood,-3.1,5.72,Z,0,0,0,'#dcab78');for(const x of[-4.5,-3.1,-1.7]){st.add(box(.09,.09,1.7),mat.wood,x,5.62,Z-.85);st.add(box(.07,1,.07),mat.wood,x,5.3,Z-1.1,.85)}
F.dom=[];for(let i=0;i<9;i++){const g=G();g.position.set(-1.85-i*.32-.05,5.77,Z);k.add(g);const c=['#d8544a','#e8a03a','#e8cf5a','#7ab06a','#5aa0b8','#7a7ac0','#c878a8','#e88a5a','#d8544a'][i];const m=mk(box(.1,.78,.42),mat.paint,g,.05,.39,0,0,0,0,c);mk(box(.104,.02,.36),mat.paint,g,.05,.39,0,0,0,0,'#fff3d8');for(const[y,z]of[[.58,0],[.2,-.1],[.2,.1]].slice(0,1+i%3))mk(cyl(.035,.035,.108,10).rotateZ(PI/2),mat.paint,g,.05,y,z,0,0,0,'#fff3d8');F.dom.push(g)}
F.setDomino=(t)=>{F.dom.forEach((g,i)=>{const q=Math.max(0,t-i*.115);g.rotation.z=Math.min(i===8?1.42:1.06+i*.004,22*q*q)})};
/* 鐘 */
{const b=F.bell=G();b.position.set(-5.28,6.95,Z);k.add(b);const pr=[[0,0],[.1,-.01],[.17,-.08],[.2,-.25],[.24,-.4],[.36,-.52],[.37,-.56],[.33,-.56]].map(a=>new T.Vector2(...a));mk(new T.LatheGeometry(pr,28),new T.MeshStandardMaterial({color:'#e8b04a',metalness:1,roughness:.2,envMap:NK.env,envMapIntensity:1.3,side:2}),b,0,-.1,0);mk(sph(.075),mat.iron,b,0,-.68,0);mk(tor(.07,.02,6,16),mat.brass,b,0,-.06,0);st.add(box(.12,.12,1.9),mat.wood,-5.28,7.05,Z-.8);st.add(box(.5,.08,.12),mat.wood,-5.28,7.02,Z)}
/* 鐘の綱 → 歯車の止め金 */
F.pawl=G();F.pawl.position.set(-5.95,4.75,Z);k.add(F.pawl);mk(box(.62,.1,.12),mat.iron,F.pawl,.24,0,0);mk(sph(.08),mat.paint,F.pawl,0,0,0,0,0,0,'#c8372f');mk(box(.09,.2,.12),mat.iron,F.pawl,.52,-.06,0);F.cord=mk(cyl(.018,.018,1,6),mat.rope,k,-5.6,5.6,Z);
F.setCord=()=>{const a=new T.Vector3(-5.28+S(F.bell.rotation.z)*.7,6.25,Z+.05),b=new T.Vector3(-5.95+Co(F.pawl.rotation.z)*.0-.0,4.78,Z+.05);const m=a.clone().add(b).multiplyScalar(.5),d=a.clone().sub(b);F.cord.position.copy(m);F.cord.scale.y=d.length();F.cord.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
/* 歯車の列 */
F.g1=gear(.75,12,mat.brass,k,-5.0,4.3,Z);F.g2=gear(.5,8,mat.copper,k,-3.86,3.79,Z);F.g3=gear(.8125,13,mat.brass,k,-2.655,4.31,Z);[[-5,4.3],[-3.86,3.79],[-2.655,4.31]].forEach(([x,y])=>st.add(cyl(.07,.07,1.7,10).rotateX(PI/2),mat.iron,x,y,Z-.85));
mk(cyl(.26,.26,.2,24).rotateX(PI/2),mat.wood,F.g3,0,0,.22,0,0,0,'#c89464');
const mesh2=(a1,g1,g2)=>{const f=Math.atan2(g2.position.y-g1.position.y,g2.position.x-g1.position.x);return f+PI-(PI-g1.n*(f-a1))/g2.n};
F.setGears=a=>{F.ga=a;F.g1.rotation.z=a;F.g2.rotation.z=mesh2(a,F.g1,F.g2);F.g3.rotation.z=mesh2(F.g2.rotation.z,F.g2,F.g3)};
/* 飾りの歯車（電源が入ると回る） */
F.deco=[];for(const[r,n,m,x,y,z,s]of[[1.5,24,'copper',-8.0,6.9,-3.5,.35],[.7,11,'brass',-6.25,8.0,-3.4,-.76],[1.15,18,'wood',2.9,9.6,-3.5,.3],[.55,9,'brass',4.5,9.2,-3.4,-.6],[.9,14,'brass',9.2,2.0,-3.4,.5],[1.2,19,'copper',7.4,7.0,-3.6,-.25],[.6,10,'brass',-10.9,8.2,-3.3,.8],[1.0,16,'wood',-1.6,8.9,-3.55,-.4]]){const g=gear(r,n,mat[m],k,x,y,z,.14);g.sp=s;F.deco.push(g)}
/* 滑車とバケツ */
F.pul=gear(.3,6,mat.wood,k,-.5,5.25,Z,.12);F.pul.children[0].visible=false;mk(cyl(.3,.3,.06,26).rotateX(PI/2),mat.wood,F.pul,0,0,.07,0,0,0,'#d8a068');mk(cyl(.3,.3,.06,26).rotateX(PI/2),mat.wood,F.pul,0,0,-.07,0,0,0,'#d8a068');mk(cyl(.25,.25,.1,26).rotateX(PI/2),mat.iron,F.pul);for(let i=0;i<4;i++)mk(cyl(.045,.045,.22,8).rotateX(PI/2),mat.iron,F.pul,Co(i*PI/2)*.17,S(i*PI/2)*.17,0);
st.add(cyl(.05,.05,1.8,8).rotateX(PI/2),mat.iron,-.5,5.25,Z-.85);
{const dx=-.5+2.655,dy=5.55-4.52,L=Math.hypot(dx,dy);st.add(cyl(.022,.022,L,6),mat.rope,(-.62-2.7)/2,(5.53+4.55)/2,Z+.12,0,0,Math.atan2(dy,dx)-PI/2)}
F.rope=mk(cyl(.022,.022,1,6),mat.rope,k,-.2,4,Z);F.bucket=G();k.add(F.bucket);{const b=F.bkt=G();F.bucket.add(b);const w=mk(new T.CylinderGeometry(.34,.25,.46,20,1,true),new T.MeshStandardMaterial({map:mat.wood.map,side:2,roughness:.8,vertexColors:true}),b,0,-.32,0,0,0,0,'#d8a878');mk(cyl(.25,.25,.04,18),mat.wood,b,0,-.53,0);for(const y of[-.18,-.44])mk(tor(y>-.3?.325:.275,.018,6,24).rotateX(PI/2),mat.iron,b,0,y,0);mk(tor(.33,.016,6,20,PI),mat.iron,F.bucket,0,-.12,0)}
F.setBucket=(y,tip=0)=>{F.bucket.position.set(-.2,y,Z);F.bkt.rotation.z=-tip;const t=5.25-(y+.2);F.rope.scale.y=Math.max(.01,t);F.rope.position.y=y+.2+t/2};
st.add(box(.06,.06,.5),mat.iron,.25,4.95,Z);
/* シーソー */
{st.add(box(.7,.1,.7),mat.wood,2.1,.05,Z);for(const s of[-1,1])for(const q of[-1,1])st.add(box(.1,1.95,.08),mat.wood,2.1+q*.14,.98,Z+s*.24,0,0,q*.14,'#b98350');const s=F.saw=G();s.position.set(2.1,1.9,Z);k.add(s);mk(box(2.6,.09,.42),mat.wood,s,0,0,0,0,0,0,'#e8bb84');mk(cyl(.08,.08,.62,14).rotateX(PI/2),mat.brass,s,0,-.02,0);mk(new T.CylinderGeometry(.24,.2,.09,20),mat.brass,s,-1.12,.08,0);mk(box(.28,.24,.3),mat.iron,s,1.1,.16,0);F.setSaw=a=>s.rotation.z=a;}
/* 跳ね上げ棒と信号機 */
F.rod=mk(cyl(.05,.05,.7,10),mat.brass,k,3.25,2.55,Z);F.sig=G();F.sig.position.set(3.25,3.75,Z-.25);k.add(F.sig);mk(box(.62,.15,.05),mat.paint,F.sig,.3,0,0,0,0,0,'#d8372c');mk(box(.1,.15,.055),mat.paint,F.sig,.45,0,0,0,0,0,'#fff');st.add(cyl(.045,.045,1.1,8),mat.iron,3.25,3.4,Z-.3);F.sigL=mk(sph(.09),new T.MeshBasicMaterial({color:'#ff5a3a'}),k,3.25,4.05,Z-.28);
/* 汽車 */
st.add(box(5.7,.1,.8),mat.wood,5.75,2.95,Z,0,0,0,'#c08a5c');for(const s of[-1,1])st.add(box(5.6,.05,.05),mat.iron,5.75,3.03,Z+s*.18);for(let i=0;i<14;i++)st.add(box(.13,.04,.6),mat.wood,3.15+i*.4,3.0,Z,0,0,0,'#7a5234');for(const x of[3.4,5.7,8.0]){st.add(box(.1,.1,1.7),mat.wood,x,2.86,Z-.85);st.add(box(.08,1.0,.08),mat.wood,x,2.5,Z-1.1,.85)}
{const t=F.train=G();k.add(t);t.wheels=[];const wh=(x,r,p)=>{for(const s of[-1,1]){const w=mk(cyl(r,r,.05,16).rotateX(PI/2),mat.brass,p,x,r+.05,s*.2);mk(box(r*1.6,.025,.06),mat.iron,w,0,0,0);w.r=r;t.wheels.push(w)}};
  const e=t.engine=G();t.add(e);mk(box(.8,.1,.34),mat.wood,e,0,.24,0,0,0,0,'#8a3a2a');mk(cyl(.17,.17,.5,18).rotateZ(PI/2),mat.paint,e,.12,.44,0,0,0,0,'#c8402f');for(const x of[-.05,.15,.3])mk(tor(.172,.014,6,20).rotateY(PI/2),mat.brass,e,x,.44,0);mk(cyl(.07,.05,.2,12),mat.iron,e,.25,.68,0);mk(cyl(.09,.07,.06,12),mat.brass,e,.25,.8,0);mk(sph(.06),mat.brass,e,.05,.62,0);mk(box(.3,.46,.36),mat.wood,e,-.26,.5,0,0,0,0,'#3f6a58');mk(box(.38,.05,.44),mat.wood,e,-.26,.75,0,0,0,0,'#c8402f');mk(box(.12,.14,.37),mat.matte,e,-.24,.58,0,0,0,0,'#ffe2a0');mk(sph(.06),new T.MeshBasicMaterial({color:'#fff0b8'}),e,.4,.46,0);wh(.22,.1,e);wh(-.02,.1,e);wh(-.26,.13,e);
  for(let i=0;i<2;i++){const c=G();c.position.x=-.78-i*.66;t.add(c);mk(box(.54,.28,.34),mat.wood,c,0,.35,0,0,0,0,i?'#d8a23a':'#4a7a9a');wh(.16,.09,c);wh(-.16,.09,c);mk(box(.14,.03,.06),mat.iron,c,.33,.26,0);for(let j=0;j<4;j++)mk(box(.2,.13,.02),mat.matte,c,-.14+j*.09,.52,rnd(-.06,.06),0,.3+rnd(.5),rnd(-.2,.2),'#fdf3dc')}
  F.setTrain=x=>{const d=x-(t.x||x);t.x=x;t.position.set(x,3.0,Z);t.wheels.forEach(w=>w.rotation.z-=d/w.r)}}
/* 押しボタン → 光の管 → 磁石 */
st.add(box(.3,.9,.4),mat.iron,8.55,3.4,Z);F.btn=mk(cyl(.15,.15,.16,18).rotateZ(PI/2),mat.paint,k,8.33,3.5,Z,0,0,0,'#e83226');
{const P=[[8.55,3.85],[8.6,4.6],[9.15,5.4],[9.2,7.2],[8.7,8.0],[8.05,7.6],[7.95,6.72]].map(a=>new T.Vector3(a[0],a[1],Z));const cv=F.tubeCurve=new T.CatmullRomCurve3(P);const g=mk(new T.TubeGeometry(cv,70,.13,12),mat.glass,k);g.renderOrder=3;F.tube=mk(new T.TubeGeometry(cv,70,.07,8),new T.MeshBasicMaterial({color:'#ffd67a'}),k);F.tube.castShadow=false;F.tube.geometry.setDrawRange(0,0);F.tubeN=F.tube.geometry.index.count;for(const t of[0,.33,.66,1]){const p=cv.getPoint(t),d=cv.getTangent(t);const r=mk(tor(.15,.035,8,18),mat.brass,k,p.x,p.y,p.z);r.lookAt(p.clone().add(d))}
  F.setTube=p=>F.tube.geometry.setDrawRange(0,Math.floor(F.tubeN*p/3)*3);
  const m=F.magnet=G();m.position.set(7.95,6.55,Z);m.rotation.z=-.62;k.add(m);mk(tor(.24,.09,10,20,PI),mat.paint,m,0,-.05,0,0,0,0,'#d8231c');for(const s of[-1,1])mk(cyl(.092,.092,.16,14),mat.iron,m,s*.24,-.12,0,0,0,0,'#fff');st.add(box(.1,.1,1.7),mat.iron,7.95,6.65,Z-.85);}
/* 大きな振り子 */
{const p=F.pend=G();p.position.set(5.4,9.0,Z);k.add(p);mk(cyl(.035,.035,3.3,10),mat.brass,p,0,-1.65,0);const b=G();b.position.y=-3.6;p.add(b);mk(cyl(.52,.52,.16,36).rotateX(PI/2),mat.brass,b);mk(tor(.42,.03,8,32),mat.copper,b,0,0,.09);mk(gearGeo(.24,8,.06),mat.copper,b,0,0,.1);mk(sph(.08),mat.brass,b,0,-.6,0);st.add(box(1.5,.7,.6),mat.wood,5.4,9.15,Z-.1,0,0,0,'#b07c50');mk(cyl(.13,.13,.7,18).rotateX(PI/2),mat.brass,p);st.add(box(.12,.3,.12),mat.iron,5.4,4.35,Z);F.spark0=new T.Vector3(5.4,4.55,Z);F.setPend=a=>p.rotation.z=a;F.pendHold=.64}
/* 電球 */
{const N=F.bulbN=26,pos=[];const cr=(t)=>{const x=mix(8.6,-9.2,t),s=(t*5)%1;return[x,9.95-4*s*(1-s)*.55,-1.5]};const pts=[];for(let i=0;i<=100;i++)pts.push(new T.Vector3(...cr(i/100*.9999)));mk(new T.TubeGeometry(new T.CatmullRomCurve3(pts),160,.018,5),mat.iron,k,0,0,0,0,0,0,'#222');for(let i=0;i<N;i++){const p=cr((i+.5)/N);p[1]-=.2;pos.push(...p);st.add(cyl(.05,.05,.12,10),mat.brass,p[0],p[1]+.13,p[2])}
  const im=F.bulbs=new T.InstancedMesh(sph(.1,12,10),new T.MeshBasicMaterial({color:'#fff'}),N),m=new T.Matrix4();for(let i=0;i<N;i++){m.makeTranslation(pos[i*3],pos[i*3+1],pos[i*3+2]);im.setMatrixAt(i,m);im.setColorAt(i,new T.Color('#4a3a2a'))}k.add(im);im.frustumCulled=false;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));F.bCol=new T.BufferAttribute(new Float32Array(N*3),3);g.setAttribute('color',F.bCol);F.bGlow=new T.Points(g,new T.PointsMaterial({map:NK.glowTex,size:2.1,vertexColors:true,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));F.bGlow.frustumCulled=false;k.add(F.bGlow);F.bPos=pos;
  F.bulb=(i,v)=>{const c=new T.Color('#4a3a2a').lerp(new T.Color('#fff0c0'),v);im.setColorAt(i,c);im.instanceColor.needsUpdate=true;F.bCol.setXYZ(i,1*v*.75,.68*v*.75,.32*v*.75);F.bCol.needsUpdate=true};}

/* ━━━ 製造装置 ━━━ */
{const m=F.machine=G();m.position.set(-9.9,0,-1.5);room.add(m);const b=new NK.Batch();
  b.add(cyl(1.55,1.65,.3,40),mat.iron,0,.15,0);b.add(cyl(1.35,1.35,2.7,44),mat.copper,0,1.65,0);for(const y of[.38,1.0,2.95])b.add(tor(1.37,.06,8,44).rotateX(PI/2),mat.brass,0,y,0);for(let i=0;i<22;i++){const a=i/22*PI*2;b.add(sph(.045,8,6),mat.brass,Co(a)*1.38,.68,S(a)*1.38);b.add(sph(.045,8,6),mat.brass,Co(a)*1.38,2.8,S(a)*1.38)}
  b.add(new T.SphereGeometry(1.35,40,14,0,PI*2,0,PI/2),mat.copper,0,3.0,0,0,0,0,'#fff',[1,.72,1]);
  /* 煙突・配管 */
  b.add(cyl(.3,.36,3.6,22),mat.iron,-.65,5.2,-.5);b.add(tor(.33,.05,8,22).rotateX(PI/2),mat.brass,-.65,6.95,-.5);b.add(cyl(.42,.3,.35,22,true),mat.iron,-.65,7.15,-.5);
  for(const[s,c]of[[-1,'brass'],[1,'copper']]){const q=new T.CatmullRomCurve3([[s*1.2,1.2,.6],[s*1.75,1.3,.5],[s*1.85,2.4,.3],[s*1.5,3.4,.2],[s*.9,3.6,.2]].map(a=>new T.Vector3(...a)));b.add(new T.TubeGeometry(q,30,.11,12),mat[c])}
  /* じょうご */
  b.add(new T.CylinderGeometry(.62,.16,.6,30,1,true),new T.MeshStandardMaterial({color:'#e8b45a',metalness:1,roughness:.28,envMap:NK.env,side:2,vertexColors:true}),.62,4.35,.35);b.add(cyl(.15,.15,.5,16),mat.brass,.62,3.88,.35);b.add(tor(.62,.045,8,32).rotateX(PI/2),mat.brass,.62,4.65,.35);F.funnel=new T.Vector3(-9.9+.62,4.7,-1.15);
  /* 銘板 */
  const[c,g]=NK.cv(512,128);g.fillStyle='#4a2c16';g.fillRect(0,0,512,128);g.strokeStyle='#e8c070';g.lineWidth=7;g.strokeRect(9,9,494,110);g.fillStyle='#ffe2a0';g.font='bold 62px "NK Kiwi","Hiragino Maru Gothic ProN",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ありがとう製造機',256,68);const pl=mk(new T.PlaneGeometry(1.7,.42),new T.MeshStandardMaterial({map:tex(c),roughness:.5}),m,0,2.98,1.42);
  /* 覗き窓 */
  b.add(tor(.66,.1,12,40),mat.brass,0,1.98,1.32);F.chamber=mk(new T.CircleGeometry(.62,36),new T.MeshBasicMaterial({color:'#1a0e08'}),m,0,1.98,1.37);F.chamber.castShadow=false;const gl=mk(new T.SphereGeometry(.64,28,12,0,PI*2,0,PI/2).rotateX(PI/2),mat.glass,m,0,1.98,1.36);gl.scale.z=.35;gl.renderOrder=5;
  F.swirl=['#ff9a5a','#7ac8ff','#ff8ab8'].map(c=>{const s=NK.glow(c,.8,0);s.position.set(0,1.98,1.45);s.renderOrder=4;m.add(s);return s});F.core=NK.glow('#ffe0a0',1.9,0);F.core.position.set(0,1.98,1.5);m.add(F.core);
  /* 計器 */
  F.needles=[];for(const[x,y]of[[-.95,2.5],[.95,2.5]]){const z=1.0,g=G();g.position.set(x,y,z);g.rotation.y=x*.75;m.add(g);mk(cyl(.2,.2,.1,24).rotateX(PI/2),mat.brass,g);mk(new T.CircleGeometry(.165,24),new T.MeshStandardMaterial({color:'#fff4d8'}),g,0,0,.055);const n=G();n.position.z=.065;g.add(n);mk(box(.018,.13,.01),mat.paint,n,0,.055,0,0,0,0,'#c8231c');n.rotation.z=1.2;F.needles.push(n)}
  F.mg=[gear(.42,10,mat.brass,m,-1.02,1.35,1.12,.1),gear(.27,7,mat.copper,m,-.52,1.05,1.36,.1)];F.mg[0].rotation.order=F.mg[1].rotation.order='YXZ';F.mg[0].rotation.y=-.6;F.mg[1].rotation.y=-.3;
  /* 手紙の出口 */
  b.add(box(.95,.34,.3),mat.brass,0,.98,1.35);b.add(box(.8,.09,.32),mat.matte,0,.96,1.36,0,0,0,'#120a06');b.add(box(.95,.05,.55),mat.wood,0,.74,1.68,.12,0,0,'#e8bb84');
  /* 玉の出口 */
  b.add(cyl(.24,.24,.7,18).rotateZ(PI/2),mat.brass,1.5,2.15,1.6-.7);
  F.lamps=[];for(let i=0;i<7;i++){const a=PI*(.18+.64*i/6),x=Co(a)*1.0,y=2.0+S(a)*1.0;const l=mk(sph(.06,10,8),new T.MeshBasicMaterial({color:'#4a3a2a'}),m,x,y+.02,1.36*Math.sqrt(Math.max(.1,1-x*x/1.9))+.02);const g=NK.glow('#ffb050',.55,0);g.position.copy(l.position);g.position.z+=.08;m.add(g);l.gl=g;F.lamps.push(l)}F.lamp=(i,v)=>{const l=F.lamps[i];l.material.color.set('#4a3a2a').lerp(new T.Color('#fff0c0'),v);l.gl.material.opacity=v};
  b.build(m);F.chimney=new T.Vector3(-10.55,7.4,-2.0);
  F.mGlow=NK.glow('#ffb050',9,0);F.mGlow.position.set(0,2.2,.2);m.add(F.mGlow);
  /* 光の道 */
  F.streams=['#ff9a5a','#7ac8ff','#ff8ab8'].map((c,i)=>{const q=new T.CatmullRomCurve3([[.62,4.5,.45],[.85-.25*i,3.9,1.05+.1*i],[.95-.6*i,3.35,1.4],[.6-.55*i,2.7,1.62],[.1-.08*i,2.1,1.55]].map(a=>new T.Vector3(...a)));const t=mk(new T.TubeGeometry(q,40,.045,7),new T.MeshBasicMaterial({color:c,toneMapped:false}),m);t.castShadow=false;t.n=t.geometry.index.count;t.set=(a,b)=>{const s=Math.floor(t.n/3*a)*3;t.geometry.setDrawRange(s,Math.max(0,Math.floor(t.n/3*b)*3-s))};t.set(0,0);return t});
}
/* 最後の玉のレールと完成スイッチ */
F.rc=[[-8.05,2.15],[-5.95,1.42]];F.Zc=-.1;rail(...F.rc[0],...F.rc[1],F.Zc,2);
{const s=F.sw=G();s.position.set(-5.35,0,F.Zc);room.add(s);mk(box(.5,1.5,.5),mat.wood,s,0,.75,0,0,0,0,'#a87448');mk(box(.6,.1,.6),mat.brass,s,0,1.5,0);F.swBtn=mk(cyl(.2,.2,.14,22).rotateZ(PI/2),mat.paint,s,-.3,1.25,0,0,0,0,'#46b04a');const[c,g]=NK.cv(128,64);g.fillStyle='#fff4d8';g.fillRect(0,0,128,64);g.fillStyle='#3a2414';g.font='bold 44px "NK Kiwi",serif';g.textAlign='center';g.fillText('完成',64,48);mk(new T.PlaneGeometry(.42,.21),new T.MeshStandardMaterial({map:tex(c)}),s,0,1.12,.256)}

/* ━━━ 遊び道具 ━━━ */
{const b=F.boxG=G();b.position.set(4.3,0,1.3);b.rotation.y=-.18;room.add(b);const w=1.25,h=.85,d=1.1;for(const[x,y,z,a,q,e]of[[0,h/2,d/2,w,h,.04],[0,h/2,-d/2,w,h,.04],[-w/2,h/2,0,.04,h,d],[w/2,h/2,0,.04,h,d]])mk(box(a,q,e,1),mat.card,b,x,y,z);F.flaps=[[0,h,d/2,'x',1],[0,h,-d/2,'x',-1],[-w/2,h,0,'z',1],[w/2,h,0,'z',-1]].map(([x,y,z,ax,s])=>{const g=G();g.position.set(x,y,z);b.add(g);mk(ax==='x'?box(w,.03,.4,1):box(.4,.03,d,1),mat.card,g,ax==='x'?0:-s*.2,0,ax==='x'?s*.2:0,0,0,0,'#f0d4ac');g.ax=ax;g.s=s;g.rotation[ax]=ax==='x'?s*.75:s*.75;return g});
  const[c,g]=NK.cv(256,128);g.fillStyle='#fff';g.globalAlpha=0;g.fillRect(0,0,256,128);g.globalAlpha=.75;g.fillStyle='#7a4a22';g.font='bold 40px "NK Kiwi",serif';g.textAlign='center';g.fillText('ねこ在中？',128,74);mk(new T.PlaneGeometry(.9,.45),new T.MeshStandardMaterial({map:tex(c),transparent:true}),b,0,.42,d/2+.025)}
{/* 猫じゃらし */const g=F.toy=G();g.position.set(2.95,0,2.15);room.add(g);mk(cyl(.17,.13,.36,18),mat.paint,g,0,.18,0,0,0,0,'#5a8aa0');F.stick=mk(cyl(.018,.022,1,7),mat.wood,room,0,0,0,0,0,0,'#7ab06a');const t=F.tip=G();room.add(t);const m=new T.MeshLambertMaterial({color:'#b9d06a'});for(let i=0;i<46;i++){const a=i*2.4,y=i/46*.5;const s=new T.Mesh(new T.ConeGeometry(.02,.17,4),m);s.position.set(Co(a)*.05,y,S(a)*.05);s.rotation.set(S(a)*1.1,0,-Co(a)*1.1);t.add(s)}const co=mk(new T.CapsuleGeometry(.055,.42,4,8),mat.matte,t,0,.25,0,0,0,0,'#9cb84e');
  F.tipHome=new T.Vector3(3.2,1.45,2.15);F.tipPos=F.tipHome.clone();F.setToy=()=>{const a=new T.Vector3(2.95,.3,2.15),b=F.tipPos,d=b.clone().sub(a);F.stick.position.copy(a).addScaledVector(d,.5);F.stick.scale.y=d.length();F.stick.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());t.position.copy(b);t.quaternion.copy(F.stick.quaternion);t.rotation.z-=.35}}
{/* 休憩室の小窓 */const g=F.nook=G();g.position.set(5.2,0,-5.4);room.add(g);const w=mk(new T.PlaneGeometry(3,3),new T.MeshStandardMaterial({color:'#e8c08a'}),g,0,1.7,-.7);mk(box(1.6,.08,.7),mat.wood,g,0,1.05,.55);mk(cyl(.1,.08,.16,14),mat.paint,g,.4,1.18,.6,0,0,0,'#6a9a8a');mk(sph(.12,14,10),mat.paint,g,-.42,1.2,.55,0,0,0,'#8a5a3a');F.nookL=new T.PointLight('#ffc070',0,4);F.nookL.position.set(0,2.2,.6);g.add(F.nookL);st.add(tor(.76,.09,10,40),mat.brass,5.2,1.75,-3.98);
  F.shut=[-1,1].map(s=>{const p=G();p.position.set(5.2+s*.76,1.75,-3.86);room.add(p);const sh=new T.Shape();sh.absarc(0,0,.75,s>0?PI/2:-PI/2,s>0?PI*1.5:PI/2);const q=mk(worldUV(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),.5),mat.wood,p,-s*.76,0,0,0,0,0,'#d8a878');mk(sph(.04),mat.brass,p,-s*.64,0,.09);p.s=s;return p})}
/* 肉球 */
{const[c,g]=NK.cv(128,128);const e=(x,y,a,b,r)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};g.fillStyle='#fff';e(64,82,27,22,0);e(30,54,11,15,-.4);e(50,34,11,16,-.1);e(78,34,11,16,.1);e(98,54,11,15,.4);const pt=tex(c);F.paws=[[.55,.32,2.115,0,room],[-11.0,1.45,.02,-.75,room],[-1.6,.44,1.1,0,room],[.4,2.95,-3.68,0,room],[8.0,2.55,-1.75,0,room]].map(([x,y,z,ry],i)=>{const m=new T.MeshStandardMaterial({map:pt,transparent:true,color:'#ff9d8a',emissive:'#ff7a5a',emissiveIntensity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});const p=mk(new T.PlaneGeometry(.27,.27),m,room,x,y,z,0,ry,.2*(i%2?1:-1));p.castShadow=false;p.found=false;return p});
 st.add(box(.7,.5,.06),mat.wood,8.0,2.55,-1.8,0,0,0,'#a87448')}
/* 材料の光 */
F.orbs=[['出会い','#ff9a5a',[-6.95,2.9,-3.3],[-6.5,3.0,-.6]],['思い出','#7ac8ff',[-1.62,2.75,-3.75],[-1.2,3.1,-1.4]],['感謝','#ff8ab8',[2.02,.8,1.85],[1.95,1.75,2.7]]].map(([n,c,h,o])=>{const g=G();g.position.set(...h);room.add(g);const b=new T.Mesh(sph(.13,16,12),new T.MeshBasicMaterial({color:new T.Color(c).lerp(new T.Color('#fff'),.25),toneMapped:false}));g.add(b);const a=NK.glow(c,1.3,.95),a2=NK.glow('#fff',.22,.6);g.add(a,a2);g.name=n;g.home=new T.Vector3(...h);g.outP=new T.Vector3(...o);g.gl=a;g.col=c;return g});
/* 封筒 */
F.makeLetter=()=>{const g=G();const pm=new T.MeshStandardMaterial({color:'#fbf0d8',roughness:.9});const b=mk(box(.62,.42,.025,1),pm,g);const sh=new T.Shape([[-.31,0],[.31,0],[.04,-.24],[-.04,-.24]].map(a=>new T.Vector2(...a)));mk(new T.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:false}),new T.MeshStandardMaterial({color:'#efdcb8',roughness:.9}),g,0,.205,.014);mk(cyl(.065,.07,.03,18).rotateX(PI/2),new T.MeshStandardMaterial({color:'#b8241e',roughness:.35}),g,0,-.02,.03);const s=NK.glow('#ffcf7a',1.5,.55);s.position.z=-.05;g.add(s);g.gl=s;room.add(g);return g};F.letter=F.makeLetter();
/* 宴会 */
{const p=F.party=G();p.position.set(-3.4,0,3.0);room.add(p);const b=new NK.Batch();b.add(cyl(1.15,1.15,.08,36),mat.wood,0,.5,0,0,0,0,'#e8bb84',[1.5,1,.72]);for(const x of[-1,1])b.add(cyl(.07,.07,.5,10),mat.wood,x,.25,0);b.add(cyl(.4,.34,.05,24),mat.paint,0,.57,0,0,0,0,'#f6ead8');for(let i=0;i<9;i++){const a=i*2.3,r=i?.2:0;const f=box(.24,.07,.1,1);b.add(f,mat.matte,Co(a)*r,.63+(i%3)*.06,S(a)*r,0,a,0,'#e8a868')}for(const[x,z,c]of[[-1.1,.1,'#c8402f'],[1.1,.15,'#4a7a9a'],[-.7,-.45,'#d8a23a'],[.75,-.4,'#7ab06a'],[-.6,.45,'#c878a8'],[.55,.5,'#5aa0b8']])b.add(cyl(.08,.06,.15,12),mat.paint,x,.62,z,0,0,0,c);b.add(cyl(.14,.14,.5,14),mat.paint,-.35,.79,-.35,0,0,0,'#3f5a4a');b.add(cyl(.05,.1,.2,12),mat.paint,-.35,1.12,-.35,0,0,0,'#3f5a4a');b.build(p);
  const[c,g]=NK.cv(512,96);const cs=['#d8544a','#e8b03a','#6aa88a','#5a8ac0','#c878a8'];for(let i=0;i<10;i++){g.fillStyle=cs[i%5];g.beginPath();g.moveTo(i*51+3,8);g.lineTo(i*51+48,8);g.lineTo(i*51+25,84);g.fill()}g.fillStyle='#fff';g.fillRect(0,4,512,5);const fl=mk(new T.PlaneGeometry(5.4,.8),new T.MeshStandardMaterial({map:tex(c),transparent:true,side:2,roughness:1}),p,0,4.0,-1.6);}
/* 正月飾り */
{const n=F.ny=G();room.add(n);const b=new NK.Batch();const kado=(x,z,s=1)=>{b.add(cyl(.34*s,.34*s,.55*s,20),mat.matte,x,.28*s,z,0,0,0,'#c8a860');for(const y of[.12,.42])b.add(tor(.35*s,.035*s,6,22).rotateX(PI/2),mat.rope,x,y*s,z);[[0,1.7,0],[-.14,1.4,.08],[.14,1.2,.08]].forEach(([dx,h,dz])=>{b.add(cyl(.085*s,.085*s,h*s,12),mat.paint,x+dx*s,(h/2+.35)*s,z+dz*s,0,0,0,'#6a9a4a');b.add(cyl(.086*s,.086*s,.03,12),mat.paint,x+dx*s,(h*.55+.35)*s,z+dz*s,0,0,0,'#46702e');b.add(cyl(.07*s,.07*s,.015,12),mat.paint,x+dx*s,(h+.35)*s+.005,z+dz*s,.0,0,0,'#efe6b0')});for(let i=0;i<16;i++){const a=i*.8;b.add(new T.ConeGeometry(.03*s,.5*s,5),mat.matte,x+Co(a)*.25*s,.72*s,z+S(a)*.25*s,S(a)*.8,0,-Co(a)*.8,'#3a6a3a')}for(let i=0;i<4;i++)b.add(sph(.05*s,8,6),mat.paint,x+(-.2+i*.13)*s,.66*s,z+.3*s,0,0,0,i%2?'#fff':'#d8372c')};kado(-11.5,1.6,1.15);kado(-7.7,1.0,.95);kado(3.3,-.5,1.2);
  const kag=(x,y,z,s)=>{b.add(box(.9*s,.12*s,.6*s),mat.wood,x,y+.06*s,z,0,0,0,'#f0d8b0');b.add(sph(.36*s,22,12),mat.matte,x,y+.28*s,z,0,0,0,'#fffaf0',[1,.5,1]);b.add(sph(.26*s,22,12),mat.matte,x,y+.52*s,z,0,0,0,'#fffaf0',[1,.5,1]);b.add(sph(.12*s,14,10),mat.paint,x,y+.73*s,z,0,0,0,'#f08a24');b.add(sph(.05*s,8,6),mat.matte,x+.05*s,y+.86*s,z,0,0,0,'#3a7a3a',[1.6,.5,.8])};kag(-3.7,1.1,-3.1,1);kag(.5,1.1,1.95,.5);
  const shime=(x,y,z,s)=>{for(let i=0;i<22;i++){const t=i/21-.5;b.add(sph(.11*s*(1-Math.abs(t)*1.1),8,6),mat.rope,x+t*2*s,y-(1-4*t*t)*.22*s,z,0,0,i%2?.7:-.2,'#ffe9b0',[1.5,1,1])}for(const q of[-.5,0,.5]){for(let j=0;j<3;j++)b.add(box(.15*s,.15*s,.012,1),mat.matte,x+q*s+(j%2?.06:0)*s,y-(.4+j*.14)*s,z+.08*s,0,0,.35,'#fff')}b.add(sph(.1*s,12,10),mat.paint,x,y-.05*s,z+.12*s,0,0,0,'#f08a24')};shime(-9.9,3.75,.12,.8);shime(1.55,5.25,-3.55,.85);shime(-7.25,5.2,-3.55,.8);b.build(n)}

st.build(room);nc.build(room,false);

/* ━━━ 外観 ━━━ */
const out=F.out=G();scene.add(out);const ob=new NK.Batch();{
  const door=rectHole(-1.15,0,1.15,3.35),h=[rectHole(-4.35,1.85,-2.45,3.95),rectHole(2.45,1.85,4.35,3.95)];
  const s=new T.Shape([[-5.6,0],[-1.15,0],[-1.15,3.35],[1.15,3.35],[1.15,0],[5.6,0],[5.6,5.6],[0,9.2],[-5.6,5.6]].map(a=>new T.Vector2(...a)));h.forEach(q=>s.holes.push(q));const rw=new T.Path();rw.absarc(0,6.6,.62,0,PI*2);s.holes.push(rw);
  ob.add(worldUV(new T.ExtrudeGeometry(s,{depth:.35,bevelEnabled:false}),.19),mat.brick,0,0,7,0,0,0,'#c8b4b0');
  for(const q of[-1,1]){const L=Math.hypot(6.3,4.05),a=Math.atan2(-4.05*q,6.3);ob.add(box(L,.26,3.4),mat.wood,q*3.1,7.38,6.5,0,0,a,'#5a4030');ob.add(box(L+.1,.34,3.5),mat.snow,q*3.1,7.66,6.5,0,0,a);for(let i=0;i<9;i++)ob.add(sph(.24,10,8),mat.snow,q*(.5+i*.68),9.28-(.5+i*.68)*.643,8.2,0,0,a,'#fff',[1.6,rnd(.7,1.1),.8]);for(let i=0;i<8;i++)ob.add(new T.ConeGeometry(.045,rnd(.25,.6),6),mat.snow,q*(.8+i*.7),8.75-(.8+i*.7)*.643,8.15,PI,0,0,'#cfe2ff')}
  ob.add(box(.9,2.4,.9),mat.brick,3.1,8.9,5.8);ob.add(box(1.05,.25,1.05),mat.snow,3.1,10.2,5.8);
  const em=F.winMat=new T.MeshBasicMaterial({color:'#ffc26a'});for(const x of[-3.4,3.4]){const w=mk(new T.PlaneGeometry(3,3),em,out,x,3,5.6);w.castShadow=false;for(const[dx,dy,a,b]of[[0,-1.08,2.15,.14],[0,1.08,2.15,.14],[-.98,0,.14,2.3],[.98,0,.14,2.3],[0,0,.08,2.1],[0,.25,1.9,.08]])ob.add(box(a,b,.14),mat.wood,x+dx,2.9+dy,7.36,0,0,0,'#a87448');ob.add(sph(.5,16,8),mat.snow,x,1.92,7.42,0,0,0,'#fff',[2.1,.26,.42]);ob.add(sph(.5,16,8),mat.snow,x,4.08,7.42,0,0,0,'#fff',[2.1,.2,.3])}
  mk(new T.CircleGeometry(.62,24),em,out,0,6.6,6.95).castShadow=false;ob.add(tor(.64,.08,8,30),mat.wood,0,6.6,7.36);ob.add(box(1.2,.06,.08),mat.wood,0,6.6,7.36);ob.add(box(.06,1.2,.08),mat.wood,0,6.6,7.36);
  for(const x of[-1.25,1.25])ob.add(box(.24,3.5,.3),mat.wood,x,1.75,7.35,0,0,0,'#8a6044');ob.add(box(2.8,.26,.36),mat.wood,0,3.48,7.36,0,0,0,'#8a6044');
  const d=F.door=G();d.position.set(-1.12,0,7.25);out.add(d);mk(box(2.24,3.3,.12),new T.MeshStandardMaterial({map:mat.plank.map,vertexColors:true,roughness:.8}),d,1.12,1.65,0,0,0,0,'#e0a888');for(const y of[.7,2.6])mk(box(1.7,.12,.04),mat.iron,d,.88,y,.08);mk(cyl(.32,.32,.06,24).rotateX(PI/2),mat.brass,d,1.12,2.25,.05);mk(new T.CircleGeometry(.25,24),em,d,1.12,2.25,.085);mk(sph(.08),mat.brass,d,2.02,1.6,.12);
  /* リース */for(let i=0;i<20;i++){const a=i/20*PI*2;mk(sph(.09,8,6),mat.matte,d,1.12+Co(a)*.42,2.25+S(a)*.42,.13,0,0,0,i%4?'#3f7a48':'#d8372c')}
  /* 看板 */const[c,g]=NK.cv(1024,256);g.drawImage(D.wood('#8a5a34','#3a2010',2),0,0,1024,256);g.strokeStyle='#3a2010';g.lineWidth=18;g.strokeRect(9,9,1006,238);g.textAlign='center';g.textBaseline='middle';g.font='108px "NK Kiwi","Hiragino Maru Gothic ProN",serif';g.fillStyle='#2a1408';g.fillText('ありがとう製造所',516,118);g.fillStyle='#ffe9b8';g.fillText('ありがとう製造所',512,113);g.font='34px "NK Kiwi",serif';g.fillStyle='#f0cd90';g.fillText('THE CAT THANK YOU FACTORY',512,208);
  const sg=G();sg.position.set(0,4.55,7.55);out.add(sg);mk(box(4.4,1.1,.12,1),mat.wood,sg);mk(new T.PlaneGeometry(4.36,1.07),new T.MeshStandardMaterial({map:tex(c),roughness:.7,emissive:'#ffb870',emissiveIntensity:.06}),sg,0,0,.066);ob.add(sph(.5,18,8),mat.snow,0,5.12,7.55,0,0,0,'#fff',[4.4,.24,.36]);for(const x of[-1.5,1.5]){ob.add(cyl(.02,.02,.5,6),mat.iron,x,5.35,7.5);const l=NK.glow('#ffb060',1.5,.6);l.position.set(x,3.95,7.75);out.add(l)}
  /* 呼び鈴 */const b=F.dbell=G();b.position.set(1.85,2.75,7.75);out.add(b);const pr=[[0,0],[.08,-.01],[.14,-.06],[.17,-.2],[.2,-.32],[.29,-.4],[.27,-.41]].map(a=>new T.Vector2(...a));mk(new T.LatheGeometry(pr,24),new T.MeshStandardMaterial({color:'#f0b84a',metalness:1,roughness:.18,envMap:NK.env,envMapIntensity:1.4,side:2}),b,0,-.08,0);mk(sph(.06),mat.iron,b,0,-.52,0);mk(cyl(.014,.014,.34,6),mat.rope,b,0,-.72,0);mk(sph(.06),mat.paint,b,0,-.92,0,0,0,0,'#d8372c');ob.add(box(.08,.08,.6),mat.iron,1.85,2.78,7.6);ob.add(box(.3,.5,.06),mat.wood,1.85,2.75,7.37);F.bellGlow=NK.glow('#ffc060',1.7,.5);F.bellGlow.position.set(1.85,2.45,7.7);out.add(F.bellGlow);
  /* 雪の庭・木・街灯 */
  const gr=new T.PlaneGeometry(90,60,50,34),p=gr.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.abs(x)<1.6?S(y*1.3)*.03-.05:S(x*.5)*.22+S(y*.6+x*.2)*.2+Math.min(3.5,Math.max(0,Math.abs(x)-7)*.22))}gr.computeVertexNormals();ob.add(gr,mat.snow,0,0,37.1,-PI/2);
  const bk=new T.PlaneGeometry(120,30);
  const tree=(x,z,s)=>{ob.add(cyl(.14*s,.18*s,.8*s,8),mat.wood,x,.4*s,z);for(let i=0;i<4;i++){ob.add(new T.ConeGeometry((1.25-i*.27)*s,1.25*s,12),mat.matte,x,(1.2+i*.72)*s,z,0,i,0,'#2c4c44');ob.add(new T.ConeGeometry((1.12-i*.25)*s,.9*s,12),mat.snow,x,(1.42+i*.72)*s,z,0,i,0,'#dfe9fb')}};for(const[x,z,s]of[[-6.6,9.5,1.5],[-8.8,7,2],[7.2,9,1.7],[9.4,6.5,2.2],[-5,13.5,.9],[5.6,13,1],[-12,4,2.6],[13,3,2.8],[-3.9,16,.55]])tree(x,z,s);
  ob.add(cyl(.07,.09,3,10),mat.iron,-2.35,1.5,10.4);ob.add(box(.34,.44,.34),new T.MeshBasicMaterial({color:'#ffd890',vertexColors:true}),-2.35,3.2,10.4);ob.add(new T.ConeGeometry(.34,.26,4),mat.iron,-2.35,3.55,10.4,0,PI/4);ob.add(sph(.2,10,6),mat.snow,-2.35,3.66,10.4,0,0,0,'#fff',[1.2,.5,1.2]);const lg=NK.glow('#ffb860',3.6,.75);lg.position.set(-2.35,3.2,10.5);out.add(lg);
  /* 雪だるま猫 */ob.add(sph(.6,20,14),mat.snow,3.1,.5,10.6);ob.add(sph(.42,20,14),mat.snow,3.1,1.35,10.6);for(const s of[-1,1]){ob.add(new T.ConeGeometry(.13,.28,8),mat.snow,3.1+s*.24,1.77,10.6,0,0,-s*.25);ob.add(sph(.045,8,6),mat.iron,3.1+s*.14,1.42,10.99,0,0,0,'#111')}ob.add(sph(.04,8,6),mat.paint,3.1,1.31,11.03,0,0,0,'#e07a6a');ob.add(tor(.36,.09,8,22).rotateX(PI/2),mat.matte,3.1,1.02,10.6,0,0,0,'#c8372f');
  /* 夜空 */const[sc,q]=NK.cv(512,512),l=q.createLinearGradient(0,0,0,512);l.addColorStop(0,'#060b20');l.addColorStop(.55,'#152a5a');l.addColorStop(.8,'#3a5488');l.addColorStop(1,'#7488b4');q.fillStyle=l;q.fillRect(0,0,512,512);for(let i=0;i<150;i++){q.globalAlpha=rnd(.2,.9);q.fillStyle='#fff';q.fillRect(rnd(512),rnd(300),1.5,1.5)}q.globalAlpha=1;const mg=q.createRadialGradient(370,120,0,370,120,90);mg.addColorStop(0,'rgba(255,250,225,1)');mg.addColorStop(.24,'rgba(255,248,220,1)');mg.addColorStop(.27,'rgba(200,215,255,.35)');mg.addColorStop(1,'rgba(160,190,255,0)');q.fillStyle=mg;q.fillRect(0,0,512,512);const sk=mk(new T.PlaneGeometry(70,56),new T.MeshBasicMaterial({map:tex(sc),fog:false}),out,0,20,-14);sk.castShadow=sk.receiveShadow=false;
}
ob.build(out);
{const N=520,p=new Float32Array(N*3),v=F.snowV=[];for(let i=0;i<N;i++){p[i*3]=rnd(-14,14);p[i*3+1]=rnd(0,14);p[i*3+2]=rnd(8,26);v.push([rnd(.5,1.2),rnd(6.28)])}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));F.snow=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:.16,transparent:true,depthWrite:false,color:'#fff',opacity:.9}));F.snow.frustumCulled=false;out.add(F.snow)}

/* ━━━ 光 ━━━ */
const hemi=new T.HemisphereLight('#ffe0b8','#4a2c1c',.5),key=F.keyL=new T.DirectionalLight('#ffd9a4',1);key.castShadow=true;key.shadow.mapSize.set(1024,1024);const sc=key.shadow.camera;sc.left=-7;sc.right=7;sc.top=9;sc.bottom=-7;sc.near=1;sc.far=34;key.shadow.bias=-.0008;key.shadow.normalBias=.03;scene.add(hemi,key,key.target);
const p1=new T.PointLight('#ff9a40',0,9,1.6),p2=new T.PointLight('#ffb050',0,11,1.5),p3=new T.PointLight('#6a8ae0',0,8,1.5);p1.position.set(2.0,2.1,2.4);p2.position.set(-9.6,2.6,2.2);p3.position.set(-7.2,3.6,-2.6);scene.add(p1,p2);
F.L={pow:0,out:1,gold:0};F.light=()=>{const l=F.L,o=l.out,w=l.pow,g=l.gold;hemi.intensity=mix(mix(.55,.85,w),.75,o)+g*.28;hemi.color.set('#ffe8cf').lerp(new T.Color('#93b0f0'),o);hemi.groundColor.set('#6e5440').lerp(new T.Color('#54649c'),o);key.intensity=mix(mix(1.0,1.75,w),.55,o)+g*.25;key.color.set('#ffdfb8').lerp(new T.Color('#a8c0ff'),o).lerp(new T.Color('#ffc860'),g*.4);p1.intensity=o>.5?1.6:1.5;p1.position.set(...(o>.5?[.4,3.6,9.2]:[2.0,2.1,2.4]));p2.intensity=o>.5?0:mix(.35,1.0,w)+g*1.9;p3.intensity=o>.5?0:.8*(1-g);if(F.goldEl){const v=g>.02;if(F.goldOn!==v){F.goldOn=v;F.goldEl.style.display=v?'block':'none'}if(v)F.goldEl.style.opacity=(g*.75).toFixed(2)}scene.fog.color.set('#24161a').lerp(new T.Color('#2c4478'),o);scene.background.copy(scene.fog.color);{const U=NK.furU,cp=(a,l)=>a.value.copy(l.color).multiplyScalar(l.intensity);cp(U.uHs,hemi);U.uHg.value.copy(hemi.groundColor).multiplyScalar(hemi.intensity);cp(U.uDc,key);U.uDd.value.set(4.5,10,10).normalize();U.uP1.value.copy(p1.position);cp(U.uC1,p1);U.uP2.value.copy(p2.position);cp(U.uC2,p2);U.uFc.value.copy(scene.fog.color)}F.mGlow.material.opacity=g*.55};
F.bulbsLit=0;

/* ━━━ 粒子（煙はわた、火花は光の粒） ━━━ */
F.puffs=[];for(let i=0;i<64;i++){const s=new T.Sprite(new T.SpriteMaterial({map:NK.puffTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);F.puffs.push({s,life:0})}let pi=0;
F.puff=(x,y,z,o={})=>{const p=F.puffs[pi++%F.puffs.length],q=o.col||'#efe6dc';p.s.material.color.set(q);p.s.position.set(x,y,z);p.s.material.rotation=rnd(6.28);p.v=[(o.vx||0)+rnd(-.35,.35),(o.vy??1)+rnd(-.2,.3),(o.vz||0)+rnd(-.2,.2)];p.max=p.life=o.life||rnd(1.1,1.9);p.sz=o.size||rnd(.5,.9);p.s.visible=true};
const PN=260,pp=new Float32Array(PN*3),pc=new Float32Array(PN*3),ps=[];for(let i=0;i<PN;i++){ps.push({life:0});pp[i*3+1]=-99}const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pts=new T.Points(pg,new T.PointsMaterial({map:NK.glowTex,size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));pts.frustumCulled=false;scene.add(pts);let si=0;
F.spark=(x,y,z,n=10,o={})=>{for(let i=0;i<n;i++){const k=si++%PN,p=ps[k],a=rnd(6.28),b=rnd(-1,1),s=rnd(.4,1)*(o.sp??2.4);p.v=[Co(a)*s,b*s+(o.up??1.2),S(a)*s*.6];p.g=o.g??5;p.max=p.life=rnd(.5,1)*(o.life||.8);p.c=new T.Color(o.col||'#ffc860');pp[k*3]=x+rnd(-1,1)*(o.w||0);pp[k*3+1]=y+rnd(-1,1)*(o.h||0);pp[k*3+2]=z}};
/* 空気中のほこり */
{const N=70,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=rnd(-12,10);p[i*3+1]=rnd(.5,9);p[i*3+2]=rnd(-3,4)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));F.dust=new T.Points(g,new T.PointsMaterial({map:NK.softTex,size:.05,transparent:true,opacity:.5,depthWrite:false,color:'#ffd9a0'}));room.add(F.dust)}

F.spin=0;F.bellV=0;F.dbV=0;F.sway=0;
F.update=dt=>{const t=NK.time;F.floor2.visible=!out.visible;
  F.deco.forEach(g=>g.rotation.z+=g.sp*F.spin*dt);F.mg[0].rotation.z+=F.spin*dt*1.2;F.mg[1].rotation.z-=F.spin*dt*1.9;
  if(out.visible){const p=F.snow.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-F.snowV[i][0]*dt;if(y<0)y+=14;p.setY(i,y);p.setX(i,p.getX(i)+S(t+F.snowV[i][1])*.25*dt)}p.needsUpdate=true;const a=NK.camera.position;F.snow.position.z=a.z>24?a.z-24:0}
  for(const p of F.puffs)if(p.life>0){p.life-=dt;const k=1-p.life/p.max;p.v[0]*=1-dt*1.4;p.v[1]*=1-dt*.7;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt;p.s.scale.setScalar(p.sz*(.5+k*1.7));p.s.material.opacity=Math.min(1,k*7)*(1-k)*1.0;if(p.life<=0)p.s.visible=false}
  let any=false;for(let i=0;i<PN;i++){const p=ps[i];if(p.life>0){any=true;p.life-=dt;p.v[1]-=p.g*dt;pp[i*3]+=p.v[0]*dt;pp[i*3+1]+=p.v[1]*dt;pp[i*3+2]+=p.v[2]*dt;const k=Math.max(0,p.life/p.max);pc[i*3]=p.c.r*k;pc[i*3+1]=p.c.g*k;pc[i*3+2]=p.c.b*k;if(p.life<=0)pp[i*3+1]=-99}}pts.visible=any;if(any){pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}
  /* 鐘と呼び鈴は減衰する振り子 */
  F.bellV+=(-F.bell.rotation.z*90-F.bellV*1.5)*dt;F.bell.rotation.z+=F.bellV*dt;F.dbV+=(-F.dbell.rotation.z*70-F.dbV*1.3)*dt;F.dbell.rotation.z+=F.dbV*dt;F.setCord();
  F.spots.forEach((g,i)=>{if(g.visible){const q=.5+.5*S(t*3.4+i);g.material.opacity=.45+.5*q;g.scale.setScalar(1.9+q*1.1);g.w.material.opacity=.4+.5*q;g.w.scale.setScalar(.6+q*.5)}});F.orbs.forEach((o,i)=>{o.gl.scale.setScalar(1.25+S(t*3+i)*.18)});F.setToy();F.dust.position.y=S(t*.3)*.3;F.dust.position.x=S(t*.17)*.5;
  F.lampGlow.material.opacity=.5+S(t*7)*.02;F.light();
  const c=NK.cam;key.position.set(c.x+4.5,c.y+9,c.z+9);key.target.position.set(c.x,c.y-1,c.z-1);
};
/* 見つけやすいように、隠し場所の前で大きくまたたく光 */
F.spots=[[-6.85,2.85,-3.1],[-1.62,2.8,-3.2],[2.02,.76,2.32]].map((p,i)=>{const g=NK.glow(F.orbs[i].col,2.2,0),w=NK.glow('#fff4d8',.8,0);g.position.set(...p);w.position.set(...p);room.add(g,w);g.w=w;g.visible=w.visible=false;return g});
F.spotOn=(i,on)=>{F.spots[i].visible=F.spots[i].w.visible=on};
/* まとめられる部品をまとめる（個別に動く物は除く） */
{const keep=new Set();for(const v of Object.values(F)){if(v&&v.isObject3D)keep.add(v);else if(Array.isArray(v))v.forEach(o=>o&&o.isObject3D&&keep.add(o))}F.train.wheels.forEach(w=>keep.add(w));const K=[...keep],gs=[];for(const root of[room,out])root.traverse(o=>{if(!o.isMesh)gs.push(o)});gs.forEach(g=>NK.fuse(g,K))}
/* はじめの状態に戻す */
F.reset=()=>{F.setLever(0);F.gate.position.y=8.85;F.A.visible=true;F.A.position.set(-4.78,8.74,Z);F.setDomino(0);F.bell.rotation.z=0;F.bellV=0;F.pawl.rotation.z=0;F.setGears(0);F.setBucket(1.0);F.B.visible=true;F.B.position.set(-.2,.78,Z);F.setSaw(-.25);F.rod.position.y=2.4;F.sig.rotation.z=0;F.sigL.material.color.set('#ff5a3a');F.train.x=undefined;F.setTrain(4.95);F.btn.position.x=8.33;F.setTube(0);F.setPend(F.pendHold);for(let i=0;i<F.bulbN;i++)F.bulb(i,0);for(let i=0;i<7;i++)F.lamp(i,0);F.Cb.visible=false;F.swBtn.position.x=-.3;F.spin=0;F.L.pow=0;F.L.gold=0;F.drawer.position.z=0;F.spots.forEach((g,i)=>F.spotOn(i,false));F.photo.rotation.set(0,0,0);F.photo.position.x=-1.62;F.pot.rotation.z=0;F.orbs.forEach(o=>{o.visible=false;o.position.copy(o.home);o.scale.setScalar(1);o.state=0});F.streams.forEach(s=>s.set(0,0));F.swirl.forEach(s=>s.material.opacity=0);F.core.material.opacity=0;F.chamber.material.color.set('#1a0e08');F.letter.visible=false;F.letter.scale.setScalar(1);F.party.visible=false;F.needles.forEach(n=>n.rotation.z=1.2);F.machine.rotation.z=0;F.machine.position.y=0;F.shut.forEach(s=>s.rotation.y=0);F.nookL.intensity=0;F.chair.position.set(1.3,0,.72);F.chair.rotation.set(0,0,0);F.door.rotation.y=0;F.tipPos.copy(F.tipHome);F.puffs.forEach(p=>{p.life=0;p.s.visible=false});F.rest=0};
};
}
