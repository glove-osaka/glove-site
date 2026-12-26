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
function blowWait(){ S.idle=0; $('cam').className='on'; $('pull').hidden=false; return new Promise((ok,ng)=>{ const my=token; S.waiting=()=>{ S.waiting=null; $('pull').hidden=true; $('hint').classList.remove('on'); $('cam').classList.add('shot'); cap(''); ok(); }; until(()=>false,my).catch(e=>{ S.waiting=null; $('pull').hidden=true; ng(e); }); }); }
function hot(p){ const f=film(); if(!f) return; const d=(k,r)=>{ const q=pt(k); return q&&Math.hypot(q.x-p.x,q.y-p.y)<r*W; }; if(f.id==='s6w'&&(d('cat',.24)||d('bear',.24))){ nuzzle(); return; } if(d('nose',.07)) Sound.se('se_trill',.5); else if(d('cat',.2)) Sound.se('se_meow2',.6); else if(d('bear',.2)) Sound.se('se_giggle',.6); }
async function nuzzle(){ if(S.react) return; S.react=true; Sound.se('se_trill',.9); try{ film().sticky=true; await Film.show('x_nuzzle',{wait:1500,keep:['s6w']}); await wait(1.55); await Film.show('s6w',{keep:['x_nuzzle']}); film().sticky=false; }catch(e){ if(!(e instanceof Stop)) throw e; } finally{ S.react=false; } }
/* ── 文字 ── */
let capN=0; const cap=(t,low=false)=>{ const c=$('cap'), n=++capN; const put=()=>{ if(n!==capN) return; c.textContent=t; c.classList.toggle('low',low); $('shade').classList.toggle('on',!!t&&!low); if(t) requestAnimationFrame(()=>c.classList.add('on')); }; if(c.classList.contains('on')){ c.classList.remove('on'); if(!t) $('shade').classList.remove('on'); setTimeout(put,900); } else put(); };
/* ── 描く ── */
const spark=(x,y,r,a)=>{ g.save(); g.globalCompositeOperation='lighter'; const q=g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,`rgba(255,226,160,${a})`); q.addColorStop(.3,`rgba(255,170,80,${.35*a})`); q.addColorStop(1,'rgba(255,120,30,0)'); g.fillStyle=q; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.restore(); };
const tiny=document.createElement('canvas'), tg=tiny.getContext('2d'); 
const roof=$('roof'), rg=roof.getContext('2d');
function ceiling(){ const gap=H-Track.high(W,H), f=film(); if(gap<1||!f) return; const e=f.bad?f.img:f.el, w=e.videoWidth||e.naturalWidth, h=e.videoHeight||e.naturalHeight; if(!w) return; const s=Math.max(W/w,(H-gap)/h), sw=W/s, sy=(h-(H-gap)/s)/2, out=false; tiny.width=out?5:200; tiny.height=2; tg.imageSmoothingQuality='high'; try{ tg.drawImage(e,(w-sw)/2,sy,sw,h*.018,0,0,tiny.width,2); }catch{ return; } rg.setTransform(dpr,0,0,dpr,0,0); rg.globalAlpha=1; rg.clearRect(0,0,W,gap+2); rg.save(); rg.imageSmoothingQuality='high'; const o=out?.5:0; rg.drawImage(tiny,o,.5,tiny.width-2*o,1,0,0,W,gap+1); const d=rg.createLinearGradient(0,0,0,gap); d.addColorStop(0,'rgba(4,20,16,.38)'); d.addColorStop(1,'rgba(4,20,16,0)'); rg.fillStyle=d; rg.fillRect(0,0,W,gap+1); rg.restore(); }
function draw(){ g.clearRect(0,0,W,H); ceiling(); if(S.wall) Photos.drawWall(g,W,H,T,dpr); Photos.drawShots(g,W,H,T); }
/* ── 物語 ── */
const play=async(id,next=[],opt={})=>{ Film.prep(next); const my=token; const h=await Film.show(id,opt); if(my!==token) throw new Stop(); return h; };
const over=(h,early=.06)=>{ const lim=T+h.c.dur+6; return until(()=>h.time()>=h.c.dur-early||(h.el&&h.el.ended)||T>lim); }; const at=(h,s)=>{ const lim=T+s+6; return until(()=>h.time()>=s||T>lim); };
const bg=f=>f().catch(e=>{ if(!(e instanceof Stop)) throw e; });
let musicOn=false; function startMusic(){ if(musicOn) return; musicOn=true; if(S.cue) cueNow(USE&&['on','hush'].includes(S.cue)?'start':S.cue,.5); } const cue=(k,f=.6)=>{ S.cue=k; if(musicOn) cueNow(k,f); };
const USE=CONFIG.MUSIC==='song', OWN={start:['photo_a',.45],on:['photo_a',.55],hush:['photo_a',.18],write:['photo_b',.72],soft:['photo_b',.48],up:['photo_b',.62]}; const cueNow=(k,f)=>{ if(USE) k?Sound.song(k,f):Sound.cut(); else k?Sound.music(...OWN[k],f):Sound.music(null,0,f); };
const reset=()=>{ token++; tick(); Object.assign(S,{waiting:null,idle:0,next:null,wall:false}); Photos.clear(); document.body.classList.remove('dark'); $('cam').className=''; $('count').textContent=''; ptr=null; cap(''); $('letter').hidden=true; $('letter').replaceChildren(); $('end').classList.remove('on'); $('end').inert=true; $('hint').classList.remove('on'); $('hint').textContent=HINT; $('title').classList.add('off'); $('fade').className=''; };
const HINT=$('hint').textContent;
const flash=()=>{ const f=$('flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); Sound.se('se_shutter',1); };
// 3・2・1 と数えて、決まった時刻にシャッターを切る
const shoot=(h,label,from=.15)=>bg(async()=>{ const t=CONFIG.SHOT[h.id], n=$('count'); for(let i=3;i>0;i--){ await at(h,from+(t-from)*(3-i)/3); n.textContent=i; Sound.se('se_beep',.6); } await at(h,t); n.textContent=''; flash(); Photos.snap(h,label,T); await wait(.3); $('cam').className=''; });
async function story(skip=false){ reset(); phase='story'; try {
  if(skip) return await finale(true);
  $('skip').hidden=true; $('first').hidden=card.made; Sound.preload([USE?'song':'photo_a','se_shutter','se_beep','se_sneeze']); cue('start');
  let h=await play('s1',['s1w','s2']); $('fade').classList.add('off'); $('title').classList.remove('off'); $('shade').classList.add('on'); await over(h); h=await play('s1w',['s2','s2w']); await wait(1.4); $('title').classList.add('off'); await wait(.9); $('skip').hidden=false; cap('はい、記念写真を撮りますよ。\n画面にふれて、シャッターを。'); await blowWait(); $('first').hidden=true;
  // 1枚目：くしゃみ
  Sound.preload(['se_grunt','se_meow2','se_run']); cue('hush',.3); h=await play('s2',['s2w','s3']); shoot(h,'1枚目　くしゃみ'); bg(async()=>{ await at(h,1.35); Sound.se('se_sneeze',1); await at(h,2.0); cue('on',.6); await at(h,3.3); Sound.se('se_meow2',.4); }); await over(h);
  h=await play('s2w',['s3','s3w']); await wait(.5); cap('……もう一枚、いきましょう。'); await wait(1.0); await blowWait();
  // 2枚目：横切る猫
  Sound.preload(['se_meow','se_cloth','se_giggle','se_creak']); cue('hush',.3); h=await play('s3',['s3w','s4']); shoot(h,'2枚目　だれか通った'); bg(async()=>{ await at(h,.5); Sound.se('se_trill',.5); await at(h,1.55); Sound.se('se_meow',.8); Sound.se('se_run',.5); await at(h,2.4); cue('on',.6); await at(h,3.0); Sound.se('se_grunt',.6); }); await over(h);
  h=await play('s3w',['s4','s5w']); await wait(.5); cap('こんどこそ、最後の一枚です。'); await wait(1.0); await blowWait();
  // 3枚目：幕が落ちる
  Sound.preload([USE?'song':'photo_b','se_shimmer','se_chime']); cue('hush',.3); h=await play('s4',['s5w','s6']); shoot(h,'3枚目　だれ？'); bg(async()=>{ await at(h,.75); Sound.se('se_creak',.7); await at(h,1.3); Sound.se('se_cloth',1); cue(null,.2); await at(h,2.25); document.body.classList.add('dark'); await at(h,2.9); Sound.se('se_grunt',.4); }); await over(h); await wait(1.0); await finale(false); } catch(e){ if(!(e instanceof Stop)) throw e; } }
const wtop=()=>Math.max(H*.07,60,Track.map(.5,.042,W,H).y); const catY=()=>Track.map(.5,.500,W,H).y;
// 文章が長いときは、写真の文字を小さくして場所をあける
const wallMax=()=>{ const s=15, per=Math.floor(W*.87/(s*1.03)), n=card.msg.split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil(Array.from(l).length/per)),0)+1+(card.to?1:0); return Math.max(H*.10,catY()-wtop()-n*s*1.74-s*(card.to?2.6:1.7)); };
async function finale(fast){ $('first').hidden=true; $('skip').hidden=true; $('cam').className=''; document.body.classList.add('dark'); const h=await play('s5w',['s6','s6w']); $('fade').classList.add('off'); try{ await Promise.race([document.fonts.load('600 40px "Shippori Mincho"','ご結婚卒業成人入学おめでとう'),new Promise(r=>setTimeout(r,1500))]); }catch{}
  if(!fast){ cap('うまく撮れた写真は、\n一枚もありません。'); await wait(3.2); cap('でも、ぜんぶ、\n大切な思い出です。'); await wait(2.9); cap(''); await wait(.5); } Photos.sweep(T); cue('write',fast?.3:.9); Sound.se('se_shimmer',.7); S.wall=true; Photos.start(TEXT.types[card.kind].big,W,H,wtop(),T,fast,wallMax()); if(!fast) bg(async()=>{ for(let i=0;i<4;i++){ Sound.se('se_shutter',.16-.03*i); await wait(.33); } }); await until(()=>Photos.done); Sound.se('se_chime',.7); await wait(fast?.5:1.1);
  phase='letter'; cue('soft',5); const L=$('letter'), P=(t,c='')=>{ const p=document.createElement('p'); p.textContent=t; p.className=c; return p; }; L.hidden=false; L.replaceChildren(...(card.to?[P(Card.honor(card.to),'to')]:[]),P(card.msg),P(card.from,'sig')); fit(); await wait(.1); for(const p of L.children){ p.classList.add('on'); await wait(1.4); } const e=T+Math.max(6,Array.from(card.msg).length*.13); let go=false; S.next=()=>{ go=true; }; await until(()=>go||T>e); S.next=null;
  // 最後の一枚も、やっぱり
  let q=await play('s6',['s6w','x_nuzzle']); shoot(q,'最後の一枚　目つぶり',.5); bg(async()=>{ await at(q,3.6); Sound.se('se_giggle',.6); }); await over(q); await play('s6w',['x_nuzzle']); cue('up',2); await wait(1.6); phase='end'; $('end').inert=false; $('end').classList.add('on'); Photos.sweep(T); }
function fit(){ const L=$('letter'), t=(Photos.box?.bottom||H*.3)+H*.014, cat=catY(), room=Math.max(150,cat-t); L.style.top=t+'px'; L.style.height=room+'px'; const wide=Math.max(...[...L.children].flatMap(p=>p.textContent.split('\n').map(x=>Array.from(x).length)),1); L.style.setProperty('--lh',1.74); let s=Math.min(20.5,W*.053,Math.max(15.5,L.clientWidth/(wide*1.03))); do { L.style.fontSize=s+'px'; s-=.5; if(s<14.5) L.style.setProperty('--lh',1.55); } while(s>12.5&&([...L.children].reduce((a,p)=>a+p.offsetHeight+s*.9,0)>room)); }
/* ── 毎コマ ── */
function frame(t){ requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000||.016); last=t; step(dt); }
function step(dt){ T+=dt; tick(); if(S.waiting){ S.idle+=dt; if(S.idle>CONFIG.HINT_AFTER) $('hint').classList.add('on'); } draw(); }
/* ── 音量・ボタン ── */
const icon=()=>{ const m=Sound.muted||Sound.vol===0; $('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>${m?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4.500 4.500 0 010 6M18 6.500a8 8 0 010 11"/>'}</svg>`; $('snd').setAttribute('aria-label',m?'音量（消音中）':'音量'); $('vol').value=m?0:Math.round(Sound.vol*100); };
let volT; $('snd').onclick=()=>{ Sound.unlock(); startMusic(); const v=$('vol'); if(v.hidden) v.hidden=false; else Sound.setMuted(!Sound.muted); icon(); clearTimeout(volT); volT=setTimeout(()=>v.hidden=true,4500); }; $('vol').oninput=e=>{ Sound.setVol(e.target.value/100); if(e.target.value==='0') Sound.setMuted(true); icon(); clearTimeout(volT); volT=setTimeout(()=>$('vol').hidden=true,3500); }; icon();

$('skip').onclick=()=>{ Sound.unlock(); startMusic(); $('fade').className=''; setTimeout(()=>story(true),350); $('skip').hidden=true; };
$('again').onclick=()=>{ $('fade').className=''; $('end').classList.remove('on'); setTimeout(()=>story(),900); };
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ Sound.pause(); Film.pause(); } else { last=performance.now(); Sound.resume(); Film.resume(); } });
let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>{ const w0=W,h0=H; size(); if(Math.abs(w0-W)<2&&Math.abs(h0-H)<2) return; if(Photos.box) Photos.relay(TEXT.types[card.kind].big,W,H,wtop(),T,wallMax()); if(!$('letter').hidden) fit(); },160); });
/* ── カードを作る ── */
const F={from:$('fFrom'),to:$('fTo'),msg:$('fMsg')}; let kind=card.kind, touched=false; 
$('kinds').append(...Object.entries(TEXT.types).map(([k,v])=>{ const l=document.createElement('label'), i=document.createElement('input'), s=document.createElement('span'); i.type='radio'; i.name='kind'; i.value=k; i.id='k-'+k; s.textContent=v.label; l.append(i,s); return l; }));
const values=()=>({ from:Card.clean(F.from.value,20).trim(), to:Card.clean(F.to.value,20).trim(), kind, msg:Card.cleanMsg(F.msg.value) });
const links=()=>{ const v=values(), u=Card.url(v); $('cnt').textContent=`${Array.from(F.msg.value).length}／140字`; const lead=`${v.to?Card.honor(v.to)+'へ\n':''}お祝いの記念写真をお届けします。\nシャッターを、押してみてください。\n`; $('line').href='https://line.me/R/share?text='+encodeURIComponent(lead+u); $('mail').href='mailto:?subject='+encodeURIComponent(`${v.from||''}より、お祝いのカードが届いています`)+'&body='+encodeURIComponent(lead+'\n'+u); return {v,u,lead}; };
const st=t=>{ $('st').textContent=t; }; const need=()=>{ const v=values(); if(!v.msg){ st('メッセージを入れてください。'); F.msg.focus(); return false; } return true; };
let before=null; function openForm(){ Film.pause(); before=document.activeElement; if(!F.from.value&&card.preview) F.from.value=card.from; $('k-'+kind).checked=true; if(!F.msg.value) F.msg.value=TEXT.types[kind].msg; st(''); links(); $('sheet').hidden=false; $('share').hidden=!navigator.share; $('form').scrollTop=0; F.from.focus({preventScroll:true}); }
const closeForm=()=>{ $('sheet').hidden=true; Film.resume(); before?.focus?.(); }; $('make').onclick=$('first').onclick=()=>{ Sound.unlock(); openForm(); }; $('x').onclick=closeForm; $('sheet').addEventListener('pointerdown',e=>{ if(e.target===$('sheet')) closeForm(); }); addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('sheet').hidden) closeForm(); });
$('kinds').onchange=e=>{ const old=TEXT.types[kind]; kind=e.target.value; if(!F.msg.value.trim()||F.msg.value===old.msg) F.msg.value=TEXT.types[kind].msg; links(); }; $('form').addEventListener('input',()=>{ st(''); links(); });
$('line').onclick=$('mail').onclick=e=>{ if(!need()) e.preventDefault(); }; $('copy').onclick=async()=>{ if(!need()) return; const {u}=links(); try{ await navigator.clipboard.writeText(u); st('コピーしました。LINEやメールに貼り付けて送れます。'); }catch{ st('コピーできませんでした。このURLを長押しして写してください：'+u); } };
$('share').onclick=async()=>{ if(!need()) return; const {u,lead}=links(); try{ await navigator.share({title:'失敗だらけの記念写真',text:lead,url:u}); }catch(e){ if(e.name!=='AbortError') st('この画面では使えません。「URLをコピー」をお使いください。'); } };
$('form').onsubmit=e=>{ e.preventDefault(); if(!need()) return; card={...values(),made:false,preview:true}; closeForm(); $('fade').className=''; names(); setTimeout(()=>story(true),400); };

/* ── はじまり ── */
function names(){ const w=$('who'); w.hidden=!card.made; if(card.made) w.textContent=(card.to?Card.honor(card.to)+'へ\n':'')+card.from+'より'; w.style.whiteSpace='pre-line'; }
addEventListener('hashchange',()=>{ if(/^#c-/.test(location.hash)) location.reload(); });
size(); names(); $('site').href=CONFIG.SITE_URL; window.RT={step,S,story,get T(){return T},get phase(){return phase},film:()=>film()?.id,card:()=>card,blown};
requestAnimationFrame(t=>{ last=t; requestAnimationFrame(frame); }); story(); if(location.hash==='#make') openForm();
})();
