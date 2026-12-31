/* 映像の切り替え。読み込めない・再生できないときは静止画に切り替えて、物語は止めない */
const Film = (() => {
  const box=document.getElementById('film'), back=document.getElementById('back'); const pool=new Map(); let cur=null; const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const now=()=>performance.now()/1000;
  function make(id){ if(pool.has(id)) return pool.get(id); const c=CONFIG.CLIPS[id]; const h={id,c,loop:!!c.loop,bad:calm,el:null,img:null,t0:0,time(){ if(this.bad) { const t=now()-this.t0; return this.loop?t%c.dur:Math.min(c.dur,t); } return Math.min(c.dur,this.el.currentTime); }};
    const im=h.img=new Image(); im.decoding='async'; im.alt=''; im.src=ASSET(CONFIG.IMG_DIR+id+'.jpg');
    if(!calm){ const v=h.el=document.createElement('video'); v.muted=true; v.defaultMuted=true; v.playsInline=true; v.setAttribute('muted',''); v.setAttribute('playsinline',''); v.setAttribute('webkit-playsinline',''); v.preload='auto'; v.loop=h.loop; v.disablePictureInPicture=true; v.addEventListener('error',()=>{h.bad=true;}); v.src=ASSET(CONFIG.VIDEO_DIR+id+'.mp4'); box.append(v); v.load(); }
    pool.set(id,h); return h; }
  const drop=id=>{ const h=pool.get(id); if(!h) return; if(h.el){ h.el.pause(); h.el.removeAttribute('src'); h.el.load(); h.el.remove(); } h.img.remove(); pool.delete(id); };
  const ready=(h,ms)=>new Promise(ok=>{ const e=performance.now()+ms; const f=()=>{ if(h.bad||h.el.error||(h.el.networkState===3&&h.el.readyState===0&&performance.now()>e-ms+400)) ok(false); else if(h.el.readyState>=3) ok(true); else if(performance.now()>e) ok(false); else setTimeout(f,60); }; f(); });
  async function show(id,{paused=false,wait=9000,keep=[],from=0}={}){ const h=make(id); let ok=await ready(h,wait);
    if(ok){ try { h.el.currentTime=from; } catch {} if(!paused){ try { await Promise.race([h.el.play(),new Promise((_,n)=>setTimeout(()=>n(0),2500))]); } catch { ok=false; } } }
    if(!ok){ h.bad=true; h.el?.pause(); if(!h.img.isConnected) box.append(h.img); if(!h.loop&&!paused){ const e=new Image(); e.src=ASSET(CONFIG.IMG_DIR+id+'_e.jpg'); e.alt=''; h.end=e; box.append(e); setTimeout(()=>{ if(cur===h) e.classList.add('on'); },h.c.dur*500); } }
    h.t0=now(); const el=h.bad?h.img:h.el; if(!h.bad&&!paused) await new Promise(r=>{ let n=0; const f=()=>{ (h.el.currentTime>0||++n>20)?r():requestAnimationFrame(f); }; f(); });
    box.append(el); void el.offsetWidth; el.classList.add('on'); const old=cur; cur=h; if(old&&old!==h) setTimeout(()=>{ if(cur!==old){ old.el?.classList.remove('on'); old.img.classList.remove('on'); old.end?.remove(); old.el?.pause(); if(!keep.includes(old.id)&&!old.sticky) drop(old.id); } },calm?650:330);
    back.style.backgroundImage=`url(${ASSET(CONFIG.IMG_DIR+id+'.jpg')})`; return h; }
  return { show, prep:a=>a.forEach(make), get cur(){return cur}, calm, ready, drop, all:()=>[...pool.keys()], pause(){ if(cur&&!cur.bad) cur.el.pause(); }, resume(){ if(cur&&!cur.bad&&!cur.hold&&!(cur.el.ended)) cur.el.play().catch(()=>{ cur.bad=true; }); } };
})();
/* 映像内の点（猫の鼻・糸の結び先など）を画面の位置に直す */
const Track = { at(h,key,W,H){ const T=TRACKS[h.id]; if(!T||!T.k[key]) return null; const A=T.k[key], u=Math.max(0,Math.min(A.length-1,(h.time()%T.len)*T.fps)), i=Math.floor(u), f=u-i, a=A[i], b=A[Math.min(A.length-1,i+1)]; return Track.map(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,W,H); }, // 縦長の画面でも左右を切らない：映像は下にそろえ、余った上の部分は映像の上端を折り返してつなぐ
  high(W,H){ return Math.min(H,W*16/9*1.02); }, map(x,y,W,H){ const h=Track.high(W,H), s=Math.max(W/9,h/16); return {x:(x-.5)*9*s+W/2,y:(y-.5)*16*s+H-h/2}; } };
