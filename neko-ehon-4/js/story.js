/* 第4話『ろっぴきの おんがくたい』　ブレーメンの音楽隊 ＋ 大きなかぶ ＋ 三びきのこぶた */
'use strict';
NK.EP={no:4,title:'ろっぴきの おんがくたい',title2:'ろっぴきの\nおんがくたい',
 music:{hiroba:'mura',kabu:'sora',ie3:'yami',renga:'nushi',oka:'kokoro',maku:'kage',yami2:'yami',butai:'matsuri',soup:'hatsu',oshie:'yuki'},
 cover:{col:'#7a3f6a',bg:'#fbdcae',front:'chatora',L:[['kuro',-2.15,-.5],['mike',2.15,-.5],['hachi',-1.14,-.3],['shiro',1.14,-.3],['boss',0,-.95,.52],['chatora',0,.45]],prop:c=>{const g=NK.GAKKI.rappa();NK.H.nose(c,g,.62,.60,1);return g}}};
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,H=NK.H,{X,B,M,HIKI,na,put,stand,enter,say,read,guide,lookAll,hop,add,burst,splash,fly,osu,show,V,save,sfx,hiku,harau,hitotsu,nose,toku}=H,t=NK.t,F=NK.FD,me=NK.me,mt=NK.mt,GK=NK.GAKKI;let c,U,A;
const base=X.setup;X.setup=()=>{base();c=H.c;U=H.U;A=H.A};
const SUB=['sabi','siam','saba','hai','chashiro','koge'],MN=['boss','hachi','kuro','chatora','shiro','mike'];
const DG={boss:'dora',hachi:'taiko',kuro:'suzu',chatora:'rappa',shiro:'mokkin',mike:'fue'},OTO={boss:['bigbell'],hachi:['thud'],kuro:['bell'],chatora:['whistle'],shiro:['tile',4],mike:['koto',6]};
const motsu=(L=MN)=>L.forEach(n=>nose(c[n],GK[DG[n]](),n==='kuro'||n==='boss'?.66:.60,.62,.86));
const onpu=(x,y,z,col)=>{const g=new T.Group();const m=mt(col||'#ffd84a',{emissive:col||'#c98a10',emissiveIntensity:.35});const b=me(new T.SphereGeometry(.10,12,10),m,g);b.scale.set(1.25,.9,.6);me(new T.CylinderGeometry(.018,.018,.40,8),m,g,.10,.20);me(new T.BoxGeometry(.15,.06,.04),m,g,.17,.37);add(g,x,y,z);const v=rnd(-.5,.5);tween(1.5,k=>{g.position.set(x+v*k+S(k*6)*.15,y+k*1.5,z);g.scale.setScalar(k<.8?1:(1-k)*5+.001)},'lin').then(()=>B.G.remove(g))};
const COL={boss:'#d99a3a',hachi:'#e07ab0',kuro:'#ffd44a',chatora:'#f2a03a',shiro:'#5fb870',mike:'#4f9ad8'};
const narasu=(n,k=1)=>{const h=c[n].headPos(.1);for(let i=0;i<k;i++)wait(i*.12).then(()=>onpu(h.x+rnd(-.2,.2),h.y+.3,h.z+.2,COL[n]));sfx(...OTO[n]);hop(n,.22)};

X.P.push(
{n:'まちの はりがみ',async f(){
  await enter('hiroba',MN.map((n,i)=>[n,(i-2.5)*.98,3.0+(i%2)*.35,0,0,.80]));lookAll(MN,V(0,1.4,1.0));
  if(NK.card.made)await read('{na}に おくる、\nおとの でる おはなしです。',{na:na()});
  await read('まちの ひろばに、\nはりがみが でました。\n「おんがくかい、だれでも どうぞ」');A.duck(.35);MN.forEach(n=>{c[n].look=null;c[n].face('happy');hop(n)});motsu();sfx('pop');await say('hachi','でたい、でたい！\nみんなで やろうよ！',{f:'happy'});
  const TX={boss:'わしは、のんびりで。\nはやい きょくに おいつけん。',hachi:'ぼくは、すぐ はやく\nなっちゃうんだ。',kuro:'おれは……。\nひとまえが、にがてだ。',chatora:'わいは、おとが でかすぎて\nおこられるねん。',shiro:'わたし、がくふが\nよめないの。',mike:'わたくし、まちがえると\nとまって しまいます。'};
  await hitotsu(MN.map(n=>({n,pos:()=>c[n].headPos(-.2)})),'ねこたちを さわって、\nおとを きいてみてね。\n（あと {n}ひき）',async q=>{narasu(q.n,3);if(q.n==='hachi')for(let i=0;i<6;i++)wait(.2+i*.11).then(()=>sfx('thud'));if(q.n==='chatora'){NK.cam.shake=.4;MN.forEach(n=>n!=='chatora'&&c[n].face('shock'))}await wait(.7);MN.forEach(n=>c[n].face('normal'));await say(q.n,TX[q.n],{f:'sad'})},{r:56});A.duck(1);MN.forEach(n=>c[n].face('sad'));
  await read('ためしに あわせて みると……\nおとは、ばらばら。\nみんな、しょんぼり しました。');await say('boss','まあ、あるきながら\nかんがえよか。',{f:'normal'});
}},
{n:'おおきな かぶ',async f(){
  await enter('kabu',[['sabi',1.75,2.7,-.6],['boss',-1.3,3.2,.7],['hachi',-2.2,3.5,.8]]);const R=B.ref,k=R.kabu;lookAll(['boss','hachi'],k.position.clone().add(V(0,.8,0)));
  await say('sabi','おんや、いい ところへ。\nこの かぶが、ぬけんのじゃ。',{f:'sad'});await say('boss','よっしゃ。わしが ひっぱろ。',{f:'happy'});c.boss.go(-.85,2.75,2,1.2);
  const hiki=async(L,d,msg)=>{guide(msg);await harau(()=>V(0,1.5,2.6),'up',1,async()=>{sfx('gear');sfx('grow');L.forEach(n=>c[n].pose({alx:-1.7,arx:-1.7,lx:-.35}));await tween(.5,q=>{k.position.y=-.34+d*S(q*PI);k.rotation.z=.08*S(q*8)*(1-q);k.scale.set(1-.06*S(q*PI),1+.12*S(q*PI),1-.06*S(q*PI))},'lin');L.forEach(n=>c[n].pose({alx:0,arx:0,lx:0}))})};
  await hiki(['boss'],.05,'ゆびを うえへ はらって、\nよいしょ！ と ひっぱろう。');c.boss.face('flat');await read('ひとりでは、ぬけません。');
  await c.hachi.go(-1.45,3.0,3,1.1);for(const[n,x,z]of[['chatora',-2.05,3.25],['shiro',.55,3.35],['kuro',1.15,3.55],['mike',-.55,3.65]]){put(n,x,z,x<0?1:-.8,0,.80)}['boss','hachi'].forEach(n=>c[n].sc=.8);await stand(['chatora','shiro','kuro','mike']);lookAll(MN,k.position.clone().add(V(0,.6,0)));
  await hiki(MN,.10,'こんどは ろっぴきで、\nよいしょ！');NK.cam.shake=.2;await read('まだ、ぬけません。\nみんなの ちからが、ばらばらです。');
  await say('chatora','わいが、でっかい こえで\nあいずを だすわ！',{f:'happy'});put('chashiro',-2.6,4.0,1.2,0,.58);await stand(['chashiro']);await say('chashiro','ちいさい ぼくも、\nてつだって いい？',{q:1});await say('mike','もちろんです！',{f:'happy'});c.chashiro.go(-1.2,4.0,2,.9);
  guide('いきを あわせて、\nうえへ はらってね！');let n=0;const al=[...MN,'chashiro','sabi'];await harau(()=>V(0,1.5,2.6),'up',3,async()=>{n++;U.bubble(c.chatora,t('ちゃトラ'),t(n<3?'よい、しょ！':'それっ！！'),{k:'big'});sfx('meow',.92,.3);sfx('grow');al.forEach(q=>c[q].pose({alx:-1.7,arx:-1.7,lx:-.4}));await tween(.55,q=>{k.position.y=-.34+(n-1)*.13+.13*q;k.rotation.z=.07*S(q*PI*2)},'lin');al.forEach(q=>c[q].pose({lx:0}));await wait(.2)});U.hush();sfx('pop');sfx('boing');NK.cam.shake=.7;await fly(k,0,.05,2.5,2.0,.8,.0);sfx('thud');k.ty=1;k.scale.set(1,1,1);burst(0,1.2,2.8,30,['#fff','#f0b8d4','#baf08a']);al.forEach(q=>{c[q].pose(null).face('happy');hop(q,.45)});sfx('chime');
  await read('すぽーん！\nちいさな ちからが くわわって、\nおおきな かぶが ぬけました！');await say('sabi','ありがとうよ。かわを あげよう。\nいい おとが するぞい。',{f:'happy'});const d=add(GK.taiko(),1.2,1.0,3.6);sfx('pop');await fly(d,-1.2,1.1,3.5,.9,.7);burst(-1.2,1.1,3.6,14);sfx('thud');wait(.2).then(()=>sfx('thud'));await say('hachi','わあ！ かぶの たいこだ！',{f:'happy'});
}},
{n:'さんびきの いえ',async f(){
  await enter('ie3',[['shiro',-1.95,2.6,.2],['hachi',0,2.5,0],['mike',2.0,2.6,-.2]]);const R=B.ref;['shiro','hachi','mike'].forEach(n=>c[n].sc=.80);
  await read('ひが くれました。れんしゅうする\nいえを、さんびきが つくります。');await say('shiro','わらの いえ。\nあっというまに できたわ！',{f:'happy'});await say('hachi','ぼくは きの いえ！\nもう できちゃった！',{f:'happy'});await say('mike','わたくしは レンガを ひとつずつ。\nやっと、できました。',{f:'happy'});
  A.duck(.4);sfx('wind',2);['shiro','hachi','mike'].forEach(n=>c[n].face('wide'));const w=c.saba;put('saba',-3.8,3.95,1.3,0,.88);w.fold=0;w.go(-2.5,3.95,1.6,.7);await read('その とき、くらやみから\nおおきな かげが……');await say('saba','お、おう……。\nおれも……いれて……',{f:'flat',m:0});await say('shiro','オ、オオカミ！？\nいえに かくれて！',{f:'shock',k:'big'});['shiro','hachi','mike'].forEach(n=>{c[n].on=false});sfx('slam');A.duck(1);
  const fuku=async i=>{w.face('angry').pose({mouth:1,lx:-.15});sfx('gale',1.6);NK.cam.shake=.5;const x0=w.root.position.x;for(let j=0;j<14;j++){const o=add(F.tama(.08,'#dfeaff'),x0+.4,1.0,3.6);wait(j*.03).then(()=>fly(o,x0+3+rnd(1),rnd(.6,2),1.4,.2,.6).then(()=>B.G.remove(o)))}const p=R.ie[i];if(i<2){sfx(i?'crash':'kusha');const cl=i?['#a8703f','#96602f','#7a4a28']:['#e6c26a','#f4dc94','#c99a45'];for(let j=0;j<26;j++){const q=add(new T.Mesh(new T.BoxGeometry(i?.5:.06,i?.12:.6,.06),mt(cl[j%3])),p.g.position.x+rnd(-.6,.6),rnd(.2,1.6),1.4);fly(q,q.position.x+rnd(1.5,4.5),rnd(2.5,5.5),rnd(-.2,2),.6,1.2,rnd(-9,9)).then(()=>B.G.remove(q))}await tween(.35,q=>{p.g.rotation.z=-q*.9;p.g.scale.setScalar(1-q*.98)},'in');p.g.visible=false;const n=['shiro','hachi'][i];put(n,[-1.95,1.05][i],2.0,0,0,.80);c[n].fold=0;c[n].face('shock');hop(n,.6);wait(.5).then(()=>c[n].go(i?1.20:.32,i?2.40:2.75,3.2,0).then(()=>{}))}else{await tween(.5,q=>p.g.rotation.z=.03*S(q*9)*(1-q));}await wait(.5);w.pose({mouth:0,lx:0}).face('sad')};
  let i=0;guide('がめんを みぎへ はらって、\nオオカミの いきを ふかせよう！');await harau(()=>V(-1.4,1.4,3.6),'right',3,async()=>{if(i)w.go([-2.5,-1.5,-.80][i],3.95,2.2,.6);await wait(i?.8:0);await fuku(i);i++});sfx('gon');
  await read('わらの いえは、ひゅ〜っ。\nきの いえは、ばらばら。\nレンガの いえは、びくとも しません。');await say('saba','あ……。また、やっちまった……。',{f:'sad'});
}},
{n:'オオカミの ないしょ',async f(){
  await enter('renga',[['saba',-1.85,3.3,.5]]);const R=B.ref,w=c.saba;w.pose({lx:.3,hp:.3}).face('sad');
  await say('saba','ひっこして きたばかりで、\nなかまに なりたかった だけなんだ。',{f:'sad'});await say('saba','なのに、いきが でかくて……\nなんでも、ふきとばしちまう。',{f:'sad'});sfx('sob');
  const a=await U.choice(t('レンガの いえの なかの みんなは、\nどう する？'),[t('とを あけて、こえを かける'),t('まどから、ようすを みる')]);M.tome=a===0;save();
  if(a===1){sfx('creak');await read('まどから みえたのは、\nおおきな からだを まるめて\nないて いる オオカミでした。');}
  for(const[n,x,z]of[['mike',.0,2.5],['shiro',1.0,2.65],['hachi',2.0,2.9]]){put(n,x,z,-.5,0,.80)}sfx('creak');await stand(['mike','shiro','hachi']);lookAll(['mike','shiro','hachi'],w.root);w.look=c.mike.root;w.face('wide');await say('mike','いれて、と いって いたのですね。\nきづかなくて、ごめんなさい。',{f:'sad'});
  await say('shiro','ねえ。その いき、\nえんとつに ふいて みて！',{f:'happy'});w.pose(null);w.go(-1.45,2.0,1.8,.6);shot({x:0,y:2.2,z:1.8,w:5.8,h:5.2,pitch:.18},1.1);guide('がめんを ながく おして、\nオオカミの いきを ふきこもう！');let q=0,k=0;await osu(()=>V(0,2.4,2.2),3.0,(v,on)=>{w.P.mouth=on?1:0;R.fue.forEach((g,i)=>g.scale.set(1+.10*S(NK.time*7+i)*(on?1:0),1+.05*S(NK.time*7+i)*(on?1:0),1));if(on&&NK.time-q>.26){q=NK.time;const i=[0,2,1,3,2,0,3,1][k%8];k++;sfx('koto',[2,5,7,9][i]);sfx('steam',.3);const g=R.fue[i];onpu(g.position.x,g.position.y+g.h+.1,1.1,['#e0465e','#f2a03a','#5fb870','#4f9ad8'][i])}},0);R.fue.forEach(g=>g.scale.set(1,1,1));sfx('soft');burst(0,4.0,1.4,24);w.pose(null).face('wide');
  await read('ぶお〜ん、ぴ〜、ぽ〜♪\nやさしい おとが、よぞらに\nひびきました。');shot(HIKI,1);await say('hachi','すっごい！ まちで いちばんの\nふえふきだ！',{f:'happy'});await say('saba','おれの いきが……。\nやくに たつのか？',{f:'wide',q:1});await say('mike','はい。なかまに\nなって くださいますか？',{f:'happy',q:1});w.face('happy');hop('saba',.5);sfx('find');await wait(.6);
}},
{n:'れんしゅう',async f(){
  await enter('oka',[...MN.map((n,i)=>[n,(i-2.5)*.98,3.0+(i%2)*.4,0,0,.80])]);motsu();A.duck(.4);
  await read('つぎの ひから、\nまいにち れんしゅうです。');sfx('thud');wait(.12).then(()=>sfx('thud'));wait(.24).then(()=>sfx('thud'));c.boss.look=c.hachi.root;await say('boss','ハチワレ、わしの ゆっくりに\nあわせて みい。',{f:'happy'});c.hachi.look=c.boss.root;await say('hachi','どん……とん。どん……とん。\nほんとだ、きもちいい！',{f:'happy'});
  c.shiro.look=c.kuro.root;await say('shiro','がくふは よめないけど、\nみみで おぼえて おしえて あげる。',{f:'happy'});await say('kuro','……たすかる。\nおれは、くらい ところで ひくよ。',{f:'happy'});
  c.mike.pose({lx:.2});await say('mike','あ……。\nまた とまって しまいました。',{f:'sad'});c.chatora.look=c.mike.root;await say('chatora','いや、いまの おやすみ、\nめっちゃ ええ かんじや！',{f:'happy'});MN.forEach(n=>{c[n].look=null;c[n].face('happy')});c.mike.pose({lx:0});
  const L=['boss','hachi','kuro','chatora','shiro','mike'];for(let i=0;i<6;i++){const n=L[i],k=c[n];guide('ひかる ねこを、\nじゅんばんに さわってね。\n（あと {n}ひき）',{n:6-i});const g=NK.glow('#ffe27a',1.8,.7);add(g,k.root.position.x,.9,k.root.position.z-.3);const st=each(()=>{g.material.opacity=.45+.3*S(NK.time*6);return false});await U.pick([{pos:()=>k.headPos(-.2),r:70}],{d:.6});st&&st();B.G.remove(g);narasu(n,3);await wait(.5)}
  MN.forEach((n,i)=>wait(i*.18).then(()=>narasu(n,2)));await wait(1.3);A.duck(1);sfx('chime');await read('にがてな ことを、\nだれかの とくいが ささえます。\nおとが、すこしずつ そろいました。');
}},
{n:'ほんばんの ひ',async f(){
  await enter('maku',MN.map((n,i)=>[n,(i-2.5)*.98,3.0+(i%2)*.35,0,0,.80]));motsu();put('siam',-.05,1.45,0,0,.86);await stand(['siam']);
  await read('いよいよ、おんがくかいの ひ。\nまくの むこうは、\nおきゃくさんで いっぱいです。');await say('siam','つぎは、ろっぴきの\nおんがくたいの みなさまです！',{f:'happy'});MN.forEach(n=>c[n].face('wide'));sfx('clap');
  c.kuro.face('sad');sfx('heart',3);await say('kuro','……むりだ。\nあしが、うごかない。',{f:'sad'});c.mike.look=c.kuro.root;await say('mike','わたくしも、どきどきして います。',{f:'sad'});await say('chatora','じ、じつは わいもや。',{f:'shock'});await say('boss','みんな、いっしょやな。',{f:'happy'});
  await hitotsu(MN.map(n=>({n,pos:()=>c[n].headPos(-.2)})),'みんなの せなかを\nぽん、と さわって あげてね。\n（あと {n}ひき）',async(q,i)=>{sfx('ting',i*2);const h=c[q.n].headPos(-.3);burst(h.x,h.y,h.z+.3,8);c[q.n].face('happy');hop(q.n,.25);await wait(.25)},{r:56,d:.6});
  await say('kuro','……ありがとう。\nいこう。',{f:'happy'});A.duck(.2);sfx('grow');await wait(.5);sfx('boom');NK.cam.shake=1;B.light({...B.LT.matsuri,hi:1.6,ki:2.4,h:'#eef2ff',k:'#eef2ff'},.05);await wait(.16);B.light(B.LT.yami,.12);B.ref.rm.emissiveIntensity=0;B.ref.rg.material.opacity=0;MN.concat('siam').forEach(n=>{c[n].face('shock');hop(n,.5)});await wait(.7);await read('がらがら、どーん！\nかみなりで、あかりが ぜんぶ\nきえて しまいました。');A.duck(1);
}},
{n:'まっくらな ぶたい',async f(){
  await enter('yami2',[['koge',-2.2,3.7,.9,0,.74],['chashiro',2.2,3.7,-.9,0,.72],...['boss','hachi','kuro','chatora'].map((n,i)=>[n,[-1.35,1.35,-.48,.48][i],[2.75,2.75,3.4,3.4][i],0,0,.56])]);const R=B.ref;['koge','chashiro'].forEach(n=>c[n].face('sad'));c.kuro.face('hunt');B.light({...B.LT.yami,hi:.46,ki:.26},.1);
  sfx('sob');await say('koge','くらいよう……。\nこわいよう……。',{f:'sad'});await say('chashiro','ママ、どこ〜？',{f:'sad'});await say('kuro','くらい ところなら、\nおれは へいきだ。\nあの あかりを ともそう。',{f:'happy'});c.kuro.look=R.ran.position;await say('hachi','でも、たかくて\nとどかないよ！',{f:'sad'});await say('boss','わしの せなかに のれ！\nみんなで、とうに なるんや！',{f:'happy',k:'big'});
  shot({x:0,y:2.35,z:1.9,w:5.4,h:5.5,pitch:.12},1.2);const TW=['boss','hachi','kuro','chatora'],HT=1.0;for(let i=0;i<4;i++){const n=TW[i],k=c[n];guide(i?'つぎは、だれかな？\nひかる ねこを さわってね。':'ひかる ねこを さわって、\nたかい とうを つくろう！');const g=NK.glow('#ffe27a',1.7,.7);add(g,k.root.position.x,.7,k.root.position.z-.3);await U.pick([{pos:()=>k.headPos(-.2),r:78}],{d:.5});B.G.remove(g);k.look=null;const a=k.root.position.clone();k.nuke=1;sfx('boing');k.blob.visible=i===0;await tween(.75+.3*i,(q,v)=>k.root.position.set(mix(a.x,0,NK.smooth(.45,1,v)),i?i*HT*NK.smooth(0,.55,v)+.45*S(v*PI):.3*4*v*(1-v),mix(a.z,2.45,NK.smooth(.45,1,v))),'lin');k.root.rotation.y=0;sfx('step');NK.cam.shake=.15;for(let j=0;j<=i;j++){const m=c[TW[j]];m.pose({alx:-2.3,arx:-2.3,alz:.3,arz:.3});tween(.3,q=>m.tiltG.scale.y=1-.10*S(q*PI))}}
  let yy=0;B.fx.push((dt,tm)=>{yy=Math.min(1,yy+dt*.6);TW.forEach((n,i)=>c[n].root.position.x=S(tm*1.6)*.035*i*yy)});await say('chatora','とどいた！ あと すこし！',{f:'happy'});guide('あかりを さわって、\nともしてね！');await U.pick([{pos:()=>R.ran.position.clone(),r:100}]);sfx('lamp',5);sfx('chime');B.light(B.LT.matsuri,.8);tween(.6,k=>{R.rm.emissiveIntensity=1.1*k;R.rg.material.opacity=.6*k});burst(0,4.1,2.8,34);['koge','chashiro',...TW].forEach(n=>c[n].face('happy'));['koge','chashiro'].forEach(n=>hop(n,.4));await wait(.6);sfx('clap');
  await read('ぱあっ！\nよっつの せなかが、\nたかい とうに なりました。');await say('koge','すごい……！\nもう、こわくない！',{f:'happy'});await say('chatora','ほな、いくで〜！\nコケコッコ〜〜！！',{f:'happy',k:'big'});
}},
{n:'ひとつの おんがく',async f(){
  await enter('butai',[...MN.map((n,i)=>[n,(i-2.5)*.98,3.0+(i%2)*.35,0,0,.80]),['saba',-1.96,1.55,.2,.0,.86],['chashiro',1.96,1.6,-.2,0,.70]]);motsu();A.duck(.0);c.saba.face('happy');c.chashiro.face('happy');
  await read('さあ、えんそうの はじまりです。');const on=[];const L=['hachi','boss','shiro','kuro','mike','chatora'];each(()=>{const b=Math.floor(NK.time/.42);if(b!==X.beat){X.beat=b;on.forEach((n,i)=>{if((b+i)%2===0||n==='hachi'){sfx(...(n==='shiro'?['tile',[0,2,4,7][b%4]]:n==='mike'?['koto',[2,4,5,7][b%4]]:OTO[n]));hop(n,.16);if(Math.random()<.4){const h=c[n].headPos(.2);onpu(h.x,h.y+.2,h.z,COL[n])}}})}return X.game||!B.cur||X.owari});X.owari=false;
  for(let i=0;i<6;i++){const n=L[i];guide('ひかる ねこを さわって、\nおとを かさねてね。\n（あと {n}ひき）',{n:6-i});const k=c[n],g=NK.glow('#ffe27a',1.8,.7);add(g,k.root.position.x,.9,k.root.position.z-.3);await U.pick([{pos:()=>k.headPos(-.2),r:70}],{d:.5});B.G.remove(g);on.push(n);k.face('happy');k.act='dance';const h=k.headPos(0);burst(h.x,h.y,h.z+.3,10,[COL[n],'#fff']);await wait(.5)}
  guide('がめんを ながく おして、\nオオカミの ふえを ひびかせよう！');let q=0,k=0;await osu(()=>V(0,1.6,2.6),2.6,(v,o)=>{c.saba.P.mouth=o?1:0;if(o&&NK.time-q>.24){q=NK.time;sfx('koto',[2,5,7,9,7,5][k%6]);onpu([-.72,-.24,.24,.72][k%4],2.0+(k%4)*.42,.7,['#e0465e','#f2a03a','#f6d84a','#5fb870'][k%4]);k++}},0);X.owari=true;on.length=0;sfx('bigbell');sfx('chime');for(const[x,y]of[[-1.8,3],[1.8,3.2],[0,3.8]])burst(x,y,2.2,26,['#e0465e','#f6d84a','#5fb870','#4f9ad8','#fff']);MN.forEach(n=>c[n].act='');MN.concat('saba','chashiro').forEach(n=>{c[n].face('happy');hop(n,.5)});sfx('clap');await wait(1.2);A.duck(1);
  await read('はやい おとも、おそい おとも、\nおおきな おとも、ちいさな おとも。\nぜんぶで、ひとつの おんがく。');c.kuro.look=NK.camera.position;await say('kuro','……ひとまえも、\nわるく ないな。',{f:'happy'});
}},
{n:'みんなの スープ',async f(){
  await enter('soup',[...SUB.map((n,i)=>[n,(i-2.5)*1.0,1.35,0,.66,.72]),...MN.map((n,i)=>[n,(i-2.5)*.98,3.0,0,0,.76])]);const al=[...MN,...SUB];al.forEach(n=>c[n].face('happy'));
  await read('その よるは、おおきな かぶで\nつくった、あつあつの スープ。');await say('siam','ところで、いちばん すてきだった\nおとは、どなたでしょう？',{q:1});MN.forEach(n=>c[n].face('wide'));await wait(.5);await say('hai','ひとつでも かけたら、\nあの おとは うまれなかったよ。',{f:'happy'});U.bubble(c.hachi,t('みんな'),t('ぜんいん、いちばん！！'),{k:'big'});sfx('meow',1.3,.5);al.forEach((n,i)=>wait(i*.04).then(()=>hop(n,.28)));await wait(2);U.hush();
  await H.wakeru(al,s=>{const g=new T.Group();me(new T.SphereGeometry(.34*s,20,12,0,PI*2,PI/2,PI/2),mt('#c8553a',{side:2}),g,0,.30*s);me(new T.CircleGeometry(.32*s,20).rotateX(-PI/2),'#fbe6b4',g,0,.27*s);for(let i=0;i<3;i++)F.tama(.07*s,['#fff','#f29a4a','#8cc06a'][i],.7,g).position.set((i-1)*.14*s,.30*s,.03);return g},[0,.72,4.05],{t1:'おなべを さわって、\nスープを くばって あげてね。',t2:'さいごの いっぱいは、{na}の ぶん！\nさわって、のんでね。'});await read('できない ことが あるから、\nだれかと いっしょに できる。');al.forEach(n=>c[n].act='');await say('sabi','めでたし、めでたし。',{f:'happy'});
}},
{n:'きょうの たからもの',async f(){
  await enter('oshie',[['hai',0,2.7]]);await H.takara(M.tome===true?t('{na}が「とを あけて、こえを かける」って きめて くれたから、オオカミは なかまに なれたんだよ。',{na:na()}):M.tome===false?t('まどから そっと みて、ないて いる ことに きづけたね。よく みるのも、やさしさの はじまりだよ。'):t('にがてな ことは、はずかしく ないよ。だれかと てを つなぐ、きっかけに なるんだ。'));
}});
}
