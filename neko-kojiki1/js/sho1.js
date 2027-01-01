/* 第1章 */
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
NK.SHO({no:1,t:'てんと ちの はじまり§天と地のはじまり',nm:{tare:'風の 神（かぜの かみ）§風の神',shiro:'イザナミ'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nこの おはなしが かかれた\nほんは？§第1問。\nこのお話が書かれた\n本は？',['古事記（こじき）§古事記','たけとりものがたり§竹取物語','ひゃっかじてん§百科事典'],0,'せいかい！ 古事記（こじき）は、いま のこる なかで\nにほんで いちばん ふるい ほん。§正解！古事記は、今のこる中で\n日本でいちばん古い本。'],['だい2もん。\nはじめ、せかいは どんな\nようすだった？§第2問。\nはじめ、世界はどんな\nようすだった？',['まちが あった§町があった','どろどろ','ゆきだらけ§雪だらけ'],1,'せいかい！ てんと ちが、まだ わかれて\nいなかったと かいて ある。§正解！天と地が、まだ分かれて\nいなかったと書いてある。'],['だい3もん。\nさいごに うまれた\nふたりの かみさまは？§第3問。\nさいごに生まれた\n二人の神さまは？',['ももたろうと いぬ§ももたろうと犬','たいようと つき§太陽と月','イザナギと イザナミ§イザナギとイザナミ'],2,'せいかい！ この ふたりが、くにを つくって\nいくんだよ。§正解！この二人が、国を作って\nいくんだよ。']],R:{d:['天地（あめつち）の はじまり§天地（あめつち）のはじまり'],w:'『古事記（こじき）』かみつまき§『古事記』上つ巻',i:'てんと ちが わかれた とき、たかまがはらに かみさまが つぎつぎと あらわれた。さいごに うまれたのが、イザナギと イザナミだった。§天と地が分かれた時、高天原に神さまがつぎつぎとあらわれた。さいごに生まれたのが、イザナギとイザナミだった。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['『古事記（こじき）』は 712ねん、ならじだいの はじめに できた。げんめいてんのうの めいれいで、ひえだの あれが おぼえて いた はなしを、おおの やすまろが かきとめた。§『古事記』は712年、奈良時代のはじめにできた。元明天皇の命令で、稗田阿礼がおぼえていた話を、太安万侶が書きとめた。','はじめの さんにんの かみは、アメノミナカヌシ、タカミムスヒ、カミムスヒ。すがたを かくして、みえなかったと いう。§はじめの三人の神は、アメノミナカヌシ、タカミムスヒ、カミムスヒ。すがたをかくして、見えなかったという。','かみさまは「ひとはしら、ふたはしら」と かぞえる。§神さまは「一柱、二柱」と数える。','にほんの しんわは『にほんしょき』にも のって いて、はなしが すこし ちがう ことも ある。§日本の神話は『日本書紀』にものっていて、話が少しちがうこともある。']},G:{n:'ひかりの たま あつめ§光の玉あつめ'},P:[
{n:'おぼえて いた ひと§おぼえていた人',async f(){
await enter('miya',[['lilac',1.3,3.0,-.4,0,.84],['saba',-1.3,3.0,.4,0,.84]]);
await read('いまから 1300ねんほど まえ。\nならに みやこが できた\nころの ことです。§今から1300年ほど前。\n奈良に都ができた\nころのことです。');
await say('saba','あれどの。あなたは、\nかみさまの おはなしを ぜんぶ\nおぼえて いるとか。§阿礼どの。あなたは、\n神さまのお話をぜんぶ\nおぼえているとか。',{f:'normal'});
await say('lilac','はい。いちど きいたら、\nわすれません。\nでは、おはなし しましょう。§はい。一度聞いたら、\nわすれません。\nでは、お話ししましょう。',{f:'happy'});
await fuda8(['かみさま§神さま','くに§国','はじまり'],'ふだを さわって、やすまろに\nかいて もらおう。\n（あと {n}まい）§札をさわって、安万侶に\n書いてもらおう。\n（あと{n}枚）',[async()=>{await say('lilac','この くにの かみさまの\nおはなしです。§この国の神さまの\nお話です。',{f:'normal'});},async()=>{await say('lilac','くにが どうやって\nうまれたか。§国がどうやって\n生まれたか。',{f:'normal'});},async()=>{await say('lilac','むかし むかし、\nはじまりの おはなし。§むかしむかし、\nはじまりのお話。',{f:'happy'});}]);
const m9=await maki8('古事記');
await say('saba','この ほんの なまえは……\n『古事記（こじき）』と しよう！§この本の名前は……\n『古事記』としよう！',{f:'happy'});
}},
{n:'どろどろの せかい§どろどろの世界',async f(){
await enter('hajime',[['lilac',-1.5,2.9,.4,0,.76]]);
await say('lilac','はじめ、せかいには\nなんにも ありません\nでした。§はじめ、世界には\nなんにもありません\nでした。',{f:'normal'});
await say('lilac','そらも、うみも、じめんも、\nみんな まざって\nどろどろ でした。§空も、海も、地面も、\nみんなまざって\nどろどろでした。',{f:'normal'});
const A9=[...Array(10)].map((_,i)=>{const w=NK.glow(['#c8b0ff','#a8d0ff','#ffd0a0'][i%3],1.1,.5);add(w,0,.4,3.2);w.p=i;return w});let v9=0;B.fx.push((dt,t)=>A9.forEach(w=>{const r=(.5+.13*w.p)*(1-.0*v9),a=w.p*.63+t*.8;w.position.set(.55+r*Co(a)*.9,mix(1.0+.5*S(a),w.p%2?2.9:.15,v9),3.0+.2*S(a))}));
guide('ゆびを うえへ うごかして、\nてんと ちを わけよう！§指を上へ動かして、\n天と地を分けよう！');await hiku(()=>V(.5,1.2,3.6),'up',v=>{v9=v},{len:.45,sp:.36,sfx:"chime",n:6});
sfx('sparkle');burst(.5,2.6,3.0,40,HC);burst(.5,.4,3.8,30,['#c8b0ff','#fff']);
await read('すんだ ものは うえへ。\nおもい ものは したへ。\nてんと ちが わかれました。§すんだものは上へ。\n重いものは下へ。\n天と地が分かれました。');
}},
{n:'はじめの かみさま§はじめの神さま',async f(){
await enter('takama',[['lilac',-1.75,2.9,.4,0,.70]]);
await read('てんの うえの せかいを、\nたかまがはらと いいます。§天の上の世界を、\n高天原といいます。');
const L9=[-.5,.45,1.4].map((x,i)=>deru(B.hikari(1,['#ffe89a','#ffc0a0','#c8f0b0'][i]),x,.5,3.5,1,i*.15));await wait(.5);
await ten8([...L9],'ひかりの たまを さわって、\nかみさまを よぼう。\n（あと {n}つ）§光の玉をさわって、\n神さまをよぼう。\n（あと{n}つ）',async(p,i)=>{sfx('chime');p.p.visible=false;burst(p.p.position.x,1.0,3.6,26,HC);await arawareru(['hyou','ginge','usumike'][p.i],[-.5,.45,1.4][p.i],2.8,0,.66)});
await say('hyou','わたしは、てんの\nまんなかの かみ。§わたしは、天の\nまん中の神。',{f:'happy'});
await say('ginge','わたしたちは、ものを\nうみだす ちからの かみ。§わたしたちは、ものを\n生みだす力の神。',{f:'happy'});
await read('さんにんの かみさまは、すぐに\nすがたを かくして\nしまいました。§三人の神さまは、すぐに\nすがたをかくして\nしまいました。');
await Promise.all(['hyou','ginge','usumike'].map(kieru));
}},
{n:'あしの めの ように§葦の芽のように',async f(){
await enter('hajime',[['lilac',-1.6,2.9,.4,0,.74]]);
await read('したの せかいは、みずに\nうかぶ あぶらの ように、\nふわふわして いました。§下の世界は、水に\nうかぶ油のように、\nふわふわしていました。');
await say('lilac','まるで、クラゲ みたいに\nただよって いたのです。§まるで、クラゲみたいに\nただよっていたのです。',{f:'wide'});
const a9=B.ashi(1.5);add(a9,.5,.02,3.8);a9.scale.setScalar(.01);
guide('ゆびで ながく おさえて、\nめを のばそう。§指で長くおさえて、\n芽をのばそう。');await osu(()=>V(.5,.7,3.9),1.8,v=>{a9.scale.set(1.5,.01+1.6*v,1.5)},0);
sfx('sparkle');burst(.5,1.5,3.9,34,['#c8e070','#fff']);
await read('ぐんぐん のびる あしの\nめの ように、つぎつぎと\nかみさまが うまれました。§ぐんぐんのびる葦の\n芽のように、つぎつぎと\n神さまが生まれました。');
}},
{n:'ふたりの かみさま§二人の神さま',async f(){
await enter('takama',[['lilac',0,2.5,0,0,.62]]);
await say('lilac','そして さいごに、\nおとこの かみさまと おんなの\nかみさまが あらわれました。§そしてさいごに、\n男の神さまと女の\n神さまがあらわれました。',{f:'happy'});
await tap8(V(0,.9,3.8),2,'ひかりを さわって、ふたりを\nよびだそう！\n（あと {n}かい）§光をさわって、二人を\nよび出そう！\n（あと{n}回）',[],async i=>{sfx('chime');const n=i?'mike':'kuro',x=i?1.3:-1.3;burst(x,1.1,3.5,34,HC);await arawareru(n,x,3.0,i?-.3:.3,.84);c[n].face('happy')});
await say('kuro','わたしは、\nイザナギ！',{f:'happy'});
await say('mike','わたしは、\nイザナミ！',{f:'happy'});
await read('この ふたりが、にほんの くにを\nつくる ことに なります。§この二人が、日本の国を\n作ることになります。');
}}]});
}
