/* ゲーム『いちばの とりかえっこ』：お客さんのほしい物を、下の四つから選んでわたす */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait}=NK,F=NK.FD,mt=NK.mt,me=NK.me,S=Math.sin,PI=Math.PI,ZZ=3.95,PSX=[-1.95,-.65,.65,1.95];let D,W,md,tm,kyaku,hoshi,kos,narabi,N0;
const KY=['chatora','hachi','shiro','mike','koge','kuro','saba','siam'];
const mk=[()=>NK.mono10.natsume(),()=>NK.mono10.mizu(),()=>{const g=new T.Group();F.tama(.21,'#e8b46a',.45,g);for(let i=0;i<5;i++)F.tama(.03,'#a8683a',.5,g).position.set(S(i*2.4)*.10,.085,Math.cos(i*2.4)*.10);g.rotation.x=.6;return g},()=>{const g=new T.Group(),k=mt('#f0c95a',{metalness:.7,roughness:.3});F.tama(.17,k,.55,g);me(new T.ConeGeometry(.05,.22,10),k,g,.22,.02,0,0,0,-PI/2+.4);me(new T.TorusGeometry(.075,.018,8,18),k,g,-.20,.03,0);me(new T.CylinderGeometry(.06,.09,.05,16),k,g,0,-.12,0);F.tama(.045,k,1.2,g).position.y=.12;return g}];
const narabe=()=>{narabi=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(rnd(i+1));[narabi[i],narabi[j]]=[narabi[j],narabi[i]]}};
const kuru=g=>{let q;do q=KY[Math.floor(rnd(KY.length))];while(q===kyaku);if(kyaku)NK.cats[kyaku].on=false;kyaku=q;const k=g.put(q,0,2.1,0,0,.92);k.face('normal');k.look=null;k.kx=2.6*(Math.random()<.5?-1:1);k.root.position.x=k.kx;hoshi=Math.floor(rnd(4));md='kuru';tm=.5;W.forEach((o,i)=>o.visible=false);if(kos>=6)narabe()};
const watasu=(i,g)=>{if(md!=='matsu')return;const a=narabi[i],A=NK.audio,k=NK.cats[kyaku];if(a===hoshi){const v=g.yoshi(tm>1.6?3:tm>.7?2:1);g.pop(0,2.9,3,'+'+v,v>2?'big':'');A.sfx('seal');k.face('happy');k.hopUp(.45,.3);NK.H.burst(0,1.3,2.9,10,['#ffe27a','#fff']);md='iku';tm=.5;kos++}else{g.ren=0;g.ten=Math.max(0,g.ten-1);A.sfx('gon');NK.cam.shake=.25;k.face('flat');g.pop(PSX[i],1.0,ZZ,NK.t('それじゃ ないよ！'),'bad');tm=Math.max(.4,tm-.6)}};
NK.gameS=()=>({md,i:narabi&&narabi.indexOf(hoshi),PSX,ZZ});
NK.game=()=>NK.GM({sp:'ichiba',shot:{x:0,y:1.75,z:2.6,w:5.4,h:5.0,pitch:.20,yaw:0},time:46,music:'sabaku',guide:'おきゃくさんの ほしい ものを、\nしたの よっつから さわってね！\nはやいほど、てんが ふえるよ。',
 dan:[[0,'おみせ みならい','いらっしゃい、いらっしゃい！'],[22,'いちばの にんきもの','おきゃくさんが、ならんで いるよ。'],[50,'とりかえっこ めいじん','わらから、らくだに なりそう！'],[82,'さばくの だいしょうにん','みやこじゅうの うわさです。'],[115,'でんせつの わらしべねこ','つぎの おうさまは、きみだ！']],
 init(g){NK.cats.boss.osama('tabi');D=mk.map(f=>{const o=f();o.scale.setScalar(1.35);NK.B.G.add(o);return o});W=mk.map(f=>{const o=f();o.scale.setScalar(1.5);o.visible=false;NK.B.G.add(o);return o});const ban=new T.Group();me(NK.box(5.3,.42,.75),'#a8683a',ban,0,.21,0);me(NK.box(5.4,.06,.85),'#c8372f',ban,0,.44,0);ban.position.set(0,0,ZZ);NK.B.G.add(ban);[...D,...W,ban].forEach(o=>o.traverse(q=>q.userData.keep=1));kyaku=null;kos=0;narabe();N0=g;kuru(g)},
 drag(x,y,m,g){if(m!==0||g.left<=0)return;let b=-1,d=64;PSX.forEach((a,i)=>{const p=NK.project(new T.Vector3(a,.75,ZZ)),e=Math.hypot(p.x-x,p.y-y);if(e<d){d=e;b=i}});if(b>=0)watasu(b,g)},
 key(k,g){const i='1234'.indexOf(k);if(i<0)return false;watasu(i,g);return true},
 step(dt,g){const tt=1-g.left/g.time,k=NK.cats[kyaku];tm-=dt;if(md==='kuru'){k.root.position.x=k.kx*NK.smooth(0,1,tm/.5);if(tm<=0){md='matsu';tm=mix(3.6,2.0,tt);k.root.position.x=0;NK.audio.sfx('pop')}}else if(md==='matsu'){if(tm<=0){g.ren=0;k.face('sad');NK.audio.sfx('tick',0);md='iku';tm=.5}}else if(md==='iku'){k.root.position.x=-k.kx*NK.smooth(0,1,1-tm/.5)*1.1;if(tm<=0&&g.left>.6)kuru(g)}
  W.forEach((o,i)=>{o.visible=md==='matsu'&&i===hoshi;o.position.set(0,2.75+.06*S(NK.time*4),2.5);o.rotation.y=S(NK.time*2)*.4});D.forEach((o,i)=>{const j=narabi.indexOf(i);o.position.x+=(PSX[j]-o.position.x)*Math.min(1,dt*10);o.position.y=.75+.03*S(NK.time*3+i);o.position.z=ZZ;o.rotation.y+=dt*.6})},
 end(){W.forEach(o=>o.visible=false);const k=NK.cats[kyaku];const x=k.root.position.x;NK.tween(.5,v=>k.root.position.x=mix(x,0,v)).then(()=>k.hopUp(.4,.4));k.face('happy')}});
}
