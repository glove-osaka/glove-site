/* 第2章 */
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
NK.SHO({no:2,t:'ゆうがおの はな§夕顔の花',nm:{siam:'ふしぎな かげ§ふしぎな影',ushi:'ゆうがおの おとも§夕顔のお供'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nゆうがおの いえの かきねに\nさいて いた はなは？§第1問。\n夕顔の家のかきねに\nさいていた花は？',['しろい はな§白い花','あおい バラ§青いバラ','チューリップ'],0,'せいかい！ ゆうがおは、ゆうがたに さいて、\nあさには しぼむ はなだよ。§正解！夕顔は、夕方にさいて、\n朝にはしぼむ花だよ。'],['だい2もん。\nはなを のせて わたされた\nものは？§第2問。\n花をのせてわたされた\nものは？',['おさら§お皿','おうぎ§扇','くつ'],1,'せいかい！ よい かおりの する、\nしろい おうぎだったね。§正解！よいかおりのする、\n白い扇だったね。'],['だい3もん。\nゆうがおは、だれの なまえを\nしらなかった？§第3問。\n夕顔は、だれの名前を\n知らなかった？',['じぶんの なまえ§自分の名前','はなの なまえ§花の名前','げんじの なまえ§源氏の名前'],2,'せいかい！ ふたりとも、なまえを いわずに\nあって いたんだ。§正解！二人とも、名前を言わずに\n会っていたんだ。']],R:{d:['帚木（ははきぎ）・空蝉（うつせみ）・夕顔（ゆうがお）'],w:'だい2〜4じょう§第2〜4帖',i:'あめの よるに ともだちと かたりあった げんじは、まちの ちいさな いえで、ゆうがおと いう ひとと であう。しかし ふたりの じかんは、とつぜん おわる。§雨の夜に友だちと語りあった源氏は、町の小さな家で、夕顔という人と出会う。しかし二人の時間は、とつぜん終わる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['ゆうがおは、もともと とうのちゅうじょうの たいせつな ひとだった。ちいさな むすめが いて、のちに「たまかずら」として とうじょうする。§夕顔は、もともと頭中将の大切な人だった。小さな娘がいて、のちに「玉鬘」として登場する。','だい3じょうの うつせみは、うすい ころもを いちまい のこして げんじから さった ひと。ころもが「セミの ぬけがら」の ようだと、この なまえに なった。§第3帖の空蝉は、うすい衣を一まい残して源氏から去った人。衣が「セミのぬけがら」のようだと、この名前になった。','ゆうがおの みからは、のりまきに いれる「かんぴょう」が できる。§夕顔の実からは、のりまきに入れる「かんぴょう」ができる。']},G:{n:'よるの はなを つもう§夜の花をつもう'},P:[
{n:'あめの よるの おしゃべり§雨の夜のおしゃべり',async f(){
await enter('shinyo8',[['hachi',-1.35,3.0,.4,0,.84],['boss',1.35,3.0,-.4,0,.84],['chatora',0.1,3.35,0,0,.74]]);
await read('あめの よる。おとなに なった\nげんじの へやに、ともだちが\nあつまりました。§雨の夜。大人になった\n源氏のへやに、友だちが\nあつまりました。');
await say('boss','わしは とうのちゅうじょう！\nげんじの しんゆうで、\nいちばんの ライバルや！§わしは頭中将！\n源氏の親友で、\nいちばんのライバルや！',{f:'happy',k:'big'});
await say('chatora','ぼくは これみつ。げんじさまの\nおともです。……\nおやつ、まだですか？§ぼくは惟光。源氏さまの\nお供です。……\nおやつ、まだですか？',{f:'happy'});
await say('boss','どんな ひとが すてきか、\nくらべっこ しようや。§どんな人がすてきか、\nくらべっこしようや。',{f:'normal'});
await fuda8(['てがみが じょうず§手紙が上手','よく わらう§よく笑う','さみしがり'],'ふだを さわって、はなしを\nきこう。\n（あと {n}まい）§札をさわって、話を\n聞こう。\n（あと{n}枚）',[async()=>{await say('hachi','じを みると、こころまで\nわかる きが しますね。§字を見ると、心まで\nわかる気がしますね。',{f:'happy'});},async()=>{await say('chatora','ぼくは、ごはんを\nおいしそうに たべるひと！§ぼくは、ごはんを\nおいしそうに食べる人！',{f:'happy'});},async()=>{await say('boss','……むかし、おとなしい ひとが\nおってな。だまって\nいなくなって しもた。§……昔、おとなしい人が\nおってな。だまって\nいなくなってしもた。',{f:'sad'});}]);
await say('boss','ちいさな むすめも おったんや。\nいまごろ、どこに\nおるんやろ。§小さな娘もおったんや。\n今ごろ、どこに\nおるんやろ。',{f:'sad'});
await read('この はなしを、げんじは あとで\nおもいだす ことに\nなります。§この話を、源氏はあとで\n思い出すことに\nなります。');
}},
{n:'しろい はなの いえ§白い花の家',async f(){
await enter('yugao8',[['hachi',-1.4,3.0,.4,0,.84],['chatora',1.5,3.0,-.4,0,.84]]);
koe8('ushi',.9,2.0);
await say('hachi','これみつ、あの しろい はなは\nなんだろう？§惟光、あの白い花は\nなんだろう？',{f:'wide'});
await say('chatora','ゆうがおと いう はなです。\nゆうがたに さいて、\nあさには しぼみます。§夕顔という花です。\n夕方にさいて、\n朝にはしぼみます。',{f:'normal'});
const e9=B.ogi(1.1,'#fff8ec','#e8d8b0'),f9=B.yugao(.9);f9.position.set(0,.18,.06);e9.add(f9);HM.keep(e9);await mado(e9,1.0,.25,3.9,1.1);
await say('ushi','どうぞ、この おうぎに\nはなを のせて。§どうぞ、この扇に\n花をのせて。',{f:'normal'});
guide('おうぎを ひだりへ はらって、げんじに\nとどけよう。§扇を左へはらって、源氏に\n届けよう。');await H.harau(()=>V(.6,.7,4.0),'left',1,async i=>{sfx('whoosh');await fly(e9,-1.0,.25,3.9,.5,.7);burst(-1,.9,4.0,20,['#fff','#ffe8a0'])});
await say('hachi','よい かおり……。\nうたが かいて ある。\nだれの いえだろう？§よいかおり……。\n歌が書いてある。\nだれの家だろう？',{f:'happy'});
}},
{n:'なまえの ない ふたり§名前のない二人',async f(){
await enter('yugao8',[['hachi',-1.3,3.0,.4,0,.84],['chashiro',1.3,3.0,-.4,0,.84]]);
await read('げんじは、みぶんを かくして\nその いえに かよいました。\nおんなのひとの なは、ゆうがお。§源氏は、身分をかくして\nその家に通いました。\n女の人の名は、夕顔。');
await say('chashiro','あなたは、どなた？\nおかおも みせて\nくださらないのね。§あなたは、どなた？\nお顔も見せて\nくださらないのね。',{f:'happy'});
await say('hachi','あなたこそ、おなまえは？§あなたこそ、お名前は？',{f:'happy'});
await say('chashiro','わたしは、なのるほどの\nものでは ありません。§わたしは、名のるほどの\n者ではありません。',{f:'normal'});
guide('ゆびで ながく おさえて、\nあかりを ともそう。§指で長くおさえて、\n灯りをともそう。');await osu(()=>V(0,.9,3.6),1.8,v=>{if(!B.ref.h9){B.ref.h9=B.hotaru(14);add(B.ref.h9,0,.2,3.2)}B.ref.h9.children.forEach((w,i)=>w.visible=i<14*v)},0);
sfx('sparkle');
await say('chashiro','……なぜでしょう。\nあなたと いると、\nあんしんします。§……なぜでしょう。\nあなたといると、\n安心します。',{f:'happy'});
await read('にぎやかな おやしきより、\nこの ちいさな いえが、げんじは\nすきに なりました。§にぎやかなお屋敷より、\nこの小さな家が、源氏は\n好きになりました。');
}},
{n:'ふしぎな かげ§ふしぎな影',async f(){
await enter('areya8',[['hachi',-0.8,3.05,.2,0,.84],['chashiro',0.8,3.05,-.2,0,.84]]);
B.light({...B.LT.toyoru,bg:'#10142a'},0);
await read('ある よる、ふたりは だれも いない\nふるい おやしきへ\nでかけました。§ある夜、二人はだれもいない\n古いお屋敷へ\n出かけました。');
await say('chashiro','……なんだか、\nこわいわ。',{f:'sad'});
sfx('gale');const y9=new T.Group();me(new T.SphereGeometry(.42,26,18),new T.MeshBasicMaterial({color:'#8a7ad0',transparent:true,opacity:.0,depthWrite:false}),y9,0,1.0,0);me(new T.ConeGeometry(.5,1.2,26,1,true),new T.MeshBasicMaterial({color:'#8a7ad0',transparent:true,opacity:.0,side:2,depthWrite:false}),y9,0,.5,0);HM.keep(y9);add(y9,0,.5,2.0);await tween(1,v=>y9.children.forEach(m=>m.material.opacity=.34*v));
await say('hachi','だれだ！？',{f:'shock',k:'big'});
await tap8(V(0,1.4,2.2),3,'かげを さわって、\nおいはらおう！\n（あと {n}かい）§影をさわって、\n追いはらおう！\n（あと{n}回）',[],async i=>{sfx('whoosh');burst(0,1.5,2.4,14,['#8a7ad0','#fff']);y9.children.forEach(m=>m.material.opacity=.34*(1-(i+1)/3));y9.scale.setScalar(1-.2*(i+1))});
y9.visible=false;
await say('hachi','ゆうがお？ ゆうがお！\nめを あけて ください！§夕顔？夕顔！\n目を開けてください！',{f:'sad'});
await read('かげが きえた とき、ゆうがおは\nもう いきを して\nいませんでした。§影が消えた時、夕顔は\nもう息をして\nいませんでした。');
await kieru('chashiro');
}},
{n:'きえた はな§消えた花',async f(){
await enter('yugao8',[['hachi',-1.2,3.0,.4,0,.84],['chatora',1.2,3.0,-.4,0,.84]]);
B.light({...B.LT.yuu,bg:'#3a2028'},0);
await say('hachi','なまえも きけなかった。\nほんとうの ことを、なにも\nしらなかったんだ。§名前も聞けなかった。\n本当のことを、なにも\n知らなかったんだ。',{f:'sad'});
await say('chatora','……とうのちゅうじょうさまの、\nたいせつな ひとだったそうです。\nむすめさんも いると……。§……頭中将さまの、\n大切な人だったそうです。\n娘さんもいると……。',{f:'sad'});
await say('hachi','あの あめの よるの はなしの……！§あの雨の夜の話の……！',{f:'shock',k:'big'});
await mono8([B.yugao(1.1),B.yugao(1.1),B.yugao(1.1)],'しぼんだ はなを さわって、\nおわかれを しよう。\n（あと {n}つ）§しぼんだ花をさわって、\nお別れをしよう。\n（あと{n}つ）',[async()=>{await read('ひとつめは「ごめんなさい」。§一つめは「ごめんなさい」。');},async()=>{await read('ふたつめは「ありがとう」。§二つめは「ありがとう」。');},async()=>{await read('みっつめは「わすれません」。§三つめは「わすれません」。');}]);
await say('hachi','あのこを さがそう。\nいつか、きっと。§あの子をさがそう。\nいつか、きっと。',{f:'sad'});
await read('その むすめが みつかるのは、\nずっと ずっと\nあとの ことです。§その娘が見つかるのは、\nずっとずっと\nあとのことです。');
}}]});
}
