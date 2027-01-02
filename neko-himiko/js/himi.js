/* 章のしくみ：章の登録・クイズ・ほんとうの歴史・章の終わりの画面。文は「ひらがな§漢字入り」で書ける */
'use strict';
{
const T=THREE,H=NK.H,{X,B,burst,hop,V,sfx,show}=H,{wait,shot,tween}=NK,t=NK.t,$=i=>document.getElementById(i),me=NK.me;
/* 「ひらがな§漢字入り」を分け、漢字入りの方を辞書に入れる */
const q=NK.kj=s=>{if(typeof s!=='string'||!s.includes('§'))return s;const[a,b]=s.split('§');NK.JK[a]=b;return a};
const VO={cream:1.3,abi:1.15,usumike:1.22,gin:.82,hyou:.70,ginge:.78,lilac:1.18,kemuri:.66,kijishiro:.95,kinme:1.1,ushi:.88,tare:1.5};
const s0=H.say,r0=H.read,g0=H.guide;H.say=(n,x,o={})=>s0(n,q(x),VO[n]?{p:VO[n],...o}:o);H.read=(s,v)=>r0(q(s),v);H.guide=(s,v)=>g0(q(s),v);
const{say,read}=H,HC=['#ffe27a','#fff','#c8e08a'];
const HM=NK.HM={say,HC,VO,SH:[]};
/* 役の名前。章ごとに変えられる */
const NMK={hai:'はいいろ せんせい§灰色先生',shiro:'ひみこ§卑弥呼',sabi:'おうさま§王さま',saba:'となりの おう§隣の王',boss:'むらおさ§村長',hachi:'おとうと§弟',/* ここから下は、役のない時の名前＝役者の名前 */mike:'ぶち',chatora:'とら',kuro:'くろ',siam:'シャム',chashiro:'きなこ',koge:'あんこ',cream:'あい',abi:'アビ',usumike:'はちわれ',gin:'アントニオJr.',hyou:'ターボ',ginge:'たわし',lilac:'クリーム',kemuri:'ぼわ',kijishiro:'アントニオ',kinme:'きら',ushi:'もう',tare:'はい'};
const nm=o=>{for(const k in o)X.NM[k]=q(o[k])};nm(NMK);
/* 芝居小屋では、役者の名前で出る */
const ZA={sabi:'サビ',boss:'える',chatora:'とら',kuro:'くろ',shiro:'しろ',mike:'ぶち',hachi:'イブ'};
/* 女王のかんむり（形は想像）。k=だれが かぶるか */
HM.kan=(on,n='shiro')=>{for(const w of['shiro','mike']){const k=H.c[w];if(!k)continue;if(!k.kan){if(w!==n||!on)continue;const g=k.kan=new T.Group(),m=NK.KH.std({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env,envMapIntensity:1.1});const r=me(new T.TorusGeometry(.47,.045,10,44),m,g,0,.37,-.05,Math.PI/2-.16);r.scale.set(1.04,1.04,1.6);for(let i=-3;i<=3;i++){const a=i*.42,h=.30-.05*Math.abs(i),z=me(new T.CylinderGeometry(.012,.05,h,10),m,g,Math.sin(a)*.47,.42+h/2,Math.cos(a)*.47-.07);z.scale.z=.4;me(new T.SphereGeometry(.045,12,10),i%2?'#c8402e':'#4aa886',g,Math.sin(a)*.47,.43+h,Math.cos(a)*.47-.07)}k.hat.add(g)}k.kan.visible=!!on&&w===n}};
/* 着がえ。どの衣装も一度だけ作り、あとは出し入れする */
HM.kigae=(n,key='yayoi',L)=>{const c=H.c[n],P=[c.out,c.hat,...c.arms];c.fk=c.fk||{yayoi:P.map(p=>p.children.filter(o=>!c.armMesh.includes(o)&&o!==(c.kan||0)))};if(c.fuku===undefined)c.fuku='yayoi';if(c.fuku===key)return;const vis=(k,v)=>c.fk[k]&&c.fk[k].forEach(a=>a.forEach(o=>o.visible=v));vis(c.fuku,false);if(!c.fk[key]){/* 前の服を外してから着せる（まとめる時に、まざらないように） */const old=P.map(p=>p.children.slice());old.forEach(a=>a.forEach(o=>{if(!c.armMesh.includes(o))o.parent.remove(o)}));NK.wear(c,L||[]);c.fk[key]=P.map(p=>p.children.filter(o=>!c.armMesh.includes(o)));old.forEach((a,i)=>a.forEach(o=>{if(!o.parent)P[i].add(o)}))}vis(key,true);c.fuku=key};
/* 章の登録 */
const on9=[];HM.onset=f=>on9.push(f);const st0=X.setup;X.setup=()=>{st0();on9.forEach(f=>f())};
NK.SHO=o=>{q(o.t);q(o.G.n);HM.SH[o.no]=o;o.i0=X.P.length;o.P.forEach((p,k)=>{p.sho=o.no;p.k=k;p.m=o.P.length+1;p.n=q(p.n);X.P.push(p)});X.P.push({n:q('クイズと まとめ§クイズとまとめ'),sho:o.no,k:o.P.length,m:o.P.length+1,f:async()=>{await quiz(o.Q);await matome(o)}})};
let ima=0;X.nom=i=>{const p=X.P[i];return p.sho?t(q('第{n}章§第{n}章'),{n:p.sho})+` ${p.k+1}／${p.m}`:t(q(p.n))};
X.mae=p=>{NK.KO.kieru();const s=p.sho;ima=s;nm(NMK);const o=HM.SH[s];for(const n in H.c)HM.kigae(n);if(!o){nm(ZA)}else{o.nm&&nm(o.nm);Object.assign(NK.EP.music,o.music);o.kigae&&o.kigae()}HM.kan(s>=3&&s<=9)};HM.ima=()=>ima;
/* 問題。まちがえても、やりなおせる */
const toi=async(s,L,ok,koto)=>{for(;;){const i=await H.U.choice(t(q(s)),L.map(x=>t(q(x))));if(i===ok){sfx('chime');burst(0,1.6,3.4,30,HC);hop('hai',.35);await say('hai',koto,{f:'happy'});return}sfx('slip');await say('hai','おしい！\nもういちど、\nかんがえて みよう。§おしい！\nもう一度、\n考えてみよう。',{f:'normal'})}};
const quiz=async L=>{await H.enter('oshie',[['hai',0,2.75]]);H.c.hai.look=NK.camera.position;await shot({x:0,y:1.55,z:2.2,w:4.8,h:4.2,pitch:.22},1);await say('hai','クイズだよ。\n3もん、とけるかな？§クイズだよ。\n3問、解けるかな？',{f:'happy'});for(const a of L)await toi(...a)};
/* ほんとうの歴史 → 章の終わりの画面 */
const ruby=(p,d)=>{p.replaceChildren();if(NK.lang!=='ja'&&d.some(x=>typeof x!=='string')){p.append(t(d.map(x=>typeof x==='string'?q(x):x[0]).join('')));return}for(const x of d){if(typeof x==='string'){p.append(t(q(x)));continue}const r=document.createElement('ruby'),k=document.createElement('rt');r.append(x[0]);k.textContent=x[1];r.append(k);p.append(r)}};
HM.rekishi=o=>new Promise(r=>{const R=o.R;ruby($('oD'),R.d);$('oW').textContent=t(q(R.w));$('oI').textContent=t(q(R.i));$('oCall').textContent=t(q(R.s));$('oL').replaceChildren(...R.L.map(x=>{const l=document.createElement('li');l.textContent=t(q(x));return l}));sfx('paper');H.U.hush();show('txt',false);$('oshie').scrollTop=0;show('oshie');$('oOK').onclick=()=>{sfx('tick',5);show('oshie',false);r()}});
const matome=async o=>{await say('hai','ぜんもん せいかい！\nさいごに、ほんとうの れきしを\nまとめて おこう。§全問正解！\n最後に、本当の歴史を\nまとめておこう。',{f:'happy'});await HM.rekishi(o);owari(o.no)};
const owari=X.owari=n=>{NK.newRun();H.U.clear();const o=HM.SH[n],s=HM.SH[n+1];$('sN').textContent=t(q('第{n}章 おしまい§第{n}章 おしまい'),{n});$('sT').textContent=t(q(o.t));$('s1').textContent=s?t(q('第{n}章へ　{t}§第{n}章へ　{t}'),{n:n+1,t:t(q(s.t))}):t(q('しばいごやへ もどる§芝居小屋へ戻る'));$('s1').onclick=()=>{NK.audio.unlock();sfx('tick',5);X.go(o.i0+o.P.length+1)};$('s2').textContent=t(q('ゲームで あそぶ『{t}』§ゲームで遊ぶ『{t}』'),{t:t(q(o.G.n))});$('s2').onclick=()=>HM.asobu(n,()=>owari(n));$('s3').textContent=t(q('この章を もういちど§この章をもう一度'));$('s3').onclick=()=>{sfx('tick',5);X.go(o.i0)};sfx('chime');show('shoend')};
/* ゲーム：どこから来ても、同じ所へもどる */
let modori=null;HM.asobu=(n,f)=>{NK.audio.unlock();show('shoend',false);NK.KO.kieru();if(f)modori=f;const o=HM.SH[n],p={sho:n,k:9,m:9};X.mae(p);NK.GNO=n;HM.kan(n>=2&&n<=8);if(n===10)HM.kan(true,'mike');NK.gameS=NK.GSS[n];NK.game=NK.GS[n];NK.game()};
HM.owaru=()=>{const f=modori;modori=null;show('gkekka',false);f?f():X.menu()};
X.menu=()=>{NK.KO.hyoushi(true);X.menu0()};
/* 景色づくりで よく使う形 */
HM.keep=o=>{o.traverse(m=>m.userData.keep=1);return o};HM.tatsu=(G,o,x,z,s=1,ry=0)=>{HM.keep(o);o.position.set(x,0,z);o.scale.setScalar(s);o.rotation.y=ry;o.userData.tata=1;G.add(o);return o};
/* 字や絵を書いた板 */
HM.kaku=(w,h,f)=>{const[c,g]=NK.cv(w,h);f(g,w,h);return NK.tex(c)};
/* まとめて出すための、ならべ方 */
HM.dasu=(L,d=.09)=>L.map((o,i)=>{const s=o.scale.x;o.scale.setScalar(.01);wait(i*d).then(()=>tween(.35,v=>o.scale.setScalar(s*v+.01),'back'));return o});
}
