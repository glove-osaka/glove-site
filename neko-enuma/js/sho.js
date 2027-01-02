/* エヌマ・エリシュ 第1幕 */
'use strict';
{
const T=THREE,{wait,tween,until,shot,mix,rnd,clamp}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,H=NK.H,HM=NK.HM,{X,B,enter,read,guide,lookAll,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu,put}=H,keepW=o=>{o.userData.keep=1;return o},{say,HC}=HM,q=NK.kj,t=NK.t,me=NK.me,mt=NK.mt,U=NK.ui;const MU={oshie:'orgel',hajime9:'mizu9',apsu9:'mizu9',kamiya:'kodai',kamiyayo:'yami9',tiaumi:'yami9',arashiu:'kyojin',hoshi10:'yoru7',heiya9:'daichi',kawag:'daichi',koji:'babi',babi:'babi',babiyo:'babi',shoko:'kodai',suna9:'kodai',london:'orgel'};let c;HM.onset(()=>{c=H.c});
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
const KOTO='これは「ほんとうに あった はなし」では なく、むかしの ひとが つたえた しんわです。せりふは つくりました。§これは「本当にあった話」ではなく、昔の人が伝えた神話です。せりふは作りました。',SHI='むかしの し「エヌマ・エリシュ」§昔の詩『エヌマ・エリシュ』',SHI2='バビロンの おまつりの きろく§バビロンの祭りの記録',SHI3='はっくつと けんきゅうの きろく§発掘と研究の記録',KOTO2='むかし ほんとうに あった ことを もとに しました。せりふと、こまかい ところは つくりました。§昔、本当にあったことを元にしました。せりふと、細かい所は作りました。';
/* 短く書くための関数。文の | は改行 */
const br=s=>s.replaceAll('|','\n'),PV=p=>typeof p==='function'?p:()=>V(...p),ato=(s,a,b)=>{const[x,y]=br(s).split('§');return x+'\n（あと {n}'+a+'）§'+(y||x)+'\n（あと{n}'+b+'）'};
const Hi=async(d,p,m,f,o={})=>{guide(br(m));await hiku(PV(p),d,f,{len:.42,sp:.34,sfx:'ting',n:6,...o})},Ha=async(d,n,p,m,f)=>{guide(br(m));await harau0(PV(p),d,n,f)},Ta=(p,n,m,f)=>tap8(PV(p),n,n>1?ato(m,'かい','回'):br(m),[],f),Os=async(p,s,m,f)=>{guide(br(m));await osu(PV(p),s,f,0)};
const Mo=(O,m,F,o)=>mono8(O,ato(m,'つ','つ'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),{g:1.3,...o}),Ka=(T8,m,F,o)=>fuda8(T8,ato(m,'まい','枚'),F.map(x=>typeof x==='string'?()=>read(br(x)):x),o),De=async(o,x,y,z,s=1)=>{await mado(o,x,y,z,s);return o},Pu=(o,x,y,z,s=1,d=0)=>deru(o,x,y,z,s,d),Ba=(x,y,z,n=30,C=HC,p=1.9)=>burst(x,y,z,n,C,p),Yu=(o,y,a=.05,v=1.8)=>B.fx.push((dt,tt)=>o.position.y=(o.y9??y)+a*S(tt*v)),Aw=arawareru,L9=(k,bg,d=1)=>B.light(bg?{...B.LT[k],bg}:B.LT[k],d);
const Uk=(n,y)=>{c[n].blob.visible=false;B.fx.push((dt,tt)=>{if(c[n].on)c[n].root.position.y=y+.05*S(tt*1.6)})},No=(o,L)=>{L.forEach(([n])=>c[n].blob.visible=false);B.fx.push(()=>L.forEach(([n,x,y,z=0])=>{if(c[n].on)c[n].root.position.set(o.position.x+x,o.position.y+y,o.position.z+z)}))};
const NKbox9=(w,h,d,k)=>{const g=new T.Group();me(NK.box(w,h,d),k,g,0,h/2,0);return HM.keep(g)};
const P8=(...f)=>{const g=new T.Group();f.forEach(([o,x,y,z=0])=>{o.position.set(x,y,z);g.add(o)});return HM.keep(g)};
/* ── 第1章 ── */
NK.SHO({no:1,t:"なまえの ない せかい§名前のない世界",nm:{},kigae:k=>{},music:MU,Q:[["だい1もん。\n「エヌマ・エリシュ」は\nどんな いみ？§第1問。\n「エヌマ・エリシュ」は\nどんな意味？",["「うえの ほうに…」§「上の方に…」","「ねこの くに」§「猫の国」","「さいごの ひ」§「最後の日」"],0,"せいかい！\nしの はじまりの ことばが、\nそのまま だいめいに なったよ。§正解！\n詩の始まりの言葉が、\nそのまま題名になったよ。"],["だい2もん。\nこの しは、なにに\nかかれて いた？§第2問。\nこの詩は、何に\n書かれていた？",["かみ§紙","ねんどの 板§粘土の板","きの は§木の葉"],1,"せいかい！\nやわらかい ねんどに、\nアシの ペンで かいたんだ。§正解！\n柔らかい粘土に、\nアシのペンで書いたんだ。"],["だい3もん。\nさいしょに あった ものは？§第3問。\n最初にあったものは？",["ふたつの みず§二つの水","おおきな き§大きな木","たいよう§太陽"],0,"せいかい！\nしおからく ない みずと、\nしおからい うみだよ。§正解！\nしょっぱくない水と、\nしょっぱい海だよ。"]],
R:{d:[['名前','なまえ'],'の　ない'],w:SHI,i:"そらも だいちも、まだ なまえが なかった とき。あったのは、まみずの アプスと、うみの ティアマト、ふたつの みずだけだった。§空も大地も、まだ名前がなかった時。あったのは、真水のアプスと、海のティアマト、二つの水だけだった。",s:KOTO,L:["「エヌマ・エリシュ」は アッカドごで「うえの ほうに…とき」と いう いみ。しの はじまりの ことばだ。§「エヌマ・エリシュ」はアッカド語で「上の方に…時」という意味。詩の始まりの言葉だ。","7まいの ねんど板に、ぜんぶで 1000ぎょうほど かかれて いる。§7枚の粘土板に、全部で1000行ほど書かれている。","むかしの バビロニア（いまの イラクの あたり）の し。つくられた じきは、3000ねんほど まえと みる ひとが おおいが、いけんが わかれて いる。§昔のバビロニア（今のイラクの辺り）の詩。作られた時期は、3000年ほど前と見る人が多いが、意見が分かれている。","「なまえが ない」のは「まだ ない」のと おなじ。むかしの ひとは、そう かんがえた。§「名前がない」のは「まだない」のと同じ。昔の人は、そう考えた。"]},G:{n:"ねんど板を よもう§粘土板を読もう"},P:[
{n:"ねんどの ほん§粘土の本",async f(){
await enter('shoko',[['sabi',0,2.8,0,0,.88]]);
await say('sabi',"よう きたのう。\nわしは この まちの 書記。\nじを かく しごとじゃ。§よう来たのう。\nわしはこの町の書記。\n字を書く仕事じゃ。",{f:'happy'});
await say('sabi',"この くにでは、かみの かわりに、\nやわらかい ねんどに\nじを かくのじゃ。§この国では、紙の代わりに、\n柔らかい粘土に\n字を書くのじゃ。",{f:'normal'});
const n=await De(B.nendo(1.5),0,.03,4.0,1.5),p=B.ashiP(1.1);add(p,.5,.9,4.3);
await Ta([0,.7,4.2],3,'ねんどを さわって、|アシの ペンで じを かこう！§粘土をさわって、|アシのペンで字を書こう！',async i=>{await tween(.25,v=>{p.position.set(.5-.5*S(v*PI)-.1*i,.9-.35*S(v*PI),4.3)});sfx('tick',i*3);Ba(.1-.2*i,.7,4.25,14,['#e8c89a','#fff'])});
await say('sabi',"みっかどの みたいな あしあとじゃが、\nちゃんと じなのじゃ。§三日月の足あとみたいじゃが、\nちゃんと字なのじゃ。",{f:'flat'});
await say('sabi',"きょうは、せかいの はじまりの しを、\nよんで きかせよう。§今日は、世界の始まりの詩を、\n読んで聞かせよう。",{f:'happy'});
}},
{n:"うえの ほうに…§上の方に…",async f(){
await enter('hajime9',[]);
await maki8('うえの ほうに…\nエヌマ・エリシュ§上の方に…\nエヌマ・エリシュ',2.1,'ゆびを みぎへ うごかして、\nしの はじまりを ひらこう。§指を右へ動かして、\n詩の始まりを開こう。');
await read("うえの ほうに、\nそらと いう なまえは まだ なく、§上の方に、\n空という名前はまだなく、");
await read("したの ほうに、\nだいちと いう なまえも\nまだ なかった とき……。§下の方に、\n大地という名前も\nまだなかった時……。");
await ten8([V(0,3.1,2.4),V(-1.6,1.5,3),V(1.6,1.5,3)],ato('ほしの しるしを さわって、|しらべよう。§星のしるしをさわって、|調べよう。','かしょ','か所'),async(p,i)=>{sfx('soft');Ba(p.p.x,p.p.y,p.p.z,10);await read(br(['そらは？ ……まだ、ない。§空は？……まだ、ない。','くさはらは？ ……まだ、ない。§草原は？……まだ、ない。','かみさまは？|……ひとりも、いない。§神様は？|……一人も、いない。'][p.i]))});
}},
{n:"あまい みず アプス§真水のアプス",async f(){
await enter('hajime9',[['kuro',0,2.8,0,0,.90]]);
const u=Pu(B.uzu2(1,['#58d0c0','#8af0e0','#3aa8a0']),0,.3,4.0,1.2);
await read("でも、みずが ありました。\nふたつの みずです。§でも、水がありました。\n二つの水です。");
await say('kuro',"……わたしは アプス。\nちの したの、まみず。§……わたしはアプス。\n地の下の、真水。",{f:'normal'});
await say('kuro',"いずみの みず。いどの みず。\nのんでも しおからく ない。\n……しずかなのが、すきだ。§泉の水。井戸の水。\n飲んでもしょっぱくない。\n……静かなのが、好きだ。",{f:'flat'});
await Ta([0,.7,4.1],2,'まみずを そっと|さわろう。§真水をそっと|さわろう。',async i=>{splash(0,4.2,.7);sfx('soft');await wait(.3)});
}},
{n:"しおからい うみ ティアマト§海のティアマト",async f(){
await enter('hajime9',[['mike',0,2.8,0,0,.90]]);
const u=Pu(B.uzu2(1,['#3a6ac0','#6a9af0','#a8c8ff']),0,.3,4.0,1.2);
await say('mike',"わたしは ティアマト。\nしおからい、おおきな うみ。§わたしはティアマト。\nしょっぱい、大きな海。",{f:'happy'});
await say('mike',"とても、とても ひろいのよ。\nでも まだ、だれも いないの。§とても、とても広いのよ。\nでもまだ、だれもいないの。",{f:'normal'});
await Ha('right',2,[0,1.0,4.0],'ゆびを みぎへ はらって、|なみを おこそう！§指を右へ払って、|波を起こそう！',async i=>{sfx('splash');splash(-1+2*i,4.0,1.1);await tween(.5,v=>c.mike.root.position.y=.18*S(v*PI));});
await say('mike',"ふふ。くすぐったい。§ふふ。くすぐったい。",{f:'happy'});
}},
{n:"なまえを つけると§名前を付けると",async f(){
await enter('hajime9',[['kuro',-1.1,2.9,.3,0,.84],['mike',1.1,2.9,-.3,0,.84]]);
await read("むかしの ひとは、こう かんがえました。\nなまえが つくと、\nその ものが うまれるのだと。§昔の人は、こう考えました。\n名前が付くと、\nその物が生まれるのだと。");
await Ka(['そら§空','だいち§大地','ほし§星','かわ§川'],'なまえの ふだを さわろう。§名前の札をさわろう。',['そら。|まだ だれも よんで いません。§空。|まだだれも呼んでいません。','だいち。|これも まだ。§大地。|これもまだ。','ほし。|ずっと あとの おはなし。§星。|ずっと後のお話。','かわ。|だれが つくるのでしょう？§川。|だれが作るのでしょう？']);
await say('kuro',"……あるのは、わたしと。§……あるのは、わたしと。",{f:'normal'});
await say('mike',"わたしだけ。§わたしだけ。",{f:'happy'});
await read("この ふたつの みずから、\nせかいの すべてが はじまります。§この二つの水から、\n世界のすべてが始まります。");
}}]});

/* ── 第2章 ── */
NK.SHO({no:2,t:"かみがみの はじまり§神々の始まり",nm:{abi:"ラフム",koge:"ラハム",gin:"アンシャル",siam:"キシャル"},kigae:k=>{},music:MU,Q:[["だい1もん。\nかみさまは、どこから\nうまれた？§第1問。\n神様は、どこから\n生まれた？",["ふたつの みずの なか§二つの水の中","くもの うえ§雲の上","たまご§卵"],0,"せいかい！\nみずが まざりあって、\nその なかに うまれたんだ。§正解！\n水が混ざり合って、\nその中に生まれたんだ。"],["だい2もん。\nさいしょに うまれた ふたりは？§第2問。\n最初に生まれた二人は？",["アヌと エア§アヌとエア","ラフムと ラハム§ラフムとラハム","マルドゥクと キング§マルドゥクとキング"],1,"せいかい！\nなまえが にて いるけど、\nまちがえないでね。§正解！\n名前が似ているけど、\n間違えないでね。"],["だい3もん。\nいちばん ちえの ある\nかみさまは？§第3問。\n一番知恵のある\n神様は？",["アプス","キシャル","エア"],2,"せいかい！\nおじいさんの アンシャルよりも\nつよくて かしこいんだ。§正解！\nおじいさんのアンシャルよりも\n強くて賢いんだ。"]],
R:{d:[['神々','かみがみ'],'の　はじまり'],w:SHI,i:"アプスと ティアマトの みずが まざりあい、ラフムと ラハム、アンシャルと キシャルが うまれた。アンシャルの こが そらの アヌ、アヌの こが ちえの かみ エアである。§アプスとティアマトの水が混ざり合い、ラフムとラハム、アンシャルとキシャルが生まれた。アンシャルの子が空のアヌ、アヌの子が知恵の神エアである。",s:KOTO,L:["エアは、もっと むかしの シュメールの ひとたちに「エンキ」と よばれて いた。しでは「ヌディンムド」とも いう。§エアは、もっと昔のシュメールの人たちに「エンキ」と呼ばれていた。詩では「ヌディンムド」ともいう。","アンシャルは「てんの すべて」、キシャルは「ちの すべて」と いう いみ。§アンシャルは「天のすべて」、キシャルは「地のすべて」という意味。","いまの イラクでは、かわの みずが うみに ながれこむ。ふたつの みずが まざる ようすが、もとに なったのかも しれない。§今のイラクでは、川の水が海に流れこむ。二つの水が混ざる様子が、元になったのかもしれない。"]},G:{n:"みずを まぜよう§水をまぜよう"},P:[
{n:"まざりあう みず§混ざり合う水",async f(){
await enter('hajime9',[['kuro',-1.7,2.8,.3,0,.80],['mike',1.7,2.8,-.3,0,.80]]);
const a=Pu(B.uzu2(1,['#58d0c0','#8af0e0']),-1.5,.4,4.0,1.1),b=Pu(B.uzu2(1,['#3a6ac0','#6a9af0']),1.5,.4,4.0,1.1);await wait(.4);
await Hi('right',[0,.9,4.1],'ゆびを みぎへ うごかして、|ふたつの みずを まぜよう！§指を右へ動かして、|二つの水をまぜよう！',v=>{a.position.x=-1.5*(1-v);b.position.x=1.5*(1-v);a.rotation.z=b.rotation.z=.3*v},{sfx:'splash',n:3});
a.visible=b.visible=false;const d=Pu(B.uzu2(1,['#58d0c0','#6a9af0','#c8fff4','#fff']),0,.3,4.0,1.5);Ba(0,1,4.1,50,['#8af0e0','#a8c8ff','#fff']);sfx('chime');
await say('kuro',"……まざった。§……混ざった。",{f:'happy'});
await say('mike',"ひとつに なったわ。\nなにかが はじまる きが する。§一つになったわ。\n何かが始まる気がする。",{f:'happy'});
}},
{n:"さいしょの ふたり§最初の二人",async f(){
await enter('hajime9',[]);
await read("まざった みずの なかで、\nなにかが うごきました。§混ざった水の中で、\n何かが動きました。");
const u=Pu(B.uzu2(1,['#58d0c0','#6a9af0','#fff']),0,.2,3.2,1.4);
await Os([0,.9,3.5],1.8,'みずを ながく おさえて、|かみさまを よぼう！§水を長くおさえて、|神様を呼ぼう！',v=>{u.scale.setScalar(1.4+.7*v)});
sfx('chime');Ba(0,1.1,3.3,60,['#c8fff4','#fff','#ffe27a']);kesu(u);await Promise.all([Aw('abi',-.8,2.8,.2,.86),Aw('koge',.8,2.8,-.2,.84)]);
await say('abi',"おれは ラフム！\n……なまえが ある！§おれはラフム！\n……名前がある！",{f:'wide'});
await say('koge',"わたしは ラハム。\nはじめまして、せかい。§わたしはラハム。\n初めまして、世界。",{f:'happy'});
await read("なまえが つき、\nはじめての かみさまが うまれました。§名前が付き、\n初めての神様が生まれました。");
}},
{n:"つぎの ふたり§次の二人",async f(){
await enter('hajime9',[['abi',-2.0,3.1,.4,0,.66],['koge',2.0,3.1,-.4,0,.66]]);
await read("なんねんも、なんねんも たって……。§何年も、何年もたって……。");
await Hi('right',[0,1.0,4.0],'ゆびを みぎへ うごかして、|としを すすめよう。§指を右へ動かして、|年を進めよう。',v=>L9('hajm',v<.5?'#0c2034':'#143a5a',.05),{sfx:'ting',n:6});
await Promise.all([Aw('gin',-.8,2.7,.2,.88),Aw('siam',.8,2.7,-.2,.86)]);Ba(0,1.2,3,40);sfx('chime');
await say('gin',"わたしは アンシャル。\nラフムたちよりも\nおおきく なったぞ。§わたしはアンシャル。\nラフムたちよりも\n大きくなったぞ。",{f:'happy'});
await say('siam',"わたしは キシャルよ。\nせいくらべ する？§わたしはキシャルよ。\n背くらべする？",{f:'happy'});
await say('abi',"……もう ぬかれた。§……もう抜かれた。",{f:'flat'});
}},
{n:"そらの アヌ、ちえの エア§空のアヌ、知恵のエア",async f(){
await enter('hajime9',[['gin',0,3.0,0,0,.72]]);
await say('gin',"むすこが うまれた！\nなまえは アヌじゃ！§息子が生まれた！\n名前はアヌじゃ！",{f:'happy'});
await Aw('kinme',-1.1,2.7,.2,.86);sfx('ting',4);
await say('kinme',"そらの アヌだ。\nちちうえに そっくりだろう。§空のアヌだ。\n父上にそっくりだろう。",{f:'happy'});
await Ta([1.1,.9,3.2],1,'ひかりを さわって、|つぎの かみさまを よぼう！§光をさわって、|次の神様を呼ぼう！',async()=>{sfx('sparkle');Ba(1.1,1,3.1,40,['#8ac0e8','#fff','#ffe27a']);await Aw('hachi',1.1,2.7,-.2,.86)});
await say('hachi',"エアです。\nかんがえるのが すきです。§エアです。\n考えるのが好きです。",{f:'normal'});
await say('hachi',"……いま、みなさんの\nおなかが なる かずを\nかぞえて いました。§……今、みなさんの\nおなかが鳴る数を\n数えていました。",{f:'flat'});
await say('kinme',"かしこいのか、\nへんなのか。§賢いのか、\n変なのか。",{f:'wide'});
}},
{n:"かみさまの かぞく§神様の家族",async f(){
await enter('kamiya',[]);
await read("かみさまの かぞくを、\nまとめて みよう。§神様の家族を、\nまとめてみよう。");
await keizu([['アプス',['#2a2228'],330,90,'まみず。|しずかなのが すき。§真水。|静かなのが好き。'],['ティアマト',['#f0e4d4','#c87a3a'],710,90,'うみ。|みんなの おかあさん。§海。|みんなのお母さん。'],['ラフム',['#b9713a'],200,270],['ラハム',['#5a3a2c'],430,270],['アンシャル',['#c9ccd2'],650,270,'アヌの おとうさん。§アヌのお父さん。'],['キシャル',['#e8dcc8','#5a4030'],880,270],['アヌ',['#fbfaf6'],650,480,'そらの かみ。§空の神。'],['エア',['#2a2228','#fff'],330,480,'ちえの かみ。|この あと だいかつやく！§知恵の神。|この後大活躍！']].map(a=>a.map((x,i)=>i===4?br(x):x)),[[0,1],[0,3],[2,3],[4,5],[1,4],[4,6],[7,6]],'えを さわって、\nかみさまを しろう。§絵をさわって、\n神様を知ろう。');
await read("わかい かみがみは、\nどんどん ふえて いきました。§若い神々は、\nどんどん増えていきました。");
await read("……そして、とても とても\nにぎやかに なったのです。§……そして、とてもとても\nにぎやかになったのです。");
}}]});

/* ── 第3章 ── */
NK.SHO({no:3,t:"ねむれない アプス§眠れないアプス",nm:{kemuri:"ムンム",tare:"わかい かみ§若い神",cream:"わかい かみ§若い神",saba:"わかい かみ§若い神",kinme:"アヌ"},kigae:k=>{HM.kigae('tare','ka9',HM.IS.ka9);HM.kigae('cream','ka8',HM.IS.ka8);HM.kigae('saba','enl',HM.IS.enl);},music:MU,Q:[["だい1もん。\nわかい かみがみは、\nなにを して いた？§第1問。\n若い神々は、\n何をしていた？",["ひるねを して いた§昼寝をしていた","うたって おどって いた§歌って踊っていた","ほんを よんで いた§本を読んでいた"],1,"せいかい！\nティアマトの なかで、\nおおさわぎだったんだ。§正解！\nティアマトの中で、\n大騒ぎだったんだ。"],["だい2もん。\nアプスは なにに こまった？§第2問。\nアプスは何に困った？",["うるさくて ねむれない§うるさくて眠れない","おなかが すいた§おなかがすいた","さむかった§寒かった"],0,"せいかい！\nひるも よるも、\nやすめなかったんだって。§正解！\n昼も夜も、\n休めなかったんだって。"],["だい3もん。\nアプスの めしつかいは？§第3問。\nアプスの召し使いは？",["カカ","キング","ムンム"],2,"せいかい！\nアプスの おきにいりの\nそうだんあいて なんだ。§正解！\nアプスのお気に入りの\n相談相手なんだ。"]],
R:{d:[['眠','ねむ'],'れない　アプス'],w:SHI,i:"わかい かみがみは、ティアマトの なかで おどって さわいだ。うるさくて ねむれない アプスは、めしつかいの ムンムを つれて、ティアマトの ところへ いった。§若い神々は、ティアマトの中で踊って騒いだ。うるさくて眠れないアプスは、召し使いのムンムを連れて、ティアマトの所へ行った。",s:KOTO,L:["ふるい メソポタミアの しには、「うるさくて ねむれない かみさま」が よく でて くる。§古いメソポタミアの詩には、「うるさくて眠れない神様」がよく出てくる。","『アトラ・ハシース』と いう しでは、にんげんの こえが うるさくて、かみが おこる。§『アトラ・ハシース』という詩では、人間の声がうるさくて、神が怒る。","ムンムの なまえの いみは はっきり しない。「つくる ちから」などの いけんが ある。§ムンムの名前の意味ははっきりしない。「作る力」などの意見がある。"]},G:{n:"おどりの リズム§踊りのリズム"},P:[
{n:"おどろう！§踊ろう！",async f(){
await enter('hajime9',[['tare',-1.9,3.4,.3,0,.60],['saba',-.75,2.7,.1,0,.82],['kinme',.6,2.7,-.1,0,.82],['cream',1.8,3.4,-.3,0,.60]]);
await say('tare',"うたおう！\nおどろう！§歌おう！\n踊ろう！",{f:'happy'});
await say('saba',"もっと！ もっと！\nおおきな おとで！§もっと！もっと！\n大きな音で！",{f:'happy'});
const d=await De(B.taiko(.9),0,.03,4.2,.9);
await Ta([0,.5,4.2],5,'たいこを たたいて、|おどろう！§太鼓をたたいて、|踊ろう！',async i=>{sfx('taiko',i%3);Ba(-1.5+.75*i,1.3,3.4,16,['#ffe27a','#f08aa0','#8af0e0']);for(const n of['tare','saba','kinme','cream']){hop(n,.3);tween(.4,v=>c[n].tiltG.rotation.z=(i%2?-1:1)*.18*S(v*PI))}await wait(.25)});
await say('cream',"ドンドン！ ドコドコ！\nたのしいね！§ドンドン！ドコドコ！\n楽しいね！",{f:'happy'});
await read("あさも、ひるも、よるも。\nおどりは とまりません。§朝も、昼も、夜も。\n踊りは止まりません。");
}},
{n:"ねむれない§眠れない",async f(){
await enter('apsu9',[['kuro',0,2.7,0,0,.90]]);
c.kuro.face('flat');
await say('kuro',"……うるさい。§……うるさい。",{f:'flat'});
await Ta([0,.8,3.3],3,'アプスを ねかせて|あげよう。§アプスを寝かせて|あげよう。',async i=>{sfx('soft');c.kuro.face('sleep');await wait(.7);sfx('taiko');Ba(0,2.0,2.8,12,['#f08aa0','#ffe27a']);c.kuro.face('shock');hop('kuro',.2);await wait(.4)});
await say('kuro',"ひるも やすめない。\nよるも ねむれない。§昼も休めない。\n夜も眠れない。",{f:'sad'});
await say('kuro',"みみに みずを いれても、\nわたしが みずだから\nいみが ない……。§耳に水を入れても、\nわたしが水だから\n意味がない……。",{f:'angry'});
}},
{n:"ムンムが くる§ムンムが来る",async f(){
await enter('apsu9',[['kuro',.9,2.8,-.2,0,.88]]);
await Aw('kemuri',-1.0,2.8,.3,.84);
await say('kemuri',"およびですか、アプスさま。\nめしつかいの ムンムです。§お呼びですか、アプス様。\n召し使いのムンムです。",{f:'normal'});
await say('kuro',"ムンム。\nおまえだけが、しずかだ。§ムンム。\nおまえだけが、静かだ。",{f:'sad'});
await say('kemuri',"……くろい けは、\nおとを すいますので。§……黒い毛は、\n音を吸いますので。",{f:'flat'});
await say('kuro',"ティアマトの ところへ いく。\nいっしょに そうだん するのだ。§ティアマトの所へ行く。\n一緒に相談するのだ。",{f:'normal'});
await Hi('right',[0,.9,4.0],'ゆびを みぎへ うごかして、|ふたりを すすませよう。§指を右へ動かして、|二人を進ませよう。',v=>{c.kuro.root.position.x=.9+1.0*v;c.kemuri.root.position.x=-1.0+1.5*v},{sfx:'step',n:5});
}},
{n:"うみの まえで§海の前で",async f(){
await enter('hajime9',[['mike',1.1,2.8,-.3,0,.90],['kuro',-.7,2.9,.3,0,.82],['kemuri',-1.9,3.2,.4,0,.68]]);
await say('mike',"あら、アプス。\nそろって どうしたの？§あら、アプス。\nそろってどうしたの？",{f:'happy'});
await say('kuro',"あの こたちの ことだ。\nうるさくて、たまらない。§あの子たちのことだ。\nうるさくて、たまらない。",{f:'sad'});
await say('mike',"そうねえ。わたしの なかで\nおどるから、くすぐったいわ。§そうねえ。わたしの中で\n踊るから、くすぐったいわ。",{f:'flat'});
await Ta([1.1,.9,3.3],3,'ティアマトの おなかを|さわると……。§ティアマトのおなかを|さわると……。',async i=>{sfx('taiko',i);await tween(.35,v=>{c.mike.tiltG.rotation.z=.10*S(v*PI*3);c.mike.root.position.y=.06*Math.abs(S(v*PI*3))});Ba(1.1,.7,3.3,8,['#a8c8ff','#fff'])});
await read("どんどこ、どんどこ。\nおどりの おとが ひびきます。§どんどこ、どんどこ。\n踊りの音がひびきます。");
await say('mike',"でも、げんきなのは\nいい ことよ。§でも、元気なのは\nいいことよ。",{f:'happy'});
await say('kuro',"……わたしは、もう\nきめたのだ。§……わたしは、もう\n決めたのだ。",{f:'angry'});
await read("アプスは、おそろしい ことを\nいいだしました。§アプスは、恐ろしいことを\n言い出しました。");
}}]});

/* ── 第4章 ── */
NK.SHO({no:4,t:"アプスの たくらみ§アプスのたくらみ",nm:{kemuri:"ムンム",tare:"わかい かみ§若い神",cream:"わかい かみ§若い神",saba:"わかい かみ§若い神"},kigae:k=>{HM.kigae('tare','ka9',HM.IS.ka9);HM.kigae('cream','ka8',HM.IS.ka8);HM.kigae('saba','enl',HM.IS.enl);},music:MU,Q:[["だい1もん。\nアプスは、わかい かみがみを\nどうしようと した？§第1問。\nアプスは、若い神々を\nどうしようとした？",["けして しまおうと した§消してしまおうとした","たびに だそうと した§旅に出そうとした","ほめようと した§褒めようとした"],0,"せいかい！\nしずかに ねむりたくて、\nひどい ことを かんがえたんだ。§正解！\n静かに眠りたくて、\nひどいことを考えたんだ。"],["だい2もん。\nそれを きいた ティアマトは？§第2問。\nそれを聞いたティアマトは？",["さんせい した§賛成した","ねて しまった§寝てしまった","おこって とめた§怒って止めた"],2,"せいかい！\n「じぶんたちの こなのに！」と\nさけんだんだよ。§正解！\n「自分たちの子なのに！」と\n叫んだんだよ。"],["だい3もん。\nたくらみに きづいたのは？§第3問。\nたくらみに気づいたのは？",["アンシャル","エア","ラフム"],1,"せいかい！\nなんでも わかる エアが、\nいちばんに きづいたんだ。§正解！\n何でも分かるエアが、\n一番に気づいたんだ。"]],
R:{d:['アプスの　たくらみ'],w:SHI,i:"アプスは、わかい かみがみを ほろぼそうと いいだした。ティアマトは おこって とめたが、ムンムは さんせい した。この たくらみを、ちえの かみ エアが みぬいた。§アプスは、若い神々を滅ぼそうと言い出した。ティアマトは怒って止めたが、ムンムは賛成した。このたくらみを、知恵の神エアが見抜いた。",s:KOTO,L:["この ときの ティアマトは、こどもを まもろうと する やさしい おかあさんである。§この時のティアマトは、子どもを守ろうとする優しいお母さんである。","しの なかの かみがみは、にんげんの ように なやみ、まよい、まちがえる。§詩の中の神々は、人間のように悩み、迷い、間違える。","エアの ほかの なまえ「ヌディンムド」は「つくりだす もの」の いみと かんがえられて いる。§エアの別の名前「ヌディンムド」は「作り出す者」の意味と考えられている。"]},G:{n:"そーっと きこう§そーっと聞こう"},P:[
{n:"ひどい かんがえ§ひどい考え",async f(){
await enter('hajime9',[['kuro',-1.0,2.8,.3,0,.88],['mike',1.0,2.8,-.3,0,.90]]);
L9('hajm','#0a1628',.6);sfx('boom');
await say('kuro',"あの こたちを、\nけして しまおう。§あの子たちを、\n消してしまおう。",{f:'angry',k:'big'});
await say('kuro',"そうすれば しずかに なる。\nゆっくり ねむれる。§そうすれば静かになる。\nゆっくり眠れる。",{f:'flat'});
await say('mike',"なんですって！？§何ですって！？",{f:'shock',k:'big'});
await Ta([1.0,.9,3.4],3,'ティアマトの こころが|ゆれて いる……。§ティアマトの心が|揺れている……。',async i=>{sfx('splash');splash(1.0,3.8,.6+.3*i);c.mike.face(['shock','sad','angry'][i]);await tween(.4,v=>c.mike.root.position.x=1.0+.05*S(v*40)*(1-v))});
await say('mike',"じぶんたちが うんだ こを、\nどうして けせるの！§自分たちが産んだ子を、\nどうして消せるの！",{f:'angry',k:'big'});
await say('mike',"うるさくても、がまんしましょう。\nやさしく みまもるのよ。§うるさくても、我慢しましょう。\n優しく見守るのよ。",{f:'sad'});
}},
{n:"ムンムの ささやき§ムンムのささやき",async f(){
await enter('apsu9',[['kuro',.8,2.8,-.3,0,.88],['kemuri',-.9,2.9,.4,0,.82]]);
await say('kuro',"……ティアマトに しかられた。§……ティアマトに叱られた。",{f:'sad'});
await say('kemuri',"（ここは、よく おもわれたい。）§（ここは、よく思われたい。）",{f:'flat',k:'omou'});
await say('kemuri',"アプスさま。\nおやりに なれば よいのです。\nひるも よるも、しずかに なります。§アプス様。\nおやりになればよいのです。\n昼も夜も、静かになります。",{f:'normal'});
await Ka(['やめて|おこう§やめて|おこう','やって|しまおう§やって|しまおう'].map(br),'アプスは どっちを|えらぶだろう？§アプスはどっちを|選ぶだろう？',['アプスは くびを ふりました。§アプスは首をふりました。','アプスの かおが、|ぱっと あかるく なりました。§アプスの顔が、|ぱっと明るくなりました。'],{w:1.3,g:1.5});
await say('kuro',"ムンム！ よく いった！\n……ひざに のるが よい。§ムンム！よく言った！\n……ひざに乗るがよい。",{f:'happy'});
await say('kemuri',"それは えんりょ\nいたします。§それは遠慮\nいたします。",{f:'wide'});
}},
{n:"ひみつは もれる§秘密はもれる",async f(){
await enter('hajime9',[['tare',-1.8,3.3,.3,0,.60],['saba',0,2.8,0,0,.82],['cream',1.8,3.3,-.3,0,.60]]);
await read("たくらみは、わかい かみがみの\nみみにも とどきました。§たくらみは、若い神々の\n耳にも届きました。");
await say('tare',"……ぼくたち、\nけされちゃうの？§……ぼくたち、\n消されちゃうの？",{f:'shock'});
await Ta([0,1.0,3.3],3,'さわると、おどりが|とまって いく……。§さわると、踊りが|止まっていく……。',async i=>{const n=['tare','cream','saba'][i];sfx('soft');c[n].face('sad');await tween(.4,v=>c[n].tiltG.rotation.x=.25*v)});
await say('saba',"うたう きに なれない。§歌う気になれない。",{f:'sad'});
await read("あんなに にぎやかだった せかいが、\nしーんと しずまりました。§あんなににぎやかだった世界が、\nしーんと静まりました。");
}},
{n:"みぬく エア§見抜くエア",async f(){
await enter('hajime9',[['hachi',0,2.7,0,0,.92]]);
await say('hachi',"みんな、かおを あげて。\nわたしは もう\nしって いました。§みんな、顔を上げて。\nわたしはもう\n知っていました。",{f:'normal'});
await say('hachi',"アプスの ねいきが、きのうから\nうそねいき だったので。§アプスの寝息が、昨日から\nうそ寝息だったので。",{f:'flat'});
await Mo([B.nendo(.9),B.ashiP(1),P8([B.hoshi9(.24),0,.3])],'エアの じゅんびを|てつだおう！§エアの準備を|手伝おう！',['ねんど板に、さくせんを かきます。§粘土板に、作戦を書きます。','ペンで まるい わを えがきます。|わの なかは あんぜんです。§ペンで丸い輪を描きます。|輪の中は安全です。','ひかる ことば。|ねむりの じゅもんです。§光る言葉。|眠りの呪文です。']);
await say('hachi',"たたかわなくて いい。\nアプスが いちばん ほしい ものを\nあげるのです。§戦わなくていい。\nアプスが一番欲しいものを\nあげるのです。",{f:'happy'});
await say('hachi',"……ねむりを。§……眠りを。",{f:'normal'});
}}]});

/* ── 第5章 ── */
NK.SHO({no:5,t:"ねむりの じゅもん§眠りの呪文",nm:{kemuri:"ムンム"},kigae:k=>{},music:MU,Q:[["だい1もん。\nエアは アプスを\nどう やって とめた？§第1問。\nエアはアプスを\nどうやって止めた？",["いわを なげた§岩を投げた","じゅもんで ねむらせた§呪文で眠らせた","とおくへ にげた§遠くへ逃げた"],1,"せいかい！\nねむりの じゅもんを、\nみずの ように そそいだんだ。§正解！\n眠りの呪文を、\n水のように注いだんだ。"],["だい2もん。\nエアが アプスの うえに\nつくった ものは？§第2問。\nエアがアプスの上に\n作ったものは？",["おうち§お家","おはか§お墓","ふね§船"],0,"せいかい！\nみずの うえの しずかな いえを、\n「アプス」と なづけたよ。§正解！\n水の上の静かな家を、\n「アプス」と名付けたよ。"],["だい3もん。\nムンムは どう なった？§第3問。\nムンムはどうなった？",["おうさまに なった§王様になった","うみへ にげた§海へ逃げた","つかまった§捕まった"],2,"せいかい！\nつなで つながれて\nしまったんだ。§正解！\n綱でつながれて\nしまったんだ。"]],
R:{d:[['眠','ねむ'],'りの　じゅもん'],w:SHI,i:"エアは ねむりの じゅもんで アプスを ねむらせ、かんむりと ひかる ころもを とった。ムンムを つかまえ、アプスの うえに じぶんの いえを つくった。§エアは眠りの呪文でアプスを眠らせ、冠と光る衣を取った。ムンムを捕まえ、アプスの上に自分の家を作った。",s:KOTO,L:["もとの しでは、エアは ねむった アプスの いのちを うばう。この えほんでは、ずっと ねむりつづける ことに した。§元の詩では、エアは眠ったアプスの命を奪う。この絵本では、ずっと眠り続けることにした。","かんむりや ひかる ころもは、かみの ちからの しるし。「メランム」と よばれる。§冠や光る衣は、神の力のしるし。「メランム」と呼ばれる。","エアを まつる しんでんも「アプス」の うえに たつと かんがえられて いた。§エアを祭る神殿も「アプス」の上に建つと考えられていた。"]},G:{n:"じゅもんを とどけよう§呪文を届けよう"},P:[
{n:"まるい わ§丸い輪",async f(){
await enter('apsu9',[['hachi',0,2.8,0,0,.90]]);
await say('hachi',"ここに まるい わを かきます。\nみんなは、この なかに いて。§ここに丸い輪を描きます。\nみんなは、この中にいて。",{f:'normal'});
const w=me(new T.TorusGeometry(1.5,.045,10,70),new T.MeshBasicMaterial({color:'#ffe890',transparent:true,opacity:0,toneMapped:false}),new T.Group(),0,0,0,PI/2).parent;add(w,0,.08,3.2);
await Hi('right',[0,.5,4.2],'ゆびを みぎへ うごかして、|まもりの わを かこう！§指を右へ動かして、|守りの輪を描こう！',v=>{w.children[0].material.opacity=v;w.scale.setScalar(.3+.7*v);w.rotation.y=v*3},{sfx:'ting',n:7});
sfx('chime');Ba(0,.6,3.6,40,['#ffe890','#fff']);
await say('hachi',"……よし。\nでは、いって きます。§……よし。\nでは、行ってきます。",{f:'happy'});
}},
{n:"こもりうた§子守歌",async f(){
await enter('apsu9',[['kuro',.9,2.8,-.2,0,.90],['hachi',-1.1,2.9,.3,0,.82]]);
await say('kuro',"エアか。\nなにを しに きた。§エアか。\n何をしに来た。",{f:'angry'});
await say('hachi',"うたを もって きました。\nよく ねむれる うたです。§歌を持ってきました。\nよく眠れる歌です。",{f:'normal'});
const O=[...Array(6)].map((_,i)=>{const o=B.hoshi9(.12);o.tomosu(1);add(o,-1.0,1.0,3.2);o.visible=false;return o});
await Os([-.1,1.1,3.4],2.4,'ながく おさえて、|ねむりの じゅもんを そそごう……。§長くおさえて、|眠りの呪文を注ごう……。',v=>{O.forEach((o,i)=>{const u=clamp(v*1.6-i*.12);o.visible=u>0;o.position.set(mix(-.9,.9,u),1.1+.9*S(u*PI)+.1*i,3.2)});c.kuro.face(v>.75?'sleep':v>.4?'flat':'angry');c.kuro.tiltG.rotation.z=.10*v});
sfx('snore');
await say('kuro',"……ああ。\nしずかだ……。§……ああ。\n静かだ……。",{f:'flat'});
c.kuro.face('sleep');
await read("アプスは、ふかい ふかい\nねむりに おちました。§アプスは、深い深い\n眠りに落ちました。");
}},
{n:"かんむりと ひかる ころも§冠と光る衣",async f(){
await enter('apsu9',[['kuro',0,2.7,0,0,.90],['hachi',-1.7,3.0,.4,0,.78]]);
c.kuro.face('sleep');
await say('hachi',"かんむりと、ひかる ころもを\nあずかります。§冠と、光る衣を\n預かります。",{f:'normal'});
const a=Pu(B.kanmuri?B.kabuto(.01):B.kabuto(.01),0,-3,0,.01),g1=NK.glow('#8af0e0',1.6,.8);add(g1,0,1.5,3.1);
await Ta([0,1.2,3.2],2,'そっと さわって、|ちからの しるしを はずそう。§そっとさわって、|力のしるしを外そう。',async i=>{sfx('soft');await tween(.6,v=>{g1.position.set(mix(0,-1.7,v),1.5+.5*S(v*PI),3.1);g1.material.opacity=.8});Ba(-1.7,1.6,3.1,20,['#8af0e0','#fff']);if(!i)g1.position.set(0,1.0,3.2)});
await say('hachi',"おやすみなさい。\nもう、だれも\nおこしませんから。§おやすみなさい。\nもう、だれも\n起こしませんから。",{f:'sad'});
await read("アプスは それから ずっと、\nしずかに ねむりつづけました。§アプスはそれからずっと、\n静かに眠り続けました。");
}},
{n:"つかまった ムンム§捕まったムンム",async f(){
await enter('apsu9',[['kemuri',.8,2.8,-.2,0,.86],['hachi',-1.0,2.8,.3,0,.86]]);
await say('kemuri',"わ、わたしは\nさんせい しただけで……。§わ、わたしは\n賛成しただけで……。",{f:'shock'});
await say('hachi',"それが、よく なかったのです。§それが、よくなかったのです。",{f:'flat'});
await Ha('right',2,[0,1.0,3.9],'ゆびを みぎへ はらって、|つなを かけよう！§指を右へ払って、|綱をかけよう！',async i=>{sfx('whoosh');hop('hachi',.2);const r=me(new T.TorusGeometry(.42,.045,10,40),'#d8b060',new T.Group(),0,0,0,PI/2).parent;add(r,-1,1,3);await fly(r,.8,.45+.28*i,2.85,.5,.4);r.position.set(.8,.42+.26*i,2.85);sfx('ribbon');c.kemuri.face('sad')});
await say('kemuri',"……しずかな ところなら、\nどこでも かまいません。§……静かな所なら、\nどこでもかまいません。",{f:'flat'});
}},
{n:"みずの うえの いえ§水の上の家",async f(){
await enter('apsu9',[['hachi',-1.5,2.9,.4,0,.82]]);
await read("エアは ねむる アプスの うえに、\nいえを つくりました。§エアは眠るアプスの上に、\n家を作りました。");
await Ta([.5,.9,3.6],4,'さわって、|いえを くみたてよう！§さわって、|家を組み立てよう！',async i=>{sfx('gon');if(i<3){const o=Pu(NKbox9(1.9-.2*i,.34,.9,['#e8d8b0','#8ad8d0','#e8d8b0'][i]),.6,.03+.36*i,3.0,1)}else{const o=Pu(NKbox9(1.9,.14,1.1,'#2f8a98'),.6,1.14,3.0,1)}Ba(.6,.5+.3*i,3.5,16)});
await Aw('shiro',-.55,3.4,.2,.74);
await say('shiro',"わたしは ダムキナ。\nすてきな おうちね。§わたしはダムキナ。\n素敵なお家ね。",{f:'happy'});
await say('hachi',"わたしの たいせつな ひとです。\nここで いっしょに くらします。§わたしの大切な人です。\nここで一緒に暮らします。",{f:'happy'});
await read("そして この いえで、\nとくべつな こどもが うまれます。§そしてこの家で、\n特別な子どもが生まれます。");
}}]});

/* ── 第6章 ── */
NK.SHO({no:6,t:"マルドゥクの たんじょう§マルドゥクの誕生",nm:{},kigae:k=>{if([1,2,3,4].includes(k))HM.kigae('boss','maruko',HM.IS.maruko);},music:MU,Q:[["だい1もん。\nおさない マルドゥクの めと みみは、\nいくつずつ あった？§第1問。\n幼いマルドゥクの目と耳は、\nいくつずつあった？",["ふたつ§二つ","みっつ§三つ","よっつ§四つ"],2,"せいかい！\nなんでも みえて、\nなんでも きこえたんだって。§正解！\n何でも見えて、\n何でも聞こえたんだって。"],["だい2もん。\nおじいさんの アヌが\nくれた おもちゃは？§第2問。\nおじいさんのアヌが\nくれたおもちゃは？",["4つの かぜ§四つの風","つみき§積み木","ボール"],0,"せいかい！\nひがし、にし、みなみ、きたの\nかぜだよ。§正解！\n東、西、南、北の\n風だよ。"],["だい3もん。\nマルドゥクの おとうさんは？§第3問。\nマルドゥクのお父さんは？",["アプス","エア","キング"],1,"せいかい！\nおかあさんは ダムキナだよ。§正解！\nお母さんはダムキナだよ。"]],
R:{d:['マルドゥクの　',['誕生','たんじょう']],w:SHI,i:"エアと ダムキナの こども マルドゥクが うまれた。めと みみが よっつずつ あり、だれよりも つよかった。アヌが くれた 4つの かぜで あそぶと、うみが おおきく ゆれた。§エアとダムキナの子どもマルドゥクが生まれた。目と耳が四つずつあり、だれよりも強かった。アヌがくれた四つの風で遊ぶと、海が大きく揺れた。",s:KOTO,L:["マルドゥクは、バビロンの まちを まもる かみさま。この しの しゅじんこうである。§マルドゥクは、バビロンの町を守る神様。この詩の主人公である。","しでは「くちを うごかすと、ひが もえあがった」とも いわれて いる。§詩では「口を動かすと、火が燃え上がった」とも言われている。","「マルドゥク」の なまえの いみは、「たいようの こうし」などの いけんが ある。§「マルドゥク」の名前の意味は、「太陽の子牛」などの意見がある。"]},G:{n:"かぜで あそぼう§風で遊ぼう"},P:[
{n:"あかちゃんが うまれた§赤ちゃんが生まれた",async f(){
await enter('apsu9',[['hachi',-1.5,2.9,.3,0,.84],['shiro',1.4,2.9,-.3,0,.82]]);
await say('shiro',"あなた、うまれたわ。\nおとこのこよ。§あなた、生まれたわ。\n男の子よ。",{f:'happy'});
const b=await De(B.akago(1.1,'#6a5c44','#fff','#f0c450'),0,.05,3.9,1.1);
await Os([0,.6,4.1],1.6,'ながく おさえて、|だっこ しよう。§長くおさえて、|だっこしよう。',v=>{b.rotation.z=.12*S(v*12);b.position.y=.05+.25*v});
sfx('chime');Ba(0,1,4,60,['#ffe27a','#fff','#8ac8f0']);
await say('hachi',"……この こ、\nわたしより つよい。§……この子、\nわたしより強い。",{f:'wide'});
await say('shiro',"うまれて すぐに\nわかるの？§生まれてすぐに\n分かるの？",{f:'happy'});
await say('hachi',"おむつを やぶきました。§おむつを破きました。",{f:'flat'});
}},
{n:"よっつの め、よっつの みみ§四つの目、四つの耳",async f(){
await enter('apsu9',[['boss',0,2.7,0,0,.74],['kinme',1.7,3.0,-.4,0,.78]]);
await say('boss',"わし、マルドゥク！\nなんでも みえるで！§わし、マルドゥク！\n何でも見えるで！",{f:'happy'});
await ten8([V(-.35,1.15,3.2),V(.35,1.15,3.2),V(0,.5,3.3)],ato('マルドゥクを さわって|しらべよう。§マルドゥクをさわって|調べよう。','かしょ','か所'),async(p,i)=>{sfx('sparkle');hop('boss',.15);await read(br(['めが よっつ。|まえも うしろも みえます。§目が四つ。|前も後ろも見えます。','みみも よっつ。|とおくの ささやきも きこえます。§耳も四つ。|遠くのささやきも聞こえます。','からだは だれよりも おおきく、|ちからも いちばん。§体はだれよりも大きく、|力も一番。'][p.i]))});
await say('boss',"おやつを かくしても、\nむだやで。§おやつを隠しても、\nむだやで。",{f:'flat'});
await say('kinme',"これは すごい まごだ！\nおくりものを あげよう。§これはすごい孫だ！\n贈り物をあげよう。",{f:'happy'});
}},
{n:"4つの かぜ§四つの風",async f(){
await enter('heiya9',[['boss',-1.2,2.8,.2,0,.76],['kinme',1.5,2.8,-.3,0,.82]]);
await say('kinme',"ほら、4つの かぜだ。\nすきに あそびなさい。§ほら、四つの風だ。\n好きに遊びなさい。",{f:'happy'});
const A=[-1.5,-.5,.5,1.5].map((x,i)=>Pu(B.arashi(.45,['#4ab890','#e8804a','#6a8ae0','#d8a830'][i]),x,.03,4.1,.45,i*.1));await wait(.5);
await ten8(A,ato('かぜを さわって、|まわそう！§風をさわって、|回そう！','つ','つ'),async(p,i)=>{sfx('whoosh');hop('boss',.3);tween(.8,v=>{p.p.position.y=.03+.8*S(v*PI);p.p.scale.setScalar(.45+.25*S(v*PI))});await read(br(['ひがしかぜ！§東風！','みなみかぜ！|あつい！§南風！|暑い！','きたかぜ！|さむい！§北風！|寒い！','にしかぜ！|ビュービュー！§西風！|ビュービュー！'][p.i]))});
await say('boss',"おもろい！\nもっと まわしたろ！§おもろい！\nもっと回したろ！",{f:'happy',k:'big'});
}},
{n:"おおきな すなあらし§大きな砂嵐",async f(){
await enter('heiya9',[['boss',0,2.7,0,0,.78]]);
const t9=B.arashi(1,'#7ab0d8');add(t9,1.3,.03,2.3);t9.scale.setScalar(.6);
await Ha('right',4,[0,1.1,3.8],'ゆびを みぎへ はらって、|あらしを おおきく しよう！§指を右へ払って、|嵐を大きくしよう！',async i=>{sfx('whoosh');hop('boss',.3);L9('kawL',['#8a9a8a','#8a8a7a','#7a7a74','#6a6a6a'][i],.3);await tween(.5,v=>t9.scale.setScalar(.6+.35*(i+v)));Ba(1.3,1,2.6,20,['#e8d4a0','#fff'])});
await say('boss',"きゃはは！\nすごい かぜや！§きゃはは！\nすごい風や！",{f:'happy'});
await read("すなが まい、なみが たち、\nせかいじゅうが ゆれました。§砂が舞い、波が立ち、\n世界中が揺れました。");
}},
{n:"ゆれる うみ§揺れる海",async f(){
await enter('tiaumi',[['mike',0,2.7,0,0,.92]]);
await Ta([0,.9,3.4],4,'かぜが ふくたび、|うみが ゆれる……。§風が吹くたび、|海が揺れる……。',async i=>{sfx('whoosh');splash(-1.2+.8*i,3.9,.9);c.mike.face(['wide','flat','sad','sad'][i]);await tween(.5,v=>{c.mike.root.position.x=.25*S(v*PI*2);c.mike.tiltG.rotation.z=.14*S(v*PI*2)})});
await say('mike',"……めが まわる。\nひるも よるも、やすめない。§……目が回る。\n昼も夜も、休めない。",{f:'sad'});
await say('mike',"あら？\nこれ、だれかが\nおなじ ことを いって いたわ。§あら？\nこれ、だれかが\n同じことを言っていたわ。",{f:'flat'});
await read("おかあさんの うみに、\nしずかな いかりが\nめばえはじめました。§お母さんの海に、\n静かな怒りが\n芽生え始めました。");
}}]});
}
