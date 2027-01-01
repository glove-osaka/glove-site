/* 第24章 */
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
NK.SHO({no:24,t:'くもがくれ§雲隠れ',nm:{hyou:'おさない 匂宮（におうのみや）§おさない匂宮'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nげんじが もやした ものは？§第1問。\n源氏がもやしたものは？',['むらさきのうえの てがみ§紫の上の手紙','えにっき§絵日記','まり'],0,'せいかい！ かなしくて てもとに\nおいて おけなかったんだ。§正解！悲しくて手もとに\n置いておけなかったんだ。'],['だい2もん。\n「くもがくれ」の じょうには、なにが\nかかれて いる？§第2問。\n「雲隠」の帖には、なにが\n書かれている？',['すもうの はなし§すもうの話','なにも ない§なにもない','うじの はなし§宇治の話'],1,'せいかい！ だいめいだけが つたわって、\nなかみは ないんだ。§正解！題名だけが伝わって、\n中身はないんだ。'],['だい3もん。\n「くもがくれ」が あらわすのは？§第3問。\n「雲隠」が表すのは？',['あめの ひ§雨の日','かくれんぼ','げんじの し§源氏の死'],2,'せいかい！ はっきり かかないで、\nよむ ひとの こころに まかせたんだ。§正解！はっきり書かないで、\n読む人の心にまかせたんだ。']],R:{d:['幻（まぼろし）・雲隠（くもがくれ）'],w:'だい41じょうと だいめいだけの じょう§第41帖と題名だけの帖',i:'むらさきのうえを うしなった げんじは、いちねんを かけて おもいでと わかれて いく。としの くれ、さいごに ひとびとの まえに でた げんじは、むかしより さらに かがやいて いた。その あとの ことは、かかれて いない。§紫の上を失った源氏は、一年をかけて思い出と別れていく。年の暮れ、さいごに人びとの前に出た源氏は、むかしよりさらにかがやいていた。そのあとのことは、書かれていない。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「くもがくれ」は だいめいだけで ほんぶんが ない。むらさきしきぶが わざと そうした という せつや、あとの じだいに つけられた だいめいだと いう せつが ある。§「雲隠」は題名だけで本文がない。紫式部がわざとそうしたという説や、あとの時代につけられた題名だという説がある。','つぎの じょうでは、もう 8ねんが たって いて「ひかるきみが おかくれに なった のち」と はじまる。§次の帖では、もう8年がたっていて「光る君がおかくれになった後」と始まる。','むらさきのうえの さくらを まもろうと した におうのみやは、「きの まわりに ぬのを たてれば かぜが こない」と かんがえた。§紫の上の桜を守ろうとした匂宮は、「木のまわりに布をたてれば風が来ない」と考えた。','げんじの いっしょうは、およそ 50ねんあまり だったと いわれる。§源氏の一生は、およそ50年あまりだったといわれる。']},G:{n:'おもいでの てがみを そらへ§思い出の手紙を空へ'},P:[
{n:'はるが きても§春が来ても',async f(){
await enter('niwa8',[['hachi',1.3,3.0,-.4,0,.84],['hyou',-1.2,3.15,.4,0,.60]]);
fl8(14);
await read('また、はるが きました。\nむらさきのうえの あいした はなが、\nさいて います。§また、春が来ました。\n紫の上の愛した花が、\nさいています。');
await say('hyou','ぼくの さくらだよ！\nおばあさまと\nやくそくしたんだ！§ぼくの桜だよ！\nおばあさまと\nやくそくしたんだ！',{f:'happy',k:'big'});
await say('hyou','そうだ！ きの まわりに\nぬのを たてたら、はなが\nちらないよ！§そうだ！木のまわりに\n布をたてたら、花が\nちらないよ！',{f:'wide'});
await say('hachi','それは、いい かんがえだね。§それは、いい考えだね。',{f:'happy'});
guide('ゆびを みぎへ うごかして、ぬのを\nひろげて あげよう。§指を右へ動かして、布を\nひろげてあげよう。');await hiku(()=>V(-.3,.9,3.9),'right',v=>{if(!B.ref.n9){B.ref.n9=me(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({color:'#f8e8f0',side:2,roughness:1}),new T.Group()).parent;HM.keep(B.ref.n9);add(B.ref.n9,-1,.55,4.0)}B.ref.n9.scale.set(.05+1.6*v,.9,1);B.ref.n9.position.x=-1+.8*v},{len:.45,sp:.42,sfx:"paper",n:5});
await say('hachi','（このこの やさしさが、\nあのひとに にて いる……）§（この子のやさしさが、\nあの人に似ている……）',{f:'sad'});
}},
{n:'いちねんの しずけさ§一年のしずけさ',async f(){
await enter('natsuyo8',[['hachi',0,3.0,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.2,h:3.4,pitch:.16,yaw:0},.1);add(B.hotaru(18),0,0,3.3);
await read('なつ。ホタルが とびます。\nあき。かりが わたります。\nふゆ。ゆきが つもります。§夏。ホタルがとびます。\n秋。雁がわたります。\n冬。雪がつもります。');
await fuda8(['なつ§夏','あき§秋','ふゆ§冬'],'きせつを さわって、いちねんを\nすごそう。\n（あと {n}まい）§季節をさわって、一年を\nすごそう。\n（あと{n}枚）',[async()=>{await say('hachi','ホタルの ひかりを みても、\nあなたを おもいだす。§ホタルの光を見ても、\nあなたを思い出す。',{f:'sad'});},async()=>{await say('hachi','かりよ、そらを ゆくなら、\nあのひとの たましいを\nさがして おくれ。§雁よ、空をゆくなら、\nあの人のたましいを\nさがしておくれ。',{f:'sad'});},async()=>{await say('hachi','あの ゆきの あさも、\nあなたは わらって\nくれたね。§あの雪の朝も、\nあなたはわらって\nくれたね。',{f:'sad'});}]);
await read('どの きせつにも、むらさきのうえとの\nおもいでが ありました。§どの季節にも、紫の上との\n思い出がありました。');
}},
{n:'てがみを もやす§手紙をもやす',async f(){
await enter('fuyuyo8',[['hachi',-1.3,3.0,.4,0,.84],['chatora',1.3,3.0,-.4,0,.84]]);
const h9=new T.Group();me(new T.CylinderGeometry(.42,.34,.22,28),'#6a5a50',h9,0,.11,0);const g9=NK.glow('#ff9040',1.5,.5);g9.position.set(0,.5,.1);h9.add(g9);add(HM.keep(h9),0,.02,3.85);B.fx.push((d,q)=>g9.material.opacity=.45+.15*S(q*7));
await read('げんじは、みの まわりの\nものを せいりしはじめました。§源氏は、身のまわりの\nものを整理しはじめました。');
await say('chatora','げんじさま……。これは、\nむらさきのうえさまの おてがみでは\nありませんか。§源氏さま……。これは、\n紫の上さまのお手紙では\nありませんか。',{f:'sad'});
await say('hachi','もう、いいんだ。かなしい\nあとを、のこしたく ない。§もう、いいんだ。悲しい\nあとを、のこしたくない。',{f:'sad'});
await tap8(V(0,.5,4.0),3,'てがみを さわって、けむりに\nして そらへ おくろう。\n（あと {n}かい）§手紙をさわって、けむりに\nして空へおくろう。\n（あと{n}回）',[],async i=>{sfx('steam');burst(0,.7,4.1,16,['#ffb060','#ffe0a0']);const s=NK.glow('#e8e4f0',.9,.6);add(s,0,.7,3.8);tween(2.4,v=>{s.position.set(.3*S(v*4+i),.7+2.6*v,mix(3.8,2,v));s.scale.setScalar(.9+.8*v);s.material.opacity=.6*(1-v)},'lin');await wait(.6)});
await say('hachi','けむりよ。あのひとの いる\nそらまで、のぼって おくれ。§けむりよ。あの人のいる\n空まで、のぼっておくれ。',{f:'normal'});
}},
{n:'さいごの ひかり§さいごの光',async f(){
await enter('shinyo8',[['hachi',0,2.95,0,0,.84],['gin',-1.65,3.0,.4,0,.84],['hyou',1.5,3.15,-.4,0,.60]]);
B.light({...B.LT.heya,bg:'#2a2030'},0);
await read('としの くれ。いちねんぶりに、\nげんじが みんなの まえに\nでました。§年の暮れ。一年ぶりに、\n源氏がみんなの前に\n出ました。');
guide('げんじを ながく おさえて、さいごの\nひかりを ともそう。§源氏を長くおさえて、さいごの\n光をともそう。');await osu(()=>V(0,1.1,3.5),2,v=>{if(!B.ref.g9){B.ref.g9=NK.glow('#ffe8a0',3.4,0);add(B.ref.g9,0,1.2,2.3)}B.ref.g9.material.opacity=.85*v;B.ref.g9.scale.setScalar(3.4+v)},0);
sfx('chime');burst(0,1.8,3.2,60,['#ffe8a0','#fff','#ffd060']);c.hachi.face('happy');
await say('gin','……ちちうえ。むかしの\n「ひかるきみ」より、もっと\nかがやいて いらっしゃる。§……父上。むかしの\n「光る君」より、もっと\nかがやいていらっしゃる。',{f:'wide',k:'big'});
await say('hyou','おしょうがつは、おにを\nおいはらうんだ！\nぽんぽーん！§お正月は、おにを\nおいはらうんだ！\nぽんぽーん！',{f:'happy',k:'big'});
await say('hachi','はは……。その げんきな すがたも、\nみおさめだね。§はは……。その元気な姿も、\n見おさめだね。',{f:'happy'});
await read('ものおもいを して いる うちに、\nことしも、わたしの じんせいも、\nおわって いくのだろうか。§物思いをしているうちに、\n今年も、わたしの人生も、\n終わっていくのだろうか。');
}},
{n:'くもがくれ§雲隠',async f(){
await enter('yume8',[['mike',1.5,3.0,-.4,0,.84]]);
await say('mike','つぎの じょうの なまえは……。§つぎの帖の名前は……。',{f:'normal'});
const f9=await fude8(['雲隠']);
await say('mike','「くもがくれ」。\nくもがくれ、と\nよみます。§「雲隠」。\nくもがくれ、と\n読みます。',{f:'normal'});
const p9=B.kami(2.0,1.3,(g,a,b)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,a,b)});await kesu(f9);await mado(p9,-.2,.06,4.0);
await tap8(V(-.2,.7,4.1),3,'ページを めくって、なかを\nよんで みよう。\n（あと {n}かい）§ページをめくって、中を\n読んでみよう。\n（あと{n}回）',[],async i=>{sfx('paper');await tween(.35,v=>p9.scale.x=Math.max(.02,Math.abs(Co(v*PI))))});
await read('…………なにも、\nかいて ありません。§…………なにも、\n書いてありません。');
await say('mike','ひかるきみが どう なったか。\nそれは、もじには\nしませんでした。§光る君がどうなったか。\nそれは、文字には\nしませんでした。',{f:'sad'});
await say('mike','よんで くださった あなたの\nこころの なかに、かいて\nほしかったのです。§読んでくださったあなたの\n心の中に、書いて\nほしかったのです。',{f:'happy'});
await read('ひかるげんじの ものがたりは、ここで\nしずかに おわります。\n——だいさんまく おわり。§光源氏の物語は、ここで\nしずかに終わります。\n——第三幕おわり。');
}}]});
}
