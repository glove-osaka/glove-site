/* 出来事の33か所：景色の動き（kei）と、猫のしぐさ（neko）。位置は 絵の 横u・縦v（0〜1）
   kei: hi=灯り kemuri=煙 mizu=水 nami=きらめき kami=紙ふぶき fusen=風船 tori=鳥 hanabi=花火 tv=町のテレビ dai=大きな画面 hako=ほこりの光 yuki hana
   neko: 猫→しぐさ。m:はやった物の名前＝それを持つ */
'use strict';
{
const T=THREE,{rnd,mix,clamp}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI;
const L=(c,z,...p)=>p.map(q=>['hi',q[0],q[1],z,c]);const AT='#ffc070',WH='#e8f0ff';
const BA=NK.BA={
d1926:{m:[.52,.42],kei:[['yuki']],neko:{shiro:'sora',chatora:'samui'},oto:'wind'},
d1927:{m:[.78,.55],kei:[...L(AT,.95,[.32,.142],[.88,.155],[.312,.278],[.664,.282]),...L(AT,.45,[.31,.338],[.563,.34],[.31,.37],[.51,.371])],neko:{kurokiji:'keirei',chatora:'noru',hachi:'noru'},oto:'chug'},
d1928:{m:[.70,.44],kei:[['hako',.15,.25,.75,.6]],neko:{mike:'m:hagaki',hachi:'te'},oto:'paper'},
d1937:{m:[.70,.40],kei:[['hi',.755,.373,.8,AT]],neko:{},oto:'wind'},
d1936:{m:[.50,.40],kei:[['tori',.3,.2]],neko:{chatora:'sora',shiro:'sora',kurokiji:'keirei'},oto:'chime'},
d1936b:{m:[.71,.42],kei:[['hi',.664,.22,1.3,AT],['hi',.705,.427,.5,'#ffb040',3]],neko:{mike:'ouen',chatora:'ouen',hachi:'banzai',shiro:'banzai',kurokiji:'ouen',kuro:'banzai'},oto:'clap'},
d1945:{m:[.55,.32],kei:[['tori',.2,.30]],neko:{},oto:'wind'},
d1946:{m:[.60,.39],kei:[['hako',.45,.12,.95,.6]],neko:{mike:'m:hon',hachi:'yomu'},oto:'paper'},
d1949:{m:[.50,.44],kei:[['hako',.0,.15,.5,.6],['nami',.47,.425,.53,.465,3,'#ffe090']],neko:{hachi:'m:kin',chatora:'te',shiro:'te',mike:'banzai'},oto:'clap'},
d1951:{m:[.52,.50],kei:[['hako',.2,.3,.9,.6]],neko:{mike:'ojigi',hachi:'ojigi',chatora:'te'},oto:'paper'},
d1953:{m:[.60,.33],kei:[['tv',.590,.3245,.056,.0262],['hi',.255,.362,.6,AT],['hi',.79,.39,.6,AT],['hi',.592,.326,.55,'#88b0e0',9]],neko:{chatora:'tobi',shiro:'tobi',hachi:'yubi'},oto:'clap'},
d1958:{m:[.70,.26],kei:[['kemuri',.277,.35,'#d8c0b0',.30],['tori',.1,.22],['hi',.80,.335,2.2,'#ff9a50',.4]],neko:{mike:'m:camera',chatora:'yubi',shiro:'sora'},oto:'bell'},
d1964:{m:[.75,.38],kei:[['hi',.752,.352,1.3,'#ff9a40',7],['kemuri',.75,.325,'#c8c8d0',.34],['kami']],neko:{chatora:'hashiru',hachi:'hashiru',mike:'m:kin',shiro:'banzai',kuro:'ouen',kurokiji:'ouen'},oto:'clap'},
d1964b:{m:[.82,.54],kei:[['kami'],['hi',.749,.549,.6,'#fff2c0',1]],neko:{kurokiji:'keirei',shiro:'m:shinkan',chatora:'te',kuro:'te',mike:'banzai'},oto:'bell'},
d1963:{m:[.55,.46],kei:[['mizu',.535,.425,.50,.60],['mizu',.645,.438,.58,.61]],neko:{chatora:'samui',hachi:'yubi'},oto:'steam'},
d1970:{m:[.70,.45],kei:[['fusen'],['tori',.2,.18]],neko:{shiro:'m:balloon',mike:'odoru',chatora:'tobi',kurokiji:'m:camera'},oto:'chime'},
d1972:{m:[.80,.33],kei:[['nami',.38,.338,.98,.395,16],['hi',.85,.318,1.2,'#ffc070',.5]],neko:{mike:'odoru',chatora:'odoru',hachi:'odoru',shiro:'odoru',kuro:'odoru',kurokiji:'odoru'},oto:'wind'},
d1973:{m:[.50,.43],kei:[['hi',.51,.015,.9,WH,1],['hi',.52,.165,.8,WH,13],['hi',.52,.243,.45,WH,1]],neko:{mike:'sagasu',hachi:'sagasu',chatora:'komaru'},oto:'creak'},
d1989:{m:[.72,.38],kei:[['hi',.76,.38,2.4,'#ffe0a0',.4],['nami',.2,.58,.85,.70,9,'#ffe8c0']],neko:{hachi:'ojigi',mike:'te',shiro:'ojigi'},oto:'bigbell'},
d1988:{m:[.75,.45],kei:[['nami',.02,.40,.70,.56,18,'#fff0d0'],['tori',.1,.24]],neko:{mike:'m:bouen',chatora:'yubi',shiro:'te'},oto:'wind'},
d1987:{m:[.75,.47],kei:[...L(WH,.8,[.228,.243],[.560,.243]),...L(WH,.4,[.307,.348],[.480,.348]),['hana']],neko:{kurokiji:'keirei',mike:'te',shiro:'te',chatora:'te'},oto:'whistle'},
d1995:{m:[.60,.56],kei:[...[[.855,.607],[.929,.602],[.779,.598],[.983,.604],[.714,.585],[.818,.574],[.650,.586],[.684,.561],[.601,.587],[.549,.575],[.494,.578],[.441,.573],[.407,.568],[.292,.544],[.253,.551],[.227,.544],[.355,.530],[.185,.538],[.319,.526],[.72,.533],[.781,.523],[.834,.531],[.867,.527],[.55,.485],[.44,.502],[.36,.507],[.102,.446],[.231,.524]].map(p=>['hi',...p,.34,'#ff9a3a',3])],neko:{},oto:''},
d1998:{m:[.70,.36],up:.02,kei:[['yuki'],['nami',.05,.60,.95,.655,8,'#ffffff']],neko:{hachi:'m:ski',mike:'m:medal',chatora:'samui',shiro:'banzai',kuro:'ouen',kurokiji:'ouen'},oto:'clap'},
d1993:{m:[.46,.36],kei:[['kami'],...L(WH,1.6,[.12,.20],[.462,.342],[.98,.32])],neko:{mike:'m:soccer',chatora:'ouen',hachi:'banzai',shiro:'ouen',kurokiji:'tobi',kuro:'tobi'},oto:'whistle'},
d2002:{m:[.70,.33],kei:[['dai',.708,.324,.305,.118],['kami']],neko:{mike:'m:soccer',hachi:'banzai',chatora:'tobi',shiro:'ouen',kurokiji:'ouen',kuro:'banzai'},oto:'clap'},
d2005:{m:[.45,.38],kei:[['hako',.2,.1,.9,.65],['tori',.3,.12]],neko:{shiro:'m:balloon',chatora:'sora',mike:'odoru'},oto:'chime'},
d2006:{m:[.50,.50],kei:[['kami'],...L(WH,1.3,[.08,.185],[.22,.215],[.30,.235],[.96,.24]),['nami',.46,.47,.54,.52,3,'#ffe090']],neko:{hachi:'m:bat',mike:'banzai',chatora:'banzai',shiro:'ouen',kuro:'ouen',kurokiji:'ouen'},oto:'clap'},
d2011:{m:[.74,.36],kei:[['nami',.55,.38,.98,.47,14,'#ffd0a0'],['hi',.76,.337,1.6,'#ffb070',.4]],neko:{},oto:''},
d2012:{m:[.50,.28],kei:[['hi',.50,.095,.5,'#a8ffe0',2],['nami',.05,.57,.45,.68,10,'#ffd8a0'],['hi',.17,.545,.4,AT],['hi',.845,.525,.5,AT]],neko:{mike:'m:camera',chatora:'sora',shiro:'sora',hachi:'yubi',kuro:'sora'},oto:'chime'},
d2019:{m:[.30,.25],kei:[['hana'],['hako',.5,.05,.95,.5]],neko:{mike:'kagu',shiro:'kagu',hachi:'m:hon',chatora:'banzai'},oto:'chime'},
d2020:{m:[.68,.30],kei:[['hana'],['nami',.56,.13,.79,.45,14,'#ffd890',.5],['nami',.02,.27,.18,.42,5,'#ffd890',.5]],neko:{},oto:'wind'},
d2021:{m:[.68,.22],kei:[['hanabi',.40,.10,.92,.36],['hi',.76,.585,.7,'#ff9a40',7],['nami',.05,.53,.95,.62,8,'#fff0c0']],neko:{chatora:'mimi',hachi:'mimi',mike:'m:flag',shiro:'banzai',kuro:'sora',kurokiji:'ouen'},oto:'boom'},
d2025:{m:[.60,.42],kei:[['nami',.55,.52,.98,.62,10,'#ffc890'],...L(AT,.6,[.12,.46],[.34,.45],[.62,.45],[.86,.42])],neko:{hachi:'aruku',chatora:'aruku',mike:'m:sumaho',shiro:'banzai',kurokiji:'keirei'},oto:'chime'}};
/* 年の順に ならべた一覧 */
NK.OMOI=[];for(const k in NK.DEKI)NK.DEKI[k].forEach((v,i)=>NK.OMOI.push({v,k:i,e:NK.dE(v)}));NK.OMOI.sort((a,b)=>a.v[0]-b.v[0]);

/* ── 景色を動かす ── */
NK.makeKei=()=>{const F=NK.F,sc=NK.scene,Z=-1.22,X=u=>(u-.5)*F.W,K=F.kei={L:[],g:null};
 const col=['#ff6a6a','#ffd84a','#6ac8ff','#ffffff','#7ae08a','#ff9ad0'];
 K.kesu=()=>{if(K.g){sc.remove(K.g);K.g.traverse(o=>{if(o.geometry&&!o.isSprite)o.geometry.dispose();if(o.material){if(o.jibun&&o.material.map)o.material.map.dispose();o.material.dispose()}})}K.g=null;K.L=[]};
 const ten=(n,sz,map,add)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3).fill(-99),c=new Float32Array(n*3).fill(1);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));const o=new T.Points(g,new T.PointsMaterial({map,size:sz,vertexColors:true,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}));o.frustumCulled=false;K.g.add(o);return{o,p,c,up(){g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}};
 const MK={
  hi:([,u,v,z,c,sp=2])=>{const s=NK.glow(c,z,.6);s.position.set(X(u),F.y(v),Z);K.g.add(s);const f=rnd(6);return(dt,t)=>{const n=sp>10?(S(t*31+f)+S(t*17)>1.25?.12:.6):.52+.20*S(t*sp+f)*(sp>2?S(t*sp*2.7+f*2):1);s.material.opacity=n;s.scale.setScalar(z*(.92+.14*S(t*sp*1.3+f)))}},
  kemuri:([,u,v,c,z])=>{let q=0;return dt=>{if((q+=dt)>.28){q=0;F.puff(X(u),F.y(v),Z+.02,{size:z*1.3,life:3,vy:.5,vx:.35,col:c})}}},
  mizu:([,u,v,u1,v1])=>{const n=70,o=ten(n,.34,NK.softTex),B=[...Array(n)].map(()=>[Math.random(),rnd(-1,1),rnd(.8,1.3)]);let q=0;return(dt,t)=>{for(let i=0;i<n;i++){const b=B[i];b[0]+=dt*b[2]*.75;if(b[0]>1)b[0]-=1;const k=b[0],w=.03+k*.34;o.p[i*3]=mix(X(u),X(u1),k)+b[1]*w*.5;o.p[i*3+1]=mix(F.y(v),F.y(v1),k*k*.65+k*.35);o.p[i*3+2]=Z;const a=.93+.07*S(i);o.c[i*3]=o.c[i*3+1]=a;o.c[i*3+2]=1}o.o.material.opacity=.34;o.up();if((q+=dt)>.22){q=0;F.puff(X(u1)+rnd(-.4,.4),F.y(v1),Z+.03,{size:.55,life:1.8,vy:.35,col:'#ffffff'})}}},
  nami:([,a,b,c,d,n=12,cl='#fff0c8',z=.34])=>{const H=[...Array(n)].map(()=>{const s=NK.glow(cl,.1,0);K.g.add(s);return{s,t:rnd(2),l:1}});return dt=>{for(const h of H){h.t-=dt;if(h.t<=0){h.l=h.t=rnd(.7,2);h.s.position.set(X(rnd(a,c)),F.y(rnd(b,d)),Z);h.z=rnd(.4,1)*z}const k=S((1-h.t/h.l)*PI);h.s.material.opacity=Math.max(0,k)*.9;h.s.scale.setScalar(h.z*(.4+.6*Math.max(0,k)))}}},
  kami:()=>{const n=80,g=new T.PlaneGeometry(.075,.05),m=new T.InstancedMesh(g,new T.MeshBasicMaterial({side:2}),n),d=new T.Object3D(),C=new T.Color(),B=[...Array(n)].map((_,i)=>{m.setColorAt(i,C.set(col[i%6]));return[rnd(-2.6,2.6),rnd(0,1),rnd(-1.1,1.4),rnd(.6,1.3),rnd(6)]});m.frustumCulled=false;K.g.add(m);return(dt,t)=>{for(let i=0;i<n;i++){const b=B[i],u=(b[1]+t*.075*b[3])%1;d.position.set(b[0]+S(t*1.1*b[3]+b[4])*.3,7.4-u*9,b[2]);d.rotation.set(t*3*b[3]+b[4],t*2*b[3],b[4]);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true}},
  fusen:()=>{const H=[...Array(9)].map((_,i)=>{const g=new T.Group(),b=new T.Mesh(new T.SphereGeometry(.11,16,12),new T.MeshStandardMaterial({color:col[i%6],roughness:.25,envMap:NK.env,envMapIntensity:.5})),l=new T.Mesh(new T.CylinderGeometry(.004,.004,.4,4),new T.MeshBasicMaterial({color:'#fff'}));b.scale.y=1.18;l.position.y=-.32;g.add(b,l);K.g.add(g);return{g,x:rnd(-2.1,2.1),o:i/9,s:rnd(.04,.07)}});return(dt,t)=>{for(const h of H){const u=(h.o+t*h.s)%1;h.g.position.set(h.x+S(t*.8+h.o*9)*.18,F.y(.62)+u*6.4,-1.0);h.g.rotation.z=S(t+h.o*9)*.12}}},
  tori:([,u,v])=>{const m=()=>new T.MeshBasicMaterial({color:'#f6f4ee',side:2}),w=new T.BufferGeometry();w.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.02,0,0,-.05,.17,.02,-.04]),3));const H=[...Array(5)].map((_,i)=>{const g=new T.Group(),a=new T.Mesh(w,m()),b=new T.Mesh(w,m());b.scale.x=-1;g.add(a,b);K.g.add(g);return{g,a,b,i}});return(dt,t)=>{for(const h of H){const k=((t*.035+u)%1)*7-3.5;h.g.position.set(k-Math.abs(h.i-2)*.26,F.y(v)+(h.i-2)*.10+S(t*.7+h.i)*.06+k*.05,Z);const f=S(t*7+h.i)*.55+.15;h.a.rotation.z=f;h.b.rotation.z=-f;h.g.rotation.x=.5}}},
  hanabi:([,a,b,c,d])=>{let q=.6;return dt=>{if((q-=dt)<0){q=rnd(.7,1.4);const x=X(rnd(a,c)),y=F.y(rnd(b,d)),cl=['#ffd070','#ff7a9a','#7ae0ff','#a8ff9a'][Math.random()*4|0];F.spark(x,y,-1.0,46,{sp:1.5,g:.7,up:.1,life:1.8,col:cl});K.oto&&NK.audio.sfx('boom')}}},
  hako:([,a,b,c,d])=>{const n=34,o=ten(n,.06,NK.softTex,1),B=[...Array(n)].map(()=>[rnd(a,c),rnd(b,d),rnd(6)]);return(dt,t)=>{for(let i=0;i<n;i++){const h=B[i],k=.35+.35*S(t*.9+h[2]*3);o.p[i*3]=X(h[0])+S(t*.2+h[2])*.35;o.p[i*3+1]=F.y(h[1])+S(t*.27+h[2]*2)*.25;o.p[i*3+2]=Z+.3;o.c[i*3]=k;o.c[i*3+1]=k*.86;o.c[i*3+2]=k*.6}o.up()}},
  tv:([,u,v,w,h])=>gamen(u,v,w,h,96,72,(x,W,H,t)=>{x.fillStyle='#b8ccd0';x.fillRect(0,0,W,H);x.fillStyle='#5a686e';const a=S(t*2.4)*5;x.beginPath();x.arc(W/2+a,30,12,0,7);x.fill();x.beginPath();x.ellipse(W/2+a*.6,72,24,26,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.30)';for(let i=0;i<5;i++)x.fillRect(0,(t*40+i*17)%H,W,2)}),
  dai:([,u,v,w,h])=>gamen(u,v,w,h,256,176,(x,W,H,t)=>{x.fillStyle='#2f9a4a';x.fillRect(0,0,W,H);for(let i=0;i<6;i+=2){x.fillStyle='#37a854';x.fillRect(i*W/6,0,W/6,H)}x.strokeStyle='#eafaf0';x.lineWidth=3;x.strokeRect(10,10,W-20,H-20);x.beginPath();x.moveTo(W/2,10);x.lineTo(W/2,H-10);x.stroke();x.beginPath();x.arc(W/2,H/2,28,0,7);x.stroke();const k=t%5;if(k<3.6){const q=k/3.6;x.fillStyle='#fff';x.beginPath();x.arc(mix(30,W-14,q),H/2+S(q*9)*46*(1-q*.4),8,0,7);x.fill();for(let i=0;i<6;i++){x.fillStyle=i%2?'#e84a4a':'#3a6ae8';x.beginPath();x.arc(40+i*34+S(t*1.3+i)*14,H/2+Co(t*1.1+i*2)*52,8,0,7);x.fill()}}else{x.fillStyle='#fff6c0';x.font='600 58px "NK Klee",serif';x.textAlign='center';x.fillText('ゴール！',W/2,H/2+20)}})};
 const gamen=(u,v,w,h,W,H,f)=>{const[c,x]=NK.cv(W,H),t=new T.CanvasTexture(c),m=new T.Mesh(new T.PlaneGeometry(w*F.W,h*F.H),new T.MeshBasicMaterial({map:t}));m.jibun=1;m.position.set(X(u),F.y(v),Z-.03);K.g.add(m);let q=9;return(dt,tm)=>{if((q+=dt)>.06){q=0;f(x,W,H,tm);t.needsUpdate=true}}};
 K.dasu=(e,oto=1)=>{K.kesu();const b=BA[e]||NK.MEIK[e];F.yuki.visible=F.hana.visible=false;if(!b)return;K.g=new T.Group();sc.add(K.g);K.oto=oto;for(const k of b.kei){if(k[0]==='yuki'||k[0]==='hana'){F[k[0]].visible=true;continue}K.L.push(MK[k[0]](k))}};
 K.upd=dt=>{for(const f of K.L)f(dt,NK.time)};
 /* ── 電車の窓：木のわく。猫たちは、ここから外を見る ── */
 let M=null;K.mado=on=>{if(M){sc.remove(M);M.traverse(o=>{if(o.geometry)o.geometry.dispose()});M=null}if(!on)return;const z=-.55,a=NK.unproject(0,0,z),b=NK.unproject(innerWidth,innerHeight,z),w=b.x-a.x,h=a.y-b.y,cx=(a.x+b.x)/2,yk=w>h;M=new T.Group();
  const wd=K.wd||(K.wd=(()=>{const[c,x]=NK.cv(256,256);x.fillStyle='#8a5230';x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.strokeStyle=`rgba(${Math.random()<.5?'40,18,6':'210,150,90'},${rnd(.05,.2)})`;x.lineWidth=rnd(.6,2.4);const y=rnd(256);x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+rnd(-6,6),170,y+rnd(-6,6),256,y);x.stroke()}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;return new T.MeshStandardMaterial({map:t,color:'#8a7466',roughness:.5,envMap:NK.env,envMapIntensity:.35})})()),br=K.br||(K.br=new T.MeshStandardMaterial({color:'#e8c060',roughness:.25,metalness:1,envMap:NK.env}));
  const B=NK.madoY=b.y+h*(yk?.25:.25),Tp=a.y-h*(yk?.10:.075),sd=w*(yk?.05:.055),o=new T.Shape();o.moveTo(-w,b.y-1);o.lineTo(w,b.y-1);o.lineTo(w,a.y+1);o.lineTo(-w,a.y+1);o.closePath();const ho=(x0,x1)=>{const r=.16,p=new T.Path();p.moveTo(x0+r,B);p.lineTo(x1-r,B);p.quadraticCurveTo(x1,B,x1,B+r);p.lineTo(x1,Tp-r);p.quadraticCurveTo(x1,Tp,x1-r,Tp);p.lineTo(x0+r,Tp);p.quadraticCurveTo(x0,Tp,x0,Tp-r);p.lineTo(x0,B+r);p.quadraticCurveTo(x0,B,x0+r,B);o.holes.push(p)};
  const n=yk?3:1,g=.14,ww=(w-sd*2-g*(n-1))/n;for(let i=0;i<n;i++)ho(-w/2+sd+i*(ww+g),-w/2+sd+i*(ww+g)+ww);const q=new T.Mesh(new T.ExtrudeGeometry(o,{depth:.14,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),wd);q.position.set(cx,0,z-.14);const uv=q.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.35,uv.getY(i)*.35);M.add(q);
  const r=new T.Mesh(new T.CylinderGeometry(.03,.03,w*1.2,12),br);r.rotation.z=PI/2;r.position.set(cx,B+.16,z+.1);M.add(r);M.tk=[];const nt=yk?7:4;for(let i=0;i<nt;i++){const s=new T.Group(),l=new T.Mesh(new T.BoxGeometry(.045,.5,.012),new T.MeshStandardMaterial({color:'#6a4a34',roughness:.8})),k=new T.Mesh(new T.TorusGeometry(.10,.018,8,24),new T.MeshStandardMaterial({color:'#fbf6e6',roughness:.35}));l.position.y=-.25;k.position.y=-.60;s.add(l,k);s.position.set(cx+(i+.5-nt/2)*w/nt,a.y+.10,z+.3);M.add(s);M.tk.push(s)}sc.add(M)};
 K.yure=t=>{if(M){M.tk.forEach((s,i)=>{s.rotation.z=S(t*3.1+i*.4)*.16;s.rotation.x=S(t*2.3+i)*.08})}}};

/* ── 猫のしぐさ（毎コマ） ── */
const OT={alx:-1.42,arx:-1.42,alz:-.46,arz:-.46};
NK.SHIGUSA={
 ouen:(c,t)=>{const k=S(t*6+c.sj);c.P.alx=-2.3+k*.5;c.P.arx=-2.3-k*.5;c.P.alz=c.P.arz=.3;c.P.mouth=.25+.3*Math.max(0,S(t*6));c.tiltG.position.y=Math.abs(S(t*3+c.sj))*.06},
 banzai:(c,t)=>{const k=Math.max(0,S(t*2.4+c.sj));c.P.alx=c.P.arx=-1.2-1.6*k;c.P.alz=c.P.arz=.35;c.P.lid=1;c.P.smile=1;c.tiltG.position.y=k*.09},
 tobi:(c,t)=>{const k=Math.abs(S(t*4+c.sj));c.tiltG.position.y=k*.26;c.kick=k*.5;c.P.alx=c.P.arx=-.5-k;c.P.alz=c.P.arz=.4;c.P.smile=1},
 te:(c,t)=>{c.P.arx=-2.6;c.P.arz=.30+S(t*7+c.sj)*.28;c.P.smile=1;c.P.hr=S(t*2)*.08},
 keirei:(c,t)=>{c.P.arx=-2.35;c.P.arz=-.42;c.P.lid=.05},
 yubi:(c,t)=>{c.P.arx=-2.05+S(t*2)*.08;c.P.arz=.42;c.P.pup=.7},
 sora:(c,t)=>{c.P.hp=-.36+S(t*.8)*.05;c.P.pup=.7;c.P.mouth=.14},
 odoru:(c,t)=>{const k=S(t*3.4),q=S(t*6.8);c.P.alx=c.P.arx=-2.7;c.P.alz=.15+k*.5;c.P.arz=.15-k*.5;c.P.lz=k*.09;c.P.hr=-k*.13;c.P.smile=1;c.P.lid=1;c.tiltG.position.y=Math.abs(q)*.04},
 ojigi:(c,t)=>{const k=Math.max(0,S(t*1.1+c.sj*.3));c.P.lx=k*.34;c.P.hp=k*.3;c.P.lid=k>.4?1:0},
 sagasu:(c,t)=>{c.P.hy=S(t*1.5+c.sj)*.8;c.P.hp=.12+S(t*2.3)*.1;c.P.pup=.9;c.look=null},
 komaru:(c,t)=>{c.P.alx=c.P.arx=-2.2;c.P.alz=c.P.arz=-.3;c.P.hr=S(t*2)*.12;c.P.elf=.7},
 samui:(c,t)=>{Object.assign(c.P,{alx:-1.2,arx:-1.2,alz:-.5,arz:-.5});c.P.lz=S(t*28)*.012;c.P.elf=.5;c.P.lid=.4},
 mimi:(c,t)=>{c.P.alx=c.P.arx=-2.75;c.P.alz=c.P.arz=-.10;c.P.lid=.85;c.P.elf=.8;c.P.lx=S(t*3)*.03},
 yomu:(c,t)=>{c.P.hp=.18;c.P.arx=-1.9;c.P.arz=-.35},
 kagu:(c,t)=>{c.P.hp=-.22+S(t*2.2)*.06;c.P.lid=1;c.P.smile=1;c.P.lx=-.04},
 noru:(c,t)=>{c.P.arx=-2.05;c.P.arz=.42;c.P.mouth=.2+.2*Math.max(0,S(t*5));c.P.lz=S(t*3)*.05},
 mado:(c,t)=>{c.P.lz=S(t*2.6)*.035;c.tiltG.position.y=Math.abs(S(t*5.2))*.015;c.P.hy=S(t*.55+c.sj*1.3)*.55;c.P.ts=.25;c.P.tc=.5},
 inoru:(c,t)=>{Object.assign(c.P,OT);c.P.hp=.24;c.P.lid=1},
 /* 走る・歩く：横へ行って、また戻る */
 hashiru:(c,t)=>{ido(c,t,1.7,.14)},aruku:(c,t)=>{ido(c,t,.5,.03)}};
const ido=(c,t,sp,h)=>{const w=c.haba||1.5,q=(t*sp+c.sj)%(w*4),x=q<w*2?-w+q:w*3-q,d=q<w*2?1:-1,r=c.root;r.position.x=x;r.rotation.y+=(d*1.15-r.rotation.y)*.18;const k=S(t*sp*6.5);c.kick=Math.abs(k)*.6;c.tiltG.position.y=Math.abs(k)*h;c.P.alx=k*.9;c.P.arx=-k*.9;c.P.lx=sp>1?.12:.03;c.look=null;c.P.smile=1};
}
