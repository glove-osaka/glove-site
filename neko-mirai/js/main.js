/* 起動・描画のくり返し・画質の自動調整 */
'use strict';
(async()=>{
const $=id=>document.getElementById(id),raf=()=>new Promise(r=>setTimeout(r,16));const bar=p=>{$('lp').style.width=p+'%'};
const test=/[?&]test/.test(location.search);
const fallback=()=>{NK.card.init();$('load').hidden=true;$('fb').hidden=false;$('stage').hidden=true;$('title').hidden=true;$('fade').className='';let t=performance.now();const f=()=>{const n=performance.now();NK.tick(Math.min(.05,(n-t)/1000));t=n;requestAnimationFrame(f)};f();$('fbgo').onclick=()=>{$('fb').hidden=true;NK.card.playLetter()}};
/* 作る画面で開いた時は、すぐに出す。物語は後ろで準備する */
if(location.hash==='#make'){NK.card.init();$('form').classList.add('saki');NK.card.openForm()}
try{
  bar(20);await Promise.race([Promise.all([document.fonts.load('40px "NK Kiwi"','未来から届いた'),document.fonts.load('600 20px "NK Klee"','ありがとう'),document.fonts.load('600 20px "NK Klee"',decodeURIComponent('%E6%A7%98'))]),new Promise(r=>setTimeout(r,6000))]).catch(()=>{});bar(35);await raf();
  await NK.loadPics(p=>bar(35+p*20));NK.init($('stage'));NK.makeTextures();bar(58);await raf();NK.makeCats();bar(74);await raf();NK.makeStage();NK.makeMirai();bar(86);await raf();
}catch(e){console.error(e);fallback();return}
const U=NK.ui,A=NK.audio,F=NK.F,X=NK.story;NK.card.init();NK.card.ready();U.bind($('stage'));X.setup();NK.resize();
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(NK.resize,60)});
/* 画面のメモリが足りなくなった時は、場所を覚えてから読みこみ直す。くり返す時は、手紙だけを届ける */
$('stage').addEventListener('webglcontextlost',e=>{e.preventDefault();NK.dead=true;let ok=0;try{X.here();const t=+(sessionStorage.getItem('mr-lost')||0);if(Date.now()-t>90000){sessionStorage.setItem('mr-lost',Date.now());ok=1}}catch(_){}if(ok)location.reload();setTimeout(fallback,ok?4000:0)});
const step=dt=>{dt*=(NK.slow||1)*(1);NK.tick(dt);A.update(dt);for(const k in NK.cats)NK.cats[k].update(dt);F.update(dt);NK.F.mUpdate(dt);NK.updateCam(dt);U.place()};
const draw=()=>NK.renderer.render(NK.scene,NK.camera);
/* 端末が重いときは、毛の層・影・細かさを自動で控えめにする */
if(matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=4){NK.quality=1;NK.setShells(11);NK.resize()}
let sm=17,last=0,acc=0,n=0,cool=0,warm=0;const adapt=ms=>{if(warm++<6)return;acc+=Math.min(ms,250);n++;if(n<36&&!(acc>1500&&n>5))return;const a=acc/n;acc=n=0;if(cool>0){cool--;return}if(a>21&&NK.quality>0){NK.quality--;cool=1;NK.setShells(NK.quality?11:7);NK.resize()}};
const loop=t=>{if(NK.dead)return;requestAnimationFrame(loop);const ms=t-last;last=t;if(document.hidden||ms<=0)return;sm+=(Math.min(50,ms)-sm)*.2;const dt=Math.abs(ms-sm)<9?sm/1000:Math.min(.05,ms/1000);step(dt);if($('letter').classList.contains('done')||!$('form').hidden||!$('ki').hidden)return;draw();adapt(ms)};
/* ボタン */
/* 「とばす」のすぐあとは、同じ場所に出る「手紙を読む」を押しても反応しない */
let skT=-9;new MutationObserver(()=>{if($('skip2').hidden)skT=performance.now()}).observe($('skip2'),{attributes:true,attributeFilter:['hidden']});$('skip').onclick=()=>{if(performance.now()-skT<1500)return;A.unlock();X.letter(true)};$('m8').onclick=()=>X.ki();$('shk').onclick=()=>{$('shou').hidden=true;X.ki();$('kix').dataset.b=1};$('kix').onclick=()=>{$('ki').hidden=true;if($('kix').dataset.b){delete $('kix').dataset.b;$('shou').hidden=false}};$('m4').onclick=()=>{A.unlock();X.start()};$('m5').onclick=()=>{A.unlock();X.shou()};$('m1').onclick=()=>{A.unlock();NK.card.openForm()};$('m7').onclick=()=>{A.unlock();X.prime();X.roll(1)};$('mk0').onclick=()=>{A.unlock();X.shou()};$('shx').onclick=()=>$('shou').hidden=true;$('shou').onclick=e=>{if(e.target===$('shou'))$('shou').hidden=true};$('read').onclick=()=>X.read();$('skip2').onclick=()=>X.skipGame&&X.skipGame();
const vi=()=>{const m=A.mute()||A.vol()===0;$('snd').setAttribute('aria-pressed',m);$('snd').classList.toggle('off',m);$('vol').value=m?0:A.vol()*100};$('snd').onclick=()=>{A.unlock();const v=$('vbox');if(v.hidden){v.hidden=false;clearTimeout(vi.t);vi.t=setTimeout(()=>v.hidden=true,5000)}else v.hidden=true};$('vol').oninput=e=>{A.vol(e.target.value/100);vi();clearTimeout(vi.t);vi.t=setTimeout(()=>$('vbox').hidden=true,3500)};$('mute').onclick=()=>{A.mute(!A.mute());vi()};vi();
document.addEventListener('touchmove',e=>{const t=e.target;if(t.closest&&t.closest('#pbox,#form,#shou .sh,#ki,#menu,#vol'))return;if(e.cancelable)e.preventDefault()},{passive:false});document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
bar(96);NK.card.data.r&&await document.fonts.load('600 20px "NK Klee"',NK.card.data.r).catch(()=>{});X.start();step(.016);{/* すべての絵の具を先に準備し、途中で引っかからないようにする */const V=[],ms=[];NK.scene.traverse(o=>{V.push([o,o.visible,o.frustumCulled]);o.frustumCulled=false;if(o.material&&!o.isScene){ms.push(o);o.visible=false}else o.visible=true});NK.renderer.setSize(64,64,false);/* 少しずつ載せては外し、メモリを一度に使わない */for(let k=0;k<ms.length;k+=60){const g=ms.slice(k,k+60);g.forEach(o=>o.visible=true);draw();g.forEach(o=>o.visible=false);F.free();if(k%240===0)await raf()}V.forEach(([o,v,f])=>{o.visible=v;o.frustumCulled=f});NK.resize()}draw();bar(100);await raf();F.free();setInterval(()=>X.here(),2000);X.back();$('load').classList.add('out');setTimeout(()=>$('load').hidden=true,700);$('form').classList.remove('saki');
if(test){NK.step=(s,d=1/30,q)=>new Promise(async r=>{for(let t=0;t<s;t+=d){step(d);await 0;await 0;await 0;await 0}if(!q)draw();r()});NK.ready=true}else requestAnimationFrame(t=>{last=t;requestAnimationFrame(loop)});
})();
