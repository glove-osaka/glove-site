/* 音：最初に画面へ触れたときから鳴り始める。音が出せない環境でも進行には影響しない */
const Sound = (() => {
  let ctx, master, musicG, seG, cur=null, wind=null, unlocked=false; const buf={}, wait={};
  let vol=.8, muted=false; try { const v=JSON.parse(localStorage.getItem('nido-sound')||'null'); if (v){ vol=v.v; muted=v.m; } } catch {}
  const LEN={};
  const raw={}; const fetchRaw=n=>raw[n]??=(window.MEDIA?Promise.resolve(MEDIA.buf(CONFIG.AUDIO_DIR+n+'.mp3')):fetch(CONFIG.AUDIO_DIR+n+'.mp3').then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); })).catch(()=>{ delete raw[n]; return null; });
  const load=n=>wait[n]??=(async()=>{ const a=await fetchRaw(n); if(!a||!ctx) { delete wait[n]; return null; } try { buf[n]=await new Promise((ok,ng)=>ctx.decodeAudioData(a.slice(0),ok,ng)); } catch { buf[n]=null; } return buf[n]; })();
  const lv=()=>{ if(master) master.gain.setTargetAtTime(muted?0:vol*vol,ctx.currentTime,.05); };
  const save=()=>{ try { localStorage.setItem('nido-sound',JSON.stringify({v:vol,m:muted})); } catch {} };
  function unlock(){ if(unlocked){ if(ctx?.state!=='running') ctx?.resume?.(); return; } const C=window.AudioContext||window.webkitAudioContext; if(!C) return;
    try { ctx=new C(); } catch { return; } unlocked=true; master=ctx.createGain(); master.gain.value=muted?0:vol*vol; const lim=ctx.createDynamicsCompressor(); lim.threshold.value=-10; lim.ratio.value=6; master.connect(lim); lim.connect(ctx.destination); musicG=ctx.createGain(); musicG.connect(master); seG=ctx.createGain(); seG.connect(master); ctx.resume?.(); const s=ctx.createBufferSource(); s.buffer=ctx.createBuffer(1,1,22050); s.connect(master); s.start();
    ['song1','se_pop','se_trill'].forEach(load); }
  // つなぎ目のない繰り返し
  function looper(n,g0,fade){ const g=ctx.createGain(); g.gain.value=0; g.connect(musicG); let stop=false, timer; const L=LEN[n]||buf[n].duration; let next=ctx.currentTime+.03; const start=next; const srcs=new Set();
    const put=()=>{ if(stop) return; while(next<ctx.currentTime+1.5){ const s=ctx.createBufferSource(); s.buffer=buf[n]; const e=ctx.createGain(); s.connect(e); e.connect(g); const first=next===start; e.gain.setValueAtTime(first?1:0,next); if(!first) e.gain.linearRampToValueAtTime(1,next+.03); e.gain.setValueAtTime(1,next+L); e.gain.linearRampToValueAtTime(0,next+L+.03); s.start(next,Math.max(0,buf[n].duration-L-.03)>.02?.025:0); s.stop(next+L+.05); srcs.add(s); s.onended=()=>srcs.delete(s); next+=L; } timer=setTimeout(put,400); }; put(); g.gain.linearRampToValueAtTime(g0,ctx.currentTime+fade);
    return { n, stop:f=>{ stop=true; clearTimeout(timer); const t=ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value,t); g.gain.linearRampToValueAtTime(0,t+f); setTimeout(()=>{ srcs.forEach(s=>{ try{s.stop()}catch{} }); g.disconnect(); },f*1000+100); }, level:(v,f)=>{ const t=ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value,t); g.gain.linearRampToValueAtTime(v,t+f); } }; }
  // 曲1（1回目）と曲2（2回目）。場面に合わせて、拍をそろえて区切りへ移る
  let sg=null, sw=0;
  const node=(b,at,g,fade,lp)=>{ const s=ctx.createBufferSource(), v=ctx.createGain(), t=ctx.currentTime+.02; s.buffer=b; v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(g,t+fade); s.connect(v); v.connect(musicG); if(lp){ s.loop=true; [s.loopStart,s.loopEnd]=lp; } s.start(t,at);
    const me={ s, pos:()=>{ let p=at+ctx.currentTime-t; if(lp&&p>lp[1]) p=lp[0]+(p-lp[0])%(lp[1]-lp[0]); return p; }, lv:(q,f)=>{ const n=ctx.currentTime; v.gain.cancelScheduledValues(n); v.gain.setValueAtTime(v.gain.value,n); v.gain.linearRampToValueAtTime(q,n+f); }, stop:f=>{ me.off=true; me.lv(0,f); try{ s.stop(ctx.currentTime+f+.1); }catch{} } }; return me; };
  const swap=(m,f,k)=>{ sg?.stop(f); sg=m; m.k=k; };
  async function song(k,fade=.6){ if(!unlocked) return; const A=CONFIG.SONG1, B=CONFIG.SONG2, n=++sw; const b=await load(k==='first'||k==='ending'?'song1':'song2'); if(!b||n!==sw) return;
    if(k==='first') swap(node(b,.05,A.gain,.04,A.loop),fade,k);
    if(k==='ending'){ let at=A.ending; if(sg?.k==='first'){ const p=sg.pos(); at=p+Math.round((A.ending-p)/A.beat)*A.beat; } swap(node(b,at,A.gain,.10),.10,k); }
    if(k==='second'||k==='climax'){ if(k==='climax'&&sg?.k==='second'){ const p=sg.pos(); if(p>B.climax-1&&p<50){ sg.k='climax'; tailOf(sg,b); return; } } const m=node(b,k==='climax'?B.climax:.55,B.gain,k==='climax'?fade:.05); swap(m,fade,k); tailOf(m,b); } }
  // 曲2が終わったら、静かな部分を小さく流し続ける
  const tailOf=(m,b)=>{ m.s.onended=()=>{ if(sg!==m||m.off) return; const t=node(b,CONFIG.SONG2.tail[0],CONFIG.SONG2.gain*.55,3,CONFIG.SONG2.tail); t.k='tail'; sg=t; }; };
  const cut=(f=.08)=>{ sw++; sg?.stop(f); sg=null; };
  let an=null; let want=null;
  async function music(n,g=.6,fade=1.2,out=fade){ want=n; if(cur&&cur.n===n){ cur.level(g,fade); return; } const old=cur; cur=null; old?.stop(out); if(!n||!unlocked) return; const b=await load(n); if(!b||want!==n||cur) return; cur=looper(n,g,fade); }
  async function se(n,g=1,at=0){ if(!unlocked) return null; const b=buf[n]||await load(n); if(!b) return null; const s=ctx.createBufferSource(), v=ctx.createGain(); s.buffer=b; v.gain.value=g; s.connect(v); v.connect(seG); s.start(ctx.currentTime+Math.max(0,at)); return { stop:(f=.3)=>{ const t=ctx.currentTime; v.gain.setValueAtTime(v.gain.value,t); v.gain.linearRampToValueAtTime(0,t+f); try{s.stop(t+f+.05)}catch{} } }; }
  async function timed(n,g,clock){ if(!unlocked) return null; const b=await load(n); if(!b) return null; const o=clock(); if(o>=b.duration) return null; const s=ctx.createBufferSource(), v=ctx.createGain(); s.buffer=b; v.gain.value=g; s.connect(v); v.connect(seG); s.start(ctx.currentTime,o); return { stop:(f=.3)=>{ const t=ctx.currentTime; v.gain.setValueAtTime(v.gain.value,t); v.gain.linearRampToValueAtTime(0,t+f); try{s.stop(t+f+.05)}catch{} } }; }
  async function amb(on,g=.35){ if(!unlocked) return; if(!on){ wind?.stop(1.5); wind=null; return; } if(wind) { wind.level(g,1); return; } if(await load('amb_wind') && !wind) wind=looper('amb_wind',g,2); }
  return { get now(){return sg&&{k:sg.k,p:sg.pos()}}, get level(){ if(!ctx) return -1; an??=(()=>{ const a=ctx.createAnalyser(); a.fftSize=2048; musicG.connect(a); return a; })(); const d=new Float32Array(2048); an.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((x,y)=>x+y*y,0)/2048); }, unlock, song, cut, se, timed, amb, preload:a=>a.forEach(n=>unlocked?load(n):fetchRaw(n)), stopAll(){ want=null; cur?.stop(.4); cur=null; }, get muted(){return muted}, get vol(){return vol}, get on(){return unlocked&&ctx?.state==='running'}, setMuted(m){ muted=m; lv(); save(); }, setVol(v){ vol=v; if(v>0) muted=false; lv(); save(); }, pause(){ ctx?.suspend?.(); }, resume(){ ctx?.resume?.(); } };
})();
