/* 神統記 第2幕 */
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
/* ── 第6章 ── */
NK.SHO({no:6,t:"おおきな かま§大きな鎌",nm:{hyou:"オケアノス",ginge:"コイオス",usumike:"テミス"},kigae:k=>{HM.kigae('hyou','pose',HM.IS.pose);HM.kigae('ginge','hita',HM.IS.hita);HM.kigae('usumike','meti',HM.IS.meti);},music:MU,Q:[["だい1もん。\nガイアが つくった かまは、\nなにで できて いる？§第1問。\nガイアが作った鎌は、\n何でできている？",["きん§金","はいいろの かたい いし§灰色のかたい石","こおり§氷"],1,"せいかい！ 「アダマス」と いう、\nとても かたい いし なんだ。§正解！「アダマス」という、\nとてもかたい石なんだ。"],["だい2もん。\nこどもたちの なかで、\nただ ひとり こたえたのは？§第2問。\n子どもたちの中で、\nただ一人答えたのは？",["クロノス","レア","オケアノス"],0,"せいかい！ すえっこの クロノスが、\n「ぼくが やる」と いったんだ。§正解！末っ子のクロノスが、\n「ぼくがやる」と言ったんだ。"],["だい3もん。\nクロノスは どこで まった？§第3問。\nクロノスはどこで待った？",["くもの うえ§雲の上","うみの なか§海の中","ものかげ§物かげ"],2,"せいかい！ ガイアが かくして、\nまちぶせ させたんだよ。§正解！ガイアが隠して、\n待ちぶせさせたんだよ。"]],
R:{d:['ガイアの ',['鎌','かま']],w:SHI,i:"ガイアは かたい いしから おおきな かまを つくり、ウラノスを とめて ほしいと こどもたちに たのんだ。みんなが おそれる なか、すえっこの クロノスが ひきうけた。§ガイアは固い石から大きな鎌を作り、ウラノスを止めてほしいと子どもたちに頼んだ。みんなが恐れる中、末っ子のクロノスが引き受けた。",s:KOTO,L:["「アダマス」は「まけない・こわれない」と いう いみ。えいごの「ダイヤモンド」の もとに なった ことば。§「アダマス」は「負けない・壊れない」という意味。英語の「ダイヤモンド」の元になった言葉。","クロノスは、しの なかで「わるぢえの はたらく クロノス」と よばれる。§クロノスは、詩の中で「悪知恵の働くクロノス」と呼ばれる。","クロノスの かまは、えや ちょうこくで かれの めじるしに なった。§クロノスの鎌は、絵や彫刻で彼の目印になった。"]},G:{n:"かまを とごう§鎌をとごう"},P:[
{n:"はいいろの いし§灰色の石",async f(){
await enter('horaana',[['mike',0,2.8,0,0,.88]]);
await read("ガイアは、じぶんの からだの おくで\nはいいろの かたい いしを\nつくりました。§ガイアは、自分の体の奥で\n灰色のかたい石を\n作りました。");
await say('mike',"この いしなら、\nどんな ものも\nきれるはずよ。§この石なら、\nどんなものも\n切れるはずよ。",{f:'normal'});
const s=await De(B.iwa9(1.2,'#a8acb4'),0,.03,4.1,1.2);const k=B.kama(1.25);add(k,0,.05,4.05);k.visible=false;
await Ta([0,.5,4.1],4,'いしを たたいて、|かまの かたちに しよう！§石をたたいて、|鎌の形にしよう！',async i=>{sfx('clang');Ba(0,.6,4.2,14+i*6,['#fff','#c8d4e8','#ffe27a']);s.scale.set(1.2-.12*i,1.2+.10*i,1.2-.2*i);if(i===3){s.visible=false;k.visible=true;tween(.5,v=>k.scale.setScalar(.1+1.15*v),'back');sfx('chime')}});
await read("ギザギザの はを もつ、\nおおきな かまが\nできあがりました。§ギザギザの刃を持つ、\n大きな鎌が\n出来上がりました。");
await say('mike',"でも、わたし ひとりでは\nウラノスを とめられない。§でも、わたし一人では\nウラノスを止められない。",{f:'sad'});
}},
{n:"おかあさんの そうだん§お母さんの相談",async f(){
await enter('horaana',[['mike',0,2.5,0,0,.84],['hyou',-1.9,3.0,.5,0,.66],['ginge',-.95,3.3,.3,0,.66],['usumike',.95,3.3,-.3,0,.66],['shiro',1.9,3.0,-.5,0,.66]]);
await say('mike',"こどもたち。\nおとうさまの ひどい おこないを、\nやめさせましょう。§子どもたち。\nお父さまのひどい行いを、\nやめさせましょう。",{f:'sad'});
const N=['hyou','ginge','usumike','shiro'];
await ten8(N.map(n=>()=>c[n].headPos(.1)),ato('きょうだいを さわって、|きもちを きこう。§きょうだいをさわって、|気持ちを聞こう。','にん','人'),async(p,i)=>{const n=N[p.i];await say(n,['か、かわの ながれが|いそがしくて……。§か、川の流れが|忙しくて……。','きゅうに おなかが……。§急におなかが……。','きまりでは……でも……。§決まりでは……でも……。','おかあさま……|こわいわ。§お母さま……|こわいわ。'][p.i].replaceAll('|','\n'),{f:['wide','shock','sad','sad'][p.i]})});
await read("みんな、おそろしくて\nだまって しまいました。§みんな、恐ろしくて\n黙ってしまいました。");
await say('mike',"……だれも、いないの？§……だれも、いないの？",{f:'sad'});
}},
{n:"わいが やったる！§わいがやったる！",async f(){
await enter('horaana',[['mike',-1.2,2.8,.3,0,.86]]);
await read("その ときです。\nいちばん うしろから、\nこえが しました。§その時です。\n一番後ろから、\n声がしました。");
await Aw('chatora',1.15,2.9,-.3,.84);hop('chatora',.35);
await say('chatora',"かあちゃん、\nわいが やったる！§かあちゃん、\nわいがやったる！",{f:'hunt',k:'big'});
await say('chatora',"さきに ひどい ことを したんは、\nとうちゃんの ほうや！§先にひどいことをしたんは、\nとうちゃんの方や！",{f:'angry'});
await say('mike',"クロノス！\nなんて ゆうきの ある こ！§クロノス！\nなんて勇気のある子！",{f:'happy'});
const k=await De(B.kama(1.1),-.9,.05,4.0,1.1);
await Ta([-.5,.8,4.0],1,'かまを さわって、|クロノスに わたそう！§鎌をさわって、|クロノスに渡そう！',async()=>{sfx('sparkle');await fly(k,.62,.05,3.75,.5,.9);Ba(.9,1,3.9,26)});
await say('chatora',"おもっ！\n……いや、ぜんぜん\nおもないで。§重っ！\n……いや、全然\n重ないで。",{f:'wide'});
}},
{n:"ものかげで まつ§物かげで待つ",async f(){
await enter('hosora9',[['chatora',0,3.0,0,0,.84]]);
await read("ガイアは クロノスを\nものかげに かくしました。§ガイアはクロノスを\n物かげに隠しました。");
const R=[[-1.5,4.0],[0,4.15],[1.5,4.0]].map(([x,z],i)=>{const o=B.iwa9(1.25,'#5a6478');add(o,x,-1.3,z);return o});
await Ha('up',3,[0,.8,4.2],'ゆびを うえへ はらって、|いわで かくそう！§指を上へ払って、|岩で隠そう！',async i=>{sfx('gon');await tween(.45,v=>R[i].position.y=-1.3+1.33*v,'back')});
await say('chatora',"（ドキドキ……。\nおなか なったら\nどないしよ）§（ドキドキ……。\nおなか鳴ったら\nどないしよ）",{f:'wide',k:'omou'});
sfx('boing');await wait(.3);
await read("ぐうううう〜。§ぐうううう〜。");
await say('chatora',"しーっ！\nしずかに せえ、わいの おなか！§しーっ！\n静かにせえ、わいのおなか！",{f:'shock'});
await read("やがて、よるを つれて\nウラノスが おりて きます……。§やがて、夜を連れて\nウラノスが下りてきます……。");
}},
{n:"ウラノスが くる§ウラノスが来る",async f(){
await enter('hosora9',[['kuro',0,2.3,0,2.4,.90],['mike',-1.4,3.1,.3,0,.80]]);
Uk('kuro',2.4);await hiro();
await say('kuro',"ガイアよ。\nよるの ぬのを かけて やろう。§ガイアよ。\n夜の布をかけてやろう。",{f:'normal'});
await say('mike',"……ええ。\nまって いたわ。§……ええ。\n待っていたわ。",{f:'normal'});
await Hi('down',[0,2.4,2.8],'ゆびを したへ うごかして、|ウラノスを おろそう……。§指を下へ動かして、|ウラノスを下ろそう……。',v=>{c.kuro.root.position.y=mix(2.4,.5,v);c.kuro.saga=v},{sfx:'soft'});
await Aw('chatora',1.5,3.3,-.6,.74);c.chatora.face('hunt');sfx('heart',2);
await say('chatora',"（……いまや！）§（……今や！）",{f:'hunt',k:'omou'});
await read("クロノスは、みぎてに かまを\nにぎりしめました。§クロノスは、右手に鎌を\nにぎりしめました。");
}}]});

/* ── 第7章 ── */
NK.SHO({no:7,t:"てんと ちが はなれる§天と地が離れる",nm:{koge:"エリニュス",ushi:"ギガス",usumike:"メリアイ"},kigae:k=>{HM.kigae('koge','shi',HM.IS.shi);HM.kigae('ushi','kuretes',HM.IS.kuretes);HM.kigae('usumike','meti',HM.IS.meti);},music:MU,Q:[["だい1もん。\nクロノスは、かまで\nなにを した？§第1問。\nクロノスは、鎌で\n何をした？",["いねを かった§稲を刈った","ウラノスを ガイアから\nひきはなした§ウラノスをガイアから\n引き離した","さかなを とった§魚をとった"],1,"せいかい！ それから そらは、\nずっと うえに あるんだ。§正解！それから空は、\nずっと上にあるんだ。"],["だい2もん。\nウラノスが こどもたちを\nよんだ なまえは？§第2問。\nウラノスが子どもたちを\n呼んだ名前は？",["ムーサ","ニンフ","ティタン"],2,"せいかい！ 「のびすぎた もの」と いう\nいみだと しに あるよ。§正解！「手を伸ばしすぎた者」という\n意味だと詩にあるよ。"],["だい3もん。\nつぎの おうさまに なったのは？§第3問。\n次の王様になったのは？",["クロノス","ウラノス","ポントス"],0,"せいかい！ でも、ウラノスの\nよげんが まって いるよ。§正解！でも、ウラノスの\n予言が待っているよ。"]],
R:{d:[['天','てん'],'と ',['地','ち'],'の わかれ'],w:SHI,i:"クロノスは かまを ふるい、ウラノスを ガイアから ひきはなした。ウラノスは そらへ さり、「いつか むくいが くる」と いいのこした。クロノスが あたらしい おうに なった。§クロノスは鎌をふるい、ウラノスをガイアから引き離した。ウラノスは空へ去り、「いつか報いが来る」と言い残した。クロノスが新しい王になった。",s:KOTO,L:["もとの しでは、クロノスは ウラノスの からだの いちぶを きりとる。この えほんでは やわらげて えがいた。§元の詩では、クロノスはウラノスの体の一部を切り取る。この絵本ではやわらげて描いた。","ながれた しずくから、ふくしゅうの めがみ エリニュス、きょじん ギガス、とねりこの きの ニンフが うまれた。§流れたしずくから、復讐の女神エリニュス、巨人ギガス、とねりこの木のニンフが生まれた。","おやを たおして おうに なる はなしは、メソポタミアや ヒッタイトの しんわにも ある。§親を倒して王になる話は、メソポタミアやヒッタイトの神話にもある。"]},G:{n:"みられる まえに かくれろ§見られる前に隠れろ"},P:[
{n:"ひとふり§一振り",async f(){
await enter('hosora9',[['chatora',-1.3,3.0,.5,0,.86],['kuro',.9,2.5,-.3,0,.88]]);
await say('chatora',"とうちゃん！\nかあちゃんと みんなを\nはなせ！§とうちゃん！\nかあちゃんとみんなを\n放せ！",{f:'angry'});
await say('kuro',"クロノス！？\nどこから でて きた！§クロノス！？\nどこから出てきた！",{f:'shock'});
const k=await De(B.kama(1.1),-.75,.05,3.9,1.1);k.rotation.z=.5;
await Ha('right',3,[0,1.0,4.0],'ゆびを みぎへ はらって、|かまを ふろう！§指を右へ払って、|鎌を振ろう！',async i=>{sfx('whoosh');hop('chatora',.2);await tween(.25,v=>{k.rotation.z=.5-1.9*v;k.position.x=-.75+.8*v});Ba(.5,1.3,3.6,20+i*12,['#fff','#8ab0ff','#ffe27a']);tween(.3,v=>c.kuro.root.position.x=.9+.12*(i+v));await tween(.25,v=>{k.rotation.z=-1.4+1.9*v;k.position.x=.05-.8*v})});
await read("ザンッ！\nだいちに おおいかぶさって いた\nそらが、きりはなされました。§ザンッ！\n大地におおいかぶさっていた\n空が、切り離されました。");
}},
{n:"そらが とおざかる§空が遠ざかる",async f(){
await enter('hosora9',[['kuro',0,2.4,0,.6,.88],['mike',-1.3,3.1,.3,0,.80],['chatora',1.3,3.1,-.3,0,.78]]);
c.kuro.blob.visible=false;await hiro();
await say('kuro',"うおおお……！\nはなれて いく……！§うおおお……！\n離れていく……！",{f:'sad'});
await Hi('up',[0,1.6,3.0],'ゆびを うえへ うごかして、|そらを おしあげよう！§指を上へ動かして、|空を押し上げよう！',v=>{c.kuro.root.position.y=.6+2.1*v;c.kuro.sc=.88-.25*v},{sp:.28});
sfx('boom');L9('hikari','#4a6a8a',1.4);Ba(0,2.9,2.8,60,['#fff','#8ab0ff'],2.4);
await read("てんと ちは、えいえんに\nわかれました。§天と地は、永遠に\n分かれました。");
await say('kuro',"おぼえて おけ、ティタンども！\nいつか かならず、\nむくいが くる！§覚えておけ、ティタンども！\nいつか必ず、\n報いが来る！",{f:'angry',k:'big'});
await say('chatora',"な、なんや いまの。\nえんぎ わるいわあ……。§な、なんや今の。\n縁起悪いわあ……。",{f:'wide'});
}},
{n:"あたらしい いのち§新しい命",async f(){
await enter('hara9',[['mike',0,2.6,0,0,.84]]);
await read("きずから おちた しずくを、\nだいちが うけとめました。§傷から落ちたしずくを、\n大地が受けとめました。");
await read("しばらく すると、そこから\nあたらしい いのちが\nうまれました。§しばらくすると、そこから\n新しい命が\n生まれました。");
const A=[-1.7,0,1.7].map((x,i)=>Pu(P8([B.hoshi9(.20),0,.3]),x,.05,4.0,1,i*.1)),N=['koge','ushi','usumike'];await wait(.4);
await ten8(A,ato('しずくの あとを さわろう。§しずくのあとをさわろう。','かしょ','か所'),async(p,i)=>{const x=p.p.position.x;Ba(x,.5,4.1,20);kesu(p.p);await Aw(N[p.i],x,3.35,-x*.2,.72);await say(N[p.i],['エリニュス。|わるい ことを した ものを、|どこまでも おいかけるわ。§エリニュス。|悪いことをした者を、|どこまでも追いかけるわ。','ギガス！ うまれた ときから|よろいを きてるぜ！§ギガス！生まれた時から|鎧を着てるぜ！','わたしたちは、とねりこの きの|ニンフです。§わたしたちは、とねりこの木の|ニンフです。'][p.i].replaceAll('|','\n'),{f:['flat','hunt','happy'][p.i]})});
}},
{n:"ティタンの なまえ§ティタンの名前",async f(){
await enter('shinden10',[['sabi',0,2.9,0,0,.88]]);
await say('sabi',"ウラノスは、こどもたちを\n「ティタン」と よんだ。§ウラノスは、子どもたちを\n「ティタン」と呼んだ。",{f:'normal'});
await maki8('ティタン',2.0);
await say('sabi',"「てを のばしすぎた もの」\nと いう いみじゃと、\nわしは しに かいた。§「手を伸ばしすぎた者」\nという意味じゃと、\nわしは詩に書いた。",{f:'happy'});
await say('sabi',"ほんとうの いみは、\nいまの がくしゃにも\nわからんそうじゃ。§本当の意味は、\n今の学者にも\n分からんそうじゃ。",{f:'wide'});
}},
{n:"おうさま クロノス§王様クロノス",async f(){
await enter('okyu',[['chatora',0,2.6,0,0,.90],['shiro',-1.4,2.9,.4,0,.80]]);
const w=await De(P8([B.haato(.01),0,0],[B.kabuto(.01),0,0]),0,.05,4,1);w.visible=false;
await Ta([0,1.2,2.9],1,'クロノスを さわって、|おうさまに しよう！§クロノスをさわって、|王様にしよう！',async()=>{sfx('chime');Ba(0,1.9,2.8,60);hop('chatora',.4)});
await say('chatora',"きょうから わいが\nおうさまや！§今日からわいが\n王様や！",{f:'happy',k:'big'});
await say('shiro',"おめでとう、クロノス。\nわたしを おきさきに\nして くれるのね。§おめでとう、クロノス。\nわたしをおきさきに\nしてくれるのね。",{f:'happy'});
await read("けれど クロノスは、ひとつめの\nきょじんと 100ぽんの ての こを、\nまた とじこめて しまいました。§けれどクロノスは、一つ目の\n巨人と100本の手の子を、\nまた閉じこめてしまいました。");
await say('chatora',"（あいつら つよすぎるねん。\nわいの おうざが あぶない）§（あいつら強すぎるねん。\nわいの王座が危ない）",{f:'sad',k:'omou'});
await read("やくそくを やぶられた ガイアは、\nしずかに いかりました……。§約束を破られたガイアは、\n静かに怒りました……。");
}}]});

/* ── 第8章 ── */
NK.SHO({no:8,t:"あわから うまれた めがみ§泡から生まれた女神",nm:{lilac:"アプロディテ",tare:"エロス",cream:"ヒメロス"},kigae:k=>{HM.kigae('lilac','aphro',HM.IS.aphro);HM.kigae('cream','iris',HM.IS.iris);},music:MU,Q:[["だい1もん。\nアプロディテは、\nなにから うまれた？§第1問。\nアプロディテは、\n何から生まれた？",["うみの あわ§海の泡","かい§貝","はな§花"],0,"せいかい！ 「アプロス」は\n「あわ」と いう いみだよ。§正解！「アプロス」は\n「泡」という意味だよ。"],["だい2もん。\nアプロディテが あがった しまは？§第2問。\nアプロディテが上がった島は？",["クレタ","キュプロス","にほん§日本"],1,"せいかい！ キュプロスは いまの くに\n「キプロス」だよ。§正解！キュプロスは今の国\n「キプロス」だよ。"],["だい3もん。\nあるいた あしもとに\nはえて きたのは？§第3問。\n歩いた足元に\n生えてきたのは？",["きのこ","こおり§氷","くさ§草"],2,"せいかい！ うつくしい めがみの\nまわりは、はるに なるんだね。§正解！美しい女神の\n周りは、春になるんだね。"]],
R:{d:['アプロディテの ',['誕生','たんじょう']],w:SHI,i:"うみに おちた ウラノスの からだの いちぶの まわりに、しろい あわが たち、その なかから あいと びの めがみ アプロディテが うまれた。キュテラを とおり、キュプロスに あがった。§海に落ちたウラノスの体の一部の周りに、白い泡が立ち、その中から愛と美の女神アプロディテが生まれた。キュテラを通り、キュプロスに上がった。",s:KOTO,L:["ローマでは「ウェヌス（ヴィーナス）」と よばれる。きんせいの なまえ。§ローマでは「ウェヌス（ヴィーナス）」と呼ばれる。金星の名前。","かいの うえに たつ すがたは、あとの じだいの えで ゆうめいに なった。しには かいは でて こない。§貝の上に立つ姿は、後の時代の絵で有名になった。詩には貝は出てこない。","ホメロスの しでは、ゼウスの むすめだと されて いる。§ホメロスの詩では、ゼウスの娘だとされている。"]},G:{n:"バラを うけとめよう§バラを受けとめよう"},P:[
{n:"しろい あわ§白い泡",async f(){
await enter('kaigan',[]);
await read("うみに おちた そらの かけらは、\nながい あいだ\nなみに ただよいました。§海に落ちた空のかけらは、\n長い間\n波に漂いました。");
const A=[-1.3,0,1.3].map((x,i)=>{const o=Pu(B.awa9(.7),x,.05,1.4,.7,i*.1);Yu(o,.05,.05);return o});await wait(.4);
await ten8(A,ato('しろい あわを さわって、|あつめよう！§白い泡をさわって、|集めよう！','つ','つ'),async(p,i)=>{sfx('splash');Ba(p.p.position.x,.5,1.6,18,['#fff','#c8ecf8']);await tween(.5,v=>p.p.position.x*=1-v);if(i<2)p.p.visible=false;else p.p.scale.setScalar(1.5)});
await read("あわは あつまり、ふくらみ、\nしんじゅのように\nかがやきだしました。§泡は集まり、ふくらみ、\n真珠のように\n輝きだしました。");
}},
{n:"めがみの たんじょう§女神の誕生",async f(){
await enter('kaigan',[]);
const a=B.awa9(1.9);add(a,0,.05,1.5);const g=NK.glow('#ffd8e4',2.6,.1);add(g,0,.9,1.3);
await Os([0,.6,1.7],2.0,'あわを ながく おさえて、|ひからせよう！§泡を長くおさえて、|光らせよう！',v=>{a.scale.setScalar(1.9+.6*v);g.material.opacity=.1+.8*v});
sfx('boom');Ba(0,1.2,1.8,70,['#fff','#f8b0c8','#ffe27a'],2.5);tween(.6,v=>a.scale.setScalar(2.5-1.2*v));await Aw('lilac',0,1.9,0,.88);
await say('lilac',"はじめまして。\nアプロディテよ。§はじめまして。\nアプロディテよ。",{f:'happy'});
await read("あいと うつくしさの めがみが\nうまれました。§愛と美しさの女神が\n生まれました。");
await say('lilac',"……うみの みずって、\nかみが ごわごわに なるのね。§……海の水って、\n髪がごわごわになるのね。",{f:'flat'});
}},
{n:"うみの たび§海の旅",async f(){
await enter('umi10',[['lilac',0,2.6,0,0,.70]]);
const k=B.kai9(1.35);add(k,-1.9,.0,1.25);Yu(k,.0,.05);No(k,[['lilac',0,.28,.05]]);
await iku(k,-1.9,-.1,1.25,'ゆびを みぎへ うごかして、\nキュテラの しまへ すすもう！§指を右へ動かして、\nキュテラの島へ進もう！');
await read("はじめに、キュテラの しまの\nそばを とおりました。§はじめに、キュテラの島の\nそばを通りました。");
await say('lilac',"ここも すてき。\nでも、もうすこし さきへ。§ここもすてき。\nでも、もう少し先へ。",{f:'normal'});
await iku(k,-.1,1.7,1.25,'もういちど みぎへ！\nキュプロスの しまへ！§もう一度右へ！\nキュプロスの島へ！');
await read("そして、キュプロスの しまに\nつきました。§そして、キュプロスの島に\n着きました。");
}},
{n:"あしもとの はる§足元の春",async f(){
await enter('kaigan',[['lilac',-1.7,2.9,.7,0,.84]]);
await read("めがみが すなはまを\nあるくと……。§女神が砂浜を\n歩くと……。");
const C=['#f0708a','#f8d050','#a88af0'];
await Ta(()=>c.lilac.root.position.clone().add(V(.5,.3,.7)),4,'あしもとを さわって、|あるかせよう！§足元をさわって、|歩かせよう！',async i=>{const x=-1.7+.85*(i+1);sfx('ting',i*2);await c.lilac.go(x,2.9,2.0,.3);for(let j=0;j<3;j++){const o=j===1?B.bara(1.1):j?B.kusa7(1.4):B.hana8(C[i%3],1);Pu(o,x-.55+j*.32,.03,3.75+.15*(j%2),1.1,j*.07)}Ba(x,.4,3.8,12)});
await say('lilac',"あら、くさも はなも、\nわたしに あいに きて くれたの？§あら、草も花も、\nわたしに会いに来てくれたの？",{f:'happy'});
}},
{n:"かみがみの もとへ§神々のもとへ",async f(){
await enter('kaigan',[['lilac',0,2.8,0,0,.88]]);
await Aw('tare',-1.45,3.1,.4,.58);await Aw('cream',1.45,3.1,-.4,.58);Ba(0,1.6,3.3,40,['#f8a8b8','#fff']);
await say('tare',"まってたよ！\nぼくたち、いっしょに\nいくんだ！§待ってたよ！\nぼくたち、一緒に\n行くんだ！",{f:'happy'});
await say('cream',"わたしは「あこがれ」の\nヒメロス。よろしくね！§わたしは「あこがれ」の\nヒメロス。よろしくね！",{f:'happy'});
await Ka(['ほほえみ','ささやき','あまい\nうそ§甘い嘘'],'めがみの ちからを みよう。§女神の力を見よう。',['にっこり されると、|だれもが うれしく なります。§にっこりされると、|だれもがうれしくなります。','こいびとたちの ないしょばなしも、|アプロディテの ちからです。§恋人たちの内緒話も、|アプロディテの力です。','ときどき、ちょっぴり|だまされて しまう ことも。§時々、ちょっぴり|だまされてしまうことも。'],{col:'#c8406a'});
await read("かみがみは ひとめ みて、\nみんな アプロディテを\nすきに なったそうです。§神々は一目見て、\nみんなアプロディテを\n好きになったそうです。");
}}]});

/* ── 第9章 ── */
NK.SHO({no:9,t:"よるの こどもたち§夜の子どもたち",nm:{tare:"ヒュプノス",kemuri:"タナトス",siam:"クロト",lilac:"ラケシス",usumike:"アトロポス",abi:"ネメシス",gin:"エリス"},kigae:k=>{HM.kigae('tare','nemu',HM.IS.nemu);HM.kigae('kemuri','shi',HM.IS.shi);HM.kigae('siam','moi2193',HM.IS.moi('#c8404a'));HM.kigae('lilac','moi8648',HM.IS.moi('#3a7ab0'));HM.kigae('usumike','moi8340',HM.IS.moi('#6a4a8a'));HM.kigae('abi','meti',HM.IS.meti);HM.kigae('gin','shi',HM.IS.shi);},music:MU,Q:[["だい1もん。\nねむりの かみ ヒュプノスの\nふたごの きょうだいは？§第1問。\n眠りの神ヒュプノスの\n双子のきょうだいは？",["ゆめ§夢","あさ§朝","し（タナトス）§死（タナトス）"],2,"せいかい！ ねむりは やさしく、\nしは てつの こころを もつと\nしに あるよ。§正解！眠りはやさしく、\n死は鉄の心を持つと\n詩にあるよ。"],["だい2もん。\nうんめいの いとを\nつむぐのは？§第2問。\n運命の糸を\nつむぐのは？",["モイライ","ムーサ","ゼウス"],0,"せいかい！ クロト、ラケシス、アトロポスの\n3しまいだよ。§正解！クロト、ラケシス、アトロポスの\n3姉妹だよ。"],["だい3もん。\nニュクスは だれと いっしょに\nこの こたちを うんだ？§第3問。\nニュクスはだれと一緒に\nこの子たちを産んだ？",["エレボス","ひとりで§一人で","ウラノス"],1,"せいかい！ よるは ひとりで、\nたくさんの こを うんだんだ。§正解！夜は一人で、\nたくさんの子を産んだんだ。"]],
R:{d:[['夜','よる'],'の ',['子','こ'],'どもたち'],w:SHI,i:"よるの めがみ ニュクスは、ひとりで たくさんの こを うんだ。ねむり、し、ゆめ、うんめいの 3しまい、ろうねん、あらそい など、ひとの いっしょうに かかわる かみがみだった。§夜の女神ニュクスは、一人でたくさんの子を産んだ。眠り、死、夢、運命の三姉妹、老年、争いなど、人の一生に関わる神々だった。",s:KOTO,L:["クロトは いとを つむぎ、ラケシスは ながさを きめ、アトロポスは はさみで きると される。§クロトは糸をつむぎ、ラケシスは長さを決め、アトロポスははさみで切るとされる。","「ヒュプノス」は、えいごで さいみんじゅつを いう ことばの もとに なった。§「ヒュプノス」は、英語で催眠術をいう言葉の元になった。","あらそいの めがみ エリスの こどもには「くろう」「わすれっぽさ」「うそ」「ちかい」も いる。§争いの女神エリスの子どもには「苦労」「忘れっぽさ」「嘘」「誓い」もいる。"]},G:{n:"うんめいの いとを たどろう§運命の糸をたどろう"},P:[
{n:"よるの ゆりかご§夜のゆりかご",async f(){
await enter('yoruno',[['koge',0,2.8,0,0,.88]]);
await say('koge',"わたくしには、まだ\nたくさんの こどもが います。§わたくしには、まだ\nたくさんの子どもがいます。",{f:'happy'});
await read("ニュクスは、だれの たすけも かりず\nひとりで うみました。§ニュクスは、だれの助けも借りず\n一人で産みました。");
const A=[['#b8b0e8',-1.5],['#5a5870',-.5],['#e0c8f0',.5],['#8a80d0',1.5]].map(([k,x],i)=>Pu(B.akago(.85,['#8a8a92','#3a3038','#f4f0ea','#a58a66'][i],'#fff',k),x,.05,4.1,.85,i*.1));await wait(.5);
await ten8(A,ato('よるの こを、なでて あげよう。§夜の子を、なでてあげよう。','にん','人'),async(p,i)=>{sfx('purr',.6);Ba(p.p.position.x,.9,4.2,10,['#d8d0ff','#fff']);await read(br(['ねむりの こ ヒュプノス。|すやすや。§眠りの子ヒュプノス。|すやすや。','しの こ タナトス。|じっと こちらを みて います。§死の子タナトス。|じっとこちらを見ています。','ゆめの こたち オネイロイ。|ふわふわ あそんで います。§夢の子たちオネイロイ。|ふわふわ遊んでいます。','ろうねんの こ ゲラス。|うまれた ときから しろい ひげ。§老年の子ゲラス。|生まれた時から白いひげ。'][p.i]))});
}},
{n:"ねむりと し§眠りと死",async f(){
await enter('yoruno',[['tare',-1.2,3.0,.4,0,.66],['kemuri',1.2,2.9,-.4,0,.86]]);
await say('tare',"ぼくは ヒュプノス。\nうみも だいちも しずかに まわって、\nみんなを やすませるよ。§ぼくはヒュプノス。\n海も大地も静かに回って、\nみんなを休ませるよ。",{f:'happy'});
await say('kemuri',"おれは タナトス。\nいちど つかんだら、\nはなさない。§おれはタナトス。\n一度つかんだら、\n放さない。",{f:'flat'});
await say('tare',"おにいちゃん、ことばが\nちょっと こわいよ。§お兄ちゃん、言葉が\nちょっとこわいよ。",{f:'flat'});
await say('kemuri',"……しごとだから。§……仕事だから。",{f:'sad'});
const h=await De(B.hoshi9(.3),-.4,1.2,3.9,1);h.tomosu(1);
await Ta(()=>h.position.clone(),3,'ねむりの ほしを さわって、|みんなを ねかせよう。§眠りの星をさわって、|みんなを寝かせよう。',async i=>{sfx('ting',6-i*2);await tween(.5,v=>h.position.set(-.4+.4*(i+v),1.2+.35*S(v*PI),3.9));if(i===1)c.kemuri.face('sleep');if(i===2){c.tare.face('sleep');sfx('snore')}});
await read("ねむりの ちからには、しの かみも\nゼウスさえも かないません。§眠りの力には、死の神も\nゼウスさえもかないません。");
}},
{n:"うんめいの 3しまい§運命の三姉妹",async f(){
await enter('yakatayo',[['siam',-1.4,2.9,.3,0,.84],['lilac',0,2.8,0,0,.84],['usumike',1.4,2.9,-.3,0,.84]]);
await read("うんめいの めがみ、モイライ。\nひとの いのちは、\n1ぽんの いとです。§運命の女神、モイライ。\n人の命は、\n一本の糸です。");
const o=[B.itomaki(1.05),P8([B.itomaki(.8,'#3a7ab0'),0,0]),B.hasami(1.15)];
await Mo(o,'どうぐを さわって、|しごとを きこう。§道具をさわって、|仕事を聞こう。',[()=>say('siam','クロトよ。いのちの いとを\nつむぐの。§クロトよ。命の糸を\nつむぐの。',{f:'happy'}),()=>say('lilac','ラケシスよ。いとの ながさを\nはかるの。§ラケシスよ。糸の長さを\nはかるの。',{f:'normal'}),()=>say('usumike','アトロポス。ときが きたら、\nわたしが きる。§アトロポス。時が来たら、\nわたしが切る。',{f:'flat'})],{g:1.4,nokosu:1});
await say('usumike',"かえて ほしいと いわれても、\nだめ。§変えてほしいと言われても、\nだめ。",{f:'flat'});
await read("わるい ことを した ものには、\nかみでも にんげんでも、\nかならず ばつが くだります。§悪いことをした者には、\n神でも人間でも、\n必ず罰が下ります。");
}},
{n:"あかい いと§赤い糸",async f(){
await enter('yakatayo',[['siam',-1.6,2.9,.4,0,.78],['usumike',1.6,2.9,-.4,0,.78]]);
await say('siam',"あなたも、いとを\nひいて みて。§あなたも、糸を\n引いてみて。",{f:'normal'});
const g=new T.Group(),m=me(new T.CylinderGeometry(.022,.022,1,8),'#d8404a',g,.5,0,0,0,0,PI/2);add(g,-1.25,.75,3.9);g.scale.x=.05;const e=await De(B.itomaki(.9),-1.25,.35,3.9,.9);
await Hi('right',[0,.8,4.0],'ゆびを みぎへ うごかして、|いとを のばそう！§指を右へ動かして、|糸をのばそう！',v=>{g.scale.x=.05+2.45*v;e.rotation.y=v*14},{sfx:'curl',len:.5});
sfx('chime');Ba(1.2,.8,4,26);
await read("たのしい ひも、かなしい ひも、\nぜんぶ 1ぽんに\nつながって います。§楽しい日も、悲しい日も、\n全部一本に\nつながっています。");
await say('usumike',"……ふふ。あなたの いとは、\nまだまだ ながいわ。§……ふふ。あなたの糸は、\nまだまだ長いわ。",{f:'happy'});
}},
{n:"あらそいの たね§争いの種",async f(){
await enter('yoruno',[['abi',-1.3,2.9,.4,0,.84],['gin',1.3,2.9,-.4,0,.84]]);
await say('abi',"ネメシスです。いばりすぎた ものに、\nつりあいを とらせます。§ネメシスです。いばりすぎた者に、\nつり合いを取らせます。",{f:'normal'});
await say('gin',"エリスよ。\nけんかの たねを まくのが\nだいすき！§エリスよ。\nけんかの種をまくのが\n大好き！",{f:'hunt'});
await Ka(['くろう§苦労','わすれ\nっぽさ§忘れ\nっぽさ','うそ§嘘','ちかい§誓い'],'エリスの こどもを みよう。§エリスの子どもを見よう。',['くろう。やすみの ひに|かぎって やって きます。§苦労。休みの日に|限ってやって来ます。','わすれっぽさ。かさを|おきわすれるのは この こ。§忘れっぽさ。傘を|置き忘れるのはこの子。','うそ。ひとつ つくと、|つぎが ほしく なります。§嘘。一つつくと、|次がほしくなります。','ちかい。やぶった ひとを、|とても こまらせます。§誓い。破った人を、|とても困らせます。'],{col:'#4a3a7a'});
await say('abi',"こわい こも いるけれど、\nどの こも ひとの くらしに\nついて くるのです。§こわい子もいるけれど、\nどの子も人の暮らしに\nついてくるのです。",{f:'happy'});
}}]});

/* ── 第10章 ── */
NK.SHO({no:10,t:"うみの ろうじんと にじ§海の老人と虹",nm:{sabi:"ネレウス",lilac:"テティス",cream:"イリス",usumike:"アンピトリテ",siam:"ガラテイア",tare:"ハルピュイア",kemuri:"タウマス"},kigae:k=>{HM.kigae('sabi','nere',HM.IS.nere);HM.kigae('lilac','pose',HM.IS.pose);HM.kigae('usumike','pose',HM.IS.pose);HM.kigae('siam','pose',HM.IS.pose);HM.kigae('cream','iris',HM.IS.iris);HM.kigae('tare','nike',HM.IS.nike);HM.kigae('kemuri','styx',HM.IS.styx);},music:MU,Q:[["だい1もん。\nネレウスは どんな かみ？§第1問。\nネレウスはどんな神？",["うそつき§嘘つき","しょうじきで やさしい§正直でやさしい","らんぼう§乱暴"],1,"せいかい！ 「うみの ろうじん」と\nしたわれたんだよ。§正解！「海の老人」と\n慕われたんだよ。"],["だい2もん。\nネレウスの むすめは\nなんにん？§第2問。\nネレウスの娘は\n何人？",["5にん§5人","12にん§12人","50にん§50人"],2,"せいかい！ みんな まとめて\n「ネレイデス」と よぶよ。§正解！みんなまとめて\n「ネレイデス」と呼ぶよ。"],["だい3もん。\nイリスは、なんの めがみ？§第3問。\nイリスは、何の女神？",["にじ§虹","ゆめ§夢","ひ§火"],0,"せいかい！ かみさまの つたえる ことを、\nすばやく はこぶよ。§正解！神様の伝えることを、\n素早く運ぶよ。"]],
R:{d:[['海','うみ'],'の ',['老人','ろうじん'],'と ',['虹','にじ']],w:SHI,i:"うみの かみ ポントスの ちょうなん ネレウスは、うそを つかない「うみの ろうじん」。おとうとの タウマスからは、にじの イリスと、かぜのように はやい ハルピュイアたちが うまれた。§海の神ポントスの長男ネレウスは、嘘をつかない「海の老人」。弟のタウマスからは、虹のイリスと、風のように速いハルピュイアたちが生まれた。",s:KOTO,L:["ネレウスの むすめ テティスは、のちに えいゆう アキレウスの おかあさんに なる。§ネレウスの娘テティスは、のちに英雄アキレウスのお母さんになる。","めの なかの いろの ついた ところを「アイリス（こうさい）」と いうのは、イリスの なまえから。§目の中の色のついた所を「アイリス（虹彩）」というのは、イリスの名前から。","しでは、ハルピュイアは アエロ（あらし）と オキュペテ（はやく とぶ もの）の ふたり。§詩では、ハルピュイアはアエロ（嵐）とオキュペテ（速く飛ぶ者）の二人。"]},G:{n:"にじを じゅんばんに§虹を順番に"},P:[
{n:"うみの ろうじん§海の老人",async f(){
await enter('umisoko',[['sabi',0,2.8,0,0,.90]]);
await say('sabi',"わしは ネレウス。\nうみの かみ ポントスの\nちょうなんじゃ。§わしはネレウス。\n海の神ポントスの\n長男じゃ。",{f:'happy'});
const A=[B.sakana('kin',.5),B.sakana('gin',.5),B.sakana('kin',.42)].map(o=>P8([o,0,.3]));
await Mo(A,'さかなの しつもんを きこう。§魚の質問を聞こう。',[()=>say('sabi','「うみは なぜ しょっぱい？」\n……しらん。§「海はなぜしょっぱい？」\n……知らん。',{f:'flat'}),()=>say('sabi','「としは いくつ？」\n……わすれた。§「年はいくつ？」\n……忘れた。',{f:'wide'}),()=>say('sabi','「ぼくの およぎ、じょうず？」\n……まだまだ じゃな。§「ぼくの泳ぎ、上手？」\n……まだまだじゃな。',{f:'happy'})]);
await read("ネレウスは、けっして\nうそを つきません。だから みんなに\nしんらいされて いました。§ネレウスは、決して\n嘘をつきません。だからみんなに\n信頼されていました。");
}},
{n:"50にんの むすめ§50人の娘",async f(){
await enter('umisoko',[['sabi',0,3.2,0,0,.80],['lilac',-1.6,2.8,.4,0,.76],['usumike',1.6,2.8,-.4,0,.76],['siam',.85,3.6,-.2,0,.66]]);
await say('lilac',"わたしたちは ネレイデス。\n50にん しまいよ。§わたしたちはネレイデス。\n50人姉妹よ。",{f:'happy'});
const A=[B.kai9(.9),B.kai9(.9,'#a8d8f0'),B.kai9(.9,'#d8c0f0')];
await Mo(A,'かいを さわって、|なまえを よぼう。§貝をさわって、|名前を呼ぼう。',['テティス、アンピトリテ、|ガラテイア……。§テティス、アンピトリテ、|ガラテイア……。','ガレネ、キュモトエ、|スペイオ……。§ガレネ、キュモトエ、|スペイオ……。',async()=>{await say('sabi','……42、43……\nあれ、だれまで よんだかの？§……42、43……\nあれ、だれまで呼んだかの？',{f:'wide'})}]);
await say('lilac',"おとうさま、そこは\n「おぼえて ない」って\nしょうじきに いって。§お父さま、そこは\n「覚えてない」って\n正直に言って。",{f:'flat'});
await read("むすめたちの なまえは、\nしずかな うみ、はやい なみ、しろい しぶき。\nうみの いろいろな かおでした。§娘たちの名前は、\n静かな海、速い波、白いしぶき。\n海の色々な顔でした。");
}},
{n:"にじの うまれる とき§虹の生まれる時",async f(){
await enter('kaigan',[['kemuri',-1.5,2.9,.4,0,.84],['cream',1.1,3.1,-.3,0,.66]]);
await say('kemuri',"わたしは タウマス。\nなまえの いみは「おどろき」だ。§わたしはタウマス。\n名前の意味は「驚き」だ。",{f:'normal'});
await say('cream',"おとうさま、みてて！\nもっと おどろかせて あげる！§お父さま、見てて！\nもっと驚かせてあげる！",{f:'happy'});
const n=B.niji(1);add(n,0,.2,1.2);n.scale.set(1,.01,1);
await Hi('up',[0,1.6,1.5],'ゆびを うえへ うごかして、|にじを かけよう！§指を上へ動かして、|虹をかけよう！',v=>n.scale.y=.01+.99*v);
sfx('chime');Ba(0,2.6,1.6,50);
await say('kemuri',"おおっ！！\n……おどろいた。§おおっ！！\n……驚いた。",{f:'wide'});
await read("そらに おおきな にじ。\nそれが、めがみ イリスです。§空に大きな虹。\nそれが、女神イリスです。");
}},
{n:"かぜの しまい§風の姉妹",async f(){
await enter('akebono',[['cream',-1.9,3.0,.5,0,.62],['tare',-1.5,3.6,.5,0,.56]]);
await say('tare',"おねえちゃん、\nきょうそう しよ！§お姉ちゃん、\n競走しよ！",{f:'happy'});
await say('cream',"まけないわよ。\nよーい……どん！§負けないわよ。\nよーい……どん！",{f:'hunt'});
for(const n of['cream','tare'])c[n].blob.visible=false;
await Ha('right',4,[0,1.2,3.5],'ゆびを みぎへ はらって、|おうえん しよう！§指を右へ払って、|応援しよう！',async i=>{sfx('whoosh');await tween(.4,v=>{c.cream.root.position.set(-1.9+.82*(i+v),.5+.4*S((i+v)*1.3),3.0);c.tare.root.position.set(-1.5+.84*(i+v),.9+.4*S((i+v)*1.1),3.6)});Ba(-1+i*.8,1.2,3.2,10)});
await read("ハルピュイアは、かぜや とりと\nおなじ はやさで とびます。§ハルピュイアは、風や鳥と\n同じ速さで飛びます。");
await say('tare',"ゴール！ ぼくの かちー！§ゴール！ぼくの勝ちー！",{f:'happy',k:'big'});
}},
{n:"にじの つかい§虹の使い",async f(){
await enter('umi10',[['cream',-1.7,3.0,.5,0,.66]]);
const n=B.niji(1);add(n,0,.2,1.2);const l=P8([me(NK.box(.42,.28,.03),'#fffaf0',new T.Group(),0,.2,0).parent,0,0],[me(new T.SphereGeometry(.05,12,8),'#d8404a',new T.Group(),0,.2,.02).parent,0,0]);await De(l,.2,.03,4.0,1.2);
await read("イリスの しごとは、かみさまの\nことばを とどける こと。§イリスの仕事は、神様の\n言葉を届けること。");
await Ta([.2,.4,4.1],1,'てがみを わたそう！§手紙を渡そう！',async()=>{sfx('paper');await fly(l,-1.5,.7,3.4,.6,.5);l.visible=false;c.cream.face('happy')});
sfx('chime');c.cream.blob.visible=false;await tween(2.2,v=>{const a=PI*(1-v);c.cream.root.position.set(2.05*Co(a),.25+2.15*S(a),1.75)});
await say('cream',"とうちゃーく！\nはやいでしょ！§とうちゃーく！\n速いでしょ！",{f:'happy',k:'big'});
await read("かみさまの おはなしで、\nイリスは これから なんども\nとうじょうします。§神様のお話で、\nイリスはこれから何度も\n登場します。");
}}]});

/* ── 第11章 ── */
NK.SHO({no:11,t:"メドゥーサと ペガサス§メドゥーサとペガサス",nm:{abi:"メドゥーサ",usumike:"ステンノ",koge:"エウリュアレ",gin:"ペルセウス",siam:"アテナ",tare:"ヘルメス",shiro:"グライアイ",cream:"グライアイ"},kigae:k=>{HM.kigae('abi','medu',HM.IS.medu);HM.kigae('usumike','medu',HM.IS.medu);HM.kigae('koge','medu',HM.IS.medu);HM.kigae('gin','kuretes',HM.IS.kuretes);HM.kigae('siam','athe',HM.IS.athe);HM.kigae('tare','herm',HM.IS.herm);HM.kigae('shiro','shi',HM.IS.shi);HM.kigae('cream','shi',HM.IS.shi);},music:MU,Q:[["だい1もん。\nグライアイは、うまれた ときから\nどんな すがた？§第1問。\nグライアイは、生まれた時から\nどんな姿？",["ちいさな とり§小さな鳥","しろい かみ§白い髪","きんの はね§金の羽"],1,"せいかい！ だから「ろうば たち」と いう\nなまえなんだ。§正解！だから「老女たち」という\n名前なんだ。"],["だい2もん。\nペルセウスは、なにで\nメドゥーサを みた？§第2問。\nペルセウスは、何で\nメドゥーサを見た？",["かがみのような たて§鏡のような盾","めがね§眼鏡","みずたまり§水たまり"],0,"せいかい！ かおを ちょくせつ みると、\nいしに なって しまうんだ。§正解！顔を直接見ると、\n石になってしまうんだ。"],["だい3もん。\nひかりから とびだした、\nはねの ある うまは？§第3問。\n光から飛び出した、\n羽のある馬は？",["ケルベロス","キマイラ","ペガサス"],2,"せいかい！ ペガサスは てんへ のぼり、\nゼウスの かみなりを はこぶよ。§正解！ペガサスは天へのぼり、\nゼウスの雷を運ぶよ。"]],
R:{d:['メドゥーサと ペガサス'],w:'ヘシオドスの し「しんとうき」、アポロドロスの しんわの ほん§ヘシオドスの詩『神統記』、アポロドロスの神話の本',i:"せかいの はてに すむ ゴルゴン 3しまい。なかでも メドゥーサだけは しぬ うんめいだった。えいゆう ペルセウスが メドゥーサを たおすと、そこから はねの ある うま ペガサスが とびだした。§世界の果てに住むゴルゴン三姉妹。中でもメドゥーサだけは死ぬ運命だった。英雄ペルセウスがメドゥーサを倒すと、そこから羽のある馬ペガサスが飛び出した。",s:KOTO,L:["いしに なる ことや、かがみの たての はなしは、「しんとうき」には なく、あとの じだいの ほんに ある。§石になることや、鏡の盾の話は、『神統記』にはなく、後の時代の本にある。","ペガサスと いっしょに、きんの つるぎを もつ クリュサオルも とびだした。§ペガサスと一緒に、金の剣を持つクリュサオルも飛び出した。","「ペガサス」は、みずの わく「いずみ（ペゲ）」と かんけいの ある なまえだと しに ある。§「ペガサス」は、水のわく「泉（ペゲ）」と関係のある名前だと詩にある。"]},G:{n:"ペガサスで とぼう§ペガサスで飛ぼう"},P:[
{n:"しろい かみの しまい§白い髪の姉妹",async f(){
await enter('yoruno',[['shiro',-1.0,2.8,.3,0,.84],['cream',1.1,3.0,-.3,0,.66]]);
await read("せかいの はての くらがりに、\nうまれた ときから しろい かみの\nしまいが いました。§世界の果ての暗がりに、\n生まれた時から白い髪の\n姉妹がいました。");
await say('shiro',"あかちゃんの ときから\n「おばあちゃん」って\nよばれてたのよ。§赤ちゃんの時から\n「おばあちゃん」って\n呼ばれてたのよ。",{f:'happy'});
await say('cream',"なれたわ。§慣れたわ。",{f:'flat'});
const a=Pu(B.akari(1.0),0,.03,4.1,1);await wait(.4);await Ta([0,.9,4.1],1,'あかりを ともして、|おくを みよう。§明かりをともして、|奥を見よう。',async()=>{sfx('lamp');await tween(.5,v=>a.tomosu(v))});
await say('shiro',"この おくには、もっと\nこわい しまいが いるよ……。§この奥には、もっと\nこわい姉妹がいるよ……。",{f:'normal'});
}},
{n:"ゴルゴン 3しまい§ゴルゴン三姉妹",async f(){
await enter('yoruno',[['usumike',-1.6,2.9,.4,0,.80],['abi',0,2.8,0,0,.90],['koge',1.6,2.9,-.4,0,.80]]);
await say('usumike',"ステンノ！\nいちばん ちからもち！§ステンノ！\n一番力持ち！",{f:'hunt'});
await say('koge',"エウリュアレ！\nいちばん おおごえ！§エウリュアレ！\n一番大声！",{f:'hunt'});
await say('abi',"わたしは メドゥーサ。\nかみの けは、ぜんぶ ヘビよ。§わたしはメドゥーサ。\n髪の毛は、全部ヘビよ。",{f:'angry'});
await Ta([0,1.5,3.0],3,'ヘビの かみを さわると……。§ヘビの髪をさわると……。',async i=>{sfx('curl');Ba((i-1)*.5,1.9,3.0,8,['#8ab84a','#fff']);await say('abi',br(['シャー！§シャー！','かまれるわよ！§かまれるわよ！','……なでるの、じょうずね。§……なでるの、上手ね。'][i]),{f:['angry','hunt','happy'][i]})});
await read("ふたりの あねは しなない からだ。\nメドゥーサだけは、いつか\nしぬ うんめいでした。§二人の姉は死なない体。\nメドゥーサだけは、いつか\n死ぬ運命でした。");
await say('abi',"（わたしだけ、ちがうのね……）§（わたしだけ、違うのね……）",{f:'sad',k:'omou'});
}},
{n:"えいゆうの たびだち§英雄の旅立ち",async f(){
await enter('herikon',[['gin',0,2.9,0,0,.84],['siam',-1.6,2.8,.4,0,.84],['tare',1.6,3.0,-.4,0,.58]]);
await say('gin',"ぼくは ペルセウス。\nおうさまの めいれいで、\nメドゥーサを たおしに いきます。§ぼくはペルセウス。\n王様の命令で、\nメドゥーサを倒しに行きます。",{f:'normal'});
await say('siam',"まって。あの かおを みた ものは、\nいしに なって しまうわ。§待って。あの顔を見た者は、\n石になってしまうわ。",{f:'normal'});
await Mo([B.tate(1,'#c8e0f0'),B.kabuto(1,'#3a3a4a'),B.kama(.8)],'かみさまの どうぐを かりよう。§神様の道具を借りよう。',['かがみのように みがいた たて。|うつった すがたを みれば だいじょうぶ。§鏡のように磨いた盾。|映った姿を見れば大丈夫。','かぶると すがたが きえる、|ハデスの かぶと。§かぶると姿が消える、|ハデスのかぶと。','かたい かたい かま。|ヘルメスが かして くれました。§かたいかたい鎌。|ヘルメスが貸してくれました。']);
await say('tare',"そらとぶ くつも どうぞ！\nかえしてね！§空飛ぶ靴もどうぞ！\n返してね！",{f:'happy'});
}},
{n:"かがみの たて§鏡の盾",async f(){
await enter('yoruno',[['gin',-1.5,3.1,.5,0,.78],['abi',1.5,2.9,.4,0,.84]]);
c.abi.face('sleep');sfx('snore');
await read("ペルセウスは、たてに うつる\nすがただけを みながら、\nそっと ちかづきます。§ペルセウスは、盾に映る\n姿だけを見ながら、\nそっと近づきます。");
const s=B.tate(.95,'#c8e0f0');add(s,-.95,.15,3.5);
await Ha('right',3,[0,.9,3.7],'ゆびを みぎへ はらって、|そーっと すすもう。§指を右へ払って、|そーっと進もう。',async i=>{sfx('soft');await tween(.4,v=>{const x=-1.5+.55*(i+v);c.gin.root.position.x=x;s.position.x=x+.55})});
await say('gin',"（めを みるな……。\nかがみだけを みるんだ）§（目を見るな……。\n鏡だけを見るんだ）",{f:'normal',k:'omou'});
await Ta([.6,.7,3.7],1,'たてを さわって、|ひかりを はねかえそう！§盾をさわって、|光をはね返そう！',async()=>{sfx('boom');const w=NK.glow('#ffffff',.5,.9);add(w,1.2,1.0,3.3);await tween(.7,v=>w.scale.setScalar(.5+6*v));await kieru('abi');await tween(.5,v=>w.material.opacity=.9*(1-v))});
await read("メドゥーサは、しずかに\nひかりの なかへ きえて いきました。§メドゥーサは、静かに\n光の中へ消えていきました。");
}},
{n:"ペガサス",async f(){
await enter('akebono',[]);
const w=NK.glow('#ffffff',3,.2);add(w,0,1.2,2.2);
await read("その ひかりの なかから、\nしろい うまが\nとびだしました！§その光の中から、\n白い馬が\n飛び出しました！");
const p=B.pega(1.5);add(p,-1.7,.05,3.0);p.scale.setScalar(.01);sfx('boom');Ba(-1.2,1.2,3.2,50,['#fff','#ffe27a']);await tween(.5,v=>p.scale.setScalar(.01+1.49*v),'back');
await read("なまえは ペガサス。\nおおきな つばさで\nそらへ のぼります。§名前はペガサス。\n大きな翼で\n空へのぼります。");
await Hi('up',[0,1.8,3.2],'ゆびを うえへ うごかして、|ペガサスを とばそう！§指を上へ動かして、|ペガサスを飛ばそう！',v=>{p.position.set(mix(-1.7,1.0,v),.05+2.2*v,mix(3,1.4,v));p.scale.setScalar(1.5-.55*v);p.rotation.z=.25*S(v*PI)});
sfx('chime');Ba(1,2.8,1.6,40);
await read("ペガサスは オリュンポスへ いき、\nゼウスの かみなりを はこぶ\nやくめに つきます。§ペガサスはオリュンポスへ行き、\nゼウスの雷を運ぶ\n役目につきます。");
}}]});

/* ── 第12章 ── */
NK.SHO({no:12,t:"エキドナの こどもたち§エキドナの子どもたち",nm:{koge:"エキドナ",ginge:"キマイラ",kinme:"スフィンクス",hyou:"ヘラクレス",gin:"ベレロポン",tare:"オルトロス"},kigae:k=>{HM.kigae('koge','eki',HM.IS.eki);HM.kigae('ginge','hera9',HM.IS.hera9);HM.kigae('kinme','nike',HM.IS.nike);HM.kigae('hyou','hera9',HM.IS.hera9);HM.kigae('gin','kuretes',HM.IS.kuretes);},music:MU,Q:[["だい1もん。\nめいかいの ばんけんは？§第1問。\n冥界の番犬は？",["ケルベロス","ヒュドラ","スフィンクス"],0,"せいかい！ しでは 50の あたま！\nえでは みっつが おおいよ。§正解！詩では50の頭！\n絵では三つが多いよ。"],["だい2もん。\nキマイラは、ライオンと ヤギと\nあとは なに？§第2問。\nキマイラは、ライオンとヤギと\nあとは何？",["サカナ","ヘビ","クマ"],1,"せいかい！ くちから ひを\nふきだすんだ。§正解！口から火を\nふき出すんだ。"],["だい3もん。\nあさは 4ほん、ひるは 2ほん、\nよるは 3ぼんの あしの いきものは？§第3問。\n朝は4本、昼は2本、\n夜は3本の足の生き物は？",["ねこ§猫","うま§馬","にんげん§人間"],2,"せいかい！ はいはい、あるく、つえを つく。\nひとの いっしょうの ことなんだ。§正解！はいはい、歩く、つえをつく。\n人の一生のことなんだ。"]],
R:{d:['エキドナの ',['子','こ'],'どもたち'],w:'ヘシオドスの し「しんとうき」、アポロドロスの しんわの ほん§ヘシオドスの詩『神統記』、アポロドロスの神話の本',i:"ほらあなに すむ エキドナは、うえは うつくしい おんなの ひと、したは ヘビ。ケルベロスや ヒュドラ など おおくの かいぶつの おかあさんで、こどもたちは のちに えいゆうと たたかう ことに なる。§ほら穴に住むエキドナは、上は美しい女の人、下はヘビ。ケルベロスやヒュドラなど多くの怪物のお母さんで、子どもたちはのちに英雄と戦うことになる。",s:KOTO,L:["「キメラ」と いう ことばは、キマイラから きて いる。§「キメラ」という言葉は、キマイラから来ている。","ヒュドラの あたまを きると ふえる はなしと、スフィンクスの なぞなぞは、あとの じだいの ほんに ある。§ヒュドラの頭を切ると増える話と、スフィンクスのなぞなぞは、後の時代の本にある。","エジプトの スフィンクスと、ギリシャの スフィンクスは、べつの はなし。§エジプトのスフィンクスと、ギリシャのスフィンクスは、別の話。","かいぶつの おかあさんが だれかは、しの よみかたで いけんが わかれる。§怪物のお母さんがだれかは、詩の読み方で意見が分かれる。"]},G:{n:"かいぶつの なきごえ§怪物の鳴き声"},P:[
{n:"ほらあなの おかあさん§ほら穴のお母さん",async f(){
await enter('horaana',[['koge',0,2.8,0,0,.90]]);
await say('koge',"わたしは エキドナ。\nうえは おんなの ひと、\nしたは ヘビよ。§わたしはエキドナ。\n上は女の人、\n下はヘビよ。",{f:'happy'});
await say('koge',"みんな、うちの こを\n「かいぶつ」って よぶの。§みんな、うちの子を\n「怪物」って呼ぶの。",{f:'normal'});
const A=[-1.4,0,1.4].map((x,i)=>Pu(B.hebi9(1.3,['#6a8a4a','#8a6a3a','#5a6a9a'][i]),x,.03,4.1,1.3,i*.1));await wait(.4);
await ten8(A,ato('ちいさな ヘビを さわろう。§小さなヘビをさわろう。','ひき','匹'),async(p,i)=>{sfx('curl');Ba(p.p.position.x,.5,4.2,8,['#8ab84a','#fff']);await tween(.4,v=>p.p.position.y=.03+.25*S(v*PI));await read(br(['にょろり。|ごあいさつ できました。§にょろり。|ごあいさつできました。','にょろにょろ。|くすぐったいって。§にょろにょろ。|くすぐったいって。','……ねむって いました。§……眠っていました。'][i]))});
await say('koge',"でもね、わたしには\nみんな かわいい こどもなの。§でもね、わたしには\nみんなかわいい子どもなの。",{f:'happy'});
}},
{n:"にひきの ばんけん§二匹の番犬",async f(){
await enter('horaana',[['koge',-1.6,2.9,.4,0,.80]]);
const k=await De(B.keru(1.25),.9,.03,3.2,1.25);sfx('boom');
await read("ワン！ ワン！ ワン！§ワン！ワン！ワン！");
await say('koge',"この こは ケルベロス。\nしんだ ひとの くにの\nばんけんに なるの。§この子はケルベロス。\n死んだ人の国の\n番犬になるの。",{f:'happy'});
await Ta([.9,1.1,3.5],3,'みっつの あたまを|なでて あげよう！§三つの頭を|なでてあげよう！',async i=>{sfx('purr',.5);Ba(.5+.4*i,1.4,3.6,10);await tween(.4,v=>k.position.y=.03+.10*S(v*PI*2)**2)});
await say('koge',"おにいちゃんの オルトロスは、\nあたまが ふたつ。\nウシの ばんを して いるわ。§お兄ちゃんのオルトロスは、\n頭が二つ。\n牛の番をしているわ。",{f:'happy'});
}},
{n:"ふえる あたま§増える頭",async f(){
await enter('yoruno',[['hyou',-1.6,3.0,.5,0,.82]]);
const H=[];const hi9=(x,d=0)=>{const o=B.hebi9(1.5,'#4a7a5a');H.push(Pu(o,x,.03,3.2+.25*(H.length%2),1.5,d))};hi9(.8);await wait(.4);
await read("レルネの ぬまに すむ ヒュドラは、\nみずヘビの かいぶつ。§レルネの沼に住むヒュドラは、\n水ヘビの怪物。");
await say('hyou',"のちに ここへ くる\nヘラクレスだ！\nえいっ！§のちにここへ来る\nヘラクレスだ！\nえいっ！",{f:'hunt'});
await Ta([.8,.7,3.5],3,'あたまを さわると……。§頭をさわると……。',async i=>{sfx('boing');Ba(.8,.9,3.5,14,['#8ab84a','#fff']);hi9([.1,1.5,2.1][i]);hi9([-.4,1.15,.45][i],.1);c.hyou.face(['wide','shock','shock'][i]);await wait(.5)});
await say('hyou',"ふえてるーっ！！§増えてるーっ！！",{f:'shock',k:'big'});
await read("1ぽん きると、2ほん はえて くる。\nたおす ちえは、また\nべつの おはなしで。§1本切ると、2本生えてくる。\n倒す知恵は、また\n別のお話で。");
}},
{n:"ひを ふく キマイラ§火をふくキマイラ",async f(){
await enter('iwayama',[['ginge',.9,2.8,-.2,0,.92]]);
const y=Pu(B.yagi(1.0),1.85,.03,3.1,1),h=Pu(B.hebi9(1.1,'#8a5a3a'),.1,.03,3.7,1.1,.1);await wait(.4);
await read("ライオンと、ヤギと、ヘビ。\nみっつが ひとつに なった\nかいぶつが キマイラです。§ライオンと、ヤギと、ヘビ。\n三つが一つになった\n怪物がキマイラです。");
await Mo([P8([B.haato(.01),0,0],[B.hi9(.7),0,0])],'ひを さわると……。§火をさわると……。',[async()=>{sfx('boom');for(let i=0;i<4;i++){const o=B.hono7(.6);add(o,.5,.9,3.4);fly(o,-2.2,.9+.2*i,3.6,.2,.6).then(()=>o.visible=false);await wait(.15)}await wait(.5);await say('ginge','ゴォーッ！\n……のどが あついよ〜。§ゴォーッ！\n……のどが熱いよ〜。',{f:'flat'})}]);
await Aw('gin',-1.5,3.0,.5,.80);const p=B.pega(.9);Pu(p,-.9,.9,2.5,.9);
await read("のちに ペガサスに のった\nえいゆう ベレロポンが、\nそらから たちむかいます。§のちにペガサスに乗った\n英雄ベレロポンが、\n空から立ち向かいます。");
}},
{n:"なぞなぞ スフィンクス§なぞなぞスフィンクス",async f(){
await enter('iwayama',[['kinme',0,2.7,0,0,.90],['koge',1.9,3.3,-.5,0,.66]]);
await say('kinme',"とおりたければ、\nなぞなぞに こたえなさい。§通りたければ、\nなぞなぞに答えなさい。",{f:'hunt'});
await say('kinme',"あさは 4ほんあし、\nひるは 2ほんあし、\nよるは 3ぼんあし。なーんだ？§朝は4本足、\n昼は2本足、\n夜は3本足。なーんだ？",{f:'normal'});
await Mo([B.akago(.8,'#e0b080','#fff','#f8c8d4'),P8([B.haato(1),0,.0]),P8([me(new T.CylinderGeometry(.03,.03,.72,10),'#9a6a3a',new T.Group(),0,.36,0).parent,0,0],[me(new T.TorusGeometry(.09,.03,8,18,PI),'#9a6a3a',new T.Group(),.09,.72,0).parent,0,0])],'ヒントを さわろう。§ヒントをさわろう。',['あさは、はいはい。|てと あしで 4ほん。§朝は、はいはい。|手と足で4本。','ひるは、おとな。|2ほんの あしで たつ。§昼は、大人。|2本の足で立つ。','よるは、つえを ついて|3ぼん！§夜は、つえをついて|3本！']);
await say('kinme',"（……わかっちゃったかしら）§（……分かっちゃったかしら）",{f:'wide',k:'omou'});
await say('koge',"みんな、じまんの こよ。\nなかよく してあげてね。§みんな、自慢の子よ。\n仲良くしてあげてね。",{f:'happy'});
await read("こたえは、さいごの\nクイズで！§答えは、最後の\nクイズで！");
}}]});
}
