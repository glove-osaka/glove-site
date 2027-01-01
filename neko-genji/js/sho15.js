/* 第15章 */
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
NK.SHO({no:15,t:'ははと この わかれ§母と子の別れ',nm:{ushi:'冷泉帝（れいぜいてい）§冷泉帝',cream:'明石の姫君（あかしの ひめぎみ）§明石の姫君',sabi:'お坊さん（おぼうさん）§お坊さん'},kigae:k=>{HM.kigae('ushi','mi',HM.N8('#e8c050',{b:'#d8ae40',pat:'nami',eri:'#c8303a',obi:'#8a1f1a',hk:'#c8303a'},'kan8'));HM.kigae('lilac','ama',HM.J8('#9a98a8',HM.KA.shiro,{b:'#8c8a9a'}))},music:MU8,Q:[['だい1もん。\nひめぎみを そだてる ことに\nなったのは？§第1問。\n姫君を育てることに\nなったのは？',['むらさきのうえ§紫の上','すえつむはな§末摘花','ふじつぼ§藤壺'],0,'せいかい！ みぶんの たかい むらさきのうえが\nそだてれば、きさきに なれるんだ。§正解！身分の高い紫の上が\n育てれば、きさきになれるんだ。'],['だい2もん。\nあかしのきみが ひめを\nてばなした わけは？§第2問。\n明石の君が姫を\n手ばなしたわけは？',['きらいだから','ひめの しょうらいの ため§姫の将来のため','とおくへ いくから§遠くへ行くから'],1,'せいかい！ つらくても、こどもの\nしあわせを かんがえたんだ。§正解！つらくても、子どもの\nしあわせを考えたんだ。'],['だい3もん。\nひみつを しった れいぜいていは\nどう した？§第3問。\n秘密を知った冷泉帝は\nどうした？',['げんじを おいだした§源氏を追いだした','わすれた','くらいを ゆずろうと した§位をゆずろうとした'],2,'せいかい！ じつの ちちが けらいなのは\nおかしい、と おもったんだ。§正解！実の父が家来なのは\nおかしい、と思ったんだ。']],R:{d:['松風（まつかぜ）・薄雲（うすぐも）・朝顔（あさがお）'],w:'だい18〜20じょう§第18〜20帖',i:'あかしのきみは みやこの ちかくの おおいに うつるが、3さいの ひめぎみを むらさきのうえに あずける けっしんを する。おなじ ねん、ふじつぼが なくなり、れいぜいていは じぶんの ほんとうの ちちを しって しまう。§明石の君は都の近くの大堰にうつるが、3才の姫君を紫の上にあずける決心をする。同じ年、藤壺が亡くなり、冷泉帝は自分の本当の父を知ってしまう。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['こどもが きさきに なるには、ははの みぶんが とても たいせつだった。§子どもがきさきになるには、母の身分がとても大切だった。','ゆきの ひの ははと この わかれは、『げんじものがたり』の なかでも とくに なける ばめんと いわれる。§雪の日の母と子の別れは、『源氏物語』の中でもとくに泣ける場面といわれる。','むらさきのうえは こどもが だいすき。ひめぎみを こころから かわいがって そだてた。§紫の上は子どもが大好き。姫君を心からかわいがって育てた。','だい20じょうの あさがおのひめぎみは、げんじの きゅうこんを さいごまで ことわった ひと。ともだちの ままで いた。§第20帖の朝顔の姫君は、源氏の求婚を最後までことわった人。友だちのままでいた。','ゆきの よる、げんじは おんなのこたちに ゆきだまを つくらせて あそばせた。§雪の夜、源氏は女の子たちに雪玉を作らせて遊ばせた。']},G:{n:'ゆきだまを ころがそう§雪だまをころがそう'},P:[
{n:'やまべの いえ§山べの家',async f(){
await enter('aki8',[['koge',1.35,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84],['cream',0.1,3.25,0,0,.50]]);
await read('あかしのきみと ひめは、みやこの\nちかくの やまべの いえに\nうつって きました。§明石の君と姫は、都の\n近くの山べの家に\nうつってきました。');
await say('cream','おとうさま？',{f:'happy'});
await say('hachi','そう、おとうさまですよ！\nああ、なんて かわいい！§そう、お父さまですよ！\nああ、なんてかわいい！',{f:'happy',k:'big'});
await tap8(V(.1,.5,3.5),3,'ひめを さわって、いっしょに\nあそぼう！\n（あと {n}かい）§姫をさわって、いっしょに\n遊ぼう！\n（あと{n}回）',[],async i=>{sfx(['pop','boing','sparkle'][i]);c.cream.face('happy');c.cream.hopUp(.16);burst(.1,.9,3.6,16,HC)});
await say('hachi','（このこには、きさきに\nなれる ちからが ある。でも、\nこのままでは……）§（この子には、きさきに\nなれる力がある。でも、\nこのままでは……）',{f:'sad'});
}},
{n:'つらい そうだん§つらい相談',async f(){
await enter('shinyo8',[['koge',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await say('hachi','ひめを、むらさきのうえの こと して\nそだてては……\nくれませんか。§姫を、紫の上の子として\n育てては……\nくれませんか。',{f:'sad'});
await say('koge','…………！',{f:'shock',k:'big'});
await fuda8(['いやだ','さみしい','ひめの ために§姫のために'],'ふだを さわって、ははの こころを\nきこう。\n（あと {n}まい）§札をさわって、母の心を\n聞こう。\n（あと{n}枚）',[async()=>{await say('koge','（いや……。このこを\nはなすなんて、できない）§（いや……。この子を\nはなすなんて、できない）',{f:'sad',q:1});},async()=>{await say('koge','（ひめが いなければ、あなたも\nこなく なるかも しれない）§（姫がいなければ、あなたも\n来なくなるかもしれない）',{f:'sad',q:1});},async()=>{await say('koge','（でも……わたしの みぶんでは、\nひめを しあわせに できない）§（でも……わたしの身分では、\n姫をしあわせにできない）',{f:'normal',q:1});}]);
await say('koge','……ひめの しあわせが、\nいちばん です。§……姫のしあわせが、\nいちばんです。',{f:'sad'});
}},
{n:'ゆきの わかれ§雪の別れ',async f(){
await enter('yuki8',[['koge',1.3,3.0,-.4,0,.84],['cream',0.35,3.3,-.2,0,.50],['hachi',-1.6,3.0,.4,0,.84]]);
fl8(30,['#fff','#eaf4ff'],.35);const g9=B.gissha(.62);add(g9,-.75,.02,4.15);
await read('ゆきの ふる あさ。おわかれの\nひが きました。§雪のふる朝。お別れの\n日が来ました。');
await say('cream','おかあさまも、のろう？\nねえ、はやく！',{f:'happy'});
await say('koge','……おかあさまは、あとから\nいきますよ。§……お母さまは、あとから\n行きますよ。',{f:'sad'});
guide('ふたりを ながく おさえて、ぎゅっと\nだきしめさせて あげよう。§二人を長くおさえて、ぎゅっと\nだきしめさせてあげよう。');await osu(()=>V(.8,.7,3.9),2,v=>{c.koge.root.position.x=1.3-.15*v;c.koge.face('sad');c.koge.tiltG.rotation.x=.14*v},0);
await say('koge','（ちいさな て……。つぎに あう\nとき、どれほど おおきく\nなって いるでしょう）§（小さな手……。次に会う\n時、どれほど大きく\nなっているでしょう）',{f:'sad'});
await kieru('cream');sfx('koto');
guide('ゆびを ひだりへ うごかして、\nぎっしゃを みおくろう。§指を左へ動かして、\n牛車を見おくろう。');await hiku(()=>V(-.75,.6,4.3),'left',v=>{const x=mix(-.75,-3.2,v);g9.susumu(x-g9.position.x);g9.position.x=x},{len:.5,sp:.3,sfx:"koto",n:6});
await read('ゆきの うえに、くるまの あとだけが\nのこりました。§雪の上に、車のあとだけが\nのこりました。');
}},
{n:'もう ひとりの はは§もう一人の母',async f(){
await enter('haruyo8',[['shiro',1.2,3.0,-.4,0,.84],['cream',-0.1,3.2,0,0,.50]]);
await say('cream','おかあさまは……？\nまだ こないの？§おかあさまは……？\nまだ来ないの？',{f:'sad'});
await say('shiro','まあ……。だっこして\nあげましょうね。',{f:'sad'});
await mono8([B.temari(1.1),B.hina8(1),B.koneko(1)],'おもちゃを さわって、ひめを\nわらわせよう。\n（あと {n}つ）§おもちゃをさわって、姫を\nわらわせよう。\n（あと{n}つ）',[async()=>{await say('cream','まり……。\nぽーん。',{f:'normal'});},async()=>{await say('cream','ひなまつり だ！§ひなまつりだ！',{f:'happy'});},async()=>{await say('cream','ねこちゃん！\nかわいい〜！',{f:'happy',k:'big'});}]);
await say('shiro','このこの おかあさまは、\nどんなに つらいか。\nたいせつに そだてます。§この子のお母さまは、\nどんなにつらいか。\n大切に育てます。',{f:'happy'});
await read('むらさきのうえは、あった ことの\nない あかしのきみを、もう\nうらむ きには なれませんでした。§紫の上は、会ったことの\nない明石の君を、もう\nうらむ気にはなれませんでした。');
}},
{n:'ふじつぼとの わかれ§藤壺との別れ',async f(){
await enter('haruyo8',[['lilac',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await read('はる。ふじつぼが おもい びょうきに\nなりました。§春。藤壺が重い病気に\nなりました。');
await say('lilac','あのこを まもって くださって、\nありがとう。……それだけ、\nいいたくて。§あの子を守ってくださって、\nありがとう。……それだけ、\n言いたくて。',{f:'happy'});
await say('hachi','ふじつぼさま……！§藤壺さま……！',{f:'sad'});
const L9=[-.9,0,.9].map((x,i)=>deru(B.touro(.9),x,.02,4.2,.9,i*.1));await kieru('lilac');
await read('あかりが きえるように、\nふじつぼは さりました。§灯りが消えるように、\n藤壺は去りました。');
await ten8([...L9],'あかりを さわって、そらへ\nおくろう。\n（あと {n}つ）§灯りをさわって、空へ\nおくろう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*3);const o=p.p,x=o.position.x;tween(3,v=>{o.position.set(x+.2*S(v*5),.02+3.4*v,mix(4.2,1.6,v));o.scale.setScalar(.9-.35*v)},'lin');await wait(.5)});
await say('hachi','（さくらよ、ことしだけは\nすみいろに さいて おくれ）§（桜よ、今年だけは\nすみ色にさいておくれ）',{f:'sad'});
}},
{n:'しって しまった ひみつ§知ってしまった秘密',async f(){
await enter('shinyo8',[['ushi',0,2.95,0,0,.84],['sabi',1.6,3.0,-.4,0,.84],['hachi',-1.6,3.0,.4,0,.84]]);
await say('sabi','みかど。……おつたえせねば\nならぬ ことが。あなたの\nほんとうの おちちうえは……。§帝。……お伝えせねば\nならぬことが。あなたの\n本当のお父上は……。',{f:'sad',q:1});
await say('ushi','……げんじの だいじんが、\nわたしの ちち……！？§……源氏の大臣が、\nわたしの父……！？',{f:'shock',k:'big'});
await say('ushi','ちちうえを けらいに して いたなんて。\nみかどの くらいを、\nおゆずり したい。§父上を家来にしていたなんて。\n帝の位を、\nおゆずりしたい。',{f:'sad'});
await say('hachi','（ごぞんじなのか……！）§（ご存じなのか……！）',{f:'shock',k:'big'});
await tap8(V(0,1.1,3.6),2,'みかどの こころを、そっと\nなでて あげよう。\n（あと {n}かい）§帝の心を、そっと\nなでてあげよう。\n（あと{n}回）',[],async i=>{sfx('sparkle');burst(0,1.6,3.4,20,HC)});
await say('hachi','いけません。どうか、\nこのままで。わたしは\nけらいと して、おまもりします。§いけません。どうか、\nこのままで。わたしは\n家来として、お守りします。',{f:'normal'});
await read('ちちとも ことも よべない。\nそれでも ふたりの こころは、\nつながったのです。§父とも子ともよべない。\nそれでも二人の心は、\nつながったのです。');
}}]});
}
