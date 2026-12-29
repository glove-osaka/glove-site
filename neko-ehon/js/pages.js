/* 第1話『金のさかなと、ちいさなうそ』の景色 */
'use strict';
{
const T=THREE,{mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,B=NK.B,K=B.kit,P=B.spreads,{poly,curve,circ,cloud,rr}=B.sh,Dr=B.draw,{cut,hill,sky,stars,tsuki,seig,fuchi,ground,pond,michi,X,Z,PX,PY,U}=Dr;
const AKI=[['#d9622b','#ee8a3a','#f7b552'],['#c9432f','#e0673f','#f2935a'],['#d99a2b','#efbd4a','#f9d983']],MORI=[['#2f6a4a','#3f8658','#5aa56b'],['#2a5d55','#38786a','#53967f']],YORU=[['#28406e','#35548a','#4a6ca6'],['#2c3a66','#3c4d82','#54689e']];
const lights=(G,L,col='#ffd07a',s=.7)=>L.forEach(([x,y,z,k])=>{const g=NK.glow(col,s*(k||1),.75);g.position.set(x,y,z);g.userData.keep=1;G.add(g)});

/* ── 1・4 ねこの村（夕方／夜） ── */
const mura=y=>({light:y?'yoru':'yugata',
 back:g=>{if(y){sky(g,['#141a44','#27346e','#4c5795']);stars(g,110,PY*.62);tsuki(g,PX*.80,PY*.20,58);hill(g,'#2c3870',PY*.62,34,1.3,.4);hill(g,'#24305f',PY*.74,26,1.8,2);hill(g,'#1c264e',PY*.86,18,1.4,4)}
  else{sky(g,['#f58a55','#fbb56c','#fde0a0']);tsuki(g,PX*.22,PY*.36,74,'#fff0b8');for(const[x,yy,s]of[[.62,.18,1],[.86,.30,.8],[.40,.14,.6]]){cut(g,'rgba(255,240,214,.92)',q=>{for(const[a,b,r]of[[-60,0,28],[-20,-16,40],[30,-6,34],[66,4,22]]){q.moveTo(x*PX+a*s+r*s,yy*PY+b*s);q.arc(x*PX+a*s,yy*PY+b*s,r*s,0,7)}},12,.14)}hill(g,'#c9684a',PY*.58,40,1.2,.6);hill(g,'#a94f42',PY*.71,28,1.7,2);hill(g,'#83403d',PY*.85,18,1.4,4)}},
 floor:g=>{y?ground(g,'#3a4274','#4a5288'):ground(g,'#c98a4a','#dba45c');michi(g,y?'#6470a4':'#f0cf94',[[-.2,-.2],[.3,1.4],[-.4,3],[.2,5.3]],150);if(!y)for(let i=0;i<46;i++){const x=rnd(PX),z=rnd(PY);cut(g,['#d9452f','#ee8a3a','#f3b53f'][i%3],q=>q.ellipse(x,z,9,5,rnd(3),0,7),4,.25)}},
 build:(G,R)=>{const c=y?['#c9c3dc','#5a5486','#6c669a','#3a3458']:['#fbeccb','#a5713c','#c08a4e','#6b4630'];K.house(G,-2.05,.55,1.0,c,{lit:1,d:.1});K.house(G,2.05,.70,1.05,y?c:['#f7e2bd','#8f5f34','#ab7844','#5d3c28'],{lit:1,d:.2});K.house(G,.1,.28,.72,c,{lit:1,d:.0});
  const t=y?YORU:AKI;K.tree(G,-1.05,.42,1.02,t[0],{d:.25});K.tree(G,1.02,.40,.95,t[1],{d:.3});K.tree(G,-2.95,1.05,1.05,t[1],{d:.35});K.tree(G,3.0,1.35,1.0,t[t.length-1],{d:.35});
  K.grass(G,-2.7,2.0,.8,y?['#33507a','#41639a']:['#b98a35','#d8a848','#a3702c'],{d:.4});K.grass(G,2.8,2.3,.8,y?['#33507a','#41639a']:['#b98a35','#d8a848','#a3702c'],{d:.4});K.kumo(G,-1.7,3.9,.7,.9,y?['#5a68a8','#7282c0']:['#fff3dc','#ffe2b8'],{d:.3});K.kumo(G,1.0,4.2,.5,.7,y?['#5a68a8','#7282c0']:['#fff3dc','#ffe2b8'],{d:.45});
  if(!y)B.fx.push(leaves(G,16));}});
/* 舞い落ちる葉 */
const leaves=(G,n,cols=['#d9452f','#ee8a3a','#f3b53f'],sp=.45)=>{const L=[];const q=new T.ShapeGeometry(curve([[0,.09],[.05,.03],[.03,-.07],[-.03,-.07],[-.05,.03]]));for(let i=0;i<n;i++){const m=new T.Mesh(q,new T.MeshStandardMaterial({color:cols[i%cols.length],side:2,roughness:1}));m.userData={x:rnd(-3,3),y:rnd(0,4.6),z:rnd(.5,3.4),p:rnd(6),v:rnd(.7,1.3)};G.add(m);L.push(m)}return(dt,t)=>{for(const m of L){const u=m.userData;u.y-=dt*sp*u.v;if(u.y<.03)u.y=4.6;m.position.set(u.x+S(t*.9+u.p)*.3,u.y,u.z);m.rotation.set(t*1.3+u.p,t+u.p,S(t+u.p))}}};
P.mura=mura(0);P.yoru=mura(1);

/* ── 2・8 池（昼／ふしぎな光／朝） ── */
const nami=(G,x,z,w,cols,d)=>[0,1,2].map(i=>B.pop(G,x,z+i*.24,{d:d+i*.08},p=>{const a=[[-w,-.02]];const n=9;for(let k=0;k<=n*4;k++){const t=k/(n*4);a.push([-w+2*w*t,.13+.055*S(t*PI*2*n/2+i*1.6)+.03*i*-1+.10*S(t*PI)])}a.push([w,-.02]);p.add(poly(a),cols[i]);}));
const ike=()=>({light:'hiru',
 back:g=>{sky(g,['#7fc8e4','#b9e4ea','#f4f3d6']);for(const[x,y,s]of[[.2,.16,1.1],[.74,.12,.8],[.92,.30,.6]])cut(g,'#fffaf0',q=>{for(const[a,b,r]of[[-60,0,28],[-20,-16,40],[30,-6,34],[66,4,22]]){q.moveTo(x*PX+a*s+r*s,y*PY+b*s);q.arc(x*PX+a*s,y*PY+b*s,r*s,0,7)}},12,.14);hill(g,'#8fc3a0',PY*.52,44,1.1,1);hill(g,'#65a583',PY*.66,30,1.6,2.6);hill(g,'#3f8468',PY*.80,20,1.3,4.4)},
 floor:g=>{ground(g,'#8dbb62','#a9cd74');pond(g,.15,2.15,2.72,1.62,['#d8c58a','#4fa9c4','#3a8fb4','#2f7aa4'])},
 build:(G,R)=>{K.pine(G,-2.6,.45,1.15,MORI[0],{d:.1});K.pine(G,2.65,.5,1.2,MORI[1],{d:.15});K.tree(G,-1.55,.32,.9,MORI[0],{d:.2});K.tree(G,1.5,.34,.85,['#c98a2f','#e4ab48','#f3cd78'],{d:.2});K.rock(G,2.55,1.05,.62,['#8c96a0','#a9b3bb'],{d:.3});K.reed(G,-2.75,1.55,.95,['#5d9152','#8a5a34','#7fb068'],{d:.3});K.reed(G,2.75,1.9,.8,['#5d9152','#8a5a34','#7fb068'],{d:.35});
  K.kumo(G,-1.5,3.95,.6,.9,['#fffdf6','#e6f3f6'],{d:.3});K.kumo(G,1.6,4.2,.5,.75,['#fffdf6','#e6f3f6'],{d:.4});
  R.nami=nami(G,.35,1.86,1.15,['#5fb8d2','#7ccbe0','#a5dfec'],.3);
  /* 太鼓橋：板を奥から手前へ重ねる */B.pop(G,0,3.02,{d:.25},p=>{const A=[],n=20;for(let i=0;i<=n;i++){const x=mix(-2.9,2.9,i/n);A.push([x,hashi(x)])}for(let i=n;i>=0;i--){const x=mix(-2.9,2.9,i/n);A.push([x,Math.max(-.02,hashi(x)-.13)])}p.add(poly(A),'#b5432f',0,0,-.34,{t:.72});const D2=[];for(let i=0;i<=n;i++){const x=mix(-2.75,2.75,i/n);D2.push([x,hashi(x)+.36])}for(let i=n;i>=0;i--){const x=mix(-2.75,2.75,i/n);D2.push([x,hashi(x)+.30])}p.add(poly(D2),'#cf5238',0,0,-.38);for(let i=0;i<7;i++){const x=mix(-2.6,2.6,i/6);p.add(rr(.075,.46,.02),'#9a3424',x,hashi(x)-.04,-.36);p.geo(new T.SphereGeometry(.058,10,8).toNonIndexed(),'#e9b44c',x,hashi(x)+.47,-.335)}});
  const hs=(x,z,s,d)=>B.pop(G,x,z,{s,d},p=>{for(let k=0;k<7;k++){const a=(k-3)*.33;p.add(curve([[0,0],[-.09,.17],[0,.36],[.09,.17]]),k%2?'#f7a9bd':'#fbd0da',0,.02,.03*(3-Math.abs(k-3)),{r:-a})}p.add(circ(.07),'#ffe08a',0,.08,.14)});hs(-1.55,1.7,.95,.4);hs(1.95,2.45,.8,.45);}});
const hashi=x=>Math.max(0,.60*Co(clamp(x/2.9,-1,1)*PI/2));B.hashi=hashi;
P.ike=ike();P.ike2={...ike(),light:'asa'};

/* ── 5 うわさの道 ── */
P.uwasa={light:'yugata',
 back:g=>{sky(g,['#7d4a7c','#d06a68','#f7b27a','#fbdca0']);hill(g,'#a85862',PY*.60,34,1.2,.8);hill(g,'#7e4358',PY*.74,24,1.6,2);hill(g,'#5b3450',PY*.87,16,1.4,4)},
 floor:g=>{ground(g,'#b77a4e','#cd935c');michi(g,'#efcb98',[[-3.4,2.7],[-1,2.3],[1,2.7],[3.4,2.3]],240)},
 build:(G,R)=>{const c=['#f8e4c0','#8a5a3a','#a5714a','#573826'];B.pop(G,1.95,.62,{s:1.05,d:.15},p=>{/* だんご屋 */p.add(rr(2.0,1.25,.03),c[0]);p.add(rr(1.7,.40,.02),'#7a4a2e',0,.02,.10);p.add(poly([[-1.25,1.12],[1.25,1.12],[1.0,1.62],[-1.0,1.62]]),c[1],0,0,.10);for(let i=0;i<5;i++)p.add(rr(.31,.34,.02),i%2?'#fff6e2':'#d4483a',-.66+i*.33,.80,.17);for(let i=0;i<3;i++){p.add(rr(.024,.5,.01),'#c79a5a',-.45+i*.45,.40,.16);for(let k=0;k<3;k++)p.add(circ(.072),['#f7a9b8','#fff6e6','#9cc47a'][k],-.45+i*.45,.86-k*.14,.19)}});
  K.house(G,-2.0,.5,.95,c,{d:.1,lit:1});K.tree(G,-.75,.38,1.0,AKI[1],{d:.2});K.tree(G,-3.0,1.0,.95,AKI[0],{d:.3});K.grass(G,-2.7,3.9,.8,['#a8743a','#c8944c'],{d:.4});K.grass(G,2.75,3.8,.8,['#a8743a','#c8944c'],{d:.4});
  /* ふくらむ、カラスの影 */const g=new T.Group();g.position.set(-.35,2.15,.35);G.add(g);const m=new T.MeshStandardMaterial({color:'#1a1024',roughness:1,transparent:true,opacity:0});const add=(s,x=0,y=0,z=0,mm=m,r=0)=>{const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false,curveSegments:8}),mm);o.position.set(x,y,z);o.rotation.z=r;o.castShadow=true;g.add(o);return o};
  add(curve([[-.42,-.5],[-.52,.1],[-.30,.52],[.05,.66],[.40,.45],[.50,0],[.36,-.52],[0,-.66]]));R.hane=[-1,1].map(s=>{const w=add(poly([[0,.12],[.55,.50],[1.25,.62],[1.12,.38],[1.30,.22],[1.02,.10],[1.10,-.10],[.80,-.14],[.80,-.34],[.48,-.24],[.10,-.34]]),s*.30,.05,-.03);w.scale.x=s;return w});add(poly([[-.12,.02],[.12,.02],[0,-.34]]),0,.16,.06,R.kb=new T.MeshStandardMaterial({color:'#e0532c',transparent:true,opacity:0}));const e=R.ke=new T.MeshBasicMaterial({color:'#ffd23c',transparent:true,opacity:0});for(const s of[-1,1])add(poly([[-.13,-.02],[.13,.07],[.05,-.09],[-.09,-.09]]),s*.17,.30,.06,e).scale.x=s;
  R.kage={g,m,k:0,s:.01};g.visible=false;R.kage.to=k=>{const a=R.kage.k;g.visible=true;return NK.tween(.8,q=>{const v=R.kage.k=mix(a,k,q);g.scale.setScalar(.25+v*1.12);const o=clamp(v*6);m.opacity=R.kb.opacity=e.opacity=o*.94},'back')};
  B.fx.push((dt,t)=>{R.hane.forEach((w,i)=>w.rotation.z=(i?1:-1)*S(t*2.2)*.16);g.position.y=2.0+R.kage.k*.35+S(t*1.6)*.05});B.fx.push(leaves(G,10))}};

/* ── 6 まっくらな森 ── */
P.mori={light:'yami',
 back:g=>{sky(g,['#0e1330','#1b2450','#2c3a6c']);stars(g,60,PY*.5);hill(g,'#1a2450',PY*.45,40,1.3,.4);for(let i=0;i<15;i++){const x=i/14*PX,h=rnd(260,430);cut(g,['#17204a','#131a3e','#1c2856'][i%3],q=>{for(let k=0;k<4;k++){const y=PY-h+k*h*.24,w=26+k*22;q.moveTo(x,y);q.lineTo(x+w,y+h*.34);q.lineTo(x-w,y+h*.34)}},8)}hill(g,'#111838',PY*.86,18,1.4,4)},
 floor:g=>{ground(g,'#2f4468','#3a5276');for(let i=0;i<60;i++)cut(g,['#4a4a78','#3c5a80','#5a5a88'][i%3],q=>q.ellipse(rnd(PX),rnd(PY),10,5,rnd(3),0,7),4,.2)},
 build:(G,R)=>{const c=[['#3d6a62','#4c7f70','#649a84','#5a4038'],['#35605e','#457568','#5b8f7c','#5a4038']];K.pine(G,-2.7,.5,1.45,c[0],{d:.1});K.pine(G,-1.6,.32,1.25,c[1],{d:.15});K.pine(G,2.75,.55,1.45,c[0],{d:.1});K.pine(G,1.75,.34,1.2,c[1],{d:.15});K.pine(G,-3.05,2.0,1.2,c[1],{d:.3});K.pine(G,3.1,2.2,1.2,c[0],{d:.3});
  /* 大きな木と、巣 */B.pop(G,.1,.75,{d:.05},p=>{p.add(curve([[-.62,0],[-.42,.6],[-.40,1.7],[-.62,2.6],[.62,2.7],[.40,1.7],[.46,.6],[.70,0]]),'#6e4c3a');p.add(curve([[-.2,.2],[-.14,1.2],[-.2,2.4],[-.02,2.2],[-.04,1.0],[-.04,.2]]),'#835c46',0,0,.05);p.add(cloud(1.5,.72,10),c[0][0],0,3.05,.02);p.add(cloud(1.05,.5,9),c[0][1],-.35,3.0,.10);p.add(cloud(.75,.38,8),c[0][2],.50,3.2,.17)});
  R.su=B.pop(G,.1,1.72,{d:.2},p=>{for(let i=0;i<26;i++){const a=(i-12.5)*.062;p.add(rr(.05,.62,.02),['#9a7146','#b98a56','#7d5a38'][i%3],a,.17-Math.abs(a)*.10,(i%4)*.05,{r:S(i*2.7)*1.35+PI/2-.0+(i%2?.16:-.16)})}});
  K.grass(G,-1.6,2.5,.9,['#3f6a72','#50808a'],{d:.35});K.grass(G,1.7,2.7,.9,['#3f6a72','#50808a'],{d:.35});K.rock(G,-2.35,1.35,.6,['#5a6488','#707aa0'],{d:.3});K.rock(G,2.35,1.55,.55,['#5a6488','#707aa0'],{d:.3});K.hana(G,-.95,3.2,.8,['#a8b4f0','#d0c0f4'],{d:.4});
  /* 黒い羽 */const sh=curve([[0,-.24],[-.085,-.06],[-.06,.18],[.02,.30],[.085,.12],[.075,-.08]]);R.hane=[[-1.95,.62,2.55],[1.95,1.62,1.1],[1.05,.20,3.45]].map(([x,y,z],i)=>{const o=new T.Group();const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:false,curveSegments:8}),new T.MeshStandardMaterial({color:'#8f9ad8',roughness:.4,emissive:'#5a6cf0',emissiveIntensity:0}));o.add(m);const l=new T.Mesh(new T.BoxGeometry(.014,.62,.05),new T.MeshStandardMaterial({color:'#e2e6ff'}));l.position.y=-.03;o.add(l);o.position.set(x,y,z);o.rotation.z=[.5,-.5,1.1][i];o.scale.setScalar(1.05);G.add(o);o.m=m.material;return o});
  /* ちょうちん */const l=R.cho=new T.Group();const cm=R.choM=new T.MeshStandardMaterial({color:'#ffcf86',emissive:'#ff9a34',emissiveIntensity:1.15,roughness:.9});const q=new T.SphereGeometry(.20,20,14),pp=q.attributes.position;for(let i=0;i<pp.count;i++){const y=pp.getY(i),r=1+.05*Co(y*95);pp.setX(i,pp.getX(i)*r);pp.setZ(i,pp.getZ(i)*r)}q.computeVertexNormals();const b=new T.Mesh(q,cm);b.scale.y=1.12;l.add(b);const k=new T.MeshStandardMaterial({color:'#2a1a18'});for(const s of[-1,1]){const r=new T.Mesh(new T.CylinderGeometry(.11,.11,.05,16),k);r.position.y=s*.225;l.add(r)}const h=new T.Mesh(new T.TorusGeometry(.10,.012,6,16,PI),k);h.position.y=.25;l.add(h);const gl=NK.glow('#ffb45a',2.4,.55);l.add(gl);R.choG=gl;l.position.set(0,1.0,3.1);l.visible=false;G.add(l);
  B.fx.push((dt,t)=>{if(l.visible){l.rotation.z=S(t*2.1)*.09;B.lamp.position.set(l.position.x,l.position.y+.05,l.position.z+.35)}})}};

/* ── 7 月あかりの森 ── */
P.tsuki={light:'yoru',
 back:g=>{sky(g,['#131a48','#2b3a7c','#6a78b8']);stars(g,130,PY*.7);tsuki(g,PX*.5,PY*.34,150,'#fff0bc');hill(g,'#2f3f7e',PY*.72,30,1.4,.8);for(let i=0;i<17;i++){const x=i/16*PX,h=rnd(120,240)*(1+Math.abs(i-8)/9);cut(g,['#25346c','#1f2c5e','#2c3d7a'][i%3],q=>{for(let k=0;k<4;k++){const y=PY-h+k*h*.24,w=16+k*15;q.moveTo(x,y);q.lineTo(x+w,y+h*.34);q.lineTo(x-w,y+h*.34)}},8)}},
 floor:g=>{ground(g,'#4a6490','#5a78a2');cut(g,'rgba(214,226,255,.34)',q=>q.ellipse(PX/2,PY*.52,PX*.42,PY*.34,0,0,7),30,0)},
 build:(G,R)=>{const c=[['#35608a','#4575a0','#5d8fb8','#4a3e58'],['#2f5680','#3e6a96','#5583ac','#4a3e58']];K.pine(G,-2.85,.5,1.35,c[0],{d:.1});K.pine(G,2.9,.5,1.4,c[1],{d:.1});K.pine(G,-2.2,.3,1.0,c[1],{d:.15});K.pine(G,2.15,.3,1.0,c[0],{d:.15});K.hana(G,-2.85,3.4,.85,['#b8c4f8','#e0d0fa'],{d:.4});K.hana(G,2.85,3.3,.85,['#b8c4f8','#e0d0fa'],{d:.4});K.grass(G,-2.95,2.2,.8,['#4a78a0','#5c8cb4'],{d:.35});K.grass(G,2.95,2.0,.8,['#4a78a0','#5c8cb4'],{d:.35})}};

/* ── 9 おまつり ── */
P.matsuri={light:'matsuri',
 back:g=>{sky(g,['#1a1746','#3a2a68','#8a4a70','#d9805c']);stars(g,120,PY*.55);tsuki(g,PX*.16,PY*.17,48);hill(g,'#43305e',PY*.66,30,1.3,.4);hill(g,'#352650',PY*.80,20,1.8,2)},
 floor:g=>{ground(g,'#7a5a66','#8f6a6c');cut(g,'#c8483a',q=>q.rect(PX*.03,PY*.10,PX*.94,PY*.86),16);g.strokeStyle='#f3cf82';g.lineWidth=5;g.strokeRect(PX*.05,PY*.125,PX*.90,PY*.81);g.globalAlpha=.16;seig(g,'#ffe0a0',PY*.15,PY*.92,44);g.globalAlpha=1},
 build:(G,R)=>{K.house(G,-2.45,.30,.85,['#f3dcb8','#7a5038','#94664a','#4c3226'],{lit:1,d:.1});K.house(G,2.45,.30,.85,['#f3dcb8','#7a5038','#94664a','#4c3226'],{lit:1,d:.1});K.tree(G,0,.24,1.15,AKI[1],{d:.1});
  /* ひな段 */B.pop(G,0,1.95,{d:.15},p=>{p.geo(new T.BoxGeometry(6.0,.66,1.25).toNonIndexed(),'#8e2f38',0,.33,-.62);p.add(rr(6.0,.12,.03),'#e9b44c',0,.52,.0);for(let i=0;i<11;i++)p.add(circ(.09),i%2?'#f6d98c':'#e9b44c',-2.6+i*.52,.27,.0)});
  /* ちょうちんの列 */B.pop(G,0,.62,{hang:1,y:0,d:.3},p=>{const A=[],n=30,f=x=>4.05-.42*Co(x/3.1*PI/2);for(let i=0;i<=n;i++)A.push([mix(-3.2,3.2,i/n),f(mix(-3.2,3.2,i/n))+.012]);for(let i=n;i>=0;i--)A.push([mix(-3.2,3.2,i/n),f(mix(-3.2,3.2,i/n))-.012]);p.add(poly(A),'#4a2f28')});
  R.ch=[];for(let i=0;i<7;i++){const x=-2.7+i*.9,y=4.05-.42*Co(x/3.1*PI/2)-.30,c=['#ff6a4a','#ffd27a'][i%2],m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.75,roughness:.9}),o=new T.Mesh(new T.SphereGeometry(.19,16,12),m);o.scale.y=1.15;o.position.set(x,y+3,.66);o.userData.y=y;G.add(o);const gl=NK.glow(c,1.0,.45);o.add(gl);R.ch.push(o)}
  let a=0;B.fx.push((dt,t)=>{a=Math.min(1.6,a+dt);const e=NK.ease.out(clamp((a-.4)/1.1));R.ch.forEach((o,i)=>{o.position.y=o.userData.y+(1-e)*3+S(t*1.4+i)*.025;o.rotation.z=S(t*1.2+i)*.07})})}};

/* ── 10 たからもの（論語の部屋） ── */
P.oshie={light:'asa',
 back:g=>{g.fillStyle='#f4ead2';g.fillRect(0,0,PX,PY);for(let i=0;i<5;i++){cut(g,'#fffaf0',q=>q.rect(PX*.05+i*PX*.183,PY*.12,PX*.168,PY*.88),10,.2);g.strokeStyle='#8a6238';g.lineWidth=9;g.strokeRect(PX*.05+i*PX*.183,PY*.12,PX*.168,PY*.9);g.lineWidth=3.5;for(let k=1;k<6;k++){g.beginPath();g.moveTo(PX*.05+i*PX*.183,PY*(.12+k*.147));g.lineTo(PX*.05+i*PX*.183+PX*.168,PY*(.12+k*.147));g.stroke()}g.beginPath();g.moveTo(PX*.05+(i+.46)*PX*.183,PY*.12);g.lineTo(PX*.05+(i+.46)*PX*.183,PY);g.stroke()}cut(g,'#7a5230',q=>q.rect(0,PY*.07,PX,26),12)},
 floor:g=>{g.fillStyle='#c9cf8e';g.fillRect(0,0,PX,PY);for(let y=0;y<PY;y+=4){g.globalAlpha=rnd(.05,.2);g.fillStyle=y%8?'#7f8a48':'#f4f5c8';g.fillRect(0,y,PX,2)}g.globalAlpha=1;g.fillStyle='#3f5a48';for(const x of[0,.333,.667,1])g.fillRect(x*PX-9,0,18,PY);g.fillRect(0,PY*.5-9,PX,18)},
 build:(G,R)=>{B.pop(G,-2.35,.7,{d:.1},p=>{/* 本棚 */p.add(rr(1.3,2.3,.04),'#8a5c38');for(let r=0;r<4;r++){p.add(rr(1.14,.44,.01),'#4c3020',0,.12+r*.54,.05);for(let i=0;i<7;i++)p.add(rr(.12,.26+.10*S(i*2+r)*S(i*2+r),.01),['#c8483a','#3f7a9a','#e0b048','#5c8a54','#8a5a94'][(i+r*2)%5],-.46+i*.153,.12+r*.54,.09)}});
  B.pop(G,2.4,.75,{d:.2},p=>{/* 花びんと、もみじ */p.add(poly([[-.34,0],[.34,0],[.34,.5],[-.34,.5]]),'#7a5230');p.add(curve([[-.13,.5],[-.24,.78],[-.09,1.06],[.09,1.06],[.24,.78],[.13,.5]]),'#4f86a8',0,0,.05);for(let i=0;i<7;i++)p.add(circ(.15),['#d9452f','#ee8a3a'][i%2],-.36+i*.12,1.42+.22*S(i*1.7),.02*i-.02);p.add(poly([[-.02,1],[.02,1],[.30,1.5],[.26,1.52]]),'#6b4630');p.add(poly([[-.02,1],[.02,1],[-.26,1.5],[-.30,1.48]]),'#6b4630')});
  B.fx.push(leaves(G,7,['#d9452f','#ee8a3a'],.3))}};
}
