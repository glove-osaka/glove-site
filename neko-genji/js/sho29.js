/* 第29章 */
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
NK.SHO({no:29,t:'たすけられた うきふね§助けられた浮舟',nm:{kinme:'薫（かおる）§薫',abi:'浮舟（うきふね）§浮舟',sabi:'横川の 僧都（よかわの そうず）§横川の僧都',koge:'尼の 母（あまの はは）§尼の母',kemuri:'妹の 尼（いもうとの あま）§妹の尼'},kigae:k=>{HM.kigae('koge','ama',HM.J8('#9a98a8',HM.KA.shiro,{b:'#8c8a9a'}));HM.kigae('kemuri','ama',HM.J8('#a8a090',HM.KA.shiro,{b:'#9a9282'}));if(k>=4)HM.kigae('abi','ama',HM.J8('#b8b4c4',HM.KA.shiro,{b:'#a8a4b6'}))},music:MU8,Q:[['だい1もん。\nうきふねを たすけたのは？§第1問。\n浮舟を助けたのは？',['よかわの そうず§横川の僧都','とうのちゅうじょう§頭中将','におうのみや§匂宮'],0,'せいかい！ きの したで たおれて いた\nうきふねを、たすけて くれたんだ。§正解！木の下でたおれていた\n浮舟を、助けてくれたんだ。'],['だい2もん。\nたすけられた うきふねは、\nなにを して すごした？§第2問。\n助けられた浮舟は、\nなにをしてすごした？',['けまり','じを かく れんしゅう§字を書く練習','ふなあそび§舟あそび'],1,'せいかい！ 「てならい」は、じや うたを\nかく ことだよ。§正解！「手習」は、字や歌を\n書くことだよ。'],['だい3もん。\nうきふねが えらんだ みちは？§第3問。\n浮舟がえらんだ道は？',['みやこに もどる§都にもどる','ふねで たびに でる§舟で旅に出る','あまに なる§尼になる'],2,'せいかい！ はじめて じぶんで、じぶんの\nみちを きめたんだ。§正解！はじめて自分で、自分の\n道を決めたんだ。']],R:{d:['蜻蛉（かげろう）・手習（てならい）'],w:'だい52〜53じょう§第52〜53帖',i:'ある あさ、うきふねは うじから いなく なって いた。かおるも におうのみやも、なくなったと おもって かなしむ。しかし うきふねは そうずに たすけられ、ひえいざんの ふもとの おので あまたちと くらして いた。§ある朝、浮舟は宇治からいなくなっていた。薫も匂宮も、亡くなったと思って悲しむ。しかし浮舟は僧都に助けられ、比叡山のふもとの小野で尼たちとくらしていた。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「かげろう」は、はかなく きえやすい ものの たとえ。§「蜻蛉」は、はかなく消えやすいもののたとえ。','よかわの そうずは、じっさいに いた げんしんと いう おぼうさんが モデルだと いわれて いる。§横川の僧都は、じっさいにいた源信というお坊さんがモデルだといわれている。','いもうとの あまは、なくした むすめの かわりの ように うきふねを たいせつに した。§妹の尼は、亡くした娘のかわりのように浮舟を大切にした。','「てならい」は こころに うかんだ うたを、だれに みせるとも なく かく こと。§「手習」は心にうかんだ歌を、だれに見せるともなく書くこと。']},G:{n:'てならい おけいこ§てならいおけいこ'},P:[
{n:'いない あさ§いない朝',async f(){
await enter('uji8',[['kinme',-1.5,3.0,.4,0,.84],['hyou',1.5,3.0,-.4,0,.84]]);
await read('ある あさ。うきふねは、\nうじの いえから\nいなく なって いました。§ある朝。浮舟は、\n宇治の家から\nいなくなっていました。');
await say('hyou','うそだ……！\nうそだと いって\nくれ……！§うそだ……！\nうそだと言って\nくれ……！',{f:'shock',k:'big'});
await say('kinme','わたしが、もっと はやく\nきて いれば……。§わたしが、もっと早く\n来ていれば……。',{f:'sad'});
await tap8(V(0,.7,4.0),2,'かわへ むかって、なまえを\nよんで みよう。\n（あと {n}かい）§川へむかって、名前を\nよんでみよう。\n（あと{n}回）',[],async i=>{sfx('soft');burst(0,.8,4.1,16,['#a8d8f0','#fff'])});
await read('だれも こたえません。\nみんな、うきふねは なくなったと\nおもいました。——でも。§だれも答えません。\nみんな、浮舟は亡くなったと\n思いました。——でも。');
}},
{n:'きの したで§木の下で',async f(){
await enter('areya8',[['sabi',-1.4,3.0,.4,0,.84],['kemuri',1.5,3.0,-.4,0,.84]]);
B.light({...B.LT.toyoru,bg:'#141a34'},0);
ame8(30);
await read('すこし まえの、あめの よる。\nたびの おぼうさんたちが、\nふるい やしきで やすんで いました。§少し前の、雨の夜。\n旅のお坊さんたちが、\n古い屋敷で休んでいました。');
await say('sabi','おや？ あの おおきな\nきの したに、なにか\nしろい ものが……。§おや？あの大きな\n木の下に、なにか\n白いものが……。',{f:'wide'});
guide('ゆびを したへ うごかして、\nあかりを ちかづけよう。§指を下へ動かして、\n灯りを近づけよう。');await hiku(()=>V(0,1.2,3.8),'down',v=>{if(!B.ref.t9){B.ref.t9=B.touro(.9);add(B.ref.t9,0,2.2,3.8)}B.ref.t9.position.y=mix(2.2,.55,v)},{len:.42,sp:.4,sfx:"lamp",n:5});
await arawareru('abi',.05,2.9,0,.78);c.abi.face('sleep');sfx('sparkle');
await say('kemuri','おんなのひとだわ！ いきて\nいます！ はやく、\nあたためて あげて！§女の人だわ！生きて\nいます！早く、\nあたためてあげて！',{f:'shock',k:'big'});
await say('sabi','めの まえの いのちを、たすけぬ\nわけには いかん。§目の前の命を、助けぬ\nわけにはいかん。',{f:'normal'});
}},
{n:'おのの さと§小野の里',async f(){
await enter('aki8',[['abi',1.3,3.0,-.4,0,.84],['kemuri',-1.3,3.0,.4,0,.84]]);
await read('なんかげつも たって、うきふねは\nやっと めを\nさましました。§何か月もたって、浮舟は\nやっと目を\nさましました。');
await say('abi','……ここは、どこ？\nわたしは……。',{f:'sad'});
await say('kemuri','いいのよ、ゆっくりで。\nここは おの。\nだれも あなたを せめないわ。§いいのよ、ゆっくりで。\nここは小野。\nだれもあなたをせめないわ。',{f:'happy'});
await mono8([B.zaru(.8),B.nuno8('#e8d0a0'),B.akari(1)],'さわって、うきふねを\nげんきに して あげよう。\n（あと {n}つ）§さわって、浮舟を\n元気にしてあげよう。\n（あと{n}つ）',[async()=>{await say('kemuri','あたたかい おかゆを\nどうぞ。§あたたかいおかゆを\nどうぞ。',{f:'happy'});},async()=>{await say('kemuri','あたらしい きものよ。§新しい着物よ。',{f:'happy'});},async()=>{await say('kemuri','よるは あかりを つけて、\nいっしょに いますからね。§夜は灯りをつけて、\nいっしょにいますからね。',{f:'happy'});}]);
await say('abi','……あたたかい。',{f:'sad'});
}},
{n:'てならい§手習',async f(){
await enter('shinyo8',[['abi',0,3.0,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.6,h:3.6,pitch:.18,yaw:0},.1);
await read('ひとに いえない きもちを、\nうきふねは かみに かきました。§人に言えない気もちを、\n浮舟は紙に書きました。');
const f9=await fude8(['わたしは','わたしの','こころを','かく']);
await say('abi','かいて いると、すこしずつ、\nじぶんの こえが\nきこえて くる。§書いていると、少しずつ、\n自分の声が\n聞こえてくる。',{f:'wide'});
await say('abi','わたしは いつも、だれかの\nかわり だった。だれかに\nえらばれる だけだった。§わたしはいつも、だれかの\nかわりだった。だれかに\nえらばれるだけだった。',{f:'normal'});
await tap8(V(0,.7,4.2),1,'かみを さわって、こころを\nひからせよう。\n（あと {n}かい）§紙をさわって、心を\n光らせよう。\n（あと{n}回）',[],async i=>{sfx('chime');const g=NK.glow('#ffe8b0',2.8,0);add(g,0,.8,3.7);tween(.8,v=>g.material.opacity=.7*v);burst(0,1,4.2,36,HC)});
await say('abi','これからは、じぶんで\nきめても いいのかも\nしれない。§これからは、自分で\n決めてもいいのかも\nしれない。',{f:'happy'});
}},
{n:'じぶんの みち§自分の道',async f(){
await enter('tera8',[['abi',1.3,3.0,-.4,0,.84],['sabi',-1.3,3.0,.4,0,.84]]);
await say('abi','そうずさま。わたしを、\nあまに して ください。§僧都さま。わたしを、\n尼にしてください。',{f:'normal'});
await say('sabi','まだ おわかいのに……。\nほんとうに、よいのですか。§まだお若いのに……。\n本当に、よいのですか。',{f:'wide'});
await say('abi','はい。だれかに いわれた\nのでは ありません。\nわたしが、きめたのです。§はい。だれかに言われた\nのではありません。\nわたしが、決めたのです。',{f:'happy'});
await tap8(V(0,1.0,3.8),3,'かねを ならして、うきふねの\nあたらしい かどでを いわおう。\n（あと {n}かい）§鐘をならして、浮舟の\n新しい門出を祝おう。\n（あと{n}回）',[],async i=>{sfx('gon');burst(0,1.4,3.4,16,['#ffe8b0','#fff'])});
await say('abi','……ああ。むねが、\nすっと はれました。§……ああ。胸が、\nすっと晴れました。',{f:'happy'});
await read('ものがたりの なかで、はじめて\nうきふねが じぶんで えらんだ\nみちでした。§物語の中で、はじめて\n浮舟が自分でえらんだ\n道でした。');
}}]});
}
