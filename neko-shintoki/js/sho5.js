/* 神統記 第5幕 */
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
/* ── 第25章 ── */
NK.SHO({no:25,t:"メコネの ちえくらべ§メコネの知恵比べ",nm:{tare:"にんげん§人間",chashiro:"にんげん§人間",lilac:"にんげん§人間",cream:"にんげん§人間"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('tare','hita',HM.IS.hita);HM.kigae('chashiro','hita',HM.IS.hita);HM.kigae('lilac','hita',HM.IS.hita);HM.kigae('cream','hita',HM.IS.hita);},music:MU,Q:[["だい1もん。\nプロメテウスは、だれの\nみかたを した？§第1問。\nプロメテウスは、だれの\n味方をした？",["ティタン","かいぶつ§怪物","にんげん§人間"],2,"せいかい！ にんげんが おにくを たべられる\nように したんだ。§正解！人間がお肉を食べられる\nようにしたんだ。"],["だい2もん。\nゼウスが えらんだ つつみの\nなかみは？§第2問。\nゼウスが選んだ包みの\n中身は？",["ほね§骨","おにく§お肉","さかな§魚"],0,"せいかい！ しろい あぶらで、おいしそうに\nみせて あったんだ。§正解！白い脂で、おいしそうに\n見せてあったんだ。"],["だい3もん。\nゼウスは おこって、\nなにを とりあげた？§第3問。\nゼウスは怒って、\n何を取り上げた？",["みず§水","ひ§火","ねむり§眠り"],1,"せいかい！ よるも さむくて、\nごはんも なまのまま……。§正解！夜も寒くて、\nごはんも生のまま……。"]],
R:{d:[['知恵比','ちえくら'],'べ'],w:SHI,i:"メコネで、かみと にんげんが ウシの にくを わける ことに なった。プロメテウスは ちえを つかい、ゼウスに ほねの つつみを えらばせた。おこった ゼウスは、にんげんから ひを とりあげた。§メコネで、神と人間が牛の肉を分けることになった。プロメテウスは知恵を使い、ゼウスに骨の包みを選ばせた。怒ったゼウスは、人間から火を取り上げた。",s:KOTO,L:["むかしの ギリシャの ひとは、まつりで ほねと あぶらを もやして かみに ささげ、にくは じぶんたちで たべた。この はなしは その わけを つたえる。§昔のギリシャの人は、祭で骨と脂を燃やして神に捧げ、肉は自分たちで食べた。この話はその訳を伝える。","しでは、ゼウスは わざと だまされたと いう。「しって いたが えらんだ」と。§詩では、ゼウスはわざとだまされたという。「知っていたが選んだ」と。","にんげんを つちから つくったのが プロメテウスだと いう はなしは、あとの じだいの ほんに ある。§人間を土から作ったのがプロメテウスだという話は、後の時代の本にある。"]},G:{n:"おにくの つつみは どれ？§お肉の包みはどれ？"},P:[
{n:"ちいさな にんげん§小さな人間",async f(){
await enter('murag',[['chashiro',-1.5,2.9,.3,0,.74],['lilac',-.5,3.2,.1,0,.72],['tare',.5,3.5,0,0,.52],['hachi',1.7,2.9,-.3,0,.84]]);
await read("だいちには、ちいさな\nにんげんたちが\nくらして いました。§大地には、小さな\n人間たちが\n暮らしていました。");
await say('tare',"プロメテウスさま、\nあそぼ！§プロメテウスさま、\n遊ぼ！",{f:'happy'});
await Mo([B.mugi9(1.2),B.hitsuji9(.9),B.tsubo(.8)],'にんげんの くらしを みよう。§人間の暮らしを見よう。',['はたけを たがやし……。§畑を耕し……。','ひつじを かい……。§羊を飼い……。','つぼを つくります。|まいにち、いっしょうけんめい。§つぼを作ります。|毎日、一生懸命。']);
await say('hachi',"（よわくて、ちいさくて、\nでも まいにち わらって いる。\nわたしは このこたちが すきだ）§（弱くて、小さくて、\nでも毎日笑っている。\nわたしはこの子たちが好きだ）",{f:'happy',k:'omou'});
}},
{n:"ウシを わける ひ§牛を分ける日",async f(){
await enter('herikon',[['boss',1.3,2.8,-.3,0,.86],['hachi',-1.3,2.8,.3,0,.84]]);
await say('boss',"きょうは、かみと にんげんで\nおにくを わける ひや。\nわけかたは プロメテウスに まかす。§今日は、神と人間で\nお肉を分ける日や。\n分け方はプロメテウスに任す。",{f:'normal'});
await say('hachi',"おまかせください。\nこうへいに、ね。§お任せください。\n公平に、ね。",{f:'happy'});
await say('hachi',"（このままでは、いい ところは\nぜんぶ かみがみの ものに\nなって しまう）§（このままでは、いい所は\n全部神々のものに\nなってしまう）",{f:'hunt',k:'omou'});
const u=await De(B.ushi8(1.0),0,.03,4.0,1);await Ta([0,.6,4.1],1,'ウシを さわって、|おにくに しよう。§牛をさわって、|お肉にしよう。',async()=>{sfx('sparkle');await kesu(u);const a=B.niku(1.2,0);Pu(a,0,.03,4.1,1.2);Ba(0,.5,4.2,20)});
}},
{n:"ふたつの つつみ§二つの包み",async f(){
await enter('herikon',[['hachi',0,2.7,0,0,.88]]);
await say('hachi',"こちらには、おいしい おにくを\nいぶくろで つつみましょう。§こちらには、おいしいお肉を\n胃袋で包みましょう。",{f:'normal'});
const a=B.niku(1.35,0);Pu(a,-1.0,.03,4.1,1.35);await wait(.4);
await say('hachi',"こちらには、ほねを……\nつやつやの あぶらで\nつつみましょう。§こちらには、骨を……\nつやつやの脂で\n包みましょう。",{f:'normal'});
const b=B.niku(1.35,1);Pu(b,1.0,.03,4.1,1.35);await wait(.4);
await ten8([a,b],ato('つつみの なかみを のぞこう。§包みの中身をのぞこう。','つ','つ'),async(p,i)=>{sfx('sniff');Ba(p.p.position.x,.6,4.2,10);await read(br(p.i?'みためは さいこう！|でも なかは……ほね だけ。§見た目は最高！|でも中は……骨だけ。':'みためは まずそう。|でも なかは……ごちそう！§見た目はまずそう。|でも中は……ごちそう！'))});
}},
{n:"ゼウスが えらぶ§ゼウスが選ぶ",async f(){
await enter('herikon',[['boss',0,2.7,0,0,.90],['hachi',-1.8,3.0,.5,0,.72]]);
await say('hachi',"さあ ゼウスさま。\nおすきな ほうを どうぞ。§さあゼウスさま。\nお好きな方をどうぞ。",{f:'happy'});
const a=B.niku(1.35,0),b=B.niku(1.35,1);Pu(a,-1.0,.03,4.1,1.35);Pu(b,1.0,.03,4.1,1.35);await wait(.4);
await Ta([1.0,.35,4.1],1,'ゼウスは どっちを えらぶ？§ゼウスはどっちを選ぶ？',async()=>{sfx('pop');await tween(.5,v=>{b.position.set(1.0-.9*v,.03+.5*S(v*PI),4.1);b.scale.setScalar(1.35+.2*v)});Ba(.1,.6,4.2,20)});
await say('boss',"ぴかぴかの ほうに きまっとる！\nいただきまーす！§ぴかぴかの方に決まっとる！\nいただきまーす！",{f:'happy'});
sfx('gon');await wait(.3);
await say('boss',"ガリッ！ ほね やんか！！§ガリッ！骨やんか！！",{f:'shock',k:'big'});
await say('hachi',"（……よし）§（……よし）",{f:'happy',k:'omou'});
}},
{n:"きえた ひ§消えた火",async f(){
await enter('murag',[['boss',0,2.5,0,0,.88],['chashiro',-1.6,3.0,.4,0,.72],['lilac',1.6,3.0,-.4,0,.72],['tare',.7,3.5,-.1,0,.52]]);
await say('boss',"よくも だましたな！\nにんげんには もう、\nひを つかわせへん！§よくもだましたな！\n人間にはもう、\n火を使わせへん！",{f:'angry',k:'big'});
const H=[-1.5,0,1.5].map((x,i)=>Pu(B.hi9(.9),x,.03,4.2,.9,i*.1));await wait(.5);
await Ha('left',3,[0,.6,4.3],'ゆびを ひだりへ はらうと……。§指を左へ払うと……。',async i=>{sfx('whoosh');const o=H[2-i];await tween(.5,v=>o.scale.setScalar(.9*(1-v)+.01));o.visible=false});
L9('yoi9','#141830',1.2);await wait(1.0);face('sad','chashiro','lilac','tare');
await read("くにじゅうの ひが きえました。\nよるは さむく、くらく、\nごはんは なまの ままです。§国中の火が消えました。\n夜は寒く、暗く、\nごはんは生のままです。");
await say('tare',"さむいよう……。§寒いよう……。",{f:'sad'});
}}]});

/* ── 第26章 ── */
NK.SHO({no:26,t:"ぬすまれた ひ§盗まれた火",nm:{tare:"にんげん§人間",chashiro:"にんげん§人間",lilac:"にんげん§人間"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('tare','hita',HM.IS.hita);HM.kigae('chashiro','hita',HM.IS.hita);HM.kigae('lilac','hita',HM.IS.hita);},music:MU,Q:[["だい1もん。\nひを かくしたのは、\nなんの くき？§第1問。\n火を隠したのは、\n何の茎？",["ウイキョウ","バラ","タケ"],0,"せいかい！ なかの ワタが、ひを\nもやしたまま はこべるんだ。§正解！中の綿が、火を\n燃やしたまま運べるんだ。"],["だい2もん。\nひを あげたのは だれ？§第2問。\n火をあげたのはだれ？",["ゼウス","プロメテウス","エピメテウス"],1,"せいかい！ にんげんが さむがって\nいたからね。§正解！人間が寒がって\nいたからね。"],["だい3もん。\nひで、にんげんは なにが\nできるように なった？§第3問。\n火で、人間は何が\nできるようになった？",["そらを とぶ§空を飛ぶ","みえなく なる§見えなくなる","りょうりや どうぐづくり§料理や道具作り"],2,"せいかい！ ひは、くらしを\nかえたんだね。§正解！火は、暮らしを\n変えたんだね。"]],
R:{d:[['盗','ぬす'],'まれた ',['火','ひ']],w:SHI,i:"プロメテウスは さむがる にんげんの ために、かみがみの ひを ウイキョウの くきに かくして ぬすみだし、だいちへ とどけた。とおくに ひの あかりを みた ゼウスは、ひどく おこった。§プロメテウスは寒がる人間のために、神々の火をウイキョウの茎に隠して盗み出し、大地へ届けた。遠くに火の明かりを見たゼウスは、ひどく怒った。",s:KOTO,L:["オオウイキョウの くきは、なかの ワタが ゆっくり もえる。ギリシャでは ほんとうに ひを はこぶのに つかわれた。§オオウイキョウの茎は、中の綿がゆっくり燃える。ギリシャでは本当に火を運ぶのに使われた。","オリンピックの せいかリレーは、プロメテウスの ひを おもいおこさせる ぎょうじ。§オリンピックの聖火リレーは、プロメテウスの火を思い起こさせる行事。","アテナイでは、プロメテウスの ために たいまつを もって はしる まつりが あった。§アテナイでは、プロメテウスのためにたいまつを持って走る祭があった。"]},G:{n:"ひを はこべ§火を運べ"},P:[
{n:"ひの ない よる§火のない夜",async f(){
await enter('kareno',[['tare',0,3.4,0,0,.52],['lilac',-.9,3.0,.3,0,.72],['hachi',1.5,2.8,-.4,0,.86]]);
await say('tare',"ぶるぶる……。\nて、つめたい。§ぶるぶる……。\n手、冷たい。",{f:'sad'});
await say('hachi',"わたしの せいで、\nさむい おもいを させて しまった。§わたしのせいで、\n寒い思いをさせてしまった。",{f:'sad'});
await Os([0,.6,3.7],1.6,'ながく おさえて、|あたためて あげよう。§長くおさえて、|温めてあげよう。',v=>{c.hachi.root.position.x=1.5-.6*v});
await say('hachi',"まっていて。\nかならず、ひを\nもって きます。§待っていて。\n必ず、火を\n持ってきます。",{f:'normal'});
}},
{n:"しのびこむ よる§忍びこむ夜",async f(){
await enter('orympo',[['boss',1.7,2.6,-.3,0,.76],['hachi',-1.9,3.1,.4,0,.78]]);
L9('yoi9','#141830',0);c.boss.face('sleep');sfx('snore');
await read("まよなかの オリュンポス。\nゼウスは ぐっすり\nねむって います。§真夜中のオリュンポス。\nゼウスはぐっすり\n眠っています。");
await say('boss',"むにゃ……。ほね……。\nまた ほねや……。§むにゃ……。骨……。\nまた骨や……。",{f:'sleep'});
const f=Pu(B.hi9(1.0),.3,.03,2.3,1);await wait(.4);
await Ha('right',3,[-.5,.8,3.9],'ゆびを みぎへ はらって、|そーっと ちかづこう。§指を右へ払って、|そーっと近づこう。',async i=>{sfx('soft');await c.hachi.go(-1.9+.55*(i+1),2.95,1.4,.3);if(i===1){c.boss.face('flat');sfx('boing');await wait(.6);c.boss.face('sleep')}});
await say('hachi',"（……おきたかと おもった）§（……起きたかと思った）",{f:'shock',k:'omou'});
}},
{n:"ウイキョウの くき§ウイキョウの茎",async f(){
await enter('orympo',[['hachi',-1.0,2.9,.3,0,.86]]);
L9('yoi9','#141830',0);const f=Pu(B.hi9(1.1),.9,.03,3.4,1.1);const k=await De(P8([me(new T.CylinderGeometry(.045,.03,.75,12),'#8aa84a',new T.Group(),0,.38,0).parent,0,0]),-.3,.03,4.1,1.2);
await say('hachi',"この くきの なかは、\nふわふわの ワタ。\nひだねを かくせます。§この茎の中は、\nふわふわの綿。\n火種を隠せます。",{f:'normal'});
await Ta([.9,.5,3.6],1,'ひを さわって、|くきに うつそう！§火をさわって、|茎に移そう！',async()=>{const o=B.hono7(.5);add(o,.9,.4,3.6);sfx('sparkle');await fly(o,-.3,.90,4.1,.5,.8);Ba(-.3,1.1,4.2,30,['#ffb040','#fff','#ffe27a'])});
await say('hachi',"よし、もどろう！§よし、戻ろう！",{f:'hunt',k:'big'});
}},
{n:"はしれ プロメテウス§走れプロメテウス",async f(){
await enter('akebono',[['hachi',-1.7,3,.6,0,.74]]);
const t=B.taimatsu(1.1);add(t,-1.3,.5,3.2);const w=B.kumo9(2.4,'#d8e4f8');add(w,0,-.05,2.9);w.scale.set(5,1.1,1.6);No(t,[['hachi',-.42,-.15,-.1]]);
await Hi('right',[0,1.0,3.6],'ゆびを みぎへ うごかして、|ひを けさずに はこぼう！§指を右へ動かして、|火を消さずに運ぼう！',v=>{t.position.set(mix(-1.3,1.9,v),.5+.20*Math.abs(S(v*PI*5)),3.2)},{len:.6,sp:.24,sfx:'soft',n:9});
await read("くもを こえ、やまを こえ、\nほしの きえる まえに\nだいちへ！§雲を越え、山を越え、\n星の消える前に\n大地へ！");
}},
{n:"ひとつめの あかり§一つ目の明かり",async f(){
await enter('murag',[['hachi',-1.7,2.9,.4,0,.84],['chashiro',1.6,2.9,-.4,0,.72],['lilac',.7,3.2,-.2,0,.72],['tare',-.3,3.5,0,0,.52]]);
L9('yoi9','#141830',0);const t=await De(B.taimatsu(1.05),-1.0,.03,4.0,1.05);
await say('hachi',"さあ、うけとりなさい。§さあ、受け取りなさい。",{f:'happy'});
const H=[-.1,.9,1.9].map((x,i)=>{const o=B.hi9(.85);add(o,x,.03,4.25);o.scale.setScalar(.01);return o});
await ten8(H.map(o=>()=>o.position.clone().add(V(0,.3,0))),ato('たきぎを さわって、|ひを ともそう！§薪をさわって、|火をともそう！','つ','つ'),async(p,i)=>{sfx('lamp',i*2);const o=H[p.i];tween(.5,v=>o.scale.setScalar(.85*v+.01),'back');Ba(o.position.x,.6,4.3,20,['#ffb040','#fff']);B.light({...B.LT.yoi9,hi:.60+.12*i,k:'#ffc890',ki:.7+.3*i,bg:'#2a1c28'},.8)});
await say('tare',"わああ！\nあったかーい！§わああ！\nあったかーい！",{f:'happy',k:'big'});
await say('chashiro',"やいた おにく、\nうまっ！！§焼いたお肉、\nうまっ！！",{f:'happy'});
}},
{n:"みつかった！§見つかった！",async f(){
await enter('orympo',[['boss',0,2.7,0,0,.90]]);
await say('boss',"……ん？ したのほうで、\nなんか ちらちら\nひかっとる。§……ん？下の方で、\n何かちらちら\n光っとる。",{f:'wide'});
await Ta([0,.4,4.2],3,'ひかりを さわって、たしかめよう。§光をさわって、確かめよう。',async i=>{const o=Pu(B.hi9(.35),(i-1)*.9,.03,4.3,.35);sfx('lamp',i);await wait(.3)});
await say('boss',"ひぃ やないか！！\nプロメテウスーーっ！！§火ぃやないか！！\nプロメテウスーーっ！！",{f:'angry',k:'big'});
await say('boss',"ひの かわりに、\nにんげんには「わざわい」を\nおくったる……。§火の代わりに、\n人間には「災い」を\n贈ったる……。",{f:'angry'});
await read("ゼウスは かみがみを あつめ、\nふしぎな めいれいを\nだしました。§ゼウスは神々を集め、\n不思議な命令を\n出しました。");
}}]});

/* ── 第27章 ── */
NK.SHO({no:27,t:"パンドラの つぼ§パンドラのつぼ",nm:{cream:"パンドラ",kijishiro:"エピメテウス",ushi:"ヘパイストス",siam:"アテナ",lilac:"アプロディテ",tare:"ヘルメス"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('cream','pan',HM.IS.pan);HM.kigae('kijishiro','epi',HM.IS.epi);HM.kigae('ushi','hepa',HM.IS.hepa);HM.kigae('siam','athe',HM.IS.athe);HM.kigae('lilac','aphro',HM.IS.aphro);HM.kigae('tare','herm',HM.IS.herm);},music:MU,Q:[["だい1もん。\n「パンドラ」の なまえの いみは？§第1問。\n「パンドラ」の名前の意味は？",["おおきな つぼ§大きなつぼ","すべての おくりもの§全ての贈り物","わるい こ§悪い子"],1,"せいかい！ かみがみ みんなが\nおくりものを したからだよ。§正解！神々みんなが\n贈り物をしたからだよ。"],["だい2もん。\nつぼに のこったのは なに？§第2問。\nつぼに残ったのは何？",["おかね§お金","びょうき§病気","きぼう§希望"],2,"せいかい！ ふちの したに、ひとつだけ\nのこったんだ。§正解！ふちの下に、一つだけ\n残ったんだ。"],["だい3もん。\nエピメテウスが きいて いた\nちゅういは？§第3問。\nエピメテウスが聞いていた\n注意は？",["ゼウスの おくりものを\nうけとるな§ゼウスの贈り物を\n受け取るな","はやく ねろ§早く寝ろ","つぼを あらえ§つぼを洗え"],0,"せいかい！ おにいさんの ちゅういを、\nわすれちゃったんだね。§正解！お兄さんの注意を、\n忘れちゃったんだね。"]],
R:{d:['パンドラの つぼ'],w:SHI2,i:"ゼウスの めいれいで、かみがみは つちから はじめての おんなの ひと パンドラを つくった。かのじょが つぼの ふたを あけると、びょうきや くろうが せかいに とびだし、きぼうだけが のこった。§ゼウスの命令で、神々は土から初めての女の人パンドラを作った。彼女がつぼのふたを開けると、病気や苦労が世界に飛び出し、希望だけが残った。",s:KOTO,L:["「パンドラの はこ」と いわれるが、もとの しでは おおきな「つぼ（ピトス）」。500ねんほど まえの ほんやくで「はこ」に かわった。§「パンドラの箱」といわれるが、元の詩では大きな「つぼ（ピトス）」。500年ほど前の翻訳で「箱」に変わった。","つぼの はなしは、おなじ ヘシオドスの「しごとと ひ」に ある。§つぼの話は、同じヘシオドスの『仕事と日』にある。","この しでは おんなの ひとを わるく いう ところが あるが、それは むかしの かんがえかた。この えほんでは のぞいた。§この詩では女の人を悪く言う所があるが、それは昔の考え方。この絵本では除いた。","きぼうが のこった ことが、よい ことか どうかは、いまも いけんが わかれて いる。§希望が残ったことが、良いことかどうかは、今も意見が分かれている。"]},G:{n:"わざわいを つかまえろ§災いをつかまえろ"},P:[
{n:"つちの にんぎょう§土の人形",async f(){
await enter('horaana',[['ushi',-1.4,2.8,.3,0,.84],['boss',1.5,2.8,-.3,0,.80]]);
L9('hikari','#2a1c14',0);
await say('boss',"ヘパイストス。つちと みずで、\nめがみに にた むすめを\nつくって くれ。§ヘパイストス。土と水で、\n女神に似た娘を\n作ってくれ。",{f:'normal'});
await say('ushi',"おやすい ごようだ。§お安い御用だ。",{f:'happy'});
const o=B.awa9(.01);const m=me(new T.SphereGeometry(.32,24,18),'#b07a50',new T.Group(),0,.3,0).parent;await De(m,0,.03,3.9,1);
await Ta([0,.5,4.0],3,'つちを こねて、|かたちを つくろう！§土をこねて、|形を作ろう！',async i=>{sfx('mochi');Ba(0,.5,4.1,14,['#c8a080','#fff']);await tween(.3,v=>m.scale.set(1-.08*(i+v),1+.25*(i+v),1-.08*(i+v)))});
await tween(.3,v=>m.scale.multiplyScalar(.85));m.visible=false;Ba(0,1,3.9,50);await Aw('cream',0,3.5,0,.66);
await say('cream',"……こんにちは。\nここは、どこ？§……こんにちは。\nここは、どこ？",{f:'wide'});
}},
{n:"かみがみの おくりもの§神々の贈り物",async f(){
await enter('orympo',[['cream',0,3.4,0,0,.62],['siam',-1.8,2.8,.4,0,.80],['lilac',-.75,2.5,.2,0,.78],['tare',1.6,2.9,-.4,0,.58]]);
await read("かみがみは、ひとつずつ\nおくりものを しました。§神々は、一つずつ\n贈り物をしました。");
const A=['siam','lilac','tare'];await ten8(A.map(n=>()=>c[n].headPos(.1)),ato('かみさまを さわって、|おくりものを もらおう。§神様をさわって、|贈り物をもらおう。','にん','人'),async(p,i)=>{const n=A[p.i];hop(n,.2);Ba(0,1.0,3.5,20,['#ffe27a','#fff','#f8a8b8']);sfx('sparkle');await say(n,br(['アテナです。うつくしい ふくと、|はたおりの わざを。§アテナです。美しい服と、|機織りの技を。','アプロディテよ。|みんなが ふりむく みりょくを。§アプロディテよ。|みんなが振り向く魅力を。','ヘルメスだよ！ ことばと、|……ちょっぴり すごい|「しりたがり」をね！§ヘルメスだよ！言葉と、|……ちょっぴりすごい|「知りたがり」をね！'][p.i]),{f:'happy'})});
await say('boss',"なまえは「パンドラ」。\nすべての おくりものを\nもらった むすめや。§名前は「パンドラ」。\n全ての贈り物を\nもらった娘や。",{f:'normal'});
}},
{n:"うけとるな！§受け取るな！",async f(){
await enter('murag',[['kijishiro',-1.0,2.9,.3,0,.86],['cream',1.3,3.1,-.3,0,.64]]);
await read("プロメテウスは、おとうとに\nいって いました。「ゼウスの おくりものは\nけっして うけとるな」§プロメテウスは、弟に\n言っていました。「ゼウスの贈り物は\n決して受け取るな」");
await say('kijishiro',"わあ、すてきな ひと！\nぼく、エピメテウス！§わあ、すてきな人！\nぼく、エピメテウス！",{f:'happy'});
await say('cream',"はじめまして。\nパンドラです。§はじめまして。\nパンドラです。",{f:'happy'});
const h=await De(B.haato(1),0,1.5,3.2,1);await Ta([0,1.8,3.3],1,'ハートを さわって、|けっこんしき！§ハートをさわって、|結婚式！',async()=>{sfx('chime');sfx('hakushu',2);Ba(0,1.8,3.3,60,['#f8a8b8','#fff','#ffe27a']);hop('kijishiro',.3);hop('cream',.3)});
await say('kijishiro',"あれ？ なにか\nだいじな ことを\nわすれてる ような……。§あれ？何か\n大事なことを\n忘れてるような……。",{f:'wide'});
}},
{n:"つぼの ふた§つぼのふた",async f(){
await enter('murag',[['cream',-.9,2.9,.3,0,.68]]);
await read("ふたりの いえには、\nおおきな つぼが ありました。§二人の家には、\n大きなつぼがありました。");
const t=await De(B.tsuboP(1.25),.75,.03,3.6,1.25);const F=t.futa;
await say('cream',"（あけては いけないって。\n……でも、なにが\nはいって いるのかしら）§（開けてはいけないって。\n……でも、何が\n入っているのかしら）",{f:'wide',k:'omou'});
await Ta([.75,1.3,3.7],2,'ふたを さわると……。§ふたをさわると……。',async i=>{sfx('tick',i*3);await tween(.3,v=>F.position.y=.97+.05*S(v*PI));await say('cream',br(['ちょっとだけ……。§ちょっとだけ……。','ちょっとだけ だもの……。§ちょっとだけだもの……。'][i]),{f:['flat','wide'][i]})});
await Hi('up',[.75,1.4,3.7],'ゆびを うえへ うごかして、|ふたを あけて みる？§指を上へ動かして、|ふたを開けてみる？',v=>{F.position.y=.97+.45*v;F.rotation.z=-.7*v;F.position.x=.3*v},{sfx:'creak',n:2});
sfx('boom');L9('ana9','#1a1024',.6);const W=[...Array(12)].map((_,i)=>{const o=B.kaze9(1.1,['#6a4a8a','#8a4a6a','#4a5a8a'][i%3]);add(o,.75,1.2,3.6);const a=i/12*PI*2;wait(i*.07).then(()=>{fly(o,.75+3.2*Co(a),1.6+2.0*S(a)*.7,2.6+.5*S(i),.5,1.3);sfx('whoosh')});return o});await wait(1.9);W.forEach(o=>o.visible=false);
await say('cream',"きゃああ！§きゃああ！",{f:'shock',k:'big'});
await read("びょうき、くろう、かなしみ……。\nかぞえきれない わざわいが\nせかいに とびちりました。§病気、苦労、悲しみ……。\n数えきれない災いが\n世界に飛び散りました。");
}},
{n:"のこった もの§残ったもの",async f(){
await enter('murag',[['cream',-1.0,2.9,.3,0,.68],['kijishiro',-1.9,3.1,.4,0,.72]]);
L9('yuu9x','#22222c',0);const t=await De(B.tsuboP(1.25),.75,.03,3.6,1.25);
await say('cream',"どうしよう……。\nわたし、たいへんな ことを……。§どうしよう……。\nわたし、大変なことを……。",{f:'sad'});
await read("あわてて しめた つぼの そこから、\nちいさな こえが しました。§慌てて閉めたつぼの底から、\n小さな声がしました。");
const k=B.kibou(1.3);add(k,.75,.9,3.7);k.visible=false;await Ta([.75,.6,3.8],3,'つぼに みみを すまそう。§つぼに耳をすまそう。',async i=>{sfx('ting',i*3);await tween(.3,v=>t.rotation.z=.05*S(v*PI*4)*(1-v));if(i===2){k.visible=true;tween(.9,v=>{k.position.set(.75-.3*v,.9+.9*v,3.7)},'out');Ba(.6,1.6,3.8,40,['#a8f0c0','#fff','#ffffd0']);sfx('chime');L9('herik',null,1.6)}});
await read("「きぼう」だけが、\nつぼの なかに\nのこって いました。§「希望」だけが、\nつぼの中に\n残っていました。");
await say('kijishiro',"パンドラ。きぼうが あれば、\nだいじょうぶ。\nいっしょに がんばろう。§パンドラ。希望があれば、\n大丈夫。\n一緒にがんばろう。",{f:'happy'});
await say('cream',"……うん。§……うん。",{f:'happy'});
}}]});

/* ── 第28章 ── */
NK.SHO({no:28,t:"しばられた プロメテウス§縛られたプロメテウス",nm:{hyou:"ヘラクレス",ushi:"ヘパイストス"},kigae:k=>{if([2,3].includes(k))HM.kigae('hachi','pro',HM.IS.pro);HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('hyou','hera9',HM.IS.hera9);HM.kigae('ushi','hepa',HM.IS.hepa);if([1,9].includes(k))HM.kigae('hachi','pro',HM.IS.pro);},music:MU,Q:[["だい1もん。\nまいにち やって きた とりは？§第1問。\n毎日やって来た鳥は？",["ハト","ワシ","フクロウ"],1,"せいかい！ よるの あいだに なおるので、\nまいにち つづいたんだ。§正解！夜の間に治るので、\n毎日続いたんだ。"],["だい2もん。\nプロメテウスを たすけたのは？§第2問。\nプロメテウスを助けたのは？",["アトラス","ペルセウス","ヘラクレス"],2,"せいかい！ ゼウスの むすこの\nつよい えいゆうだよ。§正解！ゼウスの息子の\n強い英雄だよ。"],["だい3もん。\nプロメテウスは こうかい した？§第3問。\nプロメテウスは後悔した？",["しなかった（この えほんでは）§しなかった（この絵本では）","すぐ にげた§すぐ逃げた","わすれた§忘れた"],0,"せいかい！ にんげんが わらって くれたから、\nだって。§正解！人間が笑ってくれたから、\nだって。"]],
R:{d:[['縛','しば'],'られたプロメテウス'],w:SHI,i:"ひを ぬすんだ ばつとして、プロメテウスは くさりで しばられ、まいにち ワシに おそわれた。ながい ときが すぎ、えいゆう ヘラクレスが ワシを たおして、かれを たすけだした。§火を盗んだ罰として、プロメテウスは鎖で縛られ、毎日ワシに襲われた。長い時が過ぎ、英雄ヘラクレスがワシを倒して、彼を助け出した。",s:KOTO,L:["もとの しでは、ワシは プロメテウスの かんぞうを たべ、よるの あいだに もとに もどる。この えほんでは やわらげた。§元の詩では、ワシはプロメテウスの肝臓を食べ、夜の間に元に戻る。この絵本ではやわらげた。","ゼウスは、むすこ ヘラクレスの めいよが たかまるので、たすける ことを ゆるした。§ゼウスは、息子ヘラクレスの名誉が高まるので、助けることを許した。","ばしょが カウカソスさん（いまの コーカサス）だと いう はなしは、あとの じだいの げきに ある。§場所がカウカソス山（今のコーカサス）だという話は、後の時代の劇にある。"]},G:{n:"くさりを きれ§鎖を切れ"},P:[
{n:"ゼウスの さばき§ゼウスの裁き",async f(){
await enter('orympo',[['boss',1.2,2.7,-.3,0,.88],['hachi',-1.2,2.9,.3,0,.84]]);
await say('boss',"ひを ぬすんだ つみは\nおもいで。§火を盗んだ罪は\n重いで。",{f:'angry'});
await say('hachi',"わかって います。\nわたしは さきに\nかんがえましたから。§分かっています。\nわたしは先に\n考えましたから。",{f:'normal'});
await say('boss',"……こうなるの、\nわかってて やったんか？§……こうなるの、\n分かっててやったんか？",{f:'wide'});
await say('hachi',"はい。さむがる こどもを\nほうって おけませんでした。§はい。寒がる子どもを\n放っておけませんでした。",{f:'happy'});
await say('boss',"（……わしも、だれかに\nほらあなで あたためて\nもろたな）§（……わしも、だれかに\nほら穴で温めて\nもろたな）",{f:'sad',k:'omou'});
}},
{n:"いわやまの くさり§岩山の鎖",async f(){
await enter('iwayama',[['hachi',0,2.7,0,0,.88],['ushi',-1.7,3.1,.5,0,.74]]);
await say('ushi',"すまん、ともよ。\nこれも めいれいなんだ。§すまん、友よ。\nこれも命令なんだ。",{f:'sad'});
await Ta([0,.8,3.3],3,'くさりの おとが ひびく……。§鎖の音がひびく……。',async i=>{sfx('clang');Ba(0,.8,3.3,14,['#c8ccd4','#fff']);await wait(.25)});
await read("プロメテウスは、せかいの はての\nいわやまに しばられました。§プロメテウスは、世界の果ての\n岩山に縛られました。");
await say('hachi',"きに しないで、ヘパイストス。\nきみの くさりは\nいい できばえです。§気にしないで、ヘパイストス。\nきみの鎖は\nいい出来ばえです。",{f:'normal'});
}},
{n:"おおワシ§大ワシ",async f(){
await enter('iwayama',[['hachi',0,2.7,0,0,.90]]);
const w=B.washi(1.35);add(w,2.6,2.6,2.6);
await read("まいにち、おおきな ワシが\nとんで きて、かれを\nくるしめました。§毎日、大きなワシが\n飛んで来て、彼を\n苦しめました。");
await tween(1.2,v=>w.position.set(mix(2.6,.95,v),mix(2.6,1.5,v),mix(2.6,3.2,v)));
await Ha('right',3,[.4,1.5,3.5],'ゆびを みぎへ はらって、|ワシを おいはらおう！§指を右へ払って、|ワシを追い払おう！',async i=>{sfx('whoosh');await tween(.4,v=>w.position.x=.95+1.2*S(v*PI));c.hachi.face('angry')});
await read("おっても おっても、\nつぎの ひには また\nやって きます。§追っても追っても、\n次の日にはまた\nやって来ます。");
await say('hachi',"……でも、あそこに\nあかりが みえる。\nほら、むらの ひだ。§……でも、あそこに\n明かりが見える。\nほら、村の火だ。",{f:'sad'});
}},
{n:"ながい ねんげつ§長い年月",async f(){
await enter('iwayama',[['hachi',0,2.7,0,0,.88]]);
const s=B.taiyo(.30);add(s,-2,3.2,1.0);const m=B.tsuki8(.26);add(m,-2,.5,1.0);m.visible=false;
await Hi('right',[0,3.0,1.4],'ゆびを みぎへ うごかして、|ときを すすめよう。§指を右へ動かして、|時を進めよう。',v=>{const k=v*5%1,d=Math.floor(v*5)%2,o=d?m:s;s.visible=!d;m.visible=!!d;const a=PI*(1-k);o.position.set(2.3*Co(a),1.2+2.4*S(a),1.0);B.light(d?B.LT.yoi9:B.LT.ikusa,0)},{len:.7,sp:.16,sfx:'tick',n:10});
m.visible=false;s.visible=true;L9('ikusa',null,.5);
await read("10ねん、100ねん……。\nむらの あかりは、すこしずつ\nふえて いきました。§10年、100年……。\n村の明かりは、少しずつ\n増えていきました。");
await say('hachi',"ふえた、ふえた。\nげんきに やって いるね。§増えた、増えた。\n元気にやっているね。",{f:'happy'});
}},
{n:"ヘラクレス とうじょう§ヘラクレス登場",async f(){
await enter('iwayama',[['hachi',.8,2.7,-.2,0,.86]]);
HM.kigae('hachi','pro',HM.IS.pro);await Aw('hyou',-1.5,3.0,.4,.88);
await say('hyou',"おれは ヘラクレス！\nゼウスの むすこだ！§おれはヘラクレス！\nゼウスの息子だ！",{f:'hunt',k:'big'});
const w=B.washi(1.2);add(w,2.2,2.5,2.6);
await Hi('left',[-.5,1.2,3.9],'ゆびを ひだりへ ひいて、|ゆみを ひこう！§指を左へ引いて、|弓を引こう！',v=>{c.hyou.tiltG.rotation.z=.16*v},{sfx:'lever'});
const y=me(new T.CylinderGeometry(.018,.018,.7,8),'#8a5a30',new T.Group(),0,0,0,0,0,PI/2).parent;add(y,-1.1,1.1,3.4);c.hyou.tiltG.rotation.z=0;sfx('whoosh');await fly(y,2.1,2.5,2.7,.3,.35,.6);sfx('gon');Ba(2.1,2.6,2.8,40);y.visible=false;tween(.8,v=>w.position.set(2.2+1.5*v,2.5+1.2*v,2.6)).then(()=>w.visible=false);await wait(.4);
await read("ワシは とおくへ とびさり、\nくさりは くだけました！§ワシは遠くへ飛び去り、\n鎖は砕けました！");
sfx('clang');HM.kigae('hachi');Ba(.8,.9,3.2,40,['#c8ccd4','#fff','#ffe27a']);hop('hachi',.35);
await say('hachi',"ありがとう……。\nああ、うでが のびる！§ありがとう……。\nああ、腕がのびる！",{f:'happy'});
await Aw('boss',2.0,3.2,-.5,.66);
await say('boss',"（……よう がんばったな。\nひぃのこと、もう おこってへん）§（……ようがんばったな。\n火ぃのこと、もう怒ってへん）",{f:'sad',k:'omou'});
await read("にんげんは いまも、\nプロメテウスの ひで\nくらして います。§人間は今も、\nプロメテウスの火で\n暮らしています。");
}}]});

/* ── 第29章 ── */
NK.SHO({no:29,t:"いつつの じだい§五つの時代",nm:{tare:"こども§子ども",chashiro:"にんげん§人間",lilac:"にんげん§人間",cream:"にんげん§人間",gin:"せんし§戦士",hyou:"えいゆう§英雄",ginge:"えいゆう§英雄",ushi:"せんし§戦士"},kigae:k=>{HM.kigae('tare','hita',HM.IS.hita);HM.kigae('chashiro','hita',HM.IS.hita);HM.kigae('lilac','hita',HM.IS.hita);HM.kigae('cream','hita',HM.IS.hita);HM.kigae('gin','ares',HM.IS.ares);HM.kigae('ushi','kuretes',HM.IS.kuretes);HM.kigae('hyou','kuretes',HM.IS.kuretes);HM.kigae('ginge','kuretes',HM.IS.kuretes);},music:MU,Q:[["だい1もん。\nさいしょの じだいは？§第1問。\n最初の時代は？",["てつ§鉄","ぎん§銀","きん§金"],2,"せいかい！ はたらかなくても、\nだいちが みのりを くれたんだ。§正解！働かなくても、\n大地が実りをくれたんだ。"],["だい2もん。\nぎんの じだいの こどもは、\nなんねん こどもだった？§第2問。\n銀の時代の子どもは、\n何年子どもだった？",["20ねん§20年","100ねん§100年","1ねん§1年"],1,"せいかい！ ずっと おかあさんの そばで\nあそんで いたんだって。§正解！ずっとお母さんのそばで\n遊んでいたんだって。"],["だい3もん。\nヘシオドスの いきた じだいは？§第3問。\nヘシオドスの生きた時代は？",["てつ§鉄","えいゆう§英雄","せいどう§青銅"],0,"せいかい！ 「ほかの じだいに うまれたかった」と\nなげいて いるよ。§正解！「ほかの時代に生まれたかった」と\n嘆いているよ。"]],
R:{d:[['五','いつ'],'つの ',['時代','じだい']],w:SHI2,i:"にんげんには いつつの じだいが あった。くるしみの ない きん、おさない ぎん、たたかいずきの せいどう、えいゆう、そして はたらきくるしむ てつ。ヘシオドスは じぶんが てつの じだいに いると うたった。§人間には五つの時代があった。苦しみのない金、幼い銀、戦い好きの青銅、英雄、そして働き苦しむ鉄。ヘシオドスは自分が鉄の時代にいると歌った。",s:KOTO,L:["この はなしは「しごとと ひ」に ある。§この話は『仕事と日』にある。","「ゴールデンエイジ（おうごんじだい）」と いう ことばの もとに なった。§「ゴールデンエイジ（黄金時代）」という言葉の元になった。","えいゆうの じだいだけ、きんぞくの なまえでは ない。トロイアの たたかいの ころ。§英雄の時代だけ、金属の名前ではない。トロイアの戦いの頃。","ほんとうの れきしでも、どうぐは せいどうから てつへ かわって いった。§本当の歴史でも、道具は青銅から鉄へ変わっていった。"]},G:{n:"じだいの じゅんばん§時代の順番"},P:[
{n:"きんの じだい§金の時代",async f(){
await enter('kin9',[['chashiro',-1.5,2.9,.3,0,.78],['lilac',1.5,2.9,-.3,0,.78],['tare',0,3.3,0,0,.54]]);
await read("クロノスが おうだった ころ。\nにんげんは、くるしみも\nろうねんも しりませんでした。§クロノスが王だった頃。\n人間は、苦しみも\n老いも知りませんでした。");
await Mo([B.mugi9(1.3),B.zakuro(1),B.hitsuji9(.9)],'だいちの めぐみを さわろう。§大地の恵みをさわろう。',['たねを まかなくても、|ムギが みのります。§種をまかなくても、|麦が実ります。','くだものは とりほうだい。§果物は取り放題。','ひつじも いっぱい。|まいにちが おまつりです。§羊もいっぱい。|毎日がお祭りです。']);
await say('tare',"しゅくだいも ないよ！§宿題もないよ！",{f:'happy'});
await read("さいごは、ねむるように\nおだやかに\nさって いきました。§最後は、眠るように\n穏やかに\n去っていきました。");
}},
{n:"ぎんの じだい§銀の時代",async f(){
await enter('murag',[['tare',-1.2,3.1,.3,0,.60],['cream',0,3.3,0,0,.60],['lilac',1.5,2.8,-.3,0,.84]]);
await say('lilac',"あなた、ことしで\nなんさいに なったの？§あなた、今年で\n何歳になったの？",{f:'flat'});
await say('tare',"きゅうじゅうはっさい！\nママ、おやつ！§98歳！\nママ、おやつ！",{f:'happy'});
await Ta([-.6,.8,3.4],3,'こどもたちを さわろう。§子どもたちをさわろう。',async i=>{hop(i%2?'cream':'tare',.35);sfx('boing');Ba(i%2?0:-1.2,1,3.4,12);await wait(.3)});
await read("ぎんの じだいの ひとは、\n100ねん こどもの まま。\nおとなに なると すぐ けんかを しました。§銀の時代の人は、\n100年子どものまま。\n大人になるとすぐけんかをしました。");
await read("かみを うやまわなかったので、\nゼウスは この じだいを\nおわらせました。§神を敬わなかったので、\nゼウスはこの時代を\n終わらせました。");
}},
{n:"せいどうの じだい§青銅の時代",async f(){
await enter('senjo',[['gin',-1.2,2.9,.5,0,.86],['ushi',1.2,2.9,-.5,0,.86]]);
await say('gin',"いえも せいどう！\nどうぐも せいどう！§家も青銅！\n道具も青銅！",{f:'hunt',k:'big'});
await say('ushi',"こころも せいどう！\nしょうぶだ！§心も青銅！\n勝負だ！",{f:'hunt',k:'big'});
await Ta([0,1.0,3.6],3,'ふたりの あいだを さわると……。§二人の間をさわると……。',async i=>{sfx('clang');await tween(.3,v=>{c.gin.root.position.x=-1.2+.5*S(v*PI);c.ushi.root.position.x=1.2-.5*S(v*PI)});Ba(0,1,3.5,24,['#ffe27a','#fff','#c88a4a'])});
await read("ちからは つよいけれど、\nけんかばかり。とうとう じぶんたちで\nいなく なって しまいました。§力は強いけれど、\nけんかばかり。とうとう自分たちで\nいなくなってしまいました。");
}},
{n:"えいゆうの じだい§英雄の時代",async f(){
await enter('kaigan',[['hyou',-1.3,2.9,.3,0,.84],['ginge',1.3,2.9,-.3,0,.84]]);
await say('hyou',"わたしたちは「はんぶん かみ」と\nよばれる えいゆう。§わたしたちは「半分神」と\n呼ばれる英雄。",{f:'normal'});
await Ka(['テーバイ','トロイア','しあわせの\nしま§幸せの\n島'],'ふだを さわろう。§札をさわろう。',['ななつの もんを もつ まちで、|はげしく たたかいました。§七つの門を持つ町で、|激しく戦いました。','ヘレネと いう ひとを めぐり、|うみを わたって|たたかいました。§ヘレネという人をめぐり、|海を渡って|戦いました。','いきのこった えいゆうは、|うみの はての しまで|しあわせに くらしました。§生き残った英雄は、|海の果ての島で|幸せに暮らしました。'],{w:1.15});
await read("その しまの おうさまは、\nゆるされた クロノスだと\nつたえられて います。§その島の王様は、\n許されたクロノスだと\n伝えられています。");
await Aw('chatora',0,3.6,0,.66);
await say('chatora',"ここの さかな、\nうまいでえ。§ここの魚、\nうまいでえ。",{f:'happy'});
}},
{n:"てつの じだい§鉄の時代",async f(){
await enter('herikon',[['sabi',0,2.9,0,0,.90]]);
await say('sabi',"そして いまが、てつの じだい。\nひるは はたらき、よるは なやむ。\nああ、ほかの じだいに うまれたかった。§そして今が、鉄の時代。\n昼は働き、夜は悩む。\nああ、ほかの時代に生まれたかった。",{f:'sad'});
await Aw('tare',1.4,3.2,-.4,.54);
await say('tare',"おじいちゃん。\nでも、いい ことも あるよ？§おじいちゃん。\nでも、いいこともあるよ？",{f:'normal'});
await Mo([B.hi9(.8),B.mugi9(1.2),P8([B.haato(1),0,0])],'いい ことを さがそう！§いいことを探そう！',['あったかい ひが あるよ。§温かい火があるよ。','はたらくと、ごはんが|おいしいよ。§働くと、ごはんが|おいしいよ。','なかよしの ひとが|いるよ。§仲良しの人が|いるよ。']);
await say('sabi',"……そうじゃな。しの つづきに、\nこう かこう。「はたらく ことは、\nはずかしい ことでは ない」§……そうじゃな。詩の続きに、\nこう書こう。「働くことは、\n恥ずかしいことではない」",{f:'happy'});
}}]});

/* ── 第30章 ── */
NK.SHO({no:30,t:"あたまから うまれた アテナ§頭から生まれたアテナ",nm:{siam:"アテナ",usumike:"メティス",ushi:"ヘパイストス"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('siam','athe',HM.IS.athe);HM.kigae('usumike','meti',HM.IS.meti);HM.kigae('ushi','hepa',HM.IS.hepa);},music:MU,Q:[["だい1もん。\nアテナは どこから うまれた？§第1問。\nアテナはどこから生まれた？",["うみの あわ§海の泡","ゼウスの あたま§ゼウスの頭","つぼの なか§つぼの中"],1,"せいかい！ よろいを きた すがたで、\nとびだしたんだ。§正解！鎧を着た姿で、\n飛び出したんだ。"],["だい2もん。\nアテナの おかあさん メティスは、\nなんの めがみ？§第2問。\nアテナのお母さんメティスは、\n何の女神？",["ちえ§知恵","うみ§海","ゆめ§夢"],0,"せいかい！ ゼウスの なかで、いまも\nちえを くれて いるんだ。§正解！ゼウスの中で、今も\n知恵をくれているんだ。"],["だい3もん。\nアテナの おともだちの とりは？§第3問。\nアテナのお友だちの鳥は？",["ワシ","ハト","フクロウ"],2,"せいかい！ ちえの しるしの\nとりなんだよ。§正解！知恵の印の\n鳥なんだよ。"]],
R:{d:['アテナの ',['誕生','たんじょう']],w:SHI,i:"ゼウスは ちえの めがみ メティスと けっこんしたが、よげんを おそれて のみこんだ。やがて ゼウスの あたまから、よろいを きた めがみ アテナが うまれた。§ゼウスは知恵の女神メティスと結婚したが、予言を恐れて飲みこんだ。やがてゼウスの頭から、鎧を着た女神アテナが生まれた。",s:KOTO,L:["しでは、アテナは トリトンがわの ほとりで うまれたと ある。ヘパイストスが おので てつだう はなしは、あとの じだいから。§詩では、アテナはトリトン川のほとりで生まれたとある。ヘパイストスが斧で手伝う話は、後の時代から。","アテナの とりは フクロウ。ギリシャの 1ユーロの おかねにも えがかれて いる。§アテナの鳥はフクロウ。ギリシャの1ユーロのお金にも描かれている。","アテナイの パルテノンしんでんは、アテナの ための しんでん。§アテナイのパルテノン神殿は、アテナのための神殿。"]},G:{n:"あたまを コツン§頭をコツン"},P:[
{n:"ちえの おくさま§知恵の奥さま",async f(){
await enter('orympo',[['boss',-1.0,2.8,.3,0,.88],['usumike',1.1,2.9,-.3,0,.82]]);
await say('boss',"メティスは ほんまに\nかしこいなあ。\nけっこんして よかったわ。§メティスはほんまに\n賢いなあ。\n結婚してよかったわ。",{f:'happy'});
await say('usumike',"ふふ。おなかに、\nかしこい こが いますよ。§ふふ。おなかに、\n賢い子がいますよ。",{f:'happy'});
await maki8('むすこは ちちを こえる§息子は父を超える',2.3,'ゆびを みぎへ うごかして、\nよげんを ひらこう。§指を右へ動かして、\n予言を開こう。');
await say('boss',"ま、また この よげんか！\nとうちゃんと いっしょやんか！§ま、またこの予言か！\nとうちゃんと一緒やんか！",{f:'shock'});
await say('boss',"（どないしよ……。\nどないしよ……）§（どないしよ……。\nどないしよ……）",{f:'sad',k:'omou'});
}},
{n:"ごっくん、ふたたび§ごっくん、再び",async f(){
await enter('orympo',[['boss',-.6,2.7,.2,0,.90],['usumike',.9,2.9,-.3,0,.80]]);
await say('boss',"メティス。ちいさい\nみずたまに なれるか？§メティス。小さい\n水玉になれるか？",{f:'normal'});
await say('usumike',"かんたんですよ。ほら。§簡単ですよ。ほら。",{f:'happy'});
sfx('sparkle');await kieru('usumike');const d=new T.Group();me(new T.SphereGeometry(.16,22,16),new T.MeshStandardMaterial({color:'#7ad0f4',roughness:.1}),d,0,.2,0);add(d,.9,.3,3.3);Ba(.9,.6,3.4,24,['#8ad8f8','#fff']);
await Ta([.9,.5,3.4],1,'みずたまを さわると……。§水玉をさわると……。',async()=>{c.boss.P.mouth=.9;const h=c.boss.headPos(0);await fly(d,h.x,h.y-.2,h.z+.3,.4,.5);d.visible=false;sfx('mochi');c.boss.P.mouth=0});
await say('boss',"……のんで もうた。\nとうちゃんの こと、\nいわれへんな。§……飲んでもうた。\nとうちゃんのこと、\n言われへんな。",{f:'flat'});
await read("でも メティスは、ゼウスの なかで\nちえを おくりつづける ことに\nしたのです。§でもメティスは、ゼウスの中で\n知恵を送り続けることに\nしたのです。");
}},
{n:"あたまが いたい！§頭が痛い！",async f(){
await enter('orympo',[['boss',0,2.7,0,0,.92],['ushi',-1.7,3.1,.5,0,.74]]);
await say('boss',"いたたたた！！\nあたまが われるーっ！！§痛たたたた！！\n頭が割れるーっ！！",{f:'shock',k:'big'});
for(let i=0;i<4;i++){sfx('clang');Ba(0,2.0,3.0,10,['#ffe27a','#fff']);await wait(.22)}
await read("カンカン、トントン！\nあたまの なかで、だれかが\nよろいを つくって います。§カンカン、トントン！\n頭の中で、だれかが\n鎧を作っています。");
await say('ushi',"だ、だいじょうぶか？\nこの おので、ちょっと\nコツンと しようか？§だ、大丈夫か？\nこの斧で、ちょっと\nコツンとしようか？",{f:'wide'});
await say('boss',"やさしくやで！\nやさしくやで！！§優しくやで！\n優しくやで！！",{f:'sad'});
const h=await De(B.kanazuchi(1.0),-.75,1.4,3.5,1);await Ta([0,1.7,3.2],1,'あたまを そーっと|コツン！§頭をそーっと|コツン！',async()=>{await tween(.25,v=>{h.rotation.z=-1.2*v;h.position.x=-.75+.35*v});sfx('boom');Ba(0,2.0,3.1,90,['#ffe27a','#fff','#8ab0ff'],3)});h.visible=false;
}},
{n:"アテナ！§アテナ！",async f(){
await enter('orympo',[['boss',-1.2,2.8,.3,0,.86]]);
await Aw('siam',.9,2.9,-.2,.88);hop('siam',.4);sfx('chime');Ba(.9,1.5,3.2,60);
await say('siam',"ぱんぱかぱーん！\nアテナ、ただいま さんじょう！§ぱんぱかぱーん！\nアテナ、ただ今参上！",{f:'hunt',k:'big'});
await say('boss',"……なおった！\nしかも むすめが できた！§……治った！\nしかも娘ができた！",{f:'happy'});
await Ta([.9,1.2,3.3],2,'アテナと ハイタッチ！§アテナとハイタッチ！',async i=>{sfx('sparkle');hop('siam',.3);hop('boss',.2);Ba(.4,1.5,3.3,24)});
await read("うまれた ときから おとなの すがた。\nきらきらの よろいに、\nみんな うっとり。§生まれた時から大人の姿。\nきらきらの鎧に、\nみんなうっとり。");
}},
{n:"アテナの もちもの§アテナの持ち物",async f(){
await enter('shinden10',[['siam',-1.1,2.8,.3,0,.88],['usumike',1.6,3.3,-.4,0,.70]]);
await Mo([B.kabuto(1.0),B.tate(1,'#3a6ab8'),B.fukurou(1.2),B.itomaki(1.0)],'アテナの もちものを みよう。§アテナの持ち物を見よう。',['きんの かぶと。|うまれた ときから|かぶって います。§金のかぶと。|生まれた時から|かぶっています。','たて。みんなを まもる ための|ちからです。§盾。みんなを守るための|力です。',()=>say('siam','フクロウは\nわたしの おともだち。\nホーホー。§フクロウは\nわたしのお友だち。\nホーホー。',{f:'happy'}),'はたおりの いと。|ものづくりも だいすき。§機織りの糸。|ものづくりも大好き。'],{g:1.1});
await say('siam',"（おかあさまの こえが、\nおとうさまの なかから\nきこえる……）§（お母さまの声が、\nお父さまの中から\n聞こえる……）",{f:'normal',k:'omou'});
await say('usumike',"（ちからだけでは だめ。\nちえと いっしょに つかいなさい）§（力だけではだめ。\n知恵と一緒に使いなさい）",{f:'happy',k:'omou'});
await read("ちえと つよさを もつ アテナは、\nゼウスの じまんの\nむすめに なりました。§知恵と強さを持つアテナは、\nゼウスの自慢の\n娘になりました。");
}}]});

/* ── 第31章 ── */
NK.SHO({no:31,t:"まちの なまえくらべ§町の名前比べ",nm:{siam:"アテナ",saba:"ポセイドン",lilac:"まちの ひと§町の人",chashiro:"まちの ひと§町の人",tare:"こども§子ども",ushi:"ケクロプス"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('siam','athe',HM.IS.athe);HM.kigae('saba','pose',HM.IS.pose);HM.kigae('lilac','hita',HM.IS.hita);HM.kigae('chashiro','hita',HM.IS.hita);HM.kigae('tare','hita',HM.IS.hita);HM.kigae('ushi','eki',HM.IS.eki);},music:MU,Q:[["だい1もん。\nポセイドンが まちに おくった ものは？§第1問。\nポセイドンが町に贈った物は？",["しおみずの いずみ§塩水の泉","さかな§魚","ふね§船"],0,"せいかい！ いわを つくと、\nしょっぱい みずが わいたんだ。§正解！岩を突くと、\nしょっぱい水がわいたんだ。"],["だい2もん。\nアテナが まちに おくった きは？§第2問。\nアテナが町に贈った木は？",["サクラ","リンゴ","オリーブ"],2,"せいかい！ だから まちの なまえが\n「アテナイ」に なったんだ。§正解！だから町の名前が\n「アテナイ」になったんだ。"],["だい3もん。\nアテナイは、いまの\nどこの まち？§第3問。\nアテナイは、今の\nどこの町？",["ローマ","アテネ","カイロ"],1,"せいかい！ いまも ギリシャの\nしゅとだよ。§正解！今もギリシャの\n首都だよ。"]],
R:{d:[['町','まち'],'の ',['名前比','なまえくら'],'べ'],w:'アポロドロスの しんわの ほん§アポロドロスの神話の本',i:"あたらしい まちの まもりがみの ざを、ポセイドンと アテナが きそった。ポセイドンは しおみずの いずみを、アテナは オリーブの きを おくり、かみがみは アテナを えらんだ。まちは「アテナイ」と よばれるように なった。§新しい町の守り神の座を、ポセイドンとアテナが競った。ポセイドンは塩水の泉を、アテナはオリーブの木を贈り、神々はアテナを選んだ。町は「アテナイ」と呼ばれるようになった。",s:KOTO,L:["この はなしは「しんとうき」には なく、あとの じだいの ほんに ある。§この話は『神統記』にはなく、後の時代の本にある。","アテナの とりは フクロウ。ギリシャの 1ユーロの おかねにも えがかれて いる。§アテナの鳥はフクロウ。ギリシャの1ユーロのお金にも描かれている。","アテネの パルテノンしんでんは、アテナの ための しんでん。§アテネのパルテノン神殿は、アテナのための神殿。","オリーブは いまも ギリシャの たいせつな さくもつ。§オリーブは今もギリシャの大切な作物。"]},G:{n:"オリーブを うけとめよう§オリーブを受けとめよう"},P:[
{n:"なまえの ない まち§名前のない町",async f(){
await enter('murag',[['ushi',-1.5,2.8,.4,0,.84],['lilac',.2,3.1,0,0,.74],['chashiro',1.2,3.0,-.2,0,.74],['tare',1.95,3.3,-.4,0,.52]]);
await say('ushi',"わたしは ケクロプス。\nこの まちの さいしょの おうだ。\nしたは ヘビだが、きに するな。§わたしはケクロプス。\nこの町の最初の王だ。\n下はヘビだが、気にするな。",{f:'normal'});
await say('tare',"ねえ おうさま、\nこの まち、なんて なまえ？§ねえ王様、\nこの町、何て名前？",{f:'wide'});
await say('ushi',"……まだ ない！§……まだない！",{f:'wide'});
let g=ji([t(q('？？？'))],1.6,.72,{f:60,col:'#7a2a1a'});await mado(g,0,.06,4.1);const Y=['ねこまち§猫町','ごはんまち§ごはん町','？？？'];
await Ta([0,.5,4.1],3,'ふだを さわって、|なまえを かんがえよう。§札をさわって、|名前を考えよう。',async i=>{sfx('flip');const h=ji([t(q(Y[i]))],1.6,.72,{f:50,col:'#7a2a1a'});add(h,0,.06,4.1);g.visible=false;g=h;face(['happy','happy','flat'][i],'lilac','chashiro','tare');await wait(.6)});
await read("まもりがみが きまれば、\nその なまえを もらえます。\nそこへ、ふたりの かみが やって きました。§守り神が決まれば、\nその名前をもらえます。\nそこへ、二人の神がやって来ました。");
}},
{n:"ふたりの めいのり§二人の名乗り",async f(){
await enter('shinden10',[['saba',1.4,2.8,-.3,0,.88],['siam',-1.4,2.8,.3,0,.86]]);
await say('saba',"この まちは おれの ものだ！\nポセイドンまち だ！§この町はおれのものだ！\nポセイドン町だ！",{f:'hunt',k:'big'});
await say('siam',"いいえ、わたしが まもります。\nアテナの まちに しましょう。§いいえ、わたしが守ります。\nアテナの町にしましょう。",{f:'normal'});
await Ha('right',3,[0,1.1,3.6],'にらみあい！ ゆびを みぎへ|はらって、ひばなを ちらそう！§にらみ合い！指を右へ|払って、火花を散らそう！',async i=>{sfx('clang');Ba(0,1.3,3.3,24,['#ffe04a','#8ad0f4','#fff']);hop('saba',.15);hop('siam',.15)});
await Aw('boss',0,3.3,0,.74);
await say('boss',"けんかは あかん。\nおくりもので きめよ。\nええ もん くれた ほうの かちや。§けんかはあかん。\n贈り物で決めよ。\nええもんくれた方の勝ちや。",{f:'flat'});
}},
{n:"ポセイドンの いずみ§ポセイドンの泉",async f(){
await enter('shinden10',[['saba',0,2.7,0,0,.90],['lilac',-1.7,3.1,.4,0,.72],['tare',1.7,3.4,-.4,0,.52]]);
await say('saba',"おれの ちからを みろ！§おれの力を見ろ！",{f:'hunt'});
const h=B.hoko(1.15);add(h,.75,2.0,3.5);
await Hi('down',[.75,1.6,3.7],'ゆびを したへ うごかして、|やりで いわを つこう！§指を下へ動かして、|槍で岩を突こう！',v=>h.position.y=2.0-1.9*v,{sfx:'whoosh',n:2});
sfx('boom');for(let i=0;i<3;i++){splash(.75,3.8,1.3);await wait(.35)}
await read("ザッパーン！\nいわから、みずが\nふきだしました！§ザッパーン！\n岩から、水が\nふき出しました！");
await say('tare',"わーい！ おみず！\nごくごく……。§わーい！お水！\nごくごく……。",{f:'happy'});
await say('tare',"しょっぱーーい！！§しょっぱーーい！！",{f:'shock',k:'big'});
await say('lilac',"……しおみず だわ。\nおせんたくも できない。§……塩水だわ。\nお洗濯もできない。",{f:'flat'});
}},
{n:"アテナの き§アテナの木",async f(){
await enter('shinden10',[['siam',1.5,2.8,-.3,0,.86],['chashiro',-1.7,3.0,.4,0,.74]]);
await say('siam',"わたしは、ちいさな\nたねを ひとつ。§わたしは、小さな\n種を一つ。",{f:'happy'});
await say('chashiro',"……それだけ？§……それだけ？",{f:'flat'});
const o=B.oribu(1.4);add(o,0,.03,3.7);o.scale.set(1.4,.01,1.4);await Hi('up',[0,.9,3.9],'ゆびを うえへ うごかして、|オリーブを そだてよう！§指を上へ動かして、|オリーブを育てよう！',v=>o.scale.y=.01+1.39*v);sfx('chime');Ba(0,1.3,3.9,40,['#8ac06a','#fff','#ffe27a']);
await Ta([0,1.0,3.9],3,'オリーブを さわって、|つかいみちを きこう。§オリーブをさわって、|使い道を聞こう。',async i=>{sfx('ting',i*3);Ba(0,1.2,4,14,['#8ac06a','#fff']);await read(br(['みは、たべられます。§実は、食べられます。','あぶらは、りょうりと|よるの あかりに。§油は、料理と|夜の明かりに。','えだは、いえや|ふねの ざいりょうに。§枝は、家や|船の材料に。'][i]))});
await say('chashiro',"すごい！\nずっと つかえる！§すごい！\nずっと使える！",{f:'happy',k:'big'});
}},
{n:"まちの なまえ§町の名前",async f(){
await enter('shinden10',[['siam',-1.2,2.8,.3,0,.86],['saba',1.9,3.0,-.5,0,.74],['boss',.6,3.3,-.1,0,.72],['tare',-.2,3.7,0,0,.50]]);
await say('boss',"かちは、アテナ！！§勝ちは、アテナ！！",{f:'hunt',k:'big'});
await Ta([-.2,1.0,3.9],2,'はくしゅで おいわいしよう！§拍手でお祝いしよう！',async i=>{sfx('hakushu',1.6);hop('siam',.3);hop('tare',.3);Ba(-.8,1.6,3.4,40)});
await say('saba',"なっとく いかーん！\nみずびたしに してやるーっ！§納得いかーん！\n水びたしにしてやるーっ！",{f:'angry',k:'big'});
await say('boss',"あにき、あとで\nさかな おごるから。§兄貴、あとで\n魚おごるから。",{f:'flat'});
await read("おこった ポセイドンは、しばらく\nへいやを みずびたしに しました。\nなだめるのも かみさまの しごとです。§怒ったポセイドンは、しばらく\n平野を水びたしにしました。\nなだめるのも神様の仕事です。");
await say('tare',"この まちの なまえは……\nアテナイ！§この町の名前は……\nアテナイ！",{f:'happy'});
}}]});

/* ── 第32章 ── */
NK.SHO({no:32,t:"ペルセポネと しき§ペルセポネと四季",nm:{kinme:"ペルセポネ",koge:"デメテル",kemuri:"ハデス",tare:"ヘルメス",abi:"ヘカテ"},kigae:k=>{if([0,1,4].includes(k))HM.kigae('kinme','perse',HM.IS.perse);if([2,3].includes(k))HM.kigae('kinme','perseY',HM.IS.perseY);HM.kigae('koge','deme',HM.IS.deme);HM.kigae('kemuri','hades',HM.IS.hades);HM.kigae('tare','herm',HM.IS.herm);HM.kigae('abi','sere',HM.IS.sere);},music:MU,Q:[["だい1もん。\nペルセポネを つれて いったのは？§第1問。\nペルセポネを連れて行ったのは？",["ゼウス","ポセイドン","ハデス"],2,"せいかい！ めいかいの おきさきに\nなって ほしかったんだ。§正解！冥界のおきさきに\nなってほしかったんだ。"],["だい2もん。\nペルセポネが めいかいで\nたべた ものは？§第2問。\nペルセポネが冥界で\n食べた物は？",["ザクロ","リンゴ","ムギ§麦"],0,"せいかい！ めいかいの ものを たべると、\nもどらなくては いけないんだ。§正解！冥界の物を食べると、\n戻らなくてはいけないんだ。"],["だい3もん。\nなぜ ふゆが くる？§第3問。\nなぜ冬が来る？",["ゼウスが ねむるから§ゼウスが眠るから","デメテルが さみしいから§デメテルがさみしいから","ひが きえるから§火が消えるから"],1,"せいかい！ むすめが かえると、\nまた はるに なるよ。§正解！娘が帰ると、\nまた春になるよ。"]],
R:{d:['なぜ ',['冬','ふゆ'],'が ',['来','く'],'るのか'],w:SHI3,i:"はなを つんで いた ペルセポネは、ハデスに めいかいへ つれて いかれた。ははの デメテルが かなしむと、だいちは かれた。ザクロを たべた ペルセポネは、1ねんの 3ぶんの 1を めいかいで すごす ことに なり、しきが うまれた。§花を摘んでいたペルセポネは、ハデスに冥界へ連れて行かれた。母のデメテルが悲しむと、大地は枯れた。ザクロを食べたペルセポネは、1年の3分の1を冥界で過ごすことになり、四季が生まれた。",s:KOTO,L:["「しんとうき」には みじかく かかれ、くわしい はなしは「デメテルさんか」と いう むかしの うたに ある。§『神統記』には短く書かれ、詳しい話は『デメテル讃歌』という昔の歌にある。","デメテルは たいまつを もち、9にちの あいだ たべずに さがしつづけた。§デメテルはたいまつを持ち、9日の間食べずに探し続けた。","むりに つれて いくのは、いまなら ゆるされない こと。むかしの はなしとして よんでね。§無理に連れて行くのは、今なら許されないこと。昔の話として読んでね。","エレウシスと いう まちでは、ふたりの めがみの まつりが 1000ねんいじょう つづいた。§エレウシスという町では、二人の女神の祭が1000年以上続いた。"]},G:{n:"しきの えあわせ§四季の絵合わせ"},P:[
{n:"はなの のはら§花の野原",async f(){
await enter('hanano',[['kinme',0,2.9,0,0,.84]]);
await say('kinme',"きれいな おはな！\nおかあさまに\nつんで かえろう。§きれいなお花！\nお母さまに\n摘んで帰ろう。",{f:'happy'});
await Mo([B.bara(1.3),B.hana8('#a88af0',1.2),B.hana8('#ffffff',1.2)],'おはなを つもう。§お花を摘もう。',['バラ。|いい かおり！§バラ。|いい香り！','ヒヤシンス。|むらさきいろ！§ヒヤシンス。|紫色！','あれ？ この スイセン、|きらきら ひかってる……。§あれ？このスイセン、|きらきら光ってる……。']);
sfx('boom');L9('yomi','#1a1428',.8);await Aw('kemuri',1.5,2.7,-.5,.88);
await read("じめんが われ、くろい ばしゃに\nのった ハデスが\nあらわれました！§地面が割れ、黒い馬車に\n乗ったハデスが\n現れました！");
await say('kemuri',"ひとめ みた ときから、\nきみを おきさきに\nしたかった。§一目見た時から、\nきみをおきさきに\nしたかった。",{f:'normal'});
await say('kinme',"おかあさまーっ！！§お母さまーっ！！",{f:'shock',k:'big'});
}},
{n:"さがす デメテル§探すデメテル",async f(){
await enter('hosora9',[['koge',-1.7,3.0,.5,0,.84]]);
await say('koge',"ペルセポネ！\nどこなの、ペルセポネ！§ペルセポネ！\nどこなの、ペルセポネ！",{f:'sad'});
const t=B.taimatsu(.9);add(t,-1.25,.5,3.3);No(t,[['koge',-.42,-.47,-.3]]);
await Hi('right',[0,.9,3.8],'ゆびを みぎへ うごかして、|いっしょに さがそう。§指を右へ動かして、|一緒に探そう。',v=>t.position.x=-1.25+2.2*v,{len:.55,sp:.24,sfx:'soft'});
await read("9にちの あいだ、たべる ことも\nわすれて、デメテルは\nさがしつづけました。§9日の間、食べることも\n忘れて、デメテルは\n探し続けました。");
await Aw('abi',-1.4,3.0,.4,.78);
await say('abi',"わたしは ヘカテ。\nこえを ききました。\nヘリオスなら、ぜんぶ みて いたはず。§わたしはヘカテ。\n声を聞きました。\nヘリオスなら、全部見ていたはず。",{f:'normal'});
await read("たいようの ヘリオスは、\nハデスの ことを\nおしえて くれました。§太陽のヘリオスは、\nハデスのことを\n教えてくれました。");
}},
{n:"かれた だいち§枯れた大地",async f(){
await enter('kareno',[['koge',0,2.8,0,0,.88]]);
await say('koge',"むすめの いない せかいに、\nみのりなんて いらない。§娘のいない世界に、\n実りなんていらない。",{f:'sad'});
const M=[-1.5,-.5,.5,1.5].map((x,i)=>Pu(B.mugi9(1.2),x,.03,4.2,1.2,i*.08));await wait(.4);
await ten8(M,ato('ムギを さわると……。§麦をさわると……。','ほん','本'),async(p,i)=>{sfx('soft');await tween(.5,v=>{p.p.rotation.z=1.2*v;p.p.scale.setScalar(1.2-.4*v)});Ba(p.p.position.x,.3,4.3,8,['#c8b890','#fff'])});
await read("むぎは かれ、ゆきが ふり、\nひとびとは たべるものに\nこまりました。§麦は枯れ、雪が降り、\n人びとは食べる物に\n困りました。");
await Aw('tare',1.6,3.2,-.5,.56);
await say('tare',"たいへんだ！\nゼウスさまの つかいで、\nめいかいへ むかえに いくよ！§大変だ！\nゼウスさまの使いで、\n冥界へ迎えに行くよ！",{f:'shock'});
}},
{n:"ザクロの つぶ§ザクロの粒",async f(){
await enter('yomi',[['kemuri',-1.3,2.8,.3,0,.86],['kinme',1.2,2.9,-.3,0,.84]]);
await say('kemuri',"……かえるんだね。\nさいごに、これを たべないか。§……帰るんだね。\n最後に、これを食べないか。",{f:'sad'});
const z=await De(B.zakuro(1.5),0,.03,4.0,1.5);
await say('kinme',"まあ、きれいな あかい つぶ。§まあ、きれいな赤い粒。",{f:'wide'});
await Ta([0,.4,4.1],3,'ザクロの つぶを さわると……。§ザクロの粒をさわると……。',async i=>{sfx('bean');const o=me(new T.SphereGeometry(.06,12,8),'#f0405a',new T.Group()).parent;add(o,0,.5,4.2);const h=c.kinme.headPos(0);await fly(o,h.x,h.y-.1,h.z+.3,.4,.4);o.visible=false;c.kinme.face('happy')});
await say('kemuri',"（めいかいの ものを たべた ものは、\nまた もどって こなくては\nならない……）§（冥界の物を食べた者は、\nまた戻って来なくては\nならない……）",{f:'normal',k:'omou'});
await say('kinme',"ハデスさま。あなた、\nほんとうは さみしいのね。§ハデスさま。あなた、\n本当はさみしいのね。",{f:'normal'});
await say('kemuri',"……な、なぜ わかった。§……な、なぜ分かった。",{f:'shock'});
}},
{n:"はるが きた§春が来た",async f(){
await enter('hanano',[['koge',-1.3,2.9,.4,0,.84],['kinme',1.3,2.9,-.4,0,.82]]);
await Os([0,.9,3.6],1.8,'ながく おさえて、|ふたりを あわせよう！§長くおさえて、|二人を会わせよう！',v=>{c.koge.root.position.x=-1.3+.78*v;c.kinme.root.position.x=1.3-.78*v});
await say('koge',"ペルセポネ！！§ペルセポネ！！",{f:'sad',k:'big'});
await say('kinme',"おかあさま！！§お母さま！！",{f:'happy',k:'big'});
sfx('chime');Ba(0,1.4,3.4,80,['#f8a8b8','#fff','#ffe27a','#8ac06a'],2.5);for(let i=0;i<7;i++)Pu(i%2?B.hana8(['#f090b0','#ffd040','#a88af0'][i%3],1.1):B.kusa7(1.4),-2.1+.7*i,.03,4.2,1.1,i*.08);await wait(.8);
await Ka(['はる§春','なつ§夏','あき§秋','ふゆ§冬'],'しきの ふだを さわろう。§四季の札をさわろう。',['むすめが かえり、|はなが さきます。§娘が帰り、|花が咲きます。','いっしょに すごす、|まぶしい きせつ。§一緒に過ごす、|まぶしい季節。','おわかれが ちかづいて、|はっぱが いろづきます。§お別れが近づいて、|葉っぱが色づきます。','むすめは めいかいへ。|だいちは やすんで、|はるを まちます。§娘は冥界へ。|大地は休んで、|春を待ちます。'],{col:'#3a7a4a'});
await read("ふゆの あとには、かならず\nはるが くる。それは、ははと むすめが\nまた あえるからです。§冬の後には、必ず\n春が来る。それは、母と娘が\nまた会えるからです。");
}}]});

/* ── 第33章 ── */
NK.SHO({no:33,t:"うきしまで うまれた ふたご§浮き島で生まれた双子",nm:{koge:"レト",kijishiro:"デロスとう§デロス島",usumike:"ヘラ",cream:"イリス",lilac:"エイレイテュイア",gin:"アポロン",kinme:"アルテミス"},kigae:k=>{HM.kigae('koge','sere',HM.IS.sere);HM.kigae('kijishiro','hita',HM.IS.hita);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('cream','iris',HM.IS.iris);HM.kigae('lilac','aphro',HM.IS.aphro);HM.kigae('gin','apo',HM.IS.apo);HM.kigae('kinme','arte',HM.IS.arte);},music:MU,Q:[["だい1もん。\nレトを うけいれて くれたのは？§第1問。\nレトを受け入れてくれたのは？",["アテナイ","デロスとう§デロス島","クレタとう§クレタ島"],1,"せいかい！ いわだらけの ちいさな しまが\nゆうきを だしたんだ。§正解！岩だらけの小さな島が\n勇気を出したんだ。"],["だい2もん。\nレトは、なんにち くるしんだ？§第2問。\nレトは、何日苦しんだ？",["9にち§9日","1にち§1日","100にち§100日"],0,"せいかい！ おさんの めがみが\nこられなかったからだよ。§正解！お産の女神が\n来られなかったからだよ。"],["だい3もん。\nうまれた ふたごは、アルテミスと\nだれ？§第3問。\n生まれた双子は、アルテミスと\nだれ？",["ヘルメス","アレス","アポロン"],2,"せいかい！ おんがくと うらない、\nゆみやの かみだよ。§正解！音楽と占い、\n弓矢の神だよ。"]],
R:{d:[['双子','ふたご'],'の ',['誕生','たんじょう']],w:'むかしの うた「アポロンさんか」§昔の歌『アポロン讃歌』',i:"ゼウスの こを やどした レトは、ヘラの いかりを おそれる くにぐにに ことわられつづけた。ちいさな デロスとうだけが うけいれ、そこで アポロンが うまれた。§ゼウスの子を宿したレトは、ヘラの怒りを恐れる国々に断られ続けた。小さなデロス島だけが受け入れ、そこでアポロンが生まれた。",s:KOTO,L:["「アポロンさんか」では、アルテミスは さきに べつの しま オルテュギアで うまれたと ある。§『アポロン讃歌』では、アルテミスは先に別の島オルテュギアで生まれたとある。","デロスが うみを ただよう うきしまだったと いう はなしは、あとの じだいの しに ある。§デロスが海を漂う浮き島だったという話は、後の時代の詩にある。","デロスとうは、いまは せかいいさん。ひとは すまず、いせきが のこる。§デロス島は、今は世界遺産。人は住まず、遺跡が残る。"]},G:{n:"くびかざりを とどけよう§首飾りを届けよう"},P:[
{n:"ことわられる レト§断られるレト",async f(){
await enter('kaigan',[['koge',-1.5,2.9,.4,0,.84]]);
await read("ティタンの むすめ レトの おなかには、\nゼウスの こが いました。§ティタンの娘レトのおなかには、\nゼウスの子がいました。");
await say('koge',"どこかで、あかちゃんを\nうませて ください。§どこかで、赤ちゃんを\n産ませてください。",{f:'normal'});
await Ka(['クレタ','アテナイ','レスボス'],'しまや まちの ふだを さわろう。§島や町の札をさわろう。',['「ヘラさまが おこるから……」|ことわられました。§「ヘラさまが怒るから……」|断られました。','「ごめんなさい……」|ことわられました。§「ごめんなさい……」|断られました。','「うちは ちょっと……」|ことわられました。§「うちはちょっと……」|断られました。'],{col:'#3a5a8a'});
await say('koge',"だれも、いれて\nくれない……。§だれも、入れて\nくれない……。",{f:'sad'});
}},
{n:"ちいさな しまの ゆうき§小さな島の勇気",async f(){
await enter('umi10',[['koge',-1.5,2.9,.4,0,.84],['kijishiro',1.2,3.0,-.3,0,.80]]);
await say('kijishiro',"あのう……。ぼく、デロスとう。\nいわだらけで、なんにも ないけど。§あのう……。ぼく、デロス島。\n岩だらけで、何にもないけど。",{f:'normal'});
await say('kijishiro',"（ヘラさまは こわい。\nでも、このひとは こまってる）§（ヘラさまはこわい。\nでも、この人は困ってる）",{f:'shock',k:'omou'});
await say('kijishiro',"うちで よかったら、どうぞ！§うちでよかったら、どうぞ！",{f:'hunt'});
await Os([0,.8,3.5],1.7,'ながく おさえて、|レトを しまへ むかえよう。§長くおさえて、|レトを島へ迎えよう。',v=>c.koge.root.position.x=-1.5+1.3*v);
await say('koge',"ありがとう……。やくそくします。\nこの こは、ここに\nりっぱな しんでんを たてるわ。§ありがとう……。約束します。\nこの子は、ここに\n立派な神殿を建てるわ。",{f:'sad'});
await read("レトは、ステュクスの みずに\nちかいました。§レトは、ステュクスの水に\n誓いました。");
}},
{n:"9にちと 9ばん§9日と9晩",async f(){
await enter('hosora9',[['koge',0,2.8,0,0,.86],['cream',1.6,3.1,-.4,0,.62]]);
await read("けれど、あかちゃんは なかなか\nうまれません。9にちと 9ばん、\nレトは くるしみました。§けれど、赤ちゃんはなかなか\n生まれません。9日と9晩、\nレトは苦しみました。");
await say('cream',"おさんの めがみ エイレイテュイアが\nこないの！ ヘラさまが、\nひきとめて いるんだわ！§お産の女神エイレイテュイアが\n来ないの！ヘラさまが、\n引き止めているんだわ！",{f:'wide'});
const A=[...Array(5)].map((_,i)=>{const o=me(new T.SphereGeometry(.11,16,12),new T.MeshStandardMaterial({color:'#f0c040',metalness:.5,roughness:.3}),new T.Group(),0,.15,0).parent;return Pu(o,-1+.5*i,.03,4.1,1,i*.06)});await wait(.5);
await ten8(A,ato('きんの たまを さわって、|くびかざりを つくろう！§金の玉をさわって、|首飾りを作ろう！','つ','つ'),async(p,i)=>{sfx('ting',i*2);Ba(p.p.position.x,.4,4.2,10);await tween(.25,v=>p.p.position.y=.03+.35*S(v*PI))});
await say('cream',"きんの くびかざりを おみやげに、\nこっそり よんで くる！§金の首飾りをお土産に、\nこっそり呼んでくる！",{f:'hunt'});
}},
{n:"こっそり よびだし§こっそり呼び出し",async f(){
await enter('orympo',[['usumike',1.7,2.7,.5,0,.80],['lilac',.5,3.0,-.2,0,.76],['cream',-1.9,3.2,.5,0,.60]]);
await say('usumike',"レトの ところへは、\nいかなくて いいですからね。§レトの所へは、\n行かなくていいですからね。",{f:'flat'});
await Ha('right',2,[-.8,.8,3.8],'ゆびを みぎへ はらって、|そーっと ちかづこう。§指を右へ払って、|そーっと近づこう。',async i=>{sfx('soft');await c.cream.go(-1.9+.75*(i+1),3.2,1.4,.3)});
await say('cream',"エイレイテュイアさま、\nちょっと そとへ……。\nすてきな おみやげが あるの。§エイレイテュイアさま、\nちょっと外へ……。\nすてきなお土産があるの。",{f:'normal'});
await say('lilac',"まあ、9キュービットの\nきんの くびかざり！\nいく いく！§まあ、9キュービットの\n金の首飾り！\n行く行く！",{f:'happy',k:'big'});
sfx('whoosh');await Promise.all([kieru('cream'),kieru('lilac')]);Ba(0,1,3.3,24);
await say('usumike',"……あら？§……あら？",{f:'wide'});
}},
{n:"ヤシの きの したで§ヤシの木の下で",async f(){
await enter('hanano',[['koge',-1.5,2.9,.4,0,.84],['kijishiro',1.7,3.1,-.4,0,.72]]);
await read("めがみが しまに ついた とたん、\nレトは ヤシの きに しがみつき……。§女神が島に着いたとたん、\nレトはヤシの木にしがみつき……。");
const y=new T.Group();for(let i=0;i<7;i++)me(new T.CylinderGeometry(.075-.005*i,.09-.005*i,.24,10),'#a87a4a',y,.02*i*i*.3,.12+.22*i,0);for(let i=0;i<8;i++){const f=me(new T.ConeGeometry(.11,.85,6),'#4a9a4a',y,.22+.34*Co(i*PI/4),1.66-.08*(i%2),.34*S(i*PI/4));f.scale.z=.3;f.rotation.set(0,-i*PI/4,-PI/2-.45,'YXZ')}HM.keep(y);Pu(y,-.75,.03,2.3,1.15);const w=NK.glow('#fff0a0',3,.1);add(w,0,1.1,3.3);await Os([0,.9,3.6],1.8,'ながく おさえて、|おうえん しよう！§長くおさえて、|応援しよう！',v=>{w.material.opacity=.1+.9*v;w.scale.setScalar(3+1.5*v)});
sfx('chime');L9('herik','#f8e8a0',.3);Ba(0,1.4,3.5,90,['#ffe27a','#fff','#f0b030'],3);await Aw('kinme',-.45,3.3,.1,.76);await Aw('gin',.55,3.3,-.1,.78);L9('herik',null,1);tween(1,v=>w.material.opacity=1-v);
await say('gin',"たてごとと ゆみを\nわたしに！§竪琴と弓を\nわたしに！",{f:'hunt',k:'big'});
await say('kinme',"わたしは もりと\nどうぶつを まもるわ。§わたしは森と\n動物を守るわ。",{f:'happy'});
for(let i=0;i<7;i++)Pu(B.hana8(['#ffd040','#fff8d0','#f0b030'][i%3],1.1),-2.1+.7*i,.03,4.2,1.1,i*.06);
await read("いわだらけの しまは、\nきんいろの はなで\nいっぱいに なりました。§岩だらけの島は、\n金色の花で\nいっぱいになりました。");
await say('kijishiro',"ゆうき だして、\nよかったあ……！§勇気出して、\nよかったあ……！",{f:'sad',k:'big'});
}}]});

/* ── 第34章 ── */
NK.SHO({no:34,t:"ヘルメスの うしどろぼう§ヘルメスの牛どろぼう",nm:{shiro:"マイア",tare:"ヘルメス",gin:"アポロン"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('shiro','sere',HM.IS.sere);HM.kigae('tare','herm',HM.IS.herm);HM.kigae('gin','apo',HM.IS.apo);},music:MU,Q:[["だい1もん。\nヘルメスは、うまれた ひの\nひるに なにを した？§第1問。\nヘルメスは、生まれた日の\n昼に何をした？",["たてごとを ひいた§竪琴をひいた","ねて いた§寝ていた","うみを およいだ§海を泳いだ"],0,"せいかい！ あさ うまれて、ひるには えんそう、\nよるには うしどろぼう！§正解！朝生まれて、昼には演奏、\n夜には牛どろぼう！"],["だい2もん。\nうしを つれだす とき、\nどんな くふうを した？§第2問。\n牛を連れ出す時、\nどんな工夫をした？",["くつを はかせた§靴をはかせた","うしろむきに あるかせた§後ろ向きに歩かせた","そらを とばせた§空を飛ばせた"],1,"せいかい！ あしあとが ぎゃくに なって、\nアポロンは おおこまり。§正解！足跡が逆になって、\nアポロンは大困り。"],["だい3もん。\nアポロンは、うしの かわりに\nなにを もらった？§第3問。\nアポロンは、牛の代わりに\n何をもらった？",["くつ§靴","つぼ","たてごと§竪琴"],2,"せいかい！ それから アポロンは\nおんがくの かみに なったんだ。§正解！それからアポロンは\n音楽の神になったんだ。"]],
R:{d:['ヘルメスの ',['牛','うし'],'どろぼう'],w:'むかしの うた「ヘルメスさんか」§昔の歌『ヘルメス讃歌』',i:"あさ うまれた ヘルメスは、ひるには かめの こうらで たてごとを つくり、よるには アポロンの うしを ぬすんだ。ゼウスの まえで しょうじきに みとめ、たてごとを おくって なかなおりした。§朝生まれたヘルメスは、昼には亀の甲羅で竪琴を作り、夜にはアポロンの牛を盗んだ。ゼウスの前で正直に認め、竪琴を贈って仲直りした。",s:KOTO,L:["もとの うたでは、いきた かめを つかい、うしも 2とう りょうりする。この えほんでは やわらげた。§元の歌では、生きた亀を使い、牛も2頭料理する。この絵本ではやわらげた。","ヘルメスは、たびびと、しょうにん、そして どろぼうの かみでも ある。§ヘルメスは、旅人、商人、そして泥棒の神でもある。","ぬすんだ うしは 50とうと うたに ある。§盗んだ牛は50頭と歌にある。"]},G:{n:"たてごとを ひこう§竪琴をひこう"},P:[
{n:"うまれた ての あかちゃん§生まれたての赤ちゃん",async f(){
await enter('horaana',[['shiro',-1.1,2.8,.3,0,.86]]);
L9('hikari','#2a1c14',0);const a=await De(B.akago(1.1,'#8a8a92','#fff','#c8e0f0'),.9,.05,3.7,1.1);
await say('shiro',"あさ うまれた ばかりの\nヘルメス。よく ねて いるわ。§朝生まれたばかりの\nヘルメス。よく寝ているわ。",{f:'happy'});
await read("……すやすや。§……すやすや。");
await Ta([.9,.4,3.8],2,'あかちゃんを さわると……。§赤ちゃんをさわると……。',async i=>{sfx(i?'boing':'purr',.5);await tween(.4,v=>a.rotation.z=.2*S(v*PI*3));if(i===1){a.visible=false;Ba(.9,.6,3.8,20);await Aw('tare',.9,3.5,-.2,.56)}});
await say('tare',"（おかあさん、ねたな。\nよーし、ぼうけんだ！）§（お母さん、寝たな。\nよーし、冒険だ！）",{f:'happy',k:'omou'});
}},
{n:"かめの こうら§亀の甲羅",async f(){
await enter('herikon',[['tare',-.9,2.9,.3,0,.62]]);
const k=new T.Group();const d=me(new T.SphereGeometry(.34,24,14,0,7,0,PI/2),'#8a7a3a',k,0,.02,0);d.scale.y=.75;for(let i=0;i<6;i++)me(new T.SphereGeometry(.08,10,6),'#6a5a28',k,.19*Co(i*PI/3),.19,.19*S(i*PI/3)).scale.y=.5;me(new T.SphereGeometry(.09,10,6),'#6a5a28',k,0,.26,0).scale.y=.4;HM.keep(k);await De(k,.6,.03,3.9,1.2);
await say('tare',"あっ、かめの こうら！\nからっぽだ。\n……いい こと かんがえた！§あっ、亀の甲羅！\n空っぽだ。\n……いいこと考えた！",{f:'wide'});
await Ta([.6,.4,4.0],3,'こうらを さわって、|がっきを つくろう！§甲羅をさわって、|楽器を作ろう！',async i=>{sfx(['gon','ribbon','koto'][i],4);Ba(.6,.5,4.1,14);await read(br(['あしの くきを とおして……。§アシの茎を通して……。','かわを はって……。§皮を張って……。','7ほんの いとを はる！§7本の糸を張る！'][i]));if(i===2){k.visible=false;Pu(B.tategoto(1.2),.6,.03,3.9,1.2)}});
await read("せかいで はじめての\nたてごとが できました。\nまだ、おひるです。§世界で初めての\n竪琴ができました。\nまだ、お昼です。");
for(let i=0;i<7;i++){sfx('koto',i*2);await wait(.12)}hop('tare',.3);
}},
{n:"うしろむきの うし§後ろ向きの牛",async f(){
await enter('hosora9',[['tare',1.9,3.2,-.5,0,.56]]);
await read("よる。アポロンの まきばに、\nちいさな かげが……。§夜。アポロンの牧場に、\n小さな影が……。");
await say('tare',"（あしあとで ばれちゃう。\n……そうだ、うしろむきに\nあるかせよう！）§（足跡でばれちゃう。\n……そうだ、後ろ向きに\n歩かせよう！）",{f:'hunt',k:'omou'});
const U=[-1.5,-.5,.5].map((x,i)=>{const o=Pu(B.ushi8(.85),x,.03,3.5+.2*(i%2),.85,i*.1);return o});await wait(.5);
await Hi('right',[-.5,.8,3.9],'ゆびを みぎへ うごかして、|うしを うしろむきに ひこう！§指を右へ動かして、|牛を後ろ向きに引こう！',v=>U.forEach((o,i)=>{o.position.x=-1.5+i+1.6*v;o.position.y=.03+.05*Math.abs(S(v*20+i))}),{len:.6,sp:.24,sfx:'soft',n:8});
await read("モォ？§モォ？");
await say('tare',"しーっ！§しーっ！",{f:'happy'});
await read("50とうの うしを、\nこっそり つれて いきました。§50頭の牛を、\nこっそり連れて行きました。");
}},
{n:"しらないよ§知らないよ",async f(){
await enter('horaana',[['gin',1.3,2.8,-.3,0,.88],['shiro',-1.6,3.1,.4,0,.74],['tare',-.3,3.3,.1,0,.54]]);
L9('hikari','#2a1c14',0);
await say('gin',"わたしの うしを かえせ！§わたしの牛を返せ！",{f:'angry'});
await say('tare',"すやすや……。\nぼく、きのう うまれた\nあかちゃん だよ？§すやすや……。\nぼく、昨日生まれた\n赤ちゃんだよ？",{f:'sleep'});
await say('shiro',"この こは、ずっと\nゆりかごに いましたよ。§この子は、ずっと\nゆりかごにいましたよ。",{f:'flat'});
await Ta([-.3,.6,3.6],3,'ヘルメスを つついて みよう。§ヘルメスをつついてみよう。',async i=>{sfx('boing');await tween(.3,v=>c.tare.tiltG.rotation.z=.15*S(v*PI*2));c.tare.face(['sleep','flat','wide'][i])});
await say('tare',"うし？ うしって なに？\nなまえしか しらないなあ。§牛？牛って何？\n名前しか知らないなあ。",{f:'wide'});
await say('gin',"あかちゃんは、そんなに\nしゃべらない。§赤ちゃんは、そんなに\nしゃべらない。",{f:'flat'});
}},
{n:"たてごとの おくりもの§竪琴の贈り物",async f(){
await enter('orympo',[['boss',0,2.6,0,0,.84],['tare',-1.3,3.1,.4,0,.58],['gin',1.4,2.9,-.4,0,.84]]);
await say('gin',"おとうさま、こいつが\nはんにんです！§お父さま、こいつが\n犯人です！",{f:'angry'});
await say('tare',"ぼくが うそつきの\nかおに みえる？§ぼくが嘘つきの\n顔に見える？",{f:'happy'});
await say('boss',"ぶっ……わっはっは！！\nうまれて 1にちで、ようやるわ！\nほら、うしを かえしたり。§ぶっ……わっはっは！！\n生まれて1日で、ようやるわ！\nほら、牛を返したり。",{f:'happy'});
await say('tare',"……はい。ごめんなさい。\nおわびに、これを あげる。§……はい。ごめんなさい。\nおわびに、これをあげる。",{f:'sad'});
const h=await De(B.tategoto(.95),.05,.03,4.2,.95);await Ta([0,.6,4.1],3,'たてごとを ならそう！§竪琴を鳴らそう！',async i=>{for(let j=0;j<4;j++){sfx('koto',i*3+j*2);await wait(.12)}Ba(0,1,4.1,16);c.gin.face(['wide','normal','happy'][i])});
await say('gin',"なんて すてきな おとだ！\nうしは ぜんぶ あげるから、\nこれを わたしに！§何てすてきな音だ！\n牛は全部あげるから、\nこれをわたしに！",{f:'happy',k:'big'});
await read("こうして ふたりは なかよしに。\nヘルメスは かみがみの つかいに\nなりました。§こうして二人は仲良しに。\nヘルメスは神々の使いに\nなりました。");
}}]});

/* ── 第35章 ── */
NK.SHO({no:35,t:"ヘパイストスの かえりみち§ヘパイストスの帰り道",nm:{usumike:"ヘラ",ushi:"ヘパイストス",lilac:"テティス",siam:"エウリュノメ",hyou:"アレス",ginge:"ディオニュソス",cream:"アプロディテ"},kigae:k=>{HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('ushi','hepa',HM.IS.hepa);HM.kigae('lilac','pose',HM.IS.pose);HM.kigae('siam','styx',HM.IS.styx);HM.kigae('hyou','ares',HM.IS.ares);HM.kigae('ginge','dio',HM.IS.dio);HM.kigae('cream','aphro',HM.IS.aphro);},music:MU,Q:[["だい1もん。\nヘパイストスを たすけたのは？§第1問。\nヘパイストスを助けたのは？",["テティスと エウリュノメ§テティスとエウリュノメ","ゼウスと アレス§ゼウスとアレス","キュクロプス"],0,"せいかい！ うみの ほらあなで 9ねん、\nものづくりを したんだ。§正解！海のほら穴で9年、\nものづくりをしたんだ。"],["だい2もん。\nきんの いすに すわった\nヘラは どう なった？§第2問。\n金の椅子に座った\nヘラはどうなった？",["ちいさく なった§小さくなった","たてなく なった§立てなくなった","ねむった§眠った"],1,"せいかい！ みえない くさりの\nしかけだったんだ。§正解！見えない鎖の\n仕掛けだったんだ。"],["だい3もん。\nヘパイストスを つれて かえったのは？§第3問。\nヘパイストスを連れて帰ったのは？",["アレス","ヘルメス","ディオニュソス"],2,"せいかい！ ちからでは なく、たのしい\nおしゃべりで つれて きたよ。§正解！力ではなく、楽しい\nおしゃべりで連れてきたよ。"]],
R:{d:['ヘパイストスの ',['帰','かえ'],'り',['道','みち']],w:'ホメロスの し「イリアス」、むかしの つぼの え など§ホメロスの詩『イリアス』、昔のつぼの絵など',i:"あしの わるい ヘパイストスは、てんから おとされたが、うみの めがみたちに そだてられ、すばらしい かじやに なった。のちに ディオニュソスに さそわれて オリュンポスへ もどり、かみがみに むかえられた。§足の悪いヘパイストスは、天から落とされたが、海の女神たちに育てられ、素晴らしい鍛冶屋になった。のちにディオニュソスに誘われてオリュンポスへ戻り、神々に迎えられた。",s:KOTO,L:["おとした ひとは、「イリアス」の なかでも ヘラの ばあいと ゼウスの ばあいの ふたとおり ある。§落とした人は、『イリアス』の中でもヘラの場合とゼウスの場合の二通りある。","もとの はなしでは、ディオニュソスは ぶどうしゅで よわせて つれて かえる。この えほんでは やわらげた。§元の話では、ディオニュソスはぶどう酒で酔わせて連れて帰る。この絵本ではやわらげた。","ロバに のって かえる すがたは、むかしの ギリシャの つぼに なんども えがかれた。§ロバに乗って帰る姿は、昔のギリシャのつぼに何度も描かれた。","からだの ちがいを わるく いうのは、むかしの はなしでも かなしい こと。いまなら ゆるされない。§体の違いを悪く言うのは、昔の話でも悲しいこと。今なら許されない。"]},G:{n:"もようを ほろう§模様を彫ろう"},P:[
{n:"てんから おちる§天から落ちる",async f(){
await enter('akebono',[]);
const a=B.akago(1.0,'#f4f0ea','#fff','#c8a080');add(a,-.4,3.3,2.6);
await read("あしの わるい あかちゃんが\nうまれました。ヘパイストスです。§足の悪い赤ちゃんが\n生まれました。ヘパイストスです。");
await read("ヘラは それを はずかしく おもい、\nてんから おとして しまいました。§ヘラはそれを恥ずかしく思い、\n天から落としてしまいました。");
await Hi('down',[-.2,1.8,3.0],'ゆびを したへ……。|そっと うけとめよう。§指を下へ……。|そっと受けとめよう。',v=>{a.position.set(-.4+.4*v,3.3-2.8*v,2.6+.8*v);a.rotation.z=.3*S(v*9)*(1-v)},{sfx:'soft',n:4});
splash(0,3.5,1.2);await Aw('lilac',-1.2,3.0,.4,.80);await Aw('siam',1.2,3.0,-.4,.80);
await say('lilac',"まあ、ちいさな こ！\nだいじょうぶよ。\nもう こわくないわ。§まあ、小さな子！\n大丈夫よ。\nもうこわくないわ。",{f:'sad'});
}},
{n:"うみの ほらあなで§海のほら穴で",async f(){
await enter('umisoko',[['ushi',0,2.8,0,0,.84],['lilac',-1.6,3.1,.4,0,.74],['siam',1.6,3.1,-.4,0,.74]]);
await read("テティスと エウリュノメは、\n9ねんの あいだ、ヘパイストスを\nたいせつに そだてました。§テティスとエウリュノメは、\n9年の間、ヘパイストスを\n大切に育てました。");
const k=await De(B.kanatoko(1.2),0,.03,4.0,1.2);
await Ta([0,.6,4.1],3,'かなとこを さわって、|つくって みよう！§かなとこをさわって、|作ってみよう！',async i=>{for(let j=0;j<2;j++){sfx('clang');Ba(0,.7,4.2,12,['#ffe04a','#fff']);await wait(.2)}await read(br(['かみかざり！§髪飾り！','ブローチ！§ブローチ！','はなの かたちの くびかざり！§花の形の首飾り！'][i]))});
await say('lilac',"なんて きれいなの！\nあなたの ては、まほうの てね。§何てきれいなの！\nあなたの手は、魔法の手ね。",{f:'happy',k:'big'});
await say('ushi',"……ぼくの つくった もので、\nよろこんで くれる ひとが いる。§……ぼくの作った物で、\n喜んでくれる人がいる。",{f:'sad'});
}},
{n:"きんの いす§金の椅子",async f(){
await enter('orympo',[['usumike',1.4,2.9,-.3,0,.84],['boss',-1.8,3.1,.4,0,.74]]);
await read("ある ひ、ヘラの もとに\nうつくしい きんの いすが\nとどきました。§ある日、ヘラの元に\n美しい金の椅子が\n届きました。");
const i9=B.isu9(1.25);await De(i9,0,.03,2.0,1.25);
await say('usumike',"まあ、すてき！\nだれからかしら？§まあ、すてき！\nだれからかしら？",{f:'happy'});
await Hi('left',[.7,1.0,3.4],'ゆびを ひだりへ うごかして、|すわらせて みよう。§指を左へ動かして、|座らせてみよう。',v=>c.usumike.root.position.set(1.4-1.4*v,.55*Math.max(0,v*2-1),2.9-.65*v));
sfx('clang');Ba(0,1.1,2.6,30,['#c8ccd4','#fff']);
await say('usumike',"た、たてない！！§た、立てない！！",{f:'shock',k:'big'});
await say('boss',"みえへん くさりや！\nこんなん つくれるのは……§見えへん鎖や！\nこんなん作れるのは……",{f:'wide'});
await say('usumike',"……ヘパイストス。§……ヘパイストス。",{f:'sad'});
}},
{n:"おむかえ§お迎え",async f(){
await enter('iwayama',[['ushi',1.2,2.9,-.3,0,.84],['hyou',-1.5,2.9,.4,0,.84]]);
await say('hyou',"おい！ かえって こい！\nちからずくでも つれてくぞ！§おい！帰って来い！\n力ずくでも連れてくぞ！",{f:'angry',k:'big'});
await say('ushi',"ぼくに、かえる いえは ない。§ぼくに、帰る家はない。",{f:'angry'});
await Ha('left',2,[0,1.0,3.7],'ゆびを ひだりへ はらって、|ひばなで おいかえせ！§指を左へ払って、|火花で追い返せ！',async i=>{sfx('boom');Ba(-.4,1,3.6,40,['#ffb040','#fff','#e05030']);c.hyou.face('shock')});
await kieru('hyou');await Aw('ginge',-1.3,3.0,.4,.82);
await say('ginge',"やあ〜。ぶどうの のみもの、\nもって きたよ〜。\nおしゃべり しよ〜。§やあ〜。ぶどうの飲み物、\n持ってきたよ〜。\nおしゃべりしよ〜。",{f:'happy'});
await say('ushi',"……おこらないのか？§……怒らないのか？",{f:'wide'});
const t2=await De(B.tsubo(.8,'#8a4aa8'),0,.03,4.1,.8);await Ta([0,.5,4.1],3,'つぼを さわって、|かんぱい しよう！§つぼをさわって、|乾杯しよう！',async i=>{sfx('ting',i*4);Ba(0,.9,4.2,16,['#b888d0','#fff']);hop(i%2?'ushi':'ginge',.2);c.ushi.face(['flat','normal','happy'][i])});
await say('ginge',"ねえ。きみの つくった もの、\nみんな すごいって いってるよ〜。\nいっしょに かえろ〜。§ねえ。きみの作った物、\nみんなすごいって言ってるよ〜。\n一緒に帰ろ〜。",{f:'normal'});
}},
{n:"おかえり§お帰り",async f(){
await enter('orympo',[['ushi',-1.3,2.9,.4,0,.84],['ginge',-2.2,3.2,.5,0,.68],['usumike',1.0,2.7,-.3,0,.82],['boss',2.1,3.1,-.5,0,.68]]);
await say('usumike',"ヘパイストス……。\nひどい ことを して、\nほんとうに ごめんなさい。§ヘパイストス……。\nひどいことをして、\n本当にごめんなさい。",{f:'sad'});
await say('ushi',"……ずっと、その ことばが\nききたかった。§……ずっと、その言葉が\n聞きたかった。",{f:'sad'});
await Ta([0,1.0,3.5],2,'ふたりの あいだを さわろう。§二人の間をさわろう。',async i=>{sfx(i?'clang':'heart',1);Ba(.4,1.1,3.4,24,['#f8a8b8','#fff','#ffe27a']);await tween(.4,v=>{c.ushi.root.position.x=-1.3+.3*(i+v)})});
await read("くさりは はずれ、\nヘパイストスは オリュンポスの\nかじやさんに なりました。§鎖は外れ、\nヘパイストスはオリュンポスの\n鍛冶屋さんになりました。");
await Mo([P8([B.isu9(.55),0,0]),B.tate(.95,'#3a6ab8'),B.hoko(.75)],'つくった ものを みよう。§作った物を見よう。',['かみがみの いす。|みんなの ぶんを つくりました。§神々の椅子。|みんなの分を作りました。','えいゆう アキレウスの たて。|せかいの すべてが ほられています。§英雄アキレウスの盾。|世界の全てが彫られています。','かみがみの どうぐは、|ほとんど かれの さくひん！§神々の道具は、|ほとんど彼の作品！']);
await say('ushi',"ここが、ぼくの\nしごとばだ！§ここが、ぼくの\n仕事場だ！",{f:'happy',k:'big'});
}}]});

/* ── 第36章 ── */
NK.SHO({no:36,t:"オリュンポスの かみがみ§オリュンポスの神々",nm:{usumike:"ヘラ",saba:"ポセイドン",gin:"アポロン",kinme:"アルテミス",tare:"ヘルメス",hyou:"アレス",ushi:"ヘパイストス",ginge:"ディオニュソス",siam:"アテナ",lilac:"アプロディテ",cream:"ヘスティア",koge:"デメテル",kemuri:"ハデス"},kigae:k=>{if([3,4,9].includes(k))HM.kigae('boss','zeusO',HM.IS.zeusO);if([0,1,2].includes(k))HM.kigae('boss','zeusO',HM.IS.zeusO);HM.kigae('usumike','hera',HM.IS.hera);HM.kigae('saba','pose',HM.IS.pose);HM.kigae('gin','apo',HM.IS.apo);HM.kigae('kinme','arte',HM.IS.arte);HM.kigae('tare','herm',HM.IS.herm);HM.kigae('hyou','ares',HM.IS.ares);HM.kigae('ushi','hepa',HM.IS.hepa);HM.kigae('ginge','dio',HM.IS.dio);HM.kigae('siam','athe',HM.IS.athe);HM.kigae('lilac','aphro',HM.IS.aphro);HM.kigae('cream','hesu',HM.IS.hesu);HM.kigae('koge','deme',HM.IS.deme);HM.kigae('kemuri','hades',HM.IS.hades);},music:MU,Q:[["だい1もん。\nアポロンと アルテミスは？§第1問。\nアポロンとアルテミスは？",["おやこ§親子","ふうふ§夫婦","ふたご§双子"],2,"せいかい！ レトの こどもで、\nたいようのような アポロンと、\nかりの アルテミスだよ。§正解！レトの子どもで、\n光の神アポロンと、\n狩りの女神アルテミスだよ。"],["だい2もん。\nはねの ついた くつで\nはしる かみは？§第2問。\n羽のついた靴で\n走る神は？",["ヘルメス","アレス","ヘパイストス"],0,"せいかい！ かみがみの でんれいや、\nたびびとを まもる かみだよ。§正解！神々の伝令で、\n旅人を守る神だよ。"],["だい3もん。\n「しんとうき」を うたったのは？§第3問。\n『神統記』を歌ったのは？",["ホメロス","ヘシオドス","カリオペ"],1,"せいかい！ ひつじかいの ヘシオドスだね。\n36しょう、よく よんだね！§正解！羊飼いのヘシオドスだね。\n36章、よく読んだね！"]],
R:{d:['オリュンポスの ',['神々','かみがみ']],w:SHI,i:"ゼウスの こどもたち、アポロン、アルテミス、ヘルメス、アレス、ヘパイストス、ディオニュソスが くわわり、オリュンポスは にぎやかに なった。ヘシオドスの うたは、かみがみの かぞくの ものがたりを いまに つたえて いる。§ゼウスの子どもたち、アポロン、アルテミス、ヘルメス、アレス、ヘパイストス、ディオニュソスが加わり、オリュンポスはにぎやかになった。ヘシオドスの歌は、神々の家族の物語を今に伝えている。",s:KOTO,L:["しゅような 12にんの かみを「オリュンポス 12しん」と よぶ。だれが はいるかは、じだいや ばしょで すこし ちがう。§主要な12人の神を「オリュンポス十二神」と呼ぶ。だれが入るかは、時代や場所で少し違う。","わくせいの なまえは、ローマでの かみがみの なまえ。マーズ（アレス）、マーキュリー（ヘルメス）など。§惑星の名前は、ローマでの神々の名前。マーズ（アレス）、マーキュリー（ヘルメス）など。","ヘラクレスは しごとを やりとげた あと、かみに なり、せいしゅんの めがみ ヘベと けっこんした。§ヘラクレスは仕事をやり遂げた後、神になり、青春の女神ヘベと結婚した。","「しんとうき」の さいごは、つぎの しに つづく かたちで おわって いる。§『神統記』の最後は、次の詩に続く形で終わっている。"]},G:{n:"しんとうき そうまとめ§神統記 総まとめ"},P:[
{n:"ふたごの ひかり§双子の光",async f(){
await enter('hanano',[['gin',-1.0,2.9,.3,0,.86],['kinme',1.0,2.9,-.3,0,.84]]);
await say('gin',"アポロンだ。\nおんがくと、うらないと、\nひかりの かみさ。§アポロンだ。\n音楽と、占いと、\n光の神さ。",{f:'happy'});
await say('kinme',"アルテミスよ。\nもりと どうぶつと、\nかりの めがみ。§アルテミスよ。\n森と動物と、\n狩りの女神。",{f:'happy'});
const h=B.tategoto(1.15);Pu(h,-1.0,.03,4.15,1.15);const s=B.shika(.95);Pu(s,1.1,.03,4.1,.95,.1);await wait(.5);
await ten8([h,s],ato('すきな ものを さわろう。§好きなものをさわろう。','つ','つ'),async(p,i)=>{if(!p.i){for(let j=0;j<5;j++){sfx('koto',j*2);await wait(.14)}Ba(-1,.9,4.2,16);hop('gin',.25)}else{sfx('boing');Ba(1.1,.8,4.2,16,['#8ac06a','#fff']);hop('kinme',.25)}});
await say('kinme',"おにいさま、また\nじぶんの うたに\nききほれてる。§お兄さま、また\n自分の歌に\n聞きほれてる。",{f:'flat'});
}},
{n:"にぎやかな きょうだい§にぎやかなきょうだい",async f(){
await enter('orympo',[['tare',-1.8,3.2,.4,0,.56],['hyou',-.65,2.8,.2,0,.80],['ushi',.65,2.8,-.2,0,.80],['ginge',1.8,3.1,-.4,0,.76]]);
const N=['tare','hyou','ushi','ginge'];await ten8(N.map(n=>()=>c[n].headPos(.1)),ato('かみさまを さわろう。§神様をさわろう。','にん','人'),async(p,i)=>{const n=N[p.i];hop(n,.3);Ba(c[n].root.position.x,1.3,3.3,14);await say(n,br(['ヘルメス！ はねの くつで|びゅーんと でんれい！§ヘルメス！羽の靴で|びゅーんと伝令！','アレスだ！ たたかいの かみ！|……ちゅうしゃは にがて。§アレスだ！戦いの神！|……注射は苦手。','ヘパイストス。かじと|ものづくりなら まかせろ。§ヘパイストス。鍛冶と|ものづくりなら任せろ。','ディオニュソス〜。|ブドウと おしばいの|かみさま だよ〜。§ディオニュソス〜。|ブドウとお芝居の|神様だよ〜。'][p.i]),{f:'happy'})});
await say('ginge',"つまり、この おしばいも\nぼくの たんとう だね〜。§つまり、このお芝居も\nぼくの担当だね〜。",{f:'happy'});
}},
{n:"ゼウスの しょくたく§ゼウスの食卓",async f(){
await enter('orympo',[['boss',0,2.5,0,0,.84],['usumike',-1.05,2.7,.2,0,.72],['saba',1.05,2.7,-.2,0,.72],['koge',-1.95,3.0,.4,0,.68],['siam',1.95,3.0,-.4,0,.68],['cream',-.6,3.5,.1,0,.52],['lilac',.65,3.5,-.1,0,.66]]);
await say('boss',"きょうは みんなで\nごはんや！\nのみこむのは なしやで！§今日はみんなで\nごはんや！\n飲みこむのはなしやで！",{f:'happy'});
await Mo([B.sakana?P8([B.sakana('kin',.62),0,.25]):0,B.zakuro(1),B.tsubo(.8,'#f0c450')],'ごちそうを くばろう！§ごちそうを配ろう！',['おおきな さかな！|……まるのみ きんし。§大きな魚！|……丸飲み禁止。','ザクロ。|「つぶの かずは かぞえてね」§ザクロ。|「粒の数は数えてね」','ネクタルで かんぱい！§ネクタルで乾杯！'],{g:1.4,z:4.35});
await say('usumike',"けんかも するけれど、\nかぞくって いいものね。§けんかもするけれど、\n家族っていいものね。",{f:'happy'});
mina(['boss','usumike','saba','koge','siam','cream','lilac'],'happy',.3);sfx('hakushu',2);Ba(0,1.8,3,60);
}},
{n:"かぞくの き§家族の木",async f(){
await enter('shinden10',[['sabi',0,2.9,0,0,.84]]);
await say('sabi',"カオスから オリュンポスまで。\n「しんとう」とは、かみがみの\nかぞくの つながりの ことじゃ。§カオスからオリュンポスまで。\n「神統」とは、神々の\n家族のつながりのことじゃ。",{f:'normal'});
await keizu([['カオス',['#2a2244'],520,75,'いちばん はじめの すきま。§一番はじめのすき間。'],['ガイア',['#f0e4d4','#c87a3a'],360,190,'だいち。みんなの おばあちゃん。§大地。みんなのおばあちゃん。'],['ウラノス',['#2a2228'],680,190,'ほしの そら。§星の空。'],['クロノス',['#e09a50'],360,320,'まるのみの おうさま。§丸飲みの王様。'],['レア',['#f8f4ee'],680,320],['ゼウス',['#7a6a50'],520,445,'いまの かみがみの おう。§今の神々の王。'],['アテナ',['#f4ecdc','#8a6a54'],340,565,'ちえと まもりの めがみ。§知恵と守りの女神。'],['アポロン',['#c9ccd2'],700,565,'おんがくと ひかりの かみ。§音楽と光の神。']],[[0,1],[1,2],[1,3],[2,4],[3,4],[3,5],[4,5],[5,6],[5,7]],'ながい ながい かぞくを たどろう。\n（あと {n}にん）§長い長い家族をたどろう。\n（あと{n}人）');
await say('sabi',"ぜんぶ であったな。\nよく ここまで よんで\nくれた。§全部出会ったな。\nよくここまで読んで\nくれた。",{f:'happy'});
}},
{n:"うたは つづく§歌は続く",async f(){
await enter('herikonyo',[['sabi',-1.3,3.0,.4,0,.86],['siam',.8,2.8,-.2,0,.82],['lilac',1.7,3.0,-.4,0,.74]]);
HM.kigae('siam');HM.kigae('lilac');c.siam.update(0);X.NM.siam='カリオペ';X.NM.lilac='クレイオ';
await say('siam',"ヘシオドス。\nすてきな うたに なりましたね。§ヘシオドス。\nすてきな歌になりましたね。",{f:'happy'});
await say('sabi',"めがみさまの おかげですじゃ。§女神さまのおかげですじゃ。",{f:'happy'});
const A=[...Array(9)].map((_,i)=>{const a=PI*(.92-.84*i/8),o=B.hoshi9(.17);deru(o,Co(a)*2.15,1.6+S(a)*1.55,2.3,1,i*.05);o.tomosu(.25);return o});await wait(.7);
await Ta([0,2.4,2.5],3,'ほしを さわって、|うたを そらへ とどけよう！§星をさわって、|歌を空へ届けよう！',async i=>{for(let j=0;j<3;j++){const o=A[i*3+j];sfx('koto',i*3+j);tween(.4,v=>o.tomosu(.25+.75*v));Ba(o.position.x,o.position.y,2.5,10,['#fff0a0','#fff']);await wait(.15)}});
await say('siam',"ひとが かたりつぐ かぎり、\nかみがみの ものがたりは\nおわりません。§人が語り継ぐ限り、\n神々の物語は\n終わりません。",{f:'normal'});
await say('sabi',"さあ、つぎは あなたが\nだれかに かたる ばんじゃ！§さあ、次はあなたが\nだれかに語る番じゃ！",{f:'happy',k:'big'});
}}]});
NK.KO.owari();
}
