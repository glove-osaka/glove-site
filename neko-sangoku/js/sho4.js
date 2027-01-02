/* 三国遺事 第4幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',ten9:'nhei',mauly:'hanY',kawamy:'kyojin',taeb:'hanN',taeby:'hanY',maul:'hanH',kung:'hanN',kungy:'hanY',gang:'hanN',gangy:'hanY',kawam:'kyojin',supl:'hanN',supy:'hanY',bada:'hanH',baday:'hanY',kuji:'hanH',sila:'hanH',silay:'hanY',silak:'yami9',takeP:'mizu9',jeol:'hanN',jeoly:'hanY',inga:'orgel',horaana:'yami9',umisoko:'mizu9',saly:'hanY',arashiu:'kyojin'};let c;HM.onset(()=>{c=H.c});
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
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわや いいつたえです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話や言い伝えです。せりふは作りました。',SHI='一然の ほん『三国遺事』§一然の本『三国遺事』',SHI2='『三国遺事』と『三国史記』',SHI3='『三国遺事』と けんきゅうの きろく§『三国遺事』と研究の記録',KOTO2='むかし ほんとうに あった ことを もとに しました。せりふと、こまかい ところは つくりました。§昔、本当にあったことを元にしました。せりふと、細かい所は作りました。';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Te=(P,m,f)=>ten8(P,br(m),f);
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const NKbox9=(w,h,d,k)=>{const g=new T.Group();me(NK.box(w,h,d),k,g,0,h/2,0);return HM.keep(g)};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第26章 ── */
NK.SHO({no:26,t:"ことの はこを いよ§琴の箱を射よ",nm:{gin:"ソジおう§ソジ王",kijishiro:"きへい§騎兵",kuro:"いけの おじいさん§池のおじいさん",tare:"うらないし§占い師",chatora:"わるもの§悪者",saba:"わるもの§悪者"},kigae:k=>{HM.kigae('gin','ouA',HM.IS.ouA);HM.kigae('kijishiro','shouA',HM.IS.shouA);HM.kigae('kuro','ryuK',HM.IS.ryuK);HM.kigae('tare','hitoB',HM.IS.hitoB);HM.kigae('chatora','bouT',HM.IS.bouT);HM.kigae('saba','bouT',HM.IS.bouT);},music:MU,Q:[["だい1もん。\nおうさまに はなしかけた\nどうぶつは？§第1問。\n王様に話しかけた\n動物は？",["ネズミ","ゾウ","キリン"],0,"せいかい！\n「カラスに ついて いけ」と\nいったんだ。§正解！\n「カラスについて行け」と\n言ったんだ。"],["だい2もん。\nきへいが よりみちした\nりゆうは？§第2問。\n騎兵が寄り道した\n理由は？",["おひるね§お昼寝","ブタの けんかを みていた§豚のけんかを見ていた","おはなみ§お花見"],1,"せいかい！\nその あいだに、カラスを\nみうしなったんだ。§正解！\nその間に、カラスを\n見失ったんだ。"],["だい3もん。\nおしょうがつの 15にちに\nカラスへ あげたのは？§第3問。\n正月の15日に\nカラスへあげたのは？",["おさかな§お魚","あまい もちごはん§甘いもちご飯","くだもの§果物"],1,"せいかい！\nいまの「ヤッパプ」の\nはじまりと いわれるよ。§正解！\n今の「ヤッパプ」の\n始まりと言われるよ。"]],
R:{d:[['琴','こと'],'の　',['箱','はこ'],'を　',['射','い'],'よ'],w:SHI,i:"ソジおうに ネズミが「カラスの ゆく さきへ」と つげる。きへいは ブタの けんかに みとれて カラスを みうしなうが、いけの おじいさんが てがみを くれた。「あければ ふたり、あけなければ ひとり」。おうは「ことの はこを いよ」と いう もじに したがい、かくれた わるものを みつけた。§ソジ王にネズミが「カラスの行く先へ」と告げる。騎兵は豚のけんかに見とれてカラスを見失うが、池のおじいさんが手紙をくれた。「開ければ二人、開けなければ一人」。王は「琴の箱を射よ」という文字に従い、隠れた悪者を見つけた。",k:"ちいさな しらせにも、みみを かたむけよう。§小さな知らせにも、耳を傾けよう。",s:KOTO,L:["488ねんの ことと かかれて いる。おしょうがつの 15にちは「カラスの ひ」と され、もちごはんを そなえるように なった。§488年のことと書かれている。正月の15日は「カラスの日」とされ、もちご飯を供えるようになった。","てがみが でて きた いけは「ソチュルジ（書出池）」。キョンジュに おなじ なまえの いけが ある。§手紙が出てきた池は「ソチュルジ（書出池）」。キョンジュに同じ名前の池がある。","もとの はなしでは、ふたりは いのちを うしなう。この えほんでは、つかまって あやまる ことに した。§元の話では、二人は命を失う。この絵本では、捕まって謝ることにした。"]},G:{n:"カラスを みうしなうな§カラスを見失うな"},P:[
{n:"ネズミの ひとこと§ネズミの一言",async f(){
await enter('supl',[['gin',0,2.7,0,0,.9],['kijishiro',-1.6,3.0,.4,0,.8]]);
const n=B.nezumi(1.1);add(n,1.1,.03,3.5);const k=B.karasu(.8);add(k,1.6,1.5,2.7);Yu(k,1.5,.1,3);
await read("さんぽの とちゅう、ネズミが\nぺこりと おじぎを しました。§散歩の途中、ネズミが\nぺこりとおじぎをしました。");
await Ta([1.1,.5,3.8],2,'さわって、|ネズミの はなしを きこう。§さわって、|ネズミの話を聞こう。',async i=>{sfx('pop',i*4);await tween(.3,v=>n.position.y=.03+.18*S(v*PI));await read(br(['「チュウ。§「チュウ。','カラスの いく ところへ いけ！」§カラスの行く所へ行け！」'][i]))});
await say('gin',"ネズミが しゃべった！§ネズミがしゃべった！",{f:'shock'});
await say('gin',"きへいよ、あの カラスを おえ！§騎兵よ、あのカラスを追え！",{f:'normal'});
await say('kijishiro',"はいっ！",{f:'happy'});
}},
{n:"ブタの おおずもう§豚の大相撲",async f(){
await enter('maul',[['kijishiro',-1.4,3.0,.4,0,.84]]);
const k=B.karasu(.7);add(k,1.9,2.2,2.2);Yu(k,2.2,.1,3);const A=[-1,1].map(e=>{const o=B.inoK(.95,'#f0a8a8');add(o,.5+e*.62,.03,3.1);o.rotation.y=e>0?PI:0;return o});
await say('kijishiro',"おおっ、ブタが すもうを\nとって いる！§おおっ、豚が相撲を\nとっている！",{f:'wide'});
await Ta([.5,.6,3.6],4,'さわって、|はっけよい！',async i=>{sfx('gon',i*2);await tween(.35,v=>{A[0].position.x=-.12+.28*S(v*PI);A[1].position.x=1.12-.28*S(v*PI)});Ba(.5,.5,3.4,10,['#c8b090'],.8)});
await say('kijishiro',"みぎの ブタの かちー！§右の豚の勝ちー！",{f:'happy'});
k.visible=false;
await say('kijishiro',"……あれ？ カラスは？§……あれ？カラスは？",{f:'shock'});
}},
{n:"いけの てがみ§池の手紙",async f(){
await enter('gang',[['kijishiro',-1.5,2.9,.4,0,.82]]);
await say('kijishiro',"どうしよう。おうさまに\nしかられる……。§どうしよう。王様に\n叱られる……。",{f:'sad'});
sfx('splash');splash(.6,2.5,1);await Aw('kuro',.6,2.5,0,.86);
await say('kuro',"これを おうさまに\nわたしなさい。§これを王様に渡しなさい。",{f:'normal'});
const t=B.tegami8('#fff4d8','#c8a060',1.2);await De(t,.6,.05,3.9,1.2);
await Ta([.6,.4,4.0],1,'さわって、|ふうとうを みよう。§さわって、|封筒を見よう。',async()=>{sfx('paper');Ba(.6,.6,3.9,12)});
await read("「あけると\nふたり、あけないと ひとりが\nたいへんな ことに なる」§「開けると二人、開けないと一人が\n大変なことになる」");
await say('kijishiro',"……どっちも いやだなあ。§……どっちも嫌だなあ。",{f:'flat'});
}},
{n:"あける？ あけない？§開ける？開けない？",async f(){
await enter('kung',[['gin',0,2.6,0,0,.92],['tare',1.5,3.0,-.4,0,.76],['kijishiro',-1.5,3.0,.4,0,.8]]);
await say('gin',"ふたりより ひとりの ほうが\nまだ いい。あけないで おこう。§二人より一人の方が\nまだいい。開けないでおこう。",{f:'normal'});
await say('tare',"おまちください！\nその「ひとり」とは、\nおうさまの ことです！§お待ちください！その「一人」とは、\n王様のことです！",{f:'shock'});
await say('gin',"わしか！",{f:'shock'});
const t=B.tegami8('#fff4d8','#c8a060',1.1);add(t,0,.05,3.9);await Hi('up',[0,.6,4.0],'ゆびを うえへ うごかして、|てがみを あけよう。§指を上へ動かして、|手紙を開けよう。',v=>{t.position.y=.05+.4*v},{sfx:'paper',n:4});t.visible=false;
await Ka(['射','琴','匣'],'さわって、|よんで みよう。§さわって、|読んでみよう。',['「い」。ゆみで いる。§「射」。弓で射る。','「こと」。がっき。§「琴」。楽器。','「はこ」。§「匣」。箱。']);
await say('gin',"ことの はこを、いよ……？§琴の箱を、射よ……？",{f:'wide'});
}},
{n:"はこの なかから§箱の中から",async f(){
await enter('kungy',[['gin',-1.5,2.9,.4,0,.88],['tare',-2.3,3.4,.5,0,.7]]);
const b=B.hakoK(1.7,'#6a3a2a');add(b,.9,.03,2.6);
await say('gin',"この はこか。……えいっ！§この箱か。……えいっ！",{f:'normal'});
await Ha('right',1,[0,1.0,3.4],'ゆびを みぎへ はらって、|やを いよう！§指を右へ払って、|矢を射よう！',async()=>{const a=B.ya9(.9);add(a,-1.1,1.0,3.0);sfx('whoosh');await fly(a,.7,.6,3.1,.35,.15);sfx('gon')});
await tween(.4,v=>b.hiraku(v),'back');put('chatora',.5,2.75,0,0,.62);put('saba',1.35,2.75,0,0,.60);await H.stand(['chatora','saba']);c.chatora.face('shock');c.saba.face('shock');
await say('chatora',"うわっ、みつかった！\nわるだくみが バレてもうた！§うわっ、見つかった！\n悪だくみがバレてもうた！",{f:'shock'});
await say('saba',"ごめんなさい……。\nせまくて くるしかったです。§ごめんなさい……。\n狭くて苦しかったです。",{f:'sad'});
await say('gin',"カラスよ、ネズミよ、ありがとう。\nもちごはんを ごちそうしよう！§カラスよ、ネズミよ、ありがとう。\nもちご飯をごちそうしよう！",{f:'happy'});
await say('tare',"……ブタは？§……豚は？",{f:'flat'});
}}]});

/* ── 第27章 ── */
NK.SHO({no:27,t:"イチャドンの しろい ちち§イチャドンの白い乳",nm:{kijishiro:"イチャドン",kuro:"ポプンおう§ポプン王",gin:"けらい§家来",tare:"けらい§家来",cream:"まちの ひと§町の人",kinme:"おぼうさん§お坊さん"},kigae:k=>{HM.kigae('kijishiro','keraB',HM.IS.keraB);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('tare','keraC',HM.IS.keraC);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('kinme','souB',HM.IS.souB);},music:MU,Q:[["だい1もん。\nおうさまが つくりたかった ものは？§第1問。\n王様が作りたかった物は？",["おてら§お寺","プール","ゆうえんち§遊園地"],0,"せいかい！\nみんなが しあわせを\nいのれる ばしょだよ。§正解！\nみんなが幸せを\n祈れる場所だよ。"],["だい2もん。\nけらいたちは どう した？§第2問。\n家来たちはどうした？",["てつだった§手伝った","はんたいした§反対した","ねむった§眠った"],1,"せいかい！\nしらない おしえが、\nこわかったんだね。§正解！\n知らない教えが、\n怖かったんだね。"],["だい3もん。\nイチャドンから でた ものは\nなにいろ だった？§第3問。\nイチャドンから出たものは\n何色だった？",["まっくろ§真っ黒","みどり§緑","ちちの ような しろ§乳のような白"],2,"せいかい！\nそれを みて、みんなが\nしんじる ように なったんだ。§正解！\nそれを見て、みんなが\n信じるようになったんだ。"]],
R:{d:['イチャドンの　',['白','しろ'],'い　',['乳','ちち']],w:SHI,i:"ポプンおうは、みんなの しあわせの ために ほとけさまの おしえを ひろめたかったが、けらいたちが はんたいした。わかい イチャドンは「わたしを ばっして ください」と もうしでる。ばつの とき、しろい ちちの ような ものが ふきだし、そらから はなが ふった。みんなは こころを うごかされ、おてらが たつ。§ポプン王は、みんなの幸せのために仏様の教えを広めたかったが、家来たちが反対した。若いイチャドンは「わたしを罰してください」と申し出る。罰の時、白い乳のようなものが吹き出し、空から花が降った。みんなは心を動かされ、お寺が建つ。",k:"しんじる ものの ために、じぶんを さしだした わかものが いた。§信じるもののために、自分を差し出した若者がいた。",s:KOTO,L:["527ねんの ことと される。イチャドンは「異次頓」と かく。22さい、または 26さいだったと いう。§527年のこととされる。イチャドンは「異次頓」と書く。22歳、または26歳だったという。","もとの はなしでは、イチャドンは いのちを うしなう。この えほんでは、くわしい ところを えがいて いない。§元の話では、イチャドンは命を失う。この絵本では、くわしい所を描いていない。","コグリョと ペクチェには 4せいきの おわりに ほとけさまの おしえが つたわり、シルラは いちばん おそかった。§コグリョとペクチェには4世紀の終わりに仏様の教えが伝わり、シルラは一番遅かった。"]},G:{n:"そらの はなを うけよう§空の花を受けよう"},P:[
{n:"おうさまの ねがい§王様の願い",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['gin',-1.6,3.0,.4,0,.8],['tare',1.6,3.0,-.4,0,.74]]);
await say('kuro',"みんなの かなしみを へらす\nおてらを たてたいのじゃ。§みんなの悲しみを減らす\nお寺を建てたいのじゃ。",{f:'normal'});
await say('gin',"はんたいです！\nきいた ことも ない！§反対です！聞いたこともない！",{f:'angry'});
await say('tare',"あたまが つるつるの\nひとが くるなんて！§頭がつるつるの人が来るなんて！",{f:'angry'});
await Ha('right',2,[0,1.2,3.4],'ゆびを みぎへ はらって、|はんたいの こえを しずめよう。§指を右へ払って、|反対の声を静めよう。',async i=>{sfx('whoosh');for(const n of['gin','tare'])c[n].face(i?'flat':'angry');await wait(.3)});
await say('kuro',"だれも わかって くれん……。§だれも分かってくれん……。",{f:'sad'});
}},
{n:"ふたりの ひみつ§二人の秘密",async f(){
await enter('kungy',[['kuro',-1.0,2.7,.3,0,.92],['kijishiro',1.1,2.8,-.3,0,.84]]);
await say('kijishiro',"おうさま。わたしを\nばっして ください。§王様。わたしを\n罰してください。",{f:'normal'});
await say('kuro',"なにを いう！\nきみは わるく ない！§何を言う！君は悪くない！",{f:'shock'});
await say('kijishiro',"わたしひとりで、おおくの\nひとが\nしあわせに なれるなら。§わたし一人で、多くの人が\n幸せになれるなら。",{f:'normal'});
await Os([0,1.0,3.4],2.2,'ながく おさえて、|ふたりの なみだに よりそおう。§長くおさえて、|二人の涙に寄り添おう。',v=>{const u=Math.min(1,v*1.2);c.kuro.root.position.x=-1.0+.3*u});
await say('kuro',"……わすれぬぞ。きみの\nことを。§……忘れぬぞ。君のことを。",{f:'sad'});
}},
{n:"そらから はなが§空から花が",async f(){
await enter('sila',[['kijishiro',0,2.6,0,0,.88],['gin',-1.7,3.0,.4,0,.78],['tare',1.7,3.0,-.4,0,.72]]);
await say('kijishiro',"もし ほとけさまが いるなら、\nふしぎな ことが\nおきるでしょう。§もし仏様がいるなら、\n不思議なことが起きるでしょう。",{f:'normal'});
L9('kinK','#3a3a5a',1.0);sfx('rumble');const w=NK.glow('#ffffff',.1,.9);add(w,0,1.0,2.9);await tween(1.0,v=>w.scale.setScalar(.1+5.4*v));await kieru('kijishiro');
await read("ちちの ように しろい ひかりが、\nたかく ふきあがりました。§乳のように白い光が、\n高く吹き上がりました。");
await Ta([0,1.8,3.0],5,'さわって、|そらから はなを ふらせよう。§さわって、|空から花を降らせよう。',async i=>{sfx('ting',i*3);for(let k=0;k<4;k++){const f=B.hana8(.5,['#f8b0c8','#fff','#ffe08a'][k%3]);add(f,-1.6+1.05*k+.15*i,3.4,2.8+.2*i);tween(1.4,v=>f.position.y=3.4-3.3*v)}await wait(.3)});
await say('gin',"……わたしたちが、まちがって\nいました。§……わたしたちが、間違っていました。",{f:'sad'});
}},
{n:"おてらの かね§お寺の鐘",async f(){
await enter('jeol',[['kuro',0,2.6,0,0,.92],['cream',-1.5,3.0,.4,0,.78],['kinme',1.5,2.9,-.4,0,.86]]);
await say('cream',"ここで いのると、こころが\nかるく なります。§ここで祈ると、心が\n軽くなります。",{f:'happy'});
const k=new T.Group();me(new T.CylinderGeometry(.24,.34,.62,26),'#8a7a4a',k,0,0,0);me(new T.SphereGeometry(.24,22,12,0,PI*2,0,PI/2),'#8a7a4a',k,0,.31,0);me(new T.TorusGeometry(.34,.025,8,28),'#c8b070',k,0,-.30,0,PI/2);me(new T.TorusGeometry(.07,.02,8,16),'#c8b070',k,0,.60,0);HM.keep(k);add(k,0,2.35,2.2);
await Ta([0,2.1,2.7],3,'さわって、|かねを ならそう。§さわって、|鐘を鳴らそう。',async i=>{sfx('gon',i*2);await tween(.5,v=>k.rotation.z=.25*S(v*PI*2)*(1-v));Ba(0,2.2,2.5,16,['#ffe890','#fff'])});
await say('kuro',"イチャドン、きこえるか。§イチャドン、聞こえるか。",{f:'normal'});
}},
{n:"ほしの ような おてら§星のようなお寺",async f(){
await enter('silay',[['kuro',-1.0,2.7,.3,0,.9],['kinme',1.2,2.8,-.3,0,.86]]);
await read("それから みやこには、ほしの ように\nおてらが ならんだと いいます。§それから都には、星のように\nお寺が並んだといいます。");
await Te([0,1,2,3,4,5].map(i=>V(-1.7+.68*i,1.5+.3*(i%2),2.3)),'さわって、|おてらに あかりを|ともそう。（あと {n}）§さわって、|お寺に明かりをともそう。（あと{n}）',async p=>{const o=B.touro(.5);add(o,-1.7+.68*p.i,1.1+.3*(p.i%2),2.0);const w=NK.glow('#ffd890',.9,.9);add(w,-1.7+.68*p.i,1.5+.3*(p.i%2),2.1);sfx('ting',p.i*2)});
await say('kuro',"いきものを むやみに\nころさない、\nやさしい くにに しよう。§生き物をむやみに殺さない、\n優しい国にしよう。",{f:'happy'});
await say('kinme',"かれの なまえを、ずっと\nつたえましょう。§彼の名前を、ずっと伝えましょう。",{f:'happy'});
}}]});

/* ── 第28章 ── */
NK.SHO({no:28,t:"おばけの はしづくり§おばけの橋づくり",nm:{kemuri:"ピヒョン",kuro:"チンピョンおう§チンピョン王",mike:"トファ",hyou:"トッケビ",tare:"トッケビ",chatora:"キルダル"},kigae:k=>{HM.kigae('kemuri','piyo',HM.IS.piyo);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('mike','kohi',HM.IS.kohi);HM.kigae('hyou','oniB',HM.IS.oniB);HM.kigae('tare','oniA',HM.IS.oniA);HM.kigae('chatora','oniA',HM.IS.oniA);},music:MU,Q:[["だい1もん。\nピヒョンは よる なにを していた？§第1問。\nピヒョンは夜何をしていた？",["べんきょう§勉強","トッケビたちと あそんで いた§トッケビたちと遊んでいた","ねて いた§寝ていた"],1,"せいかい！\nおてらの かねが なるまで\nあそんだんだ。§正解！\nお寺の鐘が鳴るまで\n遊んだんだ。"],["だい2もん。\nはしは どのくらいで できた？§第2問。\n橋はどのくらいでできた？",["ひとばん§一晩","1ねん§1年","100ねん§100年"],0,"せいかい！\nだから「おばけの はし」と\nよばれたんだよ。§正解！\nだから「おばけの橋」と\n呼ばれたんだよ。"],["だい3もん。\nキルダルは なにに ばけて\nにげた？§第3問。\nキルダルは何に化けて\n逃げた？",["とり§鳥","キツネ","さかな§魚"],1,"せいかい！\nでも ピヒョンに\nつかまったよ。§正解！\nでもピヒョンに\n捕まったよ。"]],
R:{d:['おばけの　',['橋','はし'],'づくり'],w:SHI,i:"なくなった おうと、うつくしい トファの あいだに うまれた ふしぎな こ ピヒョン。よなかに おしろを ぬけだし、トッケビ（おばけ）たちと あそんで いた。おうの たのみで、ひとばんで おおきな はしを かける。やがて トッケビは ピヒョンの なまえを きくだけで にげるように なった。§亡くなった王と、美しいトファの間に生まれた不思議な子ピヒョン。夜中にお城を抜け出し、トッケビ（おばけ）たちと遊んでいた。王の頼みで、一晩で大きな橋をかける。やがてトッケビはピヒョンの名前を聞くだけで逃げるようになった。",k:"ちがう せかいの ともだちとも、ちからを あわせれば はしが かかる。§違う世界の友だちとも、力を合わせれば橋がかかる。",s:KOTO,L:["ピヒョンは「鼻荊郎」と かく。おばけを まとめる ひととして しられた。§ピヒョンは「鼻荊郎」と書く。おばけをまとめる人として知られた。","ひとびとは「ピヒョンの いえだぞ、とぶ おばけは とまるな」と いう うたを もんに はって、まよけに した。§人々は「ピヒョンの家だぞ、飛ぶおばけは止まるな」という歌を門に貼って、魔除けにした。","トッケビは かんこくの むかしばなしに でて くる、いたずら ずきの おばけ。ほんでは「鬼」と かかれて いる。§トッケビは韓国の昔話に出てくる、いたずら好きのおばけ。本では「鬼」と書かれている。"]},G:{n:"まよなかの はしづくり§真夜中の橋づくり"},P:[
{n:"へんな こ ピヒョン§不思議な子ピヒョン",async f(){
await enter('kung',[['kemuri',0,2.9,0,0,.78],['kuro',-1.5,2.7,.4,0,.9],['mike',1.5,2.8,-.4,0,.84]]);
await say('mike',"この こは、よるに なると\nいなく なるのです。§この子は、夜になると\nいなくなるのです。",{f:'normal'});
await say('kuro',"ピヒョンよ、よる どこへ\nいって おる？§ピヒョンよ、夜どこへ\n行っておる？",{f:'normal'});
await say('kemuri',"……おさんぽ。§……お散歩。",{f:'normal'});
await Ta([0,1.0,3.5],3,'さわって、|ピヒョンの めを みよう。§さわって、|ピヒョンの目を見よう。',async i=>{sfx('ting',i);c.kemuri.face(['flat','wide','happy'][i]);await tween(.25,v=>c.kemuri.root.position.y=.12*S(v*PI))});
await say('kuro',"あしが ゆかに ついておらんぞ。§足が床に着いておらんぞ。",{f:'flat'});
}},
{n:"まよなかの ともだち§真夜中の友だち",async f(){
await enter('gangy',[['kemuri',0,2.7,0,0,.8]]);
await say('kemuri',"みんな、でておいで！§みんな、出ておいで！",{f:'happy'});
const A=['hyou','tare','chatora'],X9=[-1.5,1.3,2.2];await Te([V(-1.5,.9,3.3),V(1.3,.9,3.3),V(2.2,.9,3.6)],'さわって、|トッケビを よぼう！（あと {n}）§さわって、|トッケビを呼ぼう！（あと{n}）',async p=>{const n=A[p.i];sfx('pop',p.i*3);await Aw(n,X9[p.i],[2.9,2.9,3.4][p.i],0,[.84,.7,.72][p.i]);Ba(X9[p.i],1.1,3.2,20,['#a8c8ff','#fff']);hop(n,.3)});
await say('hyou',"ウホホーイ！ きょうは\nなにして あそぶ？§ウホホーイ！今日は\n何して遊ぶ？",{f:'happy'});
await say('tare',"すもう！ すもう！§相撲！相撲！",{f:'happy'});
await say('chatora',"それより おなか すいたわ。§それよりお腹すいたわ。",{f:'happy'});
sfx('chime');
await read("あさの かねが なると、みんな\nぱっと きえて いきました。§朝の鐘が鳴ると、みんな\nぱっと消えていきました。");
}},
{n:"おばけの はし§おばけの橋",async f(){
await enter('gangy',[['kemuri',-2.0,3.1,.5,0,.78],['hyou',2.0,3.1,-.5,0,.82]]);
await say('kemuri',"おうさまに、はしを\nたのまれたんだ。§王様に、橋を\n頼まれたんだ。",{f:'normal'});
await say('hyou',"ひとばん あれば じゅうぶん！§一晩あれば十分！",{f:'happy'});
const A=[...Array(5)].map((_,i)=>{const g=new T.Group();me(NK.box(.62,.30,.80),i%2?'#9aa0b0':'#a8aec0',g,0,0,0);HM.keep(g);const a=(i-2)*.36;g.rotation.z=-a;add(g,1.7*S(a),3.6,2.5);g.visible=false;g.y8=1.55*Co(a)-.75;return g});
await Ta([0,1.1,3.3],5,'さわって、|いしを つんで はしに しよう！§さわって、|石を積んで橋にしよう！',async i=>{const o=A[[0,4,1,3,2][i]];o.visible=true;await tween(.3,v=>o.position.y=mix(3.4,o.y8,v*v));sfx('gon',i*2);Ba(o.position.x,o.y8+.2,2.9,12,['#a8c8ff','#fff'])});
sfx('chime');Ba(0,1.4,2.9,60);
await say('hyou',"できたー！\nいちばんどりの まえに！§できたー！一番鶏の前に！",{f:'happy'});
}},
{n:"キルダルの もん§キルダルの門",async f(){
await enter('sila',[['chatora',0,2.8,0,0,.86],['kuro',-1.6,2.9,.4,0,.88],['kemuri',1.5,3.0,-.4,0,.76]]);
await say('kuro',"ひとの くにの しごとを\nてつだえる ものは おるか？§人の国の仕事を\n手伝える者はおるか？",{f:'normal'});
await say('kemuri',"キルダルが いいよ。\nまじめ……なほう だから。§キルダルがいいよ。\nまじめ……な方だから。",{f:'normal'});
await say('chatora',"おまかせ！ もんを たてて、\nやねの うえで ねるわ！§お任せ！門を建てて、\n屋根の上で寝るわ！",{f:'happy'});
await Hi('up',[0,1.1,3.5],'ゆびを うえへ うごかして、|やねに のせて あげよう。§指を上へ動かして、|屋根に乗せてあげよう。',v=>{c.chatora.root.position.y=1.0*v},{sfx:'step',n:4});
await say('chatora',"すぴー……。",{f:'sleep'});
await say('kuro',"……はしらが まだ ないのに、\nどうやって ういておる？§……柱がまだないのに、\nどうやって浮いておる？",{f:'flat'});
}},
{n:"キツネに なった§キツネになった",async f(){
await enter('mauly',[['kemuri',-1.2,2.9,.3,0,.8],['tare',-2.1,3.3,.4,0,.68]]);
await read("ある よる、キルダルは\nキツネに ばけて\nにげだしました。§ある夜、キルダルはキツネに化けて\n逃げ出しました。");
const f=B.risuB(1.0);add(f,1.0,.03,3.0);f.scale.set(1.3,1.0,1.3);await Ha('right',3,[1.0,.6,3.5],'ゆびを みぎへ はらって、|キツネを おいかけよう！§指を右へ払って、|キツネを追いかけよう！',async i=>{sfx('whoosh');const x=f.position.x;await tween(.3,v=>{f.position.x=x+.45*v;f.position.y=.03+.3*S(v*PI);c.kemuri.root.position.x+=.03})});
sfx('pop');Ba(f.position.x,.6,3.1,30,['#a8c8ff','#fff']);f.visible=false;await Aw('chatora',1.9,3.0,-.4,.74);
await say('chatora',"ごめんて……。まじめに\nはたらくの、しんどかってん。§ごめんて……。まじめに\n働くの、しんどかってん。",{f:'sad'});
await say('kemuri',"にげる ときは、ひとこと\nいってから。§逃げる時は、一言言ってから。",{f:'normal'});
await say('tare',"ピヒョン、おこると\nこわい……！§ピヒョン、怒ると怖い……！",{f:'shock'});
await read("それから トッケビたちは、\nピヒョンの なを きくと\nにげたそうです。§それからトッケビたちは、\nピヒョンの名を聞くと逃げたそうです。");
}}]});

/* ── 第29章 ── */
NK.SHO({no:29,t:"じょおうさまの みっつの よげん§女王様の三つの予言",nm:{koge:"ソンドクじょおう§ソンドク女王",gin:"けらい§家来",tare:"けらい§家来",saba:"しょうぐん§将軍"},kigae:k=>{HM.kigae('koge','jou',HM.IS.jou);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('tare','keraB',HM.IS.keraB);HM.kigae('saba','shouA',HM.IS.shouA);},music:MU,Q:[["だい1もん。\nぼたんの えを みて\nわかった ことは？§第1問。\nぼたんの絵を見て\n分かったことは？",["かおりが ない§香りがない","たべられる§食べられる","うたを うたう§歌を歌う"],0,"せいかい！\nえに ちょうちょが\nいなかったからなんだ。§正解！\n絵にちょうちょが\nいなかったからなんだ。"],["だい2もん。\nふゆの いけで ないて いたのは？§第2問。\n冬の池で鳴いていたのは？",["カラス","カエル","ねこ§猫"],1,"せいかい！\nおこった かおは へいたいの\nしるしと かんがえたよ。§正解！\n怒った顔は兵隊の\nしるしと考えたよ。"],["だい3もん。\nじょおうは じぶんの なにを\nしって いた？§第3問。\n女王は自分の何を\n知っていた？",["すきな たべもの§好きな食べ物","あしたの てんき§明日の天気","いなくなる ひ§いなくなる日"],2,"せいかい！\nみんなが みえる\nばしょを えらんだんだ。§正解！\nみんなが見える\n場所を選んだんだ。"]],
R:{d:[['女','じょ'],['王','おう'],['様','さま'],'の　',['三','みっ'],'つの　',['予','よ'],['言','げん']],w:SHI,i:"シルラの はじめての じょおう ソンドク。とうの こうていが おくった ぼたんの えを みて「かおりが ない」と いいあてる。ふゆに なく カエルから かくれた てきを みぬき、じぶんの なくなる ひまで しって いた。しずかに よく みる ことが、その ちからだった。§シルラの初めての女王ソンドク。唐の皇帝が贈ったぼたんの絵を見て「香りがない」と言い当てる。冬に鳴くカエルから隠れた敵を見抜き、自分の亡くなる日まで知っていた。静かによく見ることが、その力だった。",k:"しずかに よく みる ひとには、みらいの てがかりが みえる。§静かによく見る人には、未来の手がかりが見える。",s:KOTO,L:["ソンドクじょおうは 632ねんから 647ねんまで くにを おさめた。§ソンドク女王は632年から647年まで国を治めた。","ほんとうの ぼたんには、よい かおりの ものも ある。ちょうちょの いない えは、ほかの いみだったと いう かんがえも ある。§本当のぼたんには、よい香りのものもある。ちょうちょのいない絵は、ほかの意味だったという考えもある。","この じだいに、ほしを みる とう「チョムソンデ（瞻星台）」が できた。いまも キョンジュに たって いる。§この時代に、星を見る塔「チョムソンデ（瞻星台）」ができた。今もキョンジュに立っている。","シルラの じょおうは、ソンドク、チンドク、チンソンの 三にん。§シルラの女王は、ソンドク、チンドク、チンソンの三人。"]},G:{n:"ぼたんと なかま§ぼたんと仲間"},P:[
{n:"ぼたんの え§ぼたんの絵",async f(){
await enter('kung',[['koge',0,2.6,0,0,.92],['gin',-1.5,3.0,.4,0,.8],['tare',1.5,3.0,-.4,0,.74]]);
await say('gin',"とうの くにから、ぼたんの\nえと たねが とどきました。§唐の国から、ぼたんの\n絵と種が届きました。",{f:'happy'});
const A=['#e8506a','#a86ad0','#fff0f4'].map((k,i)=>{const o=B.botan(1.0,k);add(o,-.8+.8*i,.03,3.8);return o});
await ks(A,'さわって、|えを よく みよう。（あと {n}）§さわって、|絵をよく見よう。（あと{n}）'.replaceAll('|','\n'),async p=>{sfx('ting',p.i*3);await tween(.3,v=>p.o.rotation.z=.15*S(v*PI*2));await read(br(['あかい ぼたん。§赤いぼたん。','むらさきの ぼたん。§紫のぼたん。','しろい ぼたん。§白いぼたん。'][p.i]))});
await say('koge',"きれい。でも、かおりは\nしないわね。§きれい。でも、香りはしないわね。",{f:'normal'});
await say('tare',"えっ、えを かいだんですか？§えっ、絵をかいだんですか？",{f:'wide'});
await say('koge',"ふふ。ちょうちょが\nいないもの。§ふふ。ちょうちょがいないもの。",{f:'happy'});
await read("たねを うえると、ほんとうに\nかおりの ない はなが さきました。§種を植えると、本当に\n香りのない花が咲きました。");
}},
{n:"ふゆの カエル§冬のカエル",async f(){
await enter('gang',[['koge',-1.1,2.7,.3,0,.9],['saba',1.3,2.8,-.3,0,.86]]);
const A=[...Array(5)].map((_,i)=>{const o=B.kaeruK(.8,i%2?'#6ab04a':'#8ac860');add(o,-1.9+.9*i,.03,3.9+.1*(i%2));return o});
await say('saba',"おうさま、ふゆなのに カエルが\nゲコゲコ うるさいのです。§王様、冬なのにカエルが\nゲコゲコうるさいのです。",{f:'wide'});
await ks(A,'さわって、|カエルの かおを みよう。（あと {n}）§さわって、|カエルの顔を見よう。（あと{n}）'.replaceAll('|','\n'),async p=>{sfx('pop',p.i*2);await tween(.3,v=>p.o.position.y=.03+.3*S(v*PI))});
await say('koge',"おこった めを しているわ。\nにしの たにに、へいたいが\nかくれて います。§怒った目をしているわ。\n西の谷に、兵隊が隠れています。",{f:'normal'});
await say('saba',"い、いました！ 500にん！§い、いました！500人！",{f:'shock'});
await say('saba',"……カエル、えらすぎる。§……カエル、偉すぎる。",{f:'flat'});
}},
{n:"みっつの いろ§三つの色",async f(){
await enter('kung',[['koge',0,2.6,0,0,.92],['gin',-1.5,3.0,.4,0,.8],['tare',1.5,3.0,-.4,0,.74]]);
await say('tare',"じょおうさま。なぜ ぼたんの えは、\nあかと むらさきと\nしろ なのでしょう。§女王様。なぜぼたんの絵は、\n赤と紫と白なのでしょう。",{f:'normal'});
const A=['#e8506a','#a86ad0','#fff0f4'].map((k,i)=>{const o=B.botan(1.1,k);add(o,-.8+.8*i,.03,3.8);return o});
await Ta([0,.7,4.0],3,'さわって、|みっつの はなを くらべよう。§さわって、|三つの花を比べよう。',async i=>{sfx('ting',i*4);Ba(-.8+.8*i,.9,3.8,14,['#f8b0c8','#fff']);await tween(.3,v=>A[i].rotation.z=.15*S(v*PI*2))});
await say('koge',"この くにには、じょおうが\n三にん でるのかも\nしれませんね。§この国には、女王が\n三人出るのかもしれませんね。",{f:'normal'});
await read("のちに ほんとうに、シルラには\n三にんの じょおうが いました。§後に本当に、シルラには\n三人の女王がいました。");
await say('gin',"……それも よげん！？§……それも予言！？",{f:'wide'});
}},
{n:"さいごの よげん§最後の予言",async f(){
await enter('kungy',[['koge',0,2.7,0,0,.9],['gin',-1.6,3.0,.4,0,.8]]);
await say('koge',"わたしは つぎの としの\nあの つきの あの\nひに、いなく なります。§わたしは次の年の\nあの月のあの日に、いなくなります。",{f:'normal'});
await say('gin',"そんな、おげんきなのに……。§そんな、お元気なのに……。",{f:'sad'});
await say('koge',"そうしたら「トリチョン」に\nほうむって くださいね。§そうしたら「トリチョン」に\n葬ってくださいね。",{f:'normal'});
await say('gin',"それは、てんの うえの くにの\nなまえでは……？§それは、天の上の国の\n名前では……？",{f:'wide'});
await Os([0,1.0,3.4],2.0,'ながく おさえて、|じょおうの てを にぎろう。§長くおさえて、|女王の手を握ろう。',v=>{c.koge.face(v>.6?'happy':'normal')});
await say('koge',"ナンサンの みなみの こと。\nそこなら みんなが\nみえるでしょう。§ナンサンの南のこと。\nそこならみんなが見えるでしょう。",{f:'happy'});
}},
{n:"あたった！§当たった！",async f(){
await enter('jeol',[['gin',-1.2,2.8,.3,0,.84],['saba',1.2,2.8,-.3,0,.84]]);
await read("じょおうは、いった とおりの ひに\nしずかに いなくなりました。§女王は、言った通りの日に\n静かにいなくなりました。");
await read("10ねんあまり\nあと、おはかの したに\n「してんのうじ」が たちました。§10年あまり後、お墓の下に\n「四天王寺」が建ちました。");
await say('saba',"ほんには「してんのうの\nてんの うえに\nトリチョンが ある」と……。§お経には「四天王の天の上に\nトリチョンがある」と……。",{f:'normal'});
await say('gin',"みっつめも、あたった！§三つ目も、当たった！",{f:'shock'});
const o=B.botan(1.2,'#f06a88');add(o,0,.03,3.7);o.scale.setScalar(.01);await Ta([0,.6,3.9],1,'さわって、|ぼたんを そなえよう。§さわって、|ぼたんを供えよう。',async()=>{sfx('chime');await tween(.5,v=>o.scale.setScalar(.01+1.2*v),'back');Ba(0,.9,3.8,40,['#f8b0c0','#fff','#ffe890'])});
await say('gin',"……あれ？ いい\nかおりが する。§……あれ？いい香りがする。",{f:'happy'});
await say('saba',"ちょうちょも きた！§ちょうちょも来た！",{f:'wide'});
}}]});

/* ── 第30章 ── */
NK.SHO({no:30,t:"そらとぶ つえと つちの うた§空飛ぶ杖と土の歌",nm:{kinme:"ヤンジ",cream:"まちの ひと§町の人",tare:"まちの ひと§町の人",koge:"ソンドクじょおう§ソンドク女王",kijishiro:"まちの ひと§町の人"},kigae:k=>{HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('koge','jou',HM.IS.jou);HM.kigae('kijishiro','hitoD',HM.IS.hitoD);},music:MU,Q:[["だい1もん。\nヤンジの つえは どう した？§第1問。\nヤンジの杖はどうした？",["ひとりで とんで いった§一人で飛んで行った","おれた§折れた","うたった§歌った"],0,"せいかい！\nいえの まえで ゆれて、\nちりんと なったんだって。§正解！\n家の前で揺れて、\nちりんと鳴ったんだって。"],["だい2もん。\nまちの ひとは なにを はこんだ？§第2問。\n町の人は何を運んだ？",["みず§水","つち§土","ほん§本"],1,"せいかい！\nおおきな ほとけさまを\nつくる ためだよ。§正解！\n大きな仏様を\n作るためだよ。"],["だい3もん。\nはこびながら なにを した？§第3問。\n運びながら何をした？",["けんか","ひるね§昼寝","うたった§歌った"],2,"せいかい！\n「きたよ、きたよ」と\nいう うただよ。§正解！\n「来たよ、来たよ」と\nいう歌だよ。"]],
R:{d:[['空','そら'],['飛','と'],'ぶ　',['杖','つえ']],w:SHI,i:"おぼうさんの ヤンジが つえに ふくろを かけると、つえは ひとりで とんで いき、いえいえを まわって おかねや おこめを あつめた。ソンドクじょおうの ころ、ヤンジが おおきな ほとけさまを つくると、まちじゅうの ひとが うたいながら つちを はこんで てつだった。§お坊さんのヤンジが杖に袋をかけると、杖は一人で飛んで行き、家々を回ってお金やお米を集めた。ソンドク女王の頃、ヤンジが大きな仏様を作ると、町中の人が歌いながら土を運んで手伝った。",k:"ちいさな ちからも、みんなで はこべば おおきな ものに なる。§小さな力も、みんなで運べば大きな物になる。",s:KOTO,L:["うたの なまえは「プンヨ（風謡）」。一然の じだいにも、いなかで こめを つく ときに うたわれて いたと いう。§歌の名前は「プンヨ（風謡）」。一然の時代にも、田舎で米をつく時に歌われていたという。","ヤンジは「良志」と かく。え、ほりもの、かわら づくりの めいじん。§ヤンジは「良志」と書く。絵、彫り物、瓦作りの名人。","うたには「かなしみの おおい この よ」と いう ことばも ある。つらい ひとを はげます うただった。§歌には「悲しみの多いこの世」という言葉もある。つらい人を励ます歌だった。"]},G:{n:"つちを はこぶ うた§土を運ぶ歌"},P:[
{n:"とんで くる つえ§飛んでくる杖",async f(){
await enter('sila',[['cream',-1.3,2.9,.4,0,.8],['tare',1.4,3.0,-.4,0,.74]]);
const t=new T.Group();me(new T.CylinderGeometry(.03,.035,1.5,10),'#8a5a30',t,0,0,0);me(new T.TorusGeometry(.13,.02,8,22),'#f0c450',t,0,.84,0);for(const e of[-1,1])me(new T.TorusGeometry(.05,.012,6,14),'#f0c450',t,e*.12,.76,0);me(new T.SphereGeometry(.17,16,12),'#d8c090',t,.10,.45,.05);HM.keep(t);t.scale.setScalar(.8);add(t,-2.8,2.2,2.6);
await Hi('right',[0,1.8,3.2],'ゆびを みぎへ うごかして、|つえを とばそう！§指を右へ動かして、|杖を飛ばそう！',v=>{t.position.set(-2.8+2.8*v,2.2-.9*v+.15*S(v*20),2.8);t.rotation.z=.25*S(v*14)},{sfx:'ting',n:6});
await say('tare',"つえが……とんできた！§杖が……飛んできた！",{f:'shock'});
await Ta([0,1.3,3.3],3,'さわって、ふくろに|おこめを いれよう。§さわって、袋に|お米を入れよう。',async i=>{sfx('mochi',i*3);await tween(.25,v=>t.rotation.z=.3*S(v*PI*2));Ba(.1,1.5,3.0,8,['#fffaf0','#ffe8b0'])});
await say('cream',"ちりん、だって。おれいかな。§ちりん、だって。お礼かな。",{f:'happy'});
tween(.7,v=>{t.position.x=3.2*v;t.position.y=1.3+1.4*v});sfx('whoosh');
}},
{n:"なんでも つくる おぼうさん§何でも作るお坊さん",async f(){
await enter('jeol',[['kinme',0,2.7,0,0,.9]]);
await say('kinme',"おかえり、つえさん。ごくろうさま。§お帰り、杖さん。ご苦労様。",{f:'happy'});
await Mo([(()=>{const g=new T.Group();me(NK.box(.5,.08,.36),'#5a6474',g,0,.10,0,.2);for(let i=0;i<3;i++)me(new T.CylinderGeometry(.05,.05,.36,12),'#4a5464',g,-.16+.16*i,.15,0,PI/2);return HM.keep(g)})(),B.ishiT(.34,3),B.maru(['#f8c8a0','#c8e0a8','#a8d0f0'],.55)],'さわって、|ヤンジの さくひんを みよう。§さわって、|ヤンジの作品を見よう。',['はなもようの かわら。§花模様の瓦。','れんがの ちいさな とう。§れんがの小さな塔。','きれいな え。§きれいな絵。']);
await say('kinme',"つぎは、せの たかさ\n5メートルの\nほとけさまを つくろう。§次は、背の高さ5メートルの\n仏様を作ろう。",{f:'normal'});
await say('kinme',"……つちが、やまほど\nいるなあ。§……土が、山ほどいるなあ。",{f:'flat'});
}},
{n:"きたよ、きたよ§来たよ、来たよ",async f(){
await enter('maul',[['cream',-1.5,2.9,.4,0,.8],['tare',0,2.8,0,0,.74],['kijishiro',1.5,2.9,-.4,0,.82]]);
await say('cream',"わたしたちも はこびます！§わたしたちも運びます！",{f:'happy'});
const A=['cream','tare','kijishiro'].map((n,i)=>{const o=B.iwa9(.34,'#a87848');add(o,-1.5+1.5*i,1.25,3.1);return o});
await Ta([0,1.2,3.5],6,'さわって、うたに あわせて|はこぼう！§さわって、歌に合わせて|運ぼう！',async i=>{sfx('koto',i*2);['cream','tare','kijishiro'].forEach((n,k)=>hop(n,.12));A.forEach((o,k)=>tween(.3,v=>o.position.y=1.25+.18*S(v*PI)));if(i%2===0)await read(br(['♪きたよ、きたよ、きたよ§♪来たよ、来たよ、来たよ','♪かなしみ おおい この よだけれど§♪悲しみ多いこの世だけれど','♪よい ことを しに きたよ§♪良いことをしに来たよ'][i/2]))});
await say('kijishiro',"うちは びんぼうで、\nおかねは だせないけれど……。§うちは貧乏で、\nお金は出せないけれど……。",{f:'sad'});
await say('tare',"つちなら はこべるね！§土なら運べるね！",{f:'happy'});
}},
{n:"おおきな ほとけさま§大きな仏様",async f(){
await enter('jeol',[['kinme',-1.7,2.9,.4,0,.86],['koge',1.7,2.9,-.4,0,.88]]);
const g=new T.Group(),Lb=B.hotoke9('#c89860','#b07c48');Lb.forEach(o=>{g.add(o);o.s0=o.scale.clone();o.scale.setScalar(.001)});add(g,0,.03,2.2);
await Ta([0,1.2,3.2],4,'さわって、みんなの つちで|ほとけさまを つくろう！§さわって、みんなの土で|仏様を作ろう！',async i=>{sfx('gon',i*2);const o=Lb[i];await tween(.35,v=>o.scale.copy(o.s0).multiplyScalar(.001+v),'back');Ba(0,.4+.5*i,2.9,16,['#c89860','#ffe890'])});
L9('kinK',undefined,.8);sfx('chime');Ba(0,1.6,2.7,60,['#ffe890','#fff']);
await say('koge',"みごとです。だれが\nつくったの？§見事です。だれが作ったの？",{f:'happy'});
await say('kinme',"まちの みんなです。§町のみんなです。",{f:'happy'});
}},
{n:"うたは のこる§歌は残る",async f(){
await enter('mauly',[['cream',-1.2,2.8,.3,0,.82],['kijishiro',1.2,2.8,-.3,0,.82]]);
await read("ほとけさまが できたあとも、\nうたは のこりました。§仏様ができた後も、\n歌は残りました。");
await Ta([0,.9,3.5],4,'さわって、|うたいながら こめを つこう。§さわって、|歌いながら米をつこう。',async i=>{sfx('mochi',i*2);hop(i%2?'kijishiro':'cream',.18);Ba(0,.5,3.5,8,['#fffaf0'])});
await say('cream',"♪きたよ、きたよ……。\nつらい しごとも\nかるく なるね。§♪来たよ、来たよ……。\nつらい仕事も軽くなるね。",{f:'happy'});
await say('kijishiro',"つえさん、うちの みずくみも\nしてくれない？§杖さん、うちの水くみも\nしてくれない？",{f:'flat'});
}}]});

/* ── 第31章 ── */
NK.SHO({no:31,t:"てきの くにの だいくさん§敵の国の大工さん",nm:{koge:"ソンドクじょおう§ソンドク女王",kinme:"チャジャン",gin:"みずうみの かみ§湖の神",ushi:"アビジ",kijishiro:"でし§弟子",tare:"けらい§家来"},kigae:k=>{HM.kigae('koge','jou',HM.IS.jou);HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('gin','ryuK',HM.IS.ryuK);HM.kigae('ushi','hitoD',HM.IS.hitoD);HM.kigae('kijishiro','hitoB',HM.IS.hitoB);HM.kigae('tare','keraA',HM.IS.keraA);},music:MU,Q:[["だい1もん。\nなぜ とうを たてた？§第1問。\nなぜ塔を建てた？",["くにを まもる ねがい§国を守る願い","かくれんぼ","めいろ§迷路"],0,"せいかい！\nまわりの くにとの あらそいで\nこまって いたんだ。§正解！\n周りの国との争いで\n困っていたんだ。"],["だい2もん。\nアビジは どこの くにの\nだいくさん？§第2問。\nアビジはどこの国の\n大工さん？",["にほん§日本","ペクチェ（百済）","ギリシャ"],1,"せいかい！\nシルラと あらそって いた\nくにだったんだよ。§正解！\nシルラと争っていた\n国だったんだよ。"],["だい3もん。\nとうは なんかい だった？§第3問。\n塔は何階だった？",["3かい§3階","5かい§5階","9かい§9階"],2,"せいかい！\nたかさは 80メートル くらい\nあったと いうよ。§正解！\n高さは80メートルくらい\nあったというよ。"]],
R:{d:[['九','きゅう'],['重','じゅう'],'の　',['塔','とう']],w:SHI,i:"おぼうさんの チャジャンは、いけの かみから「9かいの とうを たてれば くにが しずまる」と おしえられた。ソンドクじょおうは、てきの くに ペクチェの めいじん アビジを まねく。アビジは じぶんの くにが ほろびる ゆめを みて てを とめるが、ふしぎな ふたりが はしらを たてるのを みて、さいごまで しあげた。§お坊さんのチャジャンは、池の神から「9階の塔を建てれば国が静まる」と教えられた。ソンドク女王は、敵の国ペクチェの名人アビジを招く。アビジは自分の国が滅びる夢を見て手を止めるが、不思議な二人が柱を立てるのを見て、最後まで仕上げた。",k:"へいわを ねがう しごとに、てきも みかたも ない。§平和を願う仕事に、敵も味方もない。",s:KOTO,L:["「皇龍寺九層木塔」。645ねんごろに できた。この ほんに アビジの まよいが かかれて いる。§「皇龍寺九層木塔」。645年頃にできた。この本にアビジの迷いが書かれている。","1238ねん、モンゴルとの たたかいで やけて しまった。いまは おおきな はしらの いしが のこる。§1238年、モンゴルとの戦いで焼けてしまった。今は大きな柱の石が残る。","この とうの ことを かいた 一然は、やける まえの とうを しって いた じだいの ひと。§この塔のことを書いた一然は、焼ける前の塔があった時代の人。"]},G:{n:"きゅうじゅうの とう§九重の塔"},P:[
{n:"いけの かみの ことば§池の神の言葉",async f(){
await enter('gangy',[['kinme',-1.3,2.8,.3,0,.88]]);
await say('kinme',"わたしの\nくには、まわりの くにと\nあらそいが たえません。§わたしの国は、周りの国と\n争いが絶えません。",{f:'sad'});
sfx('splash');splash(1.2,2.5,1);await Aw('gin',1.2,2.6,-.3,.9);
await say('gin',"ならば、9かいの\nとうを たてなさい。\nあらそいが しずまるでしょう。§ならば、9階の塔を建てなさい。\n争いが静まるでしょう。",{f:'normal'});
await Te([0,1,2,3,4,5,6,7,8].map(i=>V(-.1,.5+.27*i,3.0-.03*i)),'さわって、9かいの とうを|おもいえがこう。（あと {n}）§さわって、9階の塔を|思い描こう。（あと{n}）',async p=>{const o=NK.glow('#ffe890',.9,.9);o.scale.set(1.3-.10*p.i,.22,1);add(o,-.1,.5+.27*p.i,2.3);sfx('ting',p.i)});
await say('gin',"……かいだんは、たいへんじゃぞ。§……階段は、大変じゃぞ。",{f:'flat'});
}},
{n:"だれが たてる？§だれが建てる？",async f(){
await enter('kung',[['koge',0,2.6,0,0,.92],['tare',-1.5,3.0,.4,0,.78],['kinme',1.5,2.9,-.4,0,.84]]);
await say('koge',"そんな たかい とうを、\nだれが たてられますか？§そんな高い塔を、\nだれが建てられますか？",{f:'normal'});
await say('tare',"ペクチェの アビジだけです。\nでも、ペクチェは\nてきの くに……。§ペクチェのアビジだけです。\nでも、ペクチェは敵の国……。",{f:'sad'});
await Ta([0,1.0,3.4],2,'さわって、|じょおうと かんがえよう。§さわって、|女王と考えよう。',async i=>{sfx('soft',i*2);c.koge.face(i?'happy':'flat')});
await say('koge',"こころを こめて、おねがい\nしましょう。§心を込めて、お願いしましょう。",{f:'happy'});
}},
{n:"アビジの ゆめ§アビジの夢",async f(){
await enter('silay',[['ushi',0,2.8,0,0,.88],['kijishiro',1.6,3.0,-.4,0,.78]]);
await say('ushi',"よし、あしたは\nおおきな はしらを\nたてるぞ。§よし、明日は大きな柱を\n立てるぞ。",{f:'happy'});
await say('ushi',"すぴー……。",{f:'sleep'});
L9('yorK','#2a1420',.8);sfx('rumble');
await read("ゆめの なかで、ふるさとの\nペクチェが\nくずれて いきました。§夢の中で、故郷のペクチェが\n崩れていきました。");
await say('ushi',"……わたしの つくる とうが、\nわたしの くにを……？§……わたしの作る塔が、\nわたしの国を……？",{f:'shock'});
await Os([0,1.0,3.4],2.2,'ながく おさえて、|アビジの そばに いて あげよう。§長くおさえて、|アビジのそばにいてあげよう。',v=>{c.ushi.face(v>.8?'flat':'sad')});
await say('ushi',"もう、つくれない……。§もう、作れない……。",{f:'sad'});
}},
{n:"はしらを たてた ふたり§柱を立てた二人",async f(){
await enter('silay',[['ushi',-1.8,3.1,.5,0,.8]]);
sfx('rumble');L9('yorK','#05070f',.3);await wait(.5);L9('kinK','#2a2a50',.5);
await read("くらやみが ゆれ、おぼうさんと\nちからもちが あらわれました。§暗闇が揺れ、お坊さんと\n力持ちが現れました。");
await Aw('kinme',-.4,2.8,.1,.86);await Aw('tare',1.6,2.9,-.3,.84);const k=new T.Group();me(new T.CylinderGeometry(.13,.15,2.6,18),'#a8503a',k,0,1.3,0);me(new T.CylinderGeometry(.24,.28,.14,20),'#a8a49c',k,0,.05,0);HM.keep(k);add(k,.6,.03,2.3);k.rotation.z=-1.35;
await Hi('up',[.7,1.2,3.3],'ゆびを うえへ うごかして、|はしらを たてよう！§指を上へ動かして、|柱を立てよう！',v=>{k.rotation.z=-1.35*(1-v)},{sfx:'gon',n:5});
sfx('gon');Ba(.6,2.4,2.6,40,['#ffe890','#fff']);await Promise.all([kieru('kinme'),kieru('tare')]);
await say('ushi',"……きえた。はしらは、たって\nいる。§……消えた。柱は、立っている。",{f:'wide'});
await say('ushi',"この とうは、だれかを\nほろぼす ためじゃ ない。\nまもる ための とうだ。§この塔は、だれかを滅ぼすためじゃない。\n守るための塔だ。",{f:'normal'});
}},
{n:"そらに とどく とう§空に届く塔",async f(){
await enter('sila',[['ushi',-1.7,2.9,.4,0,.86],['koge',1.7,2.9,-.4,0,.88]]);
const A=[...Array(9)].map((_,i)=>{const g=new T.Group(),w=1.15-.085*i;me(NK.box(w*.66,.20,w*.5),'#c8503a',g,0,.10,0);me(NK.box(w,.05,w*.7),'#3a4654',g,0,.22,0);me(NK.box(w*.8,.04,w*.55),'#4a5a6a',g,0,.26,0);HM.keep(g);add(g,0,4,2.0);g.visible=false;return g});
await Ta([0,1.4,3.0],9,'さわって、|9かい つみあげよう！§さわって、|9階積み上げよう！',async i=>{A[i].visible=true;const y=.03+.285*i;await tween(.22,v=>A[i].position.y=mix(3.6,y,v*v));sfx('gon',i);Ba(0,y+.2,2.6,8,['#ffe890','#fff'])});
sfx('chime');Ba(0,2.8,2.4,70);
await say('koge',"ありがとう、アビジ。\nあなたの くにの\nひとにも、しあわせを。§ありがとう、アビジ。\nあなたの国の人にも、幸せを。",{f:'happy'});
await say('ushi',"……はい。§……はい。",{f:'sad'});
await read("600ねんごに やけて\nしまいましたが、\nとうの ことは ほんに のこりました。§600年後に焼けてしまいましたが、\n塔のことは本に残りました。");
}}]});

/* ── 第32章 ── */
NK.SHO({no:32,t:"ゆめを かった いもうと§夢を買った妹",nm:{usumike:"ムニ",lilac:"ポヒ",ushi:"キム・ユシン",kijishiro:"キム・チュンチュ",koge:"ソンドクじょおう§ソンドク女王"},kigae:k=>{HM.kigae('usumike','kohiA',HM.IS.kohiA);HM.kigae('lilac','kohiM',HM.IS.kohiM);HM.kigae('ushi','yusi',HM.IS.yusi);HM.kigae('kijishiro','chun',HM.IS.chun);HM.kigae('koge','jou',HM.IS.jou);},music:MU,Q:[["だい1もん。\nムニは ゆめを なにで かった？§第1問。\nムニは夢を何で買った？",["きぬの スカート§絹のスカート","おさかな§お魚","ほうせき§宝石"],0,"せいかい！\nおねえさんの ゆめを\nえりもとに もらったんだ。§正解！\nお姉さんの夢を\nえり元にもらったんだ。"],["だい2もん。\nユシンは なにを して、\nチュンチュの ふくの ひもを とった？§第2問。\nユシンは何をして、\nチュンチュの服のひもを取った？",["すもう§相撲","けまり§蹴まり","かけっこ"],1,"せいかい！\nわざと ふんだんだよ。§正解！\nわざと踏んだんだよ。"],["だい3もん。\nチュンチュは のちに\nなにに なった？§第3問。\nチュンチュはのちに\n何になった？",["おうさま§王様","りょうし§漁師","だいく§大工"],0,"せいかい！\nムニは ほんとうに\nおきさきに なったんだ。§正解！\nムニは本当に\nお妃になったんだ。"]],
R:{d:[['夢','ゆめ'],'を　',['買','か'],'った　',['妹','いもうと']],w:SHI,i:"あねの ポヒは、やまで おしっこを したら みやこが いけに なる ゆめを みた。いもうとの ムニは、きぬの スカートで その ゆめを かう。あにの ユシンは けまりで チュンチュの ひもを ふみ、ムニが ぬって あげた。ふたりは けっこんし、チュンチュは のちに おうに なる。§姉のポヒは、山でおしっこをしたら都が池になる夢を見た。妹のムニは、絹のスカートでその夢を買う。兄のユシンは蹴まりでチュンチュのひもを踏み、ムニが縫ってあげた。二人は結婚し、チュンチュはのちに王になる。",k:"ゆめは、しんじて てを のばした ひとの もとへ くる。§夢は、信じて手を伸ばした人の元へ来る。",s:KOTO,L:["チュンチュは「太宗武烈王」。その こが、三つの くにを まとめた ムンムおう（文武王）。§チュンチュは「太宗武烈王」。その子が、三つの国をまとめたムンム王（文武王）。","もとの はなしでは、ユシンは「いもうとを ひあぶりに する」と いって けむりを あげ、じょおうに きづかせた。この えほんでは やわらかく した。§元の話では、ユシンは「妹を火あぶりにする」と言って煙を上げ、女王に気づかせた。この絵本ではやわらかくした。","「ゆめを かう」と いう かんがえは、かんこくで いまも しられて いる。§「夢を買う」という考えは、韓国で今も知られている。"]},G:{n:"けまりを つづけよう§蹴まりを続けよう"},P:[
{n:"へんな ゆめ§変な夢",async f(){
await enter('kungy',[['lilac',-1.0,2.8,.3,0,.84],['usumike',1.0,2.8,-.3,0,.84]]);
await say('lilac',"ねえ、へんな ゆめを みたの。\nわらわないでね。§ねえ、変な夢を見たの。\n笑わないでね。",{f:'flat'});
await say('usumike',"わらわないわ。なあに？§笑わないわ。なあに？",{f:'normal'});
await Ta([-1.0,1.0,3.4],3,'さわって、|ゆめの はなしを きこう。§さわって、|夢の話を聞こう。',async i=>{sfx('soft',i*2);await read(br(['やまの てっぺんで……§山のてっぺんで……','おしっこを したら……','みやこが いけに なっちゃった！§都が池になっちゃった！'][i]))});
await say('usumike',"……ぷっ。",{f:'flat'});
await say('lilac',"わらった！§笑った！",{f:'angry'});
}},
{n:"ゆめ、くださいな§夢、くださいな",async f(){
await enter('kung',[['lilac',-1.0,2.8,.3,0,.84],['usumike',1.0,2.8,-.3,0,.84]]);
await say('usumike',"おねえさま、その ゆめ、\nわたしが かうわ。§お姉様、その夢、\nわたしが買うわ。",{f:'normal'});
await say('lilac',"ゆめって うれるの？ なにで？§夢って売れるの？何で？",{f:'wide'});
const u=B.uki9(1.0,'#f0b0d8');add(u,.9,.9,3.5);await Hi('left',[0,1.0,3.6],'ゆびを ひだりへ うごかして、|きぬの スカートを わたそう。§指を左へ動かして、|絹のスカートを渡そう。',v=>{u.position.x=.9-1.8*v},{sfx:'paper',n:4});
const w=NK.glow('#c8b0ff',1.3,.9);add(w,-.9,1.1,3.3);await Hi('right',[0,1.1,3.5],'ゆびを みぎへ うごかして、|ゆめを もらおう。§指を右へ動かして、|夢をもらおう。',v=>{w.position.x=-.9+1.9*v;w.position.y=1.1+.3*S(v*PI)},{sfx:'sparkle',n:5});
sfx('chime');Ba(1.0,1.1,3.3,30,['#c8b0ff','#fff']);
await say('usumike',"うふふ、たしかに\nうけとりました。§うふふ、確かに受け取りました。",{f:'happy'});
}},
{n:"けまりの さくせん§蹴まりの作戦",async f(){
await enter('sila',[['ushi',-1.1,2.8,.3,0,.9],['kijishiro',1.1,2.8,-.3,0,.88]]);
await read("10にちほど あと、あにの ユシンは\nともだちと けまりを しました。§10日ほど後、兄のユシンは\n友だちと蹴まりをしました。");
const m=B.mari(1.0);add(m,-.7,.05,3.5);await Ta([0,.8,3.6],4,'さわって、|けまりを けろう！§さわって、|蹴まりを蹴ろう！',async i=>{sfx('pop',i*2);const a=i%2?.8:-.8;hop(i%2?'kijishiro':'ushi',.2);await tween(.5,v=>m.position.set(mix(a,-a,v),.1+1.3*S(v*PI),3.5))});
await say('ushi',"（えい。ふくの ひもを ふむ）§（えい。服のひもを踏む）",{f:'flat'});
sfx('paper');Ba(1.1,.6,3.2,8);c.kijishiro.face('shock');
await say('kijishiro',"ああっ、ひもが とれた！§ああっ、ひもが取れた！",{f:'shock'});
await say('ushi',"おや、しつれい！ うちで\nぬって いきなさい。§おや、失礼！うちで\n縫っていきなさい。",{f:'happy'});
}},
{n:"ちくちく、どきどき",async f(){
await enter('kung',[['usumike',-.8,2.8,.2,0,.86],['kijishiro',.9,2.8,-.2,0,.88],['ushi',2.1,3.3,-.5,0,.72]]);
await say('ushi',"ポヒは はずかしがって……。\nムニ、たのむ。§ポヒは恥ずかしがって……。\nムニ、頼む。",{f:'normal'});
await say('usumike',"はい、おまかせ ください。§はい、お任せください。",{f:'happy'});
await Ta([.5,.9,3.6],4,'さわって、|ひもを ぬおう。§さわって、|ひもを縫おう。',async i=>{sfx('ting',i*2);const o=B.haato(.35);add(o,.1+.2*i,1.3+.1*(i%2),3.2);o.scale.setScalar(.01);tween(.5,v=>{o.scale.setScalar(.01+.35*v);o.position.y+=.012});await wait(.25)});
await say('kijishiro',"……じょうずですね。§……上手ですね。",{f:'happy'});
await say('usumike',"……うごくと ささりますよ。§……動くと刺さりますよ。",{f:'happy'});
await say('ushi',"（さくせん、せいこう）§（作戦、成功）",{f:'flat'});
}},
{n:"けむりの あいず§煙の合図",async f(){
await enter('sila',[['koge',-1.4,2.6,.3,0,.9],['kijishiro',.2,2.9,0,0,.86],['usumike',1.5,2.9,-.3,0,.86]]);
await read("ふたりの ことを なかなか いわない\nチュンチュ。ユシンは\nけむりを あげました。§二人のことをなかなか言わない\nチュンチュ。ユシンは煙を上げました。");
const K=[...Array(6)].map((_,i)=>{const o=B.kumo9(.34,'#b8bcc8');add(o,.95,1.0+.42*i,1.5);o.scale.setScalar(.01);return o});await Hi('up',[.95,1.5,3.2],'ゆびを うえへ うごかして、|けむりを あげよう！§指を上へ動かして、|煙を上げよう！',v=>K.forEach((o,i)=>o.scale.setScalar(.01+clamp(v*6-i,0,1)*.40)),{sfx:'whoosh',n:5});
await say('koge',"あの けむりは なあに？§あの煙はなあに？",{f:'normal'});
await say('kijishiro',"じ、じつは……ムニさんと\nけっこん したいのです！§じ、実は……ムニさんと\n結婚したいのです！",{f:'sad'});
await say('koge',"はやく\nいいなさい。おめでとう！§早く言いなさい。おめでとう！",{f:'happy'});
sfx('chime');Ba(.8,1.8,3,70,['#f8b0c0','#fff','#ffe27a']);mina(['koge','kijishiro','usumike']);
await read("のちに ムニは おきさきに。\nゆめは ほんとうに なりました。§のちにムニはお妃に。\n夢は本当になりました。");
koe8('lilac',-2.2,3.3);
await say('lilac',"……かえして もらえない？§……返してもらえない？",{f:'flat'});
}}]});

/* ── 第33章 ── */
NK.SHO({no:33,t:"まんげつと しんげつ§満月と新月",nm:{kuro:"ウィジャおう§ウィジャ王",tare:"うらないし§占い師",gin:"けらい§家来",ushi:"ケベクしょうぐん§ケベク将軍",cream:"まちの ひと§町の人",kijishiro:"まちの ひと§町の人"},kigae:k=>{HM.kigae('kuro','ouB',HM.IS.ouB);HM.kigae('tare','hitoB',HM.IS.hitoB);HM.kigae('gin','keraB',HM.IS.keraB);HM.kigae('ushi','yusi',HM.IS.yusi);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('kijishiro','hitoD',HM.IS.hitoD);},music:MU,Q:[["だい1もん。\nカメの せなかの もじは？§第1問。\nカメの背中の文字は？",["おやつは 3じ§おやつは3時","ペクチェは まんげつ、\nシルラは しんげつ§ペクチェは満月、\nシルラは新月","あしたは はれ§明日は晴れ"],1,"せいかい！\nじめんの なかから\nカメが でて きたんだ。§正解！\n地面の中から\nカメが出てきたんだ。"],["だい2もん。\nまんげつは、この あと\nどう なる？§第2問。\n満月は、この後\nどうなる？",["だんだん かける§だんだん欠ける","もっと まるく なる§もっと丸くなる","さんかくに なる§三角になる"],0,"せいかい！\nだから「きを つけて」と\nつたえたかったんだ。§正解！\nだから「気をつけて」と\n伝えたかったんだ。"],["だい3もん。\nおうは ほんとうの ことを いった\nうらないしを どう した？§第3問。\n王は本当のことを言った\n占い師をどうした？",["ほめた","おうに した§王にした","おこって しりぞけた§怒って退けた"],2,"せいかい！\nききたい ことばだけを\nきいて しまったんだね。§正解！\n聞きたい言葉だけを\n聞いてしまったんだね。"]],
R:{d:[['満','まん'],['月','げつ'],'と　',['新','しん'],['月','げつ']],w:SHI,i:"ペクチェの おわりごろ、じめんから でた カメの せなかに「ペクチェは まんげつ、シルラは しんげつ」と あった。うらないしが「まんげつは これから かける」と いうと、ウィジャおうは おこる。やがて シルラと とうの ぐんが せめよせ、ケベクしょうぐんも やぶれて、ペクチェは 678ねんの れきしを とじた。§ペクチェの終わり頃、地面から出たカメの背中に「ペクチェは満月、シルラは新月」とあった。占い師が「満月はこれから欠ける」と言うと、ウィジャ王は怒る。やがてシルラと唐の軍が攻め寄せ、ケベク将軍も敗れて、ペクチェは678年の歴史を閉じた。",k:"みみに いたい ことばを きけるかどうかで、くにの ゆくすえが かわる。§耳に痛い言葉を聞けるかどうかで、国の行く末が変わる。",s:KOTO,L:["ペクチェが おわったのは 660ねん。ウィジャおうは わかい ころ、おやこうこうで ゆうめい だった。§ペクチェが終わったのは660年。ウィジャ王は若い頃、親孝行で有名だった。","もとの はなしでは、うらないしは いのちを うしなう。かわの いわから みを なげた ひとびとの はなしも のこる。§元の話では、占い師は命を失う。川の岩で亡くなった人々の話も残る。","ペクチェの ひとたちの わざは、うみを わたって にほんにも つたわり、おてらや ほとけさまを つくる たすけに なった。§ペクチェの人たちの技は、海を渡って日本にも伝わり、お寺や仏様を作る助けになった。"]},G:{n:"つきを なぞろう§月をなぞろう"},P:[
{n:"カメの せなかの もじ§カメの背中の文字",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['gin',-1.5,3.0,.4,0,.8]]);
await say('gin',"おうさま！ じめんの なかから、\nカメが でて きました！§王様！地面の中から、\nカメが出てきました！",{f:'wide'});
const k=B.kameT(1.1);add(k,.2,.03,3.7);k.kubi(.2);await Ta([.2,.5,3.9],2,'さわって、|せなかを よく みよう。§さわって、|背中をよく見よう。',async i=>{sfx('ting',i*4);await tween(.4,v=>k.kubi(.2+.4*(i+v)));await read(br(['「ペクチェは まるい つき。§「ペクチェは丸い月。','シルラは しんげつの よう」§シルラは新月のよう」'][i]))});
await say('kuro',"ほほう。まるい つきとは、\nえんぎが いい！§ほほう。丸い月とは、\n縁起がいい！",{f:'happy'});
}},
{n:"ふたつの つき§二つの月",async f(){
await enter('kungy',[['kuro',-1.5,2.8,.4,0,.9],['tare',1.5,2.9,-.4,0,.78]]);
await say('tare',"おうさま。まるい つきは、\nこれから かけて いきます。§王様。丸い月は、\nこれから欠けていきます。",{f:'normal'});
await say('tare',"ほそい つきは、\nこれから みちて いきます。§細い月は、\nこれから満ちていきます。",{f:'normal'});
const a=B.tsukiK(.42),b=B.tsukiK(.42);add(a,-.6,2.2,1.8);add(b,.6,2.2,1.8);a.set(1);b.set(.14);
await Hi('right',[0,1.9,3.0],'ゆびを みぎへ うごかして、|ときを すすめよう。§指を右へ動かして、|時を進めよう。',v=>{a.set(1-.86*v);b.set(.14+.86*v)},{sfx:'soft',n:5});
await say('tare',"どうか、おきを つけください。§どうか、お気をつけください。",{f:'sad'});
}},
{n:"ききたく ない§聞きたくない",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['tare',1.6,3.0,-.4,0,.76],['gin',-1.5,3.0,.4,0,.8]]);
await say('kuro',"えんぎでも ない！ でて いけ！§縁起でもない！出て行け！",{f:'angry'});
await kieru('tare');sfx('soft');
await say('gin',"まるい つきは さかんな しるし。\nシルラは ちいさいと\nいう いみですよ。§丸い月は盛んなしるし。\nシルラは小さいという意味ですよ。",{f:'happy'});
await say('kuro',"そうじゃろう、そうじゃろう！§そうじゃろう、そうじゃろう！",{f:'happy'});
await Os([0,1.0,3.4],2.0,'ながく おさえて、|おうの こころを のぞこう。§長くおさえて、|王の心をのぞこう。',v=>{c.kuro.face(v<.8?'happy':'sad')});
await say('kuro',"……ほんとうは、すこし\nこわい。§……本当は、少し怖い。",{f:'sad'});
}},
{n:"ケベクの ごせんにん§ケベクの五千人",async f(){
await enter('supl',[['ushi',0,2.7,0,0,.92],['kijishiro',-1.5,3.1,.4,0,.76]]);
await say('ushi',"てきは 5まん。こちらは\n5せん。§敵は5万。こちらは5千。",{f:'normal'});
await say('ushi',"それでも、うしろには\nみんなの いえが ある。§それでも、後ろには\nみんなの家がある。",{f:'normal'});
await Ha('left',4,[0,1.1,3.5],'ゆびを ひだりへ はらって、|おしかえそう！§指を左へ払って、|押し返そう！',async i=>{sfx('clang',i*2);await tween(.3,v=>c.ushi.root.position.x=-.5*S(v*PI));Ba(.9,1,3,14,['#fff','#ffe27a'])});
await read("4かい おしかえし、5かいめに\nちからが つきました。§4回押し返し、5回目に\n力が尽きました。");
await say('ushi',"……みんな、いきて くれ。§……みんな、生きてくれ。",{f:'sad'});
}},
{n:"かわの ほとり§川のほとり",async f(){
await enter('gangy',[['cream',-1.0,2.8,.3,0,.82],['kijishiro',1.0,2.8,-.3,0,.82]]);
await read("660ねん。ペクチェの くには\nおわりました。§660年。ペクチェの国は\n終わりました。");
await say('cream',"まちも、おしろも、もえて\nしまった……。§町も、お城も、燃えてしまった……。",{f:'sad'});
await Te([-1.6,-.8,0,.8,1.6].map((x,i)=>V(x,1.2+.1*(i%2),2.2)),'さわって、かわに|はなを ながそう。（あと {n}）§さわって、川に|花を流そう。（あと{n}）',async p=>{const o=B.hana8(1.7,['#f8b0c8','#fff','#f06a9a'][p.i%3]);o.rotation.x=.35;add(o,-1.6+.8*p.i,1.15+.1*(p.i%2),1.9);sfx('ting',p.i*2);B.fx.push((dt,tt)=>o.position.x+=dt*.05)});
await say('kijishiro',"わたしたちの\nわざは、なくならない。\nうみの むこうへも つたえよう。§わたしたちの技は、なくならない。\n海の向こうへも伝えよう。",{f:'normal'});
await say('cream',"わすれないでね。ここに\nくにが あった ことを。§忘れないでね。ここに\n国があったことを。",{f:'normal'});
}}]});

/* ── 第34章 ── */
NK.SHO({no:34,t:"とんで いった おてら§飛んで行ったお寺",nm:{kinme:"ポドク",kuro:"ポジャンおう§ポジャン王",gin:"だいじん§大臣",kijishiro:"あに§兄",cream:"おとうと§弟",hachi:"テ・ジョヨン",tare:"たびの ひと§旅の人"},kigae:k=>{HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('kuro','jumK',HM.IS.jumK);HM.kigae('gin','ouB',HM.IS.ouB);HM.kigae('kijishiro','shouA',HM.IS.shouA);HM.kigae('cream','shouA',HM.IS.shouA);HM.kigae('hachi','jumK',HM.IS.jumK);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nポドクは おてらを どう した？§第1問。\nポドクはお寺をどうした？",["かぎを かけた§鍵をかけた","みなみへ とばした§南へ飛ばした","うった§売った"],1,"せいかい！\nふしぎな ちからで、\nへやごと とんだんだって。§正解！\n不思議な力で、\n部屋ごと飛んだんだって。"],["だい2もん。\nコグリョは なぜ\nよわく なった？§第2問。\nコグリョはなぜ\n弱くなった？",["なかまどうしの あらそい§仲間同士の争い","ゆきが ふった§雪が降った","ねこが ふえた§猫が増えた"],0,"せいかい！\nつよい くにも、うちがわから\nくずれて しまうんだね。§正解！\n強い国も、内側から\n崩れてしまうんだね。"],["だい3もん。\nコグリョの ひとたちは\nその あと？§第3問。\nコグリョの人たちは\nその後？",["つきへ いった§月へ行った","うみに もぐった§海に潜った","あたらしい くに パルヘを つくった§新しい国パルヘを作った"],2,"せいかい！\n「渤海」と かく くにだよ。\n200ねん いじょう つづいたんだ。§正解！\n「渤海」と書く国だよ。\n200年以上続いたんだ。"]],
R:{d:[['飛','と'],'んで　',['行','い'],'った　お',['寺','てら']],w:SHI,i:"コグリョの おぼうさん ポドクは、ひとつの おしえだけを ひいきする おうに「このままでは くにが あぶない」と なんども いったが、きいて もらえず、おてらごと みなみへ とんで いった。その あと、だいじんの むすこたちが あらそい、コグリョは 668ねんに おわる。のこった ひとびとは、やがて あたらしい くに パルヘを つくった。§コグリョのお坊さんポドクは、一つの教えだけをひいきする王に「このままでは国が危ない」と何度も言ったが、聞いてもらえず、お寺ごと南へ飛んで行った。その後、大臣の息子たちが争い、コグリョは668年に終わる。残った人々は、やがて新しい国パルヘを作った。",k:"なかまわれした いえは、どんなに おおきくても かたむく。§仲間割れした家は、どんなに大きくても傾く。",s:KOTO,L:["おてらが とんだのは 650ねんの ことと かかれて いる。おりた ところは いまの チョンジュの ちかく。§お寺が飛んだのは650年のことと書かれている。下りた所は今のチョンジュの近く。","だいじんの むすこたちの あらそいは『三国史記』に くわしい。§大臣の息子たちの争いは『三国史記』にくわしい。","パルヘ（渤海）は 698ねんごろに できた。『三国遺事』にも パルヘの ことが かかれて いる。§パルヘ（渤海）は698年頃にできた。『三国遺事』にもパルヘのことが書かれている。"]},G:{n:"おてらを とばそう§お寺を飛ばそう"},P:[
{n:"きいて ください§聞いてください",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['kinme',-1.5,2.9,.4,0,.86],['gin',1.5,2.9,-.4,0,.84]]);
await say('gin',"あたらしい おしえだけ あれば\nじゅうぶんです。§新しい教えだけあれば\n十分です。",{f:'normal'});
await say('kinme',"おうさま、かたよっては\nいけません。\nいろいろな こえを きいて ください。§王様、偏ってはいけません。\nいろいろな声を聞いてください。",{f:'sad'});
await Ta([-1.5,1.0,3.4],3,'さわって、|ポドクと いっしょに つたえよう。§さわって、|ポドクと一緒に伝えよう。',async i=>{sfx('gon',i*2);hop('kinme',.12);c.kuro.face(i<2?'flat':'sleep')});
await say('kuro',"……ぐう。",{f:'sleep'});
await say('kinme',"ねて おられる……。§寝ておられる……。",{f:'sad'});
}},
{n:"おてらが とんだ§お寺が飛んだ",async f(){
await enter('jeoly',[['kinme',-1.5,2.9,.4,0,.84]]);
await say('kinme',"しかたが ない。ひっこしです。§仕方がない。引っ越しです。",{f:'normal'});
const o=B.ieK(1.0);add(o,.8,.05,2.2);await Os([.8,1.0,3.2],2.2,'ながく おさえて、|おてらを うかせよう！§長くおさえて、|お寺を浮かせよう！',v=>{o.position.y=.05+.8*Math.min(1,v);o.rotation.z=.05*S(v*20);if(Math.random()<.4)Ba(.8,.3,2.8,3,['#ffe890','#c8b0ff'],1)});
await kieru('kinme');sfx('whoosh');await tween(1.2,v=>{o.position.set(.8+1.6*v*v,.85+1.8*v,2.2-.3*v);o.scale.setScalar(1-.55*v)});
await read("おてらは、みなみの やまへ\nとんで いきました。§お寺は、南の山へ\n飛んで行きました。");
}},
{n:"きょうだいげんか§兄弟げんか",async f(){
await enter('kungy',[['kijishiro',-1.3,2.8,.3,0,.86],['cream',1.3,2.8,-.3,0,.84]]);
await read("だいじんが なくなると、\nむすこたちが\nあらそいはじめました。§大臣が亡くなると、息子たちが\n争い始めました。");
await say('kijishiro',"おやじの あとつぎは おれだ！§親父の跡継ぎは俺だ！",{f:'angry'});
await say('cream',"いいや、ぼくだ！§いいや、ぼくだ！",{f:'angry'});
const r=new T.Group();me(NK.box(.9,.5,.5),'#c8402e',r,0,.27,0);me(NK.box(1.1,.10,.66),'#3a4654',r,0,.57,0);HM.keep(r);add(r,0,.03,3.6);await Ta([0,.6,3.9],3,'さわって、|ひっぱりあいを みて みよう。§さわって、|引っぱり合いを見てみよう。',async i=>{sfx('creak',i*2);await tween(.4,v=>{r.position.x=.25*S(v*PI*2);r.rotation.z=.12*(i+1)*S(v*PI)})});
sfx('gon');await tween(.4,v=>{r.rotation.z=.55*v;r.position.y=.03-.05*v});Ba(0,.5,3.6,30,['#8a6a4a','#c8402e']);
await say('kijishiro',"……いえが、かたむいた。§……家が、傾いた。",{f:'shock'});
}},
{n:"700ねんの おわり§700年の終わり",async f(){
await enter('mauly',[['kuro',0,2.7,0,0,.9],['tare',-1.5,3.0,.4,0,.76]]);
await read("668ねん。チュモンから つづいた\nコグリョが おわりました。§668年。チュモンから続いた\nコグリョが終わりました。");
await say('kuro',"……ポドクの ことばを、\nきいて おけば よかった。§……ポドクの言葉を、\n聞いておけばよかった。",{f:'sad'});
await Te([0,1,2,3,4].map(i=>V(-1.5+.75*i,1.9+.25*S(i*2),2.4)),'さわって、チュモンたちの|ほしを ともそう。（あと {n}）§さわって、チュモンたちの|星をともそう。（あと{n}）',async p=>{const o=B.hoshi9(.17);o.tomosu(1);add(o,-1.5+.75*p.i,1.9+.25*S(p.i*2),2.2);sfx('ting',p.i*2)});
await say('tare',"ほしに なっても、みて\nいて くださいね。§星になっても、見ていてくださいね。",{f:'normal'});
}},
{n:"あたらしい あさ§新しい朝",async f(){
await enter('taeb',[['hachi',0,2.7,0,0,.92],['tare',-1.5,3.0,.4,0,.76]]);
await read("30ねんほど たちました。§30年ほど経ちました。");
await say('hachi',"コグリョの こころを つぐ\nくにを つくろう！§コグリョの心を継ぐ\n国を作ろう！",{f:'happy'});
await Hi('up',[0,1.1,3.5],'ゆびを うえへ うごかして、|はたを あげよう！§指を上へ動かして、|旗を揚げよう！',v=>{if(!B.h34){const g=new T.Group();me(new T.CylinderGeometry(.03,.03,2.0,10),'#8a5a30',g,0,1,0);B.f34=me(NK.box(.8,.5,.03),'#3a7a8a',g,.42,.3,0);HM.keep(g);add(g,1.1,.03,2.6);B.h34=1}B.f34.position.y=.3+1.4*v},{sfx:'sparkle',n:5});
B.h34=0;sfx('chime');Ba(1.5,1.9,2.8,40);
await say('tare',"パルヘ、ばんざい！§パルヘ、ばんざい！",{f:'happy'});
await say('hachi',"こんどは、なかよく やろうな。§今度は、仲良くやろうな。",{f:'normal'});
}}]});

/* ── 第35章 ── */
NK.SHO({no:35,t:"いろの きぬの おてら§色の絹のお寺",nm:{abi:"ムンムおう§ムンム王",kinme:"ミョンナン",kijishiro:"けらい§家来",saba:"とうの ししゃ§唐の使者",cream:"まちの ひと§町の人",sabi:"ウィサン"},kigae:k=>{HM.kigae('abi','ouA',HM.IS.ouA);HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('kijishiro','keraA',HM.IS.keraA);HM.kigae('saba','keraC',HM.IS.keraC);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('sabi','souA',HM.IS.souA);},music:MU,Q:[["だい1もん。\nおてらは なにで つくった？§第1問。\nお寺は何で作った？",["いろの ついた きぬ§色の付いた絹","チョコレート","こおり§氷"],0,"せいかい！\nたてる じかんが\nなかったからなんだ。§正解！\n建てる時間が\nなかったからなんだ。"],["だい2もん。\nいのると うみは どう なった？§第2問。\n祈ると海はどうなった？",["こおった§凍った","かぜと なみが たった§風と波が立った","あかく なった§赤くなった"],1,"せいかい！\nせめて きた ふねが\nすすめなく なったんだ。§正解！\n攻めて来た船が\n進めなくなったんだ。"],["だい3もん。\nしらべに きた ししゃに\nどこを みせた？§第3問。\n調べに来た使者に\nどこを見せた？",["だいどころ§台所","おふろ§お風呂","べつの あたらしい おてら§別の新しいお寺"],2,"せいかい！\n「ちがう おてらだ！」と\nすぐ ばれちゃったんだ。§正解！\n「違うお寺だ！」と\nすぐばれちゃったんだ。"]],
R:{d:[['色','いろ'],'の　',['絹','きぬ'],'の　お',['寺','てら']],w:SHI,i:"ペクチェと コグリョが おわると、みかただった とうが、こんどは シルラを せめようと した。ミョンナンは「てんの かみの おてらを たてましょう」と いう。じかんが ないので、いろの きぬで おてらを つくり、12にんの おぼうさんと いのると、かぜと なみが おきて ふねは しずんだ。のちに「四天王寺」が たつ。§ペクチェとコグリョが終わると、味方だった唐が、今度はシルラを攻めようとした。ミョンナンは「天の神のお寺を建てましょう」と言う。時間がないので、色の絹でお寺を作り、12人のお坊さんと祈ると、風と波が起きて船は沈んだ。のちに「四天王寺」が建つ。",k:"たりない ときは、ちえと ねがいを もちよれば いい。§足りない時は、知恵と願いを持ち寄ればいい。",s:KOTO,L:["シルラと とうの たたかいは 670ねんから 676ねん。これで 三つの くにの あらそいの じだいが おわった。§シルラと唐の戦いは670年から676年。これで三つの国の争いの時代が終わった。","「四天王寺」は 679ねんに できた。ソンドクじょおうの よげん（29しょう）の おてらと おなじ。§「四天王寺」は679年にできた。ソンドク女王の予言（29章）のお寺と同じ。","とうは、むかしの ちゅうごくの くに。この あと、シルラと とうは なかなおりし、ゆききが さかんに なった。§唐は、昔の中国の国。この後、シルラと唐は仲直りし、行き来が盛んになった。"]},G:{n:"ふねを おしかえそう§船を押し返そう"},P:[
{n:"いそぎの しらせ§急ぎの知らせ",async f(){
await enter('kung',[['abi',0,2.6,0,0,.92],['sabi',-1.5,2.9,.4,0,.86]]);
await say('sabi',"たいへんです！\nみかただった とうが、\nこんどは わたしたちを せめます！§大変です！味方だった唐が、\n今度はわたしたちを攻めます！",{f:'shock'});
await say('abi',"いっしょに\nたたかったのに……。§一緒に戦ったのに……。",{f:'wide'});
await Ta([0,1.0,3.4],2,'さわって、|しんこきゅう しよう。§さわって、|深呼吸しよう。',async i=>{sfx('soft',i*2);await tween(.5,v=>c.abi.root.scale.setScalar(.92*(1+.05*S(v*PI))))});
await say('abi',"もう、だれも なかせたく ない。\nなにか みちは ないか。§もう、だれも泣かせたくない。\n何か道はないか。",{f:'normal'});
}},
{n:"きぬで つくろう§絹で作ろう",async f(){
await enter('gang',[['kinme',-1.5,2.9,.4,0,.88],['kijishiro',1.6,2.9,-.4,0,.82]]);
await say('kinme',"てんを まもる 四にんの かみの\nおてらを たてましょう。§天を守る四人の神の\nお寺を建てましょう。",{f:'normal'});
await say('kijishiro',"ふねは もう すぐ そこです！\nまにあいません！§船はもうすぐそこです！\n間に合いません！",{f:'shock'});
await say('kinme',"では、きぬで つくりましょう。§では、絹で作りましょう。",{f:'happy'});
const C6=['#e8505a','#f0c450','#4a9ad0','#6ab04a','#b070d0'],A=C6.map((k,i)=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:k,side:2,roughness:.6});me(new T.PlaneGeometry(.46,1.3,1,1),m,g,0,0,0);HM.keep(g);add(g,-.92+.46*i,3.4,2.2);g.visible=false;return g});
await Ta([0,1.1,3.2],5,'さわって、いろの きぬで|おてらを つくろう！§さわって、色の絹で|お寺を作ろう！',async i=>{A[i].visible=true;sfx('paper');await tween(.35,v=>A[i].position.y=3.4-2.7*v*v);Ba(-.92+.46*i,1.0,2.7,10,[C6[i],'#fff'])});
const y=me(new T.ConeGeometry(1.5,.6,4),'#3a4a6a',new T.Group(),0,0,0).parent;y.rotation.y=PI/4;add(y,0,1.65,2.1);sfx('chime');
await say('kijishiro',"……せんたくものに、みえなくも\nない。§……洗濯物に、見えなくもない。",{f:'flat'});
}},
{n:"かぜよ、なみよ§風よ、波よ",async f(){
await enter('arashiu',[['kinme',0,2.9,0,0,.88]]);
const F=[-1.5,0,1.5].map((x,i)=>{const f=B.nfune(.6,'#6a4430','#e8e0c8');add(f,x,.35,1.6);B.fx.push((dt,tt)=>f.rotation.z=.2*S(tt*2.5+i));return f});
await say('kinme',"おなじ いのりを、こころを\nひとつに。§同じ祈りを、心を一つに。",{f:'normal'});
await Ha('right',4,[0,1.3,3.4],'ゆびを みぎへ はらって、|かぜと なみを おこそう！§指を右へ払って、|風と波を起こそう！',async i=>{sfx('whoosh');splash(-1+.7*i,2.2,.9);F.forEach(f=>tween(.4,v=>f.position.x+=.03));await wait(.3)});
F.forEach((f,i)=>tween(.9,v=>f.position.x+=.06));await wait(.9);sfx('chime');
await read("ふねは すすめなく なり、\nたたかいは とまりました。§船は進めなくなり、\n戦いは止まりました。");
}},
{n:"ばれちゃった？§ばれちゃった？",async f(){
await enter('jeol',[['saba',0,2.8,0,0,.88],['kijishiro',1.5,2.9,-.4,0,.82]]);
await say('saba',"うわさの おてらを\nみせて もらおう。§うわさのお寺を見せてもらおう。",{f:'normal'});
await say('kijishiro',"えっ！ ……こ、こちらです！\n（べつの おてらだけど）§えっ！……こ、こちらです！\n（別のお寺だけど）",{f:'shock'});
await Ta([0,1.0,3.4],3,'さわって、|ししゃの かおを みよう。§さわって、|使者の顔を見よう。',async i=>{sfx('ting',i*2);c.saba.face(['normal','flat','happy'][i])});
await say('saba',"これは ちがう おてらですな。§これは違うお寺ですな。",{f:'flat'});
await say('saba',"……まあ よい。「よい\nところでした」と\nつたえて おきましょう。§……まあよい。「良い所でした」と\n伝えておきましょう。",{f:'happy'});
}},
{n:"ひとつの くに§一つの国",async f(){
await enter('sila',[['abi',0,2.6,0,0,.92],['cream',-1.5,3.0,.4,0,.8],['kijishiro',1.5,3.0,-.4,0,.8]]);
await read("676ねん。ながい あらそいが\nようやく おわりました。§676年。長い争いが\nようやく終わりました。");
await say('cream',"わたしは もとは\nペクチェの ひと。§わたしは元はペクチェの人。",{f:'normal'});
await say('kijishiro',"わたしの おばあちゃんは\nコグリョです。§わたしのおばあちゃんはコグリョです。",{f:'normal'});
await say('abi',"なくした ものは もどらない。だから\nこれからは、だれも\nなかせぬ くにに。§なくした物は戻らない。だから\nこれからは、だれも泣かせぬ国に。",{f:'normal'});
await Os([0,1.0,3.4],2.2,'ながく おさえて、|みんなの てを つなごう。§長くおさえて、|みんなの手をつなごう。',v=>{const u=Math.min(1,v*1.2);c.cream.root.position.x=-1.5+.6*u;c.kijishiro.root.position.x=1.5-.6*u});
sfx('chime');Ba(0,1.4,3.3,60,['#e8505a','#f0c450','#4a9ad0','#fff']);
}}]});

/* ── 第36章 ── */
NK.SHO({no:36,t:"みぶんを かくした たびびと§身分を隠した旅人",nm:{abi:"ムンムおう§ムンム王",kijishiro:"チャドゥクこう§チャドゥク公",tare:"アンギル",cream:"アンギルの かぞく§アンギルの家族",gin:"ものしりの おじいさん§物知りのおじいさん"},kigae:k=>{HM.kigae('abi','ouA',HM.IS.ouA);if([0,4,5].includes(k))HM.kigae('kijishiro','chun',HM.IS.chun);if([1,2,3].includes(k))HM.kigae('kijishiro','hitoD',HM.IS.hitoD);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('gin','hitoB',HM.IS.hitoB);},music:MU,Q:[["だい1もん。\nチャドゥクこうは しごとの まえに\nなにを した？§第1問。\nチャドゥク公は仕事の前に\n何をした？",["くにじゅうを たびした§国中を旅した","おひるね§お昼寝","おしろを たてた§お城を建てた"],0,"せいかい！\nみんなの くらしを\nじぶんの めで みたんだ。§正解！\nみんなの暮らしを\n自分の目で見たんだ。"],["だい2もん。\nアンギルは たびびとを どう した？§第2問。\nアンギルは旅人をどうした？",["おいだした§追い出した","こころを こめて もてなした§心を込めてもてなした","しかった§叱った"],1,"せいかい！\nえらい ひととは\nしらなかったのにね。§正解！\n偉い人とは\n知らなかったのにね。"],["だい3もん。\n「タノ」と いう なまえの いみは？§第3問。\n「タノ」という名前の意味は？",["おだんご","ゆきだるま§雪だるま","くるま§車"],2,"せいかい！\n「タノの ひ」は シルラの ことばで\nくるまと いうんだって。§正解！\n「端午の日」はシルラの言葉で\n車というんだって。"]],
R:{d:[['旅','たび'],['人','びと'],'の　ひみつ'],w:SHI,i:"ムンムおうの おとうと チャドゥクこうは、たいせつな しごとを たのまれると、まず みぶんを かくして たびに でた。いなかの やくにん アンギルは、えらい ひとと しらずに こころを こめて もてなす。わかれぎわ、たびびとは「みやこで タノの いえを たずねて」と いう。アンギルが なぞを といて たずねると、おしろで だいかんげいされた。§ムンム王の弟チャドゥク公は、大切な仕事を頼まれると、まず身分を隠して旅に出た。田舎の役人アンギルは、偉い人と知らずに心を込めてもてなす。別れ際、旅人は「都で端午の家を訪ねて」と言う。アンギルがなぞを解いて訪ねると、お城で大歓迎された。",k:"ひとの うえに たつ ひとは、まず ひとの くらしを みる。§人の上に立つ人は、まず人の暮らしを見る。",s:KOTO,L:["「タノ（端午）」は 5がつ 5にちの おまつり。かんこくでは いまも「スリ」とも よばれ、くるまを あらわす ことばに にて いる。§「端午」は5月5日のお祭り。韓国では今も「スリ」とも呼ばれ、車を表す言葉に似ている。","この ほんには、いなかの やくにんが じゅんばんに みやこで はたらく きまりも かかれて いる。§この本には、田舎の役人が順番に都で働く決まりも書かれている。","もとの はなしの もてなしかたは、いまの かんがえとは ちがう ところが あるので、しょくじと ねどこに した。§元の話のもてなし方は、今の考えとは違う所があるので、食事と寝床にした。"]},G:{n:"たびびとは どこ？§旅人はどこ？"},P:[
{n:"おねがいが あります§お願いがあります",async f(){
await enter('kung',[['abi',0,2.6,0,0,.92],['kijishiro',1.5,2.9,-.4,0,.86]]);
await say('abi',"おとうとよ。くにの しごとを\nまとめて くれないか。§弟よ。国の仕事を\nまとめてくれないか。",{f:'normal'});
await say('kijishiro',"その まえに、こっそり\nたびを させて ください。§その前に、こっそり旅をさせてください。",{f:'normal'});
await say('kijishiro',"みんなが つかれて\nいないか、やくにんが\nいばって いないか、みて きます。§みんなが疲れていないか、役人が\n威張っていないか、見てきます。",{f:'normal'});
await Hi('down',[1.5,1.2,3.4],'ゆびを したへ うごかして、|きがえを てつだおう。§指を下へ動かして、|着替えを手伝おう。',v=>{c.kijishiro.root.rotation.y=-.4+v*PI*4;if(Math.random()<.3)Ba(1.5,1.0,3.2,4,['#c8d8e8','#fff'],1)},{sfx:'paper',n:4});
await say('abi',"おお、どこから みても\nふつうの ひとじゃ。§おお、どこから見ても普通の人じゃ。",{f:'happy'});
}},
{n:"いなかの みちで§田舎の道で",async f(){
await enter('maul',[['kijishiro',-1.2,2.8,.3,0,.86],['cream',1.5,3.0,-.4,0,.78]]);
await say('cream',"ぜいきんが おもくて、\nおこめが のこらないの。§税金が重くて、\nお米が残らないの。",{f:'sad'});
await say('kijishiro',"そうですか……。（ちゃんと\nかいて おこう）§そうですか……。（ちゃんと書いておこう）",{f:'normal'});
const h=B.hon9(.8);add(h,-.4,.03,3.9);await Ta([-.4,.5,4.0],3,'さわって、|みんなの こえを かきとめよう。§さわって、|みんなの声を書き留めよう。',async i=>{sfx('paper');Ba(-.4,.4,3.9,10);await read(br(['「はしが こわれて います」§「橋が壊れています」','「いどの みずが たりません」§「井戸の水が足りません」','「やくにんさんの はなしが ながい」§「役人さんの話が長い」'][i]))});
}},
{n:"アンギルの ばんごはん§アンギルの晩ごはん",async f(){
await enter('mauly',[['kijishiro',-1.1,2.8,.3,0,.86],['tare',1.1,2.8,-.3,0,.82]]);
await say('tare',"おつかれでしょう。うちで\nごはんを たべて\nいって ください。§お疲れでしょう。うちで\nご飯を食べていってください。",{f:'happy'});
await say('kijishiro',"しらない わたしに、ですか？§知らないわたしに、ですか？",{f:'wide'});
await Ta([0,.5,3.8],3,'さわって、|ごちそうを だそう。§さわって、|ごちそうを出そう。',async i=>{const o=[()=>B.maru(['#f8c8a0','#c8e0a8','#a8d0f0'],.8),()=>B.sakana('gin',.7),()=>B.imo9(.9,2)][i]();add(o,-.7+.7*i,.10,3.8);sfx('pop',i*3);Ba(-.7+.7*i,.4,3.8,8)});
await say('tare',"こまった\nときは、おたがいさまです。§困った時は、お互い様です。",{f:'happy'});
await say('kijishiro',"みやこへ きたら「タノ」と\nいう いえを\nたずねて ください。§都へ来たら「端午」という家を\n訪ねてください。",{f:'happy'});
}},
{n:"「タノ」は どこ？§「端午」はどこ？",async f(){
await enter('sila',[['tare',-1.0,2.8,.3,0,.82],['gin',1.2,2.8,-.3,0,.86]]);
await say('tare',"「タノ」なんて いえ、\nだれも しらないって……。§「端午」なんて家、\nだれも知らないって……。",{f:'sad'});
await say('gin',"ほほう。「タノ」とは、くるまの\nことじゃ。\nくるまは「チャ」と よむ……。§ほほう。「端午」とは、車のことじゃ。\n車は「チャ」と読む……。",{f:'normal'});
await Ka(['端午','車','チャ'],'さわって、|なぞを とこう。§さわって、|なぞを解こう。',['タノ。5がつ 5にち。§端午。5月5日。','くるま。タノの べつの なまえ。§車。端午の別の名前。','チャ。くるまの よみかた。§チャ。車の読み方。']);
await say('gin',"その ひとは、おうの おとうと\nチャドゥクこうじゃ！§その人は、王の弟\nチャドゥク公じゃ！",{f:'wide'});
await say('tare',"ええーーっ！？",{f:'shock'});
}},
{n:"ようこそ、アンギル§ようこそ、アンギル",async f(){
await enter('kung',[['kijishiro',-1.0,2.7,.3,0,.88],['tare',1.1,2.9,-.3,0,.8],['abi',2.2,3.2,-.4,0,.76]]);
await say('kijishiro',"まって いました！ こんどは\nわたしが ごちそう します！§待っていました！今度は\nわたしがごちそうします！",{f:'happy'});
await Te([0,1,2,3,4,5].map(i=>V(-1.6+.64*i,.4,3.9)),'さわって、ごちそうを|ならべよう！（あと {n}）§さわって、ごちそうを|並べよう！（あと{n}）',async p=>{const o=p.i%2?B.maru(['#f8c8a0','#c8e0a8','#a8d0f0'],.6):B.ringo(.7);add(o,-1.6+.64*p.i,.05,3.9);sfx('pop',p.i*2);Ba(-1.6+.64*p.i,.4,3.9,8)});
await say('tare',"ご、50しなも……！§ご、50品も……！",{f:'wide'});
await say('kijishiro',"あなたの やさしさで、この くには\nだいじょうぶだと\nわかったんです。§あなたの優しさで、この国は\n大丈夫だと分かったんです。",{f:'normal'});
await say('tare',"……うちの ごはん、3しなで\nすみません。§……うちのご飯、3品ですみません。",{f:'flat'});
}}]});

/* ── 第37章 ── */
NK.SHO({no:37,t:"なみを しずめる ふえ§波を静める笛",nm:{abi:"シンムンおう§シンムン王",tare:"てんもんがかり§天文係",gin:"りゅう§竜",kinme:"ムンムおう§ムンム王",ushi:"キム・ユシン",cream:"むらびと§村人"},kigae:k=>{HM.kigae('abi','ouG',HM.IS.ouG);HM.kigae('tare','hitoB',HM.IS.hitoB);HM.kigae('gin','ryuO',HM.IS.ryuO);HM.kigae('kinme','hwanC',HM.IS.hwanC);HM.kigae('ushi','yusi',HM.IS.yusi);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nうみに うかんで きたのは？§第1問。\n海に浮かんできたのは？",["ちいさな やま§小さな山","おおきな クジラ§大きなクジラ","まるた§丸太"],0,"せいかい！\nカメの あたまに\nにて いたんだって。§正解！\nカメの頭に\n似ていたんだって。"],["だい2もん。\nしまの たけは よるに なると\nどう なった？§第2問。\n島の竹は夜になると\nどうなった？",["はなが さいた§花が咲いた","2ほんが 1ぽんに なった§2本が1本になった","うたった§歌った"],1,"せいかい！\nひるは 2ほん、よるは\n1ぽんに なるんだ。§正解！\n昼は2本、夜は\n1本になるんだ。"],["だい3もん。\nふえを ふくと どう なった？§第3問。\n笛を吹くとどうなった？",["なみが しずまった§波が静まった","ゆきが ふった§雪が降った","ねむく なった§眠くなった"],0,"せいかい！\nだから「万の なみを しずめる ふえ」\nと いうんだよ。§正解！\nだから「万の波を静める笛」\nというんだよ。"]],
R:{d:[['波','なみ'],'を　',['静','しず'],'める　',['笛','ふえ']],w:SHI,i:"シンムンおうの とき、うみに ちいさな やまが うかぶ。その たけは ひるは 2ほん、よるは 1ぽん。りゅうが いう。「うみの りゅうに なった おとうさまと、てんの かみに なった ユシンからの おくりものです」。たけで つくった ふえを ふくと、てきは さり、びょうきは なおり、なみは しずまった。§シンムン王の時、海に小さな山が浮かぶ。その竹は昼は2本、夜は1本。竜が言う。「海の竜になったお父様と、天の神になったユシンからの贈り物です」。竹で作った笛を吹くと、敵は去り、病気は治り、波は静まった。",k:"ふたつが こころを あわせて、はじめて へいわの おとが でる。§二つが心を合わせて、初めて平和の音が出る。",s:KOTO,L:["この ふえを「マンパシクチョク（万波息笛）」と いう。くにの たからに された。§この笛を「マンパシクチョク（万波息笛）」という。国の宝にされた。","ちちの ムンムおうは「しんだら りゅうに なって くにを まもる」と いい、うみの いわに ほうむられたと いう。その いわは「大王岩」と よばれる。§父のムンム王は「死んだら竜になって国を守る」と言い、海の岩に葬られたという。その岩は「大王岩」と呼ばれる。","ちかくの カムンサ（感恩寺）の あとには、いまも ふたつの いしの とうが たつ。§近くのカムンサ（感恩寺）の跡には、今も二つの石の塔が立つ。"]},G:{n:"ふえを ふこう§笛を吹こう"},P:[
{n:"うかぶ しま§浮かぶ島",async f(){
await enter('bada',[['abi',-1.2,2.8,.3,0,.88],['tare',1.5,3.0,-.4,0,.74]]);
const s=new T.Group();me(new T.SphereGeometry(.9,26,14,0,PI*2,0,PI*.5),'#7ab462',s,0,0,0).scale.y=.7;me(new T.SphereGeometry(.28,18,12),'#8ac070',s,-.95,.22,0);const t2=B.takeB(.55,2);t2.position.set(.05,.55,0);s.add(t2);HM.keep(s);add(s,3.3,-.05,2.2);Yu(s,-.05,.05,1.4);
await say('tare',"おうさま！ やまが\nおよいで います！§王様！山が\n泳いでいます！",{f:'wide'});
await Hi('left',[1.3,1.0,3.1],'ゆびを ひだりへ うごかして、|しまを よく みよう。§指を左へ動かして、|島をよく見よう。',v=>{s.position.x=3.3-2.9*v},{sfx:'splash',n:5});
await say('abi',"カメの あたま\nみたいな しまだ。\nたけが 2ほん はえているぞ。§カメの頭みたいな島だ。\n竹が2本生えているぞ。",{f:'wide'});
await say('tare',"うらないに よると、\nすごい おくりものです！§占いによると、\nすごい贈り物です！",{f:'happy'});
}},
{n:"ひるは 2ほん、よるは 1ぽん§昼は2本、夜は1本",async f(){
await enter('baday',[['abi',-1.5,2.9,.4,0,.86]]);
const A=[-1,1].map(e=>{const o=B.takeB(.95,1,e>0?'#6ab04a':'#7ac058');add(o,.7+e*.55,.03,2.5);return o});
await read("よるに なると……。§夜になると……。");
await Os([.7,1.1,3.2],2.0,'ながく おさえて、|たけを みまもろう。§長くおさえて、|竹を見守ろう。',v=>{A[0].position.x=.7-.55*(1-Math.min(1,v));A[1].position.x=.7+.55*(1-Math.min(1,v))});
A[1].visible=false;sfx('chime');Ba(.7,1.3,2.8,40,['#c8f0a8','#fff']);
await say('abi',"1ぽんに なった！§1本になった！",{f:'wide'});
await read("かぜが 7にちかん ふき、\nせかいは まっくらに なりました。§風が7日間吹き、\n世界は真っ暗になりました。");
}},
{n:"りゅうの はなし§竜の話",async f(){
await enter('bada',[['abi',-1.4,2.8,.4,0,.88],['gin',1.2,2.7,-.3,0,.92]]);
await say('gin',"おうさま、かたてを\nうって みなされ。§王様、片手を\n打ってみなされ。",{f:'happy'});
await Ta([-.1,1.0,3.5],2,'さわって、|てを うって みよう。§さわって、|手を打ってみよう。',async i=>{sfx(i?'clang':'soft');Ba(-.1,1.1,3.4,i?30:3);await read(br(i?'りょうてなら、パン！§両手なら、パン！':'かたては……しーん。§片手は……しーん。'))});
await say('gin',"そう。ふたつが あわさって、\nはじめて おとが でるのです。§そう。二つが合わさって、\n初めて音が出るのです。",{f:'normal'});
await say('gin',"あらそって いた ひとたちも おなじ。\nこころを あわせれば、くには\nしずまる。§争っていた人たちも同じ。\n心を合わせれば、国は静まる。",{f:'normal'});
put('kinme',-.3,2.0,0,0,.62);put('ushi',.5,2.0,0,0,.62);c.kinme.blob.visible=c.ushi.blob.visible=false;await H.stand(['kinme','ushi']);Uk('kinme',1.3);Uk('ushi',1.3);sfx('sparkle');Ba(.1,2.0,2.4,40);
await say('kinme',"うみの りゅうに\nなった ちちだよ。§海の竜になった父だよ。",{f:'happy'});
await say('ushi',"てんから わたしも。\nたけで ふえを つくりなさい。§天からわたしも。\n竹で笛を作りなさい。",{f:'happy'});
await say('abi',"おとうさま……！§お父様……！",{f:'sad'});
}},
{n:"ふえを つくろう§笛を作ろう",async f(){
await enter('gang',[['abi',0,2.7,0,0,.9],['cream',1.6,3.0,-.4,0,.76]]);
const f=B.fue8(1.3);add(f,0,.5,3.8);f.scale.setScalar(.01);await Ta([0,.7,3.9],4,'さわって、|あなを あけよう。§さわって、|穴を開けよう。',async i=>{sfx('ting',i*3);f.scale.setScalar(.35*(i+1));Ba(-.3+.2*i,.7,3.9,8,['#c8e0a0'],.7)});
await say('abi',"できた！ ふいて みよう。§できた！吹いてみよう。",{f:'happy'});
await Os([0,1.0,3.5],2.2,'ながく おさえて、|ふえを ふこう。§長くおさえて、|笛を吹こう。',v=>{if(Math.random()<.35)Ba(rnd(-1.5,1.5),1.3+rnd(.8),3,4,['#a8e0ff','#fff','#c8f0a8'],1)});
sfx('chime');
await say('cream',"まあ、あたまの\nいたいのが なおった！§まあ、頭の痛いのが治った！",{f:'happy'});
await say('cream',"ひでりには あめ、あめの\nひには はれ！§日照りには雨、雨の日には晴れ！",{f:'happy'});
}},
{n:"万の なみを しずめて§万の波を静めて",async f(){
await enter('arashiu',[['abi',0,2.7,0,0,.9]]);
await read("あらしの ひも、てきが くる ひも、\nおうは ふえを ふきました。§嵐の日も、敵が来る日も、\n王は笛を吹きました。");
await Ha('right',3,[0,1.1,3.5],'ゆびを みぎへ はらって、|ねいろを ひろげよう！§指を右へ払って、|音色を広げよう！',async i=>{sfx('koto',i*4);for(let k=0;k<5;k++)Ba(-1.6+.8*k,1.0+.3*i,2.8,7,['#a8e0ff','#fff','#ffe890'],1.2);L9(i===2?'umis':'yorK',['#14284a','#1a4060','#0e3048'][i],.6);await wait(.35)});
sfx('chime');Ba(0,1.5,3,60);
await read("なみは、しずかに なりました。§波は、静かになりました。");
await say('abi',"へいわの ふえ。\nたからばこに しまって おこう。§平和の笛。\n宝箱にしまっておこう。",{f:'happy'});
await say('abi',"……かぎは、どこだっけ。§……鍵は、どこだっけ。",{f:'flat'});
}}]});
}
