// 音はすべてその場で合成しています（音源ファイルなし）
const Snd={on:true,ac:null,
 start(){if(!this.ac){try{if(navigator.audioSession)navigator.audioSession.type='playback';else if(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&'ontouchend'in document){const e=this.sil=new Audio('a/silence.wav');e.loop=true;e.setAttribute('playsinline','')}}catch(e){}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.ac=new A();this.m=c.createGain();this.m.gain.value=this.on?.8:0;const k=c.createDynamicsCompressor();this.m.connect(k);k.connect(c.destination);this.mu=c.createGain();this.mu.gain.value=.55;this.mu.connect(this.m);
   const n=c.sampleRate,b=this.nb=c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}
  if(this.ac.state!=='running'){const p=this.ac.resume();p&&p.catch&&p.catch(()=>{})}},
 set(v){this.on=v;if(this.ac)this.m.gain.setTargetAtTime(v?.8:0,this.ac.currentTime,.02)},
 env(g,t,a,p,d){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)},
 osc(ty,f0,f1,dur,p,t,out,a=.005){const c=this.ac;if(!c)return;t=t||c.currentTime;const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);this.env(g,t,a,p,dur);o.connect(g);g.connect(out||this.m);o.start(t);o.stop(t+dur+.1);return o},
 noise(f,q,dur,p,t,ty='bandpass',f1){const c=this.ac;if(!c)return;t=t||c.currentTime;const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;b.type=ty;b.frequency.setValueAtTime(f,t);if(f1)b.frequency.exponentialRampToValueAtTime(f1,t+dur);b.Q.value=q;this.env(g,t,.004,p,dur);s.connect(b);b.connect(g);g.connect(this.m);s.start(t);s.stop(t+dur+.1)},
 hz:m=>440*2**((m-69)/12),
 pluck(m,p,t,out){const f=this.hz(m);this.osc('triangle',f*1.01,f,.55,p,t,out,.002);this.osc('sawtooth',f*2,f*2,.12,p*.22,t,out,.001)},
 taiko(p=.7,t){this.osc('sine',150,52,.38,p,t);this.noise(300,.8,.06,p*.5,t)},
 ka(p=.2,t){this.noise(2400,5,.05,p,t)},
 boing(p=.35){const c=this.ac;if(!c)return;const o=this.osc('sine',190,430,.55,p);if(!o)return;const l=c.createOscillator(),g=c.createGain();l.frequency.value=17;g.gain.value=70;l.connect(g);g.connect(o.frequency);l.start();l.stop(c.currentTime+.7)},
 stretch(k){this.osc('sine',160+k*340,190+k*420,.13,.12)},
 slap(){this.noise(1500,.7,.13,1,0,'lowpass',260);this.osc('sine',260,60,.22,.8)},
 pop(){this.osc('sine',420,1100,.08,.35)},
 whoosh(p=.4){this.noise(500,1.2,.5,p,0,'bandpass',2600)},
 crash(){this.noise(3200,.5,.35,.6,0,'highpass',900);this.taiko(.9)},
 slide(a=1500,b=240,d=.8){this.osc('sine',a,b,d,.22)},
 bleat(f=330,p=.3,d=.62){const c=this.ac;if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),am=c.createGain(),l=c.createOscillator(),lg=c.createGain(),b1=c.createBiquadFilter(),b2=c.createBiquadFilter();
  o.type='sawtooth';o.frequency.setValueAtTime(f*.9,t);o.frequency.linearRampToValueAtTime(f*1.12,t+d*.25);o.frequency.linearRampToValueAtTime(f*.82,t+d);l.frequency.value=9.5;lg.gain.value=.42;am.gain.value=.58;l.connect(lg);lg.connect(am.gain);
  b1.type=b2.type='bandpass';b1.frequency.value=720;b1.Q.value=3;b2.frequency.value=1750;b2.Q.value=5;this.env(g,t,.05,p*2.2,d);o.connect(b1);o.connect(b2);b1.connect(am);b2.connect(am);am.connect(g);g.connect(this.m);o.start(t);l.start(t);o.stop(t+d+.15);l.stop(t+d+.15)},
 snore(){this.noise(260,2.5,.9,.25,0,'bandpass',420)},
 fan(){[62,66,69,74,78,81,86].forEach((n,i)=>this.pluck(n,.28,this.ac&&this.ac.currentTime+i*.055));this.ac&&[74,78,81,86].forEach(n=>this.pluck(n,.2,this.ac.currentTime+.45));this.taiko(.8)},
 bell(){[1,2.76,5.4].forEach((k,i)=>this.osc('sine',98*k,97.5*k,[5,2.6,1.2][i],[.42,.16,.06][i],0,0,.01))},
 koro(){[79,74,70].forEach((n,i)=>this.pluck(n,.2,this.ac&&this.ac.currentTime+i*.13))},
 rumble(d){this.noise(90,.7,d,1,0,'lowpass',160);this.osc('sine',44,38,d,.4)},
 inhale(){this.noise(700,1.4,.45,.4,0,'bandpass',2600);this.bleat(420,.12,.4)},
 sniff(n){this.bleat(300+n*70,.22,.28);this.osc('sine',300+n*120,520+n*160,.16,.14)},
 sneeze(){this.noise(1800,.6,.42,1,0,'lowpass',240);this.noise(3600,.7,.22,.6,0,'highpass',1400);this.osc('sawtooth',520,120,.32,.4);this.osc('sine',180,40,.6,.9);this.bleat(520,.35,.45)},
 // 厳かな曲（都節の音階）と、お囃子ふうの曲
 mode:'',beat:0,nt:0,
 music(m){this.mode=m;if(this.ac)this.nt=Math.max(this.nt,this.ac.currentTime+.05)},
 tick(){const c=this.ac;if(!c||!this.mode||c.state!=='running')return;
  if(this.mode==='sol'){if(this.nt<c.currentTime-.3){this.nt=c.currentTime+.05;this.sb=0}while(this.nt<c.currentTime+.15){const b=(this.sb=(this.sb||0)+1)-1,t=this.nt,n=[62,0,63,67,69,0,0,0,74,0,70,69,67,0,63,0,62,0,0,57,62,63,0,0,69,0,67,63,62,0,0,0][b%32];if(n){this.pluck(n,.34,t,this.mu);if(b%8===0)this.pluck(n-12,.3,t+.03,this.mu)}
    if(b%16===0)[38,45,50,57].forEach((m,i)=>this.osc('sine',this.hz(m),this.hz(m),6.4,.07,t,this.mu,1.6));if(b%16===8)[[74,0],[75,.7],[74,1.2]].forEach(([m,o])=>this.osc('triangle',this.hz(m)*.985,this.hz(m),1.5,.075,t+o,this.mu,.25));this.nt+=.42}return}
 const fast=this.mode==='rush',Q=fast?.105:this.mode==='calm'?.2:.155;if(this.nt<c.currentTime-.3)this.nt=c.currentTime+.05;
  while(this.nt<c.currentTime+.15){const b=this.beat++,t=this.nt,o=this.mu,i=b%32;
   const A=[74,0,76,78,0,76,74,0,71,0,74,0,69,0,0,0,71,0,74,76,0,78,76,0,74,0,71,0,74,0,0,0],B=[81,0,78,81,0,83,81,0,78,0,76,78,0,74,0,0,76,0,78,76,0,74,71,0,69,0,71,74,0,74,0,0],C=[50,57,55,57,47,54,45,57];
   const n=((b>>5)%2?B:A)[i],cal=this.mode==='calm';if(n)this.pluck(n-(cal?0:0),cal?.2:.26,t,o);if(i%4===0)this.pluck(C[i>>2],.24,t,o);
   if(!cal){if(i%8===0||i%8===5)this.taiko(.26,t);if(i%4===2)this.ka(.07,t);if(fast&&i%2===0)this.taiko(.16,t)}
   this.nt+=Q}}
};

// ---- スマホで確実に音を出す：指をはなした時に開始し、消音スイッチの影響も受けにくくする ----
{const go=()=>{if(document.hidden)return;Snd.start();const s=Snd.sil;if(s&&s.paused&&Snd.on)s.play().catch(()=>{})};
for(const e of['touchend','pointerup','click','keydown'])document.addEventListener(e,go,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(Snd.sil)document.hidden?Snd.sil.pause():Snd.on&&Snd.sil.play().catch(()=>{})})}
