/* 手紙の表示・カード作成・共有 */
'use strict';
{
const $=id=>document.getElementById(id),C=NK.card={},X=()=>NK.TEXT[C.era];
const HEROES=['kurokiji','kijitora','chatora','kuro','shiro','mike','hachi'],TYPES=['std','family','friend','work','love','free'];
const LIM={s:20,r:20,m:300};
/* 文字として扱い、制御文字は取り除く。画面へは必ず textContent で入れる */
const clean=(s,n)=>[...String(s??'').replace(/\r\n?/g,'\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'')].slice(0,n).join('');
const line=(s,n)=>clean(s,n).replace(/\n/g,' ').trim();
/* リンクに使うのは半角英数字と「-」だけ */
const enc=o=>{const b=new TextEncoder().encode(JSON.stringify(o));let s='';b.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/=+$/,'').replace(/\+/g,'-p').replace(/\//g,'-s')};
const dec=t=>{const s=atob(t.replace(/-p/g,'+').replace(/-s/g,'/'));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,c=>c.charCodeAt(0))))};
const nowEra=()=>location.hash==='#newyear'?'n':location.hash==='#yearend'?'y':Date.now()>=NK.CONFIG.SWITCH?'n':'y';
C.read=()=>{C.made=false;C.data={s:'',r:'',m:'',t:'std',c:'kurokiji'};C.era=nowEra();const m=location.hash.match(/^#c-([A-Za-z0-9-]{8,4000})$/);if(m)try{const o=dec(m[1]);if(o&&o.v===1){C.data={s:line(o.s,LIM.s),r:line(o.r,LIM.r),m:clean(o.m,LIM.m).trim(),t:TYPES.includes(o.t)?o.t:'std',c:HEROES.includes(o.c)?o.c:'kurokiji'};C.era=o.e==='n'?'n':'y';C.made=true}}catch(e){}};
const honor=s=>/(様|さま|さん|ちゃん|くん|君|先生|殿)$/.test(s)?s:s+'\u3000様';
const bodyOf=d=>d.m||X().types[d.t]||X().types.std;
const fillPaper=(p,d,anim)=>{p.replaceChildren();const add=(cls,t)=>{const e=document.createElement('p');e.className=cls;e.textContent=t;p.append(e);return e};add('to',d.r?honor(d.r):'大切なあなたへ');add('big','ありがとう。');for(const l of bodyOf(d).split('\n'))add(l?'l':'l sp',l||'\u3000');add('date',X().date);add('from',d.s||NK.CONFIG.FROM);if(anim)[...p.children].forEach(e=>e.classList.add('wait'))};
C.hideLetter=()=>{$('letter').hidden=true;$('letter').className='';$('read').hidden=true;C.id=(C.id||0)+1};
C.playLetter=async(quick)=>{const id=C.id=(C.id||0)+1,L=$('letter'),W=NK.wait,sfx=NK.audio.sfx;const ok=()=>C.id===id;L.hidden=false;L.className='';const pr=$('prel'),big=$('bigth'),pa=$('paper');pr.replaceChildren();fillPaper(pa,C.data,true);$('envto').textContent=C.data.r?honor(C.data.r):'大切なあなたへ';
  const t0=NK.time;await W(.05);L.classList.add('on');await W(.75);L.classList.add('unseal');sfx('seal');await W(.65);L.classList.add('open');sfx('paper');await W(.75);L.classList.add('rise');sfx('paper');await W(1.25);if(!ok())return;L.classList.add('stage1');await W(.35);
  for(const l of NK.TEXT.prelude){const p=document.createElement('p');p.textContent=l;pr.append(p);await W(.05);p.classList.add('in');await W(l.length>13?1.75:1.5);if(!ok())return}
  /* 2秒ほどの間。曲の盛り上がりと「ありがとう。」を合わせる */
  await W(.3);pr.classList.add('gone');await W(Math.max(1.5,Math.min(2.4,13.65-(NK.time-t0))));if(!ok())return;pr.classList.remove('gone');L.classList.add('stage2');sfx('chime');await W(4.2);if(!ok())return;
  L.classList.add('stage3');await W(.7);const ps=[...pa.children],box=$('pbox');for(const e of ps){e.classList.remove('wait');if(e.classList.contains('l')||e.className==='date'||e.className==='from'){const over=e.offsetTop+e.offsetHeight-box.clientHeight*.86;if(over>box.scrollTop&&!C.touch)box.scrollTo({top:over,behavior:NK.calm?'auto':'smooth'})}await W(e.classList.contains('sp')?.18:e.className==='big'?.5:.62);if(!ok())return}
  await W(.5);L.classList.add('done')};

/* ── カード作成 ── */
const form=()=>({s:line($('fs').value,LIM.s),r:line($('fr').value,LIM.r),m:clean($('fm').value,LIM.m).trim(),t:C.ft,c:C.fc});
const fr=()=>{const d=form();const era=C.era;C.era=C.newEra;fillPaper($('pv'),d);C.era=era;$('cnt').textContent=[...$('fm').value].length+' / '+LIM.m;C.url=null;$('url').value=link(d);const t=msg(d);$('bline').href='https://line.me/R/share?text='+encodeURIComponent(t+'\n'+$('url').value);$('bmail').href='mailto:?subject='+encodeURIComponent('ねこたちから、お届け物です')+'&body='+encodeURIComponent(t+'\n\n'+$('url').value);$('st').textContent='';try{sessionStorage.setItem('nk-form',JSON.stringify(d))}catch(e){}};
const link=d=>{const b=C.base||NK.CONFIG.PAGE_URL;return b+'#c-'+enc({v:1,...d,e:C.newEra})};
const msg=d=>(d.r?honor(d.r)+'へ\n':'')+'ねこの工場から、お届け物があるようです。\nベルを鳴らしてみてください。'+(d.s?'\n（'+d.s+'より）':'');
const need=()=>{if(form().s)return true;$('st').textContent='送り主のお名前を入れてください。';$('fs').focus();return false};
C.openForm=async()=>{C.newEra=C.made&&Date.now()<NK.CONFIG.SWITCH&&location.hash.startsWith('#c-')?'y':(Date.now()>=NK.CONFIG.SWITCH?'n':nowEra());$('form').hidden=false;$('form').scrollTop=0;if(!C.faces){C.faces=NK.portraits();const h=$('heros');HEROES.forEach(k=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.k=k;const i=new Image();i.src=C.faces[k];i.alt='';const s=document.createElement('span');s.textContent=NK.COATS[k].name;b.append(i,s);b.onclick=()=>{C.fc=k;sel();fr()};h.append(b)});let sv={};try{sv=JSON.parse(sessionStorage.getItem('nk-form')||'{}')}catch(e){}C.ft=TYPES.includes(sv.t)&&sv.t!=='std'?sv.t:'family';C.fc=HEROES.includes(sv.c)?sv.c:'kurokiji';$('fs').value=sv.s||'';$('fr').value=sv.r||'';$('fm').value=sv.m||NK.TEXT[C.newEra].types[C.ft]||''}sel();fr()};
const sel=()=>{for(const b of $('heros').children)b.setAttribute('aria-checked',b.dataset.k===C.fc);for(const b of $('types').children)b.setAttribute('aria-checked',b.dataset.t===C.ft)};
C.init=()=>{C.read();$('types').onclick=e=>{const b=e.target.closest('button');if(!b)return;const cur=$('fm').value.trim(),same=!cur||Object.values(NK.TEXT.y.types).concat(Object.values(NK.TEXT.n.types)).some(t=>t.trim()===cur);C.ft=b.dataset.t;if(C.ft==='free'){if(same)$('fm').value='';$('fm').focus()}else if(same)$('fm').value=NK.TEXT[C.newEra].types[C.ft];else $('st').textContent='';sel();fr();if(!same&&C.ft!=='free')$('st').textContent='書きかけの文章は残しています。見本に替えるときは、文章を消してから選んでください。'};
  $('form').addEventListener('input',fr);$('form').addEventListener('submit',e=>e.preventDefault());$('fx').onclick=()=>{$('form').hidden=true};
  $('bline').onclick=e=>{if(!need())e.preventDefault()};$('bmail').onclick=e=>{if(!need())e.preventDefault()};
  $('bcopy').onclick=async()=>{if(!need())return;const u=$('url');try{await navigator.clipboard.writeText(u.value);$('st').textContent='リンクをコピーしました。LINEやメールに貼り付けて送れます。'}catch(e){u.focus();u.select();u.setSelectionRange(0,9999);let ok=false;try{ok=document.execCommand('copy')}catch(_){}$('st').textContent=ok?'リンクをコピーしました。LINEやメールに貼り付けて送れます。':'コピーできませんでした。上のリンクを長押しして、コピーしてください。'}};
  if(navigator.share)$('bshare').onclick=async()=>{if(!need())return;try{await navigator.share({title:'ねこのありがとう製造所',text:msg(form()),url:$('url').value})}catch(e){if(e.name!=='AbortError')$('st').textContent='共有を開けませんでした。「リンクをコピー」をお使いください。'}};else $('bshare').hidden=true;
  $('btry').onclick=()=>{if(!need())return;C.data=form();C.era=C.newEra;C.made=true;C.apply();$('form').hidden=true;NK.story.start()};
  $('pbox').addEventListener('pointerdown',()=>C.touch=true);addEventListener('hashchange',()=>location.reload())};
C.apply=()=>{NK.setHero(C.data.c);NK.story.era(C.era==='n')};
/* 猫えらび用の顔写真を、その場で撮る */
NK.portraits=()=>{const r=NK.renderer,n=168,rt=new THREE.WebGLRenderTarget(n,n);rt.texture.encoding=THREE.sRGBEncoding;const cam=new THREE.PerspectiveCamera(26,1,.1,30),b=NK.cats.boss,out={},buf=new Uint8Array(n*n*4),hide=[];NK.scene.children.forEach(o=>{if(o!==b.root&&!o.isLight&&o.visible){hide.push(o);o.visible=false}});const sv={p:b.root.position.clone(),y:b.root.rotation.y,co:b.coat,bg:NK.scene.background,C:{...b.C},v:b.root.visible,tp:b.tiltG.position.clone(),tr:b.tiltG.rotation.x,act:b.act};NK.scene.background=new THREE.Color('#e9cfa2');b.root.visible=true;b.root.position.set(0,0,30);b.root.rotation.y=.12;b.tiltG.position.set(0,0,0);b.tiltG.rotation.set(0,0,0);b.act='';const P={...b.P};b.pose(null).face('normal').snap();const lk=b.look;b.look=null;b.acc=1;b.blink=3;b.bl=0;b.update(.08);cam.position.set(0,1.42,33.6);cam.lookAt(0,1.34,30);const l=new THREE.DirectionalLight('#fff0d8',1.1);l.position.set(2,4,36);l.target=b.root;NK.scene.add(l);
  for(const k of HEROES){b.setCoat(k);r.setRenderTarget(rt);r.render(NK.scene,cam);r.readRenderTargetPixels(rt,0,0,n,n,buf);const[c,g]=NK.cv(n,n),im=g.createImageData(n,n);for(let y=0;y<n;y++)im.data.set(buf.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);g.putImageData(im,0,0);out[k]=c.toDataURL('image/png')}
  r.setRenderTarget(null);rt.dispose();NK.scene.remove(l);b.setCoat(sv.co);b.root.position.copy(sv.p);b.root.rotation.y=sv.y;b.root.visible=sv.v;b.tiltG.position.copy(sv.tp);b.tiltG.rotation.x=sv.tr;b.act=sv.act;b.P=P;Object.assign(b.C,sv.C);b.look=lk;NK.scene.background=sv.bg;hide.forEach(o=>o.visible=true);return out};
}
