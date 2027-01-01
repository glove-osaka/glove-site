/* 第10章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
const pos=o=>()=>o.position.clone(),deru=(o,x,y,z,s=1,d=0)=>{add(o,x,y,z);o.scale.setScalar(.01);wait(d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));o.s0=s;return o},kesu=o=>tween(.2,v=>o.scale.setScalar(Math.max(.01,(o.s0||1)*(1-v)))).then(()=>{o.visible=false}),mina=(L,f='happy',h=.25)=>L.forEach((n,i)=>wait(i*.07).then(()=>{c[n].face(f);h&&hop(n,h)})),ojigi=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*k)),naoru=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*(1-k)));
const ks=(L,msg,f,r=64,dy=.35)=>hitotsu(L.map((o,i)=>({o,i,pos:()=>o.position.clone().add(V(0,dy,0))})),msg,f,{r}),nara=(L,g=1.05,z=4.2,s=1,x0=0)=>L.map((o,i)=>deru(o,x0+(i-(L.length-1)/2)*g,.03,z,s,i*.1)),mado=async(o,x,y,z,s=1)=>{add(o,x,y,z);o.scale.setScalar(.01);sfx('paper');await tween(.4,v=>o.scale.setScalar(s*v+.01),'back');o.s0=s;return o};
const ji=(L,w,h,o={})=>B.kami(w,h,(g,a,b)=>{g.fillStyle=o.col||'#3a1a14';g.textAlign='center';g.textBaseline='middle';const n=L.length;L.forEach((s,i)=>{let f=a*(o.f||60)/190;f=Math.min(f,b*.80/n);g.font=`500 ${f}px ${NK.font()}`;const y=b*(n>1?(i+.5)/n*.86+.07:.53);g.lineWidth=f*.05;g.strokeStyle=g.fillStyle;g.lineJoin='round';g.fillText(s,a/2,y,a*.90);g.measureText(s).width<a*.9&&g.strokeText(s,a/2,y)})},{px:384}),chizu=()=>shot({x:0,y:.55,z:2.75,w:6.0,h:4.4,pitch:.72,yaw:0},1),nadasu=async R=>{R.na.forEach((p,i)=>wait(i*.12).then(()=>{sfx('pop');tween(.3,v=>p.dasu(v),'back')}));await wait(.6)};
const X0=(L,i,g)=>(i-(L.length-1)/2)*g;
const fuda8=async(T8,msg,F,o={})=>{const n=T8.length,w=o.w||(n>3?.92:1.06),L=nara(T8.map(s=>{const a=t(q(s)).split('\n');return ji(a,w,o.h||(a.length>1?.72:.60),{f:o.f||(Math.max(...a.map(x=>x.length))>4?40:58),col:o.col||'#4a2a6a'})}),o.g||w+.10,o.z||4.25,1,o.x||0);await ks(L,msg,async(p,i)=>{sfx('ting',i*3);burst(p.o.position.x,.75,p.o.position.z+.1,12,HC);tween(.3,v=>p.o.scale.setScalar(1+.12*S(v*PI)));F[p.i]&&await F[p.i]()},n>3?48:56,.3);o.nokosu||await Promise.all(L.map(kesu))};
const mono8=async(O,msg,F,o={})=>{const n=O.length,L=nara(O,o.g||(n>3?.96:1.14),o.z||4.2,o.s||1,o.x||0);await ks(L,msg,async(p,i)=>{sfx(o.sfx||'ting',i*3);burst(p.o.position.x,.7,p.o.position.z+.1,12,HC);if(o.to){tween(.5,v=>p.o.scale.setScalar((o.s||1)*(1-.45*v)));await fly(p.o,o.to[0]+(o.to[3]||0)*(p.i-(n-1)/2),o.to[1],o.to[2],.6,.55)}else tween(.35,v=>p.o.position.y=.03+.18*S(v*PI));F[p.i]&&await F[p.i]()},n>3?50:58,o.dy||.3);o.nokosu||await Promise.all(L.map(kesu));return L};
const tap8=async(P,n,msg,F,f)=>{const g=typeof P==='function'?P:()=>P;guide(msg,{n});for(let i=0;i<n;i++){await U.pick([{pos:g,r:105}],{d:.15});await f(i);if(F[i])await F[i]();if(i<n-1)guide(msg,{n:n-1-i})}};
const ten8=(P,msg,f)=>hitotsu(P.map((p,i)=>({i,p,pos:typeof p==='function'?p:()=>p.isVector3?p:p.position.clone().add(V(0,.25,0))})),msg,f,{r:54,d:.2});
const fl8=(n=26,C=['#f8b8cc','#fff','#fcd0dc'],sp=.5)=>{const A=[...Array(n)].map((_,i)=>{const o=new T.Group();me(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:C[i%C.length]}),o).scale.set(1,.3,.8);add(o,rnd(-2.6,2.6),rnd(.2,3.9),rnd()<.5?rnd(1.5,2.3):rnd(3.9,4.35));o.y=o.position.y;o.x=o.position.x;o.p=rnd(7);return o});B.fx.push((dt,tt)=>A.forEach(o=>{o.y-=dt*sp;if(o.y<.05){o.y=3.9;o.visible=false}else o.visible=true;o.position.set(o.x+.22*S(tt*1.2+o.p),o.y,o.position.z);o.rotation.z=S(tt*2+o.p)}));return A};
const ame8=(n=44,c='#dcecf8')=>{const A=[...Array(n)].map(()=>{const o=me(new T.CylinderGeometry(.008,.008,.30,5),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6}),new T.Group()).parent;add(o,rnd(-3,3),rnd(.2,4.4),rnd()<.5?rnd(1.2,2.3):rnd(3.9,4.4));o.y=o.position.y;o.v=rnd(4,6);return o});B.fx.push(dt=>A.forEach(o=>{o.y-=dt*o.v;if(o.y<.1){o.y=4.4;o.visible=false}else o.visible=true;o.position.y=o.y}));return A};
const maki8=async(s,w=1.9,msg='ゆびを みぎへ うごかして、\nまきものを ひらこう！§指を右へ動かして、\n巻物を開こう！')=>{const g=B.maki(1.0,(p,a,b)=>{p.fillStyle='#2a1a14';p.textAlign='center';p.textBaseline='middle';p.font='500 150px "NK Kiwi"';p.fillText(t(q(s)),a/2,b/2+6,a*.9)},w,.62);g.hiraku(.03);await mado(g,0,.06,4.15);guide(msg);await hiku(()=>V(0,.5,4.2),'right',v=>g.hiraku(.03+.97*v),{len:.45,sp:.6,sfx:'paper',n:4});sfx('chime');burst(0,.9,4.3,30,HC);return g};
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),fs=Math.min(40,230/s.length*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:10,t:'すまの あらし§須磨の嵐',nm:{kuro:'きりつぼていの まぼろし§桐壺帝のまぼろし',sabi:'明石の入道（あかしの にゅうどう）§明石の入道'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nすままで あいに きた\nともだちは？§第1問。\n須磨まで会いに来た\n友だちは？',['とうのちゅうじょう§頭中将','うだいじん§右大臣','すえつむはな§末摘花'],0,'せいかい！ みんなが おそれる なか、\nひとりで あいに きたんだ。§正解！みんながおそれる中、\n一人で会いに来たんだ。'],['だい2もん。\nゆめに でて きて\nたすけて くれたのは？§第2問。\n夢に出てきて\n助けてくれたのは？',['むらさきのうえ§紫の上','ちちの きりつぼてい§父の桐壺帝','すずめ'],1,'せいかい！ 「はやく この うらを され」と\nおしえて くれたよ。§正解！「早くこの浦を去れ」と\n教えてくれたよ。'],['だい3もん。\nあらしの あと、むかえの\nふねが きたのは どこから？§第3問。\n嵐のあと、むかえの\n舟が来たのはどこから？',['なら§奈良','いせ§伊勢','あかし§明石'],2,'せいかい！ すまの すぐ ちかく、\nあかしから きたんだ。§正解！須磨のすぐ近く、\n明石から来たんだ。']],R:{d:['須磨（すま）・明石（あかし）'],w:'だい12〜13じょう§第12〜13帖',i:'みやこを はなれた げんじは、さみしい うみべで むらさきのうえたちを おもって くらす。おおきな あらしに おそわれた よる、なき ちちが ゆめに でて きて、そこを はなれるように つげる。§都をはなれた源氏は、さみしい海べで紫の上たちを思ってくらす。大きな嵐におそわれた夜、亡き父が夢に出てきて、そこをはなれるように告げる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['むらさきしきぶが『げんじものがたり』を すまの ばめんから かきはじめた、という いいつたえが ある。§紫式部が『源氏物語』を須磨の場面から書きはじめた、という言いつたえがある。','じゅうごやの つきを みて、げんじは みやこを なつかしんだ。いしやまでらの いいつたえも つきの よる。§十五夜の月を見て、源氏は都をなつかしんだ。石山寺の言いつたえも月の夜。','とうのちゅうじょうは、うだいじんに にらまれるのを かくごで あいに きた。ほんとうの ともだちだと わかる ばめん。§頭中将は、右大臣ににらまれるのをかくごで会いに来た。本当の友だちだとわかる場面。','「すまがえり」と いう ことばが ある。すまの じょうで よむのを やめて しまう ことを いう。§「須磨がえり」という言葉がある。須磨の帖で読むのをやめてしまうことをいう。']},G:{n:'あらしの うみを こえろ§あらしの海をこえろ'},P:[
{n:'だいにまくの はじまり§第二幕の始まり',async f(){
await enter('shin8',[['mike',-1.3,2.95,.4,0,.84]]);
await say('mike','だいにまくは、げんじが もういちど\nかがやくまでの おはなし。\nあたらしい ひとたちです。§第二幕は、源氏がもういちど\nかがやくまでのお話。\n新しい人たちです。',{f:'happy'});
await keizu([['あかしのにゅうどう§明石の入道',['#8a6a4a'],860,110,'あかしに すむ おぼうさん。\nむすめの しあわせを ねがう ちち。§明石に住むおぼうさん。\n娘のしあわせを願う父。'],['あかしのきみ§明石の君',['#4a3a34'],860,340,'にゅうどうの むすめ。ことが じょうず。\nひかえめで かしこい。§入道の娘。琴が上手。\nひかえめでかしこい。'],['ひかるげんじ§光源氏',['#2a2430','#fff'],520,340,'ものがたりの しゅじんこう。\nつらい たびから もどれる？§物語の主人公。\nつらい旅からもどれる？'],['むらさきのうえ§紫の上',['#fbf8f4'],180,340,'げんじの そばで、るすを\nまもって いる ひと。§源氏のそばで、留守を\n守っている人。'],['あかしのひめぎみ§明石の姫君',['#f0e4d4'],700,590,'げんじと あかしのきみの むすめ。\nやがて きさきに なります。§源氏と明石の君の娘。\nやがてきさきになります。'],['ゆうぎり§夕霧',['#c8c8d0'],380,590,'げんじと あおいのうえの むすこ。\nまじめな べんきょうか。§源氏と葵の上の息子。\nまじめな勉強家。'],['たまかずら§玉鬘',['#e8b070','#fff'],130,590,'ゆうがおの むすめ。\nずっと ゆくえが わからない。§夕顔の娘。\nずっと行方がわからない。']],[[0,1],[2,1],[3,2],[1,4],[2,5],[3,6,1]],'えの ひとを さわって みよう。\n（あと {n}にん）§絵の人をさわってみよう。\n（あと {n}人）');
await say('mike','それでは、さみしい うみべ、\nすまから はじめましょう。§それでは、さみしい海べ、\n須磨から始めましょう。',{f:'normal'});
}},
{n:'うみべの くらし§海べのくらし',async f(){
await enter('suma8',[['hachi',-1.3,3.0,.4,0,.84],['chatora',1.35,3.0,-.4,0,.84]]);
await read('すまの うみべの ちいさな いえ。\nきこえるのは、\nなみの おとばかりです。§須磨の海べの小さな家。\n聞こえるのは、\n波の音ばかりです。');
await say('hachi','こんやは じゅうごやだったね。\nみやこでも、みんな この つきを\nみて いるだろうか。§今夜は十五夜だったね。\n都でも、みんなこの月を\n見ているだろうか。',{f:'sad'});
await tsuki(.2,1.9,3.1,.40);
await say('chatora','みやこの おかしが、\nなつかしいです……。§都のお菓子が、\nなつかしいです……。',{f:'sad'});
await mono8([B.tegami8(1),B.tegami8(1),B.tegami8(1) ],'てがみを さわって、みやこの\nみんなへ とどけよう。\n（あと {n}つ）§手紙をさわって、都の\nみんなへとどけよう。\n（あと{n}つ）',[async()=>{await say('hachi','むらさきのうえへ。\nげんきで いますか。§紫の上へ。\n元気でいますか。',{f:'sad'});},async()=>{await say('hachi','ふじつぼさまへ。\nおとうとは おおきく なりましたか。§藤壺さまへ。\n弟は大きくなりましたか。',{f:'normal'});},async()=>{await say('hachi','はなちるさとへ。\nたちばなは、さきましたか。§花散里へ。\nたちばなは、さきましたか。',{f:'happy'});}],{to:[0,2.4,1.6,.5]});
}},
{n:'とも、きたる§友、来たる',async f(){
await enter('sumah8',[['hachi',-1.35,3.0,.4,0,.84],['chatora',0.05,2.85,0,0,.72],['boss',1.45,3.0,-.4,0,.84]]);
await say('chatora','げんじさま！\nだれか きます！§源氏さま！\nだれか来ます！',{f:'wide',k:'big'});
await say('boss','お〜い！ げんじ〜！\nいきとるか〜！§お〜い！源氏〜！\n生きとるか〜！',{f:'happy',k:'big'});
await say('hachi','とうのちゅうじょう！ なぜ ここへ！\nうだいじんに しられたら、\nあなたまで……！§頭中将！なぜここへ！\n右大臣に知られたら、\nあなたまで……！',{f:'shock',k:'big'});
await say('boss','かまへん！ ともだちに あうのに、\nだれの ゆるしが\nいるんや！§かまへん！友だちに会うのに、\nだれのゆるしが\nいるんや！',{f:'happy'});
await tap8(V(0,1.1,3.9),3,'ふたりを さわって、\nさいかいを よろこぼう！\n（あと {n}かい）§二人をさわって、\n再会をよろこぼう！\n（あと{n}回）',[],async i=>{sfx(['pop','boing','chime'][i]);c.hachi.face('happy');c.hachi.hopUp(.15);c.boss.hopUp(.18);burst((i-1)*1.2,1.6,3.5,20,HC)});
await read('ふたりは よどおし かたり、\nしを つくり、ないて\nわらいました。§二人は夜どおし語り、\n詩を作り、泣いて\nわらいました。');
await say('boss','かえらな あかん。……かならず、\nみやこで また あうで！§帰らなあかん。……かならず、\n都でまた会うで！',{f:'sad'});
}},
{n:'おおあらし§大嵐',async f(){
await enter('suma8',[['hachi',-1.3,3.0,.4,0,.84],['chatora',1.3,3.0,-.4,0,.84]]);
B.light({...B.LT.are,bg:'#1a2028'},0);
ame8(60,'#b8d0e8');sfx('gale');
await read('はる。とつぜん、ものすごい\nあらしに なりました。§春。とつぜん、ものすごい\n嵐になりました。');
await say('chatora','うわあ！ やねが\nとびそうです〜！§うわあ！屋根が\nとびそうです〜！',{f:'shock',k:'big'});
guide('ゆびを したへ うごかして、やねを\nしっかり おさえよう！§指を下へ動かして、屋根を\nしっかりおさえよう！');await hiku(()=>V(0,1.2,3.9),'down',v=>{c.chatora.tiltG.rotation.z=-.16*S(v*PI*3);c.hachi.tiltG.rotation.z=.12*S(v*PI*3)},{len:.42,sp:.4,sfx:"creak",n:6});
c.chatora.tiltG.rotation.z=0;c.hachi.tiltG.rotation.z=0;
await tap8(V(0,3.0,1.6),2,'かみなりを さわって、\nしずめよう！\n（あと {n}かい）§かみなりをさわって、\nしずめよう！\n（あと{n}回）',[],async i=>{sfx('thud');B.light({...B.LT.to,bg:'#f0f4ff'},.06);await wait(.14);B.light({...B.LT.are,bg:'#1a2028'},.2);burst(0,3.0,1.8,24,['#fff','#ffe870'])});
await say('hachi','うみの かみさま。どうか、\nこのものたちだけでも\nおたすけ ください。§海の神さま。どうか、\nこの者たちだけでも\nお助けください。',{f:'sad'});
}},
{n:'ちちの ゆめ§父の夢',async f(){
await enter('yume8',[['hachi',-1.3,3.0,.4,0,.84],['kuro',1.3,3.0,-.4,0,.84]]);
const g9=NK.glow('#fff0b0',3.0,.5);add(g9,1.3,1.1,2.4);
await say('kuro','げんじよ。なぜ、こんな\nところに いるのだ。§源氏よ。なぜ、こんな\n所にいるのだ。',{f:'happy'});
await say('hachi','ちちうえ！？ ……ちちうえ！§父上！？……父上！',{f:'shock'});
await say('kuro','はやく ふねに のり、この\nうらを さりなさい。\nわたしが まもって いる。§早く舟にのり、この\n浦を去りなさい。\nわたしが守っている。',{f:'normal'});
guide('ちちの てを ながく おさえて、\nにぎろう。§父の手を長くおさえて、\nにぎろう。');await osu(()=>V(1.3,1.0,3.5),1.6,v=>{g9.material.opacity=.5+.4*v;g9.scale.setScalar(3+v)},0);
sfx('chime');burst(1.3,1.5,3.5,36,HC);
await say('hachi','（あたたかい……。ゆめでも、\nあえて うれしいです）§（あたたかい……。夢でも、\n会えてうれしいです）',{f:'sad'});
await read('めを さますと、\nあらしは やんで いました。§目をさますと、\n嵐はやんでいました。');
}},
{n:'むかえの ふね§むかえの舟',async f(){
await enter('sumah8',[['hachi',-1.5,3.0,.4,0,.84],['sabi',1.5,3.0,-.4,0,.84]]);
const f9=B.fune8(.62);add(f9,2.6,.02,4.1);f9.visible=false;
await read('そこへ いっそうの ふねが\nちかづいて きました。§そこへ一そうの舟が\n近づいてきました。');
f9.visible=true;
guide('ゆびを ひだりへ うごかして、\nふねを きしに つけよう。§指を左へ動かして、\n舟を岸につけよう。');await hiku(()=>V(.6,.5,4.3),'left',v=>{f9.position.x=mix(2.6,0,v);f9.rotation.z=.04*S(v*12)},{len:.5,sp:.34,sfx:"splash",n:5});
await say('sabi','わしは あかしの にゅうどう。\nゆめの おつげで、あなたを\nおむかえに きました！§わしは明石の入道。\n夢のお告げで、あなたを\nおむかえに来ました！',{f:'happy'});
await say('hachi','こちらも、ゆめで\nいわれたのです。\n「ふねに のれ」と……！§こちらも、夢で\n言われたのです。\n「舟にのれ」と……！',{f:'wide'});
await read('ふしぎな かぜに のって、ふねは\nすいすいと あかしへ\nすすみました。§不思議な風にのって、舟は\nすいすいと明石へ\n進みました。');
}}]});
}
