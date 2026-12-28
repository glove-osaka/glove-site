// すべてその場で合成する音（録音素材は使っていません）
const Snd={on:true,c:null,
 go(){if(!this.c){try{const C=self.AudioContext||self.webkitAudioContext;this.c=new C();const c=this.c;this.o=c.createDynamicsCompressor();this.g=c.createGain();this.g.gain.value=this.on?.8:0;this.o.connect(this.g).connect(c.destination);
   const b=c.createBuffer(2,c.sampleRate*1.6,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
   this.r=c.createConvolver();this.r.buffer=b;const w=c.createGain();w.gain.value=.22;this.r.connect(w).connect(this.o);this.p={}}catch(e){this.c=null}}
  this.c&&this.c.state==='suspended'&&this.c.resume().catch(()=>{})},
 set(v){this.on=v;if(this.c)this.g.gain.value=v?.8:0},
 // 琴：はじいた弦の計算
 koto(m,v=.3,at=0){const c=this.c;if(!c||!this.on)return;let b=this.p[m];if(!b){const sr=c.sampleRate,f=440*2**((m-69)/12),n=Math.round(sr/f),L=sr*1.9|0;b=c.createBuffer(1,L,sr);const d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;for(let i=1;i<n;i++)d[i]=d[i]*.6+d[i-1]*.4;for(let i=n;i<L;i++)d[i]=(d[i-n]*.52+d[Math.max(0,i-n-1)]*.48)*.9975;this.p[m]=b}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(this.o);g.connect(this.r);s.start(c.currentTime+at)},
 tone(f0,f1,d,v=.2,type='sine',at=0){const c=this.c;if(!c||!this.on)return;const t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(this.o);o.start(t);o.stop(t+d+.05)},
 noise(d,f,v,at=0){const c=this.c;if(!c||!this.on)return;if(!this.n){this.n=c.createBuffer(1,c.sampleRate,c.sampleRate);const x=this.n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const t=c.currentTime+at,s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=this.n;q.type='bandpass';q.frequency.value=f;q.Q.value=1.4;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(q).connect(g).connect(this.o);s.start(t,Math.random()*.5,d+.05)},
 boing(){this.tone(260,620,.22,.2)},step(){this.tone(170,90,.09,.22)},puff(){this.noise(.35,900,.5)},tick(){this.noise(.035,3200,.22)},
 taiko(v=.6){this.tone(120,52,.5,v);this.noise(.06,400,v*.5)},
 bell(at=0){[1,2.76,5.4].forEach((k,i)=>this.tone(1320*k,1318*k,1.4/(i+1),.09/(i+1),'sine',at))},
 baa(at=0,p=1){const c=this.c;if(!c||!this.on)return;const t=c.currentTime+at,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),a=c.createGain(),ag=c.createGain(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(430*p,t);o.frequency.linearRampToValueAtTime(480*p,t+.12);o.frequency.linearRampToValueAtTime(380*p,t+.75);l.frequency.value=9.5;lg.gain.value=17;l.connect(lg).connect(o.frequency);ag.gain.value=.35;a.gain.value=.65;l.connect(ag).connect(a.gain);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.05);g.gain.setValueAtTime(.3,t+.5);g.gain.linearRampToValueAtTime(0,t+.8);[[820,.9],[1750,.55],[2700,.25]].forEach(([f,v])=>{const q=c.createBiquadFilter(),w=c.createGain();q.type='bandpass';q.frequency.value=f*p;q.Q.value=6;w.gain.value=v;o.connect(q).connect(w).connect(a)});a.connect(g);g.connect(this.o);g.connect(this.r);o.start(t);l.start(t);o.stop(t+.85);l.stop(t+.85)},
 // オルゴール
 box(m,v=.35,at=0){const f=440*2**((m-69)/12);this.tone(f,f,1.5,v*.5,'sine',at);this.tone(f*3.01,f*3,.5,v*.12,'sine',at);this.tone(f*6.2,f*6.2,.16,v*.07,'sine',at)},
 pop(){this.tone(300,760,.14,.16)},jingle(){[98,102,105].forEach((m,i)=>this.box(m-(Math.random()*3|0),.10,i*.035));this.noise(.12,5200,.05)},
 shake(){for(let i=0;i<9;i++){this.noise(.16,4300,.10,i*.22);this.box(93+(i*5%12),.14,i*.22)}},
 whoosh(){this.noise(1.9,700,.35);this.tone(180,900,1.8,.10);[74,78,81,86,90,93,98,102].forEach((m,i)=>this.box(m,.24,i*.21))},
 rise(){[62,66,69,74,78,81,86,90,93].forEach((m,i)=>this.box(m,.2,.3+i*.3))},
 // 仕上げの曲（このカードのために作ったオルゴールの旋律）
 finale(){const q=.27;[[78,81,86],[85,81,78],[79,83,88],[86,83,79],[78,81,90],[88,86,81],[79,81,85],[86,0,0],[90,88,86],[83,86,81],[79,83,86],[85,81,0],[78,81,86],[90,88,85],[86,0,0],[98,0,0]].forEach((b,i)=>b.forEach((m,j)=>m&&this.box(m,.36,(i*3+j)*q)));[50,57,55,55,50,47,57,50,50,55,52,57,50,57,50,50].forEach((m,i)=>{this.koto(m,.2,i*3*q);this.koto(m+12,.09,(i*3+1)*q);this.koto(m+7,.08,(i*3+2)*q)})},
 gong(){[1,1.99,2.76,4.1,5.43].forEach((k,i)=>this.tone(98*k,97.4*k,5.2/(1+i*.7),.42/(1+i*1.1),'sine',0));this.tone(100.5,99.8,5,.2);this.noise(.12,300,.5)},
 knock(){for(const a of[0,.22]){this.tone(210,120,.10,.5,'sine',a);this.noise(.05,900,.4,a)}},
 squeak(){const f=900+Math.random()*500;this.tone(f,f*1.5,.13,.05,'triangle');this.noise(.12,2400,.08)},
 open(){this.noise(.5,500,.3);this.tone(150,260,.5,.12,'triangle');this.noise(2,900,.22,.5);[74,78,81,86,90,93,98].forEach((m,i)=>this.box(m,.24,.4+i*.22))}};
