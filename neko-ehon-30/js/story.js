/* 第30話『きえた おはなしと、24ひきの ねこ』　南総里見八犬伝 ＋ 千夜一夜物語 ＋ オデュッセイア（三幕・27ページ） */
'use strict';
NK.EP={no:30,title:'きえた おはなしと、24ひきの ねこ',title2:'きえた おはなしと、\n24ひきの ねこ',
 music:{toshokan:'hon30',toshiro:'shiro30',katari:'shiro30',shutsudou:'hon30',fune:'umi30','1_ike':'hon30','20_tebukuro':'koori','21_kawabe':'minami','22_mori':'hon30','23_senro':'orgel','24_sora':'uta30','26_lobby':'shiro30','27_kurageM':'umi30',tama:'umi30',okut:'shiro30',arashi:'arashi30',sumi:'shiro30',hakushi:'uta30',yomu:'uta30',sekai:'hon30',asafune:'umi30',toasa:'hon30',utage:'hon30',saigo:'orgel',oshie:'orgel'},
 cover:{moyo:NK.SK.moyo.hon,col:'#4a2a6a',bg:'#f2e8fa',front:'lilac',L:[['boss',-2.15,-.5],['mike',2.15,-.5],['hachi',-1.14,-.3],['chatora',1.14,-.3],['lilac',0,.45]],prop:c=>{const h=NK.B.honko(.62);h.iro(1);h.kao('happy');NK.H.nose(c,h,.30,.66,.62);return h}}};
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,{X,B,M,na,put,stand,enter,say,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,save,sfx,hiku,harau,hitotsu,nose,toku}=H,t=NK.t,F=NK.FD,Q=NK.SK,me=NK.me,mt=NK.mt;let c,U,A;
const base=X.setup;X.setup=()=>{base();c=H.c;U=H.U;A=H.A};
const HC=['#ffe27a','#fff','#c8b8ff'];
/* 名前をならべて、同じ事をする */
const kao=(L,f)=>L.forEach(n=>c[n].face(f)),pyon=(L,h=.3)=>L.forEach((n,i)=>wait(i*.05).then(()=>hop(n,h)));
/* その場から、なめらかに動かす（すり抜けない道だけに使う） */
const ugoku=(n,x,z,d=.8,h=0,y=0)=>{const k=c[n],a=k.root.position.clone();k.nuke=1;return tween(d,(v,u)=>{const e=u*u*(3-2*u);k.root.position.set(mix(a.x,x,e),mix(a.y,y,e)+h*S(u*PI)*S(u*PI),mix(a.z,z,e))},'lin').then(()=>{k.nuke=0})};
Object.assign(H.NM,{lilac:'かたりべ',cream:'クリーム',abi:'アビ',usumike:'うすみけ',gin:'ぎんうず',hyou:'ひょうがら',ginge:'ふわぎん',kemuri:'くろけむり',kijishiro:'キジしろ',kinme:'きんめ',ushi:'うしがら',tare:'たれみみ'});
const KK=NK.KK,G9=()=>B.G,V3=(x,y,z)=>new T.Vector3(x,y,z);
/* 服を 着がえてから ページを ひらく。m='L' としょかんの せいふく／'W' お話の 衣装 */
const hiraku=async(sp,L,m='W')=>{NK.kisekae=()=>NK.kigae(L.map(a=>a[0]),m);await enter(sp,L);NK.kisekae=null};
const mae=L=>NK.kigaeMae(L);
/* ちいさな ほんが はなす */
const hsay=async(h,tx,f='sad',o={})=>{h.kao(f);sfx('meow',1.75,.34);let on=1;const e=NK.time+Math.min(2.4,tx.length*.08+.3);each(()=>{h.hanasu(on&&NK.time<e?.15+.85*Math.abs(S(NK.time*12)):0);return !on});await U.say({headPos:u=>h.headPos(u)},t('ちいさな ほん'),t(tx),{up:.62,...o});on=0;h.hanasu(0)};
/* どこかから きこえる こえ */
const koe=async()=>{sfx('wind',1.4);await read('「……よんで……。\nだれか、\nよんで……。」')};
/* たまを 手に 入れる：from から うかびあがって、ひかる */
const tama=async(i,a,b,o)=>{o=o||B.tama(i,.01);if(!o.parent)add(o,a.x,a.y,a.z);const s0=o.scale.x;sfx('sparkle');await tween(1.3,(v,u)=>{o.position.set(mix(a.x,b.x,v),mix(a.y,b.y,v)+.35*S(u*PI),mix(a.z,b.z,v));o.scale.setScalar(mix(s0,1.7,v));o.hika(v)});sfx('chime');burst(b.x,b.y,b.z+.1,30,[B.TC[i],'#fff','#ffe27a'],2);B.fx.push((dt,q)=>{o.position.y=b.y+.06*S((q-o.t9)*1.5);o.hika(.75+.25*S(q*2.4))});o.t9=NK.time;return o};
/* えらんだ ことばを おぼえて おく（さいごの ページで つかう） */
const erabu=(k,v)=>{M[k]=v;try{localStorage.setItem('eh30k',JSON.stringify({a:M.k1,b:M.k2,g:NK.card.sig}))}catch(e){}},omoidasu=()=>{if(M.k1!==undefined||M.k2!==undefined)return;try{const o=JSON.parse(localStorage.getItem('eh30k')||'null');if(o&&(o.g||'')===(NK.card.sig||'')){M.k1=o.a;M.k2=o.b}}catch(e){}};
/* 24匹の ならび */
const naL=()=>{const n=na(),Z=Array.from(n);return (NK.lang||'ja')==='ja'&&Z.length>15?Z.slice(0,Math.ceil(Z.length/2)).join('')+'\n'+Z.slice(Math.ceil(Z.length/2)).join(''):n};const N24=[['gin','hyou','kuro','ushi','kemuri','hai'],['koge','kijishiro','chashiro','sabi','saba','siam'],['cream','abi','usumike','shiro','kinme','ginge'],['mike','hachi','lilac','boss','chatora','tare']];

X.P.push(
/* ━━━ 第一幕 ━━━ */
{n:'おはなしの としょかん',async f(){
  M.k1=M.k2=undefined;await hiraku('toshokan',[['lilac',0,2.55,0,0,.92],['hachi',-1.25,3.15,.35,0,.82],['mike',1.25,3.15,-.35,0,.82],['boss',-2.35,2.85,.5,0,.84],['chatora',2.35,2.85,-.5,0,.82]],'L');const R=B.ref;if(NK.card.made)await read('{na}に おくる、\n30さつめの おはなしです。',{na:na()});await read('ここは、せかいじゅうの\nおはなしが あつまる、\nふしぎな としょかんです。');await say('lilac','いらっしゃい。\nわたしは かたりべ。\nおはなしを まもる ねこです。',{f:'happy'});await say('boss','わいらの ぼうけんも、\nぜんぶ ここに\nあるんか？',{f:'wide'});
  const mk=[()=>{const g=B.sakana('kin',.62);return g},()=>{const g=new T.Group(),k=KK[23].kikan();k.scale.setScalar(.95);g.add(k);return g},()=>{const g=new T.Group(),k=KK[29].kikyu();k.scale.setScalar(.24);g.add(k);return g}];
  await hitotsu([0,2,4].map((j,i)=>({i,g:R.T[j],pos:()=>R.T[j].position.clone()})),'とんで いる ほんを さわって、\nひらいて みよう！\n（あと {n}さつ）',async q=>{const g=q.g,x=[-.95,.95,0][q.i];g.mae=V3(x,2.35,2.2);sfx('paper');await tween(.7,v=>g.yu=1-v);const o=mk[q.i]();add(o,x,2.45,2.3);o.scale.multiplyScalar(.01);const s1=o.scale.x*100;sfx('sparkle');burst(x,2.7,2.4,18,HC,1.5);await tween(.6,(v,u)=>{o.scale.setScalar(s1*Math.max(.01,v));o.position.y=2.45+.35*Math.min(1,u*1.4)},'back');await wait(.7);await tween(.4,v=>o.scale.setScalar(s1*Math.max(.01,1-v)));o.visible=false;tween(1.0,v=>g.yu=v)},{r:70});
  kao(['hachi','mike','boss','chatora'],'happy');pyon(['hachi','mike','boss','chatora'],.2);await say('hachi','わあ！\nぼくたちの ぼうけんが、\nみんな のこってる！',{f:'happy',k:'big'});await say('lilac','ほんは、いつでも\nまって いるの。だれかが\nひらいて くれるのを。',{f:'happy'});
}},
{n:'もじが きえる',async f(){
  await hiraku('toshokan',[['hachi',-1.35,3.10,.35,0,.84],['mike',1.35,3.10,-.35,0,.84],['chatora',-2.35,2.80,.5,0,.82],['lilac',2.35,2.80,-.5,0,.86]],'L');const R=B.ref,L=[];for(let i=0;i<30;i++){const m=B.moji(i*3,['#ffe9a8','#fff','#ffc8a8'][i%3],.01);m.q=[rnd(-2.4,2.4),rnd(.4,2.6),rnd(.9,1.9),rnd(.26,.42),rnd(6)];G9().add(m);L.push(m)}let up=0,kt=0;B.fx.push((dt,q)=>L.forEach((m,i)=>{const e=clamp(up*1.6-i*.02);m.position.set(m.q[0]+.14*S(q*.9+m.q[4]),m.q[1]+1.5*e+.10*S(q*1.2+m.q[4])+kt*2.4,m.q[2]);m.scale.setScalar(Math.max(.01,m.q[3]*e*(1-kt)));m.visible=e*(1-kt)>.02}));
  await read('その ときです。\nほんの なかから、もじが\nふわりと うきあがりました。');sfx('shoji');tween(1.8,v=>up=v);await wait(.9);await say('mike','あら？ もじが、\nそらへ にげて いくわ！',{f:'shock'});
  const Z4=[[-1.55,2.25,2.7,'#ffb0a0'],[-.45,2.95,2.5,'#a8e0ff'],[.60,2.35,2.7,'#ffe27a'],[1.65,2.95,2.5,'#c8ffb0']].map(([x,y,z,co],i)=>{const m=B.moji(i*5+1,co,.72);add(m,x,y,z);B.fx.push((dt,q)=>m.position.y=y+.10*S(q*1.4+i*1.6));return{m,x,y,z,co,pos:()=>m.position.clone()}});
  await hitotsu(Z4,'もじを さわって、\nつかまえよう！\n（あと {n}こ）',async q=>{sfx('plop');burst(q.x,q.m.position.y,q.z+.1,14,[q.co,'#fff'],1.3);await tween(.35,v=>{q.m.scale.setScalar(Math.max(.01,.72*(1+.6*v)));q.m.material.opacity=1-v});q.m.visible=false},{r:70});
  await say('chatora','あかん！ さわっても、\nあわみたいに\nきえて まう！',{f:'shock',k:'big'});sfx('wind',2.4);A.music('shiro30');tween(1.8,v=>kt=v);B.light(B.LT.shiroi,2.2);R.T.forEach((g,i)=>{});tween(2.2,v=>R.shiro(v),'lin');await wait(2.3);kao(['hachi','mike','chatora','lilac'],'shock');
  await read('すうーーっ……。\nほんは いろを なくし、\nまっしろに なりました。');await say('hachi','ぼくの なまえも……\nどこにも ない！',{f:'shock',k:'big'});
}},
{n:'かたりべの はなし',async f(){
  await hiraku('katari',[['lilac',-1.45,2.75,.45,0,.90],['hai',1.50,2.80,-.45,0,.86],['shiro',2.35,3.45,-.5,0,.78],['kuro',-2.35,3.50,.5,0,.78]],'L');const R=B.ref;mae(['chatora','saba','cream','shiro']);
  await say('lilac','むかし、まいばん\nおはなしを かたって、\nみんなを すくった ひとが いました。',{f:'normal'});await say('lilac','かたる ひとと、きく ひとが\nいる かぎり、おはなしは\nきえないはず なのに……。',{f:'sad'});
  guide('がめんを ながおし して、\nまほうの ランプに\nひを ともそう！');let on=0;await osu(()=>V(.45,.85,2.3),1.8,v=>{R.lp.tomosu(v);if(v>.5&&!on){on=1;B.light(B.LT.tomori,1.6)}},'lamp');sfx('chime');burst(.5,1.1,2.3,26,HC,1.8);await tween(2.6,v=>R.tama(v),'lin');kao(['hai','shiro','kuro','lilac'],'wide');
  await say('hai','ランプが うつして いる。\nやっつの ひかる たまが、\nむかしの おはなしへ とんで いった！',{f:'wide'});await say('lilac','やっつ そろえば、\nもじは もどります。\nでも、みちは とおいの。',{f:'sad'});
  const a=await U.choice(t('かたりべに、なんて いう？'),[t('「わたしが いく！」'),t('「みんなで いこう！」')]);erabu('k1',a);if(a===0)await say('kuro','……ひとりで\nいかせるかよ。\nおれたちも いく。',{f:'flat'});else await say('shiro','ええ、みんなで！\n24ひき いれば、\nなんにも こわくないわ！',{f:'happy',k:'big'});
}},
{n:'24ひきの しゅつどう',async f(){
  const al=N24.flat();await hiraku('shutsudou',H.nara24(N24),'L');al.forEach(n=>c[n].look=NK.camera.position);await read('よびかけると、\n24ひきの ねこが\nぜんいん あつまりました。');await say('tare','やっつの おはなしに、\nわかれて いくんだね！',{f:'happy'});
  const mk=i=>{const g=new T.Group(),k=['#e0503a','#f0b03a','#5aa0e0','#6ab86a'][i%4];me(NK.box(.16,.40,.015),k,g);me(NK.box(.11,.03,.02),'#fff6d8',g,0,.10,.004);me(new T.ConeGeometry(.045,.13,8),'#f0cf82',g,0,-.27,0,PI);return g};const tb=new T.Group();for(let i=0;i<7;i++){const q=mk(i);q.position.set((i-3)*.14,.06*S(i*2),.02*i);q.rotation.z=(3-i)*.13;tb.add(q)}tb.add(NK.glow('#ffe08a',1.9,.45));add(tb,0,.95,4.55);B.fx.push((dt,q)=>tb.rotation.y=.25*S(q*1.3));
  guide('しおりの たばを さわって、\nみんなに くばろう！');await U.pick([{pos:()=>V(0,1.0,4.55),r:110}]);sfx('snap');tween(.35,v=>tb.scale.setScalar(Math.max(.01,1-v))).then(()=>tb.visible=false);al.forEach((n,i)=>wait(i*.09).then(()=>{const q=add(mk(i),0,1.0,4.5);q.scale.setScalar(.62);const h=c[n].headPos(-.15);fly(q,h.x,h.y+.05,h.z+.40,.7,.7,6.28).then(()=>{sfx('ting',i%11);burst(h.x,h.y,h.z+.4,4,HC,.9);tween(.25,v=>q.scale.setScalar(Math.max(.01,.62*(1-v)))).then(()=>G9().remove(q));c[n].face('happy')})}));await wait(3.2);
  await say('lilac','みちに まよったら、\nその しおりを ひらいて。\nここへ かえれます。',{f:'happy'});const d=B.daihon();d.scale.setScalar(.01);add(d,0,.04,4.42);sfx('pop');await tween(.5,v=>d.scale.setScalar(Math.max(.01,.86*v)),'back');guide('ゆびを みぎへ はらって、\nおおきな ほんを めくろう！');await harau(()=>V(0,.5,4.5),'right',3,async i=>{sfx('paper');await tween(.55,v=>d.mekuru(v));d.mekuru(0);d.gl.material.opacity=.22*i;sfx('ting',i*3)});sfx('sparkle');burst(0,.7,4.5,34,HC,2.4);
  await say('boss','よっしゃーー！\nおはなしの なかへ、\nとびこめーー！！',{f:'happy',k:'big'});pyon(al,.35);tween(.9,v=>{d.gl.material.opacity=.66+.34*v;d.gl.scale.setScalar(3+5*v)});sfx('whoosh');await wait(1.1);
}},
{n:'ことばの うみ',async f(){
  await hiraku('fune',[],'L');const R=B.ref,g=B.fune();g.P=[-1.05,.34,2.20];g.scale.setScalar(.92);const fx=(dt,q)=>{g.position.set(g.P[0],g.P[1]+.05*S(q*1.1),g.P[2]);g.rotation.z=.035*S(q*.9);g.fl.rotation.y=.4*S(q*3);g.ho.scale.z=1+.25*S(q*1.3)};B.fx.push(fx);fx(0,NK.time);B.G.add(g);NK.kigae(['kuro','hachi','boss'],'L');B.nosu(g,[['boss',-.84,.02],['hachi',-.14,.10],['kuro',.66,.02]],.66);mae(['kinme','tare','kuro','hyou','sabi']);
  await read('ほんの なかは、インクの うみ。\nねこたちは、ほんの ふねで\nこぎだしました。');await say('kuro','むかし、10ねん かけて\nうちへ かえった\nふなのりが いた。',{f:'normal'});await say('hachi','10ねんも！？\nどうして、\nあきらめなかったの？',{f:'wide'});await say('kuro','まって いる ひとが\nいたからだ。\n……ほんも、まって いる。',{f:'normal'});
  guide('ゆびを みぎへ うごかして、\nほんの ふねを すすめよう！');await hiku(()=>V(-.6,1.1,2.9),'right',v=>{g.P[0]=-1.05+2.0*v;R.sp=.35+1.9*S(v*PI)},{len:.5,sp:.42,sfx:'splash',n:3});R.sp=.35;const L=[];for(let i=0;i<8;i++){const q=NK.glow(B.TC[i],1.0,0);q.position.set(-2.55+i*.73,3.55+.42*S(i*1.9),.7);q.userData.keep=1;G9().add(q);L.push(q)}sfx('sparkle');await tween(1.5,v=>L.forEach((q,i)=>q.material.opacity=clamp(v*2-i*.13)*.95));kao(['kuro','hachi','boss'],'happy');
  await read('とおくに、やっつの ひかりが\nみえました。さあ、\nそれぞれの おはなしへ！');
}},
/* ━━━ 第二幕：やっつの せかい ━━━ */
{n:'1つめの たま：きんの さかな',async f(){
  const h=KK[1].hashi;await hiraku('1_ike',[['chatora',-1.05,3.02,.35,h(-1.05),.84],['cream',-2.10,3.02,.5,h(-2.10),.74],['saba',1.60,3.02,-.45,h(1.60),.84]]);mae(['hachi','gin','koge','mike']);const g=B.sakana('kin',1.0);g.userData.keep=1;add(g,.35,-.7,1.95);const o=B.tama(0,.8);o.visible=false;g.add(o);o.position.set(.72,.05,.1);o.scale.setScalar(.85);o.visible=true;let y=0;B.fx.push((dt,q)=>{if(y>0)g.rotation.y=.25*S(q*1.2)});
  await read('ちゃトラたちが ついたのは、\nいちばん はじめの おはなし。\nきんの さかなの いけです。');await say('chatora','なつかしいなあ。\nここで わい、ちいさな\nうそを ついて もうたんや。',{f:'flat'});splash(.35,1.95,1);await tween(1.0,(v,u)=>{g.position.y=mix(-.7,1.75,v)+.35*S(u*PI);g.rotation.z=.5*(1-v)});y=1;kao(['cream','saba'],'wide');await say('saba','きんの さかなだ！\nなにか くわえて\nいるぞ！',{f:'wide'});await say('cream','「この ひかる たまは、\nあなたの もの？」って\nきいてるよ。',{f:'wide'});await say('chatora','わいの もんや ない。\nさがしに きたんや。\nうそは、もう つかへん！',{f:'happy',k:'big'});
  guide('さかなを さわって、\n「ありがとう」を つたえよう！');await U.pick([{pos:()=>g.position.clone(),r:100}]);sfx('chime');const p=o.getWorldPosition(V3());g.remove(o);o.scale.setScalar(.85);add(o,p.x,p.y,p.z);tween(.9,(v,u)=>{g.position.y=mix(1.75,-.8,u*u)}).then(()=>splash(.35,1.95,1));await tama(0,p,V3(.28,2.75,2.5),o);kao(['chatora','cream','saba'],'happy');pyon(['chatora','cream','saba'],.18);
  await read('たまに うかんだ ことばは、\n「しょうじき」。\nひとつめの たまです！');
}},
{n:'2つめの たま：ゆきの もり',async f(){
  await hiraku('20_tebukuro',[['shiro',0,3.95,0,0,.80],['kinme',-2.15,3.45,.5,0,.76],['tare',2.15,3.45,-.5,0,.74]]);mae(['usumike','chashiro','hai','ginge','ushi']);const te=B.ref.te;
  await read('しろねこたちは、ゆきの もり。\nあの おおきな てぶくろが、\nまだ のこって いました。');await say('kinme','どこまでも、\nまっしろだね。\nたまは どこかなあ。',{f:'sad'});await say('tare','さむいよう……。\nぼくの マフラー、\nちいさいんだ。',{f:'sad'});await say('shiro','はんぶんこ しましょ。\nくっつけば、\nふたりとも あったかいわ。',{f:'happy'});await Promise.all([ugoku('kinme',-.98,3.62,1.1),ugoku('tare',.98,3.62,1.1)]);kao(['kinme','tare'],'happy');sfx('heart');
  guide('がめんを ながおし して、\nてぶくろも あたためよう！');const w=add(NK.glow('#ffb870',4.2,0),0,1.2,2.3);await osu(()=>V(0,1.25,2.9),1.8,v=>{te.haba(v);w.material.opacity=.6*v},0);await tama(1,V3(0,.9,2.05),V3(0,2.75,2.4));pyon(['shiro','kinme','tare'],.16);
  await read('てぶくろの なかから、\n「わけあう」の たまが\nぽかぽかと でて きました。');
}},
{n:'3つめの たま：ジャングル',async f(){
  await hiraku('21_kawabe',[['kuro',-1.20,2.95,.35,0,.86],['hyou',1.15,2.95,-.35,0,.86],['sabi',2.30,3.60,-.5,0,.76]]);mae(['abi','kemuri','siam','boss','kijishiro']);
  await read('ジャングルの どうぶつは、\nみんな だまって いました。\nことばが きえたからです。');await say('hyou','しーんと してるな。\nいつもは あんなに\nにぎやかなのに。',{f:'sad'});await say('sabi','みみを すまして ごらん。\nちいさな おとほど、\nだいじな ことを いうのさ。',{f:'happy'});
  const LF=[[-2.0,2.45,2.0,'#8af08a'],[.05,3.05,1.7,'#ffe27a'],[1.95,2.55,2.0,'#8ae0ff']].map(([x,y,z,co],i)=>{const g=new T.Group(),m=mt(co,{emissive:co,emissiveIntensity:.35,side:2});const q=me(new T.ShapeGeometry(B.sh.curve([[0,-.30],[.24,-.02],[.14,.26],[0,.40],[-.14,.26],[-.24,-.02]])),m,g);me(NK.box(.015,.62,.01),'#fff6d0',g,0,.0,.01);const gl=NK.glow(co,1.5,.35);g.add(gl);add(g,x,y,z);B.fx.push((dt,q)=>{g.rotation.z=.35*S(q*1.1+i*2);g.position.y=y+.08*S(q*1.5+i)});const r=me(new T.RingGeometry(.90,1,40),new T.MeshBasicMaterial({color:co,transparent:true,opacity:0,depthWrite:false}),null);r.userData.keep=1;r.position.set(x,y,z+.05);G9().add(r);return{g,gl,r,i,x,y,z,co,pos:()=>g.position.clone()}});
  await hitotsu(LF,'ひかる はっぱを さわって、\nおとを きこう！\n（あと {n}まい）',async q=>{for(let k=0;k<3;k++)wait(k*.22).then(()=>sfx('koto',[0,2,4,7,9][(q.i*2+k)%5]));await tween(.9,(v,u)=>{q.r.scale.setScalar(.1+1.1*u);q.r.material.opacity=.8*(1-u);q.gl.material.opacity=.35+.6*S(u*PI)},'lin')},{r:74});
  c.kuro.look=V3(.1,.4,1);await say('kuro','……きこえた。\nかわの なかで、\nだれか うたってる。',{f:'wide'});splash(.15,1.35,1);await tama(2,V3(.15,.05,1.35),V3(.10,2.70,2.4));c.kuro.look=null;pyon(['kuro','hyou','sabi'],.16);
  await read('「きく」の たまです。\nしずかに まったら、\nむこうから でて きました。');
}},
{n:'4つめの たま：つるぎの しろ',async f(){
  await hiraku('22_mori',[['hachi',-1.05,3.15,.35,0,.86],['gin',-2.30,2.95,.5,0,.84],['koge',1.60,3.10,-.45,0,.82]]);mae(['hai','ginge','ushi','abi']);const r=KK[22].iwa(),k=KK[22].ken();r.scale.setScalar(1.35);add(r,.25,0,2.05);add(k,.25,1.22,2.05);k.b.color.set('#8a7a70');const C=[[-1.6,4.05,1.0],[1.55,3.75,1.1]].map(([x,y,z],i)=>{const g=KK[29].kamigumo(1.1);add(g,x,y,z);B.fx.push((dt,q)=>g.position.y=y+.06*S(q*1.3+i*2));return g});B.light(B.LT.kami,1.4);
  await read('おしろの もりでは、\nいしに ささった つるぎが\nさびて いました。');await say('koge','かみなりぐもだ！\nにげた ほうが\nいいよ！',{f:'shock'});sfx('zap');await say('hachi','ぼくも、こわい。\nでも……こわいままでも、\nいっぽは だせる！',{f:'angry',k:'big'});await ugoku('hachi',-.62,2.95,.7);
  guide('ゆびを うえへ うごかして、\nつるぎを ひきぬこう！');const c0=new T.Color('#8a7a70'),c1=new T.Color('#eef4ff');await hiku(()=>V(.25,1.5,2.6),'up',v=>{k.position.y=1.22+1.15*v;k.b.color.copy(c0).lerp(c1,v);k.hika(v)},{len:.34,sp:.42,sfx:'clang',n:3});sfx('chime');B.light(B.LT[B.spreads['22_mori'].light],1.4);C.forEach(g=>tween(1.0,v=>g.scale.setScalar(Math.max(.01,1.1*(1-v)))).then(()=>g.visible=false));await tama(3,V3(.25,2.72,2.1),V3(.25,3.25,2.3));kao(['gin','koge'],'happy');pyon(['hachi','koge'],.18);
  await say('gin','みごと！ ゆうきとは、\nこわくない ことでは\nないのだな。',{f:'happy'});await read('つるぎの えに、\n「ゆうき」の たまが\nかがやいて いました。');
}},
{n:'としょかんで まつ',async f(){
  await hiraku('toshiro',[['lilac',0,2.85,0,0,.95]],'L');mae(['mike','usumike','chashiro','kemuri','siam']);const L=[0,1,2,3].map(i=>{const o=B.tama(i,.01);G9().add(o);return o});let k=0;B.fx.push((dt,q)=>L.forEach((o,i)=>{const a=q*.5+i*PI/2;o.position.set(1.55*Co(a),1.75+.55*S(a*1.0)+.05*S(q*1.7+i),2.35+.5*S(a));o.scale.setScalar(Math.max(.01,1.3*clamp(k*1.6-i*.2)));o.visible=k>.01;o.hika(.6)}));
  await read('かたりべが まつ としょかんへ、\nよっつの たまが\nとんで きました。');sfx('sparkle');await tween(1.5,v=>k=v,'lin');await say('lilac','よかった……。\nあと はんぶん。\nみんな、ぶじで いてね。',{f:'happy'});B.light(B.LT.sumi,1.8);await koe();c.lilac.face('shock');await say('lilac','いまの こえは……\nだれの おはなし？\nわたし、しらない……。',{f:'shock'});
  const a=await U.choice(t('かたりべに、なんて いう？'),[t('「だいじょうぶだよ」'),t('「こえを さがそう」')]);erabu('k2',a);B.light(B.LT.shiroi,1.6);if(a===0)await say('lilac','ありがとう……。\nその ひとことが、ランプ\nみたいに あったかい。',{f:'happy'});else await say('lilac','ええ。みんなが\nもどって きたら、\nいっしょに さがしましょう。',{f:'happy'});
}},
{n:'5つめの たま：おもちゃの きしゃ',async f(){
  await hiraku('23_senro',[['mike',-1.25,3.10,.35,0,.84],['usumike',-2.35,3.45,.5,0,.76],['chashiro',1.45,3.10,-.4,0,.84]]);mae(['boss','kijishiro','siam']);const K3=KK[23],r=K3.rail(6.2);add(r,0,0,1.95);const Tn=[K3.kikan(),K3.kasha(0),K3.kasha(2),K3.kasha(3)],P0=[.35,-.42,-1.10,-1.78];Tn.forEach((q,i)=>{q.scale.setScalar(1.35);add(q,P0[i],.07,1.95)});const o=B.tama(4,1.0);Tn[1].add(o);o.position.set(0,.62,0);o.visible=false;let d=0,sp=0,hk=0;B.fx.push((dt,t9)=>{d+=sp*dt;Tn.forEach((q,i)=>{if(sp>0||d>0){let x=P0[i]+d;x=((x+3.6)%7.2+7.2)%7.2-3.6;q.position.x=x}q.position.y=.07+(sp>0?.012*Math.abs(S(t9*14+i)):0);NK.hashi(q,2.55,.55)})});
  await read('よなかの おもちゃやさん。\nきかんしゃは、とまった まま\nうごきません。');await say('chashiro','ふるい おもちゃだからなあ。\nもう、だれも\nおぼえて ないのかも。',{f:'sad'});await say('usumike','そんな こと ないよ。\nだいじに された ひを、\nちゃんと おぼえてる。',{f:'happy'});await say('mike','「また あそぼうね」って、\nねじを まいて\nあげましょう。',{f:'happy'});
  guide('がめんを ながおし して、\nねじを まこう！');let n0=0;await osu(()=>V(.35,.7,2.3),1.9,v=>{const n=Math.floor(v*7);if(n>n0){n0=n;sfx('gear')}},0);sfx('whistle');o.visible=true;tween(1.6,v=>sp=.95*v);kao(['mike','usumike','chashiro'],'happy');pyon(['mike','usumike','chashiro'],.2);for(let i=0;i<5;i++)wait(i*.4).then(()=>sfx('chug'));await wait(2.6);const p=o.getWorldPosition(V3());Tn[1].remove(o);o.scale.setScalar(1.35);add(o,p.x,p.y,p.z);await tama(4,p,V3(.55,2.45,2.5),o);
  await read('きかんしゃが はこんで きたのは、\n「おもいで」の たま。\nポーーッと きてきが なりました。');
}},
{n:'6つめの たま：りゅうの みやこ',async f(){
  await hiraku('24_sora',[['hai',-1.35,3.10,.35,0,.86],['ushi',1.30,3.05,-.35,0,.86],['ginge',2.30,3.35,-.5,0,.76]]);const r=KK[24].ryu(1);B.G.add(r);const f=u=>{const a=-u*PI*2;return V3(1.85*Co(a),2.85+.72*S(a),1.25+.30*S(a*2))};let t0=.30,sp=0;const MS=new Map();r.traverse(o=>{if(o.isMesh&&!MS.has(o.material))MS.set(o.material,o.material.color.clone())});const iro=v=>{for(const[m,k]of MS){const g=.30*k.r+.55*k.g+.15*k.b;m.color.setRGB(mix(.35+.5*g,k.r,v),mix(.35+.5*g,k.g,v),mix(.38+.5*g,k.b,v))}};iro(0);B.fx.push(dt=>{t0+=dt*sp;r.oku(f,t0)});r.oku(f,t0);
  await read('ゆうやけの そらに、\nりゅうの えが ありました。\nでも、いろが ありません。');await say('ushi','えを かくのは にがてだ。\nはみだしたら、\nどう しよう……。',{f:'sad'});await say('hai','はみだして いいのさ。\n「すき」で かいた えは、\nいちばん つよい。',{f:'happy'});guide('ゆびを みぎへ はらって、\nりゅうに いろを ぬろう！');await harau(()=>V(0,2.6,2.0),'right',3,async i=>{sfx('ribbon');burst(-.8+.8*(i-1),2.9,1.8,18,['#5ac89a','#ffd04a','#ff8a6a'],1.6);await tween(.8,v=>iro((i-1+v)/3))});sfx('roll',1.5,1);tween(1.6,v=>sp=.085*v);kao(['hai','ushi','ginge'],'happy');pyon(['ushi','ginge'],.2);await say('ginge','ほっほう！ いろが つくと、\nえも うれしそうに\nわらうのう。',{f:'happy'});await wait(.6);const p=r.atama.position.clone();await tama(5,p,V3(0,2.55,2.5));
  await read('りゅうは、「だいすき」の たまを\nおとすと、そらを ひとまわり\nして みせました。');
}},
{n:'7つめの たま：おばけホテル',async f(){
  await hiraku('26_lobby',[['siam',-1.48,3.05,.4,0,.80],['abi',-2.42,3.65,.5,0,.72],['kemuri',1.65,3.05,-.45,0,.86]]);const g=new T.Group(),w=mt('#f4f0fa',{roughness:.95,side:2}),L=[[.02,1.52],[.22,1.48],[.38,1.32],[.46,1.0],[.52,.55],[.60,.06],[.64,0]].map(p=>new T.Vector2(...p));const q=me(new T.LatheGeometry(L,40),w,g);{const p=q.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.10*S(a*7)*(1-y/1.5);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}q.geometry.computeVertexNormals()}const e=[];for(const s of[-1,1]){const m=me(new T.SphereGeometry(.085,16,12),new T.MeshBasicMaterial({color:'#2a2040',transparent:true}),g,s*.15,1.14,.37);m.scale.set(1,1.5,.35);m.castShadow=false;e.push(m)}add(g,0,.10,1.95);let fu=1;B.fx.push((dt,t9)=>{if(fu){g.position.y=.14+.08*S(t9*1.6);g.rotation.z=.07*S(t9*1.1);g.position.x=.10*S(t9*.8)}});const st=me(new T.CylinderGeometry(.20,.28,.62,20),'#8a5a44',null);add(st,0,.31,1.95);st.visible=false;const rp=KK[26].ranpu();rp.scale.setScalar(1.15);add(rp,.72,0,3.25);const hk=add(NK.glow('#ffd890',5,0),0,1.2,2.5);
  await read('きりの おばけホテル。\nしろい なにかが、\nゆらゆら ゆれて います。');await say('siam','きゃあーーっ！\nで、でたーー！！',{f:'shock',k:'big'});await say('kemuri','まちな。こわい ときほど、\nよく みるんじゃ。\nランプで てらして ごらん。',{f:'normal'});guide('がめんを ながおし して、\nランプで てらそう！');await osu(()=>V(.3,1.0,2.8),1.9,v=>{hk.material.opacity=.55*v;e.forEach(m=>m.material.opacity=1-v)},0);e.forEach(m=>m.visible=false);fu=0;st.visible=true;const y0=g.position.y,x0=g.position.x,z0=g.rotation.z;const o=B.tama(6,1.1);add(o,0,.82,1.95);sfx('slip');await tween(.9,(v,u)=>{g.scale.set(1+.55*v,Math.max(.05,1-.95*v),1+.35*v);g.position.y=mix(y0,.02,v);g.position.x=mix(x0,0,v);g.rotation.z=z0*(1-v)});kao(['siam','abi'],'wide');
  await say('abi','なあんだ！\nカーテンが、たまに\nかぶさって いただけだよ！',{f:'happy',k:'big'});await tama(6,V3(0,.82,1.95),V3(0,2.55,2.4),o);kao(['siam','kemuri'],'happy');await read('「たしかめる」の たまです。\nてらして みたら、\nこわく なくなりました。');
}},
{n:'8つめの たま：ふかい うみ',async f(){
  await hiraku('27_kurageM',[['boss',-1.15,3.05,.35,0,.88],['kijishiro',1.20,3.05,-.35,0,.86]]);const s=KK[27].sen();s.scale.setScalar(.62);s.rotation.y=-.35;add(s,2.0,0,1.75);B.fx.push((dt,q)=>s.gl.material.opacity=.45+.15*S(q*2));
  await read('さいごは、ふかい うみの そこ。\nくろキジと キジしろは、\nせんすいかんで やって きました。');await say('kijishiro','まっくらで、\nなんにも わからない。\nもう かえろうか？',{f:'sad'});await say('boss','わからんから、\nおもろいんやないか！\nあの さき、なにが あるんやろ。',{f:'happy',k:'big'});
  const KG=[[-1.95,2.35,2.0,'#8ad8e8'],[.95,2.60,1.9,'#f0a8d0'],[-.35,3.10,1.7,'#c0a0f0']].map(([x,y,z,co],i)=>{const k=KK[27].kurage(co);k.scale.setScalar(1.15);add(k,x,y,z);k.gl.material.opacity=.15;B.fx.push((dt,q)=>{k.position.y=y+.10*S(q*1.2+i*2)});return{k,i,x,y,z,co,pos:()=>k.position.clone()}});
  await hitotsu(KG,'くらげを さわって、\nみちを てらそう！\n（あと {n}ひき）',async q=>{sfx('glow',q.i*3);await tween(.6,v=>{q.k.gl.material.opacity=.15+.75*v;q.k.m.emissiveIntensity=.12+.9*v});burst(q.x,q.y,q.z+.2,14,[q.co,'#fff'],1.3)},{r:74});B.light(KK[27].LT.hikaru,1.4);await tama(7,V3(-.35,2.95,1.75),V3(0,2.15,2.4));kao(['boss','kijishiro'],'happy');pyon(['boss','kijishiro'],.25);
  await read('くらげの かさの なかに、\n「しりたい」の たまが\nかくれて いたのです。');
}},
{n:'やっつ そろった',async f(){
  await hiraku('tama',[['lilac',0,2.70,0,0,.88],['chatora',-1.15,3.15,.35,0,.80],['hachi',1.15,3.15,-.35,0,.80],['mike',-2.30,3.05,.5,0,.78],['boss',2.30,3.05,-.5,0,.80]]);const R=B.ref;
  await read('しょうじき、わけあう、きく、\nゆうき、おもいで、だいすき、\nたしかめる、しりたい。');await read('やっつの たまが、\nとうとう そろいました！');await say('lilac','さあ、もじたち。\nもどって おいで！',{f:'happy',k:'big'});guide('ひかりの わを さわって、\nくるくる まわそう！');await U.pick([{pos:()=>V(0,2.72,1.2),r:150}]);sfx('roll',1.8,1);tween(1.6,v=>{R.sp=.25+4*v;R.hi=.5*v;R.mo=.8*v});await wait(2.4);burst(0,2.7,1.4,40,HC,2.6);sfx('chime');await wait(.6);sfx('wind',1.6);await tween(1.5,v=>{R.sp=4.25-4.2*v;R.hi=.5-.9*v;R.mo=.8*(1-v)});kao(['lilac','chatora','hachi','mike','boss'],'shock');
  await read('ところが……。\nもじは、ひとつも\nもどって きません。');await say('chatora','なんでや！？\nやっつ、ちゃんと\nそろえたやんか！',{f:'shock',k:'big'});await koe();await say('hachi','また、あの こえだ！\nとしょかんの、ずーっと\nおくから きこえる！',{f:'wide'});
}},
/* ━━━ 第三幕 ━━━ */
{n:'いちばん おくの たな',async f(){
  await hiraku('okut',[['lilac',.10,2.70,0,0,.88],['hachi',-1.25,3.20,.3,0,.82],['kuro',1.45,3.15,-.3,0,.84]]);const R=B.ref;
  await read('だれも いかない、\nとしょかんの いちばん おく。\nくらい ろうかが つづきます。');await say('lilac','わたしも……\nここへは、ずっと\nきて いませんでした。',{f:'sad'});let n=0;await hitotsu(R.L.map((g,i)=>({g,i,pos:()=>g.getWorldPosition(V3())})),'ランプを さわって、\nろうかを てらそう！\n（あと {n}つ）',async q=>{sfx('lamp');n++;if(n===2)B.light(B.LT.okuA,2);await tween(.6,v=>q.g.tomosu(v));const p=q.pos();burst(p.x,p.y+.1,p.z+.2,8,HC,.9)},{r:66});sfx('gale');tween(1.5,v=>R.kv=v);kao(['lilac','hachi'],'shock');await say('kuro','かぜが、つよく\nなって きた。\n……くるぞ！',{f:'angry',k:'big'});
}},
{n:'かみの あらし',async f(){
  await hiraku('arashi',[['mike',-1.15,3.15,.3,0,.84],['hachi',1.10,3.15,-.3,0,.84],['boss',-2.35,3.05,.5,0,.82],['kuro',2.35,3.05,-.5,0,.82]]);const R=B.ref,h=B.honko(1.1);h.position.set(0,2.0,1.0);h.userData.keep=1;h.visible=false;G9().add(h);B.fx.push(h.fx);
  sfx('gale');await read('ごおーーっ！！\nまっしろな かみの あらしが、\nおそいかかって きました。');await say('mike','もじを けした\nわるものは、\nこの なかに いるの！？',{f:'angry',k:'big'});await say('hachi','まって！ こわい ときほど、\nよく みるんだ。\n「たしかめる」の たまだよ！',{f:'wide'});const o=B.tama(6,.01);add(o,0,1.35,3.55);sfx('sparkle');await tween(.6,v=>o.scale.setScalar(Math.max(.01,1.5*v)),'back');guide('がめんを ながおし して、\nたまの ひかりで てらそう！');await osu(()=>V(0,1.4,3.6),2.4,v=>{o.hika(v);o.gl.scale.setScalar(1.2+3*v);R.v=1-v;R.sp=1-.8*v;h.visible=v>.35;h.scale.setScalar(Math.max(.01,1.1*clamp((v-.35)*2)))},0);tween(.5,v=>{o.scale.setScalar(Math.max(.01,1.5*(1-v)))}).then(()=>o.visible=false);sfx('soft');await tween(1.5,(v,u)=>h.position.set(.18*S(u*6)*(1-u),mix(2.0,0,v),mix(1.0,2.35,v)));B.light(B.LT.sumi,1.5);kao(['mike','hachi','boss','kuro'],'wide');
  await read('あらしの まんなかに いたのは、\nちいさな、ちいさな、\n1さつの ほんでした。');
}},
{n:'わすれられた ほん',async f(){
  await hiraku('sumi',[['hachi',-1.30,2.90,.5,0,.84],['mike',1.30,2.90,-.5,0,.84],['boss',-2.35,3.35,.5,0,.80],['lilac',2.35,3.35,-.5,0,.82]]);const h=B.ref.hon,at=V3(0,1.1,1.8);lookAll(['hachi','mike','boss','lilac'],at);kao(['hachi','mike','boss','lilac'],'wide');
  await hsay(h,'ごめんなさい……。\nもじを とったのは、\nわたしなの。');await hsay(h,'ここに きてから 100ねん、\nだれも わたしを\nひらいて くれなかった。');await hsay(h,'みんなの もじを かりたら、\nわたしも よんで もらえると\nおもったの……。');c.lilac.face('sad');await say('boss','……わるもんや\nなかったんやな。ずっと、\nさびしかったんやな。',{f:'sad'});const a=await U.choice(t('ちいさな ほんに、なんて いう？'),[t('「よんで みたい！」'),t('「そばに いるよ」')]);M.tome=a===0;save();if(a===0)await say('hachi','ねえ、よんで いい？\nきみの おはなし、\nぼく、しりたいんだ！',{f:'happy',k:'big'});else await say('mike','もう、ひとりじゃ ないわ。\nここに いるから、\nゆっくり はなしてね。',{f:'happy'});h.kao('wide');sfx('heart');await tween(1.2,v=>h.iro(.25*v));await hsay(h,'……ほんとうに？','wide');
}},
{n:'ひょうしを ひらく',async f(){
  await hiraku('sumi',[['lilac',-1.35,2.90,.5,0,.86],['chatora',1.35,2.90,-.5,0,.84],['hachi',-2.35,3.40,.5,0,.78],['mike',2.35,3.40,-.5,0,.78]]);const h=B.ref.hon,at=V3(0,1.1,1.8);h.iro(.25);h.kao('wide');lookAll(['lilac','chatora','hachi','mike'],at);
  await say('lilac','わたしこそ、ごめんなさい。\nかたりべなのに、\nあなたを わすれて いました。',{f:'sad'});await say('chatora','わいもや。ひょうしだけ みて、\n「つまらん」て いうた ほん、\nぎょうさん あるねん。',{f:'sad'});const o=B.tama(0,.01);add(o,0,2.55,1.9);sfx('sparkle');await tween(.8,v=>{o.scale.setScalar(Math.max(.01,1.4*v));o.hika(v)},'back');await read('「しょうじき」の たまが、\nふたりの うえで\nやさしく ひかりました。');
  guide('ゆびを みぎへ うごかして、\nそっと ひょうしを ひらこう！');await hiku(()=>V(0,1.15,2.3),'right',v=>h.hiraku(v),{len:.5,sp:.45,sfx:'paper',n:3});sfx('chime');burst(0,1.2,2.0,24,HC,1.6);await hsay(h,'あ……。\nひらいて、くれた……。','wide');kao(['lilac','chatora','hachi','mike'],'wide');await read('けれど、なかは まっしろ。\nよんで もらえない あいだに、\nじぶんの おはなしを わすれたのです。');
}},
{n:'しろい ページに',async f(){
  await hiraku('hakushi',[['hachi',-1.15,3.20,.3,0,.80],['mike',1.15,3.20,-.3,0,.80],['boss',-2.30,3.25,.5,0,.78],['lilac',2.30,3.25,-.5,0,.80]]);const R=B.ref,h=R.hon;h.iro(.3);
  await hsay(h,'やっぱり、だめよね。\nこんな まっしろな\nほんなんて……。');await say('hachi','だめじゃ ないよ！\nわすれたなら、いっしょに\nつくれば いいんだ！',{f:'happy',k:'big'});const TO=[[-2.1,1.45],[-2.5,2.7],[2.5,1.55],[1.9,2.9],[0,1.5],[-.2,4.0],[2.4,4.1],[0,2.7]];let n=0;h.kao('wide');
  await hitotsu(R.T.map((o,i)=>({o,i,pos:()=>o.position.clone()})),'ひかりを さわって、\nしろい ページに えを かこう！\n（あと {n}こ）',async q=>{const o=q.o,a=o.position.clone(),[x,y]=TO[q.i];o.sumi=1;sfx('fly');await tween(1.05,(v,u)=>o.position.set(mix(a.x,x,v),mix(a.y,y,v)+.4*S(u*PI),mix(a.z,.5,v)));o.visible=false;sfx('ting',n*2);burst(x,y,.6,20,[B.TC[q.i],'#fff'],1.8);n++;h.iro(.3+.7*n/8);if(n===4)h.kao('happy');tween(1.0,v=>R.egaku(q.i,v));await wait(.35)},{r:58,d:.4});h.iro(1);B.light(B.LT.iroL,1.5);tween(1.6,v=>R.sora(v));kao(['hachi','mike','boss','lilac'],'happy');pyon(['hachi','mike','boss','lilac'],.22);
  await read('うみ、ゆき、ジャングル、おしろ。\nきしゃ、りゅう、おばけ、くらげ。\nいままでの ぼうけんが、ひとつに！');await hsay(h,'わたしの おはなしが……\nうまれて いく……！','happy',{k:'big'});
}},
{n:'みんなで よもう',async f(){
  const al=N24.flat();await hiraku('yomu',H.nara24(N24));const h=B.honko(1.0);h.iro(1);h.kao('happy');h.position.set(0,0,4.50);h.userData.keep=1;G9().add(h);B.fx.push(h.fx);h.scale.setScalar(.01);tween(.5,v=>h.scale.setScalar(Math.max(.01,v)),'back');al.forEach(n=>{c[n].face('happy');c[n].look=V3(0,.9,5.2)});
  await read('24ひき ぜんいんが、\nちいさな ほんの まわりに\nあつまりました。');await say('lilac','むかし むかし、あるところに、\nだれにも よんで もらえない\nほんが ありました。',{f:'normal'});await say('tare','それで、それで？\nその ほんは、\nどう なったの？',{f:'wide'});await say('lilac','24ひきの ねこが、\nやっつの せかいを めぐって、\nその ほんを みつけました。',{f:'happy'});
  guide('がめんを ながおし して、\nこえを あわせて よもう！');let mv=0;const R2=B.mojis(G9(),40,(o,i,q,dt)=>{o.u=((o.u??o.p[0])+dt*.22*(1+.4*o.p[1]))%1;const u=o.u,a=u*7+o.p[2];o.position.set((.15+2.3*u)*Co(a),.9+3.6*u,mix(4.5,1.0,Math.min(1,u*1.3)));return mv*Math.min(1,u*6,(1-u)*4)},{c:['#fff2b0','#ffc8d8','#c8e8ff','#fff']});let k9=0;await osu(()=>V(0,.8,4.5),2.4,v=>{mv=v;h.gl.scale.setScalar(2.2+2*v);const n=Math.floor(v*8);if(n>k9){k9=n;sfx('koto',[0,2,4,7,9,12,14,16][n-1])}},0);sfx('chime');burst(0,1.1,4.6,40,HC,2.6);pyon(al,.25);await hsay(h,'ああ……！ よんで もらうって、\nこんなに\nあったかいんだ！','happy',{k:'big'});
}},
{n:'もじが せかいへ かえる',async f(){
  await hiraku('sekai',[['hachi',-1.30,3.10,.35,0,.84],['mike',1.30,3.10,-.35,0,.84],['boss',-2.35,3.40,.5,0,.80],['chatora',2.35,3.40,-.5,0,.80]]);const R=B.ref,h=B.honko(1.1);h.iro(1);h.kao('happy');h.position.set(0,0,3.05);h.userData.keep=1;G9().add(h);B.fx.push(h.fx);h.scale.setScalar(.01);tween(.5,v=>h.scale.setScalar(Math.max(.01,1.1*v)),'back');
  await read('ちいさな ほんから、\nもじが ながれぼしの ように\nとびだしました！');tween(1.6,v=>R.mo=.55*v);guide('ゆびを うえへ はらって、\nもじを せかいへ かえそう！');
  const o1=()=>{const s=KK[27].sen();s.scale.setScalar(.01);return[s,.50,V3(-1.85,2.72,1.25)]},o2=()=>{const g=new T.Group(),K3=KK[23];[K3.kikan(),K3.kasha(0),K3.kasha(3)].forEach((q,i)=>{q.position.x=-i*.56;g.add(q)});g.scale.setScalar(.01);return[g,1.0,V3(2.15,2.62,1.0)]},o3=()=>{const k=KK[29].kikyu();k.scale.setScalar(.01);return[k,.36,V3(.25,2.55,1.35)]};
  await harau(()=>V(0,1.6,3.1),'up',3,async i=>{const[g,s,p]=[o1,o2,o3][i-1]();g.position.set(0,1.0,3.0);g.traverse(q=>q.userData.keep=1);G9().add(g);sfx('fly');burst(0,1.3,3.1,22,HC,2);R.mo=.55+.15*i;await tween(1.2,(v,u)=>{g.position.set(mix(0,p.x,v),mix(1.0,p.y,v)+.5*S(u*PI),mix(3.0,p.z,v));g.scale.setScalar(Math.max(.01,s*v))});const q0=NK.time;B.fx.push((dt,q)=>{g.position.y=p.y+.10*S((q-q0)*1.1)});sfx('ting',i*3)});
  const r=KK[24].ryu(.75);B.G.add(r);let t0=0;const f2=u=>V3(-4.4+u*8.8,4.22+.20*S(u*PI*4),.48);B.fx.push(dt=>{t0+=dt*.13;r.oku(f2,t0%1.55);r.visible=true});r.oku(f2,0);sfx('roll',1.5,1);kao(['hachi','mike','boss','chatora'],'happy');pyon(['hachi','mike','boss','chatora'],.25);await say('mike','みて！ りゅうも、きしゃも、\nききゅうも！ みんな\nいろが もどったわ！',{f:'happy',k:'big'});await read('せかいじゅうの ほんが、\nいっせいに いろを\nとりもどしました。');
}},
{n:'ただいま',async f(){
  await hiraku('asafune',[['lilac',2.30,3.75,-.5,.28,.84]]);const R=B.ref,g=B.fune();g.P=[-2.2,.34,2.15];g.scale.setScalar(.92);const fx=(dt,q)=>{g.position.set(g.P[0],g.P[1]+.05*S(q*1.1),g.P[2]);g.rotation.z=.03*S(q*.9);g.fl.rotation.y=.4*S(q*3)};B.fx.push(fx);fx(0,NK.time);B.G.add(g);NK.kigae(['kuro','hachi','boss'],'W');B.nosu(g,[['boss',-.84,.02],['hachi',-.14,.10],['kuro',.66,.02]],.66);
  await read('あさひの なか、ねこたちは\nほんの ふねで\nとしょかんへ かえります。');guide('ゆびを みぎへ うごかして、\nほんの ふねを すすめよう！');await hiku(()=>V(-1.6,1.1,2.9),'right',v=>{g.P[0]=-2.2+2.45*v;R.sp=.35+1.9*S(v*PI)},{len:.5,sp:.40,sfx:'splash',n:3});R.sp=.3;sfx('bigbell');await say('lilac','おかえりなさーーい！\nずっと、ずっと、\nまって いましたよ！',{f:'happy',k:'big'});hop('lilac',.25);await say('kuro','……まって いる ひとの\nところへ かえる。\nいい ものだな。',{f:'happy'});
}},
{n:'あたらしい たな',async f(){
  await hiraku('toasa',[['lilac',-1.35,2.85,.4,0,.90],['hachi',1.35,2.95,-.4,0,.82],['boss',2.35,3.40,-.5,0,.80],['mike',-2.35,3.45,.5,0,.80]]);const R=B.ref,h=B.honko(1.05);h.iro(1);h.kao('happy');h.position.set(0,0,3.25);h.userData.keep=1;G9().add(h);B.fx.push(h.fx);h.scale.setScalar(.01);tween(.5,v=>h.scale.setScalar(Math.max(.01,1.05*v)),'back');
  await read('あさの としょかん。\nちいさな ほんの ばしょは、\nいちばん よく みえる たなです。');guide('ちいさな ほんを さわって、\nたなに かざろう！');await U.pick([{pos:()=>V(0,.5,3.3),r:110}]);sfx('fly');await tween(1.5,(v,u)=>h.position.set(0,mix(0,1.69,v)+.75*S(u*PI),mix(3.25,.74,v)));sfx('chime');burst(0,2.2,1.0,34,HC,2.2);tween(1,v=>R.dai.material.opacity=.6*v);kao(['lilac','hachi','boss','mike'],'happy');pyon(['lilac','hachi','boss','mike'],.2);await hsay(h,'もう、さびしくない。\nこんどは わたしが、\nあなたを まって いるね。','happy');await say('lilac','むかしの おはなしを たずねると、\nあたらしい おはなしが うまれる。\nあなたが おしえて くれました。',{f:'happy'});
}},
{n:'30さつめの おいわい',async f(){
  const al=N24.flat();await hiraku('utage',H.nara24(N24));al.forEach(n=>{c[n].face('happy');c[n].look=NK.camera.position});await read('やっつの せかいから もどった\n24ひき みんなで、\nおいわいの パーティーです！');await say('chatora','みんなで よんだ ほんは、\nみんなの たからもんや！',{f:'happy',k:'big'});pyon(al,.2);await H.wakeru(al,s=>{const g=B.honcook(s);g.scale.setScalar(s>.9?.95:s>.5?.80:.36);return g},[0,.04,4.70],{t1:'ほんの クッキーを さわって、\nみんなに わけて あげてね。',t2:'さいごの いちまいは、{na}の ぶん！\nさわって、たべてね。'});al.forEach(n=>c[n].act='');await read('ふるい おはなしの なかには、\nあたらしい あしたが\nかくれて いる。');
}},
{n:'さいごの しろい ページ',async f(){
  omoidasu();await hiraku('saigo',[['lilac',-1.45,2.90,.35,0,.88],['hachi',1.45,2.90,-.35,0,.82]]);const R=B.ref,h=R.hon;
  await read('パーティーの あと、\nかたりべは きづきました。\nさいごの ページが、まだ しろいのです。');await hsay(h,'そこはね、\nわざと あけて あるの。\nつづきを かく ひとの ために。','happy');await say('lilac','その ひとは、いま\nこの えほんを よんで いる、\n{na}です。',{f:'happy',v:{na:naL()}});const nb=(NK.lang||'ja')==='ja'&&na().length>8?'\n'+na():na();if(M.k1===0)await read('「わたしが いく！」と いった、\nゆうきの ある {na}。',{na:nb});else if(M.k1===1)await read('「みんなで いこう！」と いった、\nなかまを たいせつに する {na}。',{na:nb});if(M.k2===0)await read('「だいじょうぶだよ」と いって くれた、\nこころの あたたかい {na}。',{na:nb});else if(M.k2===1)await read('「こえを さがそう」と いった、\nみみを すませる {na}。',{na:nb});
  guide('がめんを ながおし して、\nさいごの ページに\nもじを うかべよう！');const tx=t('{na}の\nおはなし',{na:na()});let k9=0;await osu(()=>V(0,2.4,.8),2.6,v=>{R.kaku(tx,v);R.gl.material.opacity=.10*v;const n=Math.floor(v*7);if(n>k9){k9=n;sfx('ting',n*2)}},0);R.kaku(tx,1);sfx('chime');burst(0,2.5,1.0,50,HC,2.8);kao(['lilac','hachi'],'happy');pyon(['lilac','hachi'],.3);await wait(.5);await read('つづきは、\nあしたから はじまります。');
}},
{n:'きょうの たからもの',async f(){
  await hiraku('oshie',[['hai',0,2.7]],'L');await H.takara(M.tome===true?t('{na}は、「よんで みたい！」と いえたね。しりたいと おもう きもちは、だれかの こころを ひらく かぎに なるよ。',{na:na()}):M.tome===false?t('{na}は、「そばに いるよ」と いえたね。なにも できないと おもう ときも、そばに いる ことは できるんだよ。',{na:na()}):t('おうちに、しばらく よんで いない ほんは あるかな？ きょう、1さつ ひらいて みよう。'));
}});
}
