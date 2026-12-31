/* 第6話『かぐやねこと、ほしの ふね』　かぐや姫 ＋ 星の銀貨 ＋ ピーター・パン */
'use strict';
NK.EP={no:6,title:'かぐやねこと、ほしの ふね',title2:'かぐやねこと、\nほしの ふね',
 music:{take:'yuki',mura:'mura',engawa:'nushi',heya:'nushi',oka:'sora',mori:'yuki',sora:'sora',tsuki:'kokoro',tsukimi:'hatsu',oshie:'yuki'},
 cover:{col:'#3f4a92',bg:'#ffe9b8',front:'shiro',L:[['kuro',-2.15,-.5],['mike',2.15,-.5],['hachi',-1.14,-.3],['chatora',1.14,-.3],['boss',0,-.95,.52],['shiro',0,.45]],prop:c=>{const g=new THREE.Group();NK.FD.tama(.26,NK.mt('#ffe27a',{emissive:'#ffb020',emissiveIntensity:.5}),1,g);g.add(NK.glow('#ffe27a',1.3,.5));NK.H.nose(c,g,.50,.64,.9);return g}}};
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,H=NK.H,{X,B,M,na,put,stand,enter,say,read,guide,lookAll,hop,add,burst,fly,osu,V,save,sfx,hiku,harau,hitotsu,nose,toku}=H,t=NK.t,F=NK.FD,me=NK.me,mt=NK.mt;let c,U,A;
const base=X.setup;X.setup=()=>{base();c=H.c;U=H.U;A=H.A};
const SUB=['sabi','saba','hai','chashiro','koge'],TM=['chatora','hachi','mike','kuro'],RP=['shiro','chatora','hachi','mike','kuro','boss'];
const hoshi=(r=.16)=>{const g=new T.Group(),s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?r*.5:r*1.15;i?s.lineTo(Math.cos(a)*q,S(a)*q):s.moveTo(Math.cos(a)*q,S(a)*q)}me(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),mt('#ffe27a',{emissive:'#ffb020',emissiveIntensity:.75}),g,0,0,-.03);g.add(NK.glow('#ffe27a',r*6,.55));return g};NK.hoshiD=hoshi;
/* 星がひとつ、空から落ちてくる */
const furu=async(x,z=3.6,d=.9)=>{const h=add(hoshi(.17),x+rnd(-1,1),5.2,1.2);sfx('fly');await fly(h,x,.30,z,.2,d,6);sfx('find');burst(x,.5,z,18,['#ffe27a','#fff']);return h};
const namida=(n,k=3)=>{for(let i=0;i<k;i++)wait(i*.35).then(()=>{const h=c[n].headPos(-.02),q=i%2?1:-1,d=add(F.tama(.045,mt('#bfeaff',{roughness:.1}),1.2),h.x+q*.16,h.y,h.z+.40);fly(d,d.position.x+q*.12,.05,d.position.z+.1,.05,.7).then(()=>B.G.remove(d))})};

X.P.push(
{n:'ひかる たけ',async f(){
  await enter('take',[['boss',-1.55,3.0,.6,0,.90],['sabi',-2.35,2.35,.7,0,.80]]);const R=B.ref;shot({x:-.2,y:1.55,z:2.4,w:5.6,h:4.8,pitch:.26},1);
  if(NK.card.made)await read('{na}に おくる、\nつきと ほしの おはなしです。',{na:na()});
  await read('むかし むかし。\nつきの きれいな よるの ことです。');lookAll(['boss','sabi'],R.take.position.clone().add(V(0,1,0)));c.boss.face('wide');await say('boss','おや。\nたけが、ひかっとる。',{f:'wide',q:1});
  for(let i=0;i<3;i++){guide('ひかる たけを\nさわってみてね。\n（あと {n}かい）',{n:3-i});await U.pick([{pos:()=>R.take.position.clone().add(V(0,.85,.3)),r:96}]);sfx('glow',i*2);R.hk=2.8+i*.7;burst(.55,1.0,2.8,10+i*4);await tween(.45,q=>{R.take.rotation.z=.05*S(q*9)*(1-q)},'lin')}
  sfx('pop');sfx('zap',.8);const s=c.shiro;put('shiro',.55,2.42,0,.52,.40);s.fold=0;s.blob.visible=false;s.face('sleep');await tween(1.1,q=>{R.ue.position.y=.62+4.6*q;R.ue.rotation.z=.25*q},'in');R.ue.visible=false;burst(.55,1.2,2.9,30,['#ffe27a','#fff','#f7c0dc']);sfx('chime');await wait(.4);s.face('wide');await read('たけの なかには……');await say('shiro','みゃあ。',{f:'wide',d:.6});
  await say('sabi','まあ、まあ。\nちいさな こじゃ。',{f:'happy'});s.blob.visible=true;await tween(.7,q=>s.root.position.set(mix(.55,-.35,q),.52*(1-q)+S(q*PI)*.5,mix(2.42,3.4,q)));s.look=c.boss.root;await say('boss','ひとりか。\nよっしゃ、うちへ おいで。',{f:'happy'});s.face('happy');hop('shiro',.4);await read('ちいさな ねこは\n「かぐやねこ」と なづけられ、\nみんなと くらしはじめました。');
}},
{n:'ろっぴきの なかよし',async f(){
  await enter('mura',[['shiro',0,3.35,0,0,.42]]);const s=c.shiro;await read('かぐやねこは、\nすくすく、ぐんぐん！');for(const k of[.55,.68,.82]){sfx('pop');const a=s.sc;hop('shiro',.25);await tween(.35,q=>s.sc=mix(a,k,q),'back')}burst(0,1.6,3.6,16,['#f7c0dc','#fff']);s.face('happy');
  TM.forEach((n,i)=>put(n,[-2.2,2.2,-1.15,1.15][i],3.1+(i>1?.3:0),0,0,.80));await stand(TM);await say('hachi','かくれんぼ しよう！\nかぐやちゃんが、おにだよ！',{f:'happy'});s.face('sleep');s.pose({alx:-2.5,arx:-2.5});await read('いーち、にーい、さーん……');
  const KP={chatora:[-2.15,1.5],hachi:[2.2,1.45],mike:[-.72,1.45],kuro:[.74,1.5]};/* すっと引っこんで、かくれ場所からそっと出る */await tween(.3,q=>TM.forEach(n=>c[n].fold=q));TM.forEach(n=>{c[n].at(KP[n][0],KP[n][1],0,0);c[n].sc=.66});sfx('kusha');await tween(.35,q=>TM.forEach(n=>c[n].fold=1-q));await wait(.2);s.pose({alx:0,arx:0}).face('wide');await say('shiro','もう いいかい？',{q:1});
  const ME={chatora:'なんで わかったん！？',hachi:'わ、みつかった〜！',mike:'あら。\nみみが でて いましたか。',kuro:'……ふっ。やるな。'};await hitotsu(TM.map(n=>({n,pos:()=>c[n].headPos(.1)})),'かくれた みんなを さがして、\nさわってね。\n（あと {n}ひき）',async(q,i)=>{sfx('find');hop(q.n,.7);burst(KP[q.n][0],1.5,2.2,12);c[q.n].face('shock');await wait(.3);await say(q.n,ME[q.n],{f:'happy'})},{r:60,d:2.2});
  TM.forEach((n,i)=>{c[n].go([-2.2,2.2,-1.15,1.15][i],3.1+(i>1?.3:0),6,0);tween(.6,q=>c[n].sc=mix(.66,.80,q))});await wait(.8);await read('わらって、はしって、おひるねして。\nみんなは いつも いっしょです。');B.light(B.LT.tsukiyo,1.6);await wait(.8);s.look=V(-2,5,0);s.face('sad');await read('でも よるに なると、\nかぐやねこは つきを みて、\nかなしそうに するのでした。');
}},
{n:'つきを みる よる',async f(){
  await enter('engawa',[['shiro',.45,2.75,PI*.92,0,.92],['chatora',-2.1,3.45,1.0,0,.86]]);const s=c.shiro,k=c.chatora;s.look=V(0,3.6,0);k.look=s.root;A.duck(.6);sfx('sob');await read('まんげつが ちかづいた よる。\nかぐやねこが、ないて います。');k.face('sad');
  const a=await U.choice(t('あなたなら、どう する？'),[t('「どうしたの？」って きく'),t('だまって、となりに すわる')]);M.tome=a===0;save();
  k.go(-.65,2.85,2.0,a?PI*.92:.9);await wait(1.0);if(a===0){await say('chatora','どうしたんや？\nわいに、はなしてみ。',{f:'normal',q:1})}else{k.look=V(0,3.6,0);await read('ちゃトラは だまって、\nとなりに すわりました。');s.look=k.root;await say('shiro','……となりに いてくれて、\nありがとう。',{f:'sad'})}
  s.look=null;await s.turn(-.35,.5);k.look=s.root;k.turn(.5,.4);namida('shiro');await say('shiro','わたし、つきから きたの。\nつぎの まんげつに、かえるのよ。',{f:'sad'});k.face('shock');sfx('gon');await say('shiro','つきでは、かぞくが\nわたしを まって いるの。',{f:'sad'});namida('shiro',4);await say('shiro','でも……。みんなと\nおわかれするのも、いや。',{f:'sad'});A.duck(1);k.face('sad');await read('ちゃトラは、なにも\nいえなく なりました。');
}},
{n:'いっちゃ いやだ',async f(){
  await enter('heya',[['shiro',0,1.95,0,0,.84],['chatora',-1.75,2.9,.5,0,.82],['hachi',1.75,2.9,-.5,0,.80],['mike',-.95,3.5,.2,0,.80],['kuro',.95,3.5,-.2,0,.80]]);const R=B.ref,s=c.shiro;TM.forEach(n=>c[n].face('angry'));
  await read('はなしを きいた みんなは、\nとびらを しめて しまいました。');await say('chatora','かえさへん！\nずっと ここに おったら ええ！',{f:'angry',k:'big'});await say('hachi','そうだよ！\nいっちゃ いやだ！',{f:'angry'});s.face('sad');lookAll(TM,s.root);await read('しめきった へやで、\nかぐやねこは\nわらわなく なりました。');
  put('boss',1.10,1.75,-.5,0,.86);await stand(['boss']);await say('boss','なあ、みんな。かぐやは、\nどんな ときに わらっとった？',{f:'normal',q:1});TM.forEach(n=>{c[n].look=null;c[n].face('sad')});await say('chatora','……わい、じぶんの ことしか\nかんがえて なかった。',{f:'sad'});c.chatora.go(-2.1,2.4,2,.4);
  guide('とびらを みぎへ ひいて、\nあけてあげてね。');A.music('kokoro');await hiku(()=>V(.2,1.9,1.3),'right',p=>{R.akeru(p);LT(p)},{sp:.7,sfx:'gear',n:5});sfx('soft');B.light(B.LT.tsukiyo,1);s.look=V(0,4,0);await wait(.5);s.face('happy');TM.forEach(n=>c[n].face('happy'));
  s.look=c.chatora.root;await say('chatora','ごめんな。ほんまは、\nさみしかった だけなんや。',{f:'sad'});namida('shiro',2);await say('shiro','わたしも、さみしい。\nでも……ありがとう。',{f:'happy'});await say('kuro','……つきまで、おくろう。\nおれが ふねを つくる。',{f:'happy'});TM.forEach(n=>hop(n,.4));
}},
{n:'ほしの ふね',async f(){
  await enter('oka',[['chatora',-2.35,2.5,.6,0,.78],['kuro',-1.75,3.4,.5,0,.78],['hachi',2.35,2.5,-.6,0,.76],['mike',1.75,3.4,-.5,0,.76]]);const R=B.ref,p=R.fune.p;lookAll(TM,R.fune.position);
  await read('とんてん、かんてん。\nみんなで ふねを つくります。');for(let i=0;i<4;i++){sfx(i%2?'clack':'thud');TM.forEach((n,j)=>j%2===i%2&&c[n].pose({alx:-2.2,arx:-2.2}));await wait(.22);TM.forEach(n=>c[n].pose({alx:0,arx:0}));await wait(.12)}
  const src=B.fune(),PT=[['mast',.55,-.1],['ho',.5,-.3],['hata',1.1,-1.4],['hoshi',1.0,0]].map(([k,sc,dy],i)=>{const g=new T.Group(),o=src.p[k];o.parent.remove(o);o.position.set(0,k==='mast'?0:0,0);if(k==='mast')o.rotation.z=1.2;g.add(o);g.scale.setScalar(.01);add(g,-1.05+i*.70,.45,innerWidth>innerHeight?3.7:4.0);wait(i*.12).then(()=>{sfx('pop');tween(.4,q=>g.scale.setScalar(sc*q+.01),'back')});return{k,g,pos:()=>g.position.clone()}});
  const AT={mast:[0,1.5,1.7],ho:[.4,1.7,1.8],hata:[-.2,2.6,1.8],hoshi:[-1.7,1.6,1.8]};await hitotsu(PT,'ぶひんを さわって、\nふねに つけてね。\n（あと {n}つ）',async(q,i)=>{const a=AT[q.k];sfx('whoosh');if(q.k!=='mast'&&!p.mast.visible){p.mast.visible=true}await fly(q.g,...a,.6,.55);q.g.visible=false;p[q.k].visible=true;sfx('clack');sfx('ting',i*2);burst(a[0],a[1],a[2]+.3,12);TM.forEach(n=>c[n].face('happy'));await wait(.2)},{r:58});sfx('chime');TM.forEach(n=>hop(n,.4));await say('hachi','できた〜！\nよーし、とべ〜！',{f:'happy',k:'big'});await wait(.3);sfx('squeak');await tween(.6,q=>R.fune.rotation.z=.05*S(q*9)*(1-q),'lin');TM.forEach(n=>c[n].face('flat'));await read('……しーん。\nふねは、ぴくりとも しません。');
  put('hai',0,3.3,0,0,.82);await stand(['hai']);await say('hai','ふむ。ほしの ふねは、\nほしの ちからで とぶんだよ。',{f:'normal'});await say('hai','ほしは、やさしい こころに\nふって くると いうがね。',{f:'happy'});
}},
{n:'ほしの ふる もり',async f(){
  await enter('mori',[['hachi',-2.05,3.1,.5,0,.80],['mike',-1.25,3.6,.5,0,.80],['kuro',-2.2,2.0,.6,0,.80]]);await read('ほしを さがして、\nよるの もりへ やって きました。');
  const it=[()=>{const g=new T.Group(),m=mt('#5fae6a',{side:2});const q=F.tama(.26,m,.42,g);q.scale.x=1.2;F.tama(.12,'#e8f4c0',.6,g).position.set(0,.12,.06);return g},()=>{const g=new T.Group(),q=me(new T.CylinderGeometry(.24,.26,.16,3),'#fffaf0',g,0,0,0,PI/2,0,0);q.rotation.set(PI/2,0,0);me(new T.BoxGeometry(.16,.16,.18),'#23302a',g,0,-.08,.01);return g},()=>{const g=new T.Group();me(new T.CylinderGeometry(.13,.15,.24,16),mt('#fff0b8',{emissive:'#ffb040',emissiveIntensity:.9}),g);for(const y of[-.14,.14])me(new T.CylinderGeometry(.17,.17,.05,16),'#3a2a22',g,0,y);g.add(NK.glow('#ffc05a',1.3,.6));return g}];
  const D=[['chashiro','hachi','さむいよう……。\nぶるぶる。','ハチワレの うわぎを さわって、\nちゃしろに かけてあげてね。','わあ、あったかい！\nありがとう！'],['koge','mike','おなかが すいて、\nあるけません……。','みけの おにぎりを さわって、\nこげちゃに あげてね。','おいしい……！\nげんきが でました。'],['saba','kuro','くらくて、\nかえりみちが みえねえ。','くろねこの ランプを さわって、\nサバトラに わたしてね。','たすかったぜ！\nこれで かえれる。']];const HS=[];
  for(let i=0;i<3;i++){const[a,b,s1,g1,s2]=D[i];put(a,1.45,2.9,-.6,0,a==='chashiro'?.66:.80);await stand([a]);c[a].face('sad');lookAll(['hachi','mike','kuro'],c[a].root);await say(a,s1,{f:'sad'});const h=c[b].headPos(-.1),o=add(it[i](),h.x+.55,h.y+.05,h.z+.35);sfx('pop');c[b].face('happy');guide(g1);await U.pick([{pos:()=>o.position.clone(),r:92}]);const e=c[a].headPos(-.35);await fly(o,e.x-.1,e.y,e.z+.5,.6,.7);sfx('ting',4+i);burst(e.x,e.y+.2,e.z+.5,12);await say(a,s2,{f:'happy'});HS.push(await furu(-.35+i*.42,3.75));['hachi','mike','kuro'].forEach(n=>{c[n].look=null;c[n].face('wide')});if(i===0)await read('じぶんの ものを ゆずったら、\nそらから ほしが、ひとつ！');if(i<2){c[a].go(3.6,2.6,3);await wait(.7);c[a].on=false}o.visible=false}
  sfx('chime');['hachi','mike','kuro'].forEach(n=>{c[n].look=V(0,5,1);c[n].face('happy')});for(let i=0;i<14;i++)wait(i*.12).then(()=>furu(rnd(-2.4,2.4),rnd(2.2,4),.7).then(h=>HS.push(h)));await read('きらきら、きらきら。\nほしが つぎつぎ ふって きます！');await say('hachi','うわぎは ないのに、\nこころが ぽかぽか するね。',{f:'happy'});
}},
{n:'そらへ！',async f(){
  const L=['kuro','mike','boss','shiro','chatora','hachi'];await enter('sora',L.map((n,i)=>[n,(i-2.5)*.44,2.4+(i%2?.16:-.12),0,.86,.46]));const R=B.ref,f=R.fune;L.forEach(n=>c[n].blob.visible=false);let w9=0;B.fx.push(dt=>{w9=Math.min(1,w9+dt*1.6);L.forEach((n,i)=>{const r=c[n].root,y=f.position.y-.10+S(f.rotation.z)*(i-2.5)*.44;r.position.y+=(y-r.position.y)*NK.smooth(0,1,w9)})});shot({x:0,y:1.9,z:2.0,w:5.2,h:4.9,pitch:.10},1);
  await read('ほしの ひかりを ほに うけて、\nふねが ふわりと うきました。');await say('hachi','とべるって しんじて！\nせーのっ！',{f:'happy',k:'big'});let q0=0;const go=(p,d)=>{R.susumu+=d*2.2;R.fy=Math.min(1.5,(R.fy||.9)+d*.35);if(NK.time-q0>.16){q0=NK.time;const g=add(hoshi(.06),f.position.x+rnd(-1.2,1.2),f.position.y-.4,2.3);fly(g,g.position.x+rnd(-.4,.4),g.position.y-1.6,2.2,.1,.8).then(()=>B.G.remove(g))}};
  guide('ゆびを うえへ うごかして、\nふねを とばそう！');await hiku(()=>V(0,1.9,2.9),'up',go,{len:.42,sp:.55,sfx:'glow',n:9});c.mike.look=V(0,-3,3);await say('mike','みて ください。\nむらが、あんなに ちいさいです。',{f:'wide'});c.kuro.face('shock');await say('kuro','……お、おれは みない。',{f:'shock'});c.mike.look=null;
  guide('もっと たかく！\nつきまで、もう すこし！');await hiku(()=>V(0,2.3,2.9),'up',go,{len:.42,sp:.55,sfx:'glow',n:9});sfx('find');burst(0,3.2,2.6,30,['#ffe27a','#fff','#c8b0f0']);L.forEach(n=>c[n].face('happy'));await read('くもを ぬけて、\nほしの かわを わたって……');
}},
{n:'つきの みやこ',async f(){
  await enter('tsuki',[['siam',2.3,1.95,-.4,0,.88],['shiro',-.35,3.0,.7,0,.84],['chatora',-1.35,3.3,.6,0,.80],['hachi',-2.3,3.0,.7,0,.78],['mike',-1.85,2.1,.6,0,.78],['kuro',-.95,2.2,.6,0,.78]]);const s=c.shiro;s.look=c.siam.root;await say('siam','おかえりなさい、かぐや。\nみんな、まって いましたよ。',{f:'happy'});s.go(.55,2.75,2.4,.6);await wait(.9);namida('shiro',2);await say('shiro','ただいま……！',{f:'happy'});await wait(.3);s.look=null;await s.turn(-.8,.4);
  A.music('nushi');await read('いよいよ、おわかれの ときです。');namida('hachi',6);await say('hachi','なかないって きめたのに〜！',{f:'sad'});namida('mike',3);await say('mike','わたくしも……です。',{f:'sad'});['chatora','hachi','mike','kuro'].forEach((n,i)=>c[n].go([1.62,-.48,-.02,1.28][i],[3.45,3.4,1.8,1.65][i],2.4,[-.5,.5,.4,-.4][i]));await s.go(.6,2.75,2,0);await wait(.8);
  const al=['shiro',...TM];guide('がめんを ながく おして、\nぎゅうっと だきしめよう。');A.music('kokoro');const gl=NK.glow('#ffb8d0',.01,.5);gl.position.set(.6,1.1,3.3);B.G.add(gl);let q=0;await osu(()=>V(.6,1.0,3.3),3.0,(v,on)=>{gl.scale.setScalar(.2+v*4);al.forEach(n=>c[n].pose({alx:-1.5*v,arx:-1.5*v,lx:.16*v}));if(on&&NK.time-q>.5){q=NK.time;sfx('heart',1)}},0);sfx('chime');burst(.6,1.4,3.4,26,['#f7c0dc','#fff','#ffe27a']);tween(.8,k=>gl.material.opacity=.5*(1-k));al.forEach(n=>c[n].pose(null).face('happy'));
  await say('chatora','はなれても、\nずっと ともだちや。',{f:'happy'});await say('shiro','まいばん、つきから\nみんなに てを ふるね。',{f:'happy'});await say('kuro','……おれたちも、\nまいばん みあげる。',{f:'happy'});await read('さみしい きもちは、\nだいすきの しるし。\nみんなは わらって てを ふりました。');
}},
{n:'おなじ つき',async f(){
  await enter('tsukimi',[...SUB.map((n,i)=>[n,(i-2)*1.12,1.45,0,.60,n==='chashiro'?.62:.70]),...['kuro','chatora','boss','hachi','mike'].map((n,i)=>[n,(i-2)*1.12,3.0,0,0,.80])]);const R=B.ref,al=['kuro','chatora','boss','hachi','mike',...SUB];for(const[n,x]of[['shiro',-.36],['siam',.40]]){put(n,x,.82,0,2.86,.46);c[n].fold=0;c[n].blob.visible=false;c[n].face('happy')}shot({x:0,y:2.15,z:1.8,w:6.0,h:5.5,pitch:.20},1);al.forEach(n=>c[n].look=V(0,4.4,.6));
  await read('あれから ひとつき。\nこんやは まんげつです。');await say('chashiro','あっ！ おつきさまに、\nねこさんが いるよ〜！',{f:'happy',k:'big'});guide('つきの かぐやねこを さわって、\nてを ふってみよう！');await U.pick([{pos:()=>V(0,3.45,.9),r:90}]);sfx('chime');burst(0,3.6,1.1,26,['#ffe27a','#fff','#f7c0dc']);c.shiro.look=NK.camera.position;for(let i=0;i<4;i++)wait(i*.28).then(()=>{c.shiro.pose({arx:-2.8,arz:i%2?.5:.1});c.siam.pose({alx:-2.6,alz:i%2?.5:.1});al.forEach((n,j)=>(i+j)%2&&hop(n,.22))});await say('shiro','みんな〜！\nちゃんと みえてるよ〜！',{f:'happy',k:'big'});
  for(let i=0;i<7;i++)wait(i*.1).then(()=>furu(rnd(-1.6,1.6),rnd(3.6,4.2),.8).then(h=>{h.visible=false}));sfx('fly');await read('つきから おくりものが\nとどきました。\nほしの こんぺいとうです。');
  const KC=['#ffe27a','#f7a9c0','#9fd8f4','#c8b0f0','#fff'];await H.wakeru(['shiro','siam',...al],s=>{const g=new T.Group();for(let k=0;k<(s>.9?6:s>.5?3:1);k++){const o=me(new T.IcosahedronGeometry(.13*s,0),mt(KC[k%5],{roughness:.35}),g,(k%3-1)*.22*s,Math.floor(k/3)*.2*s,(k%2)*.08);for(let j=0;j<8;j++){const v=V(S(j*2.4),Math.cos(j*1.7),S(j*1.1+1)).normalize().multiplyScalar(.12*s);F.tama(.045*s,o.material,1,o).position.copy(v)}}return g},[0,.35,4.05],{t1:'こんぺいとうを さわって、\nみんなに わけて あげてね。',t2:'さいごの ひとつは、{na}の ぶん！\nさわって、たべてね。'});
  await read('とおくに いても、\nおなじ つきを みて いるよ。');al.forEach(n=>c[n].act='');await say('sabi','めでたし、めでたし。',{f:'happy'});
}},
{n:'きょうの たからもの',async f(){
  await enter('oshie',[['hai',0,2.7]]);await H.takara(M.tome===true?t('{na}は「どうしたの？」って きけたね。はなしを きいて もらえると、こころは かるく なるんだよ。',{na:na()}):M.tome===false?t('だまって となりに いて くれたね。なにも いわなくても、やさしさは ちゃんと つたわるんだよ。'):t('さみしいのは、それだけ だいすきだと いう こと。はなれて いても、ともだちは ずっと ともだちだよ。'));
}});
function LT(p){B.lamp.intensity=1.4+1.2*p}
}
