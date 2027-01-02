/* 散文のエッダ 第5幕 */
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
/* ── 第33章 ── */
NK.SHO({no:33,t:"ひかりの バルドル§光のバルドル",nm:{shiro:"バルドル",siam:"フリッグ",kuro:"オーディン",chatora:"ロキ",lilac:"ナンナ"},kigae:k=>{HM.kigae('lilac','gull',HM.IS.gull);if([4].includes(k))HM.kigae('chatora','lokiB',HM.IS.lokiB);},music:MU,Q:[["だい1もん。\nバルドルは どんな ゆめを\nみた？§第1問。\nバルドルはどんな夢を\n見た？",["そらを とぶ ゆめ§空を飛ぶ夢","たべすぎる ゆめ§食べすぎる夢","あぶない めに あう ゆめ§危ない目にあう夢"],2,"せいかい！\nみんな しんぱいしたんだ。§正解！\nみんな心配したんだ。"],["だい2もん。\nフリッグは みんなと なにを\nやくそくした？§第2問。\nフリッグはみんなと何を\n約束した？",["バルドルを きずつけない§バルドルを傷つけない","はやく ねる§早く寝る","うたを うたう§歌を歌う"],0,"せいかい！\nひも みずも、いしも どうぶつも\nちかったんだよ。§正解！\n火も水も、石も動物も\n誓ったんだよ。"],["だい3もん。\nやくそくを しなかったのは？§第3問。\n約束をしなかったのは？",["いし§石","ヤドリギ","クマ"],1,"せいかい！\nわかすぎると おもわれて、\nたのまれなかったんだ。§正解！\n若すぎると思われて、\n頼まれなかったんだ。"]],
R:{d:[['光','ひかり'],'のバルドル'],w:SHI,i:"だれからも あいされる ひかりの かみ バルドルが、いのちの きけんを しらせる ゆめを みる。はは フリッグは、せかいじゅうの ものに「バルドルを きずつけない」と ちかわせた。ただ ひとつ、わかい ヤドリギだけは たのまなかった。それを ロキが きく。§だれからも愛される光の神バルドルが、命の危険を知らせる夢を見る。母フリッグは、世界中の物に「バルドルを傷つけない」と誓わせた。ただ一つ、若いヤドリギだけは頼まなかった。それをロキが聞く。",s:KOTO,L:["バルドルの まつげほど しろい はなが あり、「バルドルの まつげ」と よばれたと いう。§バルドルのまつげほど白い花があり、「バルドルのまつげ」と呼ばれたという。","バルドルの やかた ブレイザブリクには、よごれた ものは なにも はいれない。§バルドルの館ブレイザブリクには、汚れた物は何も入れない。","ヤドリギは ほかの きの えだに そだつ しょくぶつで、ふゆも みどりの ままで ある。§ヤドリギは他の木の枝に育つ植物で、冬も緑のままである。"]},G:{n:"やくそくを あつめよう§約束を集めよう"},P:[
{n:"みんなの たいよう§みんなの太陽",async f(){
await enter('asg',[['shiro',0,2.7,0,0,.94],['lilac',1.5,3.0,-.3,0,.76]]);
await say('shiro',"おはようございます。§おはようございます。",{f:'happy'});
await read("バルドルが わらうと、まわりまで\nぱっと あかるく なります。§バルドルが笑うと、周りまで\nぱっと明るくなります。");
await Ta([0,1.1,3.4],3,'バルドルに あいさつしよう。§バルドルにあいさつしよう。',async i=>{sfx('sparkle');hop('shiro',.2);Ba(rnd(-1,1),1.5,3,30,['#ffe27a','#fff','#fff4c0'])});
await say('lilac',"きょうも まぶしいわね。\nひやけしそう。§今日もまぶしいわね。\n日焼けしそう。",{f:'happy'});
}},
{n:"わるい ゆめ§悪い夢",async f(){
await enter('asgy',[['shiro',0,2.8,0,0,.88],['siam',-1.5,3.0,.4,0,.80]]);
await say('shiro',"……また、あの ゆめです。\nくらい ところへ いく ゆめ。§……また、あの夢です。\n暗い所へ行く夢。",{f:'sad'});
await say('siam',"だいじょうぶ。\nおかあさんが まもります。§大丈夫。\nお母さんが守ります。",{f:'sad'});
await Os([-.5,1.0,3.5],1.6,'ながく おさえて、|だきしめよう。§長くおさえて、|抱きしめよう。',v=>{c.siam.root.position.x=-1.5+.75*v;c.shiro.face(v>.6?'sleep':'sad')});
}},
{n:"せかいじゅうと やくそく§世界中と約束",async f(){
await enter('fyo',[['siam',-1.5,3.1,.4,0,.78]]);
await say('siam',"バルドルを きずつけないと、\nやくそくして ください。§バルドルを傷つけないと、\n約束してください。",{f:'normal'});
await Mo([B.hono7(1.2),B.iwa9(.95),B.fen(.45)],'みんなに たのもう。§みんなに頼もう。',['ひ「めら。やくそくする」§火「めら。約束する」','いし「……ごろ」§石「……ごろ」','どうぶつ「がう！」§動物「がう！」'],{x:.5,z:3.5,g:1.15});
await read("みずも、てつも、きも、どくも、\nびょうきも、みんな ちかいました。§水も、鉄も、木も、毒も、\n病気も、みんな誓いました。");
}},
{n:"ちいさな みどり§小さな緑",async f(){
await enter('morik',[['siam',0,2.9,0,0,.86]]);
const y=Pu(B.yadori(2.0),1.3,.8,2.8,2.0);
await say('siam',"あら、ヤドリギ。§あら、ヤドリギ。",{f:'wide'});
await say('siam',"……まだ ちいさいから、\nたのまなくても いいわね。§……まだ小さいから、\n頼まなくてもいいわね。",{f:'flat'});
await Ta([1.4,1.2,3.1],2,'ヤドリギを さわって みよう。§ヤドリギをさわってみよう。',async i=>{sfx('soft');tween(.4,v=>y.rotation.z=.15*S(v*PI*2));Ba(1.4,1.3,2.9,10,['#a0cc70','#fff'])});
await read("それが、たった ひとつの\nわすれものでした。§それが、たった一つの\n忘れ物でした。");
}},
{n:"あやしい おばあさん§怪しいおばあさん",async f(){
await enter('sal',[['siam',-.9,2.8,.3,0,.86],['chatora',1.0,2.9,-.3,0,.82]]);
await say('chatora',"おくさま。ほんとうに、ぜんぶの\nものが ちかったので？§奥様。本当に、全部の\n物が誓ったので？",{f:'flat'});
await say('siam',"ええ。……ヤドリギの ほかは。§ええ。……ヤドリギの他は。",{f:'normal'});
c.chatora.face('hunt');sfx('ting',0);
await say('chatora',"（……きいた で。）§（……聞いたで。）",{f:'hunt',k:'omou'});
await say('siam',"いま、しっぽが\nしましまだったような……。§今、しっぽが\nしましまだったような……。",{f:'wide'});
}}]});

/* ── 第34章 ── */
NK.SHO({no:34,t:"ヤドリギの えだ§ヤドリギの枝",nm:{shiro:"バルドル",tare:"ホズ",chatora:"ロキ",siam:"フリッグ",kuro:"オーディン",boss:"トール",lilac:"ナンナ"},kigae:k=>{HM.kigae('tare','hoder',HM.IS.hoder);HM.kigae('lilac','gull',HM.IS.gull);},music:MU,Q:[["だい1もん。\nかみがみは バルドルに なにを\nなげて あそんだ？§第1問。\n神々はバルドルに何を\n投げて遊んだ？",["りんごだけ","いしや ぶき§石や武器","なにも§何も"],1,"せいかい！\nやくそくの おかげで、なにも\nあたらなかったんだ。§正解！\n約束のおかげで、何も\n当たらなかったんだ。"],["だい2もん。\nホズは なぜ あそびに\nはいれなかった？§第2問。\nホズはなぜ遊びに\n入れなかった？",["めが みえないから§目が見えないから","ねて いた§寝ていた","おこって いた§怒っていた"],0,"せいかい！\nだから ロキに\nだまされたんだ。§正解！\nだからロキに\nだまされたんだ。"],["だい3もん。\nバルドルの ふねの なまえは？§第3問。\nバルドルの船の名前は？",["スキーズブラズニル","ナグルファル","フリングホルニ"],2,"せいかい！\nせかいで いちばん\nおおきい ふねだよ。§正解！\n世界で一番\n大きい船だよ。"]],
R:{d:['ヤドリギの　',['枝','えだ']],w:SHI,i:"なにも バルドルを きずつけないので、かみがみは ものを なげて あそんだ。ロキは ヤドリギの えだを、めの みえない きょうだい ホズに もたせて なげさせる。バルドルは たおれ、そのまま めを さまさなかった。かみがみは ふねで バルドルを みおくる。§何もバルドルを傷つけないので、神々は物を投げて遊んだ。ロキはヤドリギの枝を、目の見えないきょうだいホズに持たせて投げさせる。バルドルは倒れ、そのまま目を覚まさなかった。神々は船でバルドルを見送る。",s:KOTO,L:["おくさんの ナンナも かなしみの あまり なくなり、いっしょに おくられた。§奥さんのナンナも悲しみのあまり亡くなり、一緒に送られた。","オーディンは バルドルの みみもとで なにかを ささやいた。なんと いったかは だれも しらない。§オーディンはバルドルの耳元で何かをささやいた。何と言ったかはだれも知らない。","ふねは おもくて うごかず、オオカミに のった きょじん ヒュロッキンが ひとおしで だした。§船は重くて動かず、オオカミに乗った巨人ヒュロッキンが一押しで出した。"]},G:{n:"はなを たむけよう§花を手向けよう"},P:[
{n:"あたらない あそび§当たらない遊び",async f(){
await enter('asg',[['shiro',0,2.5,0,0,.88],['boss',-1.7,3.3,.5,0,.72],['kuro',1.7,3.3,-.5,0,.72]]);
await say('boss',"ほんまに なんも あたらへん！§ほんまに何も当たらへん！",{f:'happy'});
await Ha('up',3,[0,1.2,3.7],'ゆびを はらって、|クッションを なげて みよう！§指を払って、|クッションを投げてみよう！',async i=>{sfx('pop');const o=B.haato?B.hoshi9(.10):0;const q=me(NK.box(.34,.24,.12),['#f08a9a','#8ab0f0','#f0d060'][i],new T.Group(),0,0,0).parent;HM.keep(q);add(q,0,.9,3.9);await tween(.35,v=>q.position.set(0,.9+.5*S(v*PI),3.9-1.1*v));await tween(.4,v=>{q.position.set((i-1)*1.2*v||.9*v,1.0+.5*S(v*PI)-.9*v,2.9+.5*v);q.rotation.z=v*5});Ba(0,1,3,14)});
await say('shiro',"くすぐったい だけですよ。§くすぐったいだけですよ。",{f:'happy'});
}},
{n:"ひとりぼっちの ホズ§一人ぼっちのホズ",async f(){
await enter('asg',[['tare',-.8,2.9,.2,0,.84],['chatora',1.0,3.0,-.4,0,.82]]);
await say('tare',"ぼくは めが みえないから、\nなげられないんだ。§僕は目が見えないから、\n投げられないんだ。",{f:'sad'});
await say('chatora',"てつだったるわ。\nこの えだを、まっすぐ なげてみ。§手伝ったるわ。\nこの枝を、真っすぐ投げてみ。",{f:'flat'});
const y=await De(B.yadori(1.1),.1,.5,3.6,1.1);
await say('tare',"ありがとう。やさしいんだね。§ありがとう。優しいんだね。",{f:'happy'});
await wait(.4);c.chatora.face('flat');sfx('soft');
await say('chatora',"（……。）§（……。）",{f:'flat',k:'omou'});
}},
{n:"ひかりが きえる§光が消える",async f(){
await enter('asg',[['shiro',.9,2.7,-.2,0,.90],['tare',-1.5,3.1,.5,0,.80]]);
const y=B.yadori(1.0);add(y,-1.0,.9,3.3);
await Os([0,1.1,3.7],1.4,'ながく おさえて……。§長くおさえて……。',v=>{y.position.x=-1.0+1.5*v*v});
y.visible=false;sfx('ting',0);c.shiro.face('sleep');L9('aurL','#0e1438',1.6);Ba(.9,1.0,3.2,80,['#fff4c0','#ffe27a','#fff'],1.6);await tween(1.4,v=>{c.shiro.tiltG.rotation.z=-.5*v;c.shiro.root.position.y=-.05*v});
await read("バルドルは しずかに めを とじ、\nそのまま ねむって しまいました。§バルドルは静かに目を閉じ、\nそのまま眠ってしまいました。");
await say('tare',"……なにが、あったの？§……何が、あったの？",{f:'shock'});
await read("だれも、こたえられませんでした。§だれも、答えられませんでした。");
}},
{n:"かなしみ§悲しみ",async f(){
await enter('asgy',[['siam',0,2.8,0,0,.86],['kuro',-1.5,2.9,.3,0,.84],['tare',1.6,3.1,-.4,0,.74]]);
await say('siam',"……わたしが、あの えだを\nわすれなければ。§……わたしが、あの枝を\n忘れなければ。",{f:'sad'});
await say('tare',"ぼくが、なげなければ。§僕が、投げなければ。",{f:'sad'});
await say('kuro',"……だれの せいに しても、\nひかりは もどらない。§……だれのせいにしても、\n光は戻らない。",{f:'sad'});
await Os([0,1.0,3.5],1.8,'ながく おさえて、|そばに いて あげよう。§長くおさえて、|そばにいてあげよう。',v=>{c.siam.face('sad');c.tare.face('sad');c.kuro.face('sad')});
await say('siam',"だれか、ヘルの ところへ いって、\nむかえて きて くれませんか。§だれか、ヘルのところへ行って、\n迎えてきてくれませんか。",{f:'sad'});
}},
{n:"ふねの みおくり§船の見送り",async f(){
await enter('numi',[['kuro',-1.9,3.4,.6,0,.68],['boss',2.0,3.4,-.6,0,.68]]);
const f=B.nfune(1.5,'#c8a050','#fff4d0');add(f,0,.05,2.6);for(let i=0;i<5;i++){const o=B.hana7?B.hana7(.5,['#fff','#f8b0c0','#ffe08a'][i%3]):B.hoshi9(.08);o.position.set(-.5+.25*i,.30,.12);f.add(o)}Yu(f,.05,.05,1.3);
await read("かみがみも、きょじんも、\nどうぶつたちも あつまりました。§神々も、巨人も、\n動物たちも集まりました。");
await say('kuro',"（みみもとで、なにかを\nささやきました。）§（耳元で、何かを\nささやきました。）",{f:'sad'});
await Hi('up',[0,1.2,3.7],'ゆびを うえへ うごかして、|ふねを おくりだそう。§指を上へ動かして、|船を送り出そう。',v=>{f.position.z=2.6-1.2*v;f.scale.setScalar(1.5-.6*v)},{sfx:'splash',n:5,len:.5});
for(let i=0;i<7;i++){const o=B.hoshi9(.07);o.tomosu(1);add(o,-1.5+.5*i,2.2+.3*S(i*2),1.5)}sfx('chime');
await read("ひかりの ふねは、\nうみの むこうへ いきました。§光の船は、\n海の向こうへ行きました。");
}}]});

/* ── 第35章 ── */
NK.SHO({no:35,t:"ヘルモーズの たび§ヘルモーズの旅",nm:{abi:"ヘルモーズ",kemuri:"ヘル",shiro:"バルドル",koge:"ソック",siam:"フリッグ",lilac:"ナンナ",usumike:"モーズグズ"},kigae:k=>{HM.kigae('abi','herm',HM.IS.herm);HM.kigae('lilac','gull',HM.IS.gull);HM.kigae('usumike','norn',HM.IS.norn);HM.kigae('koge','elli',HM.IS.elli);},music:MU,Q:[["だい1もん。\nヘルモーズは なにに のって\nいった？§第1問。\nヘルモーズは何に乗って\n行った？",["ネコの くるま§猫の車","ふね§船","スレイプニル"],2,"せいかい！\nオーディンの 8ほんあしの\nうまだよ。§正解！\nオーディンの8本足の\n馬だよ。"],["だい2もん。\nヘルの だした やくそくは？§第2問。\nヘルの出した約束は？",["みんなが なくなら かえす§みんなが泣くなら返す","きんを くれたら かえす§金をくれたら返す","うたに かてば かえす§歌に勝てば返す"],0,"せいかい！\nいきて いる ものも、いしも\nなくんだよ。§正解！\n生きている物も、石も\n泣くんだよ。"],["だい3もん。\nひとりだけ なかなかったのは？§第3問。\n一人だけ泣かなかったのは？",["フレイヤ","ソック","イズン"],1,"せいかい！\nロキが ばけて いたと\nいわれて いるんだ。§正解！\nロキが化けていたと\n言われているんだ。"]],
R:{d:['ヘルモーズの　',['旅','たび']],w:SHI,i:"ヘルモーズは スレイプニルに のり、9つの よるを はしって ヘルの くにへ いく。ヘルは「せかいの すべてが なくなら、バルドルを かえす」と やくそくした。みんなが ないたが、ほらあなの きょじん ソックだけは なかなかった。§ヘルモーズはスレイプニルに乗り、九つの夜を走ってヘルの国へ行く。ヘルは「世界のすべてが泣くなら、バルドルを返す」と約束した。みんなが泣いたが、洞穴の巨人ソックだけは泣かなかった。",s:KOTO,L:["ギョルの はしは きんで ふかれて いて、ヘルモーズひとりが とおると 5つの ぐんぜいぶんも なりひびいた。§ギョルの橋は金で葺かれていて、ヘルモーズ一人が通ると五つの軍勢分も鳴り響いた。","さむい ところから あたたかい ところへ だした てつが ぬれるのも、バルドルへの なみだだと かかれて いる。§寒い所から暖かい所へ出した鉄がぬれるのも、バルドルへの涙だと書かれている。","バルドルは うでわ ドラウプニルを、ナンナは ぬのと ゆびわを おみやげに もたせた。§バルドルは腕輪ドラウプニルを、ナンナは布と指輪をお土産に持たせた。"]},G:{n:"やみを かけぬけろ§闇を駆け抜けろ"},P:[
{n:"くらい たにの みち§暗い谷の道",async f(){
await enter('helh',[]);
const s=B.sleip(1.0);add(s,-1.8,.03,2.8);await Aw('abi',-1.8,2.8,.4,.52);No(s,[['abi',-.05,.72,.02]]);
await say('abi',"まって いて、バルドル。\nかならず つれて かえる。§待っていて、バルドル。\n必ず連れて帰る。",{f:'normal'});
await Hi('right',[0,1.2,3.8],'ゆびを みぎへ うごかして、|9つの よるを はしろう！§指を右へ動かして、|九つの夜を走ろう！',v=>{s.position.x=-1.8+3.3*v;s.position.y=.03+.10*Math.abs(S(v*26));s.v=.9},{sfx:'step',n:12,len:.7});
await read("なにも みえない ふかい たにを、\n9つの よる はしりつづけました。§何も見えない深い谷を、\n九つの夜走り続けました。");
}},
{n:"きんの はし§金の橋",async f(){
await enter('helh',[['usumike',1.3,2.8,-.3,0,.82],['abi',-1.3,3.0,.4,0,.80]]);
const b=new T.Group();for(let i=0;i<9;i++)me(NK.box(.30,.07,.9),mt(i%2?"#f0c450":"#d8a030",{metalness:.5,roughness:.35}),b,-1.3+.325*i,.28*S(i/8*PI),0);HM.keep(b);add(b,0,.06,2.2);
await say('usumike',"なくなった ひとの いろじゃ ない。\nはしが こんなに なるなんて。§亡くなった人の色じゃない。\n橋がこんなに鳴るなんて。",{f:'wide'});
await say('abi',"バルドルを みませんでしたか。§バルドルを見ませんでしたか。",{f:'sad'});
await say('usumike',"とおったわ。きたへ、したへ。§通ったわ。北へ、下へ。",{f:'normal'});
await Ha('up',1,[0,1.3,3.5],'ゆびを うえへ はらって、|もんを とびこえよう！§指を上へ払って、|門を跳び越えよう！',async()=>{sfx('whoosh');await tween(.6,v=>{c.abi.root.position.y=1.4*S(v*PI);c.abi.root.position.x=-1.3+1.0*v});Ba(-.3,.6,3,30)});
}},
{n:"ヘルの やくそく§ヘルの約束",async f(){
await enter('helh',[['kemuri',0,2.5,0,0,.94],['abi',-1.5,3.2,.5,0,.76],['shiro',1.4,2.8,-.3,0,.80]]);
await say('abi',"おねがいです。バルドルを\nかえして ください。§お願いです。バルドルを\n返してください。",{f:'sad'});
await say('kemuri',"ほんとうに、みんなが\nすきなのか、たしかめたい。§本当に、みんなが\n好きなのか、確かめたい。",{f:'normal'});
await say('kemuri',"せかいの すべてが なくなら\nかえします。\nひとりでも なかなければ、だめ。§世界のすべてが泣くなら\n返します。\n一人でも泣かなければ、だめ。",{f:'normal'});
await say('shiro',"ありがとう、ヘルモーズ。\nこの うでわを ちちに。§ありがとう、ヘルモーズ。\nこの腕輪を父に。",{f:'happy'});
const w=await De(B.wa9(1.1),.7,.4,3.5,1.1);
await Hi('left',[0,.9,3.8],'ゆびを ひだりへ うごかして、|うでわを うけとろう。§指を左へ動かして、|腕輪を受け取ろう。',v=>{w.position.x=.7-1.7*v},{sfx:'ting',n:4});
}},
{n:"せかいじゅうが ないた§世界中が泣いた",async f(){
await enter('fyo',[['siam',-1.6,3.1,.4,0,.76]]);
await say('siam',"どうか、バルドルの ために\nないて ください。§どうか、バルドルのために\n泣いてください。",{f:'sad'});
await Mo([B.iwa9(.95),B.ki8(.6,['#5a9a4a','#6aaa54','#4e8a42']),B.kenN(.8)],'みんなに つたえよう。§みんなに伝えよう。',['いしも、ぽろり。§石も、ぽろり。','きも、ほろほろ。§木も、ほろほろ。','てつも、つうっと。§鉄も、つうっと。'],{x:.5,z:3.4,g:1.15});
ame8(30);sfx('soft');
await read("ひとも、どうぶつも、だいちも、\nみんな なきました。§人も、動物も、大地も、\nみんな泣きました。");
}},
{n:"なかない ひとり§泣かない一人",async f(){
await enter('morin',[['koge',.9,2.8,-.3,0,.88],['abi',-1.2,3.0,.4,0,.80]]);
await say('abi',"あなたで、さいごです。§あなたで、最後です。",{f:'normal'});
await say('koge',"ソックは なかないよ。\nかわいた なみだなら あげるがね。§ソックは泣かないよ。\n乾いた涙ならあげるがね。",{f:'flat'});
await Ta([.9,1.1,3.5],3,'おねがいして みよう。§お願いしてみよう。',async i=>{sfx('soft');c.koge.face(['flat','angry','flat'][i]);await read(br(['「いやだね。」§「嫌だね。」','「いやだね。」§「嫌だね。」','「ヘルは ヘルの ものを|もって いれば いい。」§「ヘルはヘルのものを|持っていればいい。」'][i]))});
await say('abi',"……そんな。§……そんな。",{f:'sad'});
await read("ずきんの かげで、しましまの しっぽが\nゆれました。§頭巾の陰で、しましまのしっぽが\n揺れました。");
await read("バルドルは、かえれませんでした。§バルドルは、帰れませんでした。");
}}]});

/* ── 第36章 ── */
NK.SHO({no:36,t:"サケに なった ロキ§サケになったロキ",nm:{chatora:"ロキ",boss:"トール",kuro:"オーディン",lilac:"シギュン",koge:"スカジ"},kigae:k=>{HM.kigae('lilac','rosk',HM.IS.rosk);if([3,4].includes(k))HM.kigae('chatora','lokiS',HM.IS.lokiS);},music:MU,Q:[["だい1もん。\nロキの いえには とびらが\nいくつ あった？§第1問。\nロキの家には扉が\nいくつあった？",["4つ§四つ","540","ひとつも ない§一つもない"],0,"せいかい！\nどの ほうがくも みはれるように\nしたんだ。§正解！\nどの方角も見張れるように\nしたんだ。"],["だい2もん。\nロキは なにに なって かくれた？§第2問。\nロキは何になって隠れた？",["ワシ","うま§馬","サケ"],2,"せいかい！\nたきの なかに\nかくれて いたんだ。§正解！\n滝の中に\n隠れていたんだ。"],["だい3もん。\nシギュンは なにを して いる？§第3問。\nシギュンは何をしている？",["うたを うたう§歌を歌う","うつわで どくを うける§器で毒を受ける","りんごを くばる§りんごを配る"],1,"せいかい！\nロキを まもる ために、ずっと\nそばに いるんだ。§正解！\nロキを守るために、ずっと\nそばにいるんだ。"]],
R:{d:['サケになったロキ'],w:SHI,i:"にげた ロキは、とびらが 四つの いえに すみ、ひるは サケに なって たきに かくれた。じぶんで あみを はつめいし、もやしたが、はいの かたちから かみがみは あみを つくる。トールが しっぽを つかみ、ロキは いわに つながれた。つまの シギュンが そばに いる。§逃げたロキは、扉が四つの家に住み、昼はサケになって滝に隠れた。自分で網を発明し、燃やしたが、灰の形から神々は網を作る。トールがしっぽをつかみ、ロキは岩につながれた。妻のシギュンがそばにいる。",s:KOTO,L:["サケの しっぽの つけねが ほそいのは、トールが ぎゅっと つかんだからだと かかれて いる。§サケのしっぽの付け根が細いのは、トールがぎゅっとつかんだからだと書かれている。","うつわが いっぱいに なって すてに いく あいだ、どくが おちて ロキが みを ふるわせる。それが じしんだと いう。§器がいっぱいになって捨てに行く間、毒が落ちてロキが身を震わせる。それが地震だという。","もとの ほんでは ロキの むすこたちも つらい めに あう。この えほんでは はぶいた。§元の本ではロキの息子たちもつらい目にあう。この絵本では省いた。"]},G:{n:"サケを つかまえろ！§サケを捕まえろ！"},P:[
{n:"四つの とびらの いえ§四つの扉の家",async f(){
await enter('iwayama',[['chatora',0,2.9,0,0,.84]]);
await say('chatora',"ひがし よし！ にし よし！\nきた よし！ みなみ……よし！§東よし！西よし！\n北よし！南……よし！",{f:'shock'});
await Ta([0,1.0,3.5],4,'とびらを しめよう！§扉を閉めよう！',async i=>{sfx('creak');c.chatora.tiltG.rotation.y=[.8,-.8,3.14,0][i];hop('chatora',.15)});
await say('chatora',"……さみしい いえやなあ。§……寂しい家やなあ。",{f:'sad'});
await say('chatora',"（バルドル、わろてたな……。）§（バルドル、笑てたな……。）",{f:'sad',k:'omou'});
}},
{n:"あみの はつめい§網の発明",async f(){
await enter('iwayama',[['chatora',-.9,2.9,.3,0,.84]]);
const a=Pu(B.ami(1.0,1.1,'#d8c090'),.6,.1,3.2,1.0);
await say('chatora',"わいを つかまえるなら……\nこんな どうぐ かな。あみや！§わいを捕まえるなら……\nこんな道具かな。網や！",{f:'wide'});
await say('chatora',"あかん！ みんなが きた！§あかん！みんなが来た！",{f:'shock'});
const h=Pu(B.hono7(1.4),.9,.03,3.5,1.4);
await Hi('down',[.7,1.0,3.7],'ゆびを したへ うごかして、|あみを もやそう！§指を下へ動かして、|網を燃やそう！',v=>a.scale.setScalar(1-.95*v),{sfx:'kusha',n:4});
a.visible=false;
await read("でも、はいが\nあみの かたちに のこりました。§でも、灰が\n網の形に残りました。");
}},
{n:"たきの サケ§滝のサケ",async f(){
await enter('numi',[['boss',-1.7,3.1,.5,0,.82],['kuro',1.9,3.3,-.5,0,.70]]);
const s=B.sakana('gin',1.5);add(s,-.3,.6,3.3);B.fx.push((dt,t)=>{if(!s.tome)s.position.y=.6+.12*S(t*3)});
await Hi('right',[0,1.0,3.9],'ゆびを みぎへ うごかして、|あみで おいかけよう！§指を右へ動かして、|網で追いかけよう！',v=>{s.position.x=-.3+1.5*v;if(Math.random()<.2)splash(s.position.x-.5,3.5,.5)},{sfx:'splash',n:6});
await Ha('up',2,[.3,1.2,3.9],'サケが はねる！|ゆびを うえへ はらって！§サケが跳ねる！|指を上へ払って！',async i=>{sfx('splash');s.tome=1;const x=s.position.x;await tween(.6,v=>{s.position.set(mix(x,i?-.9:.3,v),.6+1.3*S(v*PI),3.3)});s.tome=i;splash(s.position.x,3.3,.8)});
await say('boss',"つかまえたーーっ！！§捕まえたーーっ！！",{f:'happy'});
await read("トールは しっぽの つけねを\nぎゅっ。だから サケの しっぽは\nほそいのです。§トールはしっぽの付け根を\nぎゅっ。だからサケのしっぽは\n細いのです。");
}},
{n:"いわに つながれて§岩につながれて",async f(){
await enter('kajiN',[['chatora',0,2.8,0,0,.88],['koge',1.6,2.9,-.4,0,.80],['kuro',-1.6,2.9,.4,0,.80]]);
await say('kuro',"いたずらでは すまない ことを\nしたのだ、ロキ。§いたずらでは済まないことを\nしたのだ、ロキ。",{f:'sad'});
await say('chatora',"……わかっとる。§……分かっとる。",{f:'sad'});
const h=Pu(B.hebi9(2.0,'#8a62b8'),0,2.3,2.6,2.0);h.rotation.z=PI;h.position.y=3.35;
await read("うえには どくへび。ぽたり、ぽたりと\nしずくが おちて きます。§上には毒蛇。ぽたり、ぽたりと\nしずくが落ちてきます。");
await Ta([0,1.8,3.3],2,'しずくが……。§しずくが……。',async i=>{sfx('plop');Ba(0,1.7,3.1,12,['#a8f060','#8a5ac0'],.9);c.chatora.face('shock')});
}},
{n:"シギュンの うつわ§シギュンの器",async f(){
await enter('kajiN',[['chatora',.5,2.8,-.2,0,.86],['lilac',-.8,2.8,.4,0,.84]]);
const b=B.hachiB(1.3);add(b,.30,1.42,3.2);
await say('lilac',"わたしが うけとめます。\nずっと、ここに います。§わたしが受け止めます。\nずっと、ここにいます。",{f:'normal'});
await Os([.3,1.5,3.5],2.0,'ながく おさえて、|うつわを ささえよう。§長くおさえて、|器を支えよう。',v=>{b.position.y=1.42+.10*v;if(Math.random()<.12){sfx('plop')}});
await say('chatora',"……なんで、こんな わいに。§……なんで、こんなわいに。",{f:'sad'});
await say('lilac',"けっこんした とき、\nやくそくしたでしょう。§結婚した時、\n約束したでしょう。",{f:'happy'});
await read("うつわを すてに いく ときだけ、\nどくが おちて、ロキが ふるえます。\nそれが じしんだと いいます。§器を捨てに行く時だけ、\n毒が落ちて、ロキが震えます。\nそれが地震だと言います。");
}}]});

/* ── 第37章 ── */
NK.SHO({no:37,t:"フィンブルの ふゆ§フィンブルの冬",nm:{usumike:"たいようの ソール§太陽のソール",kinme:"ヘイムダル",kuro:"オーディン",hachi:"ガングレリ",sabi:"むらの ひと§村の人",cream:"むらの ひと§村の人"},kigae:k=>{HM.kigae('usumike','taiN',HM.IS.taiN);HM.kigae('sabi','tami5950',HM.IS.tami(0));HM.kigae('cream','tami4651',HM.IS.tami(1));},music:MU,Q:[["だい1もん。\nフィンブルの ふゆは どんな\nふゆ？§第1問。\nフィンブルの冬はどんな\n冬？",["あたたかい ふゆ§暖かい冬","1にちだけの ふゆ§1日だけの冬","なつが こない ふゆ§夏が来ない冬"],2,"せいかい！\nふゆが 三つ つづくんだ。§正解！\n冬が三つ続くんだ。"],["だい2もん。\nたいようは どう なった？§第2問。\n太陽はどうなった？",["オオカミに のまれた§オオカミに飲まれた","ねむった§眠った","うみに おちた§海に落ちた"],0,"せいかい！\nとうとう スコルが\nおいついたんだ。§正解！\nとうとうスコルが\n追いついたんだ。"],["だい3もん。\nヘイムダルは なにを ふいた？§第3問。\nヘイムダルは何を吹いた？",["シャボンだま§シャボン玉","ギャラルホルン","ろうそく"],1,"せいかい！\nせかいじゅうの かみがみが\nめを さましたんだ。§正解！\n世界中の神々が\n目を覚ましたんだ。"]],
R:{d:['フィンブルの　',['冬','ふゆ']],w:SHI,i:"なつの こない ふゆが 三つ つづく「フィンブルの ふゆ」。ひとびとは あらそい、オオカミは たいようと つきを のみこみ、ほしが おちる。せかいじゅが ふるえ、すべての くさりが ちぎれた。ヘイムダルが ギャラルホルンを ふきならす。§夏の来ない冬が三つ続く「フィンブルの冬」。人々は争い、オオカミは太陽と月を飲みこみ、星が落ちる。世界樹が震え、すべての鎖がちぎれた。ヘイムダルがギャラルホルンを吹き鳴らす。",s:KOTO,L:["536ねんごろ、かざんの ふんかで なつが とても さむく なった。その きおくが もとだと いう せつが ある。§536年ごろ、火山の噴火で夏がとても寒くなった。その記憶が元だという説がある。","ししゃの つめで つくられた ふね ナグルファルが うごきだす。だから つめを のばした まま ほうむっては いけないと かかれて いる。§死者の爪で作られた船ナグルファルが動き出す。だから爪を伸ばしたまま葬ってはいけないと書かれている。","「ラグナロク」は「かみがみの さだめ」と いう いみ。§「ラグナロク」は「神々の定め」という意味。"]},G:{n:"ひを たやすな§火を絶やすな"},P:[
{n:"なつが こない§夏が来ない",async f(){
await enter('yukk',[['sabi',-1.1,3.0,.3,0,.80],['cream',1.1,3.0,-.3,0,.76]]);
await say('sabi',"はるは まだかのう。§春はまだかのう。",{f:'sad'});
await say('cream',"もう 三ねんも ふゆだよ。§もう3年も冬だよ。",{f:'sad'});
const h=Pu(B.hono7(1.0),0,.03,3.4,1.0);
await Ta([0,.6,3.8],4,'さわって、|ひを まもろう！§さわって、|火を守ろう！',async i=>{sfx('kusha');h.scale.setScalar(1.0+.15*i);Ba(0,.6,3.5,18,['#ffb040','#ffe070'])});
await read("さむさで、ひとびとは\nけんかばかり。§寒さで、人々は\nけんかばかり。");
await say('cream',"みんなで あたたまれば いいのに。§みんなで温まればいいのに。",{f:'sad'});
}},
{n:"おいつかれた たいよう§追いつかれた太陽",async f(){
await enter('auro',[['usumike',1.2,2.9,-.3,0,.78]]);
const t=B.taiyo(.32),f=B.fen(1.1,'#3a3a4a');add(t,.9,2.5,2.3);add(f,-2.4,.9,2.4);
await say('usumike',"もう……はしれない。§もう……走れない。",{f:'sad'});
await Hi('right',[-.3,1.6,3.5],'ゆびを みぎへ うごかすと、|スコルが……！§指を右へ動かすと、|スコルが……！',v=>{f.position.x=-2.4+2.5*v;f.position.y=.9+.5*v},{sfx:'step',n:6});
t.visible=false;sfx('gon');L9('yami9x' in B.LT?'yami9x':'heln','#05070f',.8);Ba(.9,2.3,2.5,60,['#ffb040','#fff']);
await read("ぱくり。§ぱくり。");
await read("せかいが、まっくらに なりました。§世界が、真っ暗になりました。");
}},
{n:"ふるえる せかいじゅ§震える世界樹",async f(){
await enter('nemo',[['hachi',-1.6,3.3,.5,0,.70]]);
L9('aurL','#0a1630',.1);const y=B.yggd(1.05);add(y,.4,.03,2.3);
await Ta([.4,1.6,3.3],3,'きが ふるえて いる……。§木が震えている……。',async i=>{sfx('gon');tween(.7,v=>y.rotation.z=.05*S(v*50)*(1-v));await read(br(['ほしが おちます。§星が落ちます。','やまが くずれます。§山が崩れます。','すべての くさりが、|ちぎれました。§すべての鎖が、|ちぎれました。'][i]))});
await say('hachi',"じゃあ、フェンリルも！？\nロキも！？§じゃあ、フェンリルも！？\nロキも！？",{f:'shock'});
}},
{n:"ギャラルホルン",async f(){
await enter('asgy',[['kinme',0,2.7,0,0,.96]]);
await say('kinme',"……この ときが、きました。§……この時が、来ました。",{f:'normal'});
const t=B.tsunoS(1.6,'#f0e0b8',1);add(t,.9,.6,3.3);
await Os([.6,1.2,3.6],2.2,'ながく おさえて、|おもいきり ふこう！！§長くおさえて、|思いきり吹こう！！',v=>{t.position.y=.6+.5*v;if(Math.random()<.4)Ba(1.3,1.5,3.2,6,['#ffe27a','#fff'],2)});
sfx('chime');sfx('taiko');Ba(1.2,1.6,3.2,110,['#ffe27a','#fff','#58c8f0'],3.4);
await read("プオーーーーッ！！§プオーーーーッ！！");
await say('kinme',"かみがみよ、\nめを さませ！！§神々よ、\n目を覚ませ！！",{f:'angry'});
}},
{n:"しゅつじん§出陣",async f(){
await enter('asgy',[['kuro',0,2.6,0,0,.90],['boss',-1.5,2.9,.4,0,.86],['abi',1.5,2.9,-.4,0,.82]]);
await say('kuro',"どう なるかは、しって いる。§どうなるかは、知っている。",{f:'normal'});
await say('boss',"それでも いくんやろ。§それでも行くんやろ。",{f:'normal'});
await say('kuro',"ああ。まもりたい ものが\nあるからな。§ああ。守りたいものが\nあるからな。",{f:'happy'});
await Ta([0,1.1,3.5],3,'さわって、|みんなを はげまそう！§さわって、|みんなを励まそう！',async i=>{const n=['kuro','boss','abi'][i];sfx('taiko');hop(n,.3);c[n].face('angry');Ba([0,-1.5,1.5][i],1.3,3.1,24)});
await say('abi',"（……けん、あげちゃったん\nだった。）§（……剣、あげちゃったん\nだった。）",{f:'flat'});
}}]});

/* ── 第38章 ── */
NK.SHO({no:38,t:"ラグナロク§ラグナロク",nm:{kuro:"オーディン",boss:"トール",abi:"フレイ",hyou:"スルト",chatora:"ロキ",kinme:"ヘイムダル",saba:"テュール",kijishiro:"ヴィーザル"},kigae:k=>{HM.kigae('kijishiro','herm',HM.IS.herm);HM.kigae('chatora','loki',HM.IS.loki);},music:MU,Q:[["だい1もん。\nトールの さいごの あいては？§第1問。\nトールの最後の相手は？",["ヨルムンガンド","ネコ§猫","スルト"],0,"せいかい！\nたおした あと、9ほ あるいて\nたおれたんだ。§正解！\n倒した後、9歩歩いて\n倒れたんだ。"],["だい2もん。\nフェンリルに かったのは？§第2問。\nフェンリルに勝ったのは？",["フレイ","ヘイムダル","ヴィーザル"],2,"せいかい！\nオーディンの むすこで、あつい\nくつを はいて いるんだ。§正解！\nオーディンの息子で、厚い\n靴を履いているんだ。"],["だい3もん。\nスルトは さいごに なにを した？§第3問。\nスルトは最後に何をした？",["うたった§歌った","せかいを ひで つつんだ§世界を火で包んだ","かえった§帰った"],1,"せいかい！\nそれで、ふるい せかいは\nおわったんだ。§正解！\nそれで、古い世界は\n終わったんだ。"]],
R:{d:['ラグナロク'],w:SHI,i:"ビフレストが くずれ、さいごの たたかいが はじまる。オーディンは フェンリルに のまれ、むすこ ヴィーザルが かたきを うつ。トールは ヨルムンガンドを たおし、9ほ あるいて たおれる。フレイは けんが ないまま スルトに やぶれ、ヘイムダルと ロキは あいうちに なった。スルトの ひが せかいを つつむ。§ビフレストが崩れ、最後の戦いが始まる。オーディンはフェンリルに飲まれ、息子ヴィーザルが敵を討つ。トールはヨルムンガンドを倒し、9歩歩いて倒れる。フレイは剣がないままスルトに敗れ、ヘイムダルとロキは相討ちになった。スルトの火が世界を包む。",s:KOTO,L:["この えほんでは、たおれた かみがみが ひかりに なる かたちに した。§この絵本では、倒れた神々が光になる形にした。","ヴィーザルの くつは、ひとびとが くつを つくる とき すてた かわの きれはしで できて いる。§ヴィーザルの靴は、人々が靴を作る時に捨てた革の切れ端でできている。","この はなしは、ふるい し「ふじょの よげん」を もとに して いる。§この話は、古い詩「巫女の予言」を元にしている。"]},G:{n:"さいごの たたかい§最後の戦い"},P:[
{n:"くずれる にじ§崩れる虹",async f(){
await enter('ragn',[['kinme',-1.5,2.9,.4,0,.84],['hyou',1.5,2.9,-.4,0,.90]]);
const n=B.nijiB(1.05);add(n,0,.05,1.8);
await say('hyou',"ひの くにの ぐんぜいよ、\nすすめ！！§火の国の軍勢よ、\n進め！！",{f:'angry'});
await Hi('left',[0,1.5,3.5],'ゆびを ひだりへ うごかすと、|にじが……。§指を左へ動かすと、|虹が……。',v=>n.tomosu(1-v),{sfx:'kusha',n:6});
n.visible=false;Ba(0,1.6,2.2,80,['#f0605a','#f8e060','#58a8f0','#fff'],2.6);
await say('kinme',"……ビフレストが。§……ビフレストが。",{f:'sad'});
}},
{n:"オーディンと フェンリル§オーディンとフェンリル",async f(){
await enter('ragn',[['kuro',-1.5,3.0,.5,0,.88]]);
const f=Pu(B.fen(1.7,'#3a3a4a'),.9,.03,2.2,1.7);f.rotation.y=PI;const y=B.yariN(.9);add(y,-.9,.1,3.3);
await say('kuro',"……おおきく なったな。§……大きくなったな。",{f:'normal'});
await Ha('right',1,[0,1.3,3.7],'ゆびを はらって、|グングニルを なげよう！§指を払って、|グングニルを投げよう！',async()=>{sfx('whoosh');y.rotation.z=-PI/2;await tween(.4,v=>y.position.set(-.9+1.6*v,1.2,3.2));y.visible=false;Ba(.8,1.2,3,40,['#fff','#ffe27a'])});
await read("フェンリルは おおきな くちを あけ、\nオーディンを のみこみました。§フェンリルは大きな口を開け、\nオーディンを飲みこみました。");
await tween(.9,v=>{c.kuro.root.position.x=-1.5+1.7*v;c.kuro.root.scale.setScalar(1-.9*v)});c.kuro.on=false;Ba(.3,1.2,3.1,70,['#8ab0ff','#fff'],2);
await Aw('kijishiro',-1.3,3.1,.5,.84);
await say('kijishiro',"ちちうえ！！§父上！！",{f:'angry'});
await Hi('up',[0,1.2,3.7],'ゆびを うえへ うごかして、|ヴィーザルの くつで ふんばれ！§指を上へ動かして、|ヴィーザルの靴で踏ん張れ！',v=>{c.kijishiro.root.position.x=-1.3+1.0*v;f.rotation.z=.25*v},{sfx:'gon',n:4});
f.visible=false;sfx('chime');Ba(.9,1.2,2.8,110,['#8a8ab0','#fff','#ffe27a'],3);
await read("むすこの ヴィーザルが、\nオオカミに かちました。§息子のヴィーザルが、\nオオカミに勝ちました。");
}},
{n:"トールと ヨルムンガンド§トールとヨルムンガンド",async f(){
await enter('arashiu',[['boss',-1.2,3.0,.5,0,.90]]);
const y=B.yorm(1.0,{ikari:1});add(y,.9,.05,2.4);y.kuchi(.6);
await say('boss',"また あえたな、ヘビ。\n……いや、ネコやったか。§また会えたな、蛇。\n……いや、猫やったか。",{f:'happy'});
const m=B.mjol(1.2,1);add(m,-.5,1.0,3.5);
await Os([0,1.4,3.7],2.0,'ながく おさえて、|ミョルニルに ぜんぶの ちからを！§長くおさえて、|ミョルニルに全部の力を！',v=>{m.position.y=1+.9*v;m.scale.setScalar(1.2+.5*v)});
sfx('clang');sfx('gon');await tween(.35,v=>m.position.set(-.5+1.4*v,1.9+.3*S(v*PI),3.1));y.visible=false;m.visible=false;Ba(.9,1.6,2.9,130,['#a8d890','#a8d8ff','#fff'],3.4);
await read("ヘビは ひかりに なりました。§蛇は光になりました。");
await ten8([0,1,2].map(i=>()=>V(-.8+.55*i,.3,3.7)),'さわって、トールと あるこう。\n（あと {n}かい）§さわって、トールと歩こう。\n（あと{n}回）',async(p,i)=>{sfx('step');await tween(.5,v=>{c.boss.root.position.x=-1.2+.55*(i+v)});await read(br(['いち、に、さんぽ。§一、二、三歩。','し、ご、ろっぽ。§四、五、六歩。','しち、はち、……きゅうほ。§七、八、……九歩。'][i]))});
await say('boss',"……ようやったわ、わし。§……ようやったわ、わし。",{f:'sleep'});
c.boss.on=false;Ba(.45,1,3.1,80,['#a8d8ff','#fff','#ffe27a'],2);sfx('sparkle');
}},
{n:"それぞれの たたかい§それぞれの戦い",async f(){
await enter('ragn',[['abi',-1.7,2.9,.4,0,.78],['hyou',-.6,2.8,-.3,0,.80],['kinme',.7,2.8,.3,0,.78],['chatora',1.8,2.9,-.4,0,.78]]);
await say('abi',"けんが なくても、にげないよ。§剣がなくても、逃げないよ。",{f:'normal'});
await say('chatora',"……ヘイムダル。\nわい、どこで まちがえたんやろ。§……ヘイムダル。\nわい、どこで間違えたんやろ。",{f:'sad'});
await say('kinme',"ロキ。……あなたの わらいごえは、\nきらいでは なかった。§ロキ。……あなたの笑い声は、\n嫌いではなかった。",{f:'normal'});
await Ta([0,1.1,3.6],3,'さわると、ひかりに|なって いきます……。§さわると、光に|なっていきます……。',async i=>{sfx('sparkle');const n=['abi','kinme','chatora'][i],x=c[n].root.position.x;c[n].face('sleep');await wait(.2);c[n].on=false;Ba(x,1,3.1,70,[['#c8e070','#fff'],['#fff','#ffe27a'],['#a0f060','#f0a030','#fff']][i],2)});
await read("かみがみは、ひとり また ひとりと\nひかりに なりました。§神々は、一人また一人と\n光になりました。");
}},
{n:"せかいを つつむ ひ§世界を包む火",async f(){
await enter('ragn',[['hyou',0,2.7,0,0,.96]]);
const k=B.kenN(1.4,1);add(k,.9,.05,3.3);
await say('hyou',"これで、おわりだ。§これで、終わりだ。",{f:'normal'});
await Hi('up',[0,1.3,3.6],'ゆびを うえへ うごかして……。§指を上へ動かして……。',v=>{k.position.y=.05+.8*v;if(Math.random()<.4)Ba(rnd(-2,2),rnd(.3,1.6),3,6,['#ff6a20','#ffc040','#fff0a0'],2)},{sfx:'whoosh',n:6});
await read("ほのおが せかいを つつみ、\nだいちは うみに しずみました。§炎が世界を包み、\n大地は海に沈みました。");
L9('hajm','#05070f',1.4);c.hyou.on=false;k.visible=false;await wait(1.0);
await read("……そして、とても とても\nしずかに なりました。§……そして、とてもとても\n静かになりました。");
}}]});

/* ── 第39章 ── */
NK.SHO({no:39,t:"あたらしい せかい§新しい世界",nm:{shiro:"バルドル",tare:"ホズ",kijishiro:"リーヴ",cream:"リーヴスラシル",usumike:"あたらしい たいよう§新しい太陽",abi:"ヴィーザル",chashiro:"マグニ",boss:"モージ"},kigae:k=>{HM.kigae('tare','hoder',HM.IS.hoder);HM.kigae('kijishiro','mor',HM.IS.mor);HM.kigae('cream','mor2',HM.IS.mor2);HM.kigae('usumike','taiN',HM.IS.taiN);HM.kigae('abi','herm',HM.IS.herm);HM.kigae('chashiro','shar',HM.IS.shar);HM.kigae('boss','rosk',HM.IS.rosk);},music:MU,Q:[["だい1もん。\nたたかいの あと、うみから\nでて きたのは？§第1問。\n戦いの後、海から\n出てきたのは？",["ヘビ§蛇","みどりの だいち§緑の大地","おしろ§お城"],1,"せいかい！\nたねを まかなくても\nむぎが みのるんだ。§正解！\n種をまかなくても\n麦が実るんだ。"],["だい2もん。\nくさの なかで みつけたのは？§第2問。\n草の中で見つけたのは？",["きんの こま§金の駒","にんじん","くつした§靴下"],0,"せいかい！\nむかし かみがみが あそんだ\nボードゲームの こまだよ。§正解！\n昔神々が遊んだ\nボードゲームの駒だよ。"],["だい3もん。\nいきのこった にんげんは\nどこに いた？§第3問。\n生き残った人間は\nどこにいた？",["うみ§海","そら§空","きの もり§木の森"],2,"せいかい！\nあさつゆを のんで\nいきて いたんだ。§正解！\n朝つゆを飲んで\n生きていたんだ。"]],
R:{d:[['新','あたら'],'しい　',['世界','せかい']],w:SHI,i:"うみから みどりの だいちが あらわれ、たねを まかなくても むぎが みのる。ヴィーザルたち、トールの むすこ モージと マグニ、ヘルから もどった バルドルと ホズが くさの うえに すわり、むかしを かたりあう。もりに かくれて いた ふたりの にんげんから、また ひとが ふえて いく。§海から緑の大地が現れ、種をまかなくても麦が実る。ヴィーザルたち、トールの息子モージとマグニ、ヘルから戻ったバルドルとホズが草の上に座り、昔を語り合う。森に隠れていた二人の人間から、また人が増えていく。",s:KOTO,L:["のまれた たいようには むすめが いて、ははと おなじ みちを はしりつづける。§飲まれた太陽には娘がいて、母と同じ道を走り続ける。","リーヴは「いのち」、リーヴスラシルは「いのちを のぞむ もの」の いみと いわれる。§リーヴは「命」、リーヴスラシルは「命を望む者」の意味と言われる。","ミョルニルは マグニと モージが うけついだ。§ミョルニルはマグニとモージが受け継いだ。"]},G:{n:"きんの こまを さがそう§金の駒を探そう"},P:[
{n:"みどりの だいち§緑の大地",async f(){
await enter('numi',[]);
await read("しずかな うみの うえに……。§静かな海の上に……。");
const s=new T.Group();me(new T.SphereGeometry(1.7,40,16,0,PI*2,0,PI*.5),'#98cc68',s,0,0,0).scale.y=.34;for(let i=0;i<9;i++){const a=i*.7,t=i%3?B.mugi9(.55):B.ki8(.34,['#6ab058','#7cc068','#8acc74']);t.position.set(1.1*S(a)*(.4+.07*i),.48-.02*i,.7*Co(a)*(.4+.06*i));s.add(t)}HM.keep(s);add(s,0,-1.4,2.6);
await Hi('up',[0,1.2,3.7],'ゆびを うえへ うごかして、|だいちを よびだそう。§指を上へ動かして、|大地を呼び出そう。',v=>{s.position.y=-1.4+1.42*v},{sfx:'splash',n:5,len:.55});
sfx('chime');Ba(0,1,3,90,['#a8e080','#fff','#ffe27a'],2.4);
await read("あたらしい だいちが、\nうまれました。§新しい大地が、\n生まれました。");
}},
{n:"ただいま§ただいま",async f(){
await enter('atar',[['shiro',-.8,2.8,.3,0,.90],['tare',.8,2.8,-.3,0,.86]]);
await say('shiro',"ただいま。§ただいま。",{f:'happy'});
await say('tare',"バルドル。ぼくは……。§バルドル。僕は……。",{f:'sad'});
await say('shiro',"もう いいんですよ。\nてを つないで あるきましょう。§もういいんですよ。\n手をつないで歩きましょう。",{f:'happy'});
await Os([0,1.0,3.5],1.6,'ながく おさえて、|てを つなごう。§長くおさえて、|手をつなごう。',v=>{c.shiro.root.position.x=-.8+.35*v;c.tare.root.position.x=.8-.35*v;c.tare.face(v>.6?'happy':'sad')});
sfx('heart',1);Ba(0,1.2,3.3,40,['#f8a8b8','#fff','#ffe27a']);
}},
{n:"きんの こま§金の駒",async f(){
await enter('atar',[['abi',-1.7,3.0,.4,0,.78],['chashiro',1.6,3.0,-.4,0,.74],['boss',-.6,2.5,0,0,.72],['shiro',.6,2.5,0,0,.74]]);
await read("ヴィーザルと、トールの むすこたちも\nやって きました。§ヴィーザルと、トールの息子たちも\nやってきました。");
const q=[[-1.1,3.7],[.1,3.9],[1.2,3.7]].map(([x,z])=>{const g=new T.Group();me(new T.CylinderGeometry(.06,.09,.24,14),mt("#f0c450",{metalness:.5,roughness:.32}),g,0,.12,0);me(new T.SphereGeometry(.075,12,10),mt("#f0c450",{metalness:.5,roughness:.32}),g,0,.29,0);HM.keep(g);add(g,x,-.3,z);return g});
await ten8(q.map(o=>()=>V(o.position.x,.3,o.position.z)),ato('くさの なかを さわって、|さがしものを しよう！§草の中をさわって、|探し物をしよう！','つ','つ'),async(p,i)=>{sfx('ting',i*4);await tween(.4,v=>q[p.i].position.y=-.3+.33*v,'back');Ba(q[p.i].position.x,.4,3.9,16)});
await say('abi',"ちちうえたちが あそんで いた\nゲームの こまだ！§父上たちが遊んでいた\nゲームの駒だ！",{f:'wide'});
await say('chashiro',"つづき、やろう！§続き、やろう！",{f:'happy'});
await read("みんなは くさの うえに すわり、\nむかしの はなしを しました。§みんなは草の上に座り、\n昔の話をしました。");
}},
{n:"もりの ふたり§森の二人",async f(){
await enter('morik',[['kijishiro',-.7,2.9,.2,0,.84],['cream',.7,2.9,-.2,0,.82]]);
await say('kijishiro',"もう、でても いいかな。§もう、出てもいいかな。",{f:'normal'});
await say('cream',"あさつゆだけで、\nおなか ぺこぺこ。§朝つゆだけで、\nお腹ぺこぺこ。",{f:'normal'});
await Ta([0,1.0,3.5],3,'さわって、|ふたりを さそいだそう。§さわって、|二人を誘い出そう。',async i=>{sfx('sparkle');hop(i%2?'cream':'kijishiro',.2);Ba(0,1,3.3,16,['#a8e8ff','#fff']);if(i===2)L9('kawL','#5a7a6a',.8)});
await read("リーヴと リーヴスラシル。\nここから また、ひとが\nふえて いきます。§リーヴとリーヴスラシル。\nここからまた、人が\n増えていきます。");
}},
{n:"あたらしい たいよう§新しい太陽",async f(){
await enter('atar',[['usumike',0,2.8,0,0,.88]]);
await say('usumike',"おかあさんの みちを、\nこんどは わたしが はしるね。§お母さんの道を、\n今度はわたしが走るね。",{f:'happy'});
const t=B.taiyo(.34);add(t,-1.7,1.5,2.0);
await Hi('right',[0,2.0,3.2],'ゆびを みぎへ うごかして、|たいようを のぼらせよう！§指を右へ動かして、|太陽を昇らせよう！',v=>{t.position.set(-1.7+3.4*v,1.5+1.5*S(v*PI),2.0)},{sfx:'ting',n:8,len:.6});
sfx('chime');fl8(24,['#fff','#ffe08a','#f8b0c0']);
await read("おわりは、はじまりでした。§終わりは、始まりでした。");
}}]});

/* ── 第40章 ── */
NK.SHO({no:40,t:"のこされた ほん§残された本",nm:{hachi:"ガングレリ",kuro:"ハール",sabi:"スノッリ",cream:"でし§弟子",boss:"トール",mike:"フレイヤ"},kigae:k=>{HM.kigae('kuro','odinK',HM.IS.odinK);HM.kigae('gin','odinK',HM.IS.odinK);HM.kigae('saba','odinK',HM.IS.odinK);HM.kigae('cream','tami4651',HM.IS.tami(1));if([1].includes(k))HM.kigae('hachi','gylf',HM.IS.gylf);},music:MU,Q:[["だい1もん。\nおはなしが おわると、やかたは？§第1問。\nお話が終わると、館は？",["おおきく なった§大きくなった","きえた§消えた","もえた§燃えた"],1,"せいかい！\nガングレリは ひろい のはらに\nたって いたんだ。§正解！\nガングレリは広い野原に\n立っていたんだ。"],["だい2もん。\nエッダを まとめたと されるのは？§第2問。\nエッダをまとめたとされるのは？",["スノッリ","ギュルヴィ","ラタトスク"],0,"せいかい！\nアイスランドの せいじかで、\nしじんだよ。§正解！\nアイスランドの政治家で、\n詩人だよ。"],["だい3もん。\nなんの ために かかれた ほん？§第3問。\n何のために書かれた本？",["りょうりの ため§料理のため","うらないの ため§占いのため","しを まなぶ ため§詩を学ぶため"],2,"せいかい！\n40しょう、さいごまで\nよんだね！ おめでとう！§正解！\n40章、最後まで\n読んだね！おめでとう！"]],
R:{d:[['残','のこ'],'された　',['本','ほん']],w:SHI3,i:"はなしが おわると、おおきな おとが して やかたは きえ、ガングレリは のはらに たって いた。くにに かえった かれは、きいた ことを みんなに つたえる。その はなしを かきとめたのが、アイスランドの スノッリ・ストゥルルソンと されて いる。§話が終わると、大きな音がして館は消え、ガングレリは野原に立っていた。国に帰った彼は、聞いたことをみんなに伝える。その話を書き留めたのが、アイスランドのスノッリ・ストゥルルソンとされている。",s:KOTO2,L:["スノッリは 1179ねんに うまれ、1241ねんに なくなった。せいじかで、れきしの ほんも かいた。§スノッリは1179年に生まれ、1241年に亡くなった。政治家で、歴史の本も書いた。","ちゅうせいの うつしの ほんが いくつも のこって いる。ひとつずつ てで かきうつされ、ないように ちがいも ある。§中世の写本がいくつも残っている。一つずつ手で書き写され、内容に違いもある。","アイスランドは 1000ねんごろ キリストきょうの くにに なった。むかしの かみがみの はなしを、ことばの たからとして のこした。§アイスランドは1000年ごろキリスト教の国になった。昔の神々の話を、言葉の宝として残した。","「エッダ」と いう なまえの いみは、「ひいおばあさん」「しの ほん」など いくつかの せつが ある。§「エッダ」という名前の意味は、「ひいおばあさん」「詩の本」などいくつかの説がある。"]},G:{n:"エッダ そうまとめ§エッダ総まとめ"},P:[
{n:"もう おしまい§もうおしまい",async f(){
await enter('sanseki',[['kuro',-1.25,2.3,.1,.18,.68],['gin',1.25,2.3,-.1,.42,.68],['saba',0,2.2,0,.70,.68],['hachi',0,3.9,3.14,0,.64]]);
await say('kuro',"これより さきの ことは、\nだれも しらない。§これより先のことは、\nだれも知らない。",{f:'normal'});
await say('kuro',"きいた ことを、\nたいせつに つかうがよい。§聞いたことを、\n大切に使うがよい。",{f:'happy'});
await Ta([0,1.6,3.2],3,'さいごの しつもんを しよう。§最後の質問をしよう。',async i=>{sfx('ting',i*3);await read(br(['「かみさまたちは、|ほんとうに いたの？」§「神様たちは、|本当にいたの？」','「……。」§「……。」','三にんは、にっこり|わらいました。§三人は、にっこり|笑いました。'][i]))});
sfx('gon');c.hachi.face('shock');
await read("どーーーん！！§どーーーん！！");
}},
{n:"きえた やかた§消えた館",async f(){
await enter('fyo',[['hachi',0,2.8,0,0,.92]]);
await say('hachi',"……あれ？ やかたが ない。§……あれ？館がない。",{f:'wide'});
await Hi('right',[0,1.2,3.5],'ゆびを みぎへ うごかして、|みまわして みよう。§指を右へ動かして、|見回してみよう。',v=>c.hachi.tiltG.rotation.y=.9*S(v*PI*2),{sfx:'soft',n:4});
await say('hachi',"ひろい のはらと、かぜだけだ。§広い野原と、風だけだ。",{f:'happy'});
await say('hachi',"……へんそうしても、\nしっぽは おうさまの ままだった。§……変装しても、\nしっぽは王様のままだった。",{f:'flat'});
await say('hachi',"かえって、みんなに はなそう！§帰って、みんなに話そう！",{f:'happy'});
}},
{n:"かたりつぐ§語り継ぐ",async f(){
await enter('sal',[['hachi',0,2.6,0,0,.84],['cream',-1.5,3.1,.5,0,.68],['kijishiro',1.5,3.1,-.5,0,.68],['lilac',.8,3.7,-.4,0,.58]]);
await read("ギュルヴィは、きいた ことを\nみんなに はなしました。§ギュルヴィは、聞いたことを\nみんなに話しました。");
await Ta([0,1.1,3.5],4,'さわって、はなしを|つたえて いこう。§さわって、話を|伝えていこう。',async i=>{sfx('ting',i*3);hop(['cream','kijishiro','lilac','hachi'][i],.25);Ba(rnd(-1.2,1.2),1.3,3.3,14,['#ffe27a','#fff','#8ac8f0'])});
await read("ひとから ひとへ。おやから こへ。\nなんびゃくねんも つたわりました。§人から人へ。親から子へ。\n何百年も伝わりました。");
}},
{n:"スノッリの へや§スノッリの部屋",async f(){
await enter('isl',[['sabi',.7,2.8,-.2,0,.88],['cream',-1.3,3.0,.4,0,.76]]);
await say('sabi',"わしは スノッリ。\n1220ねんごろの アイスランドじゃ。§わしはスノッリ。\n1220年ごろのアイスランドじゃ。",{f:'normal'});
await say('cream',"むかしの しは、むずかしくて\nいみが わかりません。§昔の詩は、難しくて\n意味が分かりません。",{f:'wide'});
await say('sabi',"だから、はなしを まとめて\nかいて おくのじゃ。§だから、話をまとめて\n書いておくのじゃ。",{f:'happy'});
const h=await De(B.hon9(1.2),-.2,.03,3.7,1.2);
await Ha('right',3,[-.2,.7,3.9],'ゆびを みぎへ はらって、|はねペンで かこう！§指を右へ払って、|羽根ペンで書こう！',async i=>{sfx('paper');Ba(-.2,.5,3.8,18,['#fff','#ffe27a']);hop('sabi',.1)});
await say('sabi',"ネコの あしおとの ところは、\nちからを いれて かいたぞ。§猫の足音のところは、\n力を入れて書いたぞ。",{f:'flat'});
}},
{n:"つぎの ガングレリ§次のガングレリ",async f(){
await enter('auro',[['sabi',0,2.9,0,0,.82],['boss',-1.4,3.0,.3,0,.80],['mike',1.4,3.0,-.3,0,.78]]);
await say('sabi',"800ねん たって、この はなしは\nきみに とどいた。§800年たって、この話は\n君に届いた。",{f:'normal'});
await Ta([0,2.4,2.8],3,'そらを さわって、|オーロラに ほしを ともそう！§空をさわって、|オーロラに星をともそう！',async i=>{sfx('ting',i*4);const o=B.hoshi9(.22);o.tomosu(1);add(o,-1+i,2.8+.2*S(i*2),2.0);Ba(-1+i,2.8,2.3,40,['#5af0b0','#58c8f0','#fff'],2.4)});
await say('boss',"おもろかったやろ！§おもろかったやろ！",{f:'happy',k:'big'});
await say('mike',"つぎは、あなたが たびびとよ。\nだれかに はなして あげてね。§次は、あなたが旅人よ。\nだれかに話してあげてね。",{f:'happy'});
await say('sabi',"しつもんを わすれずにな。§質問を忘れずにな。",{f:'happy'});
}}]});
NK.KO.owari();
}
