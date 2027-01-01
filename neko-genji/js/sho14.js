/* 第14章 */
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
NK.SHO({no:14,t:'えあわせ§絵合わせ',nm:{siam:'前の 斎宮（さきの さいぐう）§前の斎宮',ushi:'冷泉帝（れいぜいてい）§冷泉帝'},kigae:k=>{HM.kigae('ushi','mi',HM.N8('#e8c050',{b:'#d8ae40',pat:'nami',eri:'#c8303a',obi:'#8a1f1a',hk:'#c8303a'},'kan8'));HM.kigae('lilac','ama',HM.J8('#9a98a8',HM.KA.shiro,{b:'#8c8a9a'}))},music:MU8,Q:[['だい1もん。\nれいぜいていが だいすき\nだったのは？§第1問。\n冷泉帝が大好き\nだったのは？',['え§絵','すもう','おばけ'],0,'せいかい！ だから、えの じょうずな\nきさきと なかよしなんだ。§正解！だから、絵の上手な\nきさきと仲よしなんだ。'],['だい2もん。\nえあわせで、ライバルに\nなったのは？§第2問。\n絵合わせで、ライバルに\nなったのは？',['げんじと これみつ§源氏と惟光','げんじと とうのちゅうじょう§源氏と頭中将','むらさきのうえと ふじつぼ§紫の上と藤壺'],1,'せいかい！ それぞれの むすめの ために、\nえを あつめたよ。§正解！それぞれの娘のために、\n絵をあつめたよ。'],['だい3もん。\nさいごに かった えは？§第3問。\nさいごに勝った絵は？',['おはなの え§お花の絵','おしろの え§お城の絵','すまの えにっき§須磨の絵日記'],2,'せいかい！ げんじが さみしい ときに\nかいた えだったね。§正解！源氏がさみしい時に\nかいた絵だったね。']],R:{d:['絵合（えあわせ）'],w:'だい17じょう§第17帖',i:'えの すきな れいぜいていの まえで、げんじがわと とうのちゅうじょうがわが、さゆうに わかれて えの しょうぶを する。ひきわけが つづいた あと、げんじが さいごに だしたのは、すまで かいた えにっきだった。§絵の好きな冷泉帝の前で、源氏がわと頭中将がわが、左右にわかれて絵の勝負をする。引き分けがつづいたあと、源氏がさいごに出したのは、須磨でかいた絵日記だった。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「たけとりものがたり」は この しょうで「ものがたりの はじめの おや」と かかれて いる。§「竹取物語」はこの章で「物語のはじめの親」と書かれている。','えあわせの ほかにも、うたあわせ、かいあわせ、こうあわせなどの あそびが あった。§絵合わせのほかにも、歌合わせ、貝合わせ、香合わせなどの遊びがあった。','「まえの さいぐう」は ろくじょうのみやすどころの むすめ。げんじが おやがわりに なって、きさきに した。のちの あきこのむちゅうぐう。§「前の斎宮」は六条御息所の娘。源氏が親がわりになって、きさきにした。のちの秋好中宮。','えにっきは のちに ふじつぼへ おくられた。すまの つらさを、いちばん しって ほしい ひとだった。§絵日記はのちに藤壺へおくられた。須磨のつらさを、いちばん知ってほしい人だった。']},G:{n:'げんじえ えあわせ§源氏絵えあわせ'},P:[
{n:'えの すきな みかど§絵の好きな帝',async f(){
await enter('shin8',[['ushi',-1.35,3.0,.4,0,.84],['siam',1.35,3.0,-.4,0,.84]]);
await say('ushi','わたしは、えが\nだいすき なんです。§わたしは、絵が\n大好きなんです。',{f:'happy'});
await say('siam','わたしも です。\nさらさらっと……\nはい、うさぎさん。§わたしもです。\nさらさらっと……\nはい、うさぎさん。',{f:'happy'});
await fuda8(['うさぎ','もみじ','ふじさん'],'ふだを さわって、えを\nおねがいしよう。\n（あと {n}まい）§札をさわって、絵を\nおねがいしよう。\n（あと{n}枚）',[async()=>{await say('ushi','わあ、はねそうな\nうさぎだ！',{f:'happy',k:'big'});},async()=>{await say('siam','かぜに ゆれる もみじです。§風にゆれるもみじです。',{f:'happy'});},async()=>{await say('ushi','くもより たかい！\nいって みたいなあ。§雲より高い！\n行ってみたいなあ。',{f:'wide'});}]);
await read('ふたりは えの はなしで\nすっかり なかよしに\nなりました。§二人は絵の話で\nすっかり仲よしに\nなりました。');
}},
{n:'まけへんで！§負けへんで！',async f(){
await enter('niwa8',[['boss',1.35,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await say('boss','なんやて！ みかどが\nげんじの ほうの ひめと、\nえで なかよしやと！？§なんやて！帝が\n源氏のほうの姫と、\n絵で仲よしやと！？',{f:'angry',k:'big'});
await say('boss','わしの むすめも きさきやぞ！\nにほんいちの えを\nあつめるんや！§わしの娘もきさきやぞ！\n日本一の絵を\n集めるんや！',{f:'angry'});
await say('hachi','では、どちらの えが\nすばらしいか、\nくらべて みましょう。§では、どちらの絵が\nすばらしいか、\nくらべてみましょう。',{f:'happy'});
guide('ゆびを うえへ うごかして、えを\nつみあげよう！§指を上へ動かして、絵を\nつみあげよう！');await hiku(()=>V(1.35,1.1,3.5),'up',v=>{if(!B.ref.t9){B.ref.t9=[0,1,2,3,4].map(i=>{const o=B.hako(.7);add(o,.1,.02+i*.28,3.7);o.visible=false;return o})}B.ref.t9.forEach((o,i)=>o.visible=v*5>i)},{len:.40,sp:.44,sfx:"paper",n:6});
await say('boss','どや！ やまほど あるで！§どや！山ほどあるで！',{f:'happy',k:'big'});
await say('hachi','……あつめすぎでは？§……集めすぎでは？',{f:'wide'});
}},
{n:'えあわせ、はじめ！§絵合わせ、始め！',async f(){
await enter('shin8',[['hachi',-1.7,3.0,.4,0,.84],['boss',1.7,3.0,-.4,0,.84],['lilac',0,2.75,0,0,.80]]);
await say('lilac','ひだり、げんじがた。\nみぎ、とうのちゅうじょうがた。\nでは、はじめましょう。§左、源氏がた。\n右、頭中将がた。\nでは、始めましょう。',{f:'normal'});
const A9=B.e8(1,1);deru(A9,-.62,.05,4.1);const C9=B.e8(2,1);deru(C9,.62,.05,4.1);
await say('hachi','こちらは『たけとりものがたり』。\nすべての ものがたりの\nはじめの おやです。§こちらは『竹取物語』。\nすべての物語の\nはじめの親です。',{f:'normal'});
await say('boss','こっちは『うつほものがたり』や！\nうみの むこうの ぼうけんやで！§こっちは『うつほ物語』や！\n海のむこうの冒険やで！',{f:'normal'});
await tap8(V(0,.5,4.2),2,'えを さわって、よく\nみくらべよう。\n（あと {n}かい）§絵をさわって、よく\n見くらべよう。\n（あと{n}回）',[],async i=>{sfx('ting',i*5);const o=i?C9:A9;tween(.5,v=>o.position.y=.05+.25*S(v*PI));burst(i?.62:-.62,.8,4.2,18,HC)});
await say('lilac','どちらも みごとで……\nきめられません。§どちらも見事で……\n決められません。',{f:'happy'});
await say('boss','ひきわけかい！\nつぎや、つぎ！§引き分けかい！\n次や、次！',{f:'angry',k:'big'});
}},
{n:'すまの えにっき§須磨の絵日記',async f(){
await enter('shinyo8',[['hachi',-1.6,3.0,.4,0,.84],['ushi',0,2.85,0,0,.80],['boss',1.65,3.0,-.4,0,.84]]);
await read('よるに なっても、しょうぶは\nつきません。さいごの\nいちまいです。§夜になっても、勝負は\nつきません。さいごの\n一まいです。');
await say('hachi','これは……わたしが、\nすまで かいた ものです。§これは……わたしが、\n須磨でかいたものです。',{f:'normal'});
const e9=B.e8(0,1.5);await mado(e9,0,.05,4.1,1.5);
guide('えを ながく おさえて、\nじっくり みよう。§絵を長くおさえて、\nじっくり見よう。');await osu(()=>V(0,.6,4.2),1.8,v=>{e9.scale.setScalar(1.5+.18*v);if(!B.ref.g9){B.ref.g9=NK.glow('#a8c8ff',2.4,0);add(B.ref.g9,0,.6,3.9)}B.ref.g9.material.opacity=.5*v},0);
await read('さみしい はまべ。しろい つき。\nひとりぼっちの いえ……。§さみしい浜べ。白い月。\nひとりぼっちの家……。');
await say('ushi','……こんな ところに、\nいらしたのですね。§……こんな所に、\nいらしたのですね。',{f:'sad'});
await say('boss','あかん。……なみだで、\nみえへん。§あかん。……なみだで、\n見えへん。',{f:'sad'});
sfx('chime');burst(0,1.3,4.2,40,HC);
await read('みんなが なきました。\nかったのは、ひだり。げんじです。§みんなが泣きました。\n勝ったのは、左。源氏です。');
}},
{n:'さみしさの たからもの§さみしさの宝物',async f(){
await enter('niwayo8',[['hachi',-1.3,3.0,.4,0,.84],['shiro',1.3,3.0,-.4,0,.84]]);
await say('shiro','こんな えが あったなら、\nもっと はやく みせて\nほしかったです。§こんな絵があったなら、\nもっと早く見せて\nほしかったです。',{f:'sad'});
await say('hachi','みせたら、あなたが\nないて しまうと\nおもって。§見せたら、あなたが\n泣いてしまうと\n思って。',{f:'happy'});
await say('shiro','……ないて います。\nでも、うれしいの。§……泣いています。\nでも、うれしいの。',{f:'happy'});
await tap8(V(0,1.0,3.9),3,'ふたりの うえに、もみじを\nちらそう。\n（あと {n}かい）§二人の上に、紅葉を\nちらそう。\n（あと{n}回）',[],async i=>{sfx('sparkle');burst((i-1)*.8,2.2,3.0,30,['#d8502e','#e88a34','#ffd060'])});
await read('つらかった ひびが、ひとの\nこころを うごかす たからものに\nなったのです。§つらかった日々が、人の\n心を動かす宝物に\nなったのです。');
}}]});
}
