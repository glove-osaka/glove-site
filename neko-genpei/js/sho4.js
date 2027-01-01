/* 第4章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"hajime": "orgel", "itsuku": "umi7", "kurama": "yoru7", "gojo": "yoru7", "fujik": "asuka7", "fujikyo": "yoru7", "gake": "umi7", "gakeue": "asuka7", "yashima": "umi7", "umibe": "umi7", "yashimay": "umi7", "dan": "umi7", "danyo": "yoru7", "kama": "asuka7", "yakata9": "miya7", "yakatayo9": "yoru7", "seki": "asuka7", "hira": "asuka7", "fuyuyo8": "yoru7", "hirayuki": "yoru7", "tanbo7": "asuka7", "minato": "umi7", "umi": "umi7", "are": "yoru7", "takama": "miya7", "ukihashi": "umi7", "onogoro": "asuka7", "shimano": "asuka7", "umi9": "umi7", "umi9b": "umi7", "midori": "asuka7", "hinoyama": "yoru7", "yomi": "yoru7", "oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
const pos=o=>()=>o.position.clone(),deru=(o,x,y,z,s=1,d=0)=>{add(o,x,y,z);o.scale.setScalar(.01);wait(d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));o.s0=s;return o},kesu=o=>tween(.2,v=>o.scale.setScalar(Math.max(.01,(o.s0||1)*(1-v)))).then(()=>{o.visible=false}),mina=(L,f='happy',h=.25)=>L.forEach((n,i)=>wait(i*.07).then(()=>{c[n].face(f);h&&hop(n,h)})),ojigi=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*k)),naoru=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*(1-k)));
const ks=(L,msg,f,r=64,dy=.35)=>hitotsu(L.map((o,i)=>({o,i,pos:()=>o.position.clone().add(V(0,dy,0))})),msg,f,{r}),nara=(L,g=1.05,z=4.2,s=1,x0=0)=>L.map((o,i)=>deru(o,x0+(i-(L.length-1)/2)*g,.03,z,s,i*.1)),mado=async(o,x,y,z,s=1)=>{add(o,x,y,z);o.scale.setScalar(.01);sfx('paper');await tween(.4,v=>o.scale.setScalar(s*v+.01),'back');o.s0=s;return o};
const ji=(L,w,h,o={})=>B.kami(w,h,(g,a,b)=>{g.fillStyle=o.col||'#3a1a14';g.textAlign='center';g.textBaseline='middle';if(NK.lang!=='ja'){NK.kaku9(g,L.join(' '),a/2,b/2,a*.88,b*.84,a*.24);return}const n=L.length;L.forEach((s,i)=>{let f=a*(o.f||60)/190;f=Math.min(f,b*.80/n);g.font=`500 ${f}px ${NK.font()}`;const y=b*(n>1?(i+.5)/n*.86+.07:.53);g.lineWidth=f*.05;g.strokeStyle=g.fillStyle;g.lineJoin='round';g.fillText(s,a/2,y,a*.90);g.measureText(s).width<a*.9&&g.strokeText(s,a/2,y)})},{px:384}),chizu=()=>shot({x:0,y:.55,z:2.75,w:6.0,h:4.4,pitch:.72,yaw:0},1),nadasu=async R=>{R.na.forEach((p,i)=>wait(i*.12).then(()=>{sfx('pop');tween(.3,v=>p.dasu(v),'back')}));await wait(.6)};
const X0=(L,i,g)=>(i-(L.length-1)/2)*g;
const fuda8=async(T8,msg,F,o={})=>{const n=T8.length,w=o.w||(n>3?.92:1.06),L=nara(T8.map(s=>{const a=t(q(s)).split('\n');return ji(a,w,o.h||(a.length>1||NK.lang!=='ja'?.72:.60),{f:o.f||(Math.max(...a.map(x=>x.length))>4?40:58),col:o.col||'#4a2a6a'})}),o.g||w+.10,o.z||4.25,1,o.x||0);await ks(L,msg,async(p,i)=>{sfx('ting',i*3);burst(p.o.position.x,.75,p.o.position.z+.1,12,HC);tween(.3,v=>p.o.scale.setScalar(1+.12*S(v*PI)));F[p.i]&&await F[p.i]()},n>3?48:56,.3);o.nokosu||await Promise.all(L.map(kesu))};
const mono8=async(O,msg,F,o={})=>{const n=O.length,L=nara(O,o.g||(n>3?.96:1.14),o.z||4.2,o.s||1,o.x||0);await ks(L,msg,async(p,i)=>{sfx(o.sfx||'ting',i*3);burst(p.o.position.x,.7,p.o.position.z+.1,12,HC);if(o.to){tween(.5,v=>p.o.scale.setScalar((o.s||1)*(1-.45*v)));await fly(p.o,o.to[0]+(o.to[3]||0)*(p.i-(n-1)/2),o.to[1],o.to[2],.6,.55)}else tween(.35,v=>p.o.position.y=.03+.18*S(v*PI));F[p.i]&&await F[p.i]()},n>3?50:58,o.dy||.3);o.nokosu||await Promise.all(L.map(kesu));return L};
const tap8=async(P,n,msg,F,f)=>{const g=typeof P==='function'?P:()=>P;guide(msg,{n});for(let i=0;i<n;i++){await U.pick([{pos:g,r:105}],{d:.15});await f(i);if(F[i])await F[i]();if(i<n-1)guide(msg,{n:n-1-i})}};
const ten8=(P,msg,f)=>hitotsu(P.map((p,i)=>({i,p,pos:typeof p==='function'?p:()=>p.isVector3?p:p.position.clone().add(V(0,.25,0))})),msg,f,{r:54,d:.2});
const fl8=(n=26,C=['#f8b8cc','#fff','#fcd0dc'],sp=.5)=>{const A=[...Array(n)].map((_,i)=>{const o=new T.Group();me(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:C[i%C.length]}),o).scale.set(1,.3,.8);add(o,rnd(-2.6,2.6),rnd(.2,3.9),rnd()<.5?rnd(1.5,2.3):rnd(3.9,4.35));o.y=o.position.y;o.x=o.position.x;o.p=rnd(7);return o});B.fx.push((dt,tt)=>A.forEach(o=>{o.y-=dt*sp;if(o.y<.05){o.y=3.9;o.visible=false}else o.visible=true;o.position.set(o.x+.22*S(tt*1.2+o.p),o.y,o.position.z);o.rotation.z=S(tt*2+o.p)}));return A};
const ame8=(n=44,c='#dcecf8')=>{const A=[...Array(n)].map(()=>{const o=me(new T.CylinderGeometry(.008,.008,.30,5),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6}),new T.Group()).parent;add(o,rnd(-3,3),rnd(.2,4.4),rnd()<.5?rnd(1.2,2.3):rnd(3.9,4.4));o.y=o.position.y;o.v=rnd(4,6);return o});B.fx.push(dt=>A.forEach(o=>{o.y-=dt*o.v;if(o.y<.1){o.y=4.4;o.visible=false}else o.visible=true;o.position.y=o.y}));return A};
const maki8=async(s,w=1.9,msg='ゆびを みぎへ うごかして、\nまきものを ひらこう！§指を右へ動かして、\n巻物を開こう！')=>{const g=B.maki(1.0,(p,a,b)=>{p.fillStyle='#2a1a14';p.textAlign='center';p.textBaseline='middle';if(NK.lang!=='ja'){NK.kaku9(p,t(q(s)),a/2,b/2+4,a*.9,b*.94,150);return}p.font='500 150px "NK Kiwi"';p.fillText(t(q(s)),a/2,b/2+6,a*.9)},w,.62);g.hiraku(.03);await mado(g,0,.06,4.15);guide(msg);await hiku(()=>V(0,.5,4.2),'right',v=>g.hiraku(.03+.97*v),{len:.45,sp:.6,sfx:'paper',n:4});sfx('chime');burst(0,.9,4.3,30,HC);return g};
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;if(NK.lang!=='ja'&&NK.lang!=='zh'){const tt=L9.slice(1).join(' ');p2.textAlign='left';const r=NK.gyo(p2,tt,W*.84,H9*.5,66);p2.font=`500 ${r.f}px ${NK.font()}`;p2.fillText(L9[0]+',',W*.08,H9*.20);r.L.forEach((l,i)=>p2.fillText(l,W*.08,H9*.44+i*r.f*1.25))}else L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 源平の 小さな 道具 */
const kusuri9=o=>tween(.7,(v,u)=>o.rotation.z=.07*S(u*PI*4)*(1-u),'lin'),yaki9=()=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:'#7ac0b0',roughness:.15,metalness:.05});me(new T.LatheGeometry([[0,0],[.12,0],[.20,.14],[.22,.28],[.14,.42],[.07,.48],[.07,.56],[.12,.62]].map(p=>new T.Vector2(...p)),30),m,g);return HM.keep(g)},oto9=c0=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c0,toneMapped:false});me(new T.SphereGeometry(.13,18,12),m,g,0,.13,0).scale.set(1.25,.9,.7);me(NK.box(.035,.44,.035),m,g,.14,.36,0);me(NK.box(.15,.05,.035),m,g,.20,.56,0,0,0,-.4);return HM.keep(g)};
const TABI9=[['asu',{a:'#c8b088',b:'#b49c74',obi:'#5a4030',eri:'#f4ecd8'}],['zukin7',{a:'#e8dcc0'}]];
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),fs=Math.min(40,230/s.length*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:4,t:'よりとも、たちあがる§頼朝、立ち上がる',nm:{sabi:'都からの 使い（みやこからの つかい）§都からの使い',koge:'頼朝の 家来（よりともの けらい）§頼朝の家来',kemuri:'平氏の 兵（へいしの へい）§平氏の兵',siam:'平氏の 兵（へいしの へい）§平氏の兵'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nよりともが たちあがったのは\nなんねん？§第1問。\n頼朝が立ち上がったのは\n何年？',['1180ねん§1180年','710ねん§710年','1600ねん§1600年'],0,'せいかい！ みやこから てがみが とどいて、\nけっしんしたんだ。§正解！都から手紙がとどいて、\n決心したんだ。'],['だい2もん。\nへいしが おどろいて にげた、\nふじがわの おとは？§第2問。\n平氏がおどろいてにげた、\n富士川の音は？',['かみなり','みずとりの はねの おと§水鳥の羽の音','たいこ§太鼓'],1,'せいかい！ たくさんの とりが、\nいちどに とびたったんだ。§正解！たくさんの鳥が、\n一度にとび立ったんだ。'],['だい3もん。\nよりともの おくさまは？§第3問。\n頼朝の奥さまは？',['むらさきしきぶ§紫式部','ひみこ§卑弥呼','ほうじょう まさこ§北条政子'],2,'せいかい！ さいごの しょうでも、\nおおかつやく するよ。§正解！さいごの章でも、\n大かつやくするよ。']],R:{d:['みなもとの よりともの はたあげ§源頼朝の旗あげ'],w:'『あづまかがみ』『へいけものがたり』§『吾妻鏡』『平家物語』',i:'いずで 20ねん くらした よりともは、1180ねん、へいしを たおそうと たちあがった。はじめは まけたが、とうごくの ぶしが みかたに あつまり、かまくらに はいった。§伊豆で20年くらした頼朝は、1180年、平氏を倒そうと立ち上がった。はじめは負けたが、東国の武士が味方に集まり、鎌倉に入った。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['はじめの いしばしやまの たたかいは、およそ 300にん たい 3000にんだったと いう。§はじめの石橋山の戦いは、およそ300人対3000人だったという。','よりともは おおきな きの うろに かくれて、たすかったと いわれる。§頼朝は大きな木のうろにかくれて、助かったといわれる。','ふじがわの みずとりの はなしは『へいけものがたり』で ゆうめい。§富士川の水鳥の話は『平家物語』で有名。','よしつねと よりともが あったのは、ふじがわの ちかくの きせがわ。ははの ちがう きょうだいで、12さいほど はなれて いた。§義経と頼朝が会ったのは、富士川の近くの黄瀬川。母のちがう兄弟で、12才ほどはなれていた。']},G:{n:'みずとり とばし§水鳥とばし'},P:[
{n:'いずの ふたり§伊豆の二人',async f(){
await enter('sumah8',[['kuro',-1.25,3.0,.4,0,.84],['mike',1.25,3.0,-.4,0,.84]]);
await read('いずで 20ねん。よりともは、\nりっぱな おとなに なって\nいました。§伊豆で20年。頼朝は、\nりっぱな大人になって\nいました。');
await say('mike','よりともさま、また うみを\nみて いるのですか？§頼朝さま、また海を\n見ているのですか？',{f:'happy'});
await read('ほうじょう まさこ。この とちの\nぶしの むすめです。§北条政子。この土地の\n武士のむすめです。');
await say('mike','ちちは はんたい しますが、\nわたしは、あなたと\nいきて いきます！§父は反対しますが、\nわたしは、あなたと\n生きていきます！',{f:'normal'});
ame8(40);
guide('ゆびを ひだりへ うごかして、\nあめの なかを はしろう！§指を左へ動かして、\n雨の中を走ろう！');await hiku(()=>V(.2,.6,3.9),'left',v=>{c.mike.root.position.x=mix(1.25,-.25,v);c.mike.root.position.y=.05*Math.abs(S(v*16))},{len:.48,sp:.32,sfx:"splash",n:5});
sfx('chime');burst(-.75,1.4,3.5,30,HC);
await say('kuro','ありがとう、まさこ。§ありがとう、政子。',{f:'happy'});
}},
{n:'ひみつの てがみ§ひみつの手紙',async f(){
await enter('yakatayo9',[['kuro',-1.35,3.0,.4,0,.84],['sabi',1.35,3.0,-.4,0,.84]]);
await read('1180ねん。みやこから、\nひみつの てがみが\nとどきました。§1180年。都から、\nひみつの手紙が\nとどきました。');
await say('sabi','もちひとおうさまの\nごめいれいで ございます。§以仁王さまの\nご命令でございます。',{f:'normal'});
const m9=await maki8('平氏を 倒せ');
await say('kuro','（もし まけたら、\nいのちは ない……。\nどう する？）§（もし負けたら、\n命はない……。\nどうする？）',{f:'wide'});
await kesu(m9);const h9=B.hata(1.0);add(h9,-.08,.02,3.9);h9.scale.set(1,.03,1);
guide('ゆびを うえへ うごかして、\nげんじの しろい はたを\nあげよう！§指を上へ動かして、\n源氏の白い旗を\n上げよう！');await hiku(()=>V(0,.7,4.0),'up',v=>{h9.scale.y=.03+.97*v},{len:.46,sp:.36,sfx:"koto",n:6});
sfx('gon');burst(0,1.9,4.0,40,['#fff','#f4ecd8','#ffe27a']);
await say('kuro','いまこそ、たちあがる\nときだ！§今こそ、立ち上がる\n時だ！',{f:'angry',k:'big'});
}},
{n:'まけても、もういちど§負けても、もう一度',async f(){
await enter('umi',[['kuro',-1.3,3.0,.4,0,.84],['koge',1.3,3.0,-.4,0,.84]]);
await read('いしばしやまの たたかいは、\n300にん たい 3000にん。\nまけて しまいました。§石橋山の戦いは、\n300人対3000人。\n負けてしまいました。');
await say('koge','よりともさま、ふねで\nちばへ のがれましょう。§頼朝さま、船で\n千葉へのがれましょう。',{f:'sad'});
await say('kuro','あきらめないぞ。\nなかまを さがそう！§あきらめないぞ。\n仲間をさがそう！',{f:'normal'});
await tap8(V(0,.5,4.1),5,'うみべを さわって、\nなかまを あつめよう！\n（あと {n}かい）§海べをさわって、\n仲間を集めよう！\n（あと{n}回）',[],async i=>{const x=(i-2)*.62;sfx('koto',i*2);deru(B.hata(.52),x-.05,.02,4.05,.52);burst(x,1.1,4.1,14,['#fff','#ffe27a'])});
await say('koge','ひがしの くにの ぶしが、\nぞくぞくと\nあつまって きました！§東の国の武士が、\nぞくぞくと\n集まってきました！',{f:'happy',k:'big'});
await say('kuro','みんな、ありがとう。\nかまくらへ いこう！§みんな、ありがとう。\n鎌倉へ行こう！',{f:'happy',k:'big'});
}},
{n:'みずとりの はねの おと§水鳥の羽の音',async f(){
await enter('fujikyo',[['kemuri',-1.3,3.0,.4,0,.84],['siam',1.3,3.0,-.4,0,.84]]);
await read('ふじがわを はさんで、へいしと\nむかいあった よるの\nことです。§富士川をはさんで、平氏と\nむかい合った夜の\nことです。');
await say('siam','げんじは、ものすごい かず\nだって……。§源氏は、ものすごい数\nだって……。',{f:'sad'});
await say('kemuri','こ、こわいなあ……。',{f:'sad'});
const T9=[...Array(7)].map((_,i)=>{const o=B.mizutori(.8);add(o,-1.8+i*.6,.03,1.45+.35*(i%2));o.rotation.y=i%2?0:PI;return o});shot({x:0,y:1.2,z:2.4,w:4.9,h:4.0,pitch:.2,yaw:0},.6);
await tap8(V(0,.35,1.75),3,'みずとりを そっと\nさわって みよう。\n（あと {n}かい）§水鳥をそっと\nさわってみよう。\n（あと{n}回）',[],async i=>{sfx('pop',i*3);T9.forEach((o,k)=>{if(k%3===i)tween(.3,v=>o.position.y=.03+.2*S(v*PI))})});
sfx('whoosh');sfx('fanfare');T9.forEach((o,k)=>tween(1.5,v=>{o.position.y=.03+3.9*v*v;o.position.x+=(k-3)*.012;o.tobu(1.1*S(v*40))},'lin'));
await read('バサバサバサッ！');
await say('kemuri','わあっ！ げんじが\nせめて きた！§わあっ！源氏が\nせめてきた！',{f:'shock',k:'big'});
await say('siam','に、にげろ〜！',{f:'shock',k:'big'});
await Promise.all([kieru('kemuri'),kieru('siam')]);
await read('はねの おとを てきと まちがえて、\nへいしは にげたと\nいわれて います。§羽の音を敵とまちがえて、\n平氏はにげたと\nいわれています。');
}},
{n:'はじめて あう おとうと§はじめて会う弟',async f(){
await enter('fujik',[['kuro',-1.3,3.0,.4,0,.84],['koge',0.1,2.5,0,0,.78]]);
await say('koge','よりともさまに あいたいと\nいう わかものが きました。§頼朝さまに会いたいと\nいう若者が来ました。',{f:'normal'});
await kieru('koge');await arawareru('boss',1.3,3.0,-.4,.84);
await say('boss','あにうえ……！\nおとうとの よしつねです！§兄上……！\n弟の義経です！',{f:'sad'});
await say('kuro','おまえが……！\nあかんぼうだった、\nあの うしわかか！§おまえが……！\n赤ん坊だった、\nあの牛若か！',{f:'wide',k:'big'});
guide('ゆびを みぎへ うごかして、\nふたりを ちかづけよう。§指を右へ動かして、\n二人を近づけよう。');await hiku(()=>V(0,.7,3.9),'right',v=>{c.kuro.root.position.x=mix(-1.3,-.62,v);c.boss.root.position.x=mix(1.3,.62,v)},{len:.48,sp:.34,sfx:"pop",n:6});
sfx('chime');burst(0,1.5,3.5,50,HC);mina(['kuro','boss']);
await say('kuro','よく きて くれた！\nいっしょに たたかおう！§よく来てくれた！\nいっしょに戦おう！',{f:'happy',k:'big'});
await read('20ねんを こえて、やっと\nあえた きょうだい。ふたりは、\nなみだを ながしました。§20年をこえて、やっと\n会えた兄弟。二人は、\nなみだを流しました。');
}}]});
}
