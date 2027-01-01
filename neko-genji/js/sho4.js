/* 第4章 */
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
NK.SHO({no:4,t:'あかい はなの ひめ§赤い鼻の姫',nm:{abi:'侍女（じじょ）§侍女'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nすえつむはなの はなの いろは？§第1問。\n末摘花の鼻の色は？',['あか§赤','あお§青','みどり§緑'],0,'せいかい！ べにばなの ように あかいから、\nすえつむはなと よばれたよ。§正解！べに花のように赤いから、\n末摘花とよばれたよ。'],['だい2もん。\nげんじが さいしょに\nきいたのは なんの おと？§第2問。\n源氏がさいしょに\n聞いたのはなんの音？',['たいこ','こと§琴','ラッパ'],1,'せいかい！ すえつむはなは、ことを\nひいて いたんだ。§正解！末摘花は、琴を\nひいていたんだ。'],['だい3もん。\nまずしい くらしを しった\nげんじは どうした？§第3問。\n貧しいくらしを知った\n源氏はどうした？',['わらった','にげた','たすけた§助けた'],2,'せいかい！ きものや たべものを\nとどけて、くらしを\nたすけたよ。§正解！着物や食べ物を\nとどけて、くらしを\n助けたよ。']],R:{d:['末摘花（すえつむはな）'],w:'だい6じょう§第6帖',i:'さみしい やしきに すむ ひめの うわさを きいた げんじは、ことの おとに ひかれて かよいはじめる。ある ゆきの あさ、ひめの ほんとうの かおを しった げんじは、くらしを たすけて いこうと きめる。§さみしい屋敷に住む姫のうわさを聞いた源氏は、琴の音にひかれて通いはじめる。ある雪の朝、姫の本当の顔を知った源氏は、くらしを助けていこうと決める。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「すえつむはな」は、べにばなの べつの なまえ。あかい そめものや くちべにの ざいりょうに なる はな。§「末摘花」は、べに花の別の名前。赤いそめものや口べにの材料になる花。','そのころの ひめは、めったに かおを みせなかった。こえや じ、ことの おとが たよりだった。§そのころの姫は、めったに顔を見せなかった。声や字、琴の音がたよりだった。','この しょうは、『げんじものがたり』の なかでも わらえる ばめんが おおい ことで しられる。§この章は、『源氏物語』の中でもわらえる場面が多いことで知られる。','すえつむはなは、とても まっすぐな ひと。だい13しょうで もういちど たいせつな やくで でて くる。§末摘花は、とてもまっすぐな人。第13章でもういちど大切な役で出てくる。']},G:{n:'べにばなを あつめよう§べに花をあつめよう'},P:[
{n:'うわさの ひめ§うわさの姫',async f(){
await enter('kyo8',[['hachi',-1.35,3.0,.4,0,.84],['boss',1.35,3.0,-.4,0,.84]]);
await say('boss','おい、きいたか？\nふるい おやしきに、ふしぎな\nひめが おるらしいで！§おい、聞いたか？\n古いお屋敷に、ふしぎな\n姫がおるらしいで！',{f:'wide',k:'big'});
await say('hachi','ことの じょうずな ひめだとか。\nどんな ひとだろう。§琴の上手な姫だとか。\nどんな人だろう。',{f:'happy'});
await fuda8(['やさしい？','おもしろい？','はずかしがり？'],'どんな ひめか、ふだを\nさわって かんがえよう。\n（あと {n}まい）§どんな姫か、札を\nさわって考えよう。\n（あと{n}枚）',[async()=>{await say('hachi','きっと、やさしい ひとですよ。§きっと、やさしい人ですよ。',{f:'happy'});},async()=>{await say('boss','わしは、よく しゃべる\nひとに いっぴょうや！§わしは、よくしゃべる\n人に一票や！',{f:'happy'});},async()=>{await say('hachi','だれも、かおを みた ことが\nないそうです。§だれも、顔を見たことが\nないそうです。',{f:'normal'});}]);
await say('boss','よっしゃ、どっちが さきに\nあえるか、しょうぶや！§よっしゃ、どっちが先に\n会えるか、勝負や！',{f:'happy',k:'big'});
await say('hachi','……あなたは、なんでも\nしょうぶに しますね。§……あなたは、なんでも\n勝負にしますね。',{f:'flat'});
}},
{n:'ことの おと§琴の音',async f(){
await enter('areya8',[['ginge',1.3,2.9,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
B.light({...B.LT.toyoru,bg:'#141a34'},0);
const t9=B.tsuki8(.34);add(t9,-.9,3.1,.6);const k9=B.koto8(1);add(k9,.95,.02,4.0);
await read('つきの よる。おにわに\nしのびこんだ げんじに、\nことの おとが きこえます。§月の夜。お庭に\nしのびこんだ源氏に、\n琴の音が聞こえます。');
await tap8(V(.95,.4,4.1),3,'ことを さわって、\nならして みよう。\n（あと {n}かい）§琴をさわって、\nならしてみよう。\n（あと{n}回）',[],async i=>{sfx('koto',[0,4,7][i]);burst(.95,.5,4.1,16,['#ffe8a0','#c8b0ff','#fff'])});
await say('hachi','……あれ。じょうず、と いうより\n……すなおな おとだ。§……あれ。上手、というより\n……すなおな音だ。',{f:'wide'});
await say('ginge','だ、だれか\nいるのですか……！',{f:'wide',k:'big'});
await say('hachi','あやしい ものでは\nありません。おはなしを\nしませんか？§あやしい者では\nありません。お話を\nしませんか？',{f:'happy'});
await say('ginge','…………。\n…………。',{f:'sad'});
await read('ひめは はずかしくて、ひとことも\nかえせませんでした。§姫ははずかしくて、ひと言も\n返せませんでした。');
}},
{n:'ゆきの あさ§雪の朝',async f(){
await enter('yuki8',[['hachi',-1.35,3.0,.4,0,.84],['ginge',1.2,3.0,-.4,0,.84]]);
c.ginge.face('sleep');
await read('ふゆの ある あさ。\nおにわは まっしろな\nゆきげしきです。§冬のある朝。\nお庭はまっ白な\n雪げしきです。');
await say('hachi','きれいな ゆきですよ。\nこちらへ きて、\nいっしょに みませんか。§きれいな雪ですよ。\nこちらへ来て、\nいっしょに見ませんか。',{f:'happy'});
await say('ginge','は、はい……。',{f:'normal'});
guide('ゆびで すだれを みぎへ\nはらって、あかるく しよう。§指ですだれを右へ\nはらって、明るくしよう。');await H.harau(()=>V(.2,.9,4.0),'right',1,async i=>{sfx('whoosh');B.light({...B.LT.to,bg:'#e8f0f8'},.6);c.ginge.face('wide');burst(1.2,1.1,3.8,26,['#fff','#ffb0a0'])});
shot({x:1.0,y:1.15,z:3.0,w:2.6,h:2.4,pitch:.1,yaw:0},.8);
await say('hachi','あ……！\nはなが……まっかだ！§あ……！\n鼻が……まっ赤だ！',{f:'shock',k:'big'});
await say('ginge','……さ、さむい ので。\nいえ、うまれつきで\nございます。§……さ、寒いので。\nいえ、うまれつきで\nございます。',{f:'wide'});
shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6);
await read('ながい はなの さきが、べにばなの\nように あかい。げんじは とても\nおどろきました。§長い鼻の先が、べに花の\nように赤い。源氏はとても\nおどろきました。');
}},
{n:'まっすぐな ひと§まっすぐな人',async f(){
await enter('areya8',[['ginge',0.9,3.0,-.4,0,.84],['abi',2,2.7,-.4,0,.76],['hachi',-1.35,3.0,.4,0,.84]]);
await read('よく みると、ひめの きものは\nうすよごれて いました。§よく見ると、姫の着物は\nうすよごれていました。');
await say('abi','おとうさまが なくなって、\nたべる ものにも\nこまって います。§お父さまが亡くなって、\n食べる物にも\nこまっています。',{f:'sad'});
await say('ginge','でも、ちちの のこした いえを\nまもりたいのです。§でも、父ののこした家を\n守りたいのです。',{f:'happy'});
await say('hachi','（わらったり して、\nはずかしい。このひとは、\nまっすぐな ひとだ）§（わらったりして、\nはずかしい。この人は、\nまっすぐな人だ）',{f:'sad'});
await mono8([B.nuno8('#e070a0'),B.zaru(1),B.akari(1) ],'おくりものを さわって、\nひめに とどけよう。\n（あと {n}つ）§贈り物をさわって、\n姫にとどけよう。\n（あと{n}つ）',[async()=>{await read('あたたかい きものを\nとどけました。§あたたかい着物を\nとどけました。');},async()=>{await read('おこめと たべものを\nとどけました。§お米と食べ物を\nとどけました。');},async()=>{await read('よるを てらす あかりを\nとどけました。§夜をてらす灯りを\nとどけました。');}],{to:[.9,.75,3.85]});
await say('ginge','あ、ありがとう\nございます……！',{f:'happy',k:'big'});
await say('hachi','こまった ときは、いつでも\nいって くださいね。§困った時は、いつでも\n言ってくださいね。',{f:'happy'});
}},
{n:'わかむらさきと おえかき§若紫とお絵かき',async f(){
await enter('niwa8',[['hachi',-1.3,3.0,.4,0,.84],['cream',1.2,3.1,-.4,0,.62]]);
await read('いえに かえった げんじは、\nわかむらさきと おえかきを\nしました。§家に帰った源氏は、\n若紫とお絵かきを\nしました。');
await say('cream','おにいさま、なにを\nかいて いるの？§お兄さま、なにを\nかいているの？',{f:'happy'});
await say('hachi','はなの あかい おひめさま\nですよ。§鼻の赤いお姫さま\nですよ。',{f:'happy'});
const e9=B.kami(1.0,.9,(g,a,b)=>{g.fillStyle='#fff8ea';g.fillRect(0,0,a,b);const x=a/2,y=b*.56,r=b*.26;g.fillStyle='#e8e0d8';for(const e of[-1,1]){g.beginPath();g.moveTo(x+e*r*.95,y-r*.3);g.lineTo(x+e*r*.85,y-r*1.5);g.lineTo(x+e*r*.15,y-r*.85);g.fill()}g.beginPath();g.ellipse(x,y,r*1.15,r,0,0,7);g.fill();g.fillStyle='#2a2026';for(const e of[-1,1]){g.beginPath();g.arc(x+e*r*.45,y-r*.1,r*.12,0,7);g.fill()}});await mado(e9,0,.05,4.0);
await tap8(V(0,.48,4.1),1,'はなを さわって、あかく\nぬろう！\n（あと {n}かい）§鼻をさわって、赤く\nぬろう！\n（あと{n}回）',[],async i=>{sfx('pop');const k=me(new T.SphereGeometry(.055,16,12),new T.MeshBasicMaterial({color:'#e83a3a'}),e9,0,.375,.03);tween(.4,v=>k.scale.setScalar(.01+v),'back');burst(0,.5,4.2,18,['#ff8080','#fff'])});
await say('cream','あははは！\nかわいい〜！',{f:'happy',k:'big'});
await say('hachi','みためは ちがっても、\nこころの きれいな\nひとなんですよ。§見た目はちがっても、\n心のきれいな\n人なんですよ。',{f:'happy'});
await read('わかむらさきの わらいごえが、\nおにわに ひびきました。§若紫のわらい声が、\nお庭にひびきました。');
}}]});
}
