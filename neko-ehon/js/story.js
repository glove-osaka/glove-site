/* 第1話『金のさかなと、ちいさなうそ』 */
'use strict';
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,V=(x,y,z)=>new T.Vector3(x,y,z);
const t=NK.t,X=NK.story={i:-1},B=NK.B,$=i=>document.getElementById(i);let U,A,c;const sfx=(...a)=>A.sfx(...a),CS=.90;
const NM=X.NM={boss:'くろキジ',chatora:'ちゃトラ',kuro:'くろねこ',shiro:'しろねこ',mike:'みけ',hachi:'ハチワレ',sabi:'サビねこ',siam:'シャム',saba:'サバトラ',hai:'はいいろ',chashiro:'ちゃしろ',koge:'こげちゃ'};
const VO={boss:.80,chatora:.92,kuro:.72,shiro:1.2,mike:1.05,hachi:1.42,sabi:.62,siam:1.26,saba:.76,hai:.9,chashiro:.98,koge:1.12};
const M=X.M={tome:null};
X.setup=()=>{U=NK.ui;A=NK.audio;c=NK.cats};
/* 受け取る人の呼び方 */
const na=X.na=()=>{const d=NK.card.data;return d.r?NK.card.honor(d.r).replace(/\s/g,''):NK.card.minna()?t('みんな'):t('あなた')};

/* ── 猫をならべる・立たせる・たたむ ── */
const all=()=>Object.values(c);
const calm=()=>all().forEach(k=>{k.act='';k.look=null;k.moving=0;k.moveId=(k.moveId||0)+1;k.pose(null).face('normal').snap();k.rate=12;k.on=false;k.mie=0;k.kick=0;k.nuke=0;k.fold=0;k.sc=CS;k.blob.visible=true;k.root.rotation.set(0,0,0);k.tiltG.rotation.set(0,0,0);k.tiltG.position.set(0,0,0);if(k.mochi){k.sqG.remove(k.mochi);k.mochi=null}});
const put=(n,x,z,yaw=0,y=0,s=CS,raw)=>{const k=c[n];if(!raw&&Math.abs(x)<3){const p={x,z,y,s};NK.hanasu([p],all().filter(o=>o!==k&&o.on&&!o.nuke&&(o.fold||0)<1.1).map(o=>{const q=o.saki||o.root.position;return{x:q.x,z:q.z,y:o.root.position.y,s:o.sc||CS}}).filter(q=>Math.abs(q.x)<3.1));x=p.x;z=p.z}k.at(x,z,yaw,y);k.sc=s;k.fold=1;k.on=true;k.root.visible=true;k.snap();k.update(.001);k.root.visible=false;return k};
const stand=(L,d=.10)=>Promise.all(L.map((n,i)=>wait(i*d).then(()=>{sfx('pop');const k=c[n];return tween(.55,q=>k.fold=1-q,'back')})));
/* 毎コマ：たたみ具合を形にする */
let ta=0;X.after=()=>{const dt=clamp(NK.time-ta,0,.1);ta=NK.time;NK.hanareru(dt);for(const k of all()){if(!k.on){/* 急に消さず、すっと小さくなって引っこむ */if(k.mie&&(k.kie=(k.kie||0)+dt/.26)<1){const s=k.sc||CS,q=1-k.kie*k.kie;k.root.scale.set(s*(.72+.28*q),s*Math.max(.012,q),s*(.72+.28*q));continue}k.mie=0;k.kie=0;k.root.visible=false;continue}k.kie=0;const f=k.fold||0,s=k.sc||CS,q=1-f,w=s*(.72+.28*clamp(q));/* 前へ倒さず、床からすっと立つ（前の猫に当たらないように） */k.root.rotation.x=0;k.root.scale.set(w,s*Math.max(.012,q),w);k.root.visible=f<.985;k.mie=f<.6?1:0}};
B.onFold=q=>{for(const k of all())if(k.on){k.fold=Math.max(k.fold||0,q);k.root.rotation.y*=1-q}};
/* ページを開く */
const LV={mura:'mura',ike:'ike',yoru:'kage',uwasa:'kage',mori:'yami',tsuki:'kokoro',ike2:'ike',matsuri:'matsuri',oshie:'mura'};
const HIKI={x:0,y:1.75,z:1.6,w:6.2,h:5.4,pitch:.36,yaw:0};
const enter=async(sp,L,ds=CS)=>{U.clear();const first=B.cur===null;all().forEach(k=>{k.look=null;k.act='';k.moveId=(k.moveId||0)+1;k.moving=0});A.music(LV[sp]);shot(HIKI,first?1.9:1.1);if(first)await B.open(sp);else await B.turn(sp);if(L.dan)NK.dan(...L.dan);calm();/* 重ならない場所へ、そろえて置く */{const Q=L.filter(a=>Math.abs(a[1])<3).map(a=>({a,x:a[1],z:a[2],y:a[4]||0,s:a[5]||ds}));if(!L.dan)NK.hanasu(Q);Q.forEach(q=>{q.a=q.a.slice();q.n=q.a[0]});L=L.map(a=>{const q=Q.find(q=>q.n===a[0]);if(!q)return a;const b=a.slice();b[1]=q.x;b[2]=q.z;return b})}L.forEach(a=>put(a[0],a[1],a[2],a[3]||0,a[4]||0,a[5]||ds,1));const p=B.rise();await wait(.35);stand(L.map(a=>a[0]));await p};
/* 話す：口を動かして、「つぎへ」を待つ */
const say=async(n,tx,o={})=>{const k=c[n],b=t(tx,o.v);if(o.f)k.face(o.f);if(o.m!==0)sfx('meow',o.p||VO[n],o.d||.38,o.q?'q':'meow');let go=true;const end=NK.time+Math.min(2.6,tx.length*.09+.3);const st=each(()=>{k.P.mouth=go&&NK.time<end?.12+.45*Math.abs(S(NK.time*15)):0;return !go});await U.say(k,t(NM[n]),b,o);go=false;k.P.mouth=0};
const read=(s,v)=>U.read(t(s,v)),guide=(s,v)=>U.guide(t(s,v));
const lookAll=(L,v)=>L.forEach(n=>c[n].look=v);
const hop=(n,h=.35,d=.36)=>c[n].hopUp(h,d);
const add=(o,x,y,z)=>{o.position.set(x,y,z);o.traverse(m=>m.userData.keep=1);B.G.add(o);return o};

/* ── 光・しぶき・星 ── */
const burst=(x,y,z,n=16,cols=['#ffe08a','#fff6d8'],sp=1.7,g=2.4)=>{const L=[];for(let i=0;i<n;i++){const s=NK.glow(cols[i%cols.length],rnd(.16,.36),1);s.position.set(x,y,z);const a=rnd(6.28),b=rnd(-.3,1.2);s.v=V(Math.cos(a)*sp*rnd(.4,1),b*sp+.6,S(a)*sp*rnd(.3,.8));B.G.add(s);L.push(s)}let t=0;const id=NK.run();each(dt=>{t+=dt;for(const s of L){s.v.y-=g*dt;s.position.addScaledVector(s.v,dt);s.material.opacity=Math.max(0,1-t/1.1)}if(t>1.1){L.forEach(s=>B.G.remove(s));return true}})};
const splash=(x,z,big=1)=>{sfx('splash');const m=new T.MeshStandardMaterial({color:'#bfeaf6',roughness:.1,transparent:true,opacity:.9}),q=new T.SphereGeometry(.06,8,6),L=[];for(let i=0;i<22;i++){const o=new T.Mesh(q,m);o.position.set(x,.05,z);const a=rnd(6.28);o.v=V(Math.cos(a)*rnd(.3,1.3)*big,rnd(1.6,3.4)*big,S(a)*rnd(.2,.8)*big);o.scale.setScalar(rnd(.5,1.4));B.G.add(o);L.push(o)}const R=[0,.18,.36].map(d=>{const r=new T.Mesh(new T.RingGeometry(.90,1,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthWrite:false}));r.position.set(x,.03,z);r.d=d;B.G.add(r);return r});let t=0;each(dt=>{t+=dt;for(const o of L){o.v.y-=7.5*dt;o.position.addScaledVector(o.v,dt);if(o.position.y<0)o.visible=false}for(const r of R){const k=clamp((t-r.d)/1.2);r.scale.setScalar(.1+k*1.3*big);r.material.opacity=k>0?(1-k)*.7:0}if(t>1.8){[...L,...R].forEach(o=>B.G.remove(o));return true}})};
/* 物を弧を描いて動かす */
const fly=(o,x,y,z,h=1,d=.7,spin=0)=>{const a=o.position.clone(),r=o.rotation.z;return tween(d,(k,t)=>{o.position.set(mix(a.x,x,t),mix(a.y,y,t)+h*4*t*(1-t),mix(a.z,z,t));o.rotation.z=r+spin*t},'lin')};
/* 茶トラが、にぼしを胸にかかえる */
const kakaeru=(k,f)=>{k.sqG.add(f);f.position.set(0,.70,.56);f.rotation.set(.1,0,.12);k.mochi=f;k.pose({alx:-1.35,arx:-1.35,alz:-.32,arz:-.32})};
const oyako=(k,x,z,y=0)=>{/* ひなどり三羽 */return[-.34,0,.34].map((d,i)=>{const h=B.hina();add(h,x+d,y,z+(i===1?.12:0));h.scale.setScalar(.01);wait(.5+i*.12).then(()=>tween(.4,q=>h.scale.setScalar(1.12*q+.01),'back'));B.fx.push((dt,t)=>{h.rotation.z=S(t*(X.furu?7:3)+i)*(X.furu?.07:.05);h.position.y=y+Math.abs(S(t*3.2+i*1.1))*(X.furu?.01:.05)});return h})};

/* ━━━ ページ ━━━ */
const P=X.P=[
{n:'むかし むかし',async f(){
  await enter('mura',[['sabi',0,3.0]]);
  const s=c.sabi;s.look=NK.camera.position;shot({x:0,y:1.35,z:2.6,w:3.9,h:3.3,pitch:.22},1);
  await say('sabi','むかし むかしの ことじゃ。',{f:'happy'});s.face('normal');
  if(NK.card.made)await say('sabi','これは、{na}に\nおくられた おはなしじゃよ。',{v:{na:na()}});
  await say('sabi','ねこの むらに、なかよしの\nろっぴきが おったそうな。');
  tween(.4,k=>s.fold=k);sfx('paper');shot(HIKI,1);await wait(.4);s.on=false;
  const L=[['kuro',-2.15,1.55,.2],['boss',-.72,1.45,.05],['mike',.72,1.45,-.05],['hachi',2.15,1.55,-.2],['chatora',-1.50,2.85,.2],['shiro',1.50,2.85,-.2]];L.forEach(a=>put(...a));await stand(L.map(a=>a[0]),.13);
  const z=B.zaru(),n=B.sakana('nibo',.62);add(n,.05,.22,3.75).rotation.set(-.35,0,.10);n.visible=false;add(z,0,.72,3.75).rotation.x=PI;z.scale.setScalar(.01);tween(.5,k=>z.scale.setScalar(1.12*k+.01),'back');sfx('pop');const N=L.map(a=>a[0]);lookAll(N,V(0,.4,3.7));
  await read('ふゆの はじめの、ゆうがた。\nみんな、おなかが ぺこぺこです。');sfx('guu');N.forEach((k,i)=>wait(i*.07).then(()=>hop(k,.10,.25)));
  guide('きょうの ごはんは、なにかな？\nざるを さわって、あけてみてね。');shot({x:0,y:1.25,z:2.6,w:5.7,h:4.2,pitch:.34},.9);
  await U.pick([{pos:()=>V(0,.5,3.8),r:110}]);n.visible=true;sfx('whoosh');await fly(z,1.75,.36,4.05,.7,.7,0);sfx('thud');burst(0,.4,3.8,12);
  await tween(.4,k=>n.scale.setScalar(.62*(1+.25*S(k*PI))));N.forEach(k=>c[k].face('shock'));sfx('ting',2);
  await say('hachi','えーっ！\nにぼしが、いっぴき だけ！？',{f:'shock'});
  await say('mike','ろっぴきで わけますと、\nはんくち ずつ です。',{f:'flat'});N.forEach(k=>c[k].face('normal'));
  await say('boss','ちいさくても、わけあう。\nそれが、うちの きまりや。');
  await say('chatora','ほな わい、いけの みずで\nきれいに あろうて くるわ！',{f:'happy'});hop('chatora');
  await read('ちゃトラは、にぼしを もって\nでかけて いきました。');
}},
{n:'いけの はし',async f(){
  await enter('ike',[['chatora',-2.15,3.02,.7,B.hashi(-2.15)]]);const k=c.chatora,f=B.sakana('nibo',.52);kakaeru(k,f);
  /* ひっぱる紙 */const[cv,g]=NK.cv(512,160);g.fillStyle='#fff6df';g.fillRect(0,0,512,160);g.strokeStyle='#c8372f';g.lineWidth=10;g.strokeRect(12,12,488,136);g.fillStyle='#c8372f';g.font='600 62px "NK Klee",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t('ひっぱる'),200,84,320);g.beginPath();g.moveTo(380,40);g.lineTo(470,80);g.lineTo(380,120);g.fill();
  const tab=new T.Mesh(new T.BoxGeometry(1.75,.05,.62),[0,0,1,0,0,0].map(q=>new T.MeshStandardMaterial(q?{map:NK.tex(cv),roughness:.9}:{color:'#efe0bd',roughness:.9})));tab.castShadow=true;add(tab,-1.75,.05,4.45);
  await read('みんなの だいじな にぼしです。\nおとさないように、そーっと、そーっと。');
  guide('したの かみを、みぎへ ひっぱって\nちゃトラを あるかせてね。');U.hint(()=>tab.position.clone().add(V(.1,.1,0)),'drag');
  let p=0,g2=0,bb=0;k.face('wide');const ppx=()=>innerWidth*.62;
  U.drag=(x,y,m,dx)=>{if(m===1&&dx>0){g2=Math.min(1,g2+dx/ppx());U.hint(null)}};U.act=()=>{g2=Math.min(1,g2+.12);U.hint(null)};
  await until(dt=>{const o=p;p+=clamp(g2-p,0,dt*.42);const x=mix(-2.15,.55,p);k.root.position.set(x,B.hashi(x),3.02);k.moving=p-o>.0005?1.7:0;tab.position.x=mix(-1.75,1.75,p);if(p-o>.0005&&Math.floor(p*16)!==Math.floor(o*16))sfx('step');if(p>.5&&!bb){bb=1;U.bubble(k,t(NM.chatora),t('……ええ におい やなあ。'));k.face('happy');sfx('sniff')}if(p>.8&&bb===1){bb=2;U.hush();k.face('normal')}return p>.985});
  U.drag=U.act=null;U.hint(null);k.moving=0;tab.visible=true;
  /* つるっ */sfx('slip');k.face('shock').pose({alx:-2.4,arx:-2.4,alz:.6,arz:.6});k.sqG.remove(f);k.mochi=null;B.G.add(f);f.position.set(.75,1.35,3.2);f.scale.setScalar(.5);NK.cam.shake=.5;hop('chatora',.4,.4);U.bubble(k,t(NM.chatora),t('ああっ！'),{k:'big'});shot({x:.3,y:1.2,z:2.4,w:4.6,h:3.8,pitch:.34},.8);await fly(f,.55,-.1,2.15,.7,.75,5);f.visible=false;splash(.55,2.15);await wait(.7);
  U.hush();k.turn(2.75,.4);k.pose(null).face('sad');
  await read('ぽちゃん！\nにぼしは、いけに おちて しまいました。');
  await say('chatora','どないしよ……。\nみんなの、にぼしが……。',{f:'sad',up:.85});
}},
{n:'いけの ぬし',async f(){
  if(B.cur!=='ike'){await enter('ike',[['chatora',.55,3.02,2.75,B.hashi(.55)]])}
  U.clear();const k=c.chatora,s=c.siam;k.pose(null).face('sad');A.music('nushi');B.light(B.LT.fushigi,1.6);shot({x:.0,y:1.55,z:2.0,w:5.0,h:4.4,pitch:.26},1.4);sfx('grow');
  k.go(-1.35,3.02,1.4,1.95);const wk=each(()=>{k.root.position.y=B.hashi(k.root.position.x);return false});await read('すると、みずが ぼうっと ひかって……');wk();k.root.position.y=B.hashi(k.root.position.x);
  put('siam',.45,1.55,-.18,-2.2,1.0);s.fold=0;s.blob.visible=false;s.pose({alx:-.5,arx:-.5,alz:.5,arz:.5}).face('sleep').snap();s.hago.visible=true;k.face('shock');hop('chatora',.25);splash(.45,1.9,.9);sfx('sparkle');await tween(1.5,q=>s.root.position.y=mix(-2.2,.10,q),'out');B.fx.push((dt,t)=>{if(s.up!==0)s.root.position.y=.10+S(t*1.4)*.05});s.up=1;s.face('normal');s.look=k.headPos(0);burst(.45,1.8,2,18,['#bfefff','#fff']);
  await say('siam','ごきげんよう。\nわたくし、この いけの ぬしですの。');
  const kin=B.sakana('kin',.01);add(kin,1.35,1.3,2.5);kin.rotation.set(0,-.25,.1);const gl=NK.glow('#ffd76a',2.2,.6);kin.add(gl);s.pose({arx:-1.5,arz:.5});sfx('chime');await tween(.9,q=>kin.scale.setScalar(.95*q+.01),'back');B.fx.push((dt,t)=>{if(kin.f)return;kin.position.y=1.3+S(t*1.7)*.07;kin.rotation.y=-.25+S(t*1.1)*.3});burst(1.35,1.4,2.7,20);
  await say('siam','あなたが おとしたのは、\nこの きんの さかな かしら？',{q:1});
  k.look=kin;k.face('wide');await read('ぴかぴかで、おおきな おおきな さかな！\nこれなら みんな、\nおなか いっぱいに なれます。');
  const a=await U.choice(t('ちゃトラに、なんて いう？'),[t('「ちがうよ」って いおう'),t('もらっちゃおう！')]);M.tome=a===0;save();
  if(a===0){await say('chatora','せ、せやな。\nち……ち……ちが……',{f:'sad'});sfx('guu');U.bubble(k,'',t('ぐうう〜〜……'),{k:'big'});NK.cam.shake=.3;await wait(1.5);U.hush();await say('chatora','は、はい！\nそれです！ わいのです！',{f:'shock'});await read('おなかの むしに、まけて しまいました。')}
  else{sfx('guu');await wait(.5);await say('chatora','は、はい！\nそれです！ わいのです！',{f:'shock'})}
  s.face('flat').pose({arx:0,arz:.12});s.look=null;B.light({...B.LT.fushigi,hi:.42,ki:.42,mi:.6,bg:'#071420'},1);sfx('bigbell');await wait(.5);
  await say('siam','……そう。\nうそを、ついたのね。',{f:'sad'});await say('siam','では、なにも\nおかえし できませんわ。');
  kin.f=1;s.up=0;splash(1.35,2.4,.7);const y=s.root.position.y;await tween(1.1,q=>{s.root.position.y=mix(y,-2.3,q);kin.position.y=mix(1.3,-.9,q)},'in');s.on=false;kin.visible=false;splash(.45,1.8,.8);await wait(.3);
  await read('きんの さかなも、にぼしも、\nぶくぶく しずんで いきました。');
}},
{n:'ちいさな うそ',async f(){
  await enter('yoru',[['kuro',-2.62,1.6,.4],['boss',-1.35,1.45,.3],['mike',2.4,1.7,-.4],['shiro',1.35,1.45,-.3],['hachi',1.75,3.0,-.8]]);const N=['kuro','boss','mike','shiro','hachi'],k=put('chatora',-3.6,3.0,1.57);k.fold=0;k.face('sad');lookAll(N,k.root);await k.go(-.55,2.9,1.6,.5);
  hop('hachi');await say('hachi','おかえりー！\nねえ、にぼしは？',{f:'happy',q:1});N.forEach(n=>c[n].face('normal'));
  shot({x:-.4,y:1.4,z:2.6,w:4.2,h:3.6,pitch:.26},1);sfx('heart',2);await read('ちゃトラの むねが、\nどきん、どきんと なりました。');
  k.look=NK.camera.position;await say('chatora','カ……カラスや！',{f:'shock'});await say('chatora','カラスに、とられたんや！',{f:'shock',k:'big'});sfx('kaa');k.look=null;
  /* うそのかげ */const[cv,g]=NK.cv(128,128);const q=g.createRadialGradient(64,64,8,64,64,62);q.addColorStop(0,'rgba(20,10,40,.95)');q.addColorStop(.7,'rgba(20,10,40,.6)');q.addColorStop(1,'rgba(20,10,40,0)');g.fillStyle=q;g.fillRect(0,0,128,128);const kg=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:NK.tex(cv),transparent:true,depthWrite:false}));add(kg,-.55,.9,2.2);tween(1.4,v=>{kg.scale.set(.4+v*1.9,.4+v*2.6,1);kg.position.y=.6+v*.8});sfx('grow');
  k.face('sad');await read('ほんとうの ことは、\nいえませんでした。');
  c.boss.go(-1.72,2.72,1.6,1.1);await wait(.7);await say('boss','そうか……。\nけがは、なかったか？');k.face('sad').pose({hp:.25});
  await say('shiro','ぶじなら、それで いいのよ。',{f:'happy'});
  sfx('sob');await read('やさしく されて、ちゃトラの むねは\nちくりと いたみました。');
}},
{n:'うわさ',async f(){
  await enter('uwasa',[['hachi',-2.1,3.0,.3],['chashiro',.05,2.55],['saba',2.1,3.0,-.3]]);const R=B.ref;
  await read('うそは、ひとりで あるきだします。');
  const L=['hachi','chashiro','saba'],W=[['カラスが、おさかなを\nとったんだって！','shock',.34],['カラスがね、おさかなを\nさんびきも とったんだって〜。','wide',.62],['なにっ！\nひゃっぴき とっただと！？','angry',1]];
  for(let i=0;i<3;i++){const n=L[i];guide(i?'つぎは、だれに つたわるかな？':'ハチワレを さわってみてね。');await U.pick([{pos:()=>c[n].headPos(0),r:90}]);if(i)c[L[i-1]].look=c[n].root;c[n].look=NK.camera.position;hop(n,.3);R.kage.to(W[i][2]);sfx(i===2?'boom':'grow');if(i===2)NK.cam.shake=.8;await say(n,W[i][0],{f:W[i][1],k:i===2?'big':''});c[n].look=null}
  sfx('kaa');lookAll(L,V(-.35,2.6,.4));await read('いっぴきの にぼしが、いつのまにか\nひゃっぴきに なって しまいました。');
  await say('saba','わるい カラスめ！\nおれが、つかまえて やるぜ！',{f:'angry'});
  await read('カラスは、なにも していないのに。');
}},
{n:'まっくらな もり',async f(){
  X.furu=true;await enter('mori',[['saba',-2.35,3.6,.5],['chatora',2.35,3.6,-.5]]);const R=B.ref,l=R.cho,k=c.koge;l.visible=true;B.lamp.intensity=0;tween(1,q=>B.lamp.intensity=2.7*q);sfx('lamp',3);const pre=NK.pad.bottom;
  await read('その よる。むらの みはりは、\nカラスを さがしに もりへ いきました。');
  let got=0;const msg=()=>guide('ちょうちんを ゆびで うごかして、\nくろい はねを さがしてね。（あと {n}まい）',{n:3-got});msg();U.hint(()=>l.position.clone(),'drag');
  const tg=l.position.clone();const mv=(x,y)=>{const v=NK.unproject(x,y-34,3.1);tg.set(clamp(v.x,-2.9,2.9),clamp(v.y,.35,3.6),3.1);U.hint(null)};U.drag=(x,y,m)=>{if(m<2)mv(x,y)};U.act=()=>{const h=R.hane.find(h=>!h.ok);if(h){const p=NK.project(h.position);mv(p.x,p.y+34)}};let tm=0;
  await until(dt=>{l.position.lerp(tg,1-Math.exp(-9*dt));tm+=dt;const a=NK.project(l.position);let g=0;R.hane.forEach((h,i)=>{if(h.ok)return;const b=NK.project(h.position),d=Math.hypot(a.x-b.x,a.y-b.y);h.m.emissiveIntensity=clamp(1.5-d/90,0,1.1)+(tm>14?.35+.3*S(NK.time*4):0);h.t=d<62?(h.t||0)+dt:0;if(h.t>.28){h.ok=1;got++;tm=0;sfx('find');burst(h.position.x,h.position.y,h.position.z+.2,14,['#aab6ff','#fff']);const s0=h.scale.x;tween(.7,q=>{h.scale.setScalar(s0*(1+.7*S(q*PI))*(1-q*.999));h.rotation.y=q*6}).then(()=>h.visible=false);if(got<3)msg()}});return got>=3});U.drag=U.act=null;U.hint(null);await wait(.6);
  tween(1.2,q=>{l.position.set(mix(tg.x,1.15,q),mix(tg.y,1.75,q),mix(3.1,2.6,q))});B.light({...B.LT.yami,hi:.52,ki:.42,mi:.5},1.4);shot({x:0,y:1.35,z:2.0,w:5.2,h:4.2,pitch:.26},1.4);await read('がさがさっ。\nきの かげに、だれか います！');
  put('koge',.1,1.35,0,.22,.86);k.face('sad').pose({alx:-.6,arx:-.6,hp:.12}).snap();stand(['koge']);oyako(k,.1,2.0,.34);sfx('kaa');await wait(1);
  c.saba.go(-1.55,2.9,2,.75);await say('saba','みつけたぞ！\nさかな どろぼう！',{f:'angry',k:'big'});k.face('shock');
  await say('koge','あ、あの……わたし、\nなにも とって いません。',{f:'sad'});await say('koge','ひなたちと、ずっと\nここに いました……。',{f:'sad'});
  shot({x:.1,y:.95,z:2,w:3.0,h:2.5,pitch:.24},1.2);sfx('sob');await read('ちいさな ひなたちが、\nぶるぶる ふるえて います。');
  shot({x:1.6,y:1.15,z:3,w:3.4,h:2.8,pitch:.22},1.1);c.chatora.face('sad');sfx('heart',3);await say('chatora','（ちがう……。\nわるいのは、カラスや ない。）',{f:'sad',m:0,k:'omou'});await say('chatora','（わるいのは……。）',{f:'sad',m:0,k:'omou'});X.furu=false;
}},
{n:'ほんとうの こと',async f(){
  await enter('tsuki',[['kuro',-2.12,1.05,.4,0,.78],['boss',-1.18,1.05,.3,0,.78],['mike',-.25,1.05,.2,0,.78],['shiro',-2.46,3.2,.6,0,.78],['hachi',-1.46,2.95,.5,0,.78],['saba',-.44,3.02,.8,0,.78],['koge',2.2,1.7,-.7,0,.78],['chatora',.95,3.2,-1.2,0,.80]]);
  const k=c.chatora,G=c.koge;X.furu=true;G.face('sad').pose({alx:-.6,arx:-.6});k.face('sad');const H=oyako(G,2.2,2.55);const N=['kuro','boss','mike','shiro','hachi','saba'];lookAll(N,V(2.2,1,1.8));c.saba.face('angry');
  await say('saba','さあ、いっしょに きて もらうぜ！',{f:'angry'});
  shot({x:.95,y:1.05,z:3.0,w:3.2,h:2.8,pitch:.36},1.1);k.turn(.05,.5);sfx('heart',3);
  await read('ちゃトラは、ほんとうの ことを\nいいたい。でも、こわい。');
  guide('ちゃトラの むねに ゆびを おいて、\nゆうきを わけて あげてね。（ながく おす）');const ch=()=>k.headPos(-.72),gw=NK.glow('#ff9a5a',.01,.9);B.G.add(gw);U.hint(ch,'hold');let on=0,v=0,hb=0;U.drag=(x,y,m)=>{if(m===0||m===1){const p=NK.project(ch());on=Math.hypot(p.x-x,p.y-y)<150?1:0}else on=0};U.act=()=>{on=2;wait(2.4).then(()=>on=0)};
  await until(dt=>{v=clamp(v+(on?dt/2.1:-dt*.35));$('ring').style.setProperty('--p',v);$('ring').classList.toggle('osu',!!on);gw.position.copy(ch()).add(V(0,0,.55));gw.scale.setScalar(.2+v*3.2+.12*S(NK.time*9)*v);if(on&&(hb-=dt)<0){hb=.62-v*.2;sfx('lamp',Math.floor(v*7))}k.P.hp=.25*(1-v);if(v>.5)k.face('normal');return v>=1});U.drag=U.act=null;U.hint(null);$('ring').style.setProperty('--p',0);
  burst(.95,1.1,3.8,30,['#ffb06a','#ffe08a'],2.4);sfx('chime');tween(1,q=>gw.material.opacity=.9*(1-q));shot(HIKI,.8);k.moveId++;N.forEach(n=>c[n].look=k.root);G.look=k.root;
  k.go(1.42,2.66,3.2,-.9);NK.cam.shake=.4;await say('chatora','まって くれ！！',{f:'angry',k:'big'});
  await say('chatora','うそ ついたんは……\nわいや！',{f:'sad',k:'big'});N.forEach(n=>c[n].face('shock'));G.face('wide');
  await say('chatora','にぼしは、わいが\nいけに おとしたんや。',{f:'sad'});await say('chatora','カラスは、なんも わるない。\nほんまに……ごめんなさい！',{f:'sad'});k.pose({lx:.5,hp:.35});
  A.duck(.15);await read('もりが、しーんと なりました。');A.duck(1);
  N.forEach(n=>c[n].face('normal'));X.furu=false;c.boss.go(.56,1.72,1.3,.5);await wait(1);await say('boss','……よう いうた。\nこわかったやろ。');k.pose({lx:0,hp:0}).face('wide');
  await say('boss','じつは、わしも いわな あかん。\n「ねてへん」いうたけど……ねとった。',{f:'flat'});sfx('snore');await wait(.4);sfx('pop');
  /* みんなのむねの、ちいさなうそ */const Q={kuro:['……おばけの こえ。\nあれ、おれだ。','flat'],shiro:['おはなの つぼ、かぜが\nわったんじゃ ないの。わたしなの。','sad'],mike:['けいさんは まちがえないと\nいいましたが……きのう まちがえました。','flat'],hachi:['ぼく、かけっこで ちょっとだけ\nさきに はしったんだ！','shock']};
  const st={};for(const n in Q){const o=new T.Group();const m=new T.Mesh(new T.DodecahedronGeometry(.11,0),new T.MeshStandardMaterial({color:'#1b1530',roughness:.35,emissive:'#5a3aa0',emissiveIntensity:.5}));m.castShadow=true;o.add(m);o.gl=NK.glow('#b79aff',.9,.55);o.add(o.gl);B.G.add(o);o.m=m;st[n]=o}
  const stop=each(()=>{for(const n in st)if(!st[n].go){st[n].position.copy(c[n].headPos(1.02)).add(V(0,.05*S(NK.time*2.2),.12));st[n].gl.material.opacity=.35+.3*S(NK.time*4);st[n].m.rotation.y=NK.time*1.5}return false});
  let rest=Object.keys(Q);while(rest.length){rest.length===4?guide('みんなの むねにも、ちいさな うそが。\nひかる いしを さわってみてね。'):guide('のこりの いしも、さわってね。（あと {n}つ）',{n:rest.length});const i=await U.pick(rest.map(n=>({pos:()=>st[n].position.clone(),r:60}))),n=rest[i],o=st[n];rest.splice(i,1);o.go=1;c[n].look=NK.camera.position;await say(n,Q[n][0],{f:Q[n][1]});c[n].face('happy');sfx('ting',4-rest.length+2);o.m.visible=false;o.gl.material.color.set('#ffe9a0');o.gl.material.opacity=1;burst(o.position.x,o.position.y,o.position.z,10);const px=(4-rest.length-2.5)*1.2;fly(o,px,4.25,.35,.4,1.4)}
  stop();await read('ちいさな うそは、ほしに なって\nそらへ のぼって いきました。');
  await say('saba','おれも、たしかめも しねえで\nどなっちまった。わるかった！',{f:'sad'});
  const A6=['boss','hachi','saba','kuro','shiro','mike'];lookAll([...A6,'chatora'],G.root);guide('カラスに、いっしょに あたまを さげよう。\n「ごめんなさい」と いって、さわってね。');await U.pick([{pos:()=>G.headPos(0),r:140}]);[...A6,'chatora'].forEach(n=>{c[n].look=null;const p=c[n].root.position;c[n].turn(Math.atan2(G.root.position.x-p.x,G.root.position.z-p.z+.9),.3);c[n].pose({lx:.46,hp:.40}).face('sleep')});for(const n of['hachi','shiro','boss'])sfx('meow',VO[n],.6);U.bubble(k,t('みんな'),t('ごめんなさい！！'),{k:'big'});await wait(2);U.hush();
  [...A6,'chatora'].forEach(n=>c[n].pose({lx:0,hp:0}).face('normal'));G.pose({alx:0,arx:0});
  await say('koge','……いって くれて、\nありがとう ございます。',{f:'happy'});H.forEach(h=>burst(h.position.x,.5,h.position.z,5));await say('koge','ほんとうの ことって、\nあったかいですね。',{f:'happy'});
}},
{n:'もういちど、いけへ',async f(){
  await enter('ike2',[['chatora',-.85,3.02,1.9,B.hashi(-.85)],['boss',-2.05,3.02,1.55,B.hashi(-2.05)],['hachi',1.95,3.02,-1.8,B.hashi(1.95)]]);const k=c.chatora,s=c.siam,b=c.boss;
  await read('つぎの あさ。\nちゃトラは、もういちど いけへ いきました。');k.turn(2.0,.3);
  await say('chatora','いけの ぬしさーん！\nきのうは、うそついて すんませんでした！',{f:'sad'});
  B.light({...B.LT.fushigi,hi:.86,ki:1.1,mi:.5,bg:'#2a5468'},1);sfx('sparkle');put('siam',.45,1.55,-.15,-2.2,1.0);s.fold=0;s.blob.visible=false;s.pose({alx:-.5,arx:-.5,alz:.5,arz:.5}).face('normal').snap();splash(.45,1.9,.9);await tween(1.3,q=>s.root.position.y=mix(-2.2,.10,q),'out');shot({x:0,y:1.6,z:2.0,w:5.4,h:4.4,pitch:.28},1);s.look=k.headPos(0);
  k.turn(1.9,.3);await say('chatora','わいが おとしたんは、\nちいさい ちいさい にぼしです！',{f:'normal'});
  await say('siam','……よく、いいに きましたわね。',{f:'happy'});s.face('normal');
  const kin=B.sakana('kin',.01),gin=B.sakana('gin',.01);add(kin,1.55,1.55,2.4);add(gin,-.65,1.95,2.1);kin.rotation.y=-.2;gin.rotation.y=.2;kin.add(NK.glow('#ffd76a',2,.5));gin.add(NK.glow('#cfe6ff',2,.45));sfx('chime');tween(.8,q=>{kin.scale.setScalar(.85*q+.01);gin.scale.setScalar(.80*q+.01)},'back');let fl=1;B.fx.push((dt,t)=>{if(fl){kin.position.y=1.55+S(t*1.7)*.06}gin.position.y=1.95+S(t*1.5+1)*.06});
  await say('siam','しょうじきな ごほうびに、\nきんも ぎんも、さしあげますわ。',{f:'happy'});
  guide('きんの さかなを さわって、\nくろキジに あじみを して もらおう。');await U.pick([{pos:()=>kin.position.clone(),r:80}]);fl=0;b.turn(.55,.3);b.face('hunt');sfx('fly');const hb=()=>b.headPos(-.12);const e=hb();await fly(kin,e.x+.52,e.y,e.z+.55,.5,.8,0);kin.rotation.y=PI*.0;b.P.mouth=1;await wait(.35);sfx('clang');NK.cam.shake=.8;b.face('shock');burst(e.x+.3,e.y,e.z+.7,14);U.bubble(b,'',t('カチーン！！'),{k:'big'});b.hopUp(.25,.3);await wait(1.3);U.hush();
  await say('boss','かたっ！ はが おれるわ！',{f:'angry'});await say('boss','きんは……\nたべられへんな。',{f:'flat'});
  ['boss','chatora','hachi'].forEach((n,i)=>{c[n].face('happy');wait(i*.12).then(()=>hop(n,.22))});sfx('meow',1.4,.3);await read('みんなは、かおを みあわせて\nぷっと ふきだしました。');fly(kin,1.55,1.5,2.4,.4,.8);k.turn(1.9,.3);
  await say('chatora','ぬしさん。わいらの にぼし、\nかえして もらえまっか。',{f:'normal',q:1});s.face('wide');await wait(.3);
  await say('siam','まあ！ きんより、\nにぼしが いいだなんて！',{f:'happy'});sfx('meow',1.5,.7);s.hopUp(.12,.3);
  const n=B.sakana('nibo',.5);add(n,.45,.1,2.2);splash(.45,2.2,.6);kin.visible=gin.visible=false;burst(1.55,1.5,2.4,16);burst(-.65,1.9,2.1,12,['#dff0ff','#fff']);const h=k.headPos(-.7);await fly(n,h.x,h.y,h.z+.3,1.3,1,6.28);B.G.remove(n);n.position.set(0,0,0);kakaeru(k,n);sfx('find');k.face('happy');k.turn(.4,.4);
  await read('ちいさな にぼしが、\nちゃんと もどって きました。');
}},
{n:'みんなで わけたら',async f(){
  const FR=['mike','boss','chatora','kuro','shiro','hachi'],BK=['sabi','siam','saba','hai','chashiro','koge'];
  await enter('matsuri',[...BK.map((n,i)=>[n,(i-2.5)*1.0,1.35,0,.66,.74]),...FR.map((n,i)=>[n,(i-2.5)*1.02,2.95,0,0,.78])]);c.siam.hago.visible=true;const all12=[...FR,...BK];all12.forEach(n=>c[n].face('normal'));
  const f=B.sakana('nibo',.6);add(f,0,.30,4.15).rotation.set(-.5,0,.08);const z=B.zaru();add(z,0,.02,4.15);z.scale.set(1.1,.7,1);lookAll(all12,V(0,.4,4.2));
  await read('その よる、むらじゅうの みんなが\nあつまりました。カラスも、いけの ぬしも。');
  await say('mike','じゅうにで わけますと……\nごまつぶ くらいですね。',{f:'flat'});await say('boss','かまへん。ちいさくても、\nわけあう。それが きまりや。',{f:'happy'});
  guide('にぼしを さわって、\nみんなに わけて あげてね。');await U.pick([{pos:()=>V(0,.35,4.2),r:100}]);burst(0,.5,4.3,16);sfx('snap');f.visible=false;
  const geo=[];for(let i=0;i<12;i++){const n=all12[i],q=B.sakana('nibo',.17);add(q,0,.45,4.2);const h=c[n].headPos(-.15);fly(q,h.x,h.y,h.z+.42,.8,.75,6.28).then(()=>{sfx('ting',i%11);B.G.remove(q);c[n].look=null;c[n].face('happy').pose({mouth:0});c[n].act='eat';wait(1.1).then(()=>{c[n].act='';c[n].face('happy')});burst(h.x,h.y,h.z+.4,5)});await wait(.24)}await wait(1.1);
  const last=B.sakana('nibo',.01);add(last,0,.55,4.2);last.add(NK.glow('#ffe9a0',1.6,.6));sfx('chime');await tween(.7,q=>last.scale.setScalar(.55*q+.01),'back');all12.forEach(n=>c[n].look=NK.camera.position);
  guide('さいごの ひとつは、{na}の ぶん！\nさわって、たべてね。',{na:na()});await U.pick([{pos:()=>last.position.clone(),r:110}]);const p=NK.camera.position;await tween(1.4,q=>{last.position.set(0,mix(.55,p.y-.25,q),mix(4.2,p.z-1.6,q));last.scale.setScalar(.55*(1-q*.6))});last.visible=false;sfx('munch');burst(0,1.6,4.6,26);await wait(.9);
  await read('ちいさな ちいさな、ひとくちは……');all12.forEach((n,i)=>wait(i*.06).then(()=>{hop(n,.25);c[n].act='dance'}));sfx('find');
  await read('きんの さかなより、ずっと ずっと\nおいしかったと いうことです。');all12.forEach(n=>c[n].act='');await say('sabi','めでたし、めでたし。',{f:'happy'});
}},
{n:'きょうの たからもの',async f(){
  await enter('oshie',[['hai',0,2.7]]);const h=c.hai;h.look=NK.camera.position;shot({x:0,y:1.55,z:2.2,w:4.4,h:3.8,pitch:.24},1);
  await say('hai','きょうの おはなしの、\nたからものを わたそう。');h.act='write';sfx('paper');await wait(.5);h.act='';U.hush();show('txt',false);
  $('oCall').textContent=M.tome===true?t('いけの まえで、{na}は「ちがうよ」って とめて くれたね。ちゃトラは あとで、その こえを おもいだしたんだよ。',{na:na()}):M.tome===false?t('きんの さかなに どきっと するのは、だれでも おなじ。だいじなのは、そのあと どうするか、だよ。'):t('まちがえた あとに、どうするか。それが いちばん だいじなんだよ。');
  sfx('soft');$('oshie').scrollTop=0;show('oshie');await new Promise(r=>$('oOK').onclick=()=>{sfx('tick',5);r()});show('oshie',false);
  if(NK.card.made)await NK.card.letter();X.menu();
}}];
const show=(i,on=true)=>{$(i).hidden=!on};
/* ── しおり ── */
const save=()=>{try{localStorage.setItem('eh1',JSON.stringify({i:X.i,t:M.tome,g:NK.card.sig}))}catch(e){}};
X.shiori=()=>{try{const o=JSON.parse(localStorage.getItem('eh1')||'null');if(o&&o.i>0&&o.i<P.length&&(o.g||'')===(NK.card.sig||'')){if(typeof o.t==='boolean')M.tome=o.t;return o.i}}catch(e){}return 0};
/* ページ i から読む */
X.go=async i=>{NK.newRun();const run=NK.run();A.duck(1);NK.cam.shake=0;U.clear();X.game=null;show('title',false);show('mokujiB');document.body.classList.remove('asobi');document.body.classList.add('yomu');for(;i<P.length;i++){X.i=i;save();$('nom').textContent=`${i+1}／${P.length}`;await P[i].f();if(run!==NK.run())return}};
X.menu=()=>{NK.newRun();U.clear();X.i=0;save();show('menu');sfx('chime')};
/* ── 表紙 ── */
X.cover=()=>{NK.newRun();U.clear();calm();B.close();A.music('mura');document.body.classList.remove('yomu','asobi');show('mokujiB',false);B.light({...B.LT.hiru,bg:'#4a2c1c'},0);shot({x:0,y:0,z:2.55,w:7.6,h:6.6,pitch:1.18,yaw:0},0);show('title');const n=X.shiori();$('tT').textContent=NK.card.made?t('{na}に、えほんが とどきました',{na:na()}):'';show('tT',NK.card.made);show('tsuzuki',n>0)};
}
