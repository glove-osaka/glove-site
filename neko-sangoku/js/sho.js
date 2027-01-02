/* 三国遺事 第1幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',ten9:'nhei',mauly:'hanY',kawamy:'kyojin',taeb:'hanN',taeby:'hanY',maul:'hanH',kung:'hanN',kungy:'hanY',gang:'hanN',gangy:'hanY',kawam:'kyojin',supl:'hanN',supy:'hanY',bada:'hanH',baday:'hanY',kuji:'hanH',sila:'hanH',silay:'hanY',silak:'yami9',takeP:'mizu9',jeol:'hanN',jeoly:'hanY',inga:'orgel',horaana:'yami9',umisoko:'mizu9',saly:'hanY',arashiu:'kyojin'};let c;HM.onset(()=>{c=H.c});
const pos=o=>()=>o.position.clone(),deru=(o,x,y,z,s=1,d=0)=>{add(o,x,y,z);o.scale.setScalar(.01);wait(d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));o.s0=s;return o},kesu=o=>tween(.2,v=>o.scale.setScalar(Math.max(.01,(o.s0||1)*(1-v)))).then(()=>{o.visible=false}),mina=(L,f='happy',h=.25)=>L.forEach((n,i)=>wait(i*.07).then(()=>{c[n].face(f);h&&hop(n,h)})),ojigi=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*k)),naoru=(L,v=.32,d=.4)=>tween(d,k=>L.forEach(n=>c[n].tiltG.rotation.x=v*(1-k)));
const ks=(L,msg,f,r=64,dy=.35)=>hitotsu(L.map((o,i)=>({o,i,pos:()=>o.position.clone().add(V(0,dy,0))})),msg,f,{r}),nara=(L,g=1.05,z=4.2,s=1,x0=0)=>L.map((o,i)=>deru(o,x0+(i-(L.length-1)/2)*g,.03,z,s,i*.1)),mado=async(o,x,y,z,s=1)=>{add(o,x,y,z);o.scale.setScalar(.01);sfx('paper');await tween(.4,v=>o.scale.setScalar(s*v+.01),'back');o.s0=s;return o};
const ji=(L,w,h,o={})=>B.kami(w,h,(g,a,b)=>{g.fillStyle=o.col||'#3a1a14';g.textAlign='center';g.textBaseline='middle';const n=L.length;L.forEach((s,i)=>{let f=a*(o.f||60)/190;f=Math.min(f,b*.80/n);g.font=`500 ${f}px ${NK.font()}`;const y=b*(n>1?(i+.5)/n*.86+.07:.53);g.lineWidth=f*.05;g.strokeStyle=g.fillStyle;g.lineJoin='round';g.fillText(s,a/2,y,a*.90);g.measureText(s).width<a*.9&&g.strokeText(s,a/2,y)})},{px:384}),chizu=()=>shot({x:0,y:.55,z:2.75,w:6.0,h:4.4,pitch:.72,yaw:0},1),nadasu=async R=>{R.na.forEach((p,i)=>wait(i*.12).then(()=>{sfx('pop');tween(.3,v=>p.dasu(v),'back')}));await wait(.6)};
const X0=(L,i,g)=>(i-(L.length-1)/2)*g;
const fuda8=async(T8,msg,F,o={})=>{const n=T8.length,w=o.w||(n>3?.98:1.10),L=nara(T8.map(s=>{const a=(NK.lang==='ja'?t(q(s)):NK.oru(t(q(s)),8)).split('\n');return ji(a,w,o.h||(a.length>1?.78:.62),{f:Math.min(84,166/Math.max(...a.map(NK.hw))),col:o.col||'#4a2a6a'})}),o.g||w+.05,o.z||4.25,1,o.x||0);await ks(L,msg,async(p,i)=>{sfx('ting',i*3);burst(p.o.position.x,.75,p.o.position.z+.1,12,HC);tween(.3,v=>p.o.scale.setScalar(1+.12*S(v*PI)));F[p.i]&&await F[p.i]()},n>3?48:56,.3);o.nokosu||await Promise.all(L.map(kesu))};
const mono8=async(O,msg,F,o={})=>{const n=O.length,L=nara(O,o.g||(n>3?.96:1.14),o.z||4.2,o.s||1,o.x||0);await ks(L,msg,async(p,i)=>{sfx(o.sfx||'ting',i*3);burst(p.o.position.x,.7,p.o.position.z+.1,12,HC);if(o.to){tween(.5,v=>p.o.scale.setScalar((o.s||1)*(1-.45*v)));await fly(p.o,o.to[0]+(o.to[3]||0)*(p.i-(n-1)/2),o.to[1],o.to[2],.6,.55)}else tween(.35,v=>p.o.position.y=.03+.18*S(v*PI));F[p.i]&&await F[p.i]()},n>3?50:58,o.dy||.3);o.nokosu||await Promise.all(L.map(kesu));return L};
const tap8=async(P,n,msg,F,f)=>{const g=typeof P==='function'?P:()=>P;guide(msg,{n});for(let i=0;i<n;i++){await U.pick([{pos:g,r:105}],{d:.15});await f(i);if(F[i])await F[i]();if(i<n-1)guide(msg,{n:n-1-i})}};
const ten8=(P,msg,f)=>hitotsu(P.map((p,i)=>({i,p,pos:typeof p==='function'?p:()=>p.isVector3?p:p.position.clone().add(V(0,.25,0))})),msg,f,{r:54,d:.2});
const fl8=(n=26,C=['#f8b8cc','#fff','#fcd0dc'],sp=.5)=>{const A=[...Array(n)].map((_,i)=>{const o=new T.Group();me(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:C[i%C.length]}),o).scale.set(1,.3,.8);add(o,rnd(-2.6,2.6),rnd(.2,3.9),rnd()<.5?rnd(1.5,2.3):rnd(3.9,4.35));o.y=o.position.y;o.x=o.position.x;o.p=rnd(7);return o});B.fx.push((dt,tt)=>A.forEach(o=>{o.y-=dt*sp;if(o.y<.05){o.y=3.9;o.visible=false}else o.visible=true;o.position.set(o.x+.22*S(tt*1.2+o.p),o.y,o.position.z);o.rotation.z=S(tt*2+o.p)}));return A};
const ame8=(n=44,c='#dcecf8')=>{const A=[...Array(n)].map(()=>{const o=me(new T.CylinderGeometry(.008,.008,.30,5),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6}),new T.Group()).parent;add(o,rnd(-3,3),rnd(.2,4.4),rnd()<.5?rnd(1.2,2.3):rnd(3.9,4.4));o.y=o.position.y;o.v=rnd(4,6);return o});B.fx.push(dt=>A.forEach(o=>{o.y-=dt*o.v;if(o.y<.1){o.y=4.4;o.visible=false}else o.visible=true;o.position.y=o.y}));return A};
const maki8=async(s,w=1.9,msg='ゆびを みぎへ うごかして、\nまきものを ひらこう！§指を右へ動かして、\n巻物を開こう！')=>{const g=B.maki(1.0,(p,a,b)=>{p.fillStyle='#2a1a14';p.textAlign='center';p.textBaseline='middle';p.font='500 150px "NK Kiwi"';(L=>L.forEach((l,i)=>{if(L.length>1)p.font='500 104px "NK Kiwi"';p.fillText(l,a/2,b*((i+.5)/L.length*.84+.08)+4,a*.9)}))((NK.lang==='ja'?t(q(s)):NK.oru(t(q(s)),14)).split('\n'))},w,.62);g.hiraku(.03);await mado(g,0,.06,4.15);guide(msg);await hiku(()=>V(0,.5,4.2),'right',v=>g.hiraku(.03+.97*v),{len:.45,sp:.6,sfx:'paper',n:4});sfx('chime');burst(0,.9,4.3,30,HC);return g};
const fude8=async(L9,msg,o={})=>{const W=700,H9=420,k=HM.kaku(W,H9,(p,w,h)=>{p.fillStyle=o.bg||'#fff8ea';p.fillRect(0,0,w,h)}),p=k.image.getContext('2d'),g=B.kami(1.75,1.05,()=>{});g.m.material.map=k;await mado(g,o.x||0,.06,4.1);const[c2,p2]=NK.cv(W,H9);p2.drawImage(k.image,0,0);p2.fillStyle=o.c||'#1f1612';p2.textAlign='center';p2.textBaseline='middle';const n=L9.length,gp=W/(n+.6),fs=Math.min(84,(H9-30)/Math.max(...L9.map(s=>s.length))*.95,gp*.86);p2.font=`500 ${fs}px "NK Kiwi"`;L9.forEach((s,i)=>[...s].forEach((a,j)=>p2.fillText(a,W-gp*(i+.8),24+fs*.55+j*fs*1.04)));guide(msg||'ゆびを ひだりへ うごかして、\nふでで かこう。§指を左へ動かして、\n筆で書こう。');await hiku(()=>V(o.x||0,.7,4.2),'left',v=>{const x=Math.round(W*(1-v));if(x<W)p.drawImage(c2,x,0,W-x,H9,x,0,W-x,H9);k.needsUpdate=true},{len:.5,sp:.42,sfx:'curl',n:7});sfx('chime');burst(o.x||0,1,4.2,26,HC);return g};
const tsuki=async(x,y0,y1,r=.40,msg='ゆびを うえへ うごかして、\nつきを のぼらせよう。§指を上へ動かして、\n月を昇らせよう。')=>{const m=B.tsuki8(r);add(m,x,y0,.60);m.scale.setScalar(1);guide(msg);await hiku(()=>V(x,(y0+y1)/2,1.2),'up',v=>m.position.y=mix(y0,y1,v),{len:.42,sp:.4,sfx:'ting',n:6});sfx('chime');burst(x,y1,1.0,26,HC);return m};
const iku=async(o,a,b,z,msg,d='right',f=()=>{})=>{o.position.set(a,o.position.y,z);guide(msg);let x=a;await hiku(()=>V((a+b)/2,.6,z+.1),d,v=>{const n=mix(a,b,v);o.susumu&&o.susumu(n-x);x=n;o.position.x=x;f(v,x)},{len:.52,sp:.32,sfx:'koto',n:7});sfx('chime')};
const face=(f,...L)=>L.forEach(n=>c[n].face(f)),kieru=async n=>{await tween(.2,v=>c[n].fold=v);c[n].on=false;c[n].root.visible=false},arawareru=async(n,x,z,ry,sc)=>{put(n,x,z,ry,0,sc);await H.stand([n]);c[n].fold=1;await tween(.28,v=>c[n].fold=1-v,'back')};
/* 声だけの 出演 */
const koe8=(n,x,z)=>{put(n,x,z,0,0,.8);c[n].root.visible=false;c[n].on=false;c[n].blob&&(c[n].blob.visible=false)};
/* 家系図：絵の人を さわって 名前を知る */
const keizu=async(A,Ln,msg)=>{const W=1040,H9=760,g=B.kami(3.5,2.56,(p,w,h)=>{p.scale(w/W,h/H9);p.fillStyle='#fbf3dc';p.fillRect(0,0,W,H9);p.strokeStyle='#c8862a';p.lineWidth=5;p.strokeRect(22,22,W-44,H9-44);p.strokeStyle='#8a5a8a';p.lineWidth=6;Ln.forEach(([i,j,k])=>{const a=A[i],b=A[j];p.setLineDash(k?[14,10]:[]);p.beginPath();p.moveTo(a[2],a[3]);if(Math.abs(a[3]-b[3])<8)p.lineTo(b[2],b[3]);else{const y=(a[3]+b[3])/2;p.lineTo(a[2],y);p.lineTo(b[2],y);p.lineTo(b[2],b[3])}p.stroke()});p.setLineDash([]);A.forEach(([n,cc,x,y])=>{p.save();p.translate(x,y);p.fillStyle=cc[0];for(const e of[-1,1]){p.beginPath();p.moveTo(e*48,-18);p.lineTo(e*44,-72);p.lineTo(e*8,-46);p.fill()}p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.fill();if(cc[1]){p.fillStyle=cc[1];p.beginPath();p.ellipse(0,18,26,28,0,0,7);p.fill()}p.strokeStyle='rgba(60,40,30,.35)';p.lineWidth=3;p.beginPath();p.ellipse(0,0,56,49,0,0,7);p.stroke();p.fillStyle=cc[0]==='#2a2228'||cc[0]==='#4a3a34'?'#ffe070':'#2a2026';for(const e of[-1,1]){p.beginPath();p.arc(e*21,-4,7.5,0,7);p.fill()}p.fillStyle='#e08090';p.beginPath();p.arc(0,10,5,0,7);p.fill();const s=t(q(n)),fs=Math.min(40,230/NK.hw(s)*1.15);p.font=`500 ${fs}px "NK Kiwi"`;p.textAlign='center';p.textBaseline='middle';const w2=p.measureText(s).width+22;p.fillStyle='#fffaf0';p.strokeStyle='#8a5a8a';p.lineWidth=3;p.beginPath();p.roundRect(-w2/2,54,w2,50,14);p.fill();p.stroke();p.fillStyle='#3a1a34';p.fillText(s,0,81);p.restore()})},{px:1040});await mado(g,0,.55,3.95);await shot({x:0,y:1.72,z:3.95,w:3.75,h:3.2,pitch:.05,yaw:0},.7);const at=a=>V((a[2]/W-.5)*3.5,.55+(1-a[3]/H9)*2.56,4.0);await hitotsu(A.map((a,i)=>({a,i,pos:()=>at(a)})).filter(o=>o.a[4]),msg,async p=>{sfx('ting',p.i*2);const v=at(p.a);burst(v.x,v.y,4.1,12,HC);await read(p.a[4])},{r:40,d:.3});await kesu(g);await shot({x:0,y:1.05,z:2.6,w:4.6,h:3.5,pitch:.2,yaw:0},.6)};
const ue=(L,v)=>L.forEach(n=>c[n].pose({alx:v?-2.75:0,arx:v?-2.75:0,alz:v?.25:0,arz:v?-.25:0})),hiro=()=>shot({x:0,y:1.9,z:2.4,w:5.7,h:4.9,pitch:.17,yaw:0},.9),harau0=(p,d,n,f)=>harau(p,d,n,i=>f(i-1));
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわや いいつたえです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話や言い伝えです。せりふは作りました。',SHI='一然の ほん『三国遺事』§一然の本『三国遺事』',SHI2='『三国遺事』と『三国史記』',SHI3='『三国遺事』と けんきゅうの きろく§『三国遺事』と研究の記録',KOTO2='むかし ほんとうに あった ことを もとに しました。せりふと、こまかい ところは つくりました。§昔、本当にあったことを元にしました。せりふと、細かい所は作りました。';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Te=(P,m,f)=>ten8(P,br(m),f);
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const NKbox9=(w,h,d,k)=>{const g=new T.Group();me(NK.box(w,h,d),k,g,0,h/2,0);return HM.keep(g)};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第1章 ── */
NK.SHO({no:1,t:"そらから きた ファヌン§空から来たファヌン",nm:{boss:"ファヌン",kuro:"ファニン",lilac:"かぜの かみ§風の神",cream:"あめの かみ§雨の神",tare:"くもの かみ§雲の神"},kigae:k=>{HM.kigae('boss','hwan',HM.IS.hwan);HM.kigae('kuro','hwanC',HM.IS.hwanC);HM.kigae('lilac','kaze',HM.IS.kaze);HM.kigae('cream','ame',HM.IS.ame);HM.kigae('tare','kumoG',HM.IS.kumoG);},music:MU,Q:[["だい1もん。\nファヌンは どこに おりて きた？§第1問。\nファヌンはどこに下りてきた？",["うみの そこ§海の底","やまの うえの おおきな き§山の上の大きな木","おうさまの にわ§王様の庭"],1,"せいかい！\nかみさまの きと して、\nだいじに されたんだ。§正解！\n神様の木として、\n大事にされたんだ。"],["だい2もん。\nてんの かみが くれた\nたからものは いくつ？§第2問。\n天の神がくれた\n宝物はいくつ？",["ひとつ§一つ","みっつ§三つ","とお§十"],1,"せいかい！\n「てんぷいん」と\nいう しるしだよ。§正解！\n「天符印」と\nいうしるしだよ。"],["だい3もん。\nファヌンと いっしょに\nきた かみさまは？§第3問。\nファヌンと一緒に\n来た神様は？",["おかしの かみ§お菓子の神","かけっこの かみ§かけっこの神","かぜと あめと くもの かみ§風と雨と雲の神"],2,"せいかい！\nたべものを そだてるのに、\nてんきは だいじだからね。§正解！\n食べ物を育てるのに、\n天気は大事だからね。"]],
R:{d:[['空','そら'],'から　',['来','き'],'た　ファヌン'],w:SHI,i:"てんの かみの こ ファヌンは、ひとの せかいを たすけたいと ねがう。てんの かみは みっつの たからを わたした。ファヌンは さんぜんの なかまと、たいはくさんの うえの しんだんじゅの したに おり、かぜ・あめ・くもの かみと ひとびとを たすけた。§天の神の子ファヌンは、人の世界を助けたいと願う。天の神は三つの宝を渡した。ファヌンは三千の仲間と、太伯山の上の神壇樹の下に下り、風・雨・雲の神と人々を助けた。",k:"ひろく ひとの やくに たつ。それが くにの はじまりの こころ。§広く人の役に立つ。それが国の始まりの心。",s:KOTO,L:["ファヌンは「桓雄」と かく。ちちの ファニンは「桓因」。§ファヌンは「桓雄」と書く。父のファニンは「桓因」。","「弘益人間（ホンイク・インガン）」は「ひろく ひとの やくに たつ」と いう いみ。いまも かんこくの きょういくで たいせつに される ことば。§「弘益人間（ホンイク・インガン）」は「広く人の役に立つ」という意味。今も韓国の教育で大切にされる言葉。","ファヌンは、たべもの・いのち・びょうき・よい こと わるい ことなど、360あまりの しごとを うけもったと いう。§ファヌンは、食べ物・命・病気・善いこと悪いことなど、360あまりの仕事を受け持ったという。","みっつの たからが なにかは、ほんに かかれて いない。かがみ・けん・すずと かんがえる ひとが いる。この えほんでは それに ならった。§三つの宝が何かは、本に書かれていない。鏡・剣・鈴と考える人がいる。この絵本ではそれにならった。"]},G:{n:"てんきを はらおう§天気をはらおう"},P:[
{n:"くもの うえ§雲の上",async f(){
await enter('ten9',[['boss',-1.0,2.9,.3,0,.86],['kuro',1.1,2.7,-.3,0,.92]]);
await read("むかし むかし。てんの うえに、\nファヌンと いう かみの\nこが いました。§昔々。天の上に、\nファヌンという神の子がいました。");
c.boss.face('wide');
await say('boss',"おとん、また したを みてた。\nひとの せかい、おもろいで。§おとん、また下を見てた。\n人の世界、おもろいで。",{f:'normal'});
await Hi('down',[-.9,1.0,3.5],'ゆびを したへ うごかして、|くもの したを のぞこう。§指を下へ動かして、|雲の下をのぞこう。',v=>{c.boss.tiltG.rotation.x=.5*v},{sfx:'soft',n:3});
await say('boss',"みんな おなか すかして、\nけんかも しとる……。§みんなお腹すかして、\nけんかもしとる……。",{f:'sad'});
await say('boss',"わい、いって たすけたい！§わい、行って助けたい！",{f:'happy'});
await say('kuro',"うむ。よい めを しておる。§うむ。よい目をしておる。",{f:'happy'});
}},
{n:"みっつの たから§三つの宝",async f(){
await enter('ten9',[['kuro',0,2.7,0,0,.94],['boss',-1.6,3.1,.5,0,.78]]);
await say('kuro',"ならば、これを もって いけ。§ならば、これを持って行け。",{f:'normal'});
await Mo([B.kagami(.9),B.kenN(.9),B.kane(.5)],'さわって、|みっつの たからを うけとろう！§さわって、|三つの宝を受け取ろう！',['ひかりを うつす かがみ。§光をうつす鏡。','まっすぐな こころの けん。§まっすぐな心の剣。','とおくまで ひびく すず。§遠くまで響く鈴。']);
await say('boss',"ひとつずつ、ずっしり\nおもいなあ。§一つずつ、ずっしり重いなあ。",{f:'wide'});
await say('kuro',"それは、ひとを\nまもる おもさじゃ。§それは、人を守る重さじゃ。",{f:'normal'});
await say('kuro',"おぼえて おけ。「弘益人間」。\nひろく ひとの やくに たて、\nと いう いみじゃ。§覚えておけ。「弘益人間」。\n広く人の役に立て、\nという意味じゃ。",{f:'normal'});
await say('boss',"……おべんとうは？§……お弁当は？",{f:'flat'});
await say('kuro',"……じぶんで つくれ。§……自分で作れ。",{f:'flat'});
}},
{n:"おおきな きの したへ§大きな木の下へ",async f(){
await enter('taeb',[['boss',0,2.9,0,0,.9]]);
c.boss.root.visible=false;c.boss.blob.visible=false;const h=B.hikari(1.0);add(h,0,0,2.6);h.tomosu(.01);
await Hi('down',[0,2.0,3.2],'ゆびを したへ うごかして、|ファヌンを おろそう！§指を下へ動かして、|ファヌンを下ろそう！',v=>{h.tomosu(v);c.boss.root.visible=true;c.boss.root.position.y=3.0*(1-v)},{sfx:'sparkle',n:5});
c.boss.root.position.y=0;c.boss.blob.visible=true;sfx('chime');Ba(0,1.0,3.2,50);tween(.8,v=>h.tomosu(1-v));
await read("たいはくさんの てっぺん。\nかみさまの きの したです。§太伯山のてっぺん。\n神様の木の下です。");
await say('boss',"さんぜんの なかまも\nいっしょや。\nここを「かみの まち」と よぼう！§三千の仲間も一緒や。\nここを「神の町」と呼ぼう！",{f:'happy'});
}},
{n:"てんきの かみさま§天気の神様",async f(){
await enter('taeb',[['lilac',-1.5,2.9,.3,0,.8],['cream',0,2.7,0,0,.8],['tare',1.5,2.9,-.3,0,.76]]);
const k=[-1.5,0,1.5].map((x,i)=>{const o=B.kumo9(.5,['#e8fff4','#a8bcd8','#ffffff'][i]);add(o,x,2.3,2.4);o.scale.setScalar(.01);return o});
await say('lilac',"わたしたちに、\nおまかせください。§わたしたちに、\nお任せください。",{f:'happy'});
await Te([V(-1.5,1.0,3.3),V(0,1.0,3.1),V(1.5,1.0,3.3)],'さわって、|かみさまを よぼう！（あと {n}にん）§さわって、|神様を呼ぼう！（あと{n}人）',async(p)=>{const i=p.i,n=['lilac','cream','tare'][i];c[n].face('happy');hop(n,.25);sfx(['whoosh','splash','pop'][i]);tween(.4,v=>k[i].scale.setScalar(.01+.5*v),'back');Ba(k[i].position.x,2.2,2.8,20,['#d0fff0','#a8d0ff','#fff']);await read(br(['そよそよ、かぜの かみ。§そよそよ、風の神。','しとしと、あめの かみ。§しとしと、雨の神。','もくもく、くもの かみ。§もくもく、雲の神。'][i]))});
await say('tare',"あつい ひは、\nぼくが ひかげに なるよ。§暑い日は、\nぼくが日陰になるよ。",{f:'happy'});
}},
{n:"ゆたかな むら§豊かな村",async f(){
await enter('maul',[['boss',0,2.8,0,0,.9]]);
const I=[-1.9,-1.2,1.2,1.9].map((x,i)=>{const o=B.ine7(.9);add(o,x,.03,3.3+.2*(i%2));o.scale.setScalar(.01);return o});
await Ta([0,.6,3.9],4,'さわって、|たねを まこう。§さわって、|種をまこう。',async i=>{sfx('pop',i*3);await tween(.35,v=>I[i].scale.setScalar(.01+.9*v),'back');Ba(I[i].position.x,.6,3.4,14,['#ffe27a','#b8e07a'])});
await read("ファヌンは、たべものの\nつくりかたも、\nなかよく くらす きまりも\nおしえました。§ファヌンは、食べ物の作り方も、\n仲良く暮らす決まりも教えました。");
await say('boss',"みんなで たべる ごはんが、\nいちばん うまいな！§みんなで食べるご飯が、\nいちばんうまいな！",{f:'happy'});
await read("それを、もりの なかから\nじっと みて いる ものが いました。§それを、森の中から\nじっと見ている者がいました。");
}}]});

/* ── 第2章 ── */
NK.SHO({no:2,t:"クマと トラと にんにく§クマとトラとにんにく",nm:{boss:"ファヌン",ginge:"クマ",chatora:"トラ",mike:"ウンニョ"},kigae:k=>{HM.kigae('boss','hwan',HM.IS.hwan);HM.kigae('ginge','kuma',HM.IS.kuma);HM.kigae('chatora','tora',HM.IS.tora);HM.kigae('mike','ungn',HM.IS.ungn);},music:MU,Q:[["だい1もん。\nクマと トラは なにに\nなりたかった？§第1問。\nクマとトラは何に\nなりたかった？",["さかな§魚","ほし§星","にんげん§人間"],2,"せいかい！\nまいにち いっしょに\nおいのりしたんだ。§正解！\n毎日一緒に\nお祈りしたんだ。"],["だい2もん。\nファヌンが わたした\nたべものは？§第2問。\nファヌンが渡した\n食べ物は？",["よもぎと にんにく","りんごと はちみつ","おこめと さかな§お米と魚"],0,"せいかい！\nよもぎ ひとたばと、\nにんにく 20つぶだよ。§正解！\nよもぎ一束と、\nにんにく20粒だよ。"],["だい3もん。\nクマが にんげんに なったのは\nいつ？§第3問。\nクマが人間になったのは\nいつ？",["つぎの ひ§次の日","21にちめ§21日目","100ねんご§100年後"],1,"せいかい！\nやくそくは 100にち。でも、\nはやく かなったんだね。§正解！\n約束は100日。でも、\n早くかなったんだね。"]],
R:{d:['クマと　トラと　にんにく'],w:SHI,i:"ひとつの ほらあなに くらす クマと トラが、にんげんに なりたいと いのった。ファヌンは よもぎと にんにくを わたし、100にち ひの ひかりを みるなと いう。トラは がまん できず、クマは 21にちめに おんなの ひとに なった。§一つの洞穴に暮らすクマとトラが、人間になりたいと祈った。ファヌンはよもぎとにんにくを渡し、100日、日の光を見るなと言う。トラは我慢できず、クマは21日目に女の人になった。",k:"あきらめずに まつ こころが、じぶんを かえる。§あきらめずに待つ心が、自分を変える。",s:KOTO,L:["クマから なった ひとを「ウンニョ（熊女）」と いう。§クマからなった人を「ウンニョ（熊女）」という。","「にんにく」と よまれて きた もじは「蒜」。いまの にんにくとは ちがう やさいだった、と いう かんがえも ある。§「にんにく」と読まれてきた文字は「蒜」。今のにんにくとは違う野菜だった、という考えもある。","クマを たいせつに する ひとたちと、トラを たいせつに する ひとたちの はなしだ、と かんがえる ひとも いる。§クマを大切にする人たちと、トラを大切にする人たちの話だ、と考える人もいる。"]},G:{n:"ひかりを よけよう§光をよけよう"},P:[
{n:"にんげんに なりたい§人間になりたい",async f(){
await enter('taeb',[['ginge',-1.2,2.9,.3,0,.84],['chatora',1.2,2.9,-.3,0,.84]]);
await say('ginge',"かみさま、にんげんに\nなりたいです。§神様、人間に\nなりたいです。",{f:'normal'});
await say('chatora',"ほんまに、ほんまに\nおねがいや！§ほんまに、ほんまにお願いや！",{f:'normal'});
await Ta([0,.9,3.6],3,'さわって、|いっしょに おいのり しよう。§さわって、|一緒にお祈りしよう。',async i=>{sfx('ting',i*3);ojigi(['ginge','chatora'],.4,.25);await wait(.3);naoru(['ginge','chatora'],.4,.25);Ba(0,1.2,3.3,14)});
put('boss',0,2.3,0,0,.86);await H.stand(['boss']);sfx('sparkle');Ba(0,1.5,2.6,30);
await say('boss',"まいにち きてくれるなあ。\nその きもち、とどいたで。§毎日来てくれるなあ。\nその気持ち、届いたで。",{f:'happy'});
}},
{n:"かみさまの しゅくだい§神様の宿題",async f(){
await enter('taeb',[['boss',0,2.5,0,0,.9],['ginge',-1.5,3.1,.4,0,.8],['chatora',1.5,3.1,-.4,0,.8]]);
await Mo([B.ninniku(1.0,'yomo'),B.ninniku(1.0,'nin')],'さわって、|たべものを みてみよう。§さわって、|食べ物を見てみよう。',['よもぎ ひとたば。|ほろにがい。§よもぎ一束。|ほろ苦い。','にんにく 20つぶ。|つーんと からい！§にんにく20粒。|つーんと辛い！']);
await say('boss',"これだけ たべて、100にち\nひの ひかりを みたら あかん。§これだけ食べて、100日\n日の光を見たらあかん。",{f:'normal'});
await say('chatora',"ええっ、おにくは！？§ええっ、お肉は！？",{f:'shock'});
await say('boss',"ない。",{f:'flat'});
}},
{n:"まっくらな ほらあな§真っ暗な洞穴",async f(){
await enter('horaana',[['ginge',-1.1,2.9,.3,0,.84],['chatora',1.1,2.9,-.3,0,.84]]);
L9('yorK','#0c1020',.4);
await say('ginge',"もぐもぐ……。§もぐもぐ……。",{f:'normal'});
await say('chatora',"か、からい……。§か、辛い……。",{f:'sad'});
await Ta([-1.0,.7,3.6],4,'さわって、|ひとつぶずつ たべよう。§さわって、|一粒ずつ食べよう。',async i=>{sfx('mochi',i*2);c.chatora.face(['flat','sad','shock','sad'][i]);c.ginge.face('normal');hop('ginge',.08);Ba(-1.0,.9,3.4,8,['#fff8f0','#94b870'],.8)});
await read("なんにちも、なんにちも。\nくらやみの なかで\nたべつづけました。§何日も、何日も。\n暗闇の中で食べ続けました。");
}},
{n:"とびだした トラ§飛び出したトラ",async f(){
await enter('horaana',[['ginge',-1.2,2.8,.3,0,.84],['chatora',1.0,3.0,-.2,0,.84]]);
L9('yorK','#0c1020',.1);
await say('chatora',"もう あかん！ やきにくの\nゆめ みた！ でる！§もうあかん！焼き肉の\n夢見た！出る！",{f:'angry'});
await Ha('right',3,[1.0,.8,3.6],'ゆびを みぎへ はらって、|はしる トラを みおくろう。§指を右へ払って、|走るトラを見送ろう。',async i=>{sfx('step');await tween(.25,v=>c.chatora.root.position.x=1.0+.75*(i+v))});
await kieru('chatora');sfx('whoosh');
await say('ginge',"いっちゃった……。\nさみしいな。でも がんばる。§行っちゃった……。\nさみしいな。でもがんばる。",{f:'sad'});
await Os([-1.1,.8,3.5],2.0,'ながく おさえて、|クマの そばに いて あげよう。§長くおさえて、|クマのそばにいてあげよう。',v=>{c.ginge.tiltG.rotation.z=.05*S(v*12)});
await say('ginge',"……なんだか あったかい。§……なんだか温かい。",{f:'happy'});
}},
{n:"21にちめの あさ§21日目の朝",async f(){
await enter('horaana',[['ginge',0,2.8,0,0,.88]]);
const h=B.hikari(.9);add(h,0,0,2.5);h.tomosu(.01);await Hi('up',[0,1.0,3.4],'ゆびを うえへ うごかして、|ひかりを とどけよう！§指を上へ動かして、|光を届けよう！',v=>h.tomosu(v),{sfx:'sparkle',n:6});
sfx('chime');Ba(0,1.1,3.1,70);await kieru('ginge');await Aw('mike',0,2.8,0,.9);Ba(0,1.1,3.3,40,['#ffe27a','#fff','#f8b0c0']);
await say('mike',"あれ……？ てが、\nにんげんの てに なってる！§あれ……？手が、\n人間の手になってる！",{f:'wide'});
await read("クマは うつくしい\nひとに なりました。\nなまえは ウンニョです。§クマは美しい人になりました。\n名前はウンニョです。");
await say('mike',"トラさーん！ みてー！§トラさーん！見てー！",{f:'happy'});
await Aw('chatora',1.7,3.3,-.5,.74);
await say('chatora',"……もうちょいやったんか。\nまあ ええ。トラも\nかっこええし。§……もうちょいやったんか。\nまあええ。トラもかっこええし。",{f:'flat'});
}}]});

/* ── 第3章 ── */
NK.SHO({no:3,t:"タングンの くに§タングンの国",nm:{boss:"ファヌン",mike:"ウンニョ",hachi:"タングン",chatora:"トラ",tare:"むらびと§村人",cream:"むらびと§村人"},kigae:k=>{HM.kigae('boss','hwan',HM.IS.hwan);HM.kigae('mike','ungn',HM.IS.ungn);if([0,1,2,3].includes(k))HM.kigae('hachi','dang',HM.IS.dang);if([4,5].includes(k))HM.kigae('hachi','dangS',HM.IS.dangS);HM.kigae('chatora','tora',HM.IS.tora);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nウンニョは しんだんじゅの したで\nなにを いのった？§第1問。\nウンニョは神壇樹の下で\n何を祈った？",["こどもが ほしい§子どもが欲しい","トラに もどりたい§トラに戻りたい","そらを とびたい§空を飛びたい"],0,"せいかい！\nそして うまれたのが\nタングンだよ。§正解！\nそして生まれたのが\nタングンだよ。"],["だい2もん。\nタングンが つくった くにの\nなまえは？§第2問。\nタングンが作った国の\n名前は？",["にほん§日本","チョソン（朝鮮）","ギリシャ"],1,"せいかい！\n「朝が あざやか」と いう\nじを かくんだよ。§正解！\n「朝が鮮やか」という\n字を書くんだよ。"],["だい3もん。\nタングンは さいごに なにに\nなった？§第3問。\nタングンは最後に何に\nなった？",["さかな§魚","つき§月","やまの かみ§山の神"],2,"せいかい！\n1908さいまで いきたと\nかかれて いるよ。§正解！\n1908歳まで生きたと\n書かれているよ。"]],
R:{d:['タングンの　',['国','くに']],w:SHI,i:"ウンニョは こどもが ほしいと いのり、ファヌンは ひとの すがたに なって けっこんした。うまれた こが タングン・ワンゴム。ピョンヤンに みやこを おき、くにを「チョソン（朝鮮）」と なづけた。ながい ときの あと、やまの かみに なったと いう。§ウンニョは子どもが欲しいと祈り、ファヌンは人の姿になって結婚した。生まれた子がタングン・ワンゴム。ピョンヤンに都を置き、国を「チョソン（朝鮮）」と名づけた。長い時の後、山の神になったという。",k:"くにとは、わけあって なかよく くらす ための やくそく。§国とは、分け合って仲良く暮らすための約束。",s:KOTO,L:["タングンは「檀君」と かく。この くには、あとの じだいの くにと わけて「古朝鮮」と よばれる。§タングンは「檀君」と書く。この国は、後の時代の国と分けて「古朝鮮」と呼ばれる。","1500ねん くにを おさめ、1908さいで やまの かみに なったと かかれて いる。じっさいの としでは なく、しんわの かぞえかた。§1500年国を治め、1908歳で山の神になったと書かれている。実際の年ではなく、神話の数え方。","かんこくの 10がつ3かは「開天節」と いう しゅくじつ。タングンが くにを ひらいた ひと されて いる。§韓国の10月3日は「開天節」という祝日。タングンが国を開いた日とされている。"]},G:{n:"みやこを つくろう§都をつくろう"},P:[
{n:"ウンニョの ねがい§ウンニョの願い",async f(){
await enter('taeby',[['mike',0,2.8,0,0,.88]]);
await say('mike',"ともだちは できたけれど、\nかぞくが いないの。§友だちはできたけれど、\n家族がいないの。",{f:'sad'});
await say('mike',"どうか、こどもを\nさずけて ください。§どうか、子どもを\n授けてください。",{f:'normal'});
const H9=[-1.2,-.6,0,.6,1.2].map((x,i)=>{const o=B.hoshi9(.10);add(o,x,2.6+.2*Co(x*2),2.0);return o});
await Ta([0,1.0,3.4],5,'さわって、|ねがいを ほしに とどけよう。§さわって、|願いを星に届けよう。',async i=>{sfx('ting',i*2);H9[i].tomosu(1);Ba(H9[i].position.x,2.6,2.2,12,['#ffe890','#fff'])});
await Aw('boss',1.3,2.7,-.4,.88);Ba(1.3,1.2,3,30);
await say('boss',"ずっと きいとったで。\nわいと、かぞくに ならへん？§ずっと聞いとったで。\nわいと、家族にならへん？",{f:'happy'});
}},
{n:"あかちゃん、うまれた§赤ちゃん、生まれた",async f(){
await enter('taeb',[['boss',-1.2,2.8,.3,0,.86],['mike',1.2,2.8,-.3,0,.86]]);
const a=B.akago(1.0,'#2a2228','#fff','#f0dca8');await De(a,0,.05,3.3,1.0);
await Ta([0,.6,3.7],3,'さわって、|あかちゃんを あやそう。§さわって、|赤ちゃんをあやそう。',async i=>{sfx(['nyan','ting','nyan'][i],i*3);await tween(.3,v=>a.rotation.z=.18*S(v*PI*2));Ba(0,.9,3.4,12,['#f8b0c0','#fff'])});
await say('mike',"この\nこは「タングン・ワンゴム」。\nきの なまえを もらったのよ。§この子は「タングン・ワンゴム」。\n木の名前をもらったのよ。",{f:'happy'});
await say('boss',"……ミルクに にんにくは\nいれたら あかんで。§……ミルクににんにくは\n入れたらあかんで。",{f:'flat'});
}},
{n:"くにの なまえ§国の名前",async f(){
await enter('maul',[['hachi',0,2.6,0,0,.9],['tare',-1.6,3.1,.4,0,.76],['cream',1.6,3.1,-.4,0,.76]]);
await read("おおきくなった タングンは、\nみんなの おうに なりました。§大きくなったタングンは、\nみんなの王になりました。");
const A=[-1.5,0,1.5].map((x,i)=>{const o=B.ieK(i===1?.85:.6);add(o,x,.03,1.55);o.scale.setScalar(.01);return o});
await Ta([0,1.0,3.4],3,'さわって、|ピョンヤンに みやこを たてよう！§さわって、|ピョンヤンに都を建てよう！',async i=>{sfx('mochi');const o=A[[1,0,2][i]];await tween(.4,v=>o.scale.setScalar(.01+(i?.6:.85)*v),'back');Ba(o.position.x,.9,2.0,22)});
await say('hachi',"くにの なまえは「チョソン」！\nあさが あざやかな くに！§国の名前は「チョソン」！\n朝が鮮やかな国！",{f:'happy'});
}},
{n:"なかよくの きまり§仲良くの決まり",async f(){
await enter('maul',[['hachi',0,2.7,0,0,.9],['tare',-1.5,3.1,.4,0,.78],['cream',1.5,3.1,-.4,0,.78]]);
await say('tare',"ぼくの おいもだ！§ぼくのおいもだ！",{f:'angry'});
await say('cream',"わたしのよ！",{f:'angry'});
const o=B.imo9(1.0,3);add(o,0,.03,3.7);
await Hi('left',[0,.5,3.9],'ゆびを ひだりへ うごかして、|おいもを わけよう。§指を左へ動かして、|おいもを分けよう。',v=>{o.position.x=-.9*v;o.rotation.y=v*2},{sfx:'soft',n:3});
await say('hachi',"はんぶんこ。それと、\nのこった 1ぽんは……。§半分こ。それと、\n残った1本は……。",{f:'normal'});
await say('hachi',"くにの きまりは ひとつ。\n「ひろく ひとの\nやくに たつ」。§国の決まりは一つ。\n「広く人の役に立つ」。",{f:'normal'});
await say('hachi',"ぼくが いただき！ じゃなくて、\nつぎに きた ひとの ぶん。§ぼくがいただき！じゃなくて、\n次に来た人の分。",{f:'flat'});
}},
{n:"やまの かみさま§山の神様",async f(){
await enter('taeby',[['hachi',0,2.7,0,0,.9],['chatora',1.5,3.1,-.4,0,.8]]);
await read("ながい ながい ときが\nたちました。§長い長い時が\nたちました。");
await say('hachi',"そろそろ、やまに\nかえろうかの。§そろそろ、山に帰ろうかの。",{f:'normal'});
await say('chatora',"おっ、やっと きたか。\nやまは ええとこやで。§おっ、やっと来たか。\n山はええとこやで。",{f:'happy'});
const h=B.hikari(.9,'#c8f0a8');add(h,0,0,2.4);h.tomosu(.01);await Os([0,1.0,3.3],2.2,'ながく おさえて、|タングンを おくろう。§長くおさえて、|タングンを送ろう。',v=>h.tomosu(v));
sfx('chime');Ba(0,1.2,3,50,['#c8f0a8','#fff','#ffe27a']);
await read("タングンは やまの かみに なり、\nいまも くにを みまもって います。§タングンは山の神になり、\n今も国を見守っています。");
await say('chatora',"……で、やきにく ある？§……で、焼き肉ある？",{f:'flat'});
}}]});

/* ── 第4章 ── */
NK.SHO({no:4,t:"きんの カエルの おうじ§金のカエルの王子",nm:{kuro:"ヘブル おう§ヘブル王",tare:"クムワ",gin:"けらい§家来",kijishiro:"アランブル"},kigae:k=>{HM.kigae('kuro','ouB',HM.IS.ouB);HM.kigae('tare','kinka',HM.IS.kinka);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('kijishiro','keraC',HM.IS.keraC);},music:MU,Q:[["だい1もん。\nヘブル おうは なぜ\nかなしかった？§第1問。\nヘブル王はなぜ\n悲しかった？",["こどもが いなかった§子どもがいなかった","おかねが なかった§お金がなかった","あめが ふらなかった§雨が降らなかった"],0,"せいかい！\nやまや かわに\nおいのりしたんだ。§正解！\n山や川に\nお祈りしたんだ。"],["だい2もん。\nうまは なにを みて\nなみだを ながした？§第2問。\n馬は何を見て\n涙を流した？",["にんじん","おおきな いし§大きな石","おつきさま§お月様"],1,"せいかい！\nしたに だれか いるよ、と\nおしえたのかもね。§正解！\n下にだれかいるよ、と\n教えたのかもね。"],["だい3もん。\nいしの したに いた こは、\nなにに にて いた？§第3問。\n石の下にいた子は、\n何に似ていた？",["きんいろの カエル§金色のカエル","あおい とり§青い鳥","しろい ウサギ§白いウサギ"],0,"せいかい！\nだから「クムワ（金蛙）」と\nいう なまえなんだ。§正解！\nだから「クムワ（金蛙）」と\nいう名前なんだ。"]],
R:{d:[['金','きん'],'の　カエルの　',['王子','おうじ']],w:SHI,i:"きたの くに プヨの おう ヘブルは、こどもが いなかった。たびの とちゅう、うまが おおきな いしを みて なみだを ながす。いしの したには、きんいろの カエルのような こが いた。クムワと なづけて そだて、くにを ひがしへ うつした。§北の国プヨの王ヘブルは、子どもがいなかった。旅の途中、馬が大きな石を見て涙を流す。石の下には、金色のカエルのような子がいた。クムワと名づけて育て、国を東へ移した。",k:"さみしい たびの とちゅうにも、おもいがけない であいが ある。§寂しい旅の途中にも、思いがけない出会いがある。",s:KOTO,L:["プヨは「扶余」と かく、いまの ちゅうごくの とうほくぶに あった くに。ほんとうに あった くにで、ちゅうごくの れきしの ほんにも でて くる。§プヨは「扶余」と書く、今の中国の東北部にあった国。本当にあった国で、中国の歴史の本にも出てくる。","けらいの アランブルの ゆめに てんの かみが あらわれ、「ひがしの うみべの カソプウォンへ うつれ」と つげた。§家来のアランブルの夢に天の神が現れ、「東の海辺のカソプウォンへ移れ」と告げた。","カエルは たくさん たまごを うむので、ゆたかさの しるしと された。§カエルはたくさん卵を産むので、豊かさのしるしとされた。"]},G:{n:"カエルを さがせ§カエルを探せ"},P:[
{n:"さみしい おしろ§さみしいお城",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['gin',-1.6,3.0,.4,0,.8]]);
await say('kuro',"おしろは ひろいが、\nしずかすぎるのう。§お城は広いが、\n静かすぎるのう。",{f:'sad'});
await say('gin',"こどもの わらいごえが\nほしいですな。§子どもの笑い声が\n欲しいですな。",{f:'normal'});
await Hi('left',[0,1.0,3.5],'ゆびを ひだりへ うごかして、|たからばこを あけよう。§指を左へ動かして、|宝箱を開けよう。',v=>{},{sfx:'creak',n:3});
await say('kuro',"……きのうの せんべいしか\nはいっておらん。§……昨日のせんべいしか\n入っておらん。",{f:'flat'});
await say('kuro',"よし、やまと かわに\nおいのりに いこう。§よし、山と川に\nお祈りに行こう。",{f:'normal'});
}},
{n:"なみだの うま§涙の馬",async f(){
await enter('gang',[['kuro',-1.9,3.2,.5,0,.78]]);
const u=B.uma(1.0);add(u,-.3,.03,2.7);const s=B.iwa9(1.5,'#9a948c');add(s,1.5,.03,2.7);
await read("おおきな いけの そばで、\nうまが ぴたりと とまりました。§大きな池のそばで、\n馬がぴたりと止まりました。");
await say('kuro',"おや、どうした？§おや、どうした？",{f:'wide'});
await Ta([.1,1.1,3.2],3,'うまを なでて あげよう。§馬をなでてあげよう。',async i=>{sfx('soft');Ba(.25,1.2,3.0,6,['#8ad0f8','#d0f0ff'],.6);await wait(.3)});
await read("うまは いしを みつめて、\nぽろぽろ なみだを こぼします。§馬は石を見つめて、\nぽろぽろ涙をこぼします。");
await say('kuro',"この いしに、なにか あるな。§この石に、何かあるな。",{f:'normal'});
}},
{n:"いしの した§石の下",async f(){
await enter('gang',[['kuro',-1.7,2.9,.4,0,.82],['gin',1.8,3.1,-.4,0,.78]]);
const s=B.iwa9(1.6,'#9a948c');add(s,0,.03,2.8);const k=B.hikari(.5,'#ffe890');add(k,0,0,2.6);k.tomosu(.01);
await Ha('right',3,[0,.8,3.5],'ゆびを みぎへ はらって、|いしを ころがそう！§指を右へ払って、|石を転がそう！',async i=>{sfx('gon');await tween(.35,v=>{s.position.x=.45*(i+v);s.rotation.z=-.5*(i+v)});k.tomosu((i+1)/3)});
await Aw('tare',0,2.8,0,.56);sfx('chime');Ba(0,.8,3.1,50,['#ffe060','#fff']);
await say('tare',"ケロ！",{f:'happy'});
await say('kuro',"き、きんいろの……\nカエル！？§き、金色の……\nカエル！？",{f:'shock'});
await say('tare',"こどもだよ。\nカエルっぽい だけ。§子どもだよ。\nカエルっぽいだけ。",{f:'flat'});
}},
{n:"クムワ、と なづける§クムワ、と名づける",async f(){
await enter('kung',[['kuro',-1.0,2.7,.3,0,.9],['tare',1.0,3.0,-.3,0,.62]]);
await say('kuro',"てんが くださった こじゃ！\nなまえは クムワ！§天がくださった子じゃ！\n名前はクムワ！",{f:'happy'});
await Ka(['金','蛙'],'さわって、|じの いみを しろう。§さわって、|字の意味を知ろう。',['「クム」。|きんの こと。§「クム」。|金のこと。','「ワ」。|カエルの こと。§「ワ」。|カエルのこと。']);
await say('tare',"ぼく、ジャンプが\nとくいなんだ！§ぼく、ジャンプが得意なんだ！",{f:'happy'});
await Hi('up',[1.0,1.0,3.5],'ゆびを うえへ うごかして、|クムワと ジャンプ！§指を上へ動かして、|クムワとジャンプ！',v=>{c.tare.root.position.y=1.4*Math.abs(S(v*PI*2.5))},{sfx:'pop',n:5});
c.tare.root.position.y=0;
await say('kuro',"わっはっは！ おしろが\nにぎやかに なったわい。§わっはっは！お城が\nにぎやかになったわい。",{f:'happy'});
}},
{n:"ひがしの うみへ§東の海へ",async f(){
await enter('bada',[['kijishiro',-1.4,2.9,.3,0,.82],['kuro',0,2.7,0,0,.88],['tare',1.4,3.1,-.3,0,.62]]);
await say('kijishiro',"ゆめに てんの かみが でました。\n「ひがしの うみべへ\nうつれ」と。§夢に天の神が出ました。\n「東の海辺へ移れ」と。",{f:'normal'});
await say('kuro',"うむ。つちも よく こえておる。§うむ。土もよく肥えておる。",{f:'normal'});
const A=[-1.6,1.6].map(x=>{const o=B.ieK(.6);add(o,x,.03,1.6);o.scale.setScalar(.01);return o});await Ta([0,1.0,3.4],2,'さわって、|あたらしい みやこを たてよう。§さわって、|新しい都を建てよう。',async i=>{sfx('mochi');await tween(.35,v=>A[i].scale.setScalar(.01+.6*v),'back');Ba(A[i].position.x,.9,2,20)});
await read("くには「ひがしの プヨ」と よばれ、\nやがて クムワが おうに なります。§国は「東のプヨ」と呼ばれ、\nやがてクムワが王になります。");
await say('tare',"あめの ひは\nおやすみに しよう！§雨の日はお休みにしよう！",{f:'happy'});
await say('kuro',"……おまえが およぎたい\nだけじゃろ。§……お前が泳ぎたいだけじゃろ。",{f:'flat'});
}}]});

/* ── 第5章 ── */
NK.SHO({no:5,t:"ひかりと おおきな たまご§光と大きな卵",nm:{siam:"ユファ",tare:"クムワおう§クムワ王",kinme:"ヘモス",gin:"けらい§家来",abi:"チュモン"},kigae:k=>{HM.kigae('siam','yuha',HM.IS.yuha);HM.kigae('tare','kinka',HM.IS.kinka);HM.kigae('kinme','hwanC',HM.IS.hwanC);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('abi','jumo',HM.IS.jumo);},music:MU,Q:[["だい1もん。\nユファは だれの むすめ？§第1問。\nユファはだれの娘？",["かわの かみ§川の神","やまの かみ§山の神","パンやさん§パン屋さん"],0,"せいかい！\nかわの かみ\nハベクの むすめだよ。§正解！\n川の神\nハベクの娘だよ。"],["だい2もん。\nユファを おいかけたのは\nなに？§第2問。\nユファを追いかけたのは\n何？",["オオカミ","ひの ひかり§日の光","かぜ§風"],1,"せいかい！\nにげても にげても、\nついて きたんだ。§正解！\n逃げても逃げても、\nついてきたんだ。"],["だい3もん。\nたまごを みた どうぶつたちは\nどうした？§第3問。\n卵を見た動物たちは\nどうした？",["たべた§食べた","にげた§逃げた","まもって あたためた§守って温めた"],2,"せいかい！\nうしも うまも よけて、\nとりは はねで つつんだよ。§正解！\n牛も馬もよけて、\n鳥は羽で包んだよ。"]],
R:{d:[['光','ひかり'],'と　',['大','おお'],'きな　',['卵','たまご']],w:SHI,i:"かわの かみの むすめ ユファは、てんの かみの こと なのる ヘモスに であうが、ひとりに なって しまう。クムワおうが むかえた へやで、ひの ひかりが ユファを てらし、おおきな たまごが うまれた。どうぶつが まもった たまごから、おとこのこが でて くる。§川の神の娘ユファは、天の神の子と名乗るヘモスに出会うが、一人になってしまう。クムワ王が迎えた部屋で、日の光がユファを照らし、大きな卵が生まれた。動物が守った卵から、男の子が出てくる。",k:"ちいさな いのちを、みんなで まもった。§小さな命を、みんなで守った。",s:KOTO,L:["たまごは「五升」くらいの おおきさと かかれて いる。§卵は「五升」くらいの大きさと書かれている。","ユファは「柳花」と かく。やなぎの はなと いう いみ。§ユファは「柳花」と書く。柳の花という意味。","おうが たまごから うまれる はなしは、この ほんに いくつも でて くる。とりや たいようを たいせつに した しるしと かんがえられて いる。§王が卵から生まれる話は、この本にいくつも出てくる。鳥や太陽を大切にしたしるしと考えられている。"]},G:{n:"たまごを あたためよう§卵を温めよう"},P:[
{n:"やなぎの かわべ§柳の川辺",async f(){
await enter('gang',[['siam',-1.1,2.9,.3,0,.86],['kinme',1.2,2.7,-.3,0,.9]]);
await say('siam',"かわの そとは、\nはなが いっぱいね。§川の外は、\n花がいっぱいね。",{f:'happy'});
await say('kinme',"わたしは ヘモス。\nてんから きた ものです。§わたしはヘモス。\n天から来た者です。",{f:'normal'});
await Mo([B.hana7(1),B.hana7(1,'#f8d060'),B.hana7(1,'#a8b8f8')],'さわって、|はなを つもう。§さわって、|花をつもう。',['あかい はな。§赤い花。','きいろい はな。§黄色い花。','あおい はな。§青い花。']);
await read("でも ヘモスは、ある ひ\nそらへ かえって しまいました。§でもヘモスは、ある日\n空へ帰ってしまいました。");
await kieru('kinme');sfx('whoosh');
await say('siam',"……さよならも いわないで。§……さよならも言わないで。",{f:'sad'});
}},
{n:"クムワおうの おしろ§クムワ王のお城",async f(){
await enter('kung',[['tare',0,2.6,0,0,.72],['siam',1.5,3.0,-.4,0,.84]]);
await say('siam',"ちちに おこられて、\nかえる ところが ないのです。§父に怒られて、\n帰る所がないのです。",{f:'sad'});
await say('tare',"それは こまったね。\nへやなら たくさん あるよ。§それは困ったね。\n部屋ならたくさんあるよ。",{f:'normal'});
await say('siam',"ありがとう ございます。§ありがとうございます。",{f:'happy'});
await say('tare',"あさは ぼくの うたで\nめざめて もらうけど。ケロ。§朝はぼくの歌で\n目覚めてもらうけど。ケロ。",{f:'flat'});
}},
{n:"おいかける ひかり§追いかける光",async f(){
await enter('kungy',[['siam',0,2.8,0,0,.88]]);
const h=B.hikari(.7);add(h,0,0,2.6);h.tomosu(1);
await say('siam',"まどから ひの ひかりが……。§窓から日の光が……。",{f:'wide'});
await Ha('left',3,[0,1.0,3.5],'ゆびを ひだりへ はらって、|ひかりを よけて みよう。§指を左へ払って、|光をよけてみよう。',async i=>{const x0=c.siam.root.position.x,x1=[-.9,.9,0][i];sfx('whoosh');await tween(.3,v=>c.siam.root.position.x=mix(x0,x1,v));await tween(.35,v=>h.position.x=mix(x0,x1,v));sfx('ting')});
await say('siam',"ついて くる……。§ついてくる……。",{f:'flat'});
sfx('chime');Ba(0,1.2,3.1,40,['#fff0a8','#fff']);
await read("ひかりは、やさしく\nユファを つつみました。§光は、優しく\nユファを包みました。");
}},
{n:"どうぶつたちと たまご§動物たちと卵",async f(){
await enter('supl',[['gin',-1.9,3.1,.5,0,.76]]);
await read("やがて うまれたのは、\nおおきな たまごでした。§やがて生まれたのは、\n大きな卵でした。");
const e=await De(B.tamago(.85),0,.05,2.9,.85);
await say('gin',"ひとが たまごを！？\nふしぎすぎる。のはらへ\nおこう。§人が卵を！？\n不思議すぎる。野原へ置こう。",{f:'shock'});
await Mo([B.ushi8(.62),B.uma(.62),B.suzume(1.3)],'さわって、|だれが くるか みてみよう。§さわって、|だれが来るか見てみよう。',['うしは そっと よけて とおった。§牛はそっとよけて通った。','うまも ふまない ように あるいた。§馬も踏まないように歩いた。','とりは はねで あたためた。§鳥は羽で温めた。']);
await say('gin',"みんなが まもって いる……。\nおかあさんに かえそう。§みんなが守っている……。\nお母さんに返そう。",{f:'wide'});
}},
{n:"パカッ！",async f(){
await enter('kung',[['siam',-1.3,2.9,.4,0,.84]]);
const e=B.tamago(1.0);add(e,.3,.05,2.9);
await say('siam',"さむく ないように、\nぬのを かけましょうね。§寒くないように、\n布をかけましょうね。",{f:'happy'});
await Ta([.3,.8,3.6],4,'さわって、|たまごを おうえんしよう！§さわって、|卵を応援しよう！',async i=>{sfx('gon',i*3);await tween(.25,v=>e.rotation.z=.16*S(v*PI*2));Ba(.3,.9,3.3,8,['#fff4d8'])});
sfx('pop');await tween(.45,v=>e.waru(v),'back');await Aw('abi',.3,3.05,0,.60);Ba(.3,1.0,3.3,60);
await say('abi',"こんにちは！ おなか すいた！§こんにちは！お腹すいた！",{f:'happy'});
await say('siam',"まあ……。なんて\nげんきな おとこのこ。§まあ……。なんて\n元気な男の子。",{f:'happy'});
}}]});

/* ── 第6章 ── */
NK.SHO({no:6,t:"ゆみの めいじん チュモン§弓の名人チュモン",nm:{abi:"チュモン",siam:"ユファ",tare:"クムワおう§クムワ王",chatora:"テソ",saba:"おうじ§王子",kijishiro:"オイ"},kigae:k=>{HM.kigae('abi','jumo',HM.IS.jumo);HM.kigae('siam','yuha',HM.IS.yuha);HM.kigae('tare','kinka',HM.IS.kinka);HM.kigae('chatora','keraB',HM.IS.keraB);HM.kigae('saba','keraA',HM.IS.keraA);HM.kigae('kijishiro','keraC',HM.IS.keraC);},music:MU,Q:[["だい1もん。\n「チュモン」は どんな いみ？§第1問。\n「チュモン」はどんな意味？",["ゆみが じょうずな ひと§弓が上手な人","よく ねる ひと§よく寝る人","せが たかい ひと§背が高い人"],0,"せいかい！\nプヨでは そう\nよんだんだって。§正解！\nプヨではそう\n呼んだんだって。"],["だい2もん。\nチュモンは なにの せわを\nさせられた？§第2問。\nチュモンは何の世話を\nさせられた？",["さかな§魚","うま§馬","はな§花"],1,"せいかい！\nどの うまが はやいか、\nよく みて いたんだ。§正解！\nどの馬が速いか、\nよく見ていたんだ。"],["だい3もん。\nチュモンは はやい うまを\nどう した？§第3問。\nチュモンは速い馬を\nどうした？",["えさを へらして\nやせさせた§えさを減らして\nやせさせた","きんいろに ぬった§金色に塗った","おうじに あげた§王子にあげた"],0,"せいかい！\nやせた うまを\nもらう ためだったんだ。§正解！\nやせた馬を\nもらうためだったんだ。"]],
R:{d:[['弓','ゆみ'],'の　',['名人','めいじん'],'　チュモン'],w:SHI,i:"おとこのこは 7さいで じぶんの ゆみを つくり、ひゃくぱつ ひゃくちゅう。「チュモン」と よばれた。7にんの おうじは ねたみ、おうは うまの せわを させる。チュモンは よい うまを わざと やせさせ、じぶんの うまに した。§男の子は7歳で自分の弓を作り、百発百中。「チュモン」と呼ばれた。7人の王子はねたみ、王は馬の世話をさせる。チュモンはよい馬をわざとやせさせ、自分の馬にした。",k:"ねたまれても、うでと ちえを みがけば みちは ひらける。§ねたまれても、腕と知恵を磨けば道は開ける。",s:KOTO,L:["チュモンは「朱蒙」と かく。のちの「トンミョン（東明）せいおう」。§チュモンは「朱蒙」と書く。のちの「トンミョン（東明）聖王」。","クムワおうの こは 7にん。いちばん うえが テソ。§クムワ王の子は7人。いちばん上がテソ。","この くにの おはかの かべには、うまに のって ゆみを いる ひとの えが のこって いる。§この国のお墓の壁には、馬に乗って弓を射る人の絵が残っている。"]},G:{n:"ゆみの めいじん§弓の名人"},P:[
{n:"7さいの ゆみ§7歳の弓",async f(){
await enter('supl',[['abi',-1.0,2.9,.3,0,.78],['siam',1.5,3.0,-.4,0,.82]]);
await say('abi',"おかあさん、ぼくが つくった\nゆみだよ！§お母さん、ぼくが作った\n弓だよ！",{f:'happy'});
const M9=[[-.3,1.6],[.5,2.3],[1.3,1.7]].map(([x,y],i)=>{const o=B.tateN(.7,['#c8402e','#3a6ab0','#4a8a4a'][i]);add(o,x,y,1.6);return o});
await ks(M9,'さわって、|まとを ねらおう！（あと {n}つ）§さわって、|的をねらおう！（あと{n}つ）'.replaceAll('|','\n'),async p=>{const o=p.o,a=B.ya9(.8);add(a,-1.0,1.0,3.0);sfx('whoosh');await fly(a,o.position.x,o.position.y+.3,1.8,.35,.2);a.visible=false;sfx('ting',p.i*3);Ba(o.position.x,o.position.y+.3,2,20);await tween(.25,v=>o.rotation.z=.4*S(v*PI*2))});
await say('siam',"ぜんぶ まんなか……！§全部真ん中……！",{f:'wide'});
await read("ひとびとは「ゆみの めいじん」、\nチュモンと よびました。§人々は「弓の名人」、\nチュモンと呼びました。");
}},
{n:"やきもちの おうじ§やきもちの王子",async f(){
await enter('kung',[['tare',0,2.5,0,0,.7],['chatora',-1.5,3.0,.4,0,.84],['saba',1.5,3.0,-.4,0,.82]]);
await say('chatora',"とうちゃん、あいつ\nでかい かおや！\nほって おいたら えらいことに！§とうちゃん、あいつでかい顔や！\n放っておいたらえらいことに！",{f:'angry'});
await say('saba',"……はなしも ぜんぶ\nあたるんです。\nあさごはんの よそうまで。§……話も全部当たるんです。\n朝ごはんの予想まで。",{f:'flat'});
await say('tare',"うーん……。じゃあ、\nうまの せわを して もらおう。§うーん……。じゃあ、\n馬の世話をしてもらおう。",{f:'normal'});
await Ta([0,.9,3.6],2,'さわって、|おうじを なだめよう。§さわって、|王子をなだめよう。',async i=>{sfx('soft');c[['chatora','saba'][i]].face('flat');hop(['chatora','saba'][i],.1)});
}},
{n:"うまごや§馬小屋",async f(){
await enter('maul',[['abi',0,2.6,0,0,.84]]);
const A=[B.uma(.8),B.uma(.8),B.uma(.8)];A.forEach((o,i)=>add(o,-1.7+1.7*i,.03,3.5));
await say('abi',"いちばん はやい うまは……。§いちばん速い馬は……。",{f:'normal'});
await ks(A,'さわって、うまの|あしを みてみよう。（あと {n}とう）§さわって、馬の|足を見てみよう。（あと{n}頭）'.replaceAll('|','\n'),async p=>{sfx('step');await tween(.4,v=>p.o.position.y=.03+.16*Math.abs(S(v*PI*(p.i===1?4:1))));await read(br(['ゆっくり、のんびり。','ぱっ！ いちばん はやい！§ぱっ！いちばん速い！','ねむくて あくび。§眠くてあくび。'][p.i]))});
await say('abi',"まんなかの うま、きみだ！§真ん中の馬、きみだ！",{f:'happy'});
await say('abi',"ごめんね、しばらく\nごはんは すこしだけ。§ごめんね、しばらく\nご飯は少しだけ。",{f:'flat'});
}},
{n:"ちえくらべ§知恵くらべ",async f(){
await enter('maul',[['tare',-1.4,2.8,.4,0,.70],['abi',1.4,2.8,-.4,0,.84],['chatora',-2.1,3.5,.5,0,.72]]);
const A=[B.uma(.9),B.uma(.62)];add(A[0],-.55,.03,2.6);add(A[1],.65,.03,3.4);
await say('tare',"ふとった うまは ぼくが のる。\nやせた うまは\nチュモンに あげる。§太った馬はぼくが乗る。\nやせた馬はチュモンにあげる。",{f:'happy'});
await say('abi',"ありがとう ございます！§ありがとうございます！",{f:'happy'});
await say('chatora',"ぷぷっ、がりがりの うまやん。§ぷぷっ、がりがりの馬やん。",{f:'flat'});
await Hi('up',[.65,.9,3.7],'ゆびを うえへ うごかして、|ごはんを たっぷり あげよう！§指を上へ動かして、|ご飯をたっぷりあげよう！',v=>A[1].scale.setScalar(.62+.50*v),{sfx:'mochi',n:5});
sfx('chime');Ba(.65,1.2,3.5,40);
await say('chatora',"えっ……いちばん かっこええ！§えっ……いちばんかっこええ！",{f:'shock'});
}},
{n:"おかあさんの ことば§お母さんの言葉",async f(){
await enter('gangy',[['siam',-1.1,2.8,.3,0,.86],['abi',1.1,2.8,-.3,0,.84]]);
await say('siam',"おうじたちが、あなたを\nねらって います。§王子たちが、あなたを\nねらっています。",{f:'sad'});
await say('siam',"とおくへ おいきなさい。\nあなたなら、くにが\nつくれます。§遠くへお行きなさい。\nあなたなら、国が作れます。",{f:'normal'});
await Os([0,1.0,3.4],2.0,'ながく おさえて、|おわかれの ハグ。§長くおさえて、|お別れのハグ。',v=>{c.siam.root.position.x=-1.1+.6*Math.min(1,v*1.5);c.abi.root.position.x=1.1-.6*Math.min(1,v*1.5)});
await say('abi',"おかあさん……。§お母さん……。",{f:'sad'});
await say('abi',"ぜったい、りっぱに\nなるからね！§絶対、立派になるからね！",{f:'angry'});
koe8('kijishiro',1.9,3.6);
await say('kijishiro',"チュモンさま、いそぎましょう！§チュモン様、急ぎましょう！",{f:'normal'});
}}]});

/* ── 第7章 ── */
NK.SHO({no:7,t:"さかなと カメの はし§魚とカメの橋",nm:{abi:"チュモン",kijishiro:"オイ",cream:"マリ",lilac:"ヒョッポ",chatora:"テソ",saba:"おうじ§王子",gin:"かわの こえ§川の声"},kigae:k=>{HM.kigae('abi','jumo',HM.IS.jumo);HM.kigae('kijishiro','keraC',HM.IS.keraC);HM.kigae('cream','keraA',HM.IS.keraA);HM.kigae('lilac','keraA',HM.IS.keraA);HM.kigae('chatora','keraB',HM.IS.keraB);HM.kigae('saba','keraA',HM.IS.keraA);HM.kigae('gin','ryuO',HM.IS.ryuO);},music:MU,Q:[["だい1もん。\nチュモンと いっしょに にげた\nともだちは なんにん？§第1問。\nチュモンと一緒に逃げた\n友だちは何人？",["ひとり§一人","さんにん§三人","ひゃくにん§百人"],1,"せいかい！\nオイ、マリ、ヒョッポの\n三にんだよ。§正解！\nオイ、マリ、ヒョッポの\n三人だよ。"],["だい2もん。\nチュモンは かわに なんと\nいった？§第2問。\nチュモンは川に何と\n言った？",["おなか すいた§お腹すいた","わたしは てんの かみの こ§わたしは天の神の子","さむいから はいらない§寒いから入らない"],1,"せいかい！\n「かわの かみの まご」とも\nいったんだよ。§正解！\n「川の神の孫」とも\n言ったんだよ。"],["だい3もん。\nはしを つくったのは だれ？§第3問。\n橋を作ったのはだれ？",["さかなと カメ§魚とカメ","だいくさん§大工さん","とりたち§鳥たち"],0,"せいかい！\nわたりおわると、\nさっと きえたんだ。§正解！\n渡り終わると、\nさっと消えたんだ。"]],
R:{d:[['魚','さかな'],'と　カメの　',['橋','はし']],w:SHI,i:"チュモンは 三にんの ともだちと にげる。おおきな かわに ゆくてを ふさがれ、「わたしは てんの かみの こ、かわの かみの まごだ」と いうと、さかなと カメが あつまって はしに なった。わたりおわると はしは きえ、おっては わたれなかった。§チュモンは三人の友だちと逃げる。大きな川に行く手をふさがれ、「わたしは天の神の子、川の神の孫だ」と言うと、魚とカメが集まって橋になった。渡り終わると橋は消え、追っ手は渡れなかった。",k:"こまった ときは、こころから たすけを もとめて いい。§困った時は、心から助けを求めていい。",s:KOTO,L:["この かわは「オムス（淹水）」と かかれて いるが、いまの どこかは はっきり わかって いない。§この川は「オムス（淹水）」と書かれているが、今のどこかははっきり分かっていない。","かわの そこの いきものが はしに なる はなしは、ちゅうごくの ふるい ほんにも のこって いる。§川の生き物が橋になる話は、中国の古い本にも残っている。","おかあさんの ユファが かわの かみの むすめなので、チュモンは かわの かみの まごに なる。§お母さんのユファが川の神の娘なので、チュモンは川の神の孫になる。"]},G:{n:"カメの はしを わたれ§カメの橋をわたれ"},P:[
{n:"まよなかの しゅっぱつ§真夜中の出発",async f(){
await enter('mauly',[['abi',0,2.8,0,0,.84],['kijishiro',-1.5,3.0,.3,0,.76],['cream',1.4,3.0,-.3,0,.74],['lilac',2.2,3.4,-.4,0,.70]]);
await say('abi',"オイ、マリ、ヒョッポ。\nしずかに いこう。§オイ、マリ、ヒョッポ。\n静かに行こう。",{f:'normal'});
await Hi('right',[0,.8,3.6],'ゆびを みぎへ ゆっくり。|そーっと、そーっと。§指を右へゆっくり。|そーっと、そーっと。',v=>{for(const[n,x]of[['abi',0],['kijishiro',-1.5],['cream',1.4],['lilac',2.2]])c[n].root.position.x=x+.35*v},{sfx:'step',n:6,len:.5});
await say('lilac',"くしゅん！！",{f:'shock'});
await say('abi',"……いま、いちばん おおきい\nくしゃみだったね。§……今、いちばん大きい\nくしゃみだったね。",{f:'flat'});
koe8('chatora',-1.9,3.6);
await say('chatora',"どこや！ まてー！§どこや！待てー！",{f:'angry',k:'big'});
}},
{n:"ゆくてを ふさぐ かわ§行く手をふさぐ川",async f(){
await enter('gangy',[['abi',0,2.8,0,0,.86],['kijishiro',-1.5,3.1,.3,0,.74],['cream',1.5,3.1,-.3,0,.74]]);
await say('kijishiro',"かわだ！ ふねも はしも ない！§川だ！船も橋もない！",{f:'shock'});
await say('cream',"もう おいつかれちゃう……。§もう追いつかれちゃう……。",{f:'sad'});
await Ta([0,1.0,3.5],3,'さわって、|うしろを みてみよう。§さわって、|後ろを見てみよう。',async i=>{sfx('step',i*2);await shot({x:0,y:1.5-.02*i,z:2.5,w:5.2,h:4.3,pitch:.18,yaw:.10*[1,-1,0][i]},.3);const h=me(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:'#ffb040'}),new T.Group(),0,0,0).parent;add(h,-1.6+i*1.5,2.0,.9)});
await read("うしろから、たいまつの ひが\nちかづいて きます。§後ろから、たいまつの火が\n近づいてきます。");
}},
{n:"てんと かわの こ§天と川の子",async f(){
await enter('gangy',[['abi',0,2.7,0,0,.92]]);
await say('abi',"わたしは てんの かみの こ！\nかわの かみの まご！§わたしは天の神の子！\n川の神の孫！",{f:'angry'});
await Os([0,1.1,3.4],2.0,'ながく おさえて、|かわに よびかけよう。§長くおさえて、|川に呼びかけよう。',v=>{if(Math.random()<.25)Ba(rnd(-1.5,1.5),.8,2.0,5,['#a8d8ff','#fff'],1)});
await say('abi',"どうか、みちを ください！§どうか、道をください！",{f:'normal'});
sfx('splash');splash(0,2.0,1);splash(-1.2,1.9,.8);splash(1.2,1.9,.8);
koe8('gin',0,2.3);
await say('gin',"まごの たのみじゃ。みなの\nもの、あつまれい！§孫の頼みじゃ。皆の者、集まれい！",{f:'normal',k:'big'});
}},
{n:"カメの はし、さかなの はし§カメの橋、魚の橋",async f(){
await enter('kawamy',[['abi',-2.2,3.0,.6,0,.78]]);
const K=[-1.3,-.45,.40,1.25,2.1].map((x,i)=>{const o=B.kameT(.78,['#6a9a5a','#5a8a9a','#8a9a4a'][i%3]);o.position.set(x,-.9,3.0);H.add(o,x,-.9,3.0);return o});
await Ta([.2,.6,3.5],5,'さわって、|カメを よぼう！§さわって、|カメを呼ぼう！',async i=>{sfx('pop',i*2);splash(K[i].position.x,3.1,.6);await tween(.3,v=>K[i].position.y=-.9+.86*v,'back');Yu(K[i],-.04,.04,1.6)});
await Hi('right',[0,1.0,3.5],'ゆびを みぎへ うごかして、|カメの せなかを わたろう！§指を右へ動かして、|カメの背中を渡ろう！',v=>{const x=-2.2+4.5*v;c.abi.root.position.x=x;c.abi.root.position.y=v>.08?.42+.16*Math.abs(S(v*PI*6)):0},{sfx:'step',n:9,len:.55});
await say('abi',"みんな、ありがとう！§みんな、ありがとう！",{f:'happy'});
await read("三にんの ともだちも、\nぴょんぴょん わたりました。§三人の友だちも、\nぴょんぴょん渡りました。");
}},
{n:"ざぶーん",async f(){
await enter('kawamy',[['chatora',-1.9,3.0,.5,0,.82],['saba',-2.6,3.3,.5,0,.7]]);
const K=[-.9,0,.9,1.8].map((x,i)=>{const o=B.kameT(.78,['#6a9a5a','#5a8a9a'][i%2]);add(o,x,-.04,3.0);return o});
await say('chatora',"よっしゃ、わいらも わたるで！§よっしゃ、わいらも渡るで！",{f:'happy'});
await Hi('down',[.4,.6,3.5],'ゆびを したへ うごかすと……。§指を下へ動かすと……。',v=>K.forEach((o,i)=>o.position.y=-.04-.9*clamp(v*1.6-i*.15,0,1)),{sfx:'splash',n:4});
await say('chatora',"ああっ、はしが もぐった！§ああっ、橋がもぐった！",{f:'shock'});
await say('saba',"……にいさん、およげます？§……兄さん、泳げます？",{f:'flat'});
await say('chatora',"……きょうは やめとこ。§……今日はやめとこ。",{f:'flat'});
}}]});

/* ── 第8章 ── */
NK.SHO({no:8,t:"コグリョの はじまり§コグリョの始まり",nm:{abi:"チュモン",kijishiro:"オイ",usumike:"ユリの はは§ユリの母",kinme:"ユリ",cream:"マリ"},kigae:k=>{HM.kigae('abi','jumK',HM.IS.jumK);HM.kigae('kijishiro','keraC',HM.IS.keraC);HM.kigae('usumike','kohiM',HM.IS.kohiM);HM.kigae('kinme','jumo',HM.IS.jumo);HM.kigae('cream','keraA',HM.IS.keraA);},music:MU,Q:[["だい1もん。\nチュモンが つくった くには？§第1問。\nチュモンが作った国は？",["コグリョ（高句麗）","ローマ","エジプト"],0,"せいかい！\n700ねんくらい つづいた\nおおきな くにだよ。§正解！\n700年くらい続いた\n大きな国だよ。"],["だい2もん。\nちちが むすこに のこした\nしるしは？§第2問。\n父が息子に残した\nしるしは？",["おれた けんの かけら§折れた剣のかけら","あかい ぼうし§赤い帽子","おべんとう§お弁当"],0,"せいかい！\nもう かたほうは\nちちが もって いたんだ。§正解！\nもう片方は\n父が持っていたんだ。"],["だい3もん。\nけんは どこに かくされて いた？§第3問。\n剣はどこに隠されていた？",["うみの そこ§海の底","いえの はしらの した§家の柱の下","くもの うえ§雲の上"],1,"せいかい！\n「七つの かどが ある いしの\nうえの まつ」の ことだよ。§正解！\n「七つの角がある石の\n上の松」のことだよ。"]],
R:{d:['コグリョの　',['始','はじ'],'まり'],w:SHI,i:"チュモンは チョルボンに みやこを おき、くにを「コグリョ（高句麗）」と なづけた。まだ ごてんも なく、かわの そばの こやで くらした。のちに むすこの ユリが、おれた けんの かけらを みつけて ちちを たずねて くる。§チュモンはチョルボンに都を置き、国を「コグリョ（高句麗）」と名づけた。まだ御殿もなく、川のそばの小屋で暮らした。のちに息子のユリが、折れた剣のかけらを見つけて父を訪ねてくる。",k:"なぞを あきらめなかった こが、ちちとの きずなを みつけた。§なぞをあきらめなかった子が、父との絆を見つけた。",s:KOTO,L:["くにの はじまりは きげんぜん37ねんと かかれて いる。チュモンは じゅうに さいだったと いうが、『三国史記』では 22さい。§国の始まりは紀元前37年と書かれている。チュモンは12歳だったというが、『三国史記』では22歳。","おれた けんと ユリの はなしは、もう ひとつの ふるい ほん『三国史記』に くわしい。§折れた剣とユリの話は、もう一つの古い本『三国史記』にくわしい。","くにの なまえの「高」を、おうの みょうじに したと いう。§国の名前の「高」を、王の名字にしたという。"]},G:{n:"おれた けんを さがせ§折れた剣を探せ"},P:[
{n:"チョルボンの こや§チョルボンの小屋",async f(){
await enter('gang',[['abi',0,2.7,0,0,.9],['kijishiro',-1.5,3.1,.4,0,.78],['cream',1.5,3.1,-.4,0,.76]]);
await say('abi',"つちが こえて、やまは\nけわしい。\nここに くにを つくろう。§土が肥えて、山は険しい。\nここに国を作ろう。",{f:'normal'});
const o=B.ie(.9);add(o,0,.03,1.5);o.scale.setScalar(.01);await Ta([0,1.2,3.3],3,'さわって、|こやを たてよう。§さわって、|小屋を建てよう。',async i=>{sfx('gon',i*2);await tween(.3,v=>o.scale.setScalar(.01+.3*(i+v)),'back');Ba(0,1,2,14)});
await say('cream',"……これ、ごてん？§……これ、御殿？",{f:'flat'});
await say('abi',"さいしょの ごてんさ！\nあめもりつきの ね。§最初の御殿さ！\n雨もりつきのね。",{f:'happy'});
}},
{n:"コグリョ、たんじょう§コグリョ、誕生",async f(){
await enter('kung',[['abi',0,2.6,0,0,.92],['kijishiro',-1.5,3.0,.4,0,.8],['cream',1.5,3.0,-.4,0,.78]]);
await Ka(['高','句','麗'],'さわって、|くにの なまえを よもう。§さわって、|国の名前を読もう。',['「コ」。たかい、と いう じ。§「コ」。高い、という字。','「グ」。§「グ」。','「リョ」。うつくしい、と いう じ。§「リョ」。美しい、という字。']);
await say('abi',"くにの なは、コグリョ！§国の名は、コグリョ！",{f:'angry'});
await Hi('up',[0,1.3,3.3],'ゆびを うえへ うごかして、|みんなで ばんざい！§指を上へ動かして、|みんなでばんざい！',v=>ue(['abi','kijishiro','cream'],v>.4),{sfx:'chime',n:3});
mina(['abi','kijishiro','cream']);Ba(0,1.6,3,50);
}},
{n:"のこされた なぞなぞ§残されたなぞなぞ",async f(){
await enter('maul',[['usumike',-1.1,2.8,.3,0,.86],['kinme',1.1,2.9,-.3,0,.78]]);
await read("とおい プヨの くにでは、\nむすこの ユリが そだって いました。§遠いプヨの国では、\n息子のユリが育っていました。");
await say('kinme',"おかあさん、ぼくの\nおとうさんは だれ？§お母さん、ぼくの\nお父さんはだれ？",{f:'normal'});
await say('usumike',"コグリョの おうさまよ。\nしるしを のこして いったわ。§コグリョの王様よ。\nしるしを残していったわ。",{f:'normal'});
await say('usumike',"「七つの かどが\nある いしの うえの\nまつの した」ですって。§「七つの角がある石の上の\n松の下」ですって。",{f:'normal'});
await Ta([1.1,1.0,3.5],3,'さわって、|いっしょに かんがえよう。§さわって、|一緒に考えよう。',async i=>{sfx('ting',i);c.kinme.face(['flat','sad','wide'][i]);await read(br(['やまの まつかな？ ちがう。§山の松かな？違う。','たにの いしかな？ ちがう。§谷の石かな？違う。','……いえの はしらから おとが する！§……家の柱から音がする！'][i]))});
}},
{n:"はしらの した§柱の下",async f(){
await enter('saly',[['kinme',-1.3,2.9,.4,0,.84]]);
const g=new T.Group();me(new T.CylinderGeometry(.52,.56,.26,7),'#a8a098',g,0,.13,0);me(new T.CylinderGeometry(.20,.20,2.6,18),'#a8683a',g,0,1.55,0);HM.keep(g);add(g,.5,.03,2.5);
await say('kinme',"はしらの いし、かどが\n七つ ある！§柱の石、角が\n七つある！",{f:'wide'});
const k=B.kenN(.9);k.rotation.z=PI/2;add(k,1.05,.16,3.0);k.scale.setScalar(.01);await Hi('left',[.6,.4,3.4],'ゆびを ひだりへ うごかして、|いしの したを さぐろう。§指を左へ動かして、|石の下を探ろう。',v=>{k.scale.setScalar(.01+.6*v);k.position.x=1.3-.9*v},{sfx:'creak',n:5});
sfx('chime');Ba(.3,.6,3.3,40);
await say('kinme',"あった！ はんぶんの けんだ！§あった！半分の剣だ！",{f:'happy'});
await say('kinme',"まつって、この きの\nはしらの こと だったのか。§松って、この木の\n柱のことだったのか。",{f:'flat'});
}},
{n:"ぴったり！",async f(){
await enter('kung',[['abi',-1.2,2.7,.3,0,.9],['kinme',1.2,2.8,-.3,0,.82]]);
await say('kinme',"これが、ぼくの しるしです。§これが、ぼくのしるしです。",{f:'normal'});
const A=[B.kenN(.55),B.kenN(.55)];A[0].rotation.z=-PI/2;A[1].rotation.z=PI/2;add(A[0],-1.0,1.0,3.5);add(A[1],1.0,1.0,3.5);await Os([0,1.0,3.7],1.8,'ながく おさえて、|けんを あわせよう！§長くおさえて、|剣を合わせよう！',v=>{A[0].position.x=-1.0+.78*Math.min(1,v);A[1].position.x=1.0-.78*Math.min(1,v)});
sfx('clang');Ba(0,1.0,3.7,70,['#fff','#ffe27a']);
await say('abi',"ぴったりだ……！\nよく きたな、わが こよ。§ぴったりだ……！\nよく来たな、わが子よ。",{f:'happy'});
await say('kinme',"おとうさん！§お父さん！",{f:'sad'});
await say('abi',"ところで、きみも\nたまごから うまれたの？§ところで、きみも\n卵から生まれたの？",{f:'flat'});
await say('kinme',"……ふつうに うまれました。§……普通に生まれました。",{f:'flat'});
}}]});
}
