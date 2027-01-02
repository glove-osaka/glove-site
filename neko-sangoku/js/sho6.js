/* 三国遺事 第6幕 */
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
/* ── 第49章 ── */
NK.SHO({no:49,t:"がけの はな、うみの りゅう§崖の花、海の竜",nm:{shiro:"スロふじん§スロ夫人",gin:"スンジョンこう§スンジョン公",kuro:"うしの おじいさん§牛のおじいさん",tare:"けらい§家来",cream:"むらびと§村人",kijishiro:"むらびと§村人",kinme:"うみの りゅう§海の竜"},kigae:k=>{HM.kigae('shiro','kohi',HM.IS.kohi);HM.kigae('gin','ouA',HM.IS.ouA);HM.kigae('kuro','hitoB',HM.IS.hitoB);HM.kigae('tare','keraA',HM.IS.keraA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('kijishiro','hitoD',HM.IS.hitoD);HM.kigae('kinme','ryuO',HM.IS.ryuO);},music:MU,Q:[["だい1もん。\nがけの はなを とって くれたのは？§第1問。\n崖の花を取ってくれたのは？",["うしを ひいた おじいさん§牛を引いたおじいさん","けらい§家来","りゅう§竜"],0,"せいかい！\n「はじて いないなら、\nはなを あげましょう」って\nうたったよ。§正解！\n「恥じていないなら、\n花をあげましょう」って歌ったよ。"],["だい2もん。\nスロふじんを さらったのは？§第2問。\nスロ夫人をさらったのは？",["クマ","うみの りゅう§海の竜","トラ"],1,"せいかい！\nうみの なかへ\nつれて いって しまったんだ。§正解！\n海の中へ\n連れて行ってしまったんだ。"],["だい3もん。\nむらびとは どうやって\nとりかえした？§第3問。\n村人はどうやって\n取り返した？",["おかねを はらった§お金を払った","ふねで たたかった§船で戦った","うたって きしを たたいた§歌って岸をたたいた"],2,"せいかい！\nみんなの くちは\nてつも とかす、って いうんだ。§正解！\nみんなの口は\n鉄も溶かす、って言うんだ。"]],
R:{d:[['崖','がけ'],'の　',['花','はな'],'、',['海','うみ'],'の　',['竜','りゅう']],w:SHI,i:"スロふじんは、がけに さく ツツジを ほしがった。うしを ひいた おじいさんが のぼって とり、うたと いっしょに ささげる。その あと、うみの りゅうが ふじんを さらった。べつの おじいさんの ちえで、むらびとが「カメよ、スロを かえせ」と うたい きしを たたくと、ふじんは もどって きた。§スロ夫人は、崖に咲くツツジを欲しがった。牛を引いたおじいさんが登って取り、歌と一緒に捧げる。その後、海の竜が夫人をさらった。別のおじいさんの知恵で、村人が「カメよ、スロを返せ」と歌い岸をたたくと、夫人は戻ってきた。",k:"ひとりでは かなわない あいてにも、みんなの こえなら とどく。§一人ではかなわない相手にも、みんなの声なら届く。",s:KOTO,L:["はなの うたは「ホナガ（献花歌）」、うみの うたは「ヘガ（海歌）」。うみの うたは、19しょうの「クジガ」に よく にて いる。§花の歌は「ホナガ（献花歌）」、海の歌は「ヘガ（海歌）」。海の歌は、19章の「クジガ」によく似ている。","この「スロ（水路）ふじん」と、カヤの「スロ（首露）おう」は、べつの ひと。じも ちがう。§この「スロ（水路）夫人」と、カヤの「スロ（首露）王」は、別の人。字も違う。","702ねんから 737ねんの ソンドクおう（聖徳王）の ころの はなし。29しょうの ソンドクじょおうとは べつの ひと。§702年から737年のソンドク王（聖徳王）の頃の話。29章のソンドク女王とは別の人。"]},G:{n:"なみの たいこ§波の太鼓"},P:[
{n:"がけの うえの ツツジ§崖の上のツツジ",async f(){
await enter('bada',[['shiro',-.9,2.8,.3,0,.88],['gin',-2.0,3.1,.4,0,.78],['tare',2.1,3.3,-.4,0,.7]]);
const g=new T.Group();[[1.5,1.0],[1.15,1.0],[.8,1.0]].forEach(([r,h],i)=>{const q=me(new T.CylinderGeometry(r*.42,r*.52,h,7),['#9a9690','#a8a49c','#b4b0a8'][i],g,0,.45+.85*i,0);q.rotation.y=i*.5});HM.keep(g);add(g,1.1,.0,1.6);const f=B.hana8(1.3,'#f06a9a');add(f,1.1,2.62,1.7);
await say('shiro',"まあ、あの はな……。\nだれか とって くれない？§まあ、あの花……。\nだれか取ってくれない？",{f:'normal'});
await say('tare',"むりです！ がけが\nたかすぎます！§無理です！崖が高すぎます！",{f:'shock'});
await say('gin',"わしも……こしが ちょっとな。§わしも……腰がちょっとな。",{f:'normal'});
await Ta([1.1,2.3,2.2],2,'さわって、|はなを みあげよう。§さわって、|花を見上げよう。',async i=>{sfx('ting',i*4);Ba(1.1,2.7,1.9,18,['#f8b0c8','#fff']);c.shiro.face('wide')});
}},
{n:"うしの おじいさん§牛のおじいさん",async f(){
await enter('gang',[['shiro',-1.3,2.8,.3,0,.88],['kuro',.4,2.9,-.2,0,.84]]);
const u=B.ushi8(.95);add(u,1.8,.03,2.5);
await say('kuro',"わしが とって きましょう。\nうしを はなしても いいのなら。§わしが取ってきましょう。\n牛を放してもいいのなら。",{f:'normal'});
await say('tare',"おじいさんが！？",{f:'wide'});
c.kuro.root.position.set(.4,0,2.9);await Hi('up',[.4,1.1,3.5],'ゆびを うえへ うごかして、|おじいさんを おうえん！§指を上へ動かして、|おじいさんを応援！',v=>{c.kuro.root.position.y=1.5*S(v*PI);c.kuro.tiltG.rotation.z=.10*S(v*30)},{sfx:'step',n:7});
const f=B.hana8(1.2,'#f06a9a');add(f,-.4,.05,3.7);sfx('chime');Ba(-.4,.7,3.6,40,['#f8b0c8','#fff']);
await say('kuro',"「わしを はじて いないなら、\nはなを おって ささげましょう」§「わしを恥じていないなら、\n花を折って捧げましょう」",{f:'happy'});
await say('shiro',"まあ……すてきな うた！§まあ……素敵な歌！",{f:'happy'});
await say('kuro',"……こしは、あしたに くる。§……腰は、明日に来る。",{f:'flat'});
}},
{n:"りゅうに さらわれた§竜にさらわれた",async f(){
await enter('bada',[['shiro',0,2.7,0,0,.88],['gin',-1.5,3.0,.4,0,.8]]);
await read("ふつかあと。うみの そばで\nおひるごはんを たべて いると……。§二日後。海のそばで\nお昼ご飯を食べていると……。");
const r=B.ryuB(1.1,'#3a8ac8',7);add(r,2.6,.3,1.9);sfx('rumble');splash(1.5,2.3,1.2);await tween(.8,v=>{r.position.x=2.6-1.4*v;r.position.y=.3+.5*S(v*PI)});
await say('gin',"りゅうだ！§竜だ！",{f:'shock'});
await Hi('left',[.6,1.1,3.4],'ゆびを ひだりへ うごかして、|にげられるかな？§指を左へ動かして、|逃げられるかな？',v=>{c.shiro.root.position.x=-.35*S(v*PI);r.position.x=1.2-.9*v},{sfx:'splash',n:5});
await Promise.all([kieru('shiro'),tween(.6,v=>{r.position.x=.3+3.0*v;r.position.y=.3-.8*v})]);splash(1.2,2.3,1.4);
await say('gin',"ふじーーん！§夫人ーー！",{f:'shock'});
}},
{n:"みんなの こえ§みんなの声",async f(){
await enter('bada',[['gin',-2.1,3.3,.5,0,.7],['cream',-.9,2.9,.2,0,.8],['kijishiro',.4,2.9,0,0,.82],['tare',1.7,3.0,-.3,0,.74]]);
await read("べつの おじいさんが いいました。\n「みんなの くちは、てつも とかす」§別のおじいさんが言いました。\n「みんなの口は、鉄も溶かす」");
await say('cream',"うたって、つえで きしを\nたたきましょう！§歌って、杖で岸を\nたたきましょう！",{f:'happy'});
await Ta([0,.9,3.5],5,'さわって、いっしょに|うたって たたこう！§さわって、一緒に|歌ってたたこう！',async i=>{sfx('taiko');for(const n of['cream','kijishiro','tare','gin'])hop(n,.18);splash(-1.6+.8*i,2.2,.7);if(i<3)await read(br(['♪カメよ カメよ、スロを だせ！§♪カメよカメよ、スロを出せ！','♪ひとの つまを とるのは|どんなに わるい ことか！§♪人の妻を取るのは|どんなに悪いことか！','♪ださないと、あみで とって|やいて たべちゃうぞ！§♪出さないと、網で捕って|焼いて食べちゃうぞ！'][i]))});
await say('kijishiro',"……また カメが おこられてる。§……またカメが怒られてる。",{f:'flat'});
}},
{n:"うみの なかは どうだった？§海の中はどうだった？",async f(){
await enter('bada',[['gin',-1.7,3.0,.4,0,.8],['cream',-2.6,3.5,.5,0,.66]]);
sfx('splash');splash(.8,2.4,1.3);put('shiro',0,2.7,0,0,.86);put('kinme',1.4,2.6,-.3,0,.88);await H.stand(['shiro','kinme']);
await say('kinme',"うるさくて、ねむれません……。\nおかえし します。§うるさくて、眠れません……。\nお返しします。",{f:'sad'});
await say('gin',"おお、ぶじだったか！\nうみの なかは どうだった？§おお、無事だったか！\n海の中はどうだった？",{f:'sad'});
await Ta([0,1.0,3.4],3,'さわって、|みやげばなしを きこう。§さわって、|土産話を聞こう。',async i=>{sfx('sparkle',i);Ba(0,1.2,3.2,18,['#a8e0ff','#fff']);await read(br(['「7つの たからの おしろが あって、§「7つの宝のお城があって、','ごはんは あまくて いい かおり。§ご飯は甘くていい香り。','この せかいの たべものでは|なかったわ」§この世界の食べ物ではなかったわ」'][i]))});
await say('gin',"……ちょっと、たのしんで\nきたな？§……ちょっと、楽しんできたな？",{f:'flat'});
}}]});

/* ── 第50章 ── */
NK.SHO({no:50,t:"トラの むすめ§トラの娘",nm:{chashiro:"キム・ヒョン",mike:"トラの むすめ§トラの娘",chatora:"あにトラ§兄トラ",abi:"あにトラ§兄トラ",ginge:"あにトラ§兄トラ",gin:"ウォンソンおう§ウォンソン王",cream:"まちの ひと§町の人"},kigae:k=>{HM.kigae('chashiro','keraB',HM.IS.keraB);HM.kigae('mike','kohi',HM.IS.kohi);HM.kigae('chatora','tora',HM.IS.tora);HM.kigae('abi','tora',HM.IS.tora);HM.kigae('ginge','tora',HM.IS.tora);HM.kigae('gin','ouA',HM.IS.ouA);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nキム・ヒョンと むすめは\nどこで であった？§第1問。\nキム・ヒョンと娘は\nどこで出会った？",["とうを まわる おまつり§塔を回るお祭り","うみ§海","がっこう§学校"],0,"せいかい！\nねがいごとを しながら\nとうを まわるんだ。§正解！\n願い事をしながら\n塔を回るんだ。"],["だい2もん。\nむすめの しょうたいは？§第2問。\n娘の正体は？",["キツネ","トラ","つる§鶴"],1,"せいかい！\nあには さんびきとも\nおおきな トラだったね。§正解！\n兄は三匹とも\n大きなトラだったね。"],["だい3もん。\nむすめは なんの ために\nみを ささげた？§第3問。\n娘は何のために\n身を捧げた？",["おかね§お金","きれいな ふく§きれいな服","あにたちと ヒョンの ため§兄たちとヒョンのため"],2,"せいかい！\nヒョンは おてらを たてて、\nずっと いのったんだ。§正解！\nヒョンはお寺を建てて、\nずっと祈ったんだ。"]],
R:{d:['トラの　',['娘','むすめ']],w:SHI,i:"おてらの とうを まわる おまつりで、キム・ヒョンは ひとりの むすめと こいに おちる。むすめは トラだった。ひとを きずつけて きた あにたちの ばつを、むすめは じぶんが かわりに うけると いう。そして ヒョンに てがらを たてさせ、いなく なった。ヒョンは おてらを たてて いのった。§お寺の塔を回るお祭りで、キム・ヒョンは一人の娘と恋に落ちる。娘はトラだった。人を傷つけてきた兄たちの罰を、娘は自分が代わりに受けるという。そしてヒョンに手柄を立てさせ、いなくなった。ヒョンはお寺を建てて祈った。",k:"だれかの ために じぶんを さしだした こころを、わすれないで いよう。§だれかのために自分を差し出した心を、忘れないでいよう。",s:KOTO,L:["もとの はなしでは、むすめは ヒョンの かたなで いのちを たつ。この えほんでは、ひかりに なって いなく なる かたちに した。§元の話では、娘はヒョンの刀で命を絶つ。この絵本では、光になっていなくなる形にした。","きずを なおした くすりは、おてらの みそ（しょうゆ）と ほらがいの おとだと かかれて いる。むかしの いいつたえで、ほんとうの てあてでは ない。§傷を治した薬は、お寺の味噌（醤油）とほら貝の音だと書かれている。昔の言い伝えで、本当の手当てではない。","ヒョンが たてた おてらは「ホウォンサ（虎願寺）」。「トラの ねがいの てら」と いう いみ。§ヒョンが建てたお寺は「ホウォンサ（虎願寺）」。「トラの願いの寺」という意味。"]},G:{n:"とうを まわろう§塔を回ろう"},P:[
{n:"とうを まわる よる§塔を回る夜",async f(){
await enter('jeoly',[['chashiro',-1.3,2.9,.4,0,.86],['mike',1.3,2.9,-.4,0,.84]]);
const t=B.ishiT(1.0,4);add(t,0,.03,2.2);for(const e of[-1,1])add(B.touro(.8),e*2.3,.03,2.6);
await read("2がつの よる、ひとびとは\nねがいを こめて\nとうの まわりを まわります。§2月の夜、人々は願いを込めて\n塔の周りを回ります。");
await Ta([0,1.1,3.3],4,'さわって、|ふたりで とうを まわろう。§さわって、|二人で塔を回ろう。',async i=>{sfx('soft',i*2);await tween(.7,v=>{const a=(i+v)*PI/2;c.chashiro.root.position.set(-1.3*Co(a),0,2.9-.0+.75*S(a)*.6);c.mike.root.position.set(1.3*Co(a),0,2.9-.75*S(a)*.6)})});
await say('chashiro',"きみも、さいごまで まわるの？§君も、最後まで回るの？",{f:'happy'});
await say('mike',"ええ。ねがいごとが あるの。§ええ。願い事があるの。",{f:'happy'});
}},
{n:"ついて こないで§ついて来ないで",async f(){
await enter('mauly',[['mike',-.9,2.8,.3,0,.84],['chashiro',1.0,2.9,-.3,0,.86]]);
await say('mike',"ここで おわかれ。\nついて こないでね。§ここでお別れ。\nついて来ないでね。",{f:'sad'});
await say('chashiro',"でも、もっと はなしたいんだ。§でも、もっと話したいんだ。",{f:'normal'});
await Hi('left',[0,.9,3.5],'ゆびを ひだりへ うごかして、|あとを おいかけよう。§指を左へ動かして、|後を追いかけよう。',v=>{c.mike.root.position.x=-.9-.8*v;c.chashiro.root.position.x=1.0-1.1*v},{sfx:'step',n:7});
await say('mike',"……うしろ、みえてますよ。§……後ろ、見えてますよ。",{f:'flat'});
await say('chashiro',"ばれた！",{f:'shock'});
await say('mike',"うちの おにいちゃんたち、\nちょっと……おおきいの。§うちのお兄ちゃんたち、\nちょっと……大きいの。",{f:'sad'});
}},
{n:"さんびきの あに§三匹の兄",async f(){
await enter('horaana',[['mike',-2.1,3.2,.5,0,.76],['chatora',-.7,2.7,.2,0,.88],['abi',.6,2.6,0,0,.9],['ginge',1.8,2.9,-.3,0,.86]]);
await say('chatora',"くんくん。ええ\nにおいが するで。§くんくん。ええにおいがするで。",{f:'happy'});
await say('abi',"にんげんの においだ！§人間のにおいだ！",{f:'normal'});
await say('mike',"き、きのせいよ！ わたしの\nおべんとうよ！§き、気のせいよ！わたしの\nお弁当よ！",{f:'shock'});
await Ha('left',2,[0,1.1,3.5],'ゆびを ひだりへ はらって、|においを ごまかそう！§指を左へ払って、|においをごまかそう！',async i=>{sfx('whoosh');Ba(0,1.2,3.2,20,['#c8f0a8','#fff'],1.3)});
sfx('rumble');L9('kinK',undefined,.6);
await read("てんの こえ「おまえたちは\nおおくの ものを\nきずつけた。ひとりに\nばつを あたえる」§天の声「お前たちは多くのものを\n傷つけた。一人に罰を与える」");
await say('ginge',"ど、どうしよう……。",{f:'sad'});
await say('mike',"わたしが、かわりに うけます。\nおにいちゃんたちは\nとおくへ いって。§わたしが、代わりに受けます。\nお兄ちゃんたちは遠くへ行って。",{f:'normal'});
}},
{n:"むすめの ねがい§娘の願い",async f(){
await enter('kawamy',[['mike',-.8,2.8,.2,0,.86],['chashiro',.9,2.8,-.2,0,.86]]);
await say('mike',"あした まちに トラが でます。\nわたしです。こわがらないで。§明日、町にトラが出ます。\nわたしです。怖がらないで。",{f:'normal'});
await say('mike',"きずついた\nひとには、おてらの みそと\nかいの おとを\nきかせて あげて。§傷ついた人には、お寺の味噌と\n貝の音を聞かせてあげて。",{f:'normal'});
await say('chashiro',"そんな てがらは いらない！§そんな手柄はいらない！",{f:'sad'});
await say('mike',"てんの きめた ことなの。\nわたしの ために、おてらを\nたてて。§天の決めたことなの。\nわたしのために、お寺を建てて。",{f:'sad'});
await Os([0,1.0,3.5],2.4,'ながく おさえて、|ふたりの てを つなごう。§長くおさえて、|二人の手をつなごう。',v=>{const u=Math.min(1,v*1.2);c.mike.root.position.x=-.8+.35*u;c.chashiro.root.position.x=.9-.4*u});
await say('mike',"あなたに\nあえて、しあわせでした。§あなたに会えて、幸せでした。",{f:'happy'});
}},
{n:"ひかりに なって§光になって",async f(){
await enter('supl',[['mike',0,2.8,0,0,.88],['chashiro',1.5,3.0,-.4,0,.84]]);
c.mike.face('happy');
await read("やくそくの もりで、むすめは\nにっこり わらいました。§約束の森で、娘は\nにっこり笑いました。");
await Ta([0,1.0,3.4],3,'そっと さわって、|みおくろう。§そっとさわって、|見送ろう。',async i=>{sfx('sparkle',i);const w=NK.glow('#ffe8b0',.9+.5*i,.5);add(w,0,.9,3.0);Ba(0,1.0+.3*i,3.1,24,['#ffe8b0','#fff','#f8c0d0'],1.4);await wait(.3)});
await kieru('mike');const h=B.hoshi9(.2);h.tomosu(1);add(h,0,1.0,2.8);await tween(1.4,v=>h.position.y=1.0+1.6*v);sfx('chime');
await say('chashiro',"……ありがとう。",{f:'sad'});
await read("まちの ひとの きずは\nなおり、ヒョンは\n「トラの ねがいの\nてら」を たてました。§町の人の傷は治り、ヒョンは\n「トラの願いの寺」を建てました。");
await say('chashiro',"きみの はなしを、ぼくが かく。\nだれも わすれない ように。§君の話を、ぼくが書く。\nだれも忘れないように。",{f:'normal'});
}}]});

/* ── 第51章 ── */
NK.SHO({no:51,t:"おうさまの みみは ロバの みみ§王様の耳はロバの耳",nm:{kuro:"キョンムンおう§キョンムン王",tare:"ぼうし しょくにん§帽子職人",gin:"けらい§家来",koge:"おきさき§お妃",cream:"むらびと§村人"},kigae:k=>{if([0].includes(k))HM.kigae('kuro','ouA',HM.IS.ouA);if([1,2,3,4,5].includes(k))HM.kigae('kuro','roba',HM.IS.roba);HM.kigae('tare','hitoB',HM.IS.hitoB);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('koge','jou',HM.IS.jou);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nおうさまの ひみつを\nしって いたのは？§第1問。\n王様の秘密を\n知っていたのは？",["ぼうし しょくにん だけ§帽子職人だけ","まちの みんな§町のみんな","とり§鳥"],0,"せいかい！\nおきさきも けらいも\nしらなかったんだ。§正解！\nお妃も家来も\n知らなかったんだ。"],["だい2もん。\nしょくにんは どこで\nひみつを さけんだ？§第2問。\n職人はどこで\n秘密を叫んだ？",["うみ§海","たけやぶ§竹やぶ","おふろ§お風呂"],1,"せいかい！\nかぜが ふくと、\nたけが しゃべったんだよ。§正解！\n風が吹くと、\n竹がしゃべったんだよ。"],["だい3もん。\nたけの かわりに うえた きは？§第3問。\n竹の代わりに植えた木は？",["サンシュユ","りんご","さくら§桜"],0,"せいかい！\nすると「みみが ながい」に\nかわったんだって。§正解！\nすると「耳が長い」に\n変わったんだって。"]],
R:{d:[['王','おう'],['様','さま'],'の　',['耳','みみ'],'は　ロバの　',['耳','みみ']],w:SHI,i:"おうに なると、キョンムンおうの みみは ロバの ように のびた。しって いるのは ぼうし しょくにん ひとり。ながい あいだ だまって いたが、さいごに たけやぶで さけんだ。それから かぜが ふくと「おうさまの みみは ロバの みみ」。おうは たけを きり、サンシュユを うえた。§王になると、キョンムン王の耳はロバのように伸びた。知っているのは帽子職人一人。長い間黙っていたが、最後に竹やぶで叫んだ。それから風が吹くと「王様の耳はロバの耳」。王は竹を切り、サンシュユを植えた。",k:"かくすより、ありのままを うけいれる ほうが らくに なる。§隠すより、ありのままを受け入れる方が楽になる。",s:KOTO,L:["ギリシャの ミダスおうの はなしと そっくり。とおい くにどうしに にた はなしが のこって いる。§ギリシャのミダス王の話とそっくり。遠い国同士に似た話が残っている。","ほんには、この おうの ねる へやに まいばん ヘビが たくさん きて、むねを あたためたとも ある。§本には、この王の寝る部屋に毎晩ヘビがたくさん来て、胸を温めたともある。","たけやぶは トリムサ（道林寺）と いう おてらの そばに あったと かかれて いる。§竹やぶはトリムサ（道林寺）というお寺のそばにあったと書かれている。"]},G:{n:"いきを ためて さけぼう§息をためて叫ぼう"},P:[
{n:"おうさまに なった あさ§王様になった朝",async f(){
await enter('kung',[['kuro',0,2.6,0,0,.92],['gin',-1.5,3.0,.4,0,.8]]);
await say('gin',"おうさま、きょうから\nおうさまですね！§王様、今日から王様ですね！",{f:'happy'});
await say('kuro',"うむ。……なんだか\nみみが かゆいな。§うむ。……なんだか耳がかゆいな。",{f:'happy'});
await Ta([0,1.4,3.3],3,'さわって、|みみを かいて あげよう。§さわって、|耳をかいてあげよう。',async i=>{sfx('pop',i*4);await tween(.3,v=>{c.kuro.root.scale.y=.92*(1+.16*S(v*PI))});Ba(0,1.7,2.8,10)});
await say('kuro',"の、のびて おる！？§の、伸びておる！？",{f:'shock'});
c.gin.face('sleep');
await say('kuro',"……だれも みて いないな？§……だれも見ていないな？",{f:'flat'});
}},
{n:"ぼうしの ひみつ§帽子の秘密",async f(){
await enter('kungy',[['kuro',-.9,2.7,.3,0,.92],['tare',1.1,2.9,-.3,0,.78]]);
await say('tare',"お、おうさま！ その みみは！§お、王様！その耳は！",{f:'shock'});
await say('kuro',"しーーっ！ だれにも いうな！§しーーっ！だれにも言うな！",{f:'angry'});
await say('kuro',"みみが かくれる ながい\nぼうしを つくって くれ。§耳が隠れる長い\n帽子を作ってくれ。",{f:'normal'});
const b=new T.Group();me(new T.CylinderGeometry(.26,.34,.95,24),'#2a3a6a',b,0,.5,0);me(new T.TorusGeometry(.35,.035,10,28),'#f0c450',b,0,.05,0,PI/2);HM.keep(b);add(b,.3,2.9,2.9);
await Hi('down',[-.5,1.3,3.4],'ゆびを したへ うごかして、|ぼうしを かぶせよう。§指を下へ動かして、|帽子をかぶせよう。',v=>{b.position.set(.3-1.2*v,2.9-1.95*v,2.9-.2*v)},{sfx:'soft',n:3});
await say('tare',"おくちに、かぎを かけます。§お口に、鍵をかけます。",{f:'normal'});
}},
{n:"いいたい、いえない§言いたい、言えない",async f(){
await enter('maul',[['tare',0,2.8,0,0,.88],['cream',1.5,3.0,-.4,0,.76]]);
await say('cream',"おうさまって、どんな ひと？§王様って、どんな人？",{f:'normal'});
await say('tare',"え、ええと、みみ……みみ……\nみみず が すきな ひと！§え、ええと、ミミ……ミミ……\nミミズが好きな人！",{f:'shock'});
await Ta([0,1.0,3.5],4,'さわって、|くちを おさえて あげよう！§さわって、|口を押さえてあげよう！',async i=>{sfx('gon',i);c.tare.face('shock');await tween(.35,v=>c.tare.root.scale.set(.88*(1+.14*S(v*PI)),.88*(1-.08*S(v*PI)),.88*(1+.14*S(v*PI))));if(i===3)await read(br('なんじゅうねんも、だまって|いました。§何十年も、黙っていました。'))});
await say('cream',"……おうさま、ミミズが\nすきなのね。§……王様、ミミズが好きなのね。",{f:'flat'});
}},
{n:"たけやぶで さけぶ§竹やぶで叫ぶ",async f(){
await enter('takeP',[['tare',0,2.8,0,0,.9]]);
await say('tare',"もう だめだ。\nここなら だれも いない……。§もうだめだ。\nここならだれもいない……。",{f:'sad'});
await Os([0,1.1,3.5],1.8,'ながく おさえて、|おおきく いきを すおう！§長くおさえて、|大きく息を吸おう！',v=>{const u=.9*(1+.18*Math.min(1,v));c.tare.root.scale.set(u,.9,u)});
c.tare.root.scale.setScalar(.9);
await say('tare',"おうさまの みみは\nロバの みみーーー！！§王様の耳は\nロバの耳ーーー！！",{f:'angry',k:'big'});
sfx('chime');Ba(0,1.4,3.2,60,['#c8f0a8','#fff']);
await say('tare',"ふう……。すっきりした。",{f:'happy'});
await read("それから、かぜが ふくたびに……。§それから、風が吹くたびに……。");
await Ha('right',2,[0,1.2,3.5],'ゆびを みぎへ はらって、|かぜを ふかせよう。§指を右へ払って、|風を吹かせよう。',async i=>{sfx('whoosh');for(let k=0;k<4;k++)Ba(-1.6+1.1*k,1.3,2.8,8,['#c8f0a8','#fff'],1.3);await wait(.3)});
await read("「おうさまの みみは ロバの みみ〜」§「王様の耳はロバの耳〜」");
}},
{n:"サンシュユの き§サンシュユの木",async f(){
await enter('sila',[['kuro',0,2.6,0,0,.92],['koge',1.5,2.9,-.4,0,.84],['gin',-1.5,3.0,.4,0,.78]]);
await say('kuro',"たけを ぜんぶ きって、\nサンシュユを うえよ！§竹を全部切って、\nサンシュユを植えよ！",{f:'angry'});
const A=[-2.1,-.75,.75,2.1].map(x=>{const g=new T.Group();me(new T.CylinderGeometry(.03,.05,.5,8),'#7a5238',g,0,.25,0);for(let k=0;k<7;k++)me(new T.SphereGeometry(.10,12,8),k%2?'#ffe04a':'#f4c83a',g,.17*S(k*.9),.58+.13*(k%3),.15*Co(k*.9));HM.keep(g);add(g,x,.03,3.8);g.visible=false;return g});
await Ta([0,.7,3.9],4,'さわって、|きを うえよう。§さわって、|木を植えよう。',async i=>{A[i].visible=true;sfx('pop',i*3);await tween(.3,v=>A[i].scale.setScalar(.01+v),'back')});
await read("かぜが そよそよ……。\n「おうさまの みみは ながい〜」§風がそよそよ……。\n「王様の耳は長い〜」");
await say('kuro',"かわって ないではないか！§変わってないではないか！",{f:'shock'});
await say('koge',"いいじゃ ないですか。\nみんなの こえが よく\nきこえますよ。§いいじゃないですか。\nみんなの声がよく聞こえますよ。",{f:'happy'});
await say('kuro',"……それも そうじゃな。§……それもそうじゃな。",{f:'happy'});
await say('kuro',"ミミズは、すきじゃ ないぞ。§ミミズは、好きじゃないぞ。",{f:'flat'});
}}]});

/* ── 第52章 ── */
NK.SHO({no:52,t:"チョヨンの うた§チョヨンの歌",nm:{ushi:"チョヨン",koge:"ホンガンおう§ホンガン王",siam:"つま§妻",hyou:"えきびょうがみ§疫病神",gin:"りゅう§竜",tare:"まちの ひと§町の人"},kigae:k=>{HM.kigae('ushi','choy',HM.IS.choy);HM.kigae('koge','ouA',HM.IS.ouA);HM.kigae('siam','kohiA',HM.IS.kohiA);HM.kigae('hyou','ekij',HM.IS.ekij);HM.kigae('gin','ryuO',HM.IS.ryuO);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nチョヨンは だれの こ？§第1問。\nチョヨンはだれの子？",["うみの りゅう§海の竜","おうさま§王様","ヤマネコ"],0,"せいかい！\nひがしの うみの りゅうの\n7にんの この ひとりだよ。§正解！\n東の海の竜の\n7人の子の一人だよ。"],["だい2もん。\nえきびょうがみを みつけた\nチョヨンは どうした？§第2問。\n疫病神を見つけた\nチョヨンはどうした？",["たたかった§戦った","うたって おどった§歌って踊った","にげた§逃げた"],1,"せいかい！\nおこらなかったので、\nかみさまは はんせいしたんだ。§正解！\n怒らなかったので、\n神様は反省したんだ。"],["だい3もん。\nもんに なにを はると\nびょうきが こない？§第3問。\n門に何を貼ると\n病気が来ない？",["チョヨンの え§チョヨンの絵","さかなの え§魚の絵","ちず§地図"],0,"せいかい！\n「えを みたら はいりません」と\nやくそくしたんだ。§正解！\n「絵を見たら入りません」と\n約束したんだ。"]],
R:{d:['チョヨンの　',['歌','うた']],w:SHI,i:"きりに つつまれた うみべで、おうが おてらを たてると やくそくすると、りゅうが よろこんで きりを はらした。りゅうの こ チョヨンは みやこへ くる。ある よる、いえに えきびょうがみが しのびこんで いた。チョヨンは おこらず、うたって おどる。かみは はんせいし、チョヨンの えが ある いえには はいらないと ちかった。§霧に包まれた海辺で、王がお寺を建てると約束すると、竜が喜んで霧を晴らした。竜の子チョヨンは都へ来る。ある夜、家に疫病神が忍び込んでいた。チョヨンは怒らず、歌って踊る。神は反省し、チョヨンの絵がある家には入らないと誓った。",k:"いかりより、ゆるす こころが あいてを かえる。§怒りより、許す心が相手を変える。",s:KOTO,L:["チョヨンの まい「チョヨンム（処容舞）」は、いまも のこり、ユネスコの むけい ぶんか いさんに なって いる。§チョヨンの舞「チョヨンム（処容舞）」は、今も残り、ユネスコの無形文化遺産になっている。","もとの はなしでは、えきびょうがみは ひとに ばけて つまの ところに きて いた。この えほんでは、ねつを だす いたずらに した。§元の話では、疫病神は人に化けて妻の所に来ていた。この絵本では、熱を出すいたずらにした。","チョヨンは とおい くにから うみを わたって きた ひとでは、と かんがえる けんきゅうしゃも いる。§チョヨンは遠い国から海を渡って来た人では、と考える研究者もいる。"]},G:{n:"おめんの じゅんばん§お面の順番"},P:[
{n:"きりの うみべ§霧の海辺",async f(){
await enter('bada',[['koge',0,2.7,0,0,.9],['tare',-1.5,3.0,.4,0,.74]]);
const K=[...Array(6)].map((_,i)=>{const o=B.kumo9(.9,'#dfe6ee');add(o,-2.1+.85*i,.9+.35*(i%2),3.5);return o});
await say('koge',"きゅうに まっしろだ！\nなにも みえない！§急に真っ白だ！\n何も見えない！",{f:'wide'});
await say('tare',"りゅうの いたずらです。\nいい ことを すれば はれます。§竜のいたずらです。\nいいことをすれば晴れます。",{f:'normal'});
await say('koge',"では、りゅうの ために\nおてらを たてよう！§では、竜のために\nお寺を建てよう！",{f:'normal'});
await Hi('right',[0,1.2,3.9],'ゆびを みぎへ うごかして、|きりを はらそう！§指を右へ動かして、|霧を晴らそう！',v=>K.forEach((o,i)=>{o.position.x=-2.1+.85*i+(i<3?-1:1)*4.0*v;o.scale.setScalar(.9*(1-.6*v)+.01)}),{sfx:'whoosh',n:5});
sfx('chime');Ba(0,1.5,3,40);
await say('koge',"はれたー！",{f:'happy'});
}},
{n:"りゅうの こ§竜の子",async f(){
await enter('bada',[['gin',-1.3,2.7,.3,0,.92],['ushi',.2,2.7,0,0,.88],['koge',1.6,2.9,-.4,0,.84]]);
await say('gin',"ありがとう、おうさま！\nおれいに おどりましょう。§ありがとう、王様！\nお礼に踊りましょう。",{f:'happy'});
await Ta([0,1.0,3.5],4,'さわって、|りゅうの かぞくと おどろう！§さわって、|竜の家族と踊ろう！',async i=>{sfx('taiko');const n=['gin','ushi','koge','ushi'][i];await tween(.4,v=>{c[n].root.rotation.y=(i%2?-1:1)*v*PI*2;c[n].root.position.y=.2*S(v*PI)});Ba(0,1.4,3.2,14)});
await say('gin',"この こを、みやこで\nはたらかせて ください。§この子を、都で\n働かせてください。",{f:'normal'});
await say('ushi',"チョヨンです。おどりが\nとくいです。§チョヨンです。踊りが得意です。",{f:'happy'});
await say('koge',"……しごとの はなしなんだが。§……仕事の話なんだが。",{f:'flat'});
}},
{n:"つきの よる§月の夜",async f(){
await enter('silay',[['ushi',0,2.8,0,0,.9]]);
const m=B.tsuki8(.9);add(m,1.5,2.5,1.2);
await say('ushi',"ああ、いい つき。\nまちを あるきすぎちゃった。§ああ、いい月。\n町を歩きすぎちゃった。",{f:'happy'});
await Hi('right',[0,.9,3.5],'ゆびを みぎへ うごかして、|うちへ かえろう。§指を右へ動かして、|家へ帰ろう。',v=>{c.ushi.root.position.x=-.2+1.4*v;c.ushi.tiltG.rotation.z=.07*S(v*36)},{sfx:'step',n:8});
await say('ushi',"あれ？ いえの なかに、\nだれか いる……。§あれ？家の中に、\nだれかいる……。",{f:'normal'});
koe8('hyou',2.3,3.2);
await say('hyou',"ひひひ、この いえで\nねつを ださせて やろう。§ひひひ、この家で\n熱を出させてやろう。",{f:'happy',k:'omou'});
}},
{n:"あしが よっつ§足が四つ",async f(){
await enter('kungy',[['siam',-1.4,2.8,.3,0,.82],['hyou',0,2.7,0,0,.84],['ushi',1.6,3.0,-.4,0,.9]]);
await say('siam',"あつい……からだが あついわ。§熱い……体が熱いわ。",{f:'sad'});
await say('hyou',"ぎくっ！ みつかった！§ぎくっ！見つかった！",{f:'shock'});
await wait(.5);
await say('ushi',"「かえって みたら、\nあしが よっつ。§「帰ってみたら、\n足が四つ。",{f:'normal'});
await say('ushi',"ふたつは つまの。\nふたつは だれの？」§二つは妻の。\n二つはだれの？」",{f:'normal'});
await Ta([1.6,1.1,3.5],4,'さわって、|チョヨンと おどろう！§さわって、|チョヨンと踊ろう！',async i=>{sfx('koto',i*3);await tween(.45,v=>{c.ushi.root.rotation.y=-.4+v*PI*2;c.ushi.root.position.y=.25*S(v*PI)});Ba(1.6,1.4,3.2,20,['#f8b0c0','#ffe27a','#a8e0ff']);c.hyou.face(['flat','wide','sad','sad'][i])});
await say('hyou',"……おこらないの？§……怒らないの？",{f:'sad'});
}},
{n:"もんの えを みたら§門の絵を見たら",async f(){
await enter('sila',[['ushi',-1.2,2.8,.3,0,.9],['hyou',1.0,2.9,-.3,0,.84],['siam',-2.2,3.3,.5,0,.7],['tare',2.2,3.4,-.4,0,.66]]);
ojigi(['hyou']);
await say('hyou',"おこらない あなたに\nかんどうしました。\nねつは もう おしまいです。§怒らないあなたに感動しました。\n熱はもうおしまいです。",{f:'sad'});
await say('hyou',"これからは、あなたの\nえを みたら\nその いえには はいりません。§これからは、あなたの絵を見たら\nその家には入りません。",{f:'normal'});
naoru(['hyou']);const P=[...Array(3)].map((_,i)=>{const g=new T.Group();me(NK.box(.42,.54,.05),'#fff4d8',g,0,.30,0);me(new T.SphereGeometry(.13,18,12),'#c8503a',g,0,.30,.04);me(NK.box(.28,.07,.07),'#2a2630',g,0,.45,.05);for(const e of[-1,1])me(new T.SphereGeometry(.022,10,8),'#1a1620',g,e*.05,.32,.165);me(new T.SphereGeometry(.05,10,8),'#f8a0b8',g,.10,.50,.08);HM.keep(g);add(g,-.9+.9*i,.03,3.9);g.visible=false;return g});
await Ta([0,.5,4.0],3,'さわって、|えを はろう。§さわって、|絵を貼ろう。',async i=>{P[i].visible=true;sfx('pop',i*3);await tween(.25,v=>P[i].scale.setScalar(.3+.7*v),'back');Ba(-.9+.9*i,.5,4,12)});
await say('siam',"すっかり なおったわ！§すっかり治ったわ！",{f:'happy'});
await say('tare',"うちにも 1まい ください！§うちにも1枚ください！",{f:'happy'});
await say('ushi',"……もうちょっと、かっこよく\nかけない？§……もうちょっと、かっこよく\n描けない？",{f:'flat'});
}}]});

/* ── 第53章 ── */
NK.SHO({no:53,t:"りゅうの むすめと ゆみの めいじん§竜の娘と弓の名人",nm:{kijishiro:"コタジ",ushi:"ヤンペこう§ヤンペ公",gin:"りゅうの おじいさん§竜のおじいさん",siam:"りゅうの むすめ§竜の娘",kuro:"あやしい おぼうさん§怪しいお坊さん",tare:"せんいん§船員"},kigae:k=>{HM.kigae('kijishiro','yumi',HM.IS.yumi);HM.kigae('ushi','choy',HM.IS.choy);HM.kigae('gin','ryuK',HM.IS.ryuK);HM.kigae('siam','kohiA',HM.IS.kohiA);HM.kigae('kuro','souA',HM.IS.souA);HM.kigae('tare','soku',HM.IS.soku);},music:MU,Q:[["だい1もん。\nしまに のこる ひとを\nどうやって きめた？§第1問。\n島に残る人を\nどうやって決めた？",["じゃんけん","なまえの ふだを\nみずに うかべた§名前の札を\n水に浮かべた","かけっこ"],1,"せいかい！\nコタジの ふだだけ、\nしずんだんだって。§正解！\nコタジの札だけ、\n沈んだんだって。"],["だい2もん。\nおぼうさんの しょうたいは？§第2問。\nお坊さんの正体は？",["ふるい キツネ§古いキツネ","りゅうの おう§竜の王","タヌキ"],0,"せいかい！\nやが あたって、\nしょうたいが でたよ。§正解！\n矢が当たって、\n正体が出たよ。"],["だい3もん。\nりゅうは むすめを\nなにに かえて わたした？§第3問。\n竜は娘を\n何に変えて渡した？",["いし§石","いっぽんの はな§一本の花","さかな§魚"],1,"せいかい！\nコタジは ふところに いれて\nつれて かえったんだ。§正解！\nコタジは懐に入れて\n連れて帰ったんだ。"]],
R:{d:[['竜','りゅう'],'の　',['娘','むすめ'],'と　',['弓','ゆみ'],'の　',['名','めい'],['人','じん']],w:SHI,i:"とうへ むかう ふねが、コクトの しまで うごけなく なった。「ゆみの めいじんを ひとり のこせ」と ゆめの おつげ。えらばれた コタジに、りゅうの おじいさんが たすけを もとめる。まいあさ おぼうさんが きて、かぞくを くるしめると いう。コタジの やで しょうたいが あらわれ、りゅうの むすめは はなに なって コタジと かえった。§唐へ向かう船が、コクトの島で動けなくなった。「弓の名人を一人残せ」と夢のお告げ。選ばれたコタジに、竜のおじいさんが助けを求める。毎朝お坊さんが来て、家族を苦しめるという。コタジの矢で正体が現れ、竜の娘は花になってコタジと帰った。",k:"ゆうきを だして たすけると、しあわせも いっしょに やって くる。§勇気を出して助けると、幸せも一緒にやって来る。",s:KOTO,L:["チンソンじょおう（在位 887〜897ねん）の ころの はなし。コクト（鵠島）は、いまの ペンニョンどうと いわれる。§チンソン女王（在位887〜897年）の頃の話。コクト（鵠島）は、今のペンニョン島といわれる。","もとの はなしでは、キツネは りゅうの かぞくの「きも」を たべて いた。この えほんでは げんきを すいとる ことに した。§元の話では、キツネは竜の家族の「肝」を食べていた。この絵本では元気を吸い取ることにした。","ひとが うみの かみを ゆみで たすける はなしは、コリョの おうの せんぞの はなしにも でて くる。§人が海の神を弓で助ける話は、コリョの王の先祖の話にも出てくる。"]},G:{n:"ねらいは いっぽん§狙いは一本"},P:[
{n:"すすまない ふね§進まない船",async f(){
await enter('arashiu',[['ushi',-1.5,2.9,.4,0,.84],['kijishiro',1.5,2.9,-.4,0,.86]]);
const f=B.nfune(1.2,'#9a6438','#e8e0c8');add(f,0,.05,2.1);B.fx.push((dt,tt)=>f.rotation.z=.16*S(tt*2.4));
await say('ushi',"10にちも かぜが やまない。\nゆめで いわれたのじゃ。§10日も風がやまない。\n夢で言われたのじゃ。",{f:'sad'});
await say('ushi',"「ゆみの めいじんを ひとり\nしまに のこせ」とな。§「弓の名人を一人\n島に残せ」とな。",{f:'normal'});
const A=[...Array(5)].map((_,i)=>{const g=new T.Group();me(NK.box(.26,.44,.05),'#e0b878',g,0,.22,0);me(NK.box(.05,.28,.02),'#4a3020',g,0,.22,.03);HM.keep(g);add(g,-1.0+.5*i,.03,3.9);return g});
await ks(A,'ふだに さわって、|うかべよう。（あと {n}）§札にさわって、|浮かべよう。（あと{n}）'.replaceAll('|','\n'),async p=>{sfx('splash');splash(p.o.position.x,3.9,.5);if(p.o===A[3])await tween(.5,v=>p.o.position.y=.03-.7*v);else await tween(.3,v=>p.o.position.y=.03+.22*v)});
await say('kijishiro',"……しずんだの、ぼくのだ。§……沈んだの、ぼくのだ。",{f:'flat'});
}},
{n:"うみの おじいさん§海のおじいさん",async f(){
await enter('bada',[['kijishiro',-1.1,2.8,.3,0,.88]]);
await read("ふねは さっと はしりだし、\nコタジは ひとり のこりました。§船はさっと走り出し、\nコタジは一人残りました。");
sfx('splash');splash(1.0,2.5,1.1);await Aw('gin',1.0,2.7,-.3,.88);
await say('gin',"わたしは にしの うみの かみ。\nどうか たすけて ください。§わたしは西の海の神。\nどうか助けてください。",{f:'sad'});
await say('gin',"まいあさ おぼうさんが きて、\nかぞくの げんきを\nすいとるのです。§毎朝お坊さんが来て、\n家族の元気を吸い取るのです。",{f:'sad'});
await Ta([0,1.0,3.5],2,'さわって、|やくそくの ゆびきり。§さわって、|約束の指切り。',async i=>{sfx('ting',i*5);Ba(0,1.1,3.3,18);hop(i?'gin':'kijishiro',.15)});
await say('kijishiro',"ゆみなら まかせて ください！§弓なら任せてください！",{f:'happy'});
}},
{n:"ひの でを まつ§日の出を待つ",async f(){
await enter('baday',[['kijishiro',-1.7,3.1,.4,0,.84]]);
await read("よるが あけるころ、\nそらから おぼうさんが きました。§夜が明ける頃、\n空からお坊さんが来ました。");
put('kuro',1.1,2.5,-.2,0,.86);c.kuro.blob.visible=false;await H.stand(['kuro']);Uk('kuro',1.1);sfx('rumble');
await say('kuro',"むにゃむにゃ……。\nりゅうよ、でて こい……。§むにゃむにゃ……。\n竜よ、出てこい……。",{f:'normal'});
await Hi('left',[-1.2,1.0,3.5],'ゆびを ひだりへ ひいて、|ゆみを しぼろう！§指を左へ引いて、|弓を絞ろう！',v=>{c.kijishiro.root.position.x=-1.7-.2*v;c.kijishiro.tiltG.rotation.z=.12*v},{sfx:'creak',n:3});
const a=B.ya9(1.0);add(a,-1.3,1.0,3.1);sfx('whoosh');await fly(a,1.0,1.7,2.7,.35,.25);a.visible=false;sfx('gon');Ba(1.1,1.7,2.7,60,['#fff','#f0a050']);await kieru('kuro');const q=B.risuB(1.3);add(q,1.1,.03,2.9);hop('kijishiro',.3);
await say('kijishiro',"ふるい キツネだ！§古いキツネだ！",{f:'wide'});
await Ta([1.1,.6,3.4],1,'さわって、|おいはらおう！§さわって、|追い払おう！',async()=>{sfx('whoosh');await tween(.7,v=>{q.position.x=1.1+2.6*v;q.position.y=.03+.5*Math.abs(S(v*PI*3))});q.visible=false});
}},
{n:"いっぽんの はな§一本の花",async f(){
await enter('bada',[['gin',-1.5,2.8,.4,0,.88],['siam',0,2.8,0,0,.84],['kijishiro',1.5,2.8,-.4,0,.88]]);
await say('gin',"おかげで みんな げんきです。\nむすめと くらして\nくれませんか。§おかげでみんな元気です。\n娘と暮らしてくれませんか。",{f:'happy'});
await say('siam',"わたしも、そう したいです。§わたしも、そうしたいです。",{f:'happy'});
await say('kijishiro',"よ、よろこんで！§よ、喜んで！",{f:'happy'});
await Os([0,1.0,3.4],2.0,'ながく おさえて、|はなに かえよう。§長くおさえて、|花に変えよう。',v=>{const u=.84*(1-.5*Math.min(1,v));c.siam.root.scale.setScalar(u);c.siam.root.rotation.y=v*9;if(Math.random()<.3)Ba(0,.9,3.2,5,['#f8b0c8','#fff'],1)});
await kieru('siam');const f=B.hana8(1.6,'#f06a9a');add(f,0,.03,3.3);sfx('chime');Ba(0,.8,3.3,50,['#f8b0c8','#fff','#ffe890']);
await say('gin',"たびの あいだは、これで\nあんしん。§旅の間は、これで安心。",{f:'normal'});
await say('kijishiro',"みずは あげたほうが\nいいですか？§水はあげたほうがいいですか？",{f:'flat'});
}},
{n:"2ひきの りゅうと ふね§2匹の竜と船",async f(){
await enter('bada',[['kijishiro',0,2.9,0,0,.84]]);
const f=B.nfune(1.2,'#9a6438','#e8e0c8',{tate:1});add(f,-1.4,.15,2.2);const R=['#3a8ac8','#50b890'].map((k,i)=>{const r=B.ryuB(.8,k,6);add(r,-1.9+.5*i,.05,2.4-.9*i);return r});
await read("2ひきの りゅうが ふねを かついで、\nとうの みやこまで おくりました。§2匹の竜が船をかついで、\n唐の都まで送りました。");
await Hi('right',[0,1.1,3.5],'ゆびを みぎへ うごかして、|いっきに すすもう！§指を右へ動かして、|一気に進もう！',v=>{f.position.x=-1.4+2.6*v;R.forEach((r,i)=>r.position.x=-1.9+.5*i+2.6*v)},{sfx:'splash',n:7});
await read("やがて くにへ かえり、\nはなを そっと とりだすと……。§やがて国へ帰り、\n花をそっと取り出すと……。");
await Ta([0,1.1,3.5],1,'さわって、|はなを とりだそう。§さわって、|花を取り出そう。',async()=>{sfx('sparkle');Ba(1.3,1.1,3.2,50,['#f8b0c8','#fff','#ffe890'])});await Aw('siam',1.3,2.9,-.3,.82);
await say('siam',"ただいま！ ふところ、\nちょっと せまかったわ。§ただいま！懐、\nちょっと狭かったわ。",{f:'happy'});
}}]});

/* ── 第54章 ── */
NK.SHO({no:54,t:"ミミズの こ§ミミズの子",nm:{cream:"むすめ§娘",gin:"ちち§父",ushi:"むらさきの ふくの ひと§紫の服の人",chashiro:"キョンフォン",chatora:"トラ",tare:"むらびと§村人"},kigae:k=>{HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('gin','hitoB',HM.IS.hitoB);HM.kigae('ushi','chun',HM.IS.chun);HM.kigae('chashiro','hitoA',HM.IS.hitoA);HM.kigae('chatora','tora',HM.IS.tora);HM.kigae('tare','hitoA',HM.IS.hitoA);},music:MU,Q:[["だい1もん。\nむすめは きゃくの ふくに\nなにを つけた？§第1問。\n娘は客の服に\n何を付けた？",["いとを とおした はり§糸を通した針","すず§鈴","てがみ§手紙"],0,"せいかい！\nいとを たどれば、いえが\nわかるからだよ。§正解！\n糸をたどれば、家が\n分かるからだよ。"],["だい2もん。\nいとの さきに いたのは？§第2問。\n糸の先にいたのは？",["おうさま§王様","おおきな ミミズ§大きなミミズ","カエル"],1,"せいかい！\nいしがきの したに\nいたんだって。§正解！\n石垣の下に\nいたんだって。"],["だい3もん。\nもりで、あかちゃんに おちちを\nくれたのは？§第3問。\n森で、赤ちゃんにお乳を\nくれたのは？",["トラ","カラス","ウサギ"],0,"せいかい！\nおかあさんが めを はなした\nすきに、そだてて くれたんだ。§正解！\nお母さんが目を離した\nすきに、育ててくれたんだ。"]],
R:{d:['ミミズの　',['子','こ']],w:SHI,i:"よなかに むすめを たずねる むらさきの ふくの ひと。いとを たどると、いしがきの したの おおきな ミミズだった。うまれた おとこの こを、おじいさんも おかあさんも だいじに そだてる。はたけの そばの きの したでは、トラが おちちを くれた。その こが、のちの しょうぐん キョンフォン。§夜中に娘を訪ねる紫の服の人。糸をたどると、石垣の下の大きなミミズだった。生まれた男の子を、おじいさんもお母さんも大事に育てる。畑のそばの木の下では、トラがお乳をくれた。その子が、後の将軍キョンフォン。",k:"どこから きた こでも、たくさんの てに まもられて そだつ。§どこから来た子でも、たくさんの手に守られて育つ。",s:KOTO,L:["よなかの きゃくに いとを つける はなしは、にほんの『古事記』の みわやまの はなしにも よく にて いる。§夜中の客に糸を付ける話は、日本の『古事記』の三輪山の話にもよく似ている。","この ほんは、いくつかの ふるい きろくを ならべて いる。トラの ちちの はなしと ミミズの はなしは、べつの きろくから。§この本は、いくつかの古い記録を並べている。トラの乳の話とミミズの話は、別の記録から。","ミミズは つちを たがやし、ふかふかに して くれる。はたけの たいせつな なかま。§ミミズは土を耕し、ふかふかにしてくれる。畑の大切な仲間。"]},G:{n:"いとを たどろう§糸をたどろう"},P:[
{n:"むらさきの ふくの きゃく§紫の服の客",async f(){
await enter('mauly',[['cream',-1.1,2.8,.3,0,.82],['ushi',1.2,2.8,-.3,0,.88]]);
await say('cream',"まいばん くる\nあなたは、だれなの？§毎晩来るあなたは、だれなの？",{f:'normal'});
await say('ushi',"……それは、いえない。§……それは、言えない。",{f:'normal'});
await Ta([0,1.0,3.5],2,'さわって、|ふくの においを かごう。§さわって、|服のにおいをかごう。',async i=>{sfx('soft',i*3);await read(br(['つちの におい。§土のにおい。','あめあがりの におい。§雨上がりのにおい。'][i]))});
await kieru('ushi');koe8('gin',-2.1,3.3);
await say('gin',"はりに いとを とおして、\nふくに つけて おきなさい。§針に糸を通して、\n服に付けておきなさい。",{f:'normal'});
}},
{n:"いとの さき§糸の先",async f(){
await enter('maul',[['cream',-1.7,2.9,.4,0,.82],['gin',-2.4,3.4,.5,0,.72]]);
const W9=[];for(let i=0;i<12;i++){const q=me(new T.SphereGeometry(.03,8,6),'#e04050',new T.Group(),0,0,0).parent;add(q,-1.3+.22*i,.06+.05*S(i),3.5);q.visible=false;W9.push(q)}const w=B.ieK(.6);add(w,1.7,.03,1.9);
await Hi('right',[0,.7,3.7],'ゆびを みぎへ うごかして、|いとを たどろう！§指を右へ動かして、|糸をたどろう！',v=>{W9.forEach((q,i)=>q.visible=i<v*12.5);c.cream.root.position.x=-1.7+2.0*v},{sfx:'ting',n:7});
const m=new T.Group(),S9=[];for(let i=0;i<9;i++)S9.push(me(new T.SphereGeometry(.15-.006*i,16,12),i===2?'#f0b0a8':'#c8705a',m,.20*i-.8,0,0));for(const e of[-1,1])me(new T.SphereGeometry(.025,8,6),'#1a1210',m,-.9,.05,e*.06);HM.keep(m);add(m,1.5,-.2,3.2);sfx('pop');await tween(.5,v=>m.position.y=-.2+.42*v,'back');B.fx.push((dt,tt)=>S9.forEach((o,i)=>o.position.y=.06*S(tt*4+i*.8)));
await say('cream',"お、おおきな ミミズ……！§お、大きなミミズ……！",{f:'shock'});
await say('gin',"……むこどのは、ミミズか。§……婿殿は、ミミズか。",{f:'flat'});
}},
{n:"うちの こ§うちの子",async f(){
await enter('maul',[['cream',1.1,2.8,-.3,0,.82],['gin',-1.2,2.9,.4,0,.78]]);
const a=B.akago(1.0,'#c8703a','#fff','#e8d8c0');await De(a,0,.05,3.3,1.0);
await say('gin',"つちの においの する\nあかんぼうじゃ。§土のにおいのする\n赤ん坊じゃ。",{f:'normal'});
await say('cream',"……へんな こだと おもう？§……変な子だと思う？",{f:'normal'});
await say('gin',"なにを いう。いい\nはたけの においじゃ。\nうちの こじゃよ。§何を言う。いい畑のにおいじゃ。\nうちの子じゃよ。",{f:'happy'});
await Ta([0,.6,3.7],3,'さわって、|みんなで あやそう。§さわって、|みんなであやそう。',async i=>{sfx(['nyan','ting','nyan'][i],i*3);await tween(.3,v=>a.rotation.z=.18*S(v*PI*2));Ba(0,.9,3.4,12,['#f8b0c0','#fff'])});
}},
{n:"トラの おちち§トラのお乳",async f(){
await enter('supl',[['chatora',.9,2.8,-.3,0,.9],['cream',-1.9,3.2,.4,0,.74]]);
const b=new T.Group();me(new T.SphereGeometry(.17,18,12),'#a87848',b,0,.10,0).scale.set(1.3,.6,1);me(new T.SphereGeometry(.10,16,12),'#f8dcc0',b,-.06,.22,0);HM.keep(b);add(b,-.2,.03,3.4);
await say('chatora',"おっ、あかんぼや。\nはら へっとるんか？§おっ、赤ん坊や。\n腹減っとるんか？",{f:'normal'});
await Os([.1,.8,3.5],2.0,'ながく おさえて、|おちちを あげよう。§長くおさえて、|お乳をあげよう。',v=>{c.chatora.root.position.x=.9-.5*Math.min(1,v);if(Math.random()<.2)Ba(-.1,.6,3.4,3,['#fff','#f8b0c0'],1)});
await say('chatora',"わいの ちち\nのんだら、つよなるで！§わいの乳飲んだら、強なるで！",{f:'happy'});
await say('cream',"トラが、そだてて\nくれてる……！§トラが、育ててくれてる……！",{f:'wide'});
}},
{n:"ちからもちの こ§力持ちの子",async f(){
await enter('maul',[['chashiro',0,2.7,0,0,.8],['cream',-1.5,2.9,.4,0,.8],['tare',1.6,3.0,-.4,0,.74]]);
await read("こどもは ぐんぐん\nおおきく なりました。\nなまえは キョンフォン。§子どもはぐんぐん大きく\nなりました。名前はキョンフォン。");
const r=B.iwa9(.8,'#8a8a94');add(r,0,.03,3.6);
await Hi('up',[0,1.2,3.7],'ゆびを うえへ うごかして、|いわを もちあげよう！§指を上へ動かして、|岩を持ち上げよう！',v=>{r.position.y=.03+1.35*v;r.position.z=3.6-.8*v},{sfx:'gon',n:4});
await say('tare',"ひ、ひとりで！？§ひ、一人で！？",{f:'wide'});
await say('chashiro',"トラの おかあさんの\nおかげだよ！§トラのお母さんのおかげだよ！",{f:'happy'});
await say('cream',"その ちからを、\nなにに つかうの？§その力を、\n何に使うの？",{f:'normal'});
await say('chashiro',"……いちばん つよい\nしょうぐんに なる！§……一番強い将軍になる！",{f:'normal'});
}}]});

/* ── 第55章 ── */
NK.SHO({no:55,t:"とじこめられた おう§閉じ込められた王",nm:{chashiro:"キョンフォン",kijishiro:"むすこ§息子",tare:"すえの むすこ§末の息子",gin:"みはり§見張り",boss:"ワン・ゴン",cream:"まちの ひと§町の人"},kigae:k=>{if([0,1,2].includes(k))HM.kigae('chashiro','ouB',HM.IS.ouB);if([3,4,5].includes(k))HM.kigae('chashiro','hitoB',HM.IS.hitoB);HM.kigae('kijishiro','shouA',HM.IS.shouA);HM.kigae('tare','keraC',HM.IS.keraC);HM.kigae('gin','shouT',HM.IS.shouT);HM.kigae('boss','hwanC',HM.IS.hwanC);HM.kigae('cream','hitoC',HM.IS.hitoC);},music:MU,Q:[["だい1もん。\nキョンフォンを とじこめたのは？§第1問。\nキョンフォンを閉じ込めたのは？",["てき§敵","トラ","じぶんの むすこ§自分の息子"],2,"せいかい！\nあとつぎの ことで、\nあらそいに なったんだ。§正解！\n跡継ぎのことで、\n争いになったんだ。"],["だい2もん。\nキョンフォンが こうかい\nした ことは？§第2問。\nキョンフォンが後悔\nしたことは？",["ごはんを たべすぎた§ご飯を食べ過ぎた","こどもの きもちを きかなかった§子どもの気持ちを聞かなかった","ねぼうした§寝坊した"],1,"せいかい！\n「つよく なれ」と だけ\nいって いたんだ。§正解！\n「強くなれ」とだけ\n言っていたんだ。"],["だい3もん。\nにげた キョンフォンを\nむかえたのは？§第3問。\n逃げたキョンフォンを\n迎えたのは？",["トラ","ミミズ","てきだった ワン・ゴン§敵だったワン・ゴン"],2,"せいかい！\n「ちちの ような ひと」と して\nむかえたんだ。§正解！\n「父のような人」として\n迎えたんだ。"]],
R:{d:[['閉','と'],'じ',['込','こ'],'められた　',['王','おう']],w:SHI,i:"つよい しょうぐん キョンフォンは「のちの ペクチェ」を つくり、シルラの みやこにも せめいった。しかし すえの こを あとつぎに えらぶと、うえの むすこたちに おてらへ とじこめられる。ぬけだした かれを むかえたのは、ながい あいだ てきだった ワン・ゴンだった。§強い将軍キョンフォンは「後の百済（フベクチェ）」を作り、シルラの都にも攻め入った。しかし末の子を跡継ぎに選ぶと、上の息子たちにお寺へ閉じ込められる。抜け出した彼を迎えたのは、長い間敵だったワン・ゴンだった。",k:"つよいだけでは、いちばん ちかい ひとの こころも まもれない。§強いだけでは、一番近い人の心も守れない。",s:KOTO,L:["キョンフォンは「甄萱」と かく。900ねんごろに「後百済」の おうを なのった。§キョンフォンは「甄萱」と書く。900年頃に「後百済」の王を名乗った。","とじこめられた おてらは「クムサンサ（金山寺）」。935ねんの こと。§閉じ込められたお寺は「クムサンサ（金山寺）」。935年のこと。","もとの はなしでは、すえの むすこは いのちを うしなう。「のちの ペクチェ」は 936ねんに おわった。§元の話では、末の息子は命を失う。「後の百済」は936年に終わった。"]},G:{n:"そっと ぬけだそう§そっと抜け出そう"},P:[
{n:"いちばん つよい しょうぐん§一番強い将軍",async f(){
await enter('sila',[['chashiro',0,2.7,0,0,.92],['cream',-1.7,3.0,.4,0,.76]]);
await say('chashiro',"おれが ペクチェを\nよみがえらせる！§俺がペクチェをよみがえらせる！",{f:'angry'});
await Ha('right',4,[0,1.1,3.4],'ゆびを みぎへ はらって、|すすめ！§指を右へ払って、|進め！',async i=>{sfx('clang',i*2);hop('chashiro',.15);Ba(.6,1.2,3.0,14,['#f0c450','#fff'])});
await read("シルラの みやこへも せめいり、\nおおくの ひとを なかせました。§シルラの都へも攻め入り、\n多くの人を泣かせました。");
await say('cream',"……どうして、こんな ことを。§……どうして、こんなことを。",{f:'sad'});
}},
{n:"あとつぎは だれ§跡継ぎはだれ",async f(){
await enter('kung',[['chashiro',0,2.6,0,0,.92],['kijishiro',-1.5,2.9,.4,0,.84],['tare',1.5,2.9,-.4,0,.7]]);
await say('kijishiro',"ちちうえ、あとつぎは だれに？§父上、跡継ぎはだれに？",{f:'normal'});
await say('chashiro',"いちばん したの\nおとうとに する。§一番下の弟にする。",{f:'normal'});
await say('kijishiro',"……なんだって？§……何だって？",{f:'angry'});
await Ta([-1.5,1.0,3.4],2,'さわって、|むすこの こえを きこう。§さわって、|息子の声を聞こう。',async i=>{sfx('soft',i*2);await read(br(['「ぼくも、がんばって きたのに」§「ぼくも、頑張ってきたのに」','「いちども、ほめて くれなかった」§「一度も、褒めてくれなかった」'][i]))});
await say('chashiro',"つよく なれ。\nはなしは おわりだ。§強くなれ。話は終わりだ。",{f:'normal'});
}},
{n:"おてらの なか§お寺の中",async f(){
await enter('jeoly',[['chashiro',0,2.8,0,0,.9]]);
for(let i=0;i<7;i++){const q=me(new T.CylinderGeometry(.03,.03,2.0,8),'#5a4030',new T.Group(),0,1,0).parent;add(q,-.9+.3*i,.03,3.5)}sfx('gon');
await read("むすこたちは、ちちを\nおてらに とじこめました。§息子たちは、父を\nお寺に閉じ込めました。");
await say('chashiro',"くにを とる ことは\nできた。でも、\nじぶんの こどもの こころは……。§国を取ることはできた。でも、\n自分の子どもの心は……。",{f:'sad'});
await Ta([0,1.0,3.6],3,'さわって、|おうの はなしを きこう。§さわって、|王の話を聞こう。',async i=>{sfx('soft',i*2);await read(br(['「つよく なれと だけ いった」§「強くなれとだけ言った」','「さみしいか、とは きかなかった」§「寂しいか、とは聞かなかった」','「……あいたいなあ」§「……会いたいなあ」'][i]))});
await say('chashiro',"あの つちの\nにおいが、なつかしい。§あの土のにおいが、懐かしい。",{f:'normal'});
}},
{n:"ぬけだす よる§抜け出す夜",async f(){
await enter('gangy',[['chashiro',-1.6,2.9,.4,0,.86],['gin',1.8,3.2,-.5,0,.76]]);
c.gin.face('sleep');const s=B.nfune(.5,'#6a4430','#e8e0c8',{tate:1});add(s,.5,.62,1.5);
await say('gin',"むにゃ……。おさけが、\nおいしかった……。§むにゃ……。お酒が、\nおいしかった……。",{f:'sleep'});
await Hi('right',[-.6,.9,3.5],'ゆびを そーっと みぎへ。|ふねまで あるこう。§指をそーっと右へ。|船まで歩こう。',v=>{c.chashiro.root.position.x=-1.6+2.4*v},{sfx:'step',n:5});
await say('chashiro',"……いく ところは、\nてきの くにしか ない。§……行く所は、\n敵の国しかない。",{f:'normal'});
}},
{n:"むかえて くれた ひと§迎えてくれた人",async f(){
await enter('maul',[['chashiro',-1.1,2.8,.3,0,.88],['boss',1.2,2.7,-.3,0,.92]]);
await say('boss',"よう きたな。\nながい たたかいやった。§よう来たな。\n長い戦いやった。",{f:'normal'});
await say('chashiro',"……わしは、おまえを\nなんども くるしめた。§……わしは、お前を\n何度も苦しめた。",{f:'sad'});
await say('boss',"いまは、ちちの ように\nおもいます。ゆっくり しいや。§今は、父のように思います。\nゆっくりしいや。",{f:'happy'});
await Os([0,1.0,3.5],2.0,'ながく おさえて、|ふたりの あくしゅ。§長くおさえて、|二人の握手。',v=>{const u=Math.min(1,v);c.chashiro.root.position.x=-1.1+.5*u;c.boss.root.position.x=1.2-.5*u});Ba(0,1.2,3.1,40,['#ffe890','#fff']);
await say('chashiro',"……ちち、か。\nわしは、いい ちちで\nなかったな。§……父、か。\nわしは、いい父でなかったな。",{f:'sad'});
}}]});

/* ── 第56章 ── */
NK.SHO({no:56,t:"シルラの さいごの おう§シルラの最後の王",nm:{abi:"キョンスンおう§キョンスン王",kijishiro:"おうじ§王子",gin:"けらい§家来",cream:"まちの ひと§町の人",tare:"まちの ひと§町の人",boss:"ワン・ゴン"},kigae:k=>{HM.kigae('abi','ouA',HM.IS.ouA);if([0,1,2].includes(k))HM.kigae('kijishiro','keraC',HM.IS.keraC);if([3,4,5].includes(k))HM.kigae('kijishiro','hitoA',HM.IS.hitoA);HM.kigae('gin','keraA',HM.IS.keraA);HM.kigae('cream','hitoC',HM.IS.hitoC);HM.kigae('tare','hitoA',HM.IS.hitoA);HM.kigae('boss','hwanC',HM.IS.hwanC);},music:MU,Q:[["だい1もん。\nシルラは どう なって いた？§第1問。\nシルラはどうなっていた？",["よわって、まもれなく なって いた§弱って、守れなくなっていた","いちばん つよかった§一番強かった","うみに しずんだ§海に沈んだ"],0,"せいかい！\nまいにち たべる ものも\nたりなかったんだ。§正解！\n毎日食べる物も\n足りなかったんだ。"],["だい2もん。\nおうは なぜ くにを ゆずった？§第2問。\n王はなぜ国を譲った？",["つかれたから§疲れたから","これいじょう ひとびとを\nしなせない ため§これ以上人々を\n死なせないため","おかねの ため§お金のため"],1,"せいかい！\nつみの ない ひとを\nまもりたかったんだね。§正解！\n罪のない人を\n守りたかったんだね。"],["だい3もん。\nはんたいした おうじは どう した？§第3問。\n反対した王子はどうした？",["おどった§踊った","おうに なった§王になった","あさの ふくで やまへ いった§麻の服で山へ行った"],2,"せいかい！\n「麻衣太子」と\nよばれて いるよ。§正解！\n「麻衣太子」と\n呼ばれているよ。"]],
R:{d:['シルラの　',['最','さい'],['後','ご'],'の　',['王','おう']],w:SHI,i:"1000ねん ちかく つづいた シルラは、すっかり よわって いた。キョンスンおうは「つみの ない ひとびとを しなせられない」と、コリョの ワン・ゴンに くにを ゆずると きめる。おうじは「さいごまで まもるべきです」と はんたいし、あさの ふくを きて やまへ はいった。935ねん、シルラは おわり、ひとびとの くらしは つづいた。§1000年近く続いたシルラは、すっかり弱っていた。キョンスン王は「罪のない人々を死なせられない」と、コリョのワン・ゴンに国を譲ると決める。王子は「最後まで守るべきです」と反対し、麻の服を着て山へ入った。935年、シルラは終わり、人々の暮らしは続いた。",k:"おわらせる ゆうきが、たくさんの いのちを まもる ことも ある。§終わらせる勇気が、たくさんの命を守ることもある。",s:KOTO,L:["ワン・ゴン（王建）は コリョを つくった ひと。「コリア」と いう なまえの もとに なった くに。§ワン・ゴン（王建）はコリョを作った人。「コリア」という名前の元になった国。","おうじは「マウィテジャ（麻衣太子）」と よばれ、いまの クムガンサン（金剛山）で くさを たべて くらしたと いう。§王子は「マウィテジャ（麻衣太子）」と呼ばれ、今のクムガンサン（金剛山）で草を食べて暮らしたという。","『三国遺事』は、まえの くに シルラの おわりを ていねいに かき、どちらが ただしいとは きめて いない。§『三国遺事』は、前の国シルラの終わりを丁寧に書き、どちらが正しいとは決めていない。"]},G:{n:"ともしびを ならべよう§ともしびを並べよう"},P:[
{n:"ちいさく なった くに§小さくなった国",async f(){
await enter('mauly',[['abi',0,2.7,0,0,.9],['cream',-1.5,3.0,.4,0,.78],['tare',1.5,3.0,-.4,0,.74]]);
await say('cream',"おうさま、もう たべる\nものが ありません。§王様、もう食べる物がありません。",{f:'sad'});
await say('tare',"あにも\nおとうとも、たたかいから\nかえりません。§兄も弟も、戦いから\n帰りません。",{f:'sad'});
await Ta([0,.8,3.5],3,'さわって、|おかゆを くばろう。§さわって、|おかゆを配ろう。',async i=>{sfx('soft',i*3);const o=B.maru(['#fffaf0','#f8f0e0','#fff'],.5);add(o,[-1.3,1.3,0][i],.05,3.7);Ba([-1.3,1.3,0][i],.5,3.7,8,['#fff'])});
await say('abi',"わたしの ぶんも、たべなさい。§わたしの分も、食べなさい。",{f:'sad'});
}},
{n:"ふたつの こたえ§二つの答え",async f(){
await enter('kung',[['abi',-1.0,2.7,.3,0,.92],['kijishiro',1.3,2.8,-.3,0,.86],['gin',2.3,3.3,-.4,0,.7]]);
await say('abi',"コリョに、くにを\nゆずろうと おもう。§コリョに、国を譲ろうと思う。",{f:'normal'});
await say('kijishiro',"1000ねんの\nくにを、かんたんに\nわたすのですか！§1000年の国を、簡単に\n渡すのですか！",{f:'angry'});
await say('abi',"つみの ない ひとが しぬのを、\nもう みて いられない。§罪のない人が死ぬのを、\nもう見ていられない。",{f:'sad'});
await Ta([0,1.0,3.5],2,'さわって、|ふたりの きもちを きこう。§さわって、|二人の気持ちを聞こう。',async i=>{sfx('gon',i*3);await read(br(['おう「いのちを まもりたい」§王「命を守りたい」','おうじ「ほこりを まもりたい」§王子「誇りを守りたい」'][i]))});
await say('gin',"……どちらも、くにを\nおもって いる。§……どちらも、国を思っている。",{f:'sad'});
}},
{n:"あさの ふくの おうじ§麻の服の王子",async f(){
await enter('taeby',[['kijishiro',-.6,2.8,.2,0,.86]]);
await say('kijishiro',"ちちうえ、さようなら。§父上、さようなら。",{f:'sad'});
await Hi('up',[-.3,1.1,3.4],'ゆびを うえへ うごかして、|おうじを みおくろう。§指を上へ動かして、|王子を見送ろう。',v=>{c.kijishiro.root.position.set(-.6+1.1*v,0,2.8-1.6*v);c.kijishiro.root.scale.setScalar(.86*(1-.35*v))},{sfx:'step',n:7});
await read("おうじは きぬの ふくを ぬぎ、\nあさの ふくで やまに くらしました。§王子は絹の服を脱ぎ、\n麻の服で山に暮らしました。");
await say('kijishiro',"……ここから、みやこの\nあかりが みえる。§……ここから、都の明かりが見える。",{f:'normal'});
}},
{n:"30りの ぎょうれつ§30里の行列",async f(){
await enter('sila',[['abi',-1.2,2.7,.3,0,.9],['boss',1.3,2.7,-.3,0,.92],['cream',-2.3,3.3,.5,0,.7]]);
await read("935ねん。おうの ぎょうれつが、\nコリョの みやこへ つきました。§935年。王の行列が、\nコリョの都へ着きました。");
await say('boss',"ようこそ。だれの いのちも、\nむだには しません。§ようこそ。だれの命も、\n無駄にはしません。",{f:'normal'});
await Os([0,1.0,3.4],2.2,'ながく おさえて、|ふたりの おうの あくしゅ。§長くおさえて、|二人の王の握手。',v=>{const u=Math.min(1,v*1.2);c.abi.root.position.x=-1.2+.5*u;c.boss.root.position.x=1.3-.5*u});
sfx('chime');Ba(0,1.2,3.3,40,['#fff','#ffe890']);
await say('cream',"……おうちに、かえれるのね。§……お家に、帰れるのね。",{f:'sad'});
}},
{n:"1000ねんの ほし§1000年の星",async f(){
await enter('silay',[['abi',0,2.7,0,0,.9],['tare',-1.6,3.0,.4,0,.74]]);
await say('abi',"ヒョッコセさま。タルヘさま。\nソンドクさま。……ここまでです。§ヒョッコセ様。タルヘ様。\nソンドク様。……ここまでです。",{f:'normal'});
await Te([0,1,2,3,4,5,6].map(i=>V(-1.7+.57*i,2.0+.35*S(i*1.1),2.4)),'さわって、シルラの ひとびとの|ほしを ともそう。（あと {n}）§さわって、シルラの人々の|星をともそう。（あと{n}）',async p=>{const o=B.hoshi9(.16);o.tomosu(1);add(o,-1.7+.57*p.i,2.0+.35*S(p.i*1.1),2.1);sfx('ting',p.i*2);Ba(-1.7+.57*p.i,2.1,2.3,10)});
await say('tare',"くには おわっても、\nはなしは おわりませんよ。§国は終わっても、\n話は終わりませんよ。",{f:'normal'});
await say('abi',"……ああ。だれかが、かいて\nくれるだろう。§……ああ。だれかが、書いてくれるだろう。",{f:'happy'});
}}]});

/* ── 第57章 ── */
NK.SHO({no:57,t:"のこされた ほん§残された本",nm:{sabi:"イリョン（一然）",cream:"はは§母",kijishiro:"でし§弟子",mike:"おんなのこ§女の子",boss:"ファヌン",ginge:"クマ",chatora:"トラ"},kigae:k=>{if([0].includes(k))HM.kigae('sabi','hitoA',HM.IS.hitoA);if([1,2,3,4,5].includes(k))HM.kigae('sabi','iryo',HM.IS.iryo);HM.kigae('cream','kohiM',HM.IS.kohiM);HM.kigae('kijishiro','souB',HM.IS.souB);HM.kigae('mike','hitoC',HM.IS.hitoC);HM.kigae('boss','hwan',HM.IS.hwan);HM.kigae('ginge','kuma',HM.IS.kuma);HM.kigae('chatora','tora',HM.IS.tora);},music:MU,Q:[["だい1もん。\n『三国遺事』を まとめたのは？§第1問。\n『三国遺事』をまとめたのは？",["イリョン（一然）","スロおう§スロ王","チュモン"],0,"せいかい！\nコリョの じだいの\nおぼうさんだよ。§正解！\nコリョの時代の\nお坊さんだよ。"],["だい2もん。\n「遺事」は どんな いみ？§第2問。\n「遺事」はどんな意味？",["おうさまの めいれい§王様の命令","のこった はなし§残った話","りょうりの ほん§料理の本"],1,"せいかい！\nほかの れきしの ほんに\nのらなかった はなしなんだ。§正解！\nほかの歴史の本に\n載らなかった話なんだ。"],["だい3もん。\nイリョンは なぜ みやこを\nはなれた？§第3問。\nイリョンはなぜ都を\n離れた？",["おかあさんの そばに いる ため§お母さんのそばにいるため","けんかを した§けんかをした","たびが すき§旅が好き"],0,"せいかい！\nおかあさんは 90さいを\nこえて いたそうだよ。§正解！\nお母さんは90歳を\n超えていたそうだよ。"]],
R:{d:[['残','のこ'],'された　',['本','ほん']],w:KOTO,i:"コリョの じだい、モンゴルとの ながい たたかいで、くには つかれて いた。おぼうさんの イリョンは くにじゅうを あるき、きえそうな はなしを あつめる。としを とって ははの そばに もどり、おてらで『三国遺事』を まとめた。クマの むすめも、ロバの みみの おうも、この ほんが のこした。§コリョの時代、モンゴルとの長い戦いで、国は疲れていた。お坊さんのイリョンは国中を歩き、消えそうな話を集める。年を取って母のそばに戻り、お寺で『三国遺事』をまとめた。クマの娘も、ロバの耳の王も、この本が残した。",k:"つらい ときほど、じぶんたちの はなしを わすれずに のこそう。§つらい時ほど、自分たちの話を忘れずに残そう。",s:KOTO,L:["イリョンは 1206ねんに うまれ、1289ねんに なくなった。くにの いちばん たかい くらいの おぼうさん（国師）に なった。§イリョンは1206年に生まれ、1289年に亡くなった。国の一番高い位のお坊さん（国師）になった。","『三国遺事』は 5かん。「きい（紀異）」など 9つの ぶぶんに わかれる。2022ねん、ユネスコの アジア たいへいようの「せかいの きおく」に えらばれた。§『三国遺事』は5巻。「紀異」など9つの部分に分かれる。2022年、ユネスコのアジア太平洋の「世界の記憶」に選ばれた。","この えほんは、げんぶんに そって、こども むけに やわらかく して いる。ねこの せりふと ゲームは つくりばなし。§この絵本は、原文に沿って、子ども向けにやわらかくしている。猫のせりふとゲームは作り話。"]},G:{n:"三国遺事の おさらい§三国遺事のおさらい"},P:[
{n:"ひかりの ゆめの こ§光の夢の子",async f(){
await enter('maul',[['cream',-.8,2.8,.3,0,.88],['sabi',.9,3.0,-.3,0,.64]]);
await say('cream',"あなたが うまれる\nまえ、おひさまが\nみっかも おなかを\nてらす ゆめを みたの。§あなたが生まれる前、お日様が\n三日もおなかを照らす夢を見たの。",{f:'happy'});
await say('sabi',"だから ぼく、ぽかぽか なんだ！§だからぼく、ぽかぽかなんだ！",{f:'wide'});
const o=B.taiyo(.55);add(o,.1,2.3,1.9);await Ta([.1,2.0,2.5],3,'おひさまを さわって、|ひかりを とどけよう。§お日様をさわって、|光を届けよう。',async i=>{sfx('ting',i*4);Ba(.1,1.9-.3*i,2.6,26,['#ffe27a','#fff'])});
await say('sabi',"おかあさん。ぼく、おてらで\nべんきょう する。\nたくさん よみたいんだ。§お母さん。ぼく、お寺で勉強する。\nたくさん読みたいんだ。",{f:'normal'});
await say('cream',"いって らっしゃい。\n……ごはんは ちゃんと\nたべるのよ。§行ってらっしゃい。\n……ご飯はちゃんと食べるのよ。",{f:'sad'});
}},
{n:"はなしを あつめる たび§話を集める旅",async f(){
await enter('sila',[['sabi',0,2.7,0,0,.88],['mike',1.5,3.0,-.4,0,.76]]);
await read("なんじゅうねんも たちました。\nモンゴルとの ながい たたかいで、\nほんも おてらも やけました。§何十年も経ちました。\nモンゴルとの長い戦いで、\n本もお寺も焼けました。");
await say('sabi',"このままでは、はなしが\nきえて しまう。\n……おじょうさん、なにか\nしらんか？§このままでは、話が消えてしまう。\n……お嬢さん、何か知らんか？",{f:'normal'});
await say('mike',"しってる！ おばあちゃんが\nはなして くれたの！§知ってる！おばあちゃんが\n話してくれたの！",{f:'happy'});
await Ta([1.5,1.0,3.4],4,'さわって、|はなしを きこう。§さわって、|話を聞こう。',async i=>{sfx('pop',i*2);hop('mike',.15);await read(br(['「カメよ、くびを だせ！」§「カメよ、首を出せ！」','「おうさまの みみは ロバの みみ！」§「王様の耳はロバの耳！」','「ゆめ、くださいな！」§「夢、くださいな！」','「ニンニク 20こ！」§「ニンニク20個！」'][i]))});
await say('sabi',"さいごのは、りょうりの\nはなしか？§最後のは、料理の話か？",{f:'flat'});
}},
{n:"ははの そばへ§母のそばへ",async f(){
await enter('gang',[['sabi',-.9,2.8,.3,0,.86],['cream',1.0,2.8,-.3,0,.84]]);
await read("くにの いちばん えらい\nおぼうさんに なっても、\nイリョンは ふるさとへ\nかえりました。§国の一番えらいお坊さんになっても、\nイリョンは故郷へ帰りました。");
await say('cream',"あら、イリョン。\nごはんは たべた？§あら、イリョン。\nご飯は食べた？",{f:'happy'});
await say('sabi',"……はい、かあさま。\nわしも もう、70を\nすぎましたぞ。§……はい、母様。\nわしももう、70を過ぎましたぞ。",{f:'happy'});
await Os([0,1.0,3.4],2.2,'ながく おさえて、|ふたりの じかんを まもろう。§長くおさえて、|二人の時間を守ろう。',v=>{const u=Math.min(1,v*1.2);c.sabi.root.position.x=-.9+.4*u;if(Math.random()<.2)Ba(0,1.3,3.1,4,['#ffe890','#f8b0c0'],1)});
await say('cream',"その はなし、もう\nいちど きかせて。§その話、もう一度聞かせて。",{f:'happy'});
}},
{n:"ふでを とる§筆を取る",async f(){
await enter('jeol',[['sabi',-.7,2.7,.2,0,.9],['kijishiro',1.5,3.0,-.4,0,.8]]);
await say('kijishiro',"おししょうさま。クマが\nひとに なるなんて、\nれきしの ほんに かいて\nいいのですか？§お師匠様。クマが人になるなんて、\n歴史の本に書いていいのですか？",{f:'normal'});
await say('sabi',"よその くにの はじまりにも、\nふしぎな はなしは\nたくさん ある。§よその国の始まりにも、\n不思議な話はたくさんある。",{f:'normal'});
await say('sabi',"わしらの くにの はじまりが\nふしぎで、なにが おかしい？§わしらの国の始まりが\n不思議で、何がおかしい？",{f:'normal'});
await say('kijishiro',"……はい。かきましょう！§……はい。書きましょう！",{f:'wide'});
await say('sabi',"つらい ときほど、じぶんが\nだれかを\nわすれては いかんのじゃ。§つらい時ほど、自分がだれかを\n忘れてはいかんのじゃ。",{f:'normal'});
const h=await De(B.hon9(1.2),.3,.03,3.8,1.2);
await Ha('down',4,[.3,.7,4.0],'ゆびを したへ はらって、|ふでで かこう！§指を下へ払って、|筆で書こう！',async i=>{sfx('paper');Ba(.3,.5,3.9,18,['#fff','#ffe27a']);hop('sabi',.1);await wait(.15)});
await Ka(['三','国','遺','事'],'さわって、|ほんの なまえを よもう。§さわって、|本の名前を読もう。',['「さん」。三つの。§「三」。三つの。','「ごく」。くにの。§「国」。国の。','「い」。のこった。§「遺」。残った。','「じ」。できごと。§「事」。出来事。']);
await say('sabi',"ブタの すもうも、ちゃんと\nかいたぞ。§豚の相撲も、ちゃんと書いたぞ。",{f:'flat'});
}},
{n:"つぎは あなたが§次はあなたが",async f(){
await enter('taeby',[['sabi',0,2.9,0,0,.82],['boss',-1.4,2.9,.3,0,.80],['ginge',1.3,2.9,-.3,0,.80],['chatora',2.3,3.4,-.5,0,.66]]);
await say('sabi',"700ねん\nたって、この はなしは\nきみに とどいた。§700年たって、この話は\n君に届いた。",{f:'normal'});
await Ta([0,2.3,2.8],3,'そらを さわって、|ほしを ともそう！§空をさわって、|星をともそう！',async i=>{sfx('ting',i*4);const o=B.hoshi9(.22);o.tomosu(1);add(o,-1+i,2.7+.2*S(i*2),2.0);Ba(-1+i,2.7,2.3,40,['#f8b0c0','#ffe27a','#fff'],2.4)});
await say('boss',"ええ はなし やったやろ！§ええ話やったやろ！",{f:'happy',k:'big'});
await say('chatora',"わいも、ニンニク\nがまんしてたら\nなあ……。§わいも、ニンニク我慢してたら\nなあ……。",{f:'sad'});
await say('ginge',"もう いちど、いっしょに やる？§もう一度、一緒にやる？",{f:'happy'});
await say('sabi',"つぎは きみが、\nだれかに はなして おくれ。§次は君が、\nだれかに話しておくれ。",{f:'happy'});
}}]});
NK.KO.owari();
}
