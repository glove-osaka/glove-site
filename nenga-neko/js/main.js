/* 起動・くり返し・画質の自動調整 */
'use strict';
(async()=>{const $=id=>document.getElementById(id),test=/[?&]test/.test(location.search);
await Promise.race([Promise.all([document.fonts.load('800 40px "Akari"','ありがとう'),document.fonts.load('600 20px "Akari"','あ'),document.fonts.load('100px "Fude"','賀正寒中')]),new Promise(r=>setTimeout(r,6000))]).catch(()=>{});await new Promise(r=>setTimeout(r,30));
await World.load(p=>{$('load').style.setProperty('--p',p)});Card.init();Scene.init($('stage'));
const c=$('stage');c.addEventListener('pointerdown',e=>{e.preventDefault();Snd.unlock();Scene.tap()});c.addEventListener('contextmenu',e=>e.preventDefault());c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&(e.target===document.body||e.target===c)){e.preventDefault();Snd.unlock();Scene.tap()}});
$('skip').onclick=()=>{Snd.unlock();Scene.letter(true)};$('mk0').onclick=$('m1').onclick=()=>{Snd.unlock();Card.openForm()};$('m2').onclick=()=>Scene.start();const vi=()=>$('snd').className=Snd.muted?'off':'';$('snd').onclick=()=>{Snd.unlock();Snd.mute(!Snd.muted);vi()};vi();
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;Scene.relayout()},180)});document.addEventListener('gesturestart',e=>e.preventDefault());
let last=0,sm=17,acc=0,n=0,warm=0;const loop=x=>{requestAnimationFrame(loop);const ms=x-last;last=x;if(document.hidden||ms<=0)return;sm+=(Math.min(50,ms)-sm)*.2;Snd.tick();Scene.step((Math.abs(ms-sm)<9?sm:Math.min(50,ms))/1000);if(!$('form').hidden)return;Scene.draw();if(warm++>8){acc+=Math.min(ms,250);n++;if(n>40||(acc>1500&&n>5)){if(acc/n>22)Scene.low();acc=n=0}}};
Scene.start();if(location.hash==='#make')Card.openForm();Scene.step(.016);Scene.draw();$('load').classList.add('out');setTimeout(()=>$('load').hidden=true,700);
if(test){window.STEP=async(s,q)=>{for(let a=0;a<s;a+=1/30){Scene.step(1/30);for(let i=0;i<5;i++)await 0}if(!q)Scene.draw()};window.READY=true}else requestAnimationFrame(x=>{last=x;requestAnimationFrame(loop)})})();
