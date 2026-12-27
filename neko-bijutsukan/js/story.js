/* 物語『夜の美術館と、動いてはいけない6匹』 */
'use strict';
{
const T=THREE,{wait,tween,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,V=(x,y,z)=>new T.Vector3(x,y,z);
const X=NK.story={scene:''};let F,U,A,c,D;const sfx=(...a)=>A.sfx(...a),NM=['boss','chatora','kuro','shiro','mike','hachi'],all=()=>NM.map(n=>c[n]);
const PT={boss:.85,hachi:1.4,chatora:.8,kuro:.72,shiro:1.25,mike:1};
/* 相手の目の高さを見る */
const eye=k=>{const v=V(0,0,0);return{get position(){const p=k.root.position;return v.set(p.x,p.y+1.25*k.root.scale.y,p.z)}}};
const say=async(k,text,d,p={})=>{U.say(k,text,p);if(p.m??1)sfx('meow',p.p||PT[k.role]||1,p.md||.4,p.q?'q':'meow');const t=Math.min(d-.3,text.length*.085+.3),stop=each(()=>{k.P.mouth=.12+.45*Math.abs(S(NK.time*16))});await wait(t);stop();k.P.mouth=0;await wait(Math.max(.3,d-t));U.hush()};
const calm=()=>all().forEach(k=>{k.act='';k.look=null;k.moving=0;k.moveId=(k.moveId||0)+1;k.pose(null).face('normal');k.rate=14;k.root.visible=false;k.kick=0;k.sy=0;k.gy=0;k.root.rotation.set(0,0,0);k.root.scale.setScalar(1);k.tiltG.rotation.set(0,0,0);k.tiltG.position.set(0,0,0);if(k.setSoot)k.setSoot(0)});
const put=(n,x,z,yaw=0,s=1)=>{const k=c[n];k.root.visible=true;F.unseat(k);k.at(x,z,yaw,0);k.gy=0;k.root.scale.setScalar(s);return k};
const cam=()=>({position:NK.camera.position}),pt=(x,y,z)=>({position:V(x,y,z)}),fade=async(on,d=.6)=>{const f=U.$('fade');f.style.transitionDuration=d+'s';f.className=on?'on':'';await wait(d)};
const who=()=>{const r=NK.card.data.r;return!r?'あなた':/(様|さま|さん|ちゃん|くん|君|先生|殿)$/.test(r)?r:r+'さん'};
const wide=()=>innerWidth>innerHeight,ban=t=>{const e=U.$('ban'),b=e.firstElementChild;if(!t){e.className=e.className?'out':'';return}b.textContent=t;b.dataset.t=t;b.style.fontSize='min('+(88/t.length).toFixed(1)+'vw,84px)';b.style.whiteSpace='nowrap';e.className='';void e.offsetWidth;e.className='on'};
const think=t=>{const e=U.$('think');if(t)e.textContent=t;e.className=t?'on':''};
const keep=(v,f)=>{const n=A.bgm(),k=n==='hana'||n==='letter';A.music(k?n:'letter',{v,fade:f,...(k?{}:{at:0})})};
const reset=()=>{NK.newRun();NK.slow=1;U.clearPicks();U.hint(null);U.hush();U.caption('');think('');U.act=U.miss=U.pan=U.drag=U.slide=U.tapAny=null;U.slid=false;X.free=false;U.$('words').replaceChildren();U.$('ban').className='';U.$('sideL').className=U.$('sideR').className='';for(const i of['title','menu','mk0','go','res','hud','skip2'])U.show(i,false);U.show('skip',true);NK.card.hideLetter();U.$('fade').className='';calm();F.reset();const C=NK.cam;C.follow=null;C.sx=C.shake=C.yaw=C.pitch=0;D=NK.dark;document.body.className='';NK.cam.shake=0;all().forEach(k=>k.frz=0);U.hold=null;F.setWords(NK.card.big());F.setName((NK.card.data.r?NK.card.honor(NK.card.data.r):'大切なあなた')+'へ')};
X.setup=()=>{F=NK.F;U=NK.ui;A=NK.audio;c=NK.cats;c.mike.clip.visible=false};
const hops=(h=.25,d=.4,g=.05,L=NM)=>L.forEach((n,i)=>wait(i*g).then(()=>c[n].hopUp(h,d)));
const arms=(q,a=-1.35,z=-.18)=>q.pose({alx:a,arx:a,alz:z,arz:z}),down=q=>q.pose({alx:0,arx:0,alz:.12,arz:.12});
/* 絵の目盛りで、写す中心と大きさを決める */
const pic=(px,py,w,h)=>{const p=F.pt(px,py);return{x:p.x,y:p.y,z:-.7,w,h,yaw:0,pitch:0}};
const zzz=(k,t,d=1.2)=>{U.say(k,t,{k:'zz'});return wait(d).then(U.hush)};


const W=()=>innerWidth,H=()=>innerHeight,V0={x:0,y:2.15,z:0,w:4.75,h:6.6};
const PL=[84,783],PR=[672,783],PK=[616,765];/* 石の台の上（絵の目盛り） */
/* ぴたっと固まる／動きだす */
const freeze=q=>{if(q.frz)return;q.frz=1;q.moving=0};const thaw=q=>{q.frz=0};
/* 額を運ぶ列：額の位置にそろえて、みんなの場所を決める */
const car={x:0,on:0};
const carry=(x,dt=0)=>{const{boss:b,hachi:h,shiro:w,kuro:k}=c,G=F.G;car.x=x;G.visible=true;G.position.set(x,1.42+.02*Math.abs(S(NK.time*7))*(dt?1:0),.40);G.rotation.set(0,0,.018*S(NK.time*3.5)*(dt?1:0));F.gsh.visible=false;b.root.position.set(x-.92,0,.80);h.root.position.set(x+.92,0,.80);w.root.position.set(x-1.84,0,.50);k.root.position.set(x+.30,G.position.y+F.GH/2-.06,.42)};
const setCar=x=>{const{boss:b,hachi:h,shiro:w,kuro:k}=c;put('boss',0,0,.55,.80).pose({alx:-1.9,arx:-2.2,alz:-.2,arz:-.2,lx:.05}).face('hunt');put('hachi',0,0,-.45,.80).pose({alx:-2.2,arx:-1.9,alz:-.2,arz:-.2}).face('wide');put('shiro',0,0,1.25,.80).pose({alx:-1.6,arx:-1.6,alz:-.15,arz:-.15,lx:.22}).face('hunt');put('kuro',0,0,.1,.62).face('flat');k.sy=900;carry(x)};
const posts=()=>{const{chatora:t,mike:m}=c;put('chatora',0,0,.25);F.seat(t,...PL,-.55,.70);t.face('wide');put('mike',0,0,-.2);F.seat(m,...PR,-.55,.70);m.face('flat')};
/* 光の輪に入った猫の、言いわけ */
const EX={chatora:['わたしは、\n置物です。','ずっと、\n片足です……。'],mike:['これは、\n石の像です。','説明は、\nのちほど。'],boss:['……にゃんにも、\nいません。','うごいてない。\nうごいてないで。'],hachi:['……かべです。','ぴたっ。'],shiro:['…………。','（いき、とめてます）'],kuro:['…………。','（目を、とじた）']};

/* ━━━ 第1場面 まっくらな美術館 ━━━ */
X.start=async()=>{reset();X.scene='1';F.set('koba');F.tone(1);D.on=true;D.full=0;D.pow=0;D.amb=0;A.music('story',{at:0,v:.74,fade:1.0,again:true});U.show('skip',false);U.show('mk0',!NK.card.made);Object.assign(NK.cam,V0);const{boss:b,chatora:t,shiro:w,mike:m,hachi:h,kuro:k}=c;posts();setCar(-.62);
  /* 目だけが、ひとつずつ開く */
  all().forEach(q=>{q.face('sleep');q.look=cam()});await wait(.7);U.show('title',true);tween(3,q=>D.amb=.34*q);await wait(1.5);const ord=[k,b,h,t,w,m];for(const q of ord){q.face('wide');sfx('tick',2);await wait(.24)}await wait(1.0);U.show('title',false);
  U.say(b,'……しーっ。',{k:'small'});sfx('meow',.8,.25);await wait(1.25);U.hush();sfx('step');wait(.3).then(()=>sfx('step'));wait(.6).then(()=>sfx('step'));all().forEach(q=>q.look=pt(0,1.2,8));U.say(h,'だれか、\n来たよ！',{k:'small'});sfx('meow',1.4,.3);await wait(1.35);U.hush();U.show('mk0',false);U.show('skip',true);D.show=1;D.set(W()/2,H()*.47);sfx('whoosh');await wait(.35);
  U.caption('まっくらです。','懐中電灯を、つける',true);await U.waitTap(()=>({sx:W()/2,sy:H()*.90}),1,{hint:.1,min:120,any:true});U.caption('');X.s2()};

/* ━━━ 第2場面 照らすと、とまる ━━━ */
X.s2=async()=>{X.scene='2';const{boss:b,chatora:t,shiro:w,mike:m,hachi:h,kuro:k}=c;if(!D.on){D.on=true;D.full=0;D.show=1;F.set('koba');posts();setCar(-.62)}D.amb=.34;all().forEach(q=>{q.look=null;q.rate=30});
  /* 台の上の二匹は、暗いあいだ、こっそり体操 */
  let seen={},said={},prog=0,x=0,litT=0,tT=0,idle=0,touched=false,cl=0;const xs=-.62;
  sfx('click');D.pow=1;D.set(W()/2,H()*.52);sfx('lamp',2);all().forEach(q=>q.face('wide'));await wait(.9);
  const line=q=>{const n=q.role;said[n]=(said[n]??-1)+1;if(said[n]>1)return;U.say(q,EX[n][said[n]],{k:'small'});sfx('meow',PT[n],.22);const id=X.ln=(X.ln||0)+1;wait(1.7).then(()=>{if(X.ln===id&&X.scene==='2')U.hush()})};
  U.caption('なにか、いる……？','指を動かして、照らしてみる',true);U.hint(()=>({sx:D.x,sy:D.y+D.R*.35}),'sweep');
  U.slide=(px,py)=>{if(!touched)wait(1.2).then(()=>{if(X.scene==='2')U.caption('')});touched=true;idle=0;U.hint(null);D.aim(px,py-Math.min(46,D.R*.45))};U.act=()=>{touched=true;idle=99};
  const mv=q=>{const T0=NK.time;if(q===t){q.pose({alx:-1.4+S(T0*6)*1.0,arx:-1.4-S(T0*6)*1.0,alz:.5,arz:.5,lz:.20*S(T0*3)})}else if(q===m){q.pose({alx:-.4,arx:-2.2+S(T0*5)*.4,hr:.2*S(T0*2.5),hy:.6*S(T0*1.4)})}else if(q===k)q.pose({hy:.8*S(T0*1.1),hr:.12*S(T0*1.7)})};let done=false;
  each(dt=>{if(X.scene!=='2'||done)return true;tT+=dt;idle+=dt;/* 触らないときは、光がひとりでに動く */
    if((!touched&&idle>4.5)||idle>3.2&&touched){const a=NK.time*.85;D.aim(W()*(.5+.34*S(a)),H()*(.55+.13*S(a*1.7+.6)));U.hint(null)}
    let any=false;for(const q of all()){const L=D.cat(q),g=q===b||q===h||q===w||q===k;if(L){q.off=0;if(!q.frz){freeze(q);sfx('snap');if(!q.sd||NK.time-q.sd>3){q.sd=NK.time;if(NK.time-cl>.9){cl=NK.time;line(q)}}}seen[q.role]=1;if(g)any=true}else{q.off=(q.off||0)+dt;if(q.off>.40&&q.frz&&!g)thaw(q);if(!q.frz)mv(q)}}
    const gl=[b,h,w,k].some(q=>q.frz&&(q.off||0)<=.40);if(any||gl){for(const q of[b,h,w,k])freeze(q);litT+=dt}else{for(const q of[b,h,w])if(q.frz||!q.moving){thaw(q);q.moving=1.1}thaw(k);prog+=dt/6.4;car.s=(car.s||0)+dt;if(car.s>.34){car.s=0;sfx('step')}carry(mix(xs,.48,Math.min(1,prog)),dt)}
    /* 固まった猫は、目だけがこちらを見る。片足立ちの茶トラだけ、ゆっくりゆれる */
    for(const q of all())if(q.frz){q.root.rotation.z=q===t?.035*S(NK.time*5):0;q.eyes.forEach(e=>{e.ball.rotation.y+=(clamp(-q.root.rotation.y,-.6,.6)-e.ball.rotation.y)*Math.min(1,dt*3)})}else q.root.rotation.z=0;return false});
  await NK.until(()=>tT>8.5&&(prog>=1||tT>15)&&(Object.keys(seen).length>3||tT>13));done=true;U.slide=null;U.act=null;U.hint(null);U.caption('');U.hush();const x0=car.x;for(const q of all()){thaw(q);q.root.rotation.z=0}
  X.s3(x0)};

/* ━━━ 第3場面 電池が、切れた ━━━ */
X.s3=async x0=>{X.scene='3';const{boss:b,chatora:t,shiro:w,mike:m,hachi:h,kuro:k}=c,G=F.G;[b,h,w].forEach(q=>q.moving=0);await tween(.5,q=>carry(mix(x0,0,q)));D.aim(W()/2,H()*.56);await wait(.35);all().forEach(q=>q.face('wide'));A.duck(.40,.5);
  /* 光が、すうっと弱る */
  sfx('click');await tween(.35,q=>D.pow=1-.55*q);await tween(.3,q=>D.pow=.45+.45*q);await wait(.4);sfx('click');await tween(.8,q=>{D.pow=.9*(1-q);D.amb=mix(.34,.16,q)});all().forEach(q=>q.look=null);await wait(.6);U.say(b,'……あれ？',{k:'small'});sfx('meow',.85,.25);await wait(1.1);U.say(h,'でんち、切れた！\nいまのうち！');sfx('meow',1.4,.4);await wait(1.35);U.hush();
  /* まっくらの中で、大さわぎ */
  /* 一匹ずつ、走る奥行きを分ける（体が重なって混ざらないように）。体はほとんど見えず、目だけが走りまわる */
  const LZ=[1.75,.05,-.80,2.60,3.45,.90];let dir=1;
  const scr=async(a,b2)=>{ban(a);sfx('run');wait(.35).then(()=>sfx('crash'));wait(.8).then(()=>sfx('gon'));tween(.12,q=>D.amb=mix(D.amb,.07,q));dir*=-1;all().forEach((q,i)=>{thaw(q);F.unseat(q);q.sy=900;q.gy=0;q.moving=3.6;q.pose(null).face('wide');q.rate=20;q.root.scale.setScalar(.80);const w=NK.unproject(W()*.5,0,LZ[i]),h=Math.abs(NK.unproject(W(),0,LZ[i]).x-w.x)-.45,A=[-1,.6,-.2,1,-.6,.2][i]*dir,B=[.5,-.7,.9,-.3,.1,-1][i]*dir,s=Math.sign(B-A);q.r0=A*h;q.r1=B*h;q.rp=rnd(6);q.root.position.set(q.r0,0,LZ[i]);q.root.rotation.set(0,s*.85,0)});
    await tween(1.35,(e,z)=>all().forEach((q,i)=>{q.root.position.set(mix(q.r0,q.r1,z*z*(3-2*z)),Math.abs(S(z*PI*(2+i%2)+q.rp))*.22,LZ[i])}),'lin');all().forEach(q=>{q.moving=0;q.turn(0,.2)});if(b2){U.say(c[b2[0]],b2[1],{k:'small'});sfx('meow',PT[b2[0]],.3);await wait(1.0);U.hush()}ban('')};
  const st=(q,x,y,z,o={})=>{q.root.position.set(x,y,z);q.root.rotation.set(o.rx||0,o.ry||0,o.rz||0);q.root.scale.setScalar(o.s||.80);q.pose(null);q.rate=60;q.face(o.f||'shock').pose(o.p||{});q.sy=y>.05?900:0;q.gy=0};const up={alx:-2.7,arx:-2.7,alz:.25,arz:.25};
  const snap=async(d,line)=>{await wait(.12);all().forEach(freeze);sfx('click');sfx('snap');await tween(.10,q=>{D.pow=q;D.amb=mix(.07,1.09,q)});if(line){U.say(c[line[0]],line[1],{k:'small'});sfx('meow',PT[line[0]],.22)}await wait(d);U.hush();sfx('click');await tween(.12,q=>{D.pow=1-q;D.amb=mix(1.09,.07,q)});all().forEach(thaw)};
  D.R=Math.min(W()*.47,H()*.31,300);
  await scr('どたばた どたばた',['mike','それ、\n わたしの しっぽ！']);
  /* 一枚目：額がかたむいて、大さわぎのまま、ぴたっ */
  G.position.set(.05,1.55,.30);G.rotation.set(0,0,-.42);st(b,-.72,0,.85,{ry:.4,p:{...up,lx:-.2}});st(h,.95,.42,.95,{rz:2.75,ry:-.2});st(t,-1.62,.75,.5,{rz:.9,p:up});st(w,.10,0,1.25,{p:{alx:-2.5,arx:-2.5,alz:-.5,arz:-.5},f:'sad'});st(m,1.70,0,.4,{ry:-.5,f:'flat',p:{arx:-1.6}});st(k,.95,2.05,.55,{rz:-.42,f:'flat',s:.62});D.set(W()/2,H()*.50);await snap(1.5,['boss','…………。']);
  await scr('ごそごそ ごそごそ',['shiro','のって、のって！']);
  /* 二枚目：肩車の塔 */
  G.position.set(F.WP.x+.10,F.WP.y+.12,-.35);G.rotation.set(0,0,.10);st(b,-.30,0,.55,{p:up,f:'sad'});st(t,-.30,1.32,.52,{s:.72,p:up,f:'wide'});st(h,-.30,2.50,.48,{s:.62,p:up,f:'wide'});st(w,1.05,0,.7,{ry:-.4,p:{arx:-2.7,arz:.1},f:'hunt'});st(m,-1.55,0,.5,{ry:.6,p:{alx:-1.5},f:'flat'});st(k,.52,F.WP.y+.12+F.GH/2-.10,-.33,{s:.58,f:'flat',rz:.10});await snap(1.6,['shiro','もうちょい、右。']);
  await scr('とん、とん、とん',['kuro','……ん。']);
  /* 三枚目：なにごともなかったように、整列 */
  F.hang(0);line3();D.R=Math.min(W()*.36,H()*.25,250);D.set(W()/2,H()*.50);A.duck(.44,.8);await wait(.12);sfx('click');await tween(.12,q=>{D.pow=q;D.amb=mix(.07,.34,q)});await wait(1.1);X.s4()};
const line3=()=>{const L=[['boss',-1.26,.90,.18],['shiro',-1.72,.10,.25],['chatora',-.86,.05,.1],['hachi',.86,.05,-.1],['mike',1.26,.90,-.18]];for(const[n,x,z,y]of L){put(n,x,z,y,.78).face('wide');c[n].rate=14}const k=put('kuro',1.72,.10,-.25,.76);k.face('flat');all().forEach(q=>q.look=cam())};

/* ━━━ 第4場面 幕のひも ━━━ */
X.s4=async()=>{X.scene='4';const{boss:b,mike:m,kuro:k}=c;if(!D.on){D.on=true;D.full=0;D.pow=1;D.show=1;D.amb=.34;F.set('koba');F.hang(0);line3()}A.music('story',{v:.46,fade:1.2});const r=F.P.himo,rp=F.pt(505,560);r.visible=true;const ry=rp.y-.10;r.position.set(rp.x+.38,ry+2.6,F.WP.z+.05);
  shot({x:.10,y:2.05,z:-.3,w:4.2,h:5.4},1.0);sfx('step');await say(b,'お、おほん。\nお待ちしてました。',1.8,{p:.85});F.maku.material.uniforms.uW.value=.4;tween(.8,q=>r.position.y=ry+2.6*(1-q),'bounce').then(()=>sfx('ting',4));await say(m,'こよいの作品は、\n一点だけです。',1.7);k.look=r;k.face('hunt');k.turn(-.5,.3);
  /* 黒猫が、ふさに じゃれる */
  const sw=each(()=>{if(X.scene!=='4'||X.pl)return true;r.rotation.z=.07*S(NK.time*3.1);k.P.arx=-2.0+S(NK.time*3.1)*.5;return false});X.pl=0;D.aim(W()*.60,H()*.46);U.caption('さいごに、もう一つだけ。','幕のひもを、引く',true);await U.waitTap(()=>V(r.position.x,r.position.y-.55,r.position.z),.6,{hint:.1,min:90,any:true});X.pl=1;U.caption('');
  k.pose({arx:0});r.rotation.z=0;sfx('ribbon');await tween(.22,q=>r.position.y=ry-.42*q);sfx('clack');tween(.5,q=>r.position.y=mix(ry-.42,ry,q),'back');X.s5()};

/* ━━━ 第5場面 明かりが、つく ━━━ */
X.s5=async()=>{X.scene='5';const{boss:b,mike:m,shiro:w,kuro:k,chatora:t,hachi:h}=c,M=F.M,K=F.maku.material.uniforms;A.stop(.3);await wait(.35);
  /* 天井の明かりが、奥から順に */
  for(let i=0;i<3;i++){sfx('lever');sfx('lamp',i*2);const a=D.full;tween(.18,q=>D.full=mix(a,[.30,.62,1][i],q));if(i===2){D.show=0;all().forEach(q=>q.look=F.G)}await wait(.42)}A.music('hana',{at:0,v:.86,cut:true});F.light('lit');F.tone(1.04);tween(2.0,q=>M.uF.value=1.6*q,'io');sfx('chime');shot({x:0,y:2.45,z:-.6,w:3.9,h:5.0},1.6);await wait(.75);
  sfx('ribbon');K.uW.value=1.2;await tween(1.15,q=>K.uO.value=q,'io');K.uW.value=.25;const ha=F.halo.material.uniforms.uA;tween(.8,q=>ha.value=.9*q);sfx('bigbell');sfx('sparkle');F.burst(NK.calm?16:56);F.goldUp(NK.calm?20:80);F.fall=4;F.goldFall=3;ban('じゃじゃーん！！');sfx('clap');all().forEach(q=>{q.look=null;q.turn(0,.2);q.face('happy').pose({alx:-2.6,arx:-2.6,alz:.2,arz:.2})});hops(.4,.42,.05);await wait(.95);hops(.35,.42,.05);F.burst(NK.calm?8:30);await wait(.95);ban('');all().forEach(down);
  F.name(true);F.fuda.scale.setScalar(.01);sfx('seal');tween(.4,q=>F.fuda.scale.setScalar(Math.max(.01,q)),'back');F.goldUp(20,.9,.9,-1.0,3);b.look=cam();await say(b,'この世に、\n一つだけの作品です。',1.8,{p:.85});b.look=null;m.look=cam();await say(m,'モデルは、\nあなたです。',1.6);all().forEach(q=>q.look=F.G);tween(1.0,q=>ha.value=.9-.65*q);A.duck(.62,1.2);
  /* 絵の中へ */
  F.fall=0;F.goldFall=.6;F.clear();sfx('fly');await shot({x:F.WP.x,y:F.WP.y+.02,z:F.WP.z,w:1.36,h:1.15},2.0);await wait(.9);X.letter(false)};

/* ━━━ お便り ━━━ */
X.letter=async quick=>{if(quick){reset();F.full();Object.assign(NK.cam,{x:0,y:2.3,z:0,w:4.75,h:6.4})}A.muffle(20000,.6);keep(.58,2.5);X.scene='6';F.fall=F.goldFall=0;U.show('skip',false);U.show('mk0',false);U.hush();U.caption('');await NK.card.playLetter();U.show('read',true)};

/* ━━━ その後 ━━━ */
const panel=(y,w,d)=>{F.low(true);return shot(wide()?{x:innerHeight<520?2.9:1.95,y:1.5,z:0,w:4.4,h:4.6,yaw:0,pitch:0}:{x:0,y,z:0,w,h:5.2,yaw:0,pitch:0},d)};
const HO={boss:[-.98,1.0,2.75],shiro:[-.10,1.25,3.10],chatora:[.82,1.0,-2.75]};
X.after=async()=>{reset();X.scene='7';F.full();F.fall=1.0;F.goldFall=.4;U.show('skip',false);const{boss:b,chatora:t,shiro:w,mike:m,hachi:h,kuro:k}=c;keep(.52,1.5);for(const n in HO)put(n,...HO[n],.86).face('happy');put('hachi',-1.72,.35,.6,.80).face('happy');put('mike',1.72,.35,-.6,.80).face('flat');put('kuro',0,0,-.2);F.seat(k,...PL,-.55,.70);k.act='sleep';k.face('sleep');b.look=w.look=t.look=F.G;Object.assign(NK.cam,{x:0,y:2.1,z:0,w:4.75,h:5.9,yaw:0,pitch:0});U.show('skip2',true);
  await wait(.9);b.look=w.look=t.look=null;t.turn(-.3,.4);await say(t,'……ええ 作品やなあ。',1.5,{p:.8});w.turn(.15,.4);w.face('sad');sfx('sob');await say(w,'うん……。\nなみだで、見えない。',1.7,{p:1.25});b.turn(.3,.3);b.look=eye(k);await say(b,'おい、あれは\nなんの作品や。',1.5,{p:.85});for(const q of[w,t,m,h])q.look=eye(k);shot(pic(170,730,2.6,3.0),.8);h.look=cam();await say(h,'題名は、\n『ねてるだけ』です！',1.8,{p:1.4});k.act='';k.face('flat');k.look=cam();await say(k,'……さわるな。',1.2,{p:.7});shot({x:0,y:2.1,z:0,w:4.75,h:5.9},.7);m.look=cam();await say(m,'本日は、閉館です。\n……見回りの時間。',1.7);
  sfx('lever');panel(.02,4.4,.9);U.show('skip2',false);U.show('go',true);X.free=true;pets()};
const LINES={boss:['にゃんにも、\nいませんでした。','ええ絵やろ。\nモデルが、ええねん。','重かった……。'],hachi:['かべです！','にゅうじょうりょうは、\nなでなで 一回です。','えへへ。'],chatora:['わたしは、置物です。','片足、つったわ。','ぷるぷる……。'],kuro:['……さわるな。','…………にゃ。','……もう一回なら。'],shiro:['ふふっ。','いき、とめてたの。','お花、いいにおい。'],mike:['作品には、\nさわらないでください。','くすぐったい。','説明いたします。\nあなたは、すてきです。']};const li={};
const pets=()=>{for(const n in LINES)U.pick({pos:()=>c[n].headPos(.05),r:.5,min:32,when:()=>X.free&&c[n].root.visible,on:()=>{const k=c[n];if(k.act==='sleep')k.act='';li[n]=(li[n]??-1)+1;U.say(k,LINES[n][li[n]%LINES[n].length]);sfx('meow',PT[n],.42);k.face('happy');k.hopUp(.18,.3);F.heart(k.root.position.x,k.root.position.y+1.6,k.root.position.z+.3,3,{w:.4});const id=X.pet=(X.pet||0)+1;wait(1.9).then(()=>{k.pose(null).face('normal');if(X.pet===id)U.hush()})}})};
const HOME={chatora:[-1.68,.15,.35],boss:[-1.0,.60,.2],shiro:[-.34,.15,.08],kuro:[.34,.60,-.08],mike:[1.0,.15,-.2],hachi:[1.68,.60,-.35]};
X.menu=async()=>{reset();X.scene='8';F.full();F.fall=1.2;F.goldFall=.4;U.show('skip',false);for(const n in HOME)put(n,...HOME[n],.80);c.chatora.act='sleep';c.chatora.face('sleep');c.mike.act='groom';panel(-.12,4.3,0);keep(.56,1.5);U.show('menu',true);X.free=true;pets();c.kuro.look=cam()};

/* ━━━ ミニゲーム『だるまさんが、ころんだ！』 ━━━ */
const RANK=[[62,'でんせつの置物','まばたきも、\nしとらんかった……！'],[40,'一流の石像','どこから見ても、\n石や。'],[18,'かけだしの置物','ちょっと、\nはみ出とったで。'],[0,'ただの猫','まる見えや。']];
const float=(p,t,k)=>{const q=NK.project(p),e=document.createElement('b');e.textContent=t;e.className=k||'';e.style.left=clamp(q.x,90,innerWidth-90)+'px';e.style.top=clamp(q.y,150,innerHeight-60)+'px';const w=U.$('words');if(w.children.length>2)w.firstChild.remove();w.append(e);setTimeout(()=>e.remove(),1200)};
X.game=async()=>{reset();X.scene='9';F.set('koba');F.tone(1);F.hang(1);F.name(true);D.on=true;D.full=0;D.amb=1.15;D.show=0;D.pow=0;U.show('skip',false);U.show('skip2',true);const G=X.g={n:0,t:30,st:'wait',miss:0,got:0,hold:false,look:false};A.music('bata',{v:.68,fade:.8,...(A.bgm()==='bata'?{}:{at:0})});
  Object.assign(NK.cam,{x:0,y:1.75,z:0,w:4.75,h:6.1,yaw:0,pitch:0});const hud=()=>{U.$('hn').textContent=G.n;U.$('ht').textContent=Math.ceil(G.t)};hud();U.show('hud',true);const b=c.boss,hx=()=>Math.min(2.5,F.vw()/2-.42),BY=PI*.60,LY=-PI*.30;put('boss',hx()-.18,1.0,BY,.90);
  /* 左から右へ。四匹が、見回りの背中をめざして、そろりそろり */
  const R=['chatora','shiro','hachi','kuro'].map((n,i)=>({n,z:[-.45,.55,1.55,2.45][i],v:[.86,1.0,.92,1.12][i],p:[3,3,3,4][i]}));const s0=r=>{r.x=-hx()-.15-rnd(.55);const k=put(r.n,r.x,r.z,PI*.42,.74);r.hit=0;k.face('hunt');k.sy=0};R.forEach(s0);
  U.caption('おすと、そろりと進む。\nはなすと、ぴたっと止まる','見回りが ふり向く前に、手をはなす',true);U.act=()=>{};await wait(3.4);U.caption('');U.act=null;
  const face=on=>{G.look=on;b.turn(on?LY:BY,.16)};const chant='だるまさんが';
  U.hold=on=>{if(G.st==='play')G.hold=on};
  G.st='play';/* 見回りの声 */
  (async()=>{while(G.st==='play'&&X.scene==='9'){const v=rnd(.13,.34);let s='';for(const ch of chant){if(G.st!=='play'||X.scene!=='9')return;s+=ch;U.say(b,s+'……',{k:'small'});sfx('tick',s.length%5);await wait(v*rnd(.7,1.3))}if(rnd()<.35)await wait(rnd(.3,1.0));if(G.st!=='play'||X.scene!=='9')return;U.say(b,'ころんだ！',{k:'big'});sfx('meow',.85,.35);sfx('snap');b.face('angry');D.show=1;D.set(W()/2,H()*.62);D.R=Math.min(W()*.62,H()*.40,460);face(true);await tween(.14,q=>D.pow=q);G.jd=NK.time;await wait(rnd(.8,1.3));if(X.scene!=='9')return;G.jd=0;face(false);D.show=0;tween(.2,q=>D.pow=1-q);U.hush();await wait(.25)}})();
  let sp=0;each(dt=>{if(X.scene!=='9')return true;if(G.st!=='play')return false;G.t-=dt;if(G.t<=0){G.t=0;hud();G.st='end';return true}const h0=Math.ceil(G.t);if(h0!==G.h0){G.h0=h0;hud();if(h0<=5)sfx('tick',5-h0)}
    /* 見られているときに動いていたら、最初から */
    if(G.jd&&NK.time-G.jd>.20&&G.hold&&!G.caught){G.caught=1;G.miss++;G.n=Math.max(0,G.n-3);hud();sfx('punch');NK.cam.shake=.7;float(V(-.4,.15,2.6),'見つかった！ −3','bad');for(const r of R){const k=c[r.n];thaw(k);k.face('shock');k.hopUp(.5,.4);k.moving=0;r.hit=1;wait(.5).then(()=>{if(X.scene==='9'&&G.st==='play'){F.poof(k.root.position.x,.5,k.root.position.z,3,{size:.5,life:.5});s0(r)}})}}
    if(!G.hold)G.caught=0;const go=G.hold&&!G.caught;if(go){sp+=dt;if(sp>.26){sp=0;sfx('step')}}
    for(const r of R){if(r.hit)continue;const k=c[r.n];if(go){thaw(k);k.root.rotation.z=0;k.moving=2.2;k.pose({alx:-1.2,arx:-1.2,alz:.1,arz:.1});r.x+=r.v*dt*(.9+.08*F.vw()/4.6);k.root.position.x=r.x;if(r.x>hx()-.98){r.hit=1;G.n+=r.p;G.got++;hud();sfx('koto',Math.min(10,G.got%11));k.moving=0;k.face('happy').pose({alx:-1.7,arx:-1.7});k.hopUp(.3,.3);float(k.headPos(.6),r.n==='kuro'?'タッチ！ +4':'タッチ！ +3',r.n==='kuro'?'gold':'');F.spark(r.x+.4,1.1,r.z+.2,10,{sp:1.6,g:3});wait(.55).then(()=>{if(X.scene==='9'&&G.st==='play')s0(r)})}}else{freeze(k);k.root.rotation.z=0}}return false});
  await NK.until(()=>G.st==='end');U.hold=null;U.show('hud',false);U.show('skip2',false);U.hush();ban('');sfx('clap');U.caption('そこまで！');await wait(1.1);U.caption('');
  X.scene='10';U.$('words').replaceChildren();all().forEach(q=>q.frz=0);calm();F.reset();F.setWords(NK.card.big());F.full();for(const n in HOME)put(n,...HOME[n],.80).face('happy');hops(.35,.4);A.duck(.5,1.2);const rk=RANK.find(r=>G.n>=r[0]);let best=0;try{best=+localStorage.getItem('bj-best')||0;if(G.n>best)localStorage.setItem('bj-best',G.n)}catch(e){}U.$('rn').textContent=G.n+'点！';U.$('rk').textContent=rk[1];U.$('rw').textContent='見回りの背中に、'+G.got+'回タッチ。'+(G.miss?'\n見つかったのは、'+G.miss+'回。':'\n一度も、見つかりませんでした。');U.$('rb').textContent=G.n>best&&best>0?'自己最高です！':best>0?'これまでの最高　'+Math.max(best,G.n)+'点':'';panel(.1,4.3,.7);await wait(.6);U.show('res',true);await say(c.boss,rk[2],2.6);X.free=true;pets()};
X.jump={s2:()=>{reset();X.s2()},s3:()=>{reset();D.on=true;D.full=0;D.show=1;D.pow=1;D.amb=.34;F.set('koba');posts();setCar(0);X.s3(0)},s4:()=>{reset();X.s4()},menu:()=>void X.menu(),after:()=>void X.after(),game:()=>void X.game(),letter:()=>void X.letter(true)};
}
