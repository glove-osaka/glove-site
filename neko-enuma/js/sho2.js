/* エヌマ・エリシュ 第2幕 */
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
/* ── 第7章 ── */
NK.SHO({no:7,t:"ティアマトの いかり§ティアマトの怒り",nm:{kijishiro:"ふるい かみ§古い神",lilac:"ふるい かみ§古い神"},kigae:k=>{HM.kigae('kijishiro','fur9',HM.IS.fur9);HM.kigae('lilac','fur8',HM.IS.fur8);},music:MU,Q:[["だい1もん。\nティアマトは なにで\nねむれなく なった？§第1問。\nティアマトは何で\n眠れなくなった？",["マルドゥクの かぜ§マルドゥクの風","ネズミの こえ§ネズミの声","おつきさま§お月様"],0,"せいかい！\n4つの かぜが\nなみを たてたんだね。§正解！\n四つの風が\n波を立てたんだね。"],["だい2もん。\nティアマトを せめたのは？§第2問。\nティアマトを責めたのは？",["エア","ふるい かみがみ§古い神々","ダムキナ"],1,"せいかい！\n「アプスの ときも\nだまって いたね」と いったんだ。§正解！\n「アプスの時も\n黙っていたね」と言ったんだ。"],["だい3もん。\nティアマトは どう きめた？§第3問。\nティアマトはどう決めた？",["たびに でる§旅に出る","ねむる§眠る","たたかう§戦う"],2,"せいかい！\nやさしい おかあさんが、\nとうとう おこったんだ。§正解！\n優しいお母さんが、\nとうとう怒ったんだ。"]],
R:{d:['ティアマトの　',['怒','いか'],'り'],w:SHI,i:"かぜに ゆられて ねむれない ティアマトに、ふるい かみがみが つめよった。「アプスの ときも だまって いた」と せめられ、ティアマトは とうとう たたかう ことを きめた。§風に揺られて眠れないティアマトに、古い神々がつめ寄った。「アプスの時も黙っていた」と責められ、ティアマトはとうとう戦うことを決めた。",s:KOTO,L:["ティアマトは、ただの わるものでは ない。がまんを かさねた おかあさんとしても えがかれて いる。§ティアマトは、ただの悪者ではない。我慢を重ねたお母さんとしても描かれている。","「ティアマト」は アッカドごの「うみ」（ティアムトゥム）から きた なまえ。§「ティアマト」はアッカド語の「海」（ティアムトゥム）から来た名前。","しの なかに、りゅうの すがたとは はっきり かかれて いない。りゅうに えがくのは、あとの じだいの そうぞうが おおい。§詩の中に、竜の姿とははっきり書かれていない。竜に描くのは、後の時代の想像が多い。"]},G:{n:"うみを しずめよう§海を静めよう"},P:[
{n:"ひるも よるも§昼も夜も",async f(){
await enter('tiaumi',[['mike',0,2.7,0,0,.92]]);
await say('mike',"かぜが とまらない。\nひるも、よるも。§風が止まらない。\n昼も、夜も。",{f:'sad'});
await Ha('left',3,[0,1.0,3.9],'ゆびを ひだりへ はらって、|なみを しずめて あげよう。§指を左へ払って、|波を静めてあげよう。',async i=>{sfx('splash');splash(1.2-1.2*i,3.9,.8);await wait(.5);sfx('whoosh');await tween(.5,v=>c.mike.root.position.x=.2*S(v*PI*2));c.mike.face('sad')});
await say('mike',"しずめても、しずめても、\nまた ゆれる……。§静めても、静めても、\nまた揺れる……。",{f:'flat'});
}},
{n:"ふるい かみがみ§古い神々",async f(){
await enter('tiaumi',[['mike',.9,2.8,-.2,0,.88],['kijishiro',-.7,3.1,.3,0,.74],['lilac',-1.9,3.1,.4,0,.74]]);
await say('kijishiro',"ティアマトさま。\nわたしたちも ねむれません。§ティアマト様。\nわたしたちも眠れません。",{f:'sad'});
await say('lilac',"アプスさまが たおれた ときも、\nだまって いましたね。§アプス様が倒れた時も、\n黙っていましたね。",{f:'angry'});
await Ta([.9,.9,3.4],3,'ティアマトの むねが|ちくりと いたむ……。§ティアマトの胸が|ちくりと痛む……。',async i=>{sfx('soft');Ba(.9,.9,3.3,10,['#a8c8ff','#8a6ab8']);c.mike.face(['flat','sad','sad'][i]);await tween(.4,v=>c.mike.tiltG.rotation.x=.10*(i+v))});
await say('mike',"……わたしは、とめられなかった。§……わたしは、止められなかった。",{f:'sad'});
await say('kijishiro',"たたかって ください！\nこんどこそ！§戦ってください！\n今度こそ！",{f:'angry'});
}},
{n:"ふたつの こころ§二つの心",async f(){
await enter('tiaumi',[['mike',0,2.7,0,0,.92]]);
await read("ティアマトの なかで、\nふたつの こころが ゆれました。§ティアマトの中で、\n二つの心が揺れました。");
await Ka(['まもりたい§守りたい','ゆるせない§許せない'],'こころの こえを きこう。§心の声を聞こう。',['あの こたちは、わたしの こ。|わたしが うんだのだもの。§あの子たちは、わたしの子。|わたしが産んだのだもの。','アプスを うばい、|ねむりも うばった。|わたしは どこで やすめば いいの。§アプスを奪い、|眠りも奪った。|わたしはどこで休めばいいの。'],{w:1.5,g:1.7});
await say('mike',"……やさしいだけでは、\nだれも まもれないのね。§……優しいだけでは、\nだれも守れないのね。",{f:'sad'});
}},
{n:"いかりの うみ§怒りの海",async f(){
await enter('tiaumi',[['mike',0,2.7,0,0,.92]]);
await Os([0,1.0,3.4],2.2,'ながく おさえると、|うみが ふくらむ……。§長くおさえると、|海がふくらむ……。',v=>{c.mike.sc=.92+.10*v;c.mike.face(v>.6?'angry':'flat');c.mike.root.position.x=.03*S(v*90)});
sfx('boom');L9('tiaL','#300a1e',.1);HM.kigae('mike','tiaO9',HM.IS.tiaO);Ba(0,1.2,3,80,['#f04a5a','#8a4ab8','#fff'],3);await wait(.4);
await say('mike',"もう、がまんは しない。§もう、我慢はしない。",{f:'angry',k:'big'});
await say('mike',"たたかいましょう！§戦いましょう！",{f:'angry',k:'big'});
await read("うみの いろが、かわりました。\nやさしい あおから、\nいかりの むらさきへ。§海の色が、変わりました。\n優しい青から、\n怒りの紫へ。");
}}]});

/* ── 第8章 ── */
NK.SHO({no:8,t:"11の かいぶつ§11の怪物",nm:{},kigae:k=>{HM.kigae('mike','tiaO',HM.IS.tiaO);},music:MU,Q:[["だい1もん。\nティアマトは かいぶつを\nいくつ つくった？§第1問。\nティアマトは怪物を\nいくつ作った？",["3つ§三つ","11","50"],1,"せいかい！\nからだの なかに、\nちの かわりに どくを いれたんだって。§正解！\n体の中に、\n血の代わりに毒を入れたんだって。"],["だい2もん。\nこのなかで、ティアマトの\nかいぶつは？§第2問。\nこの中で、ティアマトの\n怪物は？",["サソリにんげん§サソリ人間","ペガサス","スフィンクス"],0,"せいかい！\nうえは にんげん、\nしたは サソリだよ。§正解！\n上は人間、\n下はサソリだよ。"],["だい3もん。\nムシュフシュは、あとで\nだれの おともに なった？§第3問。\nムシュフシュは、後で\nだれのお供になった？",["ムンム","アプス","マルドゥク"],2,"せいかい！\nバビロンの あおい もんにも\nえがかれて いるよ。§正解！\nバビロンの青い門にも\n描かれているよ。"]],
R:{d:[['11','じゅういち'],'の　',['怪物','かいぶつ']],w:SHI,i:"ティアマトは たたかいの ために、どくを もつ ヘビ、りゅう、おおきな ライオン、サソリにんげん、さかなにんげん、うしにんげんなど、11の かいぶつを つくった。§ティアマトは戦いのために、毒を持つヘビ、竜、大きなライオン、サソリ人間、魚人間、牛人間など、11の怪物を作った。",s:KOTO,L:["この しで かいぶつを うみだす ティアマトは「フブルの はは」とも よばれる。§この詩で怪物を生み出すティアマトは「フブルの母」とも呼ばれる。","りゅうの ムシュフシュは、ヘビの からだ、ライオンの まえあし、ワシの うしろあし、サソリの しっぽを もつ。§竜のムシュフシュは、ヘビの体、ライオンの前足、ワシの後ろ足、サソリのしっぽを持つ。","サソリにんげんや うしにんげんの ぞうは、わるい ものを おいはらう おまもりに された。§サソリ人間や牛人間の像は、悪いものを追い払うお守りにされた。"]},G:{n:"かいぶつ カード§怪物カード"},P:[
{n:"うみの そこの こうぼう§海の底の工房",async f(){
await enter('tiaumi',[['mike',0,2.9,0,0,.92]]);
await say('mike',"わたしの ぐんたいを\nつくります。§わたしの軍隊を\n作ります。",{f:'angry'});
const u=Pu(B.uzu2(1,['#8a4ab8','#f04a5a','#5a3a9a']),0,.05,3.9,1.4);
await Ta([0,.7,4.0],3,'うずを さわって、|かいぶつの もとを まぜよう……。§渦をさわって、|怪物の元を混ぜよう……。',async i=>{sfx('boing');splash(0,4.1,.6+.2*i);Ba(0,.7,4.1,20,['#8ab84a','#8a4ab8','#fff']);await tween(.3,v=>u.scale.setScalar(1.4+.12*(i+v)))});
await say('mike',"……すこし\nぬいぐるみみたいに なったわ。§……少し\nぬいぐるみみたいになったわ。",{f:'flat'});
}},
{n:"ヘビと りゅう§ヘビと竜",async f(){
await enter('tiaumi',[]);
await read("ひとつ、ふたつ……。\nどくを もつ ヘビたちが うまれました。§一つ、二つ……。\n毒を持つヘビたちが生まれました。");
await Mo([B.hebi9(1.5,'#5a9a4a'),B.hebi9(1.5,'#8a5ab0'),B.musshu(1.1),B.raion(1.1)],'かいぶつの なまえを|しらべよう。§怪物の名前を|調べよう。',['つのの ある ヘビ。|きばが するどい！§角のあるヘビ。|牙が鋭い！','おそろしい だいじゃ。|みると ふるえる……。§恐ろしい大蛇。|見ると震える……。','りゅうの ムシュフシュ。|しっぽは サソリ！§竜のムシュフシュ。|しっぽはサソリ！','おおきな ライオンの まもの。|ガオー！§大きなライオンの魔物。|ガオー！'],{g:1.15});
}},
{n:"にんげんみたいな かいぶつ§人間みたいな怪物",async f(){
await enter('tiaumi',[]);
const X9=[-1.9,-.65,.65,1.9],N=['hyou','ginge','ushi','chashiro'],A=X9.map((x,i)=>Pu(B.uzu2(1,['#8a4ab8','#f04a5a']),x,.1,3.1,.9,i*.1));await wait(.5);
await ten8(A.map(o=>()=>o.position.clone().add(V(0,.4,0))),ato('うずを さわって、|よびだそう！§渦をさわって、|呼び出そう！','つ','つ'),async(p,i)=>{const n=N[p.i];A[p.i].visible=false;sfx('gon');Ba(X9[p.i],.8,3.1,26,['#8a4ab8','#fff']);await Aw(n,X9[p.i],2.9,-X9[p.i]*.15,.68);await say(n,br(['サソリにんげんだ！|ちょきん！§サソリ人間だ！|ちょきん！','さかなにんげんです。|……みず、ください。§魚人間です。|……水、ください。','うしにんげん！|モォー！§牛人間！|モォー！','けむくじゃらの ゆうしゃ！|ブラシは おことわり！§毛むくじゃらの勇者！|ブラシはお断り！'][p.i]),{f:'happy'})});
}},
{n:"せいれつ！§整列！",async f(){
await enter('tiaumi',[['mike',0,2.3,0,.5,.84],['hyou',-2.0,3.3,.4,0,.62],['ginge',-.75,3.5,.1,0,.62],['ushi',.75,3.5,-.1,0,.62],['chashiro',2.0,3.3,-.4,0,.62]]);
await read("ほかにも、あばれいぬや\nあらしの まもの。\nぜんぶで 11！§ほかにも、暴れ犬や\n嵐の魔物。\n全部で11！");
await Ta([0,1.2,3.8],4,'さわって、|てんこを とろう！§さわって、|点呼をとろう！',async i=>{const n=['hyou','ginge','ushi','chashiro'][i];sfx('boom');hop(n,.35);c[n].face('hunt');Ba(c[n].root.position.x,1.2,3.5,12,['#f0a040','#fff']);await wait(.3)});
await say('mike',"なんじらの すがたを みた ものは、\nふるえあがるでしょう。§なんじらの姿を見た者は、\n震え上がるでしょう。",{f:'angry'});
await say('ginge',"……ころもが、\nぬれて おもいです。§……衣が、\nぬれて重いです。",{f:'flat'});
await say('mike',"……うみの そこですから。§……海の底ですから。",{f:'flat'});
}}]});

/* ── 第9章 ── */
NK.SHO({no:9,t:"キングと てんめいの せきばん§キングと天命の石板",nm:{},kigae:k=>{HM.kigae('mike','tiaO',HM.IS.tiaO);},music:MU,Q:[["だい1もん。\nてんめいの せきばんは、\nどんな もの？§第1問。\n天命の石板は、\nどんなもの？",["せかいの さだめを きめる§世界の定めを決める","おいしい パン§おいしいパン","そらを とぶ いた§空を飛ぶ板"],0,"せいかい！\nもって いる ものの ことばは、\nかならず ほんとうに なるんだ。§正解！\n持っている者の言葉は、\n必ず本当になるんだ。"],["だい2もん。\nだいしょうに えらばれたのは？§第2問。\n大将に選ばれたのは？",["ムンム","エア","キング"],2,"せいかい！\nティアマトの あたらしい\nおっとにも なったんだよ。§正解！\nティアマトの新しい\n夫にもなったんだよ。"],["だい3もん。\nキングは せきばんを\nどこに つけた？§第3問。\nキングは石板を\nどこに付けた？",["あたま§頭","むね§胸","しっぽ"],1,"せいかい！\nむねに しっかり\nむすんで もらったんだ。§正解！\n胸にしっかり\n結んでもらったんだ。"]],
R:{d:['キングと　',['天命','てんめい'],'の　',['石板','せきばん']],w:SHI,i:"ティアマトは、みかたの なかから キングを だいしょうに えらび、あたらしい おっとに した。そして、せかいの さだめを きめる「てんめいの せきばん」を むねに つけて あげた。§ティアマトは、味方の中からキングを大将に選び、新しい夫にした。そして、世界の定めを決める「天命の石板」を胸に付けてあげた。",s:KOTO,L:["「てんめいの せきばん」は、ほかの しにも でて くる。アンズーと いう とりが ぬすむ はなしが ゆうめい。§「天命の石板」は、ほかの詩にも出てくる。アンズーという鳥が盗む話が有名。","キングの なまえは、「キングー」とも「クィング」とも よまれる。§キングの名前は、「キングー」とも「クィング」とも読まれる。","えいごの「キング（おうさま）」とは かんけいが ない。§英語の「キング（王様）」とは関係がない。"]},G:{n:"せきばんは どこ？§石板はどこ？"},P:[
{n:"だいしょうを えらぶ§大将を選ぶ",async f(){
await enter('tiaumi',[['mike',0,2.5,0,.3,.88],['hyou',-1.9,3.2,.4,0,.66],['chatora',.75,3.3,-.1,0,.80],['ushi',1.95,3.2,-.4,0,.66]]);
await say('mike',"だいしょうを えらびます。\nわれこそはと いう ものは？§大将を選びます。\nわれこそはという者は？",{f:'normal'});
await ten8(['hyou','ushi','chatora'].map(n=>()=>c[n].headPos(.1)),ato('みんなの やるきを|みて みよう。§みんなのやる気を|見てみよう。','にん','人'),async(p,i)=>{const n=['hyou','ushi','chatora'][p.i];hop(n,.25);await say(n,br(['ハサミで、いすに|すわれません。§ハサミで、椅子に|座れません。','つので、かんむりが|かぶれません。§角で、冠が|かぶれません。','わいが やったる！|……たぶん。§わいがやったる！|……たぶん。'][p.i]),{f:p.i===2?'happy':'flat'})});
await say('mike',"キング。\nあなたに きめました。§キング。\nあなたに決めました。",{f:'happy'});
await say('chatora',"ほ、ほんまに？§ほ、ほんまに？",{f:'wide'});
}},
{n:"たかい せき§高い席",async f(){
await enter('tiaumi',[['mike',-1.3,2.9,.3,0,.88]]);
await De(B.isuB(1.15),.8,.03,1.9,1.15);await Aw('chatora',.8,2.9,-.1,.80);
await say('mike',"あなたを いちばん たかい せきに。\nわたしの おっとに します。§あなたを一番高い席に。\nわたしの夫にします。",{f:'normal'});
await Hi('up',[.8,1.0,3.3],'ゆびを うえへ うごかして、|せきに のせよう！§指を上へ動かして、|席にのせよう！',v=>{c.chatora.root.position.set(.8,.52*v,mix(2.9,2.1,v))},{sfx:'ting',n:5});
sfx('hakushu',2);Ba(.8,2.0,2.5,50);
await say('chatora',"ええ ながめや！\n……あし、とどかへんけど。§ええ眺めや！\n……足、届かへんけど。",{f:'happy'});
}},
{n:"てんめいの せきばん§天命の石板",async f(){
await enter('tiaumi',[['mike',-1.2,2.8,.3,0,.88],['chatora',1.2,2.8,-.3,0,.84]]);
HM.kigae('chatora','kinN9',[['kauna',{a:'#a83a3a',b:'#7a2424',pat:'uroko',fu:'#d8703a',fu2:'#4a1a1e',obi:'#2a1a1e',fuchi:'#f0a040',nuno:'#4a1a2a'}],['atTsuno',{a:'#5a1a2a',h:.30,n:2,b:'#c8b8a0',j:'#ffb040'}]]);const s=await De(B.tenmei(1.15),0,.3,3.8,1.15);Yu(s,.3,.05,2);
await say('mike',"これは てんめいの せきばん。\nせかいの さだめが\nかかれて います。§これは天命の石板。\n世界の定めが\n書かれています。",{f:'normal'});
await Os([0,.9,4.0],1.6,'ながく おさえて、|キングに わたそう。§長くおさえて、|キングに渡そう。',v=>{s.position.x=1.15*v;s.scale.setScalar(1.15*(1-.5*v));s.position.z=3.8-.5*v});
s.visible=false;HM.kigae('chatora','kinS9',HM.IS.kingu);sfx('chime');Ba(1.2,.8,3.2,60,['#ffe27a','#fff','#f0a040']);hop('chatora',.3);
await say('mike',"あなたの ことばは、\nかならず ほんとうに なります。§あなたの言葉は、\n必ず本当になります。",{f:'angry'});
}},
{n:"ためして みる§試してみる",async f(){
await enter('tiaumi',[['chatora',0,2.7,0,0,.88]]);
await say('chatora',"（ほんまかいな……。）§（ほんまかいな……。）",{f:'wide',k:'omou'});
await say('chatora',"えーと。\n「ひよ、しずまれ！」§えーと。\n「火よ、静まれ！」",{f:'normal'});
const h=await De(B.hi9(1),-1.3,.03,3.9,1);
await Ta([0,.9,3.4],1,'せきばんを さわろう！§石板をさわろう！',async()=>{sfx('chime');Ba(0,.9,3.3,30,['#ffe27a','#fff']);await wait(.3);sfx('splash');await tween(.5,v=>h.scale.setScalar(Math.max(.01,1-v)));h.visible=false});
await say('chatora',"ほんまや！！§ほんまや！！",{f:'shock'});
await say('chatora',"（……えらい もん、\nもろて しもた。）§（……えらいもん、\nもろてしもた。）",{f:'sad',k:'omou'});
await read("こうして、ティアマトの ぐんたいが\nととのいました。§こうして、ティアマトの軍隊が\n整いました。");
}}]});

/* ── 第10章 ── */
NK.SHO({no:10,t:"ひきかえした ふたり§引き返した二人",nm:{},kigae:k=>{HM.kigae('mike','tiaO',HM.IS.tiaO);},music:MU,Q:[["だい1もん。\nいちばんに ティアマトの\nところへ むかったのは？§第1問。\n一番にティアマトの\n所へ向かったのは？",["エア","アヌ","カカ"],0,"せいかい！\nアプスを ねむらせた エアでも、\nかなわなかったんだ。§正解！\nアプスを眠らせたエアでも、\nかなわなかったんだ。"],["だい2もん。\nふたりは どうした？§第2問。\n二人はどうした？",["かった§勝った","ひきかえした§引き返した","ともだちに なった§友だちになった"],1,"せいかい！\nおそろしい すがたに、\nちかづけなかったんだよ。§正解！\n恐ろしい姿に、\n近づけなかったんだよ。"],["だい3もん。\nかみがみは そのあと\nどう なった？§第3問。\n神々はその後\nどうなった？",["おどった§踊った","ごちそうを たべた§ごちそうを食べた","だまって しまった§黙ってしまった"],2,"せいかい！\nだれも かてないと\nおもったんだね。§正解！\nだれも勝てないと\n思ったんだね。"]],
R:{d:[['引','ひ'],'き',['返','かえ'],'した　',['二人','ふたり']],w:SHI,i:"エアは ティアマトの ことを アンシャルに つたえた。エアが むかったが ひきかえし、つぎに むかった アヌも ひきかえした。かみがみは なすすべも なく だまりこんだ。§エアはティアマトのことをアンシャルに伝えた。エアが向かったが引き返し、次に向かったアヌも引き返した。神々はなすすべもなく黙りこんだ。",s:KOTO,L:["しでは、おなじ ことばが なんども くりかえされる。こえに だして きく ための しだったからと かんがえられて いる。§詩では、同じ言葉が何度も繰り返される。声に出して聞くための詩だったからと考えられている。","アンシャルは しらせを きいて、ももを うち、くちびるを かんだと かかれて いる。§アンシャルは知らせを聞いて、ももを打ち、くちびるをかんだと書かれている。","えらい かみさまでも こわがり、しっぱいする。そこが この しの おもしろい ところ。§偉い神様でも怖がり、失敗する。そこがこの詩の面白いところ。"]},G:{n:"かんむりを おとすな§冠を落とすな"},P:[
{n:"わるい しらせ§悪い知らせ",async f(){
await enter('kamiya',[['gin',0,2.4,0,0,.88],['hachi',-1.4,3.2,.5,0,.82]]);
await say('hachi',"おじいさま。\nティアマトが ぐんたいを\nつくりました。§おじいさま。\nティアマトが軍隊を\n作りました。",{f:'normal'});
await say('gin',"なんじゃと！？§なんじゃと！？",{f:'shock'});
await Ta([0,1.0,3.1],3,'アンシャルは ひざを|たたいて くやしがる。§アンシャルは膝を|たたいて悔しがる。',async i=>{sfx('gon');hop('gin',.12);c.gin.face(['shock','angry','sad'][i]);await wait(.3)});
await say('gin',"アプスを ねむらせたのは\nおまえじゃ。エア、いって まいれ！§アプスを眠らせたのは\nお前じゃ。エア、行ってまいれ！",{f:'angry'});
await say('hachi',"……やっぱり、\nわたしですか。§……やっぱり、\nわたしですか。",{f:'flat'});
}},
{n:"エア、しゅっぱつ§エア、出発",async f(){
await enter('arashiu',[['hachi',-1.9,3.0,.4,0,.80]]);
const t9=B.tia(1,{a:'#4a3a7a',b:'#8a6ab8',k:'#f04a5a',ikari:1});add(t9,1.1,-3.2,1.7);
await Hi('right',[-.6,.9,3.9],'ゆびを みぎへ うごかして、|エアを すすませよう。§指を右へ動かして、|エアを進ませよう。',v=>{c.hachi.root.position.x=-1.9+1.1*v;t9.position.y=mix(-3.2,.05,clamp(v*1.5-.5))},{sfx:'step',n:5});
sfx('boom');t9.kuchi(1);await wait(.4);c.hachi.face('shock');
await say('hachi',"……じゅもんの こえが、\nなみに きえて いく！§……呪文の声が、\n波に消えていく！",{f:'shock'});
await Hi('left',[-.6,.9,3.9],'ゆびを ひだりへ うごかして、|ひきかえそう！§指を左へ動かして、|引き返そう！',v=>{c.hachi.root.position.x=-.8-1.3*v},{sfx:'step',n:5,len:.3});
}},
{n:"つぎは アヌ§次はアヌ",async f(){
await enter('kamiya',[['gin',0,2.4,0,0,.88],['kinme',1.3,3.2,-.5,0,.82],['hachi',-1.5,3.3,.5,0,.76]]);
await say('hachi',"もうしわけ ありません。\nわたしの ちえでは、むりです。§申し訳ありません。\nわたしの知恵では、無理です。",{f:'sad'});
await say('gin',"では アヌ。\nおまえの ことばで、\nティアマトを なだめて まいれ。§ではアヌ。\nお前の言葉で、\nティアマトをなだめてまいれ。",{f:'normal'});
await say('kinme',"おまかせを。\nわたしは くちが うまいので。§お任せを。\nわたしは口がうまいので。",{f:'happy'});
}},
{n:"ことばも とどかない§言葉も届かない",async f(){
await enter('arashiu',[['kinme',-1.7,3.0,.4,0,.80]]);
const t9=B.tia(1,{a:'#4a3a7a',b:'#8a6ab8',k:'#f04a5a',ikari:1});add(t9,1.1,.05,1.7);
await say('kinme',"ティアマトさま。\nどうか おこころを……。§ティアマト様。\nどうかお心を……。",{f:'normal'});
await Ta([1.0,2.0,2.6],3,'ティアマトを さわると……。§ティアマトをさわると……。',async i=>{sfx('boom');t9.kuchi(.4+.3*i);splash(.4-.5*i,3.7,1);c.kinme.face(['wide','sad','shock'][i]);await tween(.35,v=>c.kinme.root.position.x=-1.7-.12*(i+S(v*PI*.5)))});
await say('kinme',"……く、くちが\nうごきませんでした！§……く、口が\n動きませんでした！",{f:'shock'});
await read("アヌも、ひきかえしました。§アヌも、引き返しました。");
}},
{n:"しずまりかえる ひろま§静まり返る広間",async f(){
await enter('kamiyayo',[['gin',0,2.3,0,0,.84],['kinme',1.5,3.0,-.3,0,.76],['hachi',-1.5,3.0,.3,0,.76],['tare',-.5,3.7,0,0,.56],['saba',.6,3.6,0,0,.70]]);
face('sad','gin','kinme','hachi','tare','saba');
await read("かみがみは、だれも なにも\nいいませんでした。§神々は、だれも何も\n言いませんでした。");
await Ta([0,1.0,3.6],3,'だれか、いませんか……。§だれか、いませんか……。',async i=>{sfx('tick',i);const n=['saba','tare','kinme'][i];c[n].face('flat');await tween(.4,v=>c[n].tiltG.rotation.z=.10*S(v*PI*2))});
await say('tare',"（だれか、たすけて……。）§（だれか、助けて……。）",{f:'sad',k:'omou'});
await say('gin',"もう、だれも\nおらぬのか……。§もう、だれも\nおらぬのか……。",{f:'sad'});
await say('hachi',"（……いいえ。\nひとりだけ、います。）§（……いいえ。\n一人だけ、います。）",{f:'normal',k:'omou'});
}}]});

/* ── 第11章 ── */
NK.SHO({no:11,t:"なのりでた わかもの§名乗り出た若者",nm:{},kigae:k=>{HM.kigae('mike','tiaO',HM.IS.tiaO);},music:MU,Q:[["だい1もん。\nなのりでたのは だれ？§第1問。\n名乗り出たのはだれ？",["ラフム","マルドゥク","ムンム"],1,"せいかい！\nおとうさんの エアが、\nこっそり よんだんだよ。§正解！\nお父さんのエアが、\nこっそり呼んだんだよ。"],["だい2もん。\nマルドゥクの おねがいは？§第2問。\nマルドゥクのお願いは？",["かみがみの おうに なる こと§神々の王になること","あたらしい くつ§新しい靴","おやすみ§お休み"],0,"せいかい！\n「わたしの ことばで\nさだめを きめたい」と いったんだ。§正解！\n「わたしの言葉で\n定めを決めたい」と言ったんだ。"],["だい3もん。\nアンシャルは マルドゥクを みて\nどう した？§第3問。\nアンシャルはマルドゥクを見て\nどうした？",["にげた§逃げた","しかった§叱った","よろこんで キスした§喜んでキスした"],2,"せいかい！\nこわさが すっかり\nきえたんだって。§正解！\n怖さがすっかり\n消えたんだって。"]],
R:{d:[['名乗','なの'],'り',['出','で'],'た　',['若者','わかもの']],w:SHI,i:"エアに よばれた マルドゥクは、ティアマトと たたかうと なのりでた。ただし「かったら、わたしを かみがみの おうに して ほしい」と やくそくを もとめた。§エアに呼ばれたマルドゥクは、ティアマトと戦うと名乗り出た。ただし「勝ったら、わたしを神々の王にしてほしい」と約束を求めた。",s:KOTO,L:["かみがみの「かいぎ」で だいじな ことを きめる ばめんは、むかしの まちの はなしあいが もとと みられて いる。§神々の「会議」で大事なことを決める場面は、昔の町の話し合いが元と見られている。","この しは、バビロンの かみ マルドゥクが、なぜ いちばん えらいのかを つたえる しでも ある。§この詩は、バビロンの神マルドゥクが、なぜ一番偉いのかを伝える詩でもある。","アッシリアの くにでは、マルドゥクを アッシリアの かみ アッシュルに かえた ものも つくられた。§アッシリアの国では、マルドゥクをアッシリアの神アッシュルに変えたものも作られた。"]},G:{n:"ゆうきを だそう§勇気を出そう"},P:[
{n:"ないしょの はなし§内緒の話",async f(){
await enter('apsu9',[['hachi',-1.0,2.8,.3,0,.84],['boss',1.0,2.8,-.3,0,.88]]);
await say('hachi',"マルドゥク。\nおまえに たのみが ある。§マルドゥク。\nお前に頼みがある。",{f:'normal'});
await say('boss',"なんや、とうちゃん。\nかおが まっさおやで。§なんや、父ちゃん。\n顔が真っ青やで。",{f:'happy'});
await say('hachi',"いつもの いろです。§いつもの色です。",{f:'flat'});
await Os([0,1.0,3.5],1.5,'ながく おさえて、|ひみつの はなしを きこう。§長くおさえて、|秘密の話を聞こう。',v=>{c.hachi.tiltG.rotation.z=-.16*v;c.boss.tiltG.rotation.z=.16*v;c.hachi.root.position.x=-1.0+.3*v;c.boss.root.position.x=1.0-.3*v});
await say('boss',"……ティアマトの ばあちゃんと、\nたたかうんか。§……ティアマトのばあちゃんと、\n戦うんか。",{f:'wide'});
}},
{n:"ほんとうは こわい§本当は怖い",async f(){
await enter('apsu9',[['boss',0,2.7,0,0,.92]]);
await say('boss',"（11の かいぶつ……。\nでっかい なみ……。）§（11の怪物……。\nでっかい波……。）",{f:'sad',k:'omou'});
await Ta([0,.9,3.4],3,'マルドゥクを さわって、|はげまそう！§マルドゥクをさわって、|励まそう！',async i=>{sfx('heart',1);Ba(0,1.0,3.3,16,['#f8a8b8','#fff','#ffe27a']);c.boss.face(['sad','flat','hunt'][i]);hop('boss',.1*i)});
await say('boss',"こわない！\nしっぽが さむいだけや！§こわない！\nしっぽが寒いだけや！",{f:'angry',k:'big'});
await say('hachi',"（……ふるえて いる。）§（……震えている。）",{f:'flat'});
}},
{n:"アンシャルの まえで§アンシャルの前で",async f(){
await enter('kamiya',[['gin',0,2.3,0,0,.84],['boss',0,3.5,0,0,.86]]);
c.gin.face('sad');c.boss.look=null;
await say('boss',"じいちゃん！\nわしが いったる！§じいちゃん！\nわしが行ったる！",{f:'angry',k:'big'});
await say('gin',"おお、マルドゥク！§おお、マルドゥク！",{f:'wide'});
await Hi('up',[0,1.2,3.4],'ゆびを うえへ うごかして、|むねを はろう！§指を上へ動かして、|胸を張ろう！',v=>{c.boss.sc=.86+.08*v;c.boss.face('hunt')},{sfx:'ting',n:6});
c.gin.face('happy');sfx('heart',1);Ba(0,1.6,2.9,50,['#f8a8b8','#fff','#ffe27a']);
await say('gin',"おまえを みたら、\nこわいのが とんで いった！\nチュッ。§お前を見たら、\n怖いのが飛んでいった！\nチュッ。",{f:'happy'});
await say('boss',"ひ、ひげが くすぐったい！§ひ、ひげがくすぐったい！",{f:'wide'});
}},
{n:"ひとつだけ やくそく§一つだけ約束",async f(){
await enter('kamiya',[['gin',-1.2,2.7,.3,0,.86],['boss',1.2,2.8,-.3,0,.92]]);
await say('boss',"ほな、ひとつだけ\nやくそくしてや。§ほな、一つだけ\n約束してや。",{f:'normal'});
await maki8('かったら わしを\nかみがみの おうに§勝ったらわしを\n神々の王に',2.1,'ゆびを みぎへ うごかして、\nやくそくを ひらこう。§指を右へ動かして、\n約束を開こう。');
await say('boss',"わしの ことばで、\nせかいの さだめを\nきめさせて ほしいんや。§わしの言葉で、\n世界の定めを\n決めさせてほしいんや。",{f:'normal'});
await say('gin',"……おおきな おねがいじゃ。\nみんなを あつめて、\nはなしあおう。§……大きなお願いじゃ。\nみんなを集めて、\n話し合おう。",{f:'normal'});
await say('boss',"ごちそうも\nだして や！§ごちそうも\n出してや！",{f:'happy'});
}}]});

/* ── 第12章 ── */
NK.SHO({no:12,t:"カカの おつかい§カカのお使い",nm:{abi:"ラフム",koge:"ラハム",gin:"アンシャル",tare:"カカ"},kigae:k=>{HM.kigae('mike','tiaO',HM.IS.tiaO);},music:MU,Q:[["だい1もん。\nカカは だれの ところへ\nいった？§第1問。\nカカはだれの所へ\n行った？",["ティアマト","ラフムと ラハム§ラフムとラハム","ムンム"],1,"せいかい！\nいちばん さいしょに うまれた\nおじいさんと おばあさんだよ。§正解！\n一番最初に生まれた\nおじいさんとおばあさんだよ。"],["だい2もん。\nかみがみは うたげで\nなにを のんだ？§第2問。\n神々は宴で\n何を飲んだ？",["ぎゅうにゅう§牛乳","おちゃ§お茶","ビール"],2,"せいかい！\nストローで のむのが、\nむかしの のみかたなんだ。§正解！\nストローで飲むのが、\n昔の飲み方なんだ。"],["だい3もん。\nうたげで きまった ことは？§第3問。\n宴で決まったことは？",["マルドゥクに まかせる§マルドゥクに任せる","みんなで にげる§みんなで逃げる","もう ねる§もう寝る"],0,"せいかい！\nみんな いい きぶんで、\nさんせい したんだって。§正解！\nみんないい気分で、\n賛成したんだって。"]],
R:{d:['カカの　お',['使','つか'],'い'],w:SHI,i:"アンシャルは めしつかいの カカを、ラフムと ラハムの ところへ おくった。しらせを きいた かみがみが あつまり、パンを たべ、ビールを のんで、マルドゥクに すべてを まかせると きめた。§アンシャルは召し使いのカカを、ラフムとラハムの所へ送った。知らせを聞いた神々が集まり、パンを食べ、ビールを飲んで、マルドゥクにすべてを任せると決めた。",s:KOTO,L:["むかしの メソポタミアでは、かめに いれた ビールを ながい ストローで のむ えが のこって いる。§昔のメソポタミアでは、かめに入れたビールを長いストローで飲む絵が残っている。","ビールは おとなの のみもの。こどもは ジュースで ね。§ビールは大人の飲み物。子どもはジュースでね。","カカが つたえる ことばは、まえの はなしと そっくり おなじ。しでは おなじ ぶんが 4かいも くりかえされる。§カカが伝える言葉は、前の話とそっくり同じ。詩では同じ文が4回も繰り返される。"]},G:{n:"カカを はしらせよう§カカを走らせよう"},P:[
{n:"おつかい、しゅっぱつ！§お使い、出発！",async f(){
await enter('kamiya',[['gin',-.9,2.6,.3,0,.86],['tare',.9,3.1,-.3,0,.72]]);
await say('gin',"カカよ。ラフムと ラハムに、\nこの ことを つたえて まいれ。§カカよ。ラフムとラハムに、\nこのことを伝えてまいれ。",{f:'normal'});
await say('tare',"はい！\nわすれないように、\nうたに して おぼえます！§はい！\n忘れないように、\n歌にして覚えます！",{f:'happy'});
const n=await De(B.nendo(1),0,.03,4.1,1);await Ta([0,.5,4.2],1,'てがみを カカに わたそう！§手紙をカカに渡そう！',async()=>{sfx('paper');await fly(n,.9,.5,3.3,.5,.45);n.visible=false;hop('tare',.3)});
}},
{n:"はしれ カカ§走れカカ",async f(){
await enter('heiya9',[['tare',-2.1,3.1,.4,0,.76]]);
await Hi('right',[0,.9,4.0],'ゆびを みぎへ うごかして、|カカを はしらせよう！§指を右へ動かして、|カカを走らせよう！',v=>{c.tare.root.position.set(-2.1+4.1*v,.12*Math.abs(S(v*40)),3.1)},{sfx:'step',n:12,len:.7,sp:.2});
await say('tare',"ティアマトが おこった！\nぐんたいを つくった！\nランララン♪§ティアマトが怒った！\n軍隊を作った！\nランララン♪",{f:'happy'});
await read("うたは たのしそうですが、\nなかみは たいへんです。§歌は楽しそうですが、\n中身は大変です。");
}},
{n:"おどろく ふたり§驚く二人",async f(){
await enter('hajime9',[['abi',-1.5,2.7,.3,0,.84],['koge',1.5,2.7,-.3,0,.82],['tare',0,3.5,0,0,.66]]);
await say('tare',"……と いう わけで、\nたいへんなんです！§……というわけで、\n大変なんです！",{f:'normal'});
await say('abi',"なんだって！？\nティアマトが！？§なんだって！？\nティアマトが！？",{f:'shock'});
await Ta([0,1.0,3.6],2,'ふたりは おおあわて！§二人は大慌て！',async i=>{sfx('boing');hop('abi',.3);hop('koge',.3);face('shock','abi','koge');await wait(.35)});
await say('koge',"あの やさしかった ひとが……。\nすぐに いきましょう。§あの優しかった人が……。\nすぐに行きましょう。",{f:'sad'});
}},
{n:"かみがみの うたげ§神々の宴",async f(){
await enter('kamiya',[['gin',0,2.3,0,0,.80],['abi',-1.9,3.0,.4,0,.72],['koge',-1.0,3.5,.2,0,.68],['saba',1.0,3.5,-.2,0,.68],['kinme',1.9,3.0,-.4,0,.72]]);
await read("とおくから ちかくから、\nかみがみが あつまりました。§遠くから近くから、\n神々が集まりました。");
await Mo([B.pan(1.1),B.beer(.9),B.mugi9(1.1)],'ごちそうを すすめよう！§ごちそうをすすめよう！',[()=>say('abi',br('やきたての パンだ！|もぐもぐ。§焼きたてのパンだ！|もぐもぐ。'),{f:'happy'}),()=>say('kinme',br('ビールは ストローで。|ちゅーっ。§ビールはストローで。|ちゅーっ。'),{f:'happy'}),()=>say('saba',br('こわい きもちが、|どこかへ いった！§怖い気持ちが、|どこかへ行った！'),{f:'happy'})],{g:1.3});
await say('koge',"からだが ふわふわ するわ。\nなんでも できる きが する。§体がふわふわするわ。\n何でもできる気がする。",{f:'happy'});
}},
{n:"みんなで きめた§みんなで決めた",async f(){
await enter('kamiya',[['gin',0,2.3,0,0,.80],['abi',-1.7,3.0,.4,0,.72],['saba',1.7,3.0,-.4,0,.72],['boss',0,3.6,0,0,.82]]);
await say('gin',"では きこう。\nマルドゥクに まかせて\nよいか？§では聞こう。\nマルドゥクに任せて\nよいか？",{f:'happy'});
await Ta([0,1.4,3.6],3,'さわって、|てを あげて もらおう！§さわって、|手を挙げてもらおう！',async i=>{const n=['abi','saba','gin'][i];sfx('ting',i*3);ue([n],1);c[n].face('happy');hop(n,.2)});
sfx('hakushu',2);Ba(0,1.8,3.2,60);
await say('abi',"さんせい！§賛成！",{f:'happy'});
await say('boss',"よっしゃ！§よっしゃ！",{f:'happy'});
await say('gin',"だが その まえに、\nためしを ひとつ。§だがその前に、\n試しを一つ。",{f:'normal'});
}}]});
}
