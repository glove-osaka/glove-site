/* 第18章 */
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
NK.SHO({no:18,t:'たまかずらの ひめ§玉鬘の姫',nm:{chashiro:'玉鬘（たまかずら）§玉鬘',kemuri:'右近（うこん）§右近',kijishiro:'髭黒（ひげくろ）§髭黒',cream:'真木柱（まきばしら）§真木柱'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nたまかずらの おかあさんは？§第1問。\n玉鬘のお母さんは？',['ゆうがお§夕顔','あおいのうえ§葵の上','あかしのきみ§明石の君'],0,'せいかい！ しろい はなの いえの ゆうがおだよ。\nだい2しょうを おもいだしてね。§正解！白い花の家の夕顔だよ。\n第2章を思い出してね。'],['だい2もん。\nげんじが たまかずらの かおを\nみせるのに つかったのは？§第2問。\n源氏が玉鬘の顔を\n見せるのに使ったのは？',['かがみ§鏡','ホタルの ひかり§ホタルの光','ろうそく'],1,'せいかい！ ぬのに つつんだ ホタルを、\nぱっと はなしたんだ。§正解！布につつんだホタルを、\nぱっとはなしたんだ。'],['だい3もん。\nたまかずらの ほんとうの\nおとうさんは？§第3問。\n玉鬘の本当の\nお父さんは？',['げんじ§源氏','すざくてい§朱雀帝','とうのちゅうじょう§頭中将'],2,'せいかい！ あめの よるに はなして いた\n「ちいさな むすめ」だったんだ。§正解！雨の夜に話していた\n「小さな娘」だったんだ。']],R:{d:['玉鬘（たまかずら）〜真木柱（まきばしら）'],w:'だい22〜31じょう§第22〜31帖',i:'ゆうがおの むすめ・たまかずらは、きゅうしゅうで うつくしく そだち、みやこへ もどって げんじの ようじょに なる。たくさんの ひとから てがみが とどき、さいごに ほんとうの ちち、とうのちゅうじょうと あう ことが できた。§夕顔の娘・玉鬘は、九州で美しく育ち、都へもどって源氏の養女になる。たくさんの人から手紙がとどき、さいごに本当の父、頭中将と会うことができた。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['ここから だい31じょうまでの じゅうの じょうは「たまかずらじゅうじょう」と よばれる。§ここから第31帖までの十の帖は「玉鬘十帖」と呼ばれる。','だい25じょう「ほたる」で、げんじは「ものがたりには、ひとの ほんとうの すがたが かかれて いる」と かたる。むらさきしきぶの かんがえだと いわれる。§第25帖「蛍」で、源氏は「物語には、人の本当のすがたが書かれている」と語る。紫式部の考えだといわれる。','おうみのきみと いう はやくちで げんきな ひめも とうじょうし、みんなを わらわせる。§近江の君という早口で元気な姫も登場し、みんなをわらわせる。','たまかずらは、まじめな たいしょう・ひげくろの つまに なった。ひげくろの むすめ・まきばしらが いえの はしらに のこした おわかれの うたが、じょうの なまえに なった。§玉鬘は、まじめな大将・髭黒の妻になった。髭黒の娘・真木柱が家の柱にのこしたお別れの歌が、帖の名前になった。']},G:{n:'ホタルの ひかり あつめ§ホタルの光あつめ'},P:[
{n:'はせでらの さいかい§長谷寺の再会',async f(){
await enter('yama8',[['chashiro',1.3,3.0,-.4,0,.84],['kemuri',-1.3,3.0,.4,0,.84]]);
await read('ゆうがおの むすめ、たまかずら。\nきゅうしゅうから ふねで にげて、\nみやこへ もどって きました。§夕顔の娘、玉鬘。\n九州から舟でにげて、\n都へもどってきました。');
await say('chashiro','ははに あいたいと、\nはせでらまで あるいて\nまいりました。あしが……。§母に会いたいと、\n長谷寺まで歩いて\nまいりました。足が……。',{f:'sad'});
await say('kemuri','…………！\nその おかお……\nゆうがおさまに、そっくり！§…………！\nそのお顔……\n夕顔さまに、そっくり！',{f:'wide'});
await tap8(V(0,1.0,3.9),3,'ふたりを さわって、もっと\nちかづけよう。\n（あと {n}かい）§二人をさわって、もっと\n近づけよう。\n（あと{n}回）',[],async i=>{sfx('ting',i*4);c.kemuri.root.position.x=-1.3+.13*(i+1);c.chashiro.root.position.x=1.3-.13*(i+1);burst(0,1.2,3.8,16,HC)});
await say('kemuri','わたしは むかし、おかあさまに\nおつかえして いました！\nずっと さがして いたのです！§わたしは昔、お母さまに\nお仕えしていました！\nずっとさがしていたのです！',{f:'sad',k:'big'});
await read('あの あめの よるから、\n18ねんが たって\nいました。§あの雨の夜から、\n18年がたって\nいました。');
}},
{n:'ろくじょういんの ひめに§六条院の姫に',async f(){
await enter('natsu8',[['hachi',-1.35,3.0,.4,0,.84],['chashiro',1.3,3.0,-.4,0,.84]]);
await say('hachi','ゆうがお……。おかあさまの\nことを、わすれた ひは\nありません。§夕顔……。お母さまの\nことを、わすれた日は\nありません。',{f:'sad'});
await say('hachi','わたしの むすめとして、\nここで くらして\nください。§わたしの娘として、\nここでくらして\nください。',{f:'happy'});
guide('ゆびを したへ うごかして、とどいた\nてがみを みて みよう！§指を下へ動かして、とどいた\n手紙を見てみよう！');await hiku(()=>V(0,1.3,3.8),'down',v=>{if(!B.ref.t9){B.ref.t9=[...Array(7)].map((_,i)=>{const o=B.tegami8(.8);add(o,(i-3)*.5,3.2,4.0+.1*(i%2));return o})}B.ref.t9.forEach((o,i)=>o.position.y=mix(3.3+.3*(i%3),.02,clamp(v*1.5-.07*i)))},{len:.42,sp:.4,sfx:"paper",n:6});
await say('chashiro','こんなに たくさんの\nこいの てがみが！？§こんなにたくさんの\n恋の手紙が！？',{f:'wide'});
await say('hachi','にんきものですね。\n……ちょっと しんぱいだ。§人気者ですね。\n……ちょっと心配だ。',{f:'happy'});
}},
{n:'ホタルの よる§ホタルの夜',async f(){
await enter('natsuyo8',[['chashiro',1.3,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await read('なつの よる。げんじは、ぬのに\nつつんだ ものを\nそっと もって きました。§夏の夜。源氏は、布に\nつつんだものを\nそっと持ってきました。');
const n9=NK.glow('#d8ff80',1.0,.5),s9=B.nuno8('#c8d8c0');add(n9,0,.5,4.1);await mado(s9,0,.05,4.0);
guide('ぬのを ながく おさえて、\nそっと ひらこう。§布を長くおさえて、\nそっと開こう。');await osu(()=>V(0,.5,4.2),1.8,v=>{n9.material.opacity=.5+.4*v;n9.scale.setScalar(1+1.6*v);s9.scale.setScalar(1-.3*v)},0);
s9.visible=false;n9.visible=false;const h9=B.hotaru(26);add(h9,0,0,3.3);sfx('sparkle');burst(0,.9,4.1,50,['#d8ff80','#f4ffc0','#fff']);
await say('chashiro','まあ……！ ホタル！§まあ……！ホタル！',{f:'wide',k:'big'});
await read('ふわりと ひかりが ひろがり、\nたまかずらの よこがおが\nうかびました。§ふわりと光がひろがり、\n玉鬘の横顔が\nうかびました。');
await say('chashiro','きゅうしゅうの かわべりを、\nおもいだします。§九州の川べりを、\n思い出します。',{f:'happy'});
}},
{n:'ものがたりとは§物語とは',async f(){
await enter('shinyo8',[['chashiro',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await read('あめの つづく ひ、たまかずらは\nものがたりを よむのに\nむちゅうです。§雨の続く日、玉鬘は\n物語を読むのに\nむちゅうです。');
await say('hachi','つくりばなしと しって いて、\nそんなに むちゅうに\nなれるのですか？§作り話と知っていて、\nそんなに夢中に\nなれるのですか？',{f:'happy'});
await say('chashiro','うそを つきなれた ひとは、\nそう おもうので しょうね。§うそをつきなれた人は、\nそう思うのでしょうね。',{f:'flat'});
await say('hachi','……まいりました！',{f:'wide',k:'big'});
await fuda8(['うれしい こころ§うれしい心','かなしい こころ§かなしい心','わすれたくない こころ§わすれたくない心'],'ふだを さわって、ものがたりの\nなかみを みよう。\n（あと {n}まい）§札をさわって、物語の\n中身を見よう。\n（あと{n}枚）',[async()=>{await say('hachi','ものがたりは、うれしかった\nことを つたえます。§物語は、うれしかった\nことを伝えます。',{f:'normal'});},async()=>{await say('hachi','かなしかった ことも、\nかくさずに。§悲しかったことも、\nかくさずに。',{f:'normal'});},async()=>{await say('hachi','だれかに きいて ほしくて、\nひとは ものがたりを かくのです。§だれかに聞いてほしくて、\n人は物語を書くのです。',{f:'happy'});}],{f:38});
put('mike',0,2.35,0,0,.72);await H.stand(['mike']);
await say('mike','……これは、わたしの\nほんとうの きもちでも\nあるのですよ。§……これは、わたしの\n本当の気もちでも\nあるのですよ。',{f:'happy'});
}},
{n:'ちちとの たいめん§父との対面',async f(){
await enter('shin8',[['boss',1.5,3.0,-.4,0,.84],['chashiro',0.1,2.95,0,0,.84],['hachi',-1.6,3.0,.4,0,.84]]);
await say('hachi','とうのちゅうじょう。……このこは、\nあなたの むすめです。§頭中将。……この子は、\nあなたの娘です。',{f:'normal'});
await say('boss','な……なんやて！？\nゆうがおの……\nあの ちいさな むすめか！？§な……なんやて！？\n夕顔の……\nあの小さな娘か！？',{f:'shock',k:'big'});
await say('chashiro','おとうさま……！§お父さま……！',{f:'sad',k:'big'});
guide('ふたりを ながく おさえて、\nてを つながせよう。§二人を長くおさえて、\n手をつながせよう。');await osu(()=>V(.8,1.0,3.7),1.8,v=>{if(!B.ref.g9){B.ref.g9=NK.glow('#ffd89a',2.2,0);add(B.ref.g9,.8,1,3.4)}B.ref.g9.material.opacity=.7*v;c.boss.tiltG.rotation.z=.08*v},0);
await say('boss','よう……よう いきて\nおって くれた……！\nすまんかったなあ！§よう……よう生きて\nおってくれた……！\nすまんかったなあ！',{f:'sad',k:'big'});
sfx('chime');burst(.8,1.6,3.6,44,HC);
await read('ライバルの ふたりは、このひ\nいっしょに ないて\nわらいました。§ライバルの二人は、この日\nいっしょに泣いて\nわらいました。');
}},
{n:'まきばしら§真木柱',async f(){
await enter('shin8',[['cream',-0.2,3.15,0,0,.58],['kijishiro',1.5,3.0,-.4,0,.84]]);
await read('たまかずらは、まじめな たいしょう\nひげくろと けっこんしました。\nでも……。§玉鬘は、まじめな大将\n髭黒と結婚しました。\nでも……。');
await say('cream','おとうさまが、あたらしい おくさまを\nむかえるから……。わたしは、\nおかあさまと でて いくの。§お父さまが、新しい奥さまを\nむかえるから……。わたしは、\nお母さまと出ていくの。',{f:'sad'});
const h9=new T.Group();me(new T.CylinderGeometry(.14,.14,1.5,20),'#a8704a',h9,0,.75,0);add(HM.keep(h9),-1.15,.02,3.6);const k9=ji(['♪'],.36,.5,{f:90});
await tap8(V(-1.15,.8,3.8),1,'はしらを さわって、おんなのこの\nうたを はさんで あげよう。\n（あと {n}かい）§柱をさわって、女の子の\n歌をはさんであげよう。\n（あと{n}回）',[],async i=>{sfx('paper');add(k9,-1.15,.55,3.78);k9.scale.setScalar(.01);tween(.3,v=>k9.scale.setScalar(.01+v),'back');burst(-1.15,.9,3.9,16,HC)});
await say('cream','だいすきな はしらさん。\nわたしを、\nわすれないでね。§大好きな柱さん。\nわたしを、\nわすれないでね。',{f:'sad'});
await read('しあわせの うらで、だれかが\nないて いる。ものがたりは、\nそれも ちゃんと かきました。§しあわせのうらで、だれかが\n泣いている。物語は、\nそれもちゃんと書きました。');
}}]});
}
