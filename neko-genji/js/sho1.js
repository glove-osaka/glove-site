/* 第1章 */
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
NK.SHO({no:1,t:'たんじょうと ははとの わかれ§誕生と母との別れ',nm:{hachi:'光る君（ひかるきみ）§光る君',usumike:'桐壺更衣（きりつぼの こうい）§桐壺更衣',siam:'弘徽殿の 女御（こきでんの にょうご）§弘徽殿の女御',tare:'おさない ひかるきみ§おさない光る君',saba:'うらないの ひと§占いの人'},kigae:k=>{if(k===4)HM.kigae('hachi','waka',HM.N8('#8ad0c0',{b:'#7cc0b0',hk:'#6a5ac0'}))},music:MU8,Q:[['だい1もん。\nひかるげんじの おとうさんは？§第1問。\n光源氏のお父さんは？',['てんのう§天皇','おぼうさん§お坊さん','だいくさん§大工さん'],0,'せいかい！ きりつぼていと いう\nてんのうだよ。§正解！桐壺帝という\n天皇だよ。'],['だい2もん。\nあかちゃんの とき、わかれて\nしまったのは？§第2問。\n赤ちゃんの時、別れて\nしまったのは？',['おとうと§弟','おかあさん§お母さん','せんせい§先生'],1,'せいかい！ おかあさんの きりつぼのこういは、\nびょうきで なくなったんだ。§正解！お母さんの桐壺更衣は、\n病気で亡くなったんだ。'],['だい3もん。\nみかどが「げんじ」の なまえを\nあげたのは なぜ？§第3問。\n帝が「源氏」の名前を\nあげたのはなぜ？',['わるい こだから§悪い子だから','あそびたいから§遊びたいから','あらそいから まもりたいから§争いから守りたいから'],2,'せいかい！ てんのうの あとつぎあらそいに\nまきこまれない ように\nしたんだ。§正解！天皇のあとつぎ争いに\n巻きこまれないように\nしたんだ。']],R:{d:['桐壺（きりつぼ）'],w:'だい1じょう§第1帖',i:'みかどに あいされた きりつぼのこういは、ひかりかがやく みこを うみ、なくなった。みかどは みこを まもるため、「げんじ」の せいを あたえ、けらいの みぶんに した。§帝に愛された桐壺更衣は、光りかがやく皇子を産み、亡くなった。帝は皇子を守るため、「源氏」の姓をあたえ、家来の身分にした。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['てんのうの きさきには、いえの みぶんで じゅんばんが あった。こういは、にょうごより した。§天皇のきさきには、家の身分で順番があった。更衣は、女御より下。','おとなに なる しきを「げんぷく」と いう。げんじは 12さいで げんぷくした。§大人になる式を「元服」という。源氏は12才で元服した。','「ひかるきみ」は、あまりの うつくしさに ひとびとが つけた よびな。ほんとうの なまえは でて こない。§「光る君」は、あまりの美しさに人びとがつけた呼び名。本当の名前は出てこない。','ものがたりの てんのうや じんぶつは、むらさきしきぶが かんがえた かくうの ひとたち。§物語の天皇や人物は、紫式部が考えた架空の人たち。']},G:{n:'だれの ことかな？§だれのことかな？'},P:[
{n:'ものがたりの なかへ§物語の中へ',async f(){
await enter('shin8',[['mike',-1.3,2.95,.4,0,.84]]);
await say('mike','ようこそ。わたしは\nむらさきしきぶ。これから わたしの\nものがたりへ ごあんない します。§ようこそ。わたしは\n紫式部。これからわたしの\n物語へご案内します。',{f:'happy'});
await say('mike','はじめに、だいいちまくに でる\nひとたちを ごしょうかい\nしましょう。§はじめに、第一幕に出る\n人たちをご紹介\nしましょう。',{f:'normal'});
await keizu([['きりつぼてい§桐壺帝',['#2a2228'],520,110,'ひかるきみの おとうさん。\nこの くにの てんのうです。§光る君のお父さん。\nこの国の天皇です。'],['きりつぼのこうい§桐壺更衣',['#e8d8cc','#d8a060'],240,110,'ひかるきみの おかあさん。\nやさしく、からだの よわい ひと。§光る君のお母さん。\nやさしく、体の弱い人。'],['ふじつぼ§藤壺',['#c8bccc'],800,110,'おかあさんに そっくりな、\nみかどの あたらしい きさき。§お母さんにそっくりな、\n帝の新しいきさき。'],['ひかるげんじ§光源氏',['#2a2430','#fff'],430,340,'この ものがたりの しゅじんこう。\nなんでも できる きこうし。§この物語の主人公。\nなんでもできる貴公子。'],['あおいのうえ§葵の上',['#b8bcc8','#fff'],160,340,'げんじの はじめの おくさま。\nとうのちゅうじょうの いもうとです。§源氏のはじめの奥さま。\n頭中将の妹です。'],['とうのちゅうじょう§頭中将',['#7a6a50'],150,590,'げんじの しんゆうで ライバル。\nげんきいっぱいの ひと。§源氏の親友でライバル。\n元気いっぱいの人。'],['わかむらさき§若紫',['#f0e4d4'],640,590,'きたやまで であう おんなのこ。\nおとなに なると「むらさきのうえ」。§北山で出会う女の子。\n大人になると「紫の上」。'],['これみつ§惟光',['#e09a50'],880,590,'げんじの たよれる おとも。\nおなかが すきやすい。§源氏のたよれるお供。\nおなかがすきやすい。']],[[0,1],[0,2],[1,3],[0,3],[3,4],[4,5],[3,6,1],[3,7,1]],'えの ひとを さわって みよう。\n（あと {n}にん）§絵の人をさわってみよう。\n（あと {n}人）');
await say('mike','それでは、ものがたりの なかへ。\n「いつの てんのうの\nじだいだったか……」。§それでは、物語の中へ。\n「いつの天皇の\n時代だったか……」。',{f:'happy'});
}},
{n:'あいされた ひと§愛された人',async f(){
await enter('niwa8',[['kuro',-0.75,3.0,.2,0,.84],['usumike',0.75,3.0,-.2,0,.84],['siam',2,2.7,-.4,0,.78]]);
await read('みかどには、だれよりも たいせつな\nきさきが いました。\nきりつぼのこういです。§帝には、だれよりも大切な\nきさきがいました。\n桐壺更衣です。');
await say('kuro','そなたと いると、\nこころが あたたかく なる。§そなたといると、\n心があたたかくなる。',{f:'happy'});
await say('siam','なによ！ みぶんの ひくい\nあのひとばかり！\nゆるせないわ！§なによ！身分の低い\nあの人ばかり！\nゆるせないわ！',{f:'angry'});
await fuda8(['わるくち§悪口','とうせんぼ§通せんぼ','しらんぷり§知らんぷり'],'ふだを さわると……。\n（あと {n}まい）§札をさわると……。\n（あと{n}枚）',[async()=>{await read('きこえるように わるくちを\nいわれました。§聞こえるように悪口を\n言われました。');},async()=>{await read('ろうかの とを しめられ、\nとおれない ことも\nありました。§ろうかの戸を閉められ、\n通れないことも\nありました。');},async()=>{await read('だれも へんじを して\nくれません。§だれも返事をして\nくれません。');}],{col:'#3a3470'});
await say('usumike','…………。\n（みかどの おこころだけが、\nたよりです）§…………。\n（帝のお心だけが、\nたよりです）',{f:'sad'});
await read('いじわるは つづき、こういの\nからだは、どんどん\nよわって いきました。§いじわるは続き、更衣の\n体は、どんどん\n弱っていきました。');
}},
{n:'ひかる あかちゃん§光る赤ちゃん',async f(){
await enter('shin8',[['kuro',-1.3,3.0,.4,0,.84],['usumike',1.3,3.0,-.4,0,.84]]);
await read('やがて、おとこのこが\nうまれました。§やがて、男の子が\n生まれました。');
const g9=NK.glow('#ffe89a',2.4,.1);add(g9,0,.9,3.6);const a9=B.akago(1,'#3a3038');await mado(a9,0,.05,3.7,1.3);
guide('あかちゃんを ながく おさえて、\nひからせて みよう！§赤ちゃんを長くおさえて、\n光らせてみよう！');await osu(()=>V(0,.5,3.8),1.8,v=>{g9.material.opacity=.1+.8*v;g9.scale.setScalar(2.4+1.6*v)},0);
sfx('chime');burst(0,1,3.9,50,HC);hop('kuro',.3);
await say('kuro','おお……！\nひかり かがやく ようだ！§おお……！\n光りかがやくようだ！',{f:'wide',k:'big'});
await read('あまりの うつくしさに、ひとびとは\nこのこを「ひかるきみ」と\nよびました。§あまりの美しさに、人びとは\nこの子を「光る君」と\n呼びました。');
await say('usumike','どうか、しあわせに\nそだってね……。§どうか、しあわせに\n育ってね……。',{f:'happy'});
}},
{n:'ははとの わかれ§母との別れ',async f(){
await enter('aki8',[['tare',0,3.1,0,0,.56]]);
B.light({...B.LT.are,bg:'#2c3644'},0);
fl8(18,['#d8502e','#e88a34','#e0b040'],.45);face('sad','tare');
await read('ひかるきみが 3さいに なった なつ。\nおかあさんは、びょうきで\nなくなりました。§光る君が3才になった夏。\nお母さんは、病気で\n亡くなりました。');
await say('tare','おかあさま、\nどこへ いったの？§おかあさま、\nどこへいったの？',{f:'sad'});
const L9=[-.9,0,.9].map(x=>B.touro(.9));L9.forEach((o,i)=>deru(o,(i-1)*1.0,.02,4.2,.9,i*.1));await wait(.5);
await ten8([...L9],'あかりを さわって、そらの\nおかあさんへ とどけよう。\n（あと {n}つ）§明かりをさわって、空の\nお母さんへ届けよう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*3);const o=p.p,x=o.position.x;tween(3,v=>{o.position.set(x+.2*S(v*5),.02+3.4*v,mix(4.2,1.6,v));o.scale.setScalar(.9-.35*v)},'lin');await wait(.5)});
await wait(1.2);
await read('ちいさすぎて、おかあさんの\nかおも、よく おぼえて\nいません。§小さすぎて、お母さんの\n顔も、よく覚えて\nいません。');
await read('さみしさは、ひかるきみの こころに\nずっと のこりました。§さみしさは、光る君の心に\nずっと残りました。');
}},
{n:'「げんじ」に なる§「源氏」になる',async f(){
await enter('shin8',[['kuro',-1.4,3.0,.4,0,.84],['saba',1.5,2.9,-.4,0,.84],['hachi',0.1,3.2,0,0,.74]]);
await say('saba','このこは、てんのうに なる\nにんそう。しかし……なれば、\nくにが みだれます。§この子は、天皇になる\n人相。しかし……なれば、\n国が乱れます。',{f:'wide'});
await say('kuro','……あとつぎあらそいに、\nこのこを まきこみたく\nない。§……あとつぎ争いに、\nこの子を巻きこみたく\nない。',{f:'sad'});
const k9=ji([t(q('げんじ§源氏'))],1.2,.8,{f:80,col:'#8a3a1a'});await mado(k9,-.9,.06,4.15);
await tap8(V(-.9,.5,4.15),1,'ふだを さわって、あたらしい\nなまえを おくろう。\n（あと {n}かい）§札をさわって、新しい\n名前をおくろう。\n（あと{n}回）',[],async i=>{sfx('sparkle');tween(.6,v=>k9.scale.setScalar(1-.4*v));await fly(k9,.1,.25,3.9,.4,.6);burst(.1,.9,4.0,34,HC)});
await kesu(k9);
await say('kuro','きょうから おまえは「げんじ」。\nわたしの けらいと して、\nじゆうに いきよ。§今日からおまえは「源氏」。\nわたしの家来として、\n自由に生きよ。',{f:'normal'});
await say('hachi','はい、ちちうえ！§はい、父上！',{f:'happy'});
await read('みこから、けらいの みぶんへ。\n「げんじの きみ」の\nものがたりが はじまります。§皇子から、家来の身分へ。\n「源氏の君」の\n物語が始まります。');
}},
{n:'おかあさんに にた ひと§お母さんに似た人',async f(){
await enter('niwa8',[['lilac',-1.3,3.0,.4,0,.84],['hachi',1.3,3.0,-.4,0,.84]]);
await read('おとうさんの みかどは、あたらしい\nきさきを むかえました。\nなまえは、ふじつぼ。§お父さんの帝は、新しい\nきさきをむかえました。\n名前は、藤壺。');
await say('hachi','（あのひとは……おかあさまに\nそっくりなんだって）§（あの人は……お母さまに\nそっくりなんだって）',{f:'wide'});
await say('lilac','ひかるきみ、こちらへ。\nおはなを みましょう。§光る君、こちらへ。\nお花を見ましょう。',{f:'happy'});
await mono8([B.hana8('#a878cc'),B.hana8('#f090b0'),B.hana8('#fff0f4')],'はなを さわって、ふじつぼに\nおくろう。\n（あと {n}つ）§花をさわって、藤壺に\nおくろう。\n（あと{n}つ）',[async()=>{await say('hachi','このはな、ふじつぼさまに\nあげます。§この花、藤壺さまに\nあげます。',{f:'happy'});},async()=>{await say('lilac','まあ、うれしい。\nやさしいこね。§まあ、うれしい。\nやさしい子ね。',{f:'happy'});},async()=>{await read('ひかるきみは、ふじつぼが\nだいすきに なりました。§光る君は、藤壺が\n大好きになりました。');}]);
await read('けれど、おとなに なると、\nもう みすの なかへは\nいれません。§けれど、大人になると、\nもう御簾の中へは\n入れません。');
await say('hachi','（あいたいな……。\nでも、あのひとは\nちちうえの きさきなんだ）§（会いたいな……。\nでも、あの人は\n父上のきさきなんだ）',{f:'sad'});
}}]});
}
