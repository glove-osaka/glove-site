/* 神統記 第4幕 */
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
/* ── 第17章 ── */
NK.SHO({no:17,t:"かみなりの おくりもの§雷の贈り物",nm:{kemuri:"ハデス",saba:"ポセイドン"},kigae:k=>{HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('saba','pose',HM.IS.pose);},music:MU,Q:[["だい1もん。\nゼウスに かみなりを\nくれたのは？§第1問。\nゼウスに雷を\nくれたのは？",["ティタン","キュクロプス","ムーサ"],1,"せいかい！ ひとつめの かじやさん\n3きょうだいだよ。§正解！一つ目の鍛冶屋さん\n3きょうだいだよ。"],["だい2もん。\nキュクロプスは、なぜ\nおくりものを くれた？§第2問。\nキュクロプスは、なぜ\n贈り物をくれた？",["たすけて もらったから§助けてもらったから","おかねを もらったから§お金をもらったから","まけたから§負けたから"],0,"せいかい！ おんを わすれなかった、と\nしに あるよ。§正解！恩を忘れなかった、と\n詩にあるよ。"],["だい3もん。\nゼウスが たたかいの まえに\nやくそくした ことは？§第3問。\nゼウスが戦いの前に\n約束したことは？",["おかしを くばる§お菓子を配る","やすみを ふやす§休みを増やす","みかたの めいよを まもる§味方の名誉を守る"],2,"せいかい！ ステュクスが いちばんに\nかけつけたんだ。§正解！ステュクスが一番に\n駆けつけたんだ。"]],
R:{d:[['雷','かみなり'],'の ',['贈','おく'],'り',['物','もの']],w:SHI,i:"ゼウスは、ちの そこに とじこめられて いた キュクロプスを たすけだした。おんを かんじた 3にんは、ゼウスに かみなりと いなずまを おくった。§ゼウスは、地の底に閉じこめられていたキュクロプスを助け出した。恩を感じた3人は、ゼウスに雷と稲妻を贈った。",s:KOTO,L:["ポセイドンの さんつまたの やりと、ハデスの すがたを けす かぶとも キュクロプスが つくった、と いう はなしは あとの じだいの ほんに ある。§ポセイドンの三つまたの槍と、ハデスの姿を消すかぶともキュクロプスが作った、という話は後の時代の本にある。","しでは、かみなりは「それまで だいちが かくして いた」と ある。§詩では、雷は「それまで大地が隠していた」とある。","ステュクスは こどもの「しょうり」「ちから」を つれて きたので、ゼウスは いちばんの めいよを あたえた。§ステュクスは子どもの「勝利」「力」を連れてきたので、ゼウスは一番の名誉を与えた。"]},G:{n:"かみなりを ためよう§雷をためよう"},P:[
{n:"ちの そこへ§地の底へ",async f(){
await enter('taruta',[['boss',-1.7,3.0,.5,0,.84]]);
await say('boss',"（くらっ。\n……こわない、こわない）§（暗っ。\n……こわない、こわない）",{f:'wide',k:'omou'});
await read("ちの そこには、ひとつめの\n3きょうだいが くさりに\nつながれて いました。§地の底には、一つ目の\n3きょうだいが鎖に\nつながれていました。");
const g=[-.1,1.0,2.1].map((x,i)=>{const o=Pu(B.iwa9(1.15,'#5a4a54'),x,.03,3.0,1.15,i*.1);return o});await wait(.4);const N=['hyou','ginge','ushi'];
await ten8(g,ato('いわを さわって、くだこう！§岩をさわって、砕こう！','つ','つ'),async(p,i)=>{sfx('gon');const x=p.p.position.x;Ba(x,.6,3.3,26,['#b0a090','#fff']);p.p.visible=false;hop('boss',.3);await Aw(N[p.i],x,2.8,-.2,.78)});
await say('ginge',"ひ、ひかりだ……。\nなんねんぶりだろう。§ひ、光だ……。\n何年ぶりだろう。",{f:'sad'});
await say('boss',"もう だいじょうぶや。\nいっしょに うえへ いこ！§もう大丈夫や。\n一緒に上へ行こ！",{f:'happy'});
}},
{n:"おんがえし§恩返し",async f(){
await enter('horaana',[['hyou',-1.5,2.7,.3,0,.80],['ginge',0,2.5,0,0,.80],['ushi',1.5,2.7,-.3,0,.80]]);
L9('hikari','#2a1c14',0);
await say('hyou',"おれいに、とっておきを\nつくろう！§お礼に、とっておきを\n作ろう！",{f:'happy'});
const k=await De(B.kanatoko(1.35),0,.03,4.0,1.35);const A=[B.inazuma(1.1),B.hoko(.72),B.kabuto(1.1,'#3a3a4a')],X9=[-1.5,1.5,0];
await Ta([0,.6,4.1],3,'かなとこを さわって、|どうぐを つくろう！§かなとこをさわって、|道具を作ろう！',async i=>{for(let j=0;j<3;j++){sfx('clang');Ba(0,.8,4.2,14,['#ffe04a','#fff','#ffa030']);await wait(.18)}const o=A[i];add(o,0,.6,4.1);await fly(o,[-1.55,1.55,-.75][i],.05,4.15,.7,.5);await read(br(['かみなりと いなずま！|これは ゼウスに。§雷と稲妻！|これはゼウスに。','さんつまたの やり！|これは ポセイドンに。§三つまたの槍！|これはポセイドンに。','すがたを けす かぶと！|これは ハデスに。§姿を消すかぶと！|これはハデスに。'][i]))});
}},
{n:"はじめての かみなり§初めての雷",async f(){
await enter('herikon',[['boss',0,2.7,0,0,.88]]);
await say('boss',"どれどれ……。\nどう つかうんや？§どれどれ……。\nどう使うんや？",{f:'happy'});
const z=B.inazuma(1.2);add(z,.75,.6,3.2);const w=NK.glow('#ffe880',2.4,.1);add(w,.75,1.0,3.0);
await Os([.75,1.0,3.3],1.9,'いなずまを ながく おさえて、|ちからを ためよう！§稲妻を長くおさえて、|力をためよう！',v=>{w.material.opacity=.1+.9*v;z.scale.setScalar(1.2+.6*v);z.rotation.z=.10*S(v*60)});
sfx('boom');L9('ikusa','#1c2030',.1);Ba(0,2.5,2,80,['#ffe04a','#fff','#a8d8ff'],3);await wait(.4);L9('herik',null,1);c.boss.face('shock');
await read("ドッカーーーン！！§ドッカーーーン！！");
await say('boss',"……びっ、くりしたあ。§……びっ、くりしたあ。",{f:'shock'});
await say('boss',"で、でも これなら\nかてる かもしれん！§で、でもこれなら\n勝てるかもしれん！",{f:'happy'});
}},
{n:"ゼウスの よびかけ§ゼウスの呼びかけ",async f(){
await enter('orympo',[['boss',0,2.5,0,0,.88],['kemuri',-1.5,3.0,.4,0,.74],['saba',1.5,3.0,-.4,0,.74]]);
await say('boss',"クロノスと たたかう かみさん、\nわしに ついて きてや！§クロノスと戦う神さん、\nわしについて来てや！",{f:'hunt',k:'big'});
await say('boss',"いま もっとる めいよは\nぜったい とらへん。\nない もんには、あたえる！§今持っとる名誉は\n絶対取らへん。\nない者には、与える！",{f:'normal'});
await read("オケアノスの むすめ ステュクスが、\nこどもたちを つれて\nまっさきに やって きました。§オケアノスの娘ステュクスが、\n子どもたちを連れて\n真っ先にやって来ました。");
await Ka(['しょうり§勝利','ちから§力','きょうせい§強制','きそう\nこころ§競う心'],'ステュクスの こどもを みよう。§ステュクスの子どもを見よう。',['ニケ。つばさの ある|しょうりの めがみ！§ニケ。翼のある|勝利の女神！','クラトス。まけない|「ちから」の かみ！§クラトス。負けない|「力」の神！','ビア。おしきる いきおいの|めがみ！§ビア。押し切る勢いの|女神！','ゼロス。ライバルを みると|もえる かみ！§ゼロス。ライバルを見ると|燃える神！'],{col:'#2a5a9a'});
await say('boss',"こころづよいなあ。\n……おなかも へって きたなあ。§心強いなあ。\n……おなかも減ってきたなあ。",{f:'happy'});
}},
{n:"やくそくの みず§約束の水",async f(){
await enter('orympo',[['boss',0,2.7,0,0,.90]]);
await read("ゼウスは おれいに、\nステュクスの みずを\n「かみがみの ちかい」に しました。§ゼウスはお礼に、\nステュクスの水を\n「神々の誓い」にしました。");
const t=await De(B.tsubo(.9,'#f0c450'),0,.03,4.1,.9);
await Ta([0,.5,4.1],3,'きんの みずさしを さわって、|みんなで ちかおう！§金の水差しをさわって、|みんなで誓おう！',async i=>{sfx('ting',i*3);Ba(0,.9,4.2,16,['#8ad0f4','#fff'])});
await say('boss',"いくで。\nオリュンポスの ねこたち！§行くで。\nオリュンポスの猫たち！",{f:'hunt'});
await read("めざすは、ティタンたちの たてこもる\nオトリュスの やま。\n10ねんの たたかいの はじまりです。§目指すは、ティタンたちの立てこもる\nオトリュスの山。\n10年の戦いの始まりです。");
}}]});

/* ── 第18章 ── */
NK.SHO({no:18,t:"10ねんの たたかい§10年の戦い",nm:{kemuri:"ハデス",saba:"ポセイドン",usumike:"ヘラ",gin:"ヒュペリオン",ushi:"コイオス",chashiro:"イアペトス"},kigae:k=>{HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('saba','pose',HM.IS.pose);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('gin','heri',HM.IS.heri);HM.kigae('ushi','hita',HM.IS.hita);HM.kigae('chashiro','atla',HM.IS.atla);},music:MU,Q:[["だい1もん。\nかみがみの じんちは、\nどこの やま？§第1問。\n神々の陣地は、\nどこの山？",["オトリュスさん§オトリュス山","オリュンポスさん§オリュンポス山","ヘリコンさん§ヘリコン山"],1,"せいかい！ ティタンは むかいの\nオトリュスさんだよ。§正解！ティタンは向かいの\nオトリュス山だよ。"],["だい2もん。\nたたかいは なんねん\nつづいた？§第2問。\n戦いは何年\n続いた？",["10ねん§10年","1ねん§1年","100ねん§100年"],0,"せいかい！ しかも、ずっと\nひきわけだったんだ。§正解！しかも、ずっと\n引き分けだったんだ。"],["だい3もん。\nかつ ほうほうを おしえたのは？§第3問。\n勝つ方法を教えたのは？",["クロノス","ヘリオス","ガイア"],2,"せいかい！ 100ぽんの てを もつ 3にんを\nたすけなさい、と いったんだ。§正解！100本の手を持つ3人を\n助けなさい、と言ったんだ。"]],
R:{d:[['十年','じゅうねん'],'の ',['戦','たたか'],'い'],w:SHI,i:"オトリュスの やまの ティタンと、オリュンポスの やまの かみがみは、10ねんの あいだ たたかったが、しょうぶは つかなかった。ガイアは、100ぽんの てを もつ 3にんを たすけるよう おしえた。§オトリュスの山のティタンと、オリュンポスの山の神々は、10年の間戦ったが、勝負はつかなかった。ガイアは、100本の手を持つ3人を助けるよう教えた。",s:KOTO,L:["この たたかいは「ティタノマキア」と よばれる。「ティタンとの たたかい」と いう いみ。§この戦いは「ティタノマキア」と呼ばれる。「ティタンとの戦い」という意味。","オリュンポスさんは、ギリシャで いちばん たかい やま。2917メートル。§オリュンポス山は、ギリシャで一番高い山。2917メートル。","ふたつの やまの あいだには、テッサリアと いう ひろい へいやが ある。§二つの山の間には、テッサリアという広い平野がある。"]},G:{n:"やを はねかえせ§矢をはね返せ"},P:[
{n:"ふたつの やま§二つの山",async f(){
await enter('senjo',[]);
await read("みぎには、ティタンの\nオトリュスさん。\nひだりには、オリュンポスさん。§右には、ティタンの\nオトリュス山。\n左には、オリュンポス山。");
const a=Pu(B.yama9(1.7,'#8a90a8',1),-1.7,.03,2.4,1.7),b=Pu(B.yama9(1.5,'#8a5a4a',0),1.6,.03,2.4,1.5,.2);await wait(.5);const N=[['boss','saba','usumike'],['chatora','gin','ushi']];
await ten8([a,b],ato('やまを さわって、|だれが いるか みよう。§山をさわって、|だれがいるか見よう。','つ','つ'),async(p,i)=>{sfx('gon');const s=p.i?1:-1;for(let j=0;j<3;j++)await Aw(N[p.i][j],s*(.75+.95*j)*(j===1?.9:1),3.35+.35*(j%2),-s*.4,.62);await read(br(p.i?'クロノスの ティタン チーム！|からだが おおきい！§クロノスのティタンチーム！|体が大きい！':'ゼウスの かみがみ チーム！|わかくて げんき！§ゼウスの神々チーム！|若くて元気！'))});
await say('chatora',"すえっこの くせに、\nなまいきやぞ！§末っ子のくせに、\n生意気やぞ！",{f:'angry'});
await say('boss',"とうちゃんも すえっこやろ！§とうちゃんも末っ子やろ！",{f:'angry'});
}},
{n:"1ねんめ§1年目",async f(){
await enter('senjo',[['boss',-1.3,3.0,.5,0,.84],['chatora',1.3,3.0,-.5,0,.88]]);
await Ha('right',3,[0,1.0,4.0],'ゆびを みぎへ はらって、|おしかえせ！§指を右へ払って、|押し返せ！',async i=>{sfx('whoosh');hop('boss',.25);await tween(.3,v=>{c.boss.root.position.x=-1.3+.8*S(v*PI);c.chatora.root.position.x=1.3+.25*S(v*PI)});sfx('gon');Ba(.2,1.0,3.5,24,['#ffe27a','#fff','#ff9a5a'])});
await say('chatora',"まだまだあ！\nこんどは わいの ばんや！§まだまだあ！\n今度はわいの番や！",{f:'hunt'});
await tween(.5,v=>{c.chatora.root.position.x=1.3-.9*S(v*PI);c.boss.root.position.x=-1.3-.4*S(v*PI)});sfx('boom');Ba(-.6,1,3.5,30,['#ff9a5a','#fff']);
await say('boss',"いたたた！§いたたた！",{f:'shock'});
await read("おして、おされて、\nしょうぶは つきません。§押して、押されて、\n勝負はつきません。");
}},
{n:"どんどん すぎる とし§どんどん過ぎる年",async f(){
await enter('senjo',[['boss',-1.5,3.0,.5,0,.80],['chatora',1.5,3.0,-.5,0,.84]]);
let g=ji([t(q('1ねんめ§1年目'))],1.5,.72,{f:52,col:'#7a2a1a'});await mado(g,0,.06,4.1);const Y=['3ねんめ§3年目','5ねんめ§5年目','8ねんめ§8年目','10ねんめ§10年目'];
await Ta([0,.5,4.1],4,'ふだを めくって、|としを すすめよう。§札をめくって、|年を進めよう。',async i=>{sfx('flip');const h=ji([t(q(Y[i]))],1.5,.72,{f:52,col:'#7a2a1a'});add(h,0,.06,4.1);g.visible=false;g=h;face(['angry','flat','sad','sleep'][i],'boss','chatora');Ba(-1+2*(i%2),1.2,3.3,12,['#ff9a5a','#fff']);sfx('gon');await wait(.5)});
await say('chatora',"はあ、はあ……。\nちょっと きゅうけい せえへん？§はあ、はあ……。\nちょっと休憩せえへん？",{f:'flat'});
await say('boss',"はあ、はあ……。\nおちゃ にしよか。§はあ、はあ……。\nお茶にしよか。",{f:'flat'});
await read("10ねん たっても、\nひきわけでした。§10年たっても、\n引き分けでした。");
}},
{n:"くるしむ だいち§苦しむ大地",async f(){
await enter('hosora9',[['mike',0,2.7,0,0,.90],['boss',-1.6,3.1,.5,0,.74]]);
await say('mike',"いたた……。10ねんも\nわたしの うえで けんかして……。§いたた……。10年も\nわたしの上でけんかして……。",{f:'sad'});
await say('boss',"おばあちゃん、ごめん。\nでも、どないしても\nかたれへんねん。§おばあちゃん、ごめん。\nでも、どないしても\n勝たれへんねん。",{f:'sad'});
await say('mike',"ゼウス、よく おきき。\nちの そこに、まだ\nわすれられた こたちが います。§ゼウス、よくお聞き。\n地の底に、まだ\n忘れられた子たちがいます。",{f:'normal'});
await Mo([P8([B.hoshi9(.2),0,.3]),P8([B.hoshi9(.2),0,.3]),P8([B.hoshi9(.2),0,.3])],'ひかりを さわって、|おもいだそう。§光をさわって、|思い出そう。',['コットス……。§コットス……。','ブリアレオス……。§ブリアレオス……。','ギュゲス……。|100ぽんの ての 3にんです。§ギュゲス……。|100本の手の3人です。']);
await say('boss',"そや！\nあの こらを、だれも\nむかえに いって へん！§そや！\nあの子らを、だれも\n迎えに行ってへん！",{f:'wide'});
}},
{n:"ゼウスの はんせい§ゼウスの反省",async f(){
await enter('orympo',[['boss',0,2.7,0,0,.88],['usumike',-1.5,3.0,.4,0,.76],['kemuri',1.5,3.0,-.4,0,.76]]);
await say('usumike',"ひとつめさんだけ たすけて、\nわすれて いたの？§一つ目さんだけ助けて、\n忘れていたの？",{f:'flat'});
await say('boss',"……めんぼく ない。\nまっくらで、こわかったやろな。§……面目ない。\n真っ暗で、怖かったやろな。",{f:'sad'});
await say('kemuri',"くらやみなら、わたしが\nあんない する。§暗闇なら、わたしが\n案内する。",{f:'normal'});
const a=Pu(B.akari(1.1),0,.03,4.1,1.1);await wait(.4);
await Ta([0,.9,4.1],1,'あかりを ともして、|むかえに いこう！§明かりをともして、|迎えに行こう！',async()=>{sfx('lamp');await tween(.6,v=>a.tomosu(v));Ba(0,1,4.2,30,['#ffb040','#fff'])});
await say('boss',"いくで！ ちからを\nかりるためや ない。\nあやまる ためや！§行くで！力を\n借りるためやない。\n謝るためや！",{f:'hunt'});
}}]});

/* ── 第19章 ── */
NK.SHO({no:19,t:"100ぽんの ての なかま§100本の手の仲間",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\nかみがみが 3にんに\nあげた ものは？§第1問。\n神々が3人に\nあげた物は？",["ネクタルと アンブロシア§ネクタルとアンブロシア","おにぎり","さかな§魚"],0,"せいかい！ かみさまだけの\nのみものと たべものだよ。§正解！神様だけの\n飲み物と食べ物だよ。"],["だい2もん。\nみかたに なると こたえたのは？§第2問。\n味方になると答えたのは？",["アトラス","コットス","クロノス"],1,"せいかい！ 「ひかりの もとへ もどれたのは\nあなたの おかげ」と いったんだ。§正解！「光の元へ戻れたのは\nあなたのおかげ」と言ったんだ。"],["だい3もん。\nコットスたちの うでは、\nひとり なんぼん？§第3問。\nコットスたちの腕は、\n一人何本？",["2ほん§2本","10ぽん§10本","100ぽん§100本"],2,"せいかい！ 3にんで 300ぽん！\nいわも 300こ なげられるよ。§正解！3人で300本！\n岩も300個投げられるよ。"]],
R:{d:[['百','ひゃく'],'の ',['手','て'],'の ',['仲間','なかま']],w:SHI,i:"ゼウスは ちの そこから コットス、ブリアレオス、ギュゲスを たすけだし、かみの たべものを あたえた。げんきを とりもどした 3にんは、いっしょに たたかうと やくそくした。§ゼウスは地の底からコットス、ブリアレオス、ギュゲスを助け出し、神の食べ物を与えた。元気を取り戻した3人は、一緒に戦うと約束した。",s:KOTO,L:["ネクタルは のみもの、アンブロシアは たべもの。たべると かみは としを とらないと いう。§ネクタルは飲み物、アンブロシアは食べ物。食べると神は年をとらないという。","3にんは「ヘカトンケイル」とも よばれる。「100の て」と いう いみ。§3人は「ヘカトンケイル」とも呼ばれる。「百の手」という意味。","「ネクター」と いう のみものの なまえは、ネクタルから きて いる。§「ネクター」という飲み物の名前は、ネクタルから来ている。"]},G:{n:"いわを つんで おこう§岩を積んでおこう"},P:[
{n:"ちの そこの こえ§地の底の声",async f(){
await enter('taruta',[['boss',-1.5,3.0,.5,0,.84]]);
await say('boss',"おーい！\nだれか おるかー！§おーい！\nだれかおるかー！",{f:'normal'});
await read("……おるかー……\n……るかー……§……おるかー……\n……るかー……");
const A=[-.3,.9,2.1].map((x,i)=>Pu(P8([me(new T.SphereGeometry(.05,8,6),new T.MeshBasicMaterial({color:'#ffe04a'}),new T.Group(),-.08,.5,0).parent,0,0],[me(new T.SphereGeometry(.05,8,6),new T.MeshBasicMaterial({color:'#ffe04a'}),new T.Group(),.08,.5,0).parent,0,0]),x,.1,3.0,1,i*.1)),N=['chashiro','abi','kijishiro'];await wait(.5);
await ten8(A.map(o=>()=>o.position.clone().add(V(0,.5,0))),ato('くらやみの めを さわろう。§暗闇の目をさわろう。','かしょ','か所'),async(p,i)=>{sfx('lamp');Ba(A[p.i].position.x,.7,3.2,16,['#ffb040','#fff']);A[p.i].visible=false;await Aw(N[p.i],A[p.i].position.x,2.8,-.2,.70)});
await say('abi',"……まぶしい。\nだれ？§……まぶしい。\nだれ？",{f:'wide'});
}},
{n:"ごめんなさい",async f(){
await enter('taruta',[['boss',-1.3,3.0,.4,0,.86],['abi',.9,2.8,-.3,0,.80]]);
await say('boss',"おそなって、ごめん。\nながいこと、こわかったやろ。§遅なって、ごめん。\n長いこと、怖かったやろ。",{f:'sad'});
await say('abi',"もう だれも\nこないと おもってた……。§もうだれも\n来ないと思ってた……。",{f:'sad'});
await Os([-.2,.8,3.4],1.6,'ながく おさえて、|ふたりを あくしゅ させよう。§長くおさえて、|二人を握手させよう。',v=>{c.boss.root.position.x=-1.3+.55*v;c.abi.root.position.x=.9-.35*v});
sfx('heart',1);Ba(.1,1.1,3.4,40,['#f8a8b8','#fff','#ffe27a']);face('happy','boss','abi');
await say('abi',"……あったかい てだ。§……温かい手だ。",{f:'happy'});
await say('boss',"こっちは 2ほんやけど、\nそっちは なんぼんで\nにぎっとるん！？§こっちは2本やけど、\nそっちは何本で\n握っとるん！？",{f:'wide'});
}},
{n:"かみさまの ごはん§神様のごはん",async f(){
await enter('orympo',[['chashiro',-1.6,2.7,.3,0,.74],['abi',0,2.9,0,0,.78],['kijishiro',1.6,2.7,-.3,0,.74]]);
await read("オリュンポスへ もどると、\nかみがみが ごちそうを\nならべました。§オリュンポスへ戻ると、\n神々がごちそうを\n並べました。");
await Mo([B.tsubo(.8,'#f0c450'),B.kago9(1.5,'#ffe8b0'),B.zakuro(1)],'ごちそうを すすめよう！§ごちそうをすすめよう！',[()=>say('chashiro','ネクタル！\nのどが きらきら する！§ネクタル！\nのどがきらきらする！',{f:'happy'}),()=>say('kijishiro','アンブロシア！\nちからが わいて くる！§アンブロシア！\n力がわいてくる！',{f:'happy'}),()=>say('abi','……50の くちで\nたべて いい？§……50の口で\n食べていい？',{f:'happy'})]);
await read("かみさまの たべもので、\n3にんは みるみる\nげんきに なりました。§神様の食べ物で、\n3人はみるみる\n元気になりました。");
}},
{n:"コットスの へんじ§コットスの返事",async f(){
await enter('orympo',[['boss',-1.3,2.9,.4,0,.84],['chashiro',1.1,2.8,-.3,0,.84]]);
await say('boss',"むりに とは いわへん。\nけど、よかったら\nちからを かして ほしい。§無理にとは言わへん。\nけど、よかったら\n力を貸してほしい。",{f:'normal'});
await say('chashiro',"ゼウス。あなたが くらやみから\nだして くれた ことを、\nわれらは わすれない。§ゼウス。あなたが暗闇から\n出してくれたことを、\n我らは忘れない。",{f:'normal'});
await say('chashiro',"この 100ぽんの てで、\nともに たたかおう！§この100本の手で、\nともに戦おう！",{f:'hunt',k:'big'});
sfx('hakushu',2);mina(['boss','chashiro'],'happy',.35);Ba(0,1.6,3.2,60);
await read("かみがみは おおよろこび。\nその ひの うちに、\nけっせんが きまりました。§神々は大喜び。\nその日のうちに、\n決戦が決まりました。");
}},
{n:"300この いわ§300個の岩",async f(){
await enter('senjo',[['chashiro',-1.6,2.8,.2,0,.76],['abi',0,2.9,0,0,.80],['kijishiro',1.6,2.8,-.2,0,.76]]);
await say('abi',"じゅんび しよう。\nひとり 100こずつ！§準備しよう。\n一人100個ずつ！",{f:'happy'});
await Ta([0,.6,4.0],4,'いわを さわって、|どんどん あつめよう！§岩をさわって、|どんどん集めよう！',async i=>{sfx('gon');for(let j=0;j<3;j++){const o=B.iwa9(.55+.1*(j%2),['#8a8078','#9a9088','#7a7068'][j]);Pu(o,-1.5+j*1.5+.3*S(i*2+j),.03+.30*i,3.9+.1*(i%2),.62,j*.05)}hop(['chashiro','abi','kijishiro'][i%3],.2);await wait(.35)});
await say('kijishiro',"300こ、かんりょう。\nかぞえるのは とくいです。§300個、完了。\n数えるのは得意です。",{f:'happy'});
await read("あしたは いよいよ、\nさいごの たたかいです。§明日はいよいよ、\n最後の戦いです。");
}}]});

/* ── 第20章 ── */
NK.SHO({no:20,t:"けっせん§決戦",nm:{saba:"ポセイドン",kemuri:"ハデス",gin:"ヒュペリオン",ushi:"コイオス"},kigae:k=>{HM.kigae('saba','pose',HM.IS.pose);HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('gin','heri',HM.IS.heri);HM.kigae('ushi','hita',HM.IS.hita);},music:MU,Q:[["だい1もん。\nゼウスが つかった ぶきは？§第1問。\nゼウスが使った武器は？",["かま§鎌","かみなり§雷","あみ§網"],1,"せいかい！ てんも ちも うみも\nぐらぐら ゆれたんだって。§正解！天も地も海も\nぐらぐら揺れたんだって。"],["だい2もん。\n3にんが なげた いわは\nぜんぶで なんこ？§第2問。\n3人が投げた岩は\n全部で何個？",["3こ§3個","30こ§30個","300こ§300個"],2,"せいかい！ いわで そらが かげるほど\nだったんだ。§正解！岩で空がかげるほど\nだったんだ。"],["だい3もん。\nまけた ティタンたちは、\nどこへ？§第3問。\n負けたティタンたちは、\nどこへ？",["タルタロス","オリュンポス","クレタ"],0,"せいかい！ あの、かなとこが\nおちて いった ところだよ。§正解！あの、かなとこが\n落ちていった所だよ。"]],
R:{d:[['決戦','けっせん']],w:SHI,i:"ゼウスは ちからの すべてを だして かみなりを なげ、コットスたちは 300この いわを なげた。ティタンたちは まけて、ちの そこの タルタロスに とじこめられた。§ゼウスは力の全てを出して雷を投げ、コットスたちは300個の岩を投げた。ティタンたちは負けて、地の底のタルタロスに閉じこめられた。",s:KOTO,L:["しには、もりが もえ、うみが わきたち、てんと ちが ぶつかったような おとが したと ある。§詩には、森が燃え、海がわき立ち、天と地がぶつかったような音がしたとある。","たたかいに くわわらなかった ティタンも いる。オケアノスや おんなの かみたちは とじこめられなかった。§戦いに加わらなかったティタンもいる。オケアノスや女の神たちは閉じこめられなかった。","かざんの ふんかを みた ひとの おどろきが、もとに なったと かんがえる ひとも いる。§火山の噴火を見た人の驚きが、元になったと考える人もいる。"]},G:{n:"かみなりの タイミング§雷のタイミング"},P:[
{n:"あさの ラッパ§朝のラッパ",async f(){
await enter('senjo',[['boss',-1.5,3.0,.5,0,.82],['saba',-2.3,2.7,.4,0,.66],['chatora',1.5,3.0,-.5,0,.86],['gin',2.3,2.7,-.4,0,.66]]);
await say('boss',"きょうで おわりに するで！\nええか、みんな！§今日で終わりにするで！\nええか、みんな！",{f:'hunt',k:'big'});
await say('chatora',"かえりうちや！§返り討ちや！",{f:'hunt',k:'big'});
await Ta([0,1.0,3.6],2,'まんなかを さわって、|ときの こえを あげよう！§真ん中をさわって、|ときの声をあげよう！',async i=>{sfx('boom');for(const n of['boss','saba','chatora','gin'])hop(n,.3);Ba(0,1.2,3.5,40,['#ff9a5a','#fff'])});
await read("うみが ほえ、だいちが うなり、\nオリュンポスの やまが\nゆれました。§海がほえ、大地がうなり、\nオリュンポスの山が\n揺れました。");
}},
{n:"ぜんぶの ちから§全部の力",async f(){
await enter('senjo',[['boss',0,2.7,0,0,.92]]);
await say('boss',"もう、ちからは\nおさえへん。§もう、力は\n抑えへん。",{f:'normal'});
const z=[-1.5,1.5,0].map((x,i)=>{const o=B.inazuma(1.1);add(o,x,2.4-.2*i,2.4);o.visible=false;return o}),w=NK.glow('#ffe880',3.4,.05);add(w,0,1.2,2.4);
await Os([0,.9,3.0],2.2,'ゼウスを ながく おさえて、|ぜんぶの ちからを！§ゼウスを長くおさえて、|全部の力を！',v=>{w.material.opacity=.05+.95*v;z.forEach((o,i)=>{o.visible=v>.25*(i+1);o.rotation.z=.12*S(v*70+i)});c.boss.face(v>.5?'hunt':'normal')});
sfx('boom');L9('ikusa','#f8f0d8',.08);Ba(0,2,2.6,110,['#ffe04a','#fff','#a8d8ff'],3.4);await wait(.35);L9('ikusa',null,1);
await say('boss',"いっけえええーーっ！！§いっけえええーーっ！！",{f:'angry',k:'big'});
await read("かみなりが つぎつぎに おち、\nもりは もえ、うみは\nわきたちました。§雷が次々に落ち、\n森は燃え、海は\nわき立ちました。");
}},
{n:"いわの あめ§岩の雨",async f(){
await enter('senjo',[['chashiro',-1.95,2.9,.5,0,.72],['abi',-1.1,3.3,.4,0,.72],['chatora',1.5,2.9,-.5,0,.84],['ushi',2.3,2.6,-.5,0,.64]]);
await say('abi',"100こ、いくよ！§100個、行くよ！",{f:'hunt'});
await Ha('right',4,[0,1.3,3.9],'ゆびを みぎへ はらって、|いわを なげよう！§指を右へ払って、|岩を投げよう！',async i=>{sfx('whoosh');hop(i%2?'abi':'chashiro',.25);const R=[...Array(6)].map((_,j)=>{const o=B.iwa9(.42,['#8a8078','#a09488'][j%2]);add(o,-1.5+.1*j,1.0+.15*j,3.2);fly(o,.9+.28*j,.1,2.9+.15*(j%3),1.1+.1*j,.6+.05*j,-5);return o});await wait(.75);sfx('gon');Ba(1.6,.7,3.1,26,['#c8b8a8','#fff']);c.chatora.face(['angry','wide','shock','sad'][i]);R.forEach((o,j)=>wait(.2).then(()=>o.visible=false))});
await say('chatora',"いた、いたたた！\nかず おおすぎるやろ！§痛、いたたた！\n数多すぎるやろ！",{f:'shock',k:'big'});
}},
{n:"おやこ§親子",async f(){
await enter('senjo',[['boss',-1.1,2.9,.4,0,.88],['chatora',1.1,2.9,-.4,0,.84]]);
await say('chatora',"……まけや。\nよげんの とおりに\nなって もうた。§……負けや。\n予言のとおりに\nなってもうた。",{f:'sad'});
await say('chatora',"わいは、ずっと\nこわかったんや。§わいは、ずっと\nこわかったんや。",{f:'sad'});
await say('boss',"とうちゃん……。\nこわいんやったら、\nこわいって いうて ほしかったわ。§とうちゃん……。\nこわいんやったら、\nこわいって言うてほしかったわ。",{f:'sad'});
await Ta([0,.8,3.5],1,'ふたりの あいだを さわろう。§二人の間をさわろう。',async()=>{sfx('soft');await tween(.6,v=>{c.chatora.tiltG.rotation.x=.25*v;c.boss.tiltG.rotation.x=.18*v});await wait(.4);tween(.5,v=>{c.chatora.tiltG.rotation.x=.25*(1-v);c.boss.tiltG.rotation.x=.18*(1-v)})});
await say('chatora',"……つよう なったな、\nすえっこ。§……強うなったな、\n末っ子。",{f:'normal'});
}},
{n:"ちの そこへ§地の底へ",async f(){
await enter('taruta',[['chatora',0,2.7,0,0,.84],['gin',-1.3,2.9,.3,0,.70],['ushi',1.3,2.9,-.3,0,.70]]);
await read("たたかった ティタンたちは、\nタルタロスへ\nおくられました。§戦ったティタンたちは、\nタルタロスへ\n送られました。");
const M=[-1,1].map(e=>{const g=new T.Group(),k=mt('#b88a48',{metalness:.5,roughness:.4});for(let i=0;i<5;i++)me(new T.CylinderGeometry(.05,.05,2.3,10),k,g,e*(.15+i*.30),1.15,0);for(const y of[.3,1.2,2.1])me(NK.box(1.5,.10,.08),k,g,e*.75,y,0);add(g,e*1.6,0,3.9);return g});
await Hi('left',[0,1.2,4.0],'ゆびを ひだりへ うごかして、|せいどうの もんを とじよう。§指を左へ動かして、|青銅の門を閉じよう。',v=>M.forEach((g,i)=>g.position.x=(i?1.6:-1.6)*(1-v)),{sfx:'creak',n:3});
sfx('clang');
await say('chatora',"……いしより、\nここの ごはんの ほうが\nかたいわ。§……石より、\nここのごはんの方が\nかたいわ。",{f:'flat'});
await read("10ねんの たたかいが、\nついに おわりました。§10年の戦いが、\nついに終わりました。");
}}]});

/* ── 第21章 ── */
NK.SHO({no:21,t:"タルタロスの ひみつ§タルタロスの秘密",nm:{kemuri:"ハデス",koge:"ペルセポネ",cream:"イリス",tare:"ヒュプノス",chashiro:"コットス"},kigae:k=>{HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('koge','perseY',HM.IS.perseY);HM.kigae('cream','iris',HM.IS.iris);HM.kigae('tare','nemu',HM.IS.nemu);},music:MU,Q:[["だい1もん。\nタルタロスの もんを\nつくったのは？§第1問。\nタルタロスの門を\n作ったのは？",["ゼウス","ハデス","ポセイドン"],2,"せいかい！ せいどうの もんだよ。\nばんにんは コットスたち。§正解！青銅の門だよ。\n番人はコットスたち。"],["だい2もん。\nケルベロスは、どんな ひとに\nこわい？§第2問。\nケルベロスは、どんな人に\nこわい？",["でようと する ひと§出ようとする人","はいる ひと§入る人","ねて いる ひと§寝ている人"],0,"せいかい！ はいる ひとには、しっぽを\nふるんだって。§正解！入る人には、しっぽを\nふるんだって。"],["だい3もん。\nうそを ついた かみは、\nなかまはずれが なんねん？§第3問。\n嘘をついた神は、\n仲間はずれが何年？",["1ねん§1年","9ねん§9年","3ねん§3年"],1,"せいかい！ その まえに 1ねん\nねむりつづけるよ。§正解！その前に1年\n眠り続けるよ。"]],
R:{d:['タルタロスの ',['館','やかた']],w:SHI,i:"ちの そこの タルタロスには、せいどうの もんと かべ、よるの やかた、ハデスの やかた、ステュクスの やかたが ある。やぶられた ちかいは、ここの みずで さばかれる。§地の底のタルタロスには、青銅の門と壁、夜の館、ハデスの館、ステュクスの館がある。破られた誓いは、ここの水で裁かれる。",s:KOTO,L:["ステュクスの やかたは、ぎんの はしらが てんまで とどき、やねは おおきな いわだと いう。§ステュクスの館は、銀の柱が天まで届き、屋根は大きな岩だという。","にじの イリスが、きんの みずさしで ステュクスの みずを はこぶ。§虹のイリスが、金の水差しでステュクスの水を運ぶ。","もんの なかへ おちると、1ねん たっても そこに つかないと しに ある。§門の中へ落ちると、1年たっても底に着かないと詩にある。"]},G:{n:"めいかい カード あわせ§冥界カード合わせ"},P:[
{n:"もんの ばんにん§門の番人",async f(){
await enter('taruta',[['chashiro',0,2.7,0,0,.86]]);
await say('chashiro',"ここの ばんにんに なった。\nめが 100こ あるから\nみおとさない。§ここの番人になった。\n目が100個あるから\n見落とさない。",{f:'happy'});
await read("さあ、ちの そこを\nたんけん して みましょう。§さあ、地の底を\n探検してみましょう。");
const a=Pu(B.akari(1.1),0,.03,4.1,1.1);await wait(.4);await Ta([0,.9,4.1],1,'あかりを ともそう！§明かりをともそう！',async()=>{sfx('lamp');await tween(.5,v=>a.tomosu(v))});
await say('chashiro',"あしもとに きを つけて。\nおちると、1ねん たっても\nそこに つかないぞ。§足元に気をつけて。\n落ちると、1年たっても\n底に着かないぞ。",{f:'normal'});
}},
{n:"ハデスの やかた§ハデスの館",async f(){
await enter('yomi',[['kemuri',-1.3,2.8,.3,0,.86],['koge',1.3,2.8,-.3,0,.82]]);
await say('kemuri',"ようこそ。\nしんだ ものたちの くにへ。§ようこそ。\n死んだ者たちの国へ。",{f:'happy'});
await say('koge',"おきゃくさま、めずらしいわ。\nおちゃは いかが？§お客さま、珍しいわ。\nお茶はいかが？",{f:'happy'});
await read("ハデスは こわい かおですが、\nうそを つかない、\nきちんとした おうさまです。§ハデスはこわい顔ですが、\n嘘をつかない、\nきちんとした王様です。");
await say('kemuri',"ざしきに あがるなら、\nくつを ぬいで くれ。§座敷に上がるなら、\n靴を脱いでくれ。",{f:'normal'});
}},
{n:"もんばん ケルベロス§門番ケルベロス",async f(){
await enter('yomi',[]);
const k=await De(B.keru(1.5),0,.03,2.9,1.5);
await read("めいかいの いりぐちには、\nケルベロスが います。§冥界の入り口には、\nケルベロスがいます。");
await Ka(['はいる§入る','でようと\nする§出ようと\nする'],'ふだを さわると……。§札をさわると……。',[async()=>{sfx('purr',1);await tween(.8,v=>k.rotation.z=.12*S(v*PI*6)*(1-v));await read(br('しっぽを ふりふり。|みみも ぺたん。|「いらっしゃい！」§しっぽをふりふり。|耳もぺたん。|「いらっしゃい！」'))},async()=>{sfx('boom');await tween(.3,v=>k.position.z=2.9+.5*S(v*PI));await read(br('ガルルルル！！|「かえさないぞ！」§ガルルルル！！|「帰さないぞ！」'))}],{w:1.3,g:1.5});
await read("はいるのは かんたん。\nでも、でる ことは\nできません。§入るのは簡単。\nでも、出ることは\nできません。");
}},
{n:"ねむりの へや§眠りの部屋",async f(){
await enter('yakatayo',[['tare',0,2.9,0,0,.64]]);
await read("よるの やかたの おくで、\nヒュプノスが\nすやすや ねて います。§夜の館の奥で、\nヒュプノスが\nすやすや寝ています。");
c.tare.face('sleep');sfx('snore');
await Ta([0,.7,3.2],3,'おこさないように、|そーっと さわろう。§起こさないように、|そーっとさわろう。',async i=>{sfx('soft');await tween(.5,v=>c.tare.tiltG.rotation.z=.10*S(v*PI*2));if(i===1){c.tare.face('flat');await wait(.5);c.tare.face('sleep')}});
await say('tare',"むにゃ……。\nおにいちゃん、それ\nぼくの おさかな……。§むにゃ……。\nお兄ちゃん、それ\nぼくのお魚……。",{f:'sleep'});
await read("かみさまも、\nいい ゆめを みるようです。§神様も、\nいい夢を見るようです。");
}},
{n:"うそと みず§嘘と水",async f(){
await enter('yomi',[['cream',-1.2,3.0,.4,0,.66]]);
await say('cream',"かみさまが けんかすると、\nわたしが この みずを\nくみに くるの。§神様がけんかすると、\nわたしがこの水を\nくみに来るの。",{f:'normal'});
const t2=await De(B.tsubo(.95,'#f0c450'),.4,.03,4.0,.95);
await Hi('down',[.4,1.0,4.1],'ゆびを したへ うごかして、|みずを くもう。§指を下へ動かして、|水をくもう。',v=>{t2.rotation.z=-.9*S(v*PI);t2.position.y=.03+.35*S(v*PI)},{sfx:'splash',n:2});
await say('cream',"この みずに ちかって\nうそを ついたら……。§この水に誓って\n嘘をついたら……。",{f:'normal'});
const K=['1ねん ねむったまま§1年眠ったまま','9ねん なかまはずれ§9年仲間はずれ','10ねんめに もどれる§10年目に戻れる'];for(const s of K){const g=ji([t(q(s))],2.5,.66,{f:34,col:'#3a3a8a'});await mado(g,.35,1.3,3.2);sfx('tick',3);await wait(.9);await kesu(g)}
await say('cream',"だから かみさまは、\nやくそくに とっても\nしんちょうなの。§だから神様は、\n約束にとっても\n慎重なの。",{f:'flat'});
}}]});

/* ── 第22章 ── */
NK.SHO({no:22,t:"そらを ささえる アトラス§空を支えるアトラス",nm:{chashiro:"アトラス",kijishiro:"エピメテウス",gin:"メノイティオス",kinme:"ヘスペリス"},kigae:k=>{HM.kigae('chashiro','atla',HM.IS.atla);HM.kigae('kijishiro','epi',HM.IS.epi);HM.kigae('gin','hita',HM.IS.hita);HM.kigae('kinme','aphro',HM.IS.aphro);},music:MU,Q:[["だい1もん。\nアトラスの ばつは？§第1問。\nアトラスの罰は？",["いわを はこぶ§岩を運ぶ","そらを ささえる§空を支える","みずを くむ§水をくむ"],1,"せいかい！ あたまと てで、\nせかいの はしで ささえて いるよ。§正解！頭と手で、\n世界の端で支えているよ。"],["だい2もん。\nプロメテウスの なまえの いみは？§第2問。\nプロメテウスの名前の意味は？",["さきに かんがえる§先に考える","あとで かんがえる§後で考える","かんがえない§考えない"],0,"せいかい！ おとうとの エピメテウスは\n「あとで かんがえる」だよ。§正解！弟のエピメテウスは\n「後で考える」だよ。"],["だい3もん。\nアトラスの そばで\nうたって いるのは？§第3問。\nアトラスのそばで\n歌っているのは？",["ムーサ","ニンフ","ヘスペリデス"],2,"せいかい！ ゆうぐれの めがみたち。\nきんの りんごを まもって いるよ。§正解！夕暮れの女神たち。\n金のりんごを守っているよ。"]],
R:{d:[['空','そら'],'を ',['支','ささ'],'える ',['者','もの']],w:SHI,i:"ティタンの イアペトスには 4にんの むすこが いた。ちからじまんの アトラスは、せかいの はてで そらを ささえる ばつを うけた。のこりの プロメテウスと エピメテウスが、つぎの はなしの しゅやくに なる。§ティタンのイアペトスには4人の息子がいた。力自慢のアトラスは、世界の果てで空を支える罰を受けた。残りのプロメテウスとエピメテウスが、次の話の主役になる。",s:KOTO,L:["ちずの ほんを「アトラス」と いうのは、ひょうしに アトラスの えが つかわれたから。§地図の本を「アトラス」というのは、表紙にアトラスの絵が使われたから。","たいせいよう（アトランティック）も、アトラスの なまえから きて いる。§大西洋（アトランティック）も、アトラスの名前から来ている。","えでは ちきゅうを かついで みえるが、ほんとうは「てん」を ささえて いる。§絵では地球をかついで見えるが、本当は「天」を支えている。"]},G:{n:"そらを おとすな§空を落とすな"},P:[
{n:"4にんの きょうだい§4人のきょうだい",async f(){
await enter('herikon',[['chashiro',-1.95,2.8,.3,0,.84],['gin',-.7,3.1,.2,0,.72],['hachi',.6,2.9,-.1,0,.78],['kijishiro',1.85,3.1,-.3,0,.72]]);
await read("ティタンの イアペトスには、\n4にんの むすこが\nいました。§ティタンのイアペトスには、\n4人の息子が\nいました。");
const N=['chashiro','gin','hachi','kijishiro'];await ten8(N.map(n=>()=>c[n].headPos(.1)),ato('きょうだいを さわろう。§きょうだいをさわろう。','にん','人'),async(p,i)=>{const n=N[p.i];hop(n,.2);await say(n,br(['アトラス！|ちからなら だれにも まけん！§アトラス！|力ならだれにも負けん！','メノイティオス！|おれさまが いちばん えらい！§メノイティオス！|おれさまが一番偉い！','プロメテウス。なまえの いみは|「さきに かんがえる」です。§プロメテウス。名前の意味は|「先に考える」です。','エピメテウス！ いみは……|えっと、あとで かんがえる！§エピメテウス！意味は……|えっと、後で考える！'][p.i]),{f:['happy','hunt','normal','happy'][p.i]})});
await say('hachi',"……そのまんま ですね。§……そのまんまですね。",{f:'flat'});
}},
{n:"いばりんぼう§いばりんぼう",async f(){
await enter('senjo',[['gin',0,2.8,0,0,.90]]);
await say('gin',"ゼウスなんか、\nおれさまの ゆび 1ぽんで\nじゅうぶんだ！§ゼウスなんか、\nおれさまの指1本で\n十分だ！",{f:'hunt',k:'big'});
await Ta([0,2.6,2.6],1,'そらを さわると……。§空をさわると……。',async()=>{const z=B.inazuma(1.5);add(z,0,3.4,2.6);await tween(.22,v=>z.position.y=3.4-2.6*v,'in');sfx('boom');z.visible=false;L9('ikusa','#f8f0d8',.06);Ba(0,1,3,60,['#ffe04a','#fff'],2.8);await wait(.2);L9('ikusa',null,.6);c.gin.face('shock');c.gin.tiltG.rotation.z=.2});
await say('gin',"……いまの、なし。§……今の、なし。",{f:'shock'});
await read("メノイティオスは、いばりすぎて\nくらやみへ おくられました。§メノイティオスは、いばりすぎて\n暗闇へ送られました。");
}},
{n:"おもい おもい ばつ§重い重い罰",async f(){
await enter('yakatahi',[['chashiro',0,3.0,0,0,.88]]);
await read("たたかいに まけた アトラスには、\nとくべつな ばつが\nあたえられました。§戦いに負けたアトラスには、\n特別な罰が\n与えられました。");
const s=new T.Group(),m=me(new T.SphereGeometry(1.0,36,24),new T.MeshStandardMaterial({color:'#3a58b8',roughness:.5}),s,0,1.0,0);for(let i=0;i<22;i++){const a=i*2.4,b=-1.2+2.4*((i*7)%22)/22,o=B.hoshi9(.07);o.tomosu(1);o.position.set(S(a)*Co(b)*1.02,1+S(b)*1.02,Math.abs(Co(a)*Co(b))*1.02);s.add(o)}add(s,0,3.7,2.8);
await Hi('down',[0,2.6,3.2],'ゆびを したへ うごかして、|そらを のせよう……。§指を下へ動かして、|空をのせよう……。',v=>{s.position.y=mix(3.7,1.52,v);if(v>.6){ue(['chashiro'],1);c.chashiro.face('angry')}},{sfx:'gon',n:4});
await say('chashiro',"お、お、おもいーーっ！！§お、お、重いーーっ！！",{f:'angry',k:'big'});
await read("せかいの はてで、そらが\nおちないように ささえる。\nそれが アトラスの しごとです。§世界の果てで、空が\n落ちないように支える。\nそれがアトラスの仕事です。");
}},
{n:"ゆうぐれの うた§夕暮れの歌",async f(){
await enter('akebono',[['chashiro',1.3,2.8,-.2,0,.82],['kinme',-1.2,3.0,.4,0,.78]]);
ue(['chashiro'],1);const o9=B.kumo9(1.6,'#8aa8e8');add(o9,1.3,1.75,2.8);
await say('chashiro',"あの……。ちょっとだけ、\nかわって くれへん……\nくれませんか？§あの……。ちょっとだけ、\n代わってくれへん……\nくれませんか？",{f:'flat'});
await say('kinme',"ごめんなさい。わたしは、\nきんの りんごの ばんなの。\nかわりに うたって あげる。§ごめんなさい。わたしは、\n金のりんごの番なの。\n代わりに歌ってあげる。",{f:'happy'});
const A=[-1.9,-1.1,-.3].map((x,i)=>{const o=P8([me(new T.SphereGeometry(.19,20,16),new T.MeshStandardMaterial({color:'#f0c040',metalness:.5,roughness:.3}),new T.Group(),0,.2,0).parent,0,0],[me(new T.SphereGeometry(.07,10,6),'#5a9a3a',new T.Group(),.07,.43,0).parent,0,0]);return Pu(o,x,.03,4.2,1,i*.1)});await wait(.4);
await ten8(A,ato('きんの りんごを さわって、|うたを きこう。§金のりんごをさわって、|歌を聞こう。','つ','つ'),async(p,i)=>{for(let j=0;j<3;j++){sfx('koto',i*2+j);await wait(.16)}Ba(p.p.position.x,.7,4.3,14);await tween(.3,v=>p.p.position.y=.03+.25*S(v*PI))});
await say('chashiro',"……すこし、かるく なった\nきが する。§……少し、軽くなった\n気がする。",{f:'happy'});
}},
{n:"のこった ふたり§残った二人",async f(){
await enter('herikon',[['hachi',-.9,2.8,.2,0,.88],['kijishiro',1.0,2.9,-.2,0,.82]]);
await say('kijishiro',"にいさん、ぼくたちも\nばつを うけるの？§兄さん、ぼくたちも\n罰を受けるの？",{f:'sad'});
await say('hachi',"いいえ。わたしたちは\nゼウスの がわに つきました。\nさきに かんがえましたから。§いいえ。わたしたちは\nゼウスの側につきました。\n先に考えましたから。",{f:'normal'});
await say('kijishiro',"さすが にいさん！\nぼくは いま かんがえてた！§さすが兄さん！\nぼくは今考えてた！",{f:'happy'});
await Ta([0,1.0,3.4],2,'ふたりを さわって、|げんきづけよう！§二人をさわって、|元気づけよう！',async i=>{hop(i?'kijishiro':'hachi',.3);sfx('ting',i*4);Ba(i?1:-.9,1.2,3.2,16)});
await say('hachi',"（……それに、わたしには\nまもりたい ものが\nあるのです）§（……それに、わたしには\n守りたいものが\nあるのです）",{f:'happy',k:'omou'});
await read("プロメテウスの ものがたりは、\nだい5まくで。§プロメテウスの物語は、\n第五幕で。");
}}]});

/* ── 第23章 ── */
NK.SHO({no:23,t:"かいぶつ テュポン§怪物テュポン",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\nテュポンの かたから\nはえて いるのは？§第1問。\nテュポンの肩から\n生えているのは？",["100の ヘビの あたま§百のヘビの頭","100ぽんの て§100本の手","つばさ§翼"],0,"せいかい！ いろんな こえで\nなくんだって。§正解！いろんな声で\n鳴くんだって。"],["だい2もん。\nテュポンの おかあさんは？§第2問。\nテュポンのお母さんは？",["レア","ニュクス","ガイア"],2,"せいかい！ ティタンが まけた あとに\nうまれた、すえっこだよ。§正解！ティタンが負けた後に\n生まれた、末っ子だよ。"],["だい3もん。\nテュポンから うまれたのは？§第3問。\nテュポンから生まれたのは？",["おだやかな なみ§穏やかな波","わるい あらしの かぜ§悪い嵐の風","にじ§虹"],1,"せいかい！ ふねを こまらせる\nあらしの かぜだよ。§正解！船を困らせる\n嵐の風だよ。"]],
R:{d:[['怪物','かいぶつ'],' テュポン'],w:SHI,i:"ガイアは さいごに、100の ヘビの あたまを もつ かいぶつ テュポンを うんだ。せかいを うばおうと した テュポンを、ゼウスは かみなりで たおし、タルタロスへ なげおとした。§ガイアは最後に、百のヘビの頭を持つ怪物テュポンを産んだ。世界を奪おうとしたテュポンを、ゼウスは雷で倒し、タルタロスへ投げ落とした。",s:KOTO,L:["「たいふう」と ことばの おとが にて いるので、テュポンが もとだと いう せつも あるが、はっきりしない。§「台風」と言葉の音が似ているので、テュポンが元だという説もあるが、はっきりしない。","あとの じだいには、テュポンは シチリアの エトナかざんの したに いて、あばれると ふんかすると かんがえられた。§後の時代には、テュポンはシチリアのエトナ火山の下にいて、暴れると噴火すると考えられた。","ノトス、ボレアス、ゼピュロスは よい かぜなので、テュポンの こどもでは ない。§ノトス、ボレアス、ゼピュロスは良い風なので、テュポンの子どもではない。"]},G:{n:"ヘビの あたまを たたけ§ヘビの頭をたたけ"},P:[
{n:"ガイアの いかり§ガイアの怒り",async f(){
await enter('hosora9',[['mike',0,2.7,0,0,.90]]);
await say('mike',"こんどは ティタンたちが\nちの そこで ないて いる。§今度はティタンたちが\n地の底で泣いている。",{f:'sad'});
await say('mike',"どうして みんな、\nわたしの こを とじこめるの！§どうしてみんな、\nわたしの子を閉じこめるの！",{f:'angry'});
await Ta([0,.4,3.8],3,'だいちが ゆれる……。§大地が揺れる……。',async i=>{sfx('boom');Ba((i-1)*1.2,.3,3.9,20,['#8a6a54','#c8a080']);await tween(.5,v=>c.mike.root.position.x=.05*S(v*50)*(1-v))});
await read("ガイアは タルタロスとの あいだに、\nさいごの こを うみました。§ガイアはタルタロスとの間に、\n最後の子を産みました。");
}},
{n:"テュポン あらわる§テュポン現る",async f(){
await enter('senjo',[['boss',-1.9,3.4,.5,0,.70]]);
const t9=B.tyufon(1.25);add(t9,.5,-2.4,2.0);sfx('boom');
await Hi('up',[.5,1.0,3.0],'ゆびを うえへ うごかすと……。§指を上へ動かすと……。',v=>t9.position.y=mix(-2.4,.05,v),{sfx:'gon',n:5});
await read("グオオオオオオーーッ！！§グオオオオオオーーッ！！");
await read("かたには 100の ヘビの あたま。\nめからは ひが ふきだします。§肩には百のヘビの頭。\n目からは火がふき出します。");
await say('boss',"な、なんや これぇ！！§な、なんやこれぇ！！",{f:'shock',k:'big'});
}},
{n:"100の こえ§百の声",async f(){
await enter('senjo',[['boss',-2.0,3.5,.5,0,.66]]);
const t9=B.tyufon(1.25);add(t9,.5,.05,2.0);
await read("100の あたまは、みんな\nちがう こえで なきました。§百の頭は、みんな\n違う声で鳴きました。");
await ten8([V(-.9,1.5,2.5),V(-.1,2.3,2.5),V(1.1,2.3,2.5),V(1.9,1.5,2.5)],ato('ヘビの あたまを さわろう。§ヘビの頭をさわろう。','つ','つ'),async(p,i)=>{sfx(['boing','gon','squeak','whistle'][p.i]);Ba(p.p.x,p.p.y,2.7,12,['#8ab84a','#fff']);await read(br(['モォー！|うしの こえ。§モォー！|牛の声。','ガオー！|ライオンの こえ。§ガオー！|ライオンの声。','キャンキャン！|こいぬの こえ。§キャンキャン！|子犬の声。','ピュイー！|やまに ひびく くちぶえ。§ピュイー！|山にひびく口笛。'][p.i]))});
await say('boss',"……こいぬだけ\nかわいいやないか。§……子犬だけ\nかわいいやないか。",{f:'flat'});
}},
{n:"ひとりの たたかい§一人の戦い",async f(){
await enter('senjo',[['boss',-1.5,3.2,.5,0,.84]]);
const t9=B.tyufon(1.2);add(t9,.9,.05,1.9);
await say('boss',"（こわい。にげたい。\n……でも、みんなの いえが\nなくなって まう）§（こわい。逃げたい。\n……でも、みんなの家が\nなくなってまう）",{f:'sad',k:'omou'});
await say('boss',"わしが あいてや！！§わしが相手や！！",{f:'hunt',k:'big'});
await Ha('right',4,[0,1.4,3.6],'ゆびを みぎへ はらって、|かみなりを なげろ！§指を右へ払って、|雷を投げろ！',async i=>{sfx('whoosh');hop('boss',.3);const z=B.inazuma(1.1);add(z,-1.2,1.0,3.2);await fly(z,.9,1.0,2.6,.5,.35,-2);z.visible=false;sfx('boom');L9('ikusa','#f8f0d8',.05);Ba(.9,1.2,2.8,40,['#ffe04a','#fff','#8ab84a'],2.6);await wait(.1);L9('ikusa',null,.4);tween(.4,v=>{t9.rotation.z=.06*(i+v)});await tween(.3,v=>t9.scale.setScalar(1.2-.07*(i+v)))});
sfx('boom');await tween(1.1,v=>{t9.position.y=.05-2.8*v;t9.rotation.z=.24+.4*v});t9.visible=false;
await read("テュポンは ついに たおれ、\nタルタロスへ\nおちて いきました。§テュポンはついに倒れ、\nタルタロスへ\n落ちていきました。");
}},
{n:"あらしの あと§嵐の後",async f(){
await enter('herikon',[['boss',-1.0,2.9,.3,0,.86],['mike',1.1,2.8,-.3,0,.84]]);
L9('hikari','#5a7a9a',0);const n=B.niji(.95);add(n,0,.2,1.0);
await say('boss',"へとへとや……。\nもう 1ぽも うごけへん。§へとへとや……。\nもう一歩も動けへん。",{f:'sleep'});
await say('mike',"ゼウス……。\nわたしが まちがって いたわ。§ゼウス……。\nわたしが間違っていたわ。",{f:'sad'});
await Ta([.1,.9,3.3],2,'ふたりを なかなおり させよう。§二人を仲直りさせよう。',async i=>{sfx('heart',1);Ba(0,1.1,3.3,20,['#f8a8b8','#fff','#ffe27a']);await tween(.4,v=>{c.boss.root.position.x=-1.0+.14*(i+v);c.mike.root.position.x=1.1-.14*(i+v)})});
await say('mike',"これからは、あなたが\nせかいを まもって ちょうだい。§これからは、あなたが\n世界を守ってちょうだい。",{f:'happy'});
await read("のこった かぜは、いまも うみで\nあらしを おこすそうです。§残った風は、今も海で\n嵐を起こすそうです。");
}}]});

/* ── 第24章 ── */
NK.SHO({no:24,t:"かみがみの おう ゼウス§神々の王ゼウス",nm:{kemuri:"ハデス",saba:"ポセイドン",usumike:"ヘラ",koge:"デメテル",cream:"ヘスティア"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('saba','pose',HM.IS.pose);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('koge','deme',HM.IS.deme);HM.kigae('cream','hesu',HM.IS.hesu);},music:MU,Q:[["だい1もん。\nゼウスは どうやって\nおうに なった？§第1問。\nゼウスはどうやって\n王になった？",["みんなに えらばれた§みんなに選ばれた","かってに なのった§勝手に名乗った","くじで きめた§くじで決めた"],0,"せいかい！ ガイアの すすめで、\nかみがみが たのんだんだ。§正解！ガイアのすすめで、\n神々が頼んだんだ。"],["だい2もん。\nうみの おうに なったのは？§第2問。\n海の王になったのは？",["ハデス","ヘリオス","ポセイドン"],2,"せいかい！ ハデスは めいかい、\nゼウスは そらだよ。§正解！ハデスは冥界、\nゼウスは空だよ。"],["だい3もん。\nおうに なって さいしょに\nした ことは？§第3問。\n王になって最初に\nしたことは？",["ごちそうを たべた§ごちそうを食べた","みんなに やくめを わけた§みんなに役目を分けた","たびに でた§旅に出た"],1,"せいかい！ クロノスとは ちがう\nおうさまに なったんだね。§正解！クロノスとは違う\n王様になったんだね。"]],
R:{d:[['王','おう'],' ゼウス'],w:SHI,i:"たたかいの あと、かみがみは ガイアの すすめで ゼウスを おうに えらんだ。ゼウスは ひとりじめせず、みんなに やくめと めいよを わけた。§戦いの後、神々はガイアのすすめでゼウスを王に選んだ。ゼウスは独り占めせず、みんなに役目と名誉を分けた。",s:KOTO,L:["3にんの きょうだいが くじで そら、うみ、めいかいを わけた はなしは、ホメロスの「イリアス」に ある。§三人のきょうだいがくじで空、海、冥界を分けた話は、ホメロスの『イリアス』にある。","ローマでは ゼウスを「ユピテル」と よぶ。もくせいの なまえ「ジュピター」。§ローマではゼウスを「ユピテル」と呼ぶ。木星の名前「ジュピター」。","ヘスティアは おうちの かまどの ひを まもる めがみ。むかしの ギリシャでは、しょくじの はじめと おわりに いのった。§ヘスティアは家のかまどの火を守る女神。昔のギリシャでは、食事の始めと終わりに祈った。"]},G:{n:"だれの しごと？§だれの仕事？"},P:[
{n:"だれが おうさま？§だれが王様？",async f(){
await enter('orympo',[['saba',-1.9,2.9,.4,0,.72],['kemuri',-.75,3.3,.2,0,.72],['usumike',.55,3.3,-.1,0,.72],['koge',1.75,2.9,-.3,0,.72]]);
await say('saba',"たたかいは おわった。\nつぎの おうを きめよう。§戦いは終わった。\n次の王を決めよう。",{f:'normal'});
await Ta([0,1.4,3.4],4,'みんなの いけんを きこう。§みんなの意見を聞こう。',async i=>{const N=['saba','kemuri','usumike','koge'];hop(N[i],.2);await say(N[i],br(['いちばん がんばったのは|ゼウスだ！§一番がんばったのは|ゼウスだ！','……いぎ なし。§……異議なし。','ちょっと たよりないけど、|やさしい こよ。§ちょっと頼りないけど、|やさしい子よ。','ガイアおばあさまも、|そう おっしゃって いたわ。§ガイアおばあさまも、|そうおっしゃっていたわ。'][i]),{f:'happy'})});
}},
{n:"おうに なる ひ§王になる日",async f(){
await enter('orympo',[['boss',0,2.6,0,0,.92]]);
await say('boss',"わ、わしで ええの？\nすえっこやで？§わ、わしでええの？\n末っ子やで？",{f:'wide'});
const i9=B.isu9(1.25);await De(i9,0,.03,1.7,1.25);
await Hi('up',[0,1.0,3.0],'ゆびを うえへ うごかして、|おうざに のせよう！§指を上へ動かして、|王座にのせよう！',v=>{c.boss.root.position.set(0,.55*v,mix(2.6,1.95,v))});
sfx('hakushu',2.6,1);sfx('chime');Ba(0,2.2,2.4,90,['#ffe27a','#fff','#c8a0f0'],2.6);
await say('boss',"よっしゃ！\nみんなが わらえる\nせかいに するで！§よっしゃ！\nみんなが笑える\n世界にするで！",{f:'happy',k:'big'});
await say('boss',"（とうちゃんみたいには\nならへんぞ……）§（とうちゃんみたいには\nならへんぞ……）",{f:'flat',k:'omou'});
}},
{n:"そらと うみと めいかい§空と海と冥界",async f(){
await enter('orympo',[['boss',0,2.7,0,0,.84],['saba',-1.5,2.9,.3,0,.80],['kemuri',1.5,2.9,-.3,0,.80]]);
await say('boss',"ひとりじめは せえへん。\n3にんで わけよ。\nくじびきや！§独り占めはせえへん。\n三人で分けよ。\nくじ引きや！",{f:'normal'});
await Ka(['そら§空','うみ§海','めいかい§冥界'],'くじを ひこう！§くじを引こう！',[()=>say('boss','そらは わしや！\nかみなりも よう にあうやろ。§空はわしや！\n雷もよう似合うやろ。',{f:'happy'}),()=>say('saba','うみは おれだ！\nおなかの なかより\nずっと ひろいぞ！§海はおれだ！\nおなかの中より\nずっと広いぞ！',{f:'happy'}),()=>say('kemuri','めいかいか。\n……しずかで、いい。§冥界か。\n……静かで、いい。',{f:'happy'})],{col:'#7a2a9a'});
await read("だいちと オリュンポスは、\nみんなの ものに しました。§大地とオリュンポスは、\nみんなのものにしました。");
}},
{n:"みんなの しごと§みんなの仕事",async f(){
await enter('orympo',[['cream',-1.6,2.9,.3,0,.62],['koge',0,2.9,0,0,.78],['usumike',1.6,2.9,-.3,0,.78]]);
await read("ほかの かみがみにも、\nたいせつな やくめが\nわたされました。§ほかの神々にも、\n大切な役目が\n渡されました。");
const o=[B.hi9(.9),B.mugi9(1.3),P8([B.haato(1.1),0,0])];
await Mo(o,'やくめの しるしを わたそう！§役目のしるしを渡そう！',[()=>say('cream','おうちの ひを まもるわ。\nみんなの かえる ばしょよ。§お家の火を守るわ。\nみんなの帰る場所よ。',{f:'happy'}),()=>say('koge','ムギと はたけは\nわたしに まかせて。§麦と畑は\nわたしに任せて。',{f:'happy'}),()=>say('usumike','けっこんと かぞくを\nまもります。\n……うわきは ゆるしません。§結婚と家族を\n守ります。\n……浮気は許しません。',{f:'hunt'})],{g:1.5});
await read("あたらしい せかいの\nきまりが できました。§新しい世界の\n決まりができました。");
}},
{n:"だい4まくの おわり§第四幕の終わり",async f(){
await enter('shinden10',[['sabi',0,2.9,0,0,.88]]);
await say('sabi',"カオスから はじまった せかいに、\nようやく ちつじょが\nうまれたのじゃ。§カオスから始まった世界に、\nようやく秩序が\n生まれたのじゃ。",{f:'happy'});
await keizu([['ウラノス',['#2a2228'],330,90],['ガイア',['#f0e4d4','#c87a3a'],710,90],['クロノス',['#e09a50'],330,270],['レア',['#f8f4ee'],710,270],['ゼウス',['#7a6a50'],140,480,'そらと かみなりの おう。\nすえっこ。§空と雷の王。\n末っ子。'],['ポセイドン',['#9aa0a8'],390,480,'うみの おう。\nじしんも おこします。§海の王。\n地震も起こします。'],['ハデス',['#3a3440'],640,480,'めいかいの おう。\nちかの たからも かれの もの。§冥界の王。\n地下の宝も彼のもの。'],['ヘラ',['#e8d8cc'],890,480,'かみがみの じょおうに なる\nめがみ。§神々の女王になる\n女神。']],[[0,1],[0,2],[1,3],[2,3],[2,4],[2,5],[3,6],[3,7]],'3だいの かぞくを みよう。\n（あと {n}にん）§三代の家族を見よう。\n（あと{n}人）');
await say('sabi',"じゃが、だいちには まだ\nよわくて さむがりの\nいきものが おった……。§じゃが、大地にはまだ\n弱くて寒がりの\n生き物がおった……。",{f:'normal'});
await say('sabi',"にんげん、じゃよ。§人間、じゃよ。",{f:'happy'});
}}]});
}
