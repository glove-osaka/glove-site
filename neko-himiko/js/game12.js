/* ゲーム『ほりづくり』：土をさわって、むらを守る堀をほる */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait,tween}=NK,S=Math.sin,PI=Math.PI,NX=5,XX=i=>(i-2)*.86,ZZ=3.55;let L,md,dan,mizu,run;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const YY=r=>.98-r*.62;
const tuti=(i,r)=>{const u=Math.random(),k=u<.62?0:u<.82?1:2,g=new T.Group(),m=NK.mt(['#a8783f','#8f8a84','#a8783f'][k],{roughness:1});const b=NK.me(new T.BoxGeometry(.80,.56,.50),m,g);for(let n=0;n<7;n++)NK.FD.tama(rnd(.03,.07),NK.mt(k===1?'#a8a49c':['#8a5f30','#c0945a'][n%2]),1,g).position.set(rnd(-.34,.34),rnd(-.22,.22),.25);if(k===2){const q=NK.me(NK.maga(),new T.MeshStandardMaterial({color:'#4aa886',emissive:'#2a8a66',emissiveIntensity:.35,roughness:.15}),g,0,.05,.24);q.scale.setScalar(1.35)}g.k=k;g.hp=k===1?3:1;g.i=i;g.r=r;g.position.set(XX(i),YY(r),ZZ);return keep(g)};
const tsukuru=()=>{run=NK.run();const r0=run;md='deru';L=[];for(let r=0;r<2;r++)for(let i=0;i<NX;i++){const o=tuti(i,r);NK.B.G.add(o);L.push(o);o.scale.setScalar(.01);wait(.025*(i+r*3)).then(()=>tween(.2,v=>o.scale.setScalar(v+.01),'back'))}wait(.35).then(()=>{if(r0===NK.run())md='horu'})};
NK.gameS=()=>({L,md});
const horu=(o,g)=>{o.hp--;const p=o.position,r0=run;if(o.hp>0){NK.audio.sfx('gon');NK.H.burst(p.x,p.y,p.z+.3,5,['#c8c4bc','#8f8a84'],1.4);tween(.16,(v,u)=>o.position.x=XX(o.i)+.05*S(u*PI*4)*(1-u),'lin');return}L.splice(L.indexOf(o),1);NK.audio.sfx(o.k===2?'find':'thud');NK.H.burst(p.x,p.y,p.z+.3,o.k===2?16:9,o.k===2?['#4aa886','#fff','#ffe27a']:['#a87c4c','#c8a06a','#7a5630'],2);const v=o.k===2?g.yoshi(5):o.k===1?2:1;if(o.k!==2)g.ten+=v;if(o.k===2)g.pop(p.x,p.y+.35,p.z+.3,'+'+v,'big');tween(.16,q=>o.scale.setScalar(Math.max(.01,1-q))).then(()=>NK.B.G.remove(o));
 if(!L.length){md='mizu';dan++;const w=g.yoshi(4);g.pop(0,1.6,ZZ,'+'+w,'big');NK.audio.sfx('splash');NK.audio.sfx('chime');['boss','chatora'].forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.35)});mizu.visible=true;tween(.45,q=>{mizu.scale.set(Math.max(.01,q),1,1);mizu.position.x=-2.2*(1-q)}).then(async()=>{if(r0!==NK.run())return;await wait(.28);if(r0!==NK.run())return;await tween(.18,q=>mizu.scale.y=Math.max(.01,1-q));if(r0!==NK.run())return;mizu.visible=false;mizu.scale.set(1,1,1);if(g.left>.4)tsukuru()})}};
NK.game=()=>NK.GM({sp:'hori',shot:{x:0,y:1.55,z:2.9,w:4.9,h:4.4,pitch:.20,yaw:0},time:45,music:'mura',guide:'つちを さわって、\nほりを ほろう！\nいしは、3かい さわってね。',
 dan:[[0,'ほりの みならい','つちを ほるのは、たいへんだね！'],[40,'むらの はたらきもの','いい ほりが できたよ！'],[80,'ほりづくり めいじん','これで、むらは あんしん！'],[125,'むらの まもりびと','てきも、びっくりだ！'],[175,'でんせつの とうりょう','1800年 のこる ほりだ！']],
 init(g){dan=0;const R=NK.B.ref;R.hori(0);R.saku(1);R.ya(1);mizu=keep(NK.me(new T.BoxGeometry(4.4,1.1,.4),new T.MeshStandardMaterial({color:'#5ab8d8',roughness:.2,transparent:true,opacity:.8}),new T.Group()));mizu.position.set(0,.66,ZZ);mizu.visible=false;NK.B.G.add(mizu);for(const x of[-1.55,1.0]){const d=keep(NK.me(new T.CylinderGeometry(.44,.66,.56,22),NK.mt('#b08850',{roughness:1}),new T.Group(),x,.28,2.55));NK.B.G.add(d)}g.put('boss',-1.55,2.55,.3,.55,.78);g.put('chatora',1.0,2.55,-.3,.55,.76);['boss','chatora'].forEach(n=>NK.cats[n].face('happy'));tsukuru()},
 drag(x,y,m,g){if(m!==0||md!=='horu'||g.left<=0)return;let b=null,bd=52;for(const o of L){const s=NK.project(o.position.clone().add(new T.Vector3(0,0,.25))),d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;b=o}}if(b)horu(b,g)},
 key(k,g){if(k!=='Enter'&&k!==' ')return false;if(md==='horu'&&L[0])horu(L[0],g);return true},
 step(){},end(){}});
}
NK.GS={1:NK.game};NK.GSS={1:NK.gameS};
/* ゲーム『くにつなぎ』：ひかる順に、指でなぞって国をつなぐ */

{
const T=THREE,{rnd,wait,tween}=NK,S=Math.sin,C=Math.cos;let L=[],Ls=[],i0=0,md='',run=0,dan=0,G=null;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const COL=['#e0564a','#e89a3a','#e8c83a','#6ab85a','#4aa8c8','#8a78d0','#d078b0'];
const fuda=(n,c)=>{const[k,g]=NK.cv(128,128);g.beginPath();g.arc(64,64,58,0,7);g.fillStyle='#fffaf0';g.fill();g.lineWidth=10;g.strokeStyle=c;g.stroke();g.fillStyle='#4a2a18';g.font='500 '+(n>9?62:74)+'px '+NK.font();g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,69);return NK.tex(k)};
const tsukuru=()=>{run=NK.run();const r0=run;md='deru';for(const o of[...L,...Ls])NK.B.G.remove(o);L=[];Ls=[];i0=0;const n=Math.min(9,5+dan),P=[];/* はなれた場所を選ぶ。1からの線が、短すぎないように */for(let q=0;P.length<n&&q<900;q++){const x=rnd(-2.05,2.05),z=rnd(2.25,4.35),d=q<700?.80:.66;if(P.every(p=>Math.hypot(p[0]-x,(p[1]-z)*1.1)>d))P.push([x,z])}
 P.forEach(([x,z],i)=>{const g=new T.Group(),c=COL[i%7],h=NK.B.ie(.21);h.position.y=.02;g.add(h);NK.me(new T.CylinderGeometry(.27,.30,.05,26),c,g,0,.02,0);const s=new T.Sprite(new T.SpriteMaterial({map:fuda(i+1,c),depthTest:false,transparent:true}));s.position.set(0,.62,.05);s.scale.setScalar(.42);s.renderOrder=8;g.add(s);const w=NK.glow('#ffd060',1.0,0);w.position.set(0,.3,.05);g.add(w);g.w=w;g.position.set(x,.02,z);keep(g);NK.B.G.add(g);L.push(g);g.scale.setScalar(.01);wait(i*.04).then(()=>tween(.22,v=>g.scale.setScalar(v+.01),'back'))});wait(.45).then(()=>{if(r0===NK.run())md='tsunagu'})};
const sen=(a,b)=>{const p=a.position,q=b.position,l=Math.hypot(q.x-p.x,q.z-p.z),m=NK.me(new T.CylinderGeometry(.045,.045,l,10),new T.MeshStandardMaterial({color:'#ffe08a',emissive:'#ffb830',emissiveIntensity:.8}),new T.Group());m.castShadow=false;const g=new T.Group();m.rotation.x=Math.PI/2;g.add(m);g.position.set((p.x+q.x)/2,.10,(p.z+q.z)/2);g.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);keep(g);NK.B.G.add(g);Ls.push(g)};
const nx=g=>{const o=L[i0],p=o.position;o.w.material.opacity=.95;if(i0)sen(L[i0-1],o);i0++;g.ten++;NK.audio.sfx('ting',i0);NK.H.burst(p.x,.4,p.z+.1,7,['#ffe27a','#fff'],1.4);if(i0<L.length)return;md='yoshi';dan++;const r0=run,v=g.yoshi(4+L.length);g.pop(0,1.9,3.2,'+'+v,'big');NK.audio.sfx('chime');['shiro','hachi'].forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.28)});wait(.75).then(()=>{if(r0===NK.run()&&g.left>.4)tsukuru()})};
NK.gameS=()=>({L,md,i0});
const ate=(x,y,g)=>{if(md!=='tsunagu'||g.left<=0||!L[i0])return;const o=L[i0],s=NK.project(o.position.clone().add(new T.Vector3(0,.25,.05)));if(Math.hypot(s.x-x,s.y-y)<Math.max(34,Math.min(48,innerWidth*.10)))nx(g)};
NK.game=()=>NK.GM({sp:'kuni',shot:{x:0,y:innerWidth<innerHeight?1.9:1.05,z:2.6,w:5.4,h:4.4,pitch:.62,yaw:0},time:45,music:'matsuri',guide:'1から じゅんばんに\nゆびで なぞって、\nくにを つなごう！',
 dan:[[0,'つなぎの みならい','つぎは、もっと つながるよ！'],[40,'むらの なかだち','なかまが ふえて きた！'],[90,'くにつなぎ めいじん','あらそいが、きえて いくよ！'],[150,'じょおうの みぎうで','30の くにが まとまった！'],[210,'でんせつの むすびて','みんなが てを つないだ！']],
 init(g){dan=0;const R=NK.B.ref;R.atsu.forEach(o=>o.visible=false);R.michi.forEach(o=>o.visible=false);NK.HM.kan(true);g.put('shiro',-.55,1.30,.1,0,.74);g.put('hachi',.60,1.30,-.1,0,.66);['shiro','hachi'].forEach(n=>NK.cats[n].face('happy'));tsukuru()},
 drag(x,y,m,g){if(m<2)ate(x,y,g)},
 key(k,g){if(k!=='Enter'&&k!==' ')return false;if(md==='tsunagu'&&L[i0])nx(g);return true},
 step(){},end(){for(const o of[...L,...Ls])NK.B.G.remove(o);L=[];Ls=[]}});
}
NK.GS[2]=NK.game;NK.GSS[2]=NK.gameS;
