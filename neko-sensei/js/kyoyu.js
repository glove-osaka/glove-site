/* 結果を共有する。結果のある作品で使う共通の部品（LINE・X・Facebook・Threads・そのほか・コピー）
   NK.kyoyu({t:題名, r:結果の文, u:作品のアドレス}) で開く。送る前に、送る文を そのまま見せる。名前・生まれた年は入れない */
'use strict';
NK.kyoyu=o=>{const D=document,t=s=>NK.t(s),mi=o.h||'結果を 共有する';let e=D.getElementById('kyoyu');if(!e){e=D.createElement('section');e.id='kyoyu';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');D.body.append(e)}e.setAttribute('aria-label',t(mi));
 const url=s=>o.u+'?'+(NK.lang&&NK.lang!=='ja'?'l='+NK.lang+'&':'')+'utm_source='+s+'&utm_medium=social&utm_campaign='+(o.h?'card_susume':'card_kekka'),q=encodeURIComponent,card=(o.u.match(/\/([a-z0-9-]+)\/$/)||[])[1]||'';
 const kazoe=n=>{try{window.gtag&&gtag('event','card_share',{card,network:n,kind:o.h?'card':'result'})}catch(_){}},moto=D.activeElement;
 const L=[['LINE','ln','https://line.me/R/share?text='+q(o.r+'\n'+url('line')),'line'],['X','x','https://x.com/intent/post?text='+q(o.r+'\n')+'&url='+q(url('x')),'x'],['Facebook','fb','https://www.facebook.com/sharer/sharer.php?u='+q(url('facebook')),'facebook'],['Threads','th','https://www.threads.net/intent/post?text='+q(o.r+'\n'+url('threads')),'threads']];/* メール（作品をすすめる時） */if(o.h)L.splice(1,0,[t('メール'),'ml','mailto:?subject='+q(o.t)+'&body='+q(o.r+'\n\n'+url('mail')),'mail']);
 e.textContent='';const d=D.createElement('div'),mk=(t,c,x)=>{const n=D.createElement(t);n.className=c||'';n.textContent=x||'';return n};
 const g=mk('div','kg'),st=mk('p','ks');st.setAttribute('role','status');
 for(const[x,c,h,n]of L){const a=mk('a','k-'+c,x);a.href=h;if(c!=='ml')a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>kazoe(n));g.append(a)}
 if(navigator.share){const b=mk('button','k-ot',t('そのほか'));b.type='button';b.onclick=()=>{kazoe('native');navigator.share({title:o.t,text:o.r,url:url('share')}).catch(()=>{})};g.append(b)}
 const c=mk('button','k-cp',t('文をコピー'));c.type='button';c.onclick=()=>{kazoe('copy');const s=o.r+'\n'+url('copy'),ng=()=>st.textContent=t('コピーできませんでした。上の文を 長押しして えらんでください。');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>st.textContent=t('コピーしました。'),ng):ng()};g.append(c);
 const x=mk('button','kx',t('とじる'));x.type='button';const toji=()=>{e.hidden=true;removeEventListener('keydown',esc);moto&&moto.focus&&moto.focus({preventScroll:true})},esc=v=>v.key==='Escape'&&toji();x.onclick=toji;addEventListener('keydown',esc);e.onclick=v=>{if(v.target===e)toji()};
 d.append(mk('h3','',t(mi)),mk('p','kb',o.r),g,mk('p','kn',t('Facebookは、文が入りません。「文をコピー」してから、はり付けてください。')),st,x);e.append(d);e.hidden=false;x.focus({preventScroll:true})};

/* この作品を人にすすめる（日本語いがいの画面で使う。日本語は、送る画面を使う） */
NK.osusume=()=>NK.kyoyu({h:'だれかに、すすめる',t:NK.t('私立六猫学園'),u:NK.CONFIG.PAGE_URL,r:NK.t('「私立六猫学園」を見つけました。\n6匹の猫が、学校を開くまでのお話です。\nいっしょに、生徒になりませんか。')});
