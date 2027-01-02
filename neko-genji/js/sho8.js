/* 第8章 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU8={"oshie": "orgel", "shin8": "miya7", "shinyo8": "yoru7", "niwa8": "asuka7", "aki8": "asuka7", "niwayo8": "yoru7", "kyo8": "asuka7", "yuki8": "yoru7", "emaki8": "miya7", "suma8": "yoru7", "mizuumi": "umi7", "sumah8": "umi7", "naniwa": "umi7", "otsu": "umi7", "yugao8": "yoru7", "yama8": "asuka7", "areya8": "yoru7", "natsu8": "asuka7", "fuyu8": "yoru7", "uji8": "umi7", "ujiyo8": "yoru7", "yume8": "orgel", "tera8": "yoru7", "genba": "asuka7", "miya": "miya7", "matsuri8": "asuka7"};let c;HM.onset(()=>{c=H.c});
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
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;if(NK.lang!=='ja'){const fz=fs*.62,g2=Math.min(gp*.62,W*.40/n);p2.font=`500 ${Math.min(fz,g2*.95)}px "NK Kiwi"`;const f3=Math.min(fz,g2*.95);L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-34-g2*(i+.5),40+f3*.55+j*f3*1.06)));const tt=NK.FUDE9[L9[0]][['en','zh','ko','es','fr','pt'].indexOf(NK.lang)],xw=W-34-g2*n-60;p2.textAlign='center';const r=NK.gyo(p2,tt,xw,H9*.84,58,600);r.L.forEach((l,i)=>p2.fillText(l,36+xw/2,H9/2+(i-(r.L.length-1)/2)*r.f*1.25,xw+20))}else L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n));if(NK.lang!=='ja'){p.textAlign='center';p.textBaseline='middle';const r=NK.gyo(p,s,214,80,36,600),bw=Math.max(...r.L.map(x=>p.measureText(x).width))+24,bh=r.L.length*r.f*1.2+12;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-bw/2,54,bw,bh,14);p.fill();p.stroke();p.fillStyle='#3a1a34';r.L.forEach((l,i)=>p.fillText(l,0,54+bh/2+(i-(r.L.length-1)/2)*r.f*1.2,bw));p.restore();return}const fs=Math.min(40,230/s.length*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
NK.SHO({no:8,t:'あおいのうえとの わかれ§葵の上との別れ',nm:{kinme:'左大臣（さだいじん）§左大臣',sabi:'お坊さん（おぼうさん）§お坊さん',siam:'もののけ',cream:'若紫（わかむらさき）§若紫'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nあおいのうえが うんだ おとこのこの\nなまえは？§第1問。\n葵の上が産んだ男の子の\n名前は？',['ゆうぎり§夕霧','かおる§薫','これみつ§惟光'],0,'せいかい！\nゆうぎりは、だい2まくで\nだいかつやくするよ。§正解！夕霧は、第2幕で\n大活躍するよ。'],['だい2もん。\nあおいのうえを くるしめて いた\nものは？§第2問。\n葵の上を苦しめていた\nものは？',['かぜぐすり§かぜ薬','もののけ','むしば§虫歯'],1,'せいかい！\nみやすどころの うらみの こころが、\nもののけに なったと\nかかれて いるよ。§正解！御息所のうらみの心が、\nもののけになったと\n書かれているよ。'],['だい3もん。\nふうふの こころが とおったのは\nいつ？§第3問。\n夫婦の心が通ったのは\nいつ？',['けっこんした ひ§結婚した日','まつりの ひ§祭の日','あかちゃんが うまれる ころ§赤ちゃんが生まれるころ'],2,'せいかい！\nやっと やさしく はなせたのに、\nすぐ わかれが きたんだ。§正解！やっとやさしく話せたのに、\nすぐ別れが来たんだ。']],R:{d:['葵（あおい）'],w:'だい9じょう§第9帖',i:'あおいのうえは おとこのこを みごもるが、もののけに くるしめられる。それは ろくじょうのみやすどころの うらみの こころだった。ゆうぎりを うんだ あと、あおいのうえは なくなって しまう。§葵の上は男の子を身ごもるが、もののけに苦しめられる。それは六条御息所のうらみの心だった。夕霧を産んだあと、葵の上は亡くなってしまう。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['むかしの ひとは、びょうきは「もののけ」の せいだと かんがえ、おぼうさんに おいのりを たのんだ。§むかしの人は、病気は「もののけ」のせいだと考え、お坊さんにおいのりをたのんだ。','みやすどころは、わざと した わけでは ない。じぶんの きものに おいのりの かおりが ついて いて、はじめて きづいた。§御息所は、わざとしたわけではない。自分の着物においのりの香りがついていて、はじめて気づいた。','この ばめんは、のうの『あおいのうえ』と いう ゆうめいな げきに なって いる。§この場面は、能の『葵上』という有名な劇になっている。','この あと、おとなに なった わかむらさきは げんじの つまと なり、「むらさきのうえ」と よばれる。§このあと、大人になった若紫は源氏の妻となり、「紫の上」と呼ばれる。']},G:{n:'おいのりの かねを ならそう§おいのりの鐘をならそう'},P:[
{n:'すれちがう ふうふ§すれちがう夫婦',async f(){
await enter('shin8',[['hachi',-1.4,3.0,.4,0,.84],['usumike',1.4,3.0,-.4,0,.84]]);
await read('げんじの おくさま、あおいのうえ。\nふたりは けっこんして 10ねん。\nでも……。§源氏の奥さま、葵の上。\n二人は結婚して10年。\nでも……。');
await say('hachi','きょうは さむいですね。§今日は寒いですね。',{f:'happy'});
await say('usumike','……そうですね。',{f:'flat'});
await say('hachi','まつりは、にぎやかでしたね。§祭は、にぎやかでしたね。',{f:'normal'});
await say('usumike','……ええ。',{f:'flat'});
await fuda8(['きどって いる？§気どっている？','はずかしい？','さみしい？'],'あおいのうえの ほんとうの きもちは\nどれだろう？\n（あと {n}まい）§葵の上の本当の気もちは\nどれだろう？\n（あと{n}枚）',[async()=>{await say('hachi','（いつも つんと して……。\nわたしが きらいなのかな）§（いつもつんとして……。\nわたしがきらいなのかな）',{f:'sad'});},async()=>{await say('usumike','（なにを はなせば いいか、\nわからないの）§（なにを話せばいいか、\nわからないの）',{f:'sad',q:1});},async()=>{await say('usumike','（かえって こないのは、\nあなたの ほうなのに）§（帰ってこないのは、\nあなたのほうなのに）',{f:'sad',q:1});}]);
await read('ふたりは どちらも、ほんとうの\nきもちを いえずに\nいたのです。§二人はどちらも、本当の\n気もちを言えずに\nいたのです。');
}},
{n:'もののけ',async f(){
await enter('shinyo8',[['usumike',-1.3,3.0,.4,0,.84],['sabi',1.5,3.0,-.4,0,.84],['hachi',0.05,2.9,0,0,.82]]);
await read('あおいのうえの おなかに、\nあかちゃんが できました。\nでも、くるしそうです。§葵の上のおなかに、\n赤ちゃんができました。\nでも、苦しそうです。');
await say('sabi','もののけじゃ！\nなにかが とりついて\nおる！§もののけじゃ！\nなにかがとりついて\nおる！',{f:'wide',k:'big'});
const y9=NK.glow('#8a6aff',1.6,.0);add(y9,-1.3,1.9,2.6);await tween(.6,v=>y9.material.opacity=.7*v);
await say('usumike','……おいのりを、\nゆるめて ください……。§……おいのりを、\nゆるめてください……。',{f:'sad'});
await say('hachi','この こえは……あおいのうえ\nじゃない。まさか、\nみやすどころ！？§この声は……葵の上\nじゃない。まさか、\n御息所！？',{f:'shock',k:'big'});
await tap8(V(-1.3,1.9,2.8),3,'もののけを さわって、\nはらおう！\n（あと {n}かい）§もののけをさわって、\nはらおう！\n（あと{n}回）',[],async i=>{sfx('gon');burst(-1.3,1.9,2.9,20,['#b0a0ff','#fff']);y9.material.opacity=.7*(1-(i+1)/3);y9.position.y=1.9+.3*(i+1)});
y9.visible=false;
await say('sabi','……しずまりましたぞ。',{f:'normal'});
}},
{n:'きものの かおり§着物の香り',async f(){
await enter('shinyo8',[['siam',0,3.05,0,0,.84]]);
shot({x:0,y:1.05,z:2.6,w:4.2,h:3.4,pitch:.16,yaw:0},.1);
await read('そのころ。\nろくじょうのみやすどころは、\nめを さましました。§そのころ。\n六条御息所は、\n目をさましました。');
await say('siam','いやな ゆめ……。だれかを\nくるしめる ゆめを みたわ。§いやな夢……。だれかを\n苦しめる夢を見たわ。',{f:'sad'});
guide('きものを ながく おさえて、\nかおりを たしかめよう。§着物を長くおさえて、\n香りをたしかめよう。');await osu(()=>V(0,.7,3.6),1.6,v=>{if(!B.ref.k9){B.ref.k9=[0,1,2].map(i=>{const g=NK.glow('#e8e0d0',.5,0);add(g,(i-1)*.4,.8,3.6);return g})}B.ref.k9.forEach((g,i)=>{g.material.opacity=.45*S(Math.min(1,v)*PI*.9);g.position.y=.8+v*(.6+.2*i)})},0);
await say('siam','この かおりは、おいのりの\nときに たく かおり……！\nなぜ わたしの きものに？§この香りは、おいのりの\n時にたく香り……！\nなぜわたしの着物に？',{f:'shock',k:'big'});
await say('siam','あれは ゆめでは なかった。\nわたしの こころが……\nあのひとの ところへ！§あれは夢ではなかった。\nわたしの心が……\nあの人のところへ！',{f:'sad'});
await read('あらっても あらっても、\nかおりは きえません\nでした。§洗っても洗っても、\n香りは消えません\nでした。');
}},
{n:'ゆうぎりの たんじょう§夕霧の誕生',async f(){
await enter('shin8',[['hachi',-1.35,3.0,.4,0,.84],['usumike',1.35,3.0,-.4,0,.84]]);
const a9=B.akago(1.05,'#a8a4b0','#fff','#c0e0c8');await mado(a9,0,.05,3.8,1.05);
await read('げんきな おとこのこが\nうまれました。のちの\n「ゆうぎり」です。§元気な男の子が\n生まれました。のちの\n「夕霧」です。');
await tap8(V(0,.6,3.9),3,'あかちゃんを さわって、\nおいわいしよう！\n（あと {n}かい）§赤ちゃんをさわって、\nお祝いしよう！\n（あと{n}回）',[],async i=>{sfx('pop',i*3);a9.scale.setScalar(1.05+.06*(i+1));burst(0,1.0,4.0,22,HC)});
await say('hachi','よく がんばりましたね。\nかおを みて、やっと\nきづきました。§よくがんばりましたね。\n顔を見て、やっと\n気づきました。',{f:'happy'});
await say('hachi','あなたは こんなに、\nやさしい めを して\nいたんだ。§あなたはこんなに、\nやさしい目をして\nいたんだ。',{f:'happy'});
await say('usumike','……はやく かえって きて\nくださいね。§……はやく帰ってきて\nくださいね。',{f:'happy'});
await read('10ねんめで はじめて、ふたりの\nこころが かよいました。§10年目ではじめて、二人の\n心が通いました。');
}},
{n:'きえた あかり§消えた灯り',async f(){
await enter('aki8',[['hachi',-1.3,3.0,.4,0,.84],['kinme',1.4,3.0,-.4,0,.84]]);
B.light({...B.LT.yuu,bg:'#3a2028'},0);
fl8(14,['#d8502e','#e88a34','#c8a040'],.4);
await read('けれど あきの よる、あおいのうえは\nとつぜん なくなりました。§けれど秋の夜、葵の上は\nとつぜん亡くなりました。');
await say('kinme','むすめよ……！\nどうして、\nこんなに はやく……。§娘よ……！\nどうして、\nこんなに早く……。',{f:'sad',k:'big'});
await say('hachi','もっと はやく、はなして\nいれば よかった。§もっと早く、話して\nいればよかった。',{f:'sad'});
const L9=[-.9,0,.9].map((x,i)=>{const o=B.hana8(['#fff','#c8d8f0','#fff'][i]);deru(o,x,.02,4.2,1,i*.1);return o});await wait(.5);
await ten8([...L9],'はなを さわって、おわかれを\nしよう。\n（あと {n}つ）§花をさわって、お別れを\nしよう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*3);burst(p.p.position.x,.5,4.3,14,['#fff','#c8d8f0'])});
await say('hachi','ゆうぎりは、たいせつに そだてます。\nやくそくします。§夕霧は、大切に育てます。\n約束します。',{f:'sad'});
}},
{n:'むらさきのうえ§紫の上',async f(){
await enter('haruyo8',[['hachi',-1.3,3.0,.4,0,.84],['shiro',1.3,3.0,-.4,0,.84]]);
fl8(22);
await read('つきひが たち……。\nきたやまで であった わかむらさきは、\nうつくしい おとなに なりました。§月日がたち……。\n北山で出会った若紫は、\n美しい大人になりました。');
await say('shiro','おにいさま。……いえ、\nもう そう よぶのは、\nおかしいでしょうか。§お兄さま。……いえ、\nもうそう呼ぶのは、\nおかしいでしょうか。',{f:'happy'});
await say('hachi','これからは、わたしの\nつまとして、そばに\nいて ください。§これからは、わたしの\n妻として、そばに\nいてください。',{f:'happy'});
await tap8(V(1.3,1.1,3.4),1,'あたらしい なまえを さわって\nおくろう。\n（あと {n}かい）§新しい名前をさわって\nおくろう。\n（あと{n}回）',[],async i=>{sfx('chime');burst(1.3,1.5,3.4,40,['#c8a0f0','#ffd0e0','#fff']);c.shiro.hopUp(.14)});
await read('このひとが「むらさきのうえ」。\nものがたりで いちばん ながく、\nげんじの そばに いた ひとです。§この人が「紫の上」。\n物語でいちばん長く、\n源氏のそばにいた人です。');
}}]});
}
