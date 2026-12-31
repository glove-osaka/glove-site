/* ゲーム『ながぐつ ぴょんぴょん』：左右に動いて、上へ上へととびのる */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,F=NK.FD,mt=NK.mt,me=NK.me,S=Math.sin,Co=Math.cos,ZZ=2.9,ZB=2.24,GR=9.4,JV=5.35;let L,I,x,y,vx,vy,tx,hi,no,B,sf,kage;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const dai=[()=>{const g=B.hon(.85,.20,.50,'#c8483a');g.position.y=-.20;const q=new T.Group();q.add(g);return q},()=>{const q=new T.Group();me(new T.CylinderGeometry(.46,.46,.14,30),'#d8a05a',q,0,-.07,0);for(let i=0;i<7;i++)F.tama(.05,'#6a3a20',.5,q).position.set(Co(i*2.4)*.13*Math.sqrt(i+1),.0,S(i*2.4)*.13*Math.sqrt(i+1));return q},()=>{const q=new T.Group();me(new T.CylinderGeometry(.44,.44,.12,30),'#5aa0c8',q,0,-.06,0);me(new T.TorusGeometry(.40,.05,8,30),'#5aa0c8',q,0,0,0,Math.PI/2);for(let i=0;i<4;i++)me(new T.CylinderGeometry(.05,.05,.02,12),'#24506a',q,(i%2-.5)*.24,.005,(i>1?.5:-.5)*.24);return q},()=>{const g=B.hon(.85,.20,.50,'#3f8a6a');g.position.y=-.20;const q=new T.Group();q.add(g);return q}];
const tasu=(yy)=>{const px=L.length?L[L.length-1].x:0;let nx;do nx=rnd(-1.75,1.75);while(Math.abs(nx-px)<.55||Math.abs(nx-px)>1.9);const g=keep(dai[no%4]());g.position.set(nx,yy,ZZ);NK.B.G.add(g);const o={g,x:nx,y:yy,s:no>14&&no%3===0?.8:0,p:rnd(6),t:0};L.push(o);if(no%2===1){const i=keep(B.ichigo(no%8===7?.62:.42));if(no%8===7)i.add(NK.glow('#ffe27a',1.6,.5));NK.B.G.add(i);I.push({g:i,o,w:no%8===7?6:3,dy:.62})}no++};
const narabe=(dt,g)=>{/* 足場はねこの少しうしろに置き、とび上がる時に体を通りぬけないようにする */const Y=y-sf;L=L.filter(o=>{if(o.s){o.x+=Math.cos(NK.time*1.1+o.p)*o.s*dt*.9;o.x=clamp(o.x,-1.9,1.9)}o.k=Math.max(0,(o.k||0)-dt*4);const Yo=o.y-sf;o.g.position.set(o.x,Yo-.07-.06*S((o.k||0)*Math.PI),ZB);const e=NK.smooth(-.05,.35,Yo)*(1-NK.smooth(3.95,4.5,Yo));o.g.scale.setScalar(Math.max(.001,e));o.g.visible=e>.01;if(Yo<-.3){NK.B.G.remove(o.g);return false}return true});
  I=I.filter(i=>{const Yi=i.o.y-sf+i.dy;i.g.position.set(i.o.x,Yi+.05*S(NK.time*4+i.o.p),ZZ+.05);i.g.rotation.y=NK.time*1.5;const e=NK.smooth(.0,.4,Yi)*(1-NK.smooth(3.95,4.5,Yi));i.g.scale.setScalar(Math.max(.001,e*(i.w>3?.62:.42)));i.g.visible=e>.01;if(Math.abs(i.o.x-x)<.55&&Yi>Y-.05&&Yi<Y+1.15&&g.left>0){g.ten+=i.w;NK.audio.sfx('munch');g.pop(i.o.x,Yi+.35,ZZ,'+'+i.w,i.w>3?'big':'');NK.H.burst(i.o.x,Yi,ZZ+.3,12,['#ff6a7a','#fff']);NK.B.G.remove(i.g);return false}if(Yi<-.2){NK.B.G.remove(i.g);return false}return true})};
NK.gameS=()=>({L,I,x,y,vy,sf,ZZ});
NK.game=()=>NK.GM({sp:'tsukue',shot:{x:0,y:2.05,z:2.6,w:4.7,h:5.3,pitch:.12,yaw:0},time:45,music:'nagagutsu',guide:'ゆびを さゆうに うごかして、\nぴょんぴょん のぼろう！\nいちごも あつめてね。',
 dan:[[0,'ながぐつ みならい','なんどでも、とびなおそう！'],[18,'ぴょんぴょん ねこ','かるい あしどり！'],[45,'ひとっとび めいじん','ほんだなまで、とどいたね。'],[85,'くもを こえる ねこ','きょじんも、びっくり！'],[130,'でんせつの ながぐつねこ','せんせいたちも、はくしゅ！']],
 init(g){B=NK.B;L=[];I=[];x=0;y=0;vx=0;vy=JV;tx=0;hi=0;no=0;sf=0;const k=g.put('boss',0,ZZ,0,0,.62);k.naga(1);k.nuke=1;k.face('happy');for(let i=0;i<7;i++)tasu(.95+i*.85);narabe(0,g)},
 drag(px,py,m,g){tx=clamp(NK.unproject(px,py,ZZ).x,-2.0,2.0)},
 key(k,g){if(k==='ArrowLeft')tx=clamp(tx-.5,-2,2);else if(k==='ArrowRight')tx=clamp(tx+.5,-2,2);else return false;return true},
 step(dt,g){const k=NK.cats.boss,n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;for(let q=0;q<n;q++){vx+=((tx-x)*7-vx)*Math.min(1,h*12);x+=vx*h;const y0=y;vy-=GR*h;y+=vy*h;if(vy<0){for(const o of L)if(y0>=o.y&&y<=o.y&&Math.abs(x-o.x)<.58){y=o.y;vy=JV;NK.audio.sfx('boing');NK.H.burst(x,y-sf,ZZ+.3,6,['#fff','#ffe9b0'],.9);o.k=1;if(!o.t){o.t=1;const w=g.yoshi(2);g.pop(x,y-sf+1.25,ZZ,'+'+w,w>2?'big':'')}break}if(y<=sf&&y<y0){y=sf;vy=JV*1.12;g.ren=0;NK.audio.sfx('thud')}}}
  /* 高く上がったら、机ごと下へ送る */const m=y-1.75;if(m>sf)sf+=(m-sf)*Math.min(1,dt*5);const Y=y-sf;k.root.position.set(x,Math.max(0,Y),ZZ);k.root.rotation.y=clamp(vx*.28,-.7,.7);const a=vy>0?-2.3:-.9;k.pose({alx:a,arx:a,alz:.45,arz:.45});k.blob.visible=Y<.35;
  while(L[L.length-1].y-sf<5.3)tasu(L[L.length-1].y+rnd(.80,.98));
  narabe(dt,g)},
 end(){const k=NK.cats.boss;k.pose(null).face('happy');k.nuke=0}});
}
