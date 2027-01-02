/* エヌマ・エリシュ 第4幕 */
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
/* ── 第18章 ── */
NK.SHO({no:18,t:"ふたつに わけた うみ§二つに分けた海",nm:{kinme:"アヌ",saba:"エンリル"},kigae:k=>{},music:MU,Q:[["だい1もん。\nマルドゥクは うみの はんぶんを\nなにに した？§第1問。\nマルドゥクは海の半分を\n何にした？",["てん（そら）§天（空）","ふね§船","おうち§お家"],0,"せいかい！\n「ひものの さかな」みたいに\nふたつに ひらいたんだって。§正解！\n「干物の魚」みたいに\n二つに開いたんだって。"],["だい2もん。\nそらに ばんにんを\nおいたのは なぜ？§第2問。\n空に番人を\n置いたのはなぜ？",["さみしいから§寂しいから","みずが こぼれないように§水がこぼれないように","ほしを かぞえるため§星を数えるため"],1,"せいかい！\nてんの うえにも みずが\nあると かんがえたんだ。§正解！\n天の上にも水が\nあると考えたんだ。"],["だい3もん。\nそらが あおいのは、\nむかしの ひとの かんがえでは？§第3問。\n空が青いのは、\n昔の人の考えでは？",["ペンキを ぬった§ペンキを塗った","とりが ぬった§鳥が塗った","うみで できて いる§海でできている"],2,"せいかい！\nうみの みずが、そらの うえにも\nあると おもったんだね。§正解！\n海の水が、空の上にも\nあると思ったんだね。"]],
R:{d:[['二','ふた'],'つに　',['分','わ'],'けた　',['海','うみ']],w:SHI,i:"マルドゥクは ティアマトの からだを ふたつに わけ、はんぶんを もちあげて てんに した。みずが こぼれないように かんぬきを かけ、ばんにんを おいた。アプスの うえに、かみがみの いえも つくった。§マルドゥクはティアマトの体を二つに分け、半分を持ち上げて天にした。水がこぼれないようにかんぬきをかけ、番人を置いた。アプスの上に、神々の家も作った。",s:KOTO,L:["もとの しには「さかなの ひものの ように ふたつに さいた」と かかれて いる。§元の詩には「魚の干物のように二つに裂いた」と書かれている。","せいしょの「てんちそうぞう」にも、みずを うえと したに わける はなしが ある。§聖書の「天地創造」にも、水を上と下に分ける話がある。","てんを アヌ、そのあいだを エンリル、ちかの みずを エアが うけもった。§天をアヌ、その間をエンリル、地下の水をエアが受け持った。"]},G:{n:"かんぬきを かけよう§かんぬきをかけよう"},P:[
{n:"さて、どう する？§さて、どうする？",async f(){
await enter('heiya9',[['boss',0,2.7,0,0,.90]]);
const u=Pu(B.uzu2(1,['#3a6ac0','#a8c8ff','#fff']),0,.1,4.0,1.5);
await say('boss',"ばあちゃんの うみが、\nめの まえに ひろがっとる。§ばあちゃんの海が、\n目の前に広がっとる。",{f:'normal'});
await say('boss',"なにを つくろうかなあ。§何を作ろうかなあ。",{f:'flat'});
await Ta([0,.7,4.1],3,'うみを さわって、|かんがえよう。§海をさわって、|考えよう。',async i=>{splash(0,4.2,.6);sfx('soft');c.boss.face(['flat','wide','happy'][i]);await wait(.3)});
await say('boss',"……せや。\nはんぶんに したろ！§……せや。\n半分にしたろ！",{f:'happy'});
}},
{n:"うえと した§上と下",async f(){
await enter('heiya9',[]);
const g=new T.Group(),M=k=>new T.MeshStandardMaterial({color:k,roughness:.3,transparent:true,opacity:.86}),a=me(new T.SphereGeometry(1.5,44,20,0,PI*2,0,PI*.5),M('#4a8ae0'),new T.Group(),0,0,0).parent,b=me(new T.SphereGeometry(1.5,44,20,0,PI*2,PI*.5,PI*.5),M('#2f6ab0'),new T.Group(),0,0,0).parent;for(const g9 of[a,b])for(let i=0;i<22;i++){const t=i/22*PI*2;me(new T.SphereGeometry(.10+.03*(i%3),10,8),'#eaf8ff',g9,1.5*Co(t),0,1.5*S(t))}a.scale.z=b.scale.z=.55;add(a,0,1.5,2.8);add(b,0,1.5,2.8);
await read("マルドゥクは、うみの ひかりを\nおおきな かいの ように ひらきました。§マルドゥクは、海の光を\n大きな貝のように開きました。");
await Hi('up',[0,1.5,3.6],'ゆびを うえへ うごかして、|てんを もちあげよう！§指を上へ動かして、|天を持ち上げよう！',v=>{a.position.y=1.5+1.9*v;b.position.y=1.5-.75*v;b.scale.y=1-.55*v},{sfx:'gon',n:5,len:.5});
sfx('chime');Ba(0,2.3,2.9,90,['#a8d8ff','#fff','#ffe27a'],3);
await read("うえの はんぶんは てんに、\nしたの はんぶんは だいちに。§上の半分は天に、\n下の半分は大地に。");
}},
{n:"みずが もれる！§水がもれる！",async f(){
await enter('hosora9',[['boss',-.9,2.8,.2,0,.86],['saba',1.3,2.9,-.3,0,.80]]);
const A=ame8(36);
await say('saba',"てんから、みずが\nもれて いるぞ！§天から、水が\nもれているぞ！",{f:'shock'});
await say('boss',"あかん！ かさ、かさ！§あかん！傘、傘！",{f:'shock'});
await Ta([0,2.7,2.6],3,'さわって、てんに|かんぬきを かけよう！§さわって、天に|かんぬきをかけよう！',async i=>{const o=NKbox9(4.2,.16,.14,['#f0c450','#c8a040','#f0c450'][i]);add(o,-5,3.1-.42*i,2.2);sfx('whoosh');await tween(.35,v=>o.position.x=-5*(1-v),'in');sfx('gon');Ba(0,3.1-.42*i,2.4,18,['#ffe27a','#fff']);A.forEach((d,j)=>{if(j%3===i)d.scale.setScalar(.001)})});
await say('saba',"とまった！\nここは わたしが みはろう。§止まった！\nここはわたしが見張ろう。",{f:'happy'});
}},
{n:"かみがみの いえ§神々の家",async f(){
await enter('apsu9',[['boss',-1.5,2.9,.4,0,.82],['hachi',1.6,2.9,-.4,0,.80]]);
await say('boss',"とうちゃんの いえと、\nおなじ かたちに するで。§父ちゃんの家と、\n同じ形にするで。",{f:'normal'});
await say('hachi',"では、わたしが はかりましょう。§では、わたしが測りましょう。",{f:'happy'});
await Ta([0,1.0,3.5],4,'さわって、|いえを たてよう！§さわって、|家を建てよう！',async i=>{sfx('gon');const o=i<3?NKbox9(1.7-.3*i,.42,.9,['#d8b078','#c89a60','#d8b078'][i]):B.hoshi9(.22);Pu(o,0,i<3?.03+.43*i:1.62,2.9,1);o.tomosu&&o.tomosu(1);Ba(0,.5+.35*i,3.4,16)});
await say('hachi',"1ミリも ずれて いません。\nすばらしい。§1ミリもずれていません。\n素晴らしい。",{f:'flat'});
await read("てんは アヌ、そのあいだは エンリル、\nちかの みずは エア。\nそれぞれの すみかが できました。§天はアヌ、その間はエンリル、\n地下の水はエア。\nそれぞれの住みかができました。");
}}]});

/* ── 第19章 ── */
NK.SHO({no:19,t:"ほしと つきの こよみ§星と月の暦",nm:{usumike:"つきの シン§月のシン",kinme:"たいようの シャマシュ§太陽のシャマシュ"},kigae:k=>{HM.kigae('kinme','sham',HM.IS.sham);HM.kigae('usumike','sin',HM.IS.sin);},music:MU,Q:[["だい1もん。\nひとつの つきに、ほしは\nいくつずつ？§第1問。\n一つの月に、星は\nいくつずつ？",["1つ§一つ","3つ§三つ","100"],1,"せいかい！\n12かげつに、3つずつの\nめじるしを きめたんだ。§正解！\n12か月に、三つずつの\n目印を決めたんだ。"],["だい2もん。\nつきは なにの めじるし？§第2問。\n月は何の目印？",["ひにち§日にち","てんき§天気","あじ§味"],0,"せいかい！\nかたちを みれば、\nなんにちか わかるんだよ。§正解！\n形を見れば、\n何日か分かるんだよ。"],["だい3もん。\nまんげつは だいたい\nなんにちめ？§第3問。\n満月はだいたい\n何日目？",["1にちめ§1日目","7にちめ§7日目","15にちめ§15日目"],2,"せいかい！\n15にちめに、たいようと\nむかいあうんだ。§正解！\n15日目に、太陽と\n向かい合うんだ。"]],
R:{d:[['星','ほし'],'と　',['月','つき'],'の　',['暦','こよみ']],w:SHI,i:"マルドゥクは てんに ほしを ならべ、1ねんを 12の つきに わけ、それぞれに 3つの ほしを おいた。つきに よるを まかせ、みちかけで ひにちが わかるように した。§マルドゥクは天に星を並べ、1年を12の月に分け、それぞれに三つの星を置いた。月に夜を任せ、満ち欠けで日にちが分かるようにした。",s:KOTO,L:["しでは、7にちめに「はんぶんの かんむり」、15にちめに まんげつに なると かかれて いる。§詩では、7日目に「半分の冠」、15日目に満月になると書かれている。","バビロニアの ひとは ほしを よく しらべた。1しゅうかんが 7にち、1じかんが 60ぷんなのも、この ちほうの かんがえが もとに ある。§バビロニアの人は星をよく調べた。1週間が7日、1時間が60分なのも、この地方の考えが元にある。","ほしの みちの まんなかに おかれた「ネビル」は、もくせいなどと かんがえられて いる。§星の道の真ん中に置かれた「ネビル」は、木星などと考えられている。"]},G:{n:"つきの みちかけ§月の満ち欠け"},P:[
{n:"12の つき§12の月",async f(){
await enter('hoshi10',[['boss',0,2.8,0,0,.84]]);
await say('boss',"そらが さみしいなあ。\nほしを ならべよ！§空が寂しいなあ。\n星を並べよ！",{f:'happy'});
const O=[...Array(12)].map((_,i)=>{const a=-PI/2+i*PI/6,g=new T.Group();for(let k=0;k<3;k++){const o=B.hoshi9(.085);o.position.set((k-1)*.16,k===1?.10:0,0);g.add(o);o.name9=1}HM.keep(g);add(g,1.95*Co(a),2.35-1.25*S(a),1.9);return g});
await Ta([0,2.35,2.3],4,'さわって、|3つぶずつ ほしを ともそう！§さわって、|三粒ずつ星をともそう！',async i=>{for(let j=0;j<3;j++){const g=O[i*3+j];g.children.forEach(o=>o.tomosu&&o.tomosu(1));sfx('ting',(i*3+j)%12);Ba(g.position.x,g.position.y,2.1,8);await wait(.12)}});
await say('boss',"3つずつ、12で わけた。\nこれで 1ねんが わかるで。§三つずつ、12で分けた。\nこれで1年が分かるで。",{f:'normal'});
}},
{n:"まんなかの ほし ネビル§真ん中の星ネビル",async f(){
await enter('hoshi10',[['boss',-1.2,2.9,.3,0,.84]]);
const s=B.hoshi9(.34);add(s,1.0,2.3,2.0);
await Os([1.0,2.3,2.4],1.5,'ながく おさえて、|めじるしの ほしを ひからせよう！§長くおさえて、|目印の星を光らせよう！',v=>s.tomosu(v));
sfx('chime');Ba(1,2.3,2.3,50);
await say('boss',"ネビルや。みんなが\nみちに まよわんようにな。§ネビルや。みんなが\n道に迷わんようにな。",{f:'normal'});
await say('boss',"わしは もう\nまよったけど。§わしはもう\n迷ったけど。",{f:'flat'});
}},
{n:"つきの シン§月のシン",async f(){
await enter('hoshi10',[['boss',-1.5,3.0,.4,0,.78],['usumike',1.4,2.9,-.3,0,.84]]);
await say('boss',"シン。よるを たのむわ。§シン。夜を頼むわ。",{f:'normal'});
await say('usumike',"はい。かたちを かえて、\nひにちを しらせますね。§はい。形を変えて、\n日にちを知らせますね。",{f:'happy'});
const tk=v=>{const[k,g]=NK.cv(256,256);g.clearRect(0,0,256,256);g.fillStyle='#4a4a80';g.beginPath();g.arc(128,128,110,0,7);g.fill();g.fillStyle='#fff4c8';g.beginPath();g.arc(128,128,110,-PI/2,PI/2);const w=110*Math.abs(1-2*v);g.ellipse(128,128,w,110,0,PI/2,PI*1.5,v<.5);g.fill();return NK.tex(k)};const m=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({map:tk(.06),transparent:true,toneMapped:false}));add(m,0,2.5,2.0);
const D9=[[.06,'1にちめ。|ほそい ほそい みかづき。§1日目。|細い細い三日月。'],[.5,'7にちめ。|はんぶんの かんむり。§7日目。|半分の冠。'],[1,'15にちめ。|まんまるの まんげつ！§15日目。|まん丸の満月！'],[.5,'それから また、|すこしずつ かけて いきます。§それからまた、|少しずつ欠けていきます。']];
await Ta([0,2.5,2.4],4,'つきを さわって、|ひにちを すすめよう！§月をさわって、|日にちを進めよう！',async i=>{sfx('ting',i*3);m.material.map.dispose();m.material.map=tk(D9[i][0]);if(i===3)m.rotation.z=PI;m.material.needsUpdate=true;Ba(0,2.5,2.2,16,['#fff4c8','#fff']);await read(br(D9[i][1]))});
}},
{n:"よると ひる§夜と昼",async f(){
await enter('hoshi10',[['usumike',-1.2,2.8,.2,0,.84],['kinme',1.2,2.8,-.2,0,.84]]);
await say('kinme',"ひるは わたし、\nシャマシュに おまかせを！§昼はわたし、\nシャマシュにお任せを！",{f:'happy'});
await Hi('right',[0,1.6,3.0],'ゆびを みぎへ うごかして、|よるから ひるへ！§指を右へ動かして、|夜から昼へ！',v=>{L9(v<.5?'tenL':'kawL',v<.5?'#0a0c26':'#5a88b8',.05);if(v>.5)c.kinme.face('happy')},{sfx:'ting',n:6});
sfx('chime');const t8=Pu(B.taiyo(.34),0,2.7,2.0,1);Ba(0,2.7,2.2,40);
await say('usumike',"おやすみなさい。§おやすみなさい。",{f:'happy'});
await say('kinme',"おはよう！§おはよう！",{f:'happy'});
await read("こよみが できました。\nたねを まく ひも、おまつりの ひも、\nわかるように なったのです。§暦ができました。\n種をまく日も、お祭りの日も、\n分かるようになったのです。");
}}]});

/* ── 第20章 ── */
NK.SHO({no:20,t:"チグリスと ユーフラテス§チグリスとユーフラテス",nm:{kijishiro:"さかな とり§魚とり"},kigae:k=>{},music:MU,Q:[["だい1もん。\nふたつの おおきな かわは、\nティアマトの どこから？§第1問。\n二つの大きな川は、\nティアマトのどこから？",["め§目","みみ§耳","しっぽ"],0,"せいかい！\nなみだの ように、\nながれでたんだね。§正解！\n涙のように、\n流れ出たんだね。"],["だい2もん。\nくもと あめは、\nなにから できた？§第2問。\n雲と雨は、\n何からできた？",["わた§綿","ティアマトの あわ§ティアマトの泡","けむり§煙"],1,"せいかい！\nあわを あつめて、\nくもに したんだって。§正解！\n泡を集めて、\n雲にしたんだって。"],["だい3もん。\nこの ふたつの かわは、\nいまの どの くにを ながれる？§第3問。\nこの二つの川は、\n今のどの国を流れる？",["ブラジル","ニュージーランド","イラク"],2,"せいかい！\nその あいだの とちが\n「メソポタミア」だよ。§正解！\nその間の土地が\n「メソポタミア」だよ。"]],
R:{d:['チグリスと　ユーフラテス'],w:SHI,i:"マルドゥクは ティアマトの あわで くもを つくり、うえに やまを つんだ。りょうほうの めから、チグリスと ユーフラテスの かわが ながれだした。§マルドゥクはティアマトの泡で雲を作り、上に山を積んだ。両方の目から、チグリスとユーフラテスの川が流れ出した。",s:KOTO,L:["「メソポタミア」は ギリシャごで「かわの あいだ」と いう いみ。§「メソポタミア」はギリシャ語で「川の間」という意味。","しっぽは まげて、てんと ちを つなぐ「おおきな つな」（ドゥルマフ）に した。§しっぽは曲げて、天と地をつなぐ「大きな綱」（ドゥルマフ）にした。","あめの すくない とちなので、ひとびとは かわの みずを ひいて むぎを そだてた。§雨の少ない土地なので、人々は川の水を引いて麦を育てた。"]},G:{n:"ふねで くだろう§船で下ろう"},P:[
{n:"あわの くも§泡の雲",async f(){
await enter('heiya9',[['boss',0,2.7,0,0,.88]]);
const a=Pu(B.awa9(1.5),-1.4,.05,3.9,1.5),b=Pu(B.awa9(1.5),0,.05,4.2,1.5,.1),d=Pu(B.awa9(1.5),1.4,.05,3.9,1.5,.2);await wait(.4);
await say('boss',"ふわふわの あわや。\nこれ、そらに ええなあ。§ふわふわの泡や。\nこれ、空にええなあ。",{f:'happy'});
await ten8([a,b,d],ato('あわを さわって、|くもに しよう！§泡をさわって、|雲にしよう！','つ','つ'),async(p,i)=>{sfx('pop');const o=p.p,x=o.position.x;await tween(.6,v=>{o.position.y=.05+2.6*v;o.position.z=mix(3.9,2.0,v)});o.visible=false;const k=B.kumo9(1.3);add(k,x,2.6,2.0);Yu(k,2.6,.05,1.4);Ba(x,2.7,2.2,16,['#fff','#c8e8f8'])});
await say('boss',"あめも かぜも きりも、\nわしが うけもつで。§雨も風も霧も、\nわしが受け持つで。",{f:'normal'});
}},
{n:"やまを つむ§山を積む",async f(){
await enter('heiya9',[['boss',-1.7,3.1,.4,0,.78]]);
const C9=['#b89a6a','#a88a5c','#98a06a'];
await Hi('up',[.5,1.0,3.5],'ゆびを うえへ うごかして、|やまを もりあげよう！§指を上へ動かして、|山を盛り上げよう！',(()=>{const Y9=[-.5,.7,1.8].map((x,i)=>{const o=B.yama9(1.5-.1*i,C9[i],i===1?1:0);add(o,x,-1.8,2.2+.1*i);return o});return v=>Y9.forEach((o,i)=>o.position.y=mix(-1.8,.03,clamp(v*1.5-.2*i)))})(),{sfx:'gon',n:5});
sfx('chime');Ba(.7,1.3,2.7,40,['#c8b088','#fff','#a8c488']);
await say('boss',"やまの したから、\nわきみずも でて きたで。§山の下から、\n湧き水も出てきたで。",{f:'happy'});
}},
{n:"ふたつの かわ§二つの川",async f(){
await enter('kawag',[['boss',0,2.7,0,0,.88]]);
await read("ティアマトの ふたつの めから、\nみずが あふれました。§ティアマトの二つの目から、\n水があふれました。");
await Ha('left',1,[0,.8,4.0],'ゆびを ひだりへ はらって、|かわを ながそう！§指を左へ払って、|川を流そう！',async()=>{for(let j=0;j<4;j++){splash(-1.7,2.0+j*.65,.7);await wait(.12)}});
await read("こちらは チグリスがわ。§こちらはチグリス川。");
await Ha('right',1,[0,.8,4.0],'もう ひとつ！|こんどは みぎへ はらおう。§もう一つ！|今度は右へ払おう。',async()=>{for(let j=0;j<4;j++){splash(1.7,2.0+j*.65,.7);await wait(.12)}});
await read("こちらは ユーフラテスがわ。§こちらはユーフラテス川。");
await say('boss',"ばあちゃん、\nないとるんかな。§ばあちゃん、\n泣いとるんかな。",{f:'sad'});
await say('boss',"……いや。\nこれは、うれしいほうの\nなみだやな。§……いや。\nこれは、うれしい方の\n涙やな。",{f:'happy'});
}},
{n:"かわの めぐみ§川の恵み",async f(){
await enter('kawag',[['kijishiro',1.0,2.8,-.2,0,.84]]);
const f=Pu(B.fune9(1.2),-1.0,.05,3.8,1.2);Yu(f,.05,.04,2);
await Mo([B.mugi9(1.2),B.natsume(.62),B.ashi9(.95)],'かわの めぐみを みよう！§川の恵みを見よう！',['むぎ。|パンと ビールに なります。§麦。|パンとビールになります。','ナツメヤシ。|あまい みが なります。§ナツメヤシ。|甘い実がなります。','アシ。|ふねにも、ペンにも なります。§アシ。|船にも、ペンにもなります。'],{x:-.1,g:1.2});
await read("かわの あいだの とちは、\nゆたかな くにに なりました。§川の間の土地は、\n豊かな国になりました。");
await say('kijishiro',"……あれ？\nわたし、まだ\nうまれて いないのでは？§……あれ？\nわたし、まだ\n生まれていないのでは？",{f:'wide'});
}}]});

/* ── 第21章 ── */
NK.SHO({no:21,t:"にんげんの たんじょう§人間の誕生",nm:{kijishiro:"にんげん§人間",cream:"にんげん§人間",lilac:"にんげん§人間",saba:"エンリル"},kigae:k=>{},music:MU,Q:[["だい1もん。\nかみがみは なにに\nこまって いた？§第1問。\n神々は何に\n困っていた？",["しごとが おおすぎる§仕事が多すぎる","おやつが ない§おやつがない","さむすぎる§寒すぎる"],0,"せいかい！\nほりを ほったり、\nたいへんだったんだ。§正解！\n堀を掘ったり、\n大変だったんだ。"],["だい2もん。\nにんげんは なにを もとに\nつくられた？§第2問。\n人間は何を元に\n作られた？",["ほしの かけら§星のかけら","キングの ち§キングの血","きの み§木の実"],1,"せいかい！\nこの えほんでは、\nいのちの しずくに したよ。§正解！\nこの絵本では、\n命のしずくにしたよ。"],["だい3もん。\nにんげんを つくったのは？§第3問。\n人間を作ったのは？",["ラフム","カカ","エア"],2,"せいかい！\nマルドゥクが かんがえて、\nエアが つくったんだよ。§正解！\nマルドゥクが考えて、\nエアが作ったんだよ。"]],
R:{d:[['人間','にんげん'],'の　',['誕生','たんじょう']],w:SHI,i:"はたらきつかれた かみがみの ために、マルドゥクは にんげんを つくろうと かんがえた。たたかいを すすめた つみで キングが えらばれ、その ちから エアが にんげんを つくった。§働き疲れた神々のために、マルドゥクは人間を作ろうと考えた。戦いを進めた罪でキングが選ばれ、その血からエアが人間を作った。",s:KOTO,L:["もとの しでは キングの いのちが うばわれる。この えほんでは、しずくを わけて もらう かたちに した。§元の詩ではキングの命が奪われる。この絵本では、しずくを分けてもらう形にした。","にんげんは「かみがみの しごとを かわる ため」に つくられたと される。むかしの ひとの かんがえで ある。§人間は「神々の仕事を代わるため」に作られたとされる。昔の人の考えである。","『アトラ・ハシース』の しでは、かみの ちと ねんどを まぜて にんげんを つくる。§『アトラ・ハシース』の詩では、神の血と粘土を混ぜて人間を作る。"]},G:{n:"ねんどを こねよう§粘土をこねよう"},P:[
{n:"つかれた かみがみ§疲れた神々",async f(){
await enter('koji',[['saba',-1.3,2.8,.3,0,.80],['gin',0,3.0,0,0,.80],['kinme',1.3,2.8,-.3,0,.80]]);
await say('saba',"かわの どろを すくって、\nむぎを そだてて……。\nこしが いたい。§川の泥をすくって、\n麦を育てて……。\n腰が痛い。",{f:'sad'});
await Ta([0,1.0,3.4],3,'かたを もんで あげよう。§肩をもんであげよう。',async i=>{const n=['saba','gin','kinme'][i];sfx('mochi');c[n].face('happy');await tween(.5,v=>c[n].tiltG.rotation.z=.08*S(v*PI*4));await wait(.1)});
await say('gin',"かみさまも、\nかたは こるのじゃ。§神様も、\n肩はこるのじゃ。",{f:'flat'});
}},
{n:"マルドゥクの おもいつき§マルドゥクの思いつき",async f(){
await enter('kamiya',[['boss',-1.1,2.8,.3,0,.88],['hachi',1.1,2.8,-.3,0,.84]]);
await say('boss',"とうちゃん！\nええこと おもいついた！§父ちゃん！\nええこと思いついた！",{f:'happy'});
await say('boss',"「にんげん」を つくって、\nいっしょに はたらいて もらうんや。§「人間」を作って、\n一緒に働いてもらうんや。",{f:'normal'});
await say('hachi',"なるほど。それには、\nかみさまの いのちが\nひとしずく いりますね。§なるほど。それには、\n神様の命が\n一しずくいりますね。",{f:'normal'});
await Ka(['ラフム','ムンム','キング'],'だれの しずくに しよう？§だれのしずくにしよう？',['ラフムは なにも|わるい ことを して いません。§ラフムは何も|悪いことをしていません。','ムンムは まだ|つながれて います。§ムンムはまだ|つながれています。','「たたかいを すすめたのは|キングだ」と みんなが いいました。§「戦いを進めたのは|キングだ」と皆が言いました。']);
}},
{n:"いのちの しずく§命のしずく",async f(){
await enter('kamiya',[['chatora',0,2.8,0,0,.86],['hachi',-1.7,3.1,.4,0,.76]]);
HM.kigae('chatora','kinR9',HM.IS.kinguN);
await say('chatora',"わい、えらい こと して しもた。\n……なんでも するわ。§わい、えらいことしてしもた。\n……何でもするわ。",{f:'sad'});
const g=NK.glow('#ff9a8a',1.3,.1),d=me(new T.SphereGeometry(.13,20,16),new T.MeshStandardMaterial({color:'#f0505a',emissive:'#c81a2a',emissiveIntensity:.5,roughness:.2}),new T.Group(),0,0,0).parent;add(g,0,.9,3.3);add(d,0,.9,3.4);d.scale.setScalar(.01);
await Os([0,.9,3.6],2.0,'ながく おさえて、|いのちの しずくを わけて もらおう。§長くおさえて、|命のしずくを分けてもらおう。',v=>{d.scale.setScalar(.01+v);g.material.opacity=.1+.7*v;d.position.y=.9+.5*v;g.position.y=.9+.5*v});
sfx('chime');Ba(0,1.4,3.5,40,['#ff9a8a','#fff','#ffe27a']);
await say('chatora',"……あれ？\nむねが ぽかぽか する。§……あれ？\n胸がぽかぽかする。",{f:'happy'});
}},
{n:"エアの てしごと§エアの手仕事",async f(){
await enter('apsu9',[['hachi',-1.5,2.9,.4,0,.84]]);
await say('hachi',"これは むずかしい しごとです。\nわたしに しか できません。§これは難しい仕事です。\nわたしにしかできません。",{f:'normal'});
const A=[0,1,2].map(i=>Pu(B.ningyo9(1.1,['#c89a68','#b88858','#d8ac78'][i]),-.35+1.05*i,.03,3.9,1.1,i*.12));await wait(.5);
await ten8(A,ato('さわって、|いのちの しずくを わけよう！§さわって、|命のしずくを分けよう！','にん','人'),async(p,i)=>{const o=p.p,n=['cream','kijishiro','lilac'][p.i],x=o.position.x;sfx('sparkle');Ba(x,.8,4,30,['#ff9a8a','#ffe27a','#fff']);await tween(.3,v=>o.scale.setScalar(1.1+.2*S(v*PI)));o.visible=false;await Aw(n,x,3.4,-.1,.62);c[n].face('happy');sfx('chime')});
await say('cream',"……おなか、すいた！§……おなか、すいた！",{f:'wide'});
await say('hachi',"さいしょの ことばが、\nそれですか。§最初の言葉が、\nそれですか。",{f:'flat'});
}},
{n:"にんげんと かみがみ§人間と神々",async f(){
await enter('kawag',[['boss',0,2.5,0,0,.84],['cream',-1.6,3.2,.3,0,.62],['kijishiro',1.6,3.2,-.3,0,.66],['lilac',.8,3.7,-.2,0,.62]]);
await say('kijishiro',"はたけは まかせて ください！§畑は任せてください！",{f:'happy'});
await say('lilac',"でも、おなかが すいたり、\nけんかを したり しますよ。§でも、おなかがすいたり、\nけんかをしたりしますよ。",{f:'normal'});
await say('boss',"かまへん。\nわしらも おなじや。§かまへん。\nわしらも同じや。",{f:'happy'});
await Ta([0,1.0,3.7],3,'みんなで、はたけの|たねを まこう！§みんなで、畑の|種をまこう！',async i=>{sfx('mame');for(const n of['cream','kijishiro','lilac'])hop(n,.2);Pu(B.mugi9(.8),-1.9+1.9*i,.03,4.3,.8);await wait(.25)});
await read("しずくを わけた キングの こころも、\nにんげんの なかで\nいきつづけて いるそうです。§しずくを分けたキングの心も、\n人間の中で\n生き続けているそうです。");
await say('chatora',"（この えほんの\nそうさくやで。）§（この絵本の\n創作やで。）",{f:'happy',k:'omou'});
}}]});

/* ── 第22章 ── */
NK.SHO({no:22,t:"バビロンの まちづくり§バビロンの町づくり",nm:{kijishiro:"にんげん§人間",saba:"エンリル"},kigae:k=>{HM.kigae('boss','maruO',HM.IS.maruO);},music:MU,Q:[["だい1もん。\nレンガづくりに どれくらい\nかかった？§第1問。\nレンガ作りにどれくらい\nかかった？",["1ねん§1年","1にち§1日","100ねん§100年"],0,"せいかい！\nつぎの としに、\nてっぺんまで つんだんだ。§正解！\n次の年に、\nてっぺんまで積んだんだ。"],["だい2もん。\nマルドゥクの しんでんの\nなまえは？§第2問。\nマルドゥクの神殿の\n名前は？",["パルテノン","エサギル","ピラミッド"],1,"せいかい！\n「あたまを たかく あげた いえ」と\nいう いみだよ。§正解！\n「頭を高く上げた家」と\nいう意味だよ。"],["だい3もん。\nマルドゥクの ゆみは\nどう なった？§第3問。\nマルドゥクの弓は\nどうなった？",["おれた§折れた","うった§売った","ほしに なった§星になった"],2,"せいかい！\nアヌが そらに かざって\nくれたんだ。§正解！\nアヌが空に飾って\nくれたんだ。"]],
R:{d:['バビロンの　',['町','まち'],'づくり'],w:SHI,i:"かみがみは おれいに、マルドゥクの ための まち バビロンを つくった。1ねん かけて レンガを やき、つぎの としに しんでん エサギルを たてた。うたげの せきで、マルドゥクの ゆみは ほしに なった。§神々はお礼に、マルドゥクのための町バビロンを作った。1年かけてレンガを焼き、次の年に神殿エサギルを建てた。宴の席で、マルドゥクの弓は星になった。",s:KOTO,L:["「バビロン」は「かみの もん」の いみと されて いた。§「バビロン」は「神の門」の意味とされていた。","ほんとうの バビロンは、イラクの バグダードの みなみ 85キロほどに ある。2019ねんに せかいいさんに なった。§本当のバビロンは、イラクのバグダードの南85キロほどにある。2019年に世界遺産になった。","あおい レンガの「イシュタルもん」は、ドイツの はくぶつかんに ふくげんされて いる。§青いレンガの「イシュタル門」は、ドイツの博物館に復元されている。","せいしょの「バベルの とう」の はなしは、この まちの たかい とうが もとと みられて いる。§聖書の「バベルの塔」の話は、この町の高い塔が元と見られている。"]},G:{n:"レンガを つもう§レンガを積もう"},P:[
{n:"おれいが したい§お礼がしたい",async f(){
await enter('kamiya',[['boss',0,2.3,0,0,.84],['saba',-1.3,3.2,.4,0,.74],['kinme',1.3,3.2,-.4,0,.74]]);
await say('saba',"マルドゥクさま。\nおれいに、いえを たてましょう。§マルドゥク様。\nお礼に、家を建てましょう。",{f:'happy'});
await say('boss',"ほんまに！？\nほな、みんなが よる\nやすめる まちが ええ。§ほんまに！？\nほな、みんなが夜\n休める町がええ。",{f:'happy'});
await maki8('バビロン\nかみがみの いえ§バビロン\n神々の家',2.0,'ゆびを みぎへ うごかして、\nまちの なまえを ひらこう！§指を右へ動かして、\n町の名前を開こう！');
await say('boss',"なまえは バビロン。\nみんなが あつまる いえや。§名前はバビロン。\nみんなが集まる家や。",{f:'normal'});
}},
{n:"レンガを やこう§レンガを焼こう",async f(){
await enter('koji',[['saba',-1.4,2.9,.3,0,.78],['kijishiro',1.4,2.9,-.3,0,.76]]);
await say('saba',"どろを こねて、\nかたに いれて、やくのだ！§泥をこねて、\n型に入れて、焼くのだ！",{f:'happy'});
await Ta([0,.5,4.0],5,'さわって、レンガを|どんどん つくろう！§さわって、レンガを|どんどん作ろう！',async i=>{sfx('gon');for(let j=0;j<2;j++){const k=i*2+j;Pu(B.renga(.95,['#c87a4a','#b86a3e','#d88a58'][k%3]),-1.1+.55*(k%5),.03+.20*Math.floor(k/5),3.9,.95,j*.08)}hop(i%2?'saba':'kijishiro',.18);await wait(.2)});
await say('kijishiro',"これを 1ねん……。\nはなの なかまで どろです。§これを1年……。\n鼻の中まで泥です。",{f:'flat'});
}},
{n:"てっぺんまで！§てっぺんまで！",async f(){
await enter('koji',[['boss',-1.9,3.3,.4,0,.68]]);
const j9=B.jigu(1.15,5);add(j9,.35,-1.9,2.1);
await Hi('up',[.3,1.2,3.5],'ゆびを うえへ うごかして、|とうを たかく！§指を上へ動かして、|塔を高く！',v=>j9.position.y=mix(-1.9,.03,v),{sfx:'gon',n:6,len:.55});
sfx('chime');sfx('hakushu',2);Ba(.35,2.0,2.5,90,['#ffe27a','#fff','#8ac8f0'],2.8);
await say('boss',"たっかーー！！§高っかーー！！",{f:'happy',k:'big'});
await read("「エサギル」。\nあたまを たかく あげた いえです。§「エサギル」。\n頭を高く上げた家です。");
}},
{n:"あおい もん§青い門",async f(){
await enter('babi',[['kijishiro',-1.9,3.3,.4,0,.70]]);
const m=Pu(B.mon9(1.05),.3,.03,2.3,1.05);
await say('kijishiro',"まちの もんは あおい レンガ。\nリュウも いますよ。§町の門は青いレンガ。\n竜もいますよ。",{f:'happy'});
await Ta([.3,1.2,2.8],2,'もんを さわって、|まちに はいろう！§門をさわって、|町に入ろう！',async i=>{sfx(i?'chime':'creak');Ba(.3,1.1,2.7,30,['#8ac8f0','#f0c450','#fff']);if(i){const o=Pu(B.musshu(.9),.3,.03,3.4,.9);hop('kijishiro',.2)}});
await read("マルドゥクの おともの\nムシュフシュが、おでむかえ。§マルドゥクのお供の\nムシュフシュが、お出迎え。");
}},
{n:"ゆみの ほし§弓の星",async f(){
await enter('babiyo',[['boss',-.9,2.8,.2,0,.84],['kinme',1.0,2.8,-.3,0,.82]]);
await say('kinme',"まちの おいわいだ。\nその ゆみを、かして ごらん。§町のお祝いだ。\nその弓を、貸してごらん。",{f:'happy'});
const y=B.yumi9(1.0);add(y,-.2,.9,3.3);const z=B.seiza('yumi',1.0);add(z,.1,2.0,1.9);
await Hi('up',[0,1.8,3.0],'ゆびを うえへ うごかして、|ゆみを そらへ！§指を上へ動かして、|弓を空へ！',v=>{y.position.set(-.2+.3*v,.9+1.5*v,3.3-1.2*v);y.scale.setScalar(1-.6*v);z.tomosu(clamp(v*2-1))},{sfx:'ting',n:7});
y.visible=false;sfx('chime');Ba(.1,2.8,2.1,70);
await say('kinme',"「ゆみの ほし」だ。\nもう、たたかわなくて いい。§「弓の星」だ。\nもう、戦わなくていい。",{f:'happy'});
await say('boss',"……うん。\nこれで、よく ねむれるわ。§……うん。\nこれで、よく眠れるわ。",{f:'happy'});
}}]});
}
