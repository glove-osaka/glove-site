/* 第6章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"shimayu": "yoru7", "yomichi": "yoru7", "yomiden": "yoru7", "yomioku": "yoru7", "yomino": "umi7", "hirasaka": "umi7", "momo": "asuka7", "sakaiwa": "yoru7", "sakaiasa": "miya7", "inochi": "orgel", "soto": "asuka7", "hajime": "orgel", "takama": "miya7", "ukihashi": "umi7", "onogoro": "asuka7", "shimano": "asuka7", "umi9": "umi7", "umi9b": "umi7", "midori": "asuka7", "hinoyama": "yoru7", "yomi": "yoru7", "oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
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
NK.SHO({no:6,t:'おおきな いわ§大きな岩',nm:{},kigae:k=>{},music:MU8,Q:[['だい1もん。\nさかを ふさいだ\nものは？§第1問。\n坂をふさいだ\nものは？',['おおきな き§大きな木','おおきな いわ§大きな岩','かわ§川'],1,'せいかい！ せんにんで やっと うごかせる\nほどの いわだったんだ。§正解！千人でやっと動かせる\nほどの岩だったんだ。'],['だい2もん。\nよもつひらさかは、\nどこに ある さか？§第2問。\n黄泉比良坂は、\nどこにある坂？',['うみの そこ§海の底','くもの うえ§雲の上','よみのくにと ちじょうの あいだ§黄泉の国と地上の間'],2,'せいかい！ ふたつの くにの\nさかいめに ある さかだよ。§正解！二つの国の\nさかい目にある坂だよ。'],['だい3もん。\nさいごに おいかけて\nきたのは？§第3問。\nさいごに追いかけて\nきたのは？',['イザナミ','かみなり','ももの かみ§桃の神'],0,'せいかい！ イザナミが、じぶんで\nおいかけて きたんだ。§正解！イザナミが、自分で\n追いかけてきたんだ。']],R:{d:['千引の岩（ちびきのいわ）'],w:'『古事記（こじき）』かみつまき§『古事記』上つ巻',i:'さいごに イザナミ じしんが おいかけて くる。イザナギは おおいわで さかを ふさぎ、いわを はさんで ふたりは むかいあう。§さいごにイザナミ自身が追いかけてくる。イザナギは大岩で坂をふさぎ、岩をはさんで二人は向かいあう。',s:'ふたりが きもちを はなす ばめんと、ちずの えは、この げきで たした ものです。§二人が気もちを話す場面と、地図の絵は、この劇で足したものです。',L:['「ちびき」は、せんにんで ひいて やっと うごくほど おもいと いう いみ。§「千引」は、千人で引いてやっと動くほど重いという意味。','いわにも「ちがえしのおおかみ」と いう なまえが ついて いる。みちを ひきかえさせた かみさま、と いう いみだと いわれる。§岩にも「道反の大神」という名前がついている。道を引き返させた神さま、という意味だといわれる。','よもつひらさかは、いずものくにの「いふやざか」だと かかれて いる。いまの しまねけん まつえし ひがしいずもちょうに、つたえられる ばしょが ある。§黄泉比良坂は、出雲の国の「伊賦夜坂」だと書かれている。今の島根県松江市東出雲町に、つたえられる場所がある。']},G:{n:'いわを ぴたり§岩をぴたり'},P:[
{n:'さかを のぼる§坂をのぼる',async f(){
await enter('hirasaka',[['kuro',-1.6,3.1,.4,0,.84]]);
await read('ももに たすけられた\nイザナギは、さかを\nのぼって いきます。§桃に助けられた\nイザナギは、坂を\nのぼっていきます。');
guide('ゆびを みぎへ うごかして、\nさかを のぼろう。§指を右へ動かして、\n坂をのぼろう。');await hiku(()=>V(0,.7,3.9),'right',v=>{aruku('kuro',-1.6,1.3,3.1,v)},{len:.52,sp:.26,sfx:"step",n:8});
await say('kuro','もう すぐ、ちじょうだ！\nみんなが まって いる。§もうすぐ、地上だ！\nみんなが待っている。',{f:'happy'});
koe8('mike',-1.7,2.7);
await say('mike','……あなた。',{f:'sad',q:1});
await say('kuro','この こえは……！§この声は……！',{f:'wide',k:'big'});
}},
{n:'さいごの おって§さいごの追手',async f(){
await enter('hirasaka',[['kuro',1.5,3.0,-.4,0,.84]]);
await read('さいごに きたのは、\nイザナミ そのひとでした。§さいごに来たのは、\nイザナミその人でした。');
koe8('mike',-1.5,2.8);const w9=NK.glow('#b08af0',2.4,.0);add(w9,-1.6,.9,2.6);tween(.8,v=>w9.material.opacity=.75*v);
await say('mike','まって……。\nあなた、まって……！§待って……。\nあなた、待って……！',{f:'sad',q:1});
await ten8([V(-1.5,.9,3.0),V(-.7,.7,3.4),V(.1,.9,3.1)],'むらさきの ひかりを さわって、\nこえを きこう。\n（あと {n}つ）§むらさきの光をさわって、\n声を聞こう。\n（あと{n}つ）',async(p,i)=>{sfx('soft');burst(p.p.x,p.p.y,p.p.z,14,['#c8a8f8','#fff']);await say('mike',[q('どうして、やくそくを\nやぶったの？§どうして、約束を\n破ったの？'),q('どうして、\nにげて いくの？§どうして、\n逃げていくの？'),q('さみしかったのに……。§さみしかったのに……。')][p.i],{f:'sad'})});
await say('kuro','ごめん、イザナミ……。\nでも、もう もどれない。§ごめん、イザナミ……。\nでも、もうもどれない。',{f:'sad'});
}},
{n:'ちびきの いわ§千引の岩',async f(){
await enter('hirasaka',[['kuro',1.5,3.0,-.4,0,.84]]);
await read('おいつかれたら、もう\nちじょうへは かえれません。§追いつかれたら、もう\n地上へは帰れません。');
await say('kuro','そうだ、この おおいわで\nみちを ふさごう！§そうだ、この大岩で\n道をふさごう！',{f:'angry'});
const s9=B.senbiki(.78);await mado(s9,.55,.02,3.3,.78);
await read('せんにんで やっと うごくほどの、\nとても おもい いわです。§千人でやっと動くほどの、\nとても重い岩です。');
guide('ゆびを ひだりへ うごかして、\nおおきな いわを おそう！§指を左へ動かして、\n大きな岩をおそう！');await hiku(()=>V(.2,.8,4.0),'left',v=>{s9.position.x=mix(.55,-.45,v);s9.b.rotation.z=.05*S(v*20);c.kuro.root.position.x=mix(1.5,.72,v)},{len:.52,sp:.20,sfx:"gon",n:5});
sfx('boom');burst(-.45,.4,3.9,34,['#c8b8a0','#fff']);
await read('ゴゴゴゴ……、ドーン！\nさかの みちは、おおきな いわで\nふさがれました。§ゴゴゴゴ……、ドーン！\n坂の道は、大きな岩で\nふさがれました。');
}},
{n:'おはなしの ちず§お話の地図',async f(){
await enter('emaki8',[['lilac',-1.72,2.9,.4,0,.72],['saba',1.72,2.9,-.4,0,.72]]);
await say('lilac','ここで、ちずを みて\nみましょう。§ここで、地図を見て\nみましょう。',{f:'normal'});
const m9=B.chizu9();await mado(m9,0,.02,2.5);const t8=['よみのくに。\nなくなった ひとが\nいる ところです。§黄泉の国。\n亡くなった人が\nいる所です。','ちじょう。\nいきて いる ひとが\nくらす ところです。§地上。\n生きている人が\nくらす所です。','ふたつの さかいめが、\nよもつひらさか。ここを\nいわで ふさいだのです。§二つのさかい目が、\n黄泉比良坂。ここを\n岩でふさいだのです。'];
await ten8([V(-.72,.85,2.7),V(.72,1.15,2.7),V(0,1.0,2.7)],'ちずの みっつの ばしょを\nさわって みよう。\n（あと {n}つ）§地図の三つの場所を\nさわってみよう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*4);m9.hikaru(p.i);burst(p.p.x,p.p.y,2.8,16,HC);await read(t8[p.i])});
await say('saba','では、もう だれも\nいきき できないのですね。§では、もうだれも\n行き来できないのですね。',{f:'wide'});
await say('lilac','はい。だから ふたりは、\nいわを はさんで はなすしか\nなかったのです。§はい。だから二人は、\n岩をはさんで話すしか\nなかったのです。',{f:'sad'});
}},
{n:'いわの あちらと こちら§岩のあちらとこちら',async f(){
await enter('sakaiwa',[['mike',-1.5,3.0,.4,0,.84],['kuro',1.5,3.0,-.4,0,.84]]);
await read('いわの あちらと こちらに、\nふたりは たちました。\nもう、かおは みえません。§岩のあちらとこちらに、\n二人は立ちました。\nもう、顔は見えません。');
await say('mike','どうして、のぞいたの。\nまって いて ほしかった。§どうして、のぞいたの。\n待っていてほしかった。',{f:'sad'});
await say('kuro','ごめん。はやく あいたくて、\nやくそくを まもれなかった。§ごめん。早く会いたくて、\n約束を守れなかった。',{f:'sad'});
guide('いわを ながく おさえて、\nきもちを つたえよう。§岩を長くおさえて、\n気もちをつたえよう。');await osu(()=>V(0,.9,3.1),1.8,v=>{B.ref.atatame(v)},0);
sfx('soft');burst(0,1.0,3.1,20,['#ffe0a0','#fff']);
await say('mike','……わたしも、いっしょに\nかえりたかった。§……わたしも、いっしょに\n帰りたかった。',{f:'sad'});
await read('けれど、いわは もう\nうごきません。§けれど、岩はもう\n動きません。');
}}]});
}
