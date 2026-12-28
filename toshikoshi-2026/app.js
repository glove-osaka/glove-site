{const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const none=v=>v==='（なし）'?'':v;
// ---- リンクに入れる文字（英数字だけにする） ----
const enc=o=>{const s=JSON.stringify(o),b=new Uint8Array(s.length*2);for(let i=0;i<s.length;i++){b[i*2]=s.charCodeAt(i)>>8;b[i*2+1]=s.charCodeAt(i)}let t='';b.forEach(c=>t+=String.fromCharCode(c));return'n'+btoa(t).replace(/=+$/,'').replace(/[+/z]/g,c=>({'+':'zp','/':'zs',z:'zz'})[c])};
const dec=h=>{try{if(h[0]!=='n')return null;const t=atob(h.slice(1).replace(/z[psz]/g,c=>({zp:'+',zs:'/',zz:'z'})[c]));let s='';for(let i=0;i+1<t.length;i+=2)s+=String.fromCharCode(t.charCodeAt(i)<<8|t.charCodeAt(i+1));const a=JSON.parse(s);if(!Array.isArray(a))return null;const c=(v,n)=>String(v??'').slice(0,n),g=(v,L)=>c(typeof v==='number'?L[v]:v,40)||L[0],m=(v,k)=>c(Array.isArray(v)?RELS[v[0]]?.[k]?.[v[1]]:v,200);return{t:c(a[0],24),h:c(a[1],6),c:c(a[2],30),f:c(a[3],24),fc:c(a[4],30),gb:g(a[5],GB),mb:m(a[6],4),ga:g(a[7],GA),ma:m(a[8],5)}}catch(e){return null}};
// ---- 年が明けたか（日本時間） ----
const isNew=()=>Date.now()>=NEW_YEAR;
// ---- 入力 ----
const IDS=['to','hon','co','from','fco','gbi','mb','gai','ma'],G={b:GB,a:GA},K={b:4,a:5};
const st={rel:8,b:0,a:6,tb:1,ta:1};
const plain=g=>g.replace(/\//g,'');
const val=()=>({t:$('to').value.trim(),h:$('to').value.trim()?none($('hon').value):'',c:$('co').value.trim(),f:$('from').value.trim(),fc:$('fco').value.trim(),gb:st.b>=0?GB[st.b]:$('gbi').value.trim()||GB[0],mb:$('mb').value.trim(),ga:st.a>=0?GA[st.a]:$('gai').value.trim()||GA[0],ma:$('ma').value.trim()});
const pack=()=>{const v=val(),m=(k,x)=>{const i=RELS[st.rel][K[k]].indexOf(x);return i>=0?[st.rel,i]:x};return enc([v.t,v.h,v.c,v.f,v.fc,st.b>=0?st.b:v.gb,m('b',v.mb),st.a>=0?st.a:v.ga,m('a',v.ma)])};
const base=()=>PAGE_URL||location.href.split(/[?#]/)[0];const link=()=>base()+'#'+pack();
const chips=(el,arr,cur,fn)=>{el.textContent='';arr.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-pressed',i===cur);b.onclick=()=>fn(i);el.append(b)})};
function draw(){chips($('rels'),RELS.map(r=>r[0]),st.rel,i=>{st.rel=i;const r=RELS[i];$('hon').value=r[1];st.b=r[2];st.a=r[3];for(const k of['b','a']){$('g'+k+'i').value=plain(G[k][st[k]]);$('m'+k).value=r[K[k]][st['t'+k]]}draw()});
 for(const k of['b','a']){chips($('gr'+k),G[k].map(plain),st[k],i=>{st[k]=i;$('g'+k+'i').value=plain(G[k][i]);draw()});chips($('tn'+k),TONES,RELS[st.rel][K[k]].indexOf($('m'+k).value),i=>{st['t'+k]=i;$('m'+k).value=RELS[st.rel][K[k]][i];draw()})}upd()}
let pt;function upd(){$('gn').hidden=!([4,5,6].includes(st.a)&&[1,10,13,14].includes(st.rel));
 const v=val(),tx=(v.f?v.f+'さんから、':'')+'年越しのごあいさつが届いています。\n除夜の鐘を、ついてみてください。\n'+link(),mob=/iPhone|iPad|Android/i.test(navigator.userAgent);
 $('line').href=mob?'https://line.me/R/share?text='+encodeURIComponent(tx):'https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(link());$('url').hidden=true;
 clearTimeout(pt);pt=setTimeout(pv,160);try{localStorage.setItem('toshikoshi2026',JSON.stringify([st,IDS.map(i=>$(i).value)]))}catch(e){}}
let ready=false;
function pv(){if($('maker').hidden||!ready)return;const c=$('pv'),w=c.clientWidth;if(!w)return;const d=Math.min(2,devicePixelRatio||1);c.width=w*d;c.height=w*d;const v=val(),nm=(v.t||'あなた').split(/[ 　]+/).filter(Boolean);if(v.h)nm.push(v.h);Stage.preview(c.getContext('2d'),w,d,nm);hero()}
function hero(){const c=$('hero'),w=c.clientWidth,h=c.clientHeight;if(!w||!ready)return;const d=Math.min(2,devicePixelRatio||1);if(c.width===Math.round(w*d)&&c.height===Math.round(h*d))return;c.width=Math.round(w*d);c.height=Math.round(h*d);Stage.hero(c.getContext('2d'),w,h,d)}
// ---- 手紙 ----
let card=null,mine=false;
let aft=false,force=null;
function fill(){const c=card;$('lto').textContent='';[c.c,(c.t||'')+(c.t&&c.h?' '+c.h:'')].filter(Boolean).forEach(s=>{const e=document.createElement('span');e.textContent=s;$('lto').append(e)});$('lg').textContent='';(aft?c.ga:c.gb).split('/').forEach(s=>{const e=document.createElement('span');e.textContent=s;$('lg').append(e)});$('lm').textContent=aft?c.ma:c.mb;$('ld').textContent=aft?'令和九年 元旦':'令和八年 年の瀬';$('lfc').textContent=c.fc;$('lfn').textContent=c.f;$('cd').hidden=aft;clock()}
function letter(){fill();$('reply').textContent=mine?'作成に戻る':card===SAMPLE?'自分も作る':card.f?'お返しを作る':'自分も作る';$('let').hidden=false;$('skip').hidden=true;fit()}
// 年越しまでの残り時間。0になったら、その場で新年に変わる
function clock(){if(aft||!card)return;let s=Math.max(0,Math.ceil((NEW_YEAR-Date.now())/1000));if(s<=0){if(force==null||force===false&&isNew()&&!mine){aft=true;Stage.newYear();if(!$('let').hidden){fill();fit()}}return}const d=s/86400|0,h=s%86400/3600|0,m=s%3600/60|0;$('cd').innerHTML='年越しまで あと <b>'+(d?d+'日 ':'')+h+'時間'+String(m).padStart(2,'0')+'分'+String(s%60).padStart(2,'0')+'秒</b>'}
setInterval(()=>{if(!$('stage').hidden)clock();document.body.classList.toggle('ny',isNew())},250);document.body.classList.toggle('ny',isNew());
function fit(){if($('let').hidden)return;const i=$('let').querySelector('.in');let f=innerWidth>700&&innerHeight>640?19:17;do{i.style.setProperty('--fs',f+'px');f-=.5}while(f>=11.5&&i.scrollHeight>i.clientHeight+1);i.classList.toggle('of',i.scrollHeight>i.clientHeight+1);
 const r=$('let'),W=innerWidth,H=innerHeight,b=r.offsetTop+r.offsetHeight;if(W/H>=1.1){const l=r.offsetLeft+r.offsetWidth;Stage.setBox({x:(l+W)/2,y:H*.95,h:Math.min(H*.5,(W-l)*.8),w:(W-l)*.9})}else Stage.setBox({x:W/2,y:H-10,h:Math.min(H*.32,Math.max(64,H-b-62)),w:W*.8})}
addEventListener('resize',()=>{fit();pv()});
const HINT={open:'画面に さわってください',bell:'鐘を ついてください',pull:'赤いたすきを 引っぱって！'};let ht;
Stage.on({scene(n){clearTimeout(ht);$('hint').textContent='';const h=HINT[n];if(h)ht=setTimeout(()=>$('hint').textContent=h,{open:1600,bell:700,pull:500}[n]||900);},letter});
function show(c,m,f=null){force=f;aft=f??isNew();card=c;mine=m;document.title=m?'年越しのごあいさつ':'年越しのごあいさつ';document.documentElement.style.overflow='hidden';$('maker').hidden=true;$('stage').hidden=false;$('let').hidden=true;$('skip').hidden=false;$('back').hidden=!m;$('ld0').hidden=false;const tx=JSON.stringify(c)+'謹んでお届けします年越の瀬ごあいさつより0123456789つ目！？※本番は、まだですあけましておめ流れ星ではなく馬今年一間昨ありがとうございました〜れ';
 const fonts=document.fonts?Promise.race([Promise.all([document.fonts.load('40px "Mochiy Pop One"',tx+JSON.stringify(POKES)),document.fonts.load('40px "Yuji Syuku"',tx)]).catch(()=>{}),new Promise(r=>setTimeout(r,4500))]):0;
 return Promise.all([boot,fonts]).then(()=>{$('ld0').hidden=true;Stage.start(c,aft);if(RM)Stage.toEnd()})}
function edit(){document.title='年越しのごあいさつ';Stage.stop();document.documentElement.style.overflow='';$('stage').hidden=true;$('maker').hidden=false;$('back').hidden=true;scrollTo(0,0);pv()}
const SAMPLE={t:'花子',h:'ちゃん',c:'',f:'太郎',fc:'',gb:GB[0],mb:RELS[8][4][1],ga:GA[0],ma:RELS[8][5][1]};
$('snd').onclick=()=>{Snd.start();Snd.set(!Snd.on);$('snd').textContent=Snd.on?'音 あり':'音 なし';$('snd').setAttribute('aria-pressed',Snd.on)};
$('skip').onclick=()=>{Snd.start();Stage.toEnd()};$('back').onclick=edit;$('again').onclick=()=>show(card,mine,force);
$('reply').onclick=()=>{if(!mine&&card.f&&card!==SAMPLE){$('to').value=card.f;$('from').value=card.t}draw();edit()};
$('demo').onclick=()=>show(SAMPLE,true);$('playb').onclick=()=>show(val(),true,false);$('playa').onclick=()=>show(val(),true,true);
$('copy').onclick=async()=>{const u=link();try{await navigator.clipboard.writeText(u);$('msg').textContent='リンクをコピーしました。メールなどに貼って送れます。'}catch(e){$('url').hidden=false;$('url').value=u;$('url').focus();$('url').select();$('msg').textContent='下のリンクを長押しして、コピーしてください。'}};
for(const k of['b','a']){$('g'+k+'i').oninput=()=>{st[k]=G[k].findIndex(g=>plain(g)===$('g'+k+'i').value);[...$('gr'+k).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===st[k]));upd()};$('m'+k).oninput=()=>{[...$('tn'+k).children].forEach((b,i)=>b.setAttribute('aria-pressed',RELS[st.rel][K[k]][i]===$('m'+k).value));upd()}}
['to','hon','co','from','fco'].forEach(i=>$(i).addEventListener('input',upd));$('f').onsubmit=e=>e.preventDefault();
$('cv').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();Stage.act()}});
document.addEventListener('visibilitychange',()=>{if(Snd.ac)document.hidden?Snd.ac.suspend():Snd.ac.resume()});
// ---- はじまり ----
HONS.forEach(h=>$('hon').add(new Option(h,h)));{const r=RELS[st.rel];$('hon').value=r[1];for(const k of['b','a']){$('g'+k+'i').value=plain(G[k][st[k]]);$('m'+k).value=r[K[k]][1]}}
try{const s=JSON.parse(localStorage.getItem('toshikoshi2026'));if(s&&RELS[s[0].rel]){Object.assign(st,s[0]);IDS.forEach((i,k)=>{if(s[1][k]!=null)$(i).value=s[1][k]})}}catch(e){}
Snd.preload();const boot=Stage.load(p=>{$('ld0').querySelector('span').textContent='境内の雪をはらっています '+Math.round(p*100)+'%'}).then(()=>{ready=true;pv()}).catch(()=>{$('ld0').querySelector('span').textContent='絵を読み込めませんでした。開き直してください。';return new Promise(()=>{})});
document.fonts&&document.fonts.load('40px "Mochiy Pop One"','あなた様さまちゃんくん先生').then(pv,()=>{});
draw();
function route(){const h=location.hash.slice(1),c=h&&h!=='make'?dec(h):null;if(c)show(c,false);else if(h==='mihon')show(SAMPLE,false);else if($('stage').hidden||h==='make')edit()}
addEventListener('hashchange',route);route();}
