/* エヌマ・エリシュ 第5幕 */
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
/* ── 第23章 ── */
NK.SHO({no:23,t:"50の なまえ§50の名前",nm:{saba:"エンリル",gin:"アンシャル"},kigae:k=>{HM.kigae('boss','maruO',HM.IS.maruO);},music:MU,Q:[["だい1もん。\nマルドゥクが もらった\nなまえは いくつ？§第1問。\nマルドゥクがもらった\n名前はいくつ？",["5つ§五つ","12","50"],2,"せいかい！\nひとつ ひとつに、\nいみが あるんだよ。§正解！\n一つ一つに、\n意味があるんだよ。"],["だい2もん。\nエンリルが くれた なまえは？§第2問。\nエンリルがくれた名前は？",["くにぐにの あるじ§国々の主","ねぼすけ","かぜの こ§風の子"],0,"せいかい！\nエンリルの だいじな\nよびなだったんだ。§正解！\nエンリルの大事な\n呼び名だったんだ。"],["だい3もん。\nエアが くれた なまえは？§第3問。\nエアがくれた名前は？",["アプス","エア","バビロン"],1,"せいかい！\nじぶんの なまえを そのまま\nあげたんだよ。§正解！\n自分の名前をそのまま\nあげたんだよ。"]],
R:{d:[['50','ごじゅう'],'の　',['名前','なまえ']],w:SHI,i:"かみがみは マルドゥクに 50の なまえを おくった。エンリルは「くにぐにの あるじ」の なを、エアは じぶんの なまえ「エア」を あたえた。なまえの ない せかいで はじまった しは、なまえで おわる。§神々はマルドゥクに50の名前を贈った。エンリルは「国々の主」の名を、エアは自分の名前「エア」を与えた。名前のない世界で始まった詩は、名前で終わる。",s:KOTO,L:["7まいめの ねんど板は、ほとんどが なまえと その せつめいで ある。§7枚目の粘土板は、ほとんどが名前とその説明である。","50は、もともと エンリルを あらわす かず。マルドゥクが いちばんに なった ことを しめすと みられて いる。§50は、もともとエンリルを表す数。マルドゥクが一番になったことを示すと見られている。","じゅもんの ちからを あらわす「アサルヒ」、ものを あたらしく する「トゥトゥ」など、いろいろな はたらきの なまえが ならぶ。よみかたや いみには、いけんの わかれる ものも ある。§呪文の力を表す「アサルヒ」、物を新しくする「トゥトゥ」など、いろいろな働きの名前が並ぶ。読み方や意味には、意見の分かれるものもある。"]},G:{n:"なまえの じゅんばん§名前の順番"},P:[
{n:"なまえの おくりもの§名前の贈り物",async f(){
await enter('babiyo',[['boss',0,2.5,0,0,.86],['gin',-1.8,3.1,.4,0,.74],['saba',1.8,3.1,-.4,0,.74]]);
await say('gin',"おいわいに、\nなまえを おくろう。§お祝いに、\n名前を贈ろう。",{f:'happy'});
await say('boss',"なんこ くれるん？§何個くれるん？",{f:'happy'});
await say('gin',"50こじゃ。§50個じゃ。",{f:'normal'});
await say('boss',"50！？\nおぼえられへん！§50！？\n覚えられへん！",{f:'shock'});
}},
{n:"ひかる なまえ§光る名前",async f(){
await enter('hoshi10',[['boss',0,2.7,0,0,.84]]);
await Ka(['むぎを\nみのらす§麦を\n実らす','よるを\nてらす§夜を\n照らす','ひとを\nたすける§人を\n助ける','みちを\nしめす§道を\n示す'],'なまえの いみを さわろう！§名前の意味をさわろう！',['むぎも くさも そだてる かみ。|「アサリ」と いう なまえです。§麦も草も育てる神。|「アサリ」という名前です。','うまれた ときから ひかる かみ。|「たいようの こ」とも よばれます。§生まれた時から光る神。|「太陽の子」とも呼ばれます。','つらい ときに いきを くれる かみ。|「トゥトゥ」の なかまの なまえです。§つらい時に息をくれる神。|「トゥトゥ」の仲間の名前です。','ほしの みちの まんなかに たつ。|「ネビル」です。§星の道の真ん中に立つ。|「ネビル」です。'],{w:1.16,g:1.2});
await say('boss',"わし、いそがしいなあ！§わし、忙しいなあ！",{f:'happy'});
}},
{n:"50まで かぞえよう§50まで数えよう",async f(){
await enter('hoshi10',[['boss',0,2.8,0,0,.82]]);
const O=[...Array(50)].map((_,i)=>{const r=.55+.34*Math.floor(i/10),a=(i%10)*PI/5+.3*Math.floor(i/10),o=B.hoshi9(.075);add(o,1.25*r*Co(a),2.25+r*.75*S(a),1.9);return o});
await Ta([0,2.25,2.3],5,'さわって、なまえを|10こずつ ともそう！§さわって、名前を|10個ずつともそう！',async i=>{for(let j=0;j<10;j++){O[i*10+j].tomosu(1);if(j%2===0)sfx('ting',j+i);await wait(.035)}hop('boss',.2);Ba(0,2.25,2.1,24)});
sfx('hakushu',2);Ba(0,2.3,2.2,90,['#ffe27a','#fff','#8ac8f0'],2.8);
await read("50の なまえが、よぞらに\nひかりました。§50の名前が、夜空に\n光りました。");
}},
{n:"いちばん だいじな なまえ§一番大事な名前",async f(){
await enter('babiyo',[['boss',-.9,2.8,.3,0,.86],['hachi',1.0,2.8,-.3,0,.84]]);
await say('hachi',"わたしからも、ひとつ。§わたしからも、一つ。",{f:'normal'});
await say('hachi',"わたしの なまえを あげよう。\n「エア」。§わたしの名前をあげよう。\n「エア」。",{f:'happy'});
await say('boss',"とうちゃんの、なまえ？§父ちゃんの、名前？",{f:'wide'});
await Os([0,1.0,3.5],1.8,'ながく おさえて、|なまえを わたそう。§長くおさえて、|名前を渡そう。',v=>{c.boss.root.position.x=-.9+.3*v;c.hachi.root.position.x=1.0-.3*v;c.boss.face(v>.5?'happy':'sad')});
sfx('heart',1);Ba(0,1.2,3.4,60,['#f8a8b8','#fff','#ffe27a']);
await say('boss',"……おおきに。\nだいじに する。§……おおきに。\n大事にする。",{f:'sad'});
await say('hachi',"ふたりとも エアだと、\nよばれた とき こまりますね。§二人ともエアだと、\n呼ばれた時困りますね。",{f:'flat'});
}},
{n:"なまえで おわる し§名前で終わる詩",async f(){
await enter('shoko',[['sabi',0,2.8,0,0,.88]]);
await say('sabi',"この しは、「なまえが ない」から\nはじまったのう。§この詩は、「名前がない」から\n始まったのう。",{f:'normal'});
await say('sabi',"そして、50の なまえで\nおわるのじゃ。§そして、50の名前で\n終わるのじゃ。",{f:'happy'});
await Mo([B.nendo(1),B.hitsuji9(.85),B.mugi9(1.1)],'しの さいごの おねがいを|きこう。§詩の最後のお願いを|聞こう。',['ちえの ある ひとは、|この なまえを かたりあいなさい。§知恵のある人は、|この名前を語り合いなさい。','ひつじかいにも、|きかせて あげなさい。§羊飼いにも、|聞かせてあげなさい。','おとうさんは、こどもに|つたえなさい。§お父さんは、子どもに|伝えなさい。']);
await say('sabi',"だから わしは、\nまいにち かくのじゃ。§だからわしは、\n毎日書くのじゃ。",{f:'happy'});
}}]});

/* ── 第24章 ── */
NK.SHO({no:24,t:"しんねんの おまつり§新年のお祭り",nm:{gin:"バビロンの おうさま§バビロンの王様",kemuri:"しんかん§神官",cream:"まちの ひと§町の人",lilac:"まちの ひと§町の人",kijishiro:"まちの ひと§町の人"},kigae:k=>{if([0,1,3,4].includes(k))HM.kigae('gin','ou',HM.IS.ou);if([2].includes(k))HM.kigae('gin','ouH',HM.IS.ouH);HM.kigae('kemuri','shin',HM.IS.shin);},music:MU,Q:[["だい1もん。\nしは、おまつりの なんにちめに\nよまれた？§第1問。\n詩は、お祭りの何日目に\n読まれた？",["4にちめ§4日目","さいごの ひ§最後の日","まえの ひ§前の日"],0,"せいかい！\nマルドゥクの ぞうの まえで\nよみあげたんだ。§正解！\nマルドゥクの像の前で\n読み上げたんだ。"],["だい2もん。\nしんかんは おうさまに\nなにを した？§第2問。\n神官は王様に\n何をした？",["おどりを おしえた§踊りを教えた","ほっぺを たたいた§ほっぺをたたいた","プレゼントを した§プレゼントをした"],1,"せいかい！\nなみだが でたら、\nよい しるしだったんだよ。§正解！\n涙が出たら、\nよいしるしだったんだよ。"],["だい3もん。\nバビロンの しんねんは いつごろ？§第3問。\nバビロンの新年はいつごろ？",["なつ§夏","ふゆ§冬","はる§春"],2,"せいかい！\nいまの 3がつから\n4がつごろだよ。§正解！\n今の3月から\n4月ごろだよ。"]],
R:{d:[['新年','しんねん'],'のお',['祭','まつ'],'り'],w:SHI2,i:"バビロンでは、はるの しんねんに「アキトゥ」と いう おまつりを した。4にちめに「エヌマ・エリシュ」が マルドゥクの ぞうの まえで よまれ、5にちめには おうさまが しるしを はずして いのった。§バビロンでは、春の新年に「アキトゥ」というお祭りをした。4日目に「エヌマ・エリシュ」がマルドゥクの像の前で読まれ、5日目には王様がしるしを外して祈った。",s:KOTO2,L:["おまつりは 11にちから 12にちほど つづいた。§お祭りは11日から12日ほど続いた。","5にちめ、しんかんは おうさまの かんむりを はずし、ほおを うち、みみを ひっぱった。「わるい ことは して いません」と おうさまは ちかった。§5日目、神官は王様の冠を外し、頬を打ち、耳を引っぱった。「悪いことはしていません」と王様は誓った。","この きろくは あとの じだいの ねんど板に のこって いる。いつも おなじ やりかただったかは わからない。§この記録は後の時代の粘土板に残っている。いつも同じやり方だったかは分からない。"]},G:{n:"おまつりの はな§お祭りの花"},P:[
{n:"はるの バビロン§春のバビロン",async f(){
await enter('babi',[['cream',-1.6,3.2,.3,0,.70],['lilac',0,2.9,0,0,.76],['kijishiro',1.6,3.2,-.3,0,.72]]);
await read("むかし むかしの、\nほんとうに あった まち、バビロン。§昔々の、\n本当にあった町、バビロン。");
await say('lilac',"あけまして おめでとう！\nはるの おまつり、アキトゥよ！§明けましておめでとう！\n春のお祭り、アキトゥよ！",{f:'happy'});
await Ta([0,1.5,3.6],4,'さわって、|はなを まこう！§さわって、|花をまこう！',async i=>{sfx('sparkle');Ba(-1.5+i,2.0,3.3,36,['#f8a8b8','#fff','#ffe27a'],2.4);hop(['cream','lilac','kijishiro'][i%3],.3)});
fl8(24,['#f8a8b8','#fff','#ffd86a']);
await say('cream',"ごちそう！ おどり！\n11にちも つづくんだよ！§ごちそう！踊り！\n11日も続くんだよ！",{f:'happy'});
}},
{n:"4にちめ、しを よむ§4日目、詩を読む",async f(){
await enter('babiyo',[['kemuri',0,2.8,0,0,.88]]);
const n=await De(B.nendo(1.2),-1.2,.03,3.9,1.2);
await say('kemuri',"うえの ほうに、\nそらと いう なまえは まだ なく……。§上の方に、\n空という名前はまだなく……。",{f:'normal'});
await Mo([1,2,3,4].map(i=>B.nendo(.8,['#c89a68','#b88858','#d8ac78','#c89a68'][i-1])),'ねんど板を さわって、|しを よもう。§粘土板をさわって、|詩を読もう。',['ふたつの みずの はなし。§二つの水の話。','りゅうと たたかう はなし。§竜と戦う話。','ほしと にんげんの はなし。§星と人間の話。','50の なまえの はなし。§50の名前の話。']);
await read("まえの 23しょうの おはなしが、\nほんとうに ここで よまれて いたのです。§前の23章のお話が、\n本当にここで読まれていたのです。");
}},
{n:"5にちめ、おうさまの なみだ§5日目、王様の涙",async f(){
await enter('babiyo',[['gin',1.0,2.8,-.3,0,.84],['kemuri',-1.0,2.8,.3,0,.86]]);
await say('kemuri',"おうさま。かんむりも つえも、\nおあずかりします。§王様。冠も杖も、\nお預かりします。",{f:'normal'});
await say('gin',"わたしは、わるい ことを\nして おりません。§わたしは、悪いことを\nしておりません。",{f:'normal'});
await Ha('right',1,[.4,1.1,3.7],'ゆびを みぎへ はらうと……。§指を右へ払うと……。',async()=>{sfx('mochi');c.gin.face('shock');await tween(.35,v=>c.gin.tiltG.rotation.z=-.22*S(v*PI));Ba(.8,1.1,3.3,14,['#fff','#ffe27a'])});
await say('gin',"いたーーい！§痛ーーい！",{f:'shock'});
await Ta([1.0,1.0,3.3],2,'おうさまの めに……。§王様の目に……。',async i=>{sfx('plop');c.gin.face('sad');Ba(1.0,.95,3.3,8,['#8ad0f4','#fff'])});
await say('kemuri',"なみだが でました！\nことしは よい としに なります！§涙が出ました！\n今年はよい年になります！",{f:'happy'});
await say('gin',"……それは、\nよう ございました。§……それは、\nようございました。",{f:'flat'});
}},
{n:"ぎょうれつ§行列",async f(){
await enter('babi',[]);
const m=Pu(B.mon9(1.0),0,.03,1.9,1.0);const w=B.basha(1.1,'#f0c450',{c:'#ffffff',m:'#f4c860'});add(w,-2.6,.03,3.0);await Aw('gin',-2.0,3.0,0,.56);No(w,[['gin',-.02,.40,0]]);
await read("あおい もんを とおって、\nかみさまの ぎょうれつが すすみます。§青い門を通って、\n神様の行列が進みます。");
await Hi('right',[0,1.0,3.9],'ゆびを みぎへ うごかして、|ぎょうれつを すすめよう！§指を右へ動かして、|行列を進めよう！',v=>{w.position.x=-2.0+3.6*v;if(Math.random()<.2)Ba(rnd(-2,2),2.4,3,4,['#f8a8b8','#fff','#ffe27a'])},{sfx:'taiko',n:8,len:.6,sp:.24});
sfx('hakushu',2.6);Ba(0,2,3,80,['#f8a8b8','#fff','#ffe27a'],2.6);
}},
{n:"おうさまの ねがい§王様の願い",async f(){
await enter('babiyo',[['gin',0,2.8,0,0,.88]]);
await say('gin',"せかいが また、ばらばらに\nもどりませんように。§世界がまた、ばらばらに\n戻りませんように。",{f:'normal'});
await read("むかしの ひとは、しを よむ たびに、\nせかいが あたらしく なると\nしんじて いました。§昔の人は、詩を読むたびに、\n世界が新しくなると\n信じていました。");
await Os([0,1.0,3.5],1.6,'ながく おさえて、|いっしょに いのろう。§長くおさえて、|一緒に祈ろう。',v=>{c.gin.tiltG.rotation.x=.25*S(v*PI);c.gin.face('sleep')});
await say('gin',"ことしも、よい としを。§今年も、よい年を。",{f:'happy'});
}}]});

/* ── 第25章 ── */
NK.SHO({no:25,t:"ねむって いた ねんど板§眠っていた粘土板",nm:{hachi:"ジョージ・スミス",cream:"たすけて くれる ひと§助けてくれる人",gin:"アッシュルバニパルおう§アッシュルバニパル王",kijishiro:"はたらく ひと§働く人"},kigae:k=>{HM.kigae('hachi','smith',HM.IS.smith);HM.kigae('cream','joshu',HM.IS.joshu);HM.kigae('gin','ou',HM.IS.ou);},music:MU,Q:[["だい1もん。\nねんど板が たくさん\nみつかったのは？§第1問。\n粘土板がたくさん\n見つかったのは？",["うみの そこ§海の底","ニネヴェの としょかん§ニネヴェの図書館","ゆきやま§雪山"],1,"せいかい！\nアッシュルバニパルおうが\nあつめた ほんだなだよ。§正解！\nアッシュルバニパル王が\n集めた本棚だよ。"],["だい2もん。\nなぜ ねんど板は のこった？§第2問。\nなぜ粘土板は残った？",["やけて かたく なった§焼けて硬くなった","こおって いた§凍っていた","かくした§隠した"],0,"せいかい！\nかみなら もえて しまうけど、\nねんどは つよく なったんだ。§正解！\n紙なら燃えてしまうけど、\n粘土は強くなったんだ。"],["だい3もん。\nジョージ・スミスが この はなしを\nほんに したのは？§第3問。\nジョージ・スミスがこの話を\n本にしたのは？",["1000ねんごろ§1000年ごろ","1500ねん§1500年","1876ねん§1876年"],2,"せいかい！\n25しょう、さいごまで よんだね！§正解！\n25章、最後まで読んだね！"]],
R:{d:[['眠','ねむ'],'っていた　',['粘土板','ねんどばん']],w:SHI3,i:"アッシリアの アッシュルバニパルおうは、ニネヴェに おおきな としょかんを つくった。まちが ほろび、ねんど板は つちの なかで ねむった。1800ねんだいに ほりだされ、ジョージ・スミスが よみといて 1876ねんに ほんに した。§アッシリアのアッシュルバニパル王は、ニネヴェに大きな図書館を作った。町が滅び、粘土板は土の中で眠った。1800年代に掘り出され、ジョージ・スミスが読み解いて1876年に本にした。",s:KOTO2,L:["ニネヴェは きげんぜん 612ねんに ほろんだ。いまの イラクの モスルの ちかくに ある。§ニネヴェは紀元前612年に滅んだ。今のイラクのモスルの近くにある。","ジョージ・スミスは おさつの もようを ほる しょくにんだった。やすみの たびに はくぶつかんへ かよい、くさびがたもじを まなんだ。§ジョージ・スミスはお札の模様を彫る職人だった。休みのたびに博物館へ通い、楔形文字を学んだ。","いまも あたらしい かけらが みつかり、よめなかった ところが すこしずつ うまって いる。§今も新しいかけらが見つかり、読めなかった所が少しずつ埋まっている。"]},G:{n:"エヌマ・エリシュ そうまとめ§エヌマ・エリシュ総まとめ"},P:[
{n:"おうさまの としょかん§王様の図書館",async f(){
await enter('shoko',[['gin',-.8,2.8,.2,0,.86],['sabi',1.2,2.9,-.3,0,.80]]);
await say('gin',"せかいじゅうの ねんど板を\nあつめるのだ！§世界中の粘土板を\n集めるのだ！",{f:'happy'});
await say('sabi',"おうさま、これで\n3まんまい ちかくに なります。§王様、これで\n3万枚近くになります。",{f:'normal'});
await Ta([0,.6,4.0],3,'さわって、ねんど板を|たなに しまおう！§さわって、粘土板を|棚にしまおう！',async i=>{const n=B.nendo(.8);add(n,0,.03,4.1);sfx('paper');await fly(n,i%2?1.8:-1.8,1.0,1.6,.8,.5);n.visible=false;sfx('tile',i);Ba(i%2?1.8:-1.8,1.1,1.8,10)});
await say('sabi',"わしの かいた しも、\nここに ありますぞ。§わしの書いた詩も、\nここにありますぞ。",{f:'happy'});
}},
{n:"すなの なかへ§砂の中へ",async f(){
await enter('suna9',[]);
await read("けれども くには ほろび、\nとしょかんも もえて、くずれました。§けれども国は滅び、\n図書館も燃えて、崩れました。");
const A=[0,1,2].map(i=>Pu(B.nendoW(1.2,i),-1.3+1.3*i,.03,3.8,1.2,i*.1));await wait(.5);
await Hi('down',[0,.9,4.0],'ゆびを したへ うごかして、|ときを すすめよう……。§指を下へ動かして、|時を進めよう……。',v=>A.forEach((o,i)=>{o.position.y=.03-.8*v;o.rotation.z=.2*v*(i-1)}),{sfx:'soft',n:4});
L9('babN','#3a2c20',1);
await read("100ねん、1000ねん、2000ねん……。\nねんど板は、すなの したで\nねむりつづけました。§100年、1000年、2000年……。\n粘土板は、砂の下で\n眠り続けました。");
}},
{n:"ほりだせ！§掘り出せ！",async f(){
await enter('suna9',[['kijishiro',-1.7,3.0,.4,0,.80]]);
await read("いまから およそ 170ねん まえ。§今からおよそ170年前。");
await say('kijishiro',"かたい ものに\nあたったぞ！§硬い物に\n当たったぞ！",{f:'wide'});
const A=[0,1,2].map(i=>{const o=B.nendoW(1.2,i);add(o,-.5+1.1*i,-.75,3.8);return o});
await ten8(A.map(o=>()=>V(o.position.x,.25,3.9)),ato('すなを はらって、|かけらを みつけよう！§砂を払って、|かけらを見つけよう！','つ','つ'),async(p,i)=>{const o=A[p.i];sfx('kusha');Ba(o.position.x,.2,4,24,['#e8c890','#f4dcae']);await tween(.5,v=>o.position.y=-.75+.80*v,'back')});
await say('kijishiro',"あしあとみたいな もようが\nびっしりだ！§足あとみたいな模様が\nびっしりだ！",{f:'happy'});
}},
{n:"はくぶつかんの よる§博物館の夜",async f(){
await enter('london',[['hachi',-.9,2.8,.2,0,.86],['cream',1.2,3.0,-.3,0,.72]]);
await say('hachi',"わたしは ジョージ・スミス。\nしごとの あとに、まいにち\nこの じを よんで います。§わたしはジョージ・スミス。\n仕事の後に、毎日\nこの字を読んでいます。",{f:'normal'});
const A=[0,1,2].map(i=>{const o=B.nendoW(1.0,i);add(o,[-1.5,0,1.5][i],.03,4.1);return o});
await Hi('right',[0,.6,4.2],'ゆびを みぎへ うごかして、|かけらを つなげよう！§指を右へ動かして、|かけらをつなげよう！',v=>A.forEach((o,i)=>{o.position.x=mix([-1.5,0,1.5][i],[-.50,0,.50][i],v);o.rotation.z=(i-1)*.3*(1-v)}),{sfx:'tile',n:4});
sfx('chime');Ba(0,.6,4.2,50);
await say('hachi',"……よめる！\n「うえの ほうに、そらと いう\nなまえは まだ なく……」§……読める！\n「上の方に、空という\n名前はまだなく……」",{f:'wide'});
await say('cream',"せかいの はじまりの はなしだ！！§世界の始まりの話だ！！",{f:'shock'});
}},
{n:"つぎは きみが§次は君が",async f(){
await enter('hoshi10',[['sabi',0,2.9,0,0,.84],['boss',-1.5,3.1,.3,0,.74],['mike',1.5,3.1,-.3,0,.76]]);
await say('sabi',"3000ねん まえの ことばが、\nいま、きみに とどいたのう。§3000年前の言葉が、\n今、君に届いたのう。",{f:'happy'});
const u=[['#58d0c0',-1.2],['#6a9af0',1.2]].map(([k,x])=>Pu(B.uzu2(1,[k,'#fff']),x,2.0,2.2,.8));
await Ta([0,2.4,2.5],3,'そらを さわって、|ほしを ともそう！§空をさわって、|星をともそう！',async i=>{sfx('ting',i*4);Ba(-1+i,2.6,2.3,40,['#ffe27a','#fff','#8ac8f0'],2.6);const o=B.hoshi9(.24);o.tomosu(1);add(o,-1+i,2.7+.2*S(i*2),2.0)});
await say('mike',"わたしは いまも、\nうみと そらに いますよ。§わたしは今も、\n海と空にいますよ。",{f:'happy'});
await say('boss',"つぎは、あんたが だれかに\nはなしたってや！§次は、あんたがだれかに\n話したってや！",{f:'happy',k:'big'});
}}]});
NK.KO.owari();
}
