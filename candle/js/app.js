/* 物語の進行 */
(() => {
const $=id=>document.getElementById(id), stage=$('stage'), cv=$('fx'), g=cv.getContext('2d'); const calm=Film.calm;
let W=0,H=0,dpr=1,T=0,last=0,token=0,phase='',card=Card.dec(location.hash)||Card.base();
const size=()=>{ const r=stage.getBoundingClientRect(); W=r.width; H=r.height; dpr=Math.min(2.5,devicePixelRatio||1); cv.width=W*dpr; cv.height=H*dpr; g.setTransform(dpr,0,0,dpr,0,0); const h=Track.high(W,H), r2=$('roof'); $('film').style.height=h+'px'; r2.width=W*dpr; r2.height=(H-h>1?H-h+1:0)*dpr; r2.style.height=(H-h>1?H-h+1:0)+'px'; };
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=k=>k*k*(3-2*k);
/* ── 時計 ── */
const waits=new Set(); class Stop extends Error{}
const until=(f,my=token)=>new Promise((ok,ng)=>waits.add({f,ok,ng,my})); const wait=s=>{ const e=T+s; return until(()=>T>=e); };
const tick=()=>{ for(const w of [...waits]) if(w.my!==token){ waits.delete(w); w.ng(new Stop()); } else if(w.f()){ waits.delete(w); w.ok(); } };
const film=()=>Film.cur, pt=(k,h=film())=>h&&Track.at(h,k,W,H); const S={ waiting:null, idle:0, puff:null, glow:0, lights:false, next:null, react:false };
/* ── ふれる（軽くふれる・なでる、どちらでもよい） ── */
let ptr=null; const local=e=>{ const r=stage.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; };
function blown(p){ if(!S.waiting) return; S.puff={t:T,...p}; try{ navigator.vibrate?.(14); }catch{} const w=S.waiting; w(); }
stage.addEventListener('pointerdown',e=>{ Sound.unlock(); if(e.target.closest('button,a,input')) return; startMusic(); const p=local(e); ptr={id:e.pointerId,...p,sx:p.x,sy:p.y}; });
stage.addEventListener('pointermove',e=>{ if(!ptr||e.pointerId!==ptr.id) return; const p=local(e); if(S.waiting&&Math.hypot(p.x-ptr.sx,p.y-ptr.sy)>W*.12){ ptr=null; blown(p); } });
const up=e=>{ if(!ptr||e.pointerId!==ptr.id) return; const p=ptr; ptr=null; if(S.waiting){ blown(p); return; } if(S.next){ const n=S.next; S.next=null; n(); return; } hot(p); };
stage.addEventListener('pointerup',up); stage.addEventListener('pointercancel',()=>ptr=null); stage.addEventListener('contextmenu',e=>e.preventDefault()); $('pull').onclick=()=>{ Sound.unlock(); startMusic(); const c=pt('cake')||{x:W/2,y:H*.6}; blown(c); };
function blowWait(){ S.idle=0; $('pull').hidden=false; return new Promise((ok,ng)=>{ const my=token; S.waiting=()=>{ S.waiting=null; $('pull').hidden=true; $('hint').classList.remove('on'); cap(''); ok(); }; until(()=>false,my).catch(e=>{ S.waiting=null; $('pull').hidden=true; ng(e); }); }); }
function hot(p){ const f=film(); if(!f) return; const d=(k,r)=>{ const q=pt(k); return q&&Math.hypot(q.x-p.x,q.y-p.y)<r*W; }; if(f.id==='s7w'&&(d('cat',.24)||d('bear',.24))){ nuzzle(); return; } if(d('nose',.07)) Sound.se('se_trill',.5); else if(d('cat',.2)) Sound.se('se_meow2',.6); else if(d('bear',.2)) Sound.se('se_giggle',.6); }
async function nuzzle(){ if(S.react) return; S.react=true; Sound.se('se_trill',.9); try{ film().sticky=true; await Film.show('x_nuzzle',{wait:1500,keep:['s7w']}); await wait(1.55); await Film.show('s7w',{keep:['x_nuzzle']}); film().sticky=false; }catch(e){ if(!(e instanceof Stop)) throw e; } finally{ S.react=false; } }
/* ── 文字 ── */
let capN=0; const cap=(t,low=false)=>{ const c=$('cap'), n=++capN; const put=()=>{ if(n!==capN) return; c.textContent=t; c.classList.toggle('low',low); $('shade').classList.toggle('on',!!t&&!low); if(t) requestAnimationFrame(()=>c.classList.add('on')); }; if(c.classList.contains('on')){ c.classList.remove('on'); if(!t) $('shade').classList.remove('on'); setTimeout(put,900); } else put(); };
/* ── 描く ── */
const spark=(x,y,r,a)=>{ g.save(); g.globalCompositeOperation='lighter'; const q=g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,`rgba(255,226,160,${a})`); q.addColorStop(.3,`rgba(255,170,80,${.35*a})`); q.addColorStop(1,'rgba(255,120,30,0)'); g.fillStyle=q; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.restore(); };
const tiny=document.createElement('canvas'), tg=tiny.getContext('2d'); const sky=Array.from({length:46},(_,i)=>({x:(i*.6180339)%1,y:(i*.3819+.07*(i%3))%1,r:.5+((i*7)%10)*.09,p:i*1.7}));
const roof=$('roof'), rg=roof.getContext('2d');
function ceiling(){ const gap=H-Track.high(W,H), f=film(); if(gap<1||!f) return; const e=f.bad?f.img:f.el, w=e.videoWidth||e.naturalWidth, h=e.videoHeight||e.naturalHeight; if(!w) return; const s=Math.max(W/w,(H-gap)/h), sw=W/s, sy=(h-(H-gap)/s)/2, out=/^(s5|s6|s7|x_)/.test(f.id); tiny.width=out?5:200; tiny.height=2; tg.imageSmoothingQuality='high'; try{ tg.drawImage(e,(w-sw)/2,sy,sw,h*.018,0,0,tiny.width,2); }catch{ return; } rg.setTransform(dpr,0,0,dpr,0,0); rg.globalAlpha=1; rg.clearRect(0,0,W,gap+2); rg.save(); rg.imageSmoothingQuality='high'; const o=out?.5:0; rg.drawImage(tiny,o,.5,tiny.width-2*o,1,0,0,W,gap+1); const d=rg.createLinearGradient(0,0,0,gap); d.addColorStop(0,out?'rgba(4,8,30,.42)':'rgba(8,4,2,.60)'); d.addColorStop(1,'rgba(0,0,0,0)'); rg.fillStyle=d; rg.fillRect(0,0,W,gap+1); if(out){ rg.fillStyle='#eaf0ff'; for(const t of sky){ rg.globalAlpha=(.45+.35*Math.sin(T*1.3+t.p))*(f.id==='s5'?.8:1); rg.beginPath(); rg.arc(t.x*W,t.y*gap,t.r,0,7); rg.fill(); } } rg.restore(); }
function draw(){ g.clearRect(0,0,W,H); ceiling(); const hint=S.waiting?clamp((S.idle-1.2)/1.2):0; if(hint>0){ const c=pt('cake'); if(c){ const k=(T*.62)%1; g.save(); g.globalAlpha=hint*Math.sin(k*Math.PI)*.85; g.strokeStyle='#ffe2a8'; g.lineWidth=2; g.beginPath(); g.arc(c.x,c.y,W*(.08+.11*ease(k)),0,7); g.stroke(); g.restore(); spark(c.x,c.y,W*.24,hint*(.16+.07*Math.sin(T*3))); } }
  if(S.puff){ const k=(T-S.puff.t)/.7; if(k>=1) S.puff=null; else { g.save(); g.globalAlpha=(1-k)*.8; g.strokeStyle='#fff4dc'; g.lineWidth=2.5*(1-k)+.5; g.beginPath(); g.arc(S.puff.x,S.puff.y,W*(.03+.15*ease(k)),0,7); g.stroke(); g.restore(); } }
  if(S.lights) Lights.draw(g,W,H,T); }
/* ── 物語 ── */
const play=async(id,next=[],opt={})=>{ Film.prep(next); const my=token; const h=await Film.show(id,opt); if(my!==token) throw new Stop(); return h; };
const over=(h,early=.06)=>{ const lim=T+h.c.dur+6; return until(()=>h.time()>=h.c.dur-early||(h.el&&h.el.ended)||T>lim); }; const at=(h,s)=>{ const lim=T+s+6; return until(()=>h.time()>=s||T>lim); };
const bg=f=>f().catch(e=>{ if(!(e instanceof Stop)) throw e; });
let musicOn=false; function startMusic(){ if(musicOn) return; musicOn=true; if(S.cue) Sound.song(['on','hush'].includes(S.cue)?'start':['up','soft'].includes(S.cue)?'chorus':S.cue,.5); } const cue=(k,f=.6)=>{ S.cue=k; if(musicOn) k?Sound.song(k,f):Sound.cut(); };
const reset=()=>{ token++; tick(); Object.assign(S,{waiting:null,idle:0,puff:null,lights:false,next:null}); Lights.clear(); ptr=null; cap(''); $('letter').hidden=true; $('letter').replaceChildren(); $('end').classList.remove('on'); $('end').inert=true; $('hint').classList.remove('on'); $('hint').textContent=HINT; $('title').classList.add('off'); $('fade').className=''; };
const HINT=$('hint').textContent;
async function story(skip=false){ reset(); phase='story'; try {
  if(skip) return await finale(true);
  $('skip').hidden=true; $('first').hidden=card.made; Sound.preload(['song','se_inhale','se_blow','se_po']); cue('start');
  let h=await play('s1',['s1w','s2']); $('fade').classList.add('off'); $('title').classList.remove('off'); $('shade').classList.add('on'); await over(h); h=await play('s1w',['s2','s2w']); await wait(1.3); $('title').classList.add('off'); await wait(.9); $('skip').hidden=false; cap('お祝いのケーキです。\nろうそくに、ふれてみてください。'); await blowWait(); $('first').hidden=true;
  // 1回目：猫
  Sound.preload(['se_splat','se_meow2','se_grunt']); cue('hush',.35); h=await play('s2',['s2w','s3']); bg(async()=>{ Sound.se('se_inhale',.6); await at(h,.85); Sound.se('se_blow',.8); await at(h,2.35); Sound.se('se_po',.9); Sound.se('se_meow2',.5,.2); for(const s of [2.95,3.1,3.28,3.45]){ await at(h,s); Sound.se('se_po',.7); } cue('on',.8); }); await over(h);
  h=await play('s2w',['s3','s3w']); await wait(.3); cap('……あれ？'); await wait(2.3); cap('もう一度、ふれてみましょう。'); await blowWait();
  // 2回目：クマ
  cue('hush',.3); h=await play('s3',['s3w','s4']); bg(async()=>{ Sound.se('se_inhale',1); await at(h,1.4); Sound.se('se_blow',1); Sound.se('se_blow',.6,.35); await at(h,2.15); Sound.se('se_splat',.9); await at(h,2.8); Sound.se('se_grunt',.7); for(const s of [3.35,3.5,3.68,3.85,4.0]){ await at(h,s); Sound.se('se_po',.8); } cue('on',.8); Sound.se('se_meow2',.35,.3); }); await over(h);
  h=await play('s3w',['s4','s5']); await wait(.7); cap('今度は、あなたの番です。\nふうっと、消してください。'); await blowWait();
  // 3回目：あなた → 真っ暗
  Sound.preload(['se_tomo','se_shimmer']); cue(null); Sound.se('se_blow',.9); h=await play('s4',['s5','s6w']); bg(async()=>{ await at(h,1.2); cap('……消えた。'); await at(h,2.3); cap(''); await at(h,2.5); Sound.se('se_tomo',.8); for(const s of [3.1,3.45,3.7,3.85]){ await at(h,s); Sound.se('se_tomo',.45); } }); await over(h,.10);
  // 種明かし：町の灯り
  cue('town',.5); h=await play('s5',['s6w','s7']); bg(async()=>{ await at(h,.7); cap('ろうそくの火は、\n消えていませんでした。'); await at(h,3.9); cap('あなたを思う人の数だけ、\n町に、ともっていました。'); });
  await at(h,6.0); const src=houses(h); Lights.rise(src,T); S.lights=true; Sound.se('se_shimmer',.6); await over(h); await wait(1.2); cap(''); await wait(.7); await finale(false); } catch(e){ if(!(e instanceof Stop)) throw e; } }
const houses=h=>{ const a=[]; for(const k in TRACKS[h.id].k) if(/^h\d+$/.test(k)){ const q=pt(k,h); if(q&&q.x>-10&&q.x<W+10&&q.y>0&&q.y<H*.72) a.push(q); } return a; };
const wtop=()=>Math.max(H*.07,60); const bigTop=()=>wtop();
// 文章が長いときは、光の文字を1行に縮めて場所をあける
const catY=()=>Track.map(.5,.548,W,H).y; const bigText=()=>{ const s=15.5, per=Math.floor(W*.87/(s*1.03)), n=card.msg.split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil(Array.from(l).length/per)),0)+1+(card.to&&!nameLine()?1:0), size=Math.min(W*.88/5,H*.112); return n*s*1.74+s*2.2 > catY()-wtop()-size*2.7 ? [TEXT.big.join('')] : TEXT.big; };
const nameLine=()=>{ const n=Card.honor(card.to); return n&&Array.from(n).length<=9?n:''; };
async function finale(fast){ $('first').hidden=true; $('skip').hidden=true; S.lights=true; const h=await play('s6w',['s7','s7w']); $('fade').classList.add('off'); if(fast) cue('chorus',.3); try{ await Promise.race([document.fonts.load('600 40px "Shippori Mincho"','お誕生日おめでとう'+card.to),new Promise(r=>setTimeout(r,1500))]); }catch{}
  const src=[]; for(let i=0;i<40;i++) src.push({x:W*(.03+.94*((i*.618)%1)),y:H*(.50+.14*((i*.382)%1))}); const nm=nameLine();
  if(nm){ Lights.form([nm],W,H,bigTop()+H*.03,T,src,fast?2.2:3.2); S.big=[nm]; await until(()=>Lights.done); await wait(1.3); Sound.se('se_shimmer',.4); Lights.form(bigText(),W,H,bigTop(),T,src,2.8); } else Lights.form(bigText(),W,H,bigTop(),T,src,fast?2.4:3.6);
  S.big=bigText(); await until(()=>Lights.done); Sound.se('se_chime',.7); await wait(.9);
  phase='letter'; cue('soft',5); const L=$('letter'), P=(t,c='')=>{ const p=document.createElement('p'); p.textContent=t; p.className=c; return p; }; L.hidden=false; L.replaceChildren(...(card.to&&!nm?[P(Card.honor(card.to),'to')]:[]),P(card.msg),P(card.from,'sig')); fit(); await wait(.1); for(const p of L.children){ p.classList.add('on'); await wait(1.4); } const e=T+Math.max(6,Array.from(card.msg).length*.13); let go=false; S.next=()=>{ go=true; }; await until(()=>go||T>e); S.next=null;
  // 最後の笑い：また灯る
  let q=await play('s7',['s7w','x_nuzzle']); bg(async()=>{ await at(q,.85); Sound.se('se_po',1); Sound.se('se_meow2',.45,.15); for(const s of [1.7,1.87,2.03,2.2]){ await at(q,s); Sound.se('se_po',.7); } await at(q,3.7); Sound.se('se_grunt',.4); await at(q,4.3); Sound.se('se_trill',.5); }); await over(q); await play('s7w',['x_nuzzle']); cue('up',2); await wait(.8); phase='end'; $('end').inert=false; $('end').classList.add('on'); }
function fit(){ const L=$('letter'), t=(Lights.box?.bottom||H*.3)+H*.018, cat=catY(), room=Math.max(150,cat-t); L.style.top=t+'px'; L.style.height=room+'px'; const wide=Math.max(...[...L.children].flatMap(p=>p.textContent.split('\n').map(x=>Array.from(x).length)),1); L.style.setProperty('--lh',1.74); let s=Math.min(20.5,W*.053,Math.max(15.5,L.clientWidth/(wide*1.03))); do { L.style.fontSize=s+'px'; s-=.5; if(s<14.5) L.style.setProperty('--lh',1.55); } while(s>12.5&&([...L.children].reduce((a,p)=>a+p.offsetHeight+s*.9,0)>room)); }
/* ── 毎コマ ── */
function frame(t){ requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000||.016); last=t; step(dt); }
function step(dt){ T+=dt; tick(); if(S.waiting){ S.idle+=dt; if(S.idle>CONFIG.HINT_AFTER) $('hint').classList.add('on'); } draw(); }
/* ── 音量・ボタン ── */
const icon=()=>{ const m=Sound.muted||Sound.vol===0; $('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>${m?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4.500 4.500 0 010 6M18 6.500a8 8 0 010 11"/>'}</svg>`; $('snd').setAttribute('aria-label',m?'音量（消音中）':'音量'); $('vol').value=m?0:Math.round(Sound.vol*100); };
let volT; $('snd').onclick=()=>{ Sound.unlock(); startMusic(); const v=$('vol'); if(v.hidden) v.hidden=false; else Sound.setMuted(!Sound.muted); icon(); clearTimeout(volT); volT=setTimeout(()=>v.hidden=true,4500); }; $('vol').oninput=e=>{ Sound.setVol(e.target.value/100); if(e.target.value==='0') Sound.setMuted(true); icon(); clearTimeout(volT); volT=setTimeout(()=>$('vol').hidden=true,3500); }; icon();

$('skip').onclick=()=>{ Sound.unlock(); startMusic(); $('fade').className=''; setTimeout(()=>story(true),350); $('skip').hidden=true; };
$('again').onclick=()=>{ $('fade').className=''; $('end').classList.remove('on'); setTimeout(()=>story(),900); };
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ Sound.pause(); Film.pause(); } else { last=performance.now(); Sound.resume(); Film.resume(); } });
let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>{ const w0=W,h0=H; size(); if(Math.abs(w0-W)<2&&Math.abs(h0-H)<2) return; if(Lights.box) Lights.relay(W,H,bigTop(),T,S.big); if(!$('letter').hidden) fit(); },160); });
/* ── カードを作る ── */
const F={from:$('fFrom'),to:$('fTo'),msg:$('fMsg')}; let kind=card.kind, touched=false; 
$('kinds').append(...Object.entries(TEXT.types).map(([k,v])=>{ const l=document.createElement('label'), i=document.createElement('input'), s=document.createElement('span'); i.type='radio'; i.name='kind'; i.value=k; i.id='k-'+k; s.textContent=v.label; l.append(i,s); return l; }));
const values=()=>({ from:Card.clean(F.from.value,20).trim(), to:Card.clean(F.to.value,20).trim(), kind, msg:Card.cleanMsg(F.msg.value) });
const links=()=>{ const v=values(), u=Card.url(v); $('cnt').textContent=`${Array.from(F.msg.value).length}／140字`; const lead=`${v.to?Card.honor(v.to)+'へ\n':''}お誕生日のケーキをお届けします。\nろうそくを、ふうっと消してみてください。\n`; $('line').href='https://line.me/R/msg/text/?'+encodeURIComponent(lead+u); $('mail').href='mailto:?subject='+encodeURIComponent(`${v.from||''}より、お誕生日のカードが届いています`)+'&body='+encodeURIComponent(lead+'\n'+u); return {v,u,lead}; };
const st=t=>{ $('st').textContent=t; }; const need=()=>{ const v=values(); if(!v.from){ st('送り主の名前を入れてください。'); F.from.focus(); return false; } if(!v.msg){ st('メッセージを入れてください。'); F.msg.focus(); return false; } return true; };
let before=null; function openForm(){ Film.pause(); before=document.activeElement; if(!F.from.value&&card.preview) F.from.value=card.from; $('k-'+kind).checked=true; if(!F.msg.value) F.msg.value=TEXT.types[kind].msg; st(''); links(); $('sheet').hidden=false; $('share').hidden=!navigator.share; $('form').scrollTop=0; F.from.focus({preventScroll:true}); }
const closeForm=()=>{ $('sheet').hidden=true; Film.resume(); before?.focus?.(); }; $('make').onclick=$('first').onclick=()=>{ Sound.unlock(); openForm(); }; $('x').onclick=closeForm; $('sheet').addEventListener('pointerdown',e=>{ if(e.target===$('sheet')) closeForm(); }); addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('sheet').hidden) closeForm(); });
$('kinds').onchange=e=>{ const old=TEXT.types[kind]; kind=e.target.value; if(!F.msg.value.trim()||F.msg.value===old.msg) F.msg.value=TEXT.types[kind].msg; links(); }; $('form').addEventListener('input',()=>{ st(''); links(); });
$('line').onclick=$('mail').onclick=e=>{ if(!need()) e.preventDefault(); }; $('copy').onclick=async()=>{ if(!need()) return; const {u}=links(); try{ await navigator.clipboard.writeText(u); st('コピーしました。LINEやメールに貼り付けて送れます。'); }catch{ st('コピーできませんでした。このURLを長押しして写してください：'+u); } };
$('share').onclick=async()=>{ if(!need()) return; const {u,lead}=links(); try{ await navigator.share({title:'消えないろうそく',text:lead,url:u}); }catch(e){ if(e.name!=='AbortError') st('この画面では使えません。「URLをコピー」をお使いください。'); } };
$('form').onsubmit=e=>{ e.preventDefault(); if(!need()) return; card={...values(),made:false,preview:true}; closeForm(); $('fade').className=''; names(); setTimeout(()=>story(true),400); };

/* ── はじまり ── */
function names(){ const w=$('who'); w.hidden=!card.made; if(card.made) w.textContent=(card.to?Card.honor(card.to)+'へ\n':'')+card.from+'より'; w.style.whiteSpace='pre-line'; }
addEventListener('hashchange',()=>{ if(/^#c-/.test(location.hash)) location.reload(); });
size(); names(); $('site').href=CONFIG.SITE_URL; window.RT={step,S,story,get T(){return T},get phase(){return phase},film:()=>film()?.id,card:()=>card,blown};
requestAnimationFrame(t=>{ last=t; requestAnimationFrame(frame); }); story(); if(location.hash==='#make') openForm();
})();
