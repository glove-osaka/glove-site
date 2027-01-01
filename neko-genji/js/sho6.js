/* 第6章 */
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
NK.SHO({no:6,t:'だれにも いえない ひみつ§だれにも言えない秘密',nm:{kinme:'右大臣（うだいじん）§右大臣'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nふじつぼの あかちゃんは\nだれに にて いた？§第1問。\n藤壺の赤ちゃんは\nだれに似ていた？',['とうのちゅうじょう§頭中将','げんじ§源氏','これみつ§惟光'],1,'せいかい！ みかどは「ふたりとも うつくしいから\nにるのだ」と おもったんだ。§正解！帝は「二人とも美しいから\n似るのだ」と思ったんだ。'],['だい2もん。\nひみつを しらずに\nよろこんだのは？§第2問。\n秘密を知らずに\nよろこんだのは？',['ふじつぼ§藤壺','げんじ§源氏','きりつぼてい§桐壺帝'],2,'せいかい！ みかどは なにも しらず、\nあかちゃんを だいたんだ。§正解！帝はなにも知らず、\n赤ちゃんをだいたんだ。'],['だい3もん。\nはなみの よるに あった、\nつきの うたの ひめは？§第3問。\n花見の夜に会った、\n月の歌の姫は？',['おぼろづきよ§朧月夜','すえつむはな§末摘花','わかむらさき§若紫'],0,'せいかい！ 「おぼろづきよに にる ものぞ\nなき」と うたって いたね。§正解！「朧月夜に似るものぞ\nなき」と歌っていたね。']],R:{d:['紅葉賀（もみじのが）・花宴（はなのえん）'],w:'だい7〜8じょう§第7〜8帖',i:'ふじつぼに おとこのこが うまれる。みかどの こと されたが、ほんとうの ちちは げんじだった。ふたりは この ひみつを、だれにも いえないまま いきて いく。§藤壺に男の子が生まれる。帝の子とされたが、本当の父は源氏だった。二人はこの秘密を、だれにも言えないまま生きていく。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['この こは、のちに れいぜいていと いう てんのうに なる。§この子は、のちに冷泉帝という天皇になる。','ひみつは げんじを ずっと くるしめる。そして だい3まくで、よく にた ことが げんじじしんに おこる。§秘密は源氏をずっと苦しめる。そして第3幕で、よく似たことが源氏自身に起こる。','「おぼろづき」は、はるの よるに ぼんやり かすんで みえる つき。§「おぼろ月」は、春の夜にぼんやりかすんで見える月。','おぼろづきよは、げんじと なかの わるい うだいじんの むすめ。この であいが、のちの だいじけんに つながる。§朧月夜は、源氏と仲の悪い右大臣の娘。この出会いが、のちの大事件につながる。']},G:{n:'ひみつの てがみを かくせ！§ひみつの手紙をかくせ！'},P:[
{n:'ひかる あかちゃん、もういちど§光る赤ちゃん、もういちど',async f(){
await enter('shin8',[['kuro',-1.4,3.0,.4,0,.84],['lilac',1.4,3.0,-.4,0,.84]]);
const a9=B.akago(1.05,'#3a3038','#fff','#d8c8f0');await mado(a9,0,.05,3.8,1.05);
await read('はる。ふじつぼに、おとこのこが\nうまれました。§春。藤壺に、男の子が\n生まれました。');
await say('kuro','おお、なんと かわいい！\nたまの ような こだ！§おお、なんとかわいい！\n玉のような子だ！',{f:'happy',k:'big'});
guide('あかちゃんを ながく おさえて、\nあやして あげよう。§赤ちゃんを長くおさえて、\nあやしてあげよう。');await osu(()=>V(0,.6,3.9),1.8,v=>{a9.position.y=.05+.10*S(v*PI*3);if(!B.ref.g9){B.ref.g9=NK.glow('#ffe89a',2.2,.1);add(B.ref.g9,0,.8,3.5)}B.ref.g9.material.opacity=.1+.7*v},0);
a9.position.y=.05;sfx('chime');burst(0,1,3.9,36,HC);
await say('kuro','ちいさい ころの げんじに、\nそっくりだなあ！§小さいころの源氏に、\nそっくりだなあ！',{f:'happy'});
await say('lilac','…………っ。',{f:'sad',k:'big'});
await read('ふじつぼの かおが、さっと\nあおざめました。§藤壺の顔が、さっと\n青ざめました。');
}},
{n:'ひみつ§秘密',async f(){
await enter('shinyo8',[['lilac',-1.3,3.0,.4,0,.84],['hachi',1.3,3.0,-.4,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.1);
await read('だれにも いえない ひみつが\nありました。§だれにも言えない秘密が\nありました。');
await read('あかちゃんの ほんとうの ちちは、\nみかどでは なく、げんじ\nだったのです。§赤ちゃんの本当の父は、\n帝ではなく、源氏\nだったのです。');
await tap8(V(0,.8,3.9),2,'あかりを さわって、そっと\nけそう。\n（あと {n}かい）§灯りをさわって、そっと\n消そう。\n（あと{n}回）',[],async i=>{sfx('blow');B.light({...B.LT.heyayoru,bg:i?'#0c0e1a':'#161a2a'},.6);burst(0,.9,3.9,10,['#8890a8','#fff'])});
await say('lilac','このことは、だれにも\nしられては なりません。\nこのこの ために。§このことは、だれにも\n知られてはなりません。\nこの子のために。',{f:'sad',q:1});
await say('hachi','……はい。いっしょう、\nだれにも いいません。§……はい。一生、\nだれにも言いません。',{f:'sad',q:1});
await read('ふたりは、この おもい ひみつを\nかかえて いきて\nいく ことに なります。§二人は、この重い秘密を\nかかえて生きて\nいくことになります。');
}},
{n:'みかどの えがお§帝のえがお',async f(){
await enter('niwa8',[['kuro',0.1,3.05,0,0,.84],['hachi',-1.6,3.0,.4,0,.84],['lilac',1.65,3.0,-.4,0,.84]]);
const a9=B.akago(.95,'#3a3038','#fff','#d8c8f0');add(a9,.1,.02,4.1);
await say('kuro','げんじよ、みなさい。\nそなたの おとうとだ。\nほんとうに よく にて いる。§源氏よ、見なさい。\nそなたの弟だ。\n本当によく似ている。',{f:'happy'});
await say('hachi','は、はい……。\nかわいい、おとうとです。§は、はい……。\nかわいい、弟です。',{f:'sad'});
await fuda8(['うれしい','こわい','くるしい'],'ふだを さわって、げんじの\nこころを のぞこう。\n（あと {n}まい）§札をさわって、源氏の\n心をのぞこう。\n（あと{n}枚）',[async()=>{await say('hachi','（このこに あえた。\nとても うれしい……）§（この子に会えた。\nとてもうれしい……）',{f:'sad',q:1});},async()=>{await say('hachi','（もし ちちうえに\nしられたら……！）§（もし父上に\n知られたら……！）',{f:'shock',q:1});},async()=>{await say('hachi','（やさしい ちちうえを、\nうらぎって しまった）§（やさしい父上を、\nうらぎってしまった）',{f:'sad',q:1});}]);
await read('みかどは、なにも しらずに\nわらって います。げんじには、\nそれが つらいのでした。§帝は、なにも知らずに\nわらっています。源氏には、\nそれがつらいのでした。');
}},
{n:'おぼろづきの よる§おぼろ月の夜',async f(){
await enter('haruyo8',[['hachi',-1.4,3.0,.4,0,.84],['abi',1.35,3.0,-.4,0,.84]]);
fl8(22);
await read('ある はるの よる。おはなみの\nあと、げんじは ふしぎな\nうたごえを ききました。§ある春の夜。お花見の\nあと、源氏はふしぎな\n歌声を聞きました。');
const m9=await tsuki(0,1.9,3.0,.36);
await say('abi','おぼろづきよに、\nにる ものは ないわ……♪§おぼろ月夜に、\n似るものはないわ……♪',{f:'happy'});
await say('hachi','きれいな こえですね。\nあなたは どなた？§きれいな声ですね。\nあなたはどなた？',{f:'happy'});
await say('abi','きゃっ！\n……だれ？',{f:'wide',k:'big'});
await mono8([B.ogi(.9,'#f8d0dc','#fff'),B.ogi(.9,'#3a4a8a','#ffe8a0')],'おうぎを さわって、しるしに\nとりかえよう。\n（あと {n}つ）§扇をさわって、しるしに\nとりかえよう。\n（あと{n}つ）',[async()=>{await say('abi','これが わたしの おうぎ。\nなまえは……ひみつよ。§これがわたしの扇。\n名前は……ひみつよ。',{f:'happy'});},async()=>{await say('hachi','では、わたしの おうぎを。\nまた あえますね。§では、わたしの扇を。\nまた会えますね。',{f:'happy'});}]);
await read('ふたりは おうぎを とりかえて、\nわかれました。§二人は扇をとりかえて、\n別れました。');
}},
{n:'あのひとの むすめ§あの人の娘',async f(){
await enter('kyo8',[['hachi',-1.35,3.0,.4,0,.84],['chatora',0,3.1,0,0,.72],['kinme',1.5,2.9,-.4,0,.84]]);
await say('chatora','げんじさま！ たいへんです！\nあの おうぎの ひめは、\nうだいじんの むすめさんです！§源氏さま！大変です！\nあの扇の姫は、\n右大臣の娘さんです！',{f:'wide',k:'big'});
await say('hachi','うだいじんの！？§右大臣の！？',{f:'shock',k:'big'});
await read('うだいじんは、げんじを きらう\nこきでんの にょうごの\nおとうさんです。§右大臣は、源氏をきらう\n弘徽殿の女御の\nお父さんです。');
await say('kinme','わしの むすめは、つぎの みかどの\nきさきに するのじゃ。\nだれにも わたさん！§わしの娘は、次の帝の\nきさきにするのじゃ。\nだれにもわたさん！',{f:'angry'});
await tap8(V(-1.35,1.1,3.4),2,'げんじの せなかを おして、\nそっと かくれよう。\n（あと {n}かい）§源氏の背中をおして、\nそっとかくれよう。\n（あと{n}回）',[],async i=>{sfx('whoosh');c.hachi.hopUp(.12);burst(-1.35,.3,3.4,10,['#f4e8d0','#fff'])});
await say('hachi','（こまった。これは、\nあぶない こいかも\nしれない）§（こまった。これは、\nあぶない恋かも\nしれない）',{f:'sad'});
await read('この であいが、やがて\nげんじを みやこから おいだす\nことに なるのです。§この出会いが、やがて\n源氏を都から追いだす\nことになるのです。');
}}]});
}
