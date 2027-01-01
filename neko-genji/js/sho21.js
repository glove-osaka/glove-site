/* 第21章 */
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
NK.SHO({no:21,t:'かおるの たんじょうと かしわぎの し§薫の誕生と柏木の死',nm:{usumike:'女三宮（おんなさんのみや）§女三宮'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nげんじが しとねの したで\nみつけたのは？§第1問。\n源氏がしとねの下で\n見つけたのは？',['てがみ§手紙','おかし§お菓子','まり'],0,'せいかい！ かしわぎが おんなさんのみやに あてた\nてがみだったんだ。§正解！柏木が女三宮にあてた\n手紙だったんだ。'],['だい2もん。\nげんじが おもいだした、\nむかしの ひみつは？§第2問。\n源氏が思い出した、\nむかしの秘密は？',['ゆうがおの こと§夕顔のこと','ふじつぼの こと§藤壺のこと','ゆきだるま§雪だるま'],1,'せいかい！ むかし じぶんが した ことが、\nじぶんに かえって きたんだ。§正解！むかし自分がしたことが、\n自分に返ってきたんだ。'],['だい3もん。\nかおるを だいた げんじは？§第3問。\n薫を抱いた源氏は？',['すてた','どなった','じぶんの こと して そだてた§自分の子として育てた'],2,'せいかい！ ひみつを むねに しまって、\nそだてる ことに したんだ。§正解！秘密を胸にしまって、\n育てることにしたんだ。']],R:{d:['若菜下（わかなげ）・柏木（かしわぎ）'],w:'だい35〜36じょう§第35〜36帖',i:'かしわぎと おんなさんのみやの あいだに、ひみつの こ・かおるが うまれる。てがみを みつけて しんじつを しった げんじは、むかし じぶんが ちちの みかどに した ことを おもいだす。かしわぎは おそれと くるしみで びょうきに なり、なくなる。§柏木と女三宮の間に、秘密の子・薫が生まれる。手紙を見つけて真実を知った源氏は、むかし自分が父の帝にしたことを思い出す。柏木はおそれと苦しみで病気になり、亡くなる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['むかし、ちちの きりつぼていも ひみつを しって いて、しらない ふりを して くれたのでは ないか……と げんじは かんがえた。§むかし、父の桐壺帝も秘密を知っていて、知らないふりをしてくれたのではないか……と源氏は考えた。','おんなさんのみやは こを うんだ あと、あまに なった。§女三宮は子を産んだあと、尼になった。','かしわぎは なくなる まえに、しんゆうの ゆうぎりに つまの おちばのみやの ことを たのんだ。§柏木は亡くなる前に、親友の夕霧に妻の落葉の宮のことをたのんだ。','かおるの 50にちの おいわいは、こくほう「げんじものがたりえまき」にも かかれて いる。§薫の50日のお祝いは、国宝「源氏物語絵巻」にもかかれている。']},G:{n:'てがみを みつけて！§手紙を見つけて！'},P:[
{n:'むらさきのうえの びょうき§紫の上の病気',async f(){
await enter('shinyo8',[['shiro',1.3,3.0,-.4,0,.84],['hachi',-1.3,3.0,.4,0,.84]]);
await read('おんなさんのみやが きてから 7ねん。\nむらさきのうえが、おもい びょうきに\nなりました。§女三宮が来てから7年。\n紫の上が、重い病気に\nなりました。');
await say('hachi','めを あけて ください。\nあなたが いなければ、\nわたしは……。§目を開けてください。\nあなたがいなければ、\nわたしは……。',{f:'sad'});
guide('むらさきのうえの てを ながく\nおさえて、あたためよう。§紫の上の手を長く\nおさえて、あたためよう。');await osu(()=>V(1.3,.9,3.7),1.8,v=>{if(!B.ref.g9){B.ref.g9=NK.glow('#ffc8a0',2.0,0);add(B.ref.g9,1.3,.9,3.3)}B.ref.g9.material.opacity=.7*v},0);
await say('shiro','……そばに、いて\nくださったのですね。',{f:'sad'});
await read('げんじは つきっきりで かんびょうし、\nおんなさんのみやの ことは、だれも\nみて いませんでした。§源氏はつきっきりで看病し、\n女三宮のことは、だれも\n見ていませんでした。');
}},
{n:'かしわぎと おんなさんのみや§柏木と女三宮',async f(){
await enter('natsuyo8',[['kijishiro',-1.3,3.0,.4,0,.84],['usumike',1.3,3.0,-.4,0,.84]]);
await say('kijishiro','あの はるの ひから、\nずっと、あなたの ことが\nわすれられません。§あの春の日から、\nずっと、あなたのことが\nわすれられません。',{f:'sad'});
await say('usumike','こまります……。\nどうか、おかえりに\nなって……。§こまります……。\nどうか、お帰りに\nなって……。',{f:'sad'});
await read('かしわぎは、ゆるされない おもいを\nとめられませんでした。§柏木は、ゆるされない思いを\n止められませんでした。');
await tap8(V(0,.8,3.9),2,'あかりを さわって、そっと\nけそう。\n（あと {n}かい）§灯りをさわって、そっと\n消そう。\n（あと{n}回）',[],async i=>{sfx('blow');B.light({...B.LT.toyoru,bg:i?'#0a0e1a':'#121a2a'},.5);burst(0,.9,3.9,10,['#8890a8','#fff'])});
await read('やがて おんなさんのみやの おなかに、\nあかちゃんが できました。\nちちは、かしわぎです。§やがて女三宮のおなかに、\n赤ちゃんができました。\n父は、柏木です。');
}},
{n:'みつかった てがみ§見つかった手紙',async f(){
await enter('shin8',[['hachi',-1.3,3.0,.4,0,.84],['usumike',1.4,3.0,-.4,0,.84]]);
const k9=B.nuno8('#a878cc');k9.rotation.x=-1.2;add(k9,0,.10,3.9);k9.scale.setScalar(1.1);
await say('hachi','おうぎを わすれて しまってね。\n……おや？ しとねの したに、\nなにか ある。§扇をわすれてしまってね。\n……おや？しとねの下に、\nなにかある。',{f:'normal'});
guide('ゆびを うえへ はらって、\nめくって みよう。§指を上へはらって、\nめくってみよう。');await H.harau(()=>V(0,.4,4.0),'up',1,async i=>{sfx('paper');tween(.4,v=>{k9.position.y=.10+.5*v;k9.position.x=-.5*v;k9.scale.setScalar(Math.max(.01,1.1*(1-v)))});const t9=B.tegami8(1);deru(t9,.1,.03,4.1,1.1,.2);burst(0,.5,4.2,18,HC)});
await say('hachi','てがみ……。この じは、\nかしわぎ……？§手紙……。この字は、\n柏木……？',{f:'wide'});
await say('hachi','おなかの こは……\nかしわぎの こなのか！§おなかの子は……\n柏木の子なのか！',{f:'shock',k:'big'});
await read('げんじの めの まえが、\nまっくらに なりました。§源氏の目の前が、\nまっくらになりました。');
}},
{n:'めぐる ひみつ§めぐる秘密',async f(){
await enter('yume8',[['hachi',-1.35,3.0,.4,0,.84],['kuro',1.35,3.0,-.4,0,.84]]);
await read('そのとき、げんじは\nおもいだしました。§その時、源氏は\n思い出しました。');
koe8('lilac',.0,2.2);
await say('lilac','このことは、だれにも\nしられては なりません。§このことは、だれにも\n知られてはなりません。',{f:'sad',q:1});
await say('hachi','（わたしも……。わたしも、\nちちうえに おなじ ことを した）§（わたしも……。わたしも、\n父上に同じことをした）',{f:'shock'});
await fuda8(['ふじつぼの こと§藤壺のこと','ちちの えがお§父のえがお','あの あかちゃん§あの赤ちゃん'],'ふだを さわって、むかしを\nおもいだそう。\n（あと {n}まい）§札をさわって、むかしを\n思い出そう。\n（あと{n}枚）',[async()=>{await say('hachi','ふじつぼさまと、わたしの\nひみつ……。§藤壺さまと、わたしの\n秘密……。',{f:'sad'});},async()=>{await say('hachi','ちちうえは、うれしそうに\nあのこを だいて いた。§父上は、うれしそうに\nあの子を抱いていた。',{f:'sad'});},async()=>{await say('hachi','もしや ちちうえは、しって いて\n……だまって いて\nくださった のか？§もしや父上は、知っていて\n……だまっていて\nくださったのか？',{f:'wide'});}],{f:40});
await say('kuro','…………。',{f:'normal'});
await say('hachi','（これが、わたしの\nした ことの……\nむくい なのだろうか）§（これが、わたしの\nしたことの……\nむくいなのだろうか）',{f:'sad'});
}},
{n:'げんじの め§源氏の目',async f(){
await enter('shin8',[['hachi',1.35,3.0,-.4,0,.84],['kijishiro',-1.35,3.0,.4,0,.84]]);
await read('おいわいの せき。げんじは\nかしわぎに、わらって\nいいました。§お祝いの席。源氏は\n柏木に、わらって\n言いました。');
await say('hachi','としよりの よっぱらいを、\nかしわぎどのは わらって\nおられる。はずかしい ことだ。§年よりのよっぱらいを、\n柏木どのはわらって\nおられる。はずかしいことだ。',{f:'flat'});
await say('hachi','でも、あなたの わかさも\nいまだけ。ときは、\nさかさまには ながれませんよ。§でも、あなたの若さも\n今だけ。時は、\nさかさまには流れませんよ。',{f:'flat'});
await tap8(V(-1.35,1.1,3.4),2,'かしわぎの むねの おとを\nきいて みよう。ドキドキ……。\n（あと {n}かい）§柏木の胸の音を\n聞いてみよう。ドキドキ……。\n（あと{n}回）',[],async i=>{sfx('taiko');c.kijishiro.face('shock');c.kijishiro.hopUp(.05);burst(-1.35,.9,3.6,10,['#a0b0ff','#fff'])});
await say('kijishiro','（しって おられる……！\nぜんぶ、\nしって おられるのだ！）§（知っておられる……！\nぜんぶ、\n知っておられるのだ！）',{f:'shock',k:'big'});
await read('そのひから かしわぎは、\nおもい びょうきに なって\nしまいました。§その日から柏木は、\n重い病気になって\nしまいました。');
}},
{n:'あかちゃんの えがお§赤ちゃんのえがお',async f(){
await enter('haruyo8',[['hachi',0,2.95,0,0,.84]]);
const a9=B.akago(1.0,'#f4f0ea','#fff','#e8d8a0');add(a9,0,.02,4.0);fl8(16);
await read('かおるが うまれ、おんなさんのみやは\nあまに なり、かしわぎは\nこのよを さりました。§薫が生まれ、女三宮は\n尼になり、柏木は\nこの世を去りました。');
await read('50にちの おいわい。げんじは\nかおるを だきあげます。§50日のお祝い。源氏は\n薫を抱き上げます。');
guide('かおるを ながく おさえて、\nだきあげて あげよう。§薫を長くおさえて、\n抱き上げてあげよう。');await osu(()=>V(0,.5,4.1),1.8,v=>{a9.position.y=.02+.34*v;c.hachi.face('sad')},0);
await say('hachi','なんと かわいい。……かしわぎに、\nよく にた めだ。§なんとかわいい。……柏木に、\nよく似た目だ。',{f:'sad'});
await say('hachi','このこに、つみは ない。\nわたしの こと して、\nたいせつに そだてよう。§この子に、罪はない。\nわたしの子として、\n大切に育てよう。',{f:'happy'});
await read('げんじは、ひみつを むねに\nしまいました。むかし、ちちが\nそうして くれた ように。§源氏は、秘密を胸に\nしまいました。むかし、父が\nそうしてくれたように。');
}}]});
}
