/* ふたつの年を、光の道で つなぐ場面と、くらべる札 */
'use strict';
{
const T=THREE,X=NK.story,{wait,tween,mix,clamp,rnd}=NK,$=i=>document.getElementById(i),N=NK.NEN,sfx=(...a)=>NK.audio.sfx(...a);
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};let nm='',ny=0;
/* 相手の年を えらぶ */
const mis=y=>{ny=clamp(Math.round(y),1926,2026);$('fug').textContent=NK.gen(ny);$('fus').textContent=ny+'年';$('fur').value=ny};
X.futari=()=>{$('fu1').textContent=NK.gen(X.y)+'の町から、\n道を のばします。';mis(ny||clamp(X.y-28,1926,2026));$('futari').hidden=false};
$('fur').oninput=()=>{mis(+$('fur').value);sfx('tick',ny%5)};$('fum').onclick=()=>{mis(ny-1);sfx('tick')};$('fup').onclick=()=>{mis(ny+1);sfx('tick',2)};$('fux').onclick=()=>$('futari').hidden=true;
$('fug2').onclick=()=>{nm=[...$('fun').value.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim()].slice(0,12).join('');$('futari').hidden=true;X.michi(X.y,ny,nm)};
/* 言い方 */
const yobu=(n,y)=>n||NK.gen(y)+'生まれの人';
const bunsho=(a,b)=>{const d=b.y-a.y;return d?(a.n||NK.gen(a.y)+'生まれの人')+'が '+d+'歳に なる年に、\n'+yobu(b.n,b.y)+'が 生まれました。':'ふたりは、同じ年の生まれです。'};
/* 光の道。1年に ひとつ、あかりがともる */
X.michi=async(y1,y2,na,moto)=>{const y0=X.y,F=NK.F,U=NK.ui;await X.maku();X.scene='michi';document.body.classList.add('michi');X.cam();
 let a={y:y1,n:'あなた'},b={y:y2,n:na||''};if(b.y<a.y)[a,b]=[b,a];const eA=NK.eOf(a.y,'m');let eB=NK.eOf(b.y,'m');if(eA===eB)eB=NK.eOf(b.y,'t');
 try{await F.miseru(eA,0);await F.tonari(eB)}catch(e){X.machi();return}F.u.uC.value=1;F.u.uX.value=.5;F.u.uS.value=.22;F.light(NK.CONFIG&&'yuu');F.u.uBr.value=.62;
 const L=$('nira');[a,b].forEach((q,i)=>{L.children[i].children[0].textContent=NK.gen(q.y);L.children[i].children[1].textContent=q.n||q.y+'年'});L.hidden=false;
 NK.updateCam(0);const hw=Math.min(2.6,NK.unproject(innerWidth,0,0).x-NK.cam.x),yk=innerWidth>=innerHeight,q=yk?.9:1,P={hachi:[-.76,.80,.48],kijitora:[-.53,.73,.38],kuro:[-.30,.80,.48],mike:[.30,.80,.48],shiro:[.53,.73,.38],chatora:[.76,.80,.48]},C=[];
 for(const k in P){const[x,v,s]=P[k],c=X.put(k,x*hw,F.y(v-(yk?.03:0)),s*q,.1,-x*.2);c.sj=C.length;c.look=new T.Vector3(0,2.6,9);C.push(c)}
 await X.maku(1);const id=NK.run(),ok=()=>id===NK.run(),G=new T.Group();NK.scene.add(G);X.kesuTo(G);
 U.say(NK.cats.kijitora,'ふたつの町が、\nとなりどうしだニャ',{wy:F.y(.625)});sfx('chime');await wait(2.8);if(!ok())return;U.hush();
 const d=b.y-a.y,n=clamp(d+1,2,101),D=clamp(n*.13,2.6,7),yv=F.y(yk?.64:.615),yh=F.y(yk?.45:.40)-yv,H=[];U.caption(d?'あいだの '+d+'年に、\nあかりを ともします':'同じ年の、ふたつの あかり');NK.akari=1;await wait(1.5);
 const om=NK.OMOI.filter(o=>o.v[0]>a.y&&o.v[0]<b.y&&!o.v[5]);let i0=-1;
 await tween(D,k=>{if(!ok())return;const i=Math.min(n-1,Math.floor(k*n));while(i0<i){i0++;const u=n>1?i0/(n-1):.5,x=mix(-hw*.94,hw*.94,u),y=yv+Math.sin(u*Math.PI)*yh,s=NK.glow(i0===0||i0===n-1?'#fff2b0':'#ffc860',clamp(5/n,.24,.7),.95);s.position.set(x,y,.9);s.s0=s.scale.x;G.add(s);H.push(s);if(i0%Math.ceil(n/24)===0)sfx('glow',i0%12);const yy=a.y+i0;const o=om.find(o=>o.v[0]===yy);if(o)U.caption(yy+'年',o.v[1]);else if(!om.length||i0===0)U.caption(yy+'年')}F.u.uBr.value=mix(.62,1,k)},'lin');if(!ok())return;
 /* つながる */await wait(.5);if(!ok())return;sfx('bigbell');U.caption(d?'ふたつの町が、\nつながりました。':'同じ年の、\nふたつの あかりです。');for(const s of H)tween(1.2,k=>s.scale.setScalar(s.s0*(1+.7*Math.sin(k*Math.PI))));
 for(let r=0;r<3;r++){F.spark(rnd(-.5,.5)*hw,F.y(.36+r*.05),0,46,{sp:2.2,g:1,life:1.8,col:['#ffd070','#ff9ab0','#8ae0ff'][r]});for(const c of C){c.look=null;c.face('happy');c.hopUp(.16,.4)}sfx('sparkle');await wait(.7);if(!ok())return}
 C.forEach((c,i)=>X.shi('banzai',c,-i*.08));await wait(2.6);if(!ok())return;U.caption('');
 X.kurabe(a,b,om)};
/* くらべる札 */
X.kurabe=(a,b,om)=>{const g=$('kub'),row=(t,f)=>{const x=f(a.y),y=f(b.y);if(!x&&!y)return;const s=E('section'),w=E('div');if(a.y===b.y){w.append(E('p','',x));w.style.gridTemplateColumns='1fr'}else w.append(E('p','',x||'記録なし'),E('p','',y||'記録なし'));s.append(E('h4','',t),w);g.append(s)};
 $('kut').textContent=a.y===b.y?'同じ年の ふたり':(b.y-a.y)+'年の 光の道';$('kus').textContent=bunsho(a,b);g.replaceChildren();row('年',y=>NK.gen(y)+'（'+y+'年）');
 if(om.length){const s=E('section'),w=E('div','am');/* あいだの出来事を 3つ */const st=om.length<=3?om:[0,.5,1].map(k=>om[Math.round(k*(om.length-1))]);for(const o of st){const f=E('figure'),i=E('img');i.src='pic/'+o.e+'s.webp';i.alt='';f.append(i,document.createTextNode(o.v[0]+'年 '+o.v[1]));w.append(f)}s.append(E('h4','','あいだに あった 出来事'),w);g.append(s);w.style.display='flex'}
 row('はやったもの',y=>N[y].mono&&N[y].mono.n);row('ことば',y=>'「'+N[y].kt.w+'」');row('レコード大賞',y=>NK.UTA[y]&&'「'+NK.UTA[y][0][0]+'」');row('テレビ・ラジオ',y=>NK.BANGUMI[y]&&NK.BANGUMI[y][0]);row('アニメ・漫画',y=>NK.ANIME[y]&&NK.ANIME[y][0]);row('お米 10キロ',y=>N[y].kome&&NK.yen(N[y].kome));row('生まれた人の数',y=>N[y].uma&&'およそ '+Math.floor(N[y].uma/1e4)+'万人');row('同い年の 有名な人',y=>NK.UMARE[y]&&NK.UMARE[y].slice(0,2).map(v=>v.replace(/（.*/,'')).join('、'));
 $('kura').hidden=false;$('kura').firstElementChild.scrollTop=0;$('ku1').onclick=()=>NK.card.openForm();$('ku2').onclick=()=>{X.machi();X.futari()};$('ku3').onclick=()=>X.machi()};
/* あそぶ・送る */
X.menu=()=>{sfx('pop');$('m5').hidden=!NK.card.made;$('m7').hidden=X.y>2024;$('menu').hidden=false};const m=(i,f)=>$(i).onclick=()=>{$('menu').hidden=true;f()};m('m1',()=>X.futari());m('m2',()=>NK.card.openForm());m('m3',()=>X.game());m('m4',()=>X.omoide());m('m5',()=>NK.card.tegami(()=>{},'町に もどる'));m('mx',()=>{});m('m7',()=>X.imahe(()=>X.machi()));/* 紹介：サイトでは共通の「紹介する」を開く。無い時は、スマホの共有かコピー */
let stt=0;const o6=t=>{const e=$('sst');e.textContent=t;e.className='on';clearTimeout(stt);stt=setTimeout(()=>e.className='',3200)};X.shokai=()=>{const b=$('iej-share-btn');if(b){b.click();return}const u=NK.CONFIG.PAGE_URL;if(navigator.share)return navigator.share({title:'生まれた年の、猫の町',url:u}).catch(()=>{});if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>o6('作品のリンクを コピーしました。'),()=>o6(u));else o6(u)};
for(const b of document.querySelectorAll('.shk'))b.onclick=e=>{e.stopPropagation();sfx('pop');X.shokai()};
$('menu').onclick=e=>{if(e.target===$('menu'))$('menu').hidden=true};
/* 物語の おわり：手紙→送り主の年と つなぐ→町 */
X.shimai=async()=>{const c=NK.card;if(c.made&&!X.yonda){X.yonda=1;c.tegami(()=>{const y=+c.data.k;if(y)X.michi(X.y,y,NK.san(c.data.s)||'送った人');else{X.machi();X.menu()}},'つづきを見る');return}X.machi();wait(.8).then(()=>X.scene==='machi'&&X.menu())};
}
