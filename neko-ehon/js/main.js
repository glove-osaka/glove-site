/* 起動・描画のくり返し・画質の自動調整・ボタン */
'use strict';
(async()=>{
const $=id=>document.getElementById(id),raf=()=>new Promise(r=>setTimeout(r,16)),bar=p=>{$('lp').style.width=p+'%'},test=/[?&]test/.test(location.search);
const X=NK.story,U=NK.ui,A=NK.audio,B=NK.B;
/* 立体の絵を出せない端末では、文章だけの絵本にする */
const fallback=()=>{NK.dead=true;$('load').hidden=true;for(const i of['title','txt','mokujiB','menu'])$(i).hidden=true;$('stage').hidden=true;$('fb').hidden=false;$('top').hidden=true;NK.apply()};
try{await NK.initLang();NK.card.init();/* 届いた絵本：自分で選んだことがなければ、子ども向けの用件（お子さん・お孫さん・園や学校）はひらがな、ほかは漢字入りで始める */if(!NK.yomiSet&&NK.card.made&&![0,1,5].includes(NK.card.data.t))await NK.setYomi('k');bar(14);await Promise.race([Promise.all([document.fonts.load('40px "NK Kiwi"','金のさかなとちいさなうそ団'),document.fonts.load('600 20px "NK Klee"','ひっぱる')]),new Promise(r=>setTimeout(r,6000))]).catch(()=>{});bar(30);await raf();
  NK.init($('stage'));NK.makeTextures();B.init();bar(42);await raf();NK.makeCats();bar(74);await raf()}catch(e){console.error(e);fallback();return}
X.setup();U.bind($('stage'));
const pad=()=>{const t=innerWidth>innerHeight;document.body.classList.toggle('yoko',t);NK.pad={top:t?46:58,bottom:t?Math.min(160,innerHeight*.33):Math.max(178,Math.min(216,innerHeight*.262))};document.documentElement.style.setProperty('--pb',NK.pad.bottom+'px')};
const resize=()=>{pad();NK.resize()};resize();let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(resize,60)});$('stage').addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
/* ── 言葉の切りかえ ── */
const YO=[];const kotoba=()=>{NK.apply();for(const e of YO){e.hidden=NK.lang!=='ja';for(const b of e.children)b.setAttribute('aria-checked',b.dataset.y===NK.yomi)}for(const b of $('mkL').children)b.textContent=`${+b.dataset.i+1}　${NK.t(b.p.n)}`;NK.card.kotoba();NK.hyoushi&&NK.hyoushi()};
/* 題名は、言葉の長さに合わせて大きさと行を決める */
const dai=(g,w,h)=>{const s=NK.t('金のさかなと、\nちいさなうそ');g.direction=NK.lang==='ar'?'rtl':'ltr';g.textAlign='center';g.fillStyle='#ffe9b8';g.shadowColor='rgba(60,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;let f=118;const ft=n=>g.font=`${NK.lang==='ja'?500:700} ${n}px ${NK.font()}`;ft(f);const L=s.split('\n');while(f>60&&Math.max(...L.map(l=>g.measureText(l).width))>w-190){f-=3;ft(f)}g.textBaseline='middle';L.forEach((l,i)=>g.fillText(l,w/2,h*.225+(i-(L.length-1)/2)*Math.min(f*1.28,h*.145)))};
/* ── 表紙の絵：衣装を着た6匹を、その場で撮って貼る ── */
{const w=1320,h=Math.round(w*(B.D+.24)/(B.W+.36)),[c,g]=NK.cv(w,h),r=NK.renderer,k=NK.cats;g.fillStyle='#a62c26';g.fillRect(0,0,w,h);{const D=B.draw;g.save();g.globalAlpha=.20;g.strokeStyle='#ffcf8a';g.lineWidth=3;for(let y=-1;y<16;y++)for(let x=-1;x<16;x++)for(const q of[46,31,16]){g.beginPath();g.arc(x*96+(y%2)*48+24,y*64+48,q,Math.PI,0);g.stroke()}g.restore()}
  const kin='#f2cf82';g.strokeStyle=kin;g.lineWidth=9;g.strokeRect(34,34,w-68,h-68);g.lineWidth=3;g.strokeRect(52,52,w-104,h-104);
  for(const n in k)k[n].root.visible=false;const L=[['kuro',-2.15,-.5],['shiro',2.15,-.5],['mike',-1.12,-.2],['hachi',1.12,-.2],['boss',0,-.95],['chatora',0,.45]];L.forEach(([n,x,z])=>{const q=k[n];q.at(x,z+60,-x*.10);q.pose(null).face(n==='chatora'?'happy':'normal').snap();q.root.visible=true;q.blob.visible=false;for(let i=0;i<4;i++)q.update(.04);q.root.scale.setScalar(1)});k.boss.root.position.y=.72;
  const f=B.sakana('nibo',.62);k.chatora.sqG.add(f);f.position.set(0,.70,.58);k.chatora.pose({alx:-1.35,arx:-1.35,alz:-.32,arz:-.32}).snap();k.chatora.update(.04);
  const hid=[];NK.scene.children.forEach(o=>{if(!o.isLight&&o.visible&&!L.some(([n])=>k[n].root===o)){hid.push(o);o.visible=false}});B.light(B.LT.hiru,0);B.update(0);const fs=[NK.furU.uP1.value.z,NK.furU.uP2.value.z];NK.scene.background=new THREE.Color('#f9c877');const cam=new THREE.PerspectiveCamera(20,2,.1,200);cam.position.set(0,1.6,67.6);cam.lookAt(0,1.2,60);r.setPixelRatio(1);r.setSize(1100,550,false);r.render(NK.scene,cam);
  g.save();g.beginPath();g.roundRect(112,h*.40,w-224,h*.525,46);g.clip();{const dw=w-224,dh=dw/2;g.drawImage(r.domElement,112,h*.40-(dh-h*.525)/2,dw,dh)}g.globalCompositeOperation='multiply';g.globalAlpha=.8;g.drawImage(r.domElement,112,h*.40-((w-224)/2-h*.525)/2,w-224,(w-224)/2);g.globalAlpha=1;g.fillStyle='#d6cbbb';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';g.restore();g.strokeStyle=kin;g.lineWidth=10;g.beginPath();g.roundRect(112,h*.40,w-224,h*.525,46);g.stroke();
  k.chatora.sqG.remove(f);hid.forEach(o=>o.visible=true);NK.scene.background=new THREE.Color('#4a2c1c');NK.resize();
  NK.hyoushi=()=>{const[c3,q]=NK.cv(w,h);q.drawImage(c,0,0);dai(q,w,h);B.setCover(c3)};NK.hyoushi()}
bar(86);await raf();
const step=dt=>{NK.tick(dt);A.update(dt);for(const k in NK.cats)NK.cats[k].update(dt);X.after();B.update(dt);NK.updateCam(dt);U.place()};
let fr=0;NK.renderer.shadowMap.autoUpdate=false;const draw=()=>{/* 影は毎回描き直す（間を抜くと、影だけ遅れてブレて見える） */NK.renderer.shadowMap.needsUpdate=true;NK.renderer.render(NK.scene,NK.camera)};
/* 端末が重いときは、毛の層・影・細かさを自動で控えめにする */
if(matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=4){NK.quality=1;NK.setShells(11);NK.resize()}
let sm=17,nk=0,last=0,acc=0,n=0,cool=0,warm=0;const adapt=ms=>{if(warm++<6)return;acc+=Math.min(ms,250);n++;if(n<36&&!(acc>1500&&n>5))return;const a=acc/n;acc=n=0;if(cool>0){cool--;return}if(a>22&&NK.quality>0){NK.quality--;cool=1;kae=1}};
/* 画質の切りかえは、次の絵を描く直前にまとめて行う（白い一瞬やちらつきを出さない） */let kae=0;const kaeru=()=>{kae=0;NK.setShells(NK.quality?11:7);const s=NK.quality?1024:512,m=B.key.shadow;if(m.mapSize.x!==s){m.mapSize.set(s,s);if(m.map){m.map.dispose();m.map=null}}NK.resize()};
const loop=t=>{if(NK.dead)return;requestAnimationFrame(loop);const ms=t-last;last=t;if(document.hidden||ms<=0||!$('form').hidden)return;/* 時間の進みをならす。余りは少しずつ返し、動きを飛ばさない */const m=Math.min(60,ms);sm+=(m-sm)*.12;nk=Math.max(-40,Math.min(40,nk+m-sm));const h=Math.max(4,Math.min(50,sm+nk*.08));nk-=nk*.08;if(kae)kaeru();step(h/1000);draw();adapt(ms)};
/* ── ボタン ── */
let fromMenu=0;const on=(i,f)=>$(i).onclick=()=>{A.unlock();f()};on('hajime',()=>X.go(0));on('tsuzuki',()=>X.go(X.shiori()));on('mk0',()=>NK.card.openForm());
for(const[k,n]of NK.LANGS){const b=document.createElement('button');b.type='button';b.lang=k;b.textContent=n;b.onclick=async()=>{A.unlock();await NK.setLang(k);kotoba();U.show('gengo',false);if(document.body.classList.contains('yomu')&&!fromMenu)X.go(X.i);else if(!document.body.classList.contains('yomu'))X.cover()};$('geL').append(b)}
/* こども（ひらがな）と、おとな（漢字入り）の切りかえ。表紙と「ことば」の画面に出す（日本語の時だけ） */
for(const f of[e=>$('hajime').before(e),e=>$('geL').after(e)]){const e=document.createElement('div');e.className='yomi';e.setAttribute('role','radiogroup');e.setAttribute('aria-label','文字のえらび方');for(const[y,a,c]of[['','こども','ひらがな'],['k','おとな','漢字入り']]){const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.y=y;const s=document.createElement('b'),m=document.createElement('small');s.textContent=a;m.textContent=c;b.append(s,m);b.onclick=async()=>{A.unlock();if(NK.yomi===y)return;A.sfx('tick',5);await NK.setYomi(y,true);kotoba();const G=!$('gengo').hidden;U.show('gengo',false);if(document.body.classList.contains('yomu')){if(G&&!fromMenu)X.go(X.i)}else X.cover()};e.append(b)}YO.push(e);f(e)}
on('gengoB',()=>{for(const b of $('geL').children)b.setAttribute('aria-current',b.lang===NK.lang);U.show('gengo')});on('geX',()=>U.show('gengo',false));kotoba();on('m1',()=>NK.game());on('m2',()=>NK.card.openForm());on('m3',()=>X.go(0));on('m4',()=>{U.show('menu',false);fromMenu=1;moku()});on('gmou',()=>NK.game());on('gowa',()=>X.menu());
const moku=()=>{U.show('mokuji');$('mokuji').scrollTop=0;for(const b of $('mkL').children)b.setAttribute('aria-current',+b.dataset.i===X.i)};X.P.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.p=p;b.onclick=()=>{A.unlock();fromMenu=0;U.show('mokuji',false);X.go(i)};$('mkL').append(b)});on('mokujiB',moku);on('mkX',()=>{U.show('mokuji',false);if(fromMenu){fromMenu=0;U.show('menu')}});on('mkH',()=>{fromMenu=0;U.show('mokuji',false);X.cover()});
const vi=()=>{const m=A.mute()||A.vol()===0;$('snd').setAttribute('aria-pressed',m);$('snd').classList.toggle('off',m)};$('snd').onclick=()=>{A.unlock();A.mute(!A.mute());vi()};vi();
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
kotoba();X.cover();step(.016);draw();bar(100);await raf();$('load').classList.add('out');setTimeout(()=>$('load').hidden=true,700);if(location.hash==='#make')NK.card.openForm();
if(test){NK.step=(s,d=1/30,q)=>new Promise(async r=>{for(let t=0;t<s;t+=d){step(d);for(let i=0;i<5;i++)await 0}if(!q)draw();r()});NK.ready=true}else requestAnimationFrame(t=>{last=t;requestAnimationFrame(loop)});
})();
