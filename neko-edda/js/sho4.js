/* 散文のエッダ 第4幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',fyo:'daichi',sal:'nhei',saly:'norse',sanseki:'norse',ginn:'koori',yukk:'koori',auro:'yoru7',asg:'nhei',asgy:'yoru7',nemo:'mizu9',morik:'daichi',morin:'yami9',kajiN:'kodai',utgB:'norse',numi:'norse',arashiu:'kyojin',helh:'yami9',ragn:'kyojin',atar:'daichi',isl:'orgel',hoshi10:'yoru7',iwayama:'kyojin'};let c;HM.onset(()=>{c=H.c});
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
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話です。せりふは作りました。',SHI='スノッリの ほん「ギュルヴィの まどわし」§スノッリの本『ギュルヴィの惑わし』',SHI2='スノッリの ほん「しの ことば」§スノッリの本『詩の言葉』',SHI3='うつしの ほんと けんきゅうの きろく§写本と研究の記録',KOTO2='むかし ほんとうに あった ことを もとに しました。せりふと、こまかい ところは つくりました。§昔、本当にあったことを元にしました。せりふと、細かい所は作りました。';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const NKbox9=(w,h,d,k)=>{const g=new T.Group();me(NK.box(w,h,d),k,g,0,h/2,0);return HM.keep(g)};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第24章 ── */
NK.SHO({no:24,t:"トールと 2とうの ヤギ§トールと2頭のヤギ",nm:{boss:"トール",chatora:"ロキ",kijishiro:"シャールヴィ",cream:"ロスクヴァ",hachi:"おとうさん§お父さん"},kigae:k=>{HM.kigae('hachi','tami5950',HM.IS.tami(0));},music:MU,Q:[["だい1もん。\nトールの くるまを ひくのは？§第1問。\nトールの車を引くのは？",["2とうの ヤギ§2頭のヤギ","2ひきの ネコ§2匹の猫","うし§牛"],0,"せいかい！\n「はぎしり」のような おもしろい\nなまえの ヤギだよ。§正解！\n「歯ぎしり」のような面白い\n名前のヤギだよ。"],["だい2もん。\nヤギを もとに もどすのは？§第2問。\nヤギを元に戻すのは？",["みず§水","うた§歌","ミョルニル"],2,"せいかい！\nほねと かわが そろって いれば\nだいじょうぶなんだ。§正解！\n骨と皮がそろっていれば\n大丈夫なんだ。"],["だい3もん。\nシャールヴィが とくいなのは？§第3問。\nシャールヴィが得意なのは？",["りょうり§料理","かけっこ","つり§釣り"],1,"せいかい！\nにんげんで いちばん\nあしが はやいんだ。§正解！\n人間で一番\n足が速いんだ。"]],
R:{d:['トールと　2',['頭','とう'],'のヤギ'],w:SHI,i:"たびの とちゅう、トールと ロキは のうかに とまる。トールは じぶんの ヤギを ごちそうし、「ほねを わるな」と いう。むすこの シャールヴィが ほねを わって しまい、もどった ヤギは あしを ひきずった。おわびに きょうだいは トールの おともに なる。§旅の途中、トールとロキは農家に泊まる。トールは自分のヤギをごちそうし、「骨を割るな」と言う。息子のシャールヴィが骨を割ってしまい、戻ったヤギは足を引きずった。おわびにきょうだいはトールのお供になる。",s:KOTO,L:["ヤギの なまえは タングリスニルと タングニョーストル。「はを むきだす もの」「はぎしりする もの」の いみ。§ヤギの名前はタングリスニルとタングニョーストル。「歯をむき出す者」「歯ぎしりする者」の意味。","かみなりの おとは、トールの くるまが そらを はしる おとだと かんがえられた。§雷の音は、トールの車が空を走る音だと考えられた。","えいごの もくようび「サーズデー」は、トールの ひと いう いみ。§英語の木曜日「サーズデー」は、トールの日という意味。"]},G:{n:"ほねを ならべよう§骨を並べよう"},P:[
{n:"ごろごろ くるま§ごろごろ車",async f(){
await enter('asg',[]);
const w=new T.Group(),y=[0,1].map(i=>{const o=B.yagi(.72,i?'#d8c8b0':'#f0e8d8');o.position.set(.55+.22*i,0,i?-.20:.22);w.add(o);return o});{const k=new T.Group();me(NK.box(.66,.08,.56),'#8a5a34',k,-.45,.32,0);me(new T.CylinderGeometry(.38,.38,.40,24,1,true,0,PI),mt('#c8402e',{side:2}),k,-.43,.55,0,0,PI,0);for(const e of[-1,1]){me(new T.TorusGeometry(.22,.035,8,28),'#f0c450',k,-.45,.22,e*.34);for(let i=0;i<4;i++)me(new T.CylinderGeometry(.014,.014,.42,5),'#f0c450',k,-.45,.22,e*.34,0,0,i*PI/4)}w.add(k)}w.scale.setScalar(1.35);HM.keep(w);add(w,-1.9,.03,3.0);await Aw('boss',-1.9,3.0,0,.62);No(w,[['boss',-.58,.44,.02]]);
await say('boss',"しゅっぱつや！§出発や！",{f:'happy'});
await Hi('right',[0,1.0,3.9],'ゆびを みぎへ うごかして、|くるまを はしらせよう！§指を右へ動かして、|車を走らせよう！',v=>{w.position.x=-1.9+2.9*v;y.forEach((o,i)=>o.position.y=.06*Math.abs(S(v*40+i)))},{sfx:'taiko',n:9,len:.6});
await read("ごろごろ、ごろごろ。\nかみなりは、この くるまの おとだと\nいいます。§ごろごろ、ごろごろ。\n雷は、この車の音だと\n言います。");
}},
{n:"のうかの よる§農家の夜",async f(){
await enter('saly',[['boss',-.6,2.7,.2,0,.88],['hachi',-1.9,3.2,.5,0,.68],['kijishiro',1.1,3.0,-.3,0,.70],['cream',1.9,3.2,-.4,0,.66]]);
await say('hachi',"あげられる ものが、\nなにも なくて……。§あげられる物が、\n何もなくて……。",{f:'sad'});
await say('boss',"ほな、わしの ヤギを\nごちそうするわ！§ほな、わしのヤギを\nごちそうするわ！",{f:'happy'});
await say('kijishiro',"えっ！？§えっ！？",{f:'shock'});
await say('boss',"あした、もとに もどるから。\nただし、ほねは わったら\nあかんで。§明日、元に戻るから。\nただし、骨は割ったら\nあかんで。",{f:'normal'});
await Ta([0,.7,3.8],3,'さわって、|ほねを かわの うえに おこう。§さわって、|骨を皮の上に置こう。',async i=>{sfx('tile',i);Pu(B.hone?B.hone(.5,undefined):B.iwa9(.3,'#fff6e0'),-.5+.5*i,.05,3.8,.5)});
}},
{n:"ちょっとだけ……§ちょっとだけ……",async f(){
await enter('saly',[['kijishiro',0,2.9,0,0,.90],['chatora',1.6,3.1,-.4,0,.78]]);
await say('chatora',"（ほねの なか、いちばん\nおいしいらしいで。）§（骨の中、一番\nおいしいらしいで。）",{f:'flat',k:'omou'});
await say('kijishiro',"そうなの……？§そうなの……？",{f:'wide'});
await Ha('down',1,[0,.9,3.6],'ゆびを したへ はらうと……。§指を下へ払うと……。',async()=>{sfx('clang');c.kijishiro.face('shock');Ba(0,.7,3.5,18,['#fff6e0','#fff'])});
await read("ぱきっ。§ぱきっ。");
await say('kijishiro',"わ、わっちゃった！§わ、割っちゃった！",{f:'shock'});
}},
{n:"あさの ハンマー§朝のハンマー",async f(){
await enter('fyo',[['boss',-1.5,2.9,.4,0,.86],['kijishiro',1.7,3.2,-.5,0,.68]]);
const m=await De(B.mjol(1.1,1),-.6,.3,3.5,1.1);
await Os([0,1.0,3.7],1.5,'ながく おさえて、|ミョルニルを ふろう！§長くおさえて、|ミョルニルを振ろう！',v=>{m.position.y=.3+.9*v;m.rotation.z=.5*S(v*12)});
sfx('chime');Ba(.4,.7,3.1,60,['#a8d8ff','#fff']);const a=Pu(B.yagi(.9),.0,.03,2.8,.9),b=Pu(B.yagi(.9,'#d8c8b0'),.95,.03,2.9,.9,.1);
await read("ヤギは げんきに……あれ？\n1とうが あしを ひきずって います。§ヤギは元気に……あれ？\n1頭が足を引きずっています。");
await say('boss',"だれや！！ ほね わったんは！！§だれや！！骨割ったんは！！",{f:'angry',k:'big'});
c.kijishiro.face('shock');sfx('gon');
await say('kijishiro',"……ぼくです。ごめんなさい。§……僕です。ごめんなさい。",{f:'sad'});
}},
{n:"あたらしい おとも§新しいお供",async f(){
await enter('fyo',[['boss',0,2.7,0,0,.90],['kijishiro',-1.3,3.0,.3,0,.76],['cream',1.3,3.0,-.3,0,.74]]);
await say('boss',"……しょうじきに いうたな。\nほな、ゆるしたる。§……正直に言うたな。\nほな、許したる。",{f:'flat'});
await say('cream',"わたしたち、おてつだいします！§わたしたち、お手伝いします！",{f:'normal'});
await say('kijishiro',"ぼく、にんげんで いちばん\nあしが はやいんだ！§僕、人間で一番\n足が速いんだ！",{f:'happy'});
await Ha('right',2,[0,1.0,3.6],'ゆびを はらって、|シャールヴィを はしらせよう！§指を払って、|シャールヴィを走らせよう！',async i=>{sfx('whoosh');const x=c.kijishiro.root.position.x;await tween(.45,v=>c.kijishiro.root.position.x=mix(-1.3,1.9,S(v*PI)));Ba(0,.3,3.2,16,['#e8d8a8','#fff'])});
await say('boss',"よっしゃ、いこか！§よっしゃ、行こか！",{f:'happy'});
}}]});

/* ── 第25章 ── */
NK.SHO({no:25,t:"おおきな てぶくろの やど§大きな手ぶくろの宿",nm:{boss:"トール",chatora:"ロキ",kijishiro:"シャールヴィ",cream:"ロスクヴァ",chashiro:"スクリューミル"},kigae:k=>{},music:MU,Q:[["だい1もん。\nみんなが とまったのは なにの\nなか？§第1問。\nみんなが泊まったのは何の\n中？",["ふね§船","てぶくろ§手ぶくろ","くつ§靴"],1,"せいかい！\nおやゆびの ところに\nかくれて ねたんだ。§正解！\n親指の所に\n隠れて寝たんだ。"],["だい2もん。\nじしんの しょうたいは？§第2問。\n地震の正体は？",["いびき","かみなり§雷","うま§馬"],0,"せいかい！\nねむる きょじんの\nいびきだったんだ。§正解！\n眠る巨人の\nいびきだったんだ。"],["だい3もん。\nトールが たたくと、きょじんは\nなんと いった？§第3問。\nトールがたたくと、巨人は\n何と言った？",["いたい！§痛い！","もう いっかい§もう一回","はっぱが おちた？§葉っぱが落ちた？"],2,"せいかい！\nぜんぜん へいきだったんだ。\nふしぎだね。§正解！\n全然平気だったんだ。\n不思議だね。"]],
R:{d:[['大','おお'],'きな　',['手','て'],'ぶくろの　',['宿','やど']],w:SHI,i:"もりで みつけた おおきな いえに とまると、よなかに じめんが ゆれた。それは きょじん スクリューミルの てぶくろで、ゆれは いびきだった。べんとうの ふくろは あかず、トールが ハンマーで 三ど たたいても、きょじんは「はっぱが おちたか？」と いうだけ。§森で見つけた大きな家に泊まると、夜中に地面が揺れた。それは巨人スクリューミルの手ぶくろで、揺れはいびきだった。弁当の袋は開かず、トールがハンマーで三度たたいても、巨人は「葉っぱが落ちたか？」と言うだけ。",s:KOTO,L:["「おおきな いえ」の いりぐちは、いえと おなじ はばだった。てぶくろの くちだから。§「大きな家」の入口は、家と同じ幅だった。手ぶくろの口だから。","2どめは「どんぐり」、3どめは「とりの なにか」が おちたと いって いる。§2度目は「どんぐり」、3度目は「鳥の何か」が落ちたと言っている。","むすんだ ふくろが あかなかった わけは、あとの しょうで わかる。§結んだ袋が開かなかった訳は、後の章で分かる。"]},G:{n:"いびきの あいまに§いびきの合間に"},P:[
{n:"もりの なかの いえ§森の中の家",async f(){
await enter('morin',[['boss',-1.7,3.3,.5,0,.66],['kijishiro',-1.1,3.7,.5,0,.56]]);
const t=Pu(B.tebu(1.25),.45,.03,2.2,1.25);
await say('boss',"おっ、ちょうど ええ いえや。\nとまらせて もらお。§おっ、ちょうどええ家や。\n泊まらせてもらお。",{f:'happy'});
await say('kijishiro',"いりぐち、おおきすぎない？§入口、大きすぎない？",{f:'wide'});
await Hi('right',[-.8,1.0,3.8],'ゆびを みぎへ うごかして、|なかに はいろう。§指を右へ動かして、|中に入ろう。',v=>{c.boss.root.position.x=-1.7+1.2*v;c.kijishiro.root.position.x=-1.1+.7*v},{sfx:'step',n:5});
sfx('soft');c.boss.on=false;c.kijishiro.on=false;await wait(.3);
await read("なかは ひろくて、ふかふか。\nすこし、けもの くさい。§中は広くて、ふかふか。\n少し、獣くさい。");
}},
{n:"じしんだ！§地震だ！",async f(){
await enter('morin',[['boss',0,2.8,0,0,.84],['chatora',-1.5,3.0,.3,0,.74],['kijishiro',1.3,3.0,-.3,0,.70],['cream',2.1,3.3,-.5,0,.62]]);
await Ta([0,1.0,3.5],3,'さわると、じめんが……！§さわると、地面が……！',async i=>{sfx('gon');for(const n of['boss','chatora','kijishiro','cream']){hop(n,.3);c[n].face('shock')}await read(br(['ご……。§ご……。','ごご……。§ごご……。','ごごごごーーっ！§ごごごごーーっ！'][i]))});
await say('chatora',"じしんや！ おくの へやへ！§地震や！奥の部屋へ！",{f:'shock'});
await say('boss',"わしが いりぐちで みはる！\n……ハンマー、ぎゅっ。§わしが入口で見張る！\n……ハンマー、ぎゅっ。",{f:'angry'});
}},
{n:"きょじんの いびき§巨人のいびき",async f(){
await enter('morik',[['chashiro',.4,2.3,0,0,1.30],['boss',-1.8,3.5,.6,0,.56]]);
c.chashiro.face('sleep');
await say('chashiro',"ごごごーー……。§ごごごーー……。",{f:'sleep'});
await say('boss',"……いびき かいな。§……いびきかいな。",{f:'wide'});
await Os([.4,1.2,3.4],1.4,'ながく おさえて、|おこして みよう。§長くおさえて、|起こしてみよう。',v=>{c.chashiro.tiltG.rotation.z=.08*S(v*20)});
await say('chashiro',"おや、トールじゃ ないか。\nおれは スクリューミル。§おや、トールじゃないか。\n俺はスクリューミル。",{f:'happy'});
await say('chashiro',"ところで、おれの てぶくろ\nしらないか？§ところで、俺の手ぶくろ\n知らないか？",{f:'wide'});
await say('boss',"……て、てぶくろ！？§……て、手ぶくろ！？",{f:'shock'});
}},
{n:"あかない べんとう§開かない弁当",async f(){
await enter('morin',[['chashiro',1.0,2.3,-.2,0,1.15],['boss',-1.2,3.0,.4,0,.74]]);
c.chashiro.face('sleep');const f=Pu(B.fukuro(1.2,'#8a6a44'),-.2,.03,3.6,1.2);
await read("べんとうの ふくろが、\nどうしても あきません。§弁当の袋が、\nどうしても開きません。");
await Ha('up',3,[-.2,.9,3.9],'ゆびを はらって、|むすびめを ほどこう！§指を払って、|結び目をほどこう！',async i=>{sfx('creak');await tween(.3,v=>f.rotation.z=.25*S(v*PI));c.boss.face(['normal','flat','angry'][i])});
await say('boss',"ぐぬぬぬ……！\nはら へった！！§ぐぬぬぬ……！\n腹減った！！",{f:'angry'});
}},
{n:"はっぱが おちた？§葉っぱが落ちた？",async f(){
await enter('morin',[['chashiro',.7,2.3,0,0,1.25],['boss',-1.4,3.1,.5,0,.74]]);
c.chashiro.face('sleep');const m=B.mjol(.95,1);add(m,-.8,.8,3.6);
await say('boss',"はらぺこで ねられるか！§腹ぺこで寝られるか！",{f:'angry'});
await Ta([.5,1.4,3.5],3,'ミョルニルで ごつん！§ミョルニルでごつん！',async i=>{sfx('clang');await tween(.3,v=>m.position.set(-.8+1.1*S(v*PI),.8+.9*S(v*PI),3.4));Ba(.4,1.7,3.0,40,['#a8d8ff','#fff']);c.chashiro.face('normal');await read(br(['スクリューミル「はっぱが|おちて きたか？」§スクリューミル「葉っぱが|落ちてきたか？」','スクリューミル「どんぐりかな」§スクリューミル「どんぐりかな」','スクリューミル「とりの なにかが|おちて きたぞ」§スクリューミル「鳥の何かが|落ちてきたぞ」'][i]));c.chashiro.face('sleep')});
await say('boss',"うそやろ……。§うそやろ……。",{f:'shock'});
await say('chashiro',"ウートガルザの しろには、\nおれより おおきいのが いるぞ。\nいばらない ことだな。§ウートガルザの城には、\n俺より大きいのがいるぞ。\nいばらないことだな。",{f:'happy'});
}}]});

/* ── 第26章 ── */
NK.SHO({no:26,t:"ウートガルザの しろ§ウートガルザの城",nm:{ginge:"ウートガルザ・ロキ",boss:"トール",chatora:"ロキ",kijishiro:"シャールヴィ",hyou:"ロギ",tare:"フギ"},kigae:k=>{HM.kigae('ginge','utga',HM.IS.utga);HM.kigae('hyou','logi',HM.IS.logi);HM.kigae('tare','hugi',HM.IS.hugi);},music:MU,Q:[["だい1もん。\nロキは なにで しょうぶした？§第1問。\nロキは何で勝負した？",["うた§歌","はやぐい§早食い","かけっこ"],1,"せいかい！\nあいての ロギは、ほねも\nおけも たべちゃった！§正解！\n相手のロギは、骨も\nおけも食べちゃった！"],["だい2もん。\nシャールヴィは なんかい\nはしった？§第2問。\nシャールヴィは何回\n走った？",["3かい§3回","1かい§1回","10かい§10回"],0,"せいかい！\n3かいとも フギに\nかてなかったんだ。§正解！\n3回ともフギに\n勝てなかったんだ。"],["だい3もん。\nしろへは どう やって\nはいった？§第3問。\n城へはどうやって\n入った？",["とびらを こわした§扉を壊した","そらから§空から","さくの すきまから§柵のすき間から"],2,"せいかい！\nとびらが おもくて\nあかなかったんだ。§正解！\n扉が重くて\n開かなかったんだ。"]],
R:{d:['ウートガルザの　',['城','しろ']],w:SHI,i:"ウートガルザの しろに ついた トールたち。とびらが あかず、さくの すきまから はいる。おうは「とくいな ことが なければ いられない」と いう。ロキは はやぐいで ロギに、シャールヴィは かけっこで フギに まけた。§ウートガルザの城に着いたトールたち。扉が開かず、柵のすき間から入る。王は「得意なことがなければいられない」と言う。ロキは早食いでロギに、シャールヴィはかけっこでフギに負けた。",s:KOTO,L:["しろの うえを みるには、くびが せなかに つくほど そらさないと いけなかった。§城の上を見るには、首が背中に付くほどそらさないといけなかった。","おうの なまえは ウートガルザ・ロキ。いたずらの ロキとは べつの ひとで ある。§王の名前はウートガルザ・ロキ。いたずらのロキとは別の人である。","ロギは「ほのお」、フギは「かんがえ」と いう いみの ことば。§ロギは「炎」、フギは「考え」という意味の言葉。"]},G:{n:"はやぐい しょうぶ§早食い勝負"},P:[
{n:"おおきすぎる しろ§大きすぎる城",async f(){
await enter('yukk',[['boss',-1.4,3.2,.4,0,.66],['chatora',-.6,3.5,.3,0,.58],['kijishiro',.1,3.6,.2,0,.54]]);
const A=[0,1,2,3,4].map(i=>{const g=new T.Group();me(new T.CylinderGeometry(.055,.055,2.3,10),'#4a5a7a',g,0,1.15,0);me(new T.ConeGeometry(.09,.24,8),'#8a9ac0',g,0,2.4,0);HM.keep(g);return Pu(g,-.05+.50*i,.03,3.1,1,i*.06)});
await say('boss',"くび いたっ！ たかすぎるやろ！§首痛っ！高すぎるやろ！",{f:'shock'});
await Hi('right',[.4,.9,3.9],'ゆびを みぎへ うごかして、|すきまを とおりぬけよう。§指を右へ動かして、|すき間を通り抜けよう。',v=>{c.boss.root.position.set(-1.4+1.6*v,0,3.2-.9*v+.5*S(v*PI));c.boss.root.scale.x=1-.35*S(v*PI);c.chatora.root.position.set(-.6+1.8*v,0,3.5-1.3*v);c.kijishiro.root.position.set(.1+1.6*v,0,3.6-1.4*v)},{sfx:'soft',n:6});
c.boss.root.scale.x=1;
await say('boss',"……おなか、つかえたわ。§……お腹、つかえたわ。",{f:'flat'});
}},
{n:"とくいな ことは？§得意なことは？",async f(){
await enter('utgB',[['ginge',0,2.3,0,0,1.15],['boss',-1.7,3.3,.5,0,.70],['chatora',1.7,3.4,-.5,0,.66]]);
await say('ginge',"おや、この おチビさんが\nトールかね？§おや、このおチビさんが\nトールかね？",{f:'flat'});
await say('boss',"チビ！？§チビ！？",{f:'angry'});
await say('ginge',"とくいな ことが ない ものは、\nここには いられないよ。§得意なことがない者は、\nここにはいられないよ。",{f:'normal'});
await say('chatora',"はやぐいなら まかせとき！§早食いなら任せとき！",{f:'happy'});
await Ta([0,1.2,3.6],1,'さわって、|しょうぶの はじまり！§さわって、|勝負の始まり！',async()=>{sfx('taiko');Ba(0,1.3,3.3,30)});
}},
{n:"ロキ たい ロギ§ロキ対ロギ",async f(){
await enter('utgB',[['chatora',-1.5,2.9,.5,0,.80],['hyou',1.5,2.9,-.5,0,.80]]);
const A=[...Array(7)].map((_,i)=>{const o=B.pan(.62);add(o,-1.0+.33*i,.03,3.5);return o});
await say('chatora',"もぐもぐもぐ！！§もぐもぐもぐ！！",{f:'happy'});
await Ta([-.6,.7,3.8],4,'ロキを おうえんしよう！|どんどん たべて！§ロキを応援しよう！|どんどん食べて！',async i=>{sfx('mochi');hop('chatora',.12);hop('hyou',.12);if(i<3)A[i].visible=false;if(i<3)A[6-i].visible=false;else A[3].visible=false;Ba(-.9+.3*i,.5,3.7,10);Ba(.9-.3*i,.5,3.7,16,['#ff6a20','#ffc040'])});
await read("まんなかで ぴったり おなじ。\nでも ロギは、ほねも おけも\nぜんぶ たべて いました。§真ん中でぴったり同じ。\nでもロギは、骨もおけも\n全部食べていました。");
await say('chatora',"おけ！？ おいしいん、それ！？§おけ！？おいしいん、それ！？",{f:'shock'});
}},
{n:"シャールヴィ たい フギ§シャールヴィ対フギ",async f(){
await enter('yukk',[['kijishiro',-2.0,3.3,.5,0,.66],['tare',-2.0,2.5,.5,0,.66]]);
await say('kijishiro',"ぼくの でばんだ！§僕の出番だ！",{f:'normal'});
for(let r=0;r<3;r++){guide(br(['1かいめ！|ゆびを みぎへ うごかして！§1回目！|指を右へ動かして！','2かいめ！ もっと はやく！§2回目！もっと速く！','3かいめ！ ぜんりょくで！§3回目！全力で！'][r]));await hiku(()=>V(0,1.0,3.6),'right',v=>{c.kijishiro.root.position.x=-2+(2.9-.4*r)*v;c.tare.root.position.x=-2+4.0*Math.min(1,v*(1.25+.3*r))},{len:.5,sp:.34,sfx:'step',n:8});Ba(2,.6,2.6,14,['#fff','#c8e0ff']);if(r<2){c.kijishiro.root.position.x=-2;c.tare.root.position.x=-2}}
await read("フギは もう ついて、\nふりかえって いました。§フギはもう着いて、\n振り返っていました。");
await say('tare',"おもったより はやかったよ。§思ったより速かったよ。",{f:'happy'});
await say('kijishiro',"はぁ、はぁ……。\nおもった しゅんかんに いるんだ。§はぁ、はぁ……。\n思った瞬間にいるんだ。",{f:'sad'});
}}]});

/* ── 第27章 ── */
NK.SHO({no:27,t:"つのの さかずきと ネコ§角の杯と猫",nm:{ginge:"ウートガルザ・ロキ",boss:"トール",lilac:"エリ",chatora:"ロキ",kijishiro:"シャールヴィ"},kigae:k=>{HM.kigae('ginge','utga',HM.IS.utga);HM.kigae('lilac','elli',HM.IS.elli);},music:MU,Q:[["だい1もん。\nトールは つのの さかずきを\nのみほせた？§第1問。\nトールは角の杯を\n飲み干せた？",["ひとくちで§一口で","三くちで§三口で","のみほせなかった§飲み干せなかった"],2,"せいかい！\n三くち のんでも、ほとんど\nへらなかったんだ。§正解！\n三口飲んでも、ほとんど\n減らなかったんだ。"],["だい2もん。\nトールは なにを もちあげようと\nした？§第2問。\nトールは何を持ち上げようと\nした？",["はいいろの ネコ§灰色の猫","いわ§岩","おしろ§お城"],0,"せいかい！\nあがったのは、あしが\n1ぽんだけ。§正解！\n上がったのは、足が\n1本だけ。"],["だい3もん。\nトールと すもうを とったのは？§第3問。\nトールとすもうを取ったのは？",["ちいさい こ§小さい子","おばあさん","クマ"],1,"せいかい！\nエリと いう なまえだよ。\nかたひざを ついちゃった。§正解！\nエリという名前だよ。\n片ひざをついちゃった。"]],
R:{d:[['角','つの'],'の　',['杯','さかずき'],'と　',['猫','ねこ']],w:SHI,i:"トールは つのの さかずきを 三くちで のみほせず、はいいろの ネコは あしを 1ぽん あげるのが せいいっぱい。さいごは おばあさんの エリに すもうで かたひざを つく。トールは すっかり しょげて しまう。§トールは角の杯を三口で飲み干せず、灰色の猫は足を1本上げるのが精いっぱい。最後はおばあさんのエリにすもうで片ひざをつく。トールはすっかりしょげてしまう。",s:KOTO,L:["おうは「ここの わかものが よく やる あそび」と いって、ネコを もちあげさせた。§王は「ここの若者がよくやる遊び」と言って、猫を持ち上げさせた。","ネコは せなかを まるめて、トールが おすほど たかく のびた。§猫は背中を丸めて、トールが押すほど高く伸びた。","しょうぶの あと、トールたちは たっぷりの ごちそうで もてなされた。§勝負の後、トールたちはたっぷりのごちそうでもてなされた。"]},G:{n:"ネコの あしを あげろ§猫の足を上げろ"},P:[
{n:"三くち しょうぶ§三口勝負",async f(){
await enter('utgB',[['boss',-.9,2.8,.3,0,.90],['ginge',1.4,2.4,-.3,0,1.0]]);
await say('ginge',"じょうずな ものは ひとくち。\nふつうは ふたくち。\n三くちは だれでも できる。§上手な者は一口。\n普通は二口。\n三口はだれでもできる。",{f:'normal'});
await say('boss',"のむのは とくいや！§飲むのは得意や！",{f:'happy'});
const t=await De(B.tsunoS(1.7),.1,.10,3.6,1.7);
for(let r=0;r<3;r++){guide(br(['ひとくちめ！|ながく おさえて！§一口目！|長くおさえて！','ふたくちめ！|もっと ながく！§二口目！|もっと長く！','三くちめ！|いきを とめて！§三口目！|息を止めて！'][r]));await osu(()=>V(0,1.1,3.7),1.0+.35*r,v=>{t.rotation.z=.45*v;c.boss.face(v>.6?'sleep':'normal')},0);sfx('plop');t.rotation.z=0;Ba(.3,1.1,3.6,10,['#58b0e0','#fff'])}
await say('boss',"ぷはぁっ！！ ……あれ？\nほとんど へってへん。§ぷはぁっ！！……あれ？\nほとんど減ってへん。",{f:'shock'});
await say('ginge',"おや、おもったより\nちいさな かみだ。§おや、思ったより\n小さな神だ。",{f:'flat'});
}},
{n:"はいいろの ネコ§灰色の猫",async f(){
await enter('utgB',[['boss',-1.9,3.0,.5,0,.78]]);
const n=Pu(B.hai9(1.35),.5,.03,2.6,1.35);
await read("のっそり。おおきな はいいろの\nネコが でて きました。§のっそり。大きな灰色の\n猫が出てきました。");
await Ta([.5,1.0,3.6],2,'まずは、なでて みよう。§まずは、なでてみよう。',async i=>{sfx('purr',1);Ba(.9,1.3,3.3,10,['#f8a8b8','#fff'])});
await say('boss',"これなら かるいもんや。§これなら軽いもんや。",{f:'happy'});
await Aw('boss',.25,3.2,0,.70);
await Hi('up',[.5,1.2,3.8],'ゆびを うえへ うごかして、|もちあげよう！§指を上へ動かして、|持ち上げよう！',v=>{n.ashi[0].position.y=.33+.30*v;n.ashi[0].rotation.z=.6*v;n.rotation.z=.05*v;c.boss.pose({alx:-2.6*v,arx:-2.6*v});c.boss.face(v>.4?'angry':'normal')},{sfx:'creak',n:6,len:.6});
await read("……あしが 1ぽん、\nあがりました。§……足が1本、\n上がりました。");
await read("ネコ「にゃあ。」§猫「にゃあ。」");
}},
{n:"おばあさんと すもう§おばあさんとすもう",async f(){
await enter('utgB',[['boss',-.8,2.9,.7,0,.86],['lilac',.8,2.9,-.7,0,.80]]);
await say('lilac',"わたしは エリ。\nおてやわらかにね。§わたしはエリ。\nお手柔らかにね。",{f:'normal'});
await say('boss',"おばあちゃん あいてに、\nほんきは だせへんで。§おばあちゃん相手に、\n本気は出せへんで。",{f:'flat'});
await Ha('right',3,[0,1.0,3.6],'ゆびを はらって、|おして みよう！§指を払って、|押してみよう！',async i=>{sfx('gon');await tween(.35,v=>{c.boss.root.position.x=-.8+.35*S(v*PI)});c.boss.face(['happy','wide','shock'][i])});
await say('boss',"う、うごかへん！！§う、動かへん！！",{f:'shock'});
await tween(.5,v=>{c.boss.root.position.y=-.18*v;c.boss.tiltG.rotation.z=.18*v});sfx('soft');
await read("トールは、かたひざを\nつきました。§トールは、片ひざを\nつきました。");
await say('lilac',"だれでも そうなるのよ。§だれでもそうなるのよ。",{f:'happy'});
}},
{n:"しょんぼり ごはん§しょんぼりご飯",async f(){
await enter('utgB',[['boss',0,2.8,0,0,.88],['chatora',-1.4,3.0,.3,0,.78],['kijishiro',1.4,3.0,-.3,0,.74]]);
await say('boss',"……ぜんぶ まけた。§……全部負けた。",{f:'sad'});
await say('chatora',"……はやぐいで おけに まけた。§……早食いでおけに負けた。",{f:'sad'});
await say('kijishiro',"……いっぽも かてなかった。§……一歩も勝てなかった。",{f:'sad'});
await Ta([0,1.0,3.5],3,'みんなを なぐさめよう。§みんなを慰めよう。',async i=>{const n=['boss','chatora','kijishiro'][i];sfx('heart',.5);c[n].face('flat');Ba([0,-1.4,1.4][i],1.1,3.2,12,['#f8a8b8','#fff'])});
await read("でも ごちそうは、\nたっぷり でました。§でもごちそうは、\nたっぷり出ました。");
await say('boss',"……うまい。§……うまい。",{f:'happy'});
}}]});

/* ── 第28章 ── */
NK.SHO({no:28,t:"たねあかし§種明かし",nm:{ginge:"ウートガルザ・ロキ",boss:"トール",chatora:"ロキ",kijishiro:"シャールヴィ"},kigae:k=>{HM.kigae('ginge','utga',HM.IS.utga);},music:MU,Q:[["だい1もん。\nつのの さかずきは どこに\nつながって いた？§第1問。\n角の杯はどこに\nつながっていた？",["うみ§海","いずみ§泉","かわ§川"],0,"せいかい！\nトールが のんだ ぶんだけ、\nうみが ひいたんだ。§正解！\nトールが飲んだ分だけ、\n海が引いたんだ。"],["だい2もん。\nはいいろの ネコの\nしょうたいは？§第2問。\n灰色の猫の\n正体は？",["フレイヤの ネコ§フレイヤの猫","せかいを かこむ ヘビ§世界を囲む蛇","オオカミ"],1,"せいかい！\nヨルムンガンドを もちあげ\nかけたんだよ。すごい！§正解！\nヨルムンガンドを持ち上げ\nかけたんだよ。すごい！"],["だい3もん。\nおばあさん エリの\nしょうたいは？§第3問。\nおばあさんエリの\n正体は？",["まほうつかい§魔法使い","きょじん§巨人","「おい」"],2,"せいかい！\nとしを とる ことには、\nだれも かてないんだね。§正解！\n年をとることには、\nだれも勝てないんだね。"]],
R:{d:[['種明','たねあ'],'かし'],w:SHI,i:"しろを でると、おうが ほんとうの ことを はなす。スクリューミルは じぶんだった。ロギは ほのお、フギは かんがえ、つのの さかずきは うみ、ネコは せかいを かこむ ヘビ、エリは「おい」だった。おこった トールが ふりむくと、しろは きえて いた。§城を出ると、王が本当のことを話す。スクリューミルは自分だった。ロギは炎、フギは考え、角の杯は海、猫は世界を囲む蛇、エリは「老い」だった。怒ったトールが振り向くと、城は消えていた。",s:KOTO,L:["トールが たたいたのは、まほうで かくされた やまだった。四角い たにが 三つ できたと いう。§トールがたたいたのは、魔法で隠された山だった。四角い谷が三つできたという。","トールが のんで うみが ひいた ことが、「しおの みちひき」の はじまりと かかれて いる。§トールが飲んで海が引いたことが、「潮の満ち引き」の始まりと書かれている。","べんとうの ふくろは、まほうの はりがねで むすばれて いた。§弁当の袋は、魔法の針金で結ばれていた。"]},G:{n:"ほんとうは だれ？§本当はだれ？"},P:[
{n:"しろの そとで§城の外で",async f(){
await enter('yukk',[['ginge',.9,2.5,-.3,0,1.08],['boss',-1.1,3.0,.4,0,.82]]);
await say('ginge',"もう しろの そとだ。\nほんとうの ことを はなそう。§もう城の外だ。\n本当のことを話そう。",{f:'normal'});
await say('ginge',"にどと しろには\nはいって ほしくない。\n……きみは、つよすぎる。§二度と城には\n入ってほしくない。\n……君は、強すぎる。",{f:'normal'});
await say('boss',"は？ ぜんぶ まけたのに？§は？全部負けたのに？",{f:'wide'});
await Os([0,1.1,3.6],1.4,'ながく おさえて、|まほうを とこう。§長くおさえて、|魔法を解こう。',v=>{if(Math.random()<.3)Ba(rnd(-1.5,1.5),rnd(.6,2.2),3,4,['#8af0e0','#c8a8f0'],.8)});
}},
{n:"ほんとうの あいて§本当の相手",async f(){
await enter('utgB',[['ginge',0,2.2,0,0,1.0]]);
await Mo([B.hono7(1.5),B.kumo9(1.2,'#e8f0ff')],'しょうぶの あいてを|しらべよう。§勝負の相手を|調べよう。',['はやぐいの ロギは「ほのお」。|だから おけまで たべたのだ。§早食いのロギは「炎」。|だからおけまで食べたのだ。','かけっこの フギは「かんがえ」。|かんがえより はやい ものは ない。§かけっこのフギは「考え」。|考えより速いものはない。'],{x:0,z:3.8,g:1.7});
await say('ginge',"ふたりとも、じつに おしかった。§二人とも、実に惜しかった。",{f:'wide'});
}},
{n:"のんだのは うみ§飲んだのは海",async f(){
await enter('numi',[['boss',-1.4,3.1,.4,0,.78],['ginge',1.6,2.7,-.4,0,.94]]);
const t=Pu(B.tsunoS(1.5),.1,.10,3.3,1.5);
await say('ginge',"つのの さきは、うみの そこに\nつながって いた。§角の先は、海の底に\nつながっていた。",{f:'normal'});
await Hi('down',[0,1.1,3.7],'ゆびを したへ うごかして、|うみを ひかせよう。§指を下へ動かして、|海を引かせよう。',v=>{if(Math.random()<.2)splash(rnd(-1.5,1.5),3,.5)},{sfx:'splash',n:5});
await say('ginge',"きみが のんだら、うみが\nひくく なったのだ！§君が飲んだら、海が\n低くなったのだ！",{f:'shock'});
await say('boss',"……どうりで しょっぱかったわ。§……道理でしょっぱかったわ。",{f:'flat'});
}},
{n:"ネコと おばあさん§猫とおばあさん",async f(){
await enter('arashiu',[['boss',-1.8,3.3,.5,0,.70]]);
const n=Pu(B.hai9(1.2),.4,.05,2.9,1.2);
await read("あの ネコは……。§あの猫は……。");
await Ta([.5,1.2,3.6],1,'ネコを さわると……！§猫をさわると……！',async()=>{sfx('gon');n.visible=false;Ba(.5,1,3,60,['#a8d890','#fff','#58c8f0'],2.6)});
const y=await De(B.yorm(.92),.5,.05,2.4,.92);
await read("せかいを ぐるりと かこむ、\nヨルムンガンドでした！§世界をぐるりと囲む、\nヨルムンガンドでした！");
await read("あしが あがった とき、みんな\nふるえあがったのです。§足が上がった時、みんな\n震え上がったのです。");
await say('boss',"ほな、おばあちゃんは？§ほな、おばあちゃんは？",{f:'wide'});
await read("エリは「おい」。だれも\nかてない あいてです。§エリは「老い」。だれも\n勝てない相手です。");
}},
{n:"きえた しろ§消えた城",async f(){
await enter('fyo',[['boss',0,2.8,0,0,.90],['chatora',-1.4,3.1,.3,0,.76],['kijishiro',1.4,3.1,-.3,0,.72]]);
await say('boss',"だましたんかーー！！§だましたんかーー！！",{f:'angry',k:'big'});
await Ha('right',1,[0,1.2,3.6],'ゆびを はらって、|ハンマーを ふりあげろ！§指を払って、|ハンマーを振り上げろ！',async()=>{sfx('whoosh');Ba(.8,1.5,3,30,['#a8d8ff','#fff'])});
await read("ふりむくと、しろは ありません。\nひろい のはらが あるだけでした。§振り向くと、城はありません。\n広い野原があるだけでした。");
await say('chatora',"けど、ほんまは めっちゃ\nすごかったんやな、わいら。§けど、ほんまはめっちゃ\nすごかったんやな、わいら。",{f:'happy'});
await say('boss',"……ネコにだけは、\nもう いっかい あいたいわ。§……猫にだけは、\nもう一回会いたいわ。",{f:'happy'});
}}]});

/* ── 第29章 ── */
NK.SHO({no:29,t:"うみへび つり§海蛇釣り",nm:{boss:"トール",chashiro:"ヒュミル",hachi:"ガングレリ"},kigae:k=>{if([0].includes(k))HM.kigae('boss','shar',HM.IS.shar);HM.kigae('chashiro','koor',HM.IS.koor);},music:MU,Q:[["だい1もん。\nトールは だれと つりに いった？§第1問。\nトールはだれと釣りに行った？",["フレイ","きょじん ヒュミル§巨人ヒュミル","ロキ"],1,"せいかい！\nわかものの すがたで\nでかけたんだ。§正解！\n若者の姿で\n出かけたんだ。"],["だい2もん。\nトールが つったのは？§第2問。\nトールが釣ったのは？",["ヨルムンガンド","サケ","クジラ"],0,"せいかい！\nうみの そこに あしを\nふんばったんだよ。§正解！\n海の底に足を\n踏ん張ったんだよ。"],["だい3もん。\nつりいとは どう なった？§第3問。\n釣り糸はどうなった？",["からまった","のびた§伸びた","ヒュミルが きった§ヒュミルが切った"],2,"せいかい！\nこわくて、ナイフで\nきっちゃったんだ。§正解！\n怖くて、ナイフで\n切っちゃったんだ。"]],
R:{d:[['海蛇釣','うみへびつ'],'り'],w:SHI,i:"くやしい トールは、わかものの すがたで きょじん ヒュミルと つりに でる。えさは うしの あたま。ヨルムンガンドが かかり、トールは ふねの そこを ふみぬいて ふんばった。だが こわがった ヒュミルが いとを きり、ヘビは うみへ もどる。§悔しいトールは、若者の姿で巨人ヒュミルと釣りに出る。餌は牛の頭。ヨルムンガンドがかかり、トールは船の底を踏み抜いて踏ん張った。だが怖がったヒュミルが糸を切り、蛇は海へ戻る。",s:KOTO,L:["この ばめんは とても にんきが あり、スウェーデンや デンマークの むかしの いしにも ほられて いる。§この場面はとても人気があり、スウェーデンやデンマークの昔の石にも彫られている。","この えほんでは えさを「おおきな パン」に かえた。§この絵本では餌を「大きなパン」に変えた。","トールは にげる ヘビに ハンマーを なげたが、ヘビは まだ いきて うみに いると スノッリは かく。§トールは逃げる蛇にハンマーを投げたが、蛇はまだ生きて海にいるとスノッリは書く。"]},G:{n:"おおものを つりあげろ§大物を釣り上げろ"},P:[
{n:"わかものの へんそう§若者の変装",async f(){
await enter('numi',[['boss',-1.0,2.9,.3,0,.80],['chashiro',1.1,2.7,-.3,0,1.0]]);
await say('boss',"つりに つれてって！§釣りに連れてって！",{f:'happy'});
await say('chashiro',"ちいさいのう。さむくて\nなきだすぞ。§小さいのう。寒くて\n泣きだすぞ。",{f:'flat'});
await say('boss',"（ちいさい いうな……！）§（小さい言うな……！）",{f:'angry',k:'omou'});
await Mo([B.pan(1.1),B.sakana('gin',.7),B.ringo(1.2)],'えさは どれに する？§餌はどれにする？',['いちばん おおきい パン！|これや！§一番大きいパン！|これや！','さかなで さかなを つるの？§魚で魚を釣るの？','それは おやつ。§それはおやつ。'],{x:0,z:3.9,g:1.15});
}},
{n:"もっと おきへ§もっと沖へ",async f(){
await enter('numi',[]);
const f=B.nfune(1.5,'#8a5a34',0);add(f,-1.2,.03,3.0);await Aw('boss',-1.2,3.0,0,.60);await Aw('chashiro',-1.2,3.0,0,.66);No(f,[['boss',.45,.34,.10],['chashiro',-.5,.34,.0]]);
await Hi('right',[0,1.0,3.9],'ゆびを みぎへ うごかして、|ふねを こごう！§指を右へ動かして、|船をこごう！',v=>{f.position.x=-1.2+1.6*v;f.rotation.z=.05*S(v*20);if(Math.random()<.15)splash(f.position.x-1,3.3,.5)},{sfx:'splash',n:8,len:.6});
await say('chashiro',"もう とまれ！ ここから さきは\nヘビの うみだ！§もう止まれ！ここから先は\n蛇の海だ！",{f:'shock'});
await say('boss',"もう ちょっとだけ。§もうちょっとだけ。",{f:'happy'});
}},
{n:"かかった！§かかった！",async f(){
await enter('arashiu',[['boss',-.9,3.0,.4,0,.86],['chashiro',-2.0,3.2,.5,0,.74]]);
const y=B.yorm(.95);add(y,1.0,-2.4,2.5);
await read("ぐぐぐぐっ！！ つりいとが\nおおきく しなりました。§ぐぐぐぐっ！！釣り糸が\n大きくしなりました。");
await Hi('up',[.5,1.3,3.7],'ゆびを うえへ うごかして、|ひっぱれーーっ！§指を上へ動かして、|引っぱれーーっ！',v=>{y.position.y=-2.4+2.45*v;c.boss.tiltG.rotation.z=.25*v;c.boss.face(v>.3?'angry':'wide')},{sfx:'splash',n:8,len:.65});
y.kuchi(1);sfx('gon');for(let i=0;i<4;i++)splash(rnd(-.5,1.8),3.1,.9);
await say('boss',"でっっかーー！！§でっっかーー！！",{f:'shock'});
await say('chashiro',"ぎゃああああ！！§ぎゃああああ！！",{f:'shock'});
}},
{n:"にらみあい§にらみ合い",async f(){
await enter('arashiu',[['boss',-.9,3.0,.5,0,.88],['chashiro',-2.0,3.2,.5,0,.74]]);
const y=B.yorm(.95,{ikari:1});add(y,1.0,.05,2.5);
await read("トールは ヘビを にらみ、\nヘビも トールを にらみました。§トールは蛇をにらみ、\n蛇もトールをにらみました。");
const m=await De(B.mjol(1.1,1),-.3,.9,3.5,1.1);
await Os([0,1.3,3.7],1.8,'ながく おさえて、|ハンマーに ちからを ためろ！§長くおさえて、|ハンマーに力をためろ！',v=>{m.position.y=.9+.7*v;m.rotation.z=-.4*v;y.kuchi(v)});
await say('boss',"いまや……！§今や……！",{f:'angry'});
sfx('kusha');Ba(.2,1.0,3.4,20,['#fff','#f4e0a0']);
await read("ぷつん。§ぷつん。");
}},
{n:"きれた いと§切れた糸",async f(){
await enter('numi',[['boss',-.9,2.9,.3,0,.86],['chashiro',1.0,2.9,-.3,0,.94]]);
await say('chashiro',"こ、こわくて……。\nいとを きって しまった。§こ、怖くて……。\n糸を切ってしまった。",{f:'sad'});
await say('boss',"なんでやねーーん！！§なんでやねーーん！！",{f:'angry',k:'big'});
sfx('splash');splash(1.0,2.9,1.3);await tween(.6,v=>{c.chashiro.root.position.y=.9*S(v*PI);c.chashiro.tiltG.rotation.z=-1.2*v});
await read("ヒュミルは うみへ、どぼーん。\nトールは あるいて かえりました。§ヒュミルは海へ、どぼーん。\nトールは歩いて帰りました。");
await Ta([0,.6,3.9],3,'うみに てを ふろう。§海に手を振ろう。',async i=>{sfx('plop');splash(-1+i,3.5,.5)});
await say('boss',"……また あおうな、ヘビ。§……また会おうな、蛇。",{f:'happy'});
}}]});

/* ── 第30章 ── */
NK.SHO({no:30,t:"フルングニルの けっとう§フルングニルの決闘",nm:{ushi:"フルングニル",boss:"トール",kuro:"オーディン",kijishiro:"シャールヴィ",mike:"フレイヤ"},kigae:k=>{},music:MU,Q:[["だい1もん。\nきょじん フルングニルの\nしんぞうは なにで できて いた？§第1問。\n巨人フルングニルの\n心臓は何でできていた？",["きん§金","いし§石","こおり§氷"],1,"せいかい！\nあたまも たても いしなんだ。§正解！\n頭も盾も石なんだ。"],["だい2もん。\nシャールヴィは フルングニルに\nなんと いった？§第2問。\nシャールヴィはフルングニルに\n何と言った？",["トールは したから くる§トールは下から来る","トールは こない§トールは来ない","にげて§逃げて"],0,"せいかい！\nだから たてを ふんで\nたっちゃったんだ。§正解！\nだから盾を踏んで\n立っちゃったんだ。"],["だい3もん。\nねんどの きょじんの しんぞうは\nだれの もの？§第3問。\n粘土の巨人の心臓は\nだれのもの？",["ひつじ§羊","クマ","めすうま§めす馬"],2,"せいかい！\nおおきいのに、こわくて\nふるえて いたんだ。§正解！\n大きいのに、怖くて\n震えていたんだ。"]],
R:{d:['フルングニルの　',['決闘','けっとう']],w:SHI2,i:"オーディンと うまで きょうそうした きょじん フルングニルは、かみがみの くにで のみすぎて いばる。トールと けっとうする ことに なった。ミョルニルと といしが くうちゅうで ぶつかり、といしは くだけ、フルングニルは たおれた。§オーディンと馬で競走した巨人フルングニルは、神々の国で飲みすぎていばる。トールと決闘することになった。ミョルニルと砥石が空中でぶつかり、砥石は砕け、フルングニルは倒れた。",s:KOTO,L:["フルングニルの うまは グルファクシ。「きんの たてがみ」の いみ。§フルングニルの馬はグルファクシ。「金のたてがみ」の意味。","くだけた といしが ちじょうに おち、せかいじゅうの といしの いしに なったと いう。§砕けた砥石が地上に落ち、世界中の砥石の石になったという。","たおれた フルングニルの あしを、3さいの むすこ マグニが ひとりで どかした。§倒れたフルングニルの足を、3歳の息子マグニが一人でどかした。"]},G:{n:"うまの きょうそう§馬の競走"},P:[
{n:"うまの じまん§馬の自慢",async f(){
await enter('iwayama',[['kuro',-1.9,3.2,.5,0,.66],['ushi',1.9,3.2,-.5,0,.70]]);
const a=Pu(B.sleip(.85),-.9,.03,2.6,.85),b=Pu(B.uma(.95,{c:'#c88a4a',m:'#ffd040'}),.9,.03,2.5,.95,.2);
await say('kuro',"わたしの スレイプニルより\nはやい うまは いない。§わたしのスレイプニルより\n速い馬はいない。",{f:'flat'});
await say('ushi',"おれの グルファクシの ほうが\nはやいわ！§俺のグルファクシの方が\n速いわ！",{f:'angry'});
await Hi('right',[0,1.0,3.9],'ゆびを みぎへ うごかして、|よーい どん！§指を右へ動かして、|よーいどん！',v=>{a.position.x=-.9+2.8*v;b.position.x=.9+.6*v;a.position.y=.03+.12*Math.abs(S(v*20));b.position.y=.03+.12*Math.abs(S(v*17))},{sfx:'step',n:10,len:.6});
await read("きが つくと、フルングニルは\nかみがみの くにの なか。§気がつくと、フルングニルは\n神々の国の中。");
}},
{n:"のみすぎ§飲みすぎ",async f(){
await enter('sal',[['ushi',0,2.6,0,0,1.0],['mike',-1.7,3.1,.4,0,.74]]);
await say('ushi',"この やかた、もって かえるぞ！\nフレイヤと シヴいがいは\nみんな しずめて やる！§この館、持って帰るぞ！\nフレイヤとシヴ以外は\nみんな沈めてやる！",{f:'happy'});
await say('mike',"……おかわり、もう おしまい。§……おかわり、もうおしまい。",{f:'flat'});
await Ta([0,1.0,3.5],3,'トールを よぼう！§トールを呼ぼう！',async i=>{sfx('taiko');Ba(1.5,1.2,3,20,['#a8d8ff','#fff'])});
await Aw('boss',1.5,3.0,-.5,.84);sfx('gon');
await say('boss',"だれや、いばっとんのは。§だれや、いばっとんのは。",{f:'angry'});
await say('ushi',"ぶ、ぶきを わすれた。\nけっとうは、また こんど。§ぶ、武器を忘れた。\n決闘は、また今度。",{f:'flat'});
}},
{n:"ねんどの すけっと§粘土の助っ人",async f(){
await enter('iwayama',[['ushi',-1.4,3.0,.4,0,.84]]);
const g=Pu(B.ishiK(1.25,'#b08a68'),.9,.03,2.3,1.25);
await read("きょじんたちは、ねんどで\nおおきな すけっとを つくりました。§巨人たちは、粘土で\n大きな助っ人を作りました。");
await Ta([.9,1.4,3.4],2,'ねんどの きょじんを|さわって みよう。§粘土の巨人を|さわってみよう。',async i=>{sfx('curl');tween(.8,v=>g.position.x=.9+.05*S(v*60));await read(br(['ぷるぷる ぷるぷる……。§ぷるぷるぷるぷる……。','しんぞうが こわがりの うまの|ものだったので、ふるえて います。§心臓が怖がりの馬の|ものだったので、震えています。'][i]))});
await say('ushi',"……だいじょうぶか、おまえ。§……大丈夫か、お前。",{f:'flat'});
}},
{n:"したから くるぞ！§下から来るぞ！",async f(){
await enter('iwayama',[['ushi',.9,2.7,-.2,0,.96],['kijishiro',-1.5,3.2,.5,0,.72]]);
const t=Pu(B.tateN(1.3,'#8a8a94','#a8a8b0'),.9,.2,3.4,1.3);
await say('kijishiro',"おーい！ トールは\nじめんの したから くるよ！§おーい！トールは\n地面の下から来るよ！",{f:'happy'});
await Hi('down',[.9,1.0,3.7],'ゆびを したへ うごかすと……。§指を下へ動かすと……。',v=>{t.position.y=.2-.17*v;t.rotation.x=-PI/2*v;c.ushi.root.position.set(.9,.10*v,2.7+.6*v)},{sfx:'gon',n:3});
await read("フルングニルは たてを ふんで、\nうえに たちました。§フルングニルは盾を踏んで、\n上に立ちました。");
await say('ushi',"これで あんしん。§これで安心。",{f:'happy'});
await say('kijishiro',"（うえは がらあき。）§（上はがら空き。）",{f:'flat'});
}},
{n:"いなずまの トール§稲妻のトール",async f(){
await enter('iwayama',[['boss',-1.5,2.9,.5,0,.90],['ushi',1.5,2.9,-.5,0,.94]]);
const m=B.mjol(1.1,1),k=NKbox9(.62,.18,.22,'#6a6a78');add(m,-1.0,1.3,3.1);add(k,1.0,1.3,3.1);
await say('boss',"いくでーーっ！！§行くでーーっ！！",{f:'angry'});
await Ha('right',1,[0,1.4,3.6],'ゆびを はらって、|ミョルニルを なげろ！§指を払って、|ミョルニルを投げろ！',async()=>{sfx('whoosh');await tween(.5,v=>{m.position.x=-1+1.0*v;m.rotation.z=-v*9;k.position.x=1-.95*v});sfx('clang');k.visible=false;Ba(0,1.5,3.2,90,['#c8c8d8','#fff','#a8d8ff'],3);await tween(.4,v=>{m.position.x=1.4*v;m.rotation.z=-v*6})});
c.ushi.face('shock');await tween(.5,v=>{c.ushi.tiltG.rotation.z=-1.1*v});sfx('gon');
await read("といしは こなごな。\nフルングニルは どしーん！§砥石は粉々。\nフルングニルはどしーん！");
await say('boss',"……いてて。なんか、あたまに\nささってへん？§……いてて。何か、頭に\n刺さってへん？",{f:'sad'});
}}]});

/* ── 第31章 ── */
NK.SHO({no:31,t:"グローアの じゅもん§グローアの呪文",nm:{boss:"トール",lilac:"グローア",cream:"マグニ",siam:"シヴ",kuro:"オーディン"},kigae:k=>{HM.kigae('lilac','norn',HM.IS.norn);HM.kigae('siam','sif',HM.IS.sif);HM.kigae('cream','shar',HM.IS.shar);},music:MU,Q:[["だい1もん。\nトールの あたまに ささったのは？§第1問。\nトールの頭に刺さったのは？",["といしの かけら§砥石のかけら","やじり§矢じり","うろこ"],0,"せいかい！\nフルングニルの といしが\nくだけた ものだよ。§正解！\nフルングニルの砥石が\n砕けたものだよ。"],["だい2もん。\nアウルヴァンディルの なにが\nほしに なった？§第2問。\nアウルヴァンディルの何が\n星になった？",["め§目","ぼうし§帽子","あしの ゆび§足の指"],2,"せいかい！\nかごから はみだして\nこおったんだ。§正解！\nかごからはみ出して\n凍ったんだ。"],["だい3もん。\nグローアは なぜ じゅもんを\nわすれた？§第3問。\nグローアはなぜ呪文を\n忘れた？",["ねむかった§眠かった","うれしすぎた","おなかが すいた§お腹がすいた"],1,"せいかい！\nおっとが かえって くると\nきいたからだよ。§正解！\n夫が帰ってくると\n聞いたからだよ。"]],
R:{d:['グローアの　',['呪文','じゅもん']],w:SHI2,i:"トールの あたまに といしの かけらが ささった。うらないしの グローアが じゅもんを となえると、いしは ぐらぐら。うれしい しらせを はやく つたえたく なった トールは、かのじょの おっとが もうすぐ かえると はなす。グローアは よろこびで じゅもんを わすれ、いしは いまも そのまま。§トールの頭に砥石のかけらが刺さった。占い師のグローアが呪文を唱えると、石はぐらぐら。うれしい知らせを早く伝えたくなったトールは、彼女の夫がもうすぐ帰ると話す。グローアは喜びで呪文を忘れ、石は今もそのまま。",s:KOTO,L:["「だから といしを ゆかに なげては いけない。トールの あたまの いしが うごくから」と かかれて いる。§「だから砥石を床に投げてはいけない。トールの頭の石が動くから」と書かれている。","「アウルヴァンディルの つまさき」が どの ほしかは、よく わかって いない。§「アウルヴァンディルのつま先」がどの星かは、よく分かっていない。","マグニは トールと きょじん ヤールンサクサの こ。なまえは「ちからづよい」の いみ。§マグニはトールと巨人ヤールンサクサの子。名前は「力強い」の意味。"]},G:{n:"じゅもんを となえよう§呪文を唱えよう"},P:[
{n:"おもい あし§重い足",async f(){
await enter('iwayama',[['boss',0,3.0,0,0,.80]]);
const r=Pu(B.iwa9(2.3,'#8a8a94'),0,.45,3.1,2.3);r.scale.set(2.6,.9,1);
await say('boss',"フルングニルの あしが、\nおもくて うごかれへん！§フルングニルの足が、\n重くて動かれへん！",{f:'shock'});
await read("だれが おしても うごきません。\nそこへ、3さいの むすこが。§だれが押しても動きません。\nそこへ、3歳の息子が。");
await Aw('cream',-1.9,3.6,.5,.44);
await say('cream',"とうちゃん、どいて。§父ちゃん、どいて。",{f:'normal'});
await Hi('up',[0,.9,3.9],'ゆびを うえへ うごかして、|あしを もちあげよう！§指を上へ動かして、|足を持ち上げよう！',v=>{r.position.y=.45+2.2*v;r.position.x=2.0*v},{sfx:'creak',n:4});
await say('cream',"ひょい。§ひょい。",{f:'happy'});
await say('boss',"……まけた きぶん。§……負けた気分。",{f:'wide'});
}},
{n:"ずきずき§ずきずき",async f(){
await enter('sal',[['boss',0,2.7,0,0,.92],['siam',-1.6,3.0,.4,0,.78]]);
const k=NKbox9(.20,.26,.16,'#6a6a78');add(k,0,1.55,2.9);
await say('siam',"あたまに いしが\nささってるわ！§頭に石が\n刺さってるわ！",{f:'sad'});
await say('boss',"くしゃみ したら ひびくねん。§くしゃみしたら響くねん。",{f:'flat'});
await Ta([0,1.5,3.3],3,'そっと さわって みよう。§そっとさわってみよう。',async i=>{sfx('tile',2);c.boss.face(['sad','shock','angry'][i]);tween(.3,v=>k.rotation.z=.1*S(v*PI*2))});
await say('siam',"うらないしの グローアを\nよびましょう。§占い師のグローアを\n呼びましょう。",{f:'normal'});
}},
{n:"ぐらぐら§ぐらぐら",async f(){
await enter('saly',[['boss',-.7,2.8,.2,0,.88],['lilac',1.1,2.8,-.3,0,.84]]);
const k=NKbox9(.20,.26,.16,'#6a6a78');add(k,-.7,1.52,3.0);
await say('lilac',"いしよ いしよ、\nぐらり ぐらぐら、ぬけておゆき。§石よ石よ、\nぐらりぐらぐら、抜けておゆき。",{f:'normal'});
await Os([-.3,1.3,3.5],2.0,'ながく おさえて、|じゅもんを となえよう。§長くおさえて、|呪文を唱えよう。',v=>{k.rotation.z=.25*S(v*40)*v;k.position.y=1.52+.10*v;if(Math.random()<.2)Ba(-.7,1.7,3.2,4,['#c8a8f0','#fff'],.7)});
await say('boss',"おっ！ ぬけそうや！！\nおおきに！ おれい せな！§おっ！抜けそうや！！\nおおきに！お礼せな！",{f:'happy'});
}},
{n:"つまさきの ほし§つま先の星",async f(){
await enter('auro',[['boss',-1.1,2.9,.3,0,.84],['lilac',1.1,2.9,-.3,0,.82]]);
await say('boss',"あんたの だんなさん、\nわしが かごで はこんで、\nこおりの かわ わたったで！§あんたの旦那さん、\nわしがかごで運んで、\n氷の川渡ったで！",{f:'happy'});
await say('boss',"はみだした あしの ゆびが\nこおったから、ほしに したわ。§はみ出した足の指が\n凍ったから、星にしたわ。",{f:'normal'});
const s=B.hoshi9(.26);add(s,0,2.7,2.0);
await Ha('up',1,[0,1.6,3.5],'ゆびを うえへ はらって、|そらへ なげよう！§指を上へ払って、|空へ投げよう！',async()=>{sfx('whoosh');s.tomosu(1);Ba(0,2.8,2.2,60);sfx('chime')});
await say('lilac',"……あしの、ゆび？§……足の、指？",{f:'wide'});
await say('boss',"もうすぐ かえって くるで！§もうすぐ帰ってくるで！",{f:'happy'});
}},
{n:"わすれちゃった§忘れちゃった",async f(){
await enter('saly',[['boss',-.8,2.8,.2,0,.88],['lilac',1.0,2.8,-.3,0,.86]]);
const k=NKbox9(.20,.26,.16,'#6a6a78');add(k,-.8,1.52,3.0);
await say('lilac',"かえって くる！？\nうれしい！ うれしい！§帰ってくる！？\nうれしい！うれしい！",{f:'happy'});
await Ta([1.0,1.0,3.5],3,'いっしょに よろこぼう！§一緒に喜ぼう！',async i=>{sfx('sparkle');hop('lilac',.35);Ba(1,1.2,3.2,20,['#f8a8b8','#ffe27a','#fff'])});
await say('lilac',"……あれ。じゅもん、\nわすれちゃった。§……あれ。呪文、\n忘れちゃった。",{f:'shock'});
await say('boss',"えええーーっ！？§えええーーっ！？",{f:'shock'});
await read("いしは いまも、トールの あたまに\nささった ままです。§石は今も、トールの頭に\n刺さったままです。");
await say('boss',"……おしゃべりは、\nおわってからに しよ。§……おしゃべりは、\n終わってからにしよ。",{f:'flat'});
}}]});

/* ── 第32章 ── */
NK.SHO({no:32,t:"ゲイルロズの やかた§ゲイルロズの館",nm:{ushi:"ゲイルロズ",boss:"トール",chatora:"ロキ",lilac:"グリーズ",kijishiro:"シャールヴィ"},kigae:k=>{HM.kigae('ushi','surt',HM.IS.surt);HM.kigae('lilac','elli',HM.IS.elli);},music:MU,Q:[["だい1もん。\nロキは なにに なって\nつかまった？§第1問。\nロキは何になって\n捕まった？",["サケ","タカ","ハエ"],1,"せいかい！\nまどから のぞいて いたら\nつかまったんだ。§正解！\n窓からのぞいていたら\n捕まったんだ。"],["だい2もん。\nグリーズが かして くれたのは？§第2問。\nグリーズが貸してくれたのは？",["ふねと かさ§船と傘","りんごと パン§りんごとパン","つえと てぶくろと おび§杖と手ぶくろと帯"],2,"せいかい！\nハンマーを おいて きた トールを\nたすけたんだ。§正解！\nハンマーを置いてきたトールを\n助けたんだ。"],["だい3もん。\nゲイルロズは なにを なげた？§第3問。\nゲイルロズは何を投げた？",["あかい てつの かたまり§赤い鉄のかたまり","ゆきだま§雪玉","さかな§魚"],0,"せいかい！\nトールは てつの てぶくろで\nうけとめたんだ。§正解！\nトールは鉄の手ぶくろで\n受け止めたんだ。"]],
R:{d:['ゲイルロズの　',['館','やかた']],w:SHI2,i:"タカに なって とんで いた ロキが、ゲイルロズに つかまる。たすかる ために「トールを ハンマーなしで つれて くる」と やくそくした。やさしい きょじん グリーズの つえ、ちからの おび、てつの てぶくろで、トールは かわを わたり、あかい てつを なげかえす。§タカになって飛んでいたロキが、ゲイルロズに捕まる。助かるために「トールをハンマーなしで連れてくる」と約束した。優しい巨人グリーズの杖、力の帯、鉄の手ぶくろで、トールは川を渡り、赤い鉄を投げ返す。",s:KOTO,L:["かわで トールが つかまった きは ナナカマド。「ナナカマドは トールの すくい」と いう ことわざが できた。§川でトールがつかまった木はナナカマド。「ナナカマドはトールの救い」ということわざができた。","ロキは 三かげつ、はこに とじこめられて いた。§ロキは三か月、箱に閉じこめられていた。","グリーズは、オーディンの むすこ ヴィーザルの おかあさんで ある。§グリーズは、オーディンの息子ヴィーザルのお母さんである。"]},G:{n:"ひのたまを はねかえせ§火の玉をはね返せ"},P:[
{n:"つかまった タカ§捕まったタカ",async f(){
await enter('saly',[['ushi',1.0,2.6,-.3,0,1.0]]);
const t=Pu(B.taka(1.1),-1.1,.03,3.2,1.1);
await say('ushi',"この タカの め、あやしいぞ。\nしゃべるまで はこの なかだ。§このタカの目、怪しいぞ。\nしゃべるまで箱の中だ。",{f:'flat'});
await Ta([-1.1,.7,3.6],3,'はこを こんこん。§箱をこんこん。',async i=>{sfx('tile',3);await read(br(['1かげつめ。「……ピー。」§1か月目。「……ピー。」','2かげつめ。「ピ、ピー……。」§2か月目。「ピ、ピー……。」','3かげつめ。「はら へった！！」§3か月目。「腹減った！！」'][i]))});
t.visible=false;Ba(-1.1,.8,3.3,40,['#a0f060','#fff']);await Aw('chatora',-1.1,3.1,.3,.80);
await say('chatora',"わ、わかった！ トールを\nハンマーなしで つれて くる！§わ、分かった！トールを\nハンマーなしで連れてくる！",{f:'sad'});
}},
{n:"やさしい グリーズ§優しいグリーズ",async f(){
await enter('morin',[['boss',-1.1,2.9,.3,0,.84],['lilac',1.1,2.8,-.3,0,.84]]);
await say('lilac',"ハンマーも もたずに いくの？\nゲイルロズは ずるい きょじんだよ。§ハンマーも持たずに行くの？\nゲイルロズはずるい巨人だよ。",{f:'normal'});
await Mo([new T.Group().add(B.yariN(.80)),new T.Group().add(B.tebu(.30,'#9a9aa8')),B.himo8(1.1)],'グリーズの どうぐを|かりよう。§グリーズの道具を|借りよう。',['じょうぶな つえ。|かわを わたる ときに。§丈夫な杖。|川を渡る時に。','てつの てぶくろ。|あつい ものも へいき！§鉄の手ぶくろ。|熱い物も平気！','ちからの おび。|ちからが 2ばい！§力の帯。|力が2倍！'],{x:-.1,z:3.8,g:1.2});
await say('boss',"おばちゃん、おおきに！§おばちゃん、おおきに！",{f:'happy'});
}},
{n:"あふれる かわ§あふれる川",async f(){
await enter('numi',[['boss',-1.5,3.0,.5,0,.82],['chatora',-2.1,3.4,.5,0,.56]]);
await read("かわの みずが、どんどん\nふえて きます！§川の水が、どんどん\n増えてきます！");
await say('chatora',"おびに つかまっとくわ！§帯につかまっとくわ！",{f:'shock'});
const k=Pu(B.ki8(.8,['#e05040','#4a8a3a','#6aa04a']),2.0,.03,2.6,.8);
await Hi('right',[0,1.0,3.8],'ゆびを みぎへ うごかして、|かわを わたろう！§指を右へ動かして、|川を渡ろう！',v=>{c.boss.root.position.x=-1.5+2.9*v;c.chatora.root.position.x=-2.1+2.9*v;c.boss.root.position.y=-.25*S(v*PI);if(Math.random()<.25)splash(c.boss.root.position.x-.4,3.3,.7)},{sfx:'splash',n:8,len:.6});
await say('boss',"ナナカマドの きに\nつかまって、セーフ！§ナナカマドの木に\nつかまって、セーフ！",{f:'happy'});
}},
{n:"もちあがる いす§持ち上がる椅子",async f(){
await enter('saly',[['boss',0,2.8,0,0,.88]]);
const k=new T.Group();me(NK.box(.9,.5,.6),'#7a4a2a',k,0,.25,0);HM.keep(k);add(k,0,.03,2.7);c.boss.root.position.y=.52;
await read("すわった いすが、てんじょうへ\nもちあがりました！§座った椅子が、天井へ\n持ち上がりました！");
await tween(.8,v=>{k.position.y=.03+1.0*v;c.boss.root.position.y=.52+1.0*v});c.boss.face('shock');
await Hi('down',[0,1.6,3.6],'ゆびを したへ うごかして、|つえで てんじょうを おそう！§指を下へ動かして、|杖で天井を押そう！',v=>{k.position.y=1.03-1.0*v;c.boss.root.position.y=1.52-1.0*v},{sfx:'creak',n:5});
sfx('gon');
await read("したから「ぎゃっ」と\nふたりぶんの こえが しました。§下から「ぎゃっ」と\n二人分の声がしました。");
}},
{n:"あつい キャッチボール§熱いキャッチボール",async f(){
await enter('saly',[['ushi',1.5,2.7,-.5,0,.96],['boss',-1.5,2.9,.5,0,.88]]);
const f=new T.Group();me(new T.SphereGeometry(.17,20,16),new T.MeshBasicMaterial({color:'#ff6a30',toneMapped:false}),f);{const w=NK.glow('#ffb050',1.2,.7);f.add(w)}HM.keep(f);add(f,1.1,1.2,3.2);
await say('ushi',"これを うけて みろ！\nまっかな てつだ！§これを受けてみろ！\n真っ赤な鉄だ！",{f:'angry'});
await Ha('left',1,[0,1.3,3.7],'ゆびを ひだりへ はらうと、|とんで くる！§指を左へ払うと、|飛んでくる！',async()=>{sfx('whoosh');await tween(.5,v=>f.position.set(1.1-2.2*v,1.2+.5*S(v*PI),3.2));sfx('clang');Ba(-1.1,1.1,3.3,24,['#ffb050','#fff'])});
await say('boss',"てつの てぶくろ、ええわあ。§鉄の手ぶくろ、ええわあ。",{f:'happy'});
await Ha('right',1,[0,1.3,3.7],'ゆびを みぎへ はらって、|なげかえせ！！§指を右へ払って、|投げ返せ！！',async()=>{sfx('whoosh');await tween(.4,v=>f.position.set(-1.1+2.4*v,1.2+.5*S(v*PI),3.2));sfx('gon');f.visible=false;Ba(1.4,1.1,3.2,90,['#ff6a20','#ffc040','#fff'],3)});
await say('ushi',"まいったーー！！§参ったーー！！",{f:'shock'});
await say('boss',"ハンマーが なくても、\nともだちが おったら へいきや。§ハンマーがなくても、\n友達がおったら平気や。",{f:'happy'});
}}]});
}
