/* 第19章 */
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
NK.SHO({no:19,t:'いちばん かがやいた ひ§一番かがやいた日',nm:{ushi:'冷泉帝（れいぜいてい）§冷泉帝',cream:'明石の姫君（あかしの ひめぎみ）§明石の姫君',abi:'雲居雁（くもいの かり）§雲居雁'},kigae:k=>{HM.kigae('ushi','mi',HM.N8('#e8c050',{b:'#d8ae40',pat:'nami',eri:'#c8303a',obi:'#8a1f1a',hk:'#c8303a'},'kan8'))},music:MU8,Q:[['だい1もん。\nゆうぎりと くもいのかりは\nどう なった？§第1問。\n夕霧と雲居雁は\nどうなった？',['けっこんした§結婚した','わすれて しまった§わすれてしまった','けんかした'],0,'せいかい！ 6ねん まって、やっと\nむすばれたんだ。§正解！6年待って、やっと\n結ばれたんだ。'],['だい2もん。\nあかしのきみが 8ねんぶりに\nあえた ひとは？§第2問。\n明石の君が8年ぶりに\n会えた人は？',['げんじ§源氏','むすめの ひめぎみ§娘の姫君','にゅうどう§入道'],1,'せいかい！ ゆきの ひに わかれた ひめと、\nやっと あえたね。§正解！雪の日に別れた姫と、\nやっと会えたね。'],['だい3もん。\nげんじが もらった くらいは？§第3問。\n源氏がもらった位は？',['ろくい§六位','みかど§帝','じょうこうに じゅんじる くらい§上皇に準じる位'],2,'せいかい！ 「けらいの みぶん」から、\nみかどなみの くらいに なったんだ。§正解！「家来の身分」から、\n帝なみの位になったんだ。']],R:{d:['梅枝（うめがえ）・藤裏葉（ふじのうらば）'],w:'だい32〜33じょう§第32〜33帖',i:'ゆうぎりと くもいのかりが むすばれ、あかしのひめぎみは きさきに なる。あかしのきみは やっと むすめと くらせるように なり、げんじは じょうこうに じゅんじる くらいを おくられる。39さい、いちばん かがやいた とき。§夕霧と雲居雁が結ばれ、明石の姫君はきさきになる。明石の君はやっと娘とくらせるようになり、源氏は上皇に準じる位をおくられる。39才、いちばんかがやいた時。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['だい1じょうの うらないは「てんのうに なれば くにが みだれ、けらいで おわる ひとでも ない」だった。その こたえが、この くらい。§第1帖の占いは「天皇になれば国が乱れ、家来で終わる人でもない」だった。その答えが、この位。','ふじの はなの うたげで、とうのちゅうじょうは ゆうぎりを ゆるした。§藤の花の宴で、頭中将は夕霧をゆるした。','むらさきのうえと あかしのきみは、はじめて あって、おたがいの すばらしさを みとめあった。§紫の上と明石の君は、はじめて会って、おたがいのすばらしさをみとめあった。','ここまでが だいいちぶと よばれる。つぎから ものがたりは、すこしずつ かげって いく。§ここまでが第一部と呼ばれる。つぎから物語は、少しずつかげっていく。']},G:{n:'ふじの はなを さかせよう§藤の花をさかせよう'},P:[
{n:'ふじの はなの うたげ§藤の花の宴',async f(){
await enter('haruyo8',[['boss',1.5,3.0,-.4,0,.84],['gin',-1.4,3.0,.4,0,.84]]);
await read('りっぱな わかものに なった\nゆうぎり。もう みどりの きものでは\nありません。§りっぱな若者になった\n夕霧。もう緑の着物では\nありません。');
await say('boss','……ゆうぎり。うちの ふじが、\nきれいに さいとる。\nみに こえへんか。§……夕霧。うちの藤が、\nきれいにさいとる。\n見に来えへんか。',{f:'normal'});
await say('gin','（これは……！\nゆるして くださる\nと いう こと！？）§（これは……！\nゆるしてくださる\nということ！？）',{f:'wide'});
guide('ゆびを したへ うごかして、ふじの\nはなを さかせよう。§指を下へ動かして、藤の\n花をさかせよう。');await hiku(()=>V(0,1.9,3.0),'down',v=>{if(!B.ref.f9){B.ref.f9=[...Array(9)].map((_,i)=>{const g=new T.Group();for(let k=0;k<7;k++)for(const e of[-1,0,1])me(new T.SphereGeometry(.075-.006*k,10,8),['#b890e0','#c8a8ec','#a078d0'][(k+e+1)%3],g,e*(.07-.008*k),-.13*k,0);add(HM.keep(g),(i-4)*.48,3.15+.12*(i%2),2.5);return g})}B.ref.f9.forEach((g,i)=>g.scale.set(1,Math.max(.02,clamp(v*1.6-.06*i)),1))},{len:.42,sp:.4,sfx:"ting",n:7});
await say('boss','わしの まけや。6ねんも、\nよう まっとったなあ。\nむすめを、たのんだで！§わしの負けや。6年も、\nよう待っとったなあ。\n娘を、たのんだで！',{f:'happy'});
await say('gin','……はい！！',{f:'happy',k:'big'});
}},
{n:'6ねんめの やくそく§6年目の約束',async f(){
await enter('haruyo8',[['gin',-1.2,3.0,.4,0,.84],['abi',1.2,3.0,-.4,0,.84]]);
await say('abi','ゆうぎりさま……。\nずっと、ずっと、\nまって いました。§夕霧さま……。\nずっと、ずっと、\n待っていました。',{f:'sad'});
await say('gin','またせて ごめん。\nこれからは、ずっと\nいっしょです。§待たせてごめん。\nこれからは、ずっと\nいっしょです。',{f:'happy'});
await tap8(V(0,1.0,3.8),3,'ふたりの あいだを さわって、\nおいわいしよう！\n（あと {n}かい）§二人の間をさわって、\nお祝いしよう！\n（あと{n}回）',[],async i=>{sfx(['pop','sparkle','chime'][i]);c.gin.hopUp(.14);c.abi.hopUp(.14);burst((i-1)*.7,1.7,3.4,30,['#c8a0f0','#ffd0e0','#ffe8a0'])});
await read('まりつきを した ふたりが、\nやっと ふうふに\nなりました。§まりつきをした二人が、\nやっと夫婦に\nなりました。');
}},
{n:'ははと むすめ§母と娘',async f(){
await enter('shin8',[['shiro',-1.5,3.0,.4,0,.84],['koge',1.5,3.0,-.4,0,.84],['cream',0,3.1,0,0,.70]]);
await read('あかしのひめぎみは 11さい。\nきさきに なる ため、\nごしょへ あがります。§明石の姫君は11才。\nきさきになるため、\n御所へ上がります。');
await say('shiro','ひめの おそばには、\nほんとうの おかあさまが\nいるべき です。§姫のおそばには、\n本当のお母さまが\nいるべきです。',{f:'happy'});
guide('ながく おさえて、ははと むすめを\nあわせて あげよう。§長くおさえて、母と娘を\n会わせてあげよう。');await osu(()=>V(.75,.9,3.7),2,v=>{c.cream.root.position.x=.42*v;c.koge.face(v>.4?'happy':'wide')},0);
await say('koge','ひめ……！ こんなに、\nこんなに おおきく……！§姫……！こんなに、\nこんなに大きく……！',{f:'sad',k:'big'});
await say('cream','おかあさま。\nゆきの ひの こと、\nおぼえて います。§お母さま。\n雪の日のこと、\nおぼえています。',{f:'happy'});
sfx('chime');burst(.9,1.5,3.6,44,HC);
await say('koge','むらさきのうえさま。たいせつに\nそだてて くださって……\nありがとう ございます。§紫の上さま。大切に\n育ててくださって……\nありがとうございます。',{f:'sad'});
await say('shiro','いいえ。わたしこそ、\nしあわせな 8ねんでした。§いいえ。わたしこそ、\nしあわせな8年でした。',{f:'happy'});
}},
{n:'みかどなみの くらい§帝なみの位',async f(){
await enter('shin8',[['ushi',1.35,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await say('ushi','げんじの だいじんに、じょうこうに\nじゅんじる くらいを おくります。§源氏の大臣に、上皇に\n準じる位をおくります。',{f:'happy'});
await say('hachi','そのような……！',{f:'wide',k:'big'});
await say('ushi','（ちちうえ。せめて、これだけは\nさせて ください）§（父上。せめて、これだけは\nさせてください）',{f:'sad',q:1});
const k9=ji([t(q('ろくじょういん§六条院'))],1.9,.8,{f:44,col:'#8a5a10'});await mado(k9,0,.05,4.1);
await tap8(V(0,.5,4.2),1,'ふだを さわって、あたらしい\nくらいを かがやかせよう。\n（あと {n}かい）§札をさわって、新しい\n位をかがやかせよう。\n（あと{n}回）',[],async i=>{sfx('sparkle');const g=NK.glow('#ffe080',3.4,0);add(g,0,.7,3.8);tween(.8,v=>g.material.opacity=.7*v);burst(0,1.1,4.2,60,['#ffe080','#fff','#ffc040'])});
await say('hachi','（「てんのうに なれば くにが\nみだれる。しかし けらいで\nおわる ひとでも ない」……）§（「天皇になれば国が\n乱れる。しかし家来で\n終わる人でもない」……）',{f:'sad'});
await say('hachi','あの うらないは、これの\nことだったのか。§あの占いは、これの\nことだったのか。',{f:'happy'});
}},
{n:'いちばん かがやいた ひ§いちばんかがやいた日',async f(){
await enter('aki8',[['ushi',0,2.75,0,0,.80],['hachi',-1.65,3.0,.4,0,.84],['boss',1.65,3.0,-.4,0,.84]]);
fl8(22,['#d8502e','#e88a34','#ffd060'],.45);
await read('あき。ろくじょういんに、みかどと\nすざくいんが おきゃくさまに\nきました。§秋。六条院に、帝と\n朱雀院がお客さまに\n来ました。');
await say('boss','おもいだすなあ。むかし、\nもみじの したで いっしょに\nまうた ことを。§思い出すなあ。昔、\n紅葉の下でいっしょに\n舞うたことを。',{f:'happy'});
await say('hachi','せいがいはでしたね。……もう\nいちど、まいますか？§青海波でしたね。……もう\nいちど、舞いますか？',{f:'happy'});
guide('ゆびを みぎへ うごかして、もう\nいちど まいおう！§指を右へ動かして、もう\nいちど舞おう！');await hiku(()=>V(0,1.0,4.0),'right',v=>{for(const n of['hachi','boss'])c[n].tiltG.rotation.z=-.22*S(v*PI*2)},{len:.5,sp:.38,sfx:"koto",n:7});
['hachi','boss'].forEach(n=>c[n].tiltG.rotation.z=0);mina(['hachi','boss','ushi']);sfx('chime');for(const x of[-1.4,0,1.4])burst(x,2.0,3.2,40,HC);
await read('げんじ 39さい。いえも、ともも、\nくらいも、ぜんぶ そろった\nいちばん かがやいた ひ。§源氏39才。家も、友も、\n位も、ぜんぶそろった\nいちばんかがやいた日。');
B.light({...B.LT.yuu,bg:'#3a2028'},1.2);
await read('けれど、みちた つきは、\nかならず かけはじめます。\n——だいにまく おわり。§けれど、満ちた月は、\nかならず欠けはじめます。\n——第二幕おわり。');
}}]});
}
