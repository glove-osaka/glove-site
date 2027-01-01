/* 第3章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"hajime": "orgel", "takama": "miya7", "ukihashi": "umi7", "onogoro": "asuka7", "shimano": "asuka7", "umi9": "umi7", "umi9b": "umi7", "midori": "asuka7", "hinoyama": "yoru7", "yomi": "yoru7", "oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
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
/* 歩く・走る：aからbへ。d=向き */
const aruku=(n,a,b,z,v,d=1,k=4,h=.05)=>{const r=c[n].root;r.position.set(mix(a,b,v),h*Math.abs(S(v*PI*k)),z);r.rotation.y=mix(.4*d,1.05*d,Math.max(0,Math.min(1,v*6,(1-v)*6)))};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),FT=NK.lang==='ja'?'"NK Kiwi"':NK.font();p.font=`500 40px ${FT}`;const fs=Math.min(40,40*(NK.lang==='ja'?250:300)/p.measureText(s).width);p.font=`500 ${fs}px ${FT}`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:3,t:'あめの みはしら§天の御柱',nm:{hyou:'天の 神（てんの かみ）§天の神'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nふたりが まわった\nものは？§第1問。\n二人がまわった\nものは？',['あめの みはしら§天の御柱','おおきな き§大きな木','いけ§池'],0,'せいかい！ かみさまの ちからが やどる、\nとても ふとい はしらだよ。§正解！神さまの力がやどる、\nとても太い柱だよ。'],['だい2もん。\nうまく いかなかった とき、\nふたりは どう した？§第2問。\nうまくいかなかった時、\n二人はどうした？',['あきらめた','てんの かみに きいた§天の神に聞いた','けんかした'],1,'せいかい！ そうだんして、もういちど\nやりなおしたんだ。§正解！相談して、もういちど\nやりなおしたんだ。'],['だい3もん。\nイザナギは、どっちから\nまわった？§第3問。\nイザナギは、どっちから\nまわった？',['うえ§上','みぎ§右','ひだり§左'],2,'せいかい！ イザナギは ひだりから、\nイザナミは みぎから まわった。§正解！イザナギは左から、\nイザナミは右からまわった。']],R:{d:['天の 御柱（あめのみはしら）と 八尋殿（やひろどの）§天の御柱（あめのみはしら）と八尋殿（やひろどの）'],w:'『古事記（こじき）』かみつまき§『古事記』上つ巻',i:'オノゴロしまに おりた ふたりは、おおきな はしらと ごてんを たてた。はしらを まわって であい、ふうふに なる。はじめは うまく いかず、てんの かみに きいて、やりなおした。§オノゴロ島におりた二人は、大きな柱と御殿をたてた。柱をまわって出会い、夫婦になる。はじめはうまくいかず、天の神に聞いて、やりなおした。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「やひろ」は とても ひろいと いう いみ。ひとひろは りょうてを ひろげた ながさ。§「八尋」はとても広いという意味。一尋は両手を広げた長さ。','『古事記（こじき）』では、うまく いかなかった りゆうを「おんなが さきに こえを かけたから」と する。むかしの かんがえかたで、いまとは ちがう。§『古事記』では、うまくいかなかった理由を「女が先に声をかけたから」とする。昔の考え方で、今とはちがう。','はじめの こは ヒルコと いい、あしの ふねで うみへ おくられた。のちに ふくの かみ「えびすさま」に なったと いう いいつたえも ある。§はじめの子はヒルコといい、葦の舟で海へ送られた。のちに福の神「えびすさま」になったという言いつたえもある。','じんじゃでは、かみさまを「ひとはしら」と かぞえる。はしらは かみさまの ちからが やどる ところと かんがえられて いた。§神社では、神さまを「一柱」と数える。柱は神さまの力がやどる所と考えられていた。']},G:{n:'はしら まわりの あしおと§柱まわりの足おと'},P:[
{n:'おおきな はしら§大きな柱',async f(){
await enter('onogoro',[['kuro',-1.55,3.0,.4,0,.84],['mike',1.55,3.0,-.4,0,.84]]);
const p9=B.ref.hasira;p9.scale.y=.02;
await say('kuro','まずは、てんまで とどく\nはしらを たてよう！§まずは、天までとどく\n柱をたてよう！',{f:'happy'});
guide('ゆびを うえへ うごかして、はしらを\nてんまで のばそう！§指を上へ動かして、柱を\n天までのばそう！');await hiku(()=>V(0,1.3,2.2),'up',v=>{p9.scale.y=.02+.98*v},{len:.45,sp:.36,sfx:"koto",n:7});
sfx('gon');burst(0,2.6,2.0,44,HC);
await say('mike','りっぱ！\n「あめの みはしら」ね。§りっぱ！\n「天の御柱」ね。',{f:'happy',k:'big'});
await read('そして、とても ひろい\nごてんも たてました。§そして、とても広い\n御殿もたてました。');
}},
{n:'ひだりと みぎから§左と右から',async f(){
await enter('onogoro',[['kuro',-1.35,3.0,.4,0,.84],['mike',1.35,3.0,-.4,0,.84]]);
await say('mike','あたらしい くにを つくる ために、\nふうふに なりましょう。§新しい国を作るために、\n夫婦になりましょう。',{f:'happy'});
await say('kuro','この はしらを ぐるっと\nまわって、であった ところで\nあいさつ しよう。§この柱をぐるっと\nまわって、出会った所で\nあいさつしよう。',{f:'happy'});
await fuda8(['ひだりから まわる§左からまわる','みぎから まわる§右からまわる'],'ふだを さわって、まわりかたを\nきめよう。\n（あと {n}まい）§札をさわって、まわり方を\n決めよう。\n（あと{n}枚）',[async()=>{await say('kuro','わたしは、ひだりから。§わたしは、左から。',{f:'happy'});},async()=>{await say('mike','わたしは、みぎから。§わたしは、右から。',{f:'happy'});}],{f:44});
shot({x:0,y:1.0,z:2.4,w:5.2,h:3.8,pitch:.32,yaw:0},.6);const mw=(n,e,v)=>{const a=mix(1.06,PI-.45,v)*e;c[n].root.position.set(S(a)*1.55,0,1.62+Co(a)*1.28);c[n].root.rotation.y=a+e*PI*.45;c[n].root.position.y=.05*Math.abs(S(v*18))};await tween(.7,v=>{for(const[n,e]of[['kuro',-1],['mike',1]]){c[n].root.position.set(e*1.35,0,mix(3.0,2.25,v));c[n].root.rotation.y=mix(-e*.4,e*(1.06+PI*.45),v)}});
guide('ゆびを ひだりへ うごかして、\nぐるっと まわろう。§指を左へ動かして、\nぐるっとまわろう。');await hiku(()=>V(0,.7,3.9),'left',v=>{mw('kuro',-1,v);mw('mike',1,v)},{len:.5,sp:.30,sfx:"pop",n:8});
await read('とことこ、とことこ……。\nはしらの うらがわで、\nばったり！§とことこ、とことこ……。\n柱のうらがわで、\nばったり！');
}},
{n:'うまく いかない§うまくいかない',async f(){
await enter('shimano',[['mike',1.3,3.0,-.4,0,.84],['kuro',-1.3,3.0,.4,0,.84]]);
await read('さきに こえを かけたのは、\nイザナミでした。§先に声をかけたのは、\nイザナミでした。');
await say('mike','まあ、なんて\nすてきな かた！§まあ、なんて\nすてきな方！',{f:'happy',k:'big'});
await say('kuro','ああ、なんて\nすてきな ひとだ！§ああ、なんて\nすてきな人だ！',{f:'happy',k:'big'});
await read('けれど、はじめての\nくにづくりは、うまく\nいきませんでした。§けれど、はじめての\n国づくりは、うまく\nいきませんでした。');
await tap8(V(0,.5,3.9),2,'じめんを さわって、ようすを\nみて みよう。\n（あと {n}かい）§地面をさわって、ようすを\n見てみよう。\n（あと{n}回）',[],async i=>{sfx('slip');const o=B.sima('oki',1.5);deru(o,0,.03,3.9,1.5);await wait(.45);await tween(.5,v=>{o.scale.setScalar(Math.max(.01,1.5*(1-v)));o.position.y=.03-.05*v});o.visible=false;burst(0,.2,4.0,12,['#a8d8f0','#fff'])});
await say('mike','あれ……？\nしまが きえちゃった。§あれ……？\n島が消えちゃった。',{f:'sad'});
await say('kuro','てんの かみさまに、\nきいて みよう。§天の神さまに、\n聞いてみよう。',{f:'normal'});
}},
{n:'てんへ そうだん§天へ相談',async f(){
await enter('takama',[['hyou',0,2.7,0,0,.78],['kuro',-1.55,3.0,.4,0,.84],['mike',1.55,3.0,-.4,0,.84]]);
await say('kuro','くにづくりが、\nうまく いきません。§国づくりが、\nうまくいきません。',{f:'sad'});
await say('hyou','ふむ。うらなって みよう。§ふむ。占ってみよう。',{f:'normal'});
const k9=B.iwaK(1);await mado(k9,0,.02,4.0);
guide('うらないの いしを ながく おさえて、\nこたえを きこう。§占いの石を長くおさえて、\n答えを聞こう。');await osu(()=>V(0,.4,4.1),1.8,v=>{if(!B.ref.g9){B.ref.g9=NK.glow('#c8f0ff',1.8,0);add(B.ref.g9,0,.5,3.9)}B.ref.g9.material.opacity=.85*v},0);
sfx('chime');burst(0,.9,4.1,34,HC);
await say('hyou','もういちど、はじめから\nやって ごらん。こんどは\nイザナギから こえを かけて。§もういちど、はじめから\nやってごらん。今度は\nイザナギから声をかけて。',{f:'happy'});
await say('mike','しっぱいしても、やりなおせば\nいいのね！§失敗しても、やりなおせば\nいいのね！',{f:'happy'});
}},
{n:'もういちど',async f(){
await enter('onogoro',[['kuro',-1.3,3.0,.4,0,.84],['mike',1.3,3.0,-.4,0,.84]]);
await read('ふたりは しまへ もどり、もう\nいちど はしらを まわりました。§二人は島へもどり、もう\nいちど柱をまわりました。');
await say('kuro','ああ、なんて\nすてきな ひとだ！§ああ、なんて\nすてきな人だ！',{f:'happy',k:'big'});
await say('mike','まあ、なんて\nすてきな かた！§まあ、なんて\nすてきな方！',{f:'happy',k:'big'});
await tap8(V(0,1.1,3.9),3,'ふたりの あいだを さわって、\nおいわいしよう！\n（あと {n}かい）§二人の間をさわって、\nお祝いしよう！\n（あと{n}回）',[],async i=>{sfx(['pop','sparkle','chime'][i]);c.kuro.hopUp(.15);c.mike.hopUp(.15);burst((i-1)*.8,1.8,3.5,30,HC)});
fl8(24);
await read('こんどは、ぴったり！\nふたりの ちからが あわさり\nました。§こんどは、ぴったり！\n二人の力が合わさり\nました。');
await say('kuro','さあ、しまを うもう！§さあ、島を生もう！',{f:'happy'});
}}]});
}
