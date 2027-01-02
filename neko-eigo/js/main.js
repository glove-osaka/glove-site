/* 起動と、描画のくり返し */
'use strict';
(async()=>{
const $=i=>document.getElementById(i),bar=p=>$('lp').style.width=p+'%',raf=()=>new Promise(r=>setTimeout(r,16)),test=/[?&]test/.test(location.search);
if(location.hash==='#make'){NK.card.init();$('form').classList.add('saki');NK.card.openForm()}
await NK.hajimeKotoba();try{bar(15);await Promise.race([Promise.all([document.fonts.load('600 30px "NK Klee"','猫先生明日6A'),document.fonts.load('500 20px "NK Kiwi"','猫先生6A')]),new Promise(r=>setTimeout(r,5000))]).catch(()=>{});bar(30);NK.init($('stage'));NK.makeTextures();NK.makeCats();NK.makeStage();NK.makeDougu();bar(50);await raf();await Promise.all([NK.F.e('hiru'),NK.F.e('okuyuu')]);bar(75);NK.ui.bind($('stage'));NK.story.setup();NK.card.init();NK.card.ready();await raf()}
catch(e){console.error(e);$('load').querySelector('span').textContent=NK.t('この画面では、動かせませんでした。');return}
const U=NK.ui,A=NK.audio,F=NK.F,X=NK.story;NK.resize();let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{NK.resize();X.naosu()},60)});
$('stage').addEventListener('webglcontextlost',e=>{e.preventDefault();NK.dead=1;setTimeout(()=>location.reload(),500)});
/* 場面に合う曲をえらぶ。eki=物語　machi=どたばた　hikari=開校 */
let kk='';const SB={"title": ["machi", 0.5], "sho1": ["machi", 0.5], "sho2": ["machi", 0.45], "sho3": ["eki", 0.5], "sho4": ["eki", 0.45], "sho5": ["hikari", 0.55], "owari": ["hikari", 0.5], "tegami": ["hikari", 0.5], "asobi": ["machi", 0.7], "kai2": ["machi", 0.42], "kai3": ["machi", 0.42], "kai4": ["eki", 0.5]};
const kyoku=()=>{const s=X.scene,l=!$('letter').hidden;if(!s||!SB[s])return;const[n,v0]=SB[s],v=l?.45:v0,k=n+v;if(k===kk)return;const same=kk.startsWith(n);kk=k;if(same)A.duck(v,1.2);else A.music(n,{at:0,v,fade:n==='hikari'?1:2})};
const step=dt=>{kyoku();NK.tick(dt);A.update(dt);for(const k in NK.cats)NK.cats[k].update(dt);X.ugoku(dt);F.update(dt);NK.updateCam(dt);U.place()},draw=()=>NK.renderer.render(NK.scene,NK.camera);
if(matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=4){NK.quality=1;NK.setShells(9);NK.resize()}
let sm=17,last=0,acc=0,n=0,warm=0;const adapt=ms=>{if(warm++<8)return;acc+=Math.min(ms,250);if(++n<40)return;const a=acc/n;acc=n=0;if(a>22&&NK.quality>0){NK.quality--;NK.setShells(NK.quality?8:5);NK.resize()}};
const loop=t=>{if(NK.dead)return;requestAnimationFrame(loop);const ms=t-last;last=t;if(document.hidden||ms<=0)return;sm+=(Math.min(50,ms)-sm)*.2;step(Math.abs(ms-sm)<9?sm/1000:Math.min(.05,ms/1000));if(!$('form').hidden)return;draw();adapt(ms)};
const vi=()=>{$('snd').classList.toggle('off',A.mute());$('snd').setAttribute('aria-label',NK.t(A.mute()?'音を出す':'音を消す'))};$('snd').onclick=()=>{A.unlock();A.mute(!A.mute());vi()};vi();
bar(100);if(test){NK.step=async(s,d=1/30,q)=>{for(let t=0;t<s;t+=d){step(d);for(let i=0;i<5;i++)await 0}if(!q)draw()};$('load').hidden=true;NK.ready=true;return}
requestAnimationFrame(t=>{last=t;requestAnimationFrame(loop)});if(NK.card.made){const d=NK.card.data,o=NK.san(d.s)||'だれか';$('at').textContent=(d.r?NK.card.honor(d.r)+'に、\n':NK.card.minna()?'みなさまに、\n':'')+o+'から\nお手紙が 届いています';$('at').hidden=false}$('hajime').hidden=false;document.body.classList.add('shokai');$('hajime').onclick=()=>{A.unlock();$('load').hidden=true;document.body.classList.remove('shokai');X.start()};
if(location.hash==='#kibou')NK.kibou();if(!$('form').hidden){$('load').hidden=true;document.body.classList.remove('shokai');X.start();$('form').classList.remove('saki');addEventListener('click',()=>A.unlock(),{once:true,capture:true})}
})();
