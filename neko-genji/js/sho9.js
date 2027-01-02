/* 第9章 */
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
NK.SHO({no:9,t:'みやこを さる ひ§都を去る日',nm:{usumike:'弘徽殿の 大后（こきでんの おおきさき）§弘徽殿の大后',kinme:'右大臣（うだいじん）§右大臣'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nげんじを かわいがって いた\nだれが なくなった？§第1問。\n源氏をかわいがっていた\nだれが亡くなった？',['これみつ§惟光','きりつぼてい§桐壺帝','むらさきのうえ§紫の上'],1,'せいかい！\nまもって くれる おとうさんが\nいなく なったんだ。§正解！守ってくれるお父さんが\nいなくなったんだ。'],['だい2もん。\nげんじと おぼろづきよの ことを\nみつけたのは？§第2問。\n源氏と朧月夜のことを\n見つけたのは？',['うだいじん§右大臣','とうのちゅうじょう§頭中将','すえつむはな§末摘花'],0,'せいかい！\nかみなりの あさ、とつぜん\nへやに はいって きたんだ。§正解！かみなりの朝、とつぜん\n部屋に入ってきたんだ。'],['だい3もん。\nげんじが いくと きめた\nばしょは？§第3問。\n源氏が行くと決めた\n場所は？',['なら§奈良','いせ§伊勢','すま§須磨'],2,'せいかい！\nいまの ひょうごけん こうべしの\nうみべだよ。§正解！今の兵庫県神戸市の\n海べだよ。']],R:{d:['賢木（さかき）・花散里（はなちるさと）・須磨（すま）'],w:'だい10〜12じょう§第10〜12帖',i:'きりつぼていが なくなり、うだいじんの いちぞくが ちからを もつ。げんじは おぼろづきよとの ことが しられ、おいつめられて、じぶんから みやこを はなれる ことを きめる。§桐壺帝が亡くなり、右大臣の一族が力をもつ。源氏は朧月夜とのことが知られ、追いつめられて、自分から都をはなれることを決める。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['ふじつぼは、むすこと ひみつを まもるため、かみを きって あまに なった。§藤壺は、息子と秘密を守るため、髪を切って尼になった。','ろくじょうのみやすどころは、むすめと いっしょに いせへ さった。「ののみやの わかれ」と よばれる ゆうめいな ばめん。§六条御息所は、娘といっしょに伊勢へ去った。「野宮の別れ」と呼ばれる有名な場面。','はなちるさとは、ひかえめで やさしい ひと。たちばなの はなの かおる いえで、げんじを なぐさめた。§花散里は、ひかえめでやさしい人。たちばなの花の香る家で、源氏をなぐさめた。','「みやこを はなれる」ことは、そのころの きぞくに とって、とても つらい ことだった。§「都をはなれる」ことは、そのころの貴族にとって、とてもつらいことだった。']},G:{n:'にもつを まとめよう§にもつをまとめよう'},P:[
{n:'ちちとの わかれ§父との別れ',async f(){
await enter('shinyo8',[['kuro',1.35,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await say('kuro','げんじよ……。おとうとの ことを、\nまもって やって おくれ。§源氏よ……。弟のことを、\n守ってやっておくれ。',{f:'sad'});
await say('hachi','はい、ちちうえ。\nかならず……。§はい、父上。\nかならず……。',{f:'sad'});
guide('ゆびで ながく おさえて、ちちと\nてを つなごう。§指で長くおさえて、父と\n手をつなごう。');await osu(()=>V(0,.9,3.8),1.6,v=>{if(!B.ref.g9){B.ref.g9=NK.glow('#ffd89a',2.0,.05);add(B.ref.g9,0,.9,3.4)}B.ref.g9.material.opacity=.05+.6*v},0);
sfx('chime');
await read('げんじを まもって いた みかどは、\nしずかに このよを\nさりました。§源氏を守っていた帝は、\nしずかにこの世を\n去りました。');
await kieru('kuro');
await say('hachi','ちちうえ……。あの ひみつを、\nとうとう いえなかった。§父上……。あの秘密を、\nとうとう言えなかった。',{f:'sad'});
}},
{n:'さって いく ひと§去っていく人',async f(){
await enter('aki8',[['siam',1.3,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
B.light({...B.LT.yuu,bg:'#3a2028'},0);
await read('あきの ののみや。みやすどころは、\nむすめと いせへ いく ことに\nしました。§秋の野宮。御息所は、\n娘と伊勢へ行くことに\nしました。');
await say('siam','わたしが いると、だれかを\nきずつけて しまう。\nだから、いきます。§わたしがいると、だれかを\nきずつけてしまう。\nだから、行きます。',{f:'normal'});
await say('hachi','すみません。わたしが、\nあなたの こころを もっと\nたいせつに して いれば……。§すみません。わたしが、\nあなたの心をもっと\n大切にしていれば……。',{f:'sad'});
await mono8([B.ki8(.34),B.hana8('#a878cc'),B.tegami8(1)],'さわって、おわかれの しるしを\nわたそう。\n（あと {n}つ）§さわって、お別れのしるしを\nわたそう。\n（あと{n}つ）',[async()=>{await read('みどりの かわらない、\nさかきの えだ。§緑のかわらない、\nさかきの枝。');},async()=>{await read('のに さく、あきの はな。§野にさく、秋の花。');},async()=>{await say('siam','あなたの じは、\nいつまでも とって\nおきます。§あなたの字は、\nいつまでも取って\nおきます。',{f:'happy'});}]);
await say('siam','さようなら、ひかるきみ。§さようなら、光る君。',{f:'happy'});
}},
{n:'ふじつぼの けっしん§藤壺の決心',async f(){
await enter('tera8',[['lilac',1.3,3.0,-.4,0,.84],['hachi',-1.35,3.0,.4,0,.84]]);
await say('lilac','わたしは あまに なります。§わたしは尼になります。',{f:'normal'});
await say('hachi','えっ……！ なぜ！§えっ……！なぜ！',{f:'shock',k:'big'});
await say('lilac','こうすれば、あなたも わたしも\nまちがえない。あのこと、\nひみつを まもれます。§こうすれば、あなたもわたしも\nまちがえない。あの子と、\n秘密を守れます。',{f:'sad'});
await tap8(V(0,1.0,3.8),3,'かねを ならして、\nみおくろう。\n（あと {n}かい）§鐘をならして、\n見おくろう。\n（あと{n}回）',[],async i=>{sfx('gon');burst(0,1.4,3.4,12,['#ffe8b0','#fff'])});
await say('lilac','あなたは、あのこの\nうしろだてに なって\nくださいね。§あなたは、あの子の\n後ろだてになって\nくださいね。',{f:'happy'});
await say('hachi','（あえなくても、とおくから\nまもろう。それが、わたしに\nできる ことだ）§（会えなくても、遠くから\n守ろう。それが、わたしに\nできることだ）',{f:'sad'});
}},
{n:'かみなりの あさ§かみなりの朝',async f(){
await enter('shinyo8',[['abi',-1.55,3.0,.4,0,.84],['hachi',-0.25,2.85,.2,0,.82],['kinme',1.65,3.0,-.4,0,.84]]);
ame8(40);sfx('thud');
await read('げんじは、うだいじんの むすめ、\nおぼろづきよと こっそり\nあって いました。§源氏は、右大臣の娘、\n朧月夜とこっそり\n会っていました。');
await tap8(V(.6,2.6,2.0),3,'そらを さわって みよう。\nゴロゴロ……。\n（あと {n}かい）§空をさわってみよう。\nゴロゴロ……。\n（あと{n}回）',[],async i=>{sfx('thud');B.light({...B.LT.to,bg:'#f0f4ff'},.06);await wait(.14);B.light({...B.LT.heyayoru,bg:'#141828'},.2);burst(.6,2.6,2.2,16,['#fff','#ffe870'])});
await say('kinme','むすめよ、かみなりは\nこわく なかったか？\n……んん？§娘よ、かみなりは\nこわくなかったか？\n……んん？',{f:'wide'});
await say('kinme','な、なぜ げんじが\nここに おる！？§な、なぜ源氏が\nここにおる！？',{f:'angry',k:'big'});
await say('abi','おとうさま！！§お父さま！！',{f:'shock',k:'big'});
await say('kinme','ゆるさん！ おおきさきに\nいいつけて やる！§ゆるさん！大后に\n言いつけてやる！',{f:'angry',k:'big'});
}},
{n:'おいつめられて§追いつめられて',async f(){
await enter('shin8',[['usumike',1.5,3.0,-.4,0,.84],['saba',0,2.9,0,0,.84],['hachi',-1.6,3.0,.4,0,.84]]);
await say('usumike','みかどの きさきに する むすめを！\nげんじは、みかどに そむく\nつもりよ！§帝のきさきにする娘を！\n源氏は、帝にそむく\nつもりよ！',{f:'angry',k:'big'});
await say('saba','ははうえ、そこまでは……。§母上、そこまでは……。',{f:'sad'});
await say('usumike','とおい しまへ ながすのです！§遠い島へ流すのです！',{f:'angry',k:'big'});
await fuda8(['かんいを うばう§官位をうばう','ともも さる§友も去る','うその うわさ§うそのうわさ'],'ふだを さわって、なにが\nおきたか みよう。\n（あと {n}まい）§札をさわって、なにが\n起きたか見よう。\n（あと{n}枚）',[async()=>{await read('げんじは、やくめも くらいも\nなくして しまいました。§源氏は、役目も位も\nなくしてしまいました。');},async()=>{await read('あんなに いた ともだちも、\nよりつかなく なりました。§あんなにいた友だちも、\nよりつかなくなりました。');},async()=>{await read('むほんの うわさまで\nながされました。§むほんのうわさまで\n流されました。');}],{col:'#3a2a4a'});
await say('hachi','このままでは、みんなに\nめいわくが かかる。\n……じぶんから みやこを でよう。§このままでは、みんなに\nめいわくがかかる。\n……自分から都を出よう。',{f:'normal'});
}},
{n:'たびだち§旅立ち',async f(){
await enter('haruyo8',[['hachi',-1.4,3.0,.4,0,.84],['shiro',0.5,3.05,-.2,0,.84],['chatora',1.75,2.9,-.4,0,.74]]);
const m9=B.tsuki8(.34);add(m9,-.2,3.05,.6);
await read('はるの よあけまえ。げんじは、\nわずかな おともと すまへ\nたびだちます。§春の夜明け前。源氏は、\nわずかなお供と須磨へ\n旅立ちます。');
await say('shiro','どうしても、いっしょに\nいっては いけませんか。§どうしても、いっしょに\n行ってはいけませんか。',{f:'sad'});
await say('hachi','あそこは、さみしい\nうみべです。あなたは、\nこの いえを まもって ください。§あそこは、さみしい\n海べです。あなたは、\nこの家を守ってください。',{f:'sad'});
guide('かがみを ながく おさえて、ふたりの\nかおを うつそう。§鏡を長くおさえて、二人の\n顔をうつそう。');await osu(()=>V(-.4,.9,3.9),1.8,v=>{if(!B.ref.k9){const g=new T.Group();me(new T.CircleGeometry(.34,36),new T.MeshBasicMaterial({color:'#dfeef8'}),g,0,.5,0);me(new T.TorusGeometry(.34,.035,10,40),'#c8a04a',g,0,.5,0);B.ref.k9=HM.keep(g);add(g,-.4,.05,4.2);B.ref.h9=NK.glow('#ffe8f0',1.4,0);add(B.ref.h9,-.4,.55,4.15)}B.ref.k9.scale.setScalar(.01+v);B.ref.h9.material.opacity=.6*v},0);
await say('hachi','からだは はなれても、この\nかがみの なかの わたしが、\nそばに います。§体ははなれても、この\n鏡の中のわたしが、\nそばにいます。',{f:'sad'});
await say('shiro','いのちを かけてでも、この\nわかれを すこし、さきへ\nのばしたいのに……。§命をかけてでも、この\n別れを少し、先へ\nのばしたいのに……。',{f:'sad'});
await say('chatora','げんじさま。……まいりましょう。§源氏さま。……まいりましょう。',{f:'sad'});
await read('ひかりかがやいて いた げんじの、\nつらい たびが はじまります。\n——だいいちまく おわり。§光りかがやいていた源氏の、\nつらい旅が始まります。\n——第一幕おわり。');
}}]});
}
