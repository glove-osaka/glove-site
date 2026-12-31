/* 音：曲は audio/ の2ファイル、効果音はすべてその場で合成 */
'use strict';
{
let ac,master,sfxG,noise,vol=.8,muted=false,started=false;const A=NK.audio={};const http=/^http/.test(location.protocol);
try{const v=parseFloat(localStorage.getItem('nk-vol'));if(v>=0&&v<=1)vol=v;muted=localStorage.getItem('nk-mute')==='1'}catch(e){}
const mk=src=>{const e=new Audio();e.src=src;e.preload='auto';e.setAttribute('playsinline','');return{e,g:null,v:0,to:0,rate:1}};
const T={};let cur=null,want=null;
A.unlock=()=>{if(started){if(ac&&ac.state!=='running')ac.resume().catch(()=>{});return}started=true;
  try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createDynamicsCompressor();master.threshold.value=-10;master.ratio.value=5;master.connect(ac.destination);sfxG=ac.createGain();sfxG.connect(master);
    noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;ac.resume().catch(()=>{})}catch(e){ac=null}
  for(const k of['story','letter']){T[k]=mk('audio/bgm-'+k+'.mp3');const t=T[k];t.e.loop=true;/* 2026-12-31 手紙の曲も、読み終わるまで途切れないようにくり返す */if(ac&&http)try{t.g=ac.createGain();t.g.gain.value=0;ac.createMediaElementSource(t.e).connect(t.g);t.g.connect(master)}catch(e){t.g=null}
    t.e.muted=true;const p=t.e.play();if(p)p.then(()=>{if(want!==k){t.e.pause()}t.e.muted=false;if(want===k)A.apply()}).catch(()=>{t.e.muted=false})}
  A.apply()};
const BGM=.3;/* 2026-12-31 MAの指示で曲を小さく（もとの3割） */const setV=(t,v)=>{v*=BGM;if(t.g)t.g.gain.value=v;else try{t.e.volume=Math.min(1,v)}catch(e){}t.e.muted=muted&&!t.g};
A.apply=()=>{if(sfxG)sfxG.gain.value=muted?0:vol*.85;for(const k in T)setV(T[k],muted?0:T[k].v*vol)};
/* 曲：name=story/letter、at=開始位置（秒）、v=音量
   2026-12-31 家じまい123で修正：同じ曲が鳴っている途中なら頭出しせずに続ける（途中で飛ぶ・くり返すのを防ぐ）／別の曲へ替える時は、前の曲を0.5秒ほどで消す（2曲が重なるのを防ぐ） */
A.music=(name,o={})=>{want=name;if(!started)return;for(const k in T)if(k!==name){T[k].to=0;T[k].sp=Math.max(T[k].sp||0,1.6)}const t=T[name];if(!t)return;const on=!t.e.paused&&t.v>.05;if(o.at!==undefined&&!on)try{t.e.currentTime=o.at}catch(e){}t.to=o.v??.75;t.sp=o.fade?1/o.fade:1.2;if(o.cut){t.v=t.to}const p=t.e.play();if(p)p.catch(()=>{});A.apply()};
A.duck=(v,fade=.3)=>{const t=T[want];if(t){t.to=v;t.sp=1/fade}};
A.stop=(fade=.05)=>{for(const k in T){T[k].to=0;T[k].sp=1/fade}want=null};
A.update=dt=>{for(const k in T){const t=T[k];if(t.v!==t.to){const s=(t.sp||2)*dt;t.v=t.v<t.to?Math.min(t.to,t.v+s):Math.max(t.to,t.v-s);setV(t,muted?0:t.v*vol);if(t.v<=0&&t.to<=0&&!t.e.paused)t.e.pause()}}};
A.vol=v=>{if(v===undefined)return vol;vol=v;if(v>0)muted=false;save();A.apply()};A.mute=m=>{if(m===undefined)return muted;muted=m;save();A.apply()};
const save=()=>{try{localStorage.setItem('nk-vol',vol);localStorage.setItem('nk-mute',muted?'1':'0')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!started)return;if(document.hidden){for(const k in T)T[k].e.pause();if(ac)ac.suspend().catch(()=>{})}else{if(ac)ac.resume().catch(()=>{});if(want&&T[want])T[want].e.play().catch(()=>{})}});
/* ── 効果音の部品 ── */
const ok=()=>ac&&ac.state==='running'&&!muted;
const tone=(f,d,{type='sine',v=.2,to,at=0,a=.004,q}={})=>{const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0004,t+d);let n=o;if(q){const f2=ac.createBiquadFilter();f2.type='lowpass';f2.frequency.value=q;o.connect(f2);n=f2}n.connect(g);g.connect(sfxG);o.start(t);o.stop(t+d+.05)};
const nz=(d,{v=.2,f=1200,to,q=1,type='bandpass',at=0,a=.005}={})=>{const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(b);b.connect(g);g.connect(sfxG);s.start(t,Math.random());s.stop(t+d+.05)};
const bellT=(f,d,v,at=0)=>[[1,1],[2.76,.5],[5.4,.28],[8.9,.12]].forEach(([m,k])=>tone(f*m,d/Math.sqrt(m),{v:v*k,at}));
const S={
  bell:()=>{bellT(1180,1.6,.2);bellT(1180,1.3,.13,.17)},bigbell:()=>bellT(640,2.6,.24),ting:(i=0)=>bellT(660*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][i%11]/12),.9,.075),
  tick:(i=0)=>{nz(.05,{v:.3,f:1500+i*110,q:3});tone(420+i*45,.07,{type:'triangle',v:.22})},clack:()=>{nz(.05,{v:.4,f:1900,q:2});tone(240,.09,{type:'triangle',v:.3})},
  clang:()=>{[523,1187,1693,2411].forEach((f,i)=>tone(f*(1+Math.random()*.03),.8-.12*i,{v:.11,type:'triangle'}));nz(.05,{v:.3,f:3500})},
  gear:()=>{nz(.05,{v:.16,f:900,q:4});tone(130,.06,{type:'square',v:.05,q:900})},creak:()=>{for(let i=0;i<7;i++)tone(160+Math.random()*90+i*8,.06,{type:'sawtooth',v:.055,at:i*.055+Math.random()*.02,q:1300})},
  lever:()=>{tone(170,.22,{type:'square',v:.16,to:55,q:700});nz(.18,{v:.4,f:500,q:1});bellT(330,.7,.08,.03)},
  start:()=>{tone(38,2.2,{type:'sawtooth',v:.2,to:118,a:.5,q:480});nz(1.8,{v:.16,f:260,to:900,a:.6});for(let i=0;i<8;i++)nz(.05,{v:.2,f:700,at:.3+i*.21-i*i*.008,q:3})},
  roll:(d=1.5,hi=1)=>{const t=ac.currentTime,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.Q.value=2.5;b.frequency.setValueAtTime(260*hi,t);b.frequency.exponentialRampToValueAtTime(700*hi,t+d);g.gain.setValueAtTime(.02,t);g.gain.linearRampToValueAtTime(.2,t+d*.85);g.gain.linearRampToValueAtTime(0,t+d);l.type='square';l.frequency.setValueAtTime(5,t);l.frequency.exponentialRampToValueAtTime(17,t+d);lg.gain.value=.05;l.connect(lg);lg.connect(g.gain);s.connect(b);b.connect(g);g.connect(sfxG);s.start(t);s.stop(t+d);l.start(t);l.stop(t+d)},
  boing:()=>{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(420,t+.5);l.frequency.value=19;lg.gain.setValueAtTime(110,t);lg.gain.linearRampToValueAtTime(10,t+.55);l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(.26,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g);g.connect(sfxG);o.start(t);o.stop(t+.6);l.start(t);l.stop(t+.6)},
  slip:()=>{tone(950,.42,{v:.18,to:170,type:'triangle'})},thud:()=>{tone(125,.26,{v:.5,to:42});nz(.14,{v:.35,f:240,q:.7})},pop:()=>tone(380,.09,{v:.26,to:1150}),
  whoosh:()=>nz(.28,{v:.35,f:500,to:3200,q:1.6,a:.07}),punch:()=>{nz(.12,{v:.5,f:1800,q:.8});tone(300,.16,{v:.4,to:90,type:'triangle'});bellT(900,.6,.1)},fly:()=>tone(420,.75,{v:.13,to:1500,type:'triangle',a:.05}),
  whistle:()=>{[740,880,1109].forEach(f=>{tone(f,.28,{type:'triangle',v:.075,a:.03});tone(f,.55,{type:'triangle',v:.075,a:.03,at:.34})})},chug:()=>nz(.13,{v:.2,f:380,q:.8,a:.012}),
  zap:(d=1.4)=>{tone(220,d,{type:'triangle',v:.12,to:1400,a:.1});for(let i=0;i<10;i++)tone(700+i*130,.1,{v:.06,at:i*d/10})},spark:()=>{nz(.12,{v:.3,f:5200,q:.7});tone(1700,.1,{type:'square',v:.05,to:300})},
  steam:(d=.8)=>nz(d,{v:.24,f:4200,to:1600,type:'highpass',a:.05}),alarm:()=>{for(let i=0;i<5;i++){tone(620,.16,{type:'square',v:.07,at:i*.36,q:1800});tone(440,.16,{type:'square',v:.07,at:i*.36+.18,q:1800})}},rattle:()=>{for(let i=0;i<16;i++){nz(.05,{v:.22,f:500+Math.random()*2200,q:3,at:i*.11+Math.random()*.03});tone(90+Math.random()*140,.08,{type:'square',v:.07,at:i*.11,q:700})}},
  boom:()=>{tone(105,.9,{v:.6,to:28});nz(.9,{v:.55,f:700,to:90,q:.4,type:'lowpass'})},paper:()=>{nz(.35,{v:.17,f:5200,to:2600,q:.8,a:.06});nz(.25,{v:.12,f:3800,to:6500,at:.3,q:.8,a:.05})},seal:()=>{nz(.06,{v:.4,f:2300,q:1.5});tone(320,.08,{type:'triangle',v:.2})},
  chime:()=>[0,4,7,12,16,19].forEach((n,i)=>bellT(784*Math.pow(2,n/12),1.3,.07,i*.07)),soft:()=>[0,7,12,16].forEach((n,i)=>tone(392*Math.pow(2,n/12),2.4,{v:.07,at:i*.16,a:.05})),find:()=>[0,4,7,12].forEach((n,i)=>bellT(988*Math.pow(2,n/12),.9,.09,i*.08)),plop:()=>{tone(700,.16,{v:.25,to:180});bellT(1320,.8,.08,.1)},drawer:()=>{nz(.3,{v:.25,f:420,to:900,q:2,a:.05});tone(150,.08,{type:'square',v:.1,at:.28,q:600})},run:()=>{for(let i=0;i<7;i++)nz(.04,{v:.13,f:650+Math.random()*250,q:4,at:i*.09})},snap:()=>{nz(.06,{v:.6,f:4200,q:.8});nz(.09,{v:.3,f:1500,at:.09})},
  snore:()=>{const t=ac.currentTime,o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(62,t);o.frequency.linearRampToValueAtTime(84,t+.9);f.type='bandpass';f.frequency.setValueAtTime(320,t);f.frequency.linearRampToValueAtTime(800,t+.9);f.Q.value=2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.55);g.gain.linearRampToValueAtTime(0,t+1);o.connect(f);f.connect(g);g.connect(sfxG);o.start(t);o.stop(t+1);tone(1150,.75,{v:.028,to:640,at:1.15,a:.15})},
  meow:(p=1,d=.55,kind='meow')=>{const t=ac.currentTime,o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o2.type='triangle';const b=430*p;for(const x of[o,o2]){x.frequency.setValueAtTime(b*.85,t);x.frequency.linearRampToValueAtTime(b*1.32,t+d*.3);x.frequency.linearRampToValueAtTime(kind==='q'?b*1.7:b*.8,t+d)}[[430,1000,520,5],[2500,1650,900,7],[3700,3300,2900,8]].forEach(([a,m,z,q],i)=>{const f=ac.createBiquadFilter(),k=ac.createGain();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(a,t);f.frequency.linearRampToValueAtTime(m,t+d*.45);f.frequency.linearRampToValueAtTime(z,t+d);k.gain.value=[1,.7,.22][i];o.connect(f);o2.connect(f);f.connect(k);k.connect(g)});g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+d*.16);g.gain.setValueAtTime(.5,t+d*.5);g.gain.exponentialRampToValueAtTime(.001,t+d);g.connect(sfxG);o.start(t);o2.start(t);o.stop(t+d+.02);o2.stop(t+d+.02)}
};
A.log=[];A.sfx=(n,...a)=>{A.log.push([+NK.time.toFixed(2),n]);if(ok())try{S[n](...a)}catch(e){}};A.names=Object.keys(S);
}
