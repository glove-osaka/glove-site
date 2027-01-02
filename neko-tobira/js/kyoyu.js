/* 結果を共有する。結果のある作品で使う共通の部品（LINE・X・Facebook・Threads・そのほか・コピー）
   NK.kyoyu({t:題名, r:結果の文, u:作品のアドレス}) で開く。送る前に、送る文を そのまま見せる。名前・生まれた年は入れない */
'use strict';
NK.kyoyu=o=>{const D=document;let e=D.getElementById('kyoyu');if(!e){e=D.createElement('section');e.id='kyoyu';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','結果を共有する');D.body.append(e)}
 const url=s=>o.u+'?utm_source='+s+'&utm_medium=social&utm_campaign=card_kekka',q=encodeURIComponent,card=(o.u.match(/\/([a-z0-9-]+)\/$/)||[])[1]||'';
 const kazoe=n=>{try{window.gtag&&gtag('event','card_share',{card,network:n,kind:'result'})}catch(_){}},moto=D.activeElement;
 const L=[['LINE','ln','https://line.me/R/share?text='+q(o.r+'\n'+url('line')),'line'],['X','x','https://x.com/intent/post?text='+q(o.r+'\n')+'&url='+q(url('x')),'x'],['Facebook','fb','https://www.facebook.com/sharer/sharer.php?u='+q(url('facebook')),'facebook'],['Threads','th','https://www.threads.net/intent/post?text='+q(o.r+'\n'+url('threads')),'threads']];
 e.textContent='';const d=D.createElement('div'),mk=(t,c,x)=>{const n=D.createElement(t);n.className=c||'';n.textContent=x||'';return n};
 const g=mk('div','kg'),st=mk('p','ks');st.setAttribute('role','status');
 for(const[x,c,h,n]of L){const a=mk('a','k-'+c,x);a.href=h;a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>kazoe(n));g.append(a)}
 /* Instagram・TikTokなどは 文だけでは 投稿できないので、画像を 作る画面へ */if(o.g){const b=mk('button','k-ig','Instagram');b.type='button';b.onclick=()=>{kazoe('instagram');try{navigator.clipboard&&navigator.clipboard.writeText(o.r).catch(()=>{})}catch(_){}toji();o.g()};g.append(b)}
 if(navigator.share){const b=mk('button','k-ot','そのほか');b.type='button';b.onclick=()=>{kazoe('native');navigator.share({title:o.t,text:o.r,url:url('share')}).catch(()=>{})};g.append(b)}
 const c=mk('button','k-cp','文をコピー');c.type='button';c.onclick=()=>{kazoe('copy');const s=o.r+'\n'+url('copy'),ng=()=>st.textContent='コピーできませんでした。上の文を 長押しして えらんでください。';navigator.clipboard?navigator.clipboard.writeText(s).then(()=>st.textContent='コピーしました。',ng):ng()};g.append(c);
 const x=mk('button','kx','とじる');x.type='button';const toji=()=>{e.hidden=true;removeEventListener('keydown',esc);moto&&moto.focus&&moto.focus({preventScroll:true})},esc=v=>v.key==='Escape'&&toji();x.onclick=toji;addEventListener('keydown',esc);e.onclick=v=>{if(v.target===e)toji()};
 d.append(mk('h3','',o.h||'結果を 薦める'),mk('p','kb',o.r),g,mk('p','kn','Facebookは、文が入りません。「文をコピー」してから、はり付けてください。'),st,x);e.append(d);e.hidden=false;x.focus({preventScroll:true})};
