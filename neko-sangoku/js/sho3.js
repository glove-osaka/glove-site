/* 三国遺事 第3幕 */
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
/* ── 第19章 ── */
NK.SHO({no:19,t:"カメよ、くびを だせ§カメよ、首を出せ",nm:{ginge:"スロ",gin:"そんちょう§村長",kijishiro:"むらびと§村人",cream:"むらびと§村人",tare:"むらびと§村人"},kigae:k=>{HM.kigae('ginge','ouM',HM.IS.ouM);HM.kigae('gin','hitoB',HM.IS.hitoB);HM.kigae('kijishiro','hitoD',HM.IS.hitoD);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nおかから きこえた こえは\nなにを しろと いった？§第1問。\n丘から聞こえた声は\n何をしろと言った？",["うたって おどれ§歌って踊れ","しずかに ねむれ§静かに眠れ","うみへ にげろ§海へ逃げろ"],0,"せいかい！\nつちを ほりながら\nうたったんだよ。§正解！\n土を掘りながら\n歌ったんだよ。"],["だい2もん。\nそらから おりて きた はこに\nなにが はいって いた？§第2問。\n空から下りてきた箱に\n何が入っていた？",["にんぎょう§人形","きんの たまごが 6つ§金の卵が6つ","さかな§魚"],1,"せいかい！\nたいようの ように\nまるかったんだって。§正解！\n太陽のように\n丸かったんだって。"],["だい3もん。\nさいしょに でて きた こは？§第3問。\n最初に出てきた子は？",["チュモン","スロ","タングン"],1,"せいかい！\n「さいしょに あらわれた」から\nスロ（首露）。§正解！\n「最初に現れた」から\nスロ（首露）。"]],
R:{d:['カメよ、',['首','くび'],'を　',['出','だ'],'せ'],w:SHI,i:"おうさまの いない むら。クジボンの おかから「カメよ、くびを だせ。ださないなら、やいて たべるぞ」と うたって おどれ、と こえが する。うたうと、むらさきの ひもが そらから たれ、あかい ぬのに つつまれた きんの はこが おりた。なかの 6つの たまごから、スロたち 6にんの おうが うまれる。§王様のいない村。クジボンの丘から「カメよ、首を出せ。出さないなら、焼いて食べるぞ」と歌って踊れ、と声がする。歌うと、紫のひもが空から垂れ、赤い布に包まれた金の箱が下りた。中の6つの卵から、スロたち6人の王が生まれる。",k:"みんなで こえを あわせると、ねがいは とどく。§みんなで声を合わせると、願いは届く。",s:KOTO,L:["この うたは「クジガ（亀旨歌）」と よばれ、かんこくの とても ふるい うたの ひとつ。§この歌は「クジガ（亀旨歌）」と呼ばれ、韓国のとても古い歌の一つ。","6にんの おうの くにを あわせて「カヤ（伽耶）」と いう。てつを つくる わざで しられた。§6人の王の国を合わせて「カヤ（伽耶）」という。鉄を作る技で知られた。","この はなしは「カラッコッキ（駕洛国記）」と いう ふるい きろくを、一然が みじかく まとめた もの。§この話は「カラッコッキ（駕洛国記）」という古い記録を、一然が短くまとめたもの。"]},G:{n:"カメの うたで おどろう§カメの歌で踊ろう"},P:[
{n:"おかの こえ§丘の声",async f(){
await enter('kuji',[['gin',-1.4,2.9,.3,0,.84],['kijishiro',0,2.7,0,0,.8],['cream',1.4,2.9,-.3,0,.78]]);
koe8('ginge',0,1.9);
await say('ginge',"だれか いるかい？§だれかいるかい？",{f:'normal',k:'big'});
await say('gin',"わ、わたしたちが います！§わ、わたしたちがいます！",{f:'shock'});
await say('ginge',"ここは どこかな？§ここはどこかな？",{f:'normal',k:'big'});
await say('kijishiro',"クジボンの おかです。\nカメの せなかに\nにて いるでしょ。§クジボンの丘です。\nカメの背中に似ているでしょ。",{f:'normal'});
await say('ginge',"てんの めいれいで、ここに\nくにを つくりに きたよ。§天の命令で、ここに\n国を作りに来たよ。",{f:'normal',k:'big'});
await say('cream',"おかが しゃべった……！§丘がしゃべった……！",{f:'wide'});
}},
{n:"カメの うた§カメの歌",async f(){
await enter('kuji',[['gin',-1.5,2.8,.3,0,.82],['cream',1.5,2.8,-.3,0,.78],['tare',2.3,3.4,-.4,0,.66]]);
const k=B.kameT(1.0);add(k,-.1,.03,3.2);k.kubi(0);
await say('gin',"みんなで うたおう！§みんなで歌おう！",{f:'happy'});
await read("「カメよ カメよ、くびを だせ。\nださないと、やいて たべちゃうぞ」§「カメよカメよ、首を出せ。\n出さないと、焼いて食べちゃうぞ」");
await Ta([.1,.6,3.7],4,'さわって、うたいながら|カメの くびを だそう！§さわって、歌いながら|カメの首を出そう！',async i=>{sfx('taiko');for(const n of['gin','cream','tare'])hop(n,.2);await tween(.35,v=>k.kubi((i+v)/4),'back');Ba(.3,.8,3.4,10)});
await say('tare',"……ほんとに たべるの？§……ほんとに食べるの？",{f:'flat'});
await say('cream',"うただけよ。§歌だけよ。",{f:'flat'});
}},
{n:"むらさきの ひも§紫のひも",async f(){
await enter('kuji',[['gin',-1.7,2.9,.4,0,.82],['kijishiro',1.7,2.9,-.4,0,.8]]);
const g=new T.Group(),hk=B.hakoK(.95);me(new T.CylinderGeometry(.022,.022,4.5,8),'#9a5ad0',g,0,2.7,0);g.add(hk);me(NK.box(.95,.05,.70),'#d8303a',g,0,.02,0);HM.keep(g);add(g,0,3.6,2.8);
await Hi('down',[0,1.8,3.2],'ゆびを したへ うごかして、|きんの はこを おろそう！§指を下へ動かして、|金の箱を下ろそう！',v=>{g.position.y=3.6-3.55*v;g.rotation.y=.2*S(v*9)},{sfx:'sparkle',n:6});
sfx('mochi');Ba(0,.7,3.1,40);
await say('gin',"そらから はこが！§空から箱が！",{f:'wide'});
await Ta([0,.6,3.5],1,'さわって、|はこを あけよう。§さわって、|箱を開けよう。',async()=>{sfx('creak');await tween(.5,v=>hk.hiraku(v));const w=NK.glow('#ffe890',2.6,.9);add(w,0,.9,2.6);Ba(0,.8,3.1,40,['#ffe27a','#fff'])});
await say('kijishiro',"きんの たまごが……ろっこ！§金の卵が……六個！",{f:'wide'});
}},
{n:"12にち たったら§12日たったら",async f(){
await enter('kung',[['gin',-2.1,3.2,.5,0,.74]]);
const A=[...Array(6)].map((_,i)=>{const o=B.tamago(.42,'#ffd860',{w:0,hi:.3});add(o,-1.25+.5*i,.05,3.1+.25*(i%2));return o});
await read("むらびとは はこを つつみなおし、\n12にち まちました。§村人は箱を包み直し、\n12日待ちました。");
await Ta([0,.5,3.8],3,'さわって、|たまごを ゆらそう。§さわって、|卵をゆらそう。',async i=>{sfx('gon',i*3);await tween(.3,v=>A.forEach((o,k)=>o.rotation.z=.18*S(v*PI*2+k)));Ba(0,.6,3.5,12,['#ffe27a'])});
sfx('pop');A.forEach((o,i)=>wait(i*.08).then(()=>tween(.4,v=>o.waru(v),'back')));await wait(.7);A.forEach(kesu);await Aw('ginge',0,2.9,0,.74);Ba(0,1,3.3,70,['#ffe27a','#fff']);
await say('ginge',"いちばん のり！§一番乗り！",{f:'happy'});
await say('gin',"さいしょに あらわれた こ……。\nスロ（首露）と よぼう！§最初に現れた子……。\nスロ（首露）と呼ぼう！",{f:'happy'});
}},
{n:"6つの カヤ§6つのカヤ",async f(){
await enter('kuji',[['ginge',0,2.6,0,0,.92],['gin',-1.6,3.0,.4,0,.8],['cream',1.6,3.0,-.4,0,.76]]);
await read("たまごの こは すぐに おおきくなり、\n6にんとも おうに なりました。§卵の子はすぐに大きくなり、\n6人とも王になりました。");
await Te([0,1,2,3,4,5].map(i=>V(-1.5+.6*i,1.5+.25*S(i*PI/5),2.6)),'さわって、|カヤの くにを ともそう。（あと {n}）§さわって、|カヤの国をともそう。（あと{n}）',async p=>{const o=B.hoshi9(.15);add(o,-1.5+.6*p.i,2.1+.35*S(p.i*PI/5),2.2);o.tomosu(1);sfx('ting',p.i*2);Ba(-1.5+.6*p.i,2.1,2.4,12)});
await say('ginge',"わしの くにが「カラ」。あとの\n五にんも\nそれぞれの くにへ いったぞ。§わしの国が「カラ」。あとの五人も\nそれぞれの国へ行ったぞ。",{f:'happy'});
await say('cream',"おうさま、うたの つづきは？§王様、歌の続きは？",{f:'happy'});
await say('ginge',"……カメが おこるから、\nもう おしまい。§……カメが怒るから、\nもうおしまい。",{f:'flat'});
}}]});

/* ── 第20章 ── */
NK.SHO({no:20,t:"へんしん くらべ§変身くらべ",nm:{ginge:"スロおう§スロ王",saba:"タルヘ",gin:"けらい§家来"},kigae:k=>{HM.kigae('ginge','ouM',HM.IS.ouM);HM.kigae('saba','tara',HM.IS.tara);HM.kigae('gin','keraA',HM.IS.keraA);},music:MU,Q:[["だい1もん。\nタカに なった タルヘに、\nスロは なにで こたえた？§第1問。\nタカになったタルヘに、\nスロは何で答えた？",["ワシ","ネズミ","カメ"],0,"せいかい！\nワシは タカより\nおおきくて つよいんだ。§正解！\nワシはタカより\n大きくて強いんだ。"],["だい2もん。\nつぎに タルヘは なにに なった？§第2問。\n次にタルヘは何になった？",["ゾウ","スズメ","くも§雲"],1,"せいかい！\nスロは ハヤブサに\nなったんだよ。§正解！\nスロはハヤブサに\nなったんだよ。"],["だい3もん。\nしょうぶの あと、タルヘは？§第3問。\n勝負の後、タルヘは？",["ないた§泣いた","おうに なった§王になった","まけを みとめて ふねで さった§負けを認めて船で去った"],2,"せいかい！\n「ころさない やさしい ひとだ」と\nおもったんだ。§正解！\n「命をとらない優しい人だ」と\n思ったんだ。"]],
R:{d:[['変','へん'],['身','しん'],'　くらべ'],w:SHI,i:"タルヘが うみから カヤに きて、「おうの ざが ほしい」と いう。ふたりは まほうで くらべっこ。タカには ワシ、スズメには ハヤブサ。スロは かっても つかまえなかった。タルヘは まけを みとめ、ふねで シルラへ むかう。§タルヘが海からカヤに来て、「王の座が欲しい」と言う。二人は魔法でくらべっこ。タカにはワシ、スズメにはハヤブサ。スロは勝っても捕まえなかった。タルヘは負けを認め、船でシルラへ向かう。",k:"かっても あいてを ゆるす ひとが、ほんとうに つよい。§勝っても相手を許す人が、本当に強い。",s:KOTO,L:["11しょうの はなしでは、カヤの ひとが たいこで むかえたが、ふねは とおりすぎたと ある。おなじ ほんに ふたつの はなしが のこって いる。§11章の話では、カヤの人が太鼓で迎えたが、船は通り過ぎたとある。同じ本に二つの話が残っている。","ほんには「タルヘの せの たかさは 3じゃく」と かかれて いる。1メートル くらいの ちいさな ひと。§本には「タルヘの背の高さは3尺」と書かれている。1メートルくらいの小さな人。","へんしんで きそう はなしは、チュモンの ちち ヘモスの いいつたえにも ある。§変身で競う話は、チュモンの父ヘモスの言い伝えにもある。"]},G:{n:"とんで かわせ！§飛んでかわせ！"},P:[
{n:"あいさつ なしの おきゃく§あいさつなしのお客",async f(){
await enter('kung',[['ginge',0,2.6,0,0,.92],['saba',1.5,3.0,-.4,0,.66],['gin',-1.5,3.0,.4,0,.78]]);
await say('saba',"こんにちは。おうさまの\nいす、ください。§こんにちは。王様の椅子、ください。",{f:'angry'});
await say('gin',"おかしを くださいみたいに\nいわないで！§お菓子をくださいみたいに\n言わないで！",{f:'shock'});
await say('ginge',"これは てんから\nあずかった くに。\nわたす わけには いかんなあ。§これは天から預かった国。\n渡すわけにはいかんなあ。",{f:'normal'});
await Ta([.7,1.0,3.5],2,'さわって、|ふたりの にらめっこ！§さわって、|二人のにらめっこ！',async i=>{sfx('gon',i*3);c.ginge.face('angry');c.saba.face('angry');Ba(.7,1.2,3.2,14,['#ffe27a'])});
await say('saba',"では、まほうで しょうぶです。§では、魔法で勝負です。",{f:'normal'});
}},
{n:"タカと ワシ§タカとワシ",async f(){
await enter('kuji',[['saba',1.2,2.9,-.3,0,.7],['ginge',-1.2,2.8,.3,0,.9]]);
await say('saba',"タカに なれ！§タカになれ！",{f:'angry'});
await kieru('saba');const t=B.taka(1.0);add(t,1.2,1.2,2.9);sfx('whoosh');Ba(1.2,1.2,3,30);Yu(t,1.3,.14,4);
await say('ginge',"ほほう。ならば\nわしは……ワシ！§ほほう。ならばわしは……ワシ！",{f:'happy'});
await Hi('up',[-1.2,1.1,3.4],'ゆびを うえへ うごかして、|ワシに へんしん！§指を上へ動かして、|ワシに変身！',v=>{c.ginge.root.position.y=.8*v;c.ginge.root.rotation.y=v*PI*4},{sfx:'whoosh',n:5});
await kieru('ginge');const w=B.washi(1.5);add(w,-1.2,1.3,2.9);Ba(-1.2,1.3,3,40);Yu(w,1.5,.16,3);
await tween(.9,v=>{w.position.x=-1.2+1.6*v;t.position.x=1.2+1.4*v});sfx('whoosh');
await read("タカは びっくりして\nにげだしました。§タカはびっくりして逃げ出しました。");
}},
{n:"スズメと ハヤブサ§スズメとハヤブサ",async f(){
await enter('kuji',[['gin',-1.9,3.3,.5,0,.72]]);
const s=B.suzume(1.1);add(s,1.3,1.0,2.9);const h=B.taka(1.1,'#8a94a8');add(h,-1.0,1.8,2.8);B.fx.push((dt,tt)=>{s.position.y=1.0+.18*S(tt*7);h.position.y=1.9+.10*S(tt*3)});
await read("つぎは スズメ。すると スロは\nハヤブサに なりました。§次はスズメ。するとスロは\nハヤブサになりました。");
await Ha('right',3,[0,1.3,3.3],'ゆびを みぎへ はらって、|おいかけっこ！§指を右へ払って、|追いかけっこ！',async i=>{sfx('whoosh');await tween(.4,v=>{const a=(i+v)/3*PI*2;s.position.x=1.3*Co(a);s.position.z=2.7+.5*S(a);h.position.x=-1.0*Co(a);h.position.z=2.6-.4*S(a)})});
await say('gin',"は、はやすぎて みえない！§は、速すぎて見えない！",{f:'wide'});
await say('gin',"……おうさま、どっち？§……王様、どっち？",{f:'flat'});
}},
{n:"まけました§負けました",async f(){
await enter('kuji',[['ginge',-1.1,2.8,.3,0,.92],['saba',1.1,2.9,-.3,0,.68]]);
await say('saba',"……ぼくを\nつかまえられたのに、\nどうして しなかったの？§……ぼくを捕まえられたのに、\nどうしてしなかったの？",{f:'normal'});
await say('ginge',"いのちは だいじじゃ。\nしょうぶは もう ついとる。§命は大事じゃ。\n勝負はもうついとる。",{f:'happy'});
await Os([0,1.0,3.5],1.8,'ながく おさえて、|なかなおりの あくしゅ。§長くおさえて、|仲直りの握手。',v=>{const u=Math.min(1,v*1.3);c.ginge.root.position.x=-1.1+.55*u;c.saba.root.position.x=1.1-.5*u});
sfx('chime');Ba(0,1,3.5,30,['#f8b0c0','#fff']);
await say('saba',"まいりました。§参りました。",{f:'sad'});
await say('saba',"……スズメの とき、ムシを\nたべちゃった。§……スズメの時、虫を\n食べちゃった。",{f:'flat'});
}},
{n:"ふねは とうへ§船は東へ",async f(){
await enter('bada',[['ginge',-1.5,2.8,.4,0,.9],['gin',-2.3,3.3,.5,0,.7]]);
const f=B.nfune(1.0,'#9a6438','#3a6ab0',{tate:1});add(f,.9,.05,2.5);const n=c.saba;put('saba',.9,2.6,0,0,.5);await H.stand(['saba']);No(f,[['saba',-.05,.28,.10]]);
await say('ginge',"げんきでな。じぶんの\nばしょは、\nきっと みつかる。§元気でな。自分の場所は、\nきっと見つかる。",{f:'normal'});
await Hi('right',[1.2,.9,3.3],'ゆびを みぎへ うごかして、|ふねを みおくろう。§指を右へ動かして、|船を見送ろう。',v=>{f.position.x=.9+2.6*v},{sfx:'splash',n:6});
await read("タルヘは シルラへ むかいました。\nそこで おうに なるのは、もう\nしっていますね。§タルヘはシルラへ向かいました。\nそこで王になるのは、もう知っていますね。");
await say('gin',"ねんのため、ふねを 500せき\nだして みはりますか？§念のため、船を500隻\n出して見張りますか？",{f:'normal'});
await say('ginge',"……おおすぎじゃ。§……多すぎじゃ。",{f:'flat'});
}}]});

/* ── 第21章 ── */
NK.SHO({no:21,t:"あかい ほの おひめさま§赤い帆のお姫様",nm:{shiro:"ファンオク",ginge:"スロおう§スロ王",siam:"じじょ§侍女",gin:"けらい§家来",kuro:"せんどう§船頭"},kigae:k=>{HM.kigae('shiro','kohiA',HM.IS.kohiA);HM.kigae('ginge','ouM',HM.IS.ouM);HM.kigae('siam','hitoC',HM.IS.hitoC);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('kuro','soku',HM.IS.soku);},music:MU,Q:[["だい1もん。\nファンオクは どこの くにの\nおひめさま？§第1問。\nファンオクはどこの国の\nお姫様？",["アユタこく§アユタ国","にほん§日本","ローマ"],0,"せいかい！\nとおい うみの むこうから\nきたんだよ。§正解！\n遠い海の向こうから\n来たんだよ。"],["だい2もん。\nなみを しずめる ために\nふねに つんだのは？§第2問。\n波を静めるために\n船に積んだのは？",["ねこ§猫","いしの とう§石の塔","りんご"],1,"せいかい！\nその とうは、いまも\nキメに あるんだって。§正解！\nその塔は、今も\nキメにあるんだって。"],["だい3もん。\nファンオクが やまの かみに\nささげたのは？§第3問。\nファンオクが山の神に\n捧げたのは？",["かんむり§冠","くつ§靴","きぬの ズボン§絹のズボン"],2,"せいかい！\nぬいで おそなえ したんだ。\nめずらしいよね。§正解！\n脱いでお供えしたんだ。\n珍しいよね。"]],
R:{d:[['赤','あか'],'い　',['帆','ほ'],'の　お',['姫','ひめ'],['様','さま']],w:SHI,i:"てんは「おきさきは わたしが きめる」と スロに つげる。やがて あかい ほと あかい はたの ふねで、アユタこくの おひめさま ファンオクが やって きた。16さい。ちちと ははが ゆめの おつげを うけて、おくりだしたと いう。ふたりは けっこんし、くにを よく おさめた。§天は「お妃はわたしが決める」とスロに告げる。やがて赤い帆と赤い旗の船で、アユタ国のお姫様ファンオクがやって来た。16歳。父と母が夢のお告げを受けて、送り出したという。二人は結婚し、国をよく治めた。",k:"とおい くにの ひととも、しんじあえば かぞくに なれる。§遠い国の人とも、信じ合えば家族になれる。",s:KOTO,L:["アユタこくを インドの アヨーディヤーと かんがえる ひとが いるが、たしかな しょうこは ない。§アユタ国をインドのアヨーディヤーと考える人がいるが、確かな証拠はない。","いしの とうは「パサの とう」と よばれ、キメの おきさきの おはかの そばに のこる。§石の塔は「パサの塔」と呼ばれ、キメのお妃のお墓のそばに残る。","こどもの うち ふたりは、ははの みょうじ「ホ（許）」を うけついだと つたわる。§子どものうち二人は、母の名字「ホ（許）」を受け継いだと伝わる。"]},G:{n:"ほに かぜを ためよう§帆に風をためよう"},P:[
{n:"てんが きめる§天が決める",async f(){
await enter('kung',[['ginge',0,2.6,0,0,.92],['gin',-1.5,3.0,.4,0,.8]]);
await say('gin',"おうさま、そろそろ\nおきさきを おむかえ ください。§王様、そろそろ\nお妃をお迎えください。",{f:'normal'});
await say('ginge',"しんぱい いらん。\nおきさきは てんが\nきめるのじゃ。§心配いらん。\nお妃は天が決めるのじゃ。",{f:'happy'});
await say('gin',"……おみあいは なしですか。\nケーキも よやくしたのに。§……お見合いはなしですか。\nケーキも予約したのに。",{f:'flat'});
await say('ginge',"それより、みなみの しまで\nふねを まって おれ。§それより、南の島で\n船を待っておれ。",{f:'normal'});
await Hi('left',[0,1.0,3.5],'ゆびを ひだりへ うごかして、|けらいを おくりだそう。§指を左へ動かして、|家来を送り出そう。',v=>{c.gin.root.position.x=-1.5-1.5*v},{sfx:'step',n:5});
}},
{n:"とおい くにの ゆめ§遠い国の夢",async f(){
await enter('kungy',[['shiro',0,2.8,0,0,.88],['siam',1.5,3.0,-.4,0,.78]]);
await say('shiro',"おとうさまと おかあさまが、\nおなじ ゆめを みたの。§お父様とお母様が、\n同じ夢を見たの。",{f:'normal'});
await say('shiro',"「カラの おうの ところへ\nむすめを おくりなさい」って。§「カラの王の所へ\n娘を送りなさい」って。",{f:'normal'});
await Mo([B.uki9(1,'#f8b0c8'),B.kanmuri(.9),B.hakoK(.55)],'さわって、|にもつを つめよう。§さわって、|荷物を詰めよう。',['きれいな きぬ。§きれいな絹。','きらきらの かんむり。§きらきらの冠。','きんと ぎんの はこ。§金と銀の箱。']);
await say('siam',"とおい ところですね。§遠い所ですね。",{f:'sad'});
await say('shiro',"だいじょうぶ。うみの\nむこうにも、\nあさは くるもの。§大丈夫。海の向こうにも、\n朝は来るもの。",{f:'happy'});
}},
{n:"あらしと いしの とう§嵐と石の塔",async f(){
await enter('arashiu',[['kuro',-1.6,3.0,.4,0,.8]]);
const f=B.nfune(1.35,'#9a6438','#d8303a',{tate:1});add(f,.3,.05,2.6);f.v9=.26;B.fx.push((dt,tt)=>f.rotation.z=f.v9*S(tt*2.6));
await say('kuro',"おひめさま！ なみが たかくて\nすすめません！§お姫様！波が高くて\n進めません！",{f:'shock'});
const s=B.ishiT(.55,4,'#c88a78');add(s,-.6,.03,4.0);
await read("ちちの いう とおり、\nいしの とうを のせて みます。§父の言う通り、\n石の塔をのせてみます。");
await Hi('up',[0,.9,3.8],'ゆびを うえへ うごかして、|とうを ふねに のせよう！§指を上へ動かして、|塔を船にのせよう！',v=>{s.position.set(-.6+.55*v,.03+.45*S(v*PI*.5)+.0,4.0-1.3*v);f.v9=.26*(1-.85*v)},{sfx:'gon',n:4});
L9('umis','#0e3048',1.0);sfx('chime');Ba(0,1.2,3,30);
await say('kuro',"なみが しずまった！§波が静まった！",{f:'wide'});
await say('kuro',"……ふつう、いしを つんだら\nしずむ ところじゃ。§……普通、石を積んだら\n沈むところじゃ。",{f:'flat'});
}},
{n:"あかい ほが みえた§赤い帆が見えた",async f(){
await enter('bada',[['gin',-1.5,2.9,.4,0,.8]]);
const f=B.nfune(1.2,'#9a6438','#d8303a',{tate:1});add(f,3.2,.05,2.3);Yu(f,.05,.05,1.7);put('shiro',3.2,2.4,0,0,.56);await H.stand(['shiro']);No(f,[['shiro',-.05,.32,.10]]);
await Hi('left',[1.2,1.0,3.3],'ゆびを ひだりへ うごかして、|ふねを むかえよう！§指を左へ動かして、|船を迎えよう！',v=>{f.position.x=3.2-2.4*v},{sfx:'splash',n:6});
await say('gin',"あかい ほ！ あかい はた！\nほんとうに きた！§赤い帆！赤い旗！\n本当に来た！",{f:'wide'});
await say('gin',"さあ、おしろへ どうぞ。§さあ、お城へどうぞ。",{f:'normal'});
await say('shiro',"しらない かたには\nついて いきません。\nおうさまが むかえに\nきて ください。§知らない方にはついて行きません。\n王様が迎えに来てください。",{f:'normal'});
await say('gin',"……ごもっともです。",{f:'flat'});
}},
{n:"カヤの おきさき§カヤのお妃",async f(){
await enter('kuji',[['ginge',-1.0,2.7,.3,0,.92],['shiro',1.0,2.7,-.3,0,.88]]);
await say('ginge',"ようこそ。まって おったぞ。§ようこそ。待っておったぞ。",{f:'happy'});
await say('shiro',"わたしは アユタこくの\nホ・ファンオク。16さいです。§わたしはアユタ国の\nホ・ファンオク。16歳です。",{f:'normal'});
await Ta([0,1.0,3.5],3,'さわって、|ふたりを おいわい しよう！§さわって、|二人をお祝いしよう！',async i=>{sfx('ting',i*3);Ba(-.8+.8*i,2.2,2.8,26,['#f8b0c0','#fff','#ffe27a'],1.4);hop(['ginge','shiro','ginge'][i],.15)});
await say('ginge',"とおくて、つかれたろう。§遠くて、疲れたろう。",{f:'normal'});
await say('shiro',"とうの\nおかげで、ねむれました。§塔のおかげで、眠れました。",{f:'happy'});
await read("ふたりは なかよく、\nくにを おさめたそうです。§二人は仲良く、\n国を治めたそうです。");
await say('shiro',"ところで、ケーキが あるとか。§ところで、ケーキがあるとか。",{f:'flat'});
koe8('gin',2.0,3.2);
await say('gin',"はい！ よやくして\nおいて よかった！§はい！予約しておいてよかった！",{f:'happy'});
}}]});

/* ── 第22章 ── */
NK.SHO({no:22,t:"やまの おとうとと うみの あに§山の弟と海の兄",nm:{kijishiro:"オンジョ",chashiro:"ピリュ",usumike:"はは ソソノ§母ソソノ",tare:"けらい§家来",cream:"むらびと§村人"},kigae:k=>{HM.kigae('kijishiro','jumo',HM.IS.jumo);HM.kigae('chashiro','keraB',HM.IS.keraB);HM.kigae('usumike','kohiM',HM.IS.kohiM);HM.kigae('tare','keraA',HM.IS.keraA);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nオンジョは どこに\nみやこを つくった？§第1問。\nオンジョはどこに\n都を作った？",["かわの そばの とち§川のそばの土地","さばく§砂漠","うみの なか§海の中"],0,"せいかい！\nきたに おおきな かわ、\nみなみに よい つちが あったよ。§正解！\n北に大きな川、\n南に良い土があったよ。"],["だい2もん。\nピリュが えらんだ うみべは\nどんな ところ？§第2問。\nピリュが選んだ海辺は\nどんな所？",["あつくて かわいた ところ§暑くて乾いた所","つちが しめって\nみずが しょっぱい§土が湿って\n水がしょっぱい","ゆきが ふかい ところ§雪が深い所"],1,"せいかい！\nたべものが\nそだたなかったんだ。§正解！\n食べ物が\n育たなかったんだ。"],["だい3もん。\nくにの あたらしい なまえは？§第3問。\n国の新しい名前は？",["ペクチェ（百済）","カヤ（伽耶）","プヨ（扶余）"],0,"せいかい！\nみんなが よろこんで\nついて きたから、と いうよ。§正解！\nみんなが喜んで\nついてきたから、というよ。"]],
R:{d:[['山','やま'],'の　',['弟','おとうと'],'と　',['海','うみ'],'の　',['兄','あに']],w:SHI,i:"コグリョに ユリが きたので、オンジョと ピリュの きょうだいは みなみへ たびに でる。オンジョは かわの みなみの ウィレに、ピリュは うみべの ミチュホルに すんだ。うみべは つちが しめり、みずが しょっぱい。ピリュの たみも オンジョの くにに くわわり、くには「ペクチェ（百済）」に なった。§コグリョにユリが来たので、オンジョとピリュの兄弟は南へ旅に出る。オンジョは川の南のウィレに、ピリュは海辺のミチュホルに住んだ。海辺は土が湿り、水がしょっぱい。ピリュの民もオンジョの国に加わり、国は「ペクチェ（百済）」になった。",k:"まちがいに きづいた ひとを、あたたかく むかえよう。§間違いに気づいた人を、温かく迎えよう。",s:KOTO,L:["さいしょの くにの なは「シプチェ（十済）」。10にんの けらいが たすけたから、と いう。§最初の国の名は「シプチェ（十済）」。10人の家来が助けたから、という。","この はなしは『三国史記』に あり、一然も『三国遺事』に ひいて いる。きげんぜん18ねんの ことと かかれて いる。§この話は『三国史記』にあり、一然も『三国遺事』に引いている。紀元前18年のことと書かれている。","ウィレは いまの ソウル、ミチュホルは インチョンの あたりと かんがえられて いる。§ウィレは今のソウル、ミチュホルはインチョンのあたりと考えられている。"]},G:{n:"おこめを うけとめよう§お米を受けとめよう"},P:[
{n:"みなみへの たび§南への旅",async f(){
await enter('gang',[['kijishiro',-1.3,2.8,.3,0,.84],['chashiro',0,2.7,0,0,.88],['usumike',1.4,2.8,-.3,0,.84]]);
await say('chashiro',"ユリが あとつぎに なるなら、\nぼくらは ぼくらの\nくにを つくろう。§ユリが跡継ぎになるなら、\nぼくらはぼくらの国を作ろう。",{f:'normal'});
await say('kijishiro',"うん、にいさん！§うん、兄さん！",{f:'happy'});
await say('usumike',"わたしも いくわ。\nおべんとう、20にんまえ\nあるの。§わたしも行くわ。\nお弁当、20人前あるの。",{f:'happy'});
await Hi('right',[0,.9,3.5],'ゆびを みぎへ うごかして、|みなみへ すすもう。§指を右へ動かして、|南へ進もう。',v=>{[['kijishiro',-1.3],['chashiro',0],['usumike',1.4]].forEach(([n,x])=>{c[n].root.position.x=x+.7*v;c[n].tiltG.rotation.z=.05*S(v*40)})},{sfx:'step',n:9});
await say('kijishiro',"……15にんまえは\nにいさんの ぶんだね。§……15人前は兄さんの分だね。",{f:'flat'});
}},
{n:"やまの うえの そうだん§山の上の相談",async f(){
await enter('kuji',[['kijishiro',-1.3,2.8,.3,0,.84],['chashiro',1.3,2.8,-.3,0,.88],['tare',0,2.4,0,0,.7]]);
await say('tare',"きたに かわ、ひがしに やま。\nここは よい とちです！§北に川、東に山。\nここは良い土地です！",{f:'normal'});
await say('kijishiro',"うん。つちも ふかふかだ。§うん。土もふかふかだ。",{f:'happy'});
await say('chashiro',"ぼくは うみが いい。\nまいにち さかなが たべられる！§ぼくは海がいい。\n毎日魚が食べられる！",{f:'normal'});
await Ka(['かわの そば§川のそば','うみの そば§海のそば'],'さわって、|ふたりの かんがえを きこう。§さわって、|二人の考えを聞こう。',['オンジョ。|「おこめが つくれる！」§オンジョ。|「お米が作れる！」','ピリュ。|「さかなが とれる！」§ピリュ。|「魚がとれる！」']);
await say('tare',"けらいは みんな\nとめたのですが……。§家来はみんな\n止めたのですが……。",{f:'sad'});
await say('chashiro',"またね、オンジョ！",{f:'happy'});
}},
{n:"しょっぱい むら§しょっぱい村",async f(){
await enter('bada',[['chashiro',0,2.8,0,0,.88],['cream',1.5,3.0,-.4,0,.76]]);
await say('chashiro',"よーし、おこめを うえるぞ！§よーし、お米を植えるぞ！",{f:'normal'});
const I=[-1.6,-.9,.9].map(x=>{const o=B.ine7(.8);add(o,x,.03,3.6);return o});await Ta([0,.5,3.8],3,'さわって、|なえに みずを あげよう。§さわって、|苗に水をあげよう。',async i=>{sfx('splash');splash(I[i].position.x,3.6,.5);await tween(.4,v=>{I[i].rotation.z=1.2*v;I[i].scale.setScalar(.8-.3*v)})});
await say('cream',"しおみずで、みんな\nかれて しまいました……。§塩水で、みんな\n枯れてしまいました……。",{f:'sad'});
await say('chashiro',"おちゃも しょっぱい……。\nごはんも しょっぱい……。§お茶もしょっぱい……。\nご飯もしょっぱい……。",{f:'sad'});
await say('chashiro',"……つけものは、おいしい。§……漬け物は、おいしい。",{f:'flat'});
}},
{n:"おとうとの まち§弟の町",async f(){
await enter('maul',[['kijishiro',-1.0,2.7,.3,0,.88],['chashiro',1.3,2.9,-.3,0,.84]]);
const I=[-2.2,-1.6,1.9,2.4].map((x,i)=>{const o=B.ine7(1.1);add(o,x,.03,3.6+.1*(i%2));return o});
await say('chashiro',"わあ……。みんな わらってる。\nおこめも いっぱいだ。§わあ……。みんな笑ってる。\nお米もいっぱいだ。",{f:'wide'});
await say('chashiro',"ぼく、まちがえちゃった。\nみんなに わるい\nことを した……。§ぼく、間違えちゃった。\nみんなに悪いことをした……。",{f:'sad'});
await Os([1.3,1.0,3.3],2.0,'ながく おさえて、|ピリュの そばに いて あげよう。§長くおさえて、|ピリュのそばにいてあげよう。',v=>{c.kijishiro.root.position.x=-1.0+1.3*Math.min(1,v*1.2)});
await say('kijishiro',"にいさん、いっしょに\nくらそう。\nへやは たくさん あるよ。§兄さん、一緒に暮らそう。\n部屋はたくさんあるよ。",{f:'happy'});
await read("ふるい ほんでは、ピリュは\nくやみながら\nなくなったと かかれて います。§古い本では、ピリュは悔やみながら\n亡くなったと書かれています。");
}},
{n:"ペクチェ、たんじょう§ペクチェ、誕生",async f(){
await enter('sila',[['kijishiro',0,2.6,0,0,.9],['cream',-1.6,3.0,.4,0,.76],['tare',1.6,3.0,-.4,0,.74]]);
await say('cream',"うみべの みんなも、\nここに きても いいですか？§海辺のみんなも、\nここに来てもいいですか？",{f:'happy'});
await say('kijishiro',"もちろん！§もちろん！",{f:'happy'});
await Ta([0,1.0,3.5],3,'さわって、|みんなを むかえよう。§さわって、|みんなを迎えよう。',async i=>{sfx('ting',i*3);const o=B.maru(['#f8c8a0','#c8e0a8','#a8d0f0'][i],.9);add(o,-1.1+1.1*i,.03,3.9);o.scale.setScalar(.01);await tween(.3,v=>o.scale.setScalar(.01+.9*v),'back');Ba(-1.1+1.1*i,.6,3.9,14)});
await say('kijishiro',"10にんで はじめた くにが、\n100の かぞくの\nくにに なった。§10人で始めた国が、\n100の家族の国になった。",{f:'normal'});
await Ka(['百','済'],'さわって、|くにの なまえを よもう。§さわって、|国の名前を読もう。',['「ペク」。ひゃくの こと。§「ペク」。百のこと。','「チェ」。わたる、と いう じ。§「チェ」。渡る、という字。']);
await say('tare',"ペクチェ、ばんざい！",{f:'happy'});
await say('tare',"……おべんとうの のこりも\nまだ あります。§……お弁当の残りも\nまだあります。",{f:'flat'});
}}]});

/* ── 第23章 ── */
NK.SHO({no:23,t:"ソドンの うた§ソドンの歌",nm:{hachi:"ソドン",usumike:"ソンファひめ§ソンファ姫",tare:"こども§子ども",cream:"こども§子ども",kuro:"チンピョンおう§チンピョン王",koge:"おきさき§お妃"},kigae:k=>{HM.kigae('hachi','soku',HM.IS.soku);HM.kigae('usumike','kohi',HM.IS.kohi);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('koge','jou',HM.IS.jou);},music:MU,Q:[["だい1もん。\n「ソドン」は どんな いみ？§第1問。\n「ソドン」はどんな意味？",["ヤマイモの こ§ヤマイモの子","きんの こ§金の子","うたの せんせい§歌の先生"],0,"せいかい！\nヤマイモを ほって、\nうって くらして いたんだ。§正解！\nヤマイモを掘って、\n売って暮らしていたんだ。"],["だい2もん。\nソドンが こどもたちに\nくばったのは？§第2問。\nソドンが子どもたちに\n配ったのは？",["おかね§お金","ヤマイモ","てがみ§手紙"],1,"せいかい！\nなかよく なって、\nうたを おしえたんだ。§正解！\n仲良くなって、\n歌を教えたんだ。"],["だい3もん。\nうたの ために、おひめさまは\nどう なった？§第3問。\n歌のために、お姫様は\nどうなった？",["おしろを おいだされた§お城を追い出された","かしゅに なった§歌手になった","ねこに なった§猫になった"],0,"せいかい！\nうそを ひろめるのは、\nほんとうは いけないよね。§正解！\nうそを広めるのは、\n本当はいけないよね。"]],
R:{d:['ソドンの　',['歌','うた']],w:SHI,i:"ペクチェの まずしい わかもの ソドンは、シルラの ソンファひめに あいたくて、みやこへ いく。こどもたちに イモを くばり、「おひめさまは よるに ソドンと あっている」と いう うたを はやらせた。ひめは おしろを おわれ、みちで ソドンと であい、いっしょに なる。§ペクチェの貧しい若者ソドンは、シルラのソンファ姫に会いたくて、都へ行く。子どもたちにイモを配り、「お姫様は夜にソドンと会っている」という歌をはやらせた。姫はお城を追われ、道でソドンと出会い、一緒になる。",k:"ことばには ちからが ある。だから、ほんとうの ことに つかおう。§言葉には力がある。だから、本当のことに使おう。",s:KOTO,L:["この うたは「ソドンヨ（薯童謡）」。シルラの ことばの うた「ヒャンガ（郷歌）」の なかで、とても ふるい ものの ひとつ。§この歌は「ソドンヨ（薯童謡）」。シルラの言葉の歌「ヒャンガ（郷歌）」の中で、とても古いものの一つ。","『三国遺事』には ヒャンガが 14しゅ のこって いる。むかしの ことばを しる たいせつな てがかり。§『三国遺事』にはヒャンガが14首残っている。昔の言葉を知る大切な手がかり。","ソドンは のちの ペクチェの ムおう（武王）と されるが、ほんとうか どうかは はっきり しない。§ソドンはのちのペクチェの武王とされるが、本当かどうかははっきりしない。"]},G:{n:"うたに あわせて§歌に合わせて"},P:[
{n:"イモほりの ソドン§イモ掘りのソドン",async f(){
await enter('supl',[['hachi',0,2.8,0,0,.84]]);
await say('hachi',"よいしょ、よいしょ。§よいしょ、よいしょ。",{f:'normal'});
const A=[-.9,0,.9].map(x=>{const o=B.imo9(1.0,2);add(o,x,-.35,3.7);return o});await Ha('up',3,[0,.5,3.8],'ゆびを うえへ はらって、|ヤマイモを ほろう！§指を上へ払って、|ヤマイモを掘ろう！',async i=>{sfx('pop',i*2);Ba(A[i].position.x,.2,3.7,10,['#8a6a4a'],.8);await tween(.3,v=>A[i].position.y=-.35+.42*v,'back')});
await say('hachi',"きょうも たいりょう！§今日も大漁！",{f:'happy'});
await say('hachi',"ねえねえ、シルラに とっても\nきれいな おひめさまが\nいるんだって！§ねえねえ、シルラにとっても\nきれいなお姫様がいるんだって！",{f:'wide'});
await say('hachi',"……あいに\nいこう。イモ もって。§……会いに行こう。イモ持って。",{f:'happy'});
}},
{n:"こどもたちの うた§子どもたちの歌",async f(){
await enter('sila',[['hachi',-1.4,2.8,.4,0,.84],['tare',.5,2.9,0,0,.68],['cream',1.6,2.9,-.3,0,.7]]);
await say('hachi',"イモ、いる ひとー？§イモ、いる人ー？",{f:'happy'});
await say('tare',"はーい！",{f:'happy'});
await Ta([1.0,.8,3.5],2,'さわって、|イモを くばろう。§さわって、|イモを配ろう。',async i=>{const o=B.imo9(.8,1);add(o,-1.2,.9,3.2);sfx('pop',i*3);await fly(o,i?1.6:.5,.6,3.2,.4,.4);kesu(o);hop(i?'cream':'tare',.2);c[i?'cream':'tare'].face('happy')});
await say('hachi',"かわりに、うたって ほしいな。\n「ソンファひめさまは……」§代わりに、歌ってほしいな。\n「ソンファ姫様は……」",{f:'normal'});
const on=NK.glow('#ffe890',1.2,.5);add(on,1.0,1.6,2.8);await Ta([1.0,1.0,3.4],3,'さわって、|いっしょに うたおう！§さわって、|一緒に歌おう！',async i=>{sfx('koto',i*4);hop('tare',.15);hop('cream',.15);await read(br(['♪ソンファひめさまは、§♪ソンファ姫様は、','♪よなかに こっそり、§♪夜中にこっそり、','♪ソドンと あってるよ！§♪ソドンと会ってるよ！'][i]))});
await say('cream',"おぼえやすい！§覚えやすい！",{f:'happy'});
}},
{n:"うわさの うた§うわさの歌",async f(){
await enter('kung',[['kuro',-1.1,2.6,.3,0,.9],['koge',.6,2.6,-.1,0,.86],['usumike',1.8,3.1,-.4,0,.78]]);
await say('kuro',"なんじゃ、この うたは！\nまちじゅうで うたっておる！§なんじゃ、この歌は！\n町中で歌っておる！",{f:'angry'});
await say('usumike',"しりません！ ソドンって\nだれですか？§知りません！ソドンって\nだれですか？",{f:'shock'});
await Ha('right',2,[0,1.2,3.3],'ゆびを みぎへ はらって、|うわさを ふきとばそう！§指を右へ払って、|うわさを吹き飛ばそう！',async i=>{sfx('whoosh');const o=me(new T.SphereGeometry(.08,12,8),'#f0c450',new T.Group(),0,0,0).parent;add(o,-1,2,2.6);await tween(.4,v=>o.position.x=-1+3*v);await tween(.3,v=>o.position.x=2-3.2*v);o.visible=false});
await say('kuro',"だめじゃ、もどって くる！\nひめ、とおくで くらしなさい！§だめじゃ、戻ってくる！\n姫、遠くで暮らしなさい！",{f:'angry'});
await say('koge',"せめて、この きんを\nもって おいき。§せめて、この金を持っておいき。",{f:'sad'});
await say('usumike',"……うたの せいで。§……歌のせいで。",{f:'sad'});
}},
{n:"みちで あった ひと§道で会った人",async f(){
await enter('gang',[['usumike',-1.1,2.8,.3,0,.86],['hachi',1.3,2.9,-.3,0,.84]]);
await say('hachi',"あの……おともして\nいいですか？§あの……お供していいですか？",{f:'normal'});
await say('usumike',"まあ、しんせつな かた。§まあ、親切な方。",{f:'happy'});
await Hi('right',[0,.9,3.5],'ゆびを みぎへ うごかして、|ふたりで あるこう。§指を右へ動かして、|二人で歩こう。',v=>{c.usumike.root.position.x=-1.1+.5*v;c.hachi.root.position.x=1.3-.5*v;for(const n of['usumike','hachi'])c[n].root.position.y=.06*Math.abs(S(v*PI*8))},{sfx:'step',n:9,len:.55});
await say('usumike',"おなまえは？§お名前は？",{f:'normal'});
await say('hachi',"……ソドンです。",{f:'flat'});
await say('usumike',"……えっ。",{f:'shock'});
await wait(.5);
await say('usumike',"あの うた、あなたね？§あの歌、あなたね？",{f:'flat'});
await say('hachi',"ごめんなさい！ どうしても\nあいたくて……。§ごめんなさい！どうしても\n会いたくて……。",{f:'sad'});
}},
{n:"ゆるして くれる？§許してくれる？",async f(){
await enter('gangy',[['usumike',-.8,2.8,.2,0,.86],['hachi',.9,2.8,-.2,0,.84]]);
await say('usumike',"うそは いけないわ。\nわたし、おうちを\nなくしたのよ。§うそはいけないわ。\nわたし、お家をなくしたのよ。",{f:'normal'});
await say('hachi',"はい……。これからは、ほんとうの\nことを\nほんとうの ことばで いいます。§はい……。これからは、本当のことを\n本当の言葉で言います。",{f:'sad'});
await Ta([.9,1.0,3.4],3,'さわって、|ソドンと いっしょに あやまろう。§さわって、|ソドンと一緒に謝ろう。',async i=>{sfx('soft',i);await tween(.4,v=>c.hachi.tiltG.rotation.x=.45*S(v*PI));c.usumike.face(['flat','normal','happy'][i])});
await say('usumike',"……おイモ、ひとつ くださる？§……おイモ、一つくださる？",{f:'happy'});
await say('hachi',"はい！ いちばん おおきいのを！§はい！いちばん大きいのを！",{f:'happy'});
await say('usumike',"それから、いい うたに\nなおしましょう。§それから、いい歌に直しましょう。",{f:'happy'});
}}]});

/* ── 第24章 ── */
NK.SHO({no:24,t:"きんの やま§金の山",nm:{hachi:"ソドン",usumike:"ソンファ",kinme:"チミョンほうし§チミョン法師",gin:"けらい§家来",kuro:"チンピョンおう§チンピョン王",cream:"むらびと§村人",tare:"むらびと§村人"},kigae:k=>{if([0,1,2,3].includes(k))HM.kigae('hachi','soku',HM.IS.soku);if([4,5].includes(k))HM.kigae('hachi','ouG',HM.IS.ouG);HM.kigae('usumike','kohi',HM.IS.kohi);HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('kuro','ouA',HM.IS.ouA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nイモほり ばに つもって いたのは？§第1問。\nイモを掘った所に積もっていたのは？",["ゆき§雪","きん§金","ほん§本"],1,"せいかい！\nソドンは ただの つちだと\nおもって いたんだ。§正解！\nソドンはただの土だと\n思っていたんだ。"],["だい2もん。\nきんを とおくへ\nはこんで くれたのは？§第2問。\n金を遠くへ運んでくれたのは？",["チミョンほうしの ふしぎな ちから§チミョン法師の不思議な力","おおきな うま§大きな馬","トラ"],0,"せいかい！\nひとばんで とどけたんだって。§正解！\n一晩で届けたんだって。"],["だい3もん。\nシルラの おうさまは\nどう した？§第3問。\nシルラの王様は\nどうした？",["おこった§怒った","きんを すてた§金を捨てた","なんども てがみを くれた§何度も手紙をくれた"],2,"せいかい！\nふたりの ことを、\nみとめて くれたんだね。§正解！\n二人のことを、\n認めてくれたんだね。"]],
R:{d:[['金','きん'],'の　',['山','やま']],w:SHI,i:"ソンファが きんを みせると、ソドンは「イモほりの ばしょに やまほど ある」と わらう。チミョンほうしの ちからで、きんは ひとばんで シルラの おうの もとへ とどいた。おうは おどろき、なんども てがみを おくって ふたりを きづかう。ソドンは みんなに しんらいされ、ペクチェの おうに なった。§ソンファが金を見せると、ソドンは「イモ掘りの場所に山ほどある」と笑う。チミョン法師の力で、金は一晩でシルラの王の元へ届いた。王は驚き、何度も手紙を送って二人を気遣う。ソドンはみんなに信頼され、ペクチェの王になった。",k:"たからものは、だれと どう つかうかで ねうちが きまる。§宝物は、だれとどう使うかで値打ちが決まる。",s:KOTO,L:["ほんには、ソドンの おかあさんが みやこの いけの そばに すみ、いけの りゅうとの あいだに ソドンが うまれたと ある。§本には、ソドンのお母さんが都の池のそばに住み、池の竜との間にソドンが生まれたとある。","ペクチェの ムおうは 600ねんから 641ねんまで くにを おさめた。§ペクチェの武王は600年から641年まで国を治めた。","シルラと ペクチェは この ころ なんども たたかって いた。なかよしの はなしは、ひとびとの ねがい だったのかも しれない。§シルラとペクチェはこの頃何度も戦っていた。仲よしの話は、人々の願いだったのかもしれない。"]},G:{n:"きんは どの かご？§金はどのかご？"},P:[
{n:"これは なあに？§これはなあに？",async f(){
await enter('maul',[['usumike',-1.0,2.8,.3,0,.86],['hachi',1.0,2.8,-.3,0,.84]]);
await say('usumike',"ははに もらった きんです。\nこれで くらせます。§母にもらった金です。\nこれで暮らせます。",{f:'normal'});
const k=B.iwa9(.5,'#f4c83a');await De(k,0,.05,3.7,.5);
await say('hachi',"……それが おたから？§……それがお宝？",{f:'flat'});
await Ta([0,.4,3.9],2,'さわって、|きんを よく みよう。§さわって、|金をよく見よう。',async i=>{sfx('ting',i*4);Ba(0,.5,3.8,16,['#ffe27a','#fff'])});
await say('hachi',"それなら イモほりの ところに、\nつちみたいに つもってるよ！§それならイモ掘りの所に、\n土みたいに積もってるよ！",{f:'happy'});
await say('usumike',"ええええっ！？",{f:'shock'});
}},
{n:"きんの やま§金の山",async f(){
await enter('supl',[['usumike',-1.7,2.9,.4,0,.84],['hachi',1.8,2.9,-.4,0,.82]]);
const g=new T.Group(),L=[];for(let i=0;i<16;i++){const a=i*2.4,r=.14+.05*i*.9;const o=me(new T.DodecahedronGeometry(.20+.03*(i%3),0),new T.MeshStandardMaterial({color:['#f4c83a','#e8b020','#ffe070'][i%3],metalness:.4,roughness:.3,flatShading:true}),g,r*S(a),Math.max(.1,.85-.9*r),r*Co(a)*.6);o.scale.setScalar(.01);L.push(o)}HM.keep(g);add(g,0,.03,2.8);
await Ha('down',4,[0,.7,3.5],'ゆびを したへ はらって、|つちを どけよう！§指を下へ払って、|土をどけよう！',async i=>{sfx('mochi');for(let k=i*4;k<i*4+4;k++)tween(.3,v=>L[k].scale.setScalar(.01+v),'back');Ba(0,.6,3.2,14,['#8a6a4a','#ffe27a'])});
sfx('chime');Ba(0,1,3,50,['#ffe27a','#fff']);
await say('usumike',"おかみたいに たかい……！§丘みたいに高い……！",{f:'wide'});
await say('hachi',"イモには じゃまだなあって、\nよけて たんだ。§イモには邪魔だなあって、\nよけてたんだ。",{f:'flat'});
}},
{n:"ひとばんの おとどけ§一晩のお届け",async f(){
await enter('jeol',[['kinme',0,2.6,0,0,.9],['hachi',-1.5,3.0,.4,0,.8],['usumike',1.5,3.0,-.4,0,.82]]);
await say('usumike',"シルラの ちちと ははに\nおくりたいのです。§シルラの父と母に\n送りたいのです。",{f:'normal'});
await say('kinme',"おやすい ごよう。\nふしぎな ちからで\nおくりましょう。§お安いご用。\n不思議な力で送りましょう。",{f:'happy'});
const b=B.hakoK(.95);add(b,0,.03,3.7);await Os([0,.9,3.8],2.2,'ながく おさえて、|ちからを おくろう！§長くおさえて、|力を送ろう！',v=>{b.position.y=.03+1.2*v;b.rotation.y=v*5;if(Math.random()<.3)Ba(0,.8+v,3.7,5,['#ffe27a','#c8a0f0'],1)});
sfx('whoosh');Ba(0,1.6,3.6,50,['#ffe27a','#fff','#c8a0f0']);await tween(.5,v=>{b.position.y=1.2+3*v;b.scale.setScalar(.95*(1-v)+.01)});b.visible=false;
await read("てがみと きんは、ひとばんで\nシルラの おしろに とどきました。§手紙と金は、一晩で\nシルラのお城に届きました。");
await say('kinme',"……そくたつ りょうきんは\nおイモで けっこうです。§……速達料金は\nおイモで結構です。",{f:'flat'});
}},
{n:"おとうさまの てがみ§お父様の手紙",async f(){
await enter('kung',[['kuro',-1.0,2.6,.3,0,.92],['gin',1.5,2.9,-.4,0,.8]]);
[[0,.9],[-.5,.62],[.5,.62],[.1,.5]].forEach(([x,s],i)=>add(B.iwa9(s,i%2?'#e8b030':'#f4c83a'),.25+x,.03,i===3?2.9:2.2));
await say('gin',"きんの やまです！ ひとばんで\nここに！§金の山です！一晩で\nここに！",{f:'shock'});
await say('kuro',"ソンファからの てがみも ある。\n「げんきに くらして\nいます」……。§ソンファからの手紙もある。\n「元気に暮らしています」……。",{f:'wide'});
const t=B.tegami8('#fff4d8','#c8a060',1.1);add(t,-.1,.05,3.8);await Ta([-.1,.4,3.9],3,'さわって、|へんじを かこう。§さわって、|返事を書こう。',async i=>{sfx('paper');Ba(-.1,.5,3.8,10);await read(br(['「げんきで よかった」§「元気でよかった」','「うたの ことは、もう よい」§「歌のことは、もうよい」','「いつでも かえって おいで」§「いつでも帰っておいで」'][i]))});
await say('kuro',"……すこし、なみだで\nにじんだな。§……少し、涙でにじんだな。",{f:'sad'});
}},
{n:"みんなの おうさま§みんなの王様",async f(){
await enter('maul',[['hachi',0,2.7,0,0,.9],['usumike',1.2,2.8,-.3,0,.84],['cream',-1.3,2.9,.4,0,.78],['tare',-2.2,3.3,.5,0,.66]]);
await read("ソドンは きんを ひとりじめ せず、\nこまった ひとに わけました。§ソドンは金を独り占めせず、\n困った人に分けました。");
await Te([-1.6,-.8,0,.8,1.6].map(x=>V(x,.4,3.9)),'さわって、|みんなに わけよう。（あと {n}）§さわって、|みんなに分けよう。（あと{n}）',async p=>{const o=B.iwa9(.22,'#f4c83a');add(o,-1.6+.8*p.i,.05,3.9);sfx('ting',p.i*2);Ba(-1.6+.8*p.i,.4,3.9,10,['#ffe27a','#fff'])});
await say('cream',"ソドンさんに、おうさまに\nなって もらおう！§ソドンさんに、王様に\nなってもらおう！",{f:'happy'});
mina(['cream','tare','usumike']);sfx('chime');Ba(0,1.6,3.1,50,['#ffe27a','#fff']);
await say('hachi',"ぼ、ぼくが！？§ぼ、ぼくが！？",{f:'wide'});
await say('hachi',"……イモほり、つづけても\nいい？§……イモ掘り、続けてもいい？",{f:'flat'});
}}]});

/* ── 第25章 ── */
NK.SHO({no:25,t:"いけの おてら§池のお寺",nm:{hachi:"ムおう§ム王",usumike:"ソンファ",kinme:"チミョンほうし§チミョン法師",gin:"だいく§大工",cream:"むらびと§村人",sabi:"ほりだす ひと§発掘する人"},kigae:k=>{HM.kigae('hachi','ouG',HM.IS.ouG);HM.kigae('usumike','kohi',HM.IS.kohi);HM.kigae('kinme','souB',HM.IS.souB);HM.kigae('gin','hitoB',HM.IS.hitoB);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('sabi','hitoD',HM.IS.hitoD);},music:MU,Q:[["だい1もん。\nいけから あらわれたのは？§第1問。\n池から現れたのは？",["みろくさま 三にん§弥勒様三人","おおきな タコ§大きなタコ","きんの ふね§金の船"],0,"せいかい！\nみらいに みんなを\nすくう ほとけさまだよ。§正解！\n未来にみんなを\n救う仏様だよ。"],["だい2もん。\nいけは どのくらいで\nうめられた？§第2問。\n池はどのくらいで\n埋められた？",["100ねん§100年","ひとばん§一晩","10ねん§10年"],1,"せいかい！\nやまを くずして\nうめたと かかれて いるよ。§正解！\n山を崩して\n埋めたと書かれているよ。"],["だい3もん。\n2009ねんに とうの なかから\nみつかったのは？§第3問。\n2009年に塔の中から\n見つかったのは？",["ヤマイモ","きんの いた§金の板","てがみの はと§手紙の鳩"],1,"せいかい！\nだれが たてたかが\nかいて あったんだ。§正解！\nだれが建てたかが\n書いてあったんだ。"]],
R:{d:[['池','いけ'],'の　お',['寺','てら']],w:SHI,i:"ペクチェの ムおうと おきさきが いけの そばを とおると、みろくさまが 三にん あらわれた。おきさきの ねがいで、ここに おてらを たてる ことに なる。チミョンほうしが ひとばんで いけを うめ、シルラの おうも だいくを おくって たすけた。「ミルクサ（弥勒寺）」の いしの とうは、いまも のこる。§ペクチェの武王とお妃が池のそばを通ると、弥勒様が三人現れた。お妃の願いで、ここにお寺を建てることになる。チミョン法師が一晩で池を埋め、シルラの王も大工を送って助けた。「ミルクサ（弥勒寺）」の石の塔は、今も残る。",k:"だれかの ねがいが、なんびゃくねんも のこる ものを つくる。§だれかの願いが、何百年も残る物を作る。",s:KOTO,L:["ミルクサは いまの イクサンに あった おおきな おてら。いしの とうが のこり、せかいいさんの ひとつ。§ミルクサは今のイクサンにあった大きなお寺。石の塔が残り、世界遺産の一つ。","2009ねん、とうの なかから きんの いたが みつかった。たてた おきさきは「サテクしの むすめ」と あり、ソンファの なは なかった。§2009年、塔の中から金の板が見つかった。建てたお妃は「沙宅氏の娘」とあり、ソンファの名はなかった。","しらべて わかった ことと、つたえられた はなし。りょうほうを くらべるのも、れきしの たのしみ。§調べて分かったことと、伝えられた話。両方を比べるのも、歴史の楽しみ。"]},G:{n:"おてらを つもう§お寺を積もう"},P:[
{n:"ひかる いけ§光る池",async f(){
await enter('gang',[['hachi',-1.3,2.8,.3,0,.88],['usumike',1.3,2.8,-.3,0,.86]]);
await read("ある ひ、おうと おきさきが\nいけの そばを とおると……。§ある日、王とお妃が\n池のそばを通ると……。");
L9('kinK',undefined,1.0);const Y=[-.8,0,.8].map((x,i)=>{const o=new T.Group();for(let k=0;k<8;k++){const a=k*PI/4,q=me(new T.SphereGeometry(.13,12,8),k%2?'#f8b0c8':'#fcd0dc',o,.16*S(a),.10,.16*Co(a));q.scale.set(.6,1.1,.6)}const w=NK.glow('#ffe890',1.5,.9);w.position.y=.6;o.add(w);HM.keep(o);add(o,x,-.6,2.2);return o});
await Ta([0,.9,3.0],3,'さわって、|ひかる はすを うかべよう。§さわって、|光るハスを浮かべよう。',async i=>{const o=Y[[1,0,2][i]];sfx('sparkle');splash(o.position.x,2.3,.6);await tween(.5,v=>o.position.y=-.6+1.1*v,'back');Ba(o.position.x,1.0,2.5,24,['#ffe890','#f8b0c8'])});
await say('usumike',"みろくさまが、さんにん……！§弥勒様が、三人……！",{f:'wide'});
await say('hachi',"イモじゃ ないよね！？§イモじゃないよね！？",{f:'shock'});
}},
{n:"おきさきの ねがい§お妃の願い",async f(){
await enter('gang',[['usumike',-.9,2.8,.3,0,.86],['hachi',1.0,2.8,-.3,0,.88]]);
await say('usumike',"おねがいが あります。ここに\nおおきな おてらを\nたてたいのです。§お願いがあります。ここに\n大きなお寺を建てたいのです。",{f:'normal'});
await say('hachi',"いけだよ？§池だよ？",{f:'flat'});
await say('usumike',"それでも、です。\nだれでも いのれる ばしょに。§それでも、です。\nだれでも祈れる場所に。",{f:'happy'});
await Os([-.9,1.0,3.4],2.0,'ながく おさえて、|いっしょに ねがおう。§長くおさえて、|一緒に願おう。',v=>{if(Math.random()<.3)Ba(-.9,1.2+v*.4,3.2,4,['#ffe890','#fff'],1)});
await say('hachi',"よし、きみの ねがいは\nぼくの ねがいだ！§よし、君の願いは\nぼくの願いだ！",{f:'happy'});
}},
{n:"ひとばんの やまくずし§一晩の山崩し",async f(){
await enter('gangy',[['kinme',-1.5,2.9,.4,0,.9]]);
await say('kinme',"おまかせを。ねて\nまって いなさい。§お任せを。寝て待っていなさい。",{f:'happy'});
const m=new T.Group();me(new T.ConeGeometry(1.0,1.5,7),'#5a7a5a',m,0,.75,0);HM.keep(m);add(m,1.2,.03,1.9);
await Hi('down',[1.0,1.3,3.2],'ゆびを したへ うごかして、|やまを いけへ くずそう！§指を下へ動かして、|山を池へ崩そう！',v=>{m.scale.set(1+.9*v,1-.88*v,1+.3*v);if(Math.random()<.4)Ba(1.0,.9-.5*v,2.6,4,['#8a6a4a','#6a8a5a'],1)},{sfx:'gon',n:6});
sfx('rumble');Ba(.8,.5,2.8,40,['#c8b090','#fff']);
await read("あさには、いけは ひろい\nたいらな とちに なって いました。§朝には、池は広い\n平らな土地になっていました。");
await say('kinme',"……カエルたちは、となりの\nいけへ\nひっこしました。§……カエルたちは、隣の池へ\n引っ越しました。",{f:'flat'});
}},
{n:"くにを こえた だいくさん§国を越えた大工さん",async f(){
await enter('jeol',[['hachi',-1.5,2.9,.4,0,.86],['gin',1.5,2.9,-.4,0,.84]]);
await say('gin',"シルラの おうさまの\nいいつけで、\nてつだいに きました！§シルラの王様の言いつけで、\n手伝いに来ました！",{f:'happy'});
await say('hachi',"となりの くにの ひとが！§隣の国の人が！",{f:'wide'});
const A=[0,1,2,3].map(i=>{const g=new T.Group(),w=1.25-.22*i;me(NK.box(w*.72,.34,w*.72),'#c8c0b4',g,0,.17,0);me(NK.box(w,.09,w),'#d8d0c4',g,0,.38,0);HM.keep(g);add(g,0,3.4,2.4);g.visible=false;return g});
await Ta([0,1.0,3.3],4,'さわって、いっしょに|いしの とうを つもう！§さわって、一緒に|石の塔を積もう！',async i=>{A[i].visible=true;const y=.03+.43*i;await tween(.35,v=>A[i].position.y=mix(3.2,y,v*v));sfx('gon',i*2);hop(i%2?'gin':'hachi',.12);Ba(0,y+.3,2.9,16,['#e8e0d4','#fff'])});
sfx('chime');Ba(0,2.0,2.6,50);
await say('gin',"1400ねん たっても、\nたってる でしょうね。§1400年たっても、\n立ってるでしょうね。",{f:'happy'});
}},
{n:"1400ねんごの きんの いた§1400年後の金の板",async f(){
await enter('jeol',[['sabi',-1.2,2.8,.3,0,.86],['cream',1.4,3.0,-.4,0,.78]]);
add(B.ishiT(1.0,4),.1,.03,1.9);
await read("2009ねん。とうを\nなおして いると……。§2009年。塔を直していると……。");
const k=new T.Group();me(NK.box(.55,.04,.38),'#f4c83a',k,0,.02,0);for(let i=0;i<4;i++)me(NK.box(.02,.045,.28),'#a87818',k,-.17+.115*i,.02,0);HM.keep(k);add(k,0,-.3,3.8);await Hi('up',[0,.5,3.9],'ゆびを うえへ うごかして、|そっと とりだそう。§指を上へ動かして、|そっと取り出そう。',v=>{k.position.y=-.3+.75*v;k.rotation.x=.9*v},{sfx:'sparkle',n:5});
sfx('chime');Ba(0,.7,3.8,40,['#ffe27a','#fff']);
await say('sabi',"きんの いた！ でも、おきさきの\nなまえが ちがいます……。§金の板！でも、お妃の\n名前が違います……。",{f:'wide'});
await say('cream',"じゃあ、はなしは うそなの？§じゃあ、話はうそなの？",{f:'normal'});
await say('sabi',"いいえ。わからない\nことが あるから、\nれきしは おもしろいのです。§いいえ。分からないことがあるから、\n歴史は面白いのです。",{f:'happy'});
}}]});
}
