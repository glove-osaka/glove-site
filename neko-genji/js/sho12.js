/* 第12章 */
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
NK.SHO({no:12,t:'みやこへ かえる§都へ帰る',nm:{ushi:'冷泉帝（れいぜいてい）§冷泉帝',abi:'住吉の 巫女（すみよしの みこ）§住吉の巫女'},kigae:k=>{HM.kigae('ushi','mi',HM.N8('#e8c050',{b:'#d8ae40',pat:'nami',eri:'#c8303a',obi:'#8a1f1a',hk:'#c8303a'},'kan8'))},music:MU8,Q:[['だい1もん。\nすざくていが げんじを\nよびもどした わけは？§第1問。\n朱雀帝が源氏を\n呼びもどしたわけは？',['ゆめで ちちに しかられた§夢で父にしかられた','まいが みたい§舞が見たい','さみしい'],0,'せいかい！ めの びょうきにも なり、\nまちがいに きづいたんだ。§正解！目の病気にもなり、\nまちがいに気づいたんだ。'],['だい2もん。\nあたらしい みかど、れいぜいていの\nほんとうの ちちは？§第2問。\n新しい帝、冷泉帝の\n本当の父は？',['すざくてい§朱雀帝','とうのちゅうじょう§頭中将','げんじ§源氏'],2,'せいかい！ げんじは、ひみつを まもりながら\nみかどを たすけたよ。§正解！源氏は、秘密を守りながら\n帝を助けたよ。'],['だい3もん。\nあかしのきみが すみよしで\nみた ものは？§第3問。\n明石の君が住吉で\n見たものは？',['おおきな さかな§大きな魚','げんじの りっぱな ぎょうれつ§源氏の立派な行列','ゆき§雪'],1,'せいかい！ あまりの ちがいに、\nこえを かけられなかったんだ。§正解！あまりのちがいに、\n声をかけられなかったんだ。']],R:{d:['明石（あかし）・澪標（みおつくし）'],w:'だい13〜14じょう§第13〜14帖',i:'みやこに もどった げんじは、すざくていと なかなおりを する。ひみつの こが れいぜいていと なり、げんじは おおきな ちからを もつ。あかしでは おんなのこが うまれる。§都にもどった源氏は、朱雀帝と仲なおりをする。秘密の子が冷泉帝となり、源氏は大きな力をもつ。明石では女の子が生まれる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「みおつくし」は、ふねの とおりみちを しめす くい。「みを つくす」と おとが おなじで、うたに よく つかわれた。いまの おおさかしの しるしにも なって いる。§「澪標」は、舟の通り道をしめす杭。「身をつくす」と音が同じで、歌によく使われた。今の大阪市のしるしにもなっている。','うらないの ひとは「こどもは さんにん。みかど、きさき、だいじょうだいじんに なる」と いった。§占いの人は「子どもは三人。帝、きさき、太政大臣になる」と言った。','ろくじょうのみやすどころは みやこに もどり、むすめを げんじに たくして なくなった。§六条御息所は都にもどり、娘を源氏にたくして亡くなった。','この むすめは れいぜいていの きさき、「あきこのむちゅうぐう」に なる。§この娘は冷泉帝のきさき、「秋好中宮」になる。']},G:{n:'みを つくし！ ふねの みち§身をつくし！舟の道'},P:[
{n:'みかどの ゆめ§帝の夢',async f(){
await enter('shinyo8',[['saba',0,3.0,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.2,h:3.4,pitch:.16,yaw:0},.1);const y9=NK.glow('#ffe8a0',2.4,0);add(y9,0,2.4,1.4);
await read('そのころ、みやこでも かみなりや\nわるい ことが つづいて\nいました。§そのころ、都でもかみなりや\n悪いことが続いて\nいました。');
sfx('thud');await tween(.8,v=>y9.material.opacity=.7*v);
await say('saba','ち、ちちうえ……！\nそんな こわい おかおで、\nにらまないで ください！§ち、父上……！\nそんなこわいお顔で、\nにらまないでください！',{f:'shock',k:'big'});
await say('saba','げんじを まもれと、ちちうえは\nおっしゃったのに。\nわたしは まちがえた……。§源氏を守れと、父上は\nおっしゃったのに。\nわたしはまちがえた……。',{f:'sad'});
await tap8(V(0,.9,3.7),2,'みかどの せなかを おして、\nけっしんさせよう。\n（あと {n}かい）§帝の背中をおして、\n決心させよう。\n（あと{n}回）',[],async i=>{sfx('pop');c.saba.hopUp(.12);burst(0,1.4,3.5,18,HC)});
await say('saba','ははうえが はんたいしても、\nわたしが きめます。\nげんじを、みやこへ！§母上が反対しても、\nわたしが決めます。\n源氏を、都へ！',{f:'normal',k:'big'});
}},
{n:'ただいま',async f(){
await enter('haruyo8',[['hachi',-1.35,3.0,.4,0,.84],['shiro',1.3,3.0,-.4,0,.84]]);
fl8(22);
await say('hachi','むらさきのうえ……。\nただいま かえりました。§紫の上……。\nただいま帰りました。',{f:'sad'});
await say('shiro','……おかえりなさいませ。\nかみが、こんなに\nやせて しまって。§……お帰りなさいませ。\n髪が、こんなに\nやせてしまって。',{f:'sad'});
guide('ゆびで ながく おさえて、\nふたりを ちかづけよう。§指で長くおさえて、\n二人を近づけよう。');await osu(()=>V(0,1.0,3.7),1.8,v=>{c.hachi.root.position.x=-1.35+.45*v;c.shiro.root.position.x=1.3-.45*v},0);
sfx('chime');burst(0,1.5,3.5,40,HC);face('happy','hachi','shiro');
await say('shiro','かがみを みて、まいにち\nおはなしして いました。§鏡を見て、毎日\nお話ししていました。',{f:'happy'});
await say('hachi','わたしも です。§わたしもです。',{f:'happy'});
}},
{n:'あたらしい みかど§新しい帝',async f(){
await enter('shin8',[['ushi',0,2.9,0,0,.84],['hachi',-1.6,3.05,.4,0,.84],['boss',1.6,3.05,-.4,0,.84]]);
await read('すざくていは くらいを ゆずり、\nふじつぼの こが みかどに\nなりました。れいぜいていです。§朱雀帝は位をゆずり、\n藤壺の子が帝に\nなりました。冷泉帝です。');
await say('ushi','げんじの だいじん、どうか\nわたしを たすけて\nください。§源氏の大臣、どうか\nわたしを助けて\nください。',{f:'happy'});
await say('hachi','（おおきく なられた……。\nわたしの、こども……）§（大きくなられた……。\nわたしの、子ども……）',{f:'sad'});
await say('boss','しかし みかどと げんじ、\nほんま よう にとるなあ！§しかし帝と源氏、\nほんまよう似とるなあ！',{f:'wide'});
await say('hachi','き、きの せいです！§き、気のせいです！',{f:'shock',k:'big'});
await fuda8(['ないだいじんに§内大臣に','ともも しょうしん§友も昇進','にぎやか'],'ふだを さわって、みやこの\nようすを みよう。\n（あと {n}まい）§札をさわって、都の\nようすを見よう。\n（あと{n}枚）',[async()=>{await read('げんじは ないだいじんに\nなりました。§源氏は内大臣に\nなりました。');},async()=>{await say('boss','わしも えらく なったで！§わしもえらくなったで！',{f:'happy',k:'big'});},async()=>{await read('さって いた ひとたちも\nもどって きました。§去っていた人たちも\nもどってきました。');}]);
}},
{n:'すみよしの すれちがい§住吉のすれちがい',async f(){
await enter('naniwa',[['koge',1.45,3.0,-.4,0,.84],['abi',-1.5,2.85,.4,0,.84]]);
await read('げんじは、すみよしの かみさまに\nおれいの おまいりを しました。\nおなじ ひ……。§源氏は、住吉の神さまに\nお礼のお参りをしました。\n同じ日……。');
await say('koge','かみさま、おんなのこが\nうまれました。\nおれいを……あら？§神さま、女の子が\n生まれました。\nお礼を……あら？',{f:'happy'});
await say('abi','みて！ げんじの だいじんの\nすごい ぎょうれつよ！§見て！源氏の大臣の\nすごい行列よ！',{f:'happy',k:'big'});
guide('ゆびを ひだりへ うごかして、\nぎょうれつを すすめよう。§指を左へ動かして、\n行列を進めよう。');await hiku(()=>V(0,.7,4.2),'left',v=>{if(!B.ref.n9){B.ref.n9=[0,1,2,3].map(i=>{const o=B.nobori(['源','氏','大','臣'][i]);add(o,3+i*.9,.02,4.0);o.scale.setScalar(.8);return o})}B.ref.n9.forEach((o,i)=>o.position.x=3+i*.9-v*4.4)},{len:.5,sp:.4,sfx:"taiko",n:5});
await say('koge','……あのかたの こを\nうんだのに、あのかたが\nくる ことも しらなかった。§……あの方の子を\n産んだのに、あの方が\n来ることも知らなかった。',{f:'sad'});
await say('koge','（わたしの ちいさな ふねでは、\nはずかしくて ちかづけない）§（わたしの小さな舟では、\nはずかしくて近づけない）',{f:'sad',q:1});
await read('あかしのきみは そっと ふねを\nもどして、かえって\nいきました。§明石の君はそっと舟を\nもどして、帰って\nいきました。');
}},
{n:'みやすどころの おねがい§御息所のお願い',async f(){
await enter('shinyo8',[['siam',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await read('いせから もどった\nみやすどころは、おもい びょうきに\nなって いました。§伊勢からもどった\n御息所は、重い病気に\nなっていました。');
await say('siam','むすめを……おねがいします。\nわたしの ように、\nくるしませないで。§娘を……おねがいします。\nわたしのように、\n苦しませないで。',{f:'sad'});
await say('hachi','かならず まもります。\nじつの むすめの ように。§かならず守ります。\n実の娘のように。',{f:'sad'});
await tap8(V(0,.8,3.9),1,'ふたりの やくそくを さわって、\nむすぼう。\n（あと {n}かい）§二人の約束をさわって、\nむすぼう。\n（あと{n}回）',[],async i=>{sfx('chime');burst(0,1.1,3.8,36,['#c8b0ff','#ffe8a0','#fff'])});
await say('siam','……やっと、こころが\nかるく なったわ。§……やっと、心が\n軽くなったわ。',{f:'happy'});
await read('みやすどころは、しずかに\nこのよを さりました。\nむすめは のちに、きさきに なります。§御息所は、しずかに\nこの世を去りました。\n娘はのちに、きさきになります。');
}}]});
}
