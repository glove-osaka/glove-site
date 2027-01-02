/* 散文のエッダ 第2幕 */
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
/* ── 第8章 ── */
NK.SHO({no:8,t:"にじの はしと ばんにん§虹の橋と番人",nm:{kinme:"ヘイムダル",kuro:"ハール"},kigae:k=>{HM.kigae('kuro','odinK',HM.IS.odinK);},music:MU,Q:[["だい1もん。\nビフレストとは なに？§第1問。\nビフレストとは何？",["おいしい パン§おいしいパン","そらに かかる にじの はし§空にかかる虹の橋","ふるい うた§古い歌"],1,"せいかい！\nかみがみの くにと ちじょうを\nつなぐ はしだよ。§正解！\n神々の国と地上を\nつなぐ橋だよ。"],["だい2もん。\nヘイムダルは なにの おとまで\nきこえる？§第2問。\nヘイムダルは何の音まで\n聞こえる？",["くさの のびる おと§草の伸びる音","つきの おと§月の音","こころの こえ§心の声"],0,"せいかい！\nひつじの けが のびる おとも\nきこえるんだって。§正解！\n羊の毛が伸びる音も\n聞こえるんだって。"],["だい3もん。\nつのの ふえの なまえは？§第3問。\n角の笛の名前は？",["ミョルニル","スレイプニル","ギャラルホルン"],2,"せいかい！\nせかいじゅうに ひびく\nおおきな おとだよ。§正解！\n世界中に響く\n大きな音だよ。"]],
R:{d:[['虹','にじ'],'の　',['橋','はし'],'と　',['番人','ばんにん']],w:SHI,i:"かみがみの くに アースガルズと ちじょうは、にじの はし ビフレストで つながって いる。はしの たもとで みはるのが ヘイムダル。とりより すくない ねむりで たり、よるも ひるも とおくを みわたす。§神々の国アースガルズと地上は、虹の橋ビフレストでつながっている。橋のたもとで見張るのがヘイムダル。鳥より少ない眠りで足り、夜も昼も遠くを見渡す。",s:KOTO,L:["ビフレストは「3つの いろ」と かかれて いる。あかい いろは もえる ひで、きょじんを とおさない ため。§ビフレストは「三つの色」と書かれている。赤い色は燃える火で、巨人を通さないため。","ヘイムダルは「9にんの おかあさんから うまれた」と いう ふしぎな かみで ある。§ヘイムダルは「9人のお母さんから生まれた」という不思議な神である。","ヘイムダルの はは きんで できて いて、「きんの はの もちぬし」とも よばれる。§ヘイムダルの歯は金でできていて、「金の歯の持ち主」とも呼ばれる。"]},G:{n:"にじを かけよう§虹をかけよう"},P:[
{n:"にじの はし§虹の橋",async f(){
await enter('fyo',[['hachi',-1.5,3.1,.4,0,.78]]);
await say('hachi',"ちじょうから かみがみの くにへ、\nどう やって いくの？§地上から神々の国へ、\nどうやって行くの？",{f:'normal'});
const n=B.nijiB(1.15);add(n,.3,.10,2.0);n.tomosu(.001);
await Hi('right',[.2,1.4,3.2],'ゆびを みぎへ うごかして、|にじの はしを かけよう！§指を右へ動かして、|虹の橋をかけよう！',v=>n.tomosu(v),{sfx:'ting',n:8,len:.55});
sfx('chime');Ba(.3,2.0,2.3,70);
await read("この はしは ビフレスト。\nみたことが あるでしょう？§この橋はビフレスト。\n見たことがあるでしょう？");
await say('hachi',"あめあがりの にじだ！§雨上がりの虹だ！",{f:'happy'});
}},
{n:"ばんにん ヘイムダル§番人ヘイムダル",async f(){
await enter('asg',[['kinme',0,2.7,0,0,.94]]);
await say('kinme',"わたしは ヘイムダル。\nはしの ばんにんです。§私はヘイムダル。\n橋の番人です。",{f:'normal'});
await Ta([0,1.1,3.4],3,'ヘイムダルを さわって、|しらべよう。§ヘイムダルをさわって、|調べよう。',async i=>{c.kinme.face(['wide','happy','sleep'][i]);sfx('ting',i*4);Ba([.2,-.3,0][i],1.5,3.2,14);await read(br(['めは、100マイル さきまで|みえます。よるでも。§目は、100マイル先まで|見えます。夜でも。','はは きんいろ。ぴかっ。§歯は金色。ぴかっ。','ねむりは、とりよりも|すこしだけ。§眠りは、鳥よりも|少しだけ。'][i]))});
await say('kinme',"ひるねが きらいな ネコは、\nわたしくらいです。§昼寝が嫌いな猫は、\n私くらいです。",{f:'flat'});
}},
{n:"なんでも きこえる みみ§何でも聞こえる耳",async f(){
await enter('asg',[['kinme',-1.4,2.9,.3,0,.84]]);
await Mo([B.kusa7?B.kusa7(1.3):B.mugi9(1),B.hitsuji9(1.0),B.himo8(1)],'なにの おとが きこえる？§何の音が聞こえる？',['にょき、にょき。|くさの のびる おと。§にょき、にょき。|草の伸びる音。','もこ、もこ。|ひつじの けが のびる おと。§もこ、もこ。|羊の毛が伸びる音。','……だれかが ひもを ふんだ おと。|ロキだな。§……誰かがひもを踏んだ音。|ロキだな。'],{x:.5,g:1.15});
await say('kinme',"となりの おうちの\nおなかの おとも きこえます。§隣のお家の\nお腹の音も聞こえます。",{f:'flat'});
}},
{n:"つのの ふえ§角の笛",async f(){
await enter('asgy',[['kinme',-1.0,2.9,.2,0,.86]]);
await say('kinme',"これは ギャラルホルン。\nせかいじゅうに ひびく ふえです。§これはギャラルホルン。\n世界中に響く笛です。",{f:'normal'});
const t=await De(B.tsunoS(1.5,'#f0e0b8',1),.8,.03,3.2,1.5);
await Os([.8,.9,3.5],1.6,'ながく おさえて、|ちいさく ためして みよう……。§長くおさえて、|小さく試してみよう……。',v=>{t.rotation.z=.10*S(v*30);if(Math.random()<.15)Ba(1.1,1.0,3.3,4,['#ffe27a'])});
sfx('chime');Ba(1.1,1.0,3.3,40);
await say('kinme',"しーっ！ ほんとうに ふくのは、\nせかいの さいごの ときだけです。§しーっ！本当に吹くのは、\n世界の最後の時だけです。",{f:'shock'});
}}]});

/* ── 第9章 ── */
NK.SHO({no:9,t:"せかいじゅ ユグドラシル§世界樹ユグドラシル",nm:{tare:"ラタトスク",lilac:"ウルズ",usumike:"ヴェルザンディ",koge:"スクルド",hachi:"ガングレリ"},kigae:k=>{HM.kigae('lilac','norn',HM.IS.norn);HM.kigae('usumike','norn',HM.IS.norn);HM.kigae('koge','norn',HM.IS.norn);},music:MU,Q:[["だい1もん。\nユグドラシルの ねは\nなんぼん？§第1問。\nユグドラシルの根は\n何本？",["1ぽん§1本","100ぽん§100本","3ぼん§3本"],2,"せいかい！\nかみがみ、きょじん、しもの くにへ\nのびて いるよ。§正解！\n神々、巨人、霜の国へ\n伸びているよ。"],["だい2もん。\nきを はしりまわる\nリスの なまえは？§第2問。\n木を走り回る\nリスの名前は？",["ラタトスク","ソール","シヴ"],0,"せいかい！\nワシと りゅうの わるぐちを\nはこんで いるんだ。§正解！\nワシと竜の悪口を\n運んでいるんだ。"],["だい3もん。\nきの ねを かじって いるのは？§第3問。\n木の根をかじっているのは？",["ネコ§猫","りゅうの ニーズヘッグ§竜のニーズヘッグ","うし§牛"],1,"せいかい！\nそれでも きが かれないように、\nみずを かけて いるよ。§正解！\nそれでも木が枯れないように、\n水をかけているよ。"]],
R:{d:[['世界樹','せかいじゅ'],'　ユグドラシル'],w:SHI,i:"ユグドラシルは せかいで いちばん おおきな トネリコの き。えだは せかいじゅうに ひろがり、3ぼんの ねが ささえる。うえに ワシ、したに りゅう。リスの ラタトスクが わるぐちを はこび、うんめいの 三しまいが みずを かける。§ユグドラシルは世界で一番大きなトネリコの木。枝は世界中に広がり、3本の根が支える。上にワシ、下に竜。リスのラタトスクが悪口を運び、運命の三姉妹が水をかける。",s:KOTO,L:["ワシの めの あいだには、ヴェズルフェルニルと いう タカが とまって いる。§ワシの目の間には、ヴェズルフェルニルというタカが止まっている。","三しまいの なまえは ウルズ、ヴェルザンディ、スクルド。「おきたこと」「おきていること」「これから」の ように とかれる。§三姉妹の名前はウルズ、ヴェルザンディ、スクルド。「起きたこと」「起きていること」「これから」のように解かれる。","ウルズの いずみに すむ 2わの とりから、はくちょうが はじまったと かかれて いる。§ウルズの泉に住む2羽の鳥から、白鳥が始まったと書かれている。"]},G:{n:"せかいじゅの カード§世界樹のカード"},P:[
{n:"おおきな き§大きな木",async f(){
await enter('nemo',[['hachi',-1.6,3.2,.4,0,.72]]);
const t=B.yggd(1.05);add(t,.5,.03,2.3);t.scale.setScalar(.01);
await Hi('up',[.5,1.6,3.4],'ゆびを うえへ うごかして、|せかいじゅを そだてよう！§指を上へ動かして、|世界樹を育てよう！',v=>t.scale.setScalar(.01+1.04*v),{sfx:'gon',n:6,len:.6});
sfx('chime');Ba(.5,2.6,2.7,60,['#a8e080','#fff']);
await say('hachi',"くびが いたい……。\nてっぺんが みえない。§首が痛い……。\nてっぺんが見えない。",{f:'wide'});
await read("えだは せかいじゅうに ひろがり、\nそらの うえまで とどいて います。§枝は世界中に広がり、\n空の上まで届いています。");
}},
{n:"わるぐち ゆうびん§悪口ゆうびん",async f(){
await enter('nemo',[['tare',0,3.0,0,0,.78]]);
const a=Pu(B.washi(.95),-1.6,1.9,1.9,.95),b=Pu(B.hebi9(1.7,'#5a7a3a'),1.7,.03,2.9,1.7);
await say('tare',"ラタトスクだよ！\nうえと したの でんごんがかり！§ラタトスクだよ！\n上と下の伝言係！",{f:'happy'});
await Ta([0,1.2,3.4],4,'リスを さわって、|でんごんを はこぼう！§リスをさわって、|伝言を運ぼう！',async i=>{const u=i%2===0;sfx('step');await tween(.5,v=>{c.tare.root.position.x=mix(u?1.1:-1.1,u?-1.1:1.1,v);c.tare.root.position.y=.5*S(v*PI)});await read(br(['りゅう「ワシの あたま、|とりのす みたい！」§竜「ワシの頭、|鳥の巣みたい！」','ワシ「りゅうの くち、|ねっこ くさい！」§ワシ「竜の口、|根っこくさい！」','りゅう「とりなのに|たかい ところで ふるえてる！」§竜「鳥なのに|高い所で震えてる！」','ワシ「……なんで しってるの」§ワシ「……なんで知ってるの」'][i]))});
await say('tare',"ちょっとだけ、\nおまけも つけて つたえるよ。§ちょっとだけ、\nおまけも付けて伝えるよ。",{f:'flat'});
}},
{n:"三しまい§三姉妹",async f(){
await enter('nemo',[['lilac',-1.4,2.8,.3,0,.80],['usumike',0,2.7,0,0,.80],['koge',1.4,2.8,-.3,0,.80]]);
await say('lilac',"わたしは ウルズ。\nおきた ことを しって いる。§わたしはウルズ。\n起きたことを知っている。",{f:'normal'});
await say('usumike',"わたしは ヴェルザンディ。\nいまを みて いる。§わたしはヴェルザンディ。\n今を見ている。",{f:'happy'});
await say('koge',"わたしは スクルド。\nこれからの こと。……ないしょ。§わたしはスクルド。\nこれからのこと。……内緒。",{f:'normal'});
await Hi('down',[0,1.5,3.5],'ゆびを したへ うごかして、|いずみの みずを かけよう。§指を下へ動かして、|泉の水をかけよう。',v=>{if(Math.random()<.35)Ba(rnd(-1.5,1.5),2.2-1.2*v,3.1,5,['#a8e8ff','#fff'],.9)},{sfx:'plop',n:6});
await read("せかいじゅが かれないように、\nまいにち みずと どろを\nかけて いるのです。§世界樹が枯れないように、\n毎日水と泥を\nかけているのです。");
}},
{n:"ねを かじる おと§根をかじる音",async f(){
await enter('nemo',[['tare',1.6,3.2,-.4,0,.66],['hachi',-1.6,3.2,.4,0,.70]]);
const h=[0,1,2].map(i=>Pu(B.hebi9(1.25,['#5a7a3a','#4a6a4a','#6a8a3a'][i]),-.7+.7*i,.03,3.3,1.25,i*.1));const d=Pu(B.shika?B.shika(.9):B.yagi(.9),0,.03,2.2,.9,.4);
await read("したでは、りゅうと ヘビたちが\nねを かじって います。§下では、竜と蛇たちが\n根をかじっています。");
await read("うえでは、4とうの シカが\nはっぱを たべて います。§上では、4頭の鹿が\n葉っぱを食べています。");
await say('hachi',"きも、たいへんなんだね。§木も、大変なんだね。",{f:'sad'});
await Os([0,1.0,3.7],1.6,'ながく おさえて、|きを なでて あげよう。§長くおさえて、|木をなでてあげよう。',v=>{if(Math.random()<.2)Ba(rnd(-1.4,1.4),rnd(1,2.4),2.8,4,['#a8e080','#fff'],.8)});
sfx('sparkle');fl8(16,['#a8e080','#8acc68','#d8f0a0']);
}}]});

/* ── 第10章 ── */
NK.SHO({no:10,t:"オーディンの め§オーディンの目",nm:{kuro:"オーディン",gin:"ミーミル",hachi:"ガングレリ"},kigae:k=>{HM.kigae('gin','mimi',HM.IS.mimi);},music:MU,Q:[["だい1もん。\nオーディンは ちえの ために\nなにを わたした？§第1問。\nオーディンは知恵のために\n何を渡した？",["ぼうし§帽子","かたほうの め§片方の目","うま§馬"],1,"せいかい！\nいずみの みずを\nひとくち のむ ためだよ。§正解！\n泉の水を\n一口飲むためだよ。"],["だい2もん。\nワタリガラスの フギンは\nどんな いみ？§第2問。\nワタリガラスのフギンは\nどんな意味？",["くろい§黒い","はやい§速い","かんがえ§考え"],2,"せいかい！\nもう 1わの ムニンは\n「きおく」だよ。§正解！\nもう1羽のムニンは\n「記憶」だよ。"],["だい3もん。\nオーディンの たべものは\nだれが たべる？§第3問。\nオーディンの食べ物は\nだれが食べる？",["2ひきの オオカミ§2匹のオオカミ","おひめさま§お姫様","きょじん§巨人"],0,"せいかい！\nゲリと フレキだよ。じぶんは\nぶどうしゅだけで いいんだ。§正解！\nゲリとフレキだよ。自分は\nぶどう酒だけでいいんだ。"]],
R:{d:['オーディンの　',['目','め']],w:SHI,i:"きょじんの くにに のびた ねの したに、ミーミルの いずみが ある。ちえの みずを のむ ため、オーディンは かたほうの めを さしだした。2わの ワタリガラスが まいにち せかいを とび、みた ことを みみもとで おしえて くれる。§巨人の国に伸びた根の下に、ミーミルの泉がある。知恵の水を飲むため、オーディンは片方の目を差し出した。2羽のワタリガラスが毎日世界を飛び、見たことを耳元で教えてくれる。",s:KOTO,L:["この えほんでは、いたく ないように「めを あずける」と いう かたちに した。§この絵本では、痛くないように「目を預ける」という形にした。","オーディンには たくさんの なまえが ある。ガングレリも その ひとつと いわれる。§オーディンにはたくさんの名前がある。ガングレリもその一つと言われる。","えいごの すいようび「ウェンズデー」は、オーディン（ウォーデン）の ひと いう いみ。§英語の水曜日「ウェンズデー」は、オーディン（ウォーデン）の日という意味。"]},G:{n:"カラスは どこ？§カラスはどこ？"},P:[
{n:"ミーミルの いずみ§ミーミルの泉",async f(){
await enter('nemo',[['gin',1.1,2.7,-.3,0,.86],['kuro',-1.2,2.9,.3,0,.86]]);
c.kuro&&HM.kigae('kuro','odR9',HM.IS.tabi);
await say('gin',"ここは ちえの いずみ。\nひとくち のめば、なんでも わかる。§ここは知恵の泉。\n一口飲めば、何でも分かる。",{f:'normal'});
await say('kuro',"ひとくち、ください。§一口、ください。",{f:'wide'});
await say('gin',"ただでは やれんのう。\nおだいは、おまえさんの\nめ ひとつじゃ。§ただではやれんのう。\nお代は、お前さんの\n目一つじゃ。",{f:'flat'});
await Ta([0,.6,3.8],3,'いずみを のぞいて みよう。§泉をのぞいてみよう。',async i=>{sfx('plop');splash(0,2.6,.5);Ba(0,.5,3,14,['#a8f0e8','#fff'])});
}},
{n:"どう する？§どうする？",async f(){
await enter('nemo',[['kuro',0,2.8,0,0,.94]]);
HM.kigae('kuro','odR9',HM.IS.tabi);
await Ka(['やめて かえる§やめて帰る','めを あずける§目を預ける'],'オーディンは どちらを えらぶ？§オーディンはどちらを選ぶ？',['オーディンは、くびを|よこに ふりました。§オーディンは、首を|横に振りました。','オーディンは、しずかに|うなずきました。§オーディンは、静かに|うなずきました。'],{w:1.5,g:1.56});
await say('kuro',"しりたい きもちは、\nとめられない。§知りたい気持ちは、\n止められない。",{f:'normal'});
await Os([0,1.2,3.5],1.8,'ながく おさえて、|ちえの みずを のもう。§長くおさえて、|知恵の水を飲もう。',v=>{c.kuro.face(v>.5?'sleep':'normal');if(Math.random()<.25)Ba(0,1.3,3.3,4,['#a8f0e8','#fff'],.9)});
sfx('chime');HM.kigae('kuro','odin9',HM.IS.odin);c.kuro.face('wide');Ba(0,1.3,3.3,70,['#58c8f0','#fff','#ffe27a']);
await say('kuro',"……みえる。せかいの はじまりも、\nおわりも。§……見える。世界の始まりも、\n終わりも。",{f:'wide'});
}},
{n:"2わの ワタリガラス§2羽のワタリガラス",async f(){
await enter('asg',[['kuro',0,2.8,0,0,.90]]);
const a=Pu(B.karasu(.95),-1.4,1.3,2.7,.95),b=Pu(B.karasu(.95),1.4,1.3,2.7,.95,.2);Yu(a,1.3,.08,2);Yu(b,1.3,.08,2.3);
await read("フギンと ムニン。「かんがえ」と\n「きおく」と いう なまえです。§フギンとムニン。「考え」と\n「記憶」という名前です。");
await Ha('right',2,[0,1.8,3.3],'ゆびを みぎへ はらって、|カラスを とばそう！§指を右へ払って、|カラスを飛ばそう！',async i=>{sfx('whoosh');const o=i?b:a,x=o.position.x;await tween(.8,v=>{o.position.x=x+3.2*S(v*PI);o.position.z=2.7-.8*S(v*PI)})});
await say('kuro',"……ふむふむ。みなみの むらで、\nおばあさんが くしゃみを した。§……ふむふむ。南の村で、\nおばあさんがくしゃみをした。",{f:'normal'});
await say('kuro',"……それは いま いらない\nじょうほうだ。§……それは今いらない\n情報だ。",{f:'flat'});
}},
{n:"たかい いすから§高い椅子から",async f(){
await enter('sal',[['kuro',0,2.7,0,0,.88],['hachi',-1.9,3.4,.5,0,.62]]);
const a=Pu(B.fen(.62),-1.2,.03,3.4,.62),b=Pu(B.fen(.62,'#8a8078'),1.3,.03,3.4,.62,.2);
await read("オオカミの ゲリと フレキが、\nオーディンの ごはんを\nたべて くれます。§オオカミのゲリとフレキが、\nオーディンのご飯を\n食べてくれます。");
await Ta([0,.7,3.9],3,'おにくを あげよう！§お肉をあげよう！',async i=>{sfx('mochi');const o=i%2?b:a;tween(.35,v=>o.b.position.y=.18*S(v*PI));Ba(o.position.x+.3,.8,3.6,12,['#f8a080','#fff'])});
await say('hachi',"オーディンは たべないの？§オーディンは食べないの？",{f:'wide'});
await say('kuro',"ぶどうしゅが あれば じゅうぶん。§ぶどう酒があれば十分。",{f:'normal'});
await wait(.3);c.kuro.face('sad');sfx('mochi');
await read("……ぐう。§……ぐう。");
await say('kuro',"いまのは、オオカミだ。§今のは、オオカミだ。",{f:'flat'});
}}]});

/* ── 第11章 ── */
NK.SHO({no:11,t:"かべづくりと ふしぎな うま§壁作りと不思議な馬",nm:{ushi:"しろを つくる おとこ§城を作る男",chatora:"ロキ",mike:"フレイヤ",boss:"トール",kuro:"オーディン"},kigae:k=>{HM.kigae('ushi','mono',HM.IS.mono);},music:MU,Q:[["だい1もん。\nおとこが ほしがった\nおだいは？§第1問。\n男が欲しがった\nお代は？",["きんの りんご§金のりんご","ハンマー","フレイヤと たいようと つき§フレイヤと太陽と月"],2,"せいかい！\nずいぶん よくばりだね。§正解！\nずいぶん欲張りだね。"],["だい2もん。\nいしを はこんだ うまの\nなまえは？§第2問。\n石を運んだ馬の\n名前は？",["スヴァジルファリ","グルトップ","フリームファクシ"],0,"せいかい！\nおとこより ちからもちの\nうまだったんだ。§正解！\n男より力持ちの\n馬だったんだ。"],["だい3もん。\nスレイプニルの あしは\nなんぼん？§第3問。\nスレイプニルの足は\n何本？",["4ほん§4本","8ほん§8本","2ほん§2本"],1,"せいかい！\nせかいで いちばん\nはやい うまだよ。§正解！\n世界で一番\n速い馬だよ。"]],
R:{d:[['壁作','かべづく'],'りと　',['不思議','ふしぎ'],'な　',['馬','うま']],w:SHI,i:"ある おとこが、しろの かべを つくる かわりに フレイヤと たいようと つきを ほしがる。うまの おかげで まにあいそうに なり、ロキは めうまに ばけて うまを さそいだした。しごとは おわらず、あとで ロキから 8ほんあしの こうま スレイプニルが うまれた。§ある男が、城の壁を作る代わりにフレイヤと太陽と月を欲しがる。馬のおかげで間に合いそうになり、ロキはめす馬に化けて馬を誘い出した。仕事は終わらず、後でロキから8本足の子馬スレイプニルが生まれた。",s:KOTO,L:["やくそくは「ふゆの あいだに ひとりで かんせいさせる」。なつの はじめの ひまで あと 三日だった。§約束は「冬の間に一人で完成させる」。夏の初めの日まであと三日だった。","おとこの しょうたいは やまの きょじん。もとの ほんでは トールに たおされる。§男の正体は山の巨人。元の本ではトールに倒される。","スレイプニルは オーディンの うまに なり、そらも うみも かける。§スレイプニルはオーディンの馬になり、空も海も駆ける。"]},G:{n:"かべを つみあげろ§壁を積み上げろ"},P:[
{n:"おだいは たかいぞ§お代は高いぞ",async f(){
await enter('asg',[['ushi',1.1,2.7,-.3,0,.92],['mike',-1.3,2.9,.3,0,.78],['chatora',-.2,3.2,.2,0,.70]]);
await say('ushi',"がんじょうな かべを つくろう。\nおだいは、フレイヤと\nたいようと つき。§頑丈な壁を作ろう。\nお代は、フレイヤと\n太陽と月。",{f:'normal'});
await say('mike',"じょうだんじゃ ないわ！§冗談じゃないわ！",{f:'angry'});
await say('chatora',"まあまあ。ふゆの あいだに\nひとりで できたら、で ええやん。§まあまあ。冬の間に\n一人でできたら、でええやん。",{f:'happy'});
await say('chatora',"（できるわけ ないし）§（できるわけないし）",{f:'flat',k:'omou'});
await Ta([.5,1.0,3.5],1,'さわって、やくそく！§さわって、約束！',async()=>{sfx('mochi');hop('ushi',.15);hop('chatora',.15);Ba(.4,1,3.4,20)});
}},
{n:"すごい うま§すごい馬",async f(){
await enter('yukk',[['ushi',-1.9,3.1,.4,0,.80]]);
const h=Pu(B.uma(1.05,{c:'#8a8a98',m:'#3a3a48'}),-.5,.03,3.2,1.05);const W=[0,1,2,3].map(i=>{const o=B.tou9(.62);add(o,.4+.75*(i%2),-1.0,2.2-.25*Math.floor(i/2));return o});
await read("ところが、おとこの うま\nスヴァジルファリは すごい ちから。§ところが、男の馬\nスヴァジルファリはすごい力。");
await Ta([.6,.9,3.6],4,'さわって、いしを はこぼう！§さわって、石を運ぼう！',async i=>{sfx('gon');tween(.3,v=>h.position.y=.03+.18*S(v*PI));await tween(.45,v=>W[i].position.y=mix(-1.0,i>1?.90:.03,v),'back');Ba(W[i].position.x,.9,2.6,14,['#c8c8d0','#fff'])});
await say('ushi',"あと 三日で かんせいだ！§あと三日で完成だ！",{f:'happy'});
}},
{n:"ロキの せいだ！§ロキのせいだ！",async f(){
await enter('saly',[['chatora',0,3.3,0,0,.78],['kuro',-1.4,2.7,.3,0,.82],['mike',1.4,2.7,-.3,0,.80],['boss',0,2.3,0,0,.76]]);
c.boss&&0;
await say('mike',"だれの せい？§だれのせい？",{f:'angry'});
await say('kuro',"ロキの せいだ。§ロキのせいだ。",{f:'angry'});
await say('boss',"ロキやな。§ロキやな。",{f:'angry'});
await say('chatora',"みんな、いっせいに みんといて！§みんな、いっせいに見んといて！",{f:'shock'});
await say('chatora',"わ、わい、なんとか するわ！\nへんしんや！§わ、わい、何とかするわ！\n変身や！",{f:'sad'});
await Os([0,1.0,3.7],1.5,'ながく おさえて、|ロキを へんしんさせよう！§長くおさえて、|ロキを変身させよう！',v=>{c.chatora.tiltG.rotation.y=v*PI*4});
sfx('sparkle');Ba(0,1,3.6,70,['#a0f060','#fff','#f0a030']);c.chatora.on=false;const q=await De(B.uma(.85,{c:'#f0a060',m:'#fff0d0'}),0,.03,3.5,.85);
await say('mike',"……かわいい めすうまに\nなっちゃった。§……かわいいめす馬に\nなっちゃった。",{f:'wide'});
}},
{n:"まてー！§待てー！",async f(){
await enter('morik',[]);
const a=Pu(B.uma(.9,{c:'#f0a060',m:'#fff0d0'}),.2,.03,3.3,.9),b=Pu(B.uma(1.05,{c:'#8a8a98',m:'#3a3a48'}),-1.6,.03,2.9,1.05);
await read("めすうまを みた\nスヴァジルファリは、\nしごとを ほうりだしました。§めす馬を見た\nスヴァジルファリは、\n仕事を放り出しました。");
await Hi('right',[0,1.0,3.9],'ゆびを みぎへ うごかして、|ロキを にがそう！§指を右へ動かして、|ロキを逃がそう！',v=>{a.position.x=.2+2.0*v;b.position.x=-1.6+2.2*v;a.position.y=.03+.12*Math.abs(S(v*22));b.position.y=.03+.12*Math.abs(S(v*20))},{sfx:'step',n:10,len:.6});
await read("ひとばんじゅう おいかけっこ。\nかべは できあがりませんでした。§一晩中追いかけっこ。\n壁はできあがりませんでした。");
}},
{n:"8ほんあしの こうま§8本足の子馬",async f(){
await enter('asg',[['chatora',-1.3,3.0,.3,0,.82],['kuro',1.4,2.9,-.3,0,.84]]);
await read("しばらくして、ロキが\nかえって きました。§しばらくして、ロキが\n帰ってきました。");
const s=Pu(B.sleip(.80),.1,.03,3.2,.80);
await say('chatora',"……なんも きかんといて。§……何も聞かんといて。",{f:'flat'});
await ten8([0,1,2,3].map(i=>()=>V(-.25+.17*i,.35,3.6)),ato('あしを さわって、|かぞえよう！§足をさわって、|数えよう！','かい','回'),async(p,i)=>{sfx('ting',i*3);Ba(-.25+.17*i,.4,3.6,10);await read(br(['2ほん。§2本。','4ほん。§4本。','6ぽん。§6本。','8ほん！§8本！'][i]))});
await say('kuro',"8ほん！ すばらしい うまだ。\nわたしが もらおう。§8本！すばらしい馬だ。\nわたしがもらおう。",{f:'happy'});
await say('chatora',"だいじに したってや。\n……わいの こ やから。§大事にしたってや。\n……わいの子やから。",{f:'happy'});
}}]});

/* ── 第12章 ── */
NK.SHO({no:12,t:"ヴァルハラの やかた§ヴァルハラの館",nm:{kuro:"オーディン",kijishiro:"せんし§戦士",cream:"せんし§戦士",ginge:"りょうりにん§料理人",hachi:"ガングレリ"},kigae:k=>{HM.kigae('kijishiro','herm',HM.IS.herm);HM.kigae('cream','tyr',HM.IS.tyr);HM.kigae('ginge','rosk',HM.IS.rosk);},music:MU,Q:[["だい1もん。\nヴァルハラの とびらは\nいくつ ある？§第1問。\nヴァルハラの扉は\nいくつある？",["5つ§五つ","540","1つ§一つ"],1,"せいかい！\nひとつの とびらから 800にんが\nいちどに でられるんだ。§正解！\n一つの扉から800人が\n一度に出られるんだ。"],["だい2もん。\nまいにち たべても\nなくならない ものは？§第2問。\n毎日食べても\nなくならないものは？",["ふしぎな イノシシの にく§不思議なイノシシの肉","ゆき§雪","いし§石"],0,"せいかい！\nよるには もとどおりに\nなるんだよ。§正解！\n夜には元通りに\nなるんだよ。"],["だい3もん。\nヤギの ヘイズルーンは\nなにを だす？§第3問。\nヤギのヘイズルーンは\n何を出す？",["インク","あめ§雨","はちみつの おさけ§蜂蜜のお酒"],2,"せいかい！\nおおきな きの はっぱを\nたべて いるんだ。§正解！\n大きな木の葉っぱを\n食べているんだ。"]],
R:{d:['ヴァルハラの　',['館','やかた']],w:SHI,i:"オーディンの やかた ヴァルハラには、ゆうかんな せんしが あつまる。とびらは 540。イノシシの セーフリームニルは まいにち りょうりされても よるには もとに もどり、ヤギの ヘイズルーンは はちみつの さけを だす。せんしたちは まいにち たたかい、ゆうがたには なかよく たべる。§オーディンの館ヴァルハラには、勇敢な戦士が集まる。扉は540。イノシシのセーフリームニルは毎日料理されても夜には元に戻り、ヤギのヘイズルーンは蜂蜜の酒を出す。戦士たちは毎日戦い、夕方には仲よく食べる。",s:KOTO,L:["りょうりにんは アンドフリームニル、なべは エルドフリームニルと いう。§料理人はアンドフリームニル、鍋はエルドフリームニルという。","せんしを むかえに いくのは、ヴァルキューレと よばれる おとめたち。§戦士を迎えに行くのは、ヴァルキューレと呼ばれる乙女たち。","ヴァルハラは「たたかいで なくなった せんしの やかた」の いみ。さいごの たたかいに そなえて いる。§ヴァルハラは「戦いで亡くなった戦士の館」の意味。最後の戦いに備えている。"]},G:{n:"ヴァルハラの だいどころ§ヴァルハラの台所"},P:[
{n:"540の とびら§540の扉",async f(){
await enter('asg',[['hachi',-1.5,3.1,.4,0,.78],['kuro',1.4,2.9,-.3,0,.84]]);
await say('hachi',"とびらが、いち、に、さん……。\nかぞえきれない！§扉が、いち、に、さん……。\n数えきれない！",{f:'wide'});
await say('kuro',"540 ある。\nひとつから 800にん でられるぞ。§540ある。\n一つから800人出られるぞ。",{f:'happy'});
const D=[0,1,2].map(i=>{const g=new T.Group();me(NK.box(.62,1.3,.10),'#8a5228',g,0,.65,0);for(const y of[.3,.95])me(NK.box(.64,.07,.13),'#f0c450',g,0,y,0);HM.keep(g);return Pu(g,-.85+.85*i,.03,2.4,1,i*.12)});
await ten8(D,ato('とびらを あけて みよう！§扉を開けてみよう！','つ','つ'),async(p,i)=>{sfx('creak');await tween(.4,v=>{D[p.i].rotation.y=-1.2*v});Ba(D[p.i].position.x,.8,2.7,20)});
await say('hachi',"おうちの かぎ、\nどれか わからなく なりそう。§お家の鍵、\nどれか分からなくなりそう。",{f:'flat'});
}},
{n:"なくならない ごちそう§なくならないごちそう",async f(){
await enter('sal',[['ginge',-1.4,2.8,.3,0,.82],['kijishiro',1.5,3.0,-.3,0,.78]]);
const o=Pu(B.inoK(1.1,'#b8683a'),.1,.03,3.2,1.1);
await say('ginge',"きょうも イノシシの にこみだよ！§今日もイノシシの煮込みだよ！",{f:'happy'});
await Ta([.1,.8,3.6],3,'おなべに いれよう。|ごめんね、ありがとう。§お鍋に入れよう。|ごめんね、ありがとう。',async i=>{sfx('plop');o.scale.setScalar(1.1-.36*(i+1));Ba(.1,.8,3.4,16,['#f0a060','#fff'])});
await say('kijishiro',"おいしーい！§おいしーい！",{f:'happy'});
await read("よるに なると……。§夜になると……。");
sfx('sparkle');await tween(.6,v=>o.scale.setScalar(.02+1.08*v),'back');Ba(.1,.8,3.3,40);
await read("イノシシは もとどおり！§イノシシは元通り！");
await say('ginge',"あしたも よろしくって いってる。§明日もよろしくって言ってる。",{f:'flat'});
}},
{n:"やねの うえの ヤギ§屋根の上のヤギ",async f(){
await enter('asg',[['hachi',-1.6,3.2,.4,0,.74]]);
const y=Pu(B.yagi(1.15),.2,.03,2.7,1.15),k=Pu(B.kame9(.95),1.35,.03,3.2,.95,.2);
await read("ヤギの ヘイズルーンは、\nはっぱを たべて、おちちの かわりに\nはちみつの さけを だします。§ヤギのヘイズルーンは、\n葉っぱを食べて、お乳の代わりに\n蜂蜜の酒を出します。");
await Ta([.2,1.0,3.5],3,'ヤギに はっぱを あげよう！§ヤギに葉っぱをあげよう！',async i=>{sfx('mochi');tween(.3,v=>y.b.position.y=.12*S(v*PI));await wait(.2);sfx('splash');Ba(1.35,.8,3.3,18,['#f0b848','#ffe27a'])});
await say('hachi',"こどもには ジュースも\nあるんだって。§子どもにはジュースも\nあるんだって。",{f:'happy'});
}},
{n:"あさの けいこ§朝の稽古",async f(){
await enter('asg',[['kijishiro',-.9,2.9,.7,0,.86],['cream',.9,2.9,-.7,0,.84]]);
await say('kijishiro',"いくぞ！§行くぞ！",{f:'angry'});
await say('cream',"まけない！§負けない！",{f:'angry'});
await Ha('right',3,[0,1.1,3.6],'ゆびを はらって、|けいこを しよう！§指を払って、|稽古をしよう！',async i=>{sfx('clang');Ba(0,1,3.1,24,['#fff','#ffe27a']);hop(i%2?'cream':'kijishiro',.25)});
await read("まいあさ おもいきり たたかって、\nごはんの じかんには\nみんな げんきに なって います。§毎朝思いきり戦って、\nご飯の時間には\nみんな元気になっています。");
await say('kijishiro',"さ、ごはん ごはん！§さ、ご飯ご飯！",{f:'happy'});
await say('cream',"きょうの おかずは？§今日のおかずは？",{f:'happy'});
await say('kijishiro',"……イノシシ。§……イノシシ。",{f:'flat'});
await say('cream',"……しってた。§……知ってた。",{f:'flat'});
}}]});

/* ── 第13章 ── */
NK.SHO({no:13,t:"フレイと きょじんの むすめ§フレイと巨人の娘",nm:{abi:"フレイ",lilac:"ゲルズ",kijishiro:"スキールニル",gin:"ニョルズ"},kigae:k=>{HM.kigae('kijishiro','herm',HM.IS.herm);HM.kigae('lilac','yumi',HM.IS.yumi);},music:MU,Q:[["だい1もん。\nフレイは どこから\nゲルズを みつけた？§第1問。\nフレイはどこから\nゲルズを見つけた？",["オーディンの たかい いす§オーディンの高い椅子","きの うえ§木の上","ふねの うえ§船の上"],0,"せいかい！\nせかいじゅうが みえる\nいすだよ。§正解！\n世界中が見える\n椅子だよ。"],["だい2もん。\nフレイは おれいに なにを\nあげた？§第2問。\nフレイはお礼に何を\nあげた？",["ふね§船","ひとりで たたかう けん§一人で戦う剣","いのしし§イノシシ"],1,"せいかい！\nだいじな けんを\nてばなしたんだ。§正解！\n大事な剣を\n手放したんだ。"],["だい3もん。\nゲルズに あうまで\nいくつ よるを まった？§第3問。\nゲルズに会うまで\nいくつ夜を待った？",["1つ§一つ","100","9つ§九つ"],2,"せいかい！\nバリと いう もりで あう\nやくそくだったんだ。§正解！\nバリという森で会う\n約束だったんだ。"]],
R:{d:['フレイと　',['巨人','きょじん'],'の　',['娘','むすめ']],w:SHI,i:"ゆたかさの かみ フレイは、オーディンの たかい いすから きょじんの むすめ ゲルズを みて こいに おちる。めしつかいの スキールニルに だいじな けんを あげ、つかいに だした。ゲルズは 9つめの よるに あうと やくそくした。§豊かさの神フレイは、オーディンの高い椅子から巨人の娘ゲルズを見て恋に落ちる。召し使いのスキールニルに大事な剣をあげ、使いに出した。ゲルズは九つ目の夜に会うと約束した。",s:KOTO,L:["ゲルズが うでを あげると、そらも うみも ひかったと かかれて いる。§ゲルズが腕を上げると、空も海も光ったと書かれている。","けんを てばなした ことが、せかいの さいごの たたかいで おおきな いみを もつ。§剣を手放したことが、世界の最後の戦いで大きな意味を持つ。","フレイは あめと たいようの ひかりを つかさどり、みのりと へいわを いのられた。§フレイは雨と太陽の光をつかさどり、実りと平和を祈られた。"]},G:{n:"そーっと とどけよう§そーっと届けよう"},P:[
{n:"すわっちゃ だめな いす§座っちゃだめな椅子",async f(){
await enter('sanseki',[['abi',0,3.2,0,0,.84]]);
await say('abi',"オーディンが るすだ。\nちょっとだけ すわって みよう。§オーディンが留守だ。\nちょっとだけ座ってみよう。",{f:'flat'});
await Hi('up',[0,1.4,3.6],'ゆびを うえへ うごかして、|いすに すわらせよう。§指を上へ動かして、|椅子に座らせよう。',v=>{c.abi.root.position.set(0,.70*v,mix(3.2,2.2,v))},{sfx:'soft',n:4});
await say('abi',"わあ。せかいじゅうが みえる！§わあ。世界中が見える！",{f:'wide'});
await read("きたの ほうに、おおきな\nおやしきが みえました。§北の方に、大きな\nお屋敷が見えました。");
}},
{n:"ひかる うで§光る腕",async f(){
await enter('yukk',[['lilac',0,2.7,0,0,.92]]);
await read("やしきの まえに、ひとりの\nむすめが たって いました。§屋敷の前に、一人の\n娘が立っていました。");
await Os([0,1.3,3.4],1.6,'ながく おさえて、|うでを あげて もらおう。§長くおさえて、|腕を上げてもらおう。',v=>{c.lilac.pose({alx:-2.75*v,arx:-2.75*v,alz:.25*v,arz:-.25*v});if(Math.random()<.3)Ba(rnd(-1.6,1.6),rnd(1.5,2.8),2.6,5,['#fff','#c8f0ff','#ffe27a'])});
sfx('chime');Ba(0,2.2,2.8,90,['#fff','#c8f0ff','#ffe27a'],3);
await read("そらも うみも、ぱあっと\nひかりました。§空も海も、ぱあっと\n光りました。");
await say('lilac',"……とびらを あけただけ なのに。§……扉を開けただけなのに。",{f:'flat'});
}},
{n:"ごはんも たべない§ご飯も食べない",async f(){
await enter('sal',[['abi',0,2.8,0,0,.86],['gin',-1.5,3.0,.3,0,.78],['kijishiro',1.5,3.0,-.3,0,.78]]);
await say('abi',"はあ……。§はあ……。",{f:'sad'});
await say('gin',"むすこが、ねないし たべないし\nしゃべらないんじゃ。§息子が、寝ないし食べないし\nしゃべらないんじゃ。",{f:'sad'});
await Ta([0,1.0,3.5],3,'フレイを さわって、|きいて みよう。§フレイをさわって、|聞いてみよう。',async i=>{sfx('heart',.5);Ba(0,1.5,3.2,12,['#f8a8b8','#fff']);await read(br(['「……はあ。」§「……はあ。」','「……うで。」§「……腕。」','「……ゲルズさんと|けっこんしたい。」§「……ゲルズさんと|結婚したい。」'][i]))});
await say('kijishiro',"ぼくが おつかいに いきます！\nかわりに、その けんを ください。§僕がお使いに行きます！\n代わりに、その剣をください。",{f:'happy'});
const k=await De(B.kenN(1.0),.75,.03,3.7,1.0);
await Hi('right',[.9,.9,3.9],'ゆびを みぎへ うごかして、|けんを わたそう。§指を右へ動かして、|剣を渡そう。',v=>{k.position.x=.75+.55*v},{sfx:'ting',n:4});
await say('abi',"ひとりでに たたかう けんだけど、\n……いいよ。§一人でに戦う剣だけど、\n……いいよ。",{f:'normal'});
}},
{n:"9つの よる§九つの夜",async f(){
await enter('morin',[['abi',-1.0,2.9,.2,0,.84]]);
await read("へんじは「9つめの よるに、\nバリの もりで」。§返事は「九つ目の夜に、\nバリの森で」。");
await say('abi',"ひとばんも ながい。\nふたばんは もっと ながい。\n9つなんて……！§一晩も長い。\n二晩はもっと長い。\n九つなんて……！",{f:'sad'});
const m=B.tsuki8(.28);add(m,0,2.9,2.0);
await Ta([0,2.6,2.6],3,'つきを さわって、|よるを すすめよう！§月をさわって、|夜を進めよう！',async i=>{sfx('ting',i*4);await tween(.5,v=>{m.position.x=1.6*S(v*PI*2);m.position.y=2.9+.3*Math.abs(Co(v*PI*2))-.3});await read(br(['3つめの よる。§三つ目の夜。','6つめの よる。§六つ目の夜。','9つめの よる！§九つ目の夜！'][i]))});
sfx('sparkle');await Aw('lilac',.9,2.9,-.3,.84);
await say('lilac',"おまたせ。§お待たせ。",{f:'happy'});
await say('abi',"ぜんぜん まってないよ！§全然待ってないよ！",{f:'happy'});
await read("（うそです。）§（うそです。）");
}}]});

/* ── 第14章 ── */
NK.SHO({no:14,t:"ネコの くるまの フレイヤ§猫の車のフレイヤ",nm:{mike:"フレイヤ",ginge:"こびと§小人",hachi:"ガングレリ",chatora:"ロキ"},kigae:k=>{},music:MU,Q:[["だい1もん。\nフレイヤの くるまを\nひくのは？§第1問。\nフレイヤの車を\n引くのは？",["うま§馬","ヤギ","2ひきの ネコ§2匹の猫"],2,"せいかい！\nネコが ひく くるまは\nしんわでも めずらしいよ。§正解！\n猫が引く車は\n神話でも珍しいよ。"],["だい2もん。\nフレイヤの なみだは\nなにに なる？§第2問。\nフレイヤの涙は\n何になる？",["あかい きん§赤い金","ゆき§雪","はちみつ§蜂蜜"],0,"せいかい！\nたびに でた おっとの\nオーズを おもう なみだだよ。§正解！\n旅に出た夫の\nオーズを思う涙だよ。"],["だい3もん。\nフレイヤの はねの ふくを\nきると？§第3問。\nフレイヤの羽の服を\n着ると？",["ねむく なる§眠くなる","タカに なって とべる§タカになって飛べる","うたが うまく なる§歌がうまくなる"],1,"せいかい！\nロキが よく かりに くるんだ。§正解！\nロキがよく借りに来るんだ。"]],
R:{d:[['猫','ねこ'],'の　',['車','くるま'],'のフレイヤ'],w:SHI,i:"フレイヤは あいと うつくしさの めがみ。2ひきの ネコが ひく くるまに のる。だいじな くびかざり ブリーシンガメンを もち、たびに でた おっと オーズを さがして、あかい きんの なみだを ながす。§フレイヤは愛と美しさの女神。2匹の猫が引く車に乗る。大事な首飾りブリーシンガメンを持ち、旅に出た夫オーズを探して、赤い金の涙を流す。",s:KOTO,L:["フレイヤと フレイは ふたごの ように ならべて かかれる きょうだい。ちちは うみの かみ ニョルズ。§フレイヤとフレイはよく並べて書かれるきょうだい。父は海の神ニョルズ。","むすめの なまえは フノス。「たからもの」と いう いみ。§娘の名前はフノス。「宝物」という意味。","ほくおうでは、よめいりに ネコを おくる ならわしが あったとも いわれる。§北欧では、嫁入りに猫を贈る習わしがあったとも言われる。"]},G:{n:"ネコの くるまで おさんぽ§猫の車でお散歩"},P:[
{n:"くるまの じゅんび§車の準備",async f(){
await enter('asg',[['mike',-1.6,3.1,.4,0,.78]]);
const w=Pu(B.nekosha(1.25),.5,.03,3.0,1.25);
await say('mike',"さあ、おでかけよ！\n……おきて ちょうだい。§さあ、お出かけよ！\n……起きてちょうだい。",{f:'happy'});
await read("くるまを ひく ネコたちは、\nひなたぼっこの さいちゅうです。§車を引く猫たちは、\n日なたぼっこの最中です。");
await Ta([1.2,.7,3.5],3,'ネコを なでて、|おこして あげよう。§猫をなでて、|起こしてあげよう。',async i=>{sfx('purr',1);Ba(1.2,.9,3.4,10,['#f8a8b8','#fff']);await read(br(['ごろごろ……。§ごろごろ……。','ごろ……（ねがえり）。§ごろ……（寝返り）。','にゃっ！（やる きに なった）§にゃっ！（やる気になった）'][i]))});
await say('mike',"ネコの くるまは、\nじかんどおりには こないのよ。§猫の車は、\n時間通りには来ないのよ。",{f:'flat'});
}},
{n:"しゅっぱつ！§出発！",async f(){
await enter('fyo',[]);
const w=B.nekosha(1.35);add(w,-2.0,.03,3.0);await Aw('mike',-2.0,3.0,0,.60);No(w,[['mike',-.58,.42,.02]]);
await Hi('right',[0,1.0,3.8],'ゆびを みぎへ うごかして、|くるまを はしらせよう！§指を右へ動かして、|車を走らせよう！',v=>{w.position.x=-2.0+3.0*v;w.position.y=.03+.03*Math.abs(S(v*40))},{sfx:'step',n:10,len:.6});
await say('mike',"いい かぜ！§いい風！",{f:'happy'});
await read("とつぜん、くるまが\nとまりました。§突然、車が\n止まりました。");
const t=Pu(B.hana7?B.hana7(.5,'#fff'):B.hoshi9(.1),1.9,.5,3.5,.5);Yu(t,.6,.15,3);
await say('mike',"……ちょうちょを みつけたのね。§……ちょうちょを見つけたのね。",{f:'flat'});
}},
{n:"ひかる くびかざり§光る首飾り",async f(){
await enter('kajiN',[['mike',0,2.9,0,0,.88],['ginge',-1.5,3.0,.3,0,.72]]);
await say('ginge',"とっておきの くびかざり、\nブリーシンガメンだよ。§とっておきの首飾り、\nブリーシンガメンだよ。",{f:'happy'});
const J=[...Array(7)].map((_,i)=>{const a=-1.1+i*.366,o=me(new T.SphereGeometry(.075,16,12),new T.MeshStandardMaterial({color:['#ffb040','#f05a4a','#ffe070'][i%3],emissive:'#a85a00',emissiveIntensity:.35,roughness:.2}),new T.Group(),0,0,0).parent;HM.keep(o);add(o,1.3+.42*S(a),1.35-.42*Co(a),3.1);o.scale.setScalar(.01);return o});
await Ta([1.3,1.1,3.4],4,'ほうせきを つなげよう！§宝石をつなげよう！',async i=>{for(const k of i===3?[6]:[i*2,i*2+1]){const o=J[k];tween(.3,v=>o.scale.setScalar(.01+v),'back')}sfx('ting',i*3);Ba(1.3,1.1,3.2,14)});
sfx('chime');Ba(0,1,3.3,60,['#ffb040','#fff','#ffe27a']);
await say('mike',"きれい！ まいにち つけるわ。§きれい！毎日着けるわ。",{f:'happy'});
}},
{n:"きんの なみだ§金の涙",async f(){
await enter('auro',[['mike',0,2.8,0,0,.90]]);
await say('mike',"オーズ……。どこへ\nいって しまったの。§オーズ……。どこへ\n行ってしまったの。",{f:'sad'});
await read("たびに でた おっとを おもうと、\nなみだが こぼれます。§旅に出た夫を思うと、\n涙がこぼれます。");
await Os([0,1.1,3.4],1.8,'ながく おさえて、|なみだを うけとめよう。§長くおさえて、|涙を受け止めよう。',v=>{if(Math.random()<.3)Ba(rnd(-.3,.3),1.2,3.3,4,['#f0a030','#ffe27a'],.8)});
sfx('chime');for(let i=0;i<5;i++){const o=B.hoshi9(.07);o.tomosu(1);add(o,-.8+.4*i,.15,3.8)}
await read("なみだは じめんに おちると、\nあかい きんに なりました。§涙は地面に落ちると、\n赤い金になりました。");
await say('mike',"なくのは おしまい。\nさがしに いかなくちゃ。§泣くのはおしまい。\n探しに行かなくちゃ。",{f:'happy'});
}},
{n:"はねの ふく§羽の服",async f(){
await enter('asg',[['mike',-1.1,2.9,.2,0,.84],['chatora',1.1,2.9,-.3,0,.82]]);
await say('chatora',"なあなあ、あの タカの\nはねの ふく、かして くれへん？§なあなあ、あのタカの\n羽の服、貸してくれへん？",{f:'happy'});
await say('mike',"また？ このまえ、\nよだれが ついて いたわよ。§また？この前、\nよだれが付いていたわよ。",{f:'flat'});
const t=await De(B.taka(1.0),0,.9,3.3,1.0);
await Hi('up',[0,1.5,3.6],'ゆびを うえへ うごかして、|タカを とばそう！§指を上へ動かして、|タカを飛ばそう！',v=>{t.position.y=.9+1.5*v;t.position.x=.8*S(v*5)},{sfx:'whoosh',n:4});
await say('mike',"ロキ、なくしたら\nしょうちしないからね！§ロキ、なくしたら\n承知しないからね！",{f:'happy'});
await say('chatora',"へいへい！§へいへい！",{f:'happy'});
}}]});

/* ── 第15章 ── */
NK.SHO({no:15,t:"うみの かみと かぜ§海の神と風",nm:{gin:"ニョルズ",abi:"フレイ",mike:"フレイヤ",usumike:"フッラ",siam:"フリッグ",hachi:"ガングレリ",kuro:"ハール"},kigae:k=>{HM.kigae('usumike','idun',HM.IS.idun);HM.kigae('kuro','odinK',HM.IS.odinK);},music:MU,Q:[["だい1もん。\nニョルズは なにの かみ？§第1問。\nニョルズは何の神？",["ねむりの かみ§眠りの神","うみと かぜの かみ§海と風の神","いわの かみ§岩の神"],1,"せいかい！\nりょうしや ふなのりが\nおいのりしたんだ。§正解！\n漁師や船乗りが\nお祈りしたんだ。"],["だい2もん。\nフレイの ふね スキーズブラズニルの\nふしぎな ところは？§第2問。\nフレイの船スキーズブラズニルの\n不思議なところは？",["しゃべる","あまい あじが する§甘い味がする","たたんで しまえる§たたんでしまえる"],2,"せいかい！\nふくろに はいるくらい\nちいさく なるんだよ。§正解！\n袋に入るくらい\n小さくなるんだよ。"],["だい3もん。\nフリッグが しって いるのは？§第3問。\nフリッグが知っているのは？",["みんなの うんめい§みんなの運命","さかなの なまえ§魚の名前","うたの うたいかた§歌の歌い方"],0,"せいかい！\nでも、だれにも\nいわないんだ。§正解！\nでも、だれにも\n言わないんだ。"]],
R:{d:[['海','うみ'],'の　',['神','かみ'],'と　',['風','かぜ']],w:SHI,i:"ニョルズは うみと かぜと ひを しずめる かみで、フレイと フレイヤの ちち。フレイの ふねは いつも おいかぜを うけ、ぬのの ように たためる。オーディンの つま フリッグは、みんなの うんめいを しって いるが、かたらない。§ニョルズは海と風と火を静める神で、フレイとフレイヤの父。フレイの船はいつも追い風を受け、布のようにたためる。オーディンの妻フリッグは、みんなの運命を知っているが、語らない。",s:KOTO,L:["かみがみには「アース」と「ヴァン」と いう ふたつの なかまが あり、ニョルズたちは ヴァンの うまれ。なかなおりの しるしに きた。§神々には「アース」と「ヴァン」という二つの仲間があり、ニョルズたちはヴァンの生まれ。仲直りのしるしに来た。","スノッリは おんなの かみも、おとこの かみに おとらず とうといと かいて いる。§スノッリは女の神も、男の神に劣らず尊いと書いている。","えいごの きんようび「フライデー」は、フリッグの ひと いう いみと いわれる。§英語の金曜日「フライデー」は、フリッグの日という意味と言われる。"]},G:{n:"いい かぜ ふかせて§いい風を吹かせて"},P:[
{n:"うみを しずめる§海を静める",async f(){
await enter('arashiu',[['gin',0,2.7,0,0,.92]]);
await say('gin',"わしは ニョルズ。\nうみと かぜの かみじゃ。§わしはニョルズ。\n海と風の神じゃ。",{f:'normal'});
const f=Pu(B.nfune(.85),1.4,.10,3.5,.85);B.fx.push((dt,t)=>{f.rotation.z=(f.v9??.16)*S(t*2.4)});
await read("あらしです。ちいさな ふねが\nこまって います。§嵐です。小さな船が\n困っています。");
await Ha('left',3,[0,1.1,3.7],'ゆびを ひだりへ はらって、|かぜを しずめよう。§指を左へ払って、|風を静めよう。',async i=>{sfx('whoosh');f.v9=.16-.05*(i+1);Ba(0,1.5,3,24,['#a8d8ff','#fff']);L9(i===2?'umis':'araL',i===2?'#0e3048':'#1a2a44',.8)});
sfx('chime');
await say('gin',"よしよし。きょうは\nさかなも よく とれるぞい。§よしよし。今日は\n魚もよくとれるぞい。",{f:'happy'});
}},
{n:"たためる ふね§たためる船",async f(){
await enter('numi',[['abi',-1.5,3.0,.4,0,.82],['hachi',1.7,3.3,-.4,0,.68]]);
await say('abi',"ぼくの ふね、みて！\nかみさまが ぜんいん のれるよ。§僕の船、見て！\n神様が全員乗れるよ。",{f:'happy'});
const f=B.nfune(1.45,'#9a6438','#4a8a4a');add(f,.15,.03,2.7);Yu(f,.05,.05,1.6);
await say('hachi',"しまう ばしょは どう するの？§しまう場所はどうするの？",{f:'wide'});
await Hi('down',[.2,1.2,3.6],'ゆびを したへ うごかして、|ふねを たたもう！§指を下へ動かして、|船をたたもう！',v=>f.scale.setScalar(1.45-1.25*v),{sfx:'paper',n:5});
sfx('pop');Ba(.15,.4,3,24);
await say('abi',"ほら、ポケットに はいる！§ほら、ポケットに入る！",{f:'happy'});
await say('hachi',"おうさまを やめて、\nそれが ほしい。§王様をやめて、\nそれが欲しい。",{f:'flat'});
}},
{n:"フリッグの ひみつ§フリッグの秘密",async f(){
await enter('asgy',[['siam',0,2.7,0,0,.92],['usumike',-1.5,3.0,.3,0,.76]]);
await say('siam',"わたしは フリッグ。\nオーディンの つまです。§わたしはフリッグ。\nオーディンの妻です。",{f:'normal'});
await say('usumike',"フリッグさまは、みんなの\nうんめいを ごぞんじなの。§フリッグ様は、みんなの\n運命をご存じなの。",{f:'happy'});
await Ta([0,1.1,3.4],3,'おしえてって|おねがいして みよう。§教えてって|お願いしてみよう。',async i=>{sfx('ting',i*3);c.siam.face(['flat','sad','happy'][i]);await read(br(['「……。」§「……。」','「……いえません。」§「……言えません。」','「きょうの おやつなら。|りんごです。」§「今日のおやつなら。|りんごです。」'][i]))});
await say('siam',"しって いるのに いえないのは、\nすこし つらい ことです。§知っているのに言えないのは、\n少しつらいことです。",{f:'sad'});
}},
{n:"ガングレリの メモ§ガングレリのメモ",async f(){
await enter('sanseki',[['kuro',-1.25,2.3,.1,.18,.68],['hachi',0,3.5,0,0,.74]]);
await say('hachi',"ええと、かみさまは……。§ええと、神様は……。",{f:'normal'});
await Ka(['オーディン','フレイヤ','ヘイムダル','ニョルズ'],'なまえを さわって、|おさらいしよう。§名前をさわって、|おさらいしよう。',['ちえの かみ。|めを あずけた。§知恵の神。|目を預けた。','あいの めがみ。|ネコの くるま。§愛の女神。|猫の車。','にじの はしの ばんにん。§虹の橋の番人。','うみと かぜの かみ。§海と風の神。']);
await say('kuro',"まだ だいじな かみを、\nはなして いないぞ。§まだ大事な神を、\n話していないぞ。",{f:'normal'});
await say('hachi',"だれですか？§だれですか？",{f:'wide'});
await say('kuro',"いたずらの かみ、\n……ロキだ。§いたずらの神、\n……ロキだ。",{f:'flat'});
}}]});
}
