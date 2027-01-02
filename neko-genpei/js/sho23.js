/* 第23章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"hajime": "orgel", "itsuku": "umi7", "kurama": "yoru7", "gojo": "yoru7", "fujik": "asuka7", "fujikyo": "yoru7", "gake": "umi7", "gakeue": "asuka7", "yashima": "umi7", "umibe": "umi7", "yashimay": "umi7", "dan": "umi7", "danyo": "yoru7", "kama": "asuka7", "yakata9": "miya7", "yakatayo9": "yoru7", "seki": "asuka7", "hira": "asuka7", "fuyuyo8": "yoru7", "hirayuki": "yoru7", "tanbo7": "asuka7", "minato": "umi7", "umi": "umi7", "are": "yoru7", "takama": "miya7", "ukihashi": "umi7", "onogoro": "asuka7", "shimano": "asuka7", "umi9": "umi7", "umi9b": "umi7", "midori": "asuka7", "hinoyama": "yoru7", "yomi": "yoru7", "oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "futatsu": "asuka7", "todai": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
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
const fude8=async(L0,msg,o={})=>{const L9=L0.map(s=>NK.lang==='ja'?q(s):s.split('§').pop()),W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;if(NK.lang!=='ja'){const fz=fs*.62,g2=Math.min(gp*.62,W*.40/n);p2.font=`500 ${Math.min(fz,g2*.95)}px "NK Kiwi"`;const f3=Math.min(fz,g2*.95);L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-34-g2*(i+.5),40+f3*.55+j*f3*1.06)));const tt=NK.FUDE9[L9[0]][['en','zh','ko','es','fr','pt'].indexOf(NK.lang)],xw=W-34-g2*n-60;p2.textAlign='center';const r=NK.gyo(p2,tt,xw,H9*.84,58,600);r.L.forEach((l,i)=>p2.fillText(l,36+xw/2,H9/2+(i-(r.L.length-1)/2)*r.f*1.25,xw+20))}else L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 源平の 小さな 道具 */
const sz=(o,k)=>{const g=new T.Group();o.scale.setScalar(k);g.add(o);return g};
const kusuri9=o=>tween(.7,(v,u)=>o.rotation.z=.07*S(u*PI*4)*(1-u),'lin'),yaki9=()=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:'#7ac0b0',roughness:.15,metalness:.05});me(new T.LatheGeometry([[0,0],[.12,0],[.20,.14],[.22,.28],[.14,.42],[.07,.48],[.07,.56],[.12,.62]].map(p=>new T.Vector2(...p)),30),m,g);return HM.keep(g)},oto9=c0=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c0,toneMapped:false});me(new T.SphereGeometry(.13,18,12),m,g,0,.13,0).scale.set(1.25,.9,.7);me(NK.box(.035,.44,.035),m,g,.14,.36,0);me(NK.box(.15,.05,.035),m,g,.20,.56,0,0,0,-.4);return HM.keep(g)};
const TABI9=[['asu',{a:'#c8b088',b:'#b49c74',obi:'#5a4030',eri:'#f4ecd8'}],['zukin7',{a:'#e8dcc0'}]];
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),fs=Math.min(40,230/s.length*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:23,t:'だんのうら§壇ノ浦',nm:{koge:'平教経（たいらの のりつね）§平教経',usumike:'二位の尼・時子（にいのあま・ときこ）§二位の尼・時子',tare:'安徳天皇（あんとく てんのう）§安徳天皇',kijishiro:'源氏の 武士（げんじの ぶし）§源氏の武士',hachi:'平氏の 生きのこり（へいしの いきのこり）§平氏の生きのこり'},kigae:k=>{HM.kigae('tare','antoku',HM.N8('#f8f0dc',{b:'#ecdcb8',pat:'nami',eri:'#c8402e',hk:'#c8402e'}));HM.kigae('usumike','ama',[['kesa',{a:'#8a8698',b:'#7a768a',k:'#5a5668',obi:'#e8dcc0'}]]);HM.kigae('koge','nori',HM.YO('#8a3a8a',{k:'#fff4e0',obi:'#e8c05a'},{k:'#f4d880'}))},music:MU8,Q:[['だい1もん。\nさいごの たたかいが あった\nうみは？§第1問。\nさいごの戦いがあった\n海は？',['だんのうら§壇ノ浦','びわこ§琵琶湖','とうきょうわん§東京湾'],0,'せいかい！\nやまぐちけんの しものせきしに\nある うみだよ。§正解！\n山口県の下関市に\nある海だよ。'],['だい2もん。\nだんのうらの たたかいは なんねん？§第2問。\n壇ノ浦の戦いは何年？',['645ねん§645年','1185ねん§1185年','1868ねん§1868年'],1,'せいかい！\nおなじ 1185ねんに、しゅごと\nじとうも おかれるよ。§正解！\n同じ1185年に、守護と\n地頭もおかれるよ。'],['だい3もん。\nよしつねが とびこえたと いう\nふねの かずは？§第3問。\n義経がとびこえたという\n船の数は？',['にそう§二そう','ひゃくそう§百そう','はっそう§八そう'],2,'せいかい！ 「はっそう とび」と いう\nいいつたえだよ。§正解！「八そうとび」という\n言いつたえだよ。']],R:{d:['だんのうらの たたかい§壇ノ浦の戦い'],w:'『へいけものがたり』『あづまかがみ』§『平家物語』『吾妻鏡』',i:'1185ねん 3がつ24にち、いまの やまぐちけん しものせきの うみで げんじと へいしが たたかい、へいしは ほろんだ。6ねんに わたる げんぺいの たたかいが おわった。§1185年3月24日、今の山口県下関の海で源氏と平氏が戦い、平氏はほろんだ。6年にわたる源平の戦いがおわった。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['しおの ながれが かわって げんじが かったと いわれて きたが、いまの けんきゅうでは、あまり かんけいなかったと いう かんがえが おおい。§潮の流れが変わって源氏が勝ったと言われてきたが、今の研究では、あまり関係なかったという考えが多い。','いっしょに いた あんとくてんのうは、まだ 8さいほど。しものせきの あかまじんぐうに まつられて いる。§いっしょにいた安徳天皇は、まだ8才ほど。下関の赤間神宮にまつられている。','てんのうの しるし「さんしゅの じんぎ」の うち、つるぎは うみから みつからなかった。§天皇のしるし「三種の神器」のうち、剣は海から見つからなかった。','「はっそう とび」は、のちの じだいに ふくらんだ いいつたえ。§「八そうとび」は、後の時代にふくらんだ言いつたえ。']},G:{n:'はっそう とび§八そうとび'},P:[
{n:'にしへ、にしへ§西へ、西へ',async f(){
await enter('umi9b',[['boss',-2,.45,.4,0,.5],['gin',1.5,4.0,-.3,0,.5]]);
const I9=[['awaji',-.22,2.90],['shikoku',-.82,3.28],['kyushu',-1.72,3.35],['honshu',.20,1.95]].map(([n,x,z])=>{const o=B.sima(n,1);add(o,x,.02,z+.38);return o});await shot({x:-.1,y:.3,z:2.55,w:5.0,h:4.2,pitch:.95,yaw:0},1);
await read('へいしを おって、よしつねは\nにしへ にしへと すすみます。§平氏を追って、義経は\n西へ西へと進みます。');
const t8=['いちのたに。\nいまの こうべです。§一ノ谷。\n今の神戸です。','やしま。\nいまの たかまつです。§屋島。\n今の高松です。','だんのうら。\nうみは、ここで おわり。\nもう にげる ところは ありません。§壇ノ浦。\n海は、ここで終わり。\nもうにげる所はありません。'];const L9=[[-.22,3.00],[-.50,3.50],[-1.78,2.98]].map(([x,z],i)=>deru(B.hikari(.36,['#ffe89a','#ffc0a0','#ff9a8a'][i]),x,.22,z,.36,i*.15));await wait(.6);
await ten8([...L9],'ひかりを さわって、たたかいの\nあった ところを みよう。\n（あと {n}つ）§光をさわって、戦いの\nあった所を見よう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',p.i*3);await read(t8[p.i])});
}},
{n:'うみの うえの たたかい§海の上の戦い',async f(){
await enter('dan',[['boss',-1.35,3.0,.4,0,.84],['gin',1.35,3.0,-.4,0,.84]]);
await read('1185ねん 3がつ24にち。\nいまの やまぐちけん、だんのうら。§1185年3月24日。\n今の山口県、壇ノ浦。');
await say('gin','きょうが さいごの たたかいだ。\nみんな、ちからを あわせよ！§今日がさいごの戦いだ。\nみんな、力を合わせよ！',{f:'angry',k:'big'});
await read('はじめは、ふねに なれた\nへいしが おして いました。§はじめは、船になれた\n平氏がおしていました。');
await tween(.6,v=>{B.ref.a[0].position.x=-1.62-.25*v;B.ref.a[1].position.x=1.62-.35*v});
guide('ゆびを みぎへ うごかして、\nげんじの ふねを すすめよう！§指を右へ動かして、\n源氏の船を進めよう！');await hiku(()=>V(0,.7,2.9),'right',v=>{B.ref.a[0].position.x=-1.87+.45*v;B.ref.a[1].position.x=1.27+.75*v},{len:.5,sp:.30,sfx:"splash",n:6});
await say('boss','よし、おしかえしたぞ！§よし、おし返したぞ！',{f:'happy',k:'big'});
await read('やがて げんじが ゆうせいに\nなって いきました。§やがて源氏が優勢に\nなっていきました。');
}},
{n:'はっそう とび§八そうとび',async f(){
await enter('mizuumi',[['boss',-1.8,3.1,.3,.17,.50],['koge',-1.1,1.6,.2,.20,.58]]);
c.boss.blob.visible=false;c.koge.blob.visible=false;const g9=B.fune(.66);add(g9,-1.1,.02,1.6);const F9=[-1.8,-.6,.6,1.8].map((x,i)=>{const f=B.fune(.48);add(f,x,.02,3.1);return f});
await say('koge','よしつね、みつけたぞ！\nしょうぶだ！§義経、見つけたぞ！\n勝負だ！',{f:'angry',k:'big'});
await say('boss','おっと、これは\nつよそうだ！§おっと、これは\n強そうだ！',{f:'wide'});
await tap8(()=>c.boss.root.position.clone().add(V(0,.4,0)),3,'よしつねを さわって、となりの\nふねへ とびうつろう！\n（あと {n}かい）§義経をさわって、となりの\n船へとびうつろう！\n（あと{n}回）',[],async i=>{sfx('whoosh');const a=-1.8+1.2*i;await tween(.85,v=>{c.boss.root.position.set(a+1.2*v,.17+1.0*S(v*PI),3.1)},'lin');sfx('splash');burst(a+1.2,.4,3.3,14,['#a8e0f8','#fff']);tween(.4,v=>F9[i+1].position.y=.02-.07*S(v*PI))});
await say('koge','な、なんと いう\nみの かるさだ！§な、なんという\n身の軽さだ！',{f:'shock',k:'big'});
await read('はっそうの ふねを ひらりと\nとびこえたと いう、\nいいつたえです。§八そうの船をひらりと\nとびこえたという、\n言いつたえです。');
}},
{n:'とももりの ふね§知盛の船',async f(){
await enter('danyo',[['gin',-1.35,3.0,.4,0,.84],['usumike',1.35,3.0,-.4,0,.84]]);
await read('たいらの とももりが、ちいさな ふねで\nみかどの ふねへ やって\nきました。§平知盛が、小さな船で\n帝の船へやって\n来ました。');
await say('gin','もう、かちめは\nありません。ふねを\nきれいに しましょう。§もう、勝ち目は\nありません。船を\nきれいにしましょう。',{f:'normal'});
await mono8([B.hako(.5),B.tsubo(.62),B.tawara(.5)],'ふねの なかを さわって、\nかたづけよう。\n（あと {n}つ）§船の中をさわって、\nかたづけよう。\n（あと{n}つ）',[async()=>{await read('とももりは、じぶんの てで\nほうきを もち、ふねを\nはいたと いいます。§知盛は、自分の手で\nほうきを持ち、船を\nはいたといいます。');},async()=>{await read('みぐるしい ものは、\nなに ひとつ のこしません。§見苦しいものは、\nなに一つのこしません。');},async()=>{await read('「これからは、めずらしい\nとうごくの ぶしに あえますよ」\nと、わらって みせました。§「これからは、めずらしい\n東国の武士に会えますよ」\nと、わらってみせました。');}]);
await say('usumike','……そうですか。\nかくごは できて\nいます。§……そうですか。\nかくごはできて\nいます。',{f:'normal'});
}},
{n:'なみの したの みやこ§波の下の都',async f(){
await enter('danyo',[['usumike',-0.55,3.0,.2,0,.84],['tare',0.55,3.1,-.2,0,.60]]);
await say('tare','おばあさま。\nわたしを どこへ\nつれて いくの？§おばあさま。\nわたしをどこへ\nつれていくの？',{f:'sad'});
await say('usumike','なみの したにも、うつくしい\nみやこが ございます。§波の下にも、美しい\n都がございます。',{f:'normal'});
const H9=[-1.1,0,1.1].map((x,i)=>deru(B.hikari(.42,['#a8e0f8','#ffe89a','#ffc8dc'][i]),x,.25,4.05,.42,i*.15));await wait(.5);
await ten8([...H9],'ひかりを さわって、なみの したの\nみやこを おもって みよう。\n（あと {n}つ）§光をさわって、波の下の\n都を思ってみよう。\n（あと{n}つ）',async(p,i)=>{sfx('koto',p.i*4);burst(p.p.position.x,.7,4.1,22,['#a8e0f8','#ffe89a','#fff']);await wait(.3)});
const w=NK.glow('#cfeaff',4.2,0);add(w,0,1.0,2.6);await Promise.all([tween(1.4,v=>w.material.opacity=.8*v),shot({x:0,y:1.5,z:1.6,w:5.2,h:4.0,pitch:.02,yaw:0},1.4)]);c.usumike.root.visible=false;c.tare.root.visible=false;H9.forEach(o=>o.visible=false);await tween(1.4,v=>w.material.opacity=.8*(1-v));
await read('おさない みかどは、おばあさまと\nいっしょに、とおい みやこへ\nいって しまいました。§幼い帝は、おばあさまと\nいっしょに、遠い都へ\n行ってしまいました。');
await read('とももりも「みるべき ものは\nすべて みた」と いって、\nあとを おいました。§知盛も「見るべきものは\nすべて見た」と言って、\nあとを追いました。');
}},
{n:'しずかな うみ§しずかな海',async f(){
await enter('danyo',[['boss',-1.2,3.0,.4,0,.84],['chatora',1.2,3.0,-.4,0,.94]]);
await read('ゆうぐれ。へいしの ふねは、\nなみの あいだに きえて\nいきました。§夕ぐれ。平氏の船は、\n波の間にきえて\nいきました。');
await read('うみには、へいしの あかい はたが、\nもみじの ように\nただよって いました。§海には、平氏の赤い旗が、\nもみじのように\nただよっていました。');
await say('boss','…………。',{f:'sad'});
const L9=[-1,0,1].map((x,i)=>deru(B.touro(.85),x*.85,.02,3.95,.85,i*.12));await wait(.6);
await ten8([...L9],'あかりを さわって、\nうみへ ながそう。\n（あと {n}つ）§明かりをさわって、\n海へ流そう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',p.i*3);const o=p.p,x=o.position.x,z0=o.position.z;tween(3.2,v=>{const u=Math.min(1,v*1.4);o.position.set(x*mix(1,1.25,v)+.06*S(v*12),.02+.10*S(u*PI)+.02*S(v*18),mix(z0,1.0,v));o.scale.setScalar(.85-.25*v)},'lin');await wait(.7)});
await wait(1.6);
await read('うみは しずかに、\nひかって いました。§海はしずかに、\n光っていました。');
}},
{n:'ふたつの め§二つの目',async f(){
await enter('futatsu',[['kijishiro',-1.4,3.0,.4,0,.84],['hachi',1.4,3.0,-.4,0,.84]]);
await read('1180ねんから つづいた\nげんぺいの たたかいは、げんじの\nかちで おわりました。§1180年からつづいた\n源平の戦いは、源氏の\n勝ちでおわりました。');
await mono8([sz(B.hata(),.7),sz(B.hata(1,HM.AKA),.7) ],'はたを さわって、それぞれの\nきもちを きこう。\n（あと {n}つ）§旗をさわって、それぞれの\n気持ちを聞こう。\n（あと{n}つ）',[async()=>{await say('kijishiro','かったのに、なみだが でる。\nうみに しずんだ ひとも、だれかの\nたいせつな ひとだったんだ。§勝ったのに、なみだが出る。\n海にしずんだ人も、だれかの\n大切な人だったんだ。',{f:'sad'});},async()=>{await say('hachi','わたしは やまおくの むらで、\nなまえを かくして いきるよ。\nへいしの ことを わすれずに。§わたしは山おくの村で、\n名前をかくして生きるよ。\n平氏のことをわすれずに。',{f:'normal'});}],{g:.85,x:-.16});
await read('にほんの あちこちに、\n「へいけの かくれざと」と いう\nむらが のこって います。§日本のあちこちに、\n「平家のかくれ里」という\n村がのこっています。');
}},
{n:'かった よしつね§勝った義経',async f(){
await enter('dan',[['boss',-1.3,3.0,.4,0,.84],['chatora',1.35,3.0,-.4,0,.94]]);
const h9=B.hata(1.0);add(h9,-.08,.02,3.7);h9.scale.set(1,.03,1);
guide('ゆびを うえへ うごかして、\nしろい はたを あげよう。§指を上へ動かして、\n白い旗を上げよう。');await hiku(()=>V(0,.7,3.9),'up',v=>{h9.scale.y=.03+.97*v},{len:.46,sp:.38,sfx:"koto",n:6});
await say('chatora','かまくらの あにうえも、\nきっと よろこびますね！§鎌倉の兄上も、\nきっとよろこびますね！',{f:'happy'});
await say('boss','うん！ はやく あって、\nはなしが したいなあ！§うん！早く会って、\n話がしたいなあ！',{f:'happy',k:'big'});
await read('けれど、かまくらから きたのは、\nつめたい へんじでした。§けれど、鎌倉から来たのは、\nつめたい返事でした。');
}}]});
}
