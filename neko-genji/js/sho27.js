/* 第27章 */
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
NK.SHO({no:27,t:'おおいぎみとの わかれ§大君との別れ',nm:{kinme:'薫（かおる）§薫',usumike:'大君（おおいぎみ）§大君',lilac:'中の君（なかのきみ）§中の君'},kigae:k=>{},music:MU8,Q:[['だい1もん。\nおおいぎみが かおるに すすめた\nあいては だれ？§第1問。\n大君が薫にすすめた\n相手はだれ？',['いもうとの なかのきみ§妹の中の君','うきふね§浮舟','むらさきのうえ§紫の上'],0,'せいかい！ じぶんより、いもうとの しあわせを\nかんがえたんだね。§正解！自分より、妹のしあわせを\n考えたんだね。'],['だい2もん。\nにおうのみやと けっこんしたのは？§第2問。\n匂宮と結婚したのは？',['おおいぎみ§大君','なかのきみ§中の君','おんなさんのみや§女三宮'],1,'せいかい！ かおるが ふたりを\nひきあわせたんだ。§正解！薫が二人を\n引き合わせたんだ。'],['だい3もん。\nおおいぎみが びょうきに なった\nわけは？§第3問。\n大君が病気になった\nわけは？',['ゆきで ころんだ§雪でころんだ','たべすぎ§食べすぎ','いもうとを しんぱいしすぎた§妹を心配しすぎた'],2,'せいかい！ におうのみやが こなくて、いもうとが\nすてられたと おもったんだ。§正解！匂宮が来なくて、妹が\nすてられたと思ったんだ。']],R:{d:['総角（あげまき）'],w:'だい47じょう§第47帖',i:'かおるは おおいぎみに おもいを つたえるが、おおいぎみは いもうとの なかのきみと むすばれて ほしいと ねがう。かおるは におうのみやと なかのきみを ひきあわせるが、におうのみやは みぶんの ために うじへ かよえない。おおいぎみは しんぱいの あまり びょうきに なり、なくなる。§薫は大君に思いを伝えるが、大君は妹の中の君と結ばれてほしいと願う。薫は匂宮と中の君を引き合わせるが、匂宮は身分のために宇治へ通えない。大君は心配のあまり病気になり、亡くなる。',s:'せりふは、わかりやすく つくりかえて います。§せりふは、分かりやすく作り変えています。',L:['「あげまき」は、ひもの むすびかたの なまえ。かおるが よんだ うたに でて くる。§「総角」は、ひものむすび方の名前。薫がよんだ歌に出てくる。','におうのみやは ほんとうに なかのきみが すきだった。でも ははの ちゅうぐうに、がいしゅつを とめられて いた。§匂宮は本当に中の君が好きだった。でも母の中宮に、外出をとめられていた。','おおいぎみは「おとこのひとの こころは かわる もの」と かんがえ、うつくしい おもいでの ままで いようと した。§大君は「男の人の心は変わるもの」と考え、美しい思い出のままでいようとした。','かおるは ゆきの うじに こもり、ながい あいだ みやこへ かえらなかった。§薫は雪の宇治にこもり、長い間都へ帰らなかった。']},G:{n:'あげまき むすび§あげまきむすび'},P:[
{n:'あげまき むすび§総角むすび',async f(){
await enter('uji8',[['kinme',-1.35,3.0,.4,0,.84],['usumike',1.35,3.0,-.4,0,.84]]);
await read('ちちの いっしゅうき。しまいは、\nおともえに かける ひもを\nむすんで いました。§父の一周忌。姉妹は、\nお供えにかけるひもを\nむすんでいました。');
const L9=[-.8,0,.8].map((x,i)=>{const g=new T.Group();for(const[a,b]of[[-.13,.30],[.13,.30],[0,.47]])me(new T.TorusGeometry(.12,.022,10,30),'#c8303a',g,a,b,0);for(const e of[-1,1])me(new T.CylinderGeometry(.02,.02,.22,8),'#c8303a',g,e*.05,.1,0,0,0,e*.2);deru(HM.keep(g),x,.02,4.15,1,i*.1);return g});
await ten8([...L9],'あかい ひもを さわって、\nきれいに むすぼう。\n（あと {n}つ）§赤いひもをさわって、\nきれいにむすぼう。\n（あと{n}つ）',async(p,i)=>{sfx('ting',i*3);tween(.5,v=>p.p.rotation.y=PI*2*v);burst(p.p.position.x,.5,4.3,14,['#ff9090','#fff'])});
await say('kinme','この ひもの ように、あなたと\nずっと むすばれて\nいたい……。§このひものように、あなたと\nずっとむすばれて\nいたい……。',{f:'happy'});
await say('usumike','……わたしは、だれとも\nけっこんしないと\nきめて いるのです。§……わたしは、だれとも\n結婚しないと\n決めているのです。',{f:'sad'});
}},
{n:'いもうとの しあわせ§妹のしあわせ',async f(){
await enter('shinyo8',[['usumike',-1.2,3.0,.4,0,.84],['lilac',1.2,3.0,-.4,0,.84]]);
await say('usumike','かおるさまは、りっぱな かた。\nあのかたなら、いもうとを しあわせに\nして くださるわ。§薫さまは、りっぱな方。\nあの方なら、妹をしあわせに\nしてくださるわ。',{f:'normal'});
await say('lilac','おねえさま？\nなにか いった？§お姉さま？\nなにか言った？',{f:'wide'});
await say('usumike','いいえ。……なかのきみ、\nずっと わらって いてね。§いいえ。……中の君、\nずっとわらっていてね。',{f:'happy'});
guide('ふたりを ながく おさえて、\nよりそわせて あげよう。§二人を長くおさえて、\nよりそわせてあげよう。');await osu(()=>V(0,1.0,3.7),1.6,v=>{c.usumike.root.position.x=-1.2+.42*v;c.lilac.root.position.x=1.2-.42*v},0);
sfx('sparkle');burst(0,1.5,3.5,26,HC);
await read('でも かおるが すきなのは、\nおおいぎみだけ でした。§でも薫が好きなのは、\n大君だけでした。');
}},
{n:'かおるの さくせん§薫のさくせん',async f(){
await enter('ujiyo8',[['kinme',-1.35,3.0,.4,0,.84],['hyou',0,2.95,0,0,.80],['lilac',1.5,3.0,-.4,0,.84]]);
await say('kinme','（なかのきみが におうのみやと\nむすばれれば、おおいぎみも わたしを\nみて くれるかも……）§（中の君が匂宮と\n結ばれれば、大君もわたしを\n見てくれるかも……）',{f:'normal'});
await say('hyou','かおる！ ついに うじへ\nつれて きて くれたね！§薫！ついに宇治へ\nつれてきてくれたね！',{f:'happy',k:'big'});
await say('hyou','なかのきみ。ひとめ\nおあい したかった。§中の君。ひと目\nお会いしたかった。',{f:'happy'});
await tap8(V(.75,1.1,3.8),3,'ふたりの あいだを さわって、\nなかよく させよう。\n（あと {n}かい）§二人の間をさわって、\nなかよくさせよう。\n（あと{n}回）',[],async i=>{sfx(['pop','sparkle','chime'][i]);c.lilac.face(i>1?'happy':'wide');c.hyou.hopUp(.12);burst(.75,1.6,3.5,20,['#ffc0d8','#fff'])});
await read('におうのみやと なかのきみは、\nほんとうに すき どうしに\nなりました。でも……。§匂宮と中の君は、\n本当に好きどうしに\nなりました。でも……。');
}},
{n:'こない ひと§来ない人',async f(){
await enter('uji8',[['lilac',1.3,3.0,-.4,0,.84],['usumike',-1.3,3.0,.4,0,.84],['hyou',0,2.5,0,0,.01]]);
c.hyou.root.visible=false;c.hyou.on=false;c.hyou.blob.visible=false;fl8(16,['#d8502e','#e88a34','#c8a040'],.4);
await read('におうのみやは、ははの ちゅうぐうに\n「そとへ いっては だめ」と\nしかられて しまいました。§匂宮は、母の中宮に\n「外へ行ってはだめ」と\nしかられてしまいました。');
const f9=B.fune8(.6);add(f9,2.7,.02,4.1);f9.visible=false;f9.visible=true;
guide('ゆびを ひだりへ うごかして、\nもみじみの ふねを みよう。§指を左へ動かして、\n紅葉見の舟を見よう。');await hiku(()=>V(0,.5,4.35),'left',v=>{f9.position.x=mix(2.7,-3.0,v);f9.rotation.z=.04*S(v*12)},{len:.5,sp:.3,sfx:"splash",n:5});
await say('lilac','におうのみやさまの ふねだわ！\n……あら？ とおりすぎて\nしまう……。§匂宮さまの舟だわ！\n……あら？通りすぎて\nしまう……。',{f:'wide'});
await read('おともが おおくて、たちよる\nことが できなかったのです。§お供が多くて、立ちよる\nことができなかったのです。');
await say('usumike','すてられたのだわ……。\nわたしが、いもうとを まもれ\nなかった……。§すてられたのだわ……。\nわたしが、妹を守れ\nなかった……。',{f:'sad'});
}},
{n:'ゆきの うじ§雪の宇治',async f(){
await enter('shinyo8',[['usumike',1.3,3.0,-.4,0,.84],['kinme',-1.3,3.0,.4,0,.84]]);
await read('おおいぎみは、たべる ことも\nできなく なり、とても\nよわって しまいました。§大君は、食べることも\nできなくなり、とても\n弱ってしまいました。');
await say('kinme','わたしです。かおるです。\nどうか、めを あけて\nください。§わたしです。薫です。\nどうか、目を開けて\nください。',{f:'sad'});
await say('usumike','……きて くださったのね。\nもう、あえないかと\nおもいました。§……来てくださったのね。\nもう、会えないかと\n思いました。',{f:'happy'});
guide('ながく おさえて、ふたりの\nてを つなごう。§長くおさえて、二人の\n手をつなごう。');await osu(()=>V(0,.9,3.8),1.8,v=>{if(!B.ref.g9){B.ref.g9=NK.glow('#c8e0ff',2.2,0);add(B.ref.g9,0,.9,3.4)}B.ref.g9.material.opacity=.7*v},0);
await say('usumike','いもうとを……おねがい します。§妹を……おねがいします。',{f:'sad'});
await kieru('usumike');
await read('ゆきの よる、おおいぎみは しずかに\nこのよを さりました。§雪の夜、大君はしずかに\nこの世を去りました。');
await say('kinme','いかないで\nください……！§行かないで\nください……！',{f:'sad',k:'big'});
}}]});
}
