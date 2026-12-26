/* 物語の進行 */
(() => {
const $=id=>document.getElementById(id), stage=$('stage'), cv=$('fx'), g=cv.getContext('2d'); const calm=Film.calm;
let W=0,H=0,dpr=1,T=0,last=0,token=0,phase='',card=Card.dec(location.hash)||Card.base();
const size=()=>{ const r=stage.getBoundingClientRect(); W=r.width; H=r.height; dpr=Math.min(2.5,devicePixelRatio||1); cv.width=W*dpr; cv.height=H*dpr; g.setTransform(dpr,0,0,dpr,0,0); const h=Track.high(W,H), r2=$('roof'); $('film').style.height=h+'px'; r2.width=W*dpr; const rh=H-h>1?H-h+90:0; r2.height=rh*dpr; r2.style.height=rh+'px'; const m=rh?'linear-gradient(transparent,#000 88px)':'none'; $('film').style.webkitMaskImage=$('film').style.maskImage=m; };   // 上の余白と映像を、90px分なじませる
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=k=>k*k*(3-2*k);
/* ── 時計 ── */
const waits=new Set(); class Stop extends Error{}
const until=(f,my=token)=>new Promise((ok,ng)=>waits.add({f,ok,ng,my})); const wait=s=>{ const e=T+s; return until(()=>T>=e); };
const tick=()=>{ for(const w of [...waits]) if(w.my!==token){ waits.delete(w); w.ng(new Stop()); } else if(w.f()){ waits.delete(w); w.ok(); } };
const film=()=>Film.cur, pt=(k,h=film())=>h&&Track.at(h,k,W,H); const S={ waiting:null, idle:0, puff:null, next:null, react:false, talk:null, heart:null, writer:null, wk:0, wrote:false };
/* ── ふれる（軽くふれる・なでる、どちらでもよい） ── */
let ptr=null; const local=e=>{ const r=stage.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; };
function blown(p){ if(!S.waiting) return; S.puff={t:T,...p}; try{ navigator.vibrate?.(14); }catch{} const w=S.waiting; w(); }
stage.addEventListener('pointerdown',e=>{ Sound.unlock(); if(e.target.closest('button,a,input')) return; startMusic(); const p=local(e); ptr={id:e.pointerId,...p,sx:p.x,sy:p.y}; });
stage.addEventListener('pointermove',e=>{ if(!ptr||e.pointerId!==ptr.id) return; const p=local(e); if(S.waiting&&Math.hypot(p.x-ptr.sx,p.y-ptr.sy)>W*.12){ ptr=null; blown(p); } });
const up=e=>{ if(!ptr||e.pointerId!==ptr.id) return; const p=ptr; ptr=null; if(S.waiting){ blown(p); return; } if(S.next){ const n=S.next; S.next=null; n(); return; } hot(p); };
stage.addEventListener('pointerup',up); stage.addEventListener('pointercancel',()=>ptr=null); stage.addEventListener('contextmenu',e=>e.preventDefault()); $('pull').onclick=()=>{ Sound.unlock(); startMusic(); const c=pt('mid')||{x:W/2,y:H*.5}; blown(c); };
function blowWait(){ S.idle=0; $('pull').hidden=false; return new Promise((ok,ng)=>{ const my=token; S.waiting=()=>{ S.waiting=null; $('pull').hidden=true; $('hint').classList.remove('on'); cap(''); ok(); }; until(()=>false,my).catch(e=>{ S.waiting=null; $('pull').hidden=true; ng(e); }); }); }
function hot(p){ const f=film(); if(!f) return; const d=(k,r)=>{ const q=pt(k); return q&&Math.hypot(q.x-p.x,q.y-p.y)<r*W; }; if(f.id==='s6w'&&(d('cat',.24)||d('bear',.24))){ nuzzle(); return; } if(d('nose',.07)) Sound.se('se_trill',.5); else if(d('cat',.2)) Sound.se('se_meow2',.6); else if(d('bear',.2)) Sound.se('se_giggle',.6); }
async function nuzzle(){ if(S.react) return; S.react=true; Sound.se('se_trill',.9); try{ film().sticky=true; await Film.show('x_nuzzle',{wait:1500,keep:['s6w']}); await wait(1.55); await Film.show('s6w',{keep:['x_nuzzle']}); film().sticky=false; }catch(e){ if(!(e instanceof Stop)) throw e; } finally{ S.react=false; } }
/* ── 文字 ── */
let capN=0; const cap=(t,low=false)=>{ const c=$('cap'), n=++capN; const put=()=>{ if(n!==capN) return; c.textContent=t; c.classList.toggle('low',low); $('shade').classList.toggle('on',!!t&&!low); if(t) requestAnimationFrame(()=>c.classList.add('on')); }; if(c.classList.contains('on')){ c.classList.remove('on'); if(!t) $('shade').classList.remove('on'); setTimeout(put,900); } else put(); };
/* ── 描く ── */
const FONT='"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';
// 吹き出し。k:大きさ 0〜1  tail:しっぽの向き
function bubble(x,y,t,k,size,tail=1,warm=false){ if(k<=0) return; g.save(); const s=size*W; g.font=`600 ${s}px ${FONT}`; const w=g.measureText(t).width+s*1.1, h=s*1.75; x=clamp(x,w/2+8,W-w/2-8); g.translate(x,y); g.scale(k,k); g.shadowColor='rgba(40,60,30,.35)'; g.shadowBlur=10; g.shadowOffsetY=3; g.fillStyle='#fffdf8'; g.beginPath(); g.roundRect(-w/2,-h/2,w,h,h*.48); g.fill(); g.shadowColor='transparent'; if(tail){ g.beginPath(); g.moveTo(-s*.3*tail,h*.40); g.lineTo(-s*.75*tail,h*.86); g.lineTo(s*.25*tail,h*.44); g.fill(); } g.fillStyle=warm?'#c0141f':'#3b1711'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,0,s*.04); g.restore(); }
// 言葉が糸を伝わる：say=猫の言葉 hear=クマに聞こえた言葉 a,b=糸を伝わる時刻 end=消える時刻
function talk(){ const q=S.talk, h=film(); if(!q||!h||h.id!==q.id) return; const t=h.time(), A=pt('ca'), B=pt('cb'), C=pt('cat'), D=pt('bear'); if(!A||!B||!C||!D) return; const pop=(u)=>u<=0?0:u>=1?1:1+Math.sin(u*Math.PI)*.18-(1-u)*(1-u);
  const k0=pop((t-q.a+.25)/.22)*(1-clamp((t-q.a-.10)/.18)); if(k0>0) bubble(C.x+W*.10,C.y-W*.25,q.say,k0,q.size,1);
  if(t>q.a&&t<q.b){ const u=ease(clamp((t-q.a)/(q.b-q.a))), x=A.x+(B.x-A.x)*u, y=A.y+(B.y-A.y)*u-W*.09-Math.sin(u*Math.PI)*W*.04, a=Array.from(q.say), n=Math.floor(u*a.length*1.4); const s=a.map((c,i)=>i<n&&u<.82?'？・〜'[(i+Math.floor(t*14))%3]:c).join(''); bubble(x,y,u>.82?q.hear:s,clamp((t-q.a)*9)*.86,q.size*(1-.25*u),0); }
  const k1=pop((t-q.b)/.25)*(1-clamp((t-q.end)/.25)); if(k1>0) bubble(D.x-W*.04,D.y-W*(q.up||.17),q.hear,k1,q.size*(q.hs||.86),-1,q.warm); }
function draw(){ g.clearRect(0,0,W,H); ceiling(); const hint=S.waiting?clamp((S.idle-1.2)/1.2):0; if(hint>0){ const c=pt('mid'); if(c){ const k=(T*.62)%1; g.save(); g.globalAlpha=hint*Math.sin(k*Math.PI); g.strokeStyle='#fff'; g.lineWidth=3; g.shadowColor='rgba(190,20,30,.9)'; g.shadowBlur=6; g.beginPath(); g.arc(c.x,c.y,W*(.05+.10*ease(k)),0,7); g.stroke(); g.restore(); } }
  if(S.puff){ const k=(T-S.puff.t)/.7; if(k>=1) S.puff=null; else { g.save(); g.globalAlpha=(1-k)*.9; g.strokeStyle='#fff'; g.lineWidth=3*(1-k)+.5; g.beginPath(); g.arc(S.puff.x,S.puff.y,W*(.03+.13*ease(k)),0,7); g.stroke(); g.restore(); } }
  talk(); thread(); }
// ハートの糸がほどけて空へのぼり、言葉になる
function thread(){ const a=pt('ca'), b=pt('cb'); if(S.heart){ const e=S.heart, k=ease(clamp((T-e.t)/1.7)), n=e.p.length; const P=e.p.map((q,i)=>{ const u=i/(n-1), y1=H*(.46-.30*Math.sin(u*Math.PI)), x1=W*(.04+.92*u); return {x:q.x+(x1-q.x)*k,y:q.y+(y1-q.y)*k+Math.sin(u*9+T*3)*H*.008*k}; }); if(a&&b){ P[0]={x:a.x,y:a.y}; P[n-1]={x:b.x,y:b.y}; } const f=S.writer?1-clamp((T-S.wt)/.9):1; if(f>0) Draw.yarn(g,Draw.smooth(P,4),W*.0125*(1-.45*k),W*.0125*(1-.45*k),{shadow:.35*(1-k),alpha:f,time:T}); else S.heart=null; }
  const w=S.writer; if(w){ if(S.wk<1){ S.wk=Math.min(1,S.wk+S.dt/S.wsec); w.to(S.wk); if(S.wk>=1) S.wrote=true; } const line=(p,q,k,c)=>{ if(!p||!q||k<=0) return; Draw.yarn(g,Array.from({length:24},(_,i)=>{ const u=i/23*k,v=1-u; return {x:v*v*p.x+2*u*v*c.x+u*u*q.x,y:v*v*p.y+2*u*v*c.y+u*u*q.y}; }),W*.0066,W*.0060,{shadow:.2,time:T}); }; if(a) line(a,w.A0,clamp((T-S.wt)/.8),{x:w.A0.x,y:a.y+H*.035}); if(S.wk>=1){ S.tk=Math.min(1,(S.tk||0)+S.dt*1.6); if(b) line(w.B0,b,S.tk,{x:w.B0.x,y:b.y+H*.035}); } w.draw(g,T,S.dt,false); } }
const tiny=document.createElement('canvas'), tg=tiny.getContext('2d'); 
const roof=$('roof'), rg=roof.getContext('2d');
function ceiling(){ const gap=H-Track.high(W,H), f=film(); if(gap<1||!f) return; const e=f.bad?f.img:f.el, w=e.videoWidth||e.naturalWidth, h=e.videoHeight||e.naturalHeight; if(!w) return; const s=Math.max(W/w,(H-gap)/h), sw=W/s, sy=(h-(H-gap)/s)/2, out=true; tiny.width=out?5:200; tiny.height=2; tg.imageSmoothingQuality='high'; try{ tg.drawImage(e,(w-sw)/2,sy,sw,h*.018,0,0,tiny.width,2); }catch{ return; } rg.setTransform(dpr,0,0,dpr,0,0); rg.globalAlpha=1; rg.clearRect(0,0,W,gap+90); rg.save(); rg.imageSmoothingQuality='high'; const o=out?.5:0; rg.drawImage(tiny,o,.5,tiny.width-2*o,1,0,0,W,gap+90); const d=rg.createLinearGradient(0,0,0,gap); d.addColorStop(0,'rgba(24,86,190,.30)'); d.addColorStop(1,'rgba(24,86,190,0)'); rg.fillStyle=d; rg.fillRect(0,0,W,gap+90); rg.restore(); }
/* ── 物語 ── */
const play=async(id,next=[],opt={})=>{ Film.prep(next); const my=token; const h=await Film.show(id,opt); if(my!==token) throw new Stop(); return h; };
const over=(h,early=.06)=>{ const lim=T+h.c.dur+6; return until(()=>h.time()>=h.c.dur-early||(h.el&&h.el.ended)||T>lim); }; const at=(h,s)=>{ const lim=T+s+6; return until(()=>h.time()>=s||T>lim); };
const bg=f=>f().catch(e=>{ if(!(e instanceof Stop)) throw e; });
let musicOn=false; function startMusic(){ if(musicOn) return; musicOn=true; if(S.cue) cueNow(USE&&['on','hush'].includes(S.cue)?'start':S.cue,.5); } const cue=(k,f=.6)=>{ S.cue=k; if(musicOn) cueNow(k,f); };
const USE=CONFIG.MUSIC==='song', OWN={start:['music_comic',.42],on:['music_comic',.55],hush:['music_comic',.16],quiet:['music_warm',.40],write:['music_climax',.72],soft:['music_climax',.48],up:['music_climax',.62]}; const cueNow=(k,f)=>{ if(USE) k?Sound.song(k,f):Sound.cut(); else k?Sound.music(...OWN[k],f):Sound.music(null,0,f); };
const reset=()=>{ token++; tick(); Object.assign(S,{waiting:null,idle:0,puff:null,next:null,talk:null,heart:null,writer:null,wk:0,wrote:false,tk:0}); ptr=null; cap(''); $('letter').hidden=true; $('letter').replaceChildren(); $('end').classList.remove('on'); $('end').inert=true; $('hint').classList.remove('on'); $('hint').textContent=HINT; $('title').classList.add('off'); $('fade').className=''; };
const HINT=$('hint').textContent;
async function story(skip=false){ reset(); phase='story'; try {
  if(skip) return await finale(true);
  $('skip').hidden=true; $('first').hidden=card.made; Sound.preload([USE?'song':'music_comic','se_twang','se_meow2','se_run']); cue('start');
  let h=await play('s1',['s1w','s2']); $('fade').classList.add('off'); $('title').classList.remove('off'); $('shade').classList.add('on'); await over(h); h=await play('s1w',['s2','s2w']); await wait(1.3); $('title').classList.add('off'); await wait(.9); $('skip').hidden=false; cap('遠くのあの子と、赤い糸電話。\n糸に、ふれてみてください。'); await blowWait(); $('first').hidden=true;
  // 1回目：すき → すし
  Sound.preload(['se_po','se_grunt','se_trill']); const go=()=>{ Sound.se('se_twang',.9); }; go(); cue('hush',.3); S.talk={id:'s2',say:'すき',hear:'すし？',a:.30,b:1.17,end:2.1,size:.074}; h=await play('s2',['s2w','s3']); bg(async()=>{ await at(h,.25); Sound.se('se_meow2',.6); await at(h,1.2); Sound.se('se_po',.7); await at(h,1.6); Sound.se('se_grunt',.5); await at(h,2.1); Sound.se('se_run',.55); cue('on',.4); await at(h,3.2); Sound.se('se_run',.8); await at(h,5.0); Sound.se('se_po',.8); await at(h,5.4); Sound.se('se_trill',.5); }); await over(h);
  h=await play('s2w',['s3','s3w']); await wait(.3); cap('……お寿司が、届きました。'); await wait(2.6); cap('もう一度、伝えてみましょう。'); await blowWait();
  // 2回目：だいすき → だいこん
  go(); cue('hush',.3); S.talk={id:'s3',say:'だいすき！',hear:'だいこん？',a:.30,b:1.17,end:2.2,size:.074}; h=await play('s3',['s3w','s4']); bg(async()=>{ await at(h,.25); Sound.se('se_meow',.8); await at(h,1.2); Sound.se('se_po',.7); await at(h,1.6); Sound.se('se_grunt',.5); await at(h,2.1); Sound.se('se_run',.55); cue('on',.4); await at(h,3.3); Sound.se('se_run',.85); await at(h,5.2); Sound.se('se_splat',.6); await at(h,5.6); Sound.se('se_trill',.5); }); await over(h);
  h=await play('s3w',['s4','s5w']); await wait(.3); cap('……大根が、届きました。'); await wait(2.6); cap('最後に、もう一度だけ。\nそっと、小さな声で。'); await blowWait();
  // 3回目：となりへ
  Sound.preload([...(USE?[]:['music_warm','music_climax']),'se_shimmer','se_chime']); go(); cue(null,.5); S.talk={id:'s4',say:'……すき。',hear:'……うん。',a:.38,b:1.12,end:2.0,size:.060,hs:1,warm:true}; h=await play('s4',['s5w','s6']); bg(async()=>{ await at(h,.3); Sound.se('se_meow2',.3); await at(h,1.95); Sound.se('se_run',.4); cue('quiet',.8); await at(h,2.75); Sound.se('se_trill',.7); await at(h,3.0); cap('聞こえないふりを、していました。'); }); await over(h);
  const H_=[]; for(let i=0;i<33;i++){ const p=pt('z'+String(i).padStart(2,'0'),h); if(p) H_.push(p); } await wait(.5); S.hold=H_; await finale(false); } catch(e){ if(!(e instanceof Stop)) throw e; } }
const wtop=()=>Math.max(H*.075,60); const catY=()=>Track.map(.5,.497,W,H).y;
async function finale(fast){ $('first').hidden=true; $('skip').hidden=true; S.talk=null; Film.prep(['s5w']); if(!fast&&S.hold?.length>2) S.heart={t:T+1e9,p:S.hold}; const h=await play('s5w',['s6','s6w']); $('fade').classList.add('off');
  if(!fast){ cap('ほんとうは、声より、\n会いたかったから。'); await wait(3.4); cap(''); await wait(.6); if(S.heart) S.heart.t=T; Sound.se('se_twang',.5); await wait(.9); } cue('write',.8); Sound.se('se_shimmer',.5);
  const word=TEXT.words[card.word]; S.writer=new Writer(W,H,dpr,wtop(),pt('ca')||{x:W*.38,y:H*.8},pt('cb')||{x:W*.62,y:H*.8},word); S.wt=T; S.wk=0; S.wrote=false; S.wsec=fast?2.6:calm?2:CONFIG.WRITE_SEC; await until(()=>S.wrote); Sound.se('se_chime',.7); await wait(fast?.5:1.2);
  phase='letter'; cue('soft',5); const L=$('letter'), P=(t,c='')=>{ const p=document.createElement('p'); p.textContent=t; p.className=c; return p; }; L.hidden=false; L.replaceChildren(...(card.to?[P(Card.honor(card.to),'to')]:[]),P(card.msg),P(card.from,'sig')); fit(); await wait(.1); for(const p of L.children){ p.classList.add('on'); await wait(1.4); } const e=T+Math.max(6,Array.from(card.msg).length*.13); let go=false; S.next=()=>{ go=true; }; await until(()=>go||T>e); S.next=null;
  // 最後の笑い：まぐろだけ
  let q=await play('s6',['s6w','x_nuzzle']); bg(async()=>{ await at(q,1.35); Sound.se('se_po',.8); await at(q,1.7); Sound.se('se_meow2',.4); await at(q,2.6); Sound.se('se_grunt',.6); await at(q,3.5); Sound.se('se_trill',.4); }); await over(q); await play('s6w',['x_nuzzle']); cue('up',2); await wait(.8); phase='end'; $('end').inert=false; $('end').classList.add('on'); }
function fit(){ const L=$('letter'), t=wtop()+(S.writer?.cell||W*.17)+H*.018, cat=catY(), room=Math.max(150,cat-t); L.style.top=t+'px'; L.style.height=room+'px'; const wide=Math.max(...[...L.children].flatMap(p=>p.textContent.split('\n').map(x=>Array.from(x).length)),1); L.style.setProperty('--lh',1.74); let s=Math.min(20.5,W*.053,Math.max(15.5,L.clientWidth/(wide*1.03))); do { L.style.fontSize=s+'px'; s-=.5; if(s<14.5) L.style.setProperty('--lh',1.55); } while(s>12.5&&([...L.children].reduce((a,p)=>a+p.offsetHeight+s*.9,0)>room)); }
/* ── 毎コマ ── */
function frame(t){ requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000||.016); last=t; step(dt); }
function step(dt){ T+=dt; S.dt=dt; tick(); if(S.waiting){ S.idle+=dt; if(S.idle>CONFIG.HINT_AFTER) $('hint').classList.add('on'); } draw(); }
/* ── 音量・ボタン ── */
const icon=()=>{ const m=Sound.muted||Sound.vol===0; $('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>${m?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4.500 4.500 0 010 6M18 6.500a8 8 0 010 11"/>'}</svg>`; $('snd').setAttribute('aria-label',m?'音量（消音中）':'音量'); $('vol').value=m?0:Math.round(Sound.vol*100); };
let volT; $('snd').onclick=()=>{ Sound.unlock(); startMusic(); const v=$('vol'); if(v.hidden) v.hidden=false; else Sound.setMuted(!Sound.muted); icon(); clearTimeout(volT); volT=setTimeout(()=>v.hidden=true,4500); }; $('vol').oninput=e=>{ Sound.setVol(e.target.value/100); if(e.target.value==='0') Sound.setMuted(true); icon(); clearTimeout(volT); volT=setTimeout(()=>$('vol').hidden=true,3500); }; icon();

$('skip').onclick=()=>{ Sound.unlock(); startMusic(); $('fade').className=''; setTimeout(()=>story(true),350); $('skip').hidden=true; };
$('again').onclick=()=>{ $('fade').className=''; $('end').classList.remove('on'); setTimeout(()=>story(),900); };
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ Sound.pause(); Film.pause(); } else { last=performance.now(); Sound.resume(); Film.resume(); } });
let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>{ const w0=W,h0=H; size(); if(Math.abs(w0-W)<2&&Math.abs(h0-H)<2) return; if(S.writer){ const k=S.wk; S.writer=new Writer(W,H,dpr,wtop(),pt('ca'),pt('cb'),TEXT.words[card.word]); S.writer.to(k); } if(!$('letter').hidden) fit(); },160); });
/* ── カードを作る ── */
const F={from:$('fFrom'),to:$('fTo'),msg:$('fMsg')}; let kind=card.kind, word=card.word, wordSet=card.made; 
const radios=(name,list,cur)=>Object.entries(list).map(([k,v])=>{ const l=document.createElement('label'), i=document.createElement('input'), s=document.createElement('span'); i.type='radio'; i.name=name; i.value=k; i.id=name+'-'+k; i.checked=k===cur; s.textContent=v; l.append(i,s); return l; }); $('words').append(...radios('word',TEXT.words,word)); $('words').onchange=e=>{ word=e.target.value; wordSet=true; links(); };
$('kinds').append(...Object.entries(TEXT.types).map(([k,v])=>{ const l=document.createElement('label'), i=document.createElement('input'), s=document.createElement('span'); i.type='radio'; i.name='kind'; i.value=k; i.id='k-'+k; s.textContent=v.label; l.append(i,s); return l; }));
const values=()=>({ from:Card.clean(F.from.value,20).trim(), to:Card.clean(F.to.value,20).trim(), kind, word, msg:Card.cleanMsg(F.msg.value) });
const links=()=>{ const v=values(), u=Card.url(v); $('cnt').textContent=`${Array.from(F.msg.value).length}／140字`; const lead=`${v.to?Card.honor(v.to)+'へ\n':''}赤い糸電話がかかっています。\nそっと、糸にふれてみてください。\n`; $('line').href='https://line.me/R/share?text='+encodeURIComponent(lead+u); $('mail').href='mailto:?subject='+encodeURIComponent(`${v.from||''}より、赤い糸電話のカードが届いています`)+'&body='+encodeURIComponent(lead+'\n'+u); return {v,u,lead}; };
const st=t=>{ $('st').textContent=t; }; const need=()=>{ const v=values(); if(!v.msg){ st('メッセージを入れてください。'); F.msg.focus(); return false; } return true; };
let before=null; function openForm(){ Film.pause(); before=document.activeElement; if(!F.from.value&&card.preview) F.from.value=card.from; $('k-'+kind).checked=true; if(!F.msg.value) F.msg.value=TEXT.types[kind].msg; st(''); links(); $('sheet').hidden=false; $('share').hidden=!navigator.share; $('form').scrollTop=0; F.from.focus({preventScroll:true}); }
const closeForm=()=>{ $('sheet').hidden=true; Film.resume(); before?.focus?.(); }; $('make').onclick=$('first').onclick=()=>{ Sound.unlock(); openForm(); }; $('x').onclick=closeForm; $('sheet').addEventListener('pointerdown',e=>{ if(e.target===$('sheet')) closeForm(); }); addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('sheet').hidden) closeForm(); });
$('kinds').onchange=e=>{ const old=TEXT.types[kind]; kind=e.target.value; if(!F.msg.value.trim()||F.msg.value===old.msg) F.msg.value=TEXT.types[kind].msg; if(!wordSet){ word=TEXT.types[kind].word; $('word-'+word).checked=true; } links(); }; $('form').addEventListener('input',()=>{ st(''); links(); });
$('line').onclick=$('mail').onclick=e=>{ if(!need()) e.preventDefault(); }; $('copy').onclick=async()=>{ if(!need()) return; const {u}=links(); try{ await navigator.clipboard.writeText(u); st('コピーしました。LINEやメールに貼り付けて送れます。'); }catch{ st('コピーできませんでした。このURLを長押しして写してください：'+u); } };
$('share').onclick=async()=>{ if(!need()) return; const {u,lead}=links(); try{ await navigator.share({title:'赤い糸電話',text:lead,url:u}); }catch(e){ if(e.name!=='AbortError') st('この画面では使えません。「URLをコピー」をお使いください。'); } };
$('form').onsubmit=e=>{ e.preventDefault(); if(!need()) return; card={...values(),made:false,preview:true}; closeForm(); $('fade').className=''; names(); setTimeout(()=>story(true),400); };

/* ── はじまり ── */
function names(){ const w=$('who'); w.hidden=!card.made; if(card.made) w.textContent=(card.to?Card.honor(card.to)+'へ\n':'')+card.from+'より'; w.style.whiteSpace='pre-line'; }
addEventListener('hashchange',()=>{ if(/^#c-/.test(location.hash)) location.reload(); });
size(); names(); $('site').href=CONFIG.SITE_URL; window.RT={step,S,story,finale,hearts(h){ const a=[]; for(let i=0;i<33;i++){ const p=pt('z'+String(i).padStart(2,'0'),h); if(p) a.push(p); } S.hold=a; },play,get T(){return T},get phase(){return phase},film:()=>film()?.id,card:()=>card,blown};
requestAnimationFrame(t=>{ last=t; requestAnimationFrame(frame); }); story(); if(location.hash==='#make') openForm();
})();
