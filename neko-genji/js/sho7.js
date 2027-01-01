/* 第7章 */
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
NK.SHO({no:7,t:'くるまあらそい§車争い',nm:{chashiro:'みやすどころの おとも§御息所のお供',ushi:'あおいのうえの おとも§葵の上のお供',kemuri:'まちの ひと§町の人',tare:'まちの こ§町の子'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nくるまあらそいが おきたのは\nなんの まつり？§第1問。\n車争いが起きたのは\nなんの祭？',['あおいまつり§葵祭','ゆきまつり§雪まつり','ほしまつり§星まつり'],0,'せいかい！ きょうとの あおいまつりは、いまも\n5がつに つづいて いるよ。§正解！京都の葵祭は、今も\n5月につづいているよ。'],['だい2もん。\nおしのけられた くるまに\nのって いたのは？§第2問。\nおしのけられた車に\nのっていたのは？',['あおいのうえ§葵の上','ろくじょうのみやすどころ§六条御息所','ふじつぼ§藤壺'],1,'せいかい！ けだかい みやすどころは、\nとても きずついたんだ。§正解！気高い御息所は、\nとてもきずついたんだ。'],['だい3もん。\nあらそって いたのは\nだれと だれの おとも？§第3問。\n争っていたのは\nだれとだれのお供？',['みかどと げんじ§帝と源氏','これみつと とうのちゅうじょう§惟光と頭中将','あおいのうえと みやすどころ§葵の上と御息所'],2,'せいかい！ ほんにんでは なく、おともたちが\nけんかを したんだ。§正解！本人ではなく、お供たちが\nけんかをしたんだ。']],R:{d:['葵（あおい）'],w:'だい9じょう§第9帖',i:'まつりの ぎょうれつに げんじが でると きき、みやこじゅうの ひとが あつまった。けんぶつの ばしょを めぐって、あおいのうえの おともと ろくじょうのみやすどころの おともが あらそい、みやすどころの くるまは こわされて しまう。§祭の行列に源氏が出ると聞き、都じゅうの人があつまった。見物の場所をめぐって、葵の上のお供と六条御息所のお供があらそい、御息所の車はこわされてしまう。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['あおいまつりは、きょうとの かみがもじんじゃと しもがもじんじゃの まつり。いまも 5がつ15にちに おこなわれる。§葵祭は、京都の上賀茂神社と下鴨神社の祭。今も5月15日に行われる。','ろくじょうのみやすどころは、まえの こうたいしの つまだった ひと。うつくしく、がくもんも じも すばらしかった。§六条御息所は、前の皇太子の妻だった人。美しく、学問も字もすばらしかった。','ぎっしゃは、そのころの きぞくの のりもの。いちばん はやくても、ひとが あるく くらい だった。§牛車は、そのころの貴族の乗り物。一番はやくても、人が歩くくらいだった。','こころの きずが、この あとの ふしぎな できごとに つながって いく。§心のきずが、このあとのふしぎなできごとにつながっていく。']},G:{n:'ぎっしゃで すいすい§牛車ですいすい'},P:[
{n:'けだかい ひと§気高い人',async f(){
await enter('shinyo8',[['siam',1.3,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await read('ろくじょうのみやすどころ。\nみやこで いちばん うつくしく、\nかしこいと いわれた ひと。§六条御息所。\n都でいちばん美しく、\nかしこいといわれた人。');
const g9=await fude8(['袖ぬるる','恋路と','かつは','知りながら']);
await say('hachi','なんて みごとな じだ……。§なんて見事な字だ……。',{f:'wide'});
await say('siam','ほめても、なにも\nでませんよ。§ほめても、なにも\n出ませんよ。',{f:'happy'});
await kesu(g9);
await say('siam','……でも、あなたは\nあまり きて くださらない。§……でも、あなたは\nあまり来てくださらない。',{f:'sad'});
await say('hachi','しごとが いそがしくて……。§仕事がいそがしくて……。',{f:'sad'});
await say('siam','（わたしは もう、わかくない。\nわらわれて いる きが\nする……）§（わたしはもう、若くない。\nわらわれている気が\nする……）',{f:'sad',q:1});
}},
{n:'まつりの ひ§祭の日',async f(){
await enter('kyo8',[['kemuri',-1.5,3.0,.4,0,.84],['tare',0.1,3.2,0,0,.6],['ginge',1.6,3.0,-.4,0,.84]]);
await read('きょうは あおいまつり。げんじが\nぎょうれつに でると きいて、\nみやこじゅうが おおさわぎ！§今日は葵祭。源氏が\n行列に出ると聞いて、\n都じゅうが大さわぎ！');
await say('tare','げんじさまが くる！\nはやく はやく！§源氏さまが来る！\nはやくはやく！',{f:'happy',k:'big'});
await mono8([B.nobori('祭'),B.hana8('#f090b0'),B.nobori('葵')],'のぼりや はなを さわって、\nまつりを にぎやかに しよう！\n（あと {n}つ）§のぼりや花をさわって、\n祭をにぎやかにしよう！\n（あと{n}つ）',[async()=>{await say('kemuri','ばしょとりは、\nあさから したわよ！§場所とりは、\n朝からしたわよ！',{f:'happy'});},async()=>{await say('ginge','おはなも、かざりましょう。§お花も、かざりましょう。',{f:'happy'});},async()=>{await say('tare','わっしょい！\nわっしょい！',{f:'happy',k:'big'});}]);
await say('kemuri','あら？ ぎっしゃが いっぱいで、\nみちが つまって いるわ。§あら？牛車がいっぱいで、\n道がつまっているわ。',{f:'wide'});
}},
{n:'くるまあらそい§車争い',async f(){
await enter('kyo8',[['ushi',-1.7,3.0,.4,0,.78],['chashiro',1.75,3.0,-.4,0,.78]]);
const a9=B.gissha(.62),b9=B.gissha(.62);add(b9,.55,.02,3.75);add(a9,-2.9,.02,4.35);a9.visible=false;
await say('chashiro','ここは、みやすどころさまの\nおくるまです。\nしずかに けんぶつを。§ここは、御息所さまの\nお車です。\nしずかに見物を。',{f:'normal'});
await say('ushi','どいた どいた！\nこちらは げんじさまの\nおくさま、あおいのうえの くるまだ！§どいたどいた！\nこちらは源氏さまの\n奥さま、葵の上の車だ！',{f:'angry',k:'big'});
a9.visible=true;a9.position.x=-2.4;sfx('koto');
guide('ゆびを みぎへ うごかして、くるまが\nどうなるか みよう。§指を右へ動かして、車が\nどうなるか見よう。');await hiku(()=>V(-.5,.6,4.5),'right',v=>{const x=mix(-2.4,-.55,v);a9.susumu(x-a9.position.x);a9.position.x=x;const y=mix(.55,1.3,clamp(v*1.6-.6));b9.susumu(y-b9.position.x);b9.position.x=y;b9.position.z=mix(3.75,3.45,clamp(v*1.6-.6))},{len:.5,sp:.34,sfx:"koto",n:6});
sfx('creak');sfx('thud');tween(.4,v=>b9.rotation.z=-.10*v);burst(1.3,.5,4.0,24,['#c89a5a','#fff']);
await say('chashiro','あっ、くるまが！\nくるまの だいが こわれて\nしまった！§あっ、車が！\n車の台がこわれて\nしまった！',{f:'shock',k:'big'});
await read('みやすどころの くるまは、うしろの\nすみへ おしやられて\nしまいました。§御息所の車は、うしろの\nすみへおしやられて\nしまいました。');
}},
{n:'みえない ぎょうれつ§見えない行列',async f(){
await enter('emaki8',[['siam',1.5,3.0,-.4,0,.84],['hachi',-1.6,3.0,.4,0,.84]]);
koe8('kemuri',0,2.2);hop('hachi',.15);const k9=B.kicho(.9);add(k9,.38,.02,3.35);
await read('そこへ げんじの ぎょうれつが\nやって きました。§そこへ源氏の行列が\nやってきました。');
await say('kemuri','きゃ〜！ ひかるきみよ！§きゃ〜！光る君よ！',{f:'happy',k:'big'});
await tap8(V(-1.6,1.1,3.4),2,'げんじを さわって、\nぎょうれつを すすめよう。\n（あと {n}かい）§源氏をさわって、\n行列を進めよう。\n（あと{n}回）',[],async i=>{sfx('taiko');c.hachi.hopUp(.14);burst(-1.6,1.7,3.3,24,HC)});
await say('hachi','（あれは、あおいのうえの くるま。\nごあいさつを しよう）§（あれは、葵の上の車。\nごあいさつをしよう）',{f:'normal'});
await read('げんじは、あおいのうえの くるまには\nていねいに あたまを さげ……。§源氏は、葵の上の車には\nていねいに頭を下げ……。');
await read('すみの みやすどころには、\nきづきませんでした。§すみの御息所には、\n気づきませんでした。');
await say('siam','……こなければ よかった。\nこんな みじめな すがたを\nみられるなんて。§……来なければよかった。\nこんなみじめな姿を\n見られるなんて。',{f:'sad'});
}},
{n:'こころの なかの ひ§心の中の火',async f(){
await enter('shinyo8',[['siam',0,3.05,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.2,h:3.4,pitch:.16,yaw:0},.1);const f9=NK.glow('#8a6aff',2.6,.05);add(f9,0,1.1,2.6);
await say('siam','わすれよう。\nわすれなければ……。',{f:'sad'});
guide('ゆびで ながく おさえて、\nこころの なかを のぞこう。§指で長くおさえて、\n心の中をのぞこう。');await osu(()=>V(0,1.0,3.7),2,v=>{f9.material.opacity=.05+.75*v;f9.scale.setScalar(2.6+1.4*v)},0);
await say('siam','くやしい……！\nくやしい……！',{f:'angry'});
await say('siam','いけない。わたしは、\nなにを かんがえて いるの。§いけない。わたしは、\nなにを考えているの。',{f:'wide',k:'big'});
await read('うらみの こころは、ほんにんにも\nとめられないほど\nおおきく なって いきました。§うらみの心は、本人にも\n止められないほど\n大きくなっていきました。');
await read('やがて その こころが、からだを\nはなれて あるきだすのです。§やがてその心が、体を\nはなれて歩き出すのです。');
}}]});
}
