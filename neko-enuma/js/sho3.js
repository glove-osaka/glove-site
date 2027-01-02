/* エヌマ・エリシュ 第3幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',hajime9:'mizu9',apsu9:'mizu9',kamiya:'kodai',kamiyayo:'yami9',tiaumi:'yami9',arashiu:'kyojin',hoshi10:'yoru7',heiya9:'daichi',kawag:'daichi',koji:'babi',babi:'babi',babiyo:'babi',shoko:'kodai',suna9:'kodai',london:'orgel'};let c;HM.onset(()=>{c=H.c});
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
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話です。せりふは作りました。',SHI='むかしの し「エヌマ・エリシュ」§昔の詩『エヌマ・エリシュ』',SHI2='バビロンの おまつりの きろく§バビロンの祭りの記録',SHI3='はっくつと けんきゅうの きろく§発掘と研究の記録',KOTO2='むかし ほんとうに あった ことを もとに しました。せりふと、こまかい ところは つくりました。§昔、本当にあったことを元にしました。せりふと、細かい所は作りました。';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const NKbox9=(w,h,d,k)=>{const g=new T.Group();me(NK.box(w,h,d),k,g,0,h/2,0);return HM.keep(g)};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第13章 ── */
NK.SHO({no:13,t:"きえる せいざ§消える星座",nm:{abi:"ラフム",koge:"ラハム",gin:"アンシャル"},kigae:k=>{},music:MU,Q:[["だい1もん。\nマルドゥクは、なにを\nけして もどした？§第1問。\nマルドゥクは、何を\n消して戻した？",["せいざ§星座","ごちそう§ごちそう","しっぽ"],0,"せいかい！\nことばだけで、けしたり\nだしたり できたんだよ。§正解！\n言葉だけで、消したり\n出したりできたんだよ。"],["だい2もん。\nそれを みた かみがみは、\nなんと さけんだ？§第2問。\nそれを見た神々は、\n何と叫んだ？",["「もう いちど！」§「もう一度！」","「マルドゥクこそ おうだ！」§「マルドゥクこそ王だ！」","「おやすみ！」"],1,"せいかい！\nつえと いすと おうの ふくを\nおくったんだ。§正解！\n杖と椅子と王の服を\n贈ったんだ。"],["だい3もん。\nマルドゥクの ちからは、\nなにから うまれる？§第3問。\nマルドゥクの力は、\n何から生まれる？",["くつ§靴","ひげ","ことば§言葉"],2,"せいかい！\nことばが そのまま\nほんとうに なるんだ。§正解！\n言葉がそのまま\n本当になるんだ。"]],
R:{d:[['消','き'],'える　',['星座','せいざ']],w:SHI,i:"かみがみは せいざを ひとつ つくり、マルドゥクに ことばの ちからを ためさせた。ひとことで きえ、もう ひとことで もどった。かみがみは よろこび、マルドゥクを おうと した。§神々は星座を一つ作り、マルドゥクに言葉の力を試させた。一言で消え、もう一言で戻った。神々は喜び、マルドゥクを王とした。",s:KOTO,L:["まえは「ころも（ふく）」を けしたと よまれて いた。けんきゅうが すすみ、いまは「せいざ」と よむ ひとが おおい。§前は「衣（服）」を消したと読まれていた。研究が進み、今は「星座」と読む人が多い。","かみがみが あたえた ものは、つえ、いす、おうの しるし、そして まけない ぶき。§神々が与えた物は、杖、椅子、王のしるし、そして負けない武器。","よい ことばと わるい ことばの ちからを、むかしの ひとは とても たいせつに した。§よい言葉と悪い言葉の力を、昔の人はとても大切にした。"]},G:{n:"せいざ ならべ§星座並べ"},P:[
{n:"おうの いす§王の椅子",async f(){
await enter('kamiya',[['boss',-1.2,2.9,.3,0,.88],['gin',1.2,2.9,-.3,0,.84]]);
await say('gin',"この いすに すわりなさい。§この椅子に座りなさい。",{f:'normal'});
await say('boss',"ふかふかや！§ふかふかや！",{f:'happy'});
await Hi('right',[-.5,.9,3.5],'ゆびを みぎへ うごかして、|いすに すわらせよう。§指を右へ動かして、|椅子に座らせよう。',v=>c.boss.root.position.set(mix(-1.2,0,v),.50*clamp(v*1.6-.6),mix(2.9,1.15,v)),{sfx:'ting',n:5});
sfx('chime');Ba(0,1.8,1.8,40);
await say('gin',"せいざを ひとつ つくる。\nことばだけで、\nけして みせよ。§星座を一つ作る。\n言葉だけで、\n消してみせよ。",{f:'normal'});
}},
{n:"ほしを つなぐ§星をつなぐ",async f(){
await enter('hoshi10',[['gin',1.9,3.3,-.4,0,.70]]);
const z=B.seiza('ushi',1.5);add(z,-.1,.8,2.4);
const P0=[[-.7,.65],[-.25,.25],[0,0],[.25,.25],[.7,.65],[0,-.45]];let k9=0;
await ten8(P0.map(([x,y])=>()=>V(-.1+x*1.5,.8+(y+.8)*1.5,2.6)),ato('ほしを さわって、|せいざを つくろう！§星をさわって、|星座を作ろう！','つ','つ'),async(p,i)=>{k9++;sfx('ting',i*2);Ba(p.p.x||0,1.9,2.6,6);z.tomosu(k9/6)});
sfx('chime');z.tomosu(1);
await say('gin',"おうしの せいざじゃ。\nりっぱな つのじゃろう。§雄牛の星座じゃ。\n立派な角じゃろう。",{f:'happy'});
}},
{n:"きえろ！§消えろ！",async f(){
await enter('hoshi10',[['boss',0,3.2,0,0,.84]]);
const z=B.seiza('ushi',1.25);add(z,0,1.25,2.0);z.tomosu(1);
await say('boss',"（……できるんかな、わし。）§（……できるんかな、わし。）",{f:'flat',k:'omou'});
await Ta([0,2.2,2.4],1,'せいざを さわって、|「きえろ！」§星座をさわって、|「消えろ！」',async()=>{hop('boss',.3);sfx('whoosh');await tween(.6,v=>z.tomosu(1-v));Ba(0,2.2,2.3,30,['#a8b0ff','#fff'])});
await say('boss',"きえた！！\n……わし、すごい！§消えた！！\n……わし、すごい！",{f:'shock'});
await say('gin',"では、もとに もどして みよ。§では、元に戻してみよ。",{f:'normal'});
await Os([0,2.2,2.4],1.6,'ながく おさえて、|「あらわれよ！」§長くおさえて、|「現れよ！」',v=>z.tomosu(v));
sfx('chime');Ba(0,2.3,2.3,80,['#ffe27a','#fff','#a8b0ff'],2.6);
await say('boss',"もどったーー！§戻ったーー！",{f:'happy',k:'big'});
}},
{n:"マルドゥクこそ おう§マルドゥクこそ王",async f(){
await enter('kamiya',[['boss',0,2.3,0,0,.88],['gin',-1.9,3.1,.4,0,.72],['abi',-1.0,3.6,.2,0,.68],['koge',1.0,3.6,-.2,0,.68],['kinme',1.9,3.1,-.4,0,.72]]);
await Ka(['つえ§杖','かんむり§冠','いす§椅子'],'おうの しるしを おくろう！§王のしるしを贈ろう！',['つえ。|みんなを みちびく しるし。§杖。|みんなを導くしるし。','かんむり。|つのが 3ほんずつ！§冠。|角が3本ずつ！','いす。|ふかふかです。§椅子。|ふかふかです。'],{col:'#1f4a9a'});
for(const n of['gin','abi','koge','kinme'])ue([n],1);sfx('hakushu',2.6);mina(['gin','abi','koge','kinme'],'happy',.35);Ba(0,2,2.8,90,['#ffe27a','#fff','#8ac8f0'],2.6);
await say('abi',"マルドゥクこそ おうだ！§マルドゥクこそ王だ！",{f:'happy',k:'big'});
await say('boss',"えへへ。\n……あ、えっへん。§えへへ。\n……あ、えっへん。",{f:'happy'});
await say('gin',"いけ、マルドゥク。\nせかいを たのんだぞ。§行け、マルドゥク。\n世界を頼んだぞ。",{f:'normal'});
}}]});

/* ── 第14章 ── */
NK.SHO({no:14,t:"ぶきと あらしの くるま§武器と嵐の車",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\nマルドゥクの くるまは、\nなんの くるま？§第1問。\nマルドゥクの車は、\n何の車？",["かぼちゃの くるま§かぼちゃの車","あらしの くるま§嵐の車","ゆきの そり§雪のそり"],1,"せいかい！\n4とうの うまが\nひっぱるんだよ。§正解！\n4頭の馬が\n引っぱるんだよ。"],["だい2もん。\nどくを ふせぐ ために\nもって いった ものは？§第2問。\n毒を防ぐために\n持っていった物は？",["くさ§草","いし§石","さかな§魚"],0,"せいかい！\nどくに きく くさを、\nてに にぎって いたんだ。§正解！\n毒に効く草を、\n手に握っていたんだ。"],["だい3もん。\nティアマトを つかまえる\nどうぐは？§第3問。\nティアマトを捕まえる\n道具は？",["かご","ふくろ§袋","あみ§網"],2,"せいかい！\n4つの かぜに、あみの はしを\nもたせたんだ。§正解！\n四つの風に、網の端を\n持たせたんだ。"]],
R:{d:[['武器','ぶき'],'と　',['嵐','あらし'],'の　',['車','くるま']],w:SHI,i:"マルドゥクは ゆみや、こんぼう、いなずま、おおきな あみを じゅんび した。4つの かぜに くわえ、7つの あらしを つくり、4とうの うまが ひく あらしの くるまに のった。§マルドゥクは弓矢、こん棒、稲妻、大きな網を準備した。四つの風に加え、七つの嵐を作り、4頭の馬が引く嵐の車に乗った。",s:KOTO,L:["4とうの うまには「こわす もの」「なさけ しらず」「ふみつける もの」「はやい もの」と いう なまえが ある。§4頭の馬には「壊す者」「情け知らず」「踏みつける者」「速い者」という名前がある。","あみは、むかしの ほりものにも でて くる。おうさまが てきを あみで つかまえて いる。§網は、昔の彫り物にも出てくる。王様が敵を網で捕まえている。","じゅもんを まもる ために、くちびるにも まじないを して いたと いう。§呪文を守るために、くちびるにもまじないをしていたという。"]},G:{n:"やを あつめよう§矢を集めよう"},P:[
{n:"ゆみと や§弓と矢",async f(){
await enter('kamiya',[['boss',-1.3,2.8,.3,0,.90]]);
await say('boss',"ぶきを つくるで！\nまずは ゆみや！§武器を作るで！\nまずは弓や！",{f:'happy'});
const y=await De(B.yumi9(1.5),.7,.15,3.7,1.5),a=B.ya9(1.3);add(a,-.2,.75,3.9);a.rotation.z=-PI/2;
await Hi('left',[.5,.9,4.0],'ゆびを ひだりへ ひいて、|ゆみを ためそう！§指を左へ引いて、|弓を試そう！',v=>{a.position.x=-.2-.5*v;y.scale.set(1.5*(1+.15*v),1.5,1.5)},{sfx:'creak',n:3});
sfx('whoosh');await tween(.3,v=>a.position.x=-.7+4.5*v,'in');a.visible=false;sfx('gon');Ba(2.1,.8,3.5,20);
await say('boss',"ええ おとや！\nこの ゆみに、なまえを\nつけたろ。§ええ音や！\nこの弓に、名前を\n付けたろ。",{f:'happy'});
}},
{n:"ぶきが そろった§武器がそろった",async f(){
await enter('kamiya',[['boss',0,2.5,0,0,.86]]);
await Mo([B.konbo(1),B.inazuma(.95),B.ami(.85),B.mugi9(1)],'じゅんびした ものを|みよう！§準備した物を|見よう！',['こんぼう。|ずっしり おもい。§こん棒。|ずっしり重い。','いなずま。|まえを あかるく てらします。§稲妻。|前を明るく照らします。','おおきな あみ。|うみも つかまえられる！§大きな網。|海も捕まえられる！','どくに きく くさ。|ての なかに ぎゅっ。§毒に効く草。|手の中にぎゅっ。'],{g:1.15});
await say('boss',"くさは、にがい。\nかじったら あかんで。§草は、苦い。\nかじったらあかんで。",{f:'flat'});
}},
{n:"7つの あらし§七つの嵐",async f(){
await enter('heiya9',[['boss',0,2.6,0,0,.88]]);
await say('boss',"ちいさい ころの おもちゃも、\nつれて いくで。§小さい頃のおもちゃも、\n連れて行くで。",{f:'normal'});
const A=[...Array(7)].map((_,i)=>{const o=B.arashi(.5,['#4ab890','#e8804a','#6a8ae0','#d8a830','#d05a90','#5a6ac0','#3aa8c8'][i]);add(o,-2.1+.7*i,.03,i%2?3.6:4.1);o.visible=false;return o});
await Ta([0,.8,4.0],7,'さわって、|あらしを よびだそう！§さわって、|嵐を呼び出そう！',async i=>{sfx('whoosh');A[i].visible=true;A[i].scale.setScalar(.01);hop('boss',.12);await tween(.25,v=>A[i].scale.setScalar(.5*v+.01),'back')});
await read("つむじかぜ、すなあらし、\nだれにも とめられない かぜ……。\n7つ そろいました。§つむじ風、砂嵐、\nだれにも止められない風……。\n七つそろいました。");
}},
{n:"あらしの くるま§嵐の車",async f(){
await enter('arashiu',[]);
const w=B.umaA(1.25);add(w,-1.0,.03,2.9);await Aw('boss',-1.0,2.9,0,.62);No(w,[['boss',-.02,.45,0]]);const H4=[w.uma,w.uma2].filter(Boolean);
await say('boss',"あらしの くるまや！\nかっこええ！§嵐の車や！\nかっこええ！",{f:'happy',k:'big'});
await Ka(['こわす もの§壊す者','なさけ\nしらず§情け\n知らず','ふみ\nつける§踏み\nつける','はやい もの§速い者'],'うまの なまえを よぼう！§馬の名前を呼ぼう！',['ヒヒーン！|なんでも こわします。§ヒヒーン！|何でも壊します。','ブルル。|ようしゃ しません。§ブルル。|容赦しません。','ドドド！|ふみつけて すすみます。§ドドド！|踏みつけて進みます。','ビュン！|だれよりも はやい！§ビュン！|だれよりも速い！']);
await say('boss',"（うまの ほうが、\nつよそうや……。）§（馬の方が、\n強そうや……。）",{f:'wide',k:'omou'});
}},
{n:"しゅつじん！§出陣！",async f(){
await enter('arashiu',[]);
const w=B.umaA(1.2);add(w,-1.9,.03,2.9);await Aw('boss',-1.9,2.9,0,.60);No(w,[['boss',-.02,.43,0]]);
await say('boss',"いくでーー！§行くでーー！",{f:'angry',k:'big'});
await Hi('right',[0,1.1,3.8],'ゆびを みぎへ うごかして、|くるまを はしらせろ！§指を右へ動かして、|車を走らせろ！',v=>{w.position.x=-1.9+4.0*v;w.position.y=.03+.35*S(v*PI)},{sfx:'step',n:8,len:.6,sp:.24});
sfx('boom');Ba(1.6,1,3,50,['#ffe04a','#fff','#a8d8ff']);
await read("かぜを つれ、いなずまを てらし、\nマルドゥクは うみへ むかいます。§風を連れ、稲妻を照らし、\nマルドゥクは海へ向かいます。");
}}]});

/* ── 第15章 ── */
NK.SHO({no:15,t:"ティアマトの まえへ§ティアマトの前へ",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\nマルドゥクを みた\nキングは どう なった？§第1問。\nマルドゥクを見た\nキングはどうなった？",["わらった§笑った","めが まわった§目が回った","ねむった§眠った"],1,"せいかい！\nさくせんも ばらばらに\nなって しまったんだ。§正解！\n作戦もばらばらに\nなってしまったんだ。"],["だい2もん。\nマルドゥクは まず\nどう した？§第2問。\nマルドゥクはまず\nどうした？",["ことばで といかけた§言葉で問いかけた","うしろから とびかかった§後ろから飛びかかった","ごはんを たべた§ご飯を食べた"],0,"せいかい！\n「なぜ こどもたちと たたかうの」と\nきいたんだよ。§正解！\n「なぜ子どもたちと戦うの」と\n聞いたんだよ。"],["だい3もん。\nふたりは どう やって\nたたかう ことに した？§第3問。\n二人はどうやって\n戦うことにした？",["みんなで いっせいに§みんなで一斉に","くじびきで§くじ引きで","いちたいいちで§一対一で"],2,"せいかい！\n「ふたりだけで たたかおう」と\nいったんだ。§正解！\n「二人だけで戦おう」と\n言ったんだ。"]],
R:{d:['ティアマトの　',['前','まえ'],'へ'],w:SHI,i:"マルドゥクが ちかづくと、キングは めが まわり、みかたも うろたえた。マルドゥクは「はははなのに、なぜ こどもたちを くるしめるのか」と といかけ、いちたいいちの たたかいを もうしこんだ。§マルドゥクが近づくと、キングは目が回り、味方もうろたえた。マルドゥクは「母なのに、なぜ子どもたちを苦しめるのか」と問いかけ、一対一の戦いを申し込んだ。",s:KOTO,L:["たたかう まえに ことばを かわすのは、せかいの ふるい ものがたりに よく ある かたち。§戦う前に言葉を交わすのは、世界の古い物語によくある形。","しでは、マルドゥクも ティアマトの ようすを うかがって、すこし とまどったように かかれて いる。よみかたには いけんが ある。§詩では、マルドゥクもティアマトの様子をうかがって、少し戸惑ったように書かれている。読み方には意見がある。","おこった ティアマトは、おおごえを あげ、からだの そこから ふるえたと いう。§怒ったティアマトは、大声を上げ、体の底から震えたという。"]},G:{n:"いかりの こえを はねかえせ§怒りの声をはね返せ"},P:[
{n:"にらむ りゅう§にらむ竜",async f(){
await enter('arashiu',[['boss',-1.6,3.1,.4,0,.80]]);
const t9=B.tia(1.12,{a:'#4a3a7a',b:'#8a6ab8',k:'#f04a5a',ikari:1});add(t9,1.0,-3.4,1.7);sfx('boom');
await Hi('up',[1.0,1.0,2.9],'ゆびを うえへ うごかすと……。§指を上へ動かすと……。',v=>t9.position.y=mix(-3.4,.05,v),{sfx:'splash',n:4});
t9.kuchi(1);sfx('boom');c.boss.face('shock');await wait(.5);t9.kuchi(.2);
await say('boss',"で、でっかい！！§で、でっかい！！",{f:'shock',k:'big'});
await say('boss',"（かえりたい……。\nでも、みんなが まってる。）§（帰りたい……。\nでも、みんなが待ってる。）",{f:'sad',k:'omou'});
}},
{n:"めを まわす キング§目を回すキング",async f(){
await enter('arashiu',[['boss',-1.7,3.0,.4,0,.80],['chatora',1.2,2.9,-.3,0,.84]]);
await say('boss',"キング！§キング！",{f:'angry',k:'big'});
await Ta([1.2,1.1,3.3],3,'マルドゥクの めぢからで|キングを みよう！§マルドゥクの目力で|キングを見よう！',async i=>{sfx('boing');c.boss.face('hunt');c.chatora.face(['wide','shock','flat'][i]);await tween(.6,v=>{c.chatora.tiltG.rotation.z=.22*S(v*PI*2)*(1+.3*i);c.chatora.tiltG.rotation.x=.12*Co(v*PI*2)})});
await say('chatora',"め、めが まわるー！\nみぎ？ ひだり？§目、目が回るー！\n右？左？",{f:'shock'});
await tween(.6,v=>{c.chatora.tiltG.rotation.z=1.2*v;c.chatora.root.position.y=.05*v});sfx('mochi');
await read("キングの さくせんは、\nすっかり ばらばら。§キングの作戦は、\nすっかりばらばら。");
}},
{n:"といかけ§問いかけ",async f(){
await enter('arashiu',[['boss',-1.1,2.8,.3,0,.88],['mike',1.1,2.8,-.3,0,.92]]);
HM.kigae('mike','tiaO9',HM.IS.tiaO);c.mike.face('angry');
await say('boss',"ティアマトの ばあちゃん。§ティアマトのばあちゃん。",{f:'normal'});
await say('boss',"あんたは、みんなの\nかあちゃんやろ。\nなんで こどもと たたかうんや。§あんたは、みんなの\n母ちゃんやろ。\nなんで子どもと戦うんや。",{f:'sad'});
await Ta([1.1,1.0,3.3],2,'ことばが、むねに とどく……。§言葉が、胸に届く……。',async i=>{sfx('soft');c.mike.face(['sad','angry'][i]);Ba(1.1,.9,3.2,12,i?['#f04a5a','#fff']:['#a8c8ff','#fff']);await wait(.4)});
await say('mike',"……だれも、わたしの こえを\nきいて くれなかった。§……だれも、わたしの声を\n聞いてくれなかった。",{f:'sad'});
await say('mike',"もう おそいのよ！！§もう遅いのよ！！",{f:'angry',k:'big'});
}},
{n:"いちたいいち§一対一",async f(){
await enter('arashiu',[['boss',-1.3,2.9,.3,0,.88],['mike',1.2,2.8,-.3,0,.92]]);
HM.kigae('mike','tiaO9',HM.IS.tiaO);face('angry','mike','boss');
await say('boss',"ほな、ふたりだけで\nしょうぶや！§ほな、二人だけで\n勝負や！",{f:'angry',k:'big'});
await Ha('right',3,[0,1.0,3.9],'ゆびを みぎへ はらって、|いかりの なみを おしかえせ！§指を右へ払って、|怒りの波を押し返せ！',async i=>{sfx('splash');splash(.5,3.7,1.1);hop('boss',.25);sfx('whoosh');await tween(.35,v=>{c.boss.root.position.x=-1.3+.5*S(v*PI);c.mike.root.position.x=1.2+.15*S(v*PI)});Ba(.1,1,3.5,24,['#a8d8ff','#fff','#8a6ab8'])});
sfx('boom');L9('araL','#300a1e',.2);
await say('mike',"うおおおおお！！§うおおおおお！！",{f:'angry',k:'big'});
await read("ティアマトは さけび、\nからだじゅうを ふるわせました。\nいよいよ けっせんです。§ティアマトは叫び、\n体中を震わせました。\nいよいよ決戦です。");
}}]});

/* ── 第16章 ── */
NK.SHO({no:16,t:"けっせん§決戦",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\nマルドゥクが さいしょに\nつかったのは？§第1問。\nマルドゥクが最初に\n使ったのは？",["あみ§網","こんぼう§こん棒","くさ§草"],0,"せいかい！\n4つの かぜが\nはしを ささえたよ。§正解！\n四つの風が\n端を支えたよ。"],["だい2もん。\nティアマトの くちに\nはいったのは？§第2問。\nティアマトの口に\n入ったのは？",["パン","あらしの かぜ§嵐の風","ほし§星"],1,"せいかい！\nくちが とじられなく\nなったんだ。§正解！\n口が閉じられなく\nなったんだ。"],["だい3もん。\nさいごの とどめは？§第3問。\n最後のとどめは？",["いし§石","うた§歌","や§矢"],2,"せいかい！\n1ぽんの やで、\nたたかいが おわったんだ。§正解！\n1本の矢で、\n戦いが終わったんだ。"]],
R:{d:[['決戦','けっせん']],w:SHI,i:"マルドゥクは あみを ひろげて ティアマトを つつんだ。くちを あけた ところへ あらしを ふきこみ、くちが とじられなく なった ティアマトに 1ぽんの やを はなった。§マルドゥクは網を広げてティアマトを包んだ。口を開けた所へ嵐を吹きこみ、口が閉じられなくなったティアマトに1本の矢を放った。",s:KOTO,L:["もとの しでは、やは ティアマトの しんぞうを いる。この えほんでは、ひかりに なって しずかに きえる ように した。§元の詩では、矢はティアマトの心臓を射る。この絵本では、光になって静かに消えるようにした。","あらしの かみが うみや りゅうと たたかう はなしは、シリアの「バアルと ヤム」など、ほかの くににも ある。§嵐の神が海や竜と戦う話は、シリアの「バアルとヤム」など、ほかの国にもある。","ふゆの あらしや かわの こうずいを しずめたいと いう ねがいが こめられて いると みる ひとも いる。§冬の嵐や川の洪水を静めたいという願いがこめられていると見る人もいる。"]},G:{n:"やを はなて！§矢を放て！"},P:[
{n:"あみを ひろげろ§網を広げろ",async f(){
await enter('arashiu',[['boss',-1.8,3.2,.4,0,.76]]);
const t9=B.tia(1.12,{a:'#4a3a7a',b:'#8a6ab8',k:'#f04a5a',ikari:1});add(t9,.9,.05,1.7);t9.kuchi(.4);const m=B.ami(1,2.4);add(m,-1.6,1.0,3.0);m.scale.setScalar(.2);m.visible=false;
await say('boss',"かぜたち！\nあみの はしを もつんや！§風たち！\n網の端を持つんや！",{f:'angry',k:'big'});
await Hi('right',[0,1.5,3.6],'ゆびを みぎへ うごかして、|あみを ひろげろ！§指を右へ動かして、|網を広げろ！',v=>{m.visible=true;m.position.set(mix(-1.6,.9,v),.5+.9*S(v*PI),mix(3.0,2.75,v));m.scale.setScalar(.2+.8*v)},{sfx:'whoosh',n:3,len:.55});
sfx('boom');t9.kuchi(1);await tween(.5,v=>m.rotation.z=.08*S(v*40)*(1-v));
await say('mike',"グオオオオ！！§グオオオオ！！",{f:'angry',k:'big'});
}},
{n:"あらしを ふきこめ§嵐を吹きこめ",async f(){
await enter('arashiu',[['boss',-1.8,3.2,.4,0,.76]]);
const t9=B.tia(1.12,{a:'#4a3a7a',b:'#8a6ab8',k:'#f04a5a',ikari:1});add(t9,.9,.05,1.7);const m=B.ami(1,2.4);add(m,.9,.5,2.75);t9.kuchi(1);
await read("ティアマトが、マルドゥクを\nのみこもうと くちを あけました。§ティアマトが、マルドゥクを\n飲みこもうと口を開けました。");
await say('boss',"いまや！ あらし！§今や！嵐！",{f:'angry',k:'big'});
await Ta(()=>V(.5,2.3,2.9),4,'くちを さわって、|かぜを ふきこめ！§口をさわって、|風を吹きこめ！',async i=>{const o=B.arashi(.35);add(o,-1.5,1.0,3.1);sfx('whoosh');hop('boss',.25);await fly(o,.6,2.0,2.6,.5,.38,-5);o.visible=false;t9.kuchi(1+.06*i);tween(.3,v=>t9.scale.setScalar(1.12+.045*(i+v)));Ba(.6,2.3,2.7,18,['#d8ecf8','#fff'])});
await say('mike',"く、くちが\nとじない……！§く、口が\n閉じない……！",{f:'shock'});
}},
{n:"1ぽんの や§一本の矢",async f(){
await enter('arashiu',[['boss',-1.7,3.1,.4,0,.80]]);
const t9=B.tia(1.3,{a:'#4a3a7a',b:'#8a6ab8',k:'#f04a5a'});add(t9,1.0,.05,1.7);t9.kuchi(1);const y=B.yumi9(1.0),a=B.ya9(1.0);add(y,-1.25,.55,3.4);add(a,-1.5,1.05,3.45);a.rotation.z=-PI/2;const g=NK.glow('#ffe880',1.6,.05);add(g,-1.1,1.0,3.3);
await say('boss',"（……ごめんな、\nばあちゃん。）§（……ごめんな、\nばあちゃん。）",{f:'sad',k:'omou'});
await Os([-1.1,1.0,3.6],2.4,'ながく おさえて、|ゆみを ひきしぼれ……！§長くおさえて、|弓を引きしぼれ……！',v=>{a.position.x=-1.5-.35*v;g.material.opacity=.05+.9*v;c.boss.face('hunt');y.position.x=-1.25+.02*S(v*70)});
sfx('whoosh');g.material.opacity=0;await tween(.28,v=>{a.position.set(-1.85+2.9*v,1.05+.5*v,3.45-1.1*v)},'in');a.visible=false;sfx('boom');L9('araL','#f8f4ff',.06);Ba(1.0,1.6,2.4,130,['#ffe27a','#fff','#a8d8ff'],3.4);await wait(.4);L9('araL',null,1);t9.kuchi(0);
await read("やは ひかりに なって、\nまっすぐ とんで いきました。§矢は光になって、\nまっすぐ飛んでいきました。");
}},
{n:"しずかな うみ§静かな海",async f(){
await enter('arashiu',[['boss',-1.1,2.9,.3,0,.84],['mike',1.1,2.8,-.3,0,.90]]);
HM.kigae('mike','tiaN9',HM.IS.tia);L9('hajm','#1a3a58',1);c.mike.face('sad');
await say('mike',"……ああ。\nやっと、しずかに なった。§……ああ。\nやっと、静かになった。",{f:'sad'});
await say('boss',"ばあちゃん……。§ばあちゃん……。",{f:'sad'});
await say('mike',"ないては だめよ、おうさま。\nわたしの からだで、\nせかいを つくりなさい。§泣いてはだめよ、王様。\nわたしの体で、\n世界を作りなさい。",{f:'happy'});
await Os([1.1,1.0,3.4],2.0,'ながく おさえて、|ひかりに かえして あげよう。§長くおさえて、|光に返してあげよう。',v=>{c.mike.face('happy');c.mike.root.position.y=.5*v;c.mike.sc=.90*(1-.9*v)});
c.mike.on=false;c.mike.root.visible=false;sfx('chime');Ba(1.1,1.5,3,110,['#a8d8ff','#fff','#f8c8d8'],2.8);
await read("（さいごの ことばは、\nこの えほんの そうさくです。）§（最後の言葉は、\nこの絵本の創作です。）");
}}]});

/* ── 第17章 ── */
NK.SHO({no:17,t:"たたかいの あと§戦いの後",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\nかいぶつたちは どう なった？§第1問。\n怪物たちはどうなった？",["つかまった§捕まった","かった§勝った","そらへ とんだ§空へ飛んだ"],0,"せいかい！\nみんな あみに\nかかって しまったよ。§正解！\nみんな網に\nかかってしまったよ。"],["だい2もん。\nマルドゥクが とりかえした\nものは？§第2問。\nマルドゥクが取り返した\n物は？",["ゆみ§弓","てんめいの せきばん§天命の石板","パン"],1,"せいかい！\n「キングが もつ ものでは ない」と\nかんがえたんだ。§正解！\n「キングが持つ物ではない」と\n考えたんだ。"],["だい3もん。\nそれを だれに あげた？§第3問。\nそれをだれにあげた？",["ムンム","ラフム","アヌ"],2,"せいかい！\nじぶんの ものに しないで、\nおじいさんに わたしたんだ。§正解！\n自分の物にしないで、\nおじいさんに渡したんだ。"]],
R:{d:[['戦','たたか'],'いの　',['後','あと']],w:SHI,i:"ティアマトの みかたは にげようと したが、みな あみに かかった。マルドゥクは キングから てんめいの せきばんを とりかえし、あとで そらの アヌに おくった。かいぶつたちは おとなしく なった。§ティアマトの味方は逃げようとしたが、皆網にかかった。マルドゥクはキングから天命の石板を取り返し、後で空のアヌに贈った。怪物たちはおとなしくなった。",s:KOTO,L:["マルドゥクは かいぶつたちの ぞうを つくり、アプスの もんに おいた。「この ことを わすれない ため」と いう。§マルドゥクは怪物たちの像を作り、アプスの門に置いた。「このことを忘れないため」という。","りゅうの ムシュフシュは、やがて マルドゥクの おともの どうぶつに なった。§竜のムシュフシュは、やがてマルドゥクのお供の動物になった。","しでは、せきばんは いちど マルドゥクが むねに つけ、あとで アヌに わたされる。§詩では、石板は一度マルドゥクが胸に付け、後でアヌに渡される。"]},G:{n:"かいぶつの なきごえ§怪物の鳴き声"},P:[
{n:"にげろ！§逃げろ！",async f(){
await enter('arashiu',[['hyou',-.9,3.0,.2,0,.68],['ginge',.2,3.3,0,0,.68],['ushi',1.3,3.0,-.2,0,.68]]);
face('shock','hyou','ginge','ushi');
await say('hyou',"だいしょうが まけた！\nにげろー！§大将が負けた！\n逃げろー！",{f:'shock'});
const m=B.ami(1,3.6);add(m,0,4.6,3.9);
await Hi('down',[0,1.8,4.0],'ゆびを したへ うごかして、|あみを かけよう！§指を下へ動かして、|網をかけよう！',v=>{m.position.y=mix(4.6,-.35,v)},{sfx:'whoosh',n:2});
sfx('mochi');for(const n of['hyou','ginge','ushi'])c[n].face('flat');
await say('ginge',"……つりあげられるのは、\nなれて います。§……釣り上げられるのは、\n慣れています。",{f:'flat'});
await say('ushi',"モォ だめだ。§モォだめだ。",{f:'sad'});
}},
{n:"にせものの おう§にせ物の王",async f(){
await enter('arashiu',[['chatora',1.0,2.8,-.3,0,.84],['boss',-1.1,2.8,.3,0,.86]]);
await say('boss',"キング。\nその せきばん、\nあんたの もんや ないやろ。§キング。\nその石板、\nあんたのもんやないやろ。",{f:'angry'});
await say('chatora',"……もともと、\nおもかったんや。§……もともと、\n重かったんや。",{f:'sad'});
const s=B.tenmei(.5);add(s,1.0,.45,3.3);
await Hi('left',[.4,.9,3.9],'ゆびを ひだりへ うごかして、|せきばんを とりかえそう！§指を左へ動かして、|石板を取り返そう！',v=>{s.position.set(mix(1.0,-.9,v),.45+.5*S(v*PI),mix(3.3,3.6,v));s.scale.setScalar(.5+.4*v)},{sfx:'ting',n:7});
sfx('chime');HM.kigae('chatora','kinR9',HM.IS.kinguN);Ba(-.9,1,3.6,50,['#ffe27a','#fff']);
await say('chatora',"あー、かるい！\n……わい、どう なるんやろ。§あー、軽い！\n……わい、どうなるんやろ。",{f:'happy'});
}},
{n:"おとなしい かいぶつ§おとなしい怪物",async f(){
await enter('heiya9',[['boss',0,2.5,0,0,.84]]);
await read("かいぶつたちは、すっかり\nおとなしく なりました。§怪物たちは、すっかり\nおとなしくなりました。");
const A=[B.musshu(.95),B.raion(.95),B.sasoriB(1)].map((o,i)=>Pu(o,-1.5+1.5*i,.03,3.9,.95,i*.1));await wait(.4);
await ten8(A,ato('なでて あげよう。§なでてあげよう。','びき','匹'),async(p,i)=>{sfx('purr',1);tween(.5,v=>p.p.rotation.z=.14*S(v*PI*3)*(1-v));await read(br(['ムシュフシュは、マルドゥクが|すっかり きに いったようです。§ムシュフシュは、マルドゥクが|すっかり気に入ったようです。','ライオンは ごろごろ。§ライオンはごろごろ。','サソリは、しっぽを|ふって います。§サソリは、しっぽを|ふっています。'][p.i]))});
await say('boss',"かわいいやん！§かわいいやん！",{f:'happy'});
}},
{n:"アヌへの おくりもの§アヌへの贈り物",async f(){
await enter('kamiya',[['boss',-1.1,2.8,.3,0,.86],['kinme',1.1,2.8,-.3,0,.84]]);
await say('boss',"アヌの じいちゃん。\nこれ、あげるわ。§アヌのじいちゃん。\nこれ、あげるわ。",{f:'normal'});
await say('kinme',"てんめいの せきばん！？\nじぶんで もたないのか？§天命の石板！？\n自分で持たないのか？",{f:'wide'});
const s=B.tenmei(.8);add(s,-.5,.3,3.7);
await Os([0,.8,3.9],1.4,'ながく おさえて、|せきばんを わたそう。§長くおさえて、|石板を渡そう。',v=>{s.position.x=-.5+1.2*v;s.position.y=.3+.2*S(v*PI)});
sfx('chime');Ba(.7,.9,3.7,40);
await say('boss',"ひとりじめは、せえへん。\nつぎは、せかいを つくるで！§独り占めは、せえへん。\n次は、世界を作るで！",{f:'happy'});
}}]});
}
