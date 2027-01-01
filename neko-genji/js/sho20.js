/* 第20章 */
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
NK.SHO({no:20,t:'ねこが みすを あげた ひ§猫が御簾を上げた日',nm:{usumike:'女三宮（おんなさんのみや）§女三宮',saba:'朱雀院（すざくいん）§朱雀院'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nみすを あげて しまった\nのは？§第1問。\n御簾を上げてしまった\nのは？',['ねこ§猫','つよい かぜ§強い風','こども§子ども'],0,'せいかい！ ねこの ひもが ひっかかって、\nなかが みえたんだ。§正解！猫のひもがひっかかって、\n中が見えたんだ。'],['だい2もん。\nそのとき みえた ひめは？§第2問。\nその時見えた姫は？',['むらさきのうえ§紫の上','おんなさんのみや§女三宮','あかしのきみ§明石の君'],1,'せいかい！ かしわぎは ひとめで、むちゅうに\nなって しまったよ。§正解！柏木は一目で、むちゅうに\nなってしまったよ。'],['だい3もん。\nみんなが おにわで して\nいたのは？§第3問。\nみんながお庭でして\nいたのは？',['すもう','ゆきがっせん§雪がっせん','けまり'],2,'せいかい！ けまりは、まりを おとさずに\nけりつづける あそびだよ。§正解！けまりは、まりを落とさずに\nけり続ける遊びだよ。']],R:{d:['若菜上（わかなじょう）'],w:'だい34じょう§第34帖',i:'すざくいんの むすめ・おんなさんのみやが、げんじの あたらしい おくさまに なる。むらさきのうえは つらい きもちを かくして ほほえむ。はるの けまりの ひ、ねこが みすを ひっかけ、かしわぎが おんなさんのみやの すがたを みて しまう。§朱雀院の娘・女三宮が、源氏の新しい奥さまになる。紫の上はつらい気もちをかくしてほほえむ。春のけまりの日、猫が御簾をひっかけ、柏木が女三宮の姿を見てしまう。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「わかな」は じょうげに わかれ、『げんじものがたり』で いちばん ながい。§「若菜」は上下に分かれ、『源氏物語』でいちばん長い。','げんじは 40さい。そのころは 40さいで ちょうじゅの おいわいを した。§源氏は40才。そのころは40才で長寿のお祝いをした。','ねこは ちゅうごくから きた めずらしい どうぶつで、ひもを つけて たいせつに かわれて いた。§猫は中国から来ためずらしい動物で、ひもをつけて大切にかわれていた。','かしわぎは あとで この ねこを かりて かわいがった。なきごえが「ねう ねう（ねよう）」と きこえた、と かかれて いる。§柏木はあとでこの猫をかりてかわいがった。鳴き声が「ねうねう（寝よう）」と聞こえた、と書かれている。']},G:{n:'けまりを つづけよう§けまりをつづけよう'},P:[
{n:'だいさんまくの はじまり§第三幕の始まり',async f(){
await enter('shin8',[['mike',-1.3,2.95,.4,0,.84]]);
await say('mike','だいさんまくは、しずかで\nかなしい おはなしです。でも、\nとても たいせつな まくなのです。§第三幕は、しずかで\nかなしいお話です。でも、\nとても大切な幕なのです。',{f:'normal'});
await keizu([['すざくいん§朱雀院',['#c8c0b8'],880,110,'げんじの おにいさん。\nもとの みかどです。§源氏のお兄さん。\nもとの帝です。'],['おんなさんのみや§女三宮',['#b8bcc8','#fff'],880,340,'すざくいんの むすめ。\nまだ おさない こころの ひめ。§朱雀院の娘。\nまだ幼い心の姫。'],['ひかるげんじ§光源氏',['#2a2430','#fff'],590,340,'もうすぐ 40さい。\nかがやきに、かげが……。§もうすぐ40才。\nかがやきに、かげが……。'],['むらさきのうえ§紫の上',['#fbf8f4'],310,340,'げんじを ずっと ささえて\nきた、たいせつな ひと。§源氏をずっと支えて\nきた、大切な人。'],['とうのちゅうじょう§頭中将',['#7a6a50'],130,110,'げんじの ライバル。\nいまは だいじょうだいじんです。§源氏のライバル。\n今は太政大臣です。'],['かしわぎ§柏木',['#a89078','#fff'],130,590,'とうのちゅうじょうの むすこ。\nけまりの めいじん。§頭中将の息子。\nけまりの名人。'],['かおる§薫',['#f6f2ec'],740,590,'おんなさんのみやの こ。このこにも\nひみつが あります。§女三宮の子。この子にも\n秘密があります。']],[[0,1],[1,2],[2,3],[4,5],[1,6]],'えの ひとを さわって みよう。\n（あと {n}にん）§絵の人をさわってみよう。\n（あと {n}人）');
await say('mike','そして このしょうでは、いっぴきの\nねこが、ものがたりを おおきく\nうごかします。にゃあ。§そしてこの章では、一匹の\n猫が、物語を大きく\n動かします。にゃあ。',{f:'happy'});
}},
{n:'あたらしい おくさま§新しい奥さま',async f(){
await enter('shin8',[['saba',1.35,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await say('saba','わたしは びょうきで、しゅっけする。\nしんぱいなのは、おさない むすめの\nおんなさんのみやだ。§わたしは病気で、出家する。\n心配なのは、幼い娘の\n女三宮だ。',{f:'sad'});
await say('saba','げんじよ。あのこを、\nあなたの つまに して\nまもって くれないか。§源氏よ。あの子を、\nあなたの妻にして\n守ってくれないか。',{f:'sad'});
await say('hachi','（ことわりたい……。でも、\nそのひめも ふじつぼさまの めい。\nにて いるのだろうか……）§（ことわりたい……。でも、\nその姫も藤壺さまのめい。\n似ているのだろうか……）',{f:'sad'});
await fuda8(['ことわる','ひきうける§引き受ける'],'げんじは どうする？ ふだを\nさわって みよう。\n（あと {n}まい）§源氏はどうする？札を\nさわってみよう。\n（あと{n}枚）',[async()=>{await say('hachi','（ことわれば、あにうえが\nかなしむ……）§（ことわれば、兄上が\n悲しむ……）',{f:'normal'});},async()=>{await say('hachi','（ひきうければ、\nむらさきのうえが かなしむ……）§（引き受ければ、\n紫の上が悲しむ……）',{f:'sad'});}]);
await say('hachi','……わかりました。\nおひきうけ します。§……わかりました。\nお引き受けします。',{f:'normal'});
await read('この へんじが、ろくじょういんの\nしあわせを、しずかに\nくずして いきます。§この返事が、六条院の\nしあわせを、しずかに\nくずしていきます。');
}},
{n:'ほほえむ ひと§ほほえむ人',async f(){
await enter('fuyuyo8',[['shiro',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await say('hachi','あなたへの きもちは、\nなにも かわりません。§あなたへの気もちは、\nなにも変わりません。',{f:'sad'});
await say('shiro','ええ。わかって います。\nいって いらっしゃいませ。§ええ。わかっています。\n行っていらっしゃいませ。',{f:'happy'});
await read('むらさきのうえは わらって、\nげんじの きものに かおりを\nたいて あげました。§紫の上はわらって、\n源氏の着物に香りを\nたいてあげました。');
await kieru('hachi');c.shiro.face('sad');
guide('むらさきのうえを ながく おさえて、\nほんとうの きもちを きこう。§紫の上を長くおさえて、\n本当の気もちを聞こう。');await osu(()=>V(1.3,.9,3.7),1.8,v=>{c.shiro.tiltG.rotation.x=.14*v},0);
await say('shiro','（わたしには、もどる いえも、\nこどもも いない。あのひと\nだけが、すべてだったのに）§（わたしには、もどる家も、\n子どももいない。あの人\nだけが、すべてだったのに）',{f:'sad',q:1});
await read('そのよる、むらさきのうえは\nねむれずに、ゆきの おにわを\nみて いました。§その夜、紫の上は\n眠れずに、雪のお庭を\n見ていました。');
}},
{n:'けまりの ひ§けまりの日',async f(){
await enter('niwa8',[['gin',-1.5,3.0,.4,0,.84],['kijishiro',1.5,3.0,-.4,0,.84]]);
fl8();const m9=B.temari(.9);add(m9,-1.0,.1,3.9);
await say('kijishiro','はるだ！ ゆうぎり、\nけまりを しよう！§春だ！夕霧、\nけまりをしよう！',{f:'happy',k:'big'});
await say('gin','よし！ かしわぎには\nまけないぞ！§よし！柏木には\n負けないぞ！',{f:'happy'});
await tap8(V(0,.8,4.0),5,'まりを さわって、\nたかく けりあげよう！\n（あと {n}かい）§まりをさわって、\n高くけり上げよう！\n（あと{n}回）',[],async i=>{sfx('boing');c[i%2?'kijishiro':'gin'].hopUp(.16);const a=i%2?1:-1;await fly(m9,i%2?-1:1,.1,3.9,1.5,.75);burst(i%2?-1:1,.3,4.0,10,['#ffd060','#fff'])});
await say('gin','かしわぎ！ どこを みて\nいるんだ？§柏木！どこを見て\nいるんだ？',{f:'wide'});
await say('kijishiro','（あの みすの むこうに、\nおんなさんのみやさまが……）§（あの御簾のむこうに、\n女三宮さまが……）',{f:'wide'});
}},
{n:'にゃあ！',async f(){
await enter('niwa8',[['usumike',1.35,2.55,-.4,0,.80],['kijishiro',-1.5,3.1,.4,0,.84]]);
const s9=B.misu8(1.15);add(s9,1.35,.02,3.05);const n9=B.koneko(1.0,'#f4f0ea','#3a3038');add(n9,.2,.02,4.1);n9.rotation.y=PI;const n8=B.koneko(1.15,'#c8a070','#8a5a3a');add(n8,1.15,.02,4.1);n8.rotation.y=PI;
await read('おおきな ねこに おわれて、\nちいさな ねこが とびだし\nました。§大きな猫におわれて、\n小さな猫がとび出し\nました。');
guide('ゆびを ひだりへ はらって、\nねこを はしらせよう！§指を左へはらって、\n猫を走らせよう！');await H.harau(()=>V(.5,.6,4.2),'left',1,async i=>{sfx('meow');tween(.7,v=>{n9.position.x=mix(.2,-.75,v);n9.position.y=.02+.25*Math.abs(S(v*9));n8.position.x=mix(1.15,.15,v)});await wait(.35);sfx('whoosh');await tween(.5,v=>s9.ageru(v),'back');burst(1.35,1.9,3.3,30,HC)});
await say('usumike','きゃっ……！',{f:'wide',k:'big'});
shot({x:.5,y:1.1,z:2.8,w:4.2,h:3.2,pitch:.14,yaw:0},.7);
await say('kijishiro','あ…………！！',{f:'shock',k:'big'});
await read('ひもが ひっかかり、みすが\nあがって しまったのです。\nなかの ひめが、まるみえに。§ひもがひっかかり、御簾が\n上がってしまったのです。\n中の姫が、まる見えに。');
await say('kijishiro','（なんて、\nかわいい ひとだ……）§（なんて、\nかわいい人だ……）',{f:'wide'});
shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6);
await read('たった いっぴきの ねこが、\nみんなの うんめいを\nかえて しまいました。§たった一匹の猫が、\nみんなの運命を\n変えてしまいました。');
}},
{n:'ねこを だいて§猫を抱いて',async f(){
await enter('shinyo8',[['kijishiro',0,3.0,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.2,h:3.4,pitch:.16,yaw:0},.1);const n9=B.koneko(1.2,'#f4f0ea','#3a3038');add(n9,0,.02,4.05);
await say('kijishiro','あのひとに あいたい……。\nでも、げんじの だいじんの\nおくさまだ……。§あの人に会いたい……。\nでも、源氏の大臣の\n奥さまだ……。',{f:'sad'});
await read('かしわぎは、あのときの ねこを\nかりて きました。§柏木は、あの時の猫を\nかりてきました。');
await tap8(V(0,.5,4.1),3,'ねこを さわって、\nなでて あげよう。\n（あと {n}かい）§猫をさわって、\nなでてあげよう。\n（あと{n}回）',[],async i=>{sfx(i===2?'munch':'meow');tween(.4,v=>n9.position.y=.02+.10*S(v*PI));burst(0,.8,4.2,12,['#ffb0c0','#fff'])});
await read('「ねう、ねう」。');
await say('kijishiro','「ねよう、ねよう」だって？\nふふ、せっかちだなあ。',{f:'happy'});
await say('kijishiro','……おまえは いいな。\nあのひとに、だっこして\nもらえて。§……おまえはいいな。\nあの人に、だっこして\nもらえて。',{f:'sad'});
}}]});
}
