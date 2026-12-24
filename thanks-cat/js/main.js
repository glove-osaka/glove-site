/* 起動・描画のくり返し・画質の自動調整 */
'use strict';
(async()=>{
const $=id=>document.getElementById(id),raf=()=>new Promise(r=>setTimeout(r,16));const bar=p=>{$('lp').style.width=p+'%'};
const test=/[?&]test/.test(location.search);
const fallback=()=>{NK.card.init();$('load').hidden=true;$('fb').hidden=false;$('stage').hidden=true;let t=performance.now();const f=()=>{const n=performance.now();NK.tick(Math.min(.05,(n-t)/1000));t=n;requestAnimationFrame(f)};f();$('fbgo').onclick=()=>{$('fb').hidden=true;NK.card.playLetter(true)}};
try{
  bar(20);await Promise.race([Promise.all([document.fonts.load('40px "NK Kiwi"','ありがとう製造所'),document.fonts.load('20px "NK Klee"','ありがとう')]),new Promise(r=>setTimeout(r,6000))]).catch(()=>{});bar(35);await raf();
  NK.init($('stage'));NK.makeTextures();bar(45);await raf();NK.makeCats();bar(62);await raf();NK.makeFactory();bar(86);await raf();
}catch(e){console.error(e);fallback();return}
const U=NK.ui,A=NK.audio,F=NK.F,X=NK.story;NK.card.init();U.bind($('stage'));X.setup();NK.card.apply();NK.resize();
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(NK.resize,60)});
$('stage').addEventListener('webglcontextlost',e=>{e.preventDefault();NK.dead=true;fallback()});
const step=dt=>{if('0123456'.includes(X.scene))dt*=1.06;NK.tick(dt);A.update(dt);for(const k in NK.cats)NK.cats[k].update(dt);F.update(dt);NK.updateCam(dt);U.place()};
let fr=0;NK.renderer.shadowMap.autoUpdate=false;const draw=()=>{if(test||fr++%(NK.quality?2:5)===0)NK.renderer.shadowMap.needsUpdate=true;NK.renderer.render(NK.scene,NK.camera);if(NK.wantPhoto){NK.wantPhoto=false;const s=$('stage'),w=Math.min(s.width,s.height*.92),c=document.createElement('canvas');c.width=c.height=720;const g=c.getContext('2d');g.drawImage(s,(s.width-w)/2,s.height*.43-w/2,w,w,0,0,720,720);const v=g.createRadialGradient(360,360,260,360,360,540);v.addColorStop(0,'rgba(60,20,0,0)');v.addColorStop(1,'rgba(60,20,0,.42)');g.fillStyle=v;g.fillRect(0,0,720,720);$('photo').src=c.toDataURL('image/jpeg',.9)}};
/* 端末が重いときは、毛の層・影・細かさを自動で控えめにする */
if(matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=4){NK.quality=1;NK.setShells(11);NK.resize()}
let sm=17,last=0,acc=0,n=0,cool=0,warm=0;const adapt=ms=>{if(warm++<6)return;acc+=Math.min(ms,250);n++;if(n<36&&!(acc>1500&&n>5))return;const a=acc/n;acc=n=0;if(cool>0){cool--;return}if(a>21&&NK.quality>0){NK.quality--;cool=1;NK.setShells(NK.quality?11:7);NK.resize()}};
const loop=t=>{if(NK.dead)return;requestAnimationFrame(loop);const ms=t-last;last=t;if(document.hidden||ms<=0)return;sm+=(Math.min(50,ms)-sm)*.2;const dt=Math.abs(ms-sm)<9?sm/1000:Math.min(.05,ms/1000);step(dt);if($('letter').classList.contains('stage1')&&!NK.wantPhoto)return;draw();adapt(ms)};
/* ボタン */
$('skip').onclick=()=>{A.unlock();X.letter(true)};$('m1').onclick=()=>{A.unlock();NK.card.openForm()};$('mk0').onclick=()=>{A.unlock();NK.card.openForm()};$('m2').onclick=()=>X.explore();$('m3').onclick=()=>X.letter(true);$('m4').onclick=()=>X.start();$('back').onclick=()=>X.menu();
const vi=()=>{const m=A.mute()||A.vol()===0;$('snd').setAttribute('aria-pressed',m);$('snd').classList.toggle('off',m);$('vol').value=m?0:A.vol()*100};$('snd').onclick=()=>{A.unlock();const v=$('vbox');if(v.hidden){v.hidden=false;clearTimeout(vi.t);vi.t=setTimeout(()=>v.hidden=true,5000)}else v.hidden=true};$('vol').oninput=e=>{A.vol(e.target.value/100);vi();clearTimeout(vi.t);vi.t=setTimeout(()=>$('vbox').hidden=true,3500)};$('mute').onclick=()=>{A.mute(!A.mute());vi()};vi();
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
bar(96);X.start();step(.016);{/* すべての絵の具を先に準備し、途中で引っかからないようにする */const h=[];NK.scene.traverse(o=>{if(!o.visible){h.push(o);o.visible=true}if(o.frustumCulled){o.frustumCulled=false;o._fc=1}});NK.renderer.setSize(64,64,false);draw();h.forEach(o=>o.visible=false);NK.scene.traverse(o=>{if(o._fc)o.frustumCulled=true});NK.resize()}draw();bar(100);await raf();$('load').classList.add('out');setTimeout(()=>$('load').hidden=true,700);if(location.hash==='#make')NK.card.openForm();
if(test){NK.step=(s,d=1/30,q)=>new Promise(async r=>{for(let t=0;t<s;t+=d){step(d);await 0;await 0;await 0;await 0}if(!q)draw();r()});NK.ready=true}else requestAnimationFrame(t=>{last=t;requestAnimationFrame(loop)});
})();
