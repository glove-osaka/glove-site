/* 物語の進行 */
(() => {
const $=id=>document.getElementById(id), stage=$('stage'), cv=$('fx'), g=cv.getContext('2d'); const calm=Film.calm;
let W=0,H=0,dpr=1,T=0,last=0,token=0,phase='',card=Card.dec(location.hash)||Card.base();
const size=()=>{ const r=stage.getBoundingClientRect(); W=r.width; H=r.height; dpr=Math.min(2.5,devicePixelRatio||1); cv.width=W*dpr; cv.height=H*dpr; g.setTransform(dpr,0,0,dpr,0,0); const h=Track.high(W,H), r2=$('roof'); stage.style.setProperty('--ct',Math.max(H*.10,Track.map(.5,.052,W,H).y+4)+'px'); $('film').style.height=h+'px'; r2.width=W*dpr; r2.height=(H-h>1?H-h+1:0)*dpr; r2.style.height=(H-h>1?H-h+1:0)+'px'; };
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=k=>k*k*(3-2*k);
/* ── 時計 ── */
const waits=new Set(); class Stop extends Error{}
const until=(f,my=token)=>new Promise((ok,ng)=>waits.add({f,ok,ng,my})); const wait=s=>{ const e=T+s; return until(()=>T>=e); };
const tick=()=>{ for(const w of [...waits]) if(w.my!==token){ waits.delete(w); w.ng(new Stop()); } else if(w.f()){ waits.delete(w); w.ok(); } };
const film=()=>Film.cur, pt=(k,h=film())=>h&&Track.at(h,k,W,H); const S={ waiting:null, idle:0, next:null, react:false, wall:false };
/* ── ふれる（軽くふれる・なでる、どちらでもよい） ── */
let ptr=null; const local=e=>{ const r=stage.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; };
function blown(p){ if(!S.waiting) return; try{ navigator.vibrate?.(14); }catch{} const w=S.waiting; w(); }
stage.addEventListener('pointerdown',e=>{ Sound.unlock(); if(e.target.closest('button,a,input')) return; startMusic(); const p=local(e); ptr={id:e.pointerId,...p,sx:p.x,sy:p.y}; });
stage.addEventListener('pointermove',e=>{ if(!ptr||e.pointerId!==ptr.id) return; const p=local(e); if(S.waiting&&Math.hypot(p.x-ptr.sx,p.y-ptr.sy)>W*.12){ ptr=null; blown(p); } });
const up=e=>{ if(!ptr||e.pointerId!==ptr.id) return; const p=ptr; ptr=null; if(S.waiting){ blown(p); return; } if(S.next){ const n=S.next; S.next=null; n(); return; } hot(p); };
stage.addEventListener('pointerup',up); stage.addEventListener('pointercancel',()=>ptr=null); stage.addEventListener('contextmenu',e=>e.preventDefault()); $('pull').onclick=()=>{ Sound.unlock(); startMusic(); blown({x:W/2,y:H*.6}); };
function blowWait(){ S.idle=0; $('pull').hidden=false; return new Promise((ok,ng)=>{ const my=token; S.waiting=()=>{ S.waiting=null; $('pull').hidden=true; $('hint').classList.remove('on'); cap(''); ok(); }; until(()=>false,my).catch(e=>{ S.waiting=null; $('pull').hidden=true; ng(e); }); }); }
function hot(p){ const f=film(); if(!f) return; const d=(k,r)=>{ const q=pt(k); return q&&Math.hypot(q.x-p.x,q.y-p.y)<r*W; }; if(f.id==='s6w'&&(d('cat',.24)||d('bear',.24))){ nuzzle(); return; } if(d('nose',.07)) Sound.se('se_trill',.5); else if(d('cat',.2)) Sound.se('se_meow2',.6); else if(d('bear',.2)) Sound.se('se_giggle',.6); }
async function nuzzle(){ if(S.react) return; S.react=true; Sound.se('se_trill',.9); try{ film().sticky=true; await Film.show('x_nuzzle',{wait:1500,keep:['s6w']}); await wait(1.55); await Film.show('s6w',{keep:['x_nuzzle']}); film().sticky=false; }catch(e){ if(!(e instanceof Stop)) throw e; } finally{ S.react=false; } }
/* ── 文字 ── */
let capN=0; const cap=(t,low=false)=>{ const c=$('cap'), n=++capN; const put=()=>{ if(n!==capN) return; c.textContent=t; c.classList.toggle('low',low); $('shade').classList.toggle('on',!!t&&!low); if(t) requestAnimationFrame(()=>c.classList.add('on')); }; if(c.classList.contains('on')){ c.classList.remove('on'); if(!t) $('shade').classList.remove('on'); setTimeout(put,900); } else put(); };
/* ── 描く ── */
const spark=(x,y,r,a)=>{ g.save(); g.globalCompositeOperation='lighter'; const q=g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,`rgba(255,226,160,${a})`); q.addColorStop(.3,`rgba(255,170,80,${.35*a})`); q.addColorStop(1,'rgba(255,120,30,0)'); g.fillStyle=q; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.restore(); };
const roof=$('roof'), rg=roof.getContext('2d');
// 縦長の画面：映像の上の部分を折り返して、壁の模様ごと自然につなぐ
function ceiling(){ const gap=H-Track.high(W,H), f=film(); if(gap<1||!f) return; const e=f.bad?f.img:f.el, w=e.videoWidth||e.naturalWidth, h=e.videoHeight||e.naturalHeight; if(!w) return; const s=Math.max(W/w,(H-gap)/h), sw=W/s, sy=(h-(H-gap)/s)/2; rg.setTransform(dpr,0,0,dpr,0,0); rg.clearRect(0,0,W,gap+2); rg.save(); rg.imageSmoothingQuality='high'; rg.translate(0,gap+1); rg.scale(1,-1); try{ rg.drawImage(e,(w-sw)/2,sy,sw,(gap+1)/s,0,0,W,gap+1); }catch{ rg.restore(); return; } rg.restore(); const d=rg.createLinearGradient(0,0,0,gap); d.addColorStop(0,'rgba(255,250,238,.35)'); d.addColorStop(1,'rgba(255,250,238,0)'); rg.fillStyle=d; rg.fillRect(0,0,W,gap+1); }
// 開ける箱に、やわらかい輪を出す
function ring(){ if(!S.waiting) return; const p=pt('box'); if(!p) return; const k=(T*.75)%1, small=film()?.id==='s3w', R=W*(small?.055:.085); g.save(); g.lineWidth=3; g.shadowColor='#7a2a20'; g.shadowBlur=6; g.strokeStyle='#fff'; for(const [r,a] of [[R*(calm?1:.75+.75*k),calm?.95:1-k],[R*.7,.95]]){ g.globalAlpha=a; g.beginPath(); g.arc(p.x,p.y,r,0,7); g.stroke(); } g.restore(); }
function draw(){ g.clearRect(0,0,W,H); ceiling(); ring(); if(S.wall) Flowers.draw(g,W,H,T,dpr); Flowers.drawJet(g,W,H,T); }
/* ── 物語 ── */
const play=async(id,next=[],opt={})=>{ Film.prep(next); const my=token; const h=await Film.show(id,opt); if(my!==token) throw new Stop(); return h; };
const over=(h,early=.06)=>{ const lim=T+h.c.dur+6; return until(()=>h.time()>=h.c.dur-early||(h.el&&h.el.ended)||T>lim); }; const at=(h,s)=>{ const lim=T+s+6; return until(()=>h.time()>=s||T>lim); };
const bg=f=>f().catch(e=>{ if(!(e instanceof Stop)) throw e; });
let musicOn=false; function startMusic(){ if(musicOn) return; musicOn=true; if(S.cue) cueNow(USE&&['on','hush'].includes(S.cue)?'start':S.cue,.5); } const cue=(k,f=.6)=>{ S.cue=k; if(musicOn) cueNow(k,f); };
const USE=CONFIG.MUSIC==='song', OWN={start:['gift_a',.45],on:['gift_a',.55],hush:['gift_a',.14],write:['gift_b',.72],soft:['gift_b',.48],up:['gift_b',.62]}; const cueNow=(k,f)=>{ if(USE) k?Sound.song(k,f):Sound.cut(); else k?Sound.music(...OWN[k],f):Sound.music(null,0,f); };
const reset=()=>{ token++; tick(); Object.assign(S,{waiting:null,idle:0,next:null,wall:false}); Flowers.clear(); $('gold').className=''; ptr=null; cap(''); $('letter').hidden=true; $('letter').replaceChildren(); $('end').classList.remove('on'); $('end').inert=true; $('hint').classList.remove('on'); $('hint').textContent=HINT; $('title').classList.add('off'); $('fade').className=''; };
const HINT=$('hint').textContent;
async function story(skip=false){ reset(); phase='story'; try {
  if(skip) return await finale(true);
  $('skip').hidden=true; $('first').hidden=card.made; Sound.preload([USE?'song':'gift_a','se_thud','se_pop','se_boing']); cue('start');
  let h=await play('s1',['s1w','s2']); $('fade').classList.add('off'); await at(h,1.40); Sound.se('se_thud',1); await at(h,2.0); $('title').classList.remove('off'); $('shade').classList.add('on'); await over(h); h=await play('s1w',['s2','s2w']); await wait(2.5); $('title').classList.add('off'); await wait(.9); $('skip').hidden=false; cap('大きな、大きな贈り物です。\n箱を、開けてみてください。'); await blowWait(); $('first').hidden=true;
  // 1つ目：中身は、箱
  Sound.preload(['se_giggle','se_trill','se_meow2','se_grunt']); h=await play('s2',['s2w','s3']); bg(async()=>{ await at(h,.12); Sound.se('se_grunt',.35); await at(h,.72); Sound.se('se_pop',1); await at(h,2.05); Sound.se('se_boing',.9); cue('on',.5); await at(h,3.0); Sound.se('se_meow2',.4); }); await over(h);
  h=await play('s2w',['s3','s3w']); await wait(.4); cap('……中身も、箱でした。\nもう一つ、開けてみましょう。'); await wait(.9); await blowWait();
  // 2つ目：開けても開けても、箱。猫は空き箱へ
  Sound.preload(['se_shimmer','se_chime']); h=await play('s3',['s3w','s4']); bg(async()=>{ for(const [t,n,v] of [[.30,'se_pop',1],[1.14,'se_boing',.8],[1.25,'se_trill',.7],[2.0,'se_thud',.35],[2.22,'se_pop',.85],[3.05,'se_boing',.6],[3.38,'se_pop',.7],[4.15,'se_boing',.7],[4.25,'se_pop',.35],[4.7,'se_giggle',.5]]){ await at(h,t); Sound.se(n,v); } }); await over(h);
  h=await play('s3w',['s4','s5w']); await wait(.4); cap('最後は、豆つぶほどの箱。\nそっと、開けてみてください。'); await wait(.9); await blowWait();
  // 3つ目：花が一輪 → 部屋いっぱいの花
  Sound.preload([USE?'song':'gift_b','se_bloom']); h=await play('s4',['s5w','s6']); bg(async()=>{ cue(null,.4); await at(h,.62); Sound.se('se_pop',.45); await at(h,.95); Sound.se('se_chime',.25); await at(h,2.95); Sound.se('se_bloom',1); await at(h,3.45); const p=pt('box',h)||{x:W/2,y:H*.85}; Flowers.burst(p.x,p.y,T); $('gold').className='on'; }); await over(h); await wait(.25); await finale(false); } catch(e){ if(!(e instanceof Stop)) throw e; } }
const wtop=()=>Math.max(H*.07,60,Track.map(.5,.042,W,H).y); const catY=()=>Track.map(.5,.474,W,H).y;
// 文章が長いときは、花の文字を小さくして場所をあける
const wallMax=()=>{ const s=Math.min(17,W*.0436), per=Math.floor(W*.87/(s*1.03)), n=card.msg.split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil(Array.from(l).length/per)),0)+1+(card.to?1:0); return Math.max(H*.10,catY()-wtop()-n*s*1.74-s*(card.to?2.6:1.7)); };
async function finale(fast){ $('first').hidden=true; $('skip').hidden=true; await play('s5w',['s6','s6w']); $('fade').classList.add('off'); try{ await Promise.race([document.fonts.load('700 40px "Shippori Mincho"','お誕生日ご出産開店新居おめでとう'),new Promise(r=>setTimeout(r,1500))]); }catch{}
  const big=TEXT.types[card.kind].big; if(!fast){ cue('write',.9); $('gold').className='out'; Flowers.open(T+.15); Sound.se('se_shimmer',.7); await wait(1.5); cap('箱には、入りきらないほどの\n気持ちです。'); await wait(3.4); cap(''); await wait(.7); } else cue('write',.3); S.wall=true; Flowers.start(big,W,H,wtop(),T,fast,wallMax()); bg(async()=>{ for(let i=0;i<(fast?5:12);i++){ Sound.se('se_pop',.05+.03*(i%3)); await wait(.21+.05*(i%4)); } }); await until(()=>Flowers.done); Sound.se('se_chime',.7); await wait(fast?.5:1.1);
  phase='letter'; cue('soft',5); const L=$('letter'), P=(t,c='')=>{ const p=document.createElement('p'); p.textContent=t; p.className=c; return p; }; L.hidden=false; L.replaceChildren(...(card.to?[P(Card.honor(card.to),'to')]:[]),P(card.msg),P(card.from,'sig')); fit(); await wait(.1); for(const p of L.children){ p.classList.add('on'); await wait(1.4); } const e=T+Math.max(6,Array.from(card.msg).length*.13); let go=false; S.next=()=>{ go=true; }; await until(()=>go||T>e); S.next=null;
  // おまけ：猫は、やっぱり箱がすき
  const z=await play('s6',['s6w','x_nuzzle']); bg(async()=>{ await at(z,.75); Sound.se('se_boing',.5); await at(z,2.05); Sound.se('se_pop',.8); await at(z,2.4); Sound.se('se_trill',.9); await at(z,3.3); Sound.se('se_giggle',.6); }); await over(z); await play('s6w',['x_nuzzle']); cue('up',2); await wait(1.4); phase='end'; $('end').inert=false; $('end').classList.add('on'); }
function fit(){ const L=$('letter'), t=(Flowers.box?.bottom||H*.3)+H*.014, cat=catY(), room=Math.max(150,cat-t); L.style.top=t+'px'; L.style.height=room+'px'; const wide=Math.max(...[...L.children].flatMap(p=>p.textContent.split('\n').map(x=>Array.from(x).length)),1); L.style.setProperty('--lh',1.74); let s=Math.min(20.5,W*.053,Math.max(15.5,L.clientWidth/(wide*1.03))); do { L.style.fontSize=s+'px'; s-=.5; if(s<14.5) L.style.setProperty('--lh',1.55); } while(s>12.5&&([...L.children].reduce((a,p)=>a+p.offsetHeight+s*.9,0)>room)); }
/* ── 毎コマ ── */
function frame(t){ requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000||.016); last=t; step(dt); }
function step(dt){ T+=dt; tick(); if(S.waiting){ S.idle+=dt; if(S.idle>CONFIG.HINT_AFTER) $('hint').classList.add('on'); } draw(); }
/* ── 音量・ボタン ── */
const icon=()=>{ const m=Sound.muted||Sound.vol===0; $('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>${m?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4.500 4.500 0 010 6M18 6.500a8 8 0 010 11"/>'}</svg>`; $('snd').setAttribute('aria-label',m?'音量（消音中）':'音量'); $('vol').value=m?0:Math.round(Sound.vol*100); };
let volT; $('snd').onclick=()=>{ Sound.unlock(); startMusic(); const v=$('vol'); if(v.hidden) v.hidden=false; else Sound.setMuted(!Sound.muted); icon(); clearTimeout(volT); volT=setTimeout(()=>v.hidden=true,4500); }; $('vol').oninput=e=>{ Sound.setVol(e.target.value/100); if(e.target.value==='0') Sound.setMuted(true); icon(); clearTimeout(volT); volT=setTimeout(()=>$('vol').hidden=true,3500); }; icon();

$('skip').onclick=()=>{ Sound.unlock(); startMusic(); $('fade').className=''; setTimeout(()=>story(true),350); $('skip').hidden=true; };
$('again').onclick=()=>{ $('fade').className=''; $('end').classList.remove('on'); setTimeout(()=>story(),900); };
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ Sound.pause(); Film.pause(); } else { last=performance.now(); Sound.resume(); Film.resume(); } });
let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>{ const w0=W,h0=H; size(); if(Math.abs(w0-W)<2&&Math.abs(h0-H)<2) return; if(Flowers.box) Flowers.relay(TEXT.types[card.kind].big,W,H,wtop(),T,wallMax()); if(!$('letter').hidden) fit(); },160); });
/* ── カードを作る ── */
const F={from:$('fFrom'),to:$('fTo'),msg:$('fMsg')}; let kind=card.kind, touched=false; 
$('kinds').append(...Object.entries(TEXT.types).map(([k,v])=>{ const l=document.createElement('label'), i=document.createElement('input'), s=document.createElement('span'); i.type='radio'; i.name='kind'; i.value=k; i.id='k-'+k; s.textContent=v.label; l.append(i,s); return l; }));
const values=()=>({ from:Card.clean(F.from.value,20).trim(), to:Card.clean(F.to.value,20).trim(), kind, msg:Card.cleanMsg(F.msg.value) });
const links=()=>{ const v=values(), u=Card.url(v); $('cnt').textContent=`${Array.from(F.msg.value).length}／140字`; const lead=`${v.to?Card.honor(v.to)+'へ\n':''}大きすぎる贈り物をお届けします。\n箱を、開けてみてください。\n`; $('line').href='https://line.me/R/share?text='+encodeURIComponent(lead+u); $('mail').href='mailto:?subject='+encodeURIComponent(`${v.from||''}より、贈り物が届いています`)+'&body='+encodeURIComponent(lead+'\n'+u); return {v,u,lead}; };
const st=t=>{ $('st').textContent=t; }; const need=()=>{ const v=values(); if(!v.msg){ st('メッセージを入れてください。'); F.msg.focus(); return false; } return true; };
let before=null; function openForm(){ Film.pause(); before=document.activeElement; if(!F.from.value&&card.preview) F.from.value=card.from; $('k-'+kind).checked=true; if(!F.msg.value) F.msg.value=TEXT.types[kind].msg; st(''); links(); $('sheet').hidden=false; $('share').hidden=!navigator.share; $('form').scrollTop=0; F.from.focus({preventScroll:true}); }
const closeForm=()=>{ $('sheet').hidden=true; Film.resume(); before?.focus?.(); }; $('make').onclick=$('first').onclick=()=>{ Sound.unlock(); openForm(); }; $('x').onclick=closeForm; $('sheet').addEventListener('pointerdown',e=>{ if(e.target===$('sheet')) closeForm(); }); addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('sheet').hidden) closeForm(); });
$('kinds').onchange=e=>{ const old=TEXT.types[kind]; kind=e.target.value; if(!F.msg.value.trim()||F.msg.value===old.msg) F.msg.value=TEXT.types[kind].msg; links(); }; $('form').addEventListener('input',()=>{ st(''); links(); });
$('line').onclick=$('mail').onclick=e=>{ if(!need()) e.preventDefault(); }; $('copy').onclick=async()=>{ if(!need()) return; const {u}=links(); try{ await navigator.clipboard.writeText(u); st('コピーしました。LINEやメールに貼り付けて送れます。'); }catch{ st('コピーできませんでした。このURLを長押しして写してください：'+u); } };
$('share').onclick=async()=>{ if(!need()) return; const {u,lead}=links(); try{ await navigator.share({title:'大きすぎる贈り物',text:lead,url:u}); }catch(e){ if(e.name!=='AbortError') st('この画面では使えません。「URLをコピー」をお使いください。'); } };
$('form').onsubmit=e=>{ e.preventDefault(); if(!need()) return; card={...values(),made:false,preview:true}; closeForm(); $('fade').className=''; names(); setTimeout(()=>story(true),400); };

/* ── はじまり ── */
function names(){ const w=$('who'); w.hidden=!card.made; if(card.made) w.textContent=(card.to?Card.honor(card.to)+'へ\n':'')+card.from+'より'; w.style.whiteSpace='pre-line'; }
addEventListener('hashchange',()=>{ if(/^#c-/.test(location.hash)) location.reload(); });
size(); names(); $('site').href=CONFIG.SITE_URL; window.RT={step,S,story,get T(){return T},get phase(){return phase},film:()=>film()?.id,card:()=>card,blown};
requestAnimationFrame(t=>{ last=t; requestAnimationFrame(frame); }); story(); if(location.hash==='#make') openForm();
})();
