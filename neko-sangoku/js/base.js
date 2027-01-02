/* 共通の部品：景色の筆・着ぐるみ・仕掛け・ゲームの枠 */
'use strict';
{
const T=THREE,{mix,rnd,clamp,wait,tween,until}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,B=NK.B,K=B.kit,{poly,curve,circ,cloud,rr}=B.sh,{cut,hill,sky,PX,PY}=B.draw,hx=NK.KH.hex;
/* ── 絵 ── */
const F=NK.FD={};
F.kumoE=(g,x,y,s,c)=>cut(g,c,q=>{for(const[a,b,r]of[[-60,0,28],[-20,-16,40],[30,-6,34],[66,4,22]]){q.moveTo(x*PX+a*s+r*s,y*PY+b*s);q.arc(x*PX+a*s,y*PY+b*s,r*s,0,7)}},12,.14);
F.moriE=(g,cs,y,h0,h1,n=15)=>{for(let i=0;i<n;i++){const x=i/(n-1)*PX,h=rnd(h0,h1);cut(g,cs[i%cs.length],q=>{for(let k=0;k<4;k++){const t=y-h+k*h*.24,w=18+k*18;q.moveTo(x,t);q.lineTo(x+w,t+h*.34);q.lineTo(x-w,t+h*.34)}},8)}};
F.hanaG=(g,cs,n=60,r=7)=>{for(let i=0;i<n;i++){const x=rnd(PX),y=rnd(PY);g.fillStyle=cs[i%cs.length];for(let k=0;k<5;k++){g.beginPath();g.arc(x+Co(k*1.257)*r,y+S(k*1.257)*r*.6,r*.55,0,7);g.fill()}}};
F.kumo=(G,x,y,z,s=1,d=.2,c=['#ffffff','#e4eef8'])=>B.pop(G,x,z,{y,s,d,hang:1},p=>{for(let i=0;i<9;i++){const a=(i-4)/4;p.geo(new T.SphereGeometry(.30-.12*Math.abs(a),16,12).toNonIndexed(),c[i%2],a*.72,-.12-.04*S(i*2),.10*S(i*1.7))}});
/* ひらひら舞う物（花びら・葉・雪・紙吹雪） */
F.mau=(G,n,cols,o={})=>{const q=o.maru?new T.CircleGeometry(o.r||.05,10):o.kami?new T.PlaneGeometry(.09,.09):new T.ShapeGeometry(curve([[0,.09],[.05,.03],[.03,-.07],[-.03,-.07],[-.05,.03]])),L=[];for(let i=0;i<n;i++){const m=new T.Mesh(q,new T.MeshStandardMaterial({color:cols[i%cols.length],side:2,roughness:1}));m.p=[rnd(-3.1,3.1),rnd(4.8),rnd(.5,4.7),rnd(6),rnd(.7,1.3)];G.add(m);L.push(m)}const R={sp:o.sp||.45,x:o.x||0,miseru:v=>L.forEach(m=>m.visible=v)};B.fx.push((dt,t)=>{for(const m of L){const p=m.p;p[1]-=dt*R.sp*p[4];p[0]+=dt*R.x;if(p[0]>3.3)p[0]-=6.6;if(p[1]<.03)p[1]=4.8;m.position.set(p[0]+S(t*.9+p[3])*.3,p[1],p[2]);m.scale.setScalar(Math.max(.01,Math.min(1,(3.3-Math.abs(p[0]))*3,(4.8-p[1])*3,p[1]*5)));if(!o.maru)m.rotation.set(t*1.3+p[3],t+p[3],S(t+p[3]))}});return R};
/* やわらかい色の玉・もの */
const mt=NK.mt=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,...o}),me=NK.me=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,typeof m==='string'?mt(m):m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;if(p)p.add(o);return o};
F.tama=(r,c,sy=1,p)=>{const o=me(new T.SphereGeometry(r,20,14),c,p);o.scale.y=sy;return o};
/* たからものの部屋：かべの三つの絵は話ごとに変えられる */
F.oshie=(cs,E)=>({light:'asa',
 back:g=>{g.fillStyle='#f4ead2';g.fillRect(0,0,PX,PY);for(let i=0;i<3;i++){cut(g,'#fffaf0',q=>q.roundRect(PX*(.09+i*.30),PY*.12,PX*.22,PY*.62,6),14,.25);cut(g,cs[i],q=>{q.rect(PX*(.09+i*.30),PY*.12,PX*.22,20);q.rect(PX*(.09+i*.30),PY*.72,PX*.22,20)},4,.1);g.fillStyle=g.strokeStyle=cs[i];g.lineWidth=12;g.lineCap='round';g.globalAlpha=.9;E[i](g,PX*(.20+i*.30),PY*.42);g.globalAlpha=1}cut(g,'#7a5230',q=>q.rect(0,PY*.05,PX,26),12)},
 floor:g=>{g.fillStyle='#c9cf8e';g.fillRect(0,0,PX,PY);for(let y=0;y<PY;y+=4){g.globalAlpha=rnd(.05,.2);g.fillStyle=y%8?'#7f8a48':'#f4f5c8';g.fillRect(0,y,PX,2)}g.globalAlpha=1;g.fillStyle='#3f5a48';for(const x of[0,.333,.667,1])g.fillRect(x*PX-9,0,18,PY);g.fillRect(0,PY*.5-9,PX,18)},
 build:G=>{B.pop(G,-2.4,.95,{d:.1},p=>{p.add(rr(.9,.42,.03),'#8a5c38');p.add(curve([[-.13,.4],[-.24,.68],[-.09,.96],[.09,.96],[.24,.68],[.13,.4]]),cs[1],0,0,.05);for(let i=0;i<7;i++)p.add(circ(.13),i%2?cs[0]:'#ffd98a',-.36+i*.12,1.26+.2*S(i*1.7),.02*i-.02)});B.pop(G,2.4,.95,{d:.2},p=>{for(let r=0;r<3;r++){p.add(rr(1.1,.42,.01),'#4c3020',0,.02+r*.46,.0);for(let i=0;i<6;i++)p.add(rr(.12,.24+.10*S(i*2+r)*S(i*2+r),.01),['#c8483a','#3f7a9a','#e0b048','#5c8a54'][(i+r)%4],-.38+i*.153,.04+r*.46,.05)}})}});
/* 壁の絵 */
F.E={heart:(g,x,y)=>{g.beginPath();g.moveTo(x,y+50);g.bezierCurveTo(x-90,y-14,x-40,y-74,x,y-26);g.bezierCurveTo(x+40,y-74,x+90,y-14,x,y+50);g.fill()},hon:(g,x,y)=>{g.fillRect(x-56,y-40,52,84);g.fillRect(x+4,y-40,52,84);g.fillStyle='#fffaf0';for(let k=0;k<4;k++){g.fillRect(x-46,y-24+k*17,32,5);g.fillRect(x+14,y-24+k*17,32,5)}},wa:(g,x,y)=>{for(const q of[-1,1]){g.beginPath();g.arc(x+q*24,y,40,0,7);g.stroke()}},onpu:(g,x,y)=>{for(const q of[-36,34]){g.beginPath();g.ellipse(x+q,y+36,20,15,-.3,0,7);g.fill();g.fillRect(x+q+12,y-46,8,82)}g.fillRect(x-24,y-52,78,16)},hoshi:(g,x,y)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?26:62;g.lineTo(x+Co(a)*r,y+S(a)*r)}g.fill()},hana:(g,x,y)=>{for(let k=0;k<5;k++){g.beginPath();g.arc(x+Co(k*1.257-1.57)*32,y+S(k*1.257-1.57)*32,25,0,7);g.fill()}g.fillStyle='#ffd257';g.beginPath();g.arc(x,y,17,0,7);g.fill()},me:(g,x,y)=>{g.fillRect(x-5,y-10,10,64);for(const q of[-1,1]){g.beginPath();g.ellipse(x+q*30,y-24,34,17,q*-.5,0,7);g.fill()}},mame:(g,x,y)=>{for(const[a,b]of[[-34,20],[30,26],[0,-26]]){g.beginPath();g.ellipse(x+a,y+b,24,19,.4,0,7);g.fill()}}};

/* ── 着ぐるみのずきん ── o={k:種類,a:色,b:中の色} */
const KI=NK.KI;
KI.zukin2=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.95}),p=std({color:o.b||'#f4a9b6',roughness:.95}),dk=std({color:'#1b1614',roughness:.25});const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.39),w,h,0,.03,-.045,-.16);s.scale.set(1.05,1.05,1.03);const V=(x,y,z)=>new T.Vector3(x,y,z),ball=(r,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const q=M(new T.SphereGeometry(r,16,12),m,h,x,y,z,rx,ry,rz);q.scale.set(sx,sy,sz);return q};
 const beak=(col,r=.13,l=.34)=>{const b=M(new T.ConeGeometry(r,l,14),std({color:col,roughness:.45}),h,0,.40,.50,PI/2+.2);b.scale.set(1.15,1,.62)},eyes=()=>{for(const e of[-1,1]){ball(.052,std({color:'#fffdf4',roughness:.3}),e*.17,.475,.33);ball(.027,dk,e*.178,.485,.376)}};
 switch(o.k){
 case'inu':for(const e of[-1,1])ball(.13,p,e*.43,.33,-.02,.55,1.5,.9,0,0,e*.42);break;
 case'saru':for(const e of[-1,1]){ball(.14,w,e*.47,.30,-.02,.6,1,1);ball(.09,p,e*.51,.30,.03,.5,1,1)}for(let i=0;i<3;i++)M(new T.ConeGeometry(.04,.18,6),w,h,(i-1)*.06,.60,-.02,-.2,0,-(i-1)*.4);break;
 case'kiji':beak('#f0b53c');eyes();for(let i=0;i<3;i++){const f=M(new T.ConeGeometry(.045,.30,6),i===1?std({color:'#e0465e'}):p,h,(i-1)*.07,.64,-.08,-.45,0,-(i-1)*.4);f.scale.z=.4}break;
 case'tori':beak('#f0a52a',.11,.26);eyes();for(let i=0;i<4;i++)ball(.085,p,0,.60-.02*Math.abs(i-1.2),.16-i*.12,.55,1.1,1);break;
 case'kotori':beak('#f6b23c',.09,.2);eyes();for(let i=0;i<2;i++)M(new T.ConeGeometry(.035,.2,6),w,h,(i-.5)*.07,.60,-.02,-.3,0,-(i-.5)*.8);break;
 case'ahiru':{const b=ball(.13,std({color:'#f2a53a',roughness:.45}),0,.385,.52,1.25,.42,1.15);eyes();for(let i=0;i<3;i++)M(new T.ConeGeometry(.03,.17,6),w,h,(i-1)*.05,.60,-.06,-.5,0,-(i-1)*.5);break}
 case'roba':for(const e of[-1,1]){ball(.10,w,e*.20,.74,-.06,1,3.0,.6,-.08,0,-e*.22);ball(.06,p,e*.205,.73,.0,.9,3.6,.4,-.08,0,-e*.22)}for(let i=0;i<6;i++)M(new T.ConeGeometry(.07,.22,6),std({color:'#4a3b33'}),h,(i%2-.5)*.06,.60-i*.055,.18-i*.12,.3-i*.35);break;
 case'buta':for(const e of[-1,1]){const q=M(new T.ConeGeometry(.12,.22,4),w,h,e*.27,.52,.02,.25,0,-e*.35);q.scale.z=.45}{const n=M(new T.CylinderGeometry(.10,.115,.07,20),p,h,0,.40,.45,PI/2-.25);for(const e of[-1,1])ball(.022,dk,e*.036,.405,.49,1,1.4,.6)}break;
 case'nezumi':for(const e of[-1,1]){ball(.19,w,e*.36,.52,-.05,1,1,.35);ball(.135,p,e*.36,.52,.0,1,1,.32)}break;
 case'ookami':for(const e of[-1,1]){const q=M(new T.ConeGeometry(.13,.34,4),w,h,e*.27,.58,-.03,.05,0,-e*.18);q.scale.z=.5;const r=M(new T.ConeGeometry(.075,.22,4),p,h,e*.27,.56,.025,.05,0,-e*.18);r.scale.z=.5}{const m=ball(.13,p,0,.36,.44,1,.72,1.25);ball(.042,dk,0,.41,.59);eyes()}for(const e of[-1,1])M(new T.ConeGeometry(.022,.07,6),std({color:'#fff'}),h,e*.055,.30,.53,PI);break;
 case'ari':for(const e of[-1,1]){tube([V(e*.13,.50,.12),V(e*.20,.70,.16),V(e*.30,.80,.26)],.018,w,h,14);ball(.055,p,e*.30,.80,.26)}break;
 case'kirigirisu':for(const e of[-1,1]){tube([V(e*.12,.50,.12),V(e*.22,.86,.04),V(e*.46,1.02,-.20)],.014,p,h,18);ball(.10,std({color:'#fffdf4',roughness:.3}),e*.24,.44,.27);ball(.05,dk,e*.25,.45,.35)}break;
 case'oni':for(const e of[-1,1])M(new T.ConeGeometry(.085,.40,14),std({color:'#ffe2a0',roughness:.4}),h,e*.21,.72,.10,.12,0,-e*.24);for(let i=0;i<16;i++){const a=i/16*PI*2;ball(.105,w,S(a)*.41,.32+.04*Co(i*2),Co(a)*.36-.05)}for(let i=0;i<7;i++){const a=i/7*PI*2;ball(.11,w,S(a)*.22,.50,Co(a)*.20-.06)}break;
 case'hanabira':for(let i=0;i<9;i++){const a=i/9*PI*2;ball(.13,p,S(a)*.56,.10+Co(a)*.54,-.14,1,1.35,.35,0,0,-a)}break}};
/* 頭の飾り：桃・葉・リボン・えぼし・花の冠 */
KI.kazari=(c,o)=>{const{M,std}=NK.KH,h=c.hat;if(o.k==='momo'){const p=std({color:'#ffa9b4',roughness:.7}),q=M(new T.SphereGeometry(.085,16,12),p,h,0,.335,.47);q.scale.set(1.05,1,.6);for(const e of[-1,1]){const l=M(new T.SphereGeometry(.05,10,8),std({color:'#6fae52'}),h,e*.075,.265,.48,0,0,e*.6);l.scale.set(1.3,.5,.4)}}
 if(o.k==='ha')for(const e of[-1,1]){const l=M(new T.SphereGeometry(.13,14,10),std({color:o.a||'#6fae52'}),h,e*.12,.60,-.02,0,0,e*.6);l.scale.set(1.35,.42,.75)}
 if(o.k==='ribon'){for(const e of[-1,1]){const l=M(new T.SphereGeometry(.13,14,10),std({color:o.a}),h,e*.14+(o.x||0),.52,.10,0,e*.3,e*.45);l.scale.set(1.15,.75,.4)}M(new T.SphereGeometry(.055,10,8),std({color:o.b||'#fff'}),h,o.x||0,.52,.14)}
 if(o.k==='kan'){for(let i=0;i<12;i++){const a=i/12*PI*2;const q=M(new T.SphereGeometry(.085,10,8),std({color:o.c[i%o.c.length]}),h,S(a)*.43,.36,Co(a)*.42-.03);q.scale.y=.8}}
 if(o.k==='zukin'){const m=NK.KH.kire(o.a,o.b,o.pat||'muji',0,6,5),s=M(new T.SphereGeometry(.51,30,14,0,PI*2,0,PI*.42),m,h,0,.03,-.05,-.22);s.scale.set(1.05,1.03,1.03);M(new T.SphereGeometry(.10,12,10),m,h,.36,.22,-.36)}
 if(o.k==='shiruku'){const m=std({color:o.a||'#25222a',roughness:.5});M(new T.CylinderGeometry(.24,.22,.34,26),m,h,0,.62,-.03,-.06);M(new T.CylinderGeometry(.36,.36,.03,30),m,h,0,.455,-.02,-.06);M(new T.CylinderGeometry(.243,.232,.07,26),std({color:o.b||'#c8372f'}),h,0,.50,-.025,-.06)}};
/* 背中の羽 */
KI.hane=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,roughness:.9,side:2,transparent:!!o.t,opacity:o.t||1});for(const e of[-1,1]){const q=M(new T.SphereGeometry(.26,18,12),m,c.out,e*.36,.66,-.34,.2,e*.5,e*-.5);q.scale.set(.42,1.25,.16)}};
KI.shippo=(c,o)=>{const{M,std}=NK.KH;for(let i=0;i<(o.n||3);i++){const q=M(new T.SphereGeometry(.13,12,10),std({color:o.c[i%o.c.length]}),c.out,(i-((o.n||3)-1)/2)*.12,.36+.05*i%2,-.60,.7);q.scale.set(.5,.4,2.1)}};

/* ── 仕掛け ── */
const H=NK.H;
/* 一方向へ引く：d='up'|'down'|'right'　f(進みぐあい,dt) */
H.hiku=async(pos,d,f,o={})=>{const U=H.U;let g=0,p=0,k0=0,w=0;const sp=o.sp||1;U.hint(pos,'drag '+d);const len=(d==='right'||d==='left'?innerWidth:innerHeight)*(o.len||.32);U.drag=(x,y,m,dx,dy)=>{if(m===2&&g<1){/* 途中で はなしたら、また案内を出す */U.hint(pos,'drag '+d);return}if(m!==1)return;const v=d==='right'?dx:d==='left'?-dx:d==='up'?-dy:dy;if(v>0){g=Math.min(1,g+v/len);U.hint(null)}};U.act=()=>{g=Math.min(1,g+.34);U.hint(null)};await until(dt=>{const o0=p;/* 動き出しと止まりを、なめらかに */let tv=Math.min(sp,(g-p)*7);if(g>=1)tv=Math.max(tv,.14);w+=clamp(tv-w,-sp*7*dt,sp*5*dt);p+=clamp(w*dt,0,g-p);f(p,p-o0);const n=o.n||6;if(o.sfx&&Math.floor(p*n)!==k0){k0=Math.floor(p*n);H.sfx(o.sfx,k0)}return p>.985});f(1,0);U.drag=U.act=null;U.hint(null)};
/* くり返し払う：n回。f(何回目) を待つ */
H.harau=async(pos,d,n,f)=>{const U=H.U;let c=0,cur=0,busy=0;const go=()=>{if(busy||c>=n)return;busy=1;c++;U.hint(null);Promise.resolve(f(c)).then(()=>{busy=0;if(c<n&&U.drag)U.hint(pos,'drag '+d)})};U.hint(pos,'drag '+d);U.drag=(x,y,m,dx,dy)=>{if(m===0)cur=0;if(m===1&&!busy){cur+=d==='right'?dx:d==='left'?-dx:d==='up'?-dy:dy;if(cur>(d==='right'||d==='left'?innerWidth*.2:innerHeight*.09)){cur=0;go()}}};U.act=go;await until(()=>c>=n&&!busy);U.drag=U.act=null;U.hint(null)};
/* 残りの物を一つずつさわる */
H.hitotsu=async(L,msg,f,o={})=>{let n=0;L=L.slice();while(L.length){H.guide(msg,{n:L.length});const i=await H.U.pick(L.map(q=>({pos:()=>q.pos(),r:o.r||62})),{d:o.d??.8}),q=L[i];L.splice(i,1);await f(q,n++)}};
H.maru=(r,c)=>{const o=me(new T.SphereGeometry(r,18,12),c);return o};
H.nose=(k,g,y=.55,z=.62,s=.7)=>{k.sqG.add(g);g.position.set(0,y,z);g.scale.setScalar(s);k.mochi=g;k.pose({alx:-1.25,arx:-1.25,alz:-.1,arz:-.1});return g};
H.toku=k=>{if(k.mochi){k.sqG.remove(k.mochi);k.mochi=null}k.pose({alx:0,arx:0,alz:.12,arz:.12})};
H.mado=(n,x,y,z,s,yaw)=>{const k=H.put(n,x,z,yaw,y,s);k.fold=0;k.blob.visible=false;return k};
/* みんなで分けて食べる場面（最後の一つは読む人へ） */
H.wakeru=async(al,mk,at,o)=>{const{U,A,c,add,burst,fly,hop,guide,na}=H,[x,y,z]=at,f=add(mk(o.big||1),x,y,z);H.lookAll(al,new T.Vector3(x,y,z));guide(o.t1);await U.pick([{pos:()=>new T.Vector3(x,y+.1,z),r:104}]);A.sfx('snap');burst(x,y+.2,z+.1,16);f.visible=false;al.forEach((n,i)=>wait(i*.2).then(()=>{const q=add(mk(.34),x,y+.1,z),h=c[n].headPos(-.15);fly(q,h.x,h.y,h.z+.42,.8,.75).then(()=>{A.sfx('ting',i%11);B.G.remove(q);c[n].look=null;c[n].act='eat';wait(1.1).then(()=>{c[n].act='';c[n].face('happy')});burst(h.x,h.y,h.z+.4,5)})}));await wait(al.length*.2+1.3);
 const l=add(mk(.7),x,y+.2,z);l.add(NK.glow('#ffe9a0',1.4,.5));A.sfx('chime');al.forEach(n=>c[n].look=NK.camera.position);guide(o.t2,{na:na()});await U.pick([{pos:()=>l.position.clone(),r:110}]);const p=NK.camera.position,a=l.position.clone();await tween(1.4,q=>l.position.set(mix(a.x,0,q),mix(a.y,p.y-.25,q),mix(a.z,p.z-1.6,q)));l.visible=false;A.sfx('munch');burst(0,1.6,4.6,26);await wait(.8);al.forEach((n,i)=>wait(i*.06).then(()=>{hop(n,.25);c[n].act='dance'}))};
/* たからものの頁 */
H.takara=async(tx,n='hai')=>{const{c,U,shot,V}=H,$=i=>document.getElementById(i);const h=c[n];h.look=NK.camera.position;NK.shot({x:0,y:1.55,z:2.2,w:4.6,h:3.8,pitch:.24},1);await H.say(n,'きょうの おはなしの、\nたからものを わたそう。');H.sfx('paper');U.hush();H.show('txt',false);$('oCall').textContent=tx;H.sfx('soft');$('oshie').scrollTop=0;H.show('oshie');await new Promise(r=>$('oOK').onclick=()=>{H.sfx('tick',5);r()});H.show('oshie',false);if(NK.card.made)await NK.card.letter();H.X.menu()};

/* ── ゲームの枠 ── */
NK.GM=async o=>{const t9=(s,v)=>NK.t(NK.kj(s),v),$=i=>document.getElementById(i),U=NK.ui,A=NK.audio,c=NK.cats;NK.newRun();const run=NK.run();U.clear();U.show('mokujiB',false);U.show('title',false);document.body.classList.add('asobi');A.stop();Object.values(c).forEach(k=>{k.look=null;k.act=''});NK.shot(o.shot,1);if(B.cur===null)await B.open(o.sp);else await B.turn(o.sp);
 Object.values(c).forEach(k=>{k.on=false;k.moving=0;k.fold=0;k.pose(null).face('normal').snap();k.tiltG.rotation.set(0,0,0);k.tiltG.position.set(0,0,0);k.blob.visible=true;if(k.mochi){k.sqG.remove(k.mochi);k.mochi=null}});B.rise();
 const g={ten:0,ren:0,mx:0,ht:o.ht||0,left:o.time,time:o.time,put(n,x,z,yaw=0,y=0,s=.8){const k=c[n];k.at(x,z,yaw,y);k.sc=s;k.on=true;return k},
  hud(){$('gten').textContent=g.ten;$('gbyo').textContent=Math.ceil(Math.max(0,g.left));$('gren').textContent=g.ren>=3?t9('{n}れんぞく！',{n:g.ren}):''},
  pop(x,y,z,s,cl){const e=document.createElement('i');e.textContent=s;e.className=cl||'';const p=NK.pokasane(NK.project(new T.Vector3(x,y,z)),e);e.style.left=p.x+'px';e.style.top=p.y+'px';$('ghud').append(e);{const h=e.offsetWidth/2+6;e.style.left=clamp(p.x,h,Math.max(h,innerWidth-h))+'px'}setTimeout(()=>e.remove(),900)},
  yoshi(n){g.ren++;g.mx=Math.max(g.mx,g.ren);const v=n+(g.ren%5===0?2:0);g.ten+=v;A.sfx('ting',g.ren%11);if(g.ren%5===0)A.sfx('find');return v}};
 await o.init(g);g.hud();U.show('ghud');U.guide(t9(o.guide));
 for(const n of['3','2','1']){$('gren').textContent=n;A.sfx('tick',3);await wait(.7)}$('gren').textContent=t9('それっ！');A.sfx('whistle');A.music(o.music);wait(2.8).then(()=>{if(run===NK.run())U.show('txt',false)});
 U.drag=o.drag?(x,y,m,dx,dy)=>o.drag(x,y,m,g):null;const key=e=>{if(o.key&&o.key(e.key,g))e.preventDefault()};addEventListener('keydown',key);await until(dt=>{g.left-=dt;o.step(dt,g);g.hud();return g.left<=0});removeEventListener('keydown',key);U.drag=null;o.end&&o.end(g);A.sfx('chime');$('gren').textContent=t9('おしまい！');await wait(1.2);document.body.classList.remove('asobi');
 const K='eh-best2-'+(13000+(NK.GNO||0));let best=0;try{best=+localStorage.getItem(K)||0;if(g.ten>best)localStorage.setItem(K,g.ten)}catch(e){}const d=o.dan.filter(q=>g.ten>=q[0]).pop();$('gdan').textContent=t9(d[1]);$('gtok').textContent=g.ten;$('gkoto').textContent=t9(d[2]);$('gbest').textContent=g.ten>best?t9('さいこう きろく！'):t9('さいこう きろく {n}てん',{n:best});$('gmai').textContent=t9('いちばん つづいた かず {n}',{n:g.mx});U.show('ghud',false);U.show('gkekka');NK.kekka&&NK.kekka({ten:g.ten,best,d,dan:o.dan,no:NK.GNO})};
/* 紙ではない大きな物（木など）も、ページをめくる時にたたむ */
{const f=B.onFold;B.onFold=q=>{f(q);for(const o of B.G.children)if(o.userData.tata){if(o.ty===undefined)o.ty=o.scale.y;o.scale.y=Math.max(.001,o.ty*(1-q));o.visible=q<.97}}}
/* 光の種類を足す */
Object.assign(B.LT,{haru:{h:'#fff4ea',hg:'#b8b490',hi:.92,k:'#fff0d0',ki:1.5,bg:'#7a5a3a'},sora:{h:'#eaf6ff',hg:'#b8bcd0',hi:.90,k:'#fff2d8',ki:1.25,bg:'#4a78a8'},kura:{h:'#a7a0d8',hg:'#4c4468',hi:.50,k:'#b8b4ee',ki:.36,bg:'#17122a',mi:.2,tb:.35},hiro:{h:'#ffe6c4',hg:'#8a6a5a',hi:.76,k:'#ffdfae',ki:1.15,bg:'#3a2430',tb:.7},aki:{h:'#ffeccb',hg:'#a87f5c',hi:.86,k:'#ffdca0',ki:1.45,bg:'#6a4024'},fuyu:{h:'#eef4fb',hg:'#a4a6b2',hi:.84,k:'#fff1dc',ki:1.1,bg:'#525a72'},fubukiyo:{h:'#c4d0ee',hg:'#6c7094',hi:.72,k:'#d6e0fb',ki:.7,bg:'#151a36',mi:.5,tb:.45},tsuchi:{h:'#ffdcae',hg:'#8a5a40',hi:.80,k:'#ffd9a4',ki:1.0,bg:'#3a2216',tb:.6},ie:{h:'#ffdcae',hg:'#7a5444',hi:.62,k:'#ffcf98',ki:.95,bg:'#2a1812',tb:.7}});
}
