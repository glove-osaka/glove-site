/* 第23章 */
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
NK.SHO({no:23,t:'むらさきのうえとの わかれ§紫の上との別れ',nm:{hyou:'おさない 匂宮（におうのみや）§おさない匂宮',cream:'明石の中宮（あかしの ちゅうぐう）§明石の中宮',kinme:'おとも§お供'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nむらさきのうえが ねがって\nいたのは？§第1問。\n紫の上が願って\nいたのは？',['あまに なる こと§尼になること','りょこう§旅行','おしろに すむ こと§お城に住むこと'],0,'せいかい！ でも げんじは さみしくて、\nゆるせなかったんだ。§正解！でも源氏はさみしくて、\nゆるせなかったんだ。'],['だい2もん。\nむらさきのうえが におうのみやに\nたのんだのは？§第2問。\n紫の上が匂宮に\nたのんだのは？',['すもうの けいこ§すもうのけいこ','こうばいと さくらを みる こと§紅梅と桜を見ること','おかねを ためる こと§お金をためること'],1,'せいかい！ 「はなの ときには、ここで\nあそんでね」と たのんだよ。§正解！「花の時には、ここで\n遊んでね」とたのんだよ。'],['だい3もん。\nさいごの うたに よんだ\nものは？§第3問。\nさいごの歌によんだ\nものは？',['やまと かわ§山と川','まりと ねこ§まりと猫','はぎの はの つゆ§萩の葉の露'],2,'せいかい！ かぜで こぼれる つゆに、\nじぶんの いのちを かさねたんだ。§正解！風でこぼれる露に、\n自分の命をかさねたんだ。']],R:{d:['御法（みのり）'],w:'だい40じょう§第40帖',i:'ながく びょうきだった むらさきのうえは、あまに なりたいと ねがうが、げんじは ゆるさない。はるに さいごの ほうえを ひらいて ひとびとに わかれを つげ、あきの よあけ、あかしのちゅうぐうに てを とられて なくなる。§ながく病気だった紫の上は、尼になりたいと願うが、源氏はゆるさない。春にさいごの法会をひらいて人びとに別れをつげ、秋の夜明け、明石の中宮に手をとられて亡くなる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['このとき、げんじは 51さい。むらさきのうえは 43さいくらいと かんがえられて いる。§この時、源氏は51才。紫の上は43才くらいと考えられている。','はぎの つゆの うたを、げんじ・むらさきのうえ・ちゅうぐうの さんにんで よみあった。§萩の露の歌を、源氏・紫の上・中宮の三人でよみあった。','むらさきのうえが かわいがった におうのみやは、ちゅうぐうの こ。だい4まくの もう ひとりの しゅやくに なる。§紫の上がかわいがった匂宮は、中宮の子。第4幕のもう一人の主役になる。','ゆうぎりは、むかし かぜの ひに いちどだけ みた むらさきのうえの うつくしさを、ずっと わすれなかった。§夕霧は、むかし風の日に一度だけ見た紫の上の美しさを、ずっとわすれなかった。']},G:{n:'はなの おもいで あつめ§花の思い出あつめ'},P:[
{n:'ねがい§願い',async f(){
await enter('shinyo8',[['shiro',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await read('びょうきの あと、むらさきのうえは\nずっと よわいままでした。§病気のあと、紫の上は\nずっと弱いままでした。');
await say('shiro','おねがいが あります。\nあまに なって、しずかに\nいのりたいのです。§お願いがあります。\n尼になって、しずかに\nいのりたいのです。',{f:'normal'});
await say('hachi','それだけは……。\nあなたが いない いえなんて、\nかんがえられない。§それだけは……。\nあなたがいない家なんて、\n考えられない。',{f:'sad'});
await say('shiro','…………。\n（このかたは、むかしから\nさみしがりや ですね）§…………。\n（この方は、むかしから\nさみしがりやですね）',{f:'sad'});
await tap8(V(0,.8,3.9),2,'ふたりの あいだの あかりを\nともそう。\n（あと {n}かい）§二人の間の灯りを\nともそう。\n（あと{n}回）',[],async i=>{if(!B.ref.a9){B.ref.a9=B.akari(1);add(B.ref.a9,0,.02,3.8)}B.ref.a9.tomosu(.5+.5*i);sfx('lamp');burst(0,1.0,3.9,14,HC)});
await read('むらさきのうえは、もう なにも\nいいませんでした。§紫の上は、もうなにも\n言いませんでした。');
}},
{n:'はなの したの おわかれ§花の下のお別れ',async f(){
await enter('niwa8',[['shiro',0,2.95,0,0,.84],['koge',-1.6,3.0,.4,0,.84],['kemuri',1.6,3.0,-.4,0,.84]]);
fl8(26);
await read('はる。むらさきのうえは、おおきな\nおいのりの かいを\nひらきました。§春。紫の上は、大きな\nおいのりの会を\nひらきました。');
await say('shiro','あかしのきみ。はなちるさと。\nながい あいだ、ありがとう。§明石の君。花散里。\n長い間、ありがとう。',{f:'happy'});
await say('koge','そんな、おわかれの ような\nことを……。§そんな、お別れのような\nことを……。',{f:'sad'});
await say('kemuri','わたしこそ、\nありがとう ございました。§わたしこそ、\nありがとうございました。',{f:'sad'});
await mono8([B.hana8('#f8a8c0'),B.hana8('#fff'),B.hana8('#f8d050')],'はなを さわって、みんなへ\nわたそう。\n（あと {n}つ）§花をさわって、みんなへ\nわたそう。\n（あと{n}つ）',[async()=>{await say('shiro','ひめを うんで くれて、\nありがとう。§姫を産んでくれて、\nありがとう。',{f:'happy'});},async()=>{await say('shiro','いつも やさしい てがみを、\nありがとう。§いつもやさしい手紙を、\nありがとう。',{f:'happy'});},async()=>{await say('shiro','この はるの おにわに、\nありがとう。§この春のお庭に、\nありがとう。',{f:'happy'});}]);
await read('だれにも いわなかったけれど、\nみんな、わかって いました。§だれにも言わなかったけれど、\nみんな、わかっていました。');
}},
{n:'におうのみやとの やくそく§匂宮との約束',async f(){
await enter('niwa8',[['shiro',1.3,3.0,-.4,0,.84],['hyou',-0.5,3.15,.2,0,.58]]);
await read('むらさきのうえが とくに\nかわいがって いたのは、\nちゅうぐうの こ、におうのみやです。§紫の上がとくに\nかわいがっていたのは、\n中宮の子、匂宮です。');
await say('shiro','わたしが いなくなったら、\nおもいだして くれますか？§わたしがいなくなったら、\n思い出してくれますか？',{f:'happy'});
await say('hyou','いやだ！ おばあさまは、\nおとうさまより おかあさまより\nだいすきなんだから！§いやだ！おばあさまは、\nお父さまよりお母さまより\n大好きなんだから！',{f:'sad'});
guide('におうのみやを ながく おさえて、\nそばへ いかせて あげよう。§匂宮を長くおさえて、\nそばへ行かせてあげよう。');await osu(()=>V(.4,.8,3.8),1.8,v=>{c.hyou.root.position.x=-.5+.7*v},0);
await say('shiro','おとなに なったら、この いえに\nすんで、こうばいと さくらを\nたいせつに してね。§大人になったら、この家に\n住んで、紅梅と桜を\n大切にしてね。',{f:'happy'});
await say('hyou','……うん。やくそく。',{f:'sad'});
sfx('sparkle');burst(.5,1.3,3.7,30,HC);
}},
{n:'はぎの つゆ§萩の露',async f(){
await enter('aki8',[['shiro',0,2.95,0,0,.84],['hachi',-1.6,3.0,.4,0,.84],['cream',1.6,2.95,-.4,0,.78]]);
B.light({...B.LT.yuu,bg:'#3a2028'},0);
await read('あきの ゆうぐれ。かぜが、\nおにわの はぎを\nゆらして います。§秋の夕ぐれ。風が、\nお庭の萩を\nゆらしています。');
const A9=[-.9,-.3,.3,.9].map((x,i)=>{const g=new T.Group();me(new T.CylinderGeometry(.012,.016,.5,8),'#5a8a4a',g,0,.25,0,0,0,.15);for(let k=0;k<4;k++)me(new T.SphereGeometry(.045,10,8),'#d878b0',g,-.03-.02*k,.26+.07*k,.03);const d=me(new T.SphereGeometry(.045,14,10),new T.MeshStandardMaterial({color:'#e8f8ff',roughness:.05,emissive:'#a8d8f0',emissiveIntensity:.5}),g,.06,.40,.06);g.d=d;add(HM.keep(g),x,.02,4.15);return g});
await say('shiro','はぎの はの つゆは、かぜが\nふけば すぐに こぼれる。\nわたしの いのちの よう……。§萩の葉の露は、風が\nふけばすぐにこぼれる。\nわたしの命のよう……。',{f:'sad'});
await ten8([...A9],'つゆを そっと さわって みよう。\n（あと {n}つ）§露をそっとさわってみよう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',(3-i)*3);tween(.6,v=>{p.p.d.position.y=.40-.38*v;p.p.d.scale.setScalar(1-.6*v)});burst(p.p.position.x+.06,.1,4.3,8,['#dff4ff','#fff'])});
await say('hachi','あなたの いない\nせかいなんて、\nかんがえられない……。§あなたのいない\n世界なんて、\n考えられない……。',{f:'sad'});
await say('cream','おかあさま……！\nてを、にぎって います。§お母さま……！\n手を、にぎっています。',{f:'sad'});
}},
{n:'よあけ§夜明け',async f(){
await enter('niwayo8',[['hachi',-1.2,3.0,.4,0,.84],['gin',1.3,3.0,-.4,0,.84]]);
await read('よるが あける ころ。つゆが\nきえるように、むらさきのうえは\nしずかに さりました。§夜が明けるころ。露が\n消えるように、紫の上は\nしずかに去りました。');
await say('hachi','きたやまで すずめを おいかけて\nいた、ちいさな おんなのこ……。\nずっと、いっしょだった。§北山ですずめを追いかけて\nいた、小さな女の子……。\nずっと、いっしょだった。',{f:'sad'});
await say('gin','ちちうえ……。§父上……。',{f:'sad'});
const s9=B.suzume(1.2);add(s9,0,.02,4.0);
await tap8(s9.position.clone().add(V(0,.3,0)),1,'すずめを さわって、そらへ\nはなして あげよう。\n（あと {n}かい）§すずめをさわって、空へ\nはなしてあげよう。\n（あと{n}回）',[],async i=>{sfx('chime');await tween(1.6,(v,u)=>{s9.position.set(1.2*S(v*2.4),.02+3.4*v,mix(4.0,1.8,v));s9.tobu(1.1*S(u*60))},'lin');s9.visible=false;burst(.8,3.2,2.0,30,HC)});
await say('hachi','ねがいを、かなえて\nあげれば よかった。……\nどうして、ことわったのだろう。§願いを、かなえて\nあげればよかった。……\nどうして、ことわったのだろう。',{f:'sad'});
await read('げんじの せかいから、\nひかりが きえました。§源氏の世界から、\n光が消えました。');
}}]});
}
