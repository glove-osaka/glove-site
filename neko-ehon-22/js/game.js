/* ゲーム『おしろを まもれ』：たてで けいとだまを はじきかえし、いたずらおばけに あてる */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=2.9,XX=1.62,YT=3.95,SY=1.46;let bx,tx,BL,OB,t1,sd,pv;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const tate=()=>{const g=new T.Group(),m=NK.mt('#d4dbe6',{metalness:.7,roughness:.3,envMap:NK.env}),d=NK.mt('#f0c95a',{metalness:.7,roughness:.3,envMap:NK.env});NK.me(new T.CylinderGeometry(.50,.46,.09,30),m,g);NK.me(new T.TorusGeometry(.49,.045,8,34),d,g,0,.02,0,PI/2);NK.FD.tama(.12,NK.mt('#4a8ae0'),.6,g).position.y=.05;for(const e of[-1,1])NK.me(new T.CylinderGeometry(.035,.035,.62,10),NK.mt('#8a5a34'),g,e*.30,-.33,0,0,0,e*.10);g.scale.z=.62;return keep(g)};
const obake=(i)=>{const c=['#b09ae8','#8ac8f0','#f0a8c8','#a8d88a'][i%4],g=new T.Group(),m=NK.mt(c,{roughness:.6}),w=NK.mt('#fff',{roughness:.3}),k=NK.mt('#2a2030',{roughness:.2});const b=NK.FD.tama(.235,m,1.08,g);for(let j=0;j<4;j++)NK.FD.tama(.078,m,1,g).position.set((j-1.5)*.115,-.20,.02);for(const e of[-1,1]){NK.FD.tama(.060,w,1.2,g).position.set(e*.085,.04,.195);NK.FD.tama(.030,k,1.2,g).position.set(e*.085,.035,.245)}NK.FD.tama(.026,k,.8,g).position.set(0,-.055,.225);return keep(g)};
const tama=()=>{const g=NK.SK.keito(['#e0605a','#f0c03a','#5ab06a'][BL.length%3],.15);keep(g);NK.B.G.add(g);const b={g,x:tx,y:SY+.3,vx:0,vy:0,w:.5,k:0};BL.push(b);return b};
NK.gameS=()=>({bx,BL,tx:v=>{tx=v}});
const HC2=['#ffe27a','#fff','#c8b8ff'];
NK.game=()=>NK.GM({sp:'hiroba',shot:{x:0,y:2.05,z:2.8,w:4.5,h:4.6,pitch:.08,yaw:0},time:45,music:'kishi',guide:'ゆびを よこに うごかして、\nたてで けいとだまを はじこう！\nいたずらおばけに あててね。',
 dan:[[0,'ちいさな みならい','たまの したへ、さきまわり！'],[40,'おしろの みはりねこ','いい はんしゃ しんけい！'],[85,'たての きしねこ','みごとな たてさばき！'],[130,'おしろの まもりがみ','おばけも さんさんだ！'],[185,'でんせつの だんちょう','まちじゅうが はくしゅ！']],
 init(g){bx=tx=0;pv=0;BL=[];OB=[];t1=0;if(NK.B.ref.iwa){NK.B.ref.iwa.visible=NK.B.ref.ken.visible=false}const k=g.put('hachi',0,ZZ,0,0,.62);k.nuke=1;k.pose({alx:-2.75,arx:-2.75,alz:.10,arz:.10});k.face('normal');sd=tate();NK.B.G.add(sd);for(let i=0;i<8;i++){const o=obake(i);o.i=i;o.ok=1;o.k=1;NK.B.G.add(o);OB.push(o)}tama();this.step(0,g)},
 oki(t){OB.forEach(o=>{const r=o.i>>2,c=o.i%4;o.X=(c-1.5)*.86+.26*S(t*.8+r*2)*(r?-1:1);o.Y=2.84+r*.62+.07*S(t*2+o.i);o.position.set(o.X,o.Y,ZZ);o.scale.setScalar(Math.max(.01,o.k));o.rotation.z=.12*S(t*2.4+o.i)})},
 drag(x,y,m,g){if(m<2){const a=NK.project(new T.Vector3(-1,1,ZZ)).x,b=NK.project(new T.Vector3(1,1,ZZ)).x;tx=clamp((x-a)/(b-a)*2-1,-XX+.1,XX-.1)}},key(k,g){if(k==='ArrowLeft'||k==='ArrowRight'){tx=clamp(tx+(k==='ArrowLeft'?-.34:.34),-XX+.1,XX-.1);return true}return false},
 step(dt,g){dt=Math.min(dt,.05);t1+=dt;const k=NK.cats.hachi,bx0=bx;bx+=clamp((tx-bx)*Math.min(1,dt*13),-5*dt,5*dt);pv+=((bx-bx0)/Math.max(dt,.001)-pv)*Math.min(1,dt*8);k.root.position.set(bx,0,ZZ);k.root.rotation.z=clamp(-pv*.035,-.12,.12);sd.position.set(bx,SY-.07,ZZ);sd.rotation.z=clamp(-pv*.03,-.10,.10);
  for(const o of OB){if(!o.ok){o.k=Math.max(0,o.k-dt*6);o.re-=dt;if(o.re<=0&&o.k<=0)o.ok=1}else o.k=Math.min(1,o.k+dt*3)}this.oki(t1);
  if((t1>14&&BL.length<2)||(t1>29&&BL.length<3))tama();
  const sp=2.7+Math.min(.9,t1*.02);for(const b of BL){if(b.w>0){b.w-=dt;b.k=Math.min(1,b.k+dt*4);b.x=bx;b.y=SY+.24;if(b.w<=0){const a=rnd(-.5,.5);b.vx=S(a)*sp;b.vy=Co(a)*sp;NK.audio.sfx('boing')}}else{const n=3;for(let i=0;i<n;i++){const d=dt/n;b.x+=b.vx*d;b.y+=b.vy*d;if(Math.abs(b.x)>XX){b.x=Math.sign(b.x)*XX;b.vx=-Math.sign(b.x)*Math.abs(b.vx);NK.audio.sfx('tick',2)}if(b.y>YT){b.y=YT;b.vy=-Math.abs(b.vy);NK.audio.sfx('tick',4)}
    if(b.vy<0&&b.y<SY+.16&&b.y>SY-.16&&Math.abs(b.x-bx)<.62){const a=clamp((b.x-bx)/.62,-1,1)*.95;b.vx=S(a)*sp;b.vy=Co(a)*sp;b.y=SY+.17;NK.audio.sfx('boing',3);NK.H.burst(b.x,SY+.1,ZZ+.1,5,HC2,.8)}
    for(const o of OB)if(o.ok&&o.k>.6&&Math.hypot(b.x-o.X,b.y-o.Y)<.40){o.ok=0;o.re=rnd(1.8,2.8);const q=Math.atan2(b.y-o.Y,b.x-o.X);b.vx=Co(q)*sp;b.vy=S(q)*sp;if(Math.abs(b.vy)<.9)b.vy=(b.vy<0?-1:1)*.9;const v=g.yoshi(3);g.pop(o.X,o.Y+.2,ZZ,'+'+v,v>3?'big':'');NK.audio.sfx('pop');NK.H.burst(o.X,o.Y,ZZ+.2,12,HC2,1.6)}}
    if(b.y<.17){/* 下へ おちた：ぽてんと 小さくなって、また 手もとへ */b.y=.17;b.vx*=Math.max(0,1-dt*6);b.vy=0;if(!b.o){b.o=1;g.ren=0;NK.audio.sfx('plop')}b.k-=dt*2.6;if(b.k<=0){b.o=0;b.w=.7;b.k=0;b.x=bx;b.y=SY+.24}}}
   b.g.position.set(b.x,b.y,ZZ+(b.o?.75:0));b.g.rotation.z-=b.vx*dt*4;b.g.rotation.x+=b.vy*dt*2;b.g.scale.setScalar(Math.max(.01,b.k))}},
 end(){const k=NK.cats.hachi;k.root.rotation.z=0}});
}
