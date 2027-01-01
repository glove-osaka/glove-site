/* 第5章 */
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
NK.SHO({no:5,t:'せいがいはの まい§青海波の舞',nm:{usumike:'弘徽殿の 女御（こきでんの にょうご）§弘徽殿の女御'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nげんじと いっしょに\nまったのは？§第1問。\n源氏といっしょに\n舞ったのは？',['とうのちゅうじょう§頭中将','これみつ§惟光','きりつぼてい§桐壺帝'],0,'せいかい！ ライバルの とうのちゅうじょうが、\nならんで まったよ。§正解！ライバルの頭中将が、\nならんで舞ったよ。'],['だい2もん。\n「せいがいは」の もようは\nなんの かたち？§第2問。\n「青海波」のもようは\nなんの形？',['ほし§星','なみ§波','はな§花'],1,'せいかい！ うみの なみが、どこまでも\nつづく もようだよ。§正解！海の波が、どこまでも\nつづくもようだよ。'],['だい3もん。\nまいを みて、みかどは\nどうした？§第3問。\n舞を見て、帝は\nどうした？',['ねて しまった§ねてしまった','おこった','なみだを ながした§なみだをながした'],2,'せいかい！ あまりに うつくしくて、\nみんなが ないたんだ。§正解！あまりに美しくて、\nみんなが泣いたんだ。']],R:{d:['紅葉賀（もみじのが）'],w:'だい7じょう§第7帖',i:'もみじの きせつの おいわいで、げんじと とうのちゅうじょうは「せいがいは」を まう。その すがたは、このよの ものと おもえないほど うつくしかった。げんじは、みすの むこうの ふじつぼの ために まって いた。§紅葉の季節のお祝いで、源氏と頭中将は「青海波」を舞う。その姿は、この世のものと思えないほど美しかった。源氏は、御簾のむこうの藤壺のために舞っていた。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['せいがいはは、ががくと いう おんがくに あわせて まう。いまも うけつがれて いる。§青海波は、雅楽という音楽に合わせて舞う。今も受けつがれている。','おなじ なみの もようも「せいがいは」と よばれ、きものや おさらに つかわれる。§同じ波のもようも「青海波」とよばれ、着物やお皿に使われる。','ふじつぼは、みおもの ため そとに でられない。そこで みかどは、ごしょの なかで ためしの まいを みせた。§藤壺は、身重のため外に出られない。そこで帝は、御所の中でためしの舞を見せた。','とうのちゅうじょうも とても じょうずだった。けれど、げんじの となりでは「はなの よこの やまの き」と かかれて いる。§頭中将もとても上手だった。けれど、源氏のとなりでは「花の横の山の木」と書かれている。']},G:{n:'なみの かたちを おぼえて まいおう§波の形をおぼえて舞おう'},P:[
{n:'もみじの おいわい§紅葉のお祝い',async f(){
await enter('aki8',[['kuro',0,2.9,0,0,.84],['hachi',-1.6,3.05,.4,0,.84],['boss',1.6,3.05,-.4,0,.84]]);
fl8(18,['#d8502e','#e88a34','#e0b040'],.45);
await say('kuro','もみじの うつくしい あき。\nおいわいに、まいを\nみせて おくれ。§紅葉の美しい秋。\nお祝いに、舞を\n見せておくれ。',{f:'happy'});
await say('hachi','はい、ちちうえ。§はい、父上。',{f:'happy'});
await say('boss','わしも まうで！\nげんじには まけへん！§わしも舞うで！\n源氏には負けへん！',{f:'happy',k:'big'});
await ten8([V(-1.9,2.35,1.3),V(1.9,2.35,1.3),V(.1,.6,4.2)],'もみじを さわって みよう。\n（あと {n}つ）§紅葉をさわってみよう。\n（あと{n}つ）',async(p,i)=>{sfx('sparkle');burst(p.p.x,p.p.y,p.p.z+.3,26,['#d8502e','#e88a34','#ffd060'])});
await read('ごしょでは、ためしの まいが\nひらかれる ことに\nなりました。§御所では、ためしの舞が\nひらかれることに\nなりました。');
}},
{n:'まいの けいこ§舞のけいこ',async f(){
await enter('niwa8',[['hachi',-0.9,3.0,.4,0,.84],['boss',0.9,3.0,-.4,0,.84]]);
await say('boss','ちがう ちがう！\nみぎあしが さきや！§ちがうちがう！\n右足が先や！',{f:'angry',k:'big'});
await say('hachi','こう、そでを ゆっくり\nひるがえすのです。§こう、袖をゆっくり\nひるがえすのです。',{f:'happy'});
guide('ゆびを みぎへ うごかして、\nそでを ひるがえそう。§指を右へ動かして、\n袖をひるがえそう。');await hiku(()=>V(0,1.0,3.9),'right',v=>{for(const n of['hachi','boss']){c[n].bodyG&&0;c[n].tiltG.rotation.z=-.22*S(v*PI)}},{len:.5,sp:.4,sfx:"koto",n:6});
['hachi','boss'].forEach(n=>c[n].tiltG.rotation.z=0);hop('hachi',.2);hop('boss',.2);burst(0,1.2,3.6,30,HC);
await say('boss','ほう、そろって きたな！§ほう、そろってきたな！',{f:'happy'});
await tap8(V(0,1.0,3.9),3,'あしの ひょうしを\nそろえよう！\n（あと {n}かい）§足のひょうしを\nそろえよう！\n（あと{n}回）',[],async i=>{sfx('taiko');c.hachi.hopUp(.16);c.boss.hopUp(.16);burst(0,.3,3.9,14,['#8ac8f0','#fff'])});
await say('boss','これなら いけるで！§これならいけるで！',{f:'happy'});
}},
{n:'せいがいは§青海波',async f(){
await enter('aki8',[['hachi',-0.85,3.1,.4,0,.84],['boss',0.85,3.1,-.4,0,.84]]);
B.light({...B.LT.yuu,bg:'#3a2028'},0);
fl8(26,['#d8502e','#e88a34','#ffd060'],.5);const w9=new T.Group(),W9=[];for(let r=0;r<2;r++)for(let i=0;i<7;i++){const m=new T.Group();for(const[a,b]of[[.34,'#3a8ab8'],[.25,'#eaf6fc'],[.17,'#3a8ab8'],[.08,'#eaf6fc']])me(new T.CircleGeometry(a,24,0,PI),new T.MeshBasicMaterial({color:b,side:2}),m,0,0,(.34-a)*.1);m.position.set((i-3)*.66+(r%2)*.33,.03+r*.22,4.35-r*.12);m.x0=m.position.y;W9.push(m);w9.add(m);m.scale.setScalar(.01)}HM.keep(w9);add(w9,0,0,0);
await read('いよいよ ほんばん。ゆうひの\nなかで、ふたりが まいます。\nきょくは「せいがいは」。§いよいよ本番。夕日の\n中で、二人が舞います。\n曲は「青海波」。');
guide('ゆびを ひだりへ うごかして、\nなみを ひろげよう。§指を左へ動かして、\n波をひろげよう。');await hiku(()=>V(0,.7,4.4),'left',v=>{W9.forEach((m,i)=>m.scale.setScalar(Math.max(.01,clamp(v*2.2-(6-i%7)*.16))))},{len:.5,sp:.4,sfx:"splash",n:5});
sfx('chime');burst(0,1.2,3.9,44,HC);
const B9=dt=>0;let t9=0;B.fx.push(dt=>{t9+=dt;W9.forEach((m,i)=>m.position.y=m.x0+.03*S(t9*2+i*.6));for(const n of['hachi','boss'])c[n].tiltG.rotation.z=.10*S(t9*1.3)});
await tap8(V(0,1.1,3.9),3,'ふたりを さわって、\nまいを ひからせよう！\n（あと {n}かい）§二人をさわって、\n舞を光らせよう！\n（あと{n}回）',[],async i=>{sfx('chime');burst((i-1)*.8,1.5,3.6,34,['#ffe070','#ff9050','#fff'])});
await read('ゆうひに てらされた げんじは、\nまるで ひかりの なかから\nうまれた ようでした。§夕日にてらされた源氏は、\nまるで光の中から\n生まれたようでした。');
}},
{n:'みんなの なみだ§みんなのなみだ',async f(){
await enter('shin8',[['kuro',-1.5,3.0,.4,0,.84],['usumike',1.6,2.9,-.4,0,.84],['lilac',0.05,2.9,0,0,.82]]);
await say('kuro','なんと うつくしい……。\nなみだが とまらぬ。§なんと美しい……。\nなみだが止まらぬ。',{f:'sad'});
await say('usumike','ふん。かみさまに\nさらわれそうな かお！\nきみが わるいわ。§ふん。神さまに\nさらわれそうな顔！\n気味が悪いわ。',{f:'angry'});
await say('lilac','…………。',{f:'sad'});
await read('ふじつぼは、みすの なかで\nじっと みつめて\nいました。§藤壺は、御簾の中で\nじっと見つめて\nいました。');
guide('ふじつぼを ながく おさえて、\nこころの こえを きこう。§藤壺を長くおさえて、\n心の声を聞こう。');await osu(()=>V(.05,1.0,3.5),1.6,v=>{c.lilac.tiltG.rotation.x=.12*v},0);
await say('lilac','（なんて うつくしい……。\nでも、そう おもう ことも\nゆるされない）§（なんて美しい……。\nでも、そう思うことも\nゆるされない）',{f:'sad'});
await read('つぎのひ、げんじから てがみが\nとどきました。「こころみだれて\nまった わたしに きづきましたか」§次の日、源氏から手紙が\nとどきました。「心みだれて\n舞ったわたしに気づきましたか」');
}},
{n:'ふじつぼの へんじ§藤壺の返事',async f(){
await enter('shinyo8',[['lilac',-1.2,3.0,.4,0,.84],['hachi',1.4,3.0,-.4,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.1);
await read('ふじつぼは、めずらしく\nへんじを かきました。§藤壺は、めずらしく\n返事を書きました。');
const f9=await fude8(['遠い国の','舞のことは','知りませんが','しみじみ','見ました']);
await say('lilac','（これだけ。これだけしか、\nかけません）§（これだけ。これだけしか、\n書けません）',{f:'normal'});
sfx('paper');await fly(f9,1.1,.3,3.9,.5,.8);
await say('hachi','へんじを くださった！\nああ、うれしい……。§返事をくださった！\nああ、うれしい……。',{f:'happy',k:'big'});
await read('げんじは その てがみを、\nたからものの ように ひろげて\nいつまでも みました。§源氏はその手紙を、\n宝物のようにひろげて\nいつまでも見ました。');
}}]});
}
