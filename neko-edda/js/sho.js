/* 散文のエッダ 第1幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',fyo:'daichi',sal:'nhei',saly:'norse',sanseki:'norse',ginn:'koori',yukk:'koori',auro:'yoru7',asg:'nhei',asgy:'yoru7',nemo:'mizu9',morik:'daichi',morin:'yami9',kajiN:'kodai',utgB:'norse',numi:'norse',arashiu:'kyojin',helh:'yami9',ragn:'kyojin',atar:'daichi',isl:'orgel',hoshi10:'yoru7',iwayama:'kyojin'};let c;HM.onset(()=>{c=H.c});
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
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話です。せりふは作りました。',SHI='スノッリの ほん「ギュルヴィの まどわし」§スノッリの本『ギュルヴィの惑わし』',SHI2='スノッリの ほん「しの ことば」§スノッリの本『詩の言葉』',SHI3='うつしの ほんと けんきゅうの きろく§写本と研究の記録',KOTO2='むかし ほんとうに あった ことを もとに しました。せりふと、こまかい ところは つくりました。§昔、本当にあったことを元にしました。せりふと、細かい所は作りました。';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const NKbox9=(w,h,d,k)=>{const g=new T.Group();me(NK.box(w,h,d),k,g,0,h/2,0);return HM.keep(g)};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第1章 ── */
NK.SHO({no:1,t:"ギュルヴィおうの たび§ギュルヴィ王の旅",nm:{hachi:"ギュルヴィおう§ギュルヴィ王",usumike:"ゲフィオン"},kigae:k=>{if([0,1,2].includes(k))HM.kigae('hachi','gylf',HM.IS.gylf);if([3,4].includes(k))HM.kigae('hachi','tabi',HM.IS.tabi);HM.kigae('usumike','gefj',HM.IS.gefj);},music:MU,Q:[["だい1もん。\nゲフィオンは なにで\nじめんを たがやした？§第1問。\nゲフィオンは何で\n地面を耕した？",["4とうの うし§4頭の牛","2ひきの ネコ§2匹の猫","はちほんあしの うま§八本足の馬"],0,"せいかい！\nゲフィオンと きょじんの\nむすこたちだったんだ。§正解！\nゲフィオンと巨人の\n息子たちだったんだ。"],["だい2もん。\nおうさまは なんと\nなのった？§第2問。\n王様は何と\n名乗った？",["トール","ガングレリ","スノッリ"],1,"せいかい！\n「あるきつかれた ひと」と いう\nいみだと いわれるよ。§正解！\n「歩き疲れた人」という\n意味だと言われるよ。"],["だい3もん。\nおうさまは なぜ\nたびに でた？§第3問。\n王様はなぜ\n旅に出た？",["おなかが すいたから§お腹がすいたから","うしを さがすため§牛を探すため","かみがみの ちからの\nひみつを しりたい§神々の力の\n秘密を知りたい"],2,"せいかい！\nなぜ なんでも うまく いくのか\nふしぎだったんだ。§正解！\nなぜ何でもうまくいくのか\n不思議だったんだ。"]],
R:{d:['ギュルヴィ',['王','おう'],'の　',['旅','たび']],w:SHI,i:"スウェーデンの ギュルヴィおうは、ゲフィオンに「うし4とうが 1にちで たがやせる ぶん」の とちを あげる。ゲフィオンは じめんごと うみへ ひっぱり、しまに した。かみがみの ちからに おどろいた おうは、すがたを かえて たびに でる。§スウェーデンのギュルヴィ王は、ゲフィオンに「牛4頭が一日で耕せる分」の土地をあげる。ゲフィオンは地面ごと海へ引っぱり、島にした。神々の力に驚いた王は、姿を変えて旅に出る。",s:KOTO,L:["ひっぱった あとが メーラルこ、できた しまが デンマークの シェランとうだと かかれて いる。シェランとうには いま、コペンハーゲンが ある。§引っぱった後がメーラル湖、できた島がデンマークのシェラン島だと書かれている。シェラン島には今、コペンハーゲンがある。","「エッダ」は アイスランドで かかれた ほん。1220ねんごろ、スノッリ・ストゥルルソンが まとめたと されて いる。§「エッダ」はアイスランドで書かれた本。1220年ごろ、スノッリ・ストゥルルソンがまとめたとされている。","ほんとうの ほくおうの ひとの かぶとには、つのが なかったと かんがえられて いる。この えほんでも つのは つけて いない。§本当の北欧の人の兜には、角がなかったと考えられている。この絵本でも角は付けていない。"]},G:{n:"とちを ひっぱれ！§土地をひっぱれ！"},P:[
{n:"ふしぎな おきゃくさま§不思議なお客様",async f(){
await enter('sal',[['hachi',-.9,2.8,.3,0,.86],['usumike',1.0,2.8,-.3,0,.84]]);
await read("むかし、スウェーデンに\nギュルヴィと いう\nおうさまが いました。§昔、スウェーデンに\nギュルヴィという\n王様がいました。");
await say('usumike',"たのしい おはなしの おれいに、\nとちを くださる？§楽しいお話のお礼に、\n土地をくださる？",{f:'happy'});
await say('hachi',"いいとも。うし4とうで、\n1にち たがやせる ぶんだけね。§いいとも。牛4頭で、\n一日耕せる分だけね。",{f:'happy'});
await Ta([0,1.0,3.4],1,'さわって、|やくそくの あくしゅ！§さわって、|約束の握手！',async()=>{sfx('mochi');hop('hachi',.2);hop('usumike',.2);Ba(0,1,3.4,24)});
}},
{n:"4とうの うし§4頭の牛",async f(){
await enter('fyo',[['usumike',-1.9,3.3,.5,0,.72]]);
const A=[0,1,2,3].map(i=>Pu(B.ushi8(.72),-.7+.72*i,.03,2.9+.35*(i%2),.72,i*.12));await wait(.6);
await say('usumike',"この うしたちは、\nじつは わたしの むすこなの。§この牛たちは、\n実はわたしの息子なの。",{f:'happy'});
await Ta([.4,.8,3.5],3,'うしを さわって、|はげまそう！§牛をさわって、|励まそう！',async i=>{sfx('step');A.forEach((o,k)=>tween(.35,v=>o.position.y=.03+.16*S(v*PI)*((k+i)%2?1:.5)));Ba(-.4+i*.7,.5,3.5,14,['#c89a5a','#e8d0a0']);await wait(.35)});
await read("ずん ずん ずん！\nすごい ちからです。§ずんずんずん！\nすごい力です。");
}},
{n:"とちが うごいた！§土地が動いた！",async f(){
await enter('numi',[['hachi',-2.0,3.6,.6,0,.66]]);
const s=new T.Group();me(new T.CylinderGeometry(1.0,.85,.30,30),'#8ab85a',s,0,.12,0);me(new T.CylinderGeometry(.86,.5,.24,30),'#8a6238',s,0,-.08,0);for(const[x,z]of[[-.4,.1],[.3,-.2],[.1,.35]]){const t=B.ki8(.34,['#5a9a4a','#6aaa54','#4e8a42']);t.position.set(x,.26,z);s.add(t)}HM.keep(s);add(s,-.7,.05,2.9);Yu(s,.05,.04,1.6);
await say('hachi',"ま、まって！ じめんごと\nもって いくの！？§ま、待って！地面ごと\n持っていくの！？",{f:'shock'});
await Hi('right',[.2,.7,3.9],'ゆびを みぎへ うごかして、|とちを ひっぱろう！§指を右へ動かして、|土地を引っぱろう！',v=>{s.position.x=-.7+2.2*v;if(Math.random()<.2)splash(s.position.x-.9,3.2,.5)},{sfx:'splash',n:5,len:.55});
await read("とちは うみの うえで とまり、\nしまに なりました。\nデンマークの シェランとうです。§土地は海の上で止まり、\n島になりました。\nデンマークのシェラン島です。");
await say('hachi',"……やくそくは まもったけど、\nなんだか まけた きぶん。§……約束は守ったけど、\nなんだか負けた気分。",{f:'flat'});
}},
{n:"へんそう§変装",async f(){
await enter('sal',[['hachi',0,2.8,0,0,.90]]);
await say('hachi',"かみがみは、なぜ あんなに\nちからが あるんだろう。§神々は、なぜあんなに\n力があるんだろう。",{f:'normal'});
await say('hachi',"よし、ただの たびびとの\nふりを して、しらべに いこう。§よし、ただの旅人の\nふりをして、調べに行こう。",{f:'happy'});
await Ta([0,.9,3.3],3,'さわって、|へんそうを てつだおう。§さわって、|変装を手伝おう。',async i=>{sfx('soft');Ba(0,.5+.4*i,3.3,18,['#c8b090','#fff']);c.hachi.face(['wide','flat','happy'][i]);await read(br(['ずきんを かぶって。§頭巾をかぶって。','マントも ふるい ものに。§マントも古いものに。','なまえは「ガングレリ」。§名前は「ガングレリ」。'][i]))});
await say('hachi',"……つまさきだけ、\nおうさまの くつだけど。§……つま先だけ、\n王様の靴だけど。",{f:'flat'});
}},
{n:"かみがみの くにへ§神々の国へ",async f(){
await enter('auro',[['hachi',-1.6,3.1,.5,0,.80]]);
await Hi('right',[0,1.0,3.5],'ゆびを みぎへ うごかして、|ガングレリを あるかせよう。§指を右へ動かして、|ガングレリを歩かせよう。',v=>{c.hachi.root.position.x=-1.6+2.6*v;c.hachi.tiltG.rotation.z=.05*S(v*40)},{sfx:'step',n:9,len:.5});
await say('hachi',"あっ……。やねが\nきんいろに ひかって いる！§あっ……。屋根が\n金色に光っている！",{f:'wide'});
await read("それは、かみがみが\nまっていた やかたでした。§それは、神々が\n待っていた館でした。");
}}]});

/* ── 第2章 ── */
NK.SHO({no:2,t:"三にんの おうさまの やかた§三人の王様の館",nm:{kuro:"ハール",gin:"ヤヴンハール",saba:"スリジ"},kigae:k=>{HM.kigae('kuro','odinK',HM.IS.odinK);HM.kigae('gin','odinK',HM.IS.odinK);HM.kigae('saba','odinK',HM.IS.odinK);},music:MU,Q:[["だい1もん。\nやかたの やねは なにで\nできて いた？§第1問。\n館の屋根は何で\nできていた？",["おかし§お菓子","きんいろの たて§金色の盾","はっぱ§葉っぱ"],1,"せいかい！\nきんの たてが かわらのように\nならんで いたんだ。§正解！\n金の盾が瓦のように\n並んでいたんだ。"],["だい2もん。\n三にんの おうさまは\nどこに いた？§第2問。\n三人の王様は\nどこにいた？",["三つの たかい いす§三つの高い椅子","おふろ§お風呂","きの うえ§木の上"],0,"せいかい！\nいちばん ひくい いすが\nハールだよ。§正解！\n一番低い椅子が\nハールだよ。"],["だい3もん。\nガングレリは なにを\nする ことに なった？§第3問。\nガングレリは何を\nすることになった？",["おそうじ§お掃除","かけっこ","しつもん§質問"],2,"せいかい！\nかしこさを くらべる\nしょうぶなんだ。§正解！\n賢さを比べる\n勝負なんだ。"]],
R:{d:[['三人','さんにん'],'の　',['王様','おうさま'],'の　',['館','やかた']],w:SHI,i:"ガングレリは、たてで ふいた やねの おおきな やかたに つく。三つの いすに ハール、ヤヴンハール、スリジと いう おうが すわって いた。「ちえで かたなければ、ぶじには かえれない」。しつもんが はじまる。§ガングレリは、盾で葺いた屋根の大きな館に着く。三つの椅子にハール、ヤヴンハール、スリジという王が座っていた。「知恵で勝たなければ、無事には帰れない」。質問が始まる。",s:KOTO,L:["三にんの なまえは「たかい ひと」「おなじくらい たかい ひと」「三ばんめ」と いう いみ。オーディンの べつの なまえと かんがえられて いる。§三人の名前は「高い人」「同じくらい高い人」「三番目」という意味。オーディンの別の名前と考えられている。","この ぶぶんは「ギュルヴィたぶらかし」とも よばれる。ギュルヴィが まぼろしを みせられる はなしだから。§この部分は「ギュルヴィたぶらかし」とも呼ばれる。ギュルヴィが幻を見せられる話だから。","しつもんと こたえで すすむ かたちは、むかしの べんきょうの ほんで よく つかわれた。§質問と答えで進む形は、昔の勉強の本でよく使われた。"]},G:{n:"とびらが しまる まえに§扉が閉まる前に"},P:[
{n:"たての やね§盾の屋根",async f(){
await enter('asg',[['hachi',-1.4,3.0,.4,0,.84]]);
await say('hachi',"たかすぎて、やねの さきが\nみえないよ。§高すぎて、屋根の先が\n見えないよ。",{f:'wide'});
const A=[0,1,2,3,4].map(i=>{const o=B.tateN(1,['#f0c450','#e8a830'][i%2],'#fff0b0');add(o,-.9+.62*i,2.35+.32*S(i*PI/4),1.6);o.scale.setScalar(.01);return o});
await Ta([.3,2.5,2.2],5,'さわって、きんの たてを|やねに ならべよう！§さわって、金の盾を|屋根に並べよう！',async i=>{sfx('clang');const o=A[i];await tween(.3,v=>o.scale.setScalar(.01+.72*v),'back');Ba(o.position.x,o.position.y+.3,2,14)});
await read("いりぐちでは、ひとりの おとこが\nナイフを 7ほん、おてだまのように\nなげて あそんで いました。§入口では、一人の男が\nナイフを7本、お手玉のように\n投げて遊んでいました。");
}},
{n:"パタン！",async f(){
await enter('saly',[['hachi',0,2.8,0,0,.88]]);
const d=me(NK.box(1.5,2.3,.10),'#7a4824',new T.Group(),0,1.15,0).parent;me(new T.TorusGeometry(.10,.022,8,20),'#f0c450',d,.45,1.1,.08);HM.keep(d);add(d,-3.4,.03,1.7);
await Hi('right',[-.3,1.3,3.3],'ゆびを みぎへ うごかすと……。§指を右へ動かすと……。',v=>{d.position.x=-3.4+3.4*v},{sfx:'creak',n:4});
sfx('gon');c.hachi.face('shock');
await say('hachi',"うしろの とびらが、\nかってに しまった！§後ろの扉が、\n勝手に閉まった！",{f:'shock'});
await say('hachi',"しっぽが はさまらなくて\nよかった……。§しっぽがはさまらなくて\nよかった……。",{f:'flat'});
}},
{n:"三つの たかい いす§三つの高い椅子",async f(){
await enter('sanseki',[['kuro',-1.25,2.3,.1,.18,.68],['gin',1.25,2.3,-.1,.42,.68],['saba',0,2.2,0,.70,.68],['hachi',0,3.9,3.14,0,.64]]);
await say('kuro',"わたしは ハール。「たかい ひと」だ。§わたしはハール。「高い人」だ。",{f:'normal'});
await say('gin',"わしは ヤヴンハール。\n「おなじくらい たかい ひと」じゃ。§わしはヤヴンハール。\n「同じくらい高い人」じゃ。",{f:'normal'});
await say('saba',"わたしは スリジ。\n「三ばんめ」だ。§わたしはスリジ。\n「三番目」だ。",{f:'normal'});
await say('hachi',"……さいごの ひとの なまえ、\nてきとうじゃない？§……最後の人の名前、\n適当じゃない？",{f:'flat'});
await Ta([0,1.9,2.9],3,'三にんに あいさつを しよう。§三人にあいさつをしよう。',async i=>{const n=['kuro','gin','saba'][i];sfx('ting',i*4);hop(n,.12);c[n].face('happy')});
}},
{n:"ちえくらべ§知恵くらべ",async f(){
await enter('sanseki',[['kuro',-1.25,2.3,.1,.18,.68],['gin',1.25,2.3,-.1,.42,.68],['saba',0,2.2,0,.70,.68],['hachi',0,3.9,3.14,0,.64]]);
await say('kuro',"しつもんするがよい。\nちえで かたなければ、\nぶじには かえれぬぞ。§質問するがよい。\n知恵で勝たなければ、\n無事には帰れぬぞ。",{f:'angry'});
await Ka(['せかいの\nはじまり§世界の\n始まり','かみがみの\nこと§神々の\nこと','せかいの\nおわり§世界の\n終わり'],'なにを きこうかな？§何を聞こうかな？',['「はじまりの まえには、なにが|あったの？」§「始まりの前には、何が|あったの？」','「かみさまは なんにん|いるの？」§「神様は何人|いるの？」','「さいごは どう なるの？」§「最後はどうなるの？」'],{w:1.3,g:1.36});
await say('hachi',"ぜんぶ、ききたいです！§全部、聞きたいです！",{f:'happy'});
await say('gin',"ほっほっ。\nながい よるに なるぞ。§ほっほっ。\n長い夜になるぞ。",{f:'happy'});
await read("ここから、三にんの おうさまが\nふるい ふるい おはなしを\nかたります。§ここから、三人の王様が\n古い古いお話を\n語ります。");
}}]});

/* ── 第3章 ── */
NK.SHO({no:3,t:"なにもない おおきな くち§何もない大きな口",nm:{chashiro:"ユミル",hyou:"スルト"},kigae:k=>{HM.kigae('chashiro','yumi',HM.IS.yumi);},music:MU,Q:[["だい1もん。\nせかいの はじまりに あった\n「ギンヌンガガプ」とは？§第1問。\n世界の始まりにあった\n「ギンヌンガガプ」とは？",["おおきな しろ§大きな城","なにもない おおきな すきま§何もない大きなすき間","ふかい もり§深い森"],1,"せいかい！\nすなも うみも、そらも\nなかったんだ。§正解！\n砂も海も、空も\nなかったんだ。"],["だい2もん。\nきたの くに ニヴルヘイムは\nどんな ところ？§第2問。\n北の国ニヴルヘイムは\nどんなところ？",["つめたい きりの くに§冷たい霧の国","あつい ひの くに§熱い火の国","はなの くに§花の国"],0,"せいかい！\nみなみには ひの くに\nムスペルが あるよ。§正解！\n南には火の国\nムスペルがあるよ。"],["だい3もん。\nこおりが とけて うまれたのは？§第3問。\n氷がとけて生まれたのは？",["リス","ふね§船","きょじん ユミル§巨人ユミル"],2,"せいかい！\nしずくから、さいしょの\nきょじんが うまれたんだ。§正解！\nしずくから、最初の\n巨人が生まれたんだ。"]],
R:{d:[['何','なに'],'もない　',['大','おお'],'きな　',['口','くち']],w:SHI,i:"はじまりの とき、すなも うみも なく、ギンヌンガガプと いう おおきな すきまだけが あった。きたから こおり、みなみから ねつが きて、まんなかで こおりが とけ、しずくから きょじん ユミルが うまれた。§始まりの時、砂も海もなく、ギンヌンガガプという大きなすき間だけがあった。北から氷、南から熱が来て、真ん中で氷がとけ、しずくから巨人ユミルが生まれた。",s:KOTO,L:["きたの「フヴェルゲルミル」と いう いずみから、11ほんの かわが ながれて いた。§北の「フヴェルゲルミル」という泉から、11本の川が流れていた。","ひの くにの いりぐちは、ほのおの けんを もつ スルトが まもって いる。§火の国の入口は、炎の剣を持つスルトが守っている。","この ほんが かかれた アイスランドは、ほんとうに かざんの ひと ひょうがの こおりが となりあう しまで ある。§この本が書かれたアイスランドは、本当に火山の火と氷河の氷が隣り合う島である。"]},G:{n:"ひと こおりを よけて§火と氷をよけて"},P:[
{n:"すなも うみも ない§砂も海もない",async f(){
await enter('ginn',[]);
await read("ずっと ずっと むかし。\nすなも なく、うみも なく、\nつめたい なみも ありませんでした。§ずっとずっと昔。\n砂もなく、海もなく、\n冷たい波もありませんでした。");
await read("あるのは、ぽっかり あいた\nおおきな くち。\n「ギンヌンガガプ」です。§あるのは、ぽっかり開いた\n大きな口。\n「ギンヌンガガプ」です。");
await Ta([0,1.6,3.0],3,'くらやみに よびかけて みよう。§暗闇に呼びかけてみよう。',async i=>{sfx('soft');Ba(0,1.7,2.6,26,['#8ab0ff','#fff']);await read(br(['おーい……。§おーい……。','……おーい……。§……おーい……。','こだまだけが かえって きます。§こだまだけが返ってきます。'][i]))});
}},
{n:"こおりの くに、ひの くに§氷の国、火の国",async f(){
await enter('ginn',[['hyou',1.9,2.9,-.5,0,.82]]);
await read("きたには、きりと こおりの くに\nニヴルヘイム。\nみなみには、ひの くに ムスペル。§北には、霧と氷の国\nニヴルヘイム。\n南には、火の国ムスペル。");
const k=await De(B.kenN(1.1,1),1.0,.05,3.4,1.1);
await say('hyou',"おれは スルト。\nほのおの けんの ばんにんだ。§俺はスルト。\n炎の剣の番人だ。",{f:'normal'});
await Ta([1.0,.9,3.7],2,'ほのおの けんを さわろう。§炎の剣をさわろう。',async i=>{sfx('whoosh');Ba(1.0,.9,3.6,40,['#ff6a20','#ffc040','#fff0a0'],2.4)});
await say('hyou',"さわると やけどするぞ。\nおれも よく する。§さわるとやけどするぞ。\n俺もよくする。",{f:'flat'});
}},
{n:"ぶつかる ところ§ぶつかる所",async f(){
await enter('ginn',[]);
const a=B.kooriB(1.5),b=B.hono7(2.6);add(a,-2.3,.1,3.0);add(b,2.3,.1,3.0);
await Hi('right',[-.6,1.0,3.9],'ゆびを みぎへ うごかして、|こおりを はこぼう！§指を右へ動かして、|氷を運ぼう！',v=>{a.position.x=-2.3+1.9*v;b.position.x=2.3-1.6*v},{sfx:'creak',n:5});
sfx('splash');Ba(.1,.9,3.3,60,['#c8f0ff','#fff','#ffc060'],2.4);
await read("ねつと こおりが であうと、\nしずくが ぽたり、ぽたり。§熱と氷が出会うと、\nしずくがぽたり、ぽたり。");
}},
{n:"さいしょの きょじん§最初の巨人",async f(){
await enter('ginn',[]);
const d=me(new T.SphereGeometry(.16,20,16),new T.MeshStandardMaterial({color:'#a8e0ff',roughness:.05,transparent:true,opacity:.85}),new T.Group(),0,0,0).parent;HM.keep(d);add(d,0,2.2,3.1);d.scale.setScalar(.01);
await Os([0,1.6,3.3],1.9,'ながく おさえて、|しずくを あつめよう……。§長くおさえて、|しずくを集めよう……。',v=>{d.scale.setScalar(.01+3.2*v);d.position.y=2.2-1.3*v});
sfx('chime');d.visible=false;splash(0,3.1,1);await Aw('chashiro',0,2.7,0,1.10);
await say('chashiro',"……ふぁあ。\nせまいな、ここ。§……ふぁあ。\nせまいな、ここ。",{f:'wide'});
await read("さいしょの きょじん、\nユミルです。せかいで いちばん\nおおきな あかちゃんでした。§最初の巨人、\nユミルです。世界で一番\n大きな赤ちゃんでした。");
await say('chashiro',"ぐう……。§ぐう……。",{f:'sleep'});
}}]});

/* ── 第4章 ── */
NK.SHO({no:4,t:"めうしと しおの こおり§めうしと塩の氷",nm:{kuro:"オーディン",gin:"ブーリ",saba:"ヴィリ",hachi:"ヴェー",chashiro:"ユミル"},kigae:k=>{if([0,1].includes(k))HM.kigae('chashiro','yumi',HM.IS.yumi);HM.kigae('gin','mimi',HM.IS.mimi);HM.kigae('kuro','odinK',HM.IS.odinK);HM.kigae('hachi','tabi',HM.IS.tabi);},music:MU,Q:[["だい1もん。\nめうし アウズフムラは\nなにを なめた？§第1問。\nめうしのアウズフムラは\n何をなめた？",["はちみつ§蜂蜜","しおからい こおり§塩からい氷","くも§雲"],1,"せいかい！\nしおあじの こおりが\nごはんだったんだ。§正解！\n塩味の氷が\nご飯だったんだ。"],["だい2もん。\nこおりから でて きたのは？§第2問。\n氷から出てきたのは？",["かみさまの せんぞ ブーリ§神様の先祖ブーリ","きんの りんご§金のりんご","さかな§魚"],0,"せいかい！\n1にちめに かみのけ、\n2にちめに あたま、3にちめに\nぜんぶ！§正解！\n1日目に髪の毛、\n2日目に頭、3日目に\n全部！"],["だい3もん。\nオーディンは なんにん\nきょうだい？§第3問。\nオーディンは何人\nきょうだい？",["ひとりっこ§一人っ子","10にん§10人","3にん§3人"],2,"せいかい！\nオーディン、ヴィリ、ヴェーの\n3にんだよ。§正解！\nオーディン、ヴィリ、ヴェーの\n3人だよ。"]],
R:{d:['めうしと　',['塩','しお'],'の　',['氷','こおり']],w:SHI,i:"とけた こおりから めうし アウズフムラも うまれ、その ちちで ユミルは そだった。めうしが しおからい こおりを なめると、3にちかけて ブーリが あらわれた。その まごが、オーディン、ヴィリ、ヴェーの 三きょうだいで ある。§とけた氷からめうしアウズフムラも生まれ、その乳でユミルは育った。めうしが塩からい氷をなめると、3日かけてブーリが現れた。その孫が、オーディン、ヴィリ、ヴェーの三きょうだいである。",s:KOTO,L:["アウズフムラの ちちは、4ほんの かわに なって ながれたと いう。§アウズフムラの乳は、4本の川になって流れたという。","ブーリの むすこが ボル。ボルと きょじんの むすめ ベストラの あいだに、オーディンたちが うまれた。§ブーリの息子がボル。ボルと巨人の娘ベストラの間に、オーディンたちが生まれた。","つまり、かみがみと きょじんは しんせきどうしで ある。§つまり、神々と巨人は親戚同士である。"]},G:{n:"ぺろぺろ こおり§ぺろぺろ氷"},P:[
{n:"おおきな めうし§大きなめうし",async f(){
await enter('yukk',[['chashiro',-1.5,3.0,.4,0,1.0]]);
const u=Pu(B.ushi8(1.5),.9,.03,2.7,1.5);await wait(.5);
await read("こおりの なかから、\nおおきな めうしも うまれました。\nアウズフムラです。§氷の中から、\n大きなめうしも生まれました。\nアウズフムラです。");
await say('chashiro',"ミルク！ ミルク！§ミルク！ミルク！",{f:'happy'});
await Ta([.9,.8,3.5],4,'めうしを さわって、|ミルクを だして あげよう！§めうしをさわって、|ミルクを出してあげよう！',async i=>{sfx('splash');Ba(.5,.4,3.5,24,['#fff','#f0f4ff'],1.6);hop('chashiro',.18)});
await read("ミルクは 4ほんの かわに\nなりました。§ミルクは4本の川に\nなりました。");
await say('chashiro',"げっぷ。§げっぷ。",{f:'flat'});
}},
{n:"ぺろ、ぺろ。§ぺろ、ぺろ。",async f(){
await enter('yukk',[]);
const u=Pu(B.ushi8(1.3),-1.1,.03,2.9,1.3),k=Pu(B.kooriB(1.9),.9,.03,2.7,1.9);
await read("めうしの ごはんは、\nしおからい こおりです。§めうしのご飯は、\n塩からい氷です。");
await Ha('right',3,[.4,1.0,3.7],'ゆびを みぎへ はらって、|こおりを なめよう！§指を右へ払って、|氷をなめよう！',async i=>{sfx('mochi');k.scale.setScalar(1.9-.18*(i+1));Ba(.7,.9,3.5,20,['#fff','#c8ecfc'])});
await read("1にちめ、かみのけが でて\nきました。§1日目、髪の毛が出て\nきました。");
}},
{n:"だれか いる！§だれかいる！",async f(){
await enter('yukk',[]);
const k=B.kooriB(1.7);add(k,0,.03,2.9);await Aw('gin',0,2.6,0,.95);
await read("2にちめ、あたまが でました。§2日目、頭が出ました。");
await say('gin',"……さむい。\nだれか、タオルを くれんか。§……寒い。\nだれか、タオルをくれんか。",{f:'shock'});
await Os([0,1.0,3.5],1.6,'ながく おさえて、|こおりを とかして あげよう。§長くおさえて、|氷をとかしてあげよう。',v=>k.scale.setScalar(1.7*(1-v)+.001));
sfx('chime');k.visible=false;Ba(0,1,3.2,50);
await read("3にちめ、ぜんぶ でました。\nかみさまの せんぞ、ブーリです。§3日目、全部出ました。\n神様の先祖、ブーリです。");
await say('gin',"さっぱりしたわい。\n……ちょっと しょっぱい。§さっぱりしたわい。\n……ちょっとしょっぱい。",{f:'happy'});
}},
{n:"三きょうだい§三きょうだい",async f(){
await enter('auro',[['kuro',0,2.6,0,0,.90],['saba',-1.4,2.9,.3,0,.84],['hachi',1.4,2.9,-.3,0,.84]]);
await read("ブーリの まごに、\n三にんの きょうだいが\nうまれました。§ブーリの孫に、\n三人のきょうだいが\n生まれました。");
await Ta([0,1.0,3.5],3,'三にんの なまえを きこう。§三人の名前を聞こう。',async i=>{const n=['kuro','saba','hachi'][i];sfx('ting',i*4);hop(n,.2);await read(br(['オーディン。しりたがりの|ちょうなん。§オーディン。知りたがりの|長男。','ヴィリ。こころを|たいせつに する じなん。§ヴィリ。心を|大切にする次男。','ヴェー。やさしい すえっこ。§ヴェー。やさしい末っ子。'][i]))});
await say('kuro',"この からっぽの ばしょに、\nせかいを つくらないか。§この空っぽの場所に、\n世界を作らないか。",{f:'normal'});
await say('saba',"ざいりょうは？§材料は？",{f:'wide'});
await say('hachi',"……あの、おおきな\nねぼすけさん？§……あの、大きな\n寝ぼすけさん？",{f:'wide'});
}}]});

/* ── 第5章 ── */
NK.SHO({no:5,t:"ユミルの せかい§ユミルの世界",nm:{kuro:"オーディン",saba:"ヴィリ",hachi:"ヴェー",chashiro:"ユミル"},kigae:k=>{if([0].includes(k))HM.kigae('chashiro','yumi',HM.IS.yumi);HM.kigae('kuro','odinK',HM.IS.odinK);HM.kigae('hachi','tabi',HM.IS.tabi);},music:MU,Q:[["だい1もん。\nだいちは なにから\nできた？§第1問。\n大地は何から\nできた？",["チーズ","ユミルの からだ§ユミルの体","こおり§氷"],1,"せいかい！\nからだが だいちに、\nほねが いわに なったんだ。§正解！\n体が大地に、\n骨が岩になったんだ。"],["だい2もん。\nくもは ユミルの なにから\nできた？§第2問。\n雲はユミルの何から\nできた？",["のうみそ§脳みそ","ひげ","つめ"],0,"せいかい！\nかんがえごとが そらに\nうかんで いるみたいだね。§正解！\n考え事が空に\n浮かんでいるみたいだね。"],["だい3もん。\nそらを ささえて いるのは？§第3問。\n空を支えているのは？",["おおきな はしら§大きな柱","ふうせん§風船","4にんの こびと§4人の小人"],2,"せいかい！\nひがし、にし、きた、みなみの\nこびとだよ。§正解！\n東、西、北、南の\n小人だよ。"]],
R:{d:['ユミルの　',['世界','せかい']],w:SHI,i:"オーディンたち 三きょうだいは、ユミルの からだで せかいを つくった。からだは だいち、ちは うみ、ほねは いわ、かみのけは き、あたまは そら、のうみそは くもに なった。4にんの こびとが そらの すみを ささえて いる。§オーディンたち三きょうだいは、ユミルの体で世界を作った。体は大地、血は海、骨は岩、髪の毛は木、頭は空、脳みそは雲になった。4人の小人が空の隅を支えている。",s:KOTO,L:["もとの ほんでは、三きょうだいが ユミルの いのちを うばう。この えほんでは、ねむって いる あいだに せかいに なったと した。§元の本では、三きょうだいがユミルの命を奪う。この絵本では、眠っている間に世界になったとした。","こびとの なまえは アウストリ、ヴェストリ、ノルズリ、スズリ。「ひがし」「にし」「きた」「みなみ」の いみ。§小人の名前はアウストリ、ヴェストリ、ノルズリ、スズリ。「東」「西」「北」「南」の意味。","おおきな いきものの からだから せかいが できる はなしは、メソポタミアの ティアマトや ちゅうごくの ばんこにも ある。§大きな生き物の体から世界ができる話は、メソポタミアのティアマトや中国の盤古にもある。"]},G:{n:"くもを あつめよう§雲を集めよう"},P:[
{n:"ねむる きょじん§眠る巨人",async f(){
await enter('ginn',[['chashiro',0,2.6,0,0,1.15],['kuro',-1.9,3.4,.5,0,.66],['hachi',1.9,3.4,-.5,0,.62]]);
await say('chashiro',"ぐう……。すぴー……。§ぐう……。すぴー……。",{f:'sleep'});
await say('kuro',"ユミルは もう、ずっと\nめを さまさない。§ユミルはもう、ずっと\n目を覚まさない。",{f:'normal'});
await say('hachi',"……おおきな いびきも、\nやんじゃったね。§……大きないびきも、\nやんじゃったね。",{f:'sad'});
await Os([0,1.1,3.5],1.8,'ながく おさえて、|「おやすみ」と いおう。§長くおさえて、|「おやすみ」と言おう。',v=>{c.chashiro.tiltG.rotation.x=.25*v});
sfx('sparkle');Ba(0,1,3,60,['#c8f0ff','#fff','#a8e0a0']);
}},
{n:"からだが せかいに§体が世界に",async f(){
await enter('fyo',[['kuro',-1.9,3.3,.5,0,.70]]);
await read("ユミルの からだは、\nせかいに なりました。§ユミルの体は、\n世界になりました。");
await Mo([B.yama9(.95),B.iwa9(.95),B.ki8(.62,['#5a9a4a','#6aaa54','#4e8a42'])],'なにから できたか、しらべよう。§何からできたか、調べよう。',['だいちは からだから。|やまは ほねから。§大地は体から。|山は骨から。','いしころは はから。|はみがき、だいじ。§石ころは歯から。|歯みがき、大事。','きは かみのけから。|もじゃもじゃの もり！§木は髪の毛から。|もじゃもじゃの森！'],{x:.3,g:1.35});
await say('kuro',"うみは ちから うまれた。\nだから しおからいのだ。§海は血から生まれた。\nだから塩からいのだ。",{f:'normal'});
}},
{n:"そらを もちあげろ§空を持ち上げろ",async f(){
await enter('auro',[['ginge',-2.1,3.2,.4,0,.56],['hyou',-.75,3.3,.1,0,.56],['ushi',.75,3.3,-.1,0,.56],['tare',2.1,3.2,-.4,0,.56]]);
for(const n of['ginge','hyou','ushi','tare'])HM.kigae(n,'kob'+n,n==='hyou'||n==='tare'?HM.IS.kobi2:HM.IS.kobi);
await read("あたまは そらに なりました。\nささえるのは、4にんの こびと。§頭は空になりました。\n支えるのは、4人の小人。");
const o=new T.Mesh(new T.SphereGeometry(2.6,40,14,0,PI*2,0,PI*.5),new T.MeshStandardMaterial({color:'#3a70b8',side:2,transparent:true,opacity:.75,roughness:.8}));o.scale.set(1,.34,.5);HM.keep(o);add(o,0,.7,2.2);ue(['ginge','hyou','ushi','tare'],1);
await Hi('up',[0,1.6,3.4],'ゆびを うえへ うごかして、|そらを もちあげよう！§指を上へ動かして、|空を持ち上げよう！',v=>{o.position.y=.7+1.9*v},{sfx:'gon',n:5,len:.5});
sfx('chime');Ba(0,2.8,2.6,60,['#fff','#ffe27a']);
await say('ginge',"ひがし！§東！",{f:'happy'});
await say('hyou',"にし！§西！",{f:'happy'});
await say('ushi',"きた！§北！",{f:'happy'});
await say('tare',"みなみ……。\nうで、もう つかれた。§南……。\n腕、もう疲れた。",{f:'flat'});
}},
{n:"くもと ほし§雲と星",async f(){
await enter('hoshi10',[['kuro',-1.0,2.9,.2,0,.82],['saba',1.0,2.9,-.2,0,.80]]);
await say('saba',"くもは のうみそから。\nふわふわだ。§雲は脳みそから。\nふわふわだ。",{f:'happy'});
await Ta([0,2.3,2.8],3,'くもを うかべよう！§雲を浮かべよう！',async i=>{sfx('pop');const k=Pu(B.kumo9(1.2),-1.5+1.5*i,2.4+.2*(i%2),1.9,1.2);Yu(k,2.4+.2*(i%2),.05,1.4)});
await say('kuro',"ひの くにから とんで きた\nひのこを、そらに かざろう。§火の国から飛んできた\n火の粉を、空に飾ろう。",{f:'normal'});
await Ha('up',2,[0,1.8,3.2],'ゆびを うえへ はらって、|ひのこを ほしに しよう！§指を上へ払って、|火の粉を星にしよう！',async i=>{sfx('sparkle');for(let j=0;j<6;j++){const o=B.hoshi9(.10);o.tomosu(1);add(o,-2+.75*j+.3*i,2.9+.35*S(j*2+i),1.8);Ba(-2+.75*j,2.9,2,6,['#ffb050','#fff0a0'])}});
await read("こうして、ばらばらだった ひかりに\nすむ ばしょが できました。§こうして、ばらばらだった光に\n住む場所ができました。");
}}]});

/* ── 第6章 ── */
NK.SHO({no:6,t:"アスクと エンブラ§アスクとエンブラ",nm:{kuro:"オーディン",saba:"ヴィリ",hachi:"ヴェー",kijishiro:"アスク",cream:"エンブラ"},kigae:k=>{HM.kigae('kuro','odinK',HM.IS.odinK);HM.kigae('hachi','tabi',HM.IS.tabi);HM.kigae('kijishiro','mor',HM.IS.mor);HM.kigae('cream','mor2',HM.IS.mor2);},music:MU,Q:[["だい1もん。\nさいしょの にんげんは\nなにから つくられた？§第1問。\n最初の人間は\n何から作られた？",["ねんど§粘土","2ほんの き§2本の木","ゆき§雪"],1,"せいかい！\nうみべに あった きだよ。§正解！\n海辺にあった木だよ。"],["だい2もん。\nさいしょの にんげんの\nなまえは？§第2問。\n最初の人間の\n名前は？",["アスクと エンブラ§アスクとエンブラ","ロキと トール§ロキとトール","フギンと ムニン§フギンとムニン"],0,"せいかい！\nアスクは「トネリコ」と いう\nきの なまえだよ。§正解！\nアスクは「トネリコ」という\n木の名前だよ。"],["だい3もん。\nにんげんの すむ ばしょを\nなんと いう？§第3問。\n人間の住む場所を\n何という？",["アースガルズ","ヘル","ミズガルズ"],2,"せいかい！\n「まんなかの かこい」と いう\nいみだよ。§正解！\n「真ん中の囲い」という\n意味だよ。"]],
R:{d:['アスクとエンブラ'],w:SHI,i:"三きょうだいは うみべで 2ほんの きを みつけ、にんげんに した。ひとりが いきと いのちを、ひとりが ちえと うごきを、ひとりが かお、ことば、みみ、めを あたえた。おとこは アスク、おんなは エンブラと なづけられた。§三きょうだいは海辺で2本の木を見つけ、人間にした。一人が息と命を、一人が知恵と動きを、一人が顔、言葉、耳、目を与えた。男はアスク、女はエンブラと名付けられた。",s:KOTO,L:["エンブラの なまえは「ニレ」か「つる」の いみと いわれるが、よく わかって いない。§エンブラの名前は「ニレ」か「つる」の意味と言われるが、よく分かっていない。","ミズガルズの かこいは、ユミルの まゆげで つくられた。そとには きょじんの くにが ある。§ミズガルズの囲いは、ユミルの眉毛で作られた。外には巨人の国がある。","トールキンの『指輪物語』の「なかつくに」は、この ミズガルズと おなじ もとの ことばから きて いる。§トールキンの『指輪物語』の「中つ国」は、このミズガルズと同じ元の言葉から来ている。"]},G:{n:"いのちの おくりもの§命の贈り物"},P:[
{n:"うみべの 2ほんの き§海辺の2本の木",async f(){
await enter('numi',[['kuro',-1.7,3.0,.4,0,.80]]);
const A=[-.1,1.1].map((x,i)=>{const g=new T.Group();me(new T.CylinderGeometry(.13,.17,1.1,14),i?'#a87858':'#8a6444',g,0,.55,0);me(new T.SphereGeometry(.14,14,10),'#c8a070',g,0,1.1,0).scale.y=.3;HM.keep(g);return Pu(g,x,.03,3.0,1,i*.2)});
await say('kuro',"なみうちぎわに、\nきが 2ほん おちて いる。§波打ち際に、\n木が2本落ちている。",{f:'wide'});
await Ta([.5,.8,3.5],2,'きを さわって みよう。§木をさわってみよう。',async i=>{sfx('tile',3);tween(.4,v=>A[i].rotation.z=.18*S(v*PI*3)*(1-v));await read(br(i?'こっちは、すこし いい におい。§こっちは、少しいい匂い。':'コンコン。ただの きです。§コンコン。ただの木です。'))});
await say('kuro',"これに、いのちを あげよう。§これに、命をあげよう。",{f:'happy'});
}},
{n:"三つの おくりもの§三つの贈り物",async f(){
await enter('numi',[['kuro',-1.5,2.5,.3,0,.78],['saba',0,2.4,0,0,.76],['hachi',1.5,2.5,-.3,0,.76]]);
const A=[-.55,.55].map((x,i)=>{const g=new T.Group();me(new T.CylinderGeometry(.13,.17,1.0,14),i?'#a87858':'#8a6444',g,0,.50,0);HM.keep(g);add(g,x,.03,3.6);return g});
await Ka(['いのち§命','ちえ§知恵','ことば§言葉'],'おくりものを さわろう。§贈り物をさわろう。',['オーディンは、いきと いのちを。|ふうっ。§オーディンは、息と命を。|ふうっ。','ヴィリは、かんがえる ちからと|うごく ちからを。§ヴィリは、考える力と|動く力を。','ヴェーは、かおと ことば、|きく みみと みる めを。§ヴェーは、顔と言葉、|聞く耳と見る目を。']);
sfx('chime');Ba(0,.8,3.7,70,['#a0e080','#fff','#ffe27a']);A.forEach(o=>o.visible=false);Aw('kijishiro',-.55,3.5,0,.64);await Aw('cream',.55,3.5,0,.62);
await say('kijishiro',"……あ。……あー。§……あ。……あー。",{f:'wide'});
await say('cream',"しゃべれた！§しゃべれた！",{f:'happy'});
}},
{n:"アスクと エンブラ§アスクとエンブラ",async f(){
await enter('fyo',[['kijishiro',-.9,2.8,.3,0,.88],['cream',.9,2.8,-.3,0,.86]]);
await say('kijishiro',"ぼくは アスク。\n「トネリコの き」と いう いみ。§僕はアスク。\n「トネリコの木」という意味。",{f:'happy'});
await say('cream',"わたしは エンブラ。§わたしはエンブラ。",{f:'happy'});
await Ta([0,1.0,3.5],3,'ふくも もらったよ。|さわって みよう！§服ももらったよ。|さわってみよう！',async i=>{sfx('soft');hop(i%2?'cream':'kijishiro',.28);Ba(i%2?.9:-.9,.8,3.3,16)});
await say('cream',"あたまに はっぱが のこって いるよ。§頭に葉っぱが残っているよ。",{f:'flat'});
await say('kijishiro',"きみも だよ。§君もだよ。",{f:'wide'});
}},
{n:"ミズガルズの かこい§ミズガルズの囲い",async f(){
await enter('fyo',[['kuro',-1.8,3.2,.5,0,.74],['kijishiro',.5,2.9,0,0,.74],['cream',1.4,2.9,-.2,0,.72]]);
await say('kuro',"そとには きょじんが いる。\nかこいを つくって まもろう。§外には巨人がいる。\n囲いを作って守ろう。",{f:'normal'});
const A=[-1.9,0,1.9].map(x=>{const o=B.tou9(.95);add(o,x,-1.5,1.9);return o});
await Ta([0,.9,3.4],3,'さわって、|かこいを たてよう！§さわって、|囲いを建てよう！',async i=>{sfx('gon');await tween(.5,v=>A[i].position.y=-1.5+1.53*v,'back')});
await read("かこいの なかは「ミズガルズ」。\nにんげんの せかいです。§囲いの中は「ミズガルズ」。\n人間の世界です。");
await say('kuro',"ちなみに この かべ、\nユミルの まゆげだ。§ちなみにこの壁、\nユミルの眉毛だ。",{f:'flat'});
await say('kijishiro',"えっ。§えっ。",{f:'shock'});
}}]});

/* ── 第7章 ── */
NK.SHO({no:7,t:"たいようと つきを おう オオカミ§太陽と月を追うオオカミ",nm:{usumike:"たいようの ソール§太陽のソール",kinme:"つきの マーニ§月のマーニ",koge:"よるの ノート§夜のノート",shiro:"ひるの ダグ§昼のダグ"},kigae:k=>{HM.kigae('usumike','taiN',HM.IS.taiN);HM.kigae('kinme','tsuN',HM.IS.tsuN);HM.kigae('koge','norn',HM.IS.norn);},music:MU,Q:[["だい1もん。\nたいようは なぜ いそいで\nそらを はしる？§第1問。\n太陽はなぜ急いで\n空を走る？",["おなかが すいたから§お腹がすいたから","オオカミが おって くる§オオカミが追ってくる","さむいから§寒いから"],1,"せいかい！\nスコルと いう オオカミが\nおいかけて いるんだ。§正解！\nスコルというオオカミが\n追いかけているんだ。"],["だい2もん。\nよるの うま フリームファクシが\nおとす しずくは？§第2問。\n夜の馬フリームファクシが\n落とすしずくは？",["あさつゆ§朝つゆ","ミルク","インク"],0,"せいかい！\nくつわから おちる あわが\nあさつゆに なるんだって。§正解！\nくつわから落ちる泡が\n朝つゆになるんだって。"],["だい3もん。\nひるの うまの なにが\nひかって いる？§第3問。\n昼の馬の何が\n光っている？",["しっぽ","ひづめ","たてがみ"],2,"せいかい！\n「ひかる たてがみ」と いう\nなまえの うまだよ。§正解！\n「光るたてがみ」という\n名前の馬だよ。"]],
R:{d:[['太陽','たいよう'],'と　',['月','つき'],'を　',['追','お'],'う　オオカミ'],w:SHI,i:"たいようの ソールと つきの マーニは、そらの くるまを はしらせる。うしろから スコルと ハティと いう オオカミが おって くるので、やすむ ことが できない。よると ひるも、うまに のって せかいを まわって いる。§太陽のソールと月のマーニは、空の車を走らせる。後ろからスコルとハティというオオカミが追ってくるので、休むことができない。夜と昼も、馬に乗って世界を回っている。",s:KOTO,L:["ほくおうの しんわでは、たいようが おんなの かみ、つきが おとこの かみで ある。§北欧の神話では、太陽が女の神、月が男の神である。","たいようが かける「にっしょく」は、オオカミが おいついたからだと かんがえた ひとも いた。§太陽が欠ける「日食」は、オオカミが追いついたからだと考えた人もいた。","えいごの にちようび「サンデー」は たいようの ひ、げつようび「マンデー」は つきの ひの いみ。§英語の日曜日「サンデー」は太陽の日、月曜日「マンデー」は月の日の意味。"]},G:{n:"オオカミから にげろ！§オオカミから逃げろ！"},P:[
{n:"たいようの くるま§太陽の車",async f(){
await enter('asg',[]);
const w=B.basha(1.1,'#f0c450',{c:'#fff4d0',m:'#ffb040'});add(w,-2.3,1.0,2.7);const t=B.taiyo(.26);add(t,-2.75,2.3,2.4);B.fx.push(()=>t.position.x=w.position.x-.5);await Aw('usumike',-2.3,2.7,0,.56);No(w,[['usumike',-.02,.40,0]]);
await say('usumike',"わたしは たいようの ソール！\nきょうも いってきます！§わたしは太陽のソール！\n今日も行ってきます！",{f:'happy'});
await Hi('right',[0,1.7,3.2],'ゆびを みぎへ うごかして、|くるまを はしらせよう！§指を右へ動かして、|車を走らせよう！',v=>{w.position.x=-2.3+3.2*v},{sfx:'step',n:9,len:.55});
await say('usumike',"……あ、うしろ！\nきた きた きた！§……あ、後ろ！\n来た来た来た！",{f:'shock'});
}},
{n:"スコルと ハティ§スコルとハティ",async f(){
await enter('auro',[['kinme',1.5,2.9,-.3,0,.78]]);
const a=Pu(B.fen(.85),-1.5,.03,2.8,.85),b=Pu(B.fen(.72,'#8a90a8'),-.2,.03,3.4,.72,.2);
await read("たいようを おうのは スコル。\nつきを おうのは ハティ。§太陽を追うのはスコル。\n月を追うのはハティ。");
await Ta([-.9,.9,3.7],2,'オオカミを さわると……。§オオカミをさわると……。',async i=>{sfx('curl');const o=i?b:a;tween(.5,v=>o.b.position.y=.3*S(v*PI));await read(br(i?'ハティ「つき、まるくて|おいしそう」§ハティ「月、丸くて|おいしそう」':'スコル「あつそうだけど、|たべて みたい」§スコル「熱そうだけど、|食べてみたい」'))});
await say('kinme',"だから ぼくたちは、\nおやつの じかんも ない。§だから僕たちは、\nおやつの時間もない。",{f:'flat'});
}},
{n:"よると ひる§夜と昼",async f(){
await enter('auro',[['koge',-1.4,3.0,.3,0,.80],['shiro',1.4,3.0,-.3,0,.80]]);
const a=Pu(B.uma(.95,{c:'#3a3e5a',m:'#c8d8f0'}),-.6,.03,2.3,.95),b=Pu(B.uma(.95,{c:'#fff4d8',m:'#ffd040'}),.9,.03,2.3,.95,.2);b.visible=false;
await say('koge',"よるの うまは フリームファクシ。\n「しもの たてがみ」よ。§夜の馬はフリームファクシ。\n「霜のたてがみ」よ。",{f:'normal'});
await Ta([-.6,.9,3.2],3,'よるの うまを さわると、|つゆが おちるよ。§夜の馬をさわると、|つゆが落ちるよ。',async i=>{sfx('plop');Ba(-.2,1.1,3,14,['#c8f0ff','#fff'],1.4)});
b.visible=true;
await say('shiro',"ひるの うまは スキンファクシ。\n「ひかる たてがみ」だよ！§昼の馬はスキンファクシ。\n「光るたてがみ」だよ！",{f:'happy'});
await Hi('right',[0,1.5,3.3],'ゆびを みぎへ うごかして、|よるを あけさせよう！§指を右へ動かして、|夜を明けさせよう！',v=>{if(v>.5)L9('kawL','#5a88b8',.4);else L9('aurL','#0a1630',.2)},{sfx:'ting',n:6});
sfx('chime');Ba(.9,1.5,2.8,60,['#ffe27a','#fff']);
}},
{n:"きょうも まわる§今日も回る",async f(){
await enter('asg',[['usumike',-1.2,2.9,.3,0,.80],['kinme',1.2,2.9,-.3,0,.80],['hachi',0,3.7,3.14,0,.60]]);
await say('hachi',"それで、オオカミは\nおいついちゃうの？§それで、オオカミは\n追いついちゃうの？",{f:'wide'});
await say('usumike',"……それは、さいごの ほうの\nおはなしね。§……それは、最後の方の\nお話ね。",{f:'flat'});
await say('kinme',"いまは まだ、だいじょうぶ。§今はまだ、大丈夫。",{f:'normal'});
await Ta([0,1.2,3.4],3,'さわって、|ふたりを おうえんしよう！§さわって、|二人を応援しよう！',async i=>{sfx('hakushu',.8);hop('usumike',.25);hop('kinme',.25);Ba(0,1.4,3.2,24)});
await read("あさが きて、よるが くる。\nきょうも そらの おいかけっこは\nつづいて います。§朝が来て、夜が来る。\n今日も空の追いかけっこは\n続いています。");
}}]});
}
