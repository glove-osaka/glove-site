/* ゲーム『はぐるま つなぎ』：すきまに ぴったりの歯車を、三つの中からえらぶ */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait,tween}=NK,F=NK.FD,S=Math.sin,Co=Math.cos,PI=Math.PI,YY=2.35,ZZ=2.5,ZT=3.75,YT=.58;let P=null,md,no,mv,G;
const maru=(r,c,o)=>{const w=new T.Mesh(new T.RingGeometry(r*.93,r,44),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:2}));return w};
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
/* もんだいを作る：となりどうしが、ちょうど かみ合う大きさ */
const tsukuru=()=>{const sa=no<4?.13:no<9?.10:.075,m=rnd(.30,.44),K=[m-sa,m,m+sa],a=Math.floor(Math.random()*3),r=K[a],r0=rnd(.40,.50),r2=rnd(.36,.48),hs=.94;const g=new T.Group();const n=v=>Math.max(7,Math.round(v*26));const x0=-(r0+r)*hs,x2=(r2+r)*hs,y0=.10*S(no*2.1),y2=-.10*S(no*1.7);const g0=B.hagu(r0,n(r0),1),g2=B.hagu(r2,n(r2),2);g0.position.set(x0,y0,0);g2.position.set(x2,y2,0);const an=maru(r,'#ffe27a',.9);const j=NK.me(new T.CylinderGeometry(.045,.045,.22,12),'#c8803a',null,0,0,0,PI/2);g.add(g0,g2,an,j);g.position.set(0,YY,ZZ);keep(g);NK.B.G.add(g);const ju=[0,1,2].sort(()=>Math.random()-.5),T3=ju.map((q,i)=>{const h=keep(B.hagu(K[q],n(K[q]),0));h.position.set((i-1)*1.08,YT,ZT);h.ok=q===a;h.scale.setScalar(.01);NK.B.G.add(h);return h});P={g,g0,g2,an,T3,r,r0,r2};md='deru';g.scale.setScalar(.01);const run=NK.run();tween(.35,q=>{g.scale.setScalar(q*.99+.01);T3.forEach(h=>h.scale.setScalar(q*.99+.01))},'back').then(()=>{if(run===NK.run())md='matsu'})};
const B=NK.B;
NK.gameS=()=>({P,md});
const erabu=(h,g)=>{const run=NK.run(),ki=()=>run===NK.run();if(h.ok){md='hamaru';NK.audio.sfx('whoosh');const p=h.position.clone();tween(.30,(q,u)=>h.position.set(mix(p.x,0,u),mix(p.y,YY,u)+.25*S(u*PI),mix(p.z,ZZ+.02,u)),'lin').then(async()=>{if(!ki())return;P.an.visible=false;md='mawaru';NK.audio.sfx('gear');const w=g.yoshi(3);g.pop(0,YY+.75,ZZ,'+'+w,w>3?'big':'');NK.H.burst(0,YY,ZZ+.3,16,['#ffe27a','#fff']);['chatora','boss'].forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.35)});P.h=h;await wait(.75);if(!ki())return;md='kie';const o=P;await tween(.22,q=>{const k=Math.max(.01,1-q);o.g.scale.setScalar(k);o.T3.forEach(t=>t.scale.setScalar(k))});if(!ki())return;o.g.visible=false;o.T3.forEach(t=>t.visible=false);NK.B.G.remove(o.g,...o.T3);no++;if(g.left>.6)tsukuru()})}
 else{md='chigau';g.ren=0;NK.audio.sfx('slip');const x=h.position.x;NK.cats.chatora.face('wide');g.pop(x,YT+.7,ZT,NK.t('あれれ？'),'bad');tween(.5,(q,u)=>{h.position.x=x+.07*S(u*PI*4)*(1-u)},'lin').then(()=>{if(!ki())return;tween(.2,q=>h.scale.setScalar(Math.max(.01,1-q)));h.nai=1;md='matsu'})}};
NK.game=()=>NK.GM({sp:'naka',shot:{x:0,y:1.75,z:2.6,w:4.9,h:4.7,pitch:.16,yaw:0},time:45,music:'tokei',guide:'まるい すきまに ぴったりの\nはぐるまは、どれかな？\nさわって、はめてね。',
 dan:[[0,'とけいやさん みならい','すこしずつ、うまく なるよ！'],[12,'ねじまき たんとう','カチ、コチ、いい おと！'],[27,'はぐるま めいじん','くろキジも、にっこり。'],[45,'じかんの まもりびと','まちの とけいは、まかせた！'],[66,'でんせつの とけいし','ひゃくねん、くるわない！']],
 init(g){no=0;md='';NK.B.ref.v=.6;g.put('chatora',-2.0,1.75,.4,0,.78);g.put('boss',2.0,1.75,-.4,0,.80);const w=new T.Group();NK.me(NK.box(3.0,1.25,.06),NK.mt('#24504e'),w);for(const e of[-1,1]){NK.me(NK.box(3.12,.08,.10),NK.mt('#c8843a'),w,0,e*.64,.01);NK.me(NK.box(.08,1.36,.10),NK.mt('#c8843a'),w,e*1.54,0,.01)}w.position.set(0,YY,2.32);NK.B.G.add(keep(w));['chatora','boss'].forEach(n=>NK.cats[n].face('happy'));tsukuru()},
 drag(x,y,m,g){if(m!==0||md!=='matsu'||g.left<=0)return;let b=null,bd=74;for(const h of P.T3){if(h.nai)continue;const s=NK.project(h.position),d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;b=h}}if(b)erabu(b,g)},
 key(k,g){const i=['1','2','3'].indexOf(k);if(i<0||md!=='matsu')return false;if(!P.T3[i].nai)erabu(P.T3[i],g);return true},
 step(dt,g){if(!P)return;P.g0.rotation.z+=dt*.9/P.r0*.45;if(md==='mawaru'){P.h.rotation.z-=dt*2.2/P.r*.45;P.g2.rotation.z+=dt*2.2/P.r2*.45}P.an.material.opacity=.75+.25*S(NK.time*5);P.T3.forEach((h,i)=>{if(md==='matsu'&&!h.nai)h.position.y=YT+.03*S(NK.time*2.4+i*2)})},
 end(){['chatora','boss'].forEach(n=>NK.cats[n].face('happy'))}});
}
