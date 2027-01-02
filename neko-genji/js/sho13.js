/* 第13章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
const pos=o=>()=>o.position.clone(),deru=(o,x,y,z,s=1,d=0)=>{add(o,x,y,z);o.scale.setScalar(.01);wait(d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));o.s0=s;return o},kesu=o=>tween(.2,v=>o.scale.setScalar(Math.max(.01,(o.s0||1)*(1-v)))).then(()=>{o.visible=false}),mina=(L,f='happy',h=.25)=>L.forEach((n,i)=>wait(i*.07).then(()=>{c[n].face(f);h&&hop(n,h)})),ojigi=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*k)),naoru=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*(1-k)));
const ks=(L,msg,f,r=64,dy=.35)=>hitotsu(L.map((o,i)=>({o,i,pos:()=>o.position.clone().add(V(0,dy,0))})),msg,f,{r}),nara=(L,g=1.05,z=4.2,s=1,x0=0)=>L.map((o,i)=>deru(o,x0+(i-(L.length-1)/2)*g,.03,z,s,i*.1)),mado=async(o,x,y,z,s=1)=>{add(o,x,y,z);o.scale.setScalar(.01);sfx('paper');await tween(.4,v=>o.scale.setScalar(s*v+.01),'back');o.s0=s;return o};
const ji=(L,w,h,o={})=>B.kami(w,h,(g,a,b)=>{g.fillStyle=o.col||'#3a1a14';g.textAlign='center';g.textBaseline='middle';if(NK.lang!=='ja'){NK.kaku9(g,L.join(' '),a/2,b/2,a*.88,b*.84,a*.24);return}const n=L.length;L.forEach((s,i)=>{let f=a*(o.f||60)/190;f=Math.min(f,b*.80/n);g.font=`500 ${f}px ${NK.font()}`;const y=b*(n>1?(i+.5)/n*.86+.07:.53);g.lineWidth=f*.05;g.strokeStyle=g.fillStyle;g.lineJoin='round';g.fillText(s,a/2,y,a*.90);g.measureText(s).width<a*.9&&g.strokeText(s,a/2,y)})},{px:384}),chizu=()=>shot({x:0,y:.55,z:2.75,w:6.0,h:4.4,pitch:.72,yaw:0},1),nadasu=async R=>{R.na.forEach((p,i)=>wait(i*.12).then(()=>{sfx('pop');tween(.3,v=>p.dasu(v),'back')}));await wait(.6)};
const X0=(L,i,g)=>(i-(L.length-1)/2)*g;
const fuda8=async(T8,msg,F,o={})=>{const n=T8.length,w=o.w||(n>3?.92:1.06),L=nara(T8.map(s=>{const a=t(q(s)).split('\n');return ji(a,w,o.h||(a.length>1||NK.lang!=='ja'?.72:.60),{f:o.f||(Math.max(...a.map(x=>x.length))>4?40:58),col:o.col||'#4a2a6a'})}),o.g||w+.10,o.z||4.25,1,o.x||0);await ks(L,msg,async(p,i)=>{sfx('ting',i*3);burst(p.o.position.x,.75,p.o.position.z+.1,12,HC);tween(.3,v=>p.o.scale.setScalar(1+.12*S(v*PI)));F[p.i]&&await F[p.i]()},n>3?48:56,.3);o.nokosu||await Promise.all(L.map(kesu))};
const mono8=async(O,msg,F,o={})=>{const n=O.length,L=nara(O,o.g||(n>3?.96:1.14),o.z||4.2,o.s||1,o.x||0);await ks(L,msg,async(p,i)=>{sfx(o.sfx||'ting',i*3);burst(p.o.position.x,.7,p.o.position.z+.1,12,HC);if(o.to){tween(.5,v=>p.o.scale.setScalar((o.s||1)*(1-.45*v)));await fly(p.o,o.to[0]+(o.to[3]||0)*(p.i-(n-1)/2),o.to[1],o.to[2],.6,.55)}else tween(.35,v=>p.o.position.y=.03+.18*S(v*PI));F[p.i]&&await F[p.i]()},n>3?50:58,o.dy||.3);o.nokosu||await Promise.all(L.map(kesu));return L};
const tap8=async(P,n,msg,F,f)=>{const g=typeof P==='function'?P:()=>P;guide(msg,{n});for(let i=0;i<n;i++){await U.pick([{pos:g,r:105}],{d:.15});await f(i);if(F[i])await F[i]();if(i<n-1)guide(msg,{n:n-1-i})}};
const ten8=(P,msg,f)=>hitotsu(P.map((p,i)=>({i,p,pos:typeof p==='function'?p:()=>p.isVector3?p:p.position.clone().add(V(0,.25,0))})),msg,f,{r:54,d:.2});
const fl8=(n=26,C=['#f8b8cc','#fff','#fcd0dc'],sp=.5)=>{const A=[...Array(n)].map((_,i)=>{const o=new T.Group();me(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:C[i%C.length]}),o).scale.set(1,.3,.8);add(o,rnd(-2.6,2.6),rnd(.2,3.9),rnd()<.5?rnd(1.5,2.3):rnd(3.9,4.35));o.y=o.position.y;o.x=o.position.x;o.p=rnd(7);return o});B.fx.push((dt,tt)=>A.forEach(o=>{o.y-=dt*sp;if(o.y<.05){o.y=3.9;o.visible=false}else o.visible=true;o.position.set(o.x+.22*S(tt*1.2+o.p),o.y,o.position.z);o.rotation.z=S(tt*2+o.p)}));return A};
const ame8=(n=44,c='#dcecf8')=>{const A=[...Array(n)].map(()=>{const o=me(new T.CylinderGeometry(.008,.008,.30,5),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6}),new T.Group()).parent;add(o,rnd(-3,3),rnd(.2,4.4),rnd()<.5?rnd(1.2,2.3):rnd(3.9,4.4));o.y=o.position.y;o.v=rnd(4,6);return o});B.fx.push(dt=>A.forEach(o=>{o.y-=dt*o.v;if(o.y<.1){o.y=4.4;o.visible=false}else o.visible=true;o.position.y=o.y}));return A};
const maki8=async(s,w=1.9,msg='ゆびを みぎへ うごかして、\nまきものを ひらこう！§指を右へ動かして、\n巻物を開こう！')=>{const g=B.maki(1.0,(p,a,b)=>{p.fillStyle='#2a1a14';p.textAlign='center';p.textBaseline='middle';if(NK.lang!=='ja'){NK.kaku9(p,t(q(s)),a/2,b/2+4,a*.9,b*.94,150);return}p.font='500 150px "NK Kiwi"';p.fillText(t(q(s)),a/2,b/2+6,a*.9)},w,.62);g.hiraku(.03);await mado(g,0,.06,4.15);guide(msg);await hiku(()=>V(0,.5,4.2),'right',v=>g.hiraku(.03+.97*v),{len:.45,sp:.6,sfx:'paper',n:4});sfx('chime');burst(0,.9,4.3,30,HC);return g};
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;if(NK.lang!=='ja'){const fz=fs*.62,g2=Math.min(gp*.62,W*.40/n);p2.font=`500 ${Math.min(fz,g2*.95)}px "NK Kiwi"`;const f3=Math.min(fz,g2*.95);L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-34-g2*(i+.5),40+f3*.55+j*f3*1.06)));const tt=NK.FUDE9[L9[0]][['en','zh','ko','es','fr','pt'].indexOf(NK.lang)],xw=W-34-g2*n-60;p2.textAlign='center';const r=NK.gyo(p2,tt,xw,H9*.84,58,600);r.L.forEach((l,i)=>p2.fillText(l,36+xw/2,H9/2+(i-(r.L.length-1)/2)*r.f*1.25,xw+20))}else L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n));if(NK.lang!=='ja'){p.textAlign='center';p.textBaseline='middle';const r=NK.gyo(p,s,214,80,36,600),bw=Math.max(...r.L.map(x=>p.measureText(x).width))+24,bh=r.L.length*r.f*1.2+12;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-bw/2,54,bw,bh,14);p.fill();p.stroke();p.fillStyle='#3a1a34';r.L.forEach((l,i)=>p.fillText(l,0,54+bh/2+(i-(r.L.length-1)/2)*r.f*1.2,bw));p.restore();return}const fs=Math.min(40,230/s.length*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:13,t:'まって いた ひと§待っていた人',nm:{abi:'おば',kijishiro:'たびの ひと§旅の人'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nすえつむはなの やしきは\nどう なって いた？§第1問。\n末摘花の屋敷は\nどうなっていた？',['くさぼうぼう§草ぼうぼう','ピカピカ','なくなった'],0,'せいかい！ キツネや フクロウが\nすむほど だったんだ。§正解！キツネやフクロウが\nすむほどだったんだ。'],['だい2もん。\nおばさんの さそいに\nすえつむはなは？§第2問。\nおばさんのさそいに\n末摘花は？',['ついて いった§ついていった','ことわった','けんかした'],1,'せいかい！ げんじを しんじて、\nいえを まもりつづけたよ。§正解！源氏を信じて、\n家を守りつづけたよ。'],['だい3もん。\nげんじが きづいた\nめじるしは？§第3問。\n源氏が気づいた\n目じるしは？',['おおきな はた§大きな旗','ことの おと§琴の音','ふじの はなと まつ§藤の花と松'],2,'せいかい！\nふじの はなの かおりで\nおもいだしたんだ。§正解！藤の花の香りで\n思い出したんだ。']],R:{d:['蓬生（よもぎう）・関屋（せきや）'],w:'だい15〜16じょう§第15〜16帖',i:'げんじが みやこを はなれて いた あいだ、すえつむはなの くらしは とても くるしく なった。それでも ちちの いえを まもり、げんじを しんじて まちつづける。ある よる、げんじは ふじの かおりに あしを とめる。§源氏が都をはなれていた間、末摘花のくらしはとても苦しくなった。それでも父の家を守り、源氏を信じて待ちつづける。ある夜、源氏は藤の香りに足を止める。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「よもぎ」は ヨモギの こと。くさが のびほうだいの いえを あらわす。§「蓬」はヨモギのこと。草がのび放題の家を表す。','すえつむはなは このあと、げんじの にじょうとういんに ひきとられ、あんしんして くらした。§末摘花はこのあと、源氏の二条東院に引き取られ、安心してくらした。','うつせみとは、おうさかの せきで ぐうぜん すれちがう。うつせみも のちに、げんじの やしきで くらす。§空蝉とは、逢坂の関でぐうぜんすれちがう。空蝉ものちに、源氏の屋敷でくらす。','「いちど かかわった ひとを わすれない」のが、げんじの よい ところと して かかれて いる。§「一度かかわった人をわすれない」のが、源氏のよいところとして書かれている。']},G:{n:'くさむらの みちを ひらこう§草むらの道をひらこう'},P:[
{n:'くさの いえ§草の家',async f(){
await enter('areya8',[['ginge',1.2,3.0,-.4,0,.84],['abi',-1.5,3.0,.4,0,.84]]);
await read('あかい はなの ひめ、すえつむはな。\nげんじが いない あいだに、いえは\nあれて しまいました。§赤い鼻の姫、末摘花。\n源氏がいない間に、家は\nあれてしまいました。');
await say('abi','わたしと きゅうしゅうへ おいで。\nこんな ボロや、\nうって しまいなさい！§わたしと九州へおいで。\nこんなボロ家、\n売ってしまいなさい！',{f:'normal'});
await say('ginge','いいえ。ちちの いえです。\nそれに、あのかたが\nきっと きます。§いいえ。父の家です。\nそれに、あの方が\nきっと来ます。',{f:'normal'});
await say('abi','くるわけ ないでしょう！\nもう わすれられてるのよ！§来るわけないでしょう！\nもうわすれられてるのよ！',{f:'angry',k:'big'});
await fuda8(['やねが やぶれた§屋根がやぶれた','キツネが すむ§キツネがすむ','ごはんが すくない§ごはんが少ない'],'ふだを さわって、くらしを\nのぞこう。\n（あと {n}まい）§札をさわって、くらしを\nのぞこう。\n（あと{n}枚）',[async()=>{await read('あめの ひは、いえの なかでも\nかさが いります。§雨の日は、家の中でも\nかさがいります。');},async()=>{await read('よるは キツネと\nフクロウの こえが します。§夜はキツネと\nフクロウの声がします。');},async()=>{await read('きものも たべものも、\nほとんど ありません。§着物も食べ物も、\nほとんどありません。');}],{f:38});
await say('ginge','でも、ことは あります。§でも、琴はあります。',{f:'happy'});
}},
{n:'ひとり また ひとり§一人また一人',async f(){
await enter('areya8',[['ginge',1.2,3.0,-.4,0,.84],['kemuri',-1.3,3.0,.4,0,.84]]);
B.light({...B.LT.yuu,bg:'#3a2028'},0);
await say('kemuri','ひめさま……ごめんなさい。\nわたしも、おばさまと\nいく ことに します。§姫さま……ごめんなさい。\nわたしも、おばさまと\n行くことにします。',{f:'sad'});
await say('ginge','…………。そう。\nながい あいだ、ありがとう。§…………。そう。\n長い間、ありがとう。',{f:'sad'});
guide('ながく おさえて、おくりものを\nつつもう。§長くおさえて、おくり物を\nつつもう。');await osu(()=>V(0,.8,3.9),1.6,v=>{if(!B.ref.h9){B.ref.h9=B.hako(1);add(B.ref.h9,0,.02,3.9)}B.ref.h9.scale.setScalar(.01+.99*v)},0);
await say('ginge','わたしの ぬけた かみで\nつくった かもじと、おこうです。\nこれしか なくて……。§わたしのぬけた髪で\n作ったかもじと、お香です。\nこれしかなくて……。',{f:'normal'});
await say('kemuri','ひめさま……！§姫さま……！',{f:'sad',k:'big'});
await kieru('kemuri');
await read('とうとう、すえつむはなは ほとんど\nひとりに なりました。§とうとう、末摘花はほとんど\n一人になりました。');
await say('ginge','……きます。\nきっと、きます。§……来ます。\nきっと、来ます。',{f:'sad',q:1});
}},
{n:'ふじの かおり§藤の香り',async f(){
await enter('areya8',[['hachi',-1.3,3.0,.4,0,.84],['chatora',1.3,3.0,-.4,0,.84]]);
B.light({...B.LT.toyoru,bg:'#141a34'},0);
const m9=B.tsuki8(.32);add(m9,.2,3.1,.6);
await read('みやこへ もどった げんじ。\nある よる、とおりかかった\nみちで……。§都へもどった源氏。\nある夜、通りかかった\n道で……。');
await say('hachi','とまって。……ふじの\nはなの かおりだ。§止まって。……藤の\n花の香りだ。',{f:'wide'});
await ten8([V(1.72,1.5,1.5),V(1.95,1.35,1.5),V(2.1,1.65,1.5)],'ふじの はなを さわって、かおりを\nひろげよう。\n（あと {n}つ）§藤の花をさわって、香りを\n広げよう。\n（あと{n}つ）',async(p,i)=>{sfx('sparkle');burst(p.p.x-.2,p.p.y,1.8,22,['#c8a0f0','#fff'])});
await say('hachi','この まつと ふじ……！\nすえつむはなの おやしきだ！§この松と藤……！\n末摘花のお屋敷だ！',{f:'shock',k:'big'});
await say('chatora','えっ！ こんな くさのなかに\nまだ すんで いるの\nですか！？§えっ！こんな草の中に\nまだ住んでいるの\nですか！？',{f:'wide'});
}},
{n:'くさを わけて§草をわけて',async f(){
await enter('areya8',[['hachi',-1.3,3.0,.4,0,.84],['chatora',1.4,2.9,-.4,0,.76]]);
B.light({...B.LT.toyoru,bg:'#141a34'},0);
const L9=[-1.0,-.35,.3,.95].map((x,i)=>{const o=B.kusa7(2.6,'#5a7a3a');add(o,x,.02,4.15);return o});
await say('chatora','ぼくが くさの つゆを\nはらいます！\nさあ、こちらへ！§ぼくが草のつゆを\nはらいます！\nさあ、こちらへ！',{f:'happy',k:'big'});
guide('ゆびを みぎへ はらって、くさを\nかきわけよう！§指を右へはらって、草を\nかきわけよう！');await H.harau(()=>V(0,.5,4.25),'right',3,async i=>{sfx('whoosh');const o=L9[i],o2=i===2?L9[3]:null;tween(.35,v=>{o.rotation.z=-1.3*v;o.scale.setScalar(Math.max(.01,1-v));if(o2)o2.scale.setScalar(Math.max(.01,1-v))});burst(-.9+i*.8,.4,4.2,18,['#a8e070','#dff8ff'])});
L9.forEach(o=>o.visible=false);
await say('hachi','あのひとは まって いた。\nわたしは わすれて いたのに。\nなんと いう ひとだ……。§あの人は待っていた。\nわたしはわすれていたのに。\nなんという人だ……。',{f:'happy'});
}},
{n:'しんじた こころ§信じた心',async f(){
await enter('areya8',[['ginge',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
B.light({...B.LT.toyoru,bg:'#141a34'},0);
await say('hachi','ながい あいだ、すみません\nでした。すえつむはな。§長い間、すみません\nでした。末摘花。',{f:'sad'});
await say('ginge','…………！\nき、きて……くださった……！§…………！\nき、来て……くださった……！',{f:'wide',k:'big'});
await say('ginge','しんじて いました。\nずっと。§信じていました。\nずっと。',{f:'happy'});
await mono8([B.hako(1),B.nuno8('#e070a0'),B.akari(1)],'さわって、あたらしい くらしを\nとどけよう。\n（あと {n}つ）§さわって、新しいくらしを\nとどけよう。\n（あと{n}つ）',[async()=>{await read('いえと おにわを、きれいに\nなおしました。§家とお庭を、きれいに\n直しました。');},async()=>{await read('あたたかい きものを、\nたくさん。§あたたかい着物を、\nたくさん。');},async()=>{await read('でて いった ひとたちも、\nもどって きました。§出ていった人たちも、\nもどってきました。');}]);
await say('hachi','もう さみしい おもいは\nさせません。§もうさみしい思いは\nさせません。',{f:'happy'});
await say('ginge','は、はい……！',{f:'happy',k:'big'});
sfx('chime');burst(1.3,1.6,3.5,36,HC);
}},
{n:'せきしょの すれちがい§関所のすれちがい',async f(){
await enter('kyo8',[['hachi',-1.4,3.0,.4,0,.84],['kijishiro',1.4,3.0,-.4,0,.84]]);
const g9=B.gissha(.6);add(g9,2.9,.02,4.1);g9.visible=false;
await read('おうさかの せき。むかし ころもを\nのこして さった うつせみの\nくるまと、すれちがいました。§逢坂の関。むかし衣を\nのこして去った空蝉の\n車と、すれちがいました。');
g9.visible=true;
guide('ゆびを ひだりへ うごかして、\nぎっしゃを とおそう。§指を左へ動かして、\n牛車を通そう。');await hiku(()=>V(.3,.6,4.3),'left',v=>{const x=mix(2.9,-.1,v);g9.susumu(x-g9.position.x);g9.position.x=x},{len:.5,sp:.3,sfx:"koto",n:6});
await say('hachi','（おげんきで いましたか。\nあの なつの ひの ひと……）§（お元気でいましたか。\nあの夏の日の人……）',{f:'happy'});
await read('こえは かけません。けれど、\nふたりとも むかしを\nおもいだして いました。§声はかけません。けれど、\n二人ともむかしを\n思い出していました。');
await read('ひとと ひとの えにしは、\nふしぎな ところで\nつながります。§人と人のえにしは、\nふしぎな所で\nつながります。');
}}]});
}
