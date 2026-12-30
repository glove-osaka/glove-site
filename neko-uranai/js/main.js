/* 起動・描画のくり返し・画質の自動調整 */
'use strict';
(async()=>{
const $=id=>document.getElementById(id),raf=()=>new Promise(r=>setTimeout(r,16)),bar=p=>{$('lp').style.width=p+'%'},test=/[?&]test/.test(location.search);
const fallback=()=>{NK.card.init();$('load').hidden=true;$('fb').hidden=false;$('stage').hidden=true;$('fade').className='';let t=performance.now();const f=()=>{const n=performance.now();NK.tick(Math.min(.05,(n-t)/1000));t=n;requestAnimationFrame(f)};f();$('fbgo').onclick=()=>{$('fb').hidden=true;NK.card.playLetter()}};
/* 作る画面で開いた時は、すぐに出す。物語は後ろで準備する */
if(location.hash==='#make'){NK.card.init();$('form').classList.add('saki');NK.card.openForm()}
try{bar(20);await Promise.race([Promise.all([document.fonts.load('40px "NK Kiwi"','占猫術'),document.fonts.load('600 20px "NK Klee"','ありがとう')]),new Promise(r=>setTimeout(r,6000))]).catch(()=>{});bar(35);await raf();await Promise.all([NK.loadPics(p=>bar(35+p*20)),NK.loadNeko()]);NK.init($('stage'));NK.makeTextures();bar(58);await raf();NK.makeCats();bar(76);await raf();NK.makeStage();bar(88);await raf()}catch(e){console.error(e);fallback();return}
const U=NK.ui,A=NK.audio,F=NK.F,X=NK.story;NK.card.init();NK.card.ready();U.bind($('stage'));X.setup();if(NK.card.data.r||NK.card.data.s)await document.fonts.load('600 20px "NK Klee"',NK.card.data.r+NK.card.data.s).catch(()=>{});NK.resize();
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(NK.resize,60)});
/* 画面のメモリが足りなくなった時は、一度だけ読みこみ直す。くり返す時は、手紙だけを届ける */
$('stage').addEventListener('webglcontextlost',e=>{e.preventDefault();NK.dead=true;let ok=0;try{const t=+(sessionStorage.getItem('us-lost')||0);if(Date.now()-t>90000){sessionStorage.setItem('us-lost',Date.now());ok=1}}catch(_){}if(ok)location.reload();setTimeout(fallback,ok?4000:0)});
const step=dt=>{NK.tick(dt);A.update(dt);for(const k in NK.cats)NK.cats[k].update(dt);F.update(dt);NK.updateCam(dt);U.place()},draw=()=>NK.renderer.render(NK.scene,NK.camera);
if(matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=4){NK.quality=1;NK.setShells(8);NK.resize()}
let sm=17,last=0,acc=0,n=0,cool=0,warm=0;const adapt=ms=>{if(warm++<6)return;acc+=Math.min(ms,250);n++;if(n<36&&!(acc>1500&&n>5))return;const a=acc/n;acc=n=0;if(cool>0){cool--;return}if(a>21&&NK.quality>0){NK.quality--;cool=1;NK.setShells(NK.quality?8:5);NK.resize()}};
const loop=t=>{if(NK.dead)return;requestAnimationFrame(loop);const ms=t-last;last=t;if(document.hidden||ms<=0)return;sm+=(Math.min(50,ms)-sm)*.2;step(Math.abs(ms-sm)<9?sm/1000:Math.min(.05,ms/1000));if($('letter').classList.contains('done')||!$('form').hidden)return;draw();adapt(ms)};
const mi=(b,f)=>$(b).onclick=()=>{A.unlock();X.kyaku=null;f()};mi('gmou',()=>X.game());mi('gowa',()=>X.kekka());mi('skip',()=>X.letter(1));mi('read',()=>X.read());X.bindDom();
const vi=()=>{const m=A.mute()||A.vol()===0;$('snd').setAttribute('aria-pressed',m);$('snd').classList.toggle('off',m);$('vol').value=m?0:A.vol()*100};$('snd').onclick=()=>{A.unlock();const v=$('vbox');if(v.hidden){v.hidden=false;clearTimeout(vi.t);vi.t=setTimeout(()=>v.hidden=true,5000)}else v.hidden=true};$('vol').oninput=e=>{A.vol(e.target.value/100);vi();clearTimeout(vi.t);vi.t=setTimeout(()=>$('vbox').hidden=true,3500)};$('mute').onclick=()=>{A.mute(!A.mute());vi()};vi();
document.addEventListener('touchmove',e=>{if(e.target.closest&&e.target.closest('#vol,#pbox,#form,#iri,#kek,#zukan,#gazou'))return;if(e.cancelable)e.preventDefault()},{passive:false});
bar(100);$('load').classList.add('ok');
if(test){NK.step=(s,d=1/30,q)=>new Promise(async r=>{for(let t=0;t<s;t+=d){step(d);await 0;await 0;await 0;await 0}if(!q)draw();r()});$('load').hidden=true;NK.ready=true;return}
requestAnimationFrame(t=>{last=t;requestAnimationFrame(loop)});
/* 最初にひと押し。ここから音が出せる */
const hj=f=>{document.body.classList.remove('shokai');A.unlock();$('load').hidden=true;f()};if(NK.card.made){const d=NK.card.data,o=d.s?d.s+(/(さん|様|さま|ちゃん|くん|君|先生|ママ|パパ)$/.test(d.s)?'':'さん'):'だれか';$('at').textContent=(d.r||NK.card.minna()?X.na()+'に、\n':'')+o+'から\n占いの おさそいです';$('at').hidden=false}$('hajime').hidden=false;document.body.classList.add('shokai');$('hajime').onclick=()=>hj(()=>X.start());const me=X.oboe();if(me){$('tsuzuki').hidden=false;$('tsuzuki').textContent=me;$('tsuzuki').onclick=()=>hj(()=>X.kyou())}
if(!$('form').hidden){$('load').hidden=true;X.start();$('form').classList.remove('saki')}
})();
