/* 第3話『おにの しまの、まめの き』　桃太郎 ＋ ジャックと豆の木 ＋ 美女と野獣 */
'use strict';
NK.EP={no:3,title:'おにの しまの、まめの き',title2:'おにの しまの、\nまめの き',
 music:{hatake:'yuki',asa:'sora',nobori:'sora',shima:'nushi',kage:'kage',hiroma:'kokoro',taore:'kage',mura:'mura',uchi:'matsuri',oshie:'yuki'},
 cover:{col:'#3f7a4a',bg:'#cfe6c4',front:'boss',L:[['hachi',-2.15,-.5],['shiro',2.15,-.5],['kuro',-1.14,-.3],['mike',1.14,-.3],['chatora',0,-.95,.55],['boss',0,.45]],prop:c=>{const g=new THREE.Group();for(let i=0;i<7;i++){const b=NK.FD.tama(.13,i%2?'#e8c06a':'#c98a4a',.85,g);b.position.set((i%3-1)*.19,Math.floor(i/3)*.14,.02*i)}NK.H.nose(c,g,.52,.60,.8);return g}}};
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,H=NK.H,{X,B,M,HIKI,na,put,stand,enter,say,read,guide,lookAll,hop,add,burst,splash,fly,osu,show,V,save,sfx,hiku,harau,hitotsu,mado}=H,t=NK.t,F=NK.FD,me=NK.me,mt=NK.mt;let c,U,A;
const base=X.setup;X.setup=()=>{base();c=H.c;U=H.U;A=H.A};
const SUB=['sabi','siam','saba','hai','chashiro','koge'],TB=['chatora','hachi','kuro','shiro','mike'];
const mame=(r=.12,col='#e8c06a')=>F.tama(r,col,.85);
/* 鬼の声 */
const goo=()=>{sfx('grow');sfx('belly');NK.cam.shake=.5};
/* 小さな落とし物 */
const mari=()=>{const g=new T.Group();F.tama(.20,'#e0465e',1,g);for(const a of[0,PI/2])me(new T.TorusGeometry(.201,.022,8,28),'#fff6e0',g,0,0,0,0,a);return g},ribon=()=>{const g=new T.Group();for(const e of[-1,1])F.tama(.13,'#f7a9c0',.7,g).position.x=e*.13;F.tama(.06,'#fff',1,g);return g},koma=()=>{const g=new T.Group();me(new T.CylinderGeometry(.20,.05,.17,22),'#4f86c0',g);me(new T.CylinderGeometry(.205,.205,.03,22),'#f2c14a',g,0,.09);me(new T.CylinderGeometry(.018,.018,.26,8),'#6b4630',g,0,.16);return g};

X.P.push(
{n:'ひかる まめ',async f(){
  await enter('hatake',[['mike',0,2.6]]);const m=c.mike;m.look=NK.camera.position;shot({x:0,y:1.3,z:2.7,w:4.5,h:3.7,pitch:.26},1);
  if(NK.card.made)await read('{na}に おくる、\nまめの きの おはなしです。',{na:na()});
  await read('むかし むかしの、はるの こと。\nみけは、はたけで ひかる まめを\nひろいました。');const b=add(mame(.14,'#ffe27a'),.95,.18,3.55);b.add(NK.glow('#ffe9a0',1.1,.6));sfx('sparkle');m.look=b.position;m.face('wide');
  await say('mike','まあ。ふしぎな まめですね。\nうえて みましょう。',{f:'happy'});const ana=me(new T.CircleGeometry(.30,28).rotateX(-PI/2),mt('#5a3826'),null);add(ana,0,.012,3.65);m.go(-1.15,2.75,1.6,.5);
  guide('まめを さわって、\nつちに うめてね。');await U.pick([{pos:()=>b.position.clone(),r:90}]);await fly(b,0,.05,3.65,1.0,.7);sfx('plop');b.visible=false;const yama=add(F.tama(.32,'#8a5c3c',.4),0,.0,3.65);burst(0,.2,3.7,8,['#c98a5a','#ffe9a0']);
  const jo=new T.Group();{const w=mt('#5fa8d8',{metalness:.3,roughness:.4});me(new T.CylinderGeometry(.20,.24,.36,20),w,jo);me(new T.CylinderGeometry(.03,.05,.42,10),w,jo,-.30,.08,0,0,0,.9);me(new T.TorusGeometry(.15,.025,8,20),w,jo,.22,.03)}add(jo,.95,1.35,3.55);jo.scale.setScalar(.01);sfx('pop');tween(.4,k=>jo.scale.setScalar(k+.01),'back');
  const me0=B.mameki(1.5,.05,7,{l:.16});add(me0,0,.02,3.65);me0.scale.setScalar(.001);let g=0;
  for(let i=0;i<3;i++){guide('じょうろを さわって、\nみずを あげてね。\n（あと {n}かい）',{n:3-i});await U.pick([{pos:()=>jo.position.clone(),r:95}]);sfx('splash');tween(.3,k=>{jo.rotation.z=.6*k;jo.position.x=mix(.95,.62,k)});for(let q=0;q<16;q++){const w=add(F.tama(.035,'#9fdcf4'),.30,1.35,3.6);wait(q*.03).then(()=>fly(w,rnd(-.22,.22),.1,3.65+rnd(-.1,.1),.05,.4).then(()=>B.G.remove(w)))}await wait(.7);const a=g;g=(i+1)/3;sfx('grow');await tween(.5,k=>me0.scale.setScalar(Math.max(.001,mix(a,g,k)*(.72))),'back');burst(0,.5+g*.5,3.7,8,['#baf08a','#fff']);tween(.3,k=>{jo.rotation.z=.6*(1-k);jo.position.x=mix(.62,.95,k)})}
  jo.visible=false;m.look=me0.position;hop('mike');await say('mike','にょきっ！ もう めが でました。',{f:'happy'});await say('mike','あしたは、どのくらい\nのびて いるでしょう。',{q:1});
}},
{n:'くもまで のびた',async f(){
  await enter('asa',[['mike',-1.15,2.7,.3],['chashiro',1.35,2.5,-.3]]);lookAll(['mike','chashiro'],V(0,5,1.4));shot({x:0,y:2.1,z:1.8,w:5.8,h:5.4,pitch:.16},1.2);
  await read('つぎの あさ。まめの きは、\nくもより たかく のびて いました。');A.duck(.3);goo();await read('ごおおお〜ん……。\nくもの うえから、おおきな こえ。');A.duck(1);c.mike.face('wide');shot(HIKI,1);
  await say('chashiro','くもの うえには、\nこわい おにが いるんだって！',{f:'shock'});put('saba',2.25,3.2,-.6);await stand(['saba']);await say('saba','ねこを ひとくちで\nのみこむ らしいぜ！',{f:'angry'});
  put('koge',-2.25,3.2,.6);await stand(['koge']);c.koge.look=c.chashiro.root;await say('koge','あの……。ほんとうに、\nみたんですか？',{f:'wide',q:1});await say('chashiro','……ううん。きいた だけ。',{f:'flat'});
  c.koge.on=c.saba.on=c.chashiro.on=false;sfx('pop');c.mike.go(1.9,2.6,2,-.4);A.music('matsuri');put('chatora',0,2.7);await stand(['chatora']);hop('chatora',.45);await say('chatora','わいに まかせとき！\nももたろうや！',{f:'happy',k:'big'});
  for(const[n,x,tx,o]of[['hachi',-1.05,'ぼく、いぬ！',{f:'happy'}],['kuro',-2.0,'……さるだ。',{f:'flat'}],['shiro',1.0,'きじよ！',{f:'happy'}]]){put(n,x,3.1,0);await stand([n]);hop(n);await say(n,tx,o)}
  await say('chatora','わるい おにを、たいじや！',{f:'angry'});c.mike.face('sad');await say('mike','でも……。\nだれも、あった ことは ないのですね。',{f:'sad',m:0,k:'omou'});
}},
{n:'まめの きのぼり',async f(){
  const PO=[['chatora',-.62,2.7,1.75,.9],['hachi',.62,2.05,1.75,-.9],['mike',-.66,1.35,1.8,.9],['shiro',.64,.75,1.8,-.9],['kuro',-.60,.10,1.85,.9]];await enter('nobori',PO.map(([n,x,y,z,w])=>[n,x,z,w,y,.62]));const R=B.ref;PO.forEach(([n])=>{c[n].blob.visible=false;c[n].pose({alx:-2.2,arx:-2.2})});shot({x:0,y:2.0,z:1.8,w:5.0,h:4.9,pitch:.10},1);
  guide('ゆびを うえへ うごかして、\nまめの きを のぼろう！');let q=0;const nob=(p,d)=>{R.noboru+=d*2.4;q+=d*22;PO.forEach(([n,x,y],i)=>{c[n].root.position.y=y+.10*Math.abs(S(q+i));c[n].pose({alx:-2.2+.5*S(q+i),arx:-2.2-.5*S(q+i)})})};
  await hiku(()=>V(0,1.7,2.6),'up',nob,{len:.42,sp:.6,sfx:'step',n:9});c.shiro.look=V(0,-3,3);await say('shiro','みて！ むらが、あんなに ちいさい。',{f:'wide'});await say('hachi','し、した みちゃ だめ〜！',{f:'shock'});c.shiro.look=null;
  goo();await read('ごおおお〜ん……。\nさっきより、ちかくで きこえます。');await say('chatora','こ、こわく なんか ないで！',{f:'shock'});await say('kuro','……ひげが ふるえてるぞ。',{f:'flat'});
  guide('もう すこし！ うえへ、うえへ！');await hiku(()=>V(0,1.7,2.6),'up',nob,{len:.42,sp:.6,sfx:'step',n:9});sfx('find');burst(0,3.4,2.4,24,['#fff','#dcefff']);TB.forEach(n=>c[n].face('happy'));await read('くもを ぬけた、その さきに……');
}},
{n:'くもの うえの しろ',async f(){
  await enter('shima',[['chatora',-.55,3.35,.1],['hachi',-1.55,3.6,.2],['kuro',.45,3.75,-.1],['shiro',1.45,3.5,-.2],['mike',2.3,3.0,-.6]]);const R=B.ref;TB.forEach(n=>c[n].sc=.78);lookAll(TB,V(0,2.6,.9));sfx('chime');
  await read('おおきな おおきな、\nおしろが ありました。');c.mike.look=V(2.5,.4,2.0);await say('mike','みて ください。\nおはなが、きれいに さいて います。',{f:'happy'});await say('mike','こわい ひとが、\nまいにち みずを あげるでしょうか。',{q:1});
  await say('chatora','ゆ、ゆだんしたら あかん！\nいくで！',{f:'angry'});guide('とびらを みぎへ ひいて、\nあけてみてね。');let sd=0;await hiku(()=>V(0,.9,1.6),'right',p=>{if(p>.04&&!sd){sd=1;sfx('creak');sfx('slide')}R.to.forEach((d,i)=>{d.in.rotation.y=(i?1:-1)*p*1.45*-1;d.g.position.x=(i?1:-1)*(.46+p*.52)})},{sp:.8});A.duck(.3);lookAll(TB,V(0,1,.9));TB.forEach(n=>c[n].face('wide'));
  goo();await read('なかは まっくら。\nおくから、あの こえが します。');A.duck(1);await say('hachi','か、かえろっか……？',{f:'sad'});await say('chatora','も、ももたろうは……\nかえらへんのや！',{f:'shock'});
}},
{n:'おおきな かげ',async f(){
  await enter('kage',[['chatora',-1.15,3.5,.5],['hachi',-2.0,3.8,.6],['kuro',1.15,3.6,-.5],['shiro',2.0,3.8,-.6],['mike',0,4.0,PI]]);const R=B.ref;TB.forEach(n=>c[n].sc=.74);const b=c.boss;b.sc=.86;b.at(0,1.7,PI);R.kage.scale.setScalar(1.12);
  goo();sfx('heart',3);await tween(1.4,k=>{R.kageM.opacity=.82*k;R.kage.position.y=-3.2*(1-k)});TB.forEach(n=>{c[n].face('shock');hop(n,.4)});await say('kuro','で、でた……！\nつのが、はえてる！',{f:'shock',k:'big'});await read('おおきな かげが、\nゆらり、ゆらりと うごきます。');
  const a=await U.choice(t('どう しよう？'),[t('こえを きいてみる'),t('まめを なげる！')]);M.tome=a===0;save();
  if(a===1){for(let i=0;i<14;i++){const m=add(mame(.07),rnd(-.4,.4)-1,1.2,3.4);wait(i*.05).then(()=>fly(m,rnd(-.7,.7),rnd(.6,1.6),.5,.9,.5).then(()=>fly(m,m.position.x*1.5,.05,1.4+rnd(.8),.4,.5)))}sfx('mame');await wait(1.2);await say('boss','……いたい。\nまめは、いたいなあ。',{m:0,k:'omou'});c.chatora.face('wide');await say('mike','まって！ ないて いる こえです。',{f:'sad'})}
  else{A.duck(.3);sfx('sob');await say('boss','……さみしいなあ。\nきょうも、だれも こえへん。',{m:0,k:'omou'});A.duck(1);await say('mike','おこって いるのでは ありません。\nないて いるのです。',{f:'sad'})}
  c.mike.go(.95,3.1,1.8,-.2);guide('あかりを さわって、\nへやを てらしてみよう。');await U.pick([{pos:()=>V(1.55,1.1,2.4),r:90}]);sfx('lamp',4);b.on=true;b.fold=0;b.face('sad');b.look=null;B.light(B.LT.hiro,1.0);await tween(1.0,k=>{R.tomosu(k);R.kageM.opacity=.82*(1-k);R.kage.scale.setScalar(1.12-.6*k)});burst(0,1.6,2.2,14);
  await tween(.6,k=>b.root.rotation.y=PI*(1-k));TB.forEach(n=>c[n].face('wide'));await read('そこに いたのは、\nなみだを ためた、ひとりの おに。');await say('hachi','あれ……？\nぼくたちと、おなじ おおきさだ。',{f:'wide',q:1});
}},
{n:'おにの たからばこ',async f(){
  await enter('hiroma',[['boss',.25,2.05],['chatora',-1.2,3.3,.6],['hachi',-2.15,3.05,.8],['kuro',2.15,3.05,-.8],['shiro',1.25,3.3,-.6],['mike',-.72,2.0,.45]]);const R=B.ref,b=c.boss;TB.forEach(n=>c[n].sc=.76);lookAll(TB,b.root);b.face('sad');
  await say('boss','こわがらせて、すまんなあ。\nわしの こえ、おおきいやろ。',{f:'sad'});await say('boss','さみしゅうて、\nないとった だけなんや。',{f:'sad'});c.shiro.face('sad');await say('shiro','じゃあ、その はこは？\nきんや ぎんを かくして いるの？',{q:1});
  R.hako.visible=true;R.hako.scale.setScalar(.01);sfx('pop');await tween(.5,k=>R.hako.scale.setScalar(.92*k+.01),'back');guide('たからばこを さわって、\nあけてみてね。');await U.pick([{pos:()=>V(0,.5,3.4),r:100}]);sfx('lidd');await tween(.7,k=>R.futa.rotation.x=-1.9*k,'back');burst(0,.9,3.2,20);sfx('find');
  await read('はいって いたのは、きんでも ぎんでも\nなく、ちいさな ものばかり。');b.look=null;await say('boss','かぜで とんで きた、\nむらの こたちの おとしものや。');await say('boss','かえしに いったら、\nみんな にげて もうてな。',{f:'sad'});
  const L=[['hachi',mari(),'ぼくの まり！\nなくしたと おもってた！'],['shiro',ribon(),'わたしの リボン！\n……きれいに あらって ある。'],['kuro',koma(),'おれの こま……。\nひもまで、なおして ある。']].map(([n,o,tx],i)=>{add(o,(i-1)*.36,.72,3.2);tween(.5,k=>o.position.y=.55+k*.55,'back');const y=1.1;B.fx.push((dt,tm)=>{if(!o.t)o.position.y=y+S(tm*2+i)*.05});return{n,o,tx,pos:()=>o.position.clone()}});
  await hitotsu(L,'おとしものを さわって、\nもちぬしに かえそう。\n（あと {n}つ）',async q=>{q.o.t=1;sfx('ting',4);const h=c[q.n].headPos(-.2);await fly(q.o,h.x,h.y-.1,h.z+.45,.7,.7);burst(h.x,h.y,h.z+.4,10);await say(q.n,q.tx,{f:'happy'})});
  c.chatora.face('sad');c.chatora.look=b.root;await say('chatora','……たしかめも せんと、\nたいじやなんて。\nわい、はずかしい。',{f:'sad'});c.chatora.pose({lx:.5,hp:.3});await say('chatora','ほんまに、ごめんなさい！',{f:'sleep'});c.chatora.pose({lx:0,hp:0});b.face('happy');b.look=NK.camera.position;await say('boss','ええんや。\nきて くれて、うれしいわ。',{f:'happy'});TB.forEach(n=>{c[n].face('happy');hop(n,.25)});await wait(.5);
}},
{n:'まめの きが たおれる',async f(){
  await enter('taore',[['boss',-.9,2.6,.6],['chatora',-1.75,3.1,.7],['hachi',-2.5,3.5,.8],['mike',.6,3.7,-.3],['shiro',1.5,3.5,-.4],['kuro',2.3,3.2,-.5]]);const R=B.ref,b=c.boss;TB.forEach(n=>c[n].sc=.74);R.ki.rotation.z=0;
  sfx('creak');NK.cam.shake=.6;await tween(.9,k=>R.ki.rotation.z=-.16*k);TB.forEach(n=>c[n].face('shock'));await read('みし、みし、みし……。\nたいへん！ まめの きが、\nむらへ たおれはじめました！');await say('mike','このままでは、\nむらの おうちが つぶれて しまいます！',{f:'shock'});
  hop('boss',.4);b.face('angry');await say('boss','みんな、つるを もつんや！\nわしが、ささえる！',{f:'angry',k:'big'});R.tsuru.visible=true;sfx('ribbon');for(const[n,x,z]of[['boss',-.55,3.0],['chatora',-1.05,3.15],['hachi',-1.55,3.3],['mike',-2.05,3.4],['shiro',-2.5,3.5],['kuro',-.05,3.25]])c[n].go(x,z,3,.9);await wait(1.3);const all=['boss',...TB];all.forEach(n=>c[n].pose({alx:-1.5,arx:-1.5,lx:-.2}));
  guide('がめんを ながく おして、\nみんなで ひっぱろう！');let q=0;await osu(()=>V(-1.1,1.0,3.3),3.0,(v,on)=>{R.ki.rotation.z=-.16*(1-v)-.02*S(NK.time*9)*(1-v);all.forEach((n,i)=>c[n].pose({lx:-.2-.12*Math.abs(S(NK.time*5+i))*(on?1:.2)}));if(on&&NK.time-q>.4){q=NK.time;sfx('gear');NK.cam.shake=.2}},0);sfx('slam');NK.cam.shake=.5;burst(.6,2.4,1.9,26,['#baf08a','#fff','#ffe9a0']);all.forEach(n=>{c[n].pose(null).face('happy');hop(n,.4)});sfx('chime');
  await read('ぴたり。まめの きは、\nまっすぐに もどりました。');await say('kuro','おにの ちからが、\nむらを まもったんだ。',{f:'happy'});b.face('wide');await say('hachi','ねえ、いっしょに むらへ いこう！',{f:'happy'});await say('boss','……わしが、いっても ええんか？',{f:'wide',q:1});
}},
{n:'ただいま、むらへ',async f(){
  await enter('mura',[['chashiro',1.0,2.0,-.3],['saba',1.9,2.2,-.5],['koge',2.6,2.8,-.7],['sabi',.1,1.7,-.1],['siam',-.8,1.6,.1],['hai',-1.7,1.6,.3]]);SUB.forEach(n=>c[n].sc=.74);put('boss',-3.6,3.6,1.3,0,.84);c.boss.fold=0;put('chatora',-4.3,3.9,1.3,0,.80);c.chatora.fold=0;c.chatora.go(-2.35,3.95,1.8,.7);await c.boss.go(-1.25,3.5,1.6,.7);
  SUB.forEach(n=>{c[n].face('shock');hop(n,.4)});sfx('meow',1.3,.4);await say('chashiro','お、おにだ〜！',{f:'shock',k:'big'});c.boss.face('sad');c.chatora.go(-.2,3.4,3,.5);await wait(.8);await say('chatora','まって くれ！ この ひとが、\nむらを まもって くれたんや！',{f:'angry',k:'big'});
  c.boss.look=c.koge.root;await read('おには、だいじに もって きた ものを、\nそっと さしだしました。');const kg=new T.Group();{const cl=['#e0465e','#f2c14a','#5fa8d8','#8cc06a'];for(let i=0;i<4;i++){const q=me(new T.ConeGeometry(.13,.30,4),cl[i],kg,Math.cos(i*PI/2)*.14,S(i*PI/2)*.14,0,0,0,i*PI/2);q.scale.z=.3}F.tama(.04,'#fff',1,kg).position.z=.06;me(new T.CylinderGeometry(.015,.015,.6,8),'#8a5a34',kg,0,-.32,-.04)}const h=c.boss.headPos(-.3);add(kg,h.x+.4,h.y-.1,h.z+.5);B.fx.push((dt,tm)=>kg.children.slice(0,4).forEach((q,i)=>{const a=i*PI/2+tm*3;q.position.set(Math.cos(a)*.14,S(a)*.14,0);q.rotation.z=a}));
  guide('かざぐるまを さわって、\nこげちゃに とどけてね。');await U.pick([{pos:()=>kg.position.clone(),r:90}]);sfx('whoosh');c.koge.go(1.6,3.1,2,-.6);const e=[1.35,.95,3.45];await fly(kg,...e,.6,1.0);sfx('ting',6);burst(...e,14);await say('koge','わたしの、かざぐるま……！',{f:'wide'});c.koge.look=c.boss.root;await say('koge','わたし、うわさを しんじて いました。\nごめんなさい。……ありがとう。',{f:'happy'});
  await say('chashiro','ぼくも、みて いないのに\nいいふらして、ごめんなさい。',{f:'sad'});await say('sabi','つのは あっても、\nこころは やさしいのう。',{f:'happy'});SUB.forEach(n=>c[n].face('happy'));
  c.boss.look=null;c.boss.face('sad');goo();await say('boss','うお〜〜〜ん！\nうれしゅうて、なけるわ〜！',{f:'sleep',k:'big'});['chatora',...SUB].forEach(n=>{c[n].face('wide');hop(n,.35)});await wait(.6);['chatora',...SUB].forEach(n=>c[n].face('happy'));await say('saba','はははっ！\nたしかに、でっけえ こえだぜ！',{f:'happy'});
}},
{n:'おにも うち',async f(){
  await enter('uchi',[...SUB.map((n,i)=>[n,(i-2.5)*1.0,1.35,0,.66,.72]),...['hachi','chatora','boss','mike','shiro','kuro'].map((n,i)=>[n,(i-2.5)*.98,3.0,0,0,.76])]);const al=['boss',...TB,...SUB];al.forEach(n=>c[n].face('happy'));
  await read('その よるの まめまきは、\nいつもと すこし ちがいました。');const ms=new T.Group();{const w=mt('#d9b077');for(const[x,z,a,b]of[[0,-.3,.66,.05],[0,.3,.66,.05],[-.3,0,.05,.6],[.3,0,.05,.6]])me(new T.BoxGeometry(a,.34,b),w,ms,x,.17,z);me(new T.BoxGeometry(.6,.03,.6),w,ms,0,.02,0);for(let i=0;i<16;i++)F.tama(.075,i%3?'#e8c06a':'#c98a4a',.85,ms).position.set(rnd(-.2,.2),.28+rnd(.08),rnd(-.2,.2))}add(ms,0,0,4.25);
  const maku=()=>{sfx('mame');for(let i=0;i<22;i++){const m=add(mame(.06,i%2?'#e8c06a':'#ffe27a'),rnd(-.2,.2),.4,4.2);wait(i*.015).then(()=>fly(m,rnd(-2.8,2.8),.05,rnd(2.1,4.4),2.0+rnd(1),.9).then(()=>B.G.remove(m)))}al.forEach((n,i)=>wait(i*.03).then(()=>hop(n,.28)))};
  guide('ますを さわって、\nまめを まいてね！');await U.pick([{pos:()=>V(0,.3,4.3),r:105}]);maku();await say('chatora','ふくは〜、うち！',{f:'happy',k:'big'});c.boss.look=V(0,.4,4.2);c.boss.face('sad');await read('つぎは……「おには そと」？\nみんな、かおを みあわせました。');guide('もう いちど、\nまめを まいてね！');await U.pick([{pos:()=>V(0,.3,4.3),r:105}]);maku();c.boss.look=NK.camera.position;c.boss.face('wide');U.bubble(c.hachi,t('みんな'),t('おにも〜、うち！！'),{k:'big'});sfx('meow',1.3,.5);sfx('meow',.9,.5);await wait(2);U.hush();c.boss.face('happy');sfx('chime');burst(-.5,1.6,3.4,24);await say('boss','……おおきに。\nおおきになあ。',{f:'sleep'});
  ms.visible=false;await H.wakeru(al,s=>{const g=new T.Group();for(let i=0;i<5;i++)F.tama(.17*s,i%2?'#e8c06a':'#c98a4a',.85,g).position.set((i%3-1)*.2*s,Math.floor(i/3)*.18*s,0);return g},[0,.18,4.2],{t1:'ふくまめを さわって、\nみんなに わけて あげてね。',t2:'さいごの ひとつは、{na}の ぶん！\nさわって、たべてね。'});await read('すがたも、こえも、みんな ちがう。\nだから、いっしょに いると たのしい。');al.forEach(n=>c[n].act='');await say('sabi','めでたし、めでたし。',{f:'happy'});
}},
{n:'きょうの たからもの',async f(){
  await enter('oshie',[['hai',0,2.7]]);await H.takara(M.tome===true?t('くらい へやで、{na}は「こえを きいてみる」って えらんだね。だから、なみだに きづけたんだよ。',{na:na()}):M.tome===false?t('まめを なげて しまっても、あいての こえに きづいたら、やりなおせる。だいじなのは、そこからだよ。'):t('あった ことの ない ひとを、うわさだけで きめない。あって、はなして みよう。'));
}});
}
