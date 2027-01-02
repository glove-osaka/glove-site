/* 三国遺事 第5幕 */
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
/* ── 第38章 ── */
NK.SHO({no:38,t:"ひょうたんの おどり§ひょうたんの踊り",nm:{kinme:"ウォニョ",cream:"むらびと§村人",tare:"むらびと§村人",kijishiro:"こども§子ども",shiro:"おぼうさん§お坊さん"},kigae:k=>{if([0,1].includes(k))HM.kigae('kinme','souB',HM.IS.souB);if([2,3,4,5].includes(k))HM.kigae('kinme','hitoB',HM.IS.hitoB);HM.kigae('kijishiro','hitoA',HM.IS.hitoA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('shiro','souA',HM.IS.souA);},music:MU,Q:[["だい1もん。\nウォニョは なにを もって おどった？§第1問。\nウォニョは何を持って踊った？",["ひょうたん","かさ§傘","さかな§魚"],0,"せいかい！\nへんな かたちの ひょうたんを\nどうぐに したんだ。§正解！\n変な形のひょうたんを\n道具にしたんだ。"],["だい2もん。\nウォニョは どこで うまれた？§第2問。\nウォニョはどこで生まれた？",["おしろ§お城","みちばたの きの した§道端の木の下","ふねの うえ§船の上"],1,"せいかい！\nいえに かえる とちゅうで\nうまれたんだ。§正解！\n家に帰る途中で\n生まれたんだ。"],["だい3もん。\nウォニョの うたで、むらの ひとは？§第3問。\nウォニョの歌で、村の人は？",["おこった§怒った","ねむった§眠った","ほとけさまの なまえを おぼえた§仏様の名前を覚えた"],2,"せいかい！\nもじを よめない ひとにも\nこころが とどいたよ。§正解！\n文字を読めない人にも\n心が届いたよ。"]],
R:{d:['ひょうたんの　',['踊','おど'],'り'],w:SHI,i:"ウォニョは、みちばたの きの したで うまれた。おぼうさんに なって たくさんの ほんを かいたが、もじを よめない ひとには とどかない。そこで ふつうの ふくに きがえ、ひょうたんを もって、うたい おどりながら むらを まわった。まずしい ひとも こどもも、ほとけさまの なを しる ように なった。§ウォニョは、道端の木の下で生まれた。お坊さんになってたくさんの本を書いたが、文字を読めない人には届かない。そこで普通の服に着替え、ひょうたんを持って、歌い踊りながら村を回った。貧しい人も子どもも、仏様の名を知るようになった。",k:"むずかしい ことを、だれにでも わかる ように とどけた ひと。§難しいことを、だれにでも分かるように届けた人。",s:KOTO,L:["ウォニョは「元暁」と かく。「はじめての あけぼの」と いう いみ。617ねんから 686ねん。§ウォニョは「元暁」と書く。「初めてのあけぼの」という意味。617年から686年。","「どうくつで のんだ おいしい みずが、あさ みたら どくろの みずだった」と いう ゆうめいな はなしは、べつの ほんに ある。§「洞窟で飲んだおいしい水が、朝見たらどくろの水だった」という有名な話は、別の本にある。","ひょうたんの なまえは「ムエ（無碍）」。「なにも じゃまする ものが ない」と いう いみ。§ひょうたんの名前は「ムエ（無碍）」。「何も邪魔するものがない」という意味。"]},G:{n:"ひょうたんで おどろう§ひょうたんで踊ろう"},P:[
{n:"きの したの あかちゃん§木の下の赤ちゃん",async f(){
await enter('supl',[['cream',-1.0,2.8,.3,0,.84],['tare',1.6,3.0,-.4,0,.78]]);
await say('tare',"いえまで まにあわない！§家まで間に合わない！",{f:'shock'});
await say('cream',"だいじょうぶ。この\nきの したで。§大丈夫。この木の下で。",{f:'normal'});
const n=NK.glow('#ffe8a0',1.8,.8);add(n,.1,.6,3.0);await Ta([.1,.8,3.4],3,'さわって、|きに きものを かけよう。§さわって、|木に着物を掛けよう。',async i=>{sfx('paper');Ba(-.4+.4*i,1.4,3.0,10,['#e8c8e8','#fff'])});
await Aw('kinme',.1,3.1,0,.5);sfx('chime');Ba(.1,.9,3.2,30);
await say('cream',"げんきな こ！§元気な子！",{f:'happy'});
await say('kinme',"おぎゃー！\n……もう、うたいたい。§おぎゃー！……もう、歌いたい。",{f:'happy'});
}},
{n:"やまほどの ほん§山ほどの本",async f(){
await enter('jeol',[['kinme',-1.0,2.7,.3,0,.88],['shiro',1.5,2.9,-.4,0,.82]]);
await read("ウォニョは おぼうさんに なって、\nほんを たくさん かきました。§ウォニョはお坊さんになって、\n本をたくさん書きました。");
await Ta([.3,.9,3.7],5,'さわって、|ほんを つもう。§さわって、|本を積もう。',async i=>{sfx('paper');const o=B.hon9(.7);add(o,.35+.04*S(i*2),.03+.13*i,3.3);o.rotation.y=.2*S(i*3);Ba(.35,.3+.13*i,3.6,10,['#fff','#ffe27a'])});
await say('shiro',"100さつは ありますよ！§100冊はありますよ！",{f:'wide'});
await say('kinme',"でも、むらの ひとは\nもじを よめない。§でも、村の人は\n文字を読めない。",{f:'sad'});
await say('kinme',"だれに とどくのだろう……。§だれに届くのだろう……。",{f:'normal'});
}},
{n:"へんな ひょうたん§変なひょうたん",async f(){
await enter('maul',[['kinme',0,2.8,0,0,.88],['tare',1.5,3.0,-.4,0,.76]]);
await read("ウォニョは おぼうさんの\nふくを ぬぎ、\nふつうの ひとに なりました。§ウォニョはお坊さんの服を脱ぎ、\n普通の人になりました。");
const hy=()=>{const g=new T.Group(),m=mt('#d8a850',{roughness:.5});me(new T.SphereGeometry(.24,20,16),m,g,0,.24,0);me(new T.SphereGeometry(.15,18,14),m,g,0,.56,0);me(new T.CylinderGeometry(.02,.035,.14,8),'#6a8a3a',g,0,.76,0);me(new T.TorusGeometry(.12,.025,8,20),'#c8402e',g,0,.44,0,PI/2);return HM.keep(g)};const o=hy();await De(o,-1.0,.05,3.6,1);
await say('kinme',"この ひょうたん、\nかおみたいだ。\nいっしょに おどろう！§このひょうたん、顔みたいだ。\n一緒に踊ろう！",{f:'happy'});
await Ta([-.6,1.0,3.5],5,'さわって、|ひょうたんと おどろう！§さわって、|ひょうたんと踊ろう！',async i=>{sfx('taiko');await tween(.35,v=>{o.rotation.z=.5*S(v*PI*2);o.position.y=.05+.35*S(v*PI);c.kinme.root.rotation.y=(i%2?-1:1)*v*PI*2;c.kinme.root.position.y=.15*S(v*PI)});Ba(-.5,1.2,3.3,12)});
await say('tare',"……あの ひと、だいじょうぶ？§……あの人、大丈夫？",{f:'flat'});
}},
{n:"わらわれても§笑われても",async f(){
await enter('maul',[['kinme',0,2.7,0,0,.88],['cream',-1.6,2.9,.4,0,.8],['kijishiro',1.5,3.0,-.4,0,.6],['tare',2.3,3.3,-.5,0,.72]]);
await say('tare',"えらい おぼうさん\nだった ひとが、あんな……。§偉いお坊さんだった人が、\nあんな……。",{f:'flat'});
await say('cream',"うふふ、へんなの。§うふふ、変なの。",{f:'flat'});
const hy=()=>{const g=new T.Group(),m=mt('#d8a850',{roughness:.5});me(new T.SphereGeometry(.24,20,16),m,g,0,.24,0);me(new T.SphereGeometry(.15,18,14),m,g,0,.56,0);me(new T.CylinderGeometry(.02,.035,.14,8),'#6a8a3a',g,0,.76,0);me(new T.TorusGeometry(.12,.025,8,20),'#c8402e',g,0,.44,0,PI/2);return HM.keep(g)};const o=hy();add(o,-.75,.05,3.5);await Os([0,1.0,3.5],2.2,'ながく おさえて、|ウォニョを おうえんしよう。§長くおさえて、|ウォニョを応援しよう。',v=>{c.kinme.root.position.y=.12*Math.abs(S(v*7));o.rotation.z=.35*S(v*8);if(Math.random()<.2)Ba(0,1.5,3,4,['#ffe890','#f8b0c0'],1)});c.kinme.root.position.y=0;
await say('kinme',"いいよ、わらって。\nわらうと、こころが ひらくから。§いいよ、笑って。\n笑うと、心が開くから。",{f:'happy'});
await say('kijishiro',"ねえ、その うた\nおしえて！§ねえ、その歌教えて！",{f:'happy'});
}},
{n:"みんなの うた§みんなの歌",async f(){
await enter('maul',[['kinme',0,2.7,0,0,.88],['cream',-1.5,2.9,.4,0,.8],['tare',1.5,2.9,-.4,0,.78],['kijishiro',2.4,3.4,-.4,0,.6]]);
await say('kinme',"ほんは よめなくても、\nうたなら、はたけでも\nうたえる！§本は読めなくても、\n歌なら、畑でも歌える！",{f:'happy'});
await Ta([0,1.0,3.5],4,'さわって、|みんなで うたおう！§さわって、|みんなで歌おう！',async i=>{sfx('koto',i*3);mina(['cream','tare','kijishiro','kinme']);Ba(-1.2+.8*i,1.6,3.1,14,['#ffe890','#fff','#f8b0c0'])});
await say('cream',"もじは よめないけど、\nこれなら おぼえられる！§文字は読めないけど、\nこれなら覚えられる！",{f:'happy'});
await say('tare',"わしも、ほとけさまを\nしったぞ！§わしも、仏様を知ったぞ！",{f:'happy'});
}}]});

/* ── 第39章 ── */
NK.SHO({no:39,t:"ふりむいた おとうさん§振り向いたお父さん",nm:{kinme:"ウォニョ",usumike:"ヨソクひめ§ヨソク姫",kijishiro:"ソルチョン",gin:"けらい§家来",cream:"まちの ひと§町の人",tare:"こども§子ども"},kigae:k=>{if([0,1,2,3].includes(k))HM.kigae('kinme','souB',HM.IS.souB);if([4,5].includes(k))HM.kigae('kinme','hitoB',HM.IS.hitoB);HM.kigae('usumike','kohi',HM.IS.kohi);HM.kigae('kijishiro','keraC',HM.IS.keraC);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nソルチョンは なにで\nゆうめい？§第1問。\nソルチョンは何で\n有名？",["はやぐい§早食い","かんじを じぶんの くにの ことばで\nよむ くふう§漢字を自分の国の言葉で\n読む工夫","かけっこ"],1,"せいかい！\nむずかしい ほんを、みんなが\nよめる ように したんだ。§正解！\n難しい本を、みんなが\n読めるようにしたんだ。"],["だい2もん。\nおとうさんが なくなった あと、\nソルチョンは なにを つくった？§第2問。\nお父さんが亡くなった後、\nソルチョンは何を作った？",["おとうさんの ぞう§お父さんの像","おおきな ふね§大きな船","ひょうたん"],0,"せいかい！\nいつまでも そばに\nいて ほしかったんだね。§正解！\nいつまでもそばに\nいてほしかったんだね。"],["だい3もん。\nおじぎを すると、ぞうは？§第3問。\nおじぎをすると、像は？",["とんで いった§飛んで行った","わらいだした§笑い出した","ふりむいた§振り向いた"],2,"せいかい！\nほんを かいた ひとの じだいも、\nまだ ふりむいた ままだったって。§正解！\n本を書いた人の時代も、\nまだ振り向いたままだったって。"]],
R:{d:[['振','ふ'],'り',['向','む'],'いた　お',['父','とう'],'さん'],w:SHI,i:"ウォニョは ヨソクひめと であい、むすこ ソルチョンが うまれる。ソルチョンは、かんじの ほんを じぶんの くにの ことばで よむ くふうを して、みんなに ひろめた。ウォニョが なくなると、ソルチョンは ちちの ぞうを つくる。よこで おじぎを すると、ぞうが ふりむいた。§ウォニョはヨソク姫と出会い、息子ソルチョンが生まれる。ソルチョンは、漢字の本を自分の国の言葉で読む工夫をして、みんなに広めた。ウォニョが亡くなると、ソルチョンは父の像を作る。横でおじぎをすると、像が振り向いた。",k:"おやから こへ、とどけたい こころは うけつがれて いく。§親から子へ、届けたい心は受け継がれていく。",s:KOTO,L:["ソルチョンは「薛聡」と かく。シルラの かしこい 10にんの ひとりに かぞえられる。§ソルチョンは「薛聡」と書く。シルラの賢い10人の一人に数えられる。","かんじを つかって じぶんの くにの ことばを かく くふうを「イドゥ（吏読）」と いう。ハングルが できる 700ねんいじょう まえの こと。§漢字を使って自分の国の言葉を書く工夫を「イドゥ（吏読）」という。ハングルができる700年以上前のこと。","『三国遺事』には、ぞうが「いまも まだ ふりむいて いる」と かかれて いる。§『三国遺事』には、像が「今もまだ振り向いている」と書かれている。"]},G:{n:"かんじの えあわせ§漢字の絵合わせ"},P:[
{n:"かわに どぼん§川にどぼん",async f(){
await enter('gang',[['kinme',-1.0,2.8,.3,0,.88],['gin',1.5,2.9,-.4,0,.82]]);
await read("ウォニョが、まだ おぼうさん\nだった ころの はなしです。§ウォニョが、まだお坊さん\nだった頃の話です。");
await say('kinme',"♪だれか おのを かして おくれ。\nてんを ささえる\nはしらを きろう。§♪だれか斧を貸しておくれ。\n天を支える柱を切ろう。",{f:'normal'});
await say('gin',"おうさまの\nつかいです。おしろへ……。§王様の使いです。お城へ……。",{f:'normal'});
await Hi('right',[-.4,.9,3.5],'ゆびを みぎへ うごかして、|はしを わたろう。§指を右へ動かして、|橋を渡ろう。',v=>{c.kinme.root.position.x=-1.0+1.3*v;c.kinme.tiltG.rotation.z=-.25*v},{sfx:'step',n:5});
sfx('splash');splash(.4,3.0,1.3);await tween(.3,v=>c.kinme.root.position.y=-.35*v);await wait(.3);c.kinme.root.position.y=0;
await say('kinme',"……わざとじゃ\nないよ。たぶん。§……わざとじゃないよ。多分。",{f:'flat'});
}},
{n:"かしこい こ§賢い子",async f(){
await enter('kung',[['usumike',-1.3,2.8,.3,0,.86],['kinme',0,2.7,0,0,.88],['kijishiro',1.4,2.9,-.4,0,.62]]);
await read("ぬれた ふくを かわかした えんで、\nヨソクひめと なかよく なりました。§ぬれた服を乾かした縁で、\nヨソク姫と仲良くなりました。");
await say('usumike',"うまれた こは ソルチョン。§生まれた子はソルチョン。",{f:'happy'});
await Ta([1.4,.9,3.4],3,'さわって、|あたまを なでよう。§さわって、|頭をなでよう。',async i=>{sfx('ting',i*3);hop('kijishiro',.12);Ba(1.4,1.1,3.2,10,['#f8b0c0','#fff'])});
await say('kijishiro',"おとうさん、ぼく、\nほんが だいすき！§お父さん、ぼく、\n本が大好き！",{f:'happy'});
await say('kinme',"……ひょうたんも、いいぞ。§……ひょうたんも、いいぞ。",{f:'happy'});
}},
{n:"みんなが よめる ほん§みんなが読める本",async f(){
await enter('sila',[['kijishiro',0,2.7,0,0,.86],['cream',-1.5,2.9,.4,0,.8],['tare',1.5,3.0,-.4,0,.62]]);
await say('cream',"かんじの ほんは、\nむずかしくて よめないの。§漢字の本は、\n難しくて読めないの。",{f:'sad'});
await say('kijishiro',"では、ぼくらの ことばで\nよめる ように しよう。§では、ぼくらの言葉で\n読めるようにしよう。",{f:'normal'});
await Mo([B.hon9(.7),B.hon9(.7)],'さわって、|ほんを くらべよう。§さわって、|本を比べよう。',['そのままの かんじ。むずかしい。§そのままの漢字。難しい。','じぶんの くにの|よみかたを つけた ほん。§自分の国の読み方を付けた本。']);
await say('tare',"よめた！ おもしろーい！§読めた！面白ーい！",{f:'happy'});
await say('kijishiro',"おとうさんの うたと、\nおなじだ。みんなに とどいた。§お父さんの歌と、\n同じだ。みんなに届いた。",{f:'happy'});
}},
{n:"おとうさんの ぞう§お父さんの像",async f(){
await enter('jeoly',[['kijishiro',-1.1,2.8,.3,0,.86]]);
await read("やがて ウォニョは\nなくなりました。§やがてウォニョは亡くなりました。");
await say('kijishiro',"いつまでも、そばに いて。§いつまでも、そばにいて。",{f:'sad'});
const F9=new T.Group(),K9=mt('#c89860',{roughness:.95});me(new T.CylinderGeometry(.5,.56,.2,24),mt('#a8a49c',{roughness:.9}),F9,0,.1,0);const G9=new T.Group();me(new T.SphereGeometry(.42,22,16),K9,G9,0,.36,0).scale.y=1.05;me(new T.SphereGeometry(.32,22,16),K9,G9,0,.95,0);for(const e of[-1,1])me(new T.ConeGeometry(.10,.2,14),K9,G9,e*.19,1.26,0);G9.position.y=.2;F9.add(G9);HM.keep(F9);add(F9,.9,.03,2.6);G9.scale.setScalar(.05);
await Os([.9,.9,3.4],2.4,'ながく おさえて、|つちで ぞうを つくろう。§長くおさえて、|土で像を作ろう。',v=>{G9.scale.setScalar(.05+.95*Math.min(1,v/2.2));if(Math.random()<.25)Ba(.9,.5+.4*v,3.2,4,['#c89860','#ffe890'],1)});G9.scale.setScalar(1);sfx('chime');Ba(.9,1.3,3.1,40,['#ffe890','#fff']);
await say('kijishiro',"……にて いるかな。\nひげが、ちょっと ちがうかな。§……似ているかな。\nひげが、ちょっと違うかな。",{f:'normal'});
}},
{n:"ふりむいた§振り向いた",async f(){
await enter('jeol',[['kijishiro',-1.2,2.8,.4,0,.86],['kinme',.8,2.6,0,0,.86]]);
const d9=new T.Group();me(new T.CylinderGeometry(.5,.56,.2,24),mt('#a8a49c',{roughness:.9}),d9,0,.1,0);HM.keep(d9);add(d9,.8,.03,2.6);c.kinme.root.position.y=.2;c.kinme.face('close');c.kinme.root.rotation.y=.9;ojigi(['kijishiro']);
await say('kijishiro',"おとうさん。ほんを\nよめる ひとが、ふえましたよ。§お父さん。本を読める人が、\n増えましたよ。",{f:'normal'});
naoru(['kijishiro']);await Hi('left',[.6,1.0,3.5],'ゆびを ひだりへ うごかして、|ぞうを みて いよう。§指を左へ動かして、|像を見ていよう。',v=>{c.kinme.root.rotation.y=.9-1.7*v},{sfx:'soft',n:3});
sfx('chime');c.kinme.face('happy');Ba(.6,1.3,3.1,50,['#ffe890','#fff','#f8b0c0']);
await say('kijishiro',"ふりむいた……！§振り向いた……！",{f:'shock'});
await read("ぞうは、いつまでも\nふりむいた ままだったと いいます。§像は、いつまでも\n振り向いたままだったといいます。");
await say('kijishiro',"……おとうさん。\nひょうたん、ならって\nおけば よかった。§……お父さん。\nひょうたん、習っておけばよかった。",{f:'happy'});
}}]});

/* ── 第40章 ── */
NK.SHO({no:40,t:"ふたりの しゅぎょうしゃ§二人の修行者",nm:{kijishiro:"プドゥク",cream:"パクパク",shiro:"むすめさん§娘さん",tare:"むらびと§村人"},kigae:k=>{HM.kigae('kijishiro','souB',HM.IS.souB);HM.kigae('cream','souA',HM.IS.souA);HM.kigae('shiro','kohiA',HM.IS.kohiA);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nよるに たずねて きた むすめを、\nパクパクは どう した？§第1問。\n夜に訪ねて来た娘を、\nパクパクはどうした？",["ことわった§断った","ごちそうした§ごちそうした","おどった§踊った"],0,"せいかい！\nしゅぎょうの きまりを\nまもろうと したんだ。§正解！\n修行の決まりを\n守ろうとしたんだ。"],["だい2もん。\nプドゥクは なぜ いれて あげた？§第2問。\nプドゥクはなぜ入れてあげた？",["ねぼけて いた§寝ぼけていた","くらい やまで こまって いたから§暗い山で困っていたから","さみしかった§寂しかった"],1,"せいかい！\n「ひとを たすけるのも\nしゅぎょう」と かんがえたんだ。§正解！\n「人を助けるのも修行」と\n考えたんだ。"],["だい3もん。\nむすめさんの しょうたいは？§第3問。\n娘さんの正体は？",["キツネ","おひめさま§お姫様","かんのんさま§観音様"],2,"せいかい！\nふたりの こころを\nみに きて いたんだね。§正解！\n二人の心を\n見に来ていたんだね。"]],
R:{d:[['二','ふた'],['人','り'],'の　',['修','しゅ'],['行','ぎょう'],['者','しゃ']],w:SHI,i:"なかよしの プドゥクと パクパクは、やまの べつべつの いえで しゅぎょうして いた。ある よる、みちに まよった むすめが くる。パクパクは きまりを まもって ことわり、プドゥクは いれて あげた。おさんを てつだい、おゆを わかすと、おゆが きんいろに なる。むすめは かんのんさま だった。プドゥクは のこりの おゆを パクパクに わけ、ふたりとも ほとけさまに なった。§仲よしのプドゥクとパクパクは、山の別々の家で修行していた。ある夜、道に迷った娘が来る。パクパクは決まりを守って断り、プドゥクは入れてあげた。お産を手伝い、お湯を沸かすと、お湯が金色になる。娘は観音様だった。プドゥクは残りのお湯をパクパクに分け、二人とも仏様になった。",k:"きまりより たいせつな ものは、めの まえの ひとを たすける こころ。§決まりより大切なものは、目の前の人を助ける心。",s:KOTO,L:["「努肹夫得」と「怛怛朴朴」と かく。709ねんの ことと かかれて いる。§「努肹夫得」と「怛怛朴朴」と書く。709年のことと書かれている。","かんのんさまは、ひとびとの こえを きいて たすける ほとけさま。この ほんには なんども でて くる。§観音様は、人々の声を聞いて助ける仏様。この本には何度も出てくる。","おゆが すこし たりず、パクパクの からだには きんいろで ない ところが のこったと いう。§お湯が少し足りず、パクパクの体には金色でない所が残ったという。"]},G:{n:"おゆを わかそう§お湯を沸かそう"},P:[
{n:"となりどうしの やま§隣同士の山",async f(){
await enter('supl',[['kijishiro',-1.3,2.8,.3,0,.86],['cream',1.3,2.8,-.3,0,.84]]);
await say('kijishiro',"パクパク、ぼくは\nいわの したに すむよ。§パクパク、ぼくは岩の下に住むよ。",{f:'happy'});
await say('cream',"わたしは きたの いえ。まいにち\nしずかに しゅぎょう するぞ。§わたしは北の家。毎日\n静かに修行するぞ。",{f:'normal'});
await Ta([0,1.0,3.5],3,'さわって、|ふたりと いっしょに いのろう。§さわって、|二人と一緒に祈ろう。',async i=>{sfx('soft',i*3);Ba(0,1.2,3.2,10,['#ffe890','#fff']);if(i===2)await read(br('3ねんが たちました。§3年が経ちました。'))});
await say('cream',"……しずかすぎて、ねむい。§……静かすぎて、眠い。",{f:'flat'});
}},
{n:"いれられません§入れられません",async f(){
await enter('supy',[['cream',1.2,2.8,-.3,0,.84],['shiro',-1.3,2.9,.4,0,.82]]);
await say('shiro',"みちに まよいました。\nひとばん とめて ください。§道に迷いました。\n一晩泊めてください。",{f:'sad'});
await say('cream',"おてらは しずかに\nまもる ところ。\nほかを あたって ください。§お寺は静かに守る所。\nほかを当たってください。",{f:'normal'});
await Hi('left',[-1.0,.9,3.5],'ゆびを ひだりへ うごかして、|よみちを あるこう。§指を左へ動かして、|夜道を歩こう。',v=>{c.shiro.root.position.x=-1.3-1.5*v;c.cream.face(v>.6?'flat':'normal')},{sfx:'step',n:6});
await say('cream',"……あれで、よかったのかな。§……あれで、よかったのかな。",{f:'flat'});
}},
{n:"どうぞ、なかへ§どうぞ、中へ",async f(){
await enter('supy',[['kijishiro',1.0,2.8,-.3,0,.86],['shiro',-1.0,2.9,.3,0,.82]]);
await say('shiro',"みちに まよいました……。§道に迷いました……。",{f:'sad'});
await say('kijishiro',"まよなかの やまで\nおいかえしたら、\nなんの ための しゅぎょうだろう。§真夜中の山で追い返したら、\n何のための修行だろう。",{f:'normal'});
await say('kijishiro',"どうぞ。せまいけれど。§どうぞ。狭いけれど。",{f:'happy'});
await Os([0,1.0,3.5],2.0,'ながく おさえて、|あかりを ともそう。§長くおさえて、|明かりをともそう。',v=>{if(!B.a39){B.a39=NK.glow('#ffc860',.3,.95);add(B.a39,0,1.2,2.9)}B.a39.scale.setScalar(.3+1.9*Math.min(1,v))});
B.a39=null;
await say('shiro',"……あいたた。あかちゃんが、\nうまれそうです。§……あいたた。赤ちゃんが、\n生まれそうです。",{f:'shock'});
await say('kijishiro',"ええっ！？ い、いま！？§ええっ！？い、今！？",{f:'shock'});
}},
{n:"きんいろの おゆ§金色のお湯",async f(){
await enter('horaana',[['kijishiro',-1.5,2.9,.4,0,.86]]);
await read("プドゥクは わらを しき、\nおゆを わかしました。§プドゥクはわらを敷き、\nお湯を沸かしました。");
const t=new T.Group(),mz=new T.MeshStandardMaterial({color:'#8ad0e8',roughness:.2});me(new T.CylinderGeometry(.75,.65,.55,30),'#a8703c',t,0,.28,0);for(const y of[.14,.44])me(new T.TorusGeometry(.73,.025,8,36),'#6a4424',t,0,y,0,PI/2);me(new T.CylinderGeometry(.68,.68,.03,30),mz,t,0,.55,0);HM.keep(t);add(t,.6,.03,2.9);
await Ta([.6,.8,3.5],4,'さわって、|おゆを たそう。§さわって、|お湯を足そう。',async i=>{sfx('splash');splash(.6,3.0,.4);await tween(.3,v=>mz.color.lerpColors(new T.Color('#8ad0e8'),new T.Color('#ffd040'),(i+v)/4));Ba(.6,1.0,3.2,12,['#ffe27a','#fff'])});
await Aw('shiro',.6,2.5,0,.84);const w=NK.glow('#ffe890',3.2,.9);add(w,.6,1.2,2.0);sfx('chime');Ba(.6,1.3,2.9,50,['#ffe27a','#fff']);
await say('shiro',"わたしは かんのん。あなたの\nこころに、\nあいに きたのです。§わたしは観音。あなたの心に、\n会いに来たのです。",{f:'happy'});
await say('kijishiro',"おゆが、きんいろ……！§お湯が、金色……！",{f:'wide'});
}},
{n:"ふたりで いっしょに§二人で一緒に",async f(){
await enter('ten9',[['kijishiro',-.9,2.8,.3,0,.88],['cream',1.1,2.8,-.3,0,.86]]);
await say('cream',"わたしは、きまりばかり みて、\nひとを みて いなかった……。§わたしは、決まりばかり見て、\n人を見ていなかった……。",{f:'sad'});
await say('kijishiro',"おゆが まだ のこって いるよ。\nいっしょに はいろう！§お湯がまだ残っているよ。\n一緒に入ろう！",{f:'happy'});
await Ta([1.1,1.0,3.5],4,'さわって、パクパクに|おゆを かけよう！§さわって、パクパクに|お湯をかけよう！',async i=>{sfx('splash');Ba(1.1,1.4,3.2,22,['#ffe27a','#fff']);hop('cream',.1)});
await read("ふたりは きんいろに かがやいて、\nくもに のって いきました。§二人は金色に輝いて、\n雲に乗って行きました。");
await say('cream',"……おしりだけ、きんいろに\nならない。§……おしりだけ、金色にならない。",{f:'flat'});
}}]});

/* ── 第41章 ── */
NK.SHO({no:41,t:"カワウソと まめの へいたい§カワウソと豆の兵隊",nm:{ushi:"ヘトン",gin:"りゅう§竜",usumike:"とうの おひめさま§唐のお姫様",kinme:"ししょう§師匠",tare:"まめの へいたい§豆の兵隊",cream:"まめの へいたい§豆の兵隊"},kigae:k=>{if([0].includes(k))HM.kigae('ushi','hitoD',HM.IS.hitoD);if([1,2,3,4,5].includes(k))HM.kigae('ushi','souB',HM.IS.souB);HM.kigae('gin','ryuO',HM.IS.ryuO);HM.kigae('usumike','kohiU',HM.IS.kohiU);HM.kigae('kinme','souA',HM.IS.souA);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('cream','keraC',HM.IS.keraC);},music:MU,Q:[["だい1もん。\nヘトンは なぜ おぼうさんに なった？§第1問。\nヘトンはなぜお坊さんになった？",["カワウソの ははの こころを みたから§カワウソの母の心を見たから","ふくが かっこいい§服がかっこいい","ねぼう したから§寝坊したから"],0,"せいかい！\nこを まもる すがたに、\nむねを うたれたんだ。§正解！\n子を守る姿に、\n胸を打たれたんだ。"],["だい2もん。\nまめは なにに かわった？§第2問。\n豆は何に変わった？",["おかし§お菓子","へいたい§兵隊","ほし§星"],1,"せいかい！\nしろい まめと くろい まめが\nちからを あわせたよ。§正解！\n白い豆と黒い豆が\n力を合わせたよ。"],["だい3もん。\nさいごに りゅうへ なにを した？§第3問。\n最後に竜へ何をした？",["とじこめた§閉じ込めた","しかった§叱った","ころさない やくそくを おしえた§殺さない約束を教えた"],2,"せいかい！\nそれで びょうきが\nおさまったんだ。§正解！\nそれで病気が\n治まったんだ。"]],
R:{d:['カワウソと　',['豆','まめ'],'の　',['兵','へい'],['隊','たい']],w:SHI,i:"わかい ヘトンは カワウソを つかまえ、いのちを うばって しまった。よくあさ、ほねは じぶんの すへ もどり、5ひきの こを だいて いた。ヘトンは おどろき、おぼうさんに なる。とうで、まめを へいたいに かえて おひめさまの びょうきを おいだすと、びょうきの もとの りゅうが うらんで あばれる。ヘトンは りゅうを たおさず、「いきものを ころさない」と いう やくそくを おしえた。§若いヘトンはカワウソを捕まえ、命を奪ってしまった。翌朝、骨は自分の巣へ戻り、5匹の子を抱いていた。ヘトンは驚き、お坊さんになる。唐で、豆を兵隊に変えてお姫様の病気を追い出すと、病気の元の竜が恨んで暴れる。ヘトンは竜を倒さず、「生き物を殺さない」という約束を教えた。",k:"いのちの おもさに きづいた ひとは、てきの いのちも たいせつに する。§命の重さに気づいた人は、敵の命も大切にする。",s:KOTO,L:["ヘトンは「恵通」と かく。7せいきの おぼうさん。ひたいに「王」の じの ような きずが あったと いう。§ヘトンは「恵通」と書く。7世紀のお坊さん。額に「王」の字のような傷があったという。","びょうきを おいはらう はなしは、むかしの ひとの ねがい。ほんとうの びょうきは おいしゃさんに みて もらおう。§病気を追い払う話は、昔の人の願い。本当の病気はお医者さんに診てもらおう。","カワウソの はなしは、この ほんの なかでも とくに よく しられて いる。§カワウソの話は、この本の中でも特によく知られている。"]},G:{n:"まめを とばそう§豆を飛ばそう"},P:[
{n:"おかあさんの ほね§お母さんの骨",async f(){
await enter('gang',[['ushi',-1.2,2.8,.3,0,.88]]);
await read("わかい ころ、ヘトンは カワウソの\nいのちを うばって しまいました。§若い頃、ヘトンはカワウソの\n命を奪ってしまいました。");
await say('ushi',"……あれ？ ほねが ない。\nどこへ いったんだ？§……あれ？骨がない。\nどこへ行ったんだ？",{f:'wide'});
await Te([0,1,2,3].map(i=>V(-.6+.55*i,.2,3.8)),'さわって、|あしあとを たどろう。（あと {n}）§さわって、|足跡をたどろう。（あと{n}）',async p=>{const g=new T.Group();for(const[x,z]of[[0,0],[-.06,-.08],[.06,-.08]])me(new T.SphereGeometry(x?.03:.05,10,8),'#8a6a4a',g,x,.01,z);HM.keep(g);add(g,-.6+.55*p.i,.03,3.8);sfx('soft',p.i*2)});
const kw=(s)=>{const g=new T.Group(),m=mt('#8a5a3a',{roughness:.9});me(new T.SphereGeometry(.16,16,12),m,g,0,.14,0).scale.set(.9,.8,1.5);me(new T.SphereGeometry(.11,16,12),m,g,0,.22,.22);for(const e of[-1,1]){me(new T.SphereGeometry(.03,10,8),m,g,e*.08,.32,.18);me(new T.SphereGeometry(.015,8,6),'#1a1210',g,e*.045,.25,.32)}me(new T.SphereGeometry(.05,10,8),'#f0dcc0',g,0,.19,.30);g.scale.setScalar(s);return HM.keep(g)};for(let i=0;i<5;i++)add(kw(.62),.9+.27*i,.03,2.9+.12*(i%2));const gl=NK.glow('#ffe8c0',1.6,.8);add(gl,1.45,.5,2.5);
await read("ほねは すへ もどり、\n5ひきの こを だいて いました。§骨は巣へ戻り、\n5匹の子を抱いていました。");
await say('ushi',"……ごめん。ぼくは、\nおかあさんを……。§……ごめん。ぼくは、\nお母さんを……。",{f:'sad'});
}},
{n:"ひばちの ヘトン§火鉢のヘトン",async f(){
await enter('jeol',[['ushi',0,2.8,0,0,.88],['kinme',1.6,2.9,-.4,0,.86]]);
await read("ヘトンは おぼうさんに なり、\nとうへ わたりました。§ヘトンはお坊さんになり、\n唐へ渡りました。");
await say('kinme',"とおい くにの ひとに、\nおしえる ことは ない。§遠い国の人に、\n教えることはない。",{f:'normal'});
const h=new T.Group();me(new T.CylinderGeometry(.26,.18,.2,22),'#4a4a58',h,0,.1,0);const f=B.hono7(.6);f.position.y=.18;h.add(f);HM.keep(h);add(h,0,1.25,2.75);h.scale.setScalar(.8);
await Os([0,1.3,3.4],2.4,'ながく おさえて、|ヘトンの ねがいを おうえん しよう。§長くおさえて、|ヘトンの願いを応援しよう。',v=>{c.ushi.face(v>1?'angry':'flat');if(Math.random()<.3)Ba(0,1.6,3.0,3,['#ffb050','#ffe27a'],1)});
await say('kinme',"あたまに ひばちを\nのせて まつとは！§頭に火鉢をのせて待つとは！",{f:'shock'});
await say('kinme',"わかった。その\nこころに おしえよう。§分かった。その心に教えよう。",{f:'happy'});
await say('ushi',"……あちち。よいこは\nまね しないでね。§……あちち。よい子はまねしないでね。",{f:'flat'});
}},
{n:"まめの へいたい§豆の兵隊",async f(){
await enter('kungy',[['usumike',1.6,2.9,-.4,0,.8],['ushi',-1.5,2.9,.4,0,.86]]);
await say('usumike',"……からだが おもいの。§……体が重いの。",{f:'sad'});
await say('ushi',"しろい まめを\nぎんの うつわへ。\nくろい まめを きんの うつわへ。§白い豆を銀の器へ。\n黒い豆を金の器へ。",{f:'normal'});
for(const[x,k,q]of[[-.5,'#d8dce8','#fffaf0'],[.5,'#f4c83a','#2a2430']]){const g=new T.Group();me(new T.CylinderGeometry(.28,.16,.16,24),k,g,0,.08,0);for(let i=0;i<7;i++)me(new T.SphereGeometry(.05,10,8),q,g,.13*S(i*.9),.18,.13*Co(i*.9));HM.keep(g);add(g,x,.03,3.8)}
await Ta([0,.5,4.0],2,'さわって、|まめを へいたいに しよう！§さわって、|豆を兵隊にしよう！',async i=>{sfx('pop',i*4);Ba(i?.5:-.5,.5,3.7,24,i?['#2a2430','#ffe27a']:['#fff','#d8dce8']);await Aw(i?'cream':'tare',i?.55:-.45,2.9,0,.62)});
await say('tare',"しろい まめ、さんじょう！§白い豆、参上！",{f:'happy'});
await say('cream',"くろい まめも、いっしょに！§黒い豆も、一緒に！",{f:'happy'});
await Ha('right',3,[0,1.1,3.5],'ゆびを みぎへ はらって、|びょうきを おいだそう！§指を右へ払って、|病気を追い出そう！',async i=>{sfx('whoosh');hop('tare',.2);hop('cream',.2);Ba(.9,1.2,3.0,16,['#8a7a9a','#fff'])});
await say('usumike',"……すっかり かるく なったわ！§……すっかり軽くなったわ！",{f:'happy'});
}},
{n:"おこった りゅう§怒った竜",async f(){
await enter('supy',[['ushi',-1.5,2.9,.4,0,.88]]);
const r=B.ryuB(1.1,'#7a4a9a',8);add(r,1.0,.6,2.0);Yu(r,.6,.15,2);sfx('rumble');await Aw('gin',1.3,2.8,-.4,.9);
await say('gin',"おれの すみかを うばったな！\nしかえしだ！§俺のすみかを奪ったな！\n仕返しだ！",{f:'angry'});
await say('ushi',"……その めは、さみしい めだ。§……その目は、寂しい目だ。",{f:'normal'});
await Ta([1.3,1.1,3.4],4,'さわって、|りゅうの いかりを しずめよう。§さわって、|竜の怒りを鎮めよう。',async i=>{sfx('soft',i*2);c.gin.face(['angry','angry','flat','sad'][i]);Ba(1.3,1.4,3.1,10,['#c8b0ff','#fff'])});
await say('gin',"……だれも、はなしを\nきいて くれなかった。§……だれも、話を聞いてくれなかった。",{f:'sad'});
}},
{n:"ころさない やくそく§殺さない約束",async f(){
await enter('gang',[['ushi',-1.0,2.8,.3,0,.88],['gin',1.1,2.8,-.3,0,.9]]);
await say('ushi',"むかし、ぼくは\nカワウソの おかあさんの\nいのちを うばった。§昔、ぼくはカワウソのお母さんの\n命を奪った。",{f:'normal'});
await say('ushi',"きみを たおしたら、また\nおなじだ。\nだから、やくそく しよう。§君を倒したら、また同じだ。\nだから、約束しよう。",{f:'normal'});
await Os([0,1.0,3.4],2.0,'ながく おさえて、|ゆびきりを しよう。§長くおさえて、|指切りをしよう。',v=>{const u=Math.min(1,v*1.2);c.ushi.root.position.x=-1.0+.35*u;c.gin.root.position.x=1.1-.35*u});
sfx('chime');Ba(0,1.2,3.3,40,['#a8e0ff','#fff','#ffe890']);
await say('gin',"もう、だれの いのちも\nうばわない。§もう、だれの命も奪わない。",{f:'happy'});
await say('ushi',"……みて いて\nくれたかな、カワウソさん。§……見ていてくれたかな、カワウソさん。",{f:'happy'});
}}]});

/* ── 第42章 ── */
NK.SHO({no:42,t:"チョシンの ゆめ§チョシンの夢",nm:{kijishiro:"チョシン",usumike:"キムけの むすめ§キム家の娘",tare:"こども§子ども",cream:"こども§子ども",kinme:"おぼうさん§お坊さん"},kigae:k=>{if([0,5].includes(k))HM.kigae('kijishiro','souB',HM.IS.souB);if([1,2,3].includes(k))HM.kigae('kijishiro','hitoD',HM.IS.hitoD);if([4].includes(k))HM.kigae('kijishiro','souB',HM.IS.souB);if([0,1].includes(k))HM.kigae('usumike','kohi',HM.IS.kohi);if([2,3,4,5].includes(k))HM.kigae('usumike','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('kinme','souA',HM.IS.souA);},music:MU,Q:[["だい1もん。\nチョシンは なにを ねがった？§第1問。\nチョシンは何を願った？",["すきな むすめと くらす こと§好きな娘と暮らすこと","おおきな いえ§大きな家","そらを とぶ こと§空を飛ぶこと"],0,"せいかい！\nかんのんさまに、なんねんも\nおねがい したんだ。§正解！\n観音様に、何年も\nお願いしたんだ。"],["だい2もん。\nゆめの なかの 40ねんは？§第2問。\n夢の中の40年は？",["ずっと あそんで いた§ずっと遊んでいた","びんぼうで つらかった§貧乏でつらかった","うみで くらした§海で暮らした"],1,"せいかい！\nすきな ひとと いても、つらい ことは\nあるんだね。§正解！\n好きな人といても、つらいことは\nあるんだね。"],["だい3もん。\nめが さめたら、かみは？§第3問。\n目が覚めたら、髪は？",["みどり§緑","のびて いた§伸びていた","まっしろ§真っ白"],2,"せいかい！\nひとばんで いっしょうぶん\nいきた きが したんだ。§正解！\n一晩で一生分\n生きた気がしたんだ。"]],
R:{d:['チョシンの　',['夢','ゆめ']],w:SHI,i:"わかい おぼうさん チョシンは、キムけの むすめを すきに なり、かんのんさまに なんども ねがった。ある よる、むすめが たずねて きて、ふたりは いっしょに くらす。しかし くらしは まずしく、こどもを ひとり なくし、40ねんの あと わかれる ことに した。……めが さめると、よあけ。たった ひとばんの ゆめだった。§若いお坊さんチョシンは、キム家の娘を好きになり、観音様に何度も願った。ある夜、娘が訪ねて来て、二人は一緒に暮らす。しかし暮らしは貧しく、子どもを一人亡くし、40年の後別れることにした。……目が覚めると、夜明け。たった一晩の夢だった。",k:"ほしい ものが てに はいっても、それだけで しあわせとは かぎらない。§欲しいものが手に入っても、それだけで幸せとは限らない。",s:KOTO,L:["チョシンは「調信」と かく。この はなしは のちに しょうせつや えいがの もとに なった。§チョシンは「調信」と書く。この話は後に小説や映画の元になった。","ゆめで こどもを うめた ところを ほると、いしの みろくさまが でて きたと いう。§夢で子どもを葬った所を掘ると、石の弥勒様が出てきたという。","一然は この はなしの あとに「よの なかの ひとは みな、たのしい ことばかり みて いる」と かきそえた。§一然はこの話の後に「世の中の人は皆、楽しいことばかり見ている」と書き添えた。"]},G:{n:"ゆめの みち§夢の道"},P:[
{n:"どうか かなえて§どうか叶えて",async f(){
await enter('jeoly',[['kijishiro',-.9,2.8,.3,0,.86]]);
await say('kijishiro',"かんのんさま。あの ひとと\nくらしたいのです。§観音様。あの人と\n暮らしたいのです。",{f:'sad'});
await read("でも、むすめは ほかの ひとと\nけっこんする ことに なりました。§でも、娘はほかの人と\n結婚することになりました。");
await Ta([-.9,1.0,3.4],2,'さわって、|なみだを ふこう。§さわって、|涙をふこう。',async i=>{sfx('soft',i*2);Ba(-.9,1.2,3.2,8,['#a8d8ff','#fff'])});
await say('kijishiro',"……なきつかれて、ねむい……。§……泣き疲れて、眠い……。",{f:'sad'});
c.kijishiro.face('sleep');await Os([-.9,1.0,3.4],1.8,'ながく おさえて、|ねむらせて あげよう。§長くおさえて、|眠らせてあげよう。',v=>{if(Math.random()<.25)Ba(-.4,1.6,3.0,3,['#c8b0ff','#fff'],1)});
}},
{n:"あなたが すき§あなたが好き",async f(){
await enter('mauly',[['kijishiro',-1.0,2.8,.3,0,.86],['usumike',1.1,2.8,-.3,0,.84]]);
await say('usumike',"わたしも、あなたが\nすきでした。\nいっしょに くらしましょう。§わたしも、あなたが好きでした。\n一緒に暮らしましょう。",{f:'happy'});
await say('kijishiro',"ほんとうに！？ ゆめみたいだ！§本当に！？夢みたいだ！",{f:'wide'});
await Ta([0,1.4,3.3],4,'さわって、|ハートを とばそう！§さわって、|ハートを飛ばそう！',async i=>{sfx('ting',i*3);const o=B.haato(.5);add(o,-.5+.33*i,1.3,3.1);tween(1.2,v=>{o.position.y=1.3+1.2*v;o.scale.setScalar(.5*(1-v)+.01)})});
await say('kijishiro',"しあわせだなあ……！§幸せだなあ……！",{f:'happy'});
}},
{n:"40ねんの くらし§40年の暮らし",async f(){
await enter('maul',[['kijishiro',-1.3,2.8,.3,0,.86],['usumike',0,2.8,0,0,.84],['tare',1.3,3.0,-.3,0,.6],['cream',2.1,3.2,-.4,0,.56]]);
await read("こどもも うまれました。でも……。§子どもも生まれました。でも……。");
await say('tare',"おとうさん、おなか\nすいた……。§お父さん、お腹すいた……。",{f:'sad'});
await Mo([B.maru(['#c8b8a0','#b8a890','#a89880'],.6),B.uki9(.6,'#a8a098')],'さわって、|くらしを みて みよう。§さわって、|暮らしを見てみよう。',['おかゆが、ひとくちずつ。§おかゆが、一口ずつ。','つぎはぎの ふく。§継ぎはぎの服。']);
await say('usumike',"わらう ひまも なく、\nかみが しろく なりました。§笑う暇もなく、\n髪が白くなりました。",{f:'sad'});
await read("やまみちで、こどもを ひとり\nなくしました。§山道で、子どもを一人\n亡くしました。");
}},
{n:"わかれみち§別れ道",async f(){
await enter('gangy',[['kijishiro',-.8,2.8,.2,0,.86],['usumike',.8,2.8,-.2,0,.84]]);
await say('usumike',"わかい ころの しあわせは、\nくるしみの はじまり\nだったのかも。§若い頃の幸せは、\n苦しみの始まりだったのかも。",{f:'normal'});
await say('usumike',"ふたりとも たおれる\nまえに、わかれましょう。\nこどもを ふたりずつ つれて。§二人とも倒れる前に、別れましょう。\n子どもを二人ずつ連れて。",{f:'sad'});
await say('kijishiro',"……うん。§……うん。",{f:'sad'});
await Hi('right',[0,1.0,3.5],'ゆびを みぎへ うごかして、|てを はなそう。§指を右へ動かして、|手を離そう。',v=>{c.kijishiro.root.position.x=-.8-.9*v;c.usumike.root.position.x=.8+.9*v},{sfx:'soft',n:4});
L9('kinK','#4a4a7a',.8);
}},
{n:"よあけ§夜明け",async f(){
await enter('jeol',[['kijishiro',0,2.8,0,0,.88],['kinme',1.6,3.0,-.4,0,.8]]);
sfx('gon');
await say('kijishiro',"……はっ！？\nここは、おてら……？§……はっ！？ここは、お寺……？",{f:'shock'});
await say('kinme',"チョシン、かみが\nまっしろだぞ！§チョシン、髪が真っ白だぞ！",{f:'wide'});
await Ta([0,1.3,3.4],3,'さわって、|ゆめか どうか たしかめよう。§さわって、|夢かどうか確かめよう。',async i=>{sfx('ting',i*2);await read(br(['ろうそくは、まだ もえて いる。§ろうそくは、まだ燃えている。','あさごはんの においが する。§朝ご飯のにおいがする。','40ねんは、ひとばん だった。§40年は、一晩だった。'][i]))});
await say('kijishiro',"……ほしがる\nこころが、ゆきの ように\nとけて しまいました。§……欲しがる心が、雪のように\n溶けてしまいました。",{f:'normal'});
await say('kijishiro',"こまって いる ひとの\nために いきよう。\nゆめの あの こたちの ためにも。§困っている人のために生きよう。\n夢のあの子たちのためにも。",{f:'happy'});
}}]});

/* ── 第43章 ── */
NK.SHO({no:43,t:"ほうきぼしの うた§ほうき星の歌",nm:{kinme:"ユンチョン",kijishiro:"ファラン§花郎",ushi:"ファラン§花郎",cream:"ファラン§花郎",tare:"てんもんがかり§天文係",kuro:"チンピョンおう§チンピョン王"},kigae:k=>{HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('kijishiro','keraB',HM.IS.keraB);HM.kigae('ushi','choy',HM.IS.choy);HM.kigae('cream','keraC',HM.IS.keraC);HM.kigae('tare','hitoB',HM.IS.hitoB);HM.kigae('kuro','ouA',HM.IS.ouA);},music:MU,Q:[["だい1もん。\nファランたちは なにを\nしに いく ところ？§第1問。\n花郎たちは何を\nしに行くところ？",["きれいな やまへの たび§きれいな山への旅","さかなつり§魚釣り","かいもの§買い物"],0,"せいかい！\nこころと からだを\nきたえる たびだよ。§正解！\n心と体を\n鍛える旅だよ。"],["だい2もん。\nほうきぼしは なんの しるしと\nおもわれて いた？§第2問。\nほうき星は何のしるしと\n思われていた？",["たんじょうび§誕生日","わるい ことの しるし§悪いことのしるし","おまつり§お祭り"],1,"せいかい！\nむかしは、とても\nこわがられて いたんだ。§正解！\n昔は、とても\n怖がられていたんだ。"],["だい3もん。\nユンチョンは ほうきぼしを\nなんと うたった？§第3問。\nユンチョンはほうき星を\n何と歌った？",["こわい りゅう§怖い竜","おばけ","みちを はく ほし§道を掃く星"],2,"せいかい！\nつきの とおる みちを\nそうじして いるんだって。§正解！\n月の通る道を\n掃除しているんだって。"]],
R:{d:['ほうき',['星','ぼし'],'の　',['歌','うた']],w:SHI,i:"三にんの ファランが たびに でようと すると、そらに ほうきぼしが あらわれ、うみの むこうの へいも きたと しらせが はいる。みんなが こわがる なか、ユンチョンは うたを つくる。「あれは つきの みちを はく ほし」。すると ほうきぼしは きえ、へいも かえり、わざわいは よろこびに かわった。§三人の花郎が旅に出ようとすると、空にほうき星が現れ、海の向こうの兵も来たと知らせが入る。みんなが怖がる中、ユンチョンは歌を作る。「あれは月の道を掃く星」。するとほうき星は消え、兵も帰り、災いは喜びに変わった。",k:"こわい ものも、みかたを かえれば やさしく みえて くる。§怖いものも、見方を変えれば優しく見えてくる。",s:KOTO,L:["この うたは「ヘソンガ（彗星歌）」。のこって いる ヒャンガ 14しゅの ひとつ。§この歌は「ヘソンガ（彗星歌）」。残っているヒャンガ14首の一つ。","ファラン（花郎）は、シルラの わかものの あつまり。なかよく まなび、うたい、やまや かわを たびした。§花郎は、シルラの若者の集まり。仲良く学び、歌い、山や川を旅した。","ほうきぼしは、こおりと ちりの かたまり。いまは いつ くるかも わかる。§ほうき星は、氷と塵の塊。今はいつ来るかも分かる。"]},G:{n:"ほうきぼしを はこう§ほうき星をはこう"},P:[
{n:"ファランの たびじたく§花郎の旅支度",async f(){
await enter('sila',[['kijishiro',-1.4,2.8,.3,0,.84],['ushi',0,2.7,0,0,.86],['cream',1.4,2.8,-.3,0,.82]]);
await say('kijishiro',"やまの うえで\nひので、みようね！§山の上で日の出、見ようね！",{f:'happy'});
await say('ushi',"うたも うたおう！§歌も歌おう！",{f:'happy'});
await Ta([0,1.1,3.4],3,'さわって、|ファランと じゅんび しよう。§さわって、|花郎と準備しよう。',async i=>{sfx('pop',i*3);hop(['kijishiro','ushi','cream'][i],.2);await read(br(['おにぎり、よし！§おにぎり、よし！','ふえ、よし！§笛、よし！','まくら、よし！§枕、よし！'][i]))});
await say('ushi',"……まくらは、おいて いこう。§……枕は、置いて行こう。",{f:'flat'});
}},
{n:"そらの ほうき§空のほうき",async f(){
await enter('silay',[['kijishiro',-1.5,2.9,.4,0,.84],['tare',1.5,3.0,-.4,0,.78]]);
const h=new T.Group(),o=B.hoshi9(.26);o.tomosu(1);h.add(o);for(let i=0;i<9;i++){const q=NK.glow('#c8e0ff',.55-.04*i,.55-.05*i);q.position.set(.16+.17*i,.08+.09*i,-.05);h.add(q)}add(h,-3.0,1.3,1.9);
await Hi('right',[0,1.9,3.0],'ゆびを みぎへ うごかして、|そらを みあげよう。§指を右へ動かして、|空を見上げよう。',v=>{h.position.set(-3.0+2.7*v,1.3+1.0*v,1.9)},{sfx:'sparkle',n:5});
await say('tare',"ほうきぼしだ！ わるい ことが\nおきるぞ！§ほうき星だ！悪いことが\n起きるぞ！",{f:'shock'});
await say('kijishiro',"たびは、やめた ほうが\nいいかな……。§旅は、やめたほうがいいかな……。",{f:'sad'});
}},
{n:"うみから しらせ§海から知らせ",async f(){
await enter('kungy',[['kuro',0,2.6,0,0,.92],['tare',-1.5,3.0,.4,0,.78],['kinme',1.5,2.9,-.4,0,.86]]);
await say('tare',"うみの むこうの へいが、\nみえたそうです！§海の向こうの兵が、\n見えたそうです！",{f:'shock'});
await say('kuro',"ほしと、へい……。ふたつも\nいっぺんに。§星と、兵……。二つもいっぺんに。",{f:'sad'});
await Ta([0,1.0,3.4],3,'さわって、|みんなの むねを なでよう。§さわって、|みんなの胸をなでよう。',async i=>{sfx('soft',i*2);const n=['kuro','tare','kinme'][i];c[n].face(i===2?'happy':'flat')});
await say('kinme',"おうさま。うたを ひとつ、\nつくらせて ください。§王様。歌を一つ、\n作らせてください。",{f:'happy'});
await say('kuro',"うた？ いま！？§歌？今！？",{f:'wide'});
}},
{n:"あれは みちを はく ほし§あれは道を掃く星",async f(){
await enter('silayN',[['kinme',0,2.7,0,0,.88],['kijishiro',-1.6,3.0,.4,0,.8],['cream',1.6,3.0,-.4,0,.78]]);
const m=B.tsuki8(.5);add(m,1.5,2.4,1.3);const h=new T.Group(),o=B.hoshi9(.24);o.tomosu(1);h.add(o);for(let i=0;i<8;i++){const q=NK.glow('#c8e0ff',.5-.04*i,.5-.05*i);q.position.set(-.16-.17*i,.06+.05*i,-.05);h.add(q)}add(h,-.3,2.2,1.7);
await Ta([0,1.1,3.4],3,'さわって、|ユンチョンと うたおう。§さわって、|ユンチョンと歌おう。',async i=>{sfx('koto',i*4);hop('kinme',.1);await read(br(['♪みはりの ひは、へいじゃ ない。§♪見張りの火は、兵じゃない。','♪ファランを むかえる あかりだよ。§♪花郎を迎える明かりだよ。','♪あの ほしは、つきの みちを|ほうきで はいて いるんだよ。§♪あの星は、月の道を|ほうきで掃いているんだよ。'][i]))});
await Ha('right',3,[.3,2.0,3.0],'ゆびを みぎへ はらって、|ほしと みちを はこう！§指を右へ払って、|星と道を掃こう！',async i=>{sfx('whoosh');await tween(.35,v=>{h.position.x=-.3+.5*(i+v);h.rotation.z=.35*S(v*PI*2)});Ba(0+.5*i,2.1,2.1,14,['#c8e0ff','#fff'])});
await tween(.8,v=>{h.position.x=1.2+2.2*v;h.scale.setScalar(1-v*.8)});h.visible=false;
await say('kijishiro',"……なんだ、おそうじか！§……なんだ、お掃除か！",{f:'happy'});
}},
{n:"いって きます！§行ってきます！",async f(){
await enter('taeb',[['kijishiro',-1.4,2.8,.3,0,.84],['ushi',0,2.7,0,0,.86],['cream',1.4,2.8,-.3,0,.82]]);
await read("ほしは きえ、うみの へいも\nしずかに かえって いきました。§星は消え、海の兵も\n静かに帰って行きました。");
await Hi('right',[0,1.0,3.5],'ゆびを みぎへ うごかして、|たびに しゅっぱつ！§指を右へ動かして、|旅に出発！',v=>{[['kijishiro',-1.4],['ushi',0],['cream',1.4]].forEach(([n,x],i)=>{c[n].root.position.x=x+.6*v;c[n].root.position.y=.10*Math.abs(S(v*16+i))})},{sfx:'step',n:9});
await say('ushi',"こわい ときは、うたって\nみよう！§怖い時は、歌ってみよう！",{f:'happy'});
await say('cream',"……まくら、もって\nきちゃった。§……枕、持ってきちゃった。",{f:'flat'});
}}]});

/* ── 第44章 ── */
NK.SHO({no:44,t:"そらへ のぼった むすめ§空へのぼった娘",nm:{cream:"ウンミョン",gin:"しゅじん§主人",kinme:"おぼうさん§お坊さん",tare:"むらびと§村人"},kigae:k=>{HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nウンミョンは どんな ひと？§第1問。\nウンミョンはどんな人？",["おひめさま§お姫様","おやしきで はたらく むすめ§お屋敷で働く娘","せんせい§先生"],1,"せいかい！\nじぶんの じかんが\nほとんど なかったんだ。§正解！\n自分の時間が\nほとんどなかったんだ。"],["だい2もん。\nしゅじんは まいばん\nなにを させた？§第2問。\n主人は毎晩\n何をさせた？",["こめを つく しごと§米をつく仕事","うたの れんしゅう§歌の練習","かくれんぼ"],0,"せいかい！\nおいのりに いけない ように、\nたくさん だしたんだ。§正解！\nお祈りに行けないように、\nたくさん出したんだ。"],["だい3もん。\nそらから なんと きこえた？§第3問。\n空から何と聞こえた？",["「かえりなさい」§「帰りなさい」","「しずかに」§「静かに」","「ウンミョンも おどうへ」§「ウンミョンもお堂へ」"],2,"せいかい！\nだれよりも こころを こめて\nいのって いたからだよ。§正解！\nだれよりも心を込めて\n祈っていたからだよ。"]],
R:{d:[['空','そら'],'へ　のぼった　',['娘','むすめ']],w:SHI,i:"ウンミョンは おやしきで はたらく むすめ。しゅじんに ついて おてらへ いっても、おどうには はいれず、にわで いのった。しゅじんは まいばん たくさんの こめつきを させるが、ウンミョンは はやく おわらせて おてらへ はしる。ある ひ そらから「ウンミョンも おどうへ」と こえが し、むすめは やねを つきぬけ、ひかりの なかを にしの そらへ のぼった。§ウンミョンはお屋敷で働く娘。主人についてお寺へ行っても、お堂には入れず、庭で祈った。主人は毎晩たくさんの米つきをさせるが、ウンミョンは早く終わらせてお寺へ走る。ある日空から「ウンミョンもお堂へ」と声がし、娘は屋根を突き抜け、光の中を西の空へのぼった。",k:"いのる こころに、みぶんの うえも したも ない。§祈る心に、身分の上も下もない。",s:KOTO,L:["ウンミョンは「郁面」と かく。むかしは、じぶんの じゆうに はたらけない ひとたちが いた。§ウンミョンは「郁面」と書く。昔は、自分の自由に働けない人たちがいた。","おどうの やねの あなは、あめも ゆきも はいらなかったと かかれて いる。§お堂の屋根の穴は、雨も雪も入らなかったと書かれている。","もとの はなしには、つらい やりかたで いのる ばめんが ある。この えほんでは はぶいた。§元の話には、つらいやり方で祈る場面がある。この絵本では省いた。"]},G:{n:"こめを つこう§米をつこう"},P:[
{n:"おどうの そとで§お堂の外で",async f(){
await enter('jeol',[['gin',-1.4,2.9,.4,0,.88],['cream',1.5,3.0,-.4,0,.76]]);
await say('gin',"わしは おどうで いのる。\nおまえは にわで まって おれ。§わしはお堂で祈る。\nお前は庭で待っておれ。",{f:'normal'});
await say('cream',"はい。……では、にわで\nいのります。§はい。……では、庭で祈ります。",{f:'normal'});
await Os([1.5,1.0,3.4],1.8,'ながく おさえて、|いっしょに いのろう。§長くおさえて、|一緒に祈ろう。',v=>{if(Math.random()<.25)Ba(1.5,1.2,3.2,3,['#ffe890','#fff'],1)});
await say('cream',"ここからでも、きこえますか？§ここからでも、聞こえますか？",{f:'happy'});
}},
{n:"やまもりの おこめ§山盛りのお米",async f(){
await enter('mauly',[['cream',-.6,2.8,.2,0,.82],['gin',1.7,3.1,-.4,0,.8]]);
await say('gin',"おいのり ばかり\nしおって！ まいばん\nこの おこめを ぜんぶ つけ！§お祈りばかりしおって！毎晩\nこのお米を全部つけ！",{f:'angry'});
const u=new T.Group();me(new T.CylinderGeometry(.34,.24,.5,24),'#8a6444',u,0,.25,0);me(new T.SphereGeometry(.27,20,10,0,PI*2,0,PI/2),'#fffaf0',u,0,.46,0).scale.y=.5;HM.keep(u);add(u,.35,.03,3.6);const k=new T.Group();me(new T.CylinderGeometry(.07,.07,.9,14),'#a8784a',k,0,0,0);HM.keep(k);add(k,.35,1.3,3.6);
await Ta([.35,.9,3.9],6,'さわって、|とんとん こめを つこう！§さわって、|とんとん米をつこう！',async i=>{await tween(.14,v=>k.position.y=1.3-.42*v);sfx('mochi',i);Ba(.35,.6,3.7,8,['#fffaf0']);await tween(.14,v=>k.position.y=.88+.42*v)});
await say('cream',"おわりました！ まだ まにあう！§終わりました！まだ間に合う！",{f:'happy'});
await say('gin',"は、はやい！？§は、速い！？",{f:'wide'});
}},
{n:"はしれ、ウンミョン§走れ、ウンミョン",async f(){
await enter('gangy',[['cream',-1.8,2.9,.4,0,.82]]);
await Hi('right',[0,.9,3.5],'ゆびを みぎへ うごかして、|おてらへ はしろう！§指を右へ動かして、|お寺へ走ろう！',v=>{c.cream.root.position.x=-1.8+3.2*v;c.cream.root.position.y=.12*Math.abs(S(v*34))},{sfx:'step',n:10});
await read("まいにち、まいにち。\n9ねんも つづけました。§毎日、毎日。\n9年も続けました。");
await say('cream',"つかれるけど、ここに くると\nじぶんに もどれるの。§疲れるけど、ここに来ると\n自分に戻れるの。",{f:'happy'});
}},
{n:"そらからの こえ§空からの声",async f(){
await enter('jeoly',[['cream',0,2.9,0,0,.8],['kinme',-1.6,3.0,.4,0,.84],['gin',1.6,3.0,-.4,0,.84]]);
L9('kinK','#2a3058',1.0);sfx('sparkle');
await read("そらから こえが しました。\n「ウンミョンも、おどうへ\nはいりなさい」§空から声がしました。\n「ウンミョンも、お堂へ入りなさい」");
await say('kinme',"さあ、なかへ！§さあ、中へ！",{f:'wide'});
await say('gin',"う、うちの ウンミョンが……？§う、うちのウンミョンが……？",{f:'shock'});
await Ta([0,1.0,3.4],3,'さわって、|ウンミョンの ひかりを ふやそう。§さわって、|ウンミョンの光を増やそう。',async i=>{sfx('ting',i*4);const g=NK.glow('#ffe890',1.2+.6*i,.5);add(g,0,1.0,2.5);Ba(0,1.2,3.1,16,['#ffe890','#fff'])});
await say('cream',"からだが、かるい……！§体が、軽い……！",{f:'wide'});
}},
{n:"にしの そらへ§西の空へ",async f(){
await enter('jeoly',[['cream',0,2.8,0,0,.8],['gin',1.7,3.1,-.4,0,.82],['tare',-1.7,3.1,.4,0,.76]]);
const g=NK.glow('#ffe890',2.4,.8);add(g,0,1.0,2.4);await Hi('up',[0,1.3,3.3],'ゆびを うえへ うごかして、|そらへ のぼらせよう！§指を上へ動かして、|空へのぼらせよう！',v=>{c.cream.blob.visible=false;c.cream.root.position.y=2.0*v;c.cream.root.scale.setScalar(.8*(1-.35*v));g.position.y=1.0+1.9*v},{sfx:'sparkle',n:7});
sfx('chime');Ba(0,2.6,2.6,70,['#ffe890','#fff','#f8b0c0']);
await say('cream',"いって きまーす！§行ってきまーす！",{f:'happy'});
await say('gin',"……わしが、まちがって いた。\nすまなかった、ウンミョン。§……わしが、間違っていた。\nすまなかった、ウンミョン。",{f:'sad'});
await read("しゅじんは いえを おてらに かえ、\nずっと いのったそうです。§主人は家をお寺に変え、\nずっと祈ったそうです。");
}}]});

/* ── 第45章 ── */
NK.SHO({no:45,t:"ふたつの たいよう§二つの太陽",nm:{kinme:"ウォルミョン",abi:"キョンドクおう§キョンドク王",tare:"こども§子ども",gin:"てんもんがかり§天文係"},kigae:k=>{HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('abi','ouG',HM.IS.ouG);HM.kigae('tare','piyo',HM.IS.piyo);HM.kigae('gin','hitoB',HM.IS.hitoB);},music:MU,Q:[["だい1もん。\nそらに なにが おきた？§第1問。\n空に何が起きた？",["たいようが ふたつ でた§太陽が二つ出た","ゆきが ふった§雪が降った","にじが でた§虹が出た"],0,"せいかい！\n10にちも きえなくて、\nみんな こまったんだ。§正解！\n10日も消えなくて、\nみんな困ったんだ。"],["だい2もん。\nウォルミョンは なにを とくいと\nいった？§第2問。\nウォルミョンは何を得意と\n言った？",["おりょうり§お料理","じぶんの くにの ことばの うた§自分の国の言葉の歌","すもう§相撲"],1,"せいかい！\n「ヒャンガ」だけは\nできますって。§正解！\n「ヒャンガ」だけは\nできますって。"],["だい3もん。\nおちゃを くれた こは、どこへ\nきえた？§第3問。\nお茶をくれた子は、どこへ\n消えた？",["うみ§海","もり§森","とうの なか§塔の中"],2,"せいかい！\nみろくさまの おつかい\nだったのかな。§正解！\n弥勒様のお使い\nだったのかな。"]],
R:{d:[['二','ふた'],'つの　',['太陽','たいよう']],w:SHI,i:"760ねん、そらに たいようが ふたつ ならんで 10にちも きえない。キョンドクおうは「えんの ある おぼうさん」を まち、とおりかかった ウォルミョンを よぶ。「わたしは くにの ことばの うたしか しりません」と いいながら、はなを まいて うたうと、ひとつの たいようが きえた。§760年、空に太陽が二つ並んで10日も消えない。キョンドク王は「縁のあるお坊さん」を待ち、通りかかったウォルミョンを呼ぶ。「わたしは国の言葉の歌しか知りません」と言いながら、花をまいて歌うと、一つの太陽が消えた。",k:"きれいな ことばより、まごころの ことばが とどく。§きれいな言葉より、真心の言葉が届く。",s:KOTO,L:["この うたは「トソルガ（兜率歌）」。13しょうの うたと おなじ なまえだが、べつの うた。§この歌は「トソルガ（兜率歌）」。13章の歌と同じ名前だが、別の歌。","「ふたつの たいよう」は、くにに おうが ふたり いる ような あらそいの しるしと かんがえる ひとも いる。§「二つの太陽」は、国に王が二人いるような争いのしるしと考える人もいる。","ほんとうの たいようが ふえる ことは ないが、ひかりの はたらきで ならんで みえる ことは ある（幻日）。§本当の太陽が増えることはないが、光の働きで並んで見えることはある（幻日）。"]},G:{n:"はなびらを まこう§花びらをまこう"},P:[
{n:"あついのが ふたつ§暑いのが二つ",async f(){
await enter('sila',[['abi',0,2.6,0,0,.92],['gin',-1.5,3.0,.4,0,.8]]);
for(const x of[-.75,.85])add(B.taiyo(.42),x,2.7,1.6);
await say('gin',"おうさま！ たいようが ふたつ！§王様！太陽が二つ！",{f:'shock'});
await say('abi',"あついし、まぶしいし、\nいつ ねれば いいのじゃ！§暑いし、まぶしいし、\nいつ寝ればいいのじゃ！",{f:'sad'});
await Ha('left',3,[0,1.2,3.4],'ゆびを ひだりへ はらって、|おうぎで あおごう。§指を左へ払って、|扇であおごう。',async i=>{sfx('whoosh');c.abi.face(['sad','flat','sleep'][i]);Ba(0,1.4,3.1,8,['#a8e0ff','#fff'])});
await read("10にち たっても、きえません。§10日経っても、消えません。");
}},
{n:"えんの ある ひと§縁のある人",async f(){
await enter('sila',[['abi',1.3,2.7,-.4,0,.9],['kinme',-2.4,2.9,.4,0,.86]]);
for(const x of[-.75,.85])add(B.taiyo(.32),x,2.7,1.6);
await say('abi',"そこを とおる おぼうさま！§そこを通るお坊様！",{f:'wide'});
await Hi('right',[-1.2,.9,3.5],'ゆびを みぎへ うごかして、|ウォルミョンを よぼう。§指を右へ動かして、|ウォルミョンを呼ぼう。',v=>{c.kinme.root.position.x=-2.4+1.9*v},{sfx:'step',n:6});
await say('abi',"たいようを しずめる うたを、\nつくって くれぬか。§太陽を鎮める歌を、\n作ってくれぬか。",{f:'normal'});
await say('kinme',"むずかしい おきょうの うたは\nしりません。くにの\nことばの うただけです。§難しいお経の歌は\n知りません。国の言葉の歌だけです。",{f:'sad'});
await say('abi',"それが いいのじゃ！§それがいいのじゃ！",{f:'happy'});
}},
{n:"はなよ、つたえて§花よ、伝えて",async f(){
await enter('taeb',[['kinme',0,2.7,0,0,.88],['abi',1.7,3.0,-.4,0,.82]]);
const A=[-.75,.85].map(x=>{const o=B.taiyo(.40);add(o,x,2.75,1.6);return o});
await say('kinme',"♪きょう ここに まく はなよ。§♪今日ここにまく花よ。",{f:'normal'});
await say('kinme',"♪まっすぐな こころの\nおつかいに なって、\nそらの みろくさまを おむかえして。§♪真っすぐな心のお使いになって、\n空の弥勒様をお迎えして。",{f:'normal'});
await Ta([0,1.3,3.3],6,'さわって、|はなを そらへ まこう！§さわって、|花を空へまこう！',async i=>{sfx('koto',i*2);for(let k=0;k<3;k++){const f=B.hana8(.42,['#f8b0c8','#fff','#ffe08a'][(i+k)%3]);add(f,-.3+.3*k,1.2,3.0);tween(1.1,v=>{f.position.set(-.3+.3*k+(.5*(k-1)+.15*(i-2.5))*v,1.2+2.0*v,3.0-1.0*v);f.rotation.z=v*4;f.scale.setScalar(.42*(1-.6*v))})}await wait(.25)});
sfx('sparkle');await tween(1.0,v=>{A[1].scale.setScalar(.40*(1-v)+.001)});A[1].visible=false;Ba(.85,2.75,1.9,40,['#ffe27a','#fff']);
await say('abi',"きえた……！\nひとつだけに なった！§消えた……！一つだけになった！",{f:'wide'});
}},
{n:"おちゃと すいしょうの じゅず§お茶と水晶の数珠",async f(){
await enter('kung',[['kinme',-1.0,2.8,.3,0,.86],['abi',1.6,2.8,-.4,0,.9],['tare',.2,3.1,-.1,0,.62]]);
await say('abi',"ほうびに、よい おちゃと\nすいしょうの じゅずを やろう。§褒美に、良いお茶と\n水晶の数珠をやろう。",{f:'happy'});
await say('tare',"わたしが おもちします。§わたしがお持ちします。",{f:'happy'});
const z=new T.Group();for(let i=0;i<14;i++){const a=i*PI/7;me(new T.SphereGeometry(.05,12,10),'#d8f0ff',z,.26*S(a),0,.20*Co(a))}HM.keep(z);add(z,.2,.9,3.5);await Hi('left',[.2,1.0,3.6],'ゆびを ひだりへ うごかして、|おくりものを うけとろう。§指を左へ動かして、|贈り物を受け取ろう。',v=>{z.position.x=.2-1.1*v;c.tare.root.position.x=.2-.3*v},{sfx:'sparkle',n:4});
await say('kinme',"……あれ、あの こは？§……あれ、あの子は？",{f:'normal'});
await kieru('tare');
}},
{n:"とうの なかへ§塔の中へ",async f(){
await enter('jeol',[['kinme',-1.5,2.9,.4,0,.86],['abi',1.7,3.0,-.4,0,.86]]);
add(B.ishiT(1.1,4),.1,.03,2.0);
await read("こどもは おてらの とうへ はいって\nきえて しまいました。§子どもはお寺の塔へ入って\n消えてしまいました。");
await Ta([.1,1.2,3.0],3,'さわって、|とうを しらべよう。§さわって、|塔を調べよう。',async i=>{sfx('gon',i*2);Ba(.1,.6+.5*i,2.7,12,['#d8f0ff','#fff']);if(i===2)await read(br('みろくさまの えの まえに、|おちゃと じゅずが ありました。§弥勒様の絵の前に、|お茶と数珠がありました。'))});
await say('abi',"まごころは、ほんとうに\nとどくのじゃな。§真心は、本当に届くのじゃな。",{f:'wide'});
await say('kinme',"……おちゃ、のみたかったな。§……お茶、飲みたかったな。",{f:'flat'});
}}]});

/* ── 第46章 ── */
NK.SHO({no:46,t:"いもうとを おくる うた§妹を送る歌",nm:{kinme:"ウォルミョン",cream:"いもうと§妹",tare:"まちの ひと§町の人"},kigae:k=>{HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('cream','kohiA',HM.IS.kohiA);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nウォルミョンは いもうとを なにに\nたとえた？§第1問。\nウォルミョンは妹を何に\n例えた？",["おなじ えだの はっぱ§同じ枝の葉っぱ","いし§石","さかな§魚"],0,"せいかい！\nおなじ きに うまれて、\nかぜで はなれて しまったんだ。§正解！\n同じ木に生まれて、\n風で離れてしまったんだ。"],["だい2もん。\nうたうと かみの おかねは？§第2問。\n歌うと紙のお金は？",["やぶれた§破れた","にしへ とんで いった§西へ飛んで行った","ぬれた"],1,"せいかい！\nたびの おこづかいとして\nおくったんだよ。§正解！\n旅のお小遣いとして\n送ったんだよ。"],["だい3もん。\nふえを きいて とまったのは？§第3問。\n笛を聞いて止まったのは？",["かわ§川","うま§馬","つき§月"],2,"せいかい！\nつきも、もっと\nききたかったんだね。§正解！\n月も、もっと\n聞きたかったんだね。"]],
R:{d:[['妹','いもうと'],'を　',['送','おく'],'る　',['歌','うた']],w:SHI,i:"ウォルミョンの いもうとが、わかくして なくなった。ウォルミョンは うたを つくる。「おなじ えだに うまれて、ゆく ところも しらない はっぱの よう。きっと また あえるから、みちを みがいて まって いるよ」。うたうと かぜが ふき、かみの おかねは にしの そらへ とんで いった。かれの ふえを きいて、つきも あゆみを とめたと いう。§ウォルミョンの妹が、若くして亡くなった。ウォルミョンは歌を作る。「同じ枝に生まれて、行く所も知らない葉っぱのよう。きっとまた会えるから、道を磨いて待っているよ」。歌うと風が吹き、紙のお金は西の空へ飛んで行った。彼の笛を聞いて、月も歩みを止めたという。",k:"かなしみは、うたに すると だれかと わけあえる。§悲しみは、歌にするとだれかと分け合える。",s:KOTO,L:["この うたは「チェマンメガ（祭亡妹歌）」。ヒャンガの なかでも とくに うつくしいと いわれる。§この歌は「チェマンメガ（祭亡妹歌）」。ヒャンガの中でも特に美しいといわれる。","むかしは、なくなった ひとが こまらない ように、かみの おかねを そなえた。§昔は、亡くなった人が困らないように、紙のお金を供えた。","ふえを ふいて あるいた みちは「ウォルミョンの さと（月明里）」と よばれた。§笛を吹いて歩いた道は「ウォルミョンの里（月明里）」と呼ばれた。"]},G:{n:"つきと ふえ§月と笛"},P:[
{n:"おなじ きの はっぱ§同じ木の葉っぱ",async f(){
await enter('supl',[['kinme',-1.0,2.8,.3,0,.88],['cream',1.0,2.9,-.3,0,.78]]);
await read("ウォルミョンには、なかよしの\nいもうとが いました。§ウォルミョンには、仲よしの\n妹がいました。");
await say('cream',"にいさん、ふえ ふいて！§兄さん、笛吹いて！",{f:'happy'});
const f=B.fue8(1.0);add(f,-1.0,.9,3.4);await Ta([-.9,1.1,3.5],3,'さわって、|ふえを ふこう。§さわって、|笛を吹こう。',async i=>{sfx('koto',i*4);hop('cream',.15);Ba(0,1.5,3.1,10,['#c8f0a8','#ffe890'])});
await say('cream',"もう いっかい！§もう一回！",{f:'happy'});
await say('kinme',"……20かいめだよ。§……20回目だよ。",{f:'flat'});
}},
{n:"はっぱが おちた§葉っぱが落ちた",async f(){
await enter('supl',[['kinme',0,2.8,0,0,.88]]);
L9('morL','#8a6a4a',1.0);
await read("あきの はじめ。いもうとは\nびょうきで なくなりました。§秋の初め。妹は\n病気で亡くなりました。");
const L=[...Array(6)].map((_,i)=>{const q=new T.Group();me(new T.SphereGeometry(.10,12,8),i%2?'#e0903a':'#c8603a',q,0,0,0).scale.set(.6,1.1,.14);add(q,-1.5+.6*i,2.6+.2*(i%2),2.8);return q});
await Os([0,1.3,3.4],2.4,'ながく おさえて、|おちる はを みおくろう。§長くおさえて、|落ちる葉を見送ろう。',v=>{const u=Math.min(1,v);L.forEach((q,i)=>{q.position.y=mix(2.6,.1,clamp(u*1.5-i*.08,0,1));q.position.x=-1.5+.6*i+.25*S(u*6+i);q.rotation.z=u*5+i});c.kinme.face('sad')});
await say('kinme',"「いくね」も、いって\nくれなかったね。§「行くね」も、言ってくれなかったね。",{f:'sad'});
}},
{n:"うたを つくる§歌を作る",async f(){
await enter('jeoly',[['kinme',0,2.8,0,0,.88]]);
await Ta([0,1.0,3.4],4,'さわって、|ことばを つむごう。§さわって、|言葉を紡ごう。',async i=>{sfx('koto',[0,4,7,5][i]);await read(br(['♪はやい かぜに、あちこち|ちって いく はっぱの ように、§♪早い風に、あちこち|散っていく葉っぱのように、','♪おなじ えだに うまれて、|ゆく ところも しらない。§♪同じ枝に生まれて、|行く所も知らない。','♪ああ、いつか ごくらくで|また あえるね。§♪ああ、いつか極楽の国で|また会えるね。','♪ぼくは みちを みがいて|まって いるよ。§♪ぼくは道を磨いて|待っているよ。'][i]))});
await say('kinme',"……すこし、いきが できる。§……少し、息ができる。",{f:'sad'});
}},
{n:"にしへ とぶ§西へ飛ぶ",async f(){
await enter('gangy',[['kinme',1.3,2.9,-.4,0,.86]]);
const A=[...Array(5)].map((_,i)=>{const g=new T.Group();me(NK.box(.26,.16,.01),'#fff4dc',g,0,0,0);me(new T.TorusGeometry(.04,.01,6,16),'#c8a050',g,0,0,.01);HM.keep(g);add(g,.2+.18*i,.15+.04*i,3.5);return g});
await Hi('left',[.2,1.1,3.5],'ゆびを ひだりへ うごかして、|にしの そらへ とどけよう。§指を左へ動かして、|西の空へ届けよう。',v=>{A.forEach((g,i)=>{const u=clamp(v*1.3-i*.07,0,1);g.position.set(.2+.18*i-3.2*u,.15+.04*i+2.3*u,3.5-1.5*u);g.rotation.z=u*6})},{sfx:'whoosh',n:6});
sfx('chime');Ba(-1.8,2.3,2.4,40,['#ffe890','#fff']);
await say('kinme',"とどいたかい。きを\nつけて いくんだよ。§届いたかい。気をつけて行くんだよ。",{f:'normal'});
}},
{n:"つきも とまる§月も止まる",async f(){
await enter('maulyN',[['kinme',0,2.7,0,0,.88],['tare',1.6,3.0,-.4,0,.76]]);
const m=B.tsuki8(.62);add(m,-1.5,2.5,1.2);const mv=(dt)=>{if(m.go!==0)m.position.x+=dt*.10};B.fx.push(mv);const f=B.fue8(1.0);add(f,0,.85,3.4);
await Os([0,1.1,3.5],2.6,'ながく おさえて、|ふえを ふこう。§長くおさえて、|笛を吹こう。',v=>{if(v>.9)m.go=0;if(Math.random()<.3)Ba(rnd(-1.2,1.2),1.5+rnd(.6),3,3,['#c8d8ff','#fff','#ffe890'],1)});
await say('tare',"つきが……とまって\nきいて いる！§月が……止まって聞いている！",{f:'wide'});
await say('tare',"わたしも、かあさんを\nおもいだしました。§わたしも、母さんを思い出しました。",{f:'sad'});
await say('kinme',"かなしみが、ひとりじゃ\nなくなったね。§悲しみが、一人じゃなくなったね。",{f:'happy'});
}}]});

/* ── 第47章 ── */
NK.SHO({no:47,t:"にど うまれた こ§二度生まれた子",nm:{hachi:"テソン",cream:"まえの おかあさん§前のお母さん",usumike:"いまの おかあさん§今のお母さん",gin:"キム・ムルリャン",kinme:"おぼうさん§お坊さん"},kigae:k=>{if([0,1].includes(k))HM.kigae('hachi','hitoA',HM.IS.hitoA);if([2,3,4,5].includes(k))HM.kigae('hachi','piyo',HM.IS.piyo);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('usumike','kohi',HM.IS.kohi);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('kinme','souB',HM.IS.souB);},music:MU,Q:[["だい1もん。\nテソンは なにを おてらに あげた？§第1問。\nテソンは何をお寺にあげた？",["ちいさな はたけ§小さな畑","うま§馬","おかし§お菓子"],0,"せいかい！\nたった ひとつの\nたからもの だったんだ。§正解！\nたった一つの\n宝物だったんだ。"],["だい2もん。\nあたらしく うまれた てには\nなにが あった？§第2問。\n新しく生まれた手には\n何があった？",["いし§石","「テソン」と かいた きんの ふだ§「テソン」と書いた金の札","はな§花"],1,"せいかい！\n7にちかん ぎゅっと\nにぎって いたんだよ。§正解！\n7日間ぎゅっと\n握っていたんだよ。"],["だい3もん。\nまえの おかあさんは どう なった？§第3問。\n前のお母さんはどうなった？",["とおくへ いった§遠くへ行った","わすれられた§忘れられた","いっしょに くらした§一緒に暮らした"],2,"せいかい！\nふたりの おかあさんが\nできたんだね。§正解！\n二人のお母さんが\nできたんだね。"]],
R:{d:[['二','に'],['度','ど'],'　',['生','う'],'まれた　',['子','こ']],w:SHI,i:"まずしい いえの テソンは、「ひとつ あげれば 1万ばいに なる」と きき、おかあさんと そうだんして、たった ひとつの はたけを おてらに あげた。まもなく テソンは なくなる。その よる、だいじんの いえに「テソンが うまれる」と こえが する。うまれた この てには「テソン」の きんの ふだ。まえの おかあさんも むかえ、みんなで くらした。§貧しい家のテソンは、「一つあげれば1万倍になる」と聞き、お母さんと相談して、たった一つの畑をお寺にあげた。まもなくテソンは亡くなる。その夜、大臣の家に「テソンが生まれる」と声がする。生まれた子の手には「テソン」の金の札。前のお母さんも迎え、みんなで暮らした。",k:"わけあう こころは、かたちを かえて かえって くる。§分け合う心は、形を変えて返ってくる。",s:KOTO,L:["テソンは「大城」と かく。あたまが おおきく、てっぺんが おしろの ように たいらだったので ついた なまえと いう。§テソンは「大城」と書く。頭が大きく、てっぺんがお城のように平らだったので付いた名前という。","おなじ たましいが また うまれると いう かんがえを「うまれかわり」と いう。§同じ魂がまた生まれるという考えを「生まれ変わり」という。","この はなしは『三国遺事』の「おやこうこう（孝善）」の まきに ある。§この話は『三国遺事』の「親孝行（孝善）」の巻にある。"]},G:{n:"はたけを たがやそう§畑を耕そう"},P:[
{n:"おおきな あたまの こ§大きな頭の子",async f(){
await enter('maul',[['hachi',-1.0,2.8,.3,0,.8],['cream',1.0,2.8,-.3,0,.82]]);
await say('cream',"テソン、きょうも おやしきの\nおてつだい、ごくろうさま。§テソン、今日もお屋敷の\nお手伝い、ご苦労様。",{f:'normal'});
await say('hachi',"はたけが もらえたよ！ これで\nおかあさんも らくに なるね。§畑がもらえたよ！これで\nお母さんも楽になるね。",{f:'happy'});
const I=[-.7,0,.7].map(x=>{const o=B.ine7(.01);add(o,x,.03,3.8);return o});await Ta([0,.5,3.9],3,'さわって、|はたけに なえを うえよう。§さわって、|畑に苗を植えよう。',async i=>{sfx('pop',i*3);await tween(.3,v=>I[i].scale.setScalar(.01+.8*v),'back');Ba(I[i].position.x,.3,3.8,8,['#8a6a4a','#8ac860'])});
}},
{n:"ひとつ あげれば§一つあげれば",async f(){
await enter('jeol',[['hachi',-1.0,2.8,.3,0,.8],['kinme',1.3,2.8,-.3,0,.88]]);
await say('kinme',"ひとつ わければ、1万ばいの\nしあわせに なって かえります。§一つ分ければ、1万倍の\n幸せになって返ります。",{f:'normal'});
await say('hachi',"……ぼくの うちが\nまずしいのは、\nわけた ことが ないからかな。§……ぼくの家が貧しいのは、\n分けたことがないからかな。",{f:'normal'});
await say('hachi',"おかあさん、あの はたけを\nみんなの ために あげようよ。§お母さん、あの畑を\nみんなのためにあげようよ。",{f:'normal'});
koe8('cream',-2.1,3.3);
await say('cream',"……ええ。いい かんがえね。§……ええ。いい考えね。",{f:'happy'});
await Hi('right',[0,1.0,3.5],'ゆびを みぎへ うごかして、|はたけを ささげよう。§指を右へ動かして、|畑を捧げよう。',v=>{if(!B.h46){B.h46=NK.glow('#ffe890',.9,.95);add(B.h46,-.8,1.1,3.2)}B.h46.position.x=-.8+1.9*v},{sfx:'sparkle',n:5});
B.h46=null;sfx('chime');Ba(1.1,1.1,3.2,30);
}},
{n:"きんの ふだ§金の札",async f(){
await enter('kungy',[['gin',-1.5,2.9,.4,0,.86],['usumike',0,2.7,0,0,.86]]);
await read("まもなく テソンは なくなりました。\nその よる、だいじんの いえで……。§まもなくテソンは亡くなりました。\nその夜、大臣の家で……。");
await read("「モリャンの さとの テソンが、\nあなたの いえに うまれます」§「モリャンの里のテソンが、\nあなたの家に生まれます」");
await say('gin',"だ、だれの こえだ！？§だ、だれの声だ！？",{f:'wide'});
await Aw('hachi',1.1,3.0,-.3,.5);c.hachi.face('sleep');sfx('chime');Ba(1.1,.9,3.1,30);
const k=new T.Group();me(NK.box(.34,.16,.03),'#f4c83a',k,0,0,0);HM.keep(k);add(k,1.1,.5,3.5);k.scale.setScalar(.01);await Ta([1.1,.6,3.6],3,'さわって、ちいさな てを|そっと ひらこう。§さわって、小さな手を|そっと開こう。',async i=>{sfx('ting',i*4);k.scale.setScalar(.33*(i+1));Ba(1.1,.6,3.5,10,['#ffe27a','#fff'])});
await say('usumike',"「テソン」と かいて あるわ！§「テソン」と書いてあるわ！",{f:'wide'});
}},
{n:"ふたりの おかあさん§二人のお母さん",async f(){
await enter('sila',[['hachi',0,2.8,0,0,.74],['usumike',-1.4,2.8,.3,0,.86],['cream',2.6,3.0,-.4,0,.82]]);
await read("しらせを きいて、まえの\nおかあさんが\nよばれました。§知らせを聞いて、前のお母さんが\n呼ばれました。");
await say('cream',"……その めは、テソン？§……その目は、テソン？",{f:'sad'});
await Hi('left',[1.2,1.0,3.5],'ゆびを ひだりへ うごかして、|おかあさんを むかえよう。§指を左へ動かして、|お母さんを迎えよう。',v=>{c.cream.root.position.x=2.6-1.4*v},{sfx:'step',n:6});
await say('hachi',"おかあさん！§お母さん！",{f:'happy'});
await say('usumike',"いっしょに くらしましょう。\nこの この おかあさん どうし。§一緒に暮らしましょう。\nこの子のお母さん同士。",{f:'happy'});
sfx('chime');Ba(0,1.4,3.3,50,['#f8b0c0','#ffe27a','#fff']);
}},
{n:"わすれない§忘れない",async f(){
await enter('taeb',[['hachi',0,2.7,0,0,.8],['usumike',-1.5,2.9,.4,0,.84],['cream',1.5,2.9,-.4,0,.82]]);
await say('hachi',"ぼくは しあわせものだ。\nだいじな ひとが、ばいに\nなった。§ぼくは幸せ者だ。\n大事な人が、倍になった。",{f:'happy'});
await Os([0,1.0,3.4],2.0,'ながく おさえて、|三にんで ぎゅっ。§長くおさえて、|三人でぎゅっ。',v=>{const u=Math.min(1,v*1.2);c.usumike.root.position.x=-1.5+.7*u;c.cream.root.position.x=1.5-.7*u});
await say('hachi',"おとなに\nなったら、ありがとうを\nかたちに するんだ。§大人になったら、ありがとうを\n形にするんだ。",{f:'normal'});
await say('cream',"そのまえに、しゅくだいは？§その前に、宿題は？",{f:'flat'});
}}]});

/* ── 第48章 ── */
NK.SHO({no:48,t:"いしの なかの ほとけさま§石の中の仏様",nm:{hachi:"テソン",ginge:"クマ",kinme:"ししょう§師匠",cream:"むらびと§村人",tare:"てんの つかい§天の使い"},kigae:k=>{HM.kigae('hachi','piyo',HM.IS.piyo);HM.kigae('ginge','kuma',HM.IS.kuma);HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hwanC',HM.IS.hwanC);},music:MU,Q:[["だい1もん。\nゆめに でて きた クマは\nなんと いった？§第1問。\n夢に出てきたクマは\n何と言った？",["「なぜ ころした」§「なぜ命を奪った」","「あそぼう」§「遊ぼう」","「はちみつ ちょうだい」§「はちみつちょうだい」"],0,"せいかい！\nそれから テソンは\nかりを やめたんだ。§正解！\nそれからテソンは\n狩りをやめたんだ。"],["だい2もん。\nテソンは だれの ために\nふたつの おてらを つくった？§第2問。\nテソンはだれのために\n二つのお寺を作った？",["おうさま§王様","いまの おやと、まえの おや§今の親と、前の親","ともだち§友だち"],1,"せいかい！\n「プルグクサ」と\n「ソックラム」だよ。§正解！\n「プルグクサ」と\n「ソックラム」だよ。"],["だい3もん。\nいしの ふたは どう なった？§第3問。\n石のふたはどうなった？",["とんで いった§飛んで行った","とけた§溶けた","みっつに われた§三つに割れた"],2,"せいかい！\nいまも、われめの ある\nてんじょうが のこって いるよ。§正解！\n今も、割れ目のある\n天井が残っているよ。"]],
R:{d:[['石','いし'],'の　',['中','なか'],'の　',['仏','ほとけ'],['様','さま']],w:SHI,i:"おとなに なった テソンは、かりで クマの いのちを うばい、ゆめで クマに せめられる。それから かりを やめ、クマの ために おてらを たてた。そして いまの おやの ために プルグクサ、まえの おやの ために ソックラムを つくる。てんじょうの いしが みっつに われたが、よなかに てんの かみが おりて しあげて くれた。§大人になったテソンは、狩りでクマの命を奪い、夢でクマに責められる。それから狩りをやめ、クマのためにお寺を建てた。そして今の親のためにプルグクサ、前の親のためにソックラムを作る。天井の石が三つに割れたが、夜中に天の神が下りて仕上げてくれた。",k:"ありがとうを かたちに すると、なんびゃくねん さきの ひとにも とどく。§ありがとうを形にすると、何百年先の人にも届く。",s:KOTO,L:["プルグクサ（仏国寺）と ソックラム（石窟庵）は 751ねんごろに つくりはじめられた。1995ねん、せかいいさんに なった。§プルグクサ（仏国寺）とソックラム（石窟庵）は751年頃に作り始められた。1995年、世界遺産になった。","テソンは かんせいの まえに なくなり、あとは くにが しあげたと かかれて いる。§テソンは完成の前に亡くなり、後は国が仕上げたと書かれている。","ソックラムの まるい てんじょうは、いしを くみあわせた もの。まんなかの いしに、いまも みっつの われめが ある。§ソックラムの丸い天井は、石を組み合わせた物。真ん中の石に、今も三つの割れ目がある。"]},G:{n:"いしを くみあげよう§石を組み上げよう"},P:[
{n:"クマの ゆめ§クマの夢",async f(){
await enter('supy',[['hachi',-1.0,2.8,.3,0,.86]]);
await read("テソンは かりが だいすき。ある ひ、\nクマの いのちを うばいました。§テソンは狩りが大好き。ある日、\nクマの命を奪いました。");
c.hachi.face('sleep');await Aw('ginge',1.3,2.8,-.4,.9);sfx('rumble');
await say('ginge',"なぜ、わたしを……。\nわたしにも、かぞくが\nいたのに。§なぜ、わたしを……。\nわたしにも、家族がいたのに。",{f:'sad'});
await say('hachi',"ご、ごめんなさい……！§ご、ごめんなさい……！",{f:'shock'});
await Os([0,1.0,3.4],2.2,'ながく おさえて、|いっしょに あやまろう。§長くおさえて、|一緒に謝ろう。',v=>{c.hachi.tiltG.rotation.x=.4*Math.min(1,v);c.ginge.face(v>1.2?'flat':'sad')});
await say('ginge',"……では、わたしの ために\nおてらを たてて ください。§……では、わたしのために\nお寺を建ててください。",{f:'normal'});
}},
{n:"ありがとうの おてら§ありがとうのお寺",async f(){
await enter('jeol',[['hachi',0,2.7,0,0,.88],['kinme',1.6,2.9,-.4,0,.84]]);
await say('hachi',"クマの おてらの つぎは、\nうんで くれた ふたりの\nおかあさんへ。§クマのお寺の次は、\n産んでくれた二人のお母さんへ。",{f:'normal'});
await Mo([B.ieK(.5),(()=>{const g=new T.Group();me(new T.SphereGeometry(.34,24,14,0,PI*2,0,PI/2),'#b8b0a4',g,0,0,0);me(NK.box(.16,.20,.1),'#3a3430',g,0,.10,.31);return HM.keep(g)})()],'さわって、|ふたつの おてらを みよう。§さわって、|二つのお寺を見よう。',['いまの おやへ、プルグクサ。§今の親へ、プルグクサ。','まえの おやへ、やまの うえの|いしの おどう。§前の親へ、山の上の|石のお堂。']);
await say('kinme',"いしだけで、まるい へやを？§石だけで、丸い部屋を？",{f:'wide'});
await say('hachi',"あさひが、ほとけさまに\nとどく ように！§朝日が、仏様に届くように！",{f:'happy'});
}},
{n:"まるい てんじょう§丸い天井",async f(){
await enter('horaana',[['hachi',-1.8,3.0,.4,0,.84],['kinme',1.9,3.1,-.4,0,.8]]);
const P9=[...Array(9)].map((_,i)=>{const a=PI*(i/8),g=new T.Group();me(NK.box(.42,.26,.4),i%2?'#b8b0a4':'#a8a094',g,0,0,0);HM.keep(g);g.rotation.z=a+PI/2;add(g,0,4,2.3);g.p9=[1.25*Co(a),.35+1.35*S(a)];g.visible=false;return g});
await Ta([0,1.3,3.1],8,'さわって、|いしを まるく くもう！§さわって、|石を丸く組もう！',async i=>{const o=P9[[0,8,1,7,2,6,3,5][i]];o.visible=true;await tween(.25,v=>o.position.set(o.p9[0],mix(3.6,o.p9[1],v*v),2.3));sfx('gon',i);Ba(o.p9[0],o.p9[1],2.7,8,['#e8e0d4','#fff'])});
await say('hachi',"あとは、まんなかの ふただけ！§あとは、真ん中のふただけ！",{f:'happy'});
const o=P9[4];o.visible=true;await tween(.6,v=>o.position.set(0,mix(3.6,2.1,v),2.3));sfx('rumble');Ba(0,2.0,2.6,40,['#a8a094','#8a6a4a']);
await say('hachi',"ああっ！ みっつに われた！§ああっ！三つに割れた！",{f:'shock'});
}},
{n:"よなかの てつだい§夜中の手伝い",async f(){
await enter('horaana',[['hachi',-1.5,3.0,.4,0,.84]]);
await say('hachi',"……くやしい。もう\nだめだ……。§……悔しい。もうだめだ……。",{f:'sad'});
await say('hachi',"すぴー……。",{f:'sleep'});
L9('kinK','#3a2a30',1.0);sfx('sparkle');await Aw('tare',.9,2.7,-.2,.8);Uk('tare',.5);
await say('tare',"われたままで いい。こころは\nわれて いないもの。§割れたままでいい。心は\n割れていないもの。",{f:'happy'});
const q=[-.34,0,.34].map((x,i)=>{const g=new T.Group();me(NK.box(.32,.14,.5),'#c8c0b4',g,0,0,0);HM.keep(g);add(g,x*2.4,.3,3.2);return g});await Hi('up',[0,1.2,3.3],'ゆびを うえへ うごかして、|いしの ふたを はめよう！§指を上へ動かして、|石のふたをはめよう！',v=>q.forEach((g,i)=>g.position.set(mix([-.82,0,.82][i],[-.34,0,.34][i],v),.3+1.9*v,3.2-.8*v)),{sfx:'gon',n:5});
sfx('chime');Ba(0,2.2,2.6,60,['#ffe890','#fff']);await kieru('tare');
await say('hachi',"……できて いる！？§……できている！？",{f:'wide'});
}},
{n:"あさひの ほとけさま§朝日の仏様",async f(){
await enter('baday',[['hachi',-1.7,2.9,.4,0,.84],['cream',1.7,3.0,-.4,0,.8]]);
const g=new T.Group();B.hotoke9().forEach(o=>g.add(o));add(g,0,.03,2.2);const w=NK.glow('#ffd890',.1,.9);add(w,0,1.3,1.9);
await Hi('up',[0,1.3,3.2],'ゆびを うえへ うごかして、|あさひを のぼらせよう。§指を上へ動かして、|朝日をのぼらせよう。',v=>{w.scale.setScalar(.1+4.6*v);if(v>.5&&!w.a9){w.a9=1;L9('kinK','#c88a5a',1.2)}},{sfx:'sparkle',n:6});
sfx('chime');Ba(0,1.6,2.8,70,['#ffe890','#fff','#f8b0a0']);
await say('cream',"……なんて やさしい おかお。§……なんて優しいお顔。",{f:'sad'});
await say('hachi',"おかあさん、ありがとう。\nクマさんも、ありがとう。§お母さん、ありがとう。\nクマさんも、ありがとう。",{f:'happy'});
}}]});
}
