/* 三国遺事 第2幕 */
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
/* ── 第9章 ── */
NK.SHO({no:9,t:"うまが まもった たまご§馬が守った卵",nm:{kinme:"ヒョッコセ",kuro:"そんちょう§村長",gin:"そんちょう§村長",kijishiro:"そんちょう§村長"},kigae:k=>{HM.kigae('kinme','hyok',HM.IS.hyok);HM.kigae('kuro','hitoB',HM.IS.hitoB);HM.kigae('gin','hitoA',HM.IS.hitoA);HM.kigae('kijishiro','hitoD',HM.IS.hitoD);},music:MU,Q:[["だい1もん。\nむらは いくつ あった？§第1問。\n村はいくつあった？",["むっつ§六つ","ひとつ§一つ","ひゃく§百"],0,"せいかい！\n六つの むらが あつまって、\nおうを さがしたんだ。§正解！\n六つの村が集まって、\n王を探したんだ。"],["だい2もん。\nうまは なにを まもって いた？§第2問。\n馬は何を守っていた？",["にんじん","むらさきの たまご§紫の卵","きんの くつ§金の靴"],1,"せいかい！\nあおい たまごだった、と いう\nはなしも あるよ。§正解！\n青い卵だった、という\n話もあるよ。"],["だい3もん。\nうまは さいごに どうした？§第3問。\n馬は最後にどうした？",["ねむった§眠った","かわで およいだ§川で泳いだ","そらへ のぼった§空へのぼった"],2,"せいかい！\nヒヒーンと ないて、\nてんに かえったんだ。§正解！\nヒヒーンと鳴いて、\n天に帰ったんだ。"]],
R:{d:[['馬','うま'],'が　',['守','まも'],'った　',['卵','たまご']],w:SHI,i:"六つの むらの おさが、よい おうを さがして おかに のぼる。ナジョンの いどの そばに いなずまのような ひかりが さし、しろい うまが おじぎを して いた。むらさきの たまごから でた こは、からだが かがやき、ヒョッコセと よばれて おうに なった。§六つの村の長が、よい王を探して丘にのぼる。ナジョンの井戸のそばに稲妻のような光がさし、白い馬がおじぎをしていた。紫の卵から出た子は、体が輝き、ヒョッコセと呼ばれて王になった。",k:"よい おうとは、みんなの はなしを きく ひと。§よい王とは、みんなの話を聞く人。",s:KOTO,L:["ヒョッコセは「赫居世」と かく。「ひかりで せかいを てらす」と いう いみだと いう。§ヒョッコセは「赫居世」と書く。「光で世界を照らす」という意味だという。","たまごが ひょうたん（パク）のようだったので、みょうじは「パク（朴）」に なったと いう。§卵がひょうたん（パク）のようだったので、名字は「パク（朴）」になったという。","くには はじめ「ソラボル」などと よばれ、のちに「シルラ（新羅）」と なった。みやこは いまの キョンジュ。§国は初め「ソラボル」などと呼ばれ、のちに「シルラ（新羅）」となった。都は今のキョンジュ。"]},G:{n:"うまを おいかけろ§馬を追いかけろ"},P:[
{n:"おうさま ぼしゅう§王様募集",async f(){
await enter('kuji',[['kuro',0,2.6,0,0,.88],['gin',-1.5,3.0,.4,0,.8],['kijishiro',1.5,3.0,-.4,0,.78]]);
await say('kuro',"みんな すきかって しておる。\nよい おうさまが ほしいのう。§みんな好き勝手しておる。\nよい王様が欲しいのう。",{f:'normal'});
await say('gin',"やさしい ひとが いい。§優しい人がいい。",{f:'happy'});
await say('kijishiro',"つよい ひとが いい。§強い人がいい。",{f:'happy'});
await say('kuro',"……あさ、じぶんで\nおきられる ひとが いい。§……朝、自分で\n起きられる人がいい。",{f:'flat'});
await Hi('up',[0,1.1,3.4],'ゆびを うえへ うごかして、|おかの うえから さがそう。§指を上へ動かして、|丘の上から探そう。',v=>{for(const n of['kuro','gin','kijishiro'])c[n].root.position.y=.5*v},{sfx:'step',n:5});
await say('gin',"あっ！ みなみに ひかりが！§あっ！南に光が！",{f:'wide'});
}},
{n:"いどの そばの しろい うま§井戸のそばの白い馬",async f(){
await enter('supl',[['gin',-1.9,3.3,.5,0,.74]]);
const i9=B.ido9(.9);add(i9,1.5,.03,2.3);const h=B.hikari(.8,'#e8e0ff');add(h,.1,0,2.2);h.tomosu(1);const e=B.tamago(.62,'#c8a0f0');add(e,.75,.05,3.1);const u=B.uma(1.15,{c:'#ffffff'});add(u,-.5,.03,2.8);
await read("ナジョンの いどの そばで、\nしろい うまが おじぎを\nして います。§ナジョンの井戸のそばで、\n白い馬がおじぎをしています。");
await Ta([-.1,1.1,3.2],2,'さわって、|うまに おじぎを かえそう。§さわって、|馬におじぎを返そう。',async i=>{sfx('soft');await tween(.5,v=>{u.rotation.z=-.22*S(v*PI);c.gin.tiltG.rotation.x=.4*S(v*PI)})});
await say('gin',"うしろに、むらさきの\nたまごが ある！§後ろに、紫の\n卵がある！",{f:'wide'});
sfx('whoosh');await tween(1.0,v=>{u.position.y=.03+4*v*v;u.rotation.z=.35*v});u.visible=false;Ba(-.3,2.6,2.6,30,['#fff','#e8e0ff']);
await read("うまは ヒヒーンと ないて、\nそらへ のぼって いきました。§馬はヒヒーンと鳴いて、\n空へのぼっていきました。");
}},
{n:"たまごの なか§卵の中",async f(){
await enter('supl',[['kuro',-1.6,2.9,.4,0,.84],['kijishiro',1.7,3.0,-.4,0,.78]]);
const e=B.tamago(1.0,'#c8a0f0');add(e,0,.05,2.9);
await say('kuro',"そーっと、そーっとじゃぞ。§そーっと、そーっとじゃぞ。",{f:'normal'});
await Ta([0,.8,3.6],4,'さわって、|たまごを ひらこう。§さわって、|卵を開こう。',async i=>{sfx('gon',i*3);await tween(.25,v=>e.rotation.z=.14*S(v*PI*2));Ba(0,.9,3.3,8,['#e0c8ff'])});
sfx('pop');await tween(.45,v=>e.waru(v),'back');await Aw('kinme',0,3.05,0,.60);Ba(0,1,3.3,70,['#fff','#ffe890','#e0c8ff']);
await say('kinme',"おはよう ございます！§おはようございます！",{f:'happy'});
await say('kuro',"じぶんで おきた……！§自分で起きた……！",{f:'wide'});
}},
{n:"かがやく こ§輝く子",async f(){
await enter('gang',[['kinme',0,2.8,0,0,.66],['gin',-1.5,3.0,.4,0,.8]]);
await say('gin',"ひがしの いずみで\nあらって あげましょう。§東の泉で\n洗ってあげましょう。",{f:'normal'});
await Ha('left',3,[0,.8,3.5],'ゆびを ひだりへ はらって、|みずで あらおう。§指を左へ払って、|水で洗おう。',async i=>{sfx('splash');splash(0,3.1,.7);await tween(.3,v=>c.kinme.tiltG.rotation.z=.15*S(v*PI*2))});
const w=NK.glow('#fff0a8',2.6,.8);add(w,0,.7,2.5);sfx('chime');Ba(0,1,3.1,60,['#fff','#ffe890']);
await read("からだが かがやき、とりや けものが\nおどりだし、ひも つきも\nあかるく なりました。§体が輝き、鳥や獣が\n踊り出し、日も月も明るくなりました。");
await say('gin',"ひかりで せかいを\nてらす こ……。\nヒョッコセと よびましょう。§光で世界を照らす子……。\nヒョッコセと呼びましょう。",{f:'happy'});
}},
{n:"ひょうたんの おうさま§ひょうたんの王様",async f(){
await enter('sila',[['kinme',0,2.6,0,0,.9],['kuro',-1.6,3.0,.4,0,.8],['kijishiro',1.6,3.0,-.4,0,.76]]);
await Ka(['パク'],'さわって、|みょうじを みてみよう。§さわって、|名字を見てみよう。',['ひょうたんの ような たまごだから、|「パク（朴）」。§ひょうたんのような卵だから、|「パク（朴）」。']);
await say('kinme',"わたしは パク・ヒョッコセ。\nみんなの はなしを きく\nおうに なります。§わたしはパク・ヒョッコセ。\nみんなの話を聞く王になります。",{f:'normal'});
await Hi('up',[0,1.3,3.3],'ゆびを うえへ うごかして、|みんなで ばんざい！§指を上へ動かして、|みんなでばんざい！',v=>ue(['kinme','kuro','kijishiro'],v>.4),{sfx:'chime',n:3});
mina(['kinme','kuro','kijishiro']);Ba(0,1.6,3,50);
await say('kuro',"はやおきの\nおうさま、ばんざーい！§早起きの王様、ばんざーい！",{f:'happy'});
await say('kinme',"……あさ 4じに\nしゅうごうで いいですか？§……朝4時に集合でいいですか？",{f:'flat'});
await say('kuro',"えっ。",{f:'shock'});
}}]});

/* ── 第10章 ── */
NK.SHO({no:10,t:"とりの くちばしの おきさき§鳥のくちばしのお妃",nm:{cream:"アリョン",kinme:"ヒョッコセ",lilac:"おばあさん",tare:"むらびと§村人",gin:"けいりゅう§鶏竜"},kigae:k=>{HM.kigae('cream','kohi',HM.IS.kohi);HM.kigae('kinme','hyok',HM.IS.hyok);HM.kigae('lilac','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('gin','ryuO',HM.IS.ryuO);},music:MU,Q:[["だい1もん。\nアリョンが うまれた\nいどに いたのは？§第1問。\nアリョンが生まれた\n井戸にいたのは？",["けいりゅう（ニワトリの りゅう）§鶏竜（ニワトリの竜）","おおきな タコ§大きなタコ","ペンギン"],0,"せいかい！\nニワトリと りゅうが\nあわさった いきものだよ。§正解！\nニワトリと竜が\n合わさった生き物だよ。"],["だい2もん。\nアリョンの くちは なにに\nにて いた？§第2問。\nアリョンの口は何に\n似ていた？",["はなびら§花びら","とりの くちばし§鳥のくちばし","ほし§星"],1,"せいかい！\nかわで あらうと、\nぽろりと とれたんだ。§正解！\n川で洗うと、\nぽろりと取れたんだ。"],["だい3もん。\nアリョンは なんさいで\nおきさきに なった？§第3問。\nアリョンは何歳で\nお妃になった？",["13さい§13歳","50さい§50歳","300さい§300歳"],0,"せいかい！\nむかしの おはなしの としだよ。\nおうさまも おない どし。§正解！\n昔のお話の年だよ。\n王様も同い年。"]],
R:{d:[['鳥','とり'],'の　くちばしの　お',['妃','きさき']],w:SHI,i:"アリョンの いどの そばに けいりゅうが あらわれ、おんなのこを うんだ。かおは うつくしいが、くちは とりの くちばし。きたの かわで あらうと、くちばしが とれた。ヒョッコセと アリョンは いっしょに そだち、おうと おきさきに なる。§アリョンの井戸のそばに鶏竜が現れ、女の子を産んだ。顔は美しいが、口は鳥のくちばし。北の川で洗うと、くちばしが取れた。ヒョッコセとアリョンは一緒に育ち、王とお妃になる。",k:"みためが ちがっても、たいせつに そだてれば はなひらく。§見た目が違っても、大切に育てれば花開く。",s:KOTO,L:["くちばしが とれた かわは「パルチョン（撥川）」と よばれた。§くちばしが取れた川は「パルチョン（撥川）」と呼ばれた。","アリョンは「閼英」と かく。うまれた いどの なまえが、そのまま なまえに なった。§アリョンは「閼英」と書く。生まれた井戸の名前が、そのまま名前になった。","『三国史記』には、ひとびとが ふたりを「ふたりの せいじん」と たたえたと ある。§『三国史記』には、人々が二人を「二人の聖人」とたたえたとある。"]},G:{n:"みずを くもう§水をくもう"},P:[
{n:"いどの けいりゅう§井戸の鶏竜",async f(){
await enter('maul',[['lilac',-1.5,3.0,.4,0,.8]]);
const i9=B.ido9(1.0);add(i9,.4,.03,2.6);
await say('lilac',"さあ、みずを くみましょう。§さあ、水をくみましょう。",{f:'normal'});
await Hi('up',[.4,.8,3.3],'ゆびを うえへ うごかして、|みずを くもう。§指を上へ動かして、|水をくもう。',v=>{if(v>.5&&Math.random()<.3)splash(.4,2.7,.5)},{sfx:'splash',n:4});
const r=B.ryuB(.75,'#f0b050',14);add(r,.9,1.0,2.3);const n9=B.niwaB(.8);sfx('sparkle');Ba(.6,1.6,2.7,40);
await say('lilac',"ニ、ニワトリ……？\nりゅう……？ どっち！？§ニ、ニワトリ……？\n竜……？どっち！？",{f:'shock'});
await read("それは ニワトリの りゅう、\n「けいりゅう」でした。§それはニワトリの竜、\n「鶏竜」でした。");
}},
{n:"くちばしの あかちゃん§くちばしの赤ちゃん",async f(){
await enter('maul',[['lilac',-1.3,2.8,.4,0,.84]]);
const a=B.akago(1.05,'#fff4e4','#fff','#f8c8d4');const b=me(new T.ConeGeometry(.07,.20,10),'#f0a030',a,0,.40,.38,PI/2);add(a,.4,.05,3.1);
await say('lilac',"まあ、かわいい おんなのこ！§まあ、かわいい女の子！",{f:'happy'});
await say('lilac',"でも……おくちが\nとりの くちばし？§でも……お口が\n鳥のくちばし？",{f:'wide'});
await Ta([.4,.6,3.6],3,'さわって、|あかちゃんを あやそう。§さわって、|赤ちゃんをあやそう。',async i=>{sfx('nyan',i*3);await tween(.3,v=>a.rotation.z=.18*S(v*PI*2));await read(br(['「ピヨ！」§「ピヨ！」','「コケ！」§「コケ！」','「ニャ……コケ！」§「ニャ……コケ！」'][i]))});
await say('lilac',"まちがえそうに なったわね。§間違えそうになったわね。",{f:'happy'});
}},
{n:"ぽろり",async f(){
await enter('gang',[['lilac',-1.3,2.9,.4,0,.84]]);
const a=B.akago(1.05,'#fff4e4','#fff','#f8c8d4');const b=me(new T.ConeGeometry(.07,.20,10),'#f0a030',new T.Group(),0,0,0,PI/2);HM.keep(b.parent);add(a,.4,.05,3.1);add(b.parent,.4,.47,3.50);
await say('lilac',"きたの かわで\nあらって みましょう。§北の川で\n洗ってみましょう。",{f:'normal'});
await Ha('left',3,[.4,.6,3.6],'ゆびを ひだりへ はらって、|みずを かけよう。§指を左へ払って、|水をかけよう。',async i=>{sfx('splash');splash(.4,3.4,.6);await tween(.25,v=>b.parent.rotation.z=.5*S(v*PI*2))});
sfx('pop');await tween(.5,v=>b.parent.position.set(.4+.9*v,.47+.7*S(v*PI)-.4*v,3.5+.2*v));Ba(1.3,.2,3.7,16);sfx('chime');Ba(.4,.7,3.4,40,['#f8b0c0','#fff']);
await say('lilac',"とれた！ かわいい おくち！§取れた！かわいいお口！",{f:'happy'});
await say('lilac',"くちばしは……きねんに\nとって おきましょう。§くちばしは……記念に取っておきましょう。",{f:'flat'});
}},
{n:"いっしょに そだつ§一緒に育つ",async f(){
await enter('maul',[['kinme',-1.0,2.9,.3,0,.68],['cream',1.0,2.9,-.3,0,.68]]);
await say('kinme',"おなじ ひに\nみつかったんだって。§同じ日に見つかったんだって。",{f:'normal'});
await say('cream',"じゃあ、おたんじょうびも\nいっしょね！§じゃあ、お誕生日も一緒ね！",{f:'happy'});
const m=B.mari(1.0);add(m,-.6,.05,3.7);await Ta([0,.7,3.8],4,'さわって、|まりを なげあおう。§さわって、|まりを投げ合おう。',async i=>{sfx('pop',i*2);const a=i%2?.7:-.7,b=-a;hop(i%2?'cream':'kinme',.15);await tween(.45,v=>m.position.set(mix(a,b,v),.1+.9*S(v*PI),3.7))});
await say('cream',"でも なんで 4じに おきるの？§でもなんで4時に起きるの？",{f:'flat'});
await say('kinme',"とりさんも おきてるよ！§鳥さんも起きてるよ！",{f:'happy'});
await say('cream',"……わかる。§……分かる。",{f:'flat'});
}},
{n:"ふたりの おうさま§二人の王様",async f(){
await enter('sila',[['kinme',-.75,2.7,.15,0,.88],['cream',.75,2.7,-.15,0,.88],['tare',2.0,3.3,-.5,0,.68]]);
await read("ふたりは おおきく なり、\nけっこん しました。§二人は大きくなり、\n結婚しました。");
await Os([0,1.0,3.4],1.8,'ながく おさえて、|おいわいの はなを ふらせよう。§長くおさえて、|お祝いの花を降らせよう。',v=>{if(Math.random()<.35)Ba(rnd(-2,2),2.8,2.8,6,['#f8b0c0','#fff','#ffe27a'],1)});
sfx('chime');mina(['kinme','cream','tare']);
await say('cream',"むらを まわって、\nはたけと かいこの せわを\nてつだいましょう。§村を回って、\n畑と蚕の世話を手伝いましょう。",{f:'normal'});
await say('kinme',"それが おうさまの しごとだ！§それが王様の仕事だ！",{f:'happy'});
await say('tare',"ふたりの\nせいじんさま、ばんざい！§二人の聖人様、ばんざい！",{f:'happy'});
}}]});

/* ── 第11章 ── */
NK.SHO({no:11,t:"はこの ふねの おとこのこ§箱の船の男の子",nm:{saba:"タルヘ",usumike:"ウィソン",tare:"りょうし§漁師"},kigae:k=>{HM.kigae('saba','tara',HM.IS.tara);HM.kigae('usumike','hitoC',HM.IS.hitoC);HM.kigae('tare','soku',HM.IS.soku);},music:MU,Q:[["だい1もん。\nふねの うえに あつまって いたのは？§第1問。\n船の上に集まっていたのは？",["カササギ","カニ","ちょうちょ"],0,"せいかい！\nカササギが あつまって\nないて いたんだ。§正解！\nカササギが集まって\n鳴いていたんだ。"],["だい2もん。\nはこの なかの こを\nなんにち もてなした？§第2問。\n箱の中の子を\n何日もてなした？",["7にち§7日","1じかん§1時間","10ねん§10年"],0,"せいかい！\n7にち もてなして やっと、\nタルヘが はなしだしたんだ。§正解！\n7日もてなしてやっと、\nタルヘが話し出したんだ。"],["だい3もん。\nタルヘの みょうじ「ソク」の\nもとに なった とりは？§第3問。\nタルヘの名字「ソク」の\n元になった鳥は？",["ワシ","カササギ","ニワトリ"],1,"せいかい！\n「鵲」から とりを とって\n「昔」に したんだって。§正解！\n「鵲」から鳥を取って\n「昔」にしたんだって。"]],
R:{d:[['箱','はこ'],'の　',['船','ふね'],'の　',['男','おとこ'],'の　',['子','こ']],w:SHI,i:"カササギが むらがる ふねに、おおきな はこが あった。なかには おとこのこと、けらいと、たからもの。7にち もてなすと、こは「わたしは リュウソンこくの うまれ。たまごで うまれたので、ふねで ながされた」と はなす。タルヘと なづけられた。§カササギが群がる船に、大きな箱があった。中には男の子と、家来と、宝物。7日もてなすと、子は「わたしはリュウソン国の生まれ。卵で生まれたので、船で流された」と話す。タルヘと名づけられた。",k:"しらない こを むかえた やさしさが、みらいの おうを そだてた。§知らない子を迎えた優しさが、未来の王を育てた。",s:KOTO,L:["タルヘは「脱解」と かく。たまごを ぬけだし、はこから でて きた、と いう いみ。§タルヘは「脱解」と書く。卵を抜け出し、箱から出てきた、という意味。","カササギは かんこくでは「よい しらせを はこぶ とり」と される。§カササギは韓国では「よい知らせを運ぶ鳥」とされる。","うまれた「龍城国」が どこかは はっきり しない。ほんには「倭の ひがしきた 一千里」と かかれて いる。§生まれた「龍城国」がどこかははっきりしない。本には「倭の東北一千里」と書かれている。"]},G:{n:"カササギと いっしょ§カササギと一緒"},P:[
{n:"カササギの ふね§カササギの船",async f(){
await enter('bada',[['usumike',-1.5,2.9,.4,0,.84]]);
const f=new T.Group(),h9=B.hakoF(1.0);f.add(h9);const K=[0,1,2,3].map(i=>{const o=B.karasu(.5);o.position.set(-.55+.36*i,.72,0);f.add(o);return o});HM.keep(f);add(f,2.9,.02,2.5);Yu(f,.02,.05,1.7);B.fx.push((dt,t)=>K.forEach((o,i)=>o.position.y=.72+.05*Math.abs(S(t*5+i))));
await say('usumike',"あら？ あんな ところに\nいわは なかったのに……。§あら？あんな所に\n岩はなかったのに……。",{f:'wide'});
await Hi('left',[1.5,.8,3.3],'ゆびを ひだりへ うごかして、|ふねを ひきよせよう。§指を左へ動かして、|船を引き寄せよう。',v=>{f.position.x=2.9-2.3*v},{sfx:'splash',n:5});
await say('usumike',"カササギが いっぱい！\nおおきな はこも あるわ。§カササギがいっぱい！\n大きな箱もあるわ。",{f:'wide'});
}},
{n:"はこの なか§箱の中",async f(){
await enter('bada',[['usumike',-1.6,2.9,.4,0,.84]]);
const b=B.hakoK(1.5,'#a8703c');add(b,.3,.03,2.7);
await say('usumike',"てんの かみさま、あけても\nいいでしょうか。§天の神様、開けても\nいいでしょうか。",{f:'normal'});
await Ta([.3,.7,3.5],3,'さわって、|はこを ノックしよう。§さわって、|箱をノックしよう。',async i=>{sfx('gon',i*2);await tween(.2,v=>b.rotation.z=.04*S(v*PI*2));await read(br(['コンコン。§コンコン。','コンコン。§コンコン。','「……はいってます。」§「……入ってます。」'][i]))});
sfx('creak');await tween(.7,v=>b.hiraku(v));await Aw('saba',.3,2.95,0,.62);Ba(.3,1.0,3.2,50);
await say('saba',"……。",{f:'normal'});
await say('usumike',"まあ、きりっと した こ。\nおなか すいてるでしょ？§まあ、きりっとした子。\nお腹すいてるでしょ？",{f:'happy'});
}},
{n:"7にちの ごちそう§7日のごちそう",async f(){
await enter('maul',[['usumike',-1.3,2.8,.4,0,.84],['saba',1.2,2.9,-.3,0,.64]]);
await Mo([B.sakana('tai',.8),B.niku(.8),B.imo9(1),B.kame9(.8)],'さわって、|ごちそうを だそう！§さわって、|ごちそうを出そう！',['おさかな。もぐもぐ。§お魚。もぐもぐ。','おにく。もぐもぐ。§お肉。もぐもぐ。','おいも。もぐもぐ。','おつゆ。ごくごく。']);
await read("1にち、2にち、3にち……。\n7にちめ、やっと\nくちを ひらきました。§一日、二日、三日……。\n七日目、やっと口を開きました。");
await say('saba',"……おかわり。",{f:'happy'});
await say('usumike',"まだ たべるの！？§まだ食べるの！？",{f:'flat'});
}},
{n:"りゅうの くにから§竜の国から",async f(){
await enter('umisoko',[['saba',0,2.8,0,0,.8]]);
await say('saba',"わたしは とおい\nリュウソンこくの うまれ。§わたしは遠い\nリュウソン国の生まれ。",{f:'normal'});
const e=await De(B.tamago(.6,'#d8ecff'),1.2,.05,3.0,.6);
await say('saba',"たまごで うまれたので、\nふしぎだと いわれて……。§卵で生まれたので、\n不思議だと言われて……。",{f:'sad'});
await Hi('right',[.9,.6,3.5],'ゆびを みぎへ うごかして、|ふねを ながそう。§指を右へ動かして、|船を流そう。',v=>{e.position.x=1.2+1.5*v;e.position.y=.05+.08*S(v*20)},{sfx:'splash',n:5});
await read("あかい りゅうが、ふねを\nまもって くれたと いいます。§赤い竜が、船を\n守ってくれたといいます。");
await say('saba',"だから、ひとりじゃ\nなかったよ。§だから、一人じゃなかったよ。",{f:'happy'});
}},
{n:"タルヘと いう なまえ§タルヘという名前",async f(){
await enter('bada',[['saba',0,2.7,0,0,.86],['usumike',-1.5,2.9,.4,0,.82],['tare',1.6,3.1,-.4,0,.7]]);
await say('usumike',"カササギが おしえて\nくれた こ。\nみょうじは「ソク（昔）」に\nしましょう。§カササギが教えてくれた子。\n名字は「ソク（昔）」にしましょう。",{f:'normal'});
await Ka(['脱','解'],'さわって、|なまえの いみを しろう。§さわって、|名前の意味を知ろう。',['「タル」。ぬけだす。§「タル」。抜け出す。','「ヘ」。とく、ひらく。§「ヘ」。解く、開く。']);
await say('saba',"たまごを ぬけて、\nはこを ひらいた。ぼくは\nタルヘ！§卵を抜けて、\n箱を開いた。ぼくはタルヘ！",{f:'happy'});
await say('tare',"よろしくな。さっそく\nあみを ひいて みるかい？§よろしくな。さっそく\n網を引いてみるかい？",{f:'happy'});
await say('saba',"はい。……そのまえに、\nおひるごはんを。§はい。……その前に、\nお昼ご飯を。",{f:'normal'});
}}]});

/* ── 第12章 ── */
NK.SHO({no:12,t:"タルヘの いたずら§タルヘのいたずら",nm:{saba:"タルヘ",ushi:"ホゴン",kuro:"ナメおう§ナメ王",tare:"めしつかい§召使い",kijishiro:"やくにん§役人"},kigae:k=>{HM.kigae('saba','tara',HM.IS.tara);HM.kigae('ushi','hitoD',HM.IS.hitoD);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('kijishiro','hitoB',HM.IS.hitoB);},music:MU,Q:[["だい1もん。\nタルヘが こっそり\nうめた ものは？§第1問。\nタルヘがこっそり\n埋めた物は？",["すみと といし§炭と砥石","おかし§お菓子","てがみ§手紙"],0,"せいかい！\nかじやの どうぐが あった、と\nおもわせる さくせんだよ。§正解！\n鍛冶屋の道具があった、と\n思わせる作戦だよ。"],["だい2もん。\nおうさまは なぜ タルヘを\nえらんだ？§第2問。\n王様はなぜタルヘを\n選んだ？",["おかねもち だから§お金持ちだから","ちえが あるから§知恵があるから","あしが はやいから§足が速いから"],1,"せいかい！\nでも、いたずらは もう なしって\nいわれたね。§正解！\nでも、いたずらはもうなしって\n言われたね。"],["だい3もん。\nさきに みずを のんだ\nひとは どう なった？§第3問。\n先に水を飲んだ\n人はどうなった？",["ねむった§眠った","ねこに なった§猫になった","うつわが くちに くっついた§器が口にくっついた"],2,"せいかい！\n「もう だまって のみません」と\nやくそくしたら とれたんだ。§正解！\n「もう黙って飲みません」と\n約束したら取れたんだ。"]],
R:{d:['タルヘの　いたずら'],w:SHI,i:"タルヘは、みかづきの かたちの よい とちを みつける。そこは ホゴンの いえ。こっそり すみと といしを うめ、「ここは かじやだった わが いえ」と いって てに いれた。ちえを みこまれ、おうの むすめと けっこんする。こんどは タルヘが、こっそり みずを のんだ ひとに しょうじきさを おしえた。§タルヘは、三日月の形のよい土地を見つける。そこはホゴンの家。こっそり炭と砥石を埋め、「ここは鍛冶屋だったわが家」と言って手に入れた。知恵を見込まれ、王の娘と結婚する。今度はタルヘが、こっそり水を飲んだ人に正直さを教えた。",k:"ちえは、つかいかたしだいで ひとを こまらせも、たすけも する。§知恵は、使い方しだいで人を困らせも、助けもする。",s:KOTO,L:["この いえの あとに、のちに シルラの おうきゅう「ウォルソン（月城）」が できたと いう。§この家の跡に、のちにシルラの王宮「ウォルソン（月城）」ができたという。","タルヘが みずを くませた いずみは「ヨネジョン（遥乃井）」と いい、トハムさんに あると いう。§タルヘが水をくませた泉は「ヨネジョン（遥乃井）」といい、トハム山にあるという。","ひとの いえを うそで とるのは、ほんとうは いけない こと。ほんには「ちえの ある ひと」の はなしとして のこって いる。§人の家をうそで取るのは、本当はいけないこと。本には「知恵のある人」の話として残っている。"]},G:{n:"すみを さがそう§炭を探そう"},P:[
{n:"みかづきの とち§三日月の土地",async f(){
await enter('kuji',[['saba',0,2.7,0,0,.84]]);
await say('saba',"トハムさんの うえから、\nよい とちを さがそう。§トハム山の上から、\nよい土地を探そう。",{f:'normal'});
const m=B.tsuki8(.34);add(m,1.6,2.7,1.0);await Hi('left',[0,1.2,3.3],'ゆびを ひだりへ うごかして、|みやこを みわたそう。§指を左へ動かして、|都を見わたそう。',v=>{c.saba.root.rotation.y=.9*S(v*PI*2)},{sfx:'ting',n:4});
await say('saba',"あった！ みかづきみたいな\nよい とち！§あった！三日月みたいな\nよい土地！",{f:'wide'});
await say('saba',"……ただし、もう だれか\nすんでる。§……ただし、もうだれか\n住んでる。",{f:'flat'});
}},
{n:"まよなかの さくせん§真夜中の作戦",async f(){
await enter('mauly',[['saba',-1.3,2.9,.4,0,.82]]);
const o=B.ieK(1.0);add(o,.9,.03,1.9);
await say('saba',"すみと、といしを……。§炭と、砥石を……。",{f:'normal'});
const A=[B.iwa9(.3,'#2a2428'),B.iwa9(.3,'#8a8a98'),B.iwa9(.3,'#2a2428')];await Ta([.3,.3,3.8],3,'さわって、|こっそり うめよう。§さわって、|こっそり埋めよう。',async i=>{sfx('mochi');add(A[i],-.2+.5*i,.4,3.6);await tween(.4,v=>{A[i].position.y=.4-.55*v});Ba(-.2+.5*i,.1,3.6,10,['#8a6a4a'],.7)});
await say('saba',"ふっふっふ。",{f:'happy'});
koe8('ushi',.9,2.4);
await say('ushi',"むにゃむにゃ……。§むにゃむにゃ……。",{f:'sleep'});
}},
{n:"ここは ぼくの いえ！§ここはぼくの家！",async f(){
await enter('maul',[['saba',-1.3,2.9,.4,0,.82],['ushi',1.3,2.8,-.4,0,.88],['kijishiro',0,2.4,0,0,.8]]);
const o=B.ieK(.7);add(o,2.2,.03,1.7);
await say('ushi',"ええっ！？ ずっと\nわたしの いえですよ！§ええっ！？ずっと\nわたしの家ですよ！",{f:'shock'});
await say('saba',"うちは だいだい かじやでした。\nつちを ほれば わかります。§うちは代々鍛冶屋でした。\n土を掘れば分かります。",{f:'normal'});
await Ha('down',3,[0,.4,3.8],'ゆびを したへ はらって、|つちを ほろう。§指を下へ払って、|土を掘ろう。',async i=>{sfx('step');Ba(-.3+.3*i,.2,3.7,14,['#8a6a4a','#a8845a'],1)});
for(const[x,k]of[[-.3,'#2a2428'],[.3,'#8a8a98']])add(B.iwa9(.32,k),x,.05,3.7);sfx('gon');
await say('kijishiro',"すみと といしが でました！\nこの いえは\nタルヘの ものです。§炭と砥石が出ました！\nこの家はタルヘの物です。",{f:'wide'});
await say('ushi',"そ、そんなあ……。",{f:'sad'});
await say('saba',"……ごめんね。なかに\nもう ひとつ\nへやが あるから、いっしょに\nすもう。§……ごめんね。中にもう一つ\n部屋があるから、一緒に住もう。",{f:'flat'});
}},
{n:"おうさまの みる め§王様の見る目",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['saba',1.4,3.0,-.4,0,.82]]);
await say('kuro',"わっはっは。ちえの ある\nわかものじゃのう。§わっはっは。知恵のある\n若者じゃのう。",{f:'happy'});
await say('kuro',"むすめの アニと けっこんして、\nくにを たすけて くれんか。§娘のアニと結婚して、\n国を助けてくれんか。",{f:'normal'});
await say('saba',"はい！ よろこんで！§はい！喜んで！",{f:'happy'});
await Ta([1.4,1.0,3.4],2,'さわって、|ちえを ほめて あげよう。§さわって、|知恵をほめてあげよう。',async i=>{sfx('ting',i*4);hop('saba',.2);Ba(1.4,1.2,3.2,14)});
await say('kuro',"ただし、いたずらは\nもう なしじゃ。§ただし、いたずらはもうなしじゃ。",{f:'flat'});
await say('saba',"……バレてた。",{f:'flat'});
}},
{n:"くっついた うつわ§くっついた器",async f(){
await enter('kuji',[['saba',-1.2,2.8,.3,0,.84],['tare',1.3,2.9,-.3,0,.78]]);
await say('saba',"のどが かわいたな。\nいずみの みずを たのむよ。§喉が渇いたな。\n泉の水を頼むよ。",{f:'normal'});
await say('tare',"はい！ ……おいしそう。\nさきに ひとくち だけ……。§はい！……おいしそう。\n先に一口だけ……。",{f:'happy'});
const k=new T.Group();me(new T.CylinderGeometry(.13,.09,.14,20),'#b87a48',k,0,0,0);HM.keep(k);add(k,1.3,.62,3.35);sfx('mochi');c.tare.face('shock');
await say('tare',"んーっ！？ とれない！§んーっ！？取れない！",{f:'shock'});
await Ha('left',3,[1.1,.9,3.6],'ゆびを ひだりへ はらって、|うつわを ひっぱろう！§指を左へ払って、|器を引っぱろう！',async i=>{sfx('creak',i*2);await tween(.3,v=>{c.tare.tiltG.rotation.z=.25*S(v*PI);k.position.x=1.3-.12*S(v*PI)})});
await say('tare',"……もう、だまって\nのみません！§……もう、黙って飲みません！",{f:'sad'});
sfx('pop');await tween(.4,v=>{k.position.set(1.3-.6*v,.62-.55*v,3.35+.3*v)});Ba(.9,.5,3.5,16);
await say('saba',"しょうじきが いちばんだね。§正直が一番だね。",{f:'happy'});
await say('saba',"……ぼくが\nいうのも、なんだけど。§……ぼくが言うのも、何だけど。",{f:'flat'});
}}]});

/* ── 第13章 ── */
NK.SHO({no:13,t:"もちの はがた§餅の歯形",nm:{saba:"タルヘ",gin:"ノレ",kuro:"ナメおう§ナメ王",kijishiro:"やくにん§役人",cream:"むらびと§村人"},kigae:k=>{HM.kigae('saba','tara',HM.IS.tara);if([0,1,2].includes(k))HM.kigae('gin','keraA',HM.IS.keraA);if([3,4,5].includes(k))HM.kigae('gin','ouM',HM.IS.ouM);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('kijishiro','hitoB',HM.IS.hitoB);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nもちに のこった はがたで\nくらべたのは？§第1問。\n餅に残った歯形で\n比べたのは？",["せの たかさ§背の高さ","はの かず§歯の数","かけっこ"],1,"せいかい！\nはが おおい ひとは\nとしうえで かしこいと かんがえた。§正解！\n歯が多い人は\n年上で賢いと考えた。"],["だい2もん。\nさきに おうに なったのは？§第2問。\n先に王になったのは？",["タルヘ","ホゴン","ノレ"],2,"せいかい！\nタルヘは つぎに\nおうに なったよ。§正解！\nタルヘは次に\n王になったよ。"],["だい3もん。\nノレおうの ときに\nはじまった ものは？§第3問。\nノレ王の時に\n始まった物は？",["ひこうき§飛行機","すきと、こおりの くら§すきと、氷の倉","テレビ"],1,"せいかい！\nたがやす どうぐや、\nくるまも つくったんだって。§正解！\n耕す道具や、\n車も作ったんだって。"]],
R:{d:[['餅','もち'],'の　',['歯','は'],['形','がた']],w:SHI,i:"ナメおうは「むすこの ノレと むこの タルヘ、どちらか としうえの ほうが つぐように」と いいのこす。ふたりは おうの ざを ゆずりあい、もちを かんで はの かずを くらべた。おおかった ノレが さきに おうに なり、くらしを ゆたかに した。タルヘは その つぎの おうに なった。§ナメ王は「息子のノレと婿のタルヘ、どちらか年上の方が継ぐように」と言い残す。二人は王の座を譲り合い、餅をかんで歯の数を比べた。多かったノレが先に王になり、暮らしを豊かにした。タルヘはその次の王になった。",k:"ゆずりあう こころが、くにを つよく する。§譲り合う心が、国を強くする。",s:KOTO,L:["むかしの シルラの おうは「ニサグム」と いい、「はの あと」と いう いみだと ほんは せつめいする。§昔のシルラの王は「ニサグム」といい、「歯の跡」という意味だと本は説明する。","ノレおうの ころ「トソルガ（兜率歌）」と いう うたが できた。シルラの うたの はじまりと いわれる。§ノレ王の頃「トソルガ（兜率歌）」という歌ができた。シルラの歌の始まりといわれる。","タルヘは おうに なった とき、62さい だったと『三国史記』に ある。§タルヘは王になった時、62歳だったと『三国史記』にある。"]},G:{n:"もちの はがた§餅の歯形"},P:[
{n:"おうさまの ことば§王様の言葉",async f(){
await enter('kungy',[['kuro',0,2.6,0,0,.92],['gin',-1.5,2.9,.4,0,.84],['saba',1.5,2.9,-.4,0,.82]]);
await say('kuro',"わしが いなく なったら、\nむすこも むこも\nわけへだて なく……。§わしがいなくなったら、\n息子も婿も分け隔てなく……。",{f:'normal'});
await say('kuro',"としうえの ほうが、\nくにを つぐように。§年上の方が、\n国を継ぐように。",{f:'normal'});
await Os([0,1.0,3.4],1.8,'ながく おさえて、|おうの てを にぎろう。§長くおさえて、|王の手を握ろう。',v=>{c.kuro.face(v>.6?'happy':'normal')});
await say('gin',"おとうさま……。§お父様……。",{f:'sad'});
await say('kuro',"……で、どっちが\nとしうえじゃ？§……で、どっちが年上じゃ？",{f:'flat'});
}},
{n:"おさきに どうぞ§お先にどうぞ",async f(){
await enter('kung',[['gin',-1.3,2.8,.3,0,.88],['saba',1.3,2.8,-.3,0,.84]]);
await say('gin',"つぎの おうは、タルヘ、\nきみが いい。§次の王は、タルヘ、\n君がいい。",{f:'normal'});
await say('saba',"いえいえ、あなたこそ。§いえいえ、あなたこそ。",{f:'normal'});
const k=B.kanmuri(1.0);add(k,-.9,.55,3.6);await Ta([0,1.0,3.6],4,'さわって、|かんむりを ゆずりあおう。§さわって、|冠を譲り合おう。',async i=>{sfx('ting',i*3);const a=i%2?1:-1;await tween(.4,v=>{k.position.x=.9*a+(-1.8*a)*v;k.position.y=.55+.6*S(v*PI)});hop(i%2?'gin':'saba',.12)});
await say('gin',"……かんむりが、つかれてきたよ。§……冠が、疲れてきたよ。",{f:'flat'});
await say('saba',"では、くらべる\nほうほうが あります！§では、比べる方法があります！",{f:'happy'});
}},
{n:"もちを がぶり§餅をがぶり",async f(){
await enter('kung',[['gin',-1.3,2.8,.3,0,.88],['saba',1.3,2.8,-.3,0,.84],['kijishiro',0,2.4,0,0,.76]]);
await say('saba',"かしこい ひとは、はが おおいと\nいいます。もちで\nくらべましょう！§賢い人は、歯が多いと\nいいます。餅で比べましょう！",{f:'happy'});
const M9=[-1,1].map(e=>{const g=new T.Group();me(new T.CylinderGeometry(.34,.36,.14,30),'#fffaf0',g,0,.09,0);HM.keep(g);add(g,e*.75,.03,3.8);return g});
await Ta([0,.5,4.0],2,'さわって、|もちを がぶり！§さわって、|餅をがぶり！',async i=>{const e=i?1:-1;sfx('mochi',i*3);hop(i?'saba':'gin',.15);for(let k=0;k<(i?5:8);k++){const a=-1.0+k*(i?.45:.28);me(new T.SphereGeometry(.030,8,6),'#c8a888',M9[i],.25*S(a),.165,.25*Co(a))}await read(br(i?'タルヘの はがたは 28ほん。§タルヘの歯形は28本。':'ノレの はがたは 32ほん！§ノレの歯形は32本！'))});
await say('kijishiro',"はの おおい ノレさまが\nさきの おうさまです！§歯の多いノレ様が\n先の王様です！",{f:'happy'});
await say('saba',"……むしばを なおして おけば\nよかった。§……虫歯を治しておけば\nよかった。",{f:'flat'});
}},
{n:"くらしの くふう§暮らしの工夫",async f(){
await enter('maul',[['gin',0,2.7,0,0,.9],['cream',1.6,3.0,-.4,0,.78]]);
await say('gin',"あらそわなかった ぶん、\nみんなの しごとが できるぞ！§争わなかった分、\nみんなの仕事ができるぞ！",{f:'happy'});
await Mo([(()=>{const g=new T.Group();me(new T.CylinderGeometry(.035,.035,.8,10),'#9a6438',g,0,.38,0,0,0,.5);me(new T.ConeGeometry(.14,.26,4),'#8a90a0',g,.20,.12,0,PI,0,.3);return HM.keep(g)})(),B.ieK(.34),(()=>{const g=new T.Group();me(NK.box(.5,.12,.34),'#a8703c',g,0,.28,0);for(const e of[-1,1])me(new T.TorusGeometry(.15,.035,8,22),'#7a4a28',g,0,.17,e*.2);return HM.keep(g)})()],'さわって、|あたらしい くふうを みよう。§さわって、|新しい工夫を見よう。',['つちを たがやす すき。§土を耕すすき。','なつまで こおりを のこす くら。§夏まで氷を残す倉。','にもつを はこぶ くるま。§荷物を運ぶ車。']);
await say('cream',"くらしが らくに なりました！§暮らしが楽になりました！",{f:'happy'});
await read("うれしくて、みんなが\nうたいました。\nシルラの うたの はじまりです。§うれしくて、みんなが歌いました。\nシルラの歌の始まりです。");
}},
{n:"タルヘの ばん§タルヘの番",async f(){
await enter('sila',[['gin',-1.1,2.8,.3,0,.88],['saba',1.1,2.8,-.3,0,.84]]);
await read("ながい ときが たちました。§長い時が経ちました。");
await say('gin',"やくそくどおり、こんどは\nきみの ばんだよ。§約束通り、今度は\n君の番だよ。",{f:'happy'});
await say('saba',"……まっていて\nくれたんですね。§……待っていてくれたんですね。",{f:'sad'});
const k=B.kanmuri(1.0);add(k,-.8,.9,3.3);await Hi('right',[0,1.2,3.5],'ゆびを みぎへ うごかして、|かんむりを わたそう。§指を右へ動かして、|冠を渡そう。',v=>{k.position.set(-.8+1.8*v,.9+.5*S(v*PI)+.2*v,3.3)},{sfx:'sparkle',n:5});
sfx('chime');Ba(1,1.4,3.2,40,['#ffe27a','#fff']);
await say('saba',"とおくから きた ぼくを、\nむかえて くれた\nくに。まもります！§遠くから来たぼくを、\n迎えてくれた国。守ります！",{f:'happy'});
await say('gin',"はは、みがいて ある？§歯は、磨いてある？",{f:'flat'});
}}]});

/* ── 第14章 ── */
NK.SHO({no:14,t:"ニワトリが なく もり§ニワトリが鳴く森",nm:{hachi:"アルチ",ushi:"ホゴン",saba:"タルヘおう§タルヘ王"},kigae:k=>{HM.kigae('hachi','ouG',HM.IS.ouG);HM.kigae('ushi','hitoD',HM.IS.hitoD);HM.kigae('saba','ouA',HM.IS.ouA);},music:MU,Q:[["だい1もん。\nもりの きの えだに\nかかって いたのは？§第1問。\n森の木の枝に\nかかっていたのは？",["きんの はこ§金の箱","あかい ふく§赤い服","りんご"],0,"せいかい！\nしろい ニワトリが\nしたで ないて いたよ。§正解！\n白いニワトリが\n下で鳴いていたよ。"],["だい2もん。\nはこの なかに いたのは？§第2問。\n箱の中にいたのは？",["りゅう§竜","おとこのこ§男の子","ほうせき§宝石"],1,"せいかい！\nねて いて、すぐに\nおきあがったんだ。§正解！\n寝ていて、すぐに\n起き上がったんだ。"],["だい3もん。\nアルチの みょうじ「キム」の\nいみは？§第3問。\nアルチの名字「キム」の\n意味は？",["ぎん§銀","き§木","きん§金"],2,"せいかい！\nきんの はこから\nでて きたからだよ。§正解！\n金の箱から\n出てきたからだよ。"]],
R:{d:['ニワトリが　',['鳴','な'],'く　',['森','もり']],w:SHI,i:"ホゴンが よるの みちを いくと、もりに むらさきの くもが たれ、えだに きんの はこが ひかって いた。したでは しろい ニワトリが ないて いる。おうが はこを あけると おとこのこが いた。キム・アルチと なづけられ、その もりは「ニワトリの もり」と よばれた。§ホゴンが夜の道を行くと、森に紫の雲が垂れ、枝に金の箱が光っていた。下では白いニワトリが鳴いている。王が箱を開けると男の子がいた。キム・アルチと名づけられ、その森は「ニワトリの森」と呼ばれた。",k:"じぶんより ふさわしい ひとに ゆずれるのも、つよさ。§自分よりふさわしい人に譲れるのも、強さ。",s:KOTO,L:["この もり「ケリム（鶏林）」は いまも キョンジュに あり、はいる ことが できる。§この森「ケリム（鶏林）」は今もキョンジュにあり、入ることができる。","アルチは おうに ならなかったが、七だい あとの こ ミチュが おうに なった。シルラの キムの おうたちの せんぞと される。§アルチは王にならなかったが、七代後の子ミチュが王になった。シルラのキムの王たちの先祖とされる。","「ケリム」は、シルラの くにの べつの なまえにも なった。§「ケリム」は、シルラの国の別の名前にもなった。"]},G:{n:"ニワトリを さがせ§ニワトリを探せ"},P:[
{n:"よるの みち§夜の道",async f(){
await enter('silay',[['ushi',0,2.8,0,0,.88]]);
await say('ushi',"いえを とられてから、\nよるの さんぽが にっかです。§家を取られてから、\n夜の散歩が日課です。",{f:'normal'});
koe8('hachi',1.9,2.4);sfx('pop');
await read("コケコッコー！§コケコッコー！");
await say('ushi',"まよなかに ニワトリ？\nねぼけて いるのかな。§真夜中にニワトリ？\n寝ぼけているのかな。",{f:'wide'});
await Hi('right',[0,.9,3.5],'ゆびを みぎへ うごかして、|こえの ほうへ いこう。§指を右へ動かして、|声の方へ行こう。',v=>{c.ushi.root.position.x=1.6*v},{sfx:'step',n:7});
}},
{n:"ひかる はこ§光る箱",async f(){
await enter('supy',[['ushi',-1.7,3.0,.5,0,.82]]);
const t8=me(new T.CylinderGeometry(.10,.16,2.9,12),'#6a4a34',new T.Group(),0,1.45,0).parent;const br9=me(new T.CylinderGeometry(.05,.07,1.2,10),'#6a4a34',t8,-.5,2.2,.1,0,0,1.25);for(const[x,y,r]of[[0,2.9,.5],[-.5,2.7,.36],[.45,2.75,.4]])me(new T.SphereGeometry(r,18,14),'#3a7a50',t8,x,y,0);HM.keep(t8);add(t8,1.3,0,2.2);const h=B.hakoK(.62);add(h,.55,1.45,2.4);B.fx.push((dt,t)=>h.rotation.z=.07*S(t*1.6));const w=NK.glow('#ffe890',2.4,.9);add(w,.55,1.7,2.2);const k9=B.kumo9(.95,'#b890e0');add(k9,.45,2.75,1.7);const n=B.niwaB(.85);add(n,.3,.03,3.2);
await say('ushi',"えだに、きんの はこが！§枝に、金の箱が！",{f:'wide'});
await Ta([.3,.5,3.6],3,'さわって、|ニワトリに ごあいさつ。§さわって、|ニワトリにごあいさつ。',async i=>{sfx('pop',i*3);await tween(.3,v=>{n.position.y=.03+.2*S(v*PI)});Ba(.3,.8,3.3,8,['#fff'])});
await read("むらさきの くもが、そらから\nじめんまで たれて いました。§紫の雲が、空から\n地面まで垂れていました。");
await say('ushi',"おうさまに しらせなくちゃ！§王様に知らせなくちゃ！",{f:'shock'});
}},
{n:"はこを あけよう§箱を開けよう",async f(){
await enter('supl',[['saba',-1.5,2.8,.4,0,.88],['ushi',1.6,3.0,-.4,0,.8]]);
const h=B.hakoK(1.25);add(h,0,.03,2.9);const n=B.niwaB(.7);add(n,1.1,.03,3.7);
await say('saba',"はこに はいった こ……。\nむかしの じぶんみたいだ。§箱に入った子……。\n昔の自分みたいだ。",{f:'wide'});
await Hi('up',[0,.8,3.5],'ゆびを うえへ うごかして、|ふたを あけよう！§指を上へ動かして、|ふたを開けよう！',v=>h.hiraku(v),{sfx:'creak',n:4});
await Aw('hachi',0,3.0,0,.62);sfx('chime');Ba(0,1.0,3.2,70,['#ffe890','#fff']);
await say('hachi',"おはよう！ もう あさ？§おはよう！もう朝？",{f:'happy'});
await say('saba',"すぐに おきあがったぞ！§すぐに起き上がったぞ！",{f:'happy'});
}},
{n:"とりたちの おいわい§鳥たちのお祝い",async f(){
await enter('sila',[['saba',-.9,2.7,.2,0,.88],['hachi',.8,2.9,-.2,0,.62]]);
const A=[B.suzume(1.1),B.niwaB(.6),B.karasu(.5),B.shika(.7)];A.forEach((o,i)=>{add(o,-2.2+1.45*i,.03,3.9)});
await read("おうが こを だいて かえると、\nとりや けものが ついて きました。§王が子を抱いて帰ると、\n鳥や獣がついてきました。");
await ks(A,'さわって、|いっしょに おどろう！（あと {n}）§さわって、|一緒に踊ろう！（あと{n}）'.replaceAll('|','\n'),async p=>{sfx('ting',p.i*3);await tween(.4,v=>{p.o.position.y=.03+.25*Math.abs(S(v*PI*2));p.o.rotation.y=v*PI*2})});
await say('hachi',"ぼく、にんきもの？§ぼく、人気者？",{f:'happy'});
await say('saba',"なまえは アルチ。\n「ちいさな こ」と\nいう いみだよ。§名前はアルチ。\n「小さな子」という意味だよ。",{f:'normal'});
}},
{n:"おうさまに ならない§王様にならない",async f(){
await enter('kung',[['saba',-1.2,2.7,.3,0,.9],['hachi',1.2,2.8,-.3,0,.86]]);
await Ka(['金'],'さわって、|みょうじを みてみよう。§さわって、|名字を見てみよう。',['「キム」。きんの はこから|でて きたから。§「キム」。金の箱から|出てきたから。']);
await say('saba',"アルチ、つぎの\nおうに ならないか。§アルチ、次の王にならないか。",{f:'normal'});
await say('hachi',"ありがとう。でも、もっと\nふさわしい ひとが います。§ありがとう。でも、もっと\nふさわしい人がいます。",{f:'normal'});
await say('saba',"ゆずるのか……。りっぱだなあ。§譲るのか……。立派だなあ。",{f:'wide'});
await Ta([1.2,1.0,3.4],2,'さわって、|はくしゅを おくろう。§さわって、|拍手を送ろう。',async i=>{sfx('ting',i*5);hop('hachi',.18);Ba(1.2,1.3,3.2,20)});
await say('hachi',"それに、ニワトリの せわで\nいそがしいし。§それに、ニワトリの世話で\n忙しいし。",{f:'flat'});
}}]});

/* ── 第15章 ── */
NK.SHO({no:15,t:"きえた おひさまと おつきさま§消えたお日様とお月様",nm:{hachi:"ヨノラン",lilac:"セオニョ",kuro:"アダルラおう§アダルラ王",kijishiro:"うらないし§占い師",tare:"うみの むこうの ひと§海の向こうの人"},kigae:k=>{HM.kigae('hachi','soku',HM.IS.soku);HM.kigae('lilac','kohiM',HM.IS.kohiM);HM.kigae('kuro','ouM',HM.IS.ouM);HM.kigae('kijishiro','hitoB',HM.IS.hitoB);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nヨノランは なにに のって\nうみを わたった？§第1問。\nヨノランは何に乗って\n海を渡った？",["ひこうき§飛行機","うごく いわ§動く岩","おおきな とり§大きな鳥"],1,"せいかい！\nさかなだった、と いう\nはなしも あるよ。§正解！\n魚だった、という\n話もあるよ。"],["だい2もん。\nふたりが いなくなると\nどうなった？§第2問。\n二人がいなくなると\nどうなった？",["ゆきが ふった§雪が降った","はなが さいた§花が咲いた","ひと つきの ひかりが きえた§日と月の光が消えた"],2,"せいかい！\nひかりの せいが、いっしょに\nわたって しまったんだ。§正解！\n光の精が、一緒に\n渡ってしまったんだ。"],["だい3もん。\nひかりを とりもどした ものは？§第3問。\n光を取り戻した物は？",["セオニョが おった きぬ§セオニョが織った絹","おおきな かがみ§大きな鏡","たいまつ"],0,"せいかい！\nその きぬで おまつりを\nしたんだよ。§正解！\nその絹でお祭りを\nしたんだよ。"]],
R:{d:[['消','き'],'えた　お',['日','ひ'],'',['様','さま'],'と　お',['月','つき'],'',['様','さま']],w:SHI,i:"とうかいの はまの ふうふ、ヨノランと セオニョ。うごく いわが ふたりを うみの むこう、日本へ はこび、ヨノランは そこで おうに なる。すると シルラの ひと つきの ひかりが きえた。セオニョの おった きぬで てんを まつると、ひかりが もどった。§東海の浜の夫婦、ヨノランとセオニョ。動く岩が二人を海の向こう、日本へ運び、ヨノランはそこで王になる。するとシルラの日と月の光が消えた。セオニョの織った絹で天を祭ると、光が戻った。",k:"いなく なって はじめて、たいせつな ひかりに きづく。§いなくなって初めて、大切な光に気づく。",s:KOTO,L:["ヨノランは「延烏郎」、セオニョは「細烏女」。どちらにも「カラス（烏）」の じが ある。カラスは たいようの しるし。§ヨノランは「延烏郎」、セオニョは「細烏女」。どちらにも「カラス（烏）」の字がある。カラスは太陽のしるし。","ほんには「日本の ちいさな まちの おうで、くにの おうでは ない だろう」と ちゅうが ついて いる。日本の ほんに この はなしは ない。§本には「日本の小さな町の王で、国の王ではないだろう」と注が付いている。日本の本にこの話はない。","おまつりを した ばしょは「ヨンイル（迎日）」、ひを むかえる ところと なづけられた。いまの ポハンに その ちめいが のこる。§お祭りをした場所は「ヨンイル（迎日）」、日を迎える所と名づけられた。今のポハンにその地名が残る。"]},G:{n:"きぬを おろう§絹を織ろう"},P:[
{n:"はまべの ふうふ§浜辺の夫婦",async f(){
await enter('bada',[['hachi',-1.0,2.8,.3,0,.86],['lilac',1.0,2.8,-.3,0,.84]]);
await say('hachi',"いい わかめが とれたよ。§いいわかめがとれたよ。",{f:'happy'});
await say('lilac',"わたしも いい\nぬのが おれたわ。§わたしもいい布が織れたわ。",{f:'happy'});
await Mo([B.kusa7(1,'#3a7a4a'),B.kai9(1),B.uki9(1,'#a8d8f0')],'さわって、|きょうの えものを みよう。§さわって、|今日の獲物を見よう。',['つやつやの わかめ。','まるい かい。§丸い貝。','うみの いろの ぬの。§海の色の布。']);
await read("まずしいけれど、まいにち\nわらって くらして いました。§貧しいけれど、毎日\n笑って暮らしていました。");
}},
{n:"うごく いわ§動く岩",async f(){
await enter('bada',[['hachi',0,2.8,0,0,.84]]);
const r=B.iwa9(1.6,'#8a8a94');add(r,0,-.10,2.8);c.hachi.root.position.y=.62;
await say('hachi',"この いわ、ちょうど いい\nたかさだなあ。§この岩、ちょうどいい\n高さだなあ。",{f:'normal'});
sfx('gon');c.hachi.face('shock');
await say('hachi',"えっ、うごいた！？§えっ、動いた！？",{f:'shock'});
await Hi('right',[.3,.9,3.5],'ゆびを みぎへ うごかすと……。§指を右へ動かすと……。',v=>{r.position.x=3.4*v;c.hachi.root.position.x=3.4*v;c.hachi.root.position.y=.62+.06*S(v*20);if(Math.random()<.2)splash(r.position.x-.8,3.0,.5)},{sfx:'splash',n:6,len:.55});
await kieru('hachi');r.visible=false;koe8('hachi',2.0,2.4);
await say('hachi',"セオニョー！§セオニョー！",{f:'normal',k:'big'});
}},
{n:"のこされた くつ§残された靴",async f(){
await enter('bada',[['lilac',-1.0,2.9,.3,0,.84]]);
const k=B.kutsu(1.0,'#a8845a');add(k,.5,.03,3.5);const r=B.iwa9(1.6,'#8a8a94');add(r,1.2,-.10,2.4);
await say('lilac',"この くつは、ヨノランの……。§この靴は、ヨノランの……。",{f:'sad'});
await Ta([.5,.3,3.8],1,'さわって、|くつを ひろおう。§さわって、|靴を拾おう。',async()=>{sfx('soft');await tween(.4,v=>k.position.set(.5-1.0*v,.03+.7*v,3.5-.2*v))});
await say('lilac',"いわさん、わたしも\nつれて いって！§岩さん、わたしも\n連れて行って！",{f:'normal'});
k.visible=false;await Hi('right',[.8,.9,3.3],'ゆびを みぎへ うごかして、|いわと いっしょに わたろう。§指を右へ動かして、|岩と一緒に渡ろう。',v=>{const x=1.2+2.0*v;r.position.x=x;c.lilac.root.position.x=v<.15?mix(-1,x,v/.15):x;c.lilac.root.position.y=v<.15?.62*v/.15:.62},{sfx:'splash',n:6});
await read("うみの むこうで ヨノランは、\nおうさまに なって いました。§海の向こうでヨノランは、\n王様になっていました。");
}},
{n:"まっくらやみ§真っ暗闇",async f(){
await enter('silak',[['kuro',-1.0,2.7,.3,0,.9],['kijishiro',1.3,2.9,-.3,0,.8]]);
await say('kuro',"ひも つきも きえた！§日も月も消えた！",{f:'shock'});
await Ta([0,1.0,3.5],3,'さわって、|てさぐりで すすもう。§さわって、|手探りで進もう。',async i=>{sfx('step');await read(br(['ゴツン！ これは はしら。§ゴツン！これは柱。','ふにゃ。これは ねこの おなか。§ふにゃ。これは猫のお腹。','「……おうさま、わたしです。」§「……王様、わたしです。」'][i]))});
await say('kijishiro',"ひと つきの せいが、うみを\nわたって しまったのです。§日と月の精が、海を\n渡ってしまったのです。",{f:'normal'});
await say('kuro',"すぐに むかえに いくのじゃ！§すぐに迎えに行くのじゃ！",{f:'normal'});
}},
{n:"ひかりの きぬ§光の絹",async f(){
await enter('kungy',[['hachi',-1.5,2.8,.4,0,.86],['lilac',0,2.8,0,0,.86],['tare',1.8,3.1,-.4,0,.72]]);
await say('hachi',"わたしが ここへ きたのは、\nてんの はからいです。§わたしがここへ来たのは、\n天のはからいです。",{f:'normal'});
await say('lilac',"かわりに、わたしの きぬを\nもって いって ください。§代わりに、わたしの絹を\n持って行ってください。",{f:'happy'});
const h=B.hataO(.95,'#f0e0ff');add(h,.95,.03,3.6);await Hi('left',[.9,.8,4.0],'ゆびを ひだりへ うごかして、|きぬを おろう。§指を左へ動かして、|絹を織ろう。',v=>{h.position.y=.03+.02*Math.abs(S(v*40))},{sfx:'koto',n:9,len:.55});
const w=NK.glow('#fff0c8',2.2,.8);add(w,.95,.9,3.3);sfx('chime');Ba(.95,1.1,3.7,40,['#fff','#ffe890','#e0c8ff']);
await say('lilac',"これで、てんを\nまつって ください。§これで、天を祭ってください。",{f:'normal'});
}},
{n:"おかえり、ひかり§おかえり、光",async f(){
await enter('bada',[['kuro',-1.3,2.8,.4,0,.9],['kijishiro',1.4,2.9,-.4,0,.8]]);
L9('yorK','#05070f',.05);const t9=B.taiyo(.42),m9=B.tsuki8(.28);add(t9,-.9,.6,1.0);add(m9,1.0,.6,1.0);t9.visible=m9.visible=false;const u=B.uki9(1.2,'#f0e0ff');add(u,0,.03,3.7);
await say('kuro',"どうか、ひかりを……。§どうか、光を……。",{f:'normal'});
t9.visible=m9.visible=true;L9('umis',undefined,2);await Hi('up',[0,1.3,3.2],'ゆびを うえへ うごかして、|ひと つきを のぼらせよう！§指を上へ動かして、|日と月をのぼらせよう！',v=>{t9.position.y=.6+2.3*v;m9.position.y=.6+2.1*v},{sfx:'sparkle',n:7});
sfx('chime');Ba(0,2.2,2,70);mina(['kuro','kijishiro']);
await say('kuro',"あかるい！ みんなの\nかおが みえる！§明るい！みんなの顔が見える！",{f:'happy'});
await say('kijishiro',"……おうさま、ずっと わたしの\nしっぽを にぎって います。§……王様、ずっとわたしの\nしっぽを握っています。",{f:'flat'});
}}]});

/* ── 第16章 ── */
NK.SHO({no:16,t:"たけの はの へいたい§竹の葉の兵隊",nm:{gin:"ユレおう§ユレ王",boss:"ミチュおう§ミチュ王",ushi:"キム・ユシン",tare:"たけの へいたい§竹の兵隊",cream:"たけの へいたい§竹の兵隊",abi:"たけの へいたい§竹の兵隊",kijishiro:"へいし§兵士"},kigae:k=>{HM.kigae('gin','ouA',HM.IS.ouA);HM.kigae('boss','ouG',HM.IS.ouG);HM.kigae('ushi','yusi',HM.IS.yusi);HM.kigae('tare','shouT',HM.IS.shouT);HM.kigae('cream','shouT',HM.IS.shouT);HM.kigae('abi','shouT',HM.IS.shouT);HM.kigae('kijishiro','shouA',HM.IS.shouA);},music:MU,Q:[["だい1もん。\nたすけに きた へいたいの\nめじるしは？§第1問。\n助けに来た兵隊の\n目じるしは？",["みみに さした たけの は§耳に挿した竹の葉","あかい ぼうし§赤い帽子","ながい しっぽ§長いしっぽ"],0,"せいかい！\nどこから きたのか、だれも\nしらなかったんだ。§正解！\nどこから来たのか、だれも\n知らなかったんだ。"],["だい2もん。\nたたかいの あと、たけの はは\nどこに あった？§第2問。\n戦いの後、竹の葉は\nどこにあった？",["かわの なか§川の中","ミチュおうの おはか§ミチュ王のお墓","ゆみの なか§弓の中"],1,"せいかい！\nおうさまが たすけて くれたと\nわかったんだ。§正解！\n王様が助けてくれたと\n分かったんだ。"],["だい3もん。\nおはかに あいに きた しょうぐんは？§第3問。\nお墓に会いに来た将軍は？",["チュモン","キム・ユシン","タルヘ"],1,"せいかい！\nくにを まもって ほしいと、\nミチュおうが ひきとめたよ。§正解！\n国を守ってほしいと、\nミチュ王が引き止めたよ。"]],
R:{d:[['竹','たけ'],'の　',['葉','は'],'の　',['兵隊','へいたい']],w:SHI,i:"ユレおうの とき、みやこが せめられて こまって いた。そこへ みみに たけの はを さした へいたいが あらわれ、たすけて きえる。たけの はは ミチュおうの おはかの まえに つもって いた。のちに しょうぐん ユシンの たましいが おこった ときも、ミチュおうが なだめた。§ユレ王の時、都が攻められて困っていた。そこへ耳に竹の葉を挿した兵隊が現れ、助けて消える。竹の葉はミチュ王のお墓の前に積もっていた。のちに将軍ユシンの魂が怒った時も、ミチュ王がなだめた。",k:"いなく なった ひとも、みんなを まもって いる。§いなくなった人も、みんなを守っている。",s:KOTO,L:["ミチュおうは キム・アルチの しそんで、キムの みょうじで はじめて おうに なった ひと。§ミチュ王はキム・アルチの子孫で、キムの名字で初めて王になった人。","おはかは「たけが あらわれた おはか（竹現陵）」と よばれ、キョンジュに のこって いる。§お墓は「竹が現れたお墓（竹現陵）」と呼ばれ、キョンジュに残っている。","ユシンは 7せいきの しょうぐん。ミチュおうより ずっと あとの ひとで、ふたりは たましいに なって あったと いう はなし。§ユシンは7世紀の将軍。ミチュ王よりずっと後の人で、二人は魂になって会ったという話。"]},G:{n:"はっぱの へいたい§葉っぱの兵隊"},P:[
{n:"こまった みやこ§困った都",async f(){
await enter('sila',[['gin',-1.0,2.7,.3,0,.9],['kijishiro',1.2,2.9,-.3,0,.82]]);
await say('kijishiro',"てきが おおすぎます！\nおしかえせません！§敵が多すぎます！\n押し返せません！",{f:'shock'});
await Ha('left',3,[0,1.0,3.5],'ゆびを ひだりへ はらって、|もんを しめよう！§指を左へ払って、|門を閉めよう！',async i=>{sfx('gon');Ba(2.2,1.0,2.6,12,['#c8b090'],1);await tween(.25,v=>{c.gin.tiltG.rotation.z=.08*S(v*PI*2)})});
await say('gin',"だれか……たすけて くれ！§だれか……助けてくれ！",{f:'sad'});
sfx('whoosh');fl8(20,['#7ac058','#a8d870','#5aa03e'],.7);
await read("そのとき、みどりの かぜが\nふきました。§その時、緑の風が\n吹きました。");
}},
{n:"たけの はの なかま§竹の葉の仲間",async f(){
await enter('sila',[['abi',-1.5,2.8,.3,0,.82],['tare',0,2.8,0,0,.82],['cream',1.5,2.8,-.3,0,.82]]);
await say('abi',"さがって いて！§下がっていて！",{f:'angry'});
const Q9=[-1.5,0,1.5].map((x,i)=>{const o=B.tateN(.9,['#5a9a3e','#7ac058','#4a8a34'][i],'#e8f4c8');add(o,x,.05,3.9);o.scale.setScalar(.01);return o});
await Ta([0,.7,4.1],3,'さわって、|たてを ならべよう！§さわって、|盾を並べよう！',async i=>{sfx('clang',i*2);await tween(.3,v=>Q9[i].scale.setScalar(.01+.9*v),'back');Ba(Q9[i].position.x,.6,4,16,['#a8d870','#fff'])});
koe8('kijishiro',2.2,2.4);
await say('kijishiro',"みんな みみに、\nたけの はを さしている！§みんな耳に、\n竹の葉を挿している！",{f:'wide',k:'big'});
await say('tare',"いけー！ ニャーっ！§行けー！ニャーっ！",{f:'happy'});
}},
{n:"きえた へいたい§消えた兵隊",async f(){
await enter('takeP',[['gin',-1.0,2.8,.3,0,.88],['kijishiro',1.2,2.9,-.3,0,.8]]);
await say('gin',"てきは いなく なった。\nおれいを いわなくちゃ。§敵はいなくなった。\nお礼を言わなくちゃ。",{f:'wide'});
await say('kijishiro',"それが、だれも いないのです。§それが、だれもいないのです。",{f:'normal'});
const Y=[...Array(4)].map((_,i)=>{const o=new T.Group();for(let k=0;k<3;k++){const q=me(new T.SphereGeometry(.09,10,8),['#7ac058','#5aa03e'][k%2],o,(k-1)*.10,.05,0);q.scale.set(.5,.2,1.9);q.rotation.y=(k-1)*.5}HM.keep(o);add(o,-1.7+1.1*i,.03,4.0);return o});
await ks(Y,'さわって、|おちて いる はを|ひろおう。（あと {n}）§さわって、|落ちている葉を拾おう。（あと{n}）'.replaceAll('|','\n'),async p=>{sfx('paper',p.i*2);await tween(.3,v=>p.o.scale.setScalar(1-.99*v))});
await say('gin',"この はは、どこへ\nつづいて いるんだ？§この葉は、どこへ\n続いているんだ？",{f:'normal'});
}},
{n:"ミチュおうの おはか§ミチュ王のお墓",async f(){
await enter('supy',[['gin',-1.5,3.0,.4,0,.84]]);
const k=new T.Group();me(new T.SphereGeometry(1.1,34,18,0,PI*2,0,PI*.5),'#6aa85a',k,0,0,0).scale.y=.75;for(let i=0;i<34;i++){const a=i*2.4,r=.9+.35*((i*7)%5)/5,q=me(new T.SphereGeometry(.07,8,6),i%2?'#8ac860':'#a8d870',k,r*S(a),.05,Math.abs(r*Co(a))+.35);q.scale.set(.5,.25,1.8);q.rotation.y=a}HM.keep(k);add(k,.7,.03,2.1);
await say('gin',"たけの はが、こんなに\nつもって いる……！§竹の葉が、こんなに\n積もっている……！",{f:'wide'});
await Os([.7,1.0,3.0],1.8,'ながく おさえて、|ありがとうを つたえよう。§長くおさえて、|ありがとうを伝えよう。',v=>{if(Math.random()<.2)Ba(.7+rnd(-.6,.6),.8,2.6,4,['#a8d870','#ffe890'],.8)});
put('boss',.7,2.0,0,0,.84);c.boss.blob.visible=false;await H.stand(['boss']);const w=NK.glow('#d8ffb0',2.6,.7);add(w,.7,1.4,1.7);c.boss.root.position.y=.80;sfx('sparkle');
await say('boss',"おはかに はいっても、\nまだまだ げんきやで。§お墓に入っても、\nまだまだ元気やで。",{f:'happy'});
await say('gin',"ミチュおうさま！§ミチュ王様！",{f:'happy'});
}},
{n:"おこった しょうぐん§怒った将軍",async f(){
await enter('supy',[['boss',-1.1,2.7,.3,0,.88],['ushi',1.2,2.7,-.3,0,.9]]);
await read("それから なんびゃくねんも あと。§それから何百年も後。");
await say('ushi',"わたしは くにの\nために はたらいた。\nなのに しそんが いじめられて いる！§わたしは国のために働いた。\nなのに子孫がいじめられている！",{f:'angry'});
await say('ushi',"もう とおくへ いきます！§もう遠くへ行きます！",{f:'angry'});
await Ta([1.2,1.0,3.4],3,'さわって、|しょうぐんを なだめよう。§さわって、|将軍をなだめよう。',async i=>{sfx('soft',i*2);c.ushi.face(['angry','sad','normal'][i]);hop('ushi',.06)});
await say('boss',"わいと あんたが まもらな、\nだれが みんなを まもるんや。§わいとあんたが守らな、\nだれがみんなを守るんや。",{f:'normal'});
await say('ushi',"……わかりました。のこります。§……分かりました。残ります。",{f:'normal'});
await say('boss',"ほな、たけの はの おちゃでも\nのもか。§ほな、竹の葉のお茶でも\n飲もか。",{f:'happy'});
}}]});

/* ── 第17章 ── */
NK.SHO({no:17,t:"おとうとを むかえに§弟を迎えに",nm:{ushi:"チェサン",kuro:"ヌルチおう§ヌルチ王",kijishiro:"ポヘ",gin:"コグリョの おう§コグリョの王",saba:"へいし§兵士",tare:"へいし§兵士"},kigae:k=>{HM.kigae('ushi','keraC',HM.IS.keraC);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('kijishiro','keraB',HM.IS.keraB);HM.kigae('gin','ouB',HM.IS.ouB);HM.kigae('saba','shouA',HM.IS.shouA);HM.kigae('tare','shouA',HM.IS.shouA);},music:MU,Q:[["だい1もん。\nポヘは どこに とめられて いた？§第1問。\nポヘはどこに留められていた？",["コグリョ","にほん§日本","ローマ"],0,"せいかい！\nなかよしの しるしに、\nおくられて いたんだ。§正解！\n仲よしのしるしに、\n送られていたんだ。"],["だい2もん。\nおいかけて きた へいしの やは\nどう なって いた？§第2問。\n追いかけてきた兵士の矢は\nどうなっていた？",["ひが ついて いた§火が付いていた","やじりが ぬいて あった§矢じりが抜いてあった","きんで できて いた§金でできていた"],1,"せいかい！\nだから あたっても\nいたく なかったんだ。§正解！\nだから当たっても\n痛くなかったんだ。"],["だい3もん。\nへいしは なぜ\nたすけて くれた？§第3問。\n兵士はなぜ\n助けてくれた？",["おなかが すいた§お腹がすいた","ねむかった§眠かった","ポヘが いつも やさしかった§ポヘがいつも優しかった"],2,"せいかい！\nまわりの ひとに、いつも\nしんせつに して いたんだ。§正解！\n周りの人に、いつも\n親切にしていたんだ。"]],
R:{d:[['弟','おとうと'],'を　',['迎','むか'],'えに'],w:SHI,i:"ヌルチおうの おとうと ポヘは、コグリョに おくられた まま かえれなかった。ちえの ある チェサンが ひとりで きたへ いき、こっそり にげる ひを きめる。よなかの うみべまで おっての へいしが きたが、やじりを ぬいた やを はなった。ポヘに しんせつに された おんがえしだった。§ヌルチ王の弟ポヘは、コグリョに送られたまま帰れなかった。知恵のあるチェサンが一人で北へ行き、こっそり逃げる日を決める。夜中の海辺まで追っ手の兵士が来たが、矢じりを抜いた矢を放った。ポヘに親切にされた恩返しだった。",k:"やさしく した ことは、いつか じぶんを たすけて くれる。§優しくしたことは、いつか自分を助けてくれる。",s:KOTO,L:["むかしは、くにどうしの やくそくの しるしに、おうの かぞくを あいての くにへ おくる ことが あった。§昔は、国同士の約束のしるしに、王の家族を相手の国へ送ることがあった。","この ほんでは「キム・ジェサン（金堤上）」、『三国史記』では「パク・チェサン（朴堤上）」と いう なまえ。§この本では「キム・ジェサン（金堤上）」、『三国史記』では「パク・チェサン（朴堤上）」という名前。","425ねんごろの ことと かかれて いる。§425年頃のことと書かれている。"]},G:{n:"やを よけて にげよう§矢をよけて逃げよう"},P:[
{n:"あいたい おとうと§会いたい弟",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['ushi',-1.5,2.9,.4,0,.86]]);
await read("ごちそうの せきで、おうは\nなみだを こぼしました。§ごちそうの席で、王は\n涙をこぼしました。");
await say('kuro',"おとうとの ポヘは、コグリョへ\nいった まま。\nなんねんも かえれんのじゃ。§弟のポヘは、コグリョへ行ったまま。\n何年も帰れんのじゃ。",{f:'sad'});
await Ta([0,1.0,3.4],2,'さわって、|なみだを ふいて あげよう。§さわって、|涙をふいてあげよう。',async i=>{sfx('soft',i*2);Ba(0,1.2,3.2,8,['#a8d8ff','#fff'])});
await say('ushi',"むずかしい しごとこそ、\nやる ねうちが あります。§難しい仕事こそ、\nやる値打ちがあります。",{f:'normal'});
await say('ushi',"わたしが いきましょう。§わたしが行きましょう。",{f:'happy'});
}},
{n:"こっそり きたへ§こっそり北へ",async f(){
await enter('mauly',[['ushi',-1.2,2.9,.4,0,.86],['kijishiro',1.2,2.9,-.4,0,.84]]);
await say('ushi',"ポヘさま。シルラから\nきました。§ポヘ様。シルラから来ました。",{f:'normal'});
await say('kijishiro',"しーっ。……ほんとうに？§しーっ。……本当に？",{f:'wide'});
await say('ushi',"15にちの よる、みなとで\nまちます。§15日の夜、港で待ちます。",{f:'normal'});
await Ta([0,1.0,3.5],3,'さわって、|ひそひそ そうだん しよう。§さわって、|ひそひそ相談しよう。',async i=>{sfx('soft',i);hop(i%2?'kijishiro':'ushi',.06);await read(br(['「びょうきの ふりを して……§「病気のふりをして……','なんにちか ねて いて……§何日か寝ていて……','よる、そっと でる！」§夜、そっと出る！」'][i]))});
await say('kijishiro',"……くしゃみの\nれんしゅうも する？§……くしゃみの練習もする？",{f:'flat'});
}},
{n:"よるの みなと§夜の港",async f(){
await enter('baday',[['kijishiro',-1.9,2.9,.4,0,.84]]);
await Hi('right',[-1,.9,3.5],'ゆびを みぎへ うごかして、|みなとまで はしろう！§指を右へ動かして、|港まで走ろう！',v=>{c.kijishiro.root.position.x=-1.9+2.2*v;c.kijishiro.root.position.y=.08*Math.abs(S(v*30))},{sfx:'step',n:9});
await Aw('saba',-1.9,3.0,.4,.8);await Aw('tare',-2.5,3.5,.5,.68);
await say('saba',"いたぞ！ ポヘさまだ！§いたぞ！ポヘ様だ！",{f:'shock'});
await say('kijishiro',"みつかった……！§見つかった……！",{f:'shock'});
}},
{n:"やじりの ない や§矢じりのない矢",async f(){
await enter('baday',[['kijishiro',1.2,2.9,-.4,0,.84],['saba',-1.5,2.9,.4,0,.84],['tare',-2.3,3.4,.5,0,.7]]);
await say('saba',"うてー！§撃てー！",{f:'normal'});
await Ta([.2,1.3,3.3],4,'さわって、|やを とばして みよう。§さわって、|矢を飛ばしてみよう。',async i=>{const a=B.ya9(.8);add(a,-1.1,1.1,3.0);sfx('whoosh');await fly(a,.9,.8+.1*i,3.0,.3,.3);sfx('pop',i*2);Ba(.9,.9,3.1,8,['#fff']);a.rotation.z=.8;a.position.y=.1;a.visible=i>2});
await say('kijishiro',"……あれ？ いたく ない。\nさきっぽが、ぬいて ある！§……あれ？痛くない。\n先っぽが、抜いてある！",{f:'wide'});
await say('saba',"いつも やさしくして\nくれた ポヘさまを、\nほんとうに うてる ものか。§いつも優しくしてくれたポヘ様を、\n本当に撃てるものか。",{f:'normal'});
await say('tare',"はやく、いって ください！§早く、行ってください！",{f:'happy'});
}},
{n:"ただいま、あにうえ§ただいま、兄上",async f(){
await enter('sila',[['kuro',-1.0,2.6,.3,0,.92],['kijishiro',1.3,2.9,-.3,0,.84],['ushi',2.3,3.3,-.4,0,.74]]);
await say('kijishiro',"あにうえ……。ただいま。§兄上……。ただいま。",{f:'sad'});
await say('kuro',"ポヘ！ おおきく なって……！§ポヘ！大きくなって……！",{f:'sad'});
await Os([.1,1.0,3.4],2.0,'ながく おさえて、|きょうだいの だっこ。§長くおさえて、|兄弟の抱っこ。',v=>{const u=Math.min(1,v*1.2);c.kuro.root.position.x=-1.0+.6*u;c.kijishiro.root.position.x=1.3-.8*u});
sfx('chime');Ba(0,1.4,3.2,40,['#f8b0c0','#fff','#ffe27a']);
await say('kuro',"でも、もう ひとり……。\nミヘは、うみの むこうじゃ。§でも、もう一人……。\nミヘは、海の向こうじゃ。",{f:'sad'});
await say('ushi',"……はい。§……はい。",{f:'normal'});
}}]});

/* ── 第18章 ── */
NK.SHO({no:18,t:"うみを みつめる つま§海を見つめる妻",nm:{ushi:"チェサン",shiro:"つま§妻",kuro:"ヌルチおう§ヌルチ王",kijishiro:"ポヘ",cream:"ミヘ",gin:"うみの むこうの おう§海の向こうの王",saba:"みはり§見張り"},kigae:k=>{HM.kigae('ushi','keraC',HM.IS.keraC);HM.kigae('shiro','kohi',HM.IS.kohi);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('kijishiro','keraB',HM.IS.keraB);HM.kigae('cream','keraA',HM.IS.keraA);HM.kigae('gin','ouB',HM.IS.ouB);HM.kigae('saba','shouA',HM.IS.shouA);},music:MU,Q:[["だい1もん。\nチェサンは いえの まえを\nどう した？§第1問。\nチェサンは家の前を\nどうした？",["よらずに うみへ いった§寄らずに海へ行った","ごはんを たべた§ご飯を食べた","ねて いった§寝て行った"],0,"せいかい！\nかおを みると、つらくて\nいけなく なるからだよ。§正解！\n顔を見ると、つらくて\n行けなくなるからだよ。"],["だい2もん。\nチェサンは おとうとの ミヘを\nどうやって にがした？§第2問。\nチェサンは弟のミヘを\nどうやって逃がした？",["そらを とんだ§空を飛んだ","あさの きりに まぎれた§朝の霧に紛れた","あなを ほった§穴を掘った"],1,"せいかい！\nじぶんは のこって、\nじかんを かせいだんだ。§正解！\n自分は残って、\n時間を稼いだんだ。"],["だい3もん。\nつまは どこで まって いた？§第3問。\n妻はどこで待っていた？",["いちば§市場","おふろ§お風呂","うみの みえる やまの うえ§海の見える山の上"],2,"せいかい！\nむすめたちと いっしょに、\nうみを みつめたんだ。§正解！\n娘たちと一緒に、\n海を見つめたんだ。"]],
R:{d:[['海','うみ'],'を　',['見','み'],'つめる　',['妻','つま']],w:SHI,i:"ヌルチおうの もう ひとりの おとうと ミヘは、うみの むこうの くにに とめられて いた。チェサンは いえにも よらず うみを わたり、ミヘを あさの きりに まぎれて にがす。じぶんは のこり、かえらなかった。つまは やまの うえから うみを みつめつづけ、やまの かみに なったと いう。§ヌルチ王のもう一人の弟ミヘは、海の向こうの国に留められていた。チェサンは家にも寄らず海を渡り、ミヘを朝の霧に紛れて逃がす。自分は残り、帰らなかった。妻は山の上から海を見つめ続け、山の神になったという。",k:"やくそくを まもった ひとにも、まっている かぞくが いた。§約束を守った人にも、待っている家族がいた。",s:KOTO,L:["もどった ミヘを むかえて、おうは うたい おどったと いう。その うたが「ウソッコク（憂息曲）」。「しんぱいが おわる うた」と いう いみ。§戻ったミヘを迎えて、王は歌い踊ったという。その歌が「ウソッコク（憂息曲）」。「心配が終わる歌」という意味。","もとの はなしでは、チェサンは うみの むこうの くに「倭」で いのちを うしなう。5せいきの はじめごろの ことと される。§元の話では、チェサンは海の向こうの国「倭」で命を失う。5世紀の初め頃のこととされる。","つまが いしに なったと いう はなしは、のちの いいつたえ。この ほんには「やまの かみに なった」と ある。§妻が石になったという話は、後の言い伝え。この本には「山の神になった」とある。"]},G:{n:"きりに かくれて§霧に隠れて"},P:[
{n:"もう ひとりの おとうと§もう一人の弟",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['ushi',-1.5,2.9,.4,0,.86],['kijishiro',1.5,2.9,-.4,0,.82]]);
await say('kuro',"ポヘが もどって、うれしい。\nでも、かたほうの めだけ\nもどった ような きもちじゃ。§ポヘが戻って、うれしい。\nでも、片方の目だけ\n戻ったような気持ちじゃ。",{f:'sad'});
await say('kijishiro',"ミヘは まだ、うみの\nむこうに……。§ミヘはまだ、海の向こうに……。",{f:'sad'});
await Ta([0,1.0,3.4],2,'さわって、|おうの せなかを なでよう。§さわって、|王の背中をなでよう。',async i=>{sfx('soft',i*2);c.kuro.face(i?'normal':'sad')});
await say('ushi',"わたしが、むかえに いきます。§わたしが、迎えに行きます。",{f:'normal'});
}},
{n:"いえに よらずに§家に寄らずに",async f(){
await enter('bada',[['shiro',-1.6,2.9,.5,0,.84]]);
const f=B.nfune(1.1,'#9a6438','#e8e0c8');add(f,.8,.05,2.3);put('ushi',.8,2.4,0,0,.54);await H.stand(['ushi']);No(f,[['ushi',-.05,.32,.10]]);
await say('shiro',"あなた！ まって！§あなた！待って！",{f:'shock'});
await say('ushi',"……かおを\nみたら、いけなく なる。§……顔を見たら、行けなくなる。",{f:'normal'});
await Hi('right',[.4,1.0,3.4],'ゆびを みぎへ うごかして、|ふねを だそう。§指を右へ動かして、|船を出そう。',v=>{f.position.x=.8+2.6*v;c.shiro.root.position.x=-1.6+.9*v},{sfx:'splash',n:6});
await read("チェサンは、てだけ おおきく\nふりました。§チェサンは、手だけ大きく\n振りました。");
await say('shiro',"いって らっしゃい……。§行ってらっしゃい……。",{f:'sad'});
}},
{n:"きりの あさ§霧の朝",async f(){
await enter('bada',[['ushi',-1.3,2.8,.3,0,.88],['cream',.9,2.8,-.2,0,.84]]);
L9('kawL','#c8d4dc',.01);const K=[...Array(6)].map((_,i)=>{const o=B.kumo9(.85,'#e4eaf0');add(o,-2.1+.85*i,.5+.4*(i%2),1.9);return o});
await say('ushi',"ミヘさま、きりが\nこい。いまです。§ミヘ様、霧が濃い。今です。",{f:'normal'});
await say('cream',"あなたも いっしょに！§あなたも一緒に！",{f:'sad'});
await say('ushi',"ふたりとも きえたら、すぐに\nおわれます。\nわたしが のこります。§二人とも消えたら、すぐに追われます。\nわたしが残ります。",{f:'normal'});
await Os([0,1.0,3.5],2.2,'ながく おさえて、|ふたりの わかれを みまもろう。§長くおさえて、|二人の別れを見守ろう。',v=>{const u=Math.min(1,v*1.2);c.ushi.root.position.x=-1.3+.5*u;c.cream.root.position.x=.9-.3*u});
await say('cream',"ちちの ように おもって\nいます……。§父のように思っています……。",{f:'sad'});
await Hi('right',[.9,1.0,3.5],'ゆびを そーっと みぎへ。|きりの なかへ にがそう。§指をそーっと右へ。|霧の中へ逃がそう。',v=>{c.cream.root.position.x=.6+2.6*v},{sfx:'soft',n:5});
}},
{n:"わたしは シルラの ひと§わたしはシルラの人",async f(){
await enter('kungy',[['ushi',0,2.8,0,0,.88],['gin',1.6,2.7,-.4,0,.92],['saba',-1.6,3.0,.4,0,.8]]);
await say('saba',"ミヘが いない！ にがしたな！§ミヘがいない！逃がしたな！",{f:'shock'});
await say('gin',"わしの けらいに なれば、\nほうびを たくさん やろう。§わしの家来になれば、\n褒美をたくさんやろう。",{f:'normal'});
await Ta([0,1.0,3.4],3,'さわって、|チェサンの こころを きこう。§さわって、|チェサンの心を聞こう。',async i=>{sfx('gon',i*3);await read(br(['「わたしは シルラの ひと。§「わたしはシルラの人。','シルラの こいぬに なっても、§シルラの子犬になっても、','ほかの くにの|けらいには なりません」§ほかの国の家来にはなりません」'][i]))});
await say('gin',"……おしい ひとじゃ。§……惜しい人じゃ。",{f:'sad'});
await read("チェサンは、ふるさとへ\nかえりませんでした。§チェサンは、故郷へ\n帰りませんでした。");
}},
{n:"やまの うえの つま§山の上の妻",async f(){
await enter('baday',[['shiro',0,2.7,0,0,.88]]);
await read("ミヘは ぶじに かえり、\nおうは うれしなみだを\nながしました。§ミヘは無事に帰り、\n王はうれし涙を流しました。");
await read("でも、つまは むすめたちと\nやまに のぼり、\nまいにち うみを みつめました。§でも、妻は娘たちと山に登り、\n毎日海を見つめました。");
const g=NK.glow('#ffe8b0',1.6,.0);add(g,0,1.0,2.4);await Te([-1.4,-.5,.5,1.4].map((x,i)=>V(x,1.9+.25*(i%2),2.4)),'さわって、|うみに あかりを ともそう。（あと {n}）§さわって、|海に明かりをともそう。（あと{n}）',async p=>{const o=NK.glow('#ffe8b0',.9,1);add(o,[-1.4,-.5,.5,1.4][p.i],1.9+.25*(p.i%2),2.2);sfx('ting',p.i*3);Ba([-1.4,-.5,.5,1.4][p.i],2,2.4,10,['#ffe8b0','#fff'])});
await say('shiro',"ここから、みえて いますよ。§ここから、見えていますよ。",{f:'normal'});
await read("つまは やまの かみに なり、いまも\nうみを ゆく ひとを\nみまもると いいます。§妻は山の神になり、今も\n海を行く人を見守るといいます。");
}}]});
}
