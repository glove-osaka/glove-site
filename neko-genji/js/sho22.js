/* 第22章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
const pos=o=>()=>o.position.clone(),deru=(o,x,y,z,s=1,d=0)=>{add(o,x,y,z);o.scale.setScalar(.01);wait(d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));o.s0=s;return o},kesu=o=>tween(.2,v=>o.scale.setScalar(Math.max(.01,(o.s0||1)*(1-v)))).then(()=>{o.visible=false}),mina=(L,f='happy',h=.25)=>L.forEach((n,i)=>wait(i*.07).then(()=>{c[n].face(f);h&&hop(n,h)})),ojigi=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*k)),naoru=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*(1-k)));
const ks=(L,msg,f,r=64,dy=.35)=>hitotsu(L.map((o,i)=>({o,i,pos:()=>o.position.clone().add(V(0,dy,0))})),msg,f,{r}),nara=(L,g=1.05,z=4.2,s=1,x0=0)=>L.map((o,i)=>deru(o,x0+(i-(L.length-1)/2)*g,.03,z,s,i*.1)),mado=async(o,x,y,z,s=1)=>{add(o,x,y,z);o.scale.setScalar(.01);sfx('paper');await tween(.4,v=>o.scale.setScalar(s*v+.01),'back');o.s0=s;return o};
const ji=(L,w,h,o={})=>B.kami(w,h,(g,a,b)=>{g.fillStyle=o.col||'#3a1a14';g.textAlign='center';g.textBaseline='middle';const n=L.length;L.forEach((s,i)=>{let f=a*(o.f||60)/190;f=Math.min(f,b*.80/n);g.font=`500 ${f}px ${NK.font()}`;const y=b*(n>1?(i+.5)/n*.86+.07:.53);g.lineWidth=f*.05;g.strokeStyle=g.fillStyle;g.lineJoin='round';g.fillText(s,a/2,y,a*.90);g.measureText(s).width<a*.9&&g.strokeText(s,a/2,y)})},{px:384}),chizu=()=>shot({x:0,y:.55,z:2.75,w:6.0,h:4.4,pitch:.72,yaw:0},1),nadasu=async R=>{R.na.forEach((p,i)=>wait(i*.12).then(()=>{sfx('pop');tween(.3,v=>p.dasu(v),'back')}));await wait(.6)};
const X0=(L,i,g)=>(i-(L.length-1)/2)*g;
const fuda8=async(T8,msg,F,o={})=>{const n=T8.length,w=o.w||(n>3?.92:1.06),L=nara(T8.map(s=>{const a=t(q(s)).split('\n');return ji(a,w,o.h||(a.length>1?.72:.60),{f:o.f||(Math.max(...a.map(x=>x.length))>4?40:58),col:o.col||'#4a2a6a'})}),o.g||w+.10,o.z||4.25,1,o.x||0);await ks(L,msg,async(p,i)=>{sfx('ting',i*3);burst(p.o.position.x,.75,p.o.position.z+.1,12,HC);tween(.3,v=>p.o.scale.setScalar(1+.12*S(v*PI)));F[p.i]&&await F[p.i]()},n>3?48:56,.3);o.nokosu||await Promise.all(L.map(kesu))};
const mono8=async(O,msg,F,o={})=>{const n=O.length,L=nara(O,o.g||(n>3?.96:1.14),o.z||4.2,o.s||1,o.x||0);await ks(L,msg,async(p,i)=>{sfx(o.sfx||'ting',i*3);burst(p.o.position.x,.7,p.o.position.z+.1,12,HC);if(o.to){tween(.5,v=>p.o.scale.setScalar((o.s||1)*(1-.45*v)));await fly(p.o,o.to[0]+(o.to[3]||0)*(p.i-(n-1)/2),o.to[1],o.to[2],.6,.55)}else tween(.35,v=>p.o.position.y=.03+.18*S(v*PI));F[p.i]&&await F[p.i]()},n>3?50:58,o.dy||.3);o.nokosu||await Promise.all(L.map(kesu));return L};
const tap8=async(P,n,msg,F,f)=>{const g=typeof P==='function'?P:()=>P;guide(msg,{n});for(let i=0;i<n;i++){await U.pick([{pos:g,r:105}],{d:.15});await f(i);if(F[i])await F[i]();if(i<n-1)guide(msg,{n:n-1-i})}};
const ten8=(P,msg,f)=>hitotsu(P.map((p,i)=>({i,p,pos:typeof p==='function'?p:()=>p.isVector3?p:p.position.clone().add(V(0,.25,0))})),msg,f,{r:54,d:.2});
const fl8=(n=26,C=['#f8b8cc','#fff','#fcd0dc'],sp=.5)=>{const A=[...Array(n)].map((_,i)=>{const o=new T.Group();me(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:C[i%C.length]}),o).scale.set(1,.3,.8);add(o,rnd(-2.6,2.6),rnd(.2,3.9),rnd()<.5?rnd(1.5,2.3):rnd(3.9,4.35));o.y=o.position.y;o.x=o.position.x;o.p=rnd(7);return o});B.fx.push((dt,tt)=>A.forEach(o=>{o.y-=dt*sp;if(o.y<.05){o.y=3.9;o.visible=false}else o.visible=true;o.position.set(o.x+.22*S(tt*1.2+o.p),o.y,o.position.z);o.rotation.z=S(tt*2+o.p)}));return A};
const ame8=(n=44,c='#dcecf8')=>{const A=[...Array(n)].map(()=>{const o=me(new T.CylinderGeometry(.008,.008,.30,5),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6}),new T.Group()).parent;add(o,rnd(-3,3),rnd(.2,4.4),rnd()<.5?rnd(1.2,2.3):rnd(3.9,4.4));o.y=o.position.y;o.v=rnd(4,6);return o});B.fx.push(dt=>A.forEach(o=>{o.y-=dt*o.v;if(o.y<.1){o.y=4.4;o.visible=false}else o.visible=true;o.position.y=o.y}));return A};
const maki8=async(s,w=1.9,msg='ゆびを みぎへ うごかして、\nまきものを ひらこう！§指を右へ動かして、\n巻物を開こう！')=>{const g=B.maki(1.0,(p,a,b)=>{p.fillStyle='#2a1a14';p.textAlign='center';p.textBaseline='middle';p.font='500 150px "NK Kiwi"';p.fillText(t(q(s)),a/2,b/2+6,a*.9)},w,.62);g.hiraku(.03);await mado(g,0,.06,4.15);guide(msg);await hiku(()=>V(0,.5,4.2),'right',v=>g.hiraku(.03+.97*v),{len:.45,sp:.6,sfx:'paper',n:4});sfx('chime');burst(0,.9,4.3,30,HC);return g};
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),fs=Math.min(40,230/s.length*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:22,t:'かたみの ふえ§形見の笛',nm:{kemuri:'落葉の宮（おちばのみや）§落葉の宮',abi:'雲居雁（くもいの かり）§雲居雁',tare:'おさない かおる§おさない薫',kijishiro:'かしわぎの まぼろし§柏木のまぼろし'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nゆうぎりが あずかった かしわぎの\nかたみは？§第1問。\n夕霧があずかった柏木の\n形見は？',['ふえ§笛','まり','おうぎ§扇'],0,'せいかい！ かしわぎが たいせつに して いた\nふえだよ。§正解！柏木が大切にしていた\n笛だよ。'],['だい2もん。\nふえを わたして ほしい\nあいては だれだった？§第2問。\n笛をわたしてほしい\n相手はだれだった？',['ゆうぎり§夕霧','かおる§薫','とうのちゅうじょう§頭中将'],1,'せいかい！ かしわぎは、じぶんの この かおるに\nふえを つたえたかったんだ。§正解！柏木は、自分の子の薫に\n笛を伝えたかったんだ。'],['だい3もん。\nおさない かおるが かじって\nいた ものは？§第3問。\nおさない薫がかじって\nいたものは？',['せんべい','えんぴつ','たけのこ'],2,'せいかい！ はえはじめた はで、\nたけのこを かじって いたよ。§正解！はえはじめた歯で、\nたけのこをかじっていたよ。']],R:{d:['横笛（よこぶえ）・鈴虫（すずむし）・夕霧（ゆうぎり）'],w:'だい37〜39じょう§第37〜39帖',i:'かしわぎに たのまれた ゆうぎりは、のこされた つま・おちばのみやを たずね、かたみの ふえを あずかる。ゆめに でた かしわぎは「ほかに わたしたい ひとが いる」と つげる。まじめな ゆうぎりは、やがて おちばのみやに こころを ひかれて いく。§柏木にたのまれた夕霧は、のこされた妻・落葉の宮をたずね、形見の笛をあずかる。夢に出た柏木は「ほかにわたしたい人がいる」と告げる。まじめな夕霧は、やがて落葉の宮に心をひかれていく。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['ふえは げんじに あずけられ、おとなに なった かおるの てに わたる。だい4まくで でて くる。§笛は源氏にあずけられ、大人になった薫の手にわたる。第4幕で出てくる。','ゆうぎりが よもうと した てがみを、おこった くもいのかりが さっと うばう ばめんは、こくほうの えまきに なって いる。§夕霧が読もうとした手紙を、怒った雲居雁がさっとうばう場面は、国宝の絵巻になっている。','「おちばのみや」は、かしわぎが いもうとの おんなさんのみやと くらべて うたに よんだ なまえ。ほんにんには つらい よびな。§「落葉の宮」は、柏木が妹の女三宮とくらべて歌によんだ名前。本人にはつらい呼び名。','「すずむし」の えは、むかしの にせんえんさつの うらに かかれて いる。§「鈴虫」の絵は、むかしの二千円札のうらにかかれている。']},G:{n:'ふえの おと あわせ§笛の音あわせ'},P:[
{n:'のこされた ひと§のこされた人',async f(){
await enter('aki8',[['kemuri',1.3,3.0,-.4,0,.84],['gin',-1.3,3.0,.4,0,.84]]);
await read('かしわぎの つま、おちばのみや。\nおっとを なくし、しずかに\nくらして いました。§柏木の妻、落葉の宮。\n夫を亡くし、しずかに\nくらしていました。');
await say('gin','かしわぎから、あなたの ことを\nたのまれました。\nなんでも いって ください。§柏木から、あなたのことを\nたのまれました。\nなんでも言ってください。',{f:'sad'});
await say('kemuri','……ありがとう ございます。\nこれを、もらって\nください。§……ありがとうございます。\nこれを、もらって\nください。',{f:'sad'});
const f9=B.fue8(1.3);await mado(f9,.5,.10,4.0,1.3);
guide('ゆびを ひだりへ うごかして、\nふえを うけとろう。§指を左へ動かして、\n笛を受けとろう。');await hiku(()=>V(0,.4,4.1),'left',v=>{f9.position.x=mix(.5,-.9,v)},{len:.45,sp:.44,sfx:"ting",n:5});
await say('gin','かしわぎの ふえ……！\nいつも ふいて いた……。§柏木の笛……！\nいつもふいていた……。',{f:'wide'});
}},
{n:'つきよの ふえ§月夜の笛',async f(){
await enter('niwayo8',[['gin',0,3.0,0,0,.84]]);
const m9=B.tsuki8(.38);add(m9,-.9,3.0,.6);const f9=B.fue8(1.2);add(f9,0,.10,4.05);
await tap8(V(0,.3,4.1),4,'ふえを さわって、\nふいて みよう。\n（あと {n}かい）§笛をさわって、\nふいてみよう。\n（あと{n}回）',[],async i=>{sfx('whistle');const g=NK.glow('#c8d8ff',.8,.7);add(g,.2,.5,4.1);tween(1.4,v=>{g.position.set(.2+.5*S(v*5),.5+2*v,mix(4.1,3,v));g.material.opacity=.7*(1-v)},'lin');await wait(.3)});
await say('gin','かしわぎ……。どうして、\nあんなに はやく\nいって しまったんだ。§柏木……。どうして、\nあんなに早く\n行ってしまったんだ。',{f:'sad'});
await read('そのよる、ゆうぎりは\nゆめを みました。§その夜、夕霧は\n夢を見ました。');
}},
{n:'ゆめの とも§夢の友',async f(){
await enter('yume8',[['gin',-1.3,3.0,.4,0,.84],['kijishiro',1.3,3.0,-.4,0,.84]]);
add(NK.glow('#dfe8ff',3.0,.6),1.3,1.1,2.4);
await say('gin','かしわぎ！？§柏木！？',{f:'shock',k:'big'});
await say('kijishiro','その ふえは……あなたでは\nなく、ほかの ひとに\nつたえたいのです。§その笛は……あなたでは\nなく、ほかの人に\n伝えたいのです。',{f:'normal'});
await say('gin','だれに？ だれに\nわたせば いい！？§だれに？だれに\nわたせばいい！？',{f:'wide'});
guide('かしわぎを ながく おさえて、\nこえを よく きこう。§柏木を長くおさえて、\n声をよく聞こう。');await osu(()=>V(1.3,1.0,3.5),1.6,v=>{c.kijishiro.face(v>.5?'sad':'normal')},0);
await say('kijishiro','ながく つづく、わたしの……\nこに……。§長く続く、わたしの……\n子に……。',{f:'sad'});
await kieru('kijishiro');
await say('gin','（こ？ かしわぎに、\nこどもは いない はず……）§（子？柏木に、\n子どもはいないはず……）',{f:'wide'});
}},
{n:'たけのこ',async f(){
await enter('niwa8',[['hachi',1.35,3.0,-.4,0,.84],['tare',0,3.2,0,0,.54],['gin',-1.45,3.0,.4,0,.84]]);
const t9=[-.55,0,.55].map((x,i)=>{const g=new T.Group();me(new T.ConeGeometry(.13,.46,16),'#a8804a',g,0,.23,0);for(let k=0;k<3;k++)me(new T.ConeGeometry(.145-.035*k,.16,16),['#8a6a3a','#b08a52','#8a9a4a'][k],g,0,.10+.12*k,0);deru(HM.keep(g),x,.02,4.15,1,i*.1);return g});
await say('tare','まんま！ まんま！\nかじかじ！§まんま！まんま！\nかじかじ！',{f:'happy',k:'big'});
await say('hachi','こらこら、かおる。\nたけのこを そんなに\nかじっては……！§こらこら、薫。\nたけのこをそんなに\nかじっては……！',{f:'wide'});
await ten8([...t9],'たけのこを さわって、かおると\nあそぼう。\n（あと {n}つ）§たけのこをさわって、薫と\n遊ぼう。\n（あと{n}つ）',async(p,i)=>{sfx('munch',i*2);tween(.3,v=>p.p.scale.setScalar(1-.35*v));burst(p.p.position.x,.4,4.3,12,['#c8e090','#fff']);c.tare.hopUp(.1)});
await say('gin','（あの めもと……。\nかしわぎに、そっくりだ！）§（あの目もと……。\n柏木に、そっくりだ！）',{f:'wide'});
await say('gin','ちちうえ。じつは、かしわぎの ふえを\nあずかって います。§父上。じつは、柏木の笛を\nあずかっています。',{f:'normal'});
await say('hachi','……その ふえは、わたしが\nあずかろう。わたす ひとを、\nしって いる。§……その笛は、わたしが\nあずかろう。わたす人を、\n知っている。',{f:'normal'});
await read('それいじょうは、だれも\nなにも いいません\nでした。§それ以上は、だれも\nなにも言いません\nでした。');
}},
{n:'うばわれた てがみ§うばわれた手紙',async f(){
await enter('shinyo8',[['gin',-1.3,3.0,.4,0,.84],['abi',1.3,3.0,-.4,0,.84]]);
await read('まじめな ゆうぎりが、いつしか\nおちばのみやを すきに\nなって しまいました。§まじめな夕霧が、いつしか\n落葉の宮を好きに\nなってしまいました。');
const t9=B.tegami8(1.2);add(t9,-.4,.02,4.1);
await say('gin','さて、てがみを……。\nくらくて よみにくいな。§さて、手紙を……。\n暗くて読みにくいな。',{f:'normal'});
await say('abi','なあに、\nその てがみ！§なあに、\nその手紙！',{f:'angry',k:'big'});
guide('ゆびを みぎへ うごかして、さっと\nうばって しまおう！§指を右へ動かして、さっと\nうばってしまおう！');await hiku(()=>V(0,.5,4.2),'right',v=>{t9.position.x=mix(-.4,1.1,v);t9.position.y=.02+.3*S(v*PI)},{len:.45,sp:.6,sfx:"whoosh",n:3});
await say('gin','あっ！ かえして くれ！\nだいじな てがみなんだ！§あっ！返してくれ！\n大事な手紙なんだ！',{f:'shock',k:'big'});
await say('abi','かえしません！ もう、\nじっかに かえります！！§返しません！もう、\n実家に帰ります！！',{f:'angry',k:'big'});
await read('まじめな ひとほど、こいを\nすると たいへん。ろくじょういんは\nおおさわぎです。§まじめな人ほど、恋を\nするとたいへん。六条院は\n大さわぎです。');
}}]});
}
