/* 前世の、忘れもの　物語 */
'use strict';
{
const T=THREE,{wait,tween,shot,mix,clamp,rnd}=NK,PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),D=NK.MAE_DATA,J=NK.JIDAI;
const X=NK.story={scene:'',id:-1,ans:[0,0,0]};let F,U,A;const sfx=(...a)=>A.sfx(...a),$=i=>document.getElementById(i),yoko=()=>innerWidth>=innerHeight;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},P=(p,...L)=>{L.forEach(e=>e&&p.append(e));return p};
const KOE={kurokiji:.95,chatora:.85,mike:1.1,hachi:1.25,kuro:.72,shiro:1.2},shi=[],GA=['ume','toi','chou','tsu','kek','menu','ait','futa','gam','zuk','title','gm'];
/* 絵が読めない時は、今の絵のまま先へ進む */
const mise=n=>F.miseru(n,0).catch(()=>{});
const naku=(c,v=.4)=>{sfx('meow',KOE[c.key],v);c.P.mouth=.5;wait(.4).then(()=>c.P.mouth=0)};
const fade=async(on,d=.6,c='#05060c')=>{const f=$('fade');f.style.background=c;f.style.transitionDuration=d+'s';f.className=on?'on':'';await wait(d)};
const kage=()=>{for(const k in NK.cats){const c=NK.cats[k];c.act='';c.look=null;c.moving=0;c.moveId=(c.moveId||0)+1;NK.mibun(c,-1);c.pose(null).face('normal');c.root.visible=false;c.kick=0;c.root.rotation.set(0,0,0);c.tiltG.position.y=0}};
const put=(k,x,y,s,z=.1,yaw=0)=>{const c=NK.yobu(k);c.key=k;c.root.visible=true;c.root.scale.setScalar(s);c.at(x,z,yaw,y);c.gy=y;c.hx=x;c.hy=y;c.hs=s;return c};
const gomi=[],reset=()=>{NK.newRun();while(gomi.length)NK.scene.remove(gomi.pop());shi.length=0;U.clearPicks();U.hint(null);U.hush();U.caption('');U.act=U.miss=U.pan=U.drag=U.slide=U.tapAny=U.hold=null;GA.forEach(i=>$(i).hidden=true);kage();F.reset()};
const mateya=(d=4)=>new Promise(r=>{let z=0;const go=()=>{if(!z){z=1;U.tapAny=U.act=null;r()}};wait(.5).then(()=>{if(!z)U.tapAny=U.act=go});wait(d).then(go)});
const osu=(id,f)=>new Promise(r=>$(id).onclick=()=>{$(id).onclick=null;f&&f();r()});
const hana=async(c,t,d,o)=>{U.say(c,t,o||{});naku(c);await mateya(d||Math.max(2.4,t.length*.12+1.3));U.hush()};
const cam=(d=0)=>shot(yoko()?{x:/kura|machi|wasure|owari/.test(X.scene)?1.45*Math.min(1.5,innerWidth/innerHeight/1.5):0,y:2.35,z:0,w:1,h:3.6,yaw:0,pitch:0}:{x:0,y:3,z:0,w:1,h:20,yaw:0,pitch:0},d);X.naosu=()=>cam(0);
X.ugoku=dt=>{for(const q of shi){q.t+=dt;if(q.t>0&&NK.SHIGUSA)NK.SHIGUSA[q.n](q.c,q.t)}};
const su=(n,c,t=0)=>{for(let i=shi.length;i--;)if(shi[i].c===c)shi.splice(i,1);if(n)shi.push({n,c,t})};
/* 6匹を、前後2列に ならべる。体が画面の外へ出ない幅にする */
const J6=['kuro','kurokiji','shiro','hachi','mike','chatora'],narabi=(L=J6,v0=.70)=>{NK.updateCam(0);const hw=Math.min(2.5,NK.unproject(innerWidth,0,0).x-NK.cam.x),yk=yoko(),n=L.length;return L.map((k,i)=>{const b=i<3,x=(yk?0:NK.cam.x)+((i%3)-1)*hw*(b?.52:.66)+(b?hw*.0:0),c=put(k,x,F.y((yk?v0+.02:v0)+(b?0:.095)),(b?.80:.98)*(yk?.84:Math.min(1,hw/1.55)),b?0:.55,-x*.10);c.sj=i;c.look=V(0,2.5,9);return c})};
const oke=F0=>F.y(F0);

/* ━━ 1 川べり ━━ */
let me;
X.start=async()=>{NK.akari=0;reset();X.scene='kawa';await mise('kawa');F.light('yoru');cam();me=put('kurokiji',yoko()?.8:.45,F.y(yoko()?.80:.80),1.1,.1,-.15);me.look=V(0,2.6,9);fade(false,1.4);sfx('wind',2.4);await wait(1.1);$('title').hidden=false;sfx('chime');await mateya(3.6);$('title').hidden=true;
 await hana(me,'ニャ。\nあなたを さがしていたニャ');await hana(me,'前世の あなたが、\n忘れものを したままなんだニャ');if(NK.card.made)await hana(me,(NK.san(NK.card.data.s)||'だれか')+'から、\nお手紙も あずかっているニャ');X.kiku()};
/* 下の札に 足もとが かくれる高さ */const oku=id=>{NK.updateCam(0);return yoko()?F.y(.80):NK.unproject(0,Math.min(innerHeight*.80,$(id).getBoundingClientRect().top+innerHeight*.035),.1).y};
X.kiku=async()=>{NK.akari=0;if(X.scene!=='kawa'){reset();await mise('kawa');F.light('yoru');cam();fade(false,.4)}X.scene='kiku';$('ume').hidden=false;me=put('kurokiji',yoko()?-.9:.35,oku('ume'),yoko()?.95:innerHeight<620?.8:.86,.1,yoko()?.2:0);me.look=V(0,2.6,9);yoko()||U.say(me,'だれのか、\n台帳で 調べるニャ');naku(me);await osu('ugo');sfx('snap');$('ume').hidden=true;U.hush();kioku();X.toi()};
/* 生年月日（このスマホの中だけ） */
const hi=(p,d)=>{const y=$(p+'y'),m=$(p+'m'),q=$(p+'d'),N=new Date().getFullYear(),op=(s,v,t)=>{const o=E('option','',t);o.value=v;s.append(o)};const wa=v=>v>=2019?'令'+(v-2018||''):v>=1989?'平'+(v-1988):v>=1926?'昭'+(v-1925):'大'+(v-1911);for(let v=N;v>=1920;v--)op(y,v,v+'（'+wa(v)+'）');for(let v=1;v<13;v++)op(m,v,v+'月');const nd=()=>{const k=+q.value||1,n=new Date(+y.value,+m.value,0).getDate();q.replaceChildren();for(let v=1;v<=n;v++)op(q,v,v+'日');q.value=Math.min(k,n)};y.value=d[0];m.value=d[1];nd();q.value=d[2];y.onchange=m.onchange=nd;return()=>[+y.value,+m.value,+q.value]};
let um,ai;const kioku=()=>{X.um=um()};

/* ━━ 2 3つの質問 ━━ */
X.toi=async()=>{X.scene='toi';for(let i=0;i<3;i++){const t=NK.TOI[i];me.root.visible=false;$('tq').textContent=t.q;const g=$('ta');g.replaceChildren(...t.a.map(a=>E('button','',a)));$('toi').hidden=false;const c=me=put(t.c,yoko()?-.9:.35,oku('toi'),yoko()?.95:innerHeight<620?.8:.95,.1,yoko()?.2:0);c.look=V(0,2.6,9);F.puff(c.hx,c.hy+.5,.6);sfx('pop');c.hopUp(.12,.3);naku(c);g.replaceChildren();
  await new Promise(r=>t.a.forEach((a,k)=>{const b=E('button','',a);b.type='button';b.onclick=()=>{if(b.parentNode!==g||g.dataset.z)return;g.dataset.z=1;X.ans[i]=k;b.className='on';sfx('snap');c.face('happy');wait(.55).then(()=>{delete g.dataset.z;r()})};g.append(b)}));$('toi').hidden=true;c.face('normal')}
 X.id=NK.maeOf(...X.um,X.ans);X.kura()};

/* ━━ 3 蔵で、台帳をめくる ━━ */
const kami=(i,x)=>{const p=E('div','kj');if(i<0)return p;const v=D[i];return P(p,E('small','',J[v.j].n),E('b','',v.n),E('p','',x?v.d:'……'))};
X.kura=async()=>{NK.akari=0;await fade(true,.5);reset();X.scene='kura';await mise('kura');F.light('yoru');cam();const L=narabi(J6,yoko()?.70:.66);L.forEach((c,i)=>su('sagasu',c,i*.4));await fade(false,.6);await hana(L[4],'この中の、\nどこかに あるはずよ',2.6);$('chou').hidden=false;const n=[];while(n.length<9){const k=Math.floor(rnd(D.length));if(k!==X.id&&n[n.length-1]!==k)n.push(k)}let z=0;$('p0').replaceChildren(kami(-1));$('p1').replaceChildren(P(E('div','kj hyo'),E('b','','前世\n台帳')));$('chou').className='';$('cs').textContent='あなたの頁を、さがします';
 const meku=async k=>{const q=$('p1');q.classList.remove('mk');void q.offsetWidth;q.classList.add('mk');sfx('paper');await wait(.16);$('p0').replaceChildren(kami(z>1?n[(z-2)%9]:-1));q.replaceChildren(kami(k));z++};
 const KO=['ちがうニャ','この人じゃないニャ'];for(let t=0;t<3;t++){$('cgo').disabled=false;$('cgo').textContent=t?'もっと めくる':'台帳を めくる';await osu('cgo');$('cgo').disabled=true;$('cs').textContent='';if(t<2){for(let i=0;i<3;i++){await meku(n[t*3+i]);await wait(.24)}const c=L[t?5:0];$('cs').textContent=KO[t];naku(c);c.hopUp(.1,.3)}else{for(let i=0;i<5;i++){await meku(n[(6+i)%9]);await wait(.05+i*.05)}await meku(X.id);sfx('find');$('chou').className='atta';L.forEach(c=>{su('',c);c.face('happy');c.hopUp(.2,.4)});$('cs').textContent='あった！！';naku(L[1]);await wait(1.5);sfx('snap');await wait(1.2)}}
 U.hush();$('chou').hidden=true;await hana(L[1],'この時代へ、\nむかえに 行くニャ！',2);X.machi()};

/* ━━ 4 前世の町 ━━ */
const kiru=(c,i)=>NK.mibun(c,i);
X.machi=async()=>{const v=D[X.id],j=J[v.j];if(NK.CONFIG.SHINA)new Image().src=shina(X.id);await fade(true,.5);reset();X.scene='machi';await mise(j.e);F.light(j.l);cam();const L=narabi(J6,yoko()?.70:.61);L.forEach(c=>c.root.visible=false);U.caption(j.n,j.s);sfx('bigbell');await fade(false,.8);await mateya(2.6);U.caption('');
 const ue=()=>({wy:L[0].hy+1.66*L[0].hs}),de=async(c,k)=>{c.root.visible=true;F.puff(c.hx,c.hy+.4,.5);sfx('pop');c.hopUp(.12,.3);if(k!==undefined)kiru(c,k);c.look=V(0,2.6,9);await wait(.4)};
 const[a,b,c3,d4,e5,f6]=L;await de(e5,v.c);await hana(e5,'前世の あなたは、');sfx('grow');U.caption(v.n,v.d);e5.face('happy');su('te',e5);await mateya(5);U.caption('');su('',e5);e5.pose({alx:-1,arx:-1,alz:-.1,arz:-.1});
 await de(d4,v.c===7?6:7);await hana(d4,'町での 評判は……',1.8);U.caption('「'+v.h+'」');sfx('sparkle');await mateya(3.8);U.caption('');
 await de(f6,v.c===8?6:8);U.say(f6,v.g);naku(f6);await wait(.1);U.caption('口ぐせ');await mateya(4);U.hush();U.caption('');
 await de(a);await hana(a,'好物は、\n'+v.s+'ニャ');await de(b);await de(c3);
 /* 今も残っているクセ：答えられる */let n=0;for(;n<3;n++){await hana(c3,n?'じゃあ、これは？':'そのクセ、\n今も 残っているはずよ',2,ue());U.caption(v.k[n],'今の あなたも、そうじゃない？');sfx('chime');const r=await erabu(['当たってる！','ちがうかも']);U.caption('');if(!r){sfx('find');for(const c of L){c.face('happy');c.hopUp(.18,.4)}F.spark(0,oke(.55),.3,40,{sp:2.4,g:1,life:1.4});await hana(b,'やっぱり！\nまちがいないニャ',2.2,ue());break}await hana(f6,n<2?'あれ、\nおかしいな……':'生まれ変わって、\nなおったんだね！',2.2,ue())}X.kuse=Math.min(n,2);
 X.wasure()};
const erabu=L=>new Promise(r=>{$('tq').textContent='';const g=$('ta');g.replaceChildren();delete g.dataset.z;L.forEach((t,i)=>{const b=E('button','',t);b.type='button';b.onclick=()=>{$('toi').hidden=true;sfx('snap');r(i)};g.append(b)});$('toi').hidden=false});

/* ━━ 5 忘れもの ━━ */
const shina=i=>'pic/w'+i+'.webp';
X.wasure=async()=>{const v=D[X.id],b=$('tsb');for(const k in NK.cats){NK.cats[k].face('normal')}await hana(NK.cats.kurokiji,'これが、\nあなたの 忘れものニャ',2.4);X.scene='wasure';$('tsi').hidden=$('tsn').hidden=true;b.firstElementChild.style.display='';$('tsu').className='';b.className='';$('tst').textContent='つつみを 3回 押して、ほどいてね';$('tsu').hidden=false;sfx('thud');
 for(let i=0;i<3;i++){await osu('tsb');b.className='';void b.offsetWidth;b.className='yu yu'+i;sfx(i<2?'paper':'snap');await wait(.3)}
 NK.akari=1;$('tsu').className='ake';sfx('bigbell');b.firstElementChild.style.display='none';if(NK.CONFIG.SHINA){$('tsi').src=shina(X.id);$('tsi').hidden=false}else $('tsn').hidden=false;$('tst').textContent=v.w;await wait(.6);sfx('sparkle');await wait(1.6);$('tst').textContent=v.w+'\n\n手紙が 入っています';await wait(1.8);tegami()};
/* 前世のあなたからの手紙。便せんは、送る手紙と同じ物を使う */
let tid=0;const tegami=async()=>{const v=D[X.id],me=++tid,p=$('paper'),L=$('letter'),b=$('pbox');p.replaceChildren();const add=(k,t)=>{const e=E('p',k+' wait',t);p.append(e)};add('to','生まれ変わった わたしへ');add('l sp','\u3000');v.t.split('\n').forEach(t=>add(t?'l':'l sp',t||'\u3000'));add('from',J[v.j].n+'の わたしより');add('ps','今週やってみる事\n'+v.y);$('lgo').textContent='前世の札を もらう';$('lgo').onclick=()=>{if(me!==tid)return;tid++;L.hidden=true;$('tsu').hidden=true;sfx('paper');X.fuda()};L.className='';L.hidden=false;b.scrollTop=0;sfx('paper');await wait(.06);L.className='on';await wait(1);for(const e of[...p.children]){if(me!==tid)return;if(e.classList.contains('ps')){await wait(.9);sfx('chime')}e.classList.remove('wait');const o=e.offsetTop+e.offsetHeight-b.clientHeight*.8;if(o>b.scrollTop)b.scrollTo({top:o,behavior:NK.calm?'auto':'smooth'});await wait(e.classList.contains('sp')?.16:.6)}};

/* ━━ 6 前世の札 ━━ */
const mita=()=>{try{return JSON.parse(localStorage.getItem('mae-mita'))||[]}catch(e){return[]}},mitaTasu=i=>{const L=mita();if(!L.includes(i)){L.push(i);try{localStorage.setItem('mae-mita',JSON.stringify(L))}catch(e){}}};
const kado=i=>{const v=D[i],p=E('div','kado');P(p,E('small','',J[v.j].n+'　'+J[v.j].s),E('p','kk','前世の あなたは'),E('h3','',v.n),E('p','kd',v.d));if(NK.CONFIG.SHINA){const m=E('img');m.src=shina(i);m.alt=v.w;p.append(m)}const l=E('dl');for(const[a,b]of[['口ぐせ','「'+v.g.replace(/\n/g,'')+'」'],['好物',v.s],['今も残るクセ',v.k[X.kuse||0]],['忘れもの',v.w],['今週やってみる事',v.y]])P(l,P(E('div'),E('dt','',a),E('dd','',b)));P(p,l,E('p','cc','仕事は 本当にあったもの。ほかは 猫たちの作り話です。'));return p};
X.fuda=()=>{X.scene='owari';mitaTasu(X.id);for(const k in NK.cats)NK.cats[k].face('happy');$('kek0').replaceChildren(kado(X.id));$('kek').hidden=false;$('kek').firstElementChild.scrollTop=0;sfx('chime');$('k1').onclick=()=>{$('kek').hidden=true;X.shimai()}};
X.shimai=()=>{const c=NK.card;$('gm').hidden=false;if(c.made&&!X.yonda){X.yonda=1;c.tegami(()=>{if(c.data.k!=='')X.futari(X.id,+c.data.k,'あなた',NK.san(c.data.s)||'送った人');else X.menu()},'つづきを見る');return}X.menu()};

/* ━━ 7 ふたりの前世 ━━ */
X.aite=()=>$('ait').hidden=false;
X.futari=async(a,b,na,nb)=>{const r=NK.FUTARI(a,b,na,nb);$('ft').textContent=r.t;const g=$('fj');g.replaceChildren();[[a,na],[b,nb]].forEach(([i,n],k)=>{const p=E('p','',''),v=D[i];P(p,E('small','',n),E('b','',v.n),E('span','',J[v.j].n));g.append(p);if(!k)g.append(E('i','','と'))});const m=$('fmm');m.replaceChildren();$('fi').textContent='';$('fi').className='';$('futa').hidden=false;$('futa').firstElementChild.scrollTop=0;sfx('bigbell');const id=NK.run();for(const t of r.m){await wait(1);if(id!==NK.run()||$('futa').hidden)return;m.append(E('p','',t));sfx('paper');await wait(1.2)}await wait(.6);if(id!==NK.run()||$('futa').hidden)return;$('fi').textContent=r.i;$('fi').className='on';sfx('sparkle');for(const k in NK.cats){const c=NK.cats[k];if(c.root.visible){c.face('happy');c.hopUp(.18,.4)}}};

/* ━━ 8 ゲーム だれの忘れもの？ ━━ */
const maze=L=>{L=[...L];for(let i=L.length;i-->1;){const j=Math.floor(rnd(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
X.game=()=>{const Q=maze(D.map((_,i)=>i)).slice(0,8);let n=0,ok=0;const G=$('g5'),q=()=>{const i=Q[n],v=D[i];$('g1').textContent=(n+1)+' / 8 問';$('g2').textContent=ok+'個 とどけた';$('g3').replaceChildren();if(NK.CONFIG.SHINA){const m=E('img');m.src=shina(i);m.alt='';$('g3').append(m)}$('g4').textContent=v.w;$('g6').textContent='だれの 忘れもの？';$('g6').className='';$('g7').hidden=true;G.replaceChildren();let z=0;
  const so=maze(D.map((_,k)=>k).filter(k=>k!==i)).slice(0,2);for(const k of maze([i,...so])){const b=E('button','',D[k].n);b.type='button';b.onclick=()=>{if(z)return;z=1;const s=k===i;if(s)ok++;sfx(s?'find':'boing');b.className=s?'yo':'ng';for(const o of G.children)if(o.textContent===v.n)o.className='yo';$('g2').textContent=ok+'個 とどけた';$('g6').textContent=(s?'とどいた！ ':'')+v.n+'は、'+v.d;$('g6').className='kai';mitaTasu(i);$('g7').textContent=n<7?'つぎの 忘れもの':'けっかを見る';$('g7').hidden=false};G.append(b)}};
 $('g7').onclick=()=>{sfx('snap');if(++n<8)return q();$('g3').replaceChildren();G.replaceChildren();$('g1').textContent='けっか';$('g4').textContent=ok>7?'忘れものとどけの 神さま':ok>5?'前世の 町の 名物さん':ok>2?'見習いの 配達猫':'まいごの 配達猫';$('g6').className='';$('g6').textContent='8個のうち、\n'+ok+'個 とどけました。';$('g7').textContent='もう一度';sfx('bigbell');$('g7').onclick=()=>X.game()};$('g8').onclick=()=>$('gam').hidden=true;$('gam').hidden=false;q()};
/* 前世台帳 */
X.zukan=()=>{const L=mita(),g=$('zg');g.replaceChildren();$('zn').textContent=L.length+' / 24 の仕事に 出会いました';D.forEach((v,i)=>{const a=L.includes(i),b=E('div',a?'':'mi');if(a&&NK.CONFIG.SHINA){const m=E('img');m.src=shina(i);m.alt='';m.loading='lazy';b.append(m)}P(b,E('small','',J[v.j].n),E('b','',a?v.n:'？？？'),E('p','',a?v.d:'これから 会います'));g.append(b)});$('zuk').hidden=false;$('zg').scrollTop=0};
X.menu=()=>{sfx('pop');$('m5').hidden=!NK.card.made;$('menu').hidden=false};

/* 見本の絵を作る時だけ使う場面 */
X.og=async()=>{reset();X.scene='machi';await mise('edo');F.light('yuu');cam();const L=narabi(J6,.72);NK.mibun(L[3],7);NK.mibun(L[4],6);NK.mibun(L[5],8);L.forEach(c=>c.face('happy'))};
X.setup=()=>{F=NK.F;U=NK.ui;A=NK.audio;cam();um=hi('u',[1970,1,1]);ai=hi('a',[1970,1,1]);const m=(i,f)=>$(i).onclick=()=>{$('menu').hidden=true;f()};m('m1',X.aite);m('m2',()=>NK.card.openForm());m('m3',X.game);m('m4',X.zukan);m('m5',()=>NK.card.tegami(()=>X.menu(),'もどる'));m('m6',()=>{$('kek0').replaceChildren(kado(X.id));$('kek').hidden=false;$('k1').onclick=()=>{$('kek').hidden=true}});m('m7',()=>X.kiku());$('menu').onclick=e=>{if(e.target===$('menu'))$('menu').hidden=true};$('gm').onclick=X.menu;$('zx').onclick=()=>$('zuk').hidden=true;$('ax').onclick=()=>$('ait').hidden=true;
 $('ago').onclick=()=>{const n=[...$('an').value.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim()].slice(0,12).join('');$('ait').hidden=true;X.futari(X.id,NK.maeP(...ai()),'あなた',NK.san(n)||'その人')};$('f1').onclick=()=>NK.card.openForm();$('f2').onclick=()=>{$('futa').hidden=true;X.aite()};$('f3').onclick=()=>$('futa').hidden=true};
}
