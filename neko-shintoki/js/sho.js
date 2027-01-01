/* 神統記 第1幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',shinden10:'tategoto',herikon:'tategoto',herikonyo:'yoru7',kaosu:'yami9',daichi9:'daichi',taruta:'yami9',yakatayo:'yoru7',yakatahi:'daichi',yoruno:'yami9',hara9:'daichi',hosora9:'yoru7',umi10:'daichi',horaana:'kyojin'};let c;HM.onset(()=>{c=H.c});
const pos=o=>()=>o.position.clone(),deru=(o,x,y,z,s=1,d=0)=>{add(o,x,y,z);o.scale.setScalar(.01);wait(d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));o.s0=s;return o},kesu=o=>tween(.2,v=>o.scale.setScalar(Math.max(.01,(o.s0||1)*(1-v)))).then(()=>{o.visible=false}),mina=(L,f='happy',h=.25)=>L.forEach((n,i)=>wait(i*.07).then(()=>{c[n].face(f);h&&hop(n,h)})),ojigi=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*k)),naoru=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*(1-k)));
const ks=(L,msg,f,r=64,dy=.35)=>hitotsu(L.map((o,i)=>({o,i,pos:()=>o.position.clone().add(V(0,dy,0))})),msg,f,{r}),nara=(L,g=1.05,z=4.2,s=1,x0=0)=>L.map((o,i)=>deru(o,x0+(i-(L.length-1)/2)*g,.03,z,s,i*.1)),mado=async(o,x,y,z,s=1)=>{add(o,x,y,z);o.scale.setScalar(.01);sfx('paper');await tween(.4,v=>o.scale.setScalar(s*v+.01),'back');o.s0=s;return o};
const ji=(L,w,h,o={})=>B.kami(w,h,(g,a,b)=>{g.fillStyle=o.col||'#3a1a14';g.textAlign='center';g.textBaseline='middle';const n=L.length;L.forEach((s,i)=>{let f=a*(o.f||60)/190;f=Math.min(f,b*.80/n);g.font=`500 ${f}px ${NK.font()}`;const y=b*(n>1?(i+.5)/n*.86+.07:.53);g.lineWidth=f*.05;g.strokeStyle=g.fillStyle;g.lineJoin='round';g.fillText(s,a/2,y,a*.90);g.measureText(s).width<a*.9&&g.strokeText(s,a/2,y)})},{px:384}),chizu=()=>shot({x:0,y:.55,z:2.75,w:6.0,h:4.4,pitch:.72,yaw:0},1),nadasu=async R=>{R.na.forEach((p,i)=>wait(i*.12).then(()=>{sfx('pop');tween(.3,v=>p.dasu(v),'back')}));await wait(.6)};
const X0=(L,i,g)=>(i-(L.length-1)/2)*g;
const fuda8=async(T8,msg,F,o={})=>{const n=T8.length,w=o.w||(n>3?.98:1.10),L=nara(T8.map(s=>{const a=(NK.lang==='ja'?t(q(s)):NK.oru(t(q(s)),8)).split('\n');return ji(a,w,o.h||(a.length>1?.78:.62),{f:Math.min(84,166/Math.max(...a.map(NK.hw))),col:o.col||'#4a2a6a'})}),o.g||w+.05,o.z||4.25,1,o.x||0);await ks(L,msg,async(p,i)=>{sfx('ting',i*3);burst(p.o.position.x,.75,p.o.position.z+.1,12,HC);tween(.3,v=>p.o.scale.setScalar(1+.12*S(v*PI)));F[p.i]&&await F[p.i]()},n>3?48:56,.3);o.nokosu||await Promise.all(L.map(kesu))};
const mono8=async(O,msg,F,o={})=>{const n=O.length,L=nara(O,o.g||(n>3?.96:1.14),o.z||4.2,o.s||1,o.x||0);await ks(L,msg,async(p,i)=>{sfx(o.sfx||'ting',i*3);burst(p.o.position.x,.7,p.o.position.z+.1,12,HC);if(o.to){tween(.5,v=>p.o.scale.setScalar((o.s||1)*(1-.45*v)));await fly(p.o,o.to[0]+(o.to[3]||0)*(p.i-(n-1)/2),o.to[1],o.to[2],.6,.55)}else tween(.35,v=>p.o.position.y=.03+.18*S(v*PI));F[p.i]&&await F[p.i]()},n>3?50:58,o.dy||.3);o.nokosu||await Promise.all(L.map(kesu));return L};
const tap8=async(P,n,msg,F,f)=>{const g=typeof P==='function'?P:()=>P;guide(msg,{n});for(let i=0;i<n;i++){await U.pick([{pos:g,r:105}],{d:.15});await f(i);if(F[i])await F[i]();if(i<n-1)guide(msg,{n:n-1-i})}};
const ten8=(P,msg,f)=>hitotsu(P.map((p,i)=>({i,p,pos:typeof p==='function'?p:()=>p.isVector3?p:p.position.clone().add(V(0,.25,0))})),msg,f,{r:54,d:.2});
const fl8=(n=26,C=['#f8b8cc','#fff','#fcd0dc'],sp=.5)=>{const A=[...Array(n)].map((_,i)=>{const o=new T.Group();me(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:C[i%C.length]}),o).scale.set(1,.3,.8);add(o,rnd(-2.6,2.6),rnd(.2,3.9),rnd()<.5?rnd(1.5,2.3):rnd(3.9,4.35));o.y=o.position.y;o.x=o.position.x;o.p=rnd(7);return o});B.fx.push((dt,tt)=>A.forEach(o=>{o.y-=dt*sp;if(o.y<.05){o.y=3.9;o.visible=false}else o.visible=true;o.position.set(o.x+.22*S(tt*1.2+o.p),o.y,o.position.z);o.rotation.z=S(tt*2+o.p)}));return A};
const ame8=(n=44,c='#dcecf8')=>{const A=[...Array(n)].map(()=>{const o=me(new T.CylinderGeometry(.008,.008,.30,5),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6}),new T.Group()).parent;add(o,rnd(-3,3),rnd(.2,4.4),rnd()<.5?rnd(1.2,2.3):rnd(3.9,4.4));o.y=o.position.y;o.v=rnd(4,6);return o});B.fx.push(dt=>A.forEach(o=>{o.y-=dt*o.v;if(o.y<.1){o.y=4.4;o.visible=false}else o.visible=true;o.position.y=o.y}));return A};
const maki8=async(s,w=1.9,msg='ゆびを みぎへ うごかして、\nまきものを ひらこう！§指を右へ動かして、\n巻物を開こう！')=>{const g=B.maki(1.0,(p,a,b)=>{p.fillStyle='#2a1a14';p.textAlign='center';p.textBaseline='middle';p.font='500 150px "NK Kiwi"';(L=>L.forEach((l,i)=>{if(L.length>1)p.font='500 104px "NK Kiwi"';p.fillText(l,a/2,b*((i+.5)/L.length*.84+.08)+4,a*.9)}))((NK.lang==='ja'?t(q(s)):NK.oru(t(q(s)),14)).split('\n'))},w,.62);g.hiraku(.03);await mado(g,0,.06,4.15);guide(msg);await hiku(()=>V(0,.5,4.2),'right',v=>g.hiraku(.03+.97*v),{len:.45,sp:.6,sfx:'paper',n:4});sfx('chime');burst(0,.9,4.3,30,HC);return g};
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),fs=Math.min(40,230/NK.hw(s)*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
const ue=(L,v)=>L.forEach(n=>c[n].pose({alx:v?-2.75:0,arx:v?-2.75:0,alz:v?.25:0,arz:v?-.25:0})),hiro=()=>shot({x:0,y:1.9,z:2.4,w:5.7,h:4.9,pitch:.17,yaw:0},.9);
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話です。せりふは作りました。',SHI='ヘシオドスの し「しんとうき」§ヘシオドスの詩『神統記』';
/* 名前の ならんだ 絵の板（ねこの 顔）。A=[名前,[色],x,y,文] */
const harau0=(p,d,n,f)=>harau(p,d,n,i=>f(i-1));

/* ───────── 第1章 ───────── */
NK.SHO({no:1,t:'ひつじかいと うたの めがみ§羊飼いと歌の女神',kigae:k=>{},music:MU,Q:[
['だい1もん。\nヘシオドスの しごとは？§第1問。\nヘシオドスの仕事は？',['おうさま§王様','ひつじかい§羊飼い','ふなのり§船乗り'],1,'せいかい！ やまで ひつじの\nせわを して いたんだよ。§正解！山で羊の\n世話をしていたんだよ。'],
['だい2もん。\nうたの めがみ ムーサは、\nなんにん？§第2問。\n歌の女神ムーサは、\n何人？',['9にん§9人','3にん§3人','100にん§100人'],0,'せいかい！ 9にんの しまい。\n「ミュージック」の ことばの もとだよ。§正解！9人の姉妹。\n「ミュージック」の言葉の元だよ。'],
['だい3もん。\nめがみが くれた ものは？§第3問。\n女神がくれた物は？',['きんの かんむり§金の冠','おおきな ふね§大きな船','げっけいじゅの つえ§月桂樹の杖'],2,'せいかい！ つえと いっしょに、\nうたう こえも もらったんだ。§正解！杖と一緒に、\n歌う声ももらったんだ。']],
R:{d:[['神統記','しんとうき'],'の はじまり'],w:SHI,i:'ひつじかいの ヘシオドスは、やまで 9にんの うたの めがみ ムーサに であった。つえと うたごえを もらい、かみがみの はじまりを うたう ことに なった。§羊飼いのヘシオドスは、山で9人の歌の女神ムーサに出会った。杖と歌声をもらい、神々の始まりを歌うことになった。',s:KOTO,L:['「しんとうき」は、2700ねんほど まえの ギリシャの し。1000ぎょうほど ある。§『神統記』は、2700年ほど前のギリシャの詩。1000行ほどある。','「しんとう」は、かみさまの かぞくの つながりの こと。§「神統」は、神様の家族のつながりのこと。','ヘシオドスは しの なかで、じぶんの なまえを なのって いる。§ヘシオドスは詩の中で、自分の名前を名乗っている。','ヘリコンさんは、ギリシャに ほんとうに ある やま。§ヘリコン山は、ギリシャに本当にある山。']},
G:{n:'ひつじを あつめよう§羊を集めよう'},P:[
{n:'2700ねん まえの やま§2700年前の山',async f(){
await enter('herikon',[['sabi',-1.15,3.0,.3,0,.86]]);
await read('2700ねんほど むかし。\nギリシャの ヘリコンさんに、\nひとりの ひつじかいが いました。§2700年ほど昔。\nギリシャのヘリコン山に、\n一人の羊飼いがいました。');
await say('sabi','わしは ヘシオドス。\nまいにち、ひつじの\nせわを して おる。§わしはヘシオドス。\n毎日、羊の\n世話をしておる。',{f:'happy'});
const L9=[B.hitsuji9(1.05),B.hitsuji9(1.05,{c:'#8a6a50'}),B.hitsuji9(.85)];
await mono8(L9,'ひつじを さわって、かぞえよう。\n（あと {n}ひき）§羊をさわって、数えよう。\n（あと{n}匹）',[async()=>{await read('いっぴき。めえ〜。§一匹。めえ〜。')},async()=>{await read('にひき。めえ〜。§二匹。めえ〜。')},async()=>{await read('さんびき。§三匹。');await say('sabi','ふわあ……。かぞえて いると、\nねむく なるのう。§ふわあ……。数えていると、\n眠くなるのう。',{f:'sleep'})}],{g:1.35,nokosu:1,dy:.45});
await read('やがて ひが くれて、\nやまは しろい きりに\nつつまれました。§やがて日が暮れて、\n山は白い霧に\n包まれました。');
}},
{n:'きりの なかの うた§霧の中の歌',async f(){
await enter('herikonyo',[['sabi',-1.7,3.0,.5,0,.82]]);
const K=[[-1.0,1.0,3.9],[0,1.5,3.7],[1.1,1.0,3.9],[.6,.5,4.1],[-.5,.4,4.1],[1.8,1.6,3.5]].map(([x,y,z],i)=>{const o=B.kumo9(1.9,'#c8cfe8');add(o,x,y,z);o.p9=i;return o});B.fx.push((dt,tt)=>K.forEach(o=>o.rotation.z=.06*S(tt+o.p9)));
await read('きりの むこうから、\nうつくしい うたごえが\nきこえて きます。§霧の向こうから、\n美しい歌声が\n聞こえてきます。');
guide('ゆびを みぎへ はらって、\nきりを はらそう！§指を右へ払って、\n霧を晴らそう！');
await harau0(()=>V(.2,1.0,4.2),'right',3,async i=>{sfx('whoosh');const o=[K[i*2],K[i*2+1]];await tween(.6,v=>o.forEach(k=>{k.position.x+=.10;k.scale.setScalar(1.9*(1-v)+.01)}),'lin');o.forEach(k=>k.visible=false)});
await arawareru('lilac',-.35,2.55,.1,.80);await arawareru('siam',.60,2.75,-.1,.86);await arawareru('cream',1.55,2.95,-.3,.62);sfx('chime');burst(.6,1.6,3.2,40,HC);
await say('siam','こんばんは、ひつじかいさん。\nわたしたちは ムーサ。\nうたの めがみです。§こんばんは、羊飼いさん。\nわたしたちはムーサ。\n歌の女神です。',{f:'happy'});
await say('sabi','め、めがみさま！？§め、女神様！？',{f:'shock',k:'big'});
}},
{n:'9にんの しまい§9人の姉妹',async f(){
await enter('herikonyo',[['lilac',-1.05,2.8,.2,0,.78],['siam',0,2.9,0,0,.86],['cream',1.05,2.8,-.2,0,.60]]);
await say('cream','ムーサは、ほんとうは\n9にん いるの！§ムーサは、本当は\n9人いるの！',{f:'happy'});
const A=[...Array(9)].map((_,i)=>{const a=PI*(.92-.84*i/8),o=B.hoshi9(.16);deru(o,Co(a)*2.15,1.55+S(a)*1.55,2.3,1,i*.05);o.tomosu(.25);return o});await wait(.7);
const N=[[1,'クレイオ、エウテルペ、\nタレイア。§クレイオ、エウテルペ、\nタレイア。'],[4,'メルポメネ、\nテルプシコラ、エラト。§メルポメネ、\nテルプシコラ、エラト。'],[7,'ポリュムニア、ウラニア、\nカリオペ。§ポリュムニア、ウラニア、\nカリオペ。']];
await hitotsu(N.map(([i,s])=>({i,s,pos:()=>A[i].position.clone()})),'ひかる ほしを さわって、\nなまえを よぼう！\n（あと {n}かい）§光る星をさわって、\n名前を呼ぼう！\n（あと{n}回）',async(p,k)=>{for(const d of[-1,0,1]){const o=A[p.i+d];sfx('ting',(p.i+d));tween(.4,v=>o.tomosu(.25+.75*v));burst(o.position.x,o.position.y,2.5,10,['#fff0a0','#fff']);await wait(.16)}await read(p.s)},{r:70,d:.3});
await read('おとうさんは かみがみの おう ゼウス。\nおかあさんは「きおく」の めがみ\nムネモシュネです。§お父さんは神々の王ゼウス。\nお母さんは「記憶」の女神\nムネモシュネです。');
await say('siam','だから わたしたちは、\nむかしの ことも、みらいの ことも\nうたえるのです。§だからわたしたちは、\n昔のことも、未来のことも\n歌えるのです。',{f:'normal'});
}},
{n:'めがみの ことば§女神の言葉',async f(){
await enter('herikonyo',[['sabi',-1.25,3.0,.5,0,.84],['siam',1.15,2.9,-.4,0,.86]]);
await say('siam','ひつじかいさん、たべる ことと\nねる ことしか\nかんがえて いませんね？§羊飼いさん、食べることと\n寝ることしか\n考えていませんね？',{f:'flat'});
await say('sabi','うっ。ばれて おる。§うっ。ばれておる。',{f:'shock'});
await say('siam','わたしたちは、ほんとうらしい\nうそも いえます。でも その きに なれば、\nほんとうの ことも いえるのです。§わたしたちは、本当らしい\n嘘も言えます。でもその気になれば、\n本当のことも言えるのです。',{f:'normal'});
await say('sabi','……どっちなんじゃろう。§……どっちなんじゃろう。',{f:'wide'});
await read('むかしの ひとも、しんわが\nぜんぶ ほんとうだとは\nおもって いなかったのかも しれません。§昔の人も、神話が\n全部本当だとは\n思っていなかったのかもしれません。');
await say('siam','では、あなたに\nおくりものを しましょう。§では、あなたに\n贈り物をしましょう。',{f:'happy'});
}},
{n:'げっけいじゅの つえ§月桂樹の杖',async f(){
await enter('herikonyo',[['sabi',-1.15,3.0,.4,0,.86],['siam',1.15,2.9,-.4,0,.86]]);
const w=B.tsue(1.0);await mado(w,1.0,.04,4.05);
await tap8(()=>V(1.0,.8,4.05),1,'げっけいじゅの つえを さわって、\nヘシオドスに わたそう！§月桂樹の杖をさわって、\nヘシオドスに渡そう！',[],async()=>{sfx('sparkle');await fly(w,-.55,.04,3.75,.5,.9);burst(-.55,.9,3.8,20,HC)});
await say('sabi','おお、みどりの はが\nついた つえじゃ。§おお、緑の葉が\nついた杖じゃ。',{f:'happy'});
await read('つぎに めがみは、ヘシオドスの むねに\nうたう こえを\nふきこみました。§次に女神は、ヘシオドスの胸に\n歌う声を\n吹きこみました。');
const g=NK.glow('#ffe9a0',1.6,.1);add(g,-1.15,.95,3.4);
guide('むねを ながく おさえて、\nうたごえを ふきこもう！§胸を長くおさえて、\n歌声を吹きこもう！');
await osu(()=>V(-1.15,.75,3.3),1.9,v=>{g.material.opacity=.1+.8*v;g.scale.setScalar(1.6+1.6*v)},0);
sfx('chime');burst(-1.15,1.2,3.4,44,HC);hop('sabi',.3);
await say('sabi','ら〜ら〜ら〜♪\n……わしの こえか、これ！？§ら〜ら〜ら〜♪\n……わしの声か、これ！？',{f:'wide',k:'big'});
await say('siam','うたって ください。\nかみがみが どうやって\nうまれたのかを。§歌ってください。\n神々がどうやって\n生まれたのかを。',{f:'happy'});
}},
{n:'さあ、うたおう§さあ、歌おう',async f(){
await enter('shinden10',[['sabi',0,2.9,0,0,.90]]);
await read('ヘシオドスは やまを おりて、\nひとびとの まえで\nうたいはじめました。§ヘシオドスは山をおりて、\n人びとの前で\n歌い始めました。');
const h=B.tategoto(1.25);await mado(h,0,.04,4.1,1.25);
await tap8(()=>V(0,.65,4.15),4,'たてごとを さわって、\nうたを たすけよう！\n（あと {n}かい）§竪琴をさわって、\n歌を助けよう！\n（あと{n}回）',[],async i=>{sfx('koto',i*2);const t=h.ito[1+i];tween(.5,v=>t.position.x=(i-2)*.058+.02*S(v*40)*(1-v));burst((i-1.5)*.4,1.2,4.1,10,HC);c.sabi.P.mouth=.5;await wait(.35);c.sabi.P.mouth=0});
await say('sabi','いちばん はじめに、\nなにが うまれたのか。\nさあ、うたうぞ！§一番はじめに、\n何が生まれたのか。\nさあ、歌うぞ！',{f:'happy',k:'big'});await kesu(h);
await keizu([['カオス',['#2a2244'],520,100,'いちばん はじめに あった、\nおおきく ひらいた「すきま」。§一番はじめにあった、\n大きく開いた「すき間」。'],['エレボス',['#4a4060'],330,290,'ちの そこの くらやみ。§地の底の暗闇。'],['ニュクス',['#1e1c44'],710,290,'よるの めがみ。\nだれもが おそれる ちからを\nもって います。§夜の女神。\nだれもが恐れる力を\n持っています。'],['ガイア',['#f0e4d4','#c87a3a'],160,500,'だいちの めがみ。\nかみがみの おかあさん。§大地の女神。\n神々のお母さん。'],['タルタロス',['#5a4a50'],520,500,'だいちの ずっと ずっと した。\nくらい ふかい ばしょ。§大地のずっとずっと下。\n暗い深い場所。'],['エロス',['#8391a6','#fff'],880,500,'あいの かみさま。\nだれの こころも やわらかく\nして しまいます。§愛の神様。\nだれの心もやわらかく\nしてしまいます。']],[[0,1],[0,2],[1,2]],'これから あう かみさまを さわろう。\n（あと {n}にん）§これから会う神様をさわろう。\n（あと{n}人）');
await say('sabi','うまれた じゅんばんに、\nひとりずつ\nあいに いくぞ。§生まれた順番に、\n一人ずつ\n会いに行くぞ。',{f:'happy'});
}}]});

/* ───────── 第2章 ───────── */
NK.SHO({no:2,t:'カオスと ガイア§カオスとガイア',kigae:k=>{},music:MU,Q:[
['だい1もん。\nいちばん はじめに\nうまれたのは？§第1問。\n一番はじめに\n生まれたのは？',['ゼウス','カオス','にんげん§人間'],1,'せいかい！ カオスは、\nおおきく ひらいた\n「すきま」の ことだよ。§正解！カオスは、\n大きく開いた\n「すき間」のことだよ。'],
['だい2もん。\nガイアは、なんの めがみ？§第2問。\nガイアは、何の女神？',['だいち§大地','つき§月','ひ§火'],0,'せいかい！ みんなが たつ\nじめんの めがみだよ。§正解！みんなが立つ\n地面の女神だよ。'],
['だい3もん。\nだいちから タルタロスまで、\nかなとこは なんにち おちる？§第3問。\n大地からタルタロスまで、\nかなとこは何日落ちる？',['1にち§1日','3にち§3日','9にち 9ばん§9日9晩'],2,'せいかい！ 10にちめに、\nやっと つくんだって。§正解！10日目に、\nやっと着くんだって。']],
R:{d:['はじめの ',['四','よっ'],'つ'],w:SHI,i:'はじめに カオスが うまれ、つぎに だいちの ガイア、ちの そこの タルタロス、あいの エロスが うまれた。§はじめにカオスが生まれ、次に大地のガイア、地の底のタルタロス、愛のエロスが生まれた。',s:KOTO,L:['「カオス」は、いまは「めちゃくちゃ」の いみで つかうが、もとの いみは「ぽっかり あいた ところ」。§「カオス」は、今は「めちゃくちゃ」の意味で使うが、元の意味は「ぽっかり空いた所」。','しには、カオスが なにから うまれたのかは かかれて いない。§詩には、カオスが何から生まれたのかは書かれていない。','「ガイア」は、ちきゅうを あらわす ことばとして いまも つかわれる。§「ガイア」は、地球を表す言葉として今も使われる。','エロスは、のちの じだいには ローマで「キューピッド」と よばれ、こどもの すがたで えがかれた。§エロスは、のちの時代にはローマで「キューピッド」と呼ばれ、子どもの姿で描かれた。']},
G:{n:'ひかった じゅんばんに§光った順番に'},P:[
{n:'なにも ない§何もない',async f(){
await enter('kaosu',[]);
await read('「まず はじめに、\nカオスが うまれた」§「まずはじめに、\nカオスが生まれた」');
const A=[B.hoshi9(.15),B.hoshi9(.15),B.hoshi9(.15)];A.forEach((o,i)=>deru(o,[-1.5,0,1.5][i],[1.6,2.7,1.6][i],3.0,1,i*.1));await wait(.4);
await hitotsu(A.map(o=>({o,pos:()=>o.position.clone()})),'ほしの しるしを さわって、\nしらべて みよう。\n（あと {n}かしょ）§星のしるしをさわって、\n調べてみよう。\n（あと{n}か所）',async(p,i)=>{sfx('ting',i*2);p.o.tomosu(1);kesu(p.o);await read(['うえは……ない。§上は……ない。','したも……ない。§下も……ない。','みぎも ひだりも、\nきのうも あしたも ない。§右も左も、\n昨日も明日もない。'][i])},{r:62,d:.3});
await read('そらも、じめんも、うみも ない。\nとしょかんも、\nさかなやさんも ありません。§空も、地面も、海もない。\n図書館も、\n魚屋さんもありません。');
}},
{n:'おおきく ひらく§大きく開く',async f(){
await enter('kaosu',[]);
const u=B.uzu(1.55);add(u,0,1.95,2.6);u.scale.setScalar(.06);
await read('カオスとは「ぽっかり あいた\nおおきな すきま」の ことです。§カオスとは「ぽっかり空いた\n大きなすき間」のことです。');
guide('まんなかを ながく おさえて、\nすきまを ひらこう！§真ん中を長くおさえて、\nすき間を開こう！');
await osu(()=>V(0,1.95,2.8),2.1,v=>u.scale.setScalar(.06+.94*v),0);
sfx('boom');burst(0,1.95,2.9,60,['#b8a8ff','#8a78e0','#fff'],2.4);
await read('ごおおおお……。\nくちを あけたように、\nすきまが ひらきました。§ごおおおお……。\n口を開けたように、\nすき間が開きました。');
await read('ここから、ぜんぶが\nはじまります。§ここから、全部が\n始まります。');
}},
{n:'ゆるがない だいち§ゆるがない大地',async f(){
await enter('daichi9',[]);
await read('つぎに、ひろい むねを もつ\nだいちの めがみ、\nガイアが うまれました。§次に、広い胸を持つ\n大地の女神、\nガイアが生まれました。');
put('mike',0,2.6,0,0,.96,1);const k=c.mike;k.fold=1;
guide('ゆびを うえへ うごかして、\nガイアを だいちから\nだそう！§指を上へ動かして、\nガイアを大地から\n出そう！');
await hiku(()=>V(0,.6,3.1),'up',v=>{k.fold=1-v},{len:.34,sp:.40,sfx:'soft',n:5});k.fold=0;
sfx('chime');burst(0,1.1,3.2,44,['#a8d880','#fff','#ffe27a']);B.light({...B.LT.hikari,bg:'#1c2030'},1.2);
await say('mike','うーん、よく ねた！\nさあ みんな、\nわたしの うえに おいで。§うーん、よく寝た！\nさあみんな、\nわたしの上においで。',{f:'happy'});
await tap8(()=>V(0,.5,4.0),3,'だいちを とんとん さわって、\nたしかめよう！\n（あと {n}かい）§大地をとんとんさわって、\n確かめよう！\n（あと{n}回）',[],async i=>{sfx('knock');hop('mike',.10);const o=[B.kusa7(1.5),B.hana8('#f0c040',1.1),B.hana8('#f090b0',1.1)][i];deru(o,[-1.5,1.5,-.9][i],.03,[3.9,3.9,4.15][i],[1.5,1.1,1.1][i]);await wait(.35)});
await say('mike','びくとも しないでしょう？\nわたしは、みんなの\nどだいですもの。§びくともしないでしょう？\nわたしは、みんなの\n土台ですもの。',{f:'happy'});
}},
{n:'おちて いく かなとこ§落ちていくかなとこ',async f(){
await enter('taruta',[]);
await read('だいちの ずっと したには、\nタルタロスが できました。§大地のずっと下には、\nタルタロスができました。');
await read('どれくらい ふかいの でしょう。\nせいどうの「かなとこ」を\nおとして みます。§どれくらい深いのでしょう。\n青銅の「かなとこ」を\n落としてみます。');
const k=B.kanatoko(1.3);await mado(k,0,3.1,2.8,1.3);const s=ji([t(q('0にち§0日'))],1.15,.62,{f:60,col:'#6a3a1a'});await mado(s,1.55,.9,3.8);
const fu=async i=>{const g=ji([t(q(['3にち§3日','6にち§6日','9にち§9日'][i]))],1.15,.62,{f:60,col:'#6a3a1a'});add(g,1.55,.9,3.8);(fu.g||s).visible=false;fu.g=g};
guide('ゆびを したへ はらって、\nかなとこを おとそう！§指を下へ払って、\nかなとこを落とそう！');
await harau0(()=>V(0,2.4,3.2),'down',3,async i=>{sfx('whoosh');const y0=3.1-i*.98,y1=y0-.98;k.y9=0;await tween(.75,v=>{k.position.y=mix(y0,y1,v);k.rotation.z=.5*S(v*PI*2)},'in');await fu(i);sfx('tick',i)});
await tween(.25,v=>k.position.y=mix(.16,.02,v));sfx('clang');B.cam;burst(0,.4,3.1,40,['#ffc060','#fff']);
await read('ガーン！\n9にち 9ばん おちつづけて、\n10にちめに やっと つきました。§ガーン！\n9日9晩落ち続けて、\n10日目にやっと着きました。');
await read('ここは、のちに おそろしい\nろうやに なる ばしょ。\nおぼえて おいて くださいね。§ここは、のちに恐ろしい\nろうやになる場所。\n覚えておいてくださいね。');
}},
{n:'あいの かみ エロス§愛の神エロス',async f(){
await enter('daichi9',[['mike',-1.25,2.8,.3,0,.84]]);
await read('そして、だれよりも うつくしい\nあいの かみ、エロスが\nうまれました。§そして、だれよりも美しい\n愛の神、エロスが\n生まれました。');
await arawareru('tare',1.2,2.95,-.3,.64);sfx('chime');burst(1.2,1.3,3.2,40,['#f8a8b8','#fff','#f06a80']);B.light({...B.LT.hikari,bg:'#2a1c30'},1);
await say('tare','はじめまして！\nぼくが くると、みんな\nだれかを すきに なるよ。§はじめまして！\nぼくが来ると、みんな\nだれかを好きになるよ。',{f:'happy'});
const A=[['#f0506a',-1.3],['#f48a3a',0],['#e86ab8',1.3]].map(([k,x],i)=>{const o=B.haato(1.15,k);deru(o,x,.06,4.1,1.15,i*.1);return o});await wait(.4);
await ten8(A,'ハートを さわって、\nせかいに とばそう！\n（あと {n}つ）§ハートをさわって、\n世界に飛ばそう！\n（あと{n}つ）',async(p,i)=>{sfx('sparkle');const o=p.p,x=o.position.x;tween(2.2,v=>{o.position.set(x+.25*S(v*7),.06+3.3*v,mix(4.1,2,v));o.scale.setScalar(1.15*(1-.75*v))},'lin').then(()=>o.visible=false);burst(x,.6,4.1,14,['#f8a8b8','#fff']);await wait(.5)});
await say('mike','あら、むねが ぽかぽかする。\nだれかに あいたく\nなって きたわ。§あら、胸がぽかぽかする。\nだれかに会いたく\nなってきたわ。',{f:'happy'});
await read('エロスの ちからには、かみさまも\nにんげんも かないません。§エロスの力には、神様も\n人間もかないません。');
}},
{n:'はじめの よっつ§はじめの四つ',async f(){
await enter('shinden10',[['sabi',0,2.85,0,0,.84]]);
await say('sabi','ここまでで、よっつ うまれた。\nうまれた じゅんに\nおぼえて いるかの？§ここまでで、四つ生まれた。\n生まれた順に\n覚えているかの？',{f:'normal'});
const N=['カオス','ガイア','タルタロス','エロス'],I=[2,0,3,1];let L9=nara(I.map(i=>ji([t(N[i])],1.02,.62,{f:N[i].length>4?40:56,col:'#3a4a8a'})),1.14,4.25);const P9=L9.map((o,k)=>({o,i:I[k]}));
await wait(.4);for(let n=0;n<4;n++){for(;;){guide('うまれた じゅんに さわろう！\n（{n}ばんめ）§生まれた順にさわろう！\n（{n}番目）',{n:n+1});const r=P9.filter(p=>!p.z).sort((a,b)=>a.i-b.i),j=await U.pick(r.map(p=>({pos:()=>p.o.position.clone().add(V(0,.35,0)),r:52})),{d:3}),p=r[j];if(p.i===n){p.z=1;sfx('ting',n*3);burst(p.o.position.x,.7,4.35,14,HC);tween(.3,v=>p.o.position.y=.03+.5*v);break}sfx('slip');await tween(.3,v=>p.o.rotation.z=.12*S(v*PI*4)*(1-v));p.o.rotation.z=0}}
sfx('chime');hop('sabi',.3);
await say('sabi','みごとじゃ！\nすきま、だいち、ちの そこ、\nそして あい。§見事じゃ！\nすき間、大地、地の底、\nそして愛。',{f:'happy'});
await say('sabi','じゃが、まだ まっくら。\nひかりは どこから\nくるのかの？§じゃが、まだ真っ暗。\n光はどこから\n来るのかの？',{f:'wide'});
}}]});

/* ───────── 第3章 ───────── */
NK.SHO({no:3,t:'よるから うまれた ひる§夜から生まれた昼',kigae:k=>{},music:MU,Q:[
['だい1もん。\nカオスから うまれたのは、\nくらやみの エレボスと、だれ？§第1問。\nカオスから生まれたのは、\n暗闇のエレボスと、だれ？',['ひるの ヘメラ§昼のヘメラ','よるの ニュクス§夜のニュクス','ゼウス'],1,'せいかい！ はじめは、\nくらい ものから\nうまれたんだ。§正解！はじめは、\n暗いものから\n生まれたんだ。'],
['だい2もん。\nひるの めがみ ヘメラの\nおかあさんは？§第2問。\n昼の女神ヘメラの\nお母さんは？',['よるの ニュクス§夜のニュクス','だいちの ガイア§大地のガイア','ムーサ'],0,'せいかい！ よるが\nひるを うんだんだよ。§正解！夜が\n昼を産んだんだよ。'],
['だい3もん。\nよると ひるは、どこで\nすれちがう？§第3問。\n夜と昼は、どこで\nすれ違う？',['うみの うえ§海の上','やまの てっぺん§山のてっぺん','せいどうの とぐち§青銅の戸口'],2,'せいかい！ いえの なかで\nふたりが いっしょに なる ことは、\nないんだって。§正解！家の中で\n二人が一緒になることは、\nないんだって。']],
R:{d:[['夜','よる'],'と ',['昼','ひる']],w:SHI,i:'カオスから、くらやみの エレボスと、よるの めがみ ニュクスが うまれた。ふたりの あいだに、あかるい そらの アイテルと、ひるの めがみ ヘメラが うまれた。§カオスから、暗闇のエレボスと、夜の女神ニュクスが生まれた。二人の間に、明るい空のアイテルと、昼の女神ヘメラが生まれた。',s:KOTO,L:['むかしの アテナイと いう まちでは、1にちは ひが しずむ ときから はじまった。よるが さき。§昔のアテナイという町では、1日は日が沈む時から始まった。夜が先。','よると ひるが、せいどうの とぐちで いれかわる はなしは、「しんとうき」の うしろの ほうに ある。§夜と昼が、青銅の戸口で入れかわる話は、『神統記』の後ろの方にある。','「アイテル」は、かみがみの すむ たかい そらの、あかるく すんだ くうき。§「アイテル」は、神々の住む高い空の、明るく澄んだ空気。','ニュクスは、ねむりや ゆめの おかあさんでも ある。その はなしは 第9章で。§ニュクスは、眠りや夢のお母さんでもある。その話は第9章で。']},
G:{n:'よると ひるの リズム§夜と昼のリズム'},P:[
{n:'くらやみの きょうだい§暗闇のきょうだい',async f(){
await enter('kaosu',[]);
const u=B.uzu(1.3);add(u,0,2.3,2.0);
await read('カオスの なかから、\nまた だれかが\nうまれようと して います。§カオスの中から、\nまただれかが\n生まれようとしています。');
await tap8(()=>V(0,2.3,2.2),2,'うずを さわって、よびだそう！\n（あと {n}かい）§渦をさわって、呼び出そう！\n（あと{n}回）',[],async i=>{sfx('boom');burst(0,2.3,2.3,26,['#b8a8ff','#5a4ab0']);const n=['kemuri','koge'][i];await arawareru(n,[-1.15,1.15][i],3.0,[.3,-.3][i],.86)});
await say('kemuri','……エレボス。\nちの そこの\nくらやみだ。§……エレボス。\n地の底の\n暗闇だ。',{f:'flat'});
await say('koge','わたくしは ニュクス。\nよるの めがみ。\nしずかに なさいね。§わたくしはニュクス。\n夜の女神。\n静かになさいね。',{f:'happy'});
await read('くらい カオスから うまれたのは、\nやっぱり くらい\nふたりでした。§暗いカオスから生まれたのは、\nやっぱり暗い\n二人でした。');
}},
{n:'よるの ぬの§夜の布',async f(){
await enter('yoruno',[['koge',-1.9,3.0,.5,0,.84]]);B.light(B.LT.hikari,0);
await say('koge','よるとは、せかいに かける\nおおきな ぬの。\nてつだって くださる？§夜とは、世界にかける\n大きな布。\n手伝ってくださる？',{f:'normal'});
const m=new T.MeshStandardMaterial({map:HM.kaku(512,384,(g,w,h)=>{g.fillStyle='#1c1a48';g.fillRect(0,0,w,h);for(let i=0;i<46;i++){g.globalAlpha=.4+.6*rnd();g.fillStyle=i%5?'#c8c0ff':'#fff0a0';g.beginPath();g.arc(rnd(w),rnd(h),1.5+3*rnd(),0,7);g.fill()}g.globalAlpha=1;g.strokeStyle='#8a7ad8';g.lineWidth=12;g.strokeRect(0,0,w,h)}),side:2,roughness:.95}),o=new T.Group(),p=me(new T.PlaneGeometry(1,3.5,30,1),m,o,.5,0,0),pa=p.geometry.attributes.position,z0=[...Array(pa.count)].map((_,i)=>pa.getX(i));add(o,-2.9,2.35,1.35);o.scale.x=.02;B.fx.push((dt,tt)=>{for(let i=0;i<pa.count;i++)pa.setZ(i,.07*S(z0[i]*22+tt*1.4));pa.needsUpdate=true});
guide('ゆびを みぎへ うごかして、\nよるの ぬのを ひろげよう！§指を右へ動かして、\n夜の布を広げよう！');
await hiku(()=>V(0,1.9,2.2),'right',v=>{o.scale.x=.02+5.75*v;B.hemi;if(v>.5&&!o.y9){o.y9=1;B.light(B.LT.yoi9,1.4)}},{len:.55,sp:.34,sfx:'ribbon',n:3});
sfx('chime');
await say('koge','ほら、しーんと したでしょう。\nつかれた ものは、\nここで やすむのです。§ほら、しーんとしたでしょう。\n疲れた者は、\nここで休むのです。',{f:'happy'});
await read('ニュクスは こわいけれど、\nやさしい めがみです。\nゼウスさえ おこらせません。§ニュクスはこわいけれど、\nやさしい女神です。\nゼウスさえ怒らせません。');
}},
{n:'ひかる こどもたち§光る子どもたち',async f(){
await enter('yoruno',[['kemuri',-1.45,2.9,.4,0,.82],['koge',1.45,2.9,-.4,0,.82]]);
await read('エレボスと ニュクスは、\nけっこん しました。§エレボスとニュクスは、\n結婚しました。');
await say('kemuri','くらい わたしたちの こだ。\nさぞ くらい こだろう。§暗いわたしたちの子だ。\nさぞ暗い子だろう。',{f:'flat'});
const g=B.taiyo(.30,{suji:0,c:'#ffe9a0',c2:'#fffbe8',w:'#ffe8a0'});add(g,0,1.0,3.4);g.scale.setScalar(.2);g.tsuyo=.2;
guide('ちいさな ひかりを ながく おさえて、\nそだてよう！§小さな光を長くおさえて、\n育てよう！');
await osu(()=>V(0,1.0,3.5),2.0,v=>{g.scale.setScalar(.2+1.5*v);g.tsuyo=.2+.9*v},0);
sfx('boom');B.light(B.LT.hikari,1);burst(0,1.3,3.5,70,['#fff0a0','#fff','#a8e0ff'],2.6);g.visible=false;
await arawareru('gin',-.45,3.15,.1,.74);await arawareru('kinme',.45,3.15,-.1,.74);
await say('kinme','おはよう！！\nひるの めがみ、\nヘメラよ！§おはよう！！\n昼の女神、\nヘメラよ！',{f:'happy',k:'big'});
await say('gin','ぼくは アイテル。\nたかい そらの、\nすきとおった ひかりさ。§ぼくはアイテル。\n高い空の、\n透き通った光さ。',{f:'happy'});
await say('kemuri','ま、まぶしい……！\nだれに にたんだ！？§ま、まぶしい……！\nだれに似たんだ！？',{f:'shock'});
}},
{n:'せいどうの とぐち§青銅の戸口',async f(){
await enter('yakatayo',[['koge',-1.95,2.9,.4,0,.80],['kinme',1.95,2.9,-.4,0,.78]]);
await read('よると ひるは、せかいの はての\nおなじ いえに すんで います。\nけれど……。§夜と昼は、世界の果ての\n同じ家に住んでいます。\nけれど……。');
const R=B.ref.to;let hi=0;guide('とびらを さわって、\nこうたい させよう！§扉をさわって、\n交代させよう！');
await tap8(()=>V(0,1.2,1.4),4,'とびらを さわって、\nこうたい させよう！\n（あと {n}かい）§扉をさわって、\n交代させよう！\n（あと{n}回）',[],async i=>{sfx('creak');hi=1-hi;R.oku.material.color.set(hi?'#fff0a8':'#201a48');await tween(.5,v=>R.hiraku(v));B.light(hi?{...B.LT.hikari,bg:'#4a4a5a'}:B.LT.yoi9,.7);hop(hi?'kinme':'koge',.25);c[hi?'kinme':'koge'].face('happy');c[hi?'koge':'kinme'].face('sleep');burst(0,1.3,1.9,20,hi?['#ffe27a','#fff']:['#b8a8ff','#fff']);sfx(hi?'chime':'ting',2);await wait(.25);await tween(.4,v=>R.hiraku(1-v))});
face('normal','koge','kinme');
await say('kinme','いって きます！§行ってきます！',{f:'happy'});
await say('koge','おかえりなさい。\n……そして、いって きます。§お帰りなさい。\n……そして、行ってきます。',{f:'happy'});
await read('ひとりが かえると、ひとりが でかける。\nふたりが いえに そろう ことは、\nけっして ありません。§一人が帰ると、一人が出かける。\n二人が家にそろうことは、\n決してありません。');
}},
{n:'ふたりの おみやげ§二人のお土産',async f(){
await enter('yakatahi',[['kinme',-1.35,2.9,.3,0,.82],['koge',1.35,2.9,-.3,0,.82]]);
await read('ふたりは、せかいの ひとびとに\nちがう ものを とどけます。§二人は、世界の人びとに\n違うものを届けます。');
const a=B.taiyo(.30,{suji:1}),g1=new T.Group();a.position.y=.42;g1.add(a);HM.keep(g1);const k=B.akago(.95,'#8a8a92','#fff','#5a4a9a'),h=B.hoshi9(.22),g3=new T.Group();h.position.y=.36;h.tomosu(1);g3.add(h);HM.keep(g3);
await mono8([g1,k,g3],'さわって、なかみを しろう。\n（あと {n}つ）§さわって、中身を知ろう。\n（あと{n}つ）',[async()=>{await say('kinme','わたしは ひかり！\nみんなの めが\nものを みられるようにね。§わたしは光！\nみんなの目が\n物を見られるようにね。',{f:'happy'})},async()=>{await say('koge','わたくしは「ねむり」。\nうでに だいた\nわたくしの こどもです。§わたくしは「眠り」。\n腕に抱いた\nわたくしの子どもです。',{f:'happy'})},async()=>{await read('ねむりの かみ ヒュプノスは、\nまた あとの しょうで\nでて きますよ。§眠りの神ヒュプノスは、\nまた後の章で\n出てきますよ。')}],{g:1.3});
await say('kinme','ねえ、おかあさま。\nわたしたち、いつ\nゆっくり はなせるの？§ねえ、お母さま。\nわたしたち、いつ\nゆっくり話せるの？',{f:'sad'});
await say('koge','ゆうやけと あさやけの とき。\nほんの すこしだけ、ね。§夕焼けと朝焼けの時。\nほんの少しだけ、ね。',{f:'happy'});
}},
{n:'1にちの できあがり§1日のできあがり',async f(){
await enter('hara9',[['mike',0,2.7,0,0,.88]]);
const s=B.taiyo(.40);add(s,-2.1,2.0,1.0);const m=B.tsuki8(.34);add(m,2.1,-.9,1.0);m.visible=false;
await say('mike','まあ、あかるい！\nじぶんの すがたが\nはじめて みえたわ。§まあ、明るい！\n自分の姿が\nはじめて見えたわ。',{f:'happy'});
guide('ゆびを みぎへ うごかして、\n1にちを すすめよう！§指を右へ動かして、\n1日を進めよう！');let z=0;
await hiku(()=>V(0,2.6,1.4),'right',v=>{const a=PI*(.9-1.05*Math.min(1,v/.62));s.position.set(2.3*Co(a),.9+2.6*S(a),1.0);s.visible=v<.62;const w=clamp((v-.55)/.45),b=PI*(.95-.45*w);m.visible=v>.56;m.position.set(2.2*Co(b),.9+2.6*S(b),1.0);if(v>.5&&!z){z=1;B.light(B.LT.yoi9,1.6)}},{len:.62,sp:.22,sfx:'ting',n:8});
sfx('chime');
await read('あさが きて、ひるに なり、\nゆうがたが きて、よるに なる。\n「1にち」が できました。§朝が来て、昼になり、\n夕方が来て、夜になる。\n「1日」ができました。');
await say('mike','でも、うえを みても\nからっぽね。\n……そうだ、つくろう！§でも、上を見ても\n空っぽね。\n……そうだ、作ろう！',{f:'wide'});
}}]});

/* ───────── 第4章 ───────── */
NK.SHO({no:4,t:'そらと やまと うみ§空と山と海',kigae:k=>{},music:MU,Q:[
['だい1もん。\nガイアが ひとりで うんだ、\nそらの かみは？§第1問。\nガイアが一人で産んだ、\n空の神は？',['クロノス','エロス','ウラノス'],2,'せいかい！ ガイアと\nおなじ おおきさに\nうんだんだよ。§正解！ガイアと\n同じ大きさに\n産んだんだよ。'],
['だい2もん。\nやまに すんで いるのは？§第2問。\n山に住んでいるのは？',['ニンフ','にんぎょ§人魚','かいじゅう'],0,'せいかい！ ニンフは、やまや もりの\nうつくしい めがみたち。§正解！ニンフは、山や森の\n美しい女神たち。'],
['だい3もん。\nポントスは、なんの かみ？§第3問。\nポントスは、何の神？',['かぜ§風','うみ§海','ひ§火'],1,'せいかい！ なみの たつ\nひろい うみの かみだよ。§正解！波の立つ\n広い海の神だよ。']],
R:{d:['ガイアの ',['贈','おく'],'り',['物','もの']],w:SHI,i:'だいちの ガイアは、ひとりで、ほしの かがやく そら ウラノス、たかい やまやま、なみの たつ うみ ポントスを うんだ。§大地のガイアは、一人で、星の輝く空ウラノス、高い山々、波の立つ海ポントスを産んだ。',s:KOTO,L:['そらは「ガイアを すっかり おおう」ように、ガイアと おなじ おおきさに うまれた。§空は「ガイアをすっかり覆う」ように、ガイアと同じ大きさに生まれた。','むかしの ギリシャの ひとは、だいちを まるい おさらの ような かたちだと かんがえた。§昔のギリシャの人は、大地を丸いお皿のような形だと考えた。','てんおうせいの がいこくでの よびな「ウラヌス」は、ウラノスから きて いる。§天王星の外国での呼び名「ウラヌス」は、ウラノスから来ている。','しには、うみは「あいの ちからを かりずに」うまれたと ある。§詩には、海は「愛の力を借りずに」生まれたとある。']},
G:{n:'やまを つもう§山を積もう'},P:[
{n:'おなじ おおきさの そら§同じ大きさの空',async f(){
await enter('hara9',[['mike',-1.2,3.0,.3,0,.86]]);
await say('mike','わたしを ぜんぶ つつむ、\nおおきな おおきな\nやねが ほしいわ。§わたしを全部包む、\n大きな大きな\n屋根がほしいわ。',{f:'happy'});
await read('ガイアは、だれの ちからも かりずに\nひとりで そらを\nうみました。§ガイアは、だれの力も借りずに\n一人で空を\n産みました。');
await arawareru('kuro',1.0,2.5,-.2,.86);c.kuro.blob.visible=false;await hiro();
guide('ゆびを うえへ うごかして、\nそらを のぼらせよう！§指を上へ動かして、\n空を昇らせよう！');
await hiku(()=>V(.8,1.4,3.0),'up',v=>{c.kuro.root.position.y=2.1*v;c.kuro.root.position.x=mix(1.0,.25,v)},{len:.42,sp:.28,sfx:'ting',n:7});
sfx('boom');B.light(B.LT.yoi9,1.4);burst(.25,2.9,2.9,60,['#8ab0ff','#fff','#ffe98a'],2.3);
await say('kuro','わたしは ウラノス。\nほしの かがやく そらだ。§わたしはウラノス。\n星の輝く空だ。',{f:'normal',k:'big'});
await say('mike','まあ、ぴったり！\nはしから はしまで\nおなじ おおきさ！§まあ、ぴったり！\n端から端まで\n同じ大きさ！',{f:'happy'});
}},
{n:'ほしを ともす§星をともす',async f(){
await enter('hosora9',[['kuro',0,2.2,0,2.0,.84],['mike',-.9,3.1,.2,0,.78]]);c.kuro.blob.visible=false;await hiro();
await say('kuro','わたしの からだには、\nほしが すんで いる。\nおこして くれるか。§わたしの体には、\n星が住んでいる。\n起こしてくれるか。',{f:'normal'});
const A=[[-2.0,1.7],[-1.5,2.8],[1.5,2.8],[2.0,1.7],[1.05,1.15]].map(([x,y],i)=>{const o=B.hoshi9(.19);deru(o,x,y,2.4,1,i*.08);return o});await wait(.5);
await hitotsu(A.map(o=>({o,pos:()=>o.position.clone()})),'ほしを さわって、\nおこして あげよう！\n（あと {n}つ）§星をさわって、\n起こしてあげよう！\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*2);tween(.4,v=>p.o.tomosu(v));burst(p.o.position.x,p.o.position.y,2.6,14,['#fff0a0','#fff']);await wait(.2)},{r:56,d:.3});
sfx('chime');
await say('mike','きらきらね。\nこれで かみさまたちの\nおうちが できたわ。§きらきらね。\nこれで神様たちの\nおうちができたわ。',{f:'happy'});
await read('そらは、かみがみが いつまでも\nくらす、ゆるがない\nすみかに なりました。§空は、神々がいつまでも\n暮らす、ゆるがない\n住みかになりました。');
}},
{n:'やまを うむ§山を産む',async f(){
await enter('hara9',[['mike',0,3.2,0,0,.86]]);
await say('mike','つぎは、せのびを しましょう。\nよいしょ、よいしょ！§次は、背伸びをしましょう。\nよいしょ、よいしょ！',{f:'happy'});
const Y=[[-2.0,1.6,1.6],[2.0,1.5,1.8],[0,1.0,2.1]].map(([x,z,s],i)=>{const o=B.yama9(s,['#7a9a78','#6a8a88','#8aa07a'][i],i!==0);add(o,x,.0,z);o.scale.set(s,.01,s);o.s9=s;o.visible=false;return o});
guide('ゆびを うえへ はらって、\nやまを だそう！§指を上へ払って、\n山を出そう！');
await harau0(()=>V(0,1.3,3.0),'up',3,async i=>{sfx('knock');const o=Y[i];o.visible=true;hop('mike',.18);await tween(.6,v=>o.scale.y=Math.max(.01,o.s9*v),'back');burst(o.position.x,o.s9*.9,o.position.z+.3,18,['#fff','#c8e0a8'])});
sfx('chime');await arawareru('usumike',-1.35,3.0,.4,.72);
await say('usumike','わたしたちは ニンフ。\nやまの もりや いずみに\nすむ、ちいさな めがみよ。§わたしたちはニンフ。\n山の森や泉に\n住む、小さな女神よ。',{f:'happy'});
await read('あの ヘリコンさんも、\nこうして うまれた\nやまの ひとつです。§あのヘリコン山も、\nこうして生まれた\n山の一つです。');
}},
{n:'うみを うむ§海を産む',async f(){
await enter('umi10',[['mike',-1.35,3.2,.4,0,.84]]);
await read('さいごに ガイアは、\nなみの たつ ひろい うみを\nうみました。§最後にガイアは、\n波の立つ広い海を\n産みました。');
await tap8(()=>V(.9,.3,1.7),3,'みずを さわって、\nなみを おこそう！\n（あと {n}かい）§水をさわって、\n波を起こそう！\n（あと{n}回）',[],async i=>{splash(.2+i*.6,1.5,1+.25*i);await wait(.5)});
await arawareru('saba',1.15,2.9,-.3,.86);splash(1.15,2.3,.8);
await say('saba','ざっぱーん！\nうみの かみ、\nポントスだ！§ざっぱーん！\n海の神、\nポントスだ！',{f:'happy',k:'big'});
await say('mike','げんきな こねえ。\n……って、つめたい！\nかけないで！§元気な子ねえ。\n……って、冷たい！\nかけないで！',{f:'shock'});
await say('saba','はっはっは！\nじっと して いるのは\nにがてなんだ！§はっはっは！\nじっとしているのは\n苦手なんだ！',{f:'happy'});
}},
{n:'せかいの かたち§世界の形',async f(){
await enter('shinden10',[['sabi',-1.95,3.0,.4,0,.80]]);
const w=B.sekai9(1.22);w.scale.setScalar(1.22);await mado(w,.45,.05,3.0,1.22);B.fx.push((dt,tt)=>w.rotation.y=.35*S(tt*.5));
await say('sabi','むかしの ギリシャの ひとが\nかんがえた、\nせかいの かたちじゃ。§昔のギリシャの人が\n考えた、\n世界の形じゃ。',{f:'happy'});
const P9=[[V(.45,2.45,3.9),'いちばん うえは、そらの\nウラノス。まるい やねの\nように かぶさって います。§一番上は、空の\nウラノス。丸い屋根の\nようにかぶさっています。'],[V(.45,1.5,4.1),'まんなかは、だいちの ガイア。\nまわりを、うみが\nかこんで います。§真ん中は、大地のガイア。\n周りを、海が\n囲んでいます。'],[V(.45,.5,3.9),'いちばん したは、タルタロス。\nせいどうの かべに\nかこまれて います。§一番下は、タルタロス。\n青銅の壁に\n囲まれています。']];
await hitotsu(P9.map(([p,s])=>({p,s,pos:()=>p})),'うえ、まんなか、したを\nさわって しらべよう！\n（あと {n}つ）§上、真ん中、下を\nさわって調べよう！\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*3);burst(p.p.x,p.p.y,p.p.z,14,HC);await read(p.s)},{r:56,d:.4});
await read('ほんとうの ちきゅうは まるいけれど、\nむかしの ひとは みえた とおりに\nかんがえたのです。§本当の地球は丸いけれど、\n昔の人は見えたとおりに\n考えたのです。');
}},
{n:'であった ふたり§出会った二人',async f(){
await enter('hosora9',[['mike',-.85,3.0,.4,0,.86],['kuro',.85,3.0,-.4,0,.86]]);
await say('kuro','ガイア。きみは\nせかいで いちばん\nすてきな だいちだ。§ガイア。きみは\n世界で一番\nすてきな大地だ。',{f:'happy'});
await arawareru('tare',0,3.75,0,.50);sfx('sparkle');
await say('tare','えへへ。\nぼくの でばんだね！§えへへ。\nぼくの出番だね！',{f:'happy'});
const h=B.haato(.9);await mado(h,0,1.9,3.0,.9);
await tap8(()=>V(0,2.1,3.1),1,'ハートを さわって、\nふたりを むすぼう！§ハートをさわって、\n二人を結ぼう！',[],async()=>{sfx('chime');burst(0,2.1,3.2,60,['#f8a8b8','#fff','#f06a80'],2.2);await tween(.6,v=>h.scale.setScalar(.9+.9*S(v*PI)));face('happy','mike','kuro');hop('mike',.25);hop('kuro',.25)});
await read('だいちと そらは ふうふに なり、\nたくさんの こどもが\nうまれる ことに なりました。§大地と空は夫婦になり、\nたくさんの子どもが\n生まれることになりました。');
await say('mike','きっと、にぎやかな\nおうちに なるわ！§きっと、にぎやかな\nおうちになるわ！',{f:'happy'});
await read('……けれど、しあわせは\nながくは つづきませんでした。§……けれど、幸せは\n長くは続きませんでした。');
}}]});

/* ───────── 第5章 ───────── */
NK.SHO({no:5,t:'12の ティタンと かいりきの こ§12のティタンと怪力の子',nm:{hyou:'ブロンテス',ginge:'ステロペス',ushi:'アルゲス',chashiro:'コットス',abi:'ブリアレオス',kijishiro:'ギュゲス'},kigae:k=>{},music:MU,Q:[
['だい1もん。\nティタンの きょうだいは、\nなんにん？§第1問。\nティタンのきょうだいは、\n何人？',['3にん§3人','12にん§12人','50にん§50人'],1,'せいかい！ おとこのこ 6にん、\nおんなのこ 6にんだよ。§正解！男の子6人、\n女の子6人だよ。'],
['だい2もん。\nキュクロプスの めは、\nいくつ？§第2問。\nキュクロプスの目は、\nいくつ？',['ひとつ§一つ','みっつ§三つ','100こ§100個'],0,'せいかい！ おでこの まんなかに、\nまるい めが ひとつ。§正解！おでこの真ん中に、\n丸い目が一つ。'],
['だい3もん。\nウラノスは、うまれた こを\nどうした？§第3問。\nウラノスは、生まれた子を\nどうした？',['たびに だした§旅に出した','かわいがった','だいちの おくに かくした§大地の奥に隠した'],2,'せいかい！ だから ガイアは、\nおなかが くるしくて\nかなしんだんだ。§正解！だからガイアは、\nおなかが苦しくて\n悲しんだんだ。']],
R:{d:[['巨神','きょしん'],'たち'],w:SHI,i:'ガイアと ウラノスから、12にんの ティタン、ひとつめの キュクロプス 3にん、100ぽんの てを もつ 3にんが うまれた。ウラノスは こどもたちを きらい、だいちの おくに かくして しまった。§ガイアとウラノスから、12人のティタン、一つ目のキュクロプス3人、100本の手を持つ3人が生まれた。ウラノスは子どもたちをきらい、大地の奥に隠してしまった。',s:KOTO,L:['12にんの なまえ：オケアノス、コイオス、クレイオス、ヒュペリオン、イアペトス、クロノス、テイア、レア、テミス、ムネモシュネ、ポイベ、テテュス。§12人の名前：オケアノス、コイオス、クレイオス、ヒュペリオン、イアペトス、クロノス、テイア、レア、テミス、ムネモシュネ、ポイベ、テテュス。','「ティタン」は えいごで「タイタン」。「とても おおきい」と いう いみで つかわれる。§「ティタン」は英語で「タイタン」。「とても大きい」という意味で使われる。','キュクロプスの なまえは、かみなりの おとや ひかりを あらわす。§キュクロプスの名前は、雷の音や光を表す。','100ぽんの てと 50の あたまを もつ 3にんは、のちに おおきな たたかいで かつやくする。§100本の手と50の頭を持つ3人は、のちに大きな戦いで活躍する。']},
G:{n:'かみさま あわせ§神様合わせ'},P:[
{n:'12にんの きょうだい§12人のきょうだい',async f(){
await enter('hara9',[['mike',-.75,2.8,.3,0,.84],['kuro',.75,2.8,-.3,0,.84]]);
await read('ガイアと ウラノスに、\n12にんの こどもが うまれました。\n「ティタン」と よばれます。§ガイアとウラノスに、\n12人の子どもが生まれました。\n「ティタン」と呼ばれます。');
const N=[['オケアノス','#8391a6'],['コイオス','#8a8a92'],['クレイオス','#a58a66'],['ヒュペリオン','#e8b070'],['イアペトス','#6a5a50'],['クロノス','#e09a50'],['テイア','#f0e4c8'],['レア','#f8f4ee'],['テミス','#c3aeb4'],['ムネモシュネ','#b8bcc8'],['ポイベ','#f4dca0'],['テテュス','#9ab4c8']],E={0:'オケアノス。\nせかいを ぐるりと かこむ、\nおおきな かわの かみ。§オケアノス。\n世界をぐるりと囲む、\n大きな川の神。',3:'ヒュペリオン。\nたいようと つきと あけぼのの\nおとうさんに なります。§ヒュペリオン。\n太陽と月とあけぼのの\nお父さんになります。',5:'クロノス。\nすえっこで、いちばん\nずるがしこい こ。§クロノス。\n末っ子で、一番\nずる賢い子。',7:'レア。\nのちに、ゼウスの\nおかあさんに なります。§レア。\nのちに、ゼウスの\nお母さんになります。',9:'ムネモシュネ。「きおく」の めがみ。\n9にんの ムーサの\nおかあさんに なります。§ムネモシュネ。「記憶」の女神。\n9人のムーサの\nお母さんになります。'};
await keizu(N.map(([n,k],i)=>[n,[k],145+(i%4)*250,95+Math.floor(i/4)*232,E[i]]),[],'ひかった わの ところを さわって、\nなまえを しろう。\n（あと {n}にん）§光った輪の所をさわって、\n名前を知ろう。\n（あと{n}人）');
await say('mike','おとこのこが 6にん、\nおんなのこが 6にん。\nにぎやかねえ。§男の子が6人、\n女の子が6人。\nにぎやかねえ。',{f:'happy'});
}},
{n:'すえっこ クロノス§末っ子クロノス',async f(){
await enter('hara9',[['chatora',-1.15,3.0,.3,0,.86],['shiro',1.15,3.0,-.3,0,.84]]);
await say('chatora','わいが クロノスや。\nすえっこやけど、\nあたまは いちばん きれるで。§わいがクロノスや。\n末っ子やけど、\n頭は一番切れるで。',{f:'happy'});
await say('shiro','わたしは レア。\n……クロノス、また\nつまみぐいしたでしょう。§わたしはレア。\n……クロノス、また\nつまみ食いしたでしょう。',{f:'flat'});
const A=[B.sakana('kin',.62),B.sakana('gin',.62),B.sakana('nibo',.62)].map(f=>{const g=new T.Group();f.position.y=.28;f.rotation.z=.1;g.add(f);return HM.keep(g)});
await mono8(A,'クロノスの まえの さかなを\nさわると……。\n（あと {n}ひき）§クロノスの前の魚を\nさわると……。\n（あと{n}匹）',[async()=>{await say('chatora','ぱくっ。§ぱくっ。',{f:'happy'})},async()=>{await say('chatora','ごっくん。§ごっくん。',{f:'happy'})},async()=>{await say('chatora','まるのみが いちばん\nうまいんや！§丸飲みが一番\nうまいんや！',{f:'happy',k:'big'})}],{to:[-1.05,.75,3.5,.05],g:1.2});
await read('なんでも まるのみ する クロノス。\nこの くせが、のちに\nたいへんな ことに なります。§何でも丸飲みするクロノス。\nこのくせが、のちに\n大変なことになります。');
await say('chatora','……とうちゃんの ウラノスは、\nどうも すかんのや。§……とうちゃんのウラノスは、\nどうも好かんのや。',{f:'angry'});
}},
{n:'ひとつめの かじやさん§一つ目の鍛冶屋さん',async f(){
await enter('horaana',[['hyou',-1.45,2.8,.3,0,.82],['ginge',0,2.6,0,0,.82],['ushi',1.45,2.8,-.3,0,.82]]);B.light({...B.LT.hikari,bg:'#2a1c14'},0);
await read('つぎに うまれたのは、\nひとつめの きょじん、\nキュクロプスの 3きょうだい。§次に生まれたのは、\n一つ目の巨人、\nキュクロプスの3きょうだい。');
await say('hyou','ブロンテス！\n「かみなりの おと」だ！§ブロンテス！\n「雷の音」だ！',{f:'happy'});await say('ginge','ステロペス！\n「いなびかり」だ！§ステロペス！\n「稲光」だ！',{f:'happy'});await say('ushi','アルゲス！\n「まぶしい ひかり」だ！§アルゲス！\n「まぶしい光」だ！',{f:'happy'});
const k=B.kanatoko(1.35),h=B.kanazuchi(1.15);await mado(k,0,.03,4.0,1.35);deru(h,.55,.75,4.15,1.15);h.rotation.z=-.7;let z=null;
await tap8(()=>V(0,.6,4.1),4,'かなとこを さわって、\nトンカン きたえよう！\n（あと {n}かい）§かなとこをさわって、\nトンカン鍛えよう！\n（あと{n}回）',[],async i=>{await tween(.13,v=>h.rotation.z=-.7+1.35*v);sfx('clang');burst(0,.75,4.2,16+i*5,['#ffe04a','#fff','#ffa030']);if(!z){z=B.inazuma(1);add(z,0,.55,4.05);z.scale.setScalar(.3)}z.scale.setScalar(.3+.22*(i+1));await tween(.2,v=>h.rotation.z=.65-1.35*v)});
sfx('boom');mina(['hyou','ginge','ushi'],'happy',.25);burst(0,1.3,4.1,50,['#ffe04a','#fff']);
await read('ちからも わざも じまんの 3にん。\nかみなりを つくれるのは、\nかれらだけです。§力も技も自慢の3人。\n雷を作れるのは、\n彼らだけです。');
}},
{n:'100ぽんの て§100本の手',async f(){
await enter('horaana',[['chashiro',-1.6,2.7,.2,0,.74],['abi',0,2.9,0,0,.80],['kijishiro',1.6,2.7,-.2,0,.74]]);B.light({...B.LT.hikari,bg:'#2a1c14'},0);
await read('そして さいごの 3にん。\nかたから 100ぽんの て、\nうえには 50の あたま！§そして最後の3人。\n肩から100本の手、\n上には50の頭！');
await say('abi','おれは ブリアレオス。\n……あくしゅ、する？§おれはブリアレオス。\n……握手、する？',{f:'happy'});
await tap8(()=>V(0,1.0,3.3),3,'たくさんの てと あくしゅ しよう！\n（あと {n}かい）§たくさんの手と握手しよう！\n（あと{n}回）',[],async i=>{sfx('mochi');hop(['abi','chashiro','kijishiro'][i],.2);burst(0,1.3,3.4,14,HC);await read(['10かい……20かい……§10回……20回……','50かい……60かい……§50回……60回……','ひゃあ、100かい！\nうでが ぱんぱんです。§ひゃあ、100回！\n腕がぱんぱんです。'][i])});
await say('chashiro','コットスだ。てぶくろが\n100まい いるのが\nなやみだ。§コットスだ。手袋が\n100枚いるのが\n悩みだ。',{f:'flat'});
await say('kijishiro','ギュゲスです。\nかくれんぼは、いつも\nすぐ みつかります。§ギュゲスです。\nかくれんぼは、いつも\nすぐ見つかります。',{f:'sad'});
await read('こわい みためですが、\nこころの まっすぐな\n3にんでした。§こわい見た目ですが、\n心のまっすぐな\n3人でした。');
}},
{n:'かくされた こども§隠された子ども',async f(){
await enter('horaana',[['abi',-1.2,2.8,.2,0,.70],['ushi',.1,2.7,0,0,.72],['hyou',1.3,2.8,-.2,0,.72]]);
await read('ところが、おとうさんの ウラノスは\nこの こたちを みて\nかおを しかめました。§ところが、お父さんのウラノスは\nこの子たちを見て\n顔をしかめました。');
await read('ウラノス「おそろしい やつらだ。\nにどと、ひかりの ある ところへ\nだすものか！」§ウラノス「恐ろしいやつらだ。\n二度と、光のある所へ\n出すものか！」');
const d=new T.Group();me(new T.DodecahedronGeometry(1.25,1),mt('#6a5444',{roughness:1,flatShading:true}),d,0,1.2,0).scale.set(1.5,1,.55);for(const[x,y,s]of[[-1.3,.5,.6],[1.35,.55,.65],[0,.35,.5]])me(new T.DodecahedronGeometry(s,0),mt('#5a4638',{roughness:1,flatShading:true}),d,x,y,.35);add(d,0,3.9,3.75);
face('sad','abi','ushi','hyou');
guide('いわが おりて くる……。\nゆびを したへ うごかして、\nおはなしを すすめよう。§岩が下りてくる……。\n指を下へ動かして、\nお話を進めよう。');
await hiku(()=>V(0,2.6,3.8),'down',v=>{d.position.y=mix(3.9,.0,v);if(v>.55&&!d.z9){d.z9=1;B.light({...B.LT.ana9,hi:.35,ki:.35},1)}},{len:.42,sp:.30,sfx:'gon',n:4});
sfx('boom');burst(0,.5,4.2,30,['#a89080','#6a5444']);
await read('うまれた こどもたちは、\nだいちの おくに\nとじこめられて しまいました。§生まれた子どもたちは、\n大地の奥に\n閉じこめられてしまいました。');
await read('「だして……」\n「くらいよ……」§「出して……」\n「暗いよ……」');
}},
{n:'ガイアの なみだ§ガイアの涙',async f(){
await enter('hosora9',[['mike',0,2.8,0,0,.90]]);
await say('mike','いたい……くるしい……。\nわたしの なかで、\nこどもたちが ないて いる。§痛い……苦しい……。\nわたしの中で、\n子どもたちが泣いている。',{f:'sad'});
await tap8(()=>V(0,.7,3.3),3,'ガイアの せなかを、\nなでて あげよう。\n（あと {n}かい）§ガイアの背中を、\nなでてあげよう。\n（あと{n}回）',[],async i=>{sfx('purr',.8);burst(0,1.0,3.3,8,['#a8d880','#fff']);await tween(.5,v=>c.mike.tiltG.rotation.z=.06*S(v*PI*2))});
await say('mike','ありがとう……。\nもう、なくのは やめるわ。§ありがとう……。\nもう、泣くのはやめるわ。',{f:'normal'});
await say('mike','こどもたちを たすける。\nそのためなら、\nなんだって する！§子どもたちを助ける。\nそのためなら、\n何だってする！',{f:'hunt',k:'big'});
await read('ガイアは、ちの そこから\nはいいろの かたい いしを\nとりだしました。§ガイアは、地の底から\n灰色のかたい石を\n取り出しました。');
await read('それで つくったのは、\nギザギザの はを もつ、\nおおきな かま……。§それで作ったのは、\nギザギザの刃を持つ、\n大きな鎌……。');
await read('だれが、これを てに するのか。\nだい2まく「ウラノスと クロノス」へ\nつづきます。§だれが、これを手にするのか。\n第二幕「ウラノスとクロノス」へ\n続きます。');
}}]});
}
