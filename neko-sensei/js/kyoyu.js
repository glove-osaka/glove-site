/* 結果を共有する。結果のある作品で使う共通の部品（LINE・X・Facebook・Threads・そのほか・コピー）
   NK.kyoyu({t:題名, r:結果の文, u:作品のアドレス}) で開く。送る前に、送る文を そのまま見せる。名前・生まれた年は入れない */
'use strict';
NK.kyoyu=o=>{const D=document,t=s=>NK.t(s),mi=o.h||'結果を 共有する';let e=D.getElementById('kyoyu');if(!e){e=D.createElement('section');e.id='kyoyu';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');D.body.append(e)}e.setAttribute('aria-label',t(mi));
 const url=s=>o.u+'?'+(NK.lang&&NK.lang!=='ja'?'l='+NK.lang+'&':'')+'utm_source='+s+'&utm_medium=social&utm_campaign='+(o.h?'card_susume':'card_kekka'),q=encodeURIComponent,card=(o.u.match(/\/([a-z0-9-]+)\/$/)||[])[1]||'';
 const kazoe=n=>{try{window.gtag&&gtag('event','card_share',{card,network:n,kind:o.h?'card':'result'})}catch(_){}},moto=D.activeElement;
 /* ほかのSNS。画像がいるもの（Instagram・TikTok・WeChat・KakaoTalk）は、画像を作って渡す画面へ */
 const og=o.u+'og.jpg',B={
  ln:['LINE','line',()=>'https://line.me/R/share?text='+q(o.r+'\n'+url('line'))],ml:[t('メール'),'mail',()=>'mailto:?subject='+q(o.t)+'&body='+q(o.r+'\n\n'+url('mail'))],
  ig:['Instagram','instagram'],tt:['TikTok','tiktok'],wc:['微信','wechat'],kk:['KakaoTalk','kakaotalk'],
  x:['X','x',()=>'https://x.com/intent/post?text='+q(o.r+'\n')+'&url='+q(url('x'))],fb:['Facebook','facebook',()=>'https://www.facebook.com/sharer/sharer.php?u='+q(url('facebook'))],th:['Threads','threads',()=>'https://www.threads.net/intent/post?text='+q(o.r+'\n'+url('threads'))],
  wa:['WhatsApp','whatsapp',()=>'https://wa.me/?text='+q(o.r+'\n'+url('whatsapp'))],pi:['Pinterest','pinterest',()=>'https://www.pinterest.com/pin/create/button/?url='+q(url('pinterest'))+'&media='+q(og)+'&description='+q(o.r)],rd:['Reddit','reddit',()=>'https://www.reddit.com/submit?url='+q(url('reddit'))+'&title='+q(o.r.split('\n')[0]+' '+o.t)],tg:['Telegram','telegram',()=>'https://t.me/share/url?url='+q(url('telegram'))+'&text='+q(o.r)],bs:['Bluesky','bluesky',()=>'https://bsky.app/intent/compose?text='+q(o.r+'\n'+url('bluesky'))],wb:['微博 Weibo','weibo',()=>'https://service.weibo.com/share/share.php?url='+q(url('weibo'))+'&title='+q(o.r)+'&pic='+q(og)]},
 NB={zh:['wc wb ig fb x ml','tt ln th wa pi rd tg bs'],ko:['kk ig x fb th ml','tt ln wa pi rd tg bs wb'],ja:['ln ml ig x fb th','tt wa pi rd tg bs wb wc kk']},[OM,HK]=(NB[NK.lang==='k'?'ja':NK.lang]||['wa ig fb tt x ml','pi rd tg th bs ln wb wc kk']).map(v=>v.split(' '));
 e.textContent='';const d=D.createElement('div'),mk=(t,c,x)=>{const n=D.createElement(t);n.className=c||'';n.textContent=x||'';return n};
 const g=mk('div','kg'),st=mk('p','ks');st.setAttribute('role','status');
 const g2=mk('div','kg kg2');g2.hidden=true;for(const[ks,to]of[[OM,g],[HK,g2]])for(const k of ks){const[x,n,h]=B[k];if(h){const a=mk('a','k-'+k,x);a.href=h();if(k!=='ml')a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>kazoe(n));to.append(a)}else{const b=mk('button','k-'+k,x);b.type='button';b.onclick=()=>NK.insta(o,o.r+'\n'+url(n),x,n);to.append(b)}}
 const ho=mk('button','kh',t('ほかの SNSも 見る'));ho.type='button';ho.onclick=()=>{g2.hidden=false;ho.hidden=true;g2.firstChild.focus({preventScroll:true})};
 if(navigator.share){const b=mk('button','k-ot',t('そのほか'));b.type='button';b.onclick=()=>{kazoe('native');navigator.share({title:o.t,text:o.r,url:url('share')}).catch(()=>{})};g2.append(b)}
 const c=mk('button','k-cp',t('文をコピー'));c.type='button';c.onclick=()=>{kazoe('copy');const s=o.r+'\n'+url('copy'),ng=()=>st.textContent=t('コピーできませんでした。上の文を 長押しして えらんでください。');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>st.textContent=t('コピーしました。'),ng):ng()};
 const x=mk('button','kx',t('とじる'));x.type='button';const toji=()=>{e.hidden=true;removeEventListener('keydown',esc);moto&&moto.focus&&moto.focus({preventScroll:true})},esc=v=>v.key==='Escape'&&toji();x.onclick=toji;addEventListener('keydown',esc);e.onclick=v=>{if(v.target===e)toji()};
 d.append(mk('h3','',t(mi)),mk('p','kb',o.r),g,ho,g2,c,mk('p','kn',t('Facebookは、文が入りません。「文をコピー」してから、はり付けてください。')),st,x);e.append(d);e.hidden=false;x.focus({preventScroll:true})};

/* この作品を人にすすめる（日本語いがいの画面で使う。日本語は、送る画面を使う） */
NK.osusume=()=>NK.kyoyu({e:{u:NK.t('私立六猫学園　開校のお話').split('　').pop(),h:NK.gaikoku()||NK.lang==='k'?NK.t('つづきは、また明日。'):'つづきは、\nまた明日。',l:[NK.t('先生なのに、知らない事ばかり')]},h:'だれかに、すすめる',t:NK.t('私立六猫学園'),u:NK.CONFIG.PAGE_URL,r:NK.t('「私立六猫学園」を見つけました。\n6匹の猫が、学校を開くまでのお話です。\nいっしょに、生徒になりませんか。')});

/* ── Instagram：文だけでは投稿できないので、画像を1枚作って渡す（たて4：横… 1080×1350）
   o.e = {u:小さい見出し, h:大きい見出し, l:[下の行]}。なければ作品の題名を使う ── */
{
const yomu=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
NK.instaE=async o=>{const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=(w,z)=>g.font='600 '+z+'px '+NK.fude(),e=o.e||{},t=s=>NK.t(s);
 const L=await Promise.all(['pic/yuugata.webp',...['shiro','mike','kijitora','chatora','hachi','kuro'].map(k=>'pic/s-'+k+'.webp')].map(yomu)),b=L.shift();
 if(b)g.drawImage(b,0,b.height*.10,b.width,b.width*H/W,0,0,W,H);else{g.fillStyle='#c98a4a';g.fillRect(0,0,W,H)}let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'rgba(30,14,6,.50)');q.addColorStop(.5,'rgba(30,14,6,.10)');q.addColorStop(1,'rgba(30,14,6,.45)');g.fillStyle=q;g.fillRect(0,0,W,H);
 const waku=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=40;g.shadowOffsetY=14;q=g.createLinearGradient(0,90,0,720);q.addColorStop(0,'#fffdf4');q.addColorStop(1,'#fbe9b8');g.fillStyle=q;waku(80,80,920,560,34);g.fill();g.restore();g.strokeStyle='#d2a23c';g.lineWidth=12;waku(80,80,920,560,34);g.stroke();g.lineWidth=4;waku(108,108,864,504,22);g.stroke();
 g.textAlign='center';g.textBaseline='middle';const moji=(s,y,z,col,mx=800)=>{let k=z;F(600,k);while(g.measureText(s).width>mx&&k>24){k-=3;F(600,k)}g.fillStyle=col;g.fillText(s,W/2,y)};
 moji(t('私立六猫学園'),172,44,'#6e5038');const hs=String(e.h||t(o.t)).split('\n'),n=hs.length;moji(e.u||'',244,44,'#33231a');hs.forEach((s,i)=>moji(s,n>1?(335+i*104):370,n>1?90:112,'#b8402f'));(e.l||[]).forEach((s,i)=>moji(s,(n>1?535:505)+i*60,42,'#33231a'));
 /* 6匹。前に3匹、うしろに3匹 */const P=[[270,800,.72],[540,790,.72],[810,800,.72],[190,1052,.90],[540,1058,.96],[890,1052,.90]],J=[0,1,4,3,2,5];J.forEach((k,i)=>{const m=L[k];if(!m)return;const[x,y,s]=P[i],w=300*s,h=w*m.height/m.width;g.fillStyle='rgba(20,8,2,.30)';g.beginPath();g.ellipse(x,y+h*.42,w*.30,w*.055,0,0,7);g.fill();g.drawImage(m,x-w/2,y-h/2,w,h)});
 g.fillStyle='rgba(30,14,6,.82)';waku(190,1262,700,66,33);g.fill();g.font='500 36px "NK Kiwi",sans-serif';g.fillStyle='#fff3d8';g.fillText(o.u.replace(/^https:\/\//,'').replace(/\/$/,''),W/2,1297);
 return new Promise(r=>c.toBlob(r,'image/jpeg',.92))};
/* 画像を見せて、渡す。渡す前に、文をコピーしておく */
NK.insta=async(o,bun,na,nw)=>{const D=document,t=s=>NK.t(s),mk=(a,c,x)=>{const n=D.createElement(a);n.className=c||'';n.textContent=x||'';if(a==='button')n.type='button';return n},d=D.querySelector('#kyoyu>div');if(!d)return;const moto=[...d.childNodes];
 const im=mk('img','ki'),st=mk('p','ks'),yr=mk('p','kn'),a=mk('button','k-ig',t('画像を わたす')),x=mk('button','kx',t('もどる'));st.setAttribute('role','status');im.alt='';a.disabled=true;st.textContent=t('画像を 作っています……');d.replaceChildren(mk('h3','',NK.t('{s}に のせる',{s:na})),im,a,st,yr,x);d.scrollTop=0;x.onclick=()=>{im.src.startsWith('blob:')&&URL.revokeObjectURL(im.src);d.replaceChildren(...moto)};
 const bl=await NK.instaE(o).catch(()=>null);if(!d.contains(im))return;if(!bl){st.textContent=t('画像を 作れませんでした。「もどる」を 押してください。');return}
 const f=typeof File==='function'?new File([bl],'rokuneko-gakuen.jpg',{type:'image/jpeg'}):null,ok=!!(f&&navigator.canShare&&navigator.canShare({files:[f]}));im.src=URL.createObjectURL(bl);a.disabled=false;st.textContent='';yr.textContent=NK.t(ok?'ボタンを押して、{s}を えらんでください。文は コピーされるので、はり付けられます。':'画像を 保存して、{s}で えらんでください。文は コピーされるので、はり付けられます。画像を 長押ししても 保存できます。',{s:na});if(!ok)a.textContent=t('画像を 保存する');
 a.onclick=()=>{try{window.gtag&&gtag('event','card_share',{card:(o.u.match(/\/([a-z0-9-]+)\/$/)||[])[1]||'',network:nw,kind:o.h?'card':'result'})}catch(_){}
  const cp=navigator.clipboard?navigator.clipboard.writeText(bun).then(()=>1,()=>0):Promise.resolve(0);if(ok)navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')st.textContent=t('画像を 長押しして、保存してください。')});else{const l=D.createElement('a');l.href=im.src;l.download='rokuneko-gakuen.jpg';D.body.append(l);l.click();l.remove()}cp.then(v=>{if(v&&d.contains(st))st.textContent=t('文を コピーしました。')})}};
}
