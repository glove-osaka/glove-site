/* 第30章 */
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
NK.SHO({no:30,t:'ゆめの うきはし§夢の浮橋',nm:{kinme:'薫（かおる）§薫',abi:'浮舟（うきふね）§浮舟',sabi:'横川の 僧都（よかわの そうず）§横川の僧都',tare:'弟の 小君（おとうとの こぎみ）§弟の小君',hai:'はいいろ せんせい§はいいろ先生'},kigae:k=>{HM.kigae('abi','ama',HM.J8('#b8b4c4',HM.KA.shiro,{b:'#a8a4b6'}))},music:MU8,Q:[['だい1もん。\nかおるの てがみを もって\nいったのは？§第1問。\n薫の手紙を持って\n行ったのは？',['おとうとの こぎみ§弟の小君','におうのみや§匂宮','ねこ§猫'],0,'せいかい！ うきふねが あいたかった、\nなつかしい おとうとだよ。§正解！浮舟が会いたかった、\nなつかしい弟だよ。'],['だい2もん。\nてがみを みた うきふねは？§第2問。\n手紙を見た浮舟は？',['すぐ かえった§すぐ帰った','「ひとちがいです」と いった§「人ちがいです」と言った','やぶった'],1,'せいかい！ こころが きまって いたから、\nあわない ことに したんだ。§正解！心が決まっていたから、\n会わないことにしたんだ。'],['だい3もん。\n『げんじものがたり』は、ぜんぶで\nなんじょう？§第3問。\n『源氏物語』は、ぜんぶで\n何帖？',['10じょう§10帖','30じょう§30帖','54じょう§54帖'],2,'せいかい！ この えほんは 30しょうに まとめた\nけれど、もとは 54じょうも あるよ。§正解！この絵本は30章にまとめた\nけれど、元は54帖もあるよ。']],R:{d:['夢浮橋（ゆめのうきはし）'],w:'だい54じょう§第54帖',i:'うきふねが いきて いると しった かおるは、おとうとの こぎみに てがみを もたせる。しかし うきふねは あわずに かえす。かおるは「だれかが かくして いるのか」と おもい なやむ。そこで ものがたりは、とつぜん おわる。§浮舟が生きていると知った薫は、弟の小君に手紙を持たせる。しかし浮舟は会わずに帰す。薫は「だれかがかくしているのか」と思いなやむ。そこで物語は、とつぜん終わる。',s:'せりふや こまかい うごきは、わかりやすく つくりかえて います。むかしの けっこんや かぞくの きまりは、いまとは ちがいます。§せりふやこまかい動きは、わかりやすく作り変えています。むかしの結婚や家族の決まりは、今とはちがいます。',L:['さいごの いちぶんの あと、どう なったかは かかれて いない。つづきを そうぞうした ひとは、むかしから たくさん いた。§さいごの一文のあと、どうなったかは書かれていない。つづきを想像した人は、むかしからたくさんいた。','『げんじものがたり』は 54じょう、およそ ひゃくまんじ。とうじょうじんぶつは 400ひとを こえる。§『源氏物語』は54帖、およそ百万字。登場人物は400人をこえる。','いまから およそ せんねんまえに かかれ、せかいの 30を こえる ことばに やくされて いる。§今からおよそ千年前に書かれ、世界の30をこえる言葉に訳されている。','2008ねんには、きろくに あらわれてから せんねんを いわう「げんじものがたりせんねんき」が おこなわれた。§2008年には、記録にあらわれてから千年を祝う「源氏物語千年紀」が行われた。','この えほんは、ながい ものがたりから たいせつな ばめんを えらんで、わかりやすく した もの。いつか ぜひ、もとの ものがたりも よんで みてね。§この絵本は、長い物語から大切な場面をえらんで、分かりやすくしたもの。いつかぜひ、元の物語も読んでみてね。']},G:{n:'げんじものがたり おおいろは§源氏物語大いろは'},P:[
{n:'いきて いた§生きていた',async f(){
await enter('uji8',[['kinme',-1.35,3.0,.4,0,.84],['sabi',1.35,3.0,-.4,0,.84]]);
await say('sabi','おのに、あまに なった わかい\nおんなのひとが おりまして……。\nきの したで たすけたのです。§小野に、尼になった若い\n女の人がおりまして……。\n木の下で助けたのです。',{f:'normal'});
await say('kinme','まさか……！\nうきふねが、\nいきて いる……！？§まさか……！\n浮舟が、\n生きている……！？',{f:'shock',k:'big'});
await tap8(V(-1.35,1.0,3.4),2,'かおるの むねの おとを\nきいて みよう。\n（あと {n}かい）§薫の胸の音を\n聞いてみよう。\n（あと{n}回）',[],async i=>{sfx('taiko');c.kinme.hopUp(.08);burst(-1.35,1,3.5,16,HC)});
await say('kinme','ああ……。ゆめでは\nないのですね……。§ああ……。夢では\nないのですね……。',{f:'sad'});
await say('kinme','てがみを かきます。\nあのこの おとうとに、\nとどけて もらいましょう。§手紙を書きます。\nあの子の弟に、\nとどけてもらいましょう。',{f:'normal'});
}},
{n:'おとうとの おつかい§弟のおつかい',async f(){
await enter('aki8',[['tare',-1.2,3.1,.4,0,.62],['kemuri',1.4,3.0,-.4,0,.84]]);
HM.kigae('kemuri','ama',HM.J8('#a8a090',HM.KA.shiro,{b:'#9a9282'}));
await say('tare','おねえさまが いきて\nいるんだ！ ぼく、\nはしって いくよ！§お姉さまが生きて\nいるんだ！ぼく、\n走っていくよ！',{f:'happy',k:'big'});
guide('ゆびを みぎへ うごかして、てがみを\nはこぼう！§指を右へ動かして、手紙を\nはこぼう！');await hiku(()=>V(-.3,.6,4.1),'right',v=>{if(!B.ref.t9){B.ref.t9=B.tegami8(1.1);add(B.ref.t9,-1.1,.02,4.1)}B.ref.t9.position.x=mix(-1.1,.9,v);B.ref.t9.position.y=.02+.12*Math.abs(S(v*14))},{len:.5,sp:.36,sfx:"koto",n:6});
await say('kemuri','まあ、かわいい おつかい。\n……あなた、あのかたに\nそっくりね。§まあ、かわいいお使い。\n……あなた、あの方に\nそっくりね。',{f:'wide'});
await say('tare','おねえさまに、あわせて\nください。§お姉さまに、会わせて\nください。',{f:'sad'});
}},
{n:'ひとちがいです§人ちがいです',async f(){
await enter('shinyo8',[['abi',1.35,3.0,-.4,0,.84],['tare',-1.35,3.1,.4,0,.62]]);
const s9=B.misu8(1.05);add(s9,.15,.02,3.0);
await read('みすの むこう。うきふねの\nめから、なみだが\nこぼれました。§御簾のむこう。浮舟の\n目から、なみだが\nこぼれました。');
await say('abi','（こぎみ……。\nおおきく なって……。\nだきしめたい）§（小君……。\n大きくなって……。\nだきしめたい）',{f:'sad',q:1});
guide('うきふねを ながく おさえて、\nこころの こえを きこう。§浮舟を長くおさえて、\n心の声を聞こう。');await osu(()=>V(1.35,1.0,3.5),2,v=>{c.abi.tiltG.rotation.x=.14*v},0);
await say('abi','（でも、もどったら また、\nだれかの うきふねに\nなって しまう）§（でも、もどったらまた、\nだれかの浮き舟に\nなってしまう）',{f:'sad',q:1});
await say('abi','……ひとちがい です。\nおてがみは、おかえし\nして ください。§……人ちがいです。\nお手紙は、お返し\nしてください。',{f:'normal'});
await say('tare','おねえさま……。\nせめて、ひとことだけでも……。§お姉さま……。\nせめて、ひと言だけでも……。',{f:'sad'});
await read('へんじは、ありませんでした。§返事は、ありませんでした。');
}},
{n:'ゆめの うきはし§夢の浮橋',async f(){
await enter('ujiyo8',[['kinme',0,3.0,0,0,.84]]);
const m9=B.tsuki8(.38);add(m9,.9,3.1,.6);
await read('こぎみは、からっぽの てで\nかえって きました。§小君は、からっぽの手で\n帰ってきました。');
await say('kinme','なぜ……？ だれかが、\nかくして いるの だろうか。§なぜ……？だれかが、\nかくしているのだろうか。',{f:'sad'});
const H9=[...Array(9)].map((_,i)=>{const o=me(NK.box(.36,.05,.5),new T.MeshBasicMaterial({color:['#f8c8e0','#c8d8ff','#fff0b0'][i%3],transparent:true,opacity:.9}),new T.Group()).parent;add(HM.keep(o),(i-4)*.42,1.75+.55*S(i/8*PI),2.0);o.visible=false;return o});
guide('ゆびを みぎへ うごかして、ゆめの\nはしを かけよう。§指を右へ動かして、夢の\n橋をかけよう。');await hiku(()=>V(0,1.9,2.2),'right',v=>{H9.forEach((o,i)=>o.visible=v*9>i-.1)},{len:.5,sp:.38,sfx:"ting",n:8});
await read('かわに うかぶ はしの ように、\nひとの こころは ゆれて、\nつながりそうで つながらない。§川にうかぶ橋のように、\n人の心はゆれて、\nつながりそうでつながらない。');
H9.forEach((o,i)=>wait(i*.12).then(()=>tween(.8,v=>{o.children[0].material.opacity=.9*(1-v);o.position.y+=.01})));await wait(2);H9.forEach(o=>o.visible=false);
await read('『げんじものがたり』は、ここで\nとつぜん おわります。§『源氏物語』は、ここで\nとつぜん終わります。');
}},
{n:'せんねんの むこうへ§千年のむこうへ',async f(){
await enter('haruyo8',[['mike',0,2.95,0,0,.84],['hachi',-1.65,3.0,.4,0,.84],['shiro',1.65,3.0,-.4,0,.84]]);
fl8(26);['hachi','shiro'].forEach(n=>{c[n].root.visible=false;c[n].on=false;c[n].blob.visible=false});
await say('mike','つづきは、どこにも\nかかれて いません。\nきに なりますか？§つづきは、どこにも\n書かれていません。\n気になりますか？',{f:'happy'});
await say('mike','かおるは、うきふねは、どう\nなったでしょう。……あなたなら、\nどんな つづきを かきますか。§薫は、浮舟は、どう\nなったでしょう。……あなたなら、\nどんなつづきを書きますか。',{f:'happy'});
await tap8(V(0,.8,3.9),3,'さわって、ものがたりに\nひかりを ともそう。\n（あと {n}かい）§さわって、物語に\n光をともそう。\n（あと{n}回）',[],async i=>{sfx('chime');burst((i-1)*1.2,1.8,3.2,36,HC);if(i===1){for(const n of['hachi','shiro']){c[n].root.visible=true;c[n].on=true;c[n].blob.visible=true;c[n].fold=1;c[n].face('happy')}tween(.4,v=>['hachi','shiro'].forEach(n=>c[n].fold=1-v),'back')}});
await say('hachi','せんねん まえも、いまも。\nひとを たいせつに おもう きもちは、\nおなじですね。§千年前も、今も。\n人を大切に思う気もちは、\n同じですね。',{f:'happy'});
await say('shiro','うれしい ことも、つらい\nことも、ぜんぶ ものがたりに\nなるのですね。§うれしいことも、つらい\nことも、ぜんぶ物語に\nなるのですね。',{f:'happy'});
await say('mike','さいごまで よんで\nくださって、\nありがとう ございました！§さいごまで読んで\nくださって、\nありがとうございました！',{f:'happy',k:'big'});
mina(['hachi','mike','shiro']);for(const x of[-1.4,0,1.4])burst(x,2.2,3.1,50,HC);sfx('hakushu');
await read('ごじゅうしじょうの おおきな\nものがたり、これにて、\nおしまい。§五十四帖の大きな\n物語、これにて、\nおしまい。');
}}]});
}
NK.KO.owari();
