/* 散文のエッダ 第3幕 */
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
/* ── 第16章 ── */
NK.SHO({no:16,t:"ロキと 三にんの こども§ロキと三人の子ども",nm:{chatora:"ロキ",kemuri:"ヘル",kuro:"オーディン",saba:"テュール",hachi:"ガングレリ"},kigae:k=>{},music:MU,Q:[["だい1もん。\nロキは どんな かみ？§第1問。\nロキはどんな神？",["まじめで しずか§真面目で静か","うつくしくて いたずらずき§美しくていたずら好き","ねて ばかり§寝てばかり"],1,"せいかい！\nずるがしこくて、\nきが かわりやすいんだ。§正解！\nずる賢くて、\n気が変わりやすいんだ。"],["だい2もん。\nヨルムンガンドは どこに\nいる？§第2問。\nヨルムンガンドはどこに\nいる？",["せかいを かこむ うみ§世界を囲む海","きの うえ§木の上","オーディンの ポケット§オーディンのポケット"],0,"せいかい！\nおおきく なって、じぶんの\nしっぽを くわえて いるよ。§正解！\n大きくなって、自分の\nしっぽをくわえているよ。"],["だい3もん。\nヘルは なにの くにの\nおんなおう？§第3問。\nヘルは何の国の\n女王？",["はなの くに§花の国","ひの くに§火の国","なくなった ひとの くに§亡くなった人の国"],2,"せいかい！\nはんぶんは はだいろ、はんぶんは\nあおい すがたなんだ。§正解！\n半分は肌色、半分は\n青い姿なんだ。"]],
R:{d:['ロキと　',['三人','さんにん'],'の　',['子','こ'],'ども'],w:SHI,i:"ロキは きょじんの うまれで、かみがみと くらす いたずらずき。きょじんの アングルボザとの あいだに、オオカミの フェンリル、うみへびの ヨルムンガンド、はんぶん あおい ヘルが うまれた。わざわいを おそれた オーディンは、へびを うみへ、ヘルを しの くにへ おくる。§ロキは巨人の生まれで、神々と暮らすいたずら好き。巨人のアングルボザとの間に、オオカミのフェンリル、海蛇のヨルムンガンド、半分青いヘルが生まれた。災いを恐れたオーディンは、蛇を海へ、ヘルを死の国へ送る。",s:KOTO,L:["ロキは かみがみを こまらせも するが、ちえで なんども たすけて いる。§ロキは神々を困らせもするが、知恵で何度も助けている。","えいごの「ヘル（じごく）」は、ヘルの なまえと おなじ もとの ことばから きて いる。§英語の「ヘル（地獄）」は、ヘルの名前と同じ元の言葉から来ている。","ヘルの くには ばつの ばしょでは なく、びょうきや としを とって なくなった ひとが いく ところと かかれて いる。§ヘルの国は罰の場所ではなく、病気や年をとって亡くなった人が行く所と書かれている。"]},G:{n:"せかいを ぐるり§世界をぐるり"},P:[
{n:"いたずらの かみ§いたずらの神",async f(){
await enter('sal',[['chatora',0,2.7,0,0,.94],['hachi',-1.8,3.3,.5,0,.66]]);
await say('chatora',"わいが ロキや！\nいちばん かっこええ かみやで。§わいがロキや！\n一番かっこええ神やで。",{f:'happy'});
await Ta([0,1.0,3.4],3,'ロキを さわって みよう。§ロキをさわってみよう。',async i=>{sfx('pop');const o=[()=>B.taka(.9),()=>B.sakana('gin',1.1),()=>B.uma(.7,{c:'#f0a060',m:'#fff0d0'})][i]();c.chatora.on=false;Ba(0,.9,3.2,30,['#a0f060','#fff']);add(o,0,i===1?.6:.05,2.9);await wait(.7);o.visible=false;c.chatora.on=true;Ba(0,.9,3.2,20,['#a0f060','#fff'])});
await say('chatora',"とりにも、さかなにも、うまにも\nなれるねん。\nうまは……まあ、ええわ。§鳥にも、魚にも、馬にも\nなれるねん。\n馬は……まあ、ええわ。",{f:'flat'});
}},
{n:"三にんの こども§三人の子ども",async f(){
await enter('morin',[['kemuri',1.2,2.7,-.3,0,.84],['chatora',-.9,2.7,.2,0,.84]]);
await say('chatora',"わいの こどもたちや。\nかわいいやろ？§わいの子どもたちや。\nかわいいやろ？",{f:'happy'});
await Mo([B.ookami(.95),B.hebi9(1.3,'#3a7a5a'),B.himo8(.9)],'こどもたちを しらべよう。§子どもたちを調べよう。',['オオカミの フェンリル。|がぶっ。まだ ちいさい。§オオカミのフェンリル。|がぶっ。まだ小さい。','うみへびの ヨルムンガンド。|にょろ。まだ みじかい。§海蛇のヨルムンガンド。|にょろ。まだ短い。','ヘルの リボン。|「さわらないで」§ヘルのリボン。|「さわらないで」'],{x:0,z:3.9,g:1.1});
await say('kemuri',"……はじめまして。\nはんぶん、あおいです。§……初めまして。\n半分、青いです。",{f:'flat'});
}},
{n:"オーディンの しんぱい§オーディンの心配",async f(){
await enter('saly',[['kuro',0,2.6,0,0,.88],['saba',1.5,2.9,-.3,0,.80]]);
await say('kuro',"あの こたちは、いつか\nおおきな わざわいに なる。§あの子たちは、いつか\n大きな災いになる。",{f:'sad'});
await say('saba',"まだ ちいさいのに？§まだ小さいのに？",{f:'normal'});
await say('kuro',"……しって しまったのだ。\nいずみの みずを のんだ ときに。§……知ってしまったのだ。\n泉の水を飲んだ時に。",{f:'sad'});
await Os([0,1.1,3.4],1.5,'ながく おさえて、|オーディンの こころを きこう。§長くおさえて、|オーディンの心を聞こう。',v=>c.kuro.face(v>.5?'sleep':'sad'));
await say('kuro',"（こわがる ことが、わざわいを\nつくるのかも しれない。）§（怖がることが、災いを\n作るのかもしれない。）",{f:'sad',k:'omou'});
}},
{n:"ひろい うみへ§広い海へ",async f(){
await enter('numi',[]);
const y=B.yorm(.30);add(y,0,.10,3.0);
await read("へびは ふかい うみへ\nなげこまれました。§蛇は深い海へ\n投げこまれました。");
await Hi('up',[0,1.4,3.6],'ゆびを うえへ うごかすと……。§指を上へ動かすと……。',v=>{y.scale.setScalar(.30+.62*v)},{sfx:'splash',n:5,len:.5});
await read("おおきく、おおきく なって、\nせかいを ぐるりと かこみ、\nじぶんの しっぽを くわえました。§大きく、大きくなって、\n世界をぐるりと囲み、\n自分のしっぽをくわえました。");
await read("……もぐ。\nちょっと しょっぱい。§……もぐ。\nちょっとしょっぱい。");
}},
{n:"ヘルの くに§ヘルの国",async f(){
await enter('helh',[['kemuri',0,2.7,0,0,.94]]);
await say('kemuri',"ここが、わたしの くに？§ここが、わたしの国？",{f:'sad'});
await read("ヘルは、なくなった ひとたちを\nむかえる おんなおうに なりました。§ヘルは、亡くなった人たちを\n迎える女王になりました。");
await Ta([0,.8,3.6],3,'さわって、|あかりを ともして あげよう。§さわって、|明かりをともしてあげよう。',async i=>{sfx('ting',i*3);const o=B.akari(.9);o.tomosu&&o.tomosu(1);Pu(o,[-1.5,1.5,0][i],.03,[2.9,2.9,2.0][i],.9);Ba([-1.5,1.5,0][i],.8,3,14,['#a8d0ff','#fff'])});
await say('kemuri',"……すこし、あかるく なった。\nつかれた ひとが、ねむれるように\nするね。§……少し、明るくなった。\n疲れた人が、眠れるように\nするね。",{f:'happy'});
}}]});

/* ── 第17章 ── */
NK.SHO({no:17,t:"フェンリルの ひも§フェンリルのひも",nm:{saba:"テュール",kuro:"オーディン",ginge:"こびと§小人",boss:"トール",chatora:"ロキ"},kigae:k=>{},music:MU,Q:[["だい1もん。\nさいごの ひもの なまえは？§第1問。\n最後のひもの名前は？",["レーディング","グレイプニル","ドローミ"],1,"せいかい！\nきぬの リボンみたいに\nやわらかいんだ。§正解！\n絹のリボンみたいに\n柔らかいんだ。"],["だい2もん。\nひもの ざいりょうに\nないものは？§第2問。\nひもの材料に\nないものは？",["ネコの あしおと§猫の足音","さかなの いき§魚の息","きんの りんご§金のりんご"],2,"せいかい！\nネコの あしおとは つかって\nしまったから、きこえないんだ。§正解！\n猫の足音は使って\nしまったから、聞こえないんだ。"],["だい3もん。\nフェンリルの くちに てを\nいれたのは？§第3問。\nフェンリルの口に手を\n入れたのは？",["テュール","トール","フレイ"],0,"せいかい！\nゆうきの かみさまだよ。§正解！\n勇気の神様だよ。"]],
R:{d:['フェンリルのひも'],w:SHI,i:"どんどん おおきく なる オオカミ フェンリルを、かみがみは つなごうと する。てつの くさりは 2ども ちぎれた。こびとが つくった まほうの ひも グレイプニルを みて、オオカミは うたがう。テュールが くちに てを いれて やくそくし、オオカミは つながれ、テュールは みぎてを うしなう。§どんどん大きくなるオオカミのフェンリルを、神々はつなごうとする。鉄の鎖は2度もちぎれた。小人が作った魔法のひもグレイプニルを見て、オオカミは疑う。テュールが口に手を入れて約束し、オオカミはつながれ、テュールは右手を失う。",s:KOTO,L:["ざいりょうは 6つ。ネコの あしおと、おんなの ひげ、やまの ね、クマの すじ、さかなの いき、とりの つば。§材料は六つ。猫の足音、女のひげ、山の根、熊の筋、魚の息、鳥のつば。","だから この 6つは、いま この よに ないのだと かかれて いる。§だからこの六つは、今この世にないのだと書かれている。","えいごの かようび「チューズデー」は、テュール（ティウ）の ひと いう いみ。§英語の火曜日「チューズデー」は、テュール（ティウ）の日という意味。"]},G:{n:"ひもの ざいりょう さがし§ひもの材料探し"},P:[
{n:"おおきく なりすぎ§大きくなりすぎ",async f(){
await enter('asg',[['saba',-1.7,3.1,.4,0,.78]]);
const f=B.fen(.5);add(f,.5,.03,2.8);
await say('saba',"フェンリル、ごはんだぞ。\nこわがらないのは、わたしだけか。§フェンリル、ご飯だぞ。\n怖がらないのは、わたしだけか。",{f:'happy'});
await Ta([.6,.9,3.5],3,'ごはんを あげよう。§ご飯をあげよう。',async i=>{sfx('mochi');await tween(.5,v=>f.scale.setScalar(.5+.25*(i+v)),'back');Ba(1,.9,3.4,12)});
await say('saba',"……1にちごとに、\nばいに なって いないか？§……1日ごとに、\n倍になっていないか？",{f:'wide'});
}},
{n:"てつの くさり§鉄の鎖",async f(){
await enter('asg',[['kuro',-1.7,3.0,.4,0,.76],['boss',1.9,3.1,-.5,0,.72]]);
const f=Pu(B.fen(1.1),.1,.03,2.4,1.1);const K=new T.Group();for(let i=0;i<16;i++){const a=i/16*PI*2,q=me(new T.TorusGeometry(.085,.028,8,16),mt('#8a8a98',{metalness:.6,roughness:.4}),K,.85*Co(a),.10*S(a*2),.55*S(a));q.rotation.set(i%2?PI/2:0,a,0)}HM.keep(K);add(K,0,.55,2.5);
await read("てつの くさりで ためしました。§鉄の鎖で試しました。");
await Ha('right',1,[.1,1.0,3.6],'ゆびを はらって、|オオカミに ひっぱらせよう！§指を払って、|オオカミに引っぱらせよう！',async()=>{sfx('clang');await tween(.3,v=>f.b.position.x=.2*S(v*PI))});
await read("1ぽんめの くさり、\nぷちん。§1本目の鎖、\nぷちん。");
await Ha('right',1,[.1,1.0,3.6],'もう いちど！|もっと ふとい くさりだよ。§もう一度！|もっと太い鎖だよ。',async()=>{sfx('clang');await tween(.3,v=>f.b.position.x=.2*S(v*PI));K.visible=false;Ba(0,.7,3.2,50,['#c8c8d8','#fff'])});
await read("2ほんめの ふとい くさりも、\nばちーん！§2本目の太い鎖も、\nばちーん！");
await say('boss',"つっよ……。§強っ……。",{f:'wide'});
}},
{n:"ふしぎな ざいりょう§不思議な材料",async f(){
await enter('kajiN',[['ginge',0,2.8,0,0,.84]]);
await say('ginge',"ふつうじゃ ないものを\nあつめて あむんだ。§普通じゃないものを\n集めて編むんだ。",{f:'happy'});
await Ka(['ネコの\nあしおと§猫の\n足音','やまの\nね§山の\n根','さかなの\nいき§魚の\n息','とりの\nつば§鳥の\nつば'],'ざいりょうを さわろう。§材料をさわろう。',['……。§……。','ずしーん。と おもいきや、|ふわっ。§ずしーん。と思いきや、|ふわっ。','ぷくぷく。§ぷくぷく。','ぺっ。§ぺっ。'],{w:1.16,g:1.2});
await read("あと、おんなの ひとの ひげと、\nクマの すじも いれました。§あと、女の人のひげと、\n熊の筋も入れました。");
await say('ginge',"ネコが しずかに あるくのは、\nあしおとを つかっちゃったから。§猫が静かに歩くのは、\n足音を使っちゃったから。",{f:'flat'});
}},
{n:"くちの なかの て§口の中の手",async f(){
await enter('morin',[['saba',-.9,3.2,.5,0,.84],['kuro',-2.0,2.9,.5,0,.70]]);
const f=Pu(B.fen(1.15),.75,.03,2.5,1.15);f.rotation.y=PI;
await read("「その ひも、あやしいな。\nだれか、くちに てを いれて。\nうそじゃない しるしに」§「そのひも、怪しいな。\nだれか、口に手を入れて。\nうそじゃない印に」");
await read("かみがみは、かおを みあわせました。§神々は、顔を見合わせました。");
await say('saba',"……わたしが いれよう。§……わたしが入れよう。",{f:'normal'});
await Os([0,1.0,3.7],1.8,'ながく おさえて、|テュールを はげまそう……。§長くおさえて、|テュールを励まそう……。',v=>{c.saba.root.position.x=-.9+.45*v;c.saba.face(v>.5?'sleep':'normal')});
const K=new T.Mesh(new T.TorusGeometry(.62,.022,8,40),new T.MeshBasicMaterial({color:'#f8b0e0',toneMapped:false}));K.rotation.x=PI/2;K.scale.y=.6;HM.keep(K);add(K,.9,.62,2.5);sfx('sparkle');Ba(.9,.7,3.1,40,['#f8b0e0','#fff']);
await read("ひもは きれません。\nひけば ひくほど、きつく\nなりました。§ひもは切れません。\n引けば引くほど、きつく\nなりました。");
}},
{n:"のこった もの§残ったもの",async f(){
await enter('asgy',[['saba',0,2.8,0,0,.90],['boss',-1.4,3.0,.4,0,.78]]);
await say('saba',"オオカミは わらわなかった。\n……やくそくを やぶったのは、\nわたしたちだ。§オオカミは笑わなかった。\n……約束を破ったのは、\nわたしたちだ。",{f:'sad'});
await read("テュールは、みぎてを\nうしないました。§テュールは、右手を\n失いました。");
await say('boss',"……テュール。§……テュール。",{f:'sad'});
await Ta([0,1.0,3.5],3,'テュールの かたを|そっと たたこう。§テュールの肩を|そっとたたこう。',async i=>{sfx('heart',.5);c.saba.face(['sad','flat','happy'][i]);Ba(0,1.1,3.3,10,['#f8a8b8','#fff'])});
await say('saba',"だいじょうぶだ。\nひだりてで、ごはんは たべられる。§大丈夫だ。\n左手で、ご飯は食べられる。",{f:'happy'});
}}]});

/* ── 第18章 ── */
NK.SHO({no:18,t:"イズンの りんご§イズンのりんご",nm:{usumike:"イズン",chatora:"ロキ",kuro:"オーディン",boss:"トール",mike:"フレイヤ"},kigae:k=>{},music:MU,Q:[["だい1もん。\nイズンの りんごを たべると？§第1問。\nイズンのりんごを食べると？",["そらを とべる§空を飛べる","わかいままで いられる§若いままでいられる","うたが うまく なる§歌がうまくなる"],1,"せいかい！\nかみがみも、りんごが ないと\nとしを とるんだ。§正解！\n神々も、りんごがないと\n年をとるんだ。"],["だい2もん。\nきょじん シャツィは なにに\nばけて いた？§第2問。\n巨人シャツィは何に\n化けていた？",["ワシ","ネコ§猫","りんご"],0,"せいかい！\nおおきな はねで かぜを\nおこすんだ。§正解！\n大きな羽で風を\n起こすんだ。"],["だい3もん。\nロキは イズンを なにに\nかえて はこんだ？§第3問。\nロキはイズンを何に\n変えて運んだ？",["いし§石","さかな§魚","きのみ§木の実"],2,"せいかい！\nちいさく して、つめで\nつかんで とんだんだ。§正解！\n小さくして、爪で\nつかんで飛んだんだ。"]],
R:{d:['イズンの　りんご'],w:SHI2,i:"イズンは、かみがみを わかいままに する りんごの もちぬし。ワシに ばけた きょじん シャツィに おどされ、ロキは イズンを そとへ つれだす。かみがみは みるみる としを とった。ロキは フレイヤの タカの はねで、きのみに かえた イズンを つれもどす。§イズンは、神々を若いままにするりんごの持ち主。ワシに化けた巨人シャツィに脅され、ロキはイズンを外へ連れ出す。神々はみるみる年をとった。ロキはフレイヤのタカの羽で、木の実に変えたイズンを連れ戻す。",s:KOTO,L:["ここから ほんの 2ばんめの ぶぶん「スカルドスカパルマール（しの ことば）」の はなし。うみの エーギルに、しの かみ ブラギが かたる。§ここから本の2番目の部分「スカルドスカパルマール（詩の言葉）」の話。海のエーギルに、詩の神ブラギが語る。","ブラギは イズンの おっと。したに ふしぎな もじが きざまれて いると いう。§ブラギはイズンの夫。舌に不思議な文字が刻まれているという。","シャツィは おいかけて きて、しろの ひで はねが もえ、たおされる。§シャツィは追いかけてきて、城の火で羽が燃え、倒される。"]},G:{n:"りんごを あつめよう§りんごを集めよう"},P:[
{n:"わかがえりの りんご§若返りのりんご",async f(){
await enter('asg',[['usumike',-1.0,2.8,.2,0,.86],['boss',1.5,3.0,-.3,0,.78]]);
const k=Pu(B.kagoR(1.1),.2,.03,3.4,1.1);
await say('usumike',"はい、きょうの りんご。\nみんな、いつまでも わかわかしくね。§はい、今日のりんご。\nみんな、いつまでも若々しくね。",{f:'happy'});
await Ta([.2,.6,3.7],3,'りんごを くばろう！§りんごを配ろう！',async i=>{const o=B.ringo(.9);add(o,.2,.5,3.5);sfx('ting',i*4);await fly(o,[1.4,-1.8,1.9][i],.9,3.1,.9,.5);o.visible=false;sfx('mochi')});
await say('boss',"うまい！ 1000さい わかがえるわ。§うまい！千歳若返るわ。",{f:'happy'});
}},
{n:"ワシに つかまった！§ワシに捕まった！",async f(){
await enter('morik',[['chatora',.9,3.1,-.4,0,.78]]);
const w=Pu(B.washi(1.5),-.8,.5,2.6,1.5);Yu(w,.5,.10,2);
await read("おおきな ワシが、ロキたちの\nごはんを ぜんぶ たべました。§大きなワシが、ロキたちの\nご飯を全部食べました。");
await say('chatora',"こらーっ！ ぼうで ぺちん！§こらーっ！棒でぺちん！",{f:'angry'});
await say('chatora',"……ぼ、ぼうから\nてが はなれへん！§……ぼ、棒から\n手が離れへん！",{f:'shock'});
await Hi('up',[0,1.5,3.5],'ゆびを うえへ うごかすと……。§指を上へ動かすと……。',v=>{w.position.y=.5+.9*v;c.chatora.root.position.set(.9-1.3*v,1.1*v,3.1);c.chatora.tiltG.rotation.z=.3*S(v*20)},{sfx:'whoosh',n:4});
await say('chatora',"いたいいたい！ いわに ぶつかる！\nなんでも する！§痛い痛い！岩にぶつかる！\n何でもする！",{f:'shock'});
await read("「では、イズンと りんごを\nつれて こい」§「では、イズンとりんごを\n連れてこい」");
}},
{n:"だまされた イズン§だまされたイズン",async f(){
await enter('morik',[['usumike',0,2.9,0,0,.84],['chatora',1.5,3.1,-.4,0,.78]]);
await say('chatora',"もりに、もっと すごい\nりんごが あるねん。ほんまに。§森に、もっとすごい\nりんごがあるねん。ほんまに。",{f:'flat'});
await say('usumike',"ほんと？ くらべて みなくちゃ。§ほんと？比べてみなくちゃ。",{f:'wide'});
const w=B.washi(1.5);add(w,-3.0,2.4,2.6);
await Hi('down',[0,1.5,3.5],'ゆびを したへ うごかすと、|ワシが……！§指を下へ動かすと、|ワシが……！',v=>{w.position.set(mix(-3,0,v),mix(2.4,1.0,v),2.7)},{sfx:'whoosh',n:4});
c.usumike.face('shock');await tween(.8,v=>{w.position.set(3.2*v,1.0+1.4*v,2.7);c.usumike.root.position.set(3.2*v,1.2*v,2.9)});
await say('chatora',"……やって しもた。§……やってしもた。",{f:'sad'});
}},
{n:"みんな よぼよぼ§みんなよぼよぼ",async f(){
await enter('saly',[['kuro',-1.4,2.8,.3,0,.78],['boss',0,2.7,0,0,.80],['mike',1.4,2.8,-.3,0,.76],['chatora',0,3.9,3.14,0,.60]]);
await read("りんごが ないので、かみがみは\nみるみる としを とりました。§りんごがないので、神々は\nみるみる年をとりました。");
await say('boss',"こ、こしが……。\nハンマーが もたれへん。§こ、腰が……。\nハンマーが持たれへん。",{f:'sad'});
await say('mike',"かがみは みせないで。§鏡は見せないで。",{f:'sad'});
await Ta([0,1.0,3.4],3,'こしを とんとん してあげよう。§腰をとんとんしてあげよう。',async i=>{const n=['kuro','boss','mike'][i];sfx('taiko');tween(.4,v=>c[n].tiltG.rotation.x=.25*S(v*PI))});
await say('kuro',"さいごに イズンと いたのは？§最後にイズンといたのは？",{f:'angry'});
await say('boss',"ロキやな。§ロキやな。",{f:'angry'});
await say('chatora',"また みんな みてる！§またみんな見てる！",{f:'shock'});
}},
{n:"タカに なって§タカになって",async f(){
await enter('yukk',[]);
const t=B.taka(1.1),w=B.washi(1.5),n=me(new T.SphereGeometry(.12,16,12),'#a8703a',new T.Group(),0,0,0).parent;HM.keep(n);add(t,-1.6,1.4,3.1);add(n,-1.6,1.25,3.15);add(w,-3.6,1.8,2.5);
await read("ロキは タカに なって とびこみ、\nイズンを きのみに かえて\nつかみました。§ロキはタカになって飛びこみ、\nイズンを木の実に変えて\nつかみました。");
await Hi('right',[0,1.5,3.6],'ゆびを みぎへ うごかして、|いそいで とぼう！§指を右へ動かして、|急いで飛ぼう！',v=>{const x=-1.6+3.4*v;t.position.x=x;n.position.x=x;w.position.x=-3.6+4.2*v},{sfx:'whoosh',n:6,len:.6});
await read("かみがみは しろの かべに ひを\nともし、ワシを おいはらいました。§神々は城の壁に火を\nともし、ワシを追い払いました。");
sfx('chime');Ba(1.8,1.4,3.2,60);w.visible=false;n.visible=false;await Aw('usumike',.4,2.9,0,.84);
await say('usumike',"ただいま！\nもりの りんごの ほうが、\nまけてた。§ただいま！\n森のりんごの方が、\n負けてた。",{f:'happy'});
}}]});

/* ── 第19章 ── */
NK.SHO({no:19,t:"スカジの おむこさん§スカジのおむこさん",nm:{koge:"スカジ",gin:"ニョルズ",chatora:"ロキ",shiro:"バルドル",kuro:"オーディン"},kigae:k=>{},music:MU,Q:[["だい1もん。\nスカジは なにを みて\nおむこさんを えらんだ？§第1問。\nスカジは何を見て\nおむこさんを選んだ？",["かお§顔","あし§足","こえ§声"],1,"せいかい！\nかおは みちゃ だめって\nいう やくそくだったんだ。§正解！\n顔は見ちゃだめって\nいう約束だったんだ。"],["だい2もん。\nふたりは なんにちずつ\nくらすことに した？§第2問。\n二人は何日ずつ\n暮らすことにした？",["9にちずつ§9日ずつ","1ねんずつ§1年ずつ","1にちずつ§1日ずつ"],0,"せいかい！\nやまと うみを、いったり\nきたりしたんだよ。§正解！\n山と海を、行ったり\n来たりしたんだよ。"],["だい3もん。\nニョルズが やまで\nいやだった ものは？§第3問。\nニョルズが山で\n嫌だったものは？",["カモメの こえ§カモメの声","ゆき§雪","オオカミの とおぼえ§オオカミの遠ぼえ"],2,"せいかい！\nスカジは、うみの カモメが\nうるさかったんだって。§正解！\nスカジは、海のカモメが\nうるさかったんだって。"]],
R:{d:['スカジのおむこさん'],w:SHI2,i:"ちちを うしなった スカジは、よろいを きて かみがみの くにへ のりこむ。なかなおりの ため、あしだけを みて おっとを えらび、わらわせて もらう やくそくを した。バルドルだと おもった あしは ニョルズだった。§父を失ったスカジは、よろいを着て神々の国へ乗りこむ。仲直りのため、足だけを見て夫を選び、笑わせてもらう約束をした。バルドルだと思った足はニョルズだった。",s:KOTO,L:["ロキは、ヤギと つなひきを する いたずらで スカジを わらわせた。§ロキは、ヤギと綱引きをするいたずらでスカジを笑わせた。","オーディンは シャツィの めを そらに なげ、ふたつの ほしに した。§オーディンはシャツィの目を空に投げ、二つの星にした。","スカジは スキーと ゆみが とくいな めがみ。「スカンディナヴィア」の なまえの もとと いう せつも ある。§スカジはスキーと弓が得意な女神。「スカンディナヴィア」の名前の元という説もある。"]},G:{n:"あしを あてよう§足を当てよう"},P:[
{n:"おこった スカジ§怒ったスカジ",async f(){
await enter('asg',[['koge',0,2.7,0,0,.94],['kuro',-1.7,3.2,.5,0,.72]]);
await say('koge',"わたしは シャツィの むすめ。\nちちの しかえしに きた！§わたしはシャツィの娘。\n父の仕返しに来た！",{f:'angry'});
await Os([0,1.1,3.4],1.5,'ながく おさえて、|はなしを きいて あげよう。§長くおさえて、|話を聞いてあげよう。',v=>c.koge.face(v>.5?'sad':'angry'));
await say('kuro',"すまなかった。\nなかなおりを させて ほしい。§すまなかった。\n仲直りをさせてほしい。",{f:'normal'});
await say('koge',"では、おむこさんを ください。\nそれと……わたしを わらわせて。§では、おむこさんをください。\nそれと……わたしを笑わせて。",{f:'normal'});
}},
{n:"あしだけで えらぶ§足だけで選ぶ",async f(){
await enter('sal',[['koge',-1.7,3.4,.5,0,.70]]);
const M=new T.Group();me(NK.box(2.9,1.7,.06),'#b83a4a',M,0,1.25,0);for(let i=0;i<9;i++)me(new T.CylinderGeometry(.05,.05,1.7,8),'#982a3a',M,-1.3+.325*i,1.25,.03);HM.keep(M);add(M,.5,.05,2.9);const F=[['#8a7a68',.13],['#fff6ea',.12],['#5a4a40',.15]].map(([k,r],i)=>{const g=new T.Group();for(const e of[-1,1])me(new T.SphereGeometry(r,16,12),k,g,e*.16,.09,0).scale.set(1,.65,1.4);HM.keep(g);return Pu(g,-.45+.95*i,.03,3.3,1,i*.15)});
await say('kuro',"ただし、みて いいのは\nあしだけだ。§ただし、見ていいのは\n足だけだ。",{f:'normal'});
await ten8(F,ato('あしを くらべて みよう。§足を比べてみよう。','つ','つ'),async(p,i)=>{sfx('pop');tween(.4,v=>F[p.i].position.y=.03+.15*S(v*PI));await read(br(['すこし どろんこ。§少し泥んこ。','まっしろで ぴかぴか！§真っ白でぴかぴか！','けが もじゃもじゃ。§毛がもじゃもじゃ。'][p.i]))});
await say('koge',"まっしろな あし！\nこれは きっと バルドルね！§真っ白な足！\nこれはきっとバルドルね！",{f:'happy'});
}},
{n:"あれ？§あれ？",async f(){
await enter('sal',[['koge',-1.0,2.9,.3,0,.84],['gin',.9,2.9,-.3,0,.86],['shiro',1.9,3.4,-.5,0,.62]]);
sfx('chime');Ba(.9,1,3.2,40);
await say('gin',"わしじゃ。うみの ニョルズじゃ。§わしじゃ。海のニョルズじゃ。",{f:'happy'});
await say('koge',"……バルドルじゃ ない！§……バルドルじゃない！",{f:'shock'});
await say('gin',"まいにち なみで あらっとるからの。§毎日波で洗っとるからの。",{f:'flat'});
await say('shiro',"ぼくは、ここです。§僕は、ここです。",{f:'happy'});
}},
{n:"わらわせろ！§笑わせろ！",async f(){
await enter('sal',[['koge',-1.7,3.1,.5,0,.76],['chatora',.2,3.1,.6,0,.80]]);
const y=Pu(B.yagi(1.1),1.5,.03,3.0,1.1);y.rotation.y=PI;
await say('chatora',"ほな、ヤギと つなひきや！§ほな、ヤギと綱引きや！",{f:'happy'});
await Ha('left',3,[.6,1.0,3.7],'ゆびを ひだりへ はらって、|つなを ひっぱろう！§指を左へ払って、|綱を引っぱろう！',async i=>{sfx(['creak','curl','gon'][i]);await tween(.35,v=>{y.position.x=1.5-.5*S(v*PI);c.chatora.tiltG.rotation.z=.4*S(v*PI)})});
await say('chatora',"めええーっ！！§めええーっ！！",{f:'shock'});
await read("ロキは メェと ないて、\nスカジの ひざに ころがりました。§ロキはメェと鳴いて、\nスカジのひざに転がりました。");
await say('koge',"……ぷっ。あはははは！§……ぷっ。あはははは！",{f:'happy'});
}},
{n:"やまと うみ§山と海",async f(){
await enter('auro',[['koge',-1.0,2.8,.3,0,.86],['gin',1.0,2.8,-.3,0,.86]]);
await read("やまに すめば、オオカミの こえで\nニョルズが ねむれません。\nうみに すめば、カモメで スカジが。§山に住めば、オオカミの声で\nニョルズが眠れません。\n海に住めば、カモメでスカジが。");
await Hi('right',[0,1.5,3.4],'ゆびを みぎへ うごかして、|やまから うみへ ひっこし。§指を右へ動かして、|山から海へ引っ越し。',v=>{if(v>.5)L9('umis','#0e3048',.3)},{sfx:'step',n:6});
await say('gin',"9にち やまで、9にち うみ。\n……にもつが たいへんじゃ。§9日山で、9日海。\n……荷物が大変じゃ。",{f:'flat'});
await say('koge',"やっぱり、わたしは やまに かえる。\nでも、ともだちで いましょう。§やっぱり、わたしは山に帰る。\nでも、友達でいましょう。",{f:'happy'});
await read("けっきょく、スカジは スキーで\nやまへ かえって いきました。§結局、スカジはスキーで\n山へ帰っていきました。");
}}]});

/* ── 第20章 ── */
NK.SHO({no:20,t:"シヴの きんの かみ§シヴの金の髪",nm:{siam:"シヴ",boss:"トール",chatora:"ロキ",ginge:"こびと§小人",hyou:"こびと§小人"},kigae:k=>{if([0,1].includes(k))HM.kigae('siam','sif',HM.IS.sif);if([2,3,4].includes(k))HM.kigae('siam','sifN',HM.IS.sifN);HM.kigae('hyou','kobi2',HM.IS.kobi2);},music:MU,Q:[["だい1もん。\nシヴは だれの おくさん？§第1問。\nシヴはだれの奥さん？",["オーディン","ロキ","トール"],2,"せいかい！\nきれいな きんぱつが\nじまんだったんだ。§正解！\nきれいな金髪が\n自慢だったんだ。"],["だい2もん。\nロキは シヴに なにを した？§第2問。\nロキはシヴに何をした？",["かみを きった§髪を切った","うたを うたった§歌を歌った","りんごを あげた§りんごをあげた"],0,"せいかい！\nねて いる あいだの\nいたずらだよ。だめだね。§正解！\n寝ている間の\nいたずらだよ。だめだね。"],["だい3もん。\nあたらしい かみは だれが\nつくった？§第3問。\n新しい髪はだれが\n作った？",["ネコ§猫","こびと§小人","きょじん§巨人"],1,"せいかい！\nきんの いとが、ほんとうの\nかみのように のびるんだ。§正解！\n金の糸が、本当の\n髪のように伸びるんだ。"]],
R:{d:['シヴの　',['金','きん'],'の　',['髪','かみ']],w:SHI2,i:"ロキは いたずらで、トールの つま シヴの きんの かみを きって しまう。おこった トールに しかられ、ロキは イーヴァルディの こびとたちに きんの かみを つくらせた。こびとは フレイの ふねと、オーディンの やり グングニルも つくる。§ロキはいたずらで、トールの妻シヴの金の髪を切ってしまう。怒ったトールに叱られ、ロキはイーヴァルディの小人たちに金の髪を作らせた。小人はフレイの船と、オーディンの槍グングニルも作る。",s:KOTO,L:["だから むかしの しでは、「シヴの かみ」と いえば きんの こと だった。§だから昔の詩では、「シヴの髪」と言えば金のことだった。","シヴの きんの かみは、みのった むぎばたけを あらわすと いう せつも ある。§シヴの金の髪は、実った麦畑を表すという説もある。","グングニルは、ねらった ところへ かならず とどく やり。§グングニルは、ねらった所へ必ず届く槍。"]},G:{n:"トンテンカン！"},P:[
{n:"じまんの かみ§自慢の髪",async f(){
await enter('asg',[['siam',-.9,2.8,.3,0,.88],['boss',1.0,2.8,-.3,0,.88]]);
await say('siam',"きょうも いい てんき。§今日もいい天気。",{f:'happy'});
await say('boss',"シヴの かみは、\nむぎばたけ みたいに きれいやなあ。§シヴの髪は、\n麦畑みたいにきれいやなあ。",{f:'happy'});
await Ta([-.9,.9,3.5],3,'かみを とかして あげよう。§髪をとかしてあげよう。',async i=>{sfx('sparkle');Ba(-.9,1.1,3.3,18,['#ffe27a','#fff'])});
}},
{n:"ちょきん§ちょきん",async f(){
await enter('asgy',[['siam',0,2.7,0,0,.90],['chatora',1.7,3.2,-.5,0,.76]]);
c.siam.face('sleep');
await say('siam',"すう……。§すう……。",{f:'sleep'});
await say('chatora',"（ねとる ねとる。）§（寝とる寝とる。）",{f:'happy',k:'omou'});
await Ha('left',2,[.1,1.1,3.6],'ゆびを ひだりへ はらうと……。§指を左へ払うと……。',async i=>{sfx('kusha');Ba(i?-.5:.5,.7,3.3,30,['#ffd45a','#f0b030','#fff'])});
HM.kigae('siam','sifN9',HM.IS.sifN);c.siam.face('sleep');fl8(18,['#ffd45a','#f0b030','#ffe890']);
await say('chatora',"……きりすぎた。§……切りすぎた。",{f:'flat'});
}},
{n:"かんかんに おこる§かんかんに怒る",async f(){
await enter('sal',[['boss',-.3,2.7,.3,0,1.0],['chatora',1.4,3.1,-.5,0,.74],['siam',-1.8,3.1,.4,0,.76]]);
await say('siam',"わたしの かみが……。§わたしの髪が……。",{f:'sad'});
await say('boss',"ローキーー！！",{f:'angry',k:'big'});
sfx('gon');c.chatora.face('shock');
await say('chatora',"なおす！ なおすから！\nほんものの きんで つくって くる！§直す！直すから！\n本物の金で作ってくる！",{f:'shock'});
await Hi('down',[0,1.3,3.6],'ゆびを したへ うごかして、|トールを おちつかせよう。§指を下へ動かして、|トールを落ち着かせよう。',v=>c.boss.face(v>.6?'flat':'angry'),{sfx:'soft',n:4});
}},
{n:"こびとの しごとば§小人の仕事場",async f(){
await enter('kajiN',[['ginge',-1.1,2.8,.3,0,.78],['hyou',1.1,2.8,-.3,0,.76],['chatora',0,3.5,3.14,0,.62]]);
await say('chatora',"たのむわ！ せかいいちの\nきんの かみ、つくって！§頼むわ！世界一の\n金の髪、作って！",{f:'happy'});
const g=B.himo8(1.4);add(g,0,.5,3.1);g.visible=false;
await Ta([0,.9,3.5],5,'さわって、きんの いとを|トンテンカン！§さわって、金の糸を|トンテンカン！',async i=>{sfx('clang');hop(i%2?'hyou':'ginge',.15);Ba(0,.7,3.3,20,['#ffe27a','#ffb040','#fff'])});
await say('ginge',"ついでに、ふねと やりも\nつくって おいたよ。§ついでに、船と槍も\n作っておいたよ。",{f:'happy'});
Pu(B.nfune(.5,'#9a6438','#4a8a4a'),-.5,.03,3.7,.5);Pu(B.yariN(.75),.55,.03,3.6,.75,.2);sfx('chime');
await say('hyou',"ひが もったいないからね。§火がもったいないからね。",{f:'flat'});
}},
{n:"もっと きれいに§もっときれいに",async f(){
await enter('asg',[['siam',0,2.7,0,0,.94],['boss',-1.6,3.0,.4,0,.80],['chatora',1.6,3.1,-.4,0,.74]]);
await Os([0,1.2,3.4],1.6,'ながく おさえて、|きんの かみを のせよう。§長くおさえて、|金の髪をのせよう。',v=>{if(Math.random()<.35)Ba(rnd(-.5,.5),1.5,3.2,5,['#ffe27a','#fff'],.8)});
HM.kigae('siam','sif9',HM.IS.sif);c.siam.face('happy');sfx('chime');Ba(0,1.3,3.2,80,['#ffe27a','#fff','#f0b030']);
await say('siam',"まあ！ ほんものの かみみたいに\nのびて くるわ。§まあ！本物の髪みたいに\n伸びてくるわ。",{f:'happy'});
await say('boss',"……まあ、ゆるしたろ。§……まあ、許したろ。",{f:'happy'});
await say('chatora',"ほな、もっと すごい たからを\nつくれるか、しょうぶさせたろ。§ほな、もっとすごい宝を\n作れるか、勝負させたろ。",{f:'happy'});
await say('siam',"……はんせい してない。§……反省してない。",{f:'flat'});
}}]});

/* ── 第21章 ── */
NK.SHO({no:21,t:"こびとの たからくらべ§小人の宝くらべ",nm:{ginge:"ブロック",hyou:"エイトリ",chatora:"ロキ",boss:"トール",kuro:"オーディン",abi:"フレイ"},kigae:k=>{HM.kigae('hyou','kobi2',HM.IS.kobi2);},music:MU,Q:[["だい1もん。\nロキは なにに ばけて\nじゃまを した？§第1問。\nロキは何に化けて\n邪魔をした？",["ネズミ","ハエ","クマ"],1,"せいかい！\nブロックの まぶたまで\nさしたんだ。§正解！\nブロックのまぶたまで\n刺したんだ。"],["だい2もん。\nうでわ ドラウプニルの\nふしぎは？§第2問。\n腕輪ドラウプニルの\n不思議は？",["9よごとに 8つ ふえる§九夜ごとに八つ増える","うたを うたう§歌を歌う","みえなく なる§見えなくなる"],0,"せいかい！\nおなじ おもさの うでわが\nこぼれおちるんだ。§正解！\n同じ重さの腕輪が\nこぼれ落ちるんだ。"],["だい3もん。\nミョルニルの ざんねんな\nところは？§第3問。\nミョルニルの残念な\n所は？",["やわらかい§柔らかい","しゃべる","えが みじかい§柄が短い"],2,"せいかい！\nふいごが とまって、えが\nみじかく なったんだ。§正解！\nふいごが止まって、柄が\n短くなったんだ。"]],
R:{d:[['小人','こびと'],'の　',['宝','たから'],'くらべ'],w:SHI2,i:"ロキは こびとの ブロックと、どちらの たからが すごいか くびを かけて しょうぶする。あにの エイトリが うつ あいだ、ロキは ハエに なって じゃまをした。できたのは きんの イノシシ、うでわ ドラウプニル、ハンマー ミョルニル。かみがみは ハンマーを いちばんに えらぶ。§ロキは小人のブロックと、どちらの宝がすごいか首をかけて勝負する。兄のエイトリが打つ間、ロキはハエになって邪魔をした。できたのは金のイノシシ、腕輪ドラウプニル、ハンマーのミョルニル。神々はハンマーを一番に選ぶ。",s:KOTO,L:["ロキは「あたまは やくそくしたが、くびすじは やくそくして いない」と いって たすかった。§ロキは「頭は約束したが、首筋は約束していない」と言って助かった。","もとの ほんでは、かわりに くちを ぬわれて しまう。この えほんでは ひもで むすぶ ことに した。§元の本では、代わりに口を縫われてしまう。この絵本ではひもで結ぶことにした。","ミョルニルは なげると かならず てに もどって くる。ちいさく して ふくの なかに しまえた。§ミョルニルは投げると必ず手に戻ってくる。小さくして服の中にしまえた。"]},G:{n:"ハンマーを うちあげろ§ハンマーを打ち上げろ"},P:[
{n:"くびを かけた しょうぶ§首をかけた勝負",async f(){
await enter('kajiN',[['ginge',-1.1,2.8,.3,0,.82],['chatora',1.1,2.9,-.3,0,.84]]);
await say('chatora',"あんたの にいちゃんでも、\nあの たからには かてへんやろ。§あんたの兄ちゃんでも、\nあの宝には勝てへんやろ。",{f:'happy'});
await say('ginge',"なに！？ かてるよ！\nまけたほうは くびを だすんだ！§何！？勝てるよ！\n負けた方は首を出すんだ！",{f:'angry'});
await say('chatora',"く、くび……。\nええやろ、のった！§く、首……。\nええやろ、乗った！",{f:'flat'});
await Ta([0,1.0,3.5],1,'さわって、しょうぶ かいし！§さわって、勝負開始！',async()=>{sfx('taiko');Ba(0,1,3.4,30)});
}},
{n:"ふいごを とめるな！§ふいごを止めるな！",async f(){
await enter('kajiN',[['hyou',-1.3,2.8,.4,0,.80],['ginge',.9,2.9,-.3,0,.80]]);
await say('hyou',"なにが あっても、\nふいごを とめるなよ。§何があっても、\nふいごを止めるなよ。",{f:'normal'});
const h=me(new T.SphereGeometry(.05,10,8),'#2a2a34',new T.Group(),0,0,0).parent;for(const e of[-1,1])me(new T.SphereGeometry(.05,8,6),new T.MeshStandardMaterial({color:'#c8e0f0',transparent:true,opacity:.7}),h,e*.05,.04,-.02).scale.set(1,.3,.7);h.scale.setScalar(1.6);HM.keep(h);add(h,1.6,1.5,3.3);B.fx.push((dt,t)=>h.position.set(1.0+.5*S(t*3.1),1.25+.25*S(t*4.3),3.3+.1*S(t*5)));
await read("ぶーん。ハエが 1ぴき。\n……どこかで みた ハエです。§ぶーん。ハエが1匹。\n……どこかで見たハエです。");
await Ta([.9,.6,3.6],5,'さわって、|ふいごを ふみつづけよう！§さわって、|ふいごを踏み続けよう！',async i=>{sfx('whoosh');hop('ginge',.15);Ba(0,1.0,2.6,22,['#ffb040','#ffe070','#ff6a20'],2);c.ginge.face(i>2?'angry':'normal')});
await say('ginge',"いたっ！ まぶたを さされた！§痛っ！まぶたを刺された！",{f:'shock'});
sfx('clang');
await say('hyou',"……いっしゅん、\nふいごが とまったな。§……一瞬、\nふいごが止まったな。",{f:'flat'});
}},
{n:"三つの たから§三つの宝",async f(){
await enter('asg',[['ginge',0,2.4,0,0,.76],['chatora',1.9,3.3,-.5,0,.66]]);
await read("たからくらべの はじまりです！§宝くらべの始まりです！");
await Mo([B.inoK(1),B.wa9(1.5),B.mjol(1.15)],'たからを さわろう！§宝をさわろう！',['きんの イノシシ。くらやみでも|ひかって はしるよ。§金のイノシシ。暗闇でも|光って走るよ。','うでわ ドラウプニル。9よごとに|8つの うでわが うまれるよ。§腕輪ドラウプニル。九夜ごとに|八つの腕輪が生まれるよ。','ハンマー ミョルニル。なげても|かならず もどって くる！§ハンマーのミョルニル。投げても|必ず戻ってくる！'],{x:-.1,z:3.8,g:1.3});
await say('chatora',"でも これ、え みじかない？§でもこれ、柄、短ない？",{f:'happy'});
await say('ginge',"……だれかの せいで。§……だれかのせいで。",{f:'flat'});
}},
{n:"いちばんは？§一番は？",async f(){
await enter('asg',[['kuro',0,2.6,0,0,.84],['abi',-1.4,2.8,.3,0,.78],['boss',1.4,2.9,-.3,0,.86]]);
const m=await De(B.mjol(1.3,1),.6,.05,3.7,1.3);
await Os([.6,.7,4.0],1.6,'ながく おさえて、|ハンマーを ひからせよう！§長くおさえて、|ハンマーを光らせよう！',v=>{m.position.y=.05+.8*v;if(Math.random()<.2)Ba(.6,1.2,3.6,5,['#a8d8ff','#fff'])});
sfx('chime');const z=B.inazuma(.8);add(z,-.9,1.6,2.0);Ba(.6,1.4,3.6,90,['#a8d8ff','#fff','#ffe27a'],3);setTimeout(()=>z.visible=false,900);
await say('boss',"これや！！\nめっちゃ ええやん！！§これや！！\nめっちゃええやん！！",{f:'happy',k:'big'});
await say('kuro',"ミョルニルが いちばんだ。\nこれで みんなを まもれる。§ミョルニルが一番だ。\nこれでみんなを守れる。",{f:'normal'});
}},
{n:"くびすじは だめ§首筋はだめ",async f(){
await enter('asg',[['ginge',-.9,2.9,.3,0,.82],['chatora',.9,2.9,-.3,0,.84]]);
await say('ginge',"さあ、あたまを もらうよ！§さあ、頭をもらうよ！",{f:'happy'});
await say('chatora',"あたまは あげるけど、\nくびすじは やくそくして へんで？§頭はあげるけど、\n首筋は約束してへんで？",{f:'flat'});
await say('ginge',"……へりくつ！§……屁理屈！",{f:'angry'});
await Ha('right',1,[.9,1.0,3.6],'ゆびを みぎへ はらって、|おしゃべりな くちを むすぼう！§指を右へ払って、|おしゃべりな口を結ぼう！',async()=>{sfx('paper');const q=B.himo8(.9);add(q,.9,.72,3.5);c.chatora.face('shock');Ba(.9,.9,3.5,24)});
await say('chatora',"んー！ んんーー！！§んー！んんーー！！",{f:'shock'});
await read("かみがみは おおわらい。\nきょうは しずかな いちにちに\nなりました。§神々は大笑い。\n今日は静かな一日に\nなりました。");
}}]});

/* ── 第22章 ── */
NK.SHO({no:22,t:"しの みつざけ§詩の蜜酒",nm:{kuro:"オーディン",lilac:"グンロズ",shiro:"クヴァシル",ushi:"スットゥング",hachi:"ガングレリ"},kigae:k=>{if([0].includes(k))HM.kigae('shiro','hoder',HM.IS.hoder);if([2,3,4].includes(k))HM.kigae('kuro','tabi',HM.IS.tabi);HM.kigae('ushi','koor',HM.IS.koor);},music:MU,Q:[["だい1もん。\nクヴァシルは なにから\nうまれた？§第1問。\nクヴァシルは何から\n生まれた？",["いし§石","なかなおりの しるし§仲直りのしるし","たまご§卵"],1,"せいかい！\nみんなの つばを あつめて\nつくった かしこい ひとだよ。§正解！\nみんなのつばを集めて\n作った賢い人だよ。"],["だい2もん。\nみつざけを のむと？§第2問。\n蜜酒を飲むと？",["しじんに なれる§詩人になれる","おおきく なる§大きくなる","ねむく なる§眠くなる"],0,"せいかい！\nなにを きかれても\nこたえられる ひとにも なれるよ。§正解！\n何を聞かれても\n答えられる人にもなれるよ。"],["だい3もん。\nオーディンは いわの なかへ\nどう やって はいった？§第3問。\nオーディンは岩の中へ\nどうやって入った？",["とびらから§扉から","うまで§馬で","へびに なって§蛇になって"],2,"せいかい！\nちいさな あなを、するりと\nとおったんだ。§正解！\n小さな穴を、するりと\n通ったんだ。"]],
R:{d:[['詩','し'],'の　',['蜜酒','みつざけ']],w:SHI2,i:"なかなおりした かみがみが つくった かしこい クヴァシル。その ちと はちみつから、のむと しじんに なれる さけが できた。きょじん スットゥングは それを いわの なかに かくし、むすめの グンロズに まもらせる。オーディンは へびに ばけて しのびこむ。§仲直りした神々が作った賢いクヴァシル。その血と蜂蜜から、飲むと詩人になれる酒ができた。巨人スットゥングはそれを岩の中に隠し、娘のグンロズに守らせる。オーディンは蛇に化けて忍びこむ。",s:KOTO,L:["もとの ほんでは、クヴァシルは こびとたちに いのちを うばわれる。この えほんでは、ちえを さけに うつしたと した。§元の本では、クヴァシルは小人たちに命を奪われる。この絵本では、知恵を酒に移したとした。","オーディンは「ボルヴェルク」と なのり、9にんぶんの はたけしごとを した。§オーディンは「ボルヴェルク」と名乗り、9人分の畑仕事をした。","三つの いれものの なまえは オーズレリル、ボズン、ソーン。§三つの入れ物の名前はオーズレリル、ボズン、ソーン。"]},G:{n:"さかだるを まぜよう§酒だるを混ぜよう"},P:[
{n:"なんでも しって いる ひと§何でも知っている人",async f(){
await enter('asg',[['shiro',0,2.7,0,0,.92],['kuro',-1.6,3.0,.4,0,.78]]);
await read("なかなおりの しるしに、かみがみは\nつばを ひとつの つぼに いれ、\nひとりの ひとを つくりました。§仲直りのしるしに、神々は\nつばを一つのつぼに入れ、\n一人の人を作りました。");
await say('shiro',"ぼくは クヴァシル。\nなんでも きいて ください。§僕はクヴァシル。\n何でも聞いてください。",{f:'happy'});
await Ta([0,1.1,3.4],3,'しつもんして みよう。§質問してみよう。',async i=>{sfx('ting',i*4);await read(br(['そらは なぜ あおいの？|「ユミルさんに きいて」§空はなぜ青いの？|「ユミルさんに聞いて」','ネコは なぜ しずか？|「ひもに つかったから」§猫はなぜ静か？|「ひもに使ったから」','きみは なにから？|「……つばです」§君は何から？|「……つばです」'][i]))});
}},
{n:"ちえの おさけ§知恵のお酒",async f(){
await enter('kajiN',[]);
await read("クヴァシルの ちえは、\nはちみつと まぜられ、\nふしぎな おさけに なりました。§クヴァシルの知恵は、\n蜂蜜と混ぜられ、\n不思議なお酒になりました。");
const A=[-1.1,0,1.1].map((x,i)=>Pu(B.kame9(1.15,['#8a5a34','#7a4a2a','#9a6a3e'][i]),x,.03,3.0,1.15,i*.15));
await Hi('right',[0,.9,3.7],'ゆびを みぎへ うごかして、|はちみつを まぜよう！§指を右へ動かして、|蜂蜜を混ぜよう！',v=>A.forEach((o,i)=>o.rotation.y=v*PI*2),{sfx:'splash',n:5});
sfx('chime');Ba(0,1,3.3,60,['#f0b848','#ffe27a','#fff']);
await read("のんだ ひとは、みんな しじんに\nなると いいます。§飲んだ人は、みんな詩人に\nなると言います。");
}},
{n:"9にんぶんの しごと§9人分の仕事",async f(){
await enter('fyo',[['kuro',0,2.8,0,0,.90]]);
await say('kuro',"わたしは ボルヴェルク。\nおだいは、みつざけ ひとくちだ。§わたしはボルヴェルク。\nお代は、蜜酒一口だ。",{f:'normal'});
for(let i=0;i<5;i++)Pu(B.mugi9(1.1),-1.9+.95*i,.03,3.7,1.1,i*.08);
await Ha('right',3,[0,.9,3.9],'ゆびを はらって、|むぎを かりとろう！§指を払って、|麦を刈り取ろう！',async i=>{sfx('kusha');Ba(-1+i,.7,3.8,30,['#f0d060','#fff0a0'])});
await read("なつじゅう、9にんぶんの しごとを\nひとりで かたづけました。§夏じゅう、9人分の仕事を\n一人で片づけました。");
await say('kuro',"……こしが いたい。§……腰が痛い。",{f:'sad'});
}},
{n:"いわの あな§岩の穴",async f(){
await enter('iwayama',[['ushi',1.6,2.8,-.4,0,.90]]);
await say('ushi',"ひとしずくも、やらん！§一しずくも、やらん！",{f:'angry'});
const r=Pu(B.iwa9(1.9,'#7a7a86'),-.5,.03,2.6,1.9);const h=B.hebi9(1.0,'#3a4a7a');add(h,-2.2,.03,3.5);
await read("それなら。オーディンは\nへびに なりました。§それなら。オーディンは\n蛇になりました。");
await Hi('right',[-.9,.8,3.7],'ゆびを みぎへ うごかして、|あなを するりと ぬけよう。§指を右へ動かして、|穴をするりと抜けよう。',v=>{h.position.set(mix(-2.2,-.5,v),.03+.4*v,mix(3.5,2.9,v));h.scale.setScalar(1-.75*v)},{sfx:'soft',n:5});
h.visible=false;sfx('pop');
}},
{n:"グンロズの へや§グンロズの部屋",async f(){
await enter('kajiN',[['lilac',1.0,2.8,-.3,0,.84],['kuro',-1.0,2.8,.3,0,.86]]);
await say('lilac',"だれ？ ここは ずっと、\nわたし ひとりなの。§だれ？ここはずっと、\nわたし一人なの。",{f:'wide'});
await say('kuro',"さびしかっただろう。\nうたを うたって あげよう。§寂しかっただろう。\n歌を歌ってあげよう。",{f:'normal'});
await Ta([0,1.1,3.5],3,'いっしょに うたおう。§一緒に歌おう。',async i=>{sfx('ting',i*3);Ba(0,1.4,3.3,16,['#f8a8b8','#fff','#ffe27a']);hop(i%2?'kuro':'lilac',.15)});
await read("三ばん すごした おれいに、グンロズは\n三くちだけ のむのを ゆるしました。§三晩過ごしたお礼に、グンロズは\n三口だけ飲むのを許しました。");
await say('kuro',"（……三くちで、ぜんぶ のもう。）§（……三口で、全部飲もう。）",{f:'happy',k:'omou'});
}}]});

/* ── 第23章 ── */
NK.SHO({no:23,t:"ワシの おいかけっこ§ワシの追いかけっこ",nm:{kuro:"オーディン",ushi:"スットゥング",lilac:"グンロズ",hachi:"ガングレリ",boss:"トール",mike:"フレイヤ"},kigae:k=>{HM.kigae('ushi','koor',HM.IS.koor);if([0].includes(k))HM.kigae('kuro','tabi',HM.IS.tabi);},music:MU,Q:[["だい1もん。\nオーディンは なにに なって\nにげた？§第1問。\nオーディンは何になって\n逃げた？",["さかな§魚","うま§馬","ワシ"],2,"せいかい！\nおいかける スットゥングも\nワシに なったんだ。§正解！\n追いかけるスットゥングも\nワシになったんだ。"],["だい2もん。\nかみがみは なにを ならべて\nまって いた？§第2問。\n神々は何を並べて\n待っていた？",["いれもの§入れ物","くつ§靴","まくら§枕"],0,"せいかい！\nオーディンが くちから みつざけを\nだしたんだ。§正解！\nオーディンが口から蜜酒を\n出したんだ。"],["だい3もん。\nこぼれた みつざけは\nだれの ものに？§第3問。\nこぼれた蜜酒は\nだれのものに？",["ネコ§猫","へたな しじん§下手な詩人","うみ§海"],1,"せいかい！\nだれでも のんで いいんだ。\nだから へたな しも あるんだね。§正解！\nだれでも飲んでいいんだ。\nだから下手な詩もあるんだね。"]],
R:{d:['ワシの　',['追','お'],'いかけっこ'],w:SHI2,i:"オーディンは 三くちで 三つの いれものを からに し、ワシに なって とびたつ。スットゥングも ワシに なって おう。かみがみが ならべた いれものに みつざけを はきだすが、あわてて すこし うしろへ こぼした。それは「へたな しじんの わけまえ」と よばれる。§オーディンは三口で三つの入れ物を空にし、ワシになって飛び立つ。スットゥングもワシになって追う。神々が並べた入れ物に蜜酒を吐き出すが、慌てて少し後ろへこぼした。それは「下手な詩人の分け前」と呼ばれる。",s:KOTO,L:["だから むかしは、しの ことを「オーディンの おくりもの」「オーディンの のみもの」とも よんだ。§だから昔は、詩のことを「オーディンの贈り物」「オーディンの飲み物」とも呼んだ。","この ほんは もともと、わかい しじんに ふるい しの つくりかたを おしえる ための ほんだった。§この本はもともと、若い詩人に古い詩の作り方を教えるための本だった。","「ケニング」と いう いいかえが たくさん ある。「うみの うま」は ふねの こと。§「ケニング」という言い換えがたくさんある。「海の馬」は船のこと。"]},G:{n:"みつざけを うけとめろ§蜜酒を受け止めろ"},P:[
{n:"三くちで ぜんぶ§三口で全部",async f(){
await enter('kajiN',[['kuro',0,2.6,0,0,.92],['lilac',1.8,3.1,-.5,0,.70]]);
const A=[-1.1,0,1.1].map((x,i)=>{const o=B.kame9(1.0);add(o,x,.03,3.4);return o});
await ten8(A,ato('いれものを さわって、|ごくごく のもう！§入れ物をさわって、|ごくごく飲もう！','つ','つ'),async(p,i)=>{sfx('plop');c.kuro.face('sleep');await tween(.5,v=>{A[p.i].rotation.z=-.5*S(v*PI)});Ba(A[p.i].position.x,.9,3.5,16,['#f0b848','#fff']);c.kuro.face('happy')});
await say('lilac',"ぜんぶ！？ 三くちって\nいったのに！§全部！？三口って\n言ったのに！",{f:'shock'});
await say('kuro',"三くちだ。おおきい 三くち。\n……すまない、グンロズ。§三口だ。大きい三口。\n……すまない、グンロズ。",{f:'flat'});
}},
{n:"ワシに なる§ワシになる",async f(){
await enter('iwayama',[['ushi',1.8,3.0,-.4,0,.84]]);
const w=B.washi(1.2,);add(w,-1.2,.6,3.0);
await Hi('up',[-.8,1.5,3.5],'ゆびを うえへ うごかして、|とびたとう！§指を上へ動かして、|飛び立とう！',v=>{w.position.set(-1.2+.8*v,.6+1.6*v,3.0)},{sfx:'whoosh',n:5});
await say('ushi',"わしの さけーーっ！！§わしの酒ーーっ！！",{f:'angry'});
c.ushi.on=false;Ba(1.8,1,3,40,['#a8d8f0','#fff']);const x=await De(B.washi(1.5,'#5a6a7a'),1.8,.6,2.9,1.5);await tween(.6,v=>x.position.y=.6+1.2*v);
await read("スットゥングも、ワシに なりました。§スットゥングも、ワシになりました。");
}},
{n:"おいかけっこ§追いかけっこ",async f(){
await enter('auro',[]);
const w=B.washi(1.1),x=B.washi(1.4,'#5a6a7a');add(w,-.9,1.5,3.1);add(x,-2.6,1.7,2.7);
await Hi('right',[0,1.6,3.6],'ゆびを みぎへ うごかして、|にげきろう！§指を右へ動かして、|逃げ切ろう！',v=>{w.position.x=-.9+2.5*v;x.position.x=-2.6+3.4*v;w.position.y=1.5+.15*S(v*18)},{sfx:'whoosh',n:8,len:.6});
await Ha('up',2,[0,1.6,3.6],'ゆびを うえへ はらって、|はばたこう！§指を上へ払って、|羽ばたこう！',async i=>{sfx('whoosh');await tween(.4,v=>w.position.y=1.5+.5*S(v*PI));Ba(w.position.x-.4,1.5,3,14,['#fff','#c8d8f0'])});
await read("あと すこし。かみがみの しろが\nみえました！§あと少し。神々の城が\n見えました！");
}},
{n:"いれものを ならべろ！§入れ物を並べろ！",async f(){
await enter('asg',[['boss',-1.6,2.9,.4,0,.80],['mike',1.6,2.9,-.4,0,.78]]);
await say('boss',"はよ はよ！ おけ もってきて！§早よ早よ！おけ持ってきて！",{f:'shock'});
const A=[-.75,0,.75].map(x=>{const o=B.kame9(.9,'#8a5a34','#3a2418');add(o,x,-1.0,3.5);return o});
await Ta([0,.8,3.8],3,'いれものを ならべよう！§入れ物を並べよう！',async i=>{sfx('gon');await tween(.35,v=>A[i].position.y=-1+1.03*v,'back')});
const w=B.washi(1.2);add(w,0,2.9,2.8);sfx('splash');for(let j=0;j<3;j++){Ba(-.75+.75*j,1.2,3.4,34,['#f0b848','#ffe27a','#fff']);await wait(.2)}
await say('mike',"ぜんぶ はいった！§全部入った！",{f:'happy'});
await say('boss',"……ちょっと、うしろにも\nこぼれたで。§……ちょっと、後ろにも\nこぼれたで。",{f:'flat'});
}},
{n:"へたな しじん§下手な詩人",async f(){
await enter('sal',[['kuro',-1.2,2.8,.3,0,.86],['hachi',1.2,2.9,-.3,0,.82]]);
await say('kuro',"こぼれた ぶんは、だれでも\nのんで いい。§こぼれた分は、だれでも\n飲んでいい。",{f:'normal'});
await say('kuro',"へたな しじんの ぶんだ。§下手な詩人の分だ。",{f:'happy'});
await say('hachi',"ぼくも のみました！\n「ねこが ねころんだ」！§僕も飲みました！\n「ねこがねころんだ」！",{f:'happy'});
await wait(.4);sfx('soft');c.kuro.face('flat');
await say('kuro',"……うしろの ほうだな。§……後ろの方だな。",{f:'flat'});
await Ta([0,1.0,3.5],3,'ガングレリに、|はくしゅして あげよう。§ガングレリに、|拍手してあげよう。',async i=>{sfx('hakushu',.8);hop('hachi',.25);Ba(1.2,1.2,3.2,14)});
}}]});
}
