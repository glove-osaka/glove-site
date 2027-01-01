/* 神統記 第3幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',shinden10:'tategoto',herikon:'tategoto',herikonyo:'yoru7',kaosu:'yami9',daichi9:'daichi',taruta:'yami9',yakatayo:'yoru7',yakatahi:'daichi',yoruno:'yoru7',hara9:'daichi',hosora9:'yoru7',umi10:'daichi',horaana:'kyojin',umisoko:'umi7',kaigan:'tategoto',akebono:'tategoto',okyu:'kyojin',kureta:'yami9',orympo:'daichi',senjo:'kyojin',yomi:'yami9',iwayama:'yami9',murag:'tategoto',hanano:'tategoto',kareno:'yami9',kin9:'daichi'};let c;HM.onset(()=>{c=H.c});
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
const ue=(L,v)=>L.forEach(n=>c[n].pose({alx:v?-2.75:0,arx:v?-2.75:0,alz:v?.25:0,arz:v?-.25:0})),hiro=()=>shot({x:0,y:1.9,z:2.4,w:5.7,h:4.9,pitch:.17,yaw:0},.9),harau0=(p,d,n,f)=>harau(p,d,n,i=>f(i-1));
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話です。せりふは作りました。',SHI='ヘシオドスの し「しんとうき」§ヘシオドスの詩『神統記』',SHI2='ヘシオドスの し「しごとと ひ」§ヘシオドスの詩『仕事と日』',SHI3='むかしの うた「デメテルさんか」§昔の歌『デメテル讃歌』';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第13章 ── */
NK.SHO({no:13,t:"たいようと つきと あけぼの§太陽と月とあけぼの",nm:{gin:"オケアノス",kinme:"ヘリオス",siam:"セレネ",lilac:"エオス",usumike:"ステュクス",cream:"ニケ",boss:"ゼウス"},kigae:k=>{HM.kigae('kinme','heri',HM.IS.heri);HM.kigae('siam','sere',HM.IS.sere);HM.kigae('lilac','eos',HM.IS.eos);HM.kigae('usumike','styx',HM.IS.styx);HM.kigae('cream','nike',HM.IS.nike);HM.kigae('gin','pose',HM.IS.pose);},music:MU,Q:[["だい1もん。\nたいようの かみの なまえは？§第1問。\n太陽の神の名前は？",["ヘリオス","セレネ","エオス"],0,"せいかい！ セレネは つき、\nエオスは あけぼの だよ。§正解！セレネは月、\nエオスはあけぼのだよ。"],["だい2もん。\nオケアノスの むすめは、\nなんにん いる？§第2問。\nオケアノスの娘は、\n何人いる？",["50にん§50人","3000にん§3000人","12にん§12人"],1,"せいかい！ かわの かみに なった むすこも、\nおなじ くらい いるんだって。§正解！川の神になった息子も、\n同じくらいいるんだって。"],["だい3もん。\nかみがみが ちかいに つかう\nみずは？§第3問。\n神々が誓いに使う\n水は？",["ナイルの みず§ナイルの水","あまみず§雨水","ステュクスの みず§ステュクスの水"],2,"せいかい！ うそを つくと、かみさまでも\n1ねん いきが できなく なるよ。§正解！嘘をつくと、神様でも\n1年息ができなくなるよ。"]],
R:{d:[['太陽','たいよう'],'・',['月','つき'],'・あけぼの'],w:SHI,i:"ティタンたちにも こどもが うまれた。オケアノスの むすめ 3000にん、たいようの ヘリオス、つきの セレネ、あけぼのの エオス。かわの めがみ ステュクスは、かみがみの ちかいの みずに なる。§ティタンたちにも子どもが生まれた。オケアノスの娘3000人、太陽のヘリオス、月のセレネ、あけぼののエオス。川の女神ステュクスは、神々の誓いの水になる。",s:KOTO,L:["ステュクスの こども「ニケ」は しょうりの めがみ。えいごの よみかたは「ナイキ」。§ステュクスの子ども「ニケ」は勝利の女神。英語の読み方は「ナイキ」。","たいようの 「ヘリオス」から、ヘリウムと いう ガスの なまえが できた。§太陽の「ヘリオス」から、ヘリウムというガスの名前ができた。","ちかいを やぶった かみは、1ねん ねむりつづけ、9ねん なかまはずれに なる。§誓いを破った神は、1年眠り続け、9年仲間はずれになる。"]},G:{n:"ほしを じゅんばんに§星を順番に"},P:[
{n:"かわの こどもたち§川の子どもたち",async f(){
await enter('umi10',[['gin',0,2.8,0,0,.88]]);
await read("おおきな かわの かみ オケアノスに、\nたくさんの こどもが\nうまれました。§大きな川の神オケアノスに、\nたくさんの子どもが\n生まれました。");
await Ka(['ナイル','スカマン\nドロス','アルペ\nイオス'],'かわの なまえを みよう。§川の名前を見よう。',['エジプトの ナイルがわも、|オケアノスの むすこです。§エジプトのナイル川も、|オケアノスの息子です。','トロイアの まちの そばを|ながれる かわです。§トロイアの町のそばを|流れる川です。','オリンピックが はじまった|まちの かわです。§オリンピックが始まった|町の川です。'],{w:1.15});
await say('gin',"むすめは 3000にん。\nいずみや いけに すんで、\nこどもを まもって おる。§娘は3000人。\n泉や池に住んで、\n子どもを守っておる。",{f:'happy'});
await say('gin',"たんじょうびが まいにち\n8かいくらい あるのじゃ。§誕生日が毎日\n8回くらいあるのじゃ。",{f:'flat'});
}},
{n:"ひかりの 3きょうだい§光の三きょうだい",async f(){
await enter('akebono',[['kinme',0,2.7,0,0,.86],['siam',-1.45,2.9,.3,0,.80],['lilac',1.45,2.9,-.3,0,.80]]);
await say('kinme',"たいようの ヘリオス！\nまいにち そらを はしるぞ！§太陽のヘリオス！\n毎日空を走るぞ！",{f:'happy'});
await say('siam',"つきの セレネ。\nよるの みちを てらします。§月のセレネ。\n夜の道を照らします。",{f:'normal'});
await say('lilac',"あけぼのの エオスよ。\nばらいろの ゆびで、\nあさの とびらを あけるの。§あけぼののエオスよ。\nばら色の指で、\n朝の扉を開けるの。",{f:'happy'});
await Mo([P8([B.taiyo(.28),0,.42]),P8([B.tsuki8(.28),0,.42]),B.bara(1.3)],'ひかりの しるしを さわろう。§光のしるしをさわろう。',['ヘリオスは、せかいの ことを|ぜんぶ みて います。§ヘリオスは、世界のことを|全部見ています。','セレネの ばしゃは、|ぎんいろに かがやきます。§セレネの馬車は、|銀色に輝きます。','エオスの なみだは、|あさつゆに なると いいます。§エオスの涙は、|朝露になるといいます。']);
}},
{n:"たいようの ばしゃ§太陽の馬車",async f(){
await enter('akebono',[['kinme',-2,3,0,0,.62]]);
const b=B.basha(1.15);add(b,-2.0,.05,2.9);No(b,[['kinme',-.02,.36,0]]);b.uma=b.b.x9.uma;
await say('kinme',"さあ、いくぞ！\nしっかり つかまれ！§さあ、行くぞ！\nしっかりつかまれ！",{f:'happy',k:'big'});
await Hi('right',[0,1.4,3.1],'ゆびを みぎへ うごかして、|ばしゃを はしらせよう！§指を右へ動かして、|馬車を走らせよう！',v=>{const a=PI*(1-v);b.position.set(1.75*Co(a),.05+2.0*S(a),mix(2.9,2.3,S(a)));b.rotation.z=.35*Co(a)},{len:.55,sp:.26});
sfx('chime');Ba(1.7,.8,3,30);
await read("ひがしの はてから にしの はてへ。\nよるは きんの さかずきに のって、\nひがしへ かえるそうです。§東の果てから西の果てへ。\n夜は金の杯に乗って、\n東へ帰るそうです。");
await say('kinme',"……かえりは、ほとんど\nねて おる。§……帰りは、ほとんど\n寝ておる。",{f:'flat'});
}},
{n:"かぜと ほし§風と星",async f(){
await enter('hosora9',[['lilac',0,2.8,0,0,.86]]);
await say('lilac',"わたしの こどもは、\nかぜたちと ほしたちよ。§わたしの子どもは、\n風たちと星たちよ。",{f:'happy'});
const A=[['#f8d0b0',-1.5],['#b0e0f0',0],['#c8f0b8',1.5]].map(([k,x],i)=>{const o=Pu(B.kumo9(1.2,k),x,.5,4.0,1.2,i*.1);Yu(o,.5,.07,2+i*.3);return o});await wait(.4);
await ten8(A,ato('かぜを さわって、|ふかせよう！§風をさわって、|吹かせよう！','つ','つ'),async(p,i)=>{sfx('whoosh');tween(1.0,v=>{p.p.position.x+=.05;p.p.scale.setScalar(1.2*(1-v)+.01)});await read(br(['ノトス。みなみから くる、|あめを はこぶ かぜ。§ノトス。南から来る、|雨を運ぶ風。','ボレアス。きたから くる、|つめたい かぜ。§ボレアス。北から来る、|冷たい風。','ゼピュロス。にしから くる、|やさしい はるの かぜ。§ゼピュロス。西から来る、|やさしい春の風。'][p.i]))});
const H=[...Array(7)].map((_,i)=>{const o=Pu(B.hoshi9(.14),-2+.66*i,2.2+.7*S(i*1.9),2.2,1,i*.05);wait(.5+i*.15).then(()=>o.tomosu(1));return o});await wait(1.4);
await read("そして さいごに、\nあけの みょうじょうと、\nそらの ほしが うまれました。§そして最後に、\n明けの明星と、\n空の星が生まれました。");
}},
{n:"ちかいの みず§誓いの水",async f(){
await enter('yomi',[['usumike',-1.1,2.9,.3,0,.86],['cream',1.1,3.0,-.3,0,.64]]);
await say('usumike',"わたしは ステュクス。\nめいかいを ながれる\nかわの めがみ。§わたしはステュクス。\n冥界を流れる\n川の女神。",{f:'normal'});
await say('cream',"むすめの ニケ！\n「しょうり」だよ！§娘のニケ！\n「勝利」だよ！",{f:'happy'});
await maki8('ちかいます§誓います',1.9);
await say('usumike',"わたしの みずに かけて\nちかった ことは、かみがみでも\nやぶれません。§わたしの水にかけて\n誓ったことは、神々でも\n破れません。",{f:'normal'});
await Ta([0,.3,4.4],3,'ちかいの みずを さわろう。§誓いの水をさわろう。',async i=>{splash((i-1)*.9,4.3,.7);await wait(.4)});
await read("うそを ついた かみは、\n1ねん いきも できず、\n9ねん なかまはずれに なります。§嘘をついた神は、\n1年息もできず、\n9年仲間はずれになります。");
await say('cream',"……うそは やめよう。§……嘘はやめよう。",{f:'shock'});
}}]});

/* ── 第14章 ── */
NK.SHO({no:14,t:"こを のみこむ おうさま§子を飲みこむ王様",nm:{cream:"ヘスティア",koge:"デメテル",usumike:"ヘラ",kemuri:"ハデス",saba:"ポセイドン"},kigae:k=>{HM.kigae('cream','hesu',HM.IS.hesu);HM.kigae('koge','deme',HM.IS.deme);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('saba','pose',HM.IS.pose);},music:MU,Q:[["だい1もん。\nクロノスは、なぜ こどもを\nのみこんだ？§第1問。\nクロノスは、なぜ子どもを\n飲みこんだ？",["おなかが すいたから§おなかがすいたから","おうの ばしょを\nとられるのが こわいから§王の座を\n取られるのがこわいから","きらいだから§きらいだから"],1,"せいかい！ 「じぶんの こに たおされる」と\nよげんされたんだ。§正解！「自分の子に倒される」と\n予言されたんだ。"],["だい2もん。\nさいしょに うまれた こは？§第2問。\n最初に生まれた子は？",["ゼウス","ハデス","ヘスティア"],2,"せいかい！ かまどの めがみ だよ。\nちょうじょ なんだ。§正解！かまどの女神だよ。\n長女なんだ。"],["だい3もん。\nレアは だれに そうだんした？§第3問。\nレアはだれに相談した？",["りょうしんの ガイアと ウラノス§両親のガイアとウラノス","ムーサ","ヘリオス"],0,"せいかい！ おじいちゃんと おばあちゃんが、\nまごを まもるんだね。§正解！おじいちゃんとおばあちゃんが、\n孫を守るんだね。"]],
R:{d:['クロノスの ',['恐','おそ'],'れ'],w:SHI,i:"クロノスは「じぶんの こに たおされる」と いう よげんを おそれ、うまれた こを つぎつぎに のみこんだ。ヘスティア、デメテル、ヘラ、ハデス、ポセイドン。レアは つぎの こを まもろうと きめた。§クロノスは「自分の子に倒される」という予言を恐れ、生まれた子を次々に飲みこんだ。ヘスティア、デメテル、ヘラ、ハデス、ポセイドン。レアは次の子を守ろうと決めた。",s:KOTO,L:["のみこまれた こたちは かみなので しなず、おなかの なかで おおきく なった。§飲みこまれた子たちは神なので死なず、おなかの中で大きくなった。","「とき」を あらわす クロノスと なまえが にて いるが、もとは べつの かみ。§「時」を表すクロノスと名前が似ているが、元は別の神。","ローマでは「サトゥルヌス」。どせいと、どようびの えいごの もと。§ローマでは「サトゥルヌス」。土星と、土曜日の英語の元。"]},G:{n:"いしは どれ？§石はどれ？"},P:[
{n:"こわい よげん§こわい予言",async f(){
await enter('okyu',[['chatora',0,2.6,0,0,.88]]);
await say('chatora',"おうさまは ええなあ。\nさかなも たべほうだいや。§王様はええなあ。\n魚も食べ放題や。",{f:'flat'});
L9('ana9','#1a1020',1);sfx('boom');
await read("そこへ、ガイアと ウラノスの\nこえが ひびきました。§そこへ、ガイアとウラノスの\n声がひびきました。");
await maki8('じぶんの こに\nたおされる§自分の子に\n倒される',2.1,'ゆびを みぎへ うごかして、\nよげんを ひらこう。§指を右へ動かして、\n予言を開こう。');
await say('chatora',"な、なんやて！？§な、なんやて！？",{f:'shock',k:'big'});
await say('chatora',"わいが とうちゃんに したことを、\nこんどは わいが\nされるんか……。§わいがとうちゃんにしたことを、\n今度はわいが\nされるんか……。",{f:'sad'});
}},
{n:"まるのみの くせ§丸飲みのくせ",async f(){
await enter('okyu',[['chatora',-.9,2.7,.2,0,.88],['shiro',1.1,2.9,-.3,0,.82]]);
await say('shiro',"あなた、みて。\nかわいい おんなのこよ。\nなまえは ヘスティア。§あなた、見て。\nかわいい女の子よ。\n名前はヘスティア。",{f:'happy'});
await say('chatora',"（この こが、おおきく なったら\nわいを たおす……）§（この子が、大きくなったら\nわいを倒す……）",{f:'wide',k:'omou'});
const b=await De(B.akago(1,'#f4f0ea','#fff','#f0c8a0'),.25,.05,4.0,1);
await read("クロノスは くちを\nおおきく あけました。§クロノスは口を\n大きく開けました。");
c.chatora.P.mouth=.9;await Ta(()=>b.position.clone().add(V(0,.4,0)),1,'……さわると、どう なる？§……さわると、どうなる？',async()=>{sfx('mochi');const h=c.chatora.headPos(0);tween(.5,v=>b.scale.setScalar(1-.85*v));await fly(b,h.x,h.y-.1,h.z+.3,.5,.5);b.visible=false});c.chatora.P.mouth=0;
await say('chatora',"ごっくん。§ごっくん。",{f:'flat',k:'big'});
await say('shiro',"クロノス！？\nなんて ことを！！§クロノス！？\nなんてことを！！",{f:'shock',k:'big'});
}},
{n:"つぎも、その つぎも§次も、その次も",async f(){
await enter('okyu',[['chatora',0,2.7,0,0,.90],['shiro',-1.9,3.0,.5,0,.74]]);
await read("つぎの こも、その つぎの こも、\nクロノスは のみこみました。§次の子も、その次の子も、\nクロノスは飲みこみました。");
const A=[['#e8d070',-1.5],['#8ad0b8',-.5],['#5a4a70',.5],['#7ac0e0',1.5]].map(([k,x],i)=>Pu(B.akago(.85,['#6a4a3a','#e8e4e0','#3a3038','#8a8a92'][i],'#fff',k),x,.05,4.15,.85,i*.1));await wait(.5);
await ten8(A,ato('なまえを しらべよう。§名前を調べよう。','にん','人'),async(p,i)=>{await read(br(['デメテル。|みのりの めがみに なる こ。§デメテル。|実りの女神になる子。','ヘラ。|けっこんの めがみに なる こ。§ヘラ。|結婚の女神になる子。','ハデス。|めいかいの おうに なる こ。§ハデス。|冥界の王になる子。','ポセイドン。|うみの おうに なる こ。§ポセイドン。|海の王になる子。'][p.i]));sfx('mochi');const o=p.p,h=c.chatora.headPos(0);tween(.5,v=>o.scale.setScalar(.85*(1-.85*v)));await fly(o,h.x,h.y-.1,h.z+.3,.5,.45);o.visible=false;tween(.3,v=>c.chatora.sc=.90+.03*(i+v))});
await say('chatora',"げっぷ……。\nおなかが おもい。\nむねも おもい。§げっぷ……。\nおなかが重い。\n胸も重い。",{f:'sad'});
}},
{n:"おなかの なか§おなかの中",async f(){
await enter('horaana',[['cream',-1.9,3.1,.4,0,.58],['koge',-.95,2.8,.2,0,.72],['usumike',0,2.9,0,0,.72],['kemuri',.95,2.8,-.2,0,.72],['saba',1.9,3.0,-.4,0,.72]]);
await read("でも、かみさまは しにません。\n5にんは おなかの なかで\nおおきく なって いました。§でも、神様は死にません。\n5人はおなかの中で\n大きくなっていました。");
await say('koge',"くらいわねえ。\nムギも そだたないわ。§暗いわねえ。\n麦も育たないわ。",{f:'sad'});
await say('saba',"うみは どこだ！\nここ、いぶくろの みずしか\nないぞ！§海はどこだ！\nここ、胃袋の水しか\nないぞ！",{f:'angry'});
await say('kemuri',"……わたしは、くらいの\nきらいじゃ ない。§……わたしは、暗いの\nきらいじゃない。",{f:'happy'});
await Ta([-1.9,.7,3.6],3,'ヘスティアを さわって、|ひを ともそう。§ヘスティアをさわって、|火をともそう。',async i=>{sfx('lamp',i*2);if(!i){const f=B.hi9(.9);Pu(f,-1.0,.03,4.1,.9)}Ba(-1.0,.6,4.2,12,['#ffb040','#fff'])});
await say('cream',"みんな、あたたまって。\nきっと だれかが、\nたすけに きて くれるわ。§みんな、温まって。\nきっとだれかが、\n助けに来てくれるわ。",{f:'happy'});
}},
{n:"レアの けっしん§レアの決心",async f(){
await enter('hosora9',[['shiro',0,3.0,0,0,.86],['mike',-1.5,2.8,.4,0,.80],['kuro',1.5,2.3,-.3,1.3,.78]]);
Uk('kuro',1.3);
await say('shiro',"おかあさま、おとうさま。\nもう すぐ、つぎの こが うまれます。\nどうか、ちえを かして。§お母さま、お父さま。\nもうすぐ、次の子が生まれます。\nどうか、知恵を貸して。",{f:'sad'});
await say('mike',"とおい クレタの しまへ\nおゆきなさい。\nわたしが あずかります。§遠いクレタの島へ\nお行きなさい。\nわたしが預かります。",{f:'normal'});
await say('kuro',"クロノスには、\nこれを のませるが よい。§クロノスには、\nこれを飲ませるがよい。",{f:'normal'});
const s=await De(B.iwa9(.8,'#9a948a'),0,.03,4.1,.8);
await say('shiro',"……いし？§……石？",{f:'wide'});
await Ta([0,.4,4.1],2,'いしを さわって、|うぶぎを きせよう！§石をさわって、|産着を着せよう！',async i=>{sfx('ribbon');Ba(0,.5,4.2,20,['#fff','#f8c8d4']);if(i===1){s.visible=false;const a=B.ishiA(1.2);Pu(a,0,.03,4.1,1.2)}});
await say('shiro',"……まあ。\nちょっと かわいい。§……まあ。\nちょっとかわいい。",{f:'happy'});
}}]});

/* ── 第15章 ── */
NK.SHO({no:15,t:"クレタの ほらあな§クレタのほら穴",nm:{tare:"ゼウス",usumike:"アマルテイア",hyou:"クレス",ginge:"クレス",ushi:"クレス"},kigae:k=>{HM.kigae('tare','zeusK',HM.IS.zeusK);HM.kigae('usumike','meti',HM.IS.meti);HM.kigae('hyou','kuretes',HM.IS.kuretes);HM.kigae('ginge','kuretes',HM.IS.kuretes);HM.kigae('ushi','kuretes',HM.IS.kuretes);},music:MU,Q:[["だい1もん。\nゼウスが そだった しまは？§第1問。\nゼウスが育った島は？",["クレタ","キュプロス","キュテラ"],0,"せいかい！ やまの ふかい ほらあなに\nかくされたんだよ。§正解！山の深いほら穴に\n隠されたんだよ。"],["だい2もん。\nクロノスが ゼウスの かわりに\nのみこんだのは？§第2問。\nクロノスがゼウスの代わりに\n飲みこんだのは？",["おもち","さかな§魚","うぶぎを きせた いし§産着を着せた石"],2,"せいかい！ よほど あわてて\nいたんだね。§正解！よほど慌てて\nいたんだね。"],["だい3もん。\nあかちゃんの なきごえを\nかくしたのは？§第3問。\n赤ちゃんの泣き声を\n隠したのは？",["かみなり§雷","たてを ならす おと§盾を鳴らす音","こもりうた§子守歌"],1,"せいかい！ クレスたちが、やりで\nたてを たたいたんだ。§正解！クレスたちが、槍で\n盾をたたいたんだ。"]],
R:{d:['ゼウスの ',['誕生','たんじょう']],w:SHI,i:"レアは クレタの しまで すえっこの ゼウスを うみ、ガイアが ほらあなに かくした。クロノスには うぶぎを きせた いしを わたし、クロノスは それを のみこんだ。ゼウスは すくすく そだった。§レアはクレタの島で末っ子のゼウスを産み、ガイアがほら穴に隠した。クロノスには産着を着せた石を渡し、クロノスはそれを飲みこんだ。ゼウスはすくすく育った。",s:KOTO,L:["ヤギの ちちや ハチミツ、たてを ならす クレスたちの はなしは、あとの じだいの ほんに ある。§ヤギの乳や蜂蜜、盾を鳴らすクレスたちの話は、後の時代の本にある。","クレタの しまには「ゼウスの ほらあな」と よばれる どうくつが いまも ある。§クレタの島には「ゼウスのほら穴」と呼ばれる洞窟が今もある。","ヤギの アマルテイアの つのは「ゆたかさの つの」と よばれ、たべものが あふれでると いう。§ヤギのアマルテイアの角は「豊かさの角」と呼ばれ、食べ物があふれ出るという。"]},G:{n:"たてを ならせ§盾を鳴らせ"},P:[
{n:"よなかの たび§夜中の旅",async f(){
await enter('hosora9',[['shiro',-1.8,3.0,.6,0,.84]]);
await read("まよなか。レアは だれにも\nみつからないように、\nクレタの しまへ いそぎました。§真夜中。レアはだれにも\n見つからないように、\nクレタの島へ急ぎました。");
const g=[...Array(3)].map((_,i)=>{const o=B.oribu(1);add(o,-.9+1.3*i,.0,3.9);return o});
await Ha('right',3,[0,.9,4.1],'ゆびを みぎへ はらって、|こっそり すすもう！§指を右へ払って、|こっそり進もう！',async i=>{sfx('soft');await c.shiro.go(-1.8+1.15*(i+1),2.9,2.2,.3)});
await say('shiro',"しーっ……。\nつきさん、すこし\nかくれて いて。§しーっ……。\n月さん、少し\n隠れていて。",{f:'normal'});
}},
{n:"ゼウスの たんじょう§ゼウスの誕生",async f(){
await enter('kureta',[['shiro',-1.3,2.9,.3,0,.84],['mike',1.3,2.8,-.3,0,.84]]);
await read("やまの ふかい ほらあなで、\nおとこのこが うまれました。§山の深いほら穴で、\n男の子が生まれました。");
const a=B.akago(1.25,'#8a7a5a','#e8d8b8','#fff4d0');await De(a,0,.05,3.8,1.25);const w=NK.glow('#ffe27a',2.2,.1);add(w,0,.8,3.5);
await Os([0,.6,3.9],1.8,'あかちゃんを ながく おさえて、|だきしめよう。§赤ちゃんを長くおさえて、|抱きしめよう。',v=>{w.material.opacity=.1+.7*v});
sfx('chime');Ba(0,1.1,3.9,50);
await read("びりびりっ！\nちいさな いなずまが はしりました。§びりびりっ！\n小さな稲妻が走りました。");
await say('shiro',"なまえは、ゼウス。§名前は、ゼウス。",{f:'happy'});
await say('mike',"わたしの だいちが、\nしっかり かくして あげる。§わたしの大地が、\nしっかり隠してあげる。",{f:'happy'});
}},
{n:"いしの あかちゃん§石の赤ちゃん",async f(){
await enter('okyu',[['chatora',.9,2.7,-.2,0,.90],['shiro',-1.1,2.9,.3,0,.84]]);
await say('chatora',"うまれたんやろ。\nはよ、わたさんかい。§生まれたんやろ。\nはよ、渡さんかい。",{f:'angry'});
await say('shiro',"（どうか、きづかないで……）§（どうか、気づかないで……）",{f:'wide',k:'omou'});
const a=await De(B.ishiA(1.15),-.35,.03,4.0,1.15);
await Ta(()=>a.position.clone().add(V(0,.4,0)),1,'いしの あかちゃんを さわって、|クロノスに わたそう！§石の赤ちゃんをさわって、|クロノスに渡そう！',async()=>{c.chatora.P.mouth=.9;sfx('whoosh');const h=c.chatora.headPos(0);tween(.6,v=>a.scale.setScalar(1.15*(1-.82*v)));await fly(a,h.x,h.y-.1,h.z+.3,.5,.6);a.visible=false;c.chatora.P.mouth=0;sfx('gon')});
await say('chatora',"ガリッ！？§ガリッ！？",{f:'shock',k:'big'});
await say('chatora',"……こんかいの こは、\nえらい かたいな。§……今回の子は、\nえらいかたいな。",{f:'flat'});
await say('shiro',"ほ、ほねが じょうぶなのよ。§ほ、骨が丈夫なのよ。",{f:'happy'});
}},
{n:"ヤギと ハチミツ§ヤギと蜂蜜",async f(){
await enter('kureta',[['tare',0,3.1,0,0,.56],['usumike',-1.6,2.8,.4,0,.80]]);
await say('usumike',"さあ、ごはんですよ。\nわたしは アマルテイア。§さあ、ごはんですよ。\nわたしはアマルテイア。",{f:'happy'});
await Mo([B.yagi(.95),B.hachiB(1.6),P8([B.tsubo(.8,'#e0a040'),0,0])],'ゼウスの ごはんを さわろう。§ゼウスのごはんをさわろう。',['ヤギの ちち。|ごくごく。§ヤギの乳。|ごくごく。','ハチが、ハチミツを|はこんで くれます。§ハチが、蜂蜜を|運んでくれます。','あまい ハチミツを|ひとなめ、ふたなめ。§甘い蜂蜜を|一なめ、二なめ。']);
await say('tare',"おかわり！§おかわり！",{f:'happy'});
sfx('find');await tween(.6,v=>c.tare.sc=.56+.10*v);Ba(0,1.0,3.4,24);
await read("ゼウスは ぐんぐん\nおおきく なります。§ゼウスはぐんぐん\n大きくなります。");
}},
{n:"ガンガン ならせ§ガンガン鳴らせ",async f(){
await enter('kureta',[['tare',0,2.5,0,0,.58],['hyou',-1.5,3.0,.4,0,.76],['ginge',0,3.5,0,0,.70],['ushi',1.5,3.0,-.4,0,.76]]);
await say('tare',"うえーーーん！！§うえーーーん！！",{f:'sad',k:'big'});
await say('hyou',"まずい！ クロノスに\nきこえて しまう！§まずい！クロノスに\n聞こえてしまう！",{f:'shock'});
await say('ginge',"クレスたい、あつまれ！\nたてを ならせ！§クレス隊、集まれ！\n盾を鳴らせ！",{f:'hunt'});
const A=[-1.2,0,1.2].map((x,i)=>Pu(B.tate(1,['#c8503a','#3a7ab0','#5a8a4a'][i]),x,.05,4.2,1,i*.1));await wait(.4);
for(let r=0;r<2;r++){const Z=A.slice();await ten8(Z,ato('たてを ガンガン ならそう！§盾をガンガン鳴らそう！','つ','つ'),async(p,i)=>{sfx('clang');hop(['hyou','ginge','ushi'][p.i],.25);Ba(p.p.position.x,.6,4.3,14,['#ffe27a','#fff']);await tween(.25,v=>p.p.rotation.z=.2*S(v*PI*3)*(1-v))})}
await say('tare',"キャッキャッ！§キャッキャッ！",{f:'happy'});
await say('ushi',"よろこんで おられる！\nもう いっきょくだ！§喜んでおられる！\nもう一曲だ！",{f:'happy'});
await read("とおくの クロノスは、\n「まつりかな？」と\nおもったそうです。§遠くのクロノスは、\n「祭かな？」と\n思ったそうです。");
}}]});

/* ── 第16章 ── */
NK.SHO({no:16,t:"はきだされた きょうだい§吐き出されたきょうだい",nm:{siam:"メティス",cream:"ヘスティア",koge:"デメテル",usumike:"ヘラ",kemuri:"ハデス",saba:"ポセイドン"},kigae:k=>{HM.kigae('siam','meti',HM.IS.meti);HM.kigae('cream','hesu',HM.IS.hesu);HM.kigae('koge','deme',HM.IS.deme);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('saba','pose',HM.IS.pose);},music:MU,Q:[["だい1もん。\nクロノスが さいしょに\nはきだしたのは？§第1問。\nクロノスが最初に\n吐き出したのは？",["ポセイドン","いし§石","さかなの ほね§魚の骨"],1,"せいかい！ さいごに のんだ ものが、\nさいしょに でたんだ。§正解！最後に飲んだ物が、\n最初に出たんだ。"],["だい2もん。\nその いしは、どこに おかれた？§第2問。\nその石は、どこに置かれた？",["デルポイ","アテナイ","クレタ"],0,"せいかい！ むかしは「ピュト」と よばれた、\nパルナッソスさんの ふもとだよ。§正解！昔は「ピュト」と呼ばれた、\nパルナッソス山のふもとだよ。"],["だい3もん。\nゼウスは なんばんめに\nうまれた こ？§第3問。\nゼウスは何番目に\n生まれた子？",["1ばんめ§1番目","3ばんめ§3番目","6ばんめ§6番目"],2,"せいかい！ でも、はきだされた じゅんなら\nいちばん うえかもね。§正解！でも、吐き出された順なら\n一番上かもね。"]],
R:{d:['きょうだいの ',['再会','さいかい']],w:SHI,i:"おおきく なった ゼウスは、ちえを つかって クロノスに のみこんだ ものを はきださせた。はじめに いしが、つづいて 5にんの きょうだいが でて きた。いしは デルポイに おかれた。§大きくなったゼウスは、知恵を使ってクロノスに飲みこんだ物を吐き出させた。はじめに石が、続いて5人のきょうだいが出てきた。石はデルポイに置かれた。",s:KOTO,L:["しでは、ガイアの ちえに クロノスが だまされたと ある。くすりを のませたのは メティスだと いう はなしは、あとの じだいの ほんから。§詩では、ガイアの知恵にクロノスがだまされたとある。薬を飲ませたのはメティスだという話は、後の時代の本から。","デルポイの いしは「オンパロス」と よばれる「せかいの おへそ」とは べつに、まいにち あぶらを そそいで たいせつに された。§デルポイの石は、「世界のおへそ」と呼ばれる石「オンパロス」とは別に、毎日油を注いで大切にされた。","6にんの きょうだいと その こどもたちが、のちに「オリュンポスの かみがみ」と よばれる。§6人のきょうだいとその子どもたちが、のちに「オリュンポスの神々」と呼ばれる。"]},G:{n:"きょうだいを うけとめよう§きょうだいを受けとめよう"},P:[
{n:"おおきく なった ゼウス§大きくなったゼウス",async f(){
await enter('herikon',[['boss',0,2.8,0,0,.90]]);
await say('boss',"わしが ゼウスや！\nおおきなったやろ！§わしがゼウスや！\n大きなったやろ！",{f:'happy',k:'big'});
await say('boss',"とじこめられた きょうだいを、\nぜんいん たすけたる！§閉じこめられたきょうだいを、\n全員助けたる！",{f:'hunt'});
await Ta([0,.9,3.2],3,'ゼウスを さわって、|ちからを ためよう！§ゼウスをさわって、|力をためよう！',async i=>{sfx('gon');hop('boss',.2+.12*i);Ba(0,1.3,3.2,16+i*10,['#ffe04a','#fff'])});
await say('boss',"（……でも、とうちゃん\nこわいらしいなあ）§（……でも、とうちゃん\nこわいらしいなあ）",{f:'sad',k:'omou'});
await say('boss',"こわないで！\nちょっと しっぽが\nふるえとるだけや！§こわないで！\nちょっとしっぽが\nふるえとるだけや！",{f:'flat'});
}},
{n:"ちえの めがみ§知恵の女神",async f(){
await enter('herikon',[['boss',-1.1,2.9,.3,0,.86],['siam',1.1,2.9,-.3,0,.84]]);
await say('siam',"わたしは メティス。\n「ちえ」の めがみです。\nちからだけでは かてませんよ。§わたしはメティス。\n「知恵」の女神です。\n力だけでは勝てませんよ。",{f:'happy'});
const t=await De(B.tsubo(1.1,'#8a6ab0'),0,.03,4.1,1.1);const H=[B.kusa7(1.2),B.hana8('#a88af0',1),B.kago9(.9,'#f0e0a0')];
const L=nara(H,1.5,4.45);L.forEach((o,i)=>o.position.x=[-1.7,1.7,1.0][i]);
await ks(L,ato('ざいりょうを つぼに いれよう！§材料をつぼに入れよう！','つ','つ'),async(p,i)=>{sfx('pop');await fly(p.o,0,.7,4.1,.6,.5);p.o.visible=false;sfx('mochi');Ba(0,1,4.2,16,['#a88af0','#8ac06a','#fff'])},56,.3);
await say('siam',"「おなかが スッキリする\nのみもの」の できあがり。§「おなかがスッキリする\n飲み物」の出来上がり。",{f:'happy'});
await say('boss',"……くさっ！§……くさっ！",{f:'wide'});
}},
{n:"とくべつな のみもの§特別な飲み物",async f(){
await enter('okyu',[['chatora',0,2.6,0,0,.92],['boss',-1.6,3.1,.5,0,.74]]);
await say('boss',"（めしつかいの ふりや。\nばれんように……）§（召し使いのふりや。\nばれんように……）",{f:'wide',k:'omou'});
await say('boss',"おうさま、とくべつ おいしい\nのみもんで ございます。§王様、特別おいしい\n飲みもんでございます。",{f:'happy'});
await say('chatora',"おっ、きが きくやないか。§おっ、気がきくやないか。",{f:'happy'});
const t=await De(B.tsubo(.95,'#8a6ab0'),-.6,.03,4.0,.95);
await Ta(()=>t.position.clone().add(V(0,.4,0)),1,'つぼを さわって、|のませよう！§つぼをさわって、|飲ませよう！',async()=>{c.chatora.P.mouth=.9;await fly(t,.1,1.0,3.3,.3,.6,-1.4);sfx('mochi');await wait(.5);t.visible=false;c.chatora.P.mouth=0});
await say('chatora',"ごく、ごく、ごく。\n……ん？§ごく、ごく、ごく。\n……ん？",{f:'happy'});
await say('chatora',"うぷっ！！§うぷっ！！",{f:'shock',k:'big'});
}},
{n:"すっぽん！§すっぽん！",async f(){
await enter('okyu',[['chatora',0,2.5,0,0,.96]]);
const go=async(n,x,z,s)=>{sfx('pop');c.chatora.P.mouth=.95;c.chatora.face('shock');await tween(.18,v=>c.chatora.tiltG.rotation.x=.25*v);Ba(0,1.2,3.1,18);tween(.3,v=>c.chatora.tiltG.rotation.x=.25*(1-v));if(n)await Aw(n,x,z,-x*.2,s);c.chatora.sc-=.02};
const Z=[['saba',1.95,3.3,.66],['kemuri',1.05,3.6,.66],['usumike',0,3.75,.66],['koge',-1.05,3.6,.66],['cream',-1.95,3.3,.54]];const a=B.ishiA(1.0);
await Ta([0,.9,3.0],6,'クロノスの せなかを|トントン しよう！§クロノスの背中を|トントンしよう！',async i=>{if(!i){await go();add(a,0,.9,3.1);await fly(a,-2.45,.03,4.2,.9,.8,5);sfx('gon')}else await go(...Z[i-1])});c.chatora.P.mouth=0;
await read("いしが でて、ポセイドン、\nハデス、ヘラ、デメテル、\nヘスティアが でて きました。§石が出て、ポセイドン、\nハデス、ヘラ、デメテル、\nヘスティアが出てきました。");
await say('saba',"そとだー！！§外だー！！",{f:'happy',k:'big'});
await say('usumike',"……おふろに\nはいりたいわ。§……お風呂に\n入りたいわ。",{f:'flat'});
}},
{n:"6にん そろった§6人そろった",async f(){
await enter('herikon',[['boss',0,2.5,0,0,.84],['cream',-1.95,3.1,.3,0,.54],['koge',-1.1,2.9,.2,0,.70],['usumike',-.55,3.6,0,0,.66],['kemuri',.75,3.5,-.1,0,.68],['saba',1.6,3.0,-.3,0,.70]]);
await say('boss',"みんな……！\nあいたかったでー！§みんな……！\n会いたかったでー！",{f:'sad',k:'big'});
await say('cream',"ありがとう、ゼウス。\nすえっこなのに、\nいちばん おおきいのね。§ありがとう、ゼウス。\n末っ子なのに、\n一番大きいのね。",{f:'happy'});
await say('kemuri',"……かりは、かならず\nかえす。§……借りは、必ず\n返す。",{f:'happy'});
const a=await De(B.ishiA(1.0),0,.03,4.3,1);
await Ta([0,.4,4.3],1,'いしを さわって、|デルポイに おこう。§石をさわって、|デルポイに置こう。',async()=>{sfx('sparkle');Ba(0,.6,4.4,40);await tween(.6,v=>a.scale.setScalar(1+.25*S(v*PI)))});
await read("ゼウスは この いしを デルポイに おき、\n「しるし」と しました。§ゼウスはこの石をデルポイに置き、\n「しるし」としました。");
await say('saba',"さあ、とうちゃんに\nひとこと いいに いくか！§さあ、とうちゃんに\n一言言いに行くか！",{f:'hunt'});
await read("でも クロノスには、つよい\nティタンの なかまが います。\nおおきな たたかいが はじまります。§でもクロノスには、強い\nティタンの仲間がいます。\n大きな戦いが始まります。");
}}]});
}
