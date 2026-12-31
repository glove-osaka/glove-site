/* ゲーム『せいざ つなぎ』：1から順番に星をさわって、星座を作る */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait,tween}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=1.6,CY=2.75;let P,md,no,G,jun;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
/* 形：点の並び（つなぐ順）。t=1 は最後に始めへもどる */
const KATA=[[[-.9,-.5],[0,.95],[.9,-.5]],[[-.95,-.6],[-.6,.65],[0,.05],[.6,.65],[.95,-.6]],[[-1.05,0],[-.2,.62],[.55,0],[1.1,.55],[1.1,-.55],[-.2,-.62]].map(p=>p),[[0,-.95],[-1.0,.10],[-.55,.80],[0,.35],[.55,.80],[1.0,.10]],[[-.85,-.75],[-.85,.35],[-.70,.95],[-.25,.50],[.25,.50],[.70,.95],[.85,.35],[.85,-.75]],[[0,1.0],[.28,.30],[1.0,.25],[.42,-.20],[.62,-.90],[0,-.48],[-.62,-.90],[-.42,-.20],[-1.0,.25],[-.28,.30]],[[-1.1,-.15],[-.75,-.65],[.65,-.65],[1.1,-.10],[.15,-.10],[.15,.95],[-.60,.05]]];
const suji=n=>{const[c,g]=NK.cv(64,64);g.font='700 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.strokeStyle='#1c1a50';g.strokeText(n,32,35);g.fillStyle='#fff';g.fillText(n,32,35);const s=new T.Sprite(new T.SpriteMaterial({map:NK.tex(c),transparent:true,depthTest:false}));s.scale.setScalar(.40);s.renderOrder=5;return s};
const CS=['#ffe27a','#ff9ab8','#8ad8ff','#a8f0a0','#ffc46a','#c8a8ff'];
const tsukuru=()=>{const k=KATA[no<KATA.length?no:Math.floor(Math.random()*KATA.length)],f=no>=KATA.length&&Math.random()<.5?-1:1,g=new T.Group(),col=CS[no%6];P={g,col,L:k.map(([x,y],i)=>{const o=NK.B.hoshi(.21,'#eeeeff',{e:.30});o.position.set(x*f*1.55,y*1.05,0);const s=suji(i+1);s.position.set(0,-.01,.12);o.add(s);g.add(o);o.scale.setScalar(.01);return o}),i:0,S:[]};g.position.set(0,CY,ZZ);keep(g);NK.B.G.add(g);md='deru';const run=NK.run();P.L.forEach((o,i)=>wait(i*.04).then(()=>tween(.25,q=>o.scale.setScalar(q+.01),'back')));wait(.30).then(()=>{if(run===NK.run())md='matsu'})};
const sen=(a,b)=>{const p=a.position,q=b.position,d=Math.hypot(q.x-p.x,q.y-p.y),m=NK.me(new T.CylinderGeometry(.028,.028,1,8),new T.MeshStandardMaterial({color:P.col,emissive:P.col,emissiveIntensity:.8}),null);m.userData.keep=1;m.castShadow=false;m.rotation.z=Math.atan2(q.y-p.y,q.x-p.x)-PI/2;P.g.add(m);P.S.push(m);tween(.16,v=>{m.scale.y=Math.max(.01,d*v);m.position.set(mix(p.x,q.x,v/2),mix(p.y,q.y,v/2),-.02)})};
const hikaru=o=>{o.children[0].material.color.set(P.col);o.children[0].material.emissive.set(P.col);o.children[0].material.emissiveIntensity=.8;o.children.forEach(q=>{if(q.isSprite&&q.material.depthTest===false)q.visible=false});if(o.w){o.w.material.color.set(P.col);o.w.material.opacity=.7}};
NK.gameS=()=>({P,md,ZZ,CY});
const sawaru=(i,g)=>{if(i===P.i){const o=P.L[i],w=o.getWorldPosition(new T.Vector3());hikaru(o);if(i)sen(P.L[i-1],o);NK.audio.sfx('ting',i);NK.H.burst(w.x,w.y,w.z+.2,7,[P.col,'#fff'],1);tween(.2,q=>o.scale.setScalar(1+.35*S(q*PI)));g.ten+=1;P.i++;if(P.i===P.L.length){md='dekita';sen(o,P.L[0]);const run=NK.run(),K=P,v=g.yoshi(3);g.pop(0,CY+1.0,ZZ,'+'+v,v>3?'big':'');NK.audio.sfx('chime');['kuro','hachi'].forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.35)});tween(.6,q=>K.g.scale.setScalar(1+.10*S(q*PI))).then(async()=>{if(run!==NK.run())return;await tween(.22,q=>K.g.scale.setScalar(Math.max(.01,1-q)));if(run!==NK.run())return;K.g.visible=false;NK.B.G.remove(K.g);no++;if(g.left>.5)tsukuru()})}}
 else if(i>P.i){const o=P.L[i],x=o.position.x;g.ren=0;NK.audio.sfx('slip');NK.cats.hachi.face('wide');tween(.3,(q,u)=>o.position.x=x+.06*S(u*PI*4)*(1-u),'lin')}};
NK.game=()=>NK.GM({sp:'uchuu',shot:{x:0,y:1.95,z:2.4,w:4.9,h:4.9,pitch:.14,yaw:0},time:45,music:'kisha',guide:'1から じゅんばんに\nほしを さわって、\nせいざを つくろう！',
 dan:[[0,'ほしの けんしゅうせい','ひとつずつ、ゆっくりね！'],[30,'ほしつなぎ がかり','きれいな せいざ！'],[70,'きらきら めいじん','よぞらが、にぎやかに なったね。'],[115,'ほしの しゃしょう','きしゃも、まよわない！'],[165,'でんせつの ほしよみ','うちゅうじゅうが、はくしゅ！']],
 init(g){no=0;NK.B.ref.v=.12;NK.B.ref.kesu=1;for(const n of['kuro','hachi','shiro'])NK.cats[n].iro(0);g.put('kuro',-1.55,3.1,.3,.05,.70);g.put('hachi',1.55,3.1,-.3,.05,.68);['kuro','hachi'].forEach(n=>NK.cats[n].face('happy'));tsukuru()},
 drag(x,y,m,g){if(m>1||md!=='matsu'||g.left<=0)return;let b=-1,bd=m?30:46;P.L.forEach((o,i)=>{if(i<P.i||(m&&i!==P.i))return;const s=NK.project(o.getWorldPosition(new T.Vector3())),d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;b=i}});if(b>=0)sawaru(b,g)},
 key(k,g){if(k!=='Enter'&&k!==' ')return false;if(md==='matsu')sawaru(P.i,g);return true},
 step(dt,g){if(md==='matsu'){const o=P.L[P.i];o.scale.setScalar(1.12+.12*S(NK.time*6))}},end(){}});
}
