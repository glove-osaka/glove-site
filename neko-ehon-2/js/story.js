/* 第2話『ゆきみちと、いつつのかさ』　北風と太陽 ＋ うさぎとかめ ＋ かさじぞう */
'use strict';
NK.EP={no:2,title:'ゆきみちと、いつつのかさ',title2:'ゆきみちと、\nいつつのかさ',
 music:{yuki:'yuki',sora:'sora',kaze:'kage',kawa:'ike',kinoshita:'kokoro',jizo:'yuki',kaeri:'nushi',ie:'mura',hinode:'hatsu',oshie:'yuki'},
 cover:{col:'#2b4a7c',bg:'#cfe0ef',front:'boss',L:[['hachi',-2.15,-.5],['chatora',2.15,-.5],['kuro',-1.14,-.3],['mike',1.14,-.3],['shiro',0,-.95,.62],['boss',0,.45]],prop:c=>{const g=new THREE.Group();for(let i=0;i<2;i++){const k=NK.kasa();k.position.y=i*.10;g.add(k)}g.position.set(0,.55,.62);g.scale.setScalar(.72);c.sqG.add(g);c.pose({alx:-1.25,arx:-1.25,alz:-.1,arz:-.1});return g}}};
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,H=NK.H,{X,B,M,HIKI,na,put,stand,enter,say,read,guide,lookAll,hop,add,burst,splash,fly,osu,show,V,save,sfx}=H,t=NK.t,$=i=>document.getElementById(i),JZ=NK.JIZO;let c,U,A;
const base=X.setup;X.setup=()=>{base();c=H.c;U=H.U;A=H.A};
const FR=['mike','boss','chatora','kuro','shiro','hachi'];
/* 地蔵をととのえる */
const ishi=(on,kasa=1)=>JZ.forEach((n,i)=>{const k=c[n];if(k.isIshi!==on)k.sugata(on?'ishi':'hare');k.kasa.visible=!!kasa&&i<5;k.muffler.visible=!!kasa&&i===5;k.tomare=false});
const open=async(sp,L)=>{if(c.sabi.tomare!==undefined)JZ.forEach(n=>c[n].tomare=false);B.kaze=0;await enter(sp,L)};
/* かさを胸にかかえる */
const motsu=(k,n)=>{const g=new T.Group();for(let i=0;i<n;i++){const q=NK.kasa();q.position.y=i*.10;g.add(q)}g.scale.setScalar(.70);g.position.set(0,.55,.62);k.sqG.add(g);k.mochi=g;k.pose({alx:-1.25,arx:-1.25,alz:-.1,arz:-.1});return g};
const nuku=k=>{const g=k.mochi,p=new T.Vector3();g.getWorldPosition(p);k.sqG.remove(g);k.mochi=null;B.G.add(g);g.position.copy(p);g.scale.setScalar(.62);k.pose({alx:0,arx:0,alz:.12,arz:.12});return g};
const kumoni=(n,x,y,z,s,yaw)=>{const k=put(n,x,z,yaw,y,s);k.fold=0;k.blob.visible=false;return k};

X.P.push(
{n:'ゆきの むら',async f(){
  await open('yuki',[['boss',0,2.5]]);const b=c.boss;b.look=NK.camera.position;shot({x:0,y:1.3,z:2.6,w:4.3,h:3.6,pitch:.24},1);
  if(NK.card.made)await read('{na}に おくる、\nゆきの よるの おはなしです。',{na:na()});
  await read('むかし むかし。ゆきの ふる むらに、\nかさづくりの くろキジが いました。');
  await read('あしたは おしょうがつ。\nでも、おうちに おもちが ありません。');sfx('guu');b.face('sad');await wait(.4);b.face('normal');
  await say('boss','かさを、いつつ あんだ。\nまちで うれたら、おもちが かえる。');b.go(-1.35,2.3,1.6,.35);
  const K=[[-2.1,.02,3.9],[-.9,.02,4.25],[.35,.02,3.75],[1.35,.02,4.3],[2.35,.02,3.8]].map(([x,y,z],i)=>{const k=NK.kasa();add(k,x,y,z);k.scale.setScalar(.01);wait(.3+i*.12).then(()=>{sfx('pop');tween(.4,q=>k.scale.setScalar(.72*q+.01),'back')});return k});shot({x:0,y:1.2,z:2.8,w:5.8,h:4.3,pitch:.36},1);await wait(1.1);
  let L=K.slice(),n=0;const px=-.25,pz=3.45;while(L.length){guide('かさを さわって、\nつみかさねてね。\n（あと {n}つ）',{n:L.length});const i=await U.pick(L.map(k=>({pos:()=>k.position.clone().add(V(0,.1,0)),r:66}))),k=L[i];L.splice(i,1);await fly(k,px,.02+n*.085,pz,.9,.5,0);sfx('ting',n*2);n++;burst(px,.3+n*.08,pz,5)}
  await say('boss','……あいたた。\nこの あしでは、やまみちは むりや。',{f:'sad'});b.pose({lx:.18});
  put('shiro',2.25,2.4,-.5);await stand(['shiro']);hop('shiro',.45);await say('shiro','わたしに まかせて！\nうさぎの あしは、せかいいち！',{f:'happy'});
  put('mike',1.12,3.4,-.1);await stand(['mike']);await say('mike','わたくしも まいります。\nかめは、みちを おぼえて おりますので。');
  await say('shiro','あら、かめさん？\nじゃあ、まちまで きょうそうよ！',{f:'happy',q:1});await say('boss','どっちでも ええ。\nきいつけて いくんやで。',{f:'happy'});
  K.forEach(k=>k.visible=false);motsu(c.shiro,3);motsu(c.mike,2);sfx('paper');await read('うさぎは みっつ、かめは ふたつ。\nかさを もって しゅっぱつです。');
}},
{n:'そらの うえ',async f(){
  await open('sora',[['hachi',-1.35,2.15,.35],['chatora',1.35,2.15,-.35]]);const R=B.ref;c.hachi.look=V(1.2,1.4,5.2);c.chatora.look=V(-1.2,1.4,5.2);
  await read('その ころ、くもの うえでは……');
  hop('hachi');sfx('gale',1.2);await say('hachi','ぼくが いちばん つよい！\nきたかぜ、ぴゅーぴゅー！',{f:'angry'});
  hop('chatora');sfx('sparkle');await say('chatora','なに いうてんねん。\nいちばんは、おひさまの わいや！',{f:'angry'});
  shot({x:0,y:1.05,z:3.0,w:4.8,h:4.0,pitch:.50},1);guide('したの くもを さわって、\nどけてみてね。');await U.pick([{pos:()=>V(0,.35,3.75),r:130}]);sfx('blow');const s=R.futa.scale.x;const p2=['shiro','mike'].map((n,i)=>{const k=put(n,i?.55:-.35,i?3.75:3.6,1.3,.04,.30);k.fold=0;k.moving=i?1.2:3;k.blob.visible=false;return k});
  R.futa.children.forEach((o,i)=>{const a=Math.atan2(o.position.z,o.position.x)+rnd(-.2,.2),x=o.position.x,z=o.position.z;tween(1.1,k=>{o.position.x=x+Math.cos(a)*k*3.2;o.position.z=z+S(a)*k*1.8;o.position.y=.16+k*.7;o.scale.setScalar(1-k*.98)},'in')});await wait(1);R.futa.visible=false;sfx('find');lookAll(['hachi','chatora'],V(0,.2,3.8));
  await read('したの ゆきみちを、\nうさぎと かめが あるいて います。');
  await say('hachi','あの ふたりの かさを、\nとばした ほうが かち！',{f:'happy'});await say('chatora','よっしゃ、しょうぶや！',{f:'happy'});
  p2.forEach(k=>k.moving=0);await read('かさを はこぶ ふたりの きもちは、\nまだ しりません。');
}},
{n:'きたかぜ',async f(){
  await open('kaze',[['shiro',-2.1,2.75,1.0]]);const s=c.shiro;motsu(s,3);B.kaze=.25;B.kumoNoru(B.G,2.05,2.75,.95,1,0);{const p=B.pops[B.pops.length-1];tween(.6,k=>p.set(k),'out')}const h=kumoni('hachi',2.05,2.72,1.0,.62,-.5);h.look=V(0,2.2,6);
  await read('うさぎは、ゆきみちを\nぴょーんと はしります。');s.go(-.65,2.75,2.6,.5);hop('shiro',.4);await wait(.7);await say('shiro','かめさん、もう みえないわ。\nわたしの かちね！',{f:'happy'});
  guide('がめんを みぎへ はらって、\nきたかぜを ふかせてみよう！');U.hint(()=>V(-.4,1.6,3.4),'drag');let n=0,cur=0,busy=0;const g=s.mochi;
  const puff=()=>{if(n>=3)return;busy=1;U.hint(null);n++;B.kaze=1.2+n*.5;sfx('gale',1.6);h.face('angry').pose({mouth:1,lx:.2});s.face('shock');s.pose({lx:-.25*n*.6,alx:-1.5,arx:-1.5});NK.cam.shake=.3+n*.15;const k=g.children[g.children.length-1],p=new T.Vector3();k.getWorldPosition(p);g.remove(k);B.G.add(k);k.position.copy(p);k.scale.setScalar(.62);fly(k,4.6,3.4+n*.3,.6,.9,1.5,-9).then(()=>k.visible=false);sfx('fly');wait(1.1).then(()=>{B.kaze=.35;h.pose({mouth:0,lx:0});busy=0})};
  U.drag=(x,y,m,dx)=>{if(m===0)cur=0;if(m===1&&!busy){cur+=dx;if(cur>innerWidth*.22){cur=0;puff()}}};U.act=()=>{if(!busy)puff()};await until(()=>n>=3&&!busy);U.drag=U.act=null;U.hint(null);s.sqG.remove(g);s.mochi=null;
  await say('hachi','それそれー！ ぴゅーっ！',{f:'happy',k:'big'});s.pose({lx:0,alx:-1.9,arx:-1.9,alz:.5,arz:.5}).face('sad');s.look=V(4,3,1);await say('shiro','だめ！ それは、\nだいじな かさなの……！',{f:'sad'});
  await read('みっつの かさは、やまの むこうへ\nとんで いきました。');hop('hachi',.3);await say('hachi','やったー！ ぼくの かち！',{f:'happy'});
  s.look=null;s.pose({alx:-1.6,arx:-1.6,alz:-.3,arz:-.3,hp:.3}).face('sad');sfx('sob');await read('うさぎの めに、\nなみだが うかびました。');await say('hachi','あれ……？',{f:'wide',q:1});B.kaze=0;
}},
{n:'おひさま',async f(){
  await open('kawa',[['mike',-2.35,2.75,.5]]);const R=B.ref,k=c.mike,G=motsu(k,2);const sun=kumoni('chatora',2.0,-1.0,.95,.62,-.45);sun.look=V(0,2.2,6);sun.on=false;{const g=NK.glow('#ffd070',3.4,.5);sun.root.add(g);g.position.set(0,1.2,-.6);sun.hikari=g}
  await read('かめは、いっぽ いっぽ すすみます。');
  guide('おひさまを、うえへ\nひっぱりあげてね。');sun.on=true;let g=0,p=0;const y0=.35,y1=2.75;sun.root.position.y=y0;U.hint(()=>V(2.0,sun.root.position.y+.6,1.2),'tap');U.drag=(x,y,m,dx,dy)=>{if(m===1&&dy<0){g=Math.min(1,g-dy/(innerHeight*.26));U.hint(null)}};U.act=()=>{g=Math.min(1,g+.3);U.hint(null)};
  await until(dt=>{const o=p;p+=clamp(g-p,0,dt*.8);sun.root.position.y=mix(y0,y1,p);if(Math.floor(p*8)!==Math.floor(o*8))sfx('glow',Math.floor(p*8));return p>.985});U.drag=U.act=null;U.hint(null);B.light(B.LT.hizashi,1.2);burst(2,3.4,1.3,22);
  await say('chatora','つぎは わいや！\nぽっかぽかに したるで！',{f:'happy'});sfx('splash');NK.cam.shake=.4;await read('ゆきが とけて、かわの みずが\nごうごうと ふえて しまいました。');k.look=V(0,.2,1.5);k.face('shock');
  await say('mike','はしが……\nながされて しまいました。',{f:'sad'});await say('mike','ですが、だいじょうぶ。\nここの いしは、まえに しらべました。',{f:'normal'});
  await read('かめは あしが おそい ぶん、\nみちの ことを まいにち\nまなんで いたのです。');k.look=null;
  for(let i=0;i<5;i++){const s=R.ishi[i];guide('ひかる いしを、\nじゅんばんに さわってね。\n（あと {n}つ）',{n:5-i});const st=each(()=>{s.material.emissiveIntensity=.5+.4*S(NK.time*5);return false});await U.pick([{pos:()=>s.position.clone(),r:70}],{d:.9});st();s.material.emissiveIntensity=.25;sfx('ting',i*2);const a=k.root.position.clone();k.turn(1.0,.1);await tween(.42,(q,v)=>{k.root.position.set(mix(a.x,s.position.x,v),mix(a.y,.13,v)+.45*4*v*(1-v),mix(a.z,s.position.z,v))},'lin');sfx('step');burst(s.position.x,.2,s.position.z+.2,5,['#dff4ff','#fff'])}
  await say('mike','ひとつ まなべば、\nいっぽ すすめますね。',{f:'happy'});
  k.face('shock');{const q=nuku(k);sfx('slip');fly(q,1.0,.05,3.9,.8,.7,2).then(()=>{splash(1.0,3.9,.8);tween(1.6,v=>{q.position.z=3.9+v*2.2;q.position.y=.02-v*.3;q.position.x=1-v*.3},'in').then(()=>q.visible=false)});k.pose({alx:-2.2,arx:-2.2,alz:.4,arz:.4})}await wait(1.2);{const a=k.root.position.clone();k.pose(null).face('sad');await tween(.45,(q,v)=>k.root.position.set(mix(a.x,2.15,v),.13*(1-v)+.45*4*v*(1-v),mix(a.z,2.9,v)),'lin')}
  await read('ところが、さいごの いっぽで……\nふたつの かさは、かわに\nながされて しまいました。');await say('chatora','わいの かち……？\nなんでやろ、うれしない。',{f:'sad'});
}},
{n:'うさぎの なみだ',async f(){
  await open('kinoshita',[['shiro',1.0,2.15,-.25]]);const s=c.shiro,k=c.mike;s.pose({lx:.35,hp:.45,alx:-1.7,arx:-1.7,alz:-.35,arz:-.35}).face('sad');put('mike',-3.7,2.95,1.4);k.fold=0;await k.go(-1.35,2.95,1.1,.9);k.look=s.root;
  await read('おおきな きの したで、\nうさぎが まるく なって いました。');sfx('sob');await say('mike','（いまなら、わたくしが\nさきに つけますね……。）',{m:0,k:'omou'});
  const a=await U.choice(t('かめさん、どうする？'),[t('こえを かける'),t('そっと とおりすぎる')]);M.tome=a===0;save();k.look=null;
  if(a===1){await k.go(2.55,3.45,1.2);sfx('heart',2);k.face('sad');await read('むねが、もやもや しました。\nかめは、くるりと もどりました。');await k.go(-.30,2.9,1.6,.8)}else await k.go(-.35,2.75,1.4,.8);k.look=s.root;
  await say('mike','うさぎさん、\nどう しました？',{f:'normal',q:1});s.pose({lx:0,hp:.1}).face('sad');s.look=k.root;await say('shiro','かさを……ぜんぶ、\nとばされちゃったの。',{f:'sad'});
  await say('mike','わたくしも、ながされました。\nいっしょに さがしましょう。',{f:'happy'});await say('shiro','……きょうそうは、いいの？',{f:'wide',q:1});await say('mike','ひとりで かっても、\nうれしく ありませんから。',{f:'happy'});s.pose(null).face('happy');hop('shiro');sfx('find');burst(.5,1.6,2.9,16);await wait(.6);
}},
{n:'ろくじぞう',async f(){
  ishi(true,1);const JX=JZ.map((n,i)=>[n,(i-2.5)*.97,1.95,0,.06,.70]);await open('jizo',JX);ishi(true,1);JZ.forEach(n=>{const k=c[n];k.muffler.visible=false;k.pose({ts:0,alx:-1.25,arx:-1.25,alz:-.42,arz:-.42}).face('sleep').snap();k.update(.05);k.tomare=true});
  put('shiro',-3.7,3.6,1.4);put('mike',-5.3,3.8,1.4);for(const n of['shiro','mike'])c[n].fold=0;
  const wm=new T.MeshStandardMaterial({color:'#fbfdff',roughness:1}),YK=JZ.map((n,i)=>{const g=new T.Group();for(const[x,y,z,r]of[[0,1.28,.12,.40],[-.24,1.02,.30,.27],[.24,1.0,.30,.28],[0,.70,.34,.36],[-.20,.38,.32,.30],[.22,.36,.32,.30]]){const o=new T.Mesh(new T.SphereGeometry(r,14,10),wm);o.position.set(x,y,z);o.castShadow=true;g.add(o)}add(g,JX[i][1],0,2.0);g.nokori=1;return g});
  c.shiro.go(-1.5,3.35,2,.6);c.mike.go(1.3,3.95,2.8,-.4);await read('もりの はずれに、ゆきを かぶった\nおじぞうさまが ろくにん。');
  let got=0;const msg=()=>guide('ゆびで なでて、ゆきを\nはらって あげてね。\n（あと {n}にん）',{n:6-got});msg();c.shiro.on=c.mike.on=false;U.hint(()=>{const g=YK.find(g=>g.nokori>0)||YK[0];return g.position.clone().add(V(0,.8,.5))},'drag');const nade=(x,y,d)=>{YK.forEach((g,i)=>{if(g.nokori<=0)return;const p=NK.project(V(g.position.x,.75,2.3));if(Math.abs(p.x-x)<innerWidth*.085&&Math.abs(p.y-y)<innerHeight*.13){g.nokori-=d;U.hint(null);if(Math.random()<.5)sfx('snowstep');g.children.forEach((o,j)=>o.scale.setScalar(clamp(g.nokori*1.5-j*.08,.001,1)));if(g.nokori<=0){got++;g.visible=false;sfx('ting',got*2-1);burst(g.position.x,1.2,2.4,12,['#fff','#dcecff']);if(got<6)msg()}}})};U.drag=(x,y,m,dx,dy)=>{if(m===1)nade(x,y,Math.hypot(dx,dy)/110)};U.act=()=>{const g=YK.find(g=>g.nokori>0);if(g){const p=NK.project(V(g.position.x,.75,2.3));nade(p.x,p.y,1)}};
  await until(()=>got>=6);U.drag=U.act=null;U.hint(null);await wait(.5);
  for(const[n,x,z,y]of[['shiro',-1.75,3.65,.75],['mike',1.75,3.65,-.75]]){put(n,x,z,y+PI*.55*Math.sign(x)*-1,0,.82)}await stand(['shiro','mike']);c.shiro.look=c.koge.headPos(0);
  await say('shiro','あっ！\nわたしたちの かさ！',{f:'shock',k:'big'});await say('mike','かぜと かわが、\nここまで はこんで くれたのですね。',{f:'happy'});await say('shiro','よかった！\nこれで おもちが かえる……',{f:'happy'});
  c.shiro.look=c.saba.headPos(0);await read('でも、かさを とると、\nおじぞうさまの あたまに\nゆきが つもります。');sfx('wind',1.5);await say('shiro','……つめたそう。\nわたしも さっき、つめたかったの。',{f:'sad'});await say('mike','では、このまま\nかぶって いただきましょう。',{f:'happy'});
  await say('shiro','あら。\nひとり、かさが たりないわ。',{f:'wide'});guide('かさの ない おじぞうさまを さわって、\nうさぎの マフラーを まいて あげてね。');await U.pick([{pos:()=>c.koge.headPos(0),r:80}]);sfx('ribbon');c.koge.muffler.visible=true;burst(2.42,1.0,2.6,18,['#ff9ab0','#fff']);sfx('chime');await wait(.5);
  c.shiro.face('happy');c.mike.face('happy');await read('うさぎと かめは、てを あわせて、\nからっぽの てで かえりました。');
}},
{n:'おつきさま',async f(){
  await open('kaeri',[['shiro',-.62,3.15,.25],['mike',.62,3.25,-.2]]);const pr=[[-1.95,2.35],[0,2.95],[1.95,2.35]].map(([x,y])=>{B.kumoNoru(B.G,x,y,.95,.95,0,['#aebde8','#8fa0d4']);return B.pops[B.pops.length-1]});await tween(.7,k=>pr.forEach(p=>p.set(k)),'out');const h=kumoni('hachi',-1.95,2.32,1.0,.62,.35),m=kumoni('kuro',0,2.92,1.0,.66),s=kumoni('chatora',1.95,2.32,1.0,.62,-.35);for(const k of[h,m,s])sfx('pop');h.face('sad');s.face('sad');c.shiro.pose({hp:.15});
  await read('よるに なりました。\nふぶきの なか、ふたりは あるきます。');B.kaze=.6;sfx('gale',2);m.look=h.root;await say('kuro','……きたかぜ。おひさま。');m.look=NK.camera.position;await say('kuro','じぶんが されたら、\nどう おもう？',{q:1});
  let L=['hachi','chatora'];while(L.length){guide(L.length===2?'おつきさまの まほう！\nハチワレと ちゃトラを さわってね。':'もう ひとりも、さわってね。');const i=await U.pick(L.map(n=>({pos:()=>c[n].headPos(0),r:74}))),n=L[i];L.splice(i,1);sfx('zap',.8);if(n==='hachi'){B.kaze=2;sfx('gale',1.6);h.face('shock').pose({alx:-2.6,arx:-2.6,lx:-.2});NK.cam.shake=.5;burst(-1.95,3.2,1.6,18,['#cfeaff','#fff']);await say('hachi','さむいっ！ ぼくの ぼうし、\nとばさないで！',{f:'shock',k:'big'});h.pose(null).face('sad');B.kaze=.4}else{B.light({...B.LT.yukiyoru,k:'#ff9a5a',ki:1.3},.5);s.face('shock').pose({alx:-1.8,arx:-1.8,alz:.6,arz:.6,lx:.15});burst(1.95,3.2,1.6,18,['#ff9a4a','#ffd07a']);await say('chatora','あつっ！ みちが どろどろで、\nあるかれへん！',{f:'shock',k:'big'});s.pose(null).face('sad');B.light(B.LT.yukiyoru,.6)}}
  await say('hachi','……いやだった。\nぼく、あやまりたい。',{f:'sad'});await say('chatora','わいもや。つよいだけでは、\nあかんのやな。',{f:'sad'});m.face('happy');
  guide('そーっと、やさしく。\nがめんを ながく おして、\nふたりを まもって あげよう。');A.duck(.4);const gl=NK.glow('#ffb45a',.01,.42);gl.position.set(0,.6,3.0);B.G.add(gl);let q=0;await osu(()=>V(0,1.0,3.5),2.6,(v,on)=>{B.kaze=.4*(1-v);gl.scale.setScalar(.2+v*3.6);if(on&&NK.time-q>.35){q=NK.time;sfx('glow',Math.floor(v*8))}h.P.hp=s.P.hp=0},0);A.duck(1);sfx('chime');h.face('happy');s.face('happy');B.light({...B.LT.yukiyoru,h:'#ffe9cf',k:'#ffdcae',ki:1.05},1);
  c.shiro.face('happy');c.mike.face('happy');await read('やさしい かぜと あたたかい ひかりが、\nふたりの かえりみちを てらしました。');
}},
{n:'とん、とん、とん',async f(){
  ishi(true,1);await open('ie',[['boss',-1.75,3.1,.7],['shiro',1.0,2.95,-.45,0,.82],['mike',2.15,3.2,-.75,0,.82]]);const R=B.ref,b=c.boss,L3=['boss','shiro','mike'];c.shiro.face('sad');c.mike.face('sad');b.look=c.shiro.root;
  await say('boss','おかえり。\n……かさは、どない した？',{q:1});await say('shiro','ごめんなさい。おじぞうさまに\nあげて しまったの。',{f:'sad'});b.face('wide');await wait(.7);
  hop('boss',.25);await say('boss','……ええこと したなあ！\nおもちより、うれしいわ。',{f:'happy'});c.shiro.face('happy');c.mike.face('happy');sfx('guu');await wait(.5);
  A.duck(.2);b.look=null;lookAll(L3,V(0,1.2,1.4));L3.forEach(n=>c[n].face('wide'));sfx('knock');await read('その よなか。\nとん、とん、とん。');sfx('knock');
  JZ.forEach((n,i)=>{const k=put(n,(i-2.5)*.77,.85,0,.42,.66);k.fold=0;k.blob.visible=false;k.pose({ts:0,alx:-1.25,arx:-1.25,alz:-.42,arz:-.42}).face('sleep').snap();k.update(.05);k.tomare=true});
  guide('だれかな？ とを みぎへ ひいて、\nあけてみてね。');U.hint(()=>V(-.2,1.2,1.6),'drag');let g=0,p=0;U.drag=(x,y,m,dx)=>{if(m===1&&dx>0){g=Math.min(1,g+dx/(innerWidth*.45));U.hint(null)}};U.act=()=>{g=Math.min(1,g+.35);U.hint(null)};let sd=0;await until(dt=>{p+=clamp(g-p,0,dt*1.2);if(p>.05&&!sd){sd=1;sfx('slide')}R.to.forEach((d,i)=>d.g.position.x=(i?1:-1)*(1.20+p*2.35));return p>.98});U.drag=U.act=null;U.hint(null);A.duck(1);A.music('kokoro');L3.forEach(n=>c[n].face('shock'));c.boss.go(-2.2,3.75,2,.8);c.shiro.go(1.5,3.95,2,-.6);c.mike.go(2.28,3.7,2,-.8);tween(1,k=>L3.forEach(n=>c[n].sc=mix(.82,.62,k)));burst(0,1.6,1.6,22,['#fff','#dcecff']);shot({x:0,y:1.35,z:2.0,w:6.0,h:4.2,pitch:.28},1);
  await read('そこに いたのは、かさを かぶった\nろくにんの おじぞうさま！');
  let L=JZ.slice(),n=0;while(L.length){guide('おじぞうさまを さわって、\nいろりの ひで あたためてね。\n（あと {n}にん）',{n:L.length});const i=await U.pick(L.map(q=>({pos:()=>c[q].headPos(0),r:50})),{d:1}),q=L[i],k=c[q];L.splice(i,1);sfx('ting',n*2);n++;k.sugata('hare');k.pose(null).face('happy').snap();k.look=NK.camera.position;const h=k.headPos(0);burst(h.x,h.y,h.z+.4,14,['#ffb86a','#ffe9a0']);k.hopUp(.2,.35);sfx('meow',H.X.NM&&.8+n*.1,.3)}
  await wait(.4);sfx('find');await say('sabi','かさ、ぬくかったぞい。\nおれいの おもちじゃ。',{f:'happy'});
  const mo=[];for(let i=0;i<7;i++){const o=new T.Mesh(new T.SphereGeometry(.17,16,12),new T.MeshStandardMaterial({color:'#fffdf6',roughness:.6}));o.scale.y=.62;o.castShadow=true;add(o,(i-3)*.12,1.0,1.7);mo.push(o);wait(i*.13).then(()=>{sfx('pop');fly(o,[-.3,0,.3,-.15,.15,0,0][i],[.12,.12,.12,.28,.28,.44,.60][i],3.05,1.0,.6)})}await wait(1.8);L3.forEach(n=>{hop(n);c[n].face('happy')});
  await say('koge','マフラー、\nあったかかった です。',{f:'happy'});await say('saba','おれいを しに きたのに、\nこっちまで ぽかぽかだぜ！',{f:'happy'});
}},
{n:'はつひので',async f(){
  ishi(false,1);await open('hinode',[...JZ.map((n,i)=>[n,(i-2.5)*.84,1.35,0,.70,.68]),...['mike','shiro','boss','kuro'].map((n,i)=>[n,[-1.20,-.40,.40,1.20][i],2.95,0,0,.72])]);const al=[...FR,...JZ];JZ.forEach(n=>c[n].face('happy'));
  const ar=[];for(const[n,x,xx]of[['hachi',-3.9,-2.12],['chatora',3.9,2.12]]){const k=put(n,x,3.1,x<0?1.3:-1.3,0,.72);k.fold=0;k.face('sad');ar.push(k.go(xx*1.03,2.95,1.9,0))}await read('はつひのでの あさ。\nきたかぜと おひさまも、\nそらから おりて きました。');
  await Promise.all(ar);await wait(.7);['hachi','chatora'].forEach(n=>c[n].pose({lx:.62,hp:.4}).face('sleep'));sfx('meow',1.4,.5);sfx('meow',.92,.5);U.bubble(c.hachi,t('ハチワレ'),t('ごめんなさい！！'),{k:'big'});await wait(2);U.hush();['hachi','chatora'].forEach(n=>c[n].pose({lx:0,hp:0}).face('normal'));
  await say('shiro','いっしょに たべましょう。\nわけあうと、もっと おいしいの。',{f:'happy'});for(const n of['hachi','chatora']){c[n].face('happy');c[n].turn(0,.4);hop(n)}
  await say('chashiro','ところで、きょうそうは\nどっちの かち〜？',{q:1});c.mike.look=c.shiro.root;c.shiro.look=c.mike.root;await wait(.5);await say('mike','みんなで いっしょに、\nゴールです！',{f:'happy',k:'big'});al.forEach((n,i)=>wait(i*.05).then(()=>hop(n,.25)));sfx('chime');
  const mk=(r)=>{const o=new T.Mesh(new T.SphereGeometry(r,20,14),new T.MeshStandardMaterial({color:'#fffdf6',roughness:.55}));o.scale.y=.62;o.castShadow=true;return o},f=add(mk(.42),0,.30,4.2),z=B.zaru();add(z,0,.02,4.2);z.scale.set(1.0,.6,1);lookAll(al,V(0,.4,4.2));
  guide('おもちを さわって、\nみんなに わけて あげてね。');await U.pick([{pos:()=>V(0,.38,4.25),r:100}]);sfx('snap');burst(0,.5,4.3,16);f.visible=false;for(let i=0;i<12;i++){const n=al[i],q=add(mk(.12),0,.4,4.2),h=c[n].headPos(-.15);fly(q,h.x,h.y,h.z+.42,.8,.75).then(()=>{sfx('ting',i%11);B.G.remove(q);c[n].look=null;c[n].act='eat';wait(1.1).then(()=>{c[n].act='';c[n].face('happy')});burst(h.x,h.y,h.z+.4,5)});await wait(.22)}await wait(1.1);
  const last=add(mk(.26),0,.45,4.2);last.add(NK.glow('#ffe9a0',1.4,.5));sfx('chime');al.forEach(n=>c[n].look=NK.camera.position);guide('さいごの ひとつは、{na}の ぶん！\nさわって、たべてね。',{na:na()});await U.pick([{pos:()=>last.position.clone(),r:110}]);const p=NK.camera.position;await tween(1.4,q=>{last.position.set(0,mix(.45,p.y-.25,q),mix(4.2,p.z-1.6,q))});last.visible=false;sfx('munch');burst(0,1.6,4.6,26);await wait(.9);
  al.forEach((n,i)=>wait(i*.06).then(()=>{hop(n,.25);c[n].act='dance'}));await read('もらう うれしさと、\nあげる うれしさ。\nどちらも、ぽかぽか あたたかい。');al.forEach(n=>c[n].act='');await say('sabi','めでたし、めでたし。',{f:'happy'});
}},
{n:'きょうの たからもの',async f(){
  ishi(false,0);await open('oshie',[['hai',0,2.7]]);const h=c.hai;h.look=NK.camera.position;shot({x:0,y:1.55,z:2.2,w:4.6,h:3.8,pitch:.24},1);await say('hai','きょうの おはなしの、\nたからものを わたそう。');sfx('paper');U.hush();show('txt',false);
  $('oCall').textContent=M.tome===true?t('ゆきの なかで、{na}は かめさんに「こえを かけて」って おしえて くれたね。',{na:na()}):M.tome===false?t('まよっても、もどれば だいじょうぶ。かめさんも、もやもやした むねの こえを きいたんだよ。'):t('だれかの きもちを かんがえると、せかいは すこし あたたかく なるよ。');
  sfx('soft');$('oshie').scrollTop=0;show('oshie');await new Promise(r=>$('oOK').onclick=()=>{sfx('tick',5);r()});show('oshie',false);if(NK.card.made)await NK.card.letter();X.menu();
}});
}
