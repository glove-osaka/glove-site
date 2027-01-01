/* 生まれた年の、猫の町　物語 */
'use strict';
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,V=(x,y,z)=>new T.Vector3(x,y,z),N=NK.NEN,Mo=NK.MONO;
const X=NK.story={scene:'',y:1958,b:'m'};let F,U,A;const sfx=(...a)=>A.sfx(...a),$=i=>document.getElementById(i),yoko=()=>innerWidth>=innerHeight;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},P=(p,...L)=>{L.forEach(e=>e&&p.append(e));return p};
/* 6匹：毛色と、町での役 */
const NEKO={kijitora:['キジトラ',.95],chatora:['茶トラ',.85],mike:['三毛',1.1],hachi:['ハチワレ',1.25],kuro:['黒猫',.72],shiro:['白猫',1.2]};
/* 場所での しぐさ */const shi=[];
const naku=(c,v=.4)=>{sfx('meow',NEKO[c.key][1],v);c.P.mouth=.5;wait(.4).then(()=>c.P.mouth=0)};
const fade=async(on,d=.6,c='#05060c')=>{const f=$('fade');f.style.background=c;f.style.transitionDuration=d+'s';f.className=on?'on':'';await wait(d)};
const kage=()=>{for(const k in NK.cats){const c=NK.cats[k];c.act='';c.look=null;c.moving=0;c.moveId=(c.moveId||0)+1;c.pose(null).face('normal');c.root.visible=false;c.kick=0;c.root.rotation.set(0,0,0)}};
const put=(k,x,y,s,z=.1,yaw=0)=>{const c=NK.yobu(k);c.key=k;c.root.visible=true;c.root.scale.setScalar(s);c.at(x,z,yaw,y);c.gy=y;c.hx=x;c.hy=y;c.hs=s;return c};
const hika=[];const reset=()=>{NK.newRun();while(hika.length)NK.scene.remove(hika.pop());document.body.className='';shi.length=0;U.clearPicks();U.hint(null);U.hush();U.caption('');U.act=U.miss=U.pan=U.drag=U.slide=U.tapAny=U.hold=null;['title','era','fuda','machi','nen','akari','gm','modoru','oo','nara','owari','omoi','tobasu','menu','futari','nira','kura'].forEach(i=>$(i).hidden=true);kage();katazuke();F.reset();$('nen').className=''};
const mateya=(d=4)=>new Promise(r=>{let z=0;const go=()=>{if(!z){z=1;U.tapAny=U.act=null;r()}};wait(.6).then(()=>{if(!z)U.tapAny=U.act=go});wait(d).then(go)});
const fu=c=>yoko()?{}:{wy:Math.max(yuka()+1.62,c.hy+1.66*c.hs)};/* ふきだしは、いちばん背の高い猫より上に出す */
const hana=async(c,t,d,sub)=>{U.say(c,t,X.scene==='tsuku'?fu(c):{});naku(c);await mateya(d||Math.max(2.6,t.length*.12+1.4));U.hush()};
/* 絵を画面いっぱいに見せる。横長の時は、右の札を よけて左へ寄せる */
const cam=(d=0)=>{const w=innerWidth/innerHeight;return shot(yoko()?X.scene==='tsukuima'?{x:0,y:3,z:0,w:1,h:5.05,yaw:0,pitch:0}:{x:X.scene==='machi'||X.scene==='eki'?1.35*Math.min(1.5,w/1.5):0,y:2.35,z:0,w:1,h:3.6,yaw:0,pitch:0}:{x:0,y:3,z:0,w:1,h:20,yaw:0,pitch:0},d)};
X.naosu=()=>cam(0);X.cam=cam;X.put=(...a)=>put(...a);X.shi=(n,c,t=0)=>shi.push({n,c,t});X.kesuTo=g=>hika.push(g);X.maku=async on=>{if(on)return fade(false,.8);await fade(true,.45);reset()};
/* 足もとの高さ（絵の上からの割合） */const yuka=()=>F.y(X.b==='m'&&X.scene!=='machi'?(yoko()?.76:.76):yoko()?.70:.597);

/* ━━ 1 停留所 ━━ */
let me=null;
X.start=async()=>{reset();X.scene='eki0';await F.miseru('eki',0);F.light('eki');cam();me=put('kijitora',.55,F.y(.68),1.0,.1,-.15);me.look=V(0,2.6,9);fade(false,1.4);sfx('wind',2.4);await wait(1.2);$('title').hidden=false;sfx('chime');await mateya(3.6);$('title').hidden=true;
 await hana(me,'いらっしゃい。\n猫の電車の 停留所だニャ');await hana(me,'生まれた年の町まで、\n連れていくニャ');if(NK.card.made)await hana(me,(NK.san(NK.card.data.s)||'だれか')+'から、\nお手紙を あずかっているニャ');X.eki()};
X.eki=async()=>{const hj=X.scene!=='eki0';if(hj){reset();await F.miseru('eki',0);F.light('eki');fade(false,.4)}X.scene='eki';cam();me=put('kijitora',yoko()?(innerHeight<460?-.75:-.05):-1.22,F.y(yoko()?.70:.578),yoko()?.95:.74,.1,yoko()?-.1:.2);me.look=V(0,2.4,9);U.say(me,'何年まで？');naku(me);$('era').hidden=false;kawaru(X.y)};
const kawaru=(y,o)=>{y=clamp(Math.round(y),1926,2026);const k=y!==X.y;X.y=y;$('yg').textContent=NK.gen(y);$('ys').textContent=y+'年'+({1926:'（大正15年）',1989:'（昭和64年）',2019:'（平成31年）'}[y]||'');$('yr').value=y;for(const b of $('yd').children)b.setAttribute('aria-pressed',+b.dataset.y===Math.floor(y/10)*10);if(k&&o)sfx('tick',y%5)};

/* ━━ 2 電車で、その年へ ━━ */
X.iku=async()=>{const y=X.y;$('era').hidden=true;U.hush();X.scene='tabi0';sfx('paper');const f=$('fuda');f.replaceChildren(E('p','','いま　から'),E('b','',NK.gen(y)),E('p','',y+'年の、猫の町まで'));f.hidden=false;const saki=NK.eOf(y,X.b);F.e(saki);if(y<2005)F.e(NK.eOf(2026,X.b)).catch(()=>{});await wait(.8);sfx('snap');await mateya(2.4);f.hidden=true;await hana(me,'では、出発！',1.6);sfx('bell');sfx('chug');await fade(true,.6);
 reset();X.scene='tabi';cam();const nn=$('nen');nn.className='naka';nn.hidden=false;const kazu=v=>{nn.children[0].textContent=v;nn.children[1].textContent=NK.gen(v)};kazu(2026);
 /* 電車の窓から、時代をさかのぼる。その時代の出来事の場所を、つぎつぎに通る */
 const e0=y<2005?NK.eOf(2026,X.b):saki,L=[];L.forEach(v=>F.e(NK.dE(v)).catch(()=>{}));await F.miseru(e0,0);F.light(e0);NK.updateCam(0);F.kei.mado(true);sharyo();fade(false,.5);$('tobasu').textContent='早く着く ▶▶';$('tobasu').hidden=false;let isogu=0;$('tobasu').onclick=()=>{isogu=1;$('tobasu').hidden=true;sfx('whistle')};let ima=2026;const D=L.length?clamp(15/L.length,1.7,2.6):2,ka=async(to,d)=>{const a=ima;ima=to;let z=a;await tween(d,q=>{const v=Math.round(mix(a,to,q));if(v!==z){z=v;kazu(v);sfx('tick',v%7)}},'io')},nagare=d=>tween(d,q=>F.u.uPx.value=mix(.055,-.055,q),'lin');await wait(.7);
 for(const v of L){if(isogu)break;const e=NK.dE(v);if(await Promise.race([F.e(e).then(()=>0,()=>1),wait(2.5).then(()=>1)]))continue;U.caption('');F.kei.kesu();sfx('chug');NK.cam.shake=.2;const m=F.miseru(e,D*.36);F.light(v[4]);nagare(D);await Promise.all([m,ka(v[0],D*.36)]);F.kei.dasu(e,0);U.caption(v[1]);sfx('glow',L.indexOf(v));for(let q=0;q<D*.62&&!isogu;q+=.1)await wait(.1)}
 $('tobasu').hidden=true;U.caption('');F.kei.kesu();F.yuki.visible=F.hana.visible=false;sfx('chug');F.light(saki);const mm=wait(1.3).then(()=>F.miseru(saki,1.3));nagare(2.8);await Promise.all([mm,ka(y,2.6)]);await wait(.3);sfx('bigbell');await wait(.9);X.tsuku()};

/* 窓の前に、6匹が外を向いて すわる */
const sharyo=()=>{const w=NK.unproject(innerWidth,0,.3).x-NK.unproject(0,0,.3).x,h=NK.unproject(0,0,.3).y-NK.unproject(0,innerHeight,.3).y,J=['hachi','chatora','kuro','mike','shiro','kijitora'],s=Math.min(w/6.7/.66,h*.27/1.45,.86),x0=NK.cam.x;L6=J.map((k,i)=>{const c=put(k,x0+(i-2.5)*Math.min(w/6.6,s*.80),NK.madoY-s*(.92+(i%2)*.16),s,.3+(i%2)*.12,PI+(i-2.5)*-.10);F.shOn=false;c.look=null;c.sj=i;shi.push({n:'mado',c,t:rnd(3)});return c})};
/* ━━ はやった物を、猫に持たせる ━━ */
const mochi=[];/* 今出ている物 */
const suteru=g=>{g.parent&&g.parent.remove(g);g.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material.map){o.material.map.dispose();o.material.dispose()}}})};
const katazuke=()=>{while(mochi.length){const m=mochi.pop();m.L.forEach(suteru);m.c.asobi=null}};
const motasu=(c,k)=>{const d=Mo[k];if(!d)return null;const m={c,k,d,L:[],t:0},s=c.hs;let g=d.f();const add=(p,o,x,y,z,q=1)=>{o.position.set(x,y,z);o.scale.setScalar(q);o.s0=q;o.y0=y;o.x0=x;p.add(o);m.L.push(o);return o};c.pose(null).face('normal');const hira={alx:-1.25,arx:-1.25,alz:-.20,arz:-.20};
 switch(d.p){
 case'te':add(c.sqG,g,0,.70,.60);c.pose(hira);break;
 case'atama':add(c.head,g,0,d.y??.3,0);break;case'kao':add(c.head,g,0,0,0);break;case'kao2':add(c.sqG,g,0,.76,.50);c.pose(hira);break;
 case'kubi':add(c.sqG,g,0,.98,.05);break;case'koshi':add(c.sqG,g,0,.62,0);break;
 case'ashi':case'skate':g.forEach((q,i)=>add(c.feet[i],q,0,0,0));if(d.skirt){const k2=new T.Mesh(new T.CylinderGeometry(.33,.47,.24,32,1,true),new T.MeshStandardMaterial({color:'#e8502f',side:2,roughness:.8}));add(c.sqG,k2,0,.46,0)}break;
 case'yoyo':m.ito=new T.Mesh(new T.CylinderGeometry(.006,.006,1,5),new T.MeshBasicMaterial({color:'#fff'}));add(c.sqG,g,.36,.4,.42);add(c.sqG,m.ito,.36,.6,.42);c.pose({arx:-1.35,arz:.1});break;
 case'hop':add(c.root,g,0,0,.30,1);c.pose({alx:-1.15,arx:-1.15,alz:.05,arz:.05});break;
 case'golf':add(c.sqG,g,.02,.86,.56,1);add(c.root,d.soba(),.34,0,.60);c.pose({alx:-1.0,arx:-1.0,alz:-.3,arz:-.3,hp:.25});break;
 case'mic':if(k==='mic'){add(c.sqG,g,.10,.80,.60);g.rotation.set(-.5,0,.25);c.pose({arx:-1.45,arz:-.28,alx:-.5,alz:.5})}else{add(c.sqG,g,.60,1.02,.30,1.05);c.pose({arx:-1.75,arz:.62})}break;
 case'bat':add(c.sqG,g,.36,.74,.42,1.15);g.rotation.z=-.55;add(c.root,d.soba(),.85,0,.2);c.pose({alx:-1.2,arx:-1.3,alz:-.35,arz:-.1});break;
 case'gita':add(c.sqG,g,.02,.62,.40);g.rotation.z=-1.05;c.pose({alx:-1.0,alz:.55,arx:-1.0,arz:-.2});break;
 case'ude':add(c.arms[1],g,.10,-.30,.13,.82);c.pose({arx:-.95,arz:.55});break;
 case'mimi':add(c.sqG,g,.50,1.18,.34);g.rotation.z=.12;c.pose({arx:-2.3,arz:.35,hr:.14});break;
 case'ball':add(c.root,g,.48,.2,.34);break;case'curling':add(c.root,g,.62,0,.3);c.pose({arx:-.7,arz:.5});break;
 case'ski':add(c.root,g,0,.03,.05);c.pose({alx:-.6,arx:-.6,hp:.05});break;case'shiku':add(c.root,g,0,.07,0);c.act='sit';c.face('happy');break;
 case'fusen':add(c.arms[1],g,0,-.5,.05);g.rotation.x=2.4;c.pose({arx:-2.4,arz:.35});break;
 case'sora':{const q=yoko()?.85:1,h=new T.Group();NK.scene.add(h);m.sora=1;add(h,g,yoko()?.95:.9,yuka()+(yoko()?2.05:2.55),-.6,q);c.look=V(g.position.x,g.position.y,1);m.L.push(h);break}
 case'oku':{const q=c.hs*.92;add(NK.scene,g,c.hx+(d.w||1.02)*c.hs,c.hy-.02,.05,q);g.rotation.y=-.28;c.root.rotation.y=.18;m.sh=1;break}}
 if(d.soba&&d.p==='te'){add(NK.scene,d.soba(),c.hx+.95*c.hs,c.hy,0,c.hs)}
 if(d.p==='kubi'||d.pose==='banzai')c.pose(d.pose==='naderu'?{arx:-2.5,arz:-.1}:{alx:-2.7,arx:-2.7,alz:.35,arz:.35}),c.face('happy');if(d.p==='te'&&d.pose)c.pose({alx:-2.1,arx:-2.1,alz:-.25,arz:-.25}),g.position.y=1.0;if(d.p==='te'&&d.pose)g.position.set(0,1.72,.32);
 c.asobi=m;mochi.push(m);return m};
/* 毎コマの動き */
X.ugoku=dt=>{for(const q of shi){q.t+=dt;if(q.t>0)NK.SHIGUSA[q.n](q.c,q.t)}for(const m of mochi){m.t+=dt;const{c,d,t}=m,g=m.L[0];if(!c.root.visible)continue;d.u&&d.u(g,t);const sq=c.sqG,ju=(h,sp=3.2)=>{const q=Math.abs(S(t*sp));c.tiltG.position.y=q*h;c.kick=q*.4};
 if(d.p==='te'&&!d.u){g.rotation.y=S(t*1.6)*.32;g.rotation.z=d.yure?S(t*3)*.10:0}
 if(d.taberu){c.P.mouth=t%2.4<.9?.3+.3*Math.abs(S(t*9)):0;g.position.y=.70+(t%2.4<.9?.07:0)}
 if(d.renda){c.P.alx=-1.25+S(t*17)*.05;c.P.arx=-1.25+S(t*15+1)*.05;c.P.hp=.18}
 if(d.odoru){c.P.lz=S(t*4)*.09;c.P.hr=S(t*4+.4)*.14;ju(d.odoru===2?.07:.04,4);if(d.odoru===2){c.P.alx=-1.4+S(t*4)*.9;c.P.arx=-1.4-S(t*4)*.9;c.P.alz=c.P.arz=.35}}
 if(d.tobu){g.position.y=.70+Math.abs(S(t*2.4))*.16;g.rotation.z=S(t*2.4)*.3;c.P.alx=c.P.arx=-1.25-Math.abs(S(t*2.4))*.3}
 if(d.hashiru){g.position.x=S(t*2.2)*.09;g.rotation.y+=Co(t*2.2)*.04}
 if(d.yuge&&(m.yu=(m.yu||0)+dt)>.35){m.yu=0;const p=g.getWorldPosition(V(0,0,0));F.puff(p.x,p.y+.12,p.z+.1,{size:.20,life:1.0,vy:.35,col:'#ffffff'})}
 if(d.kira&&(m.ki=(m.ki||0)+dt)>.7){m.ki=0;const p=g.getWorldPosition(V(0,0,0));F.spark(p.x,p.y,p.z+.15,4,{sp:.7,g:.4,life:1,up:.2})}
 if(d.p==='koshi'){const a=t*7.5;g.position.set(S(a)*.21,.60+S(t*2)*.04,Co(a)*.21);g.rotation.set(Co(a)*.13,a,S(a)*-.13);c.P.lz=S(a)*.09;c.P.lx=Co(a)*.06;c.P.alx=c.P.arx=-1.5;c.P.alz=c.P.arz=1.05;c.P.smile=1}
 if(d.p==='yoyo'){const q=.5-.5*Co(t*4.4),y=.62-q*.50;g.position.y=y;g.rotation.z=t*16;m.ito.scale.y=Math.max(.02,.80-y);m.ito.position.y=(.80+y)/2;c.P.arx=-1.35+Co(t*4.4)*.16;c.look=null;c.P.hp=.12+q*.16}
 if(d.p==='hop'){const q=Math.abs(S(t*4.2)),h=q*.34;c.root.position.y=c.hy+h;c.P.hop=.16;g.children[0].position.y=.62;c.P.lx=S(t*2.1)*.04;c.P.smile=q>.6?1:0;c.P.sq=1-.10*Math.max(0,1-q*4)}
 if(d.p==='golf'){const k=t%3.2,a=k<1.4?-.5*S(k/1.4*PI/2):k<1.6?mix(-.5,.45,(k-1.4)/.2):mix(.45,0,Math.min(1,(k-1.6)*1.5));g.rotation.z=a;const b=m.L[1];b.position.x=.20+(k>1.52?Math.min(.75,(k-1.52)*1.5):0);b.position.y=0}
 if(d.p==='mic'){g.rotation.z=(m.k==='mic'?.25:-.12)+S(t*3)*.10;c.P.lz=S(t*3.2)*.06;if(m.k==='mic'){c.P.mouth=.2+.35*Math.abs(S(t*5));c.P.hp=-.08}}
 if(d.p==='bat'){const k=t%3,a=k<1.6?0:k<1.8?(k-1.6)/.2:Math.max(0,1-(k-1.8));c.P.arx=-1.3-a*.5;g.rotation.z=-.55-a*1.5;m.L[1].position.x=.85+(k>1.75?(k-1.75)*1.2:0)*.6;m.L[1].visible=k<2.6}
 if(d.p==='gita'){c.P.arx=-1.0+S(t*13)*.16;c.P.hr=S(t*6.5)*.12;c.P.lz=S(t*3.2)*.07;c.P.smile=1}
 if(d.p==='ball'){const q=Math.abs(S(t*3.1));g.position.y=.2+q*.62;g.rotation.x=t*4;c.feet[1].rotation.x=-.5*Math.max(0,1-q*3);c.P.hp=-.1}
 if(d.p==='curling'){g.position.x=.62+S(t*1.3)*.07}
 if(d.p==='skate'){const k=S(Math.min(1,(t%5)/1.2)*PI/2)*(t%5>3.8?Math.max(0,1-(t%5-3.8)):1);c.P.lx=-.62*k;c.P.hp=-.35*k;c.P.alx=c.P.arx=-1.2-1.5*k;c.P.alz=c.P.arz=.8;c.P.smile=1}
 if(d.p==='ski'){c.P.lx=.16;c.P.lz=S(t*2)*.14;g.rotation.y=S(t*2)*.12;c.P.hop=.05}
 if(d.kutsu&&d.p==='ashi'){ju(.05,3);c.P.smile=1}
 if(d.hikari&&t%3<dt){sfx('snap');const p=c.headPos(-.2);F.spark(p.x,p.y,p.z+.6,14,{sp:1.2,g:0,up:0,life:.4,col:'#ffffff'})}
 if(d.yuki)F.yuki.visible=true;
 c.tiltG.position.z=0}};

/* ━━ 3 着いた町 ━━ */
let L6=[],hi=[],tab='mono',han=0;
const TB=[['mono','はやり','mike'],['kotoba','ことば','hachi'],['uta','うた','kijitora'],['saku','作品',''],['hito','ひと','shiro'],['nedan','ねだん','chatora'],['deki','出来事','kuro']];
const narabi=()=>{const y=yuka(),k=yoko()?.88:1,h=yoko()?.62:.70,oku=N[X.y].mono&&Mo[N[X.y].mono.k].p==='oku';/* 前に3匹、遠くに3匹。顔が 重ならないように、すき間へ置く */
 const L=oku?{mike:[-.34,-.04,.80,.35],hachi:[-1.42,.02,.64,.1],chatora:[1.46,.02,.64,.1],kuro:[-.90,h,.31,-.7],shiro:[1.00,h,.31,-.7],kijitora:[-1.93,h,.31,-.7]}:{mike:[0,-.05,.86,.35],hachi:[-1.27,.02,.66,.1],chatora:[1.27,.02,.66,.1],kuro:[-.70,h,.33,-.7],shiro:[.70,h,.33,-.7],kijitora:[-1.88,h,.31,-.7]};for(const q in L){const v=L[q];v[0]*=k;v[1]+=y;v[2]*=k}if(!yoko()){NK.updateCam(0);const m=NK.unproject(0,0,-.7).x+.24;L.kijitora[0]=Math.max(L.kijitora[0],m)}return L};
const kemuri=(x,y,z,n=7)=>{for(let i=0;i<n;i++)F.puff(x+rnd(-.3,.3),y+rnd(.1,1.1),z+.3,{size:rnd(.4,.8),life:.6,vy:.5,col:'#fff4dc'})};
/* その年の町に、猫と物をならべる */
const machi=(uw)=>{const r=N[X.y],p=narabi(),sz=r.shizu;katazuke();L6=[];for(const k in p){const[x,y,s,z]=p[k];const c=put(k,x,y,s,z,-x*.14);c.look=V(0,2.4,9);L6.push(c)}if(r.mono){const c=NK.cats.mike;motasu(c,r.mono.k);if(uw)kemuri(c.hx,c.hy,c.hs)}if(NK.UTA[X.y]&&!sz)motasu(NK.cats.kijitora,'mic');
 if(sz)for(const c of L6){c.act='';c.pose({hp:.10,ts:.08,tc:.3});c.face('normal')}
 F.u.uBr.value=sz?.52:F.yoru(F.ima())?1.05:1;F.hana.visible=!sz&&X.y%4===1&&!F.yoru(F.ima());if(X.y%4===3&&!sz)F.yuki.visible=F.yoru(F.ima());else if(!(r.mono&&Mo[r.mono.k].yuki))F.yuki.visible=false};
const nenF=()=>{const n=$('nen');n.className='';n.children[0].textContent=NK.gen(X.y);n.children[1].textContent=X.y+'年'+(X.b==='m'?(X.scene==='machi'?'\n':'　')+NK.mei(X.y)[2]:'');n.hidden=false;const a=$('akari');if(!a.children.length)for(let i=0;i<6;i++)a.append(E('i'));a.hidden=false};
const tomosu=i=>{if(hi[i])return;hi[i]=1;$('akari').children[i].classList.add('on');sfx('glow',i*2);const v=.60+.065*hi.filter(Boolean).length;tween(.8,q=>F.u.uBr.value=mix(F.u.uBr.value,Math.max(F.u.uBr.value,v*(N[X.y].shizu?.62:1)),q))};
const kome=r=>r.kome?NK.yen(r.kome):null;
X.tsuku=async()=>{reset();X.scene='tsuku';cam();const r=N[X.y];hi=[];machi();F.light(NK.eOf(X.y,X.b));nenF();for(const e of $('akari').children)e.className='';F.u.uBr.value=.55*(r.shizu?.7:1);for(const c of L6)c.root.visible=false;katazuke();const p=narabi();
 const deru=async(k,m)=>{const c=NK.cats[k];c.root.visible=true;kemuri(c.hx,c.hy,.3,5);sfx('pop');c.hopUp(.12,.3);if(m)motasu(c,m);await wait(.35);return c};
 const tb=$('tobasu');const tobe=()=>{tb.textContent='町を歩く ▶▶';tb.onclick=()=>{sfx('chime');for(let i=0;i<6;i++)hi[i]=1;reset();cam();F.miseru(NK.eOf(X.y,X.b),0).catch(()=>{});X.shimai()};tb.hidden=false};tobe();let c=await deru('kijitora');await hana(c,r.shizu?'着いたニャ。\nこの年の町は、静かです':'着いたニャ！\nここが '+NK.gen(X.y)+'の町');tomosu(0);
 if(r.shizu){for(const k of['mike','hachi','chatora','shiro','kuro'])await deru(k);U.caption(r.kt.w,r.kt.d);await mateya(6);U.caption('');for(let i=1;i<6;i++){tomosu(i);await wait(.5)}}
 else{ c=await deru('mike',r.mono.k);U.caption(r.mono.n,r.mono.d);naku(c);sfx('find');await mateya(4.6);U.caption('');tomosu(1);
 c=await deru('hachi');c.act='';await hana(c,r.kt.c,3.4);U.caption(r.kt.w,(NK.GO[X.y]?(X.y<1991?'新語・流行語大賞 金賞\n':'新語・流行語大賞\n'):'')+r.kt.d);await mateya(4);U.caption('');tomosu(2);
 if(NK.UTA[X.y]){c=NK.cats.kijitora;motasu(c,'mic');kemuri(c.hx,c.hy,.2,3);await hana(c,'この年の 歌は……♪',2.4);U.caption(NK.UTA[X.y].map(v=>'「'+v[0]+'」').join('\n'),'日本レコード大賞\n'+NK.UTA[X.y].map(v=>v[1]).join('／'));sfx('sparkle');await mateya(4.4);U.caption('')}
 c=await deru('chatora');const kv=r.kome?['お米 10キロが、\n',r.kome]:r.gas?['ガソリン 1リットルが、\n',r.gas]:null;await hana(c,kv?kv[0]+NK.yen(kv[1])+'だニャ':'値段の記録は、\n見つからないニャ');tomosu(3);
 c=await deru('shiro');await hana(c,r.uma?'この年に生まれたのは、\n'+man(r.uma)+'だよ':'生まれた人の数は、\nまだ 分からないの');if(NK.UMARE[X.y]){U.caption('同い年の 有名な人',NK.UMARE[X.y].map(v=>v.replace(/（.*/,'')).join('\n'));await mateya(4.6);U.caption('')}tomosu(4);
 c=await deru('kuro');await hana(c,r.deta.length?'「'+r.deta[0].replace(/（.*?）/g,'')+'」\nそんな年だったニャ':r.uta.length?r.uta[0]+'\nが はやったニャ':'写真を 1枚、\nとっておくニャ');}
 {const g=(NK.DEKI[Math.floor(X.y/10)*10]||[]),v=g.find(v=>v[0]===X.y)||(r.shizu?null:g.filter(v=>!v[5]).sort((a,b)=>Math.abs(a[0]-X.y)-Math.abs(b[0]-X.y))[0]);if(v&&NK.dE(v)!==NK.eOf(X.y,X.b)){const onaji=v[0]===X.y,sz=v[5]||r.shizu;if(!sz){const c=NK.cats.kuro;await hana(c,onaji?'その場所へ、\n行ってみるニャ！':'このころの 思い出も、\n見にいくニャ！',2.6)}await fade(true,.45);if(await basho(v,g.indexOf(v))){mitaTasu(NK.dE(v));await mateya(v[5]?7:8);await fade(true,.45);X.scene='tsuku';NK.newRun();shi.length=0;U.hush();U.caption('');F.reset();kage();cam();await F.miseru(NK.eOf(X.y,X.b),0);machi();F.light(NK.eOf(X.y,X.b));nenF();F.u.uBr.value=.92*(r.shizu?.62:1);tobe();await fade(false,.6)}else{tobe();await fade(false,.4)}}for(let i=0;i<5;i++)hi[i]=1;tomosu(5)}
 /* 灯りが、ひとつ増える */await wait(.5);sfx('grow');U.caption('この年、この町に、\nあかりが ひとつ 増えました。');await mateya(3.6);const x0=0,y0=yuka()+3.0,g=NK.glow('#ffd070',.1,.95),g2=NK.glow('#fff6d8',.1,1);for(const q of[g,g2]){q.position.set(x0,y0,.4);NK.scene.add(q);hika.push(q)}sfx('bigbell');const b0=F.u.uBr.value,b1=r.shizu?.72:F.yoru(F.ima())?1.05:1;NK.akari=1;await tween(1.6,q=>{g.scale.setScalar(.1+q*2.6);g2.scale.setScalar(.1+q*.8);F.u.uBr.value=mix(b0,b1,q)});F.spark(x0,y0,.5,60,{sp:2.6,g:1,life:1.6});for(const c of L6){c.look=V(x0,y0,1);r.shizu||c.face('happy')}U.caption('それが、あなたです。');sfx('sparkle');await mateya(4.2);U.caption('');await tween(1.0,q=>{g.material.opacity=.95*(1-q);g2.material.opacity=1-q});NK.scene.remove(g,g2);X.imahe(()=>X.shimai())};
const man=n=>{const m=Math.floor(n/1e4);return 'およそ '+m+'万人'};

/* ━━ あの年から、いまへ。その時にできた名所を、古い順に めぐる ━━ */
X.imahe=async nochi=>{const y0=X.y;let L=NK.MEI.filter(m=>m[0]>y0&&!m[4]);if(!L.length)return nochi();const M=16;/* 多い時は、代表の建物を残して、近い年どうしから はぶく */while(L.length>M){let b=-1,g=1e9;L.forEach((m,i)=>{if(i===L.length-1)return;const d=(L[i+1][0]-(i?L[i-1][0]:y0))+(m[6]||0)*100;if(d<g){g=d;b=i}});L.splice(b,1)}
 await fade(true,.45);reset();X.scene='tsukuima';document.body.className='koto ima';NK.akari=1;L.forEach(v=>F.e(v[1]).catch(()=>{}));const s0=NK.eOf(y0,'m');try{await F.miseru(s0,0)}catch(_){}F.light(s0);cam();NK.updateCam(0);
 const yk=yoko(),hw=Math.min(2.5,NK.unproject(innerWidth,0,0).x-NK.cam.x),q=yk?.92:1;L6=[];[['hachi',-.58,1],['mike',0,1],['chatora',.58,1],['kijitora',-.84,0],['kuro',-.29,0],['shiro',.29,0]].forEach(([k,x,f],i)=>{x*=hw;const c=put(k,x,F.y((f?.865:.79)-(yk?.03:0)),(f?.54:.42)*q,f?.25:-.1,PI-x*.12);c.look=V(0,3.6,-6);L6.push(c)});
 const n=$('nen'),kazu=v=>{n.children[0].textContent=v+'年';n.children[1].textContent=NK.gen(v)};n.className='ookii';n.hidden=false;kazu(y0);const tb=$('tobasu'),id=NK.run();tb.textContent='いまへ ▶▶';tb.hidden=false;let isogu=0;tb.onclick=()=>{isogu=1;tb.hidden=true;sfx('whistle');if(U.tapAny)U.tapAny()};
 fade(false,.6);U.caption(NK.gen(y0)+'から、\nいまへ 出発だニャ！');sfx('bell');await mateya(2.4);let ima=y0;
 for(const v of L){if(id!==NK.run())return;if(isogu&&v!==L[L.length-1])continue;if(await Promise.race([F.e(v[1]).then(()=>0,()=>1),wait(4).then(()=>1)]))continue;if(id!==NK.run())return;U.caption('');F.yuki.visible=F.hana.visible=false;F.kei.kesu();sfx('whoosh');NK.cam.shake=.15;for(const c of L6)c.hopUp(.14,.32);const a=ima;ima=v[0];let z=a;F.light(v[1]);await Promise.all([F.miseru(v[1],1.1),tween(1.0,k=>{const w=Math.round(mix(a,ima,k));if(w!==z){z=w;kazu(w);sfx('tick',w%7)}},'io')]);if(id!==NK.run())return;F.kei.dasu(v[1],0);U.caption(v[2],v[5]);sfx('glow',L.indexOf(v));F.spark(0,F.y(.3),.2,18,{sp:2.4,g:.6,life:1.2,w:1.6});await mateya(2.1)}
 if(id!==NK.run())return;tb.hidden=true;kazu(2026);U.caption('いまの 景色まで、\n来ました。');sfx('bigbell');for(const c of L6){c.turn(-c.hx*.12,.5);c.look=V(0,2.6,9);c.face('happy');sfx('tick',L6.indexOf(c));await wait(.12)}await mateya(2.6);if(id!==NK.run())return;U.caption('この ぜんぶの時間を、\nあなたは 歩いてきました。');sfx('sparkle');await mateya(4);if(id!==NK.run())return;await fade(true,.45);reset();cam();X.scene='tsuku';try{await F.miseru(NK.eOf(y0,X.b),0)}catch(_){}F.light(NK.eOf(y0,X.b));fade(false,.5);nochi()};

/* ━━ 4 町を歩く ━━ */
X.machi=()=>{reset();hiroi(false);X.scene='machi';cam(0);nenF();for(const e of $('akari').children)e.className='on';$('akari').hidden=true;fade(false,.2);$('machi').hidden=$('gm').hidden=false;kaeru(0)};
let bun=0;
const kaeru=async(d=1.3)=>{const id=++bun,e=NK.eOf(X.y,X.b);nenF();$('akari').hidden=true;U.hush();$('bm').setAttribute('aria-pressed',X.b==='m');$('bk').setAttribute('aria-pressed',X.b==='k');$('bt').setAttribute('aria-pressed',X.b==='t');$('zm').disabled=X.y<=1926;$('zp').disabled=X.y>=2026;hyou();if(e!==F.ima()){sfx('whoosh');F.light(e)}const w=F.miseru(e,d);machi(1);sawaru();try{await w}catch(_){U.caption('絵を 読みこめませんでした。\nもう一度 えらんでください。');return}if(id!==bun)return;U.caption('');F.u.uBr.value=N[X.y].shizu?.62:F.yoru(e)?1.05:1;han++;shaberu(han)};
/* 猫が、かわるがわる話す */
const kotae=(k)=>{const r=N[X.y];if(k==='mike')return r.mono?r.mono.n+(r.mono.t==='は'?'！\nいま、大人気だニャ':'\nの年だニャ'):r.kt.w;if(k==='hachi')return r.shizu?r.kt.w:r.kt.c;if(k==='chatora')return r.kome?'お米 10キロ、\n'+kome(r):r.gas?'ガソリン 1リットル、\n'+NK.yen(r.gas):'値段は 記録なし、だニャ';if(k==='shiro')return r.uma?'生まれた人は、\n'+man(r.uma):'生まれた人の数は、\n記録なし、だよ';if(k==='kuro')return r.deta.length?r.deta[r.deta.length-1]:r.uta.length?r.uta[0]:'静かに 見ているニャ';const g=NK.UTA[X.y];return g&&!r.shizu?'レコード大賞は、\n「'+g[0][0].split(' 〜')[0]+'」':NK.gen(X.y)+'の\n'+(X.b==='m'?NK.mei(X.y)[2]:X.b==='k'?'町角':'都心')+'だニャ'};
const shaberu=async id=>{const J=['hachi','mike','kijitora','chatora','shiro','kuro'];if(N[X.y].shizu)return;let i=0;while(id===han&&X.scene==='machi'){const c=NK.cats[J[i%6]];U.say(c,kotae(J[i%6]),fu(c));naku(c,.25);await wait(4.2);if(id!==han)return;U.hush();await wait(1.8);i++}};
const sawaru=()=>{U.clearPicks();for(const c of L6)U.pick({pos:()=>c.headPos(-.35),r:.62*c.hs,min:30,on:()=>{const id=++han;U.say(c,kotae(c.key),fu(c));naku(c);if(!c.asobi)c.hopUp(.14,.32);const q=TB.find(t=>t[2]===c.key);if(q){tab=q[0];hyou()}wait(5).then(()=>{if(id===han){U.hush();shaberu(++han)}})}})};
const hyou=()=>{const r=N[X.y],b=$('naka'),t=$('tabs');if(!t.children.length)TB.forEach(([k,n])=>{const q=E('button','',n);q.type='button';q.dataset.k=k;q.setAttribute('role','tab');q.onclick=()=>{tab=k;sfx('tick',2);hyou()};t.append(q)});for(const q of t.children)q.setAttribute('aria-selected',q.dataset.k===tab);b.replaceChildren();b.scrollTop=0;
 const p=(x,c)=>E('p',c,x),sm=x=>E('small','',x),h=x=>E('h3','',x),li=L=>{const u=E('ul');L.forEach(x=>u.append(E('li','',x)));return u};
 if(tab==='mono')r.mono?P(b,h(r.mono.n),p(r.mono.d)):P(b,h('静かな町'),p('この年の町には、はやりの遊びを ならべません。「'+r.kt.w+'」。'+r.kt.d));
 if(tab==='mono'&&NK.shina(X.y)){const g=E('div','gd');NK.shina(X.y).forEach(v=>{const q=E('button',v[2]===X.y?'ima':''),i=E('img');i.src='shina/'+v[0]+'.webp';i.alt=v[1];i.decoding='async';q.type='button';q.setAttribute('aria-label',v[1]);q.append(i);q.onclick=()=>ooki(v);g.append(q)});P(b,p(Math.floor(X.y/10)*10+'年代の はやり物'),g)}
 const kz=(t,L,f)=>{if(!L||!L.length)return;P(b,E('p','sho',t),li(f?L.map(f):L))};
 if(tab==='mono'){kz('社会現象',NK.GENSHO[X.y]);kz('ファッション',r.shizu?0:NK.fuku(X.y),v=>v[2]+'：'+v[3])}
 if(tab==='mono'&&r.uta.length)P(b,p('ほかに はやったもの'),li(r.uta));
 if(tab==='kotoba'){P(b,h('「'+r.kt.w+'」'),p(r.kt.d));const g=NK.GO[X.y];if(g)P(b,E('p','sho','第'+(X.y-1983)+'回 新語・流行語大賞'),X.y<1991?li(['新語部門の金賞「'+g[0]+'」','流行語部門の金賞「'+g[1]+'」']):li(g.map(v=>'年間大賞「'+v+'」')));else if(!r.shizu)P(b,sm('新語・流行語大賞は、1984年に始まりました。'))}
 if(tab==='uta'){const g=NK.UTA[X.y];if(g){P(b,E('p','sho','第'+(X.y-1958)+'回 日本レコード大賞'));for(const v of g)P(b,h('「'+v[0]+'」'),p(v[1]+(v[2]?'（'+v[2]+'部門）':'')))}else P(b,h('大賞は まだありません'),p('日本レコード大賞は、1959年に始まりました。'));const o=r.uta.filter(u=>/^歌/.test(u)&&!(g||[]).some(v=>u.includes(v[0])));if(o.length)P(b,p('この年に はやった歌'),li(o.map(u=>u.slice(1))))}
 if(tab==='uta'){if(NK.SHIN[X.y])P(b,E('p','sho','最優秀新人賞'),p(NK.SHIN[X.y]));if(NK.KARA[X.y]){const o=E('ol');NK.KARA[X.y].forEach(v=>o.append(E('li','','「'+v[0]+'」 '+v[1])));P(b,E('p','sho','カラオケで よく歌われた曲'),o,sm('JOYSOUNDの年間ランキングより'))}else if(X.y>=1977&&X.y<1992)P(b,sm('カラオケの年間ランキングは、1992年からの記録があります。'))}
 if(tab==='saku'){kz(X.y<1953?'ラジオ':'テレビ',NK.BANGUMI[X.y],v=>v.replace(/^ラジオ/,''));kz('アニメ・漫画',NK.ANIME[X.y]);if(NK.EIGA[X.y])P(b,E('p','sho','いちばん ヒットした映画'),p('「'+NK.EIGA[X.y]+'」'+(X.y===2026?'（12月までの集計）':'')));if(NK.HON[X.y])P(b,E('p','sho','よく売れた本'),p('「'+NK.HON[X.y][0]+'」 '+NK.HON[X.y][1]));if(!b.children.length)P(b,h('記録なし'),p('この年の作品は、見つけられませんでした。'));else P(b,sm('番組と作品は、始まった年や 話題になった年に のせています。映画の1位は、集計のしかたで変わる年があります。本は、その年のベストセラーから 1冊を のせています。'))}
 if(tab==='nedan'){const I=N[2025],d=E('dl'),row=(n,v,i,s)=>P(d,P(E('div'),E('dt','',n),E('dd','',v===null?'記録なし':NK.yen(v)),v!==null&&X.y!==2025&&i?sm('2025年は '+NK.yen(i)):''));row('お米 10キロ',r.kome,I.kome);row('ガソリン 1リットル',r.gas,I.gas);row(X.y<1936?'公務員の ひと月の給料（平均）':'ひと月の給料（平均）',r.kyu,X.y<1936?0:I.kyu);if(r.beer)row(X.y<1995?'ビール 大びん 1本':'缶ビール 1本',r.beer,0);P(b,d,p('お金の値うちは、いまと ちがいます。お米は、1950年から 東京の値段です。','').cloneNode(true));b.lastChild.style.fontSize='15px'}
 if(tab==='hito'){if(r.uma)P(b,p('この年に、日本で生まれた人'),p(r.uma.toLocaleString('ja-JP')+'人','su'),p('1日に およそ '+Math.round(r.uma/((X.y%4===0&&(X.y%100||X.y%400===0))?366:365)).toLocaleString('ja-JP')+'人。'+(X.y!==2025?'2025年の '+(r.uma/N[2025].uma).toFixed(1)+'倍です。':'')),X.y<1973?sm('沖縄県は、この年の数に入っていません。'):'');else P(b,h('記録なし'),p(X.y===2026?'2026年の人数は、まだ発表されていません。':'戦争のころで、国の記録が残っていません。'))}
 if(tab==='hito'){if(NK.UMARE[X.y])kz('この年に生まれた 有名な人',NK.UMARE[X.y]);else if(X.y>2005)P(b,E('p','sho','この年に生まれた人'),p('まだ 若い人ばかりです。未来の有名人は、これから。'));const y=NK.YUSHO[X.y],L=[];if(y){const s0=X.y<1977?'ブルーリボン賞':'日本アカデミー賞';if(y[0]!=='-')L.push('男優：'+y[0]);L.push('女優：'+y[1]);kz('主演の賞をとった俳優（'+s0+'）',L)}kz('賞をとった芸人',NK.GEI[X.y],v=>v[1]+'（'+v[0]+'）')}
 if(tab==='deki'&&NK.DEKI[Math.floor(X.y/10)*10]){const g=E('div','dg');NK.DEKI[Math.floor(X.y/10)*10].forEach((v,k)=>{const q=E('button'),i=E('img');q.type='button';i.src='pic/'+NK.dE(v)+'s.webp';i.alt='';q.append(i);P(q,E('em','',(k+1)+'位'),E('span','',v[1]),E('small','',v[0]+'年'));q.onclick=()=>X.itte(v,k);g.append(q)});P(b,p(Math.floor(X.y/10)*10+'年代の 大きな出来事'),g);const ob=E('button','omb','思い出帳をひらく（'+mita().length+' ／ 33）');ob.type='button';ob.onclick=omoide;b.append(ob)}
 if(tab==='deki')P(b,h('この年に'),r.deta.length?li(r.deta):p(r.uta.length?'もとの年表の「はじめて出た物」の欄は、空いていました。':'記録なし'));
 if(tab==='deki')P(b,sm('1位〜3位は、この作品の猫たちが えらんだ順です。'),E('br'));P(b,sm(X.y===2026?'出典：2026年の新語・流行語の発表などをもとに作成':'出典：消費者庁「昭和100年 私たちの消費生活の歩み」、厚生労働省「人口動態統計」、各賞の受賞の記録、JOYSOUND年間ランキングなどをもとに作成')),sm('景色の絵は、AIで作った 想像の絵です。本物の場所や 当時の様子とは ちがいます。曲も、AIで作りました。')};
const ooki=v=>{sfx('pop');$('ooi').src='shina/'+v[0]+'.webp';$('ooi').alt=v[1];$('oon').textContent=v[1];$('ooy').textContent=v[2]?NK.gen(v[2])+'（'+v[2]+'年）':Math.floor(X.y/10)*10+'年代';$('ood').textContent=v[3];$('oo').hidden=false};

/* ━━ 出来事の場所へ、6匹で行く ━━ */
const mita=()=>{try{return JSON.parse(localStorage.getItem('nm-omoi'))||[]}catch(e){return X.mt||[]}},mitaTasu=e=>{const m=mita();if(!m.includes(e))m.push(e);X.mt=m;try{localStorage.setItem('nm-omoi',JSON.stringify(m))}catch(_){}return m};
/* 前に3匹、うしろに3匹。顔が重ならないよう、たがいちがいに。まず みんなで景色を見てから、ふり向く */
const basho=async(v,k)=>{reset();X.scene='koto';document.body.className='koto';const e=NK.dE(v),b=NK.BA[e],si=v[5];try{await F.miseru(e,0)}catch(_){U.caption('絵を 読みこめませんでした。');await wait(2);U.caption('');return false}F.light(v[4]);F.kei.dasu(e);
 const yk=yoko(),n=$('nen');n.className='';n.children[0].textContent=v[0]+'年';n.children[1].textContent=NK.gen(v[0])+'　'+Math.floor(v[0]/10)*10+'年代の '+(k+1)+'位';n.hidden=false;const mae=['hachi','mike','chatora'],ato=['kijitora','kuro','shiro'],q=yk?.92:1;L6=[];
 const go=Object.keys(b.neko).filter(c=>/hashiru|aruku/.test(b.neko[c]));
 cam();NK.updateCam(0);const hw=Math.min(2.5,NK.unproject(innerWidth,0,0).x-NK.cam.x),okuC=(c,i,f,n)=>{const x=(n<3?(f?[-.22,.46]:[-.58,.12]):(f?[-.50,.14,.76]:[-.78,-.18,.46]))[i]*hw,c2=put(c,x,F.y((f?.835:.755)-(yk?.03:0)-(b.up||0)),(f?.60:.47)*q,f?.25:-.1,PI-x*.12);c2.sj=i*1.7+(f?.6:0);c2.haba=yk?2.6:1.35;L6.push(c2)};
 if(go.length){mae.splice(0,3,'mike','shiro');ato.splice(0,3,'kijitora','kuro')}/* 走る・歩く猫は、遠くを行く */go.forEach((c,i)=>{const o=put(c,(i?.5:-.5)*hw,F.y(.672+i*.012),.36*q,-.5+i*.2,PI);o.sj=i*(b.neko[c]==='aruku'?1.1:.55);o.haba=hw*.82;L6.push(o)});mae.forEach((c,i)=>okuC(c,i,1,mae.length));ato.forEach((c,i)=>okuC(c,i,0,ato.length));
 const hx=(b.m[0]-.5)*F.W,hy=F.y(b.m[1]);for(const c of L6)c.look=V(hx,hy,-6);
 /* 見どころを大きく見せてから、引く */
 const id=NK.run();shot({x:clamp(hx,-1.2,1.2)*(yk?.3:.8),y:hy,z:0,w:1,h:yk?2.5:3.7,yaw:0,pitch:0},0);fade(false,.8);if(b.oto)sfx(b.oto);U.caption(v[1],v[2]);await wait(1.5);if(id!==NK.run())return true;shot(yk?{x:0,y:2.35,z:0,w:1,h:3.6,yaw:0,pitch:0}:{x:0,y:3,z:0,w:1,h:6.7,yaw:0,pitch:0},2.4);await wait(2.7);if(id!==NK.run())return true;cam();
 for(const c of [...ato,...mae,...go].map(c=>NK.cats[c])){c.turn(-c.hx*.12,.5);c.look=V(0,2.6,9);if(!si)sfx('tick',L6.indexOf(c));await wait(.12)}await wait(.5);if(id!==NK.run())return true;
 L6.forEach((c,i)=>{const g=si?'inoru':b.neko[c.key];if(!g){if(!si)c.face('happy');return}if(g[1]===':'){c.look=null;motasu(c,g.slice(2));return}if(!si)c.P.smile=1;shi.push({n:g,c,t:0})});if(!si&&b.oto)sfx(b.oto);
 wait(1.6).then(()=>{if(id!==NK.run())return;U.caption('');const m=NK.cats[si?'shiro':'kuro'],w=F.y(go.length?.585:yk?.60:.655);U.say(m,v[3],{wy:w});if(!si){naku(m)}});return true};
X.itte=async(v,k)=>{const y0=X.y,i=NK.OMOI.findIndex(o=>o.v===v);sfx('bell');await fade(true,.45);const p=basho(v,k);$('modoru').hidden=false;$('mz').disabled=i<1;$('mt').disabled=i>=NK.OMOI.length-1;const gone=d=>()=>{const o=NK.OMOI[i+d];if(o)X.itte(o.v,o.k)};$('mz').onclick=gone(-1);$('mt').onclick=gone(1);$('mm').onclick=()=>{X.y=y0;X.machi()};if(!await p){X.machi();return}$('modoru').hidden=false;const m0=mita().length,m=mitaTasu(NK.dE(v));if(m0<33&&m.length>=33){const id=NK.run();await wait(5);if(id!==NK.run())return;sfx('bigbell');sfx('sparkle');U.hush();U.caption('33の思い出を、\nぜんぶ めぐりました！');for(let q=0;q<6;q++){F.spark(rnd(-1.6,1.6),F.y(rnd(.15,.45)),0,40,{sp:2,g:1,life:1.8,col:['#ffd070','#ff8aa0','#8ae0ff'][q%3]});await wait(.4)}}};
/* 思い出帳 */
const omoide=X.omoide=()=>{const m=mita(),g=$('omg');sfx('paper');$('omn').textContent='行った場所　'+m.length+' ／ 33';g.replaceChildren();for(const o of NK.OMOI){const q=E('button',m.includes(o.e)?'':'mi'),i=E('img');q.type='button';i.src='pic/'+o.e+'s.webp';i.alt='';i.loading='lazy';P(q,i,E('b','',o.v[0]+'年'),E('span','',o.v[1]));q.onclick=()=>{$('omoi').hidden=true;X.itte(o.v,o.k)};g.append(q)}$('omoi').hidden=false;g.scrollTop=0;$('omx').onclick=()=>$('omoi').hidden=true};

/* ━━ 5 ゲーム『どっちが先？』 古い順に さわる ━━ */
const DAN=[[1200,'時間旅行の 達人'],[700,'町の もの知り'],[300,'猫電車の 車掌さん'],[0,'まいごの 子猫']];
const mazeru=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* n個を、いちばん近い組でも g年いじょう はなして選ぶ */
X.erabu=(n,g,ato=[])=>{const A0=Object.values(NK.SHINA).flat().filter(v=>v[2]);for(let k=0;k<400;k++){const L=[];for(const v of mazeru(A0.slice())){if(L.every(q=>Math.abs(q[2]-v[2])>=g)&&(k>200||!ato.includes(v[0])))L.push(v);if(L.length===n)return L}}return mazeru(A0.slice()).slice(0,n)};
X.game=async()=>{reset();X.scene='game';cam();F.light(F.ima());F.u.uBr.value=.8;let ten=0,hp=3,no=0,ato=[],naze=false;$('nara').hidden=false;$('ne').onclick=()=>{naze=true;sfx('tick',1);X.machi()};let best=0;try{best=+localStorage.getItem('nm-best')||0}catch(e){}
 const f=$('nf'),id=NK.run();while(hp>0&&no<10){no++;const n=no<3?3:no<7?4:5,g=[0,18,14,10,8,6,5,5,4,3,3][no],L=X.erabu(n,g,ato),kai=L.slice().sort((a,b)=>a[2]-b[2]);ato=ato.concat(L.map(v=>v[0])).slice(-26);let sel=[];$('nt').textContent=no+' / 10';$('ns').textContent='♥'.repeat(hp)+'　'+ten+'点';$('nq').textContent='古い順に、\nさわってください';f.className='n'+n;f.style.setProperty('--n',n);f.replaceChildren();$('nx').hidden=true;$('nr').hidden=false;
  const ok=await new Promise(res=>{const kaku=()=>{[...f.children].forEach((b,i)=>{const k=sel.indexOf(i),m=b.querySelector('i');b.classList.toggle('on',k>=0);m.hidden=k<0;m.textContent=k+1});if(sel.length===n)setTimeout(()=>res(sel.every((i,k)=>L[i][2]===kai[k][2])),350)};L.forEach((v,i)=>{const b=E('button'),im=E('img'),m=E('i');b.type='button';im.src='shina/'+v[0]+'.webp';im.alt='';m.hidden=true;P(b,m,im,E('span','',v[1]));b.dataset.y=v[2];b.onclick=()=>{if(sel.length===n)return;const k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{sel.push(i);sfx('glow',sel.length*2)}kaku()};f.append(b)});$('nr').onclick=()=>{if(sel.length<n){sel=[];sfx('tick',1);kaku()}}});
  if(naze||id!==NK.run())return;$('nr').hidden=true;/* 古い順に ならべ直して、年を見せる */const B=[...f.children];kai.forEach((v,k)=>{const i=L.indexOf(v),b=B[i];b.querySelector('span').append(E('em','',v[2]+'年'));b.classList.remove('on');b.classList.add(L[sel[k]]===v?'yo':'ng');b.querySelector('i').textContent=k+1;b.disabled=true;f.append(b)});
  if(ok){const p=40*n;ten+=p;sfx('find');sfx('sparkle');$('nq').textContent='せいかい！　＋'+p+'点';}else{hp--;sfx('boing');$('nq').textContent='おしい！\n本当の順番は、こうでした'}$('ns').textContent='♥'.repeat(hp)+'　'+ten+'点';$('nx').textContent=hp<1||no>9?'結果を見る':'つぎへ';$('nx').hidden=false;await new Promise(r=>$('nx').onclick=()=>{sfx('tick',3);r()});if(naze||id!==NK.run())return}
 $('nara').hidden=true;sfx('bigbell');const nw=ten>best;if(nw)try{localStorage.setItem('nm-best',ten)}catch(e){}$('od').textContent=DAN.find(d=>ten>=d[0])[1];$('ot').textContent=ten;$('ob').textContent=nw?'いちばん良い記録です！':'いちばん良い記録は '+best+'点';{const na=$('od').textContent;$('ok').onclick=()=>NK.kyoyu({t:'生まれた年の、猫の町',u:NK.CONFIG.PAGE_URL,r:'昔の物を 古い順に ならべるゲーム『どっちが先？』で、\nわたしは「'+na+'」、'+ten+'点でした！\nあなたは、何点 取れますか？\n『生まれた年の、猫の町』'})}$('om').onclick=()=>X.game();$('oa').onclick=()=>X.machi();$('owari').hidden=false};
const hiroi=v=>{$('machi').classList.toggle('hiroi',v);$('hiro').textContent=v?'▼':'▲';$('hiro').setAttribute('aria-expanded',v);$('hiro').setAttribute('aria-label',v?'札を もとにもどす':'札を ひろげる')};X.setup=()=>{$('hiro').onclick=()=>{sfx('tick',3);hiroi(!$('machi').classList.contains('hiroi'))};$('gm').onclick=()=>X.menu();$('oox').onclick=()=>$('oo').hidden=true;$('oo').onclick=e=>{if(e.target===$('oo'))$('oo').hidden=true};F=NK.F;U=NK.ui;A=NK.audio;try{const v=+localStorage.getItem('nm-y');if(N[v])X.y=v}catch(e){}
 for(let y=1920;y<=2020;y+=10){if(y===1920)continue;const b=E('button','',y+'〜');b.type='button';b.dataset.y=y;b.onclick=()=>kawaru(clamp(y+(X.y%10),1926,2026),1);$('yd').append(b)}
 $('yr').oninput=()=>kawaru(+$('yr').value,1);const osu=(i,d)=>{const b=$(i);let h=0,z=0;const st=()=>{clearInterval(h);clearTimeout(z)};b.onclick=()=>kawaru(X.y+d,1);b.onpointerdown=()=>{st();z=setTimeout(()=>h=setInterval(()=>kawaru(X.y+d,1),110),450)};b.onpointerup=b.onpointerleave=b.onpointercancel=st};osu('ym',-1);osu('yp',1);
 $('ygo').onclick=()=>{if(X.scene!=='eki')return;try{localStorage.setItem('nm-y',X.y)}catch(e){}X.iku()};const bk=v=>()=>{if(X.b===v)return;X.b=v;kaeru()};$('bm').onclick=bk('m');$('bk').onclick=bk('k');$('bt').onclick=bk('t');const go=d=>()=>{const v=clamp(X.y+d,1926,2026);if(v===X.y)return;X.y=v;sfx('tick',v%7);kaeru()};$('zm').onclick=go(-1);$('zp').onclick=go(1);$('zy').onclick=()=>{sfx('bell');X.eki()}};
}
