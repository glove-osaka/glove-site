/* 第26章 */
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
NK.SHO({no:26,t:'うじの しまい§宇治の姉妹',nm:{kinme:'薫（かおる）§薫',usumike:'大君（おおいぎみ）§大君',lilac:'中の君（なかのきみ）§中の君',saba:'八の宮（はちのみや）§八の宮',kemuri:'弁の君（べんのきみ）§弁の君'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nしまいが ひいて いたのは？§第1問。\n姉妹がひいていたのは？',['びわと こと§琵琶と琴','たいこ','ラッパ'],0,'せいかい！ びわの ばちで つきを\nまねいて いたんだよ。§正解！琵琶のばちで月を\nまねいていたんだよ。'],['だい2もん。\nかおるが べんのきみから\nうけとった ものは？§第2問。\n薫が弁の君から\n受けとったものは？',['おかし§お菓子','かしわぎの てがみ§柏木の手紙','かたな§刀'],1,'せいかい！ ふくろの なかに、ふるい\nてがみが はいって いたんだ。§正解！ふくろの中に、古い\n手紙が入っていたんだ。'],['だい3もん。\nかおるの ほんとうの おとうさんは？§第3問。\n薫の本当のお父さんは？',['とうのちゅうじょう§頭中将','ゆうぎり§夕霧','かしわぎ§柏木'],2,'せいかい！ ずっと しりたかった\nことが、やっと わかったね。§正解！ずっと知りたかった\nことが、やっとわかったね。']],R:{d:['橋姫（はしひめ）・椎本（しいがもと）'],w:'だい45〜46じょう§第45〜46帖',i:'ほとけの おしえを まなぶため うじに かよう かおるは、ある あきの よる、びわと ことを ひく しまいの すがたを みる。そして としとった にょうぼうから、じぶんの ほんとうの ちちが かしわぎだと しらされる。§仏の教えを学ぶため宇治に通う薫は、ある秋の夜、琵琶と琴をひく姉妹の姿を見る。そして年とった女房から、自分の本当の父が柏木だと知らされる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['つきの したの しまいを かおるが のぞく ばめんは、こくほうの えまきに かかれて いる。§月の下の姉妹を薫がのぞく場面は、国宝の絵巻にかかれている。','はちのみやは げんじの おとうと。みやこの あらそいに まけて、うじで くらして いた。§八の宮は源氏の弟。都の争いに負けて、宇治でくらしていた。','はちのみやは ふたりを かおるに たのんで、やまの てらで なくなった。§八の宮は二人を薫にたのんで、山の寺で亡くなった。','うじばしの そばには、いまも『げんじものがたり』の いしぶみや ぞうが ある。§宇治橋のそばには、今も『源氏物語』の石ぶみや像がある。']},G:{n:'つきを まねく びわ§月をまねく琵琶'},P:[
{n:'きりの うじ§霧の宇治',async f(){
await enter('uji8',[['saba',1.35,3.0,-.4,0,.84],['kinme',-1.35,3.0,.4,0,.84]]);
await read('うじの やまざと。かわの おとが\nごうごうと きこえます。§宇治の山里。川の音が\nごうごうと聞こえます。');
await say('saba','よく きて くれました。\nいっしょに、ほとけの おしえを\nまなびましょう。§よく来てくれました。\nいっしょに、仏の教えを\n学びましょう。',{f:'happy'});
await say('kinme','はい。ここに くると、\nこころが しずかに なります。§はい。ここに来ると、\n心がしずかになります。',{f:'happy'});
await ten8([V(-1.6,1.9,1.5),V(0,2.1,1.5),V(1.6,1.9,1.5)],'きりを さわって、\nはらって みよう。\n（あと {n}つ）§霧をさわって、\nはらってみよう。\n（あと{n}つ）',async(p,i)=>{sfx('blow');burst(p.p.x,p.p.y,p.p.z+.4,24,['#fff','#e0ecf4'])});
await say('saba','わたしには、むすめが ふたり\nいます。わたしが いなく\nなったら、どう なるか……。§わたしには、娘が二人\nいます。わたしがいなく\nなったら、どうなるか……。',{f:'sad'});
}},
{n:'つきを まねく§月をまねく',async f(){
await enter('ujiyo8',[['usumike',0.75,2.9,-.2,0,.82],['lilac',1.95,2.9,-.4,0,.78],['kinme',-1.7,3.0,.4,0,.84]]);
const m9=B.tsuki8(.38);add(m9,.6,2.2,.6);m9.position.y=2.0;const k9=B.koto8(.9);add(k9,1.1,.02,4.05);
await read('あきの よる。かおるは、かきねの\nすきまから うつくしい おとを\nききました。§秋の夜。薫は、かきねの\nすきまから美しい音を\n聞きました。');
await say('kinme','（あれは……ことと、\nびわの おと！）§（あれは……琴と、\n琵琶の音！）',{f:'wide',q:1});
await say('lilac','みて、おねえさま。\nばちで、つきを\nまねけちゃった！§見て、お姉さま。\nばちで、月を\nまねけちゃった！',{f:'happy'});
guide('ゆびを うえへ うごかして、つきを\nくもから まねきだそう。§指を上へ動かして、月を\n雲からまねき出そう。');await hiku(()=>V(.6,2.3,1.4),'up',v=>{m9.position.y=mix(2.0,3.1,v)},{len:.42,sp:.4,sfx:"koto",n:6});
await say('usumike','ふふ。ばちで まねくのは、\nゆうひでしょう。\nおもしろい こね。§ふふ。ばちでまねくのは、\n夕日でしょう。\nおもしろい子ね。',{f:'happy'});
await say('kinme','（なんて、\nあたたかい しまいだろう……）§（なんて、\nあたたかい姉妹だろう……）',{f:'wide',q:1});
burst(.6,3.1,1.0,30,HC);sfx('chime');
}},
{n:'べんのきみの はなし§弁の君の話',async f(){
await enter('shinyo8',[['kemuri',1.35,3.0,-.4,0,.84],['kinme',-1.35,3.0,.4,0,.84]]);
await say('kemuri','やっと、おあい できました。\nわたしは むかし、かしわぎさまの\nおそばに いた ものです。§やっと、お会いできました。\nわたしは昔、柏木さまの\nおそばにいた者です。',{f:'sad'});
await say('kinme','かしわぎ……？ わかくて\nなくなった、あの？§柏木……？若くて\n亡くなった、あの？',{f:'wide'});
await say('kemuri','これを、あなたに\nおわたし する ひを、\nずっと まって いました。§これを、あなたに\nおわたしする日を、\nずっと待っていました。',{f:'sad'});
const f9=B.fukuro?B.fukuro(1):B.hako(.9);await mado(f9,0,.02,4.1);
guide('ふくろを ながく おさえて、\nそっと ひらこう。§ふくろを長くおさえて、\nそっと開こう。');await osu(()=>V(0,.4,4.2),1.8,v=>{f9.scale.setScalar(1+.12*S(v*PI*3))},0);
sfx('paper');await kesu(f9);const t9=B.tegami8(1.2);await mado(t9,0,.02,4.1,1.2);burst(0,.7,4.2,26,HC);
await read('それは、かしわぎが\nおんなさんのみやに かいた、\nさいごの てがみでした。§それは、柏木が\n女三宮に書いた、\nさいごの手紙でした。');
}},
{n:'ほんとうの ちち§本当の父',async f(){
await enter('ujiyo8',[['kinme',0,3.0,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.2,h:3.4,pitch:.16,yaw:0},.1);const t9=B.tegami8(1.2);add(t9,0,.02,4.1);
await say('kinme','「うまれた こを、とおくから\nでも みたかった」……。\nわたしの、ことだ。§「生まれた子を、遠くから\nでも見たかった」……。\nわたしの、ことだ。',{f:'sad'});
await say('kinme','わたしの ちちは、ひかるきみでは\nなく、かしわぎ……。\nやはり、そうだったのか。§わたしの父は、光る君では\nなく、柏木……。\nやはり、そうだったのか。',{f:'sad'});
put('kijishiro',1.45,2.75,-.4,0,.8);await H.stand(['kijishiro'],.9);const g9=NK.glow('#dfe8ff',2.4,.5);add(g9,1.45,1.1,2.1);
await tap8(V(0,.4,4.2),1,'てがみを さわって、ちちの こえを\nきいて みよう。\n（あと {n}かい）§手紙をさわって、父の声を\n聞いてみよう。\n（あと{n}回）',[],async i=>{sfx('chime');burst(0,.8,4.2,26,['#dfe8ff','#fff'])});
await say('kijishiro','かおる。……おおきく なったな。\nあいたかった。§薫。……大きくなったな。\n会いたかった。',{f:'happy'});
await say('kinme','ちちうえ……！§父上……！',{f:'sad',k:'big'});
await read('てがみは ふるくて、むしくいだらけ。\nでも、じは いま かいた\nように あたらしく みえました。§手紙は古くて、虫くいだらけ。\nでも、字はいま書いた\nように新しく見えました。');
}},
{n:'しまいを たのむ§姉妹をたのむ',async f(){
await enter('uji8',[['saba',1.5,3.0,-.4,0,.84],['kinme',-1.5,3.0,.4,0,.84],['usumike',0.1,2.85,0,0,.80]]);
await say('saba','わたしは、やまの てらへ\nこもります。もしもの\nときは、むすめたちを……。§わたしは、山の寺へ\nこもります。もしもの\n時は、娘たちを……。',{f:'sad'});
await say('kinme','はい。いのちの ある かぎり、\nおまもり します。§はい。命のあるかぎり、\nお守りします。',{f:'normal'});
await kieru('saba');
await read('はちのみやは、そのまま やまで\nなくなりました。§八の宮は、そのまま山で\n亡くなりました。');
await say('usumike','おとうさま……。§お父さま……。',{f:'sad'});
await mono8([B.hana8('#fff'),B.akari(1),B.tegami8(1)],'さわって、しまいを\nはげまそう。\n（あと {n}つ）§さわって、姉妹を\nはげまそう。\n（あと{n}つ）',[async()=>{await say('kinme','おはなを そなえましょう。§お花をそなえましょう。',{f:'happy'});},async()=>{await say('kinme','ふゆの よるも、あかりを\nたやさないで。§冬の夜も、灯りを\nたやさないで。',{f:'happy'});},async()=>{await say('kinme','まいにち、てがみを\nかきますね。§毎日、手紙を\n書きますね。',{f:'happy'});}]);
await read('かおるは いつしか、おおいぎみを\nたいせつに おもう ように\nなって いました。§薫はいつしか、大君を\n大切に思うように\nなっていました。');
}}]});
}
