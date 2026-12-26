{const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const none=v=>v==='（なし）'?'':v;
// ---- リンクに入れる文字（英数字だけにする） ----
const enc=o=>{const s=JSON.stringify(o),b=new Uint8Array(s.length*2);for(let i=0;i<s.length;i++){b[i*2]=s.charCodeAt(i)>>8;b[i*2+1]=s.charCodeAt(i)}let t='';b.forEach(c=>t+=String.fromCharCode(c));return'n'+btoa(t).replace(/=+$/,'').replace(/[+/z]/g,c=>({'+':'zp','/':'zs',z:'zz'})[c])};
const dec=h=>{try{if(h[0]!=='n')return null;const t=atob(h.slice(1).replace(/z[psz]/g,c=>({zp:'+',zs:'/',zz:'z'})[c]));let s='';for(let i=0;i+1<t.length;i+=2)s+=String.fromCharCode(t.charCodeAt(i)<<8|t.charCodeAt(i+1));const a=JSON.parse(s);if(!Array.isArray(a))return null;const c=(v,n)=>String(v??'').slice(0,n);let m=a[4],g=a[3];if(Array.isArray(m))m=RELS[m[0]]?.[3]?.[m[1]];if(typeof g==='number')g=GREETS[g];return{t:c(a[0],24),h:c(a[1],6),c:c(a[2],30),g:c(g,40)||GREETS[0],m:c(m,200),f:c(a[5],24),fc:c(a[6],30),d:c(a[7],16)}}catch(e){return null}};
// ---- 入力 ----
const st={rel:8,tone:1,gi:6,gt:0,mt:0};
const val=()=>{const g=st.gi>=0?GREETS[st.gi]:$('g').value.trim()||GREETS[0];return{t:$('to').value.trim(),h:$('to').value.trim()?none($('hon').value):'',c:$('co').value.trim(),g,m:$('m').value.trim(),f:$('from').value.trim(),fc:$('fco').value.trim(),d:none($('date').value)}};
const pack=()=>{const v=val(),k=RELS[st.rel][3][st.tone]===v.m?[st.rel,st.tone]:v.m,g=st.gi>=0?st.gi:v.g;return enc([v.t,v.h,v.c,g,k,v.f,v.fc,v.d])};
const base=()=>PAGE_URL||location.href.split(/[?#]/)[0];const link=()=>base()+'#'+pack();
const chips=(el,arr,cur,fn)=>{el.textContent='';arr.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-pressed',i===cur);b.onclick=()=>fn(i);el.append(b)})};
const plain=g=>g.replace(/\//g,'');
function draw(){chips($('rels'),RELS.map(r=>r[0]),st.rel,i=>{st.rel=i;$('hon').value=RELS[i][1];st.gi=RELS[i][2];$('g').value=plain(GREETS[st.gi]);$('m').value=RELS[i][3][st.tone];draw()});
 chips($('greets'),GREETS.map(plain),st.gi,i=>{st.gi=i;$('g').value=plain(GREETS[i]);draw()});
 chips($('tones'),TONES,RELS[st.rel][3].indexOf($('m').value),i=>{st.tone=i;$('m').value=RELS[st.rel][3][i];draw()});upd()}
let pt;function upd(){$('mc').textContent='あと'+(160-$('m').value.length)+'文字';$('gn').hidden=!([4,5,6].includes(st.gi)&&[1,10,13,14].includes(st.rel));
 const v=val(),tx=(v.f?v.f+'さんから、':'')+'年賀はがきが届いています。\nはがきにさわってみてください。\n'+link(),mob=/iPhone|iPad|Android/i.test(navigator.userAgent);
 $('line').href=mob?'https://line.me/R/share?text='+encodeURIComponent(tx):'https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(link());$('url').hidden=true;
 clearTimeout(pt);pt=setTimeout(pv,160);try{localStorage.setItem('hitsuji2027',JSON.stringify([st,['to','hon','co','g','m','from','fco','date'].map(i=>$(i).value)]))}catch(e){}}
const P={from:null,to:null,t:0,run:false};let ready=false;
function pv(){if($('maker').hidden||!ready)return;const c=$('pv'),w=c.clientWidth;if(!w)return;const d=Math.min(2,devicePixelRatio||1);if(c.width!==w*d|0){c.width=w*d;c.height=w*d;P.to=null}const v=val(),nm=(v.t||'あなた').split(/[ 　]+/).filter(Boolean);if(v.h)nm.push(v.h);const f=formation(nm,w*.92,w*.9),s=[...f.p].sort((a,b)=>a[0]-b[0]).map(p=>[p[0]+w*.04,p[1]+w*.05]);P.from=P.to?P.cur.map(p=>[...p]):s;P.to=s;P.cur=s.map(p=>[...p]);P.d=f.d;P.t=0;P.w=w;P.dp=d;if(!P.run){P.run=true;requestAnimationFrame(pf)}}
function pf(){const x=$('pv').getContext('2d'),w=P.w;P.t=Math.min(1,P.t+(RM?1:.035));x.setTransform(P.dp,0,0,P.dp,0,0);x.drawImage(Stage.img.ground,0,0,w,w);const u=P.t*P.t*(3-2*P.t),h=P.d*2.35;const q=P.to.map((p,i)=>{const c=P.cur[i];c[0]=P.from[i][0]+(p[0]-P.from[i][0])*u;c[1]=P.from[i][1]+(p[1]-P.from[i][1])*u;return i}).sort((a,b)=>P.cur[a][1]-P.cur[b][1]);const s=h*1.1,k=[Stage.img.sit,Stage.img.banzai];x.imageSmoothingQuality='low';const A=P.at||(P.at=k.map(m=>{const c=document.createElement('canvas');c.width=c.height=40;let i=m,a=m.width,b=m.height;while(a>80){const t=document.createElement('canvas');t.width=a/=2;t.height=b/=2;t.getContext('2d').drawImage(i,0,0,a,b);i=t}const g=c.getContext('2d');g.fillStyle='rgba(8,30,8,.42)';g.beginPath();g.ellipse(20,36,15,4,0,0,7);g.fill();g.drawImage(i,20-a/b*18,0,a/b*37,37);return c}));for(const i of q)x.drawImage(A[i%3?0:1],P.cur[i][0]-s/2,P.cur[i][1]-s/2,s,s);if(P.t<1)requestAnimationFrame(pf);else P.run=false}
// ---- 手紙 ----
let card=null,mine=false;
function letter(){const c=card;$('lto').textContent='';[c.c,(c.t||'')+(c.t&&c.h?' '+c.h:'')].filter(Boolean).forEach(s=>{const e=document.createElement('span');e.textContent=s;$('lto').append(e)});$('lg').textContent='';c.g.split('/').forEach(s=>{const e=document.createElement('span');e.textContent=s;$('lg').append(e)});$('lm').textContent=c.m;$('ld').textContent=c.d;$('lfc').textContent=c.fc;$('lfn').textContent=c.f;$('reply').textContent=mine?'作成に戻る':c===SAMPLE?'自分も作る':c.f?'お返しを作る':'自分も作る';$('let').hidden=false;$('skip').hidden=true;fit()}
function fit(){if($('let').hidden)return;const i=$('let').querySelector('.in');let f=innerWidth>700&&innerHeight>640?19:17;do{i.style.setProperty('--fs',f+'px');f-=.5}while(f>=13&&i.scrollHeight>i.clientHeight+1);i.classList.toggle('of',i.scrollHeight>i.clientHeight+1);
 const r=$('let'),W=innerWidth,H=innerHeight,b=r.offsetTop+r.offsetHeight;if(W/H>=1.1){const l=r.offsetLeft+r.offsetWidth;Stage.setBox({x:(l+W)/2,y:H*.95,h:Math.min(H*.5,(W-l)*.95),w:(W-l)*.9})}else Stage.setBox({x:W/2,y:H-10,h:Math.min(H*.32,Math.max(64,H-b-62)),w:W*.8})}
addEventListener('resize',()=>{fit();pv()});
const HINT={addr:'はがきに さわってください',pull:'おもちを つまんで 引っぱって！',count:'さわると どんどん数えます',name:'羊に さわれます'};let ht;
Stage.on({scene(n){clearTimeout(ht);$('hint').textContent='';const h=HINT[n];$('hint').style.paddingLeft=n==='count'?'38%':'';if(h)ht=setTimeout(()=>$('hint').textContent=h,n==='addr'?900:n==='name'?7600:n==='count'?4300:900);if(n==='name'||n==='greet')$('hint').textContent=''},letter});
const hintOff=()=>{if(Stage.scene==='pull'&&Stage.S.st>.12||Stage.scene==='count'&&Stage.S.rush!=null||Stage.scene==='name')$('hint').textContent=''};setInterval(hintOff,200);
function show(c,m){card=c;mine=m;document.documentElement.style.overflow='hidden';$('maker').hidden=true;$('stage').hidden=false;$('let').hidden=true;$('skip').hidden=false;$('back').hidden=!m;$('ld0').hidden=false;const tx=JSON.stringify(c)+'あけおめ年賀0123456789,のびるひつじ匹';
 const fonts=document.fonts?Promise.race([Promise.all([document.fonts.load('40px "Mochiy Pop One"',tx+POKES.join('')),document.fonts.load('40px "Yuji Syuku"',tx)]).catch(()=>{}),new Promise(r=>setTimeout(r,4500))]):0;
 return Promise.all([boot,fonts]).then(()=>{$('ld0').hidden=true;Stage.start(c);if(RM)Stage.toEnd()})}
function edit(){Stage.stop();document.documentElement.style.overflow='';$('stage').hidden=true;$('maker').hidden=false;$('back').hidden=true;scrollTo(0,0);pv()}
const SAMPLE={t:'花子',h:'ちゃん',c:'',g:GREETS[0],m:'今年もいっぱい遊んで、いっぱい笑おう！\n一年よろしくね。',f:'太郎',fc:'',d:DATES[0]};
$('snd').onclick=()=>{Snd.start();Snd.set(!Snd.on);$('snd').textContent=Snd.on?'音 あり':'音 なし';$('snd').setAttribute('aria-pressed',Snd.on)};
$('skip').onclick=()=>{Snd.start();Stage.toEnd()};$('back').onclick=edit;$('again').onclick=()=>show(card,mine);
$('reply').onclick=()=>{if(!mine&&card.f&&card!==SAMPLE){$('to').value=card.f;$('from').value=card.t}st.mt=0;draw();edit()};
$('demo').onclick=()=>show(SAMPLE,true);$('play').onclick=()=>show(val(),true);
$('copy').onclick=async()=>{const u=link();try{await navigator.clipboard.writeText(u);$('msg').textContent='リンクをコピーしました。メールなどに貼って送れます。'}catch(e){$('url').hidden=false;$('url').value=u;$('url').focus();$('url').select();$('msg').textContent='下のリンクを長押しして、コピーしてください。'}};
$('g').oninput=()=>{st.gi=GREETS.findIndex(g=>plain(g)===$('g').value);[...$('greets').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===st.gi));upd()};
$('m').oninput=()=>{[...$('tones').children].forEach((b,i)=>b.setAttribute('aria-pressed',RELS[st.rel][3][i]===$('m').value));upd()};
['to','hon','co','from','fco','date'].forEach(i=>$(i).addEventListener('input',upd));$('f').onsubmit=e=>e.preventDefault();
$('cv').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();Stage.act()}});
document.addEventListener('visibilitychange',()=>{if(Snd.ac)document.hidden?Snd.ac.suspend():Snd.ac.resume()});
// ---- はじまり ----
HONS.forEach(h=>$('hon').add(new Option(h,h)));DATES.forEach(d=>$('date').add(new Option(d,d)));
$('hon').value=RELS[st.rel][1];$('g').value=plain(GREETS[st.gi]);$('m').value=RELS[st.rel][3][st.tone];
try{const s=JSON.parse(localStorage.getItem('hitsuji2027'));if(s&&RELS[s[0].rel]){Object.assign(st,s[0]);['to','hon','co','g','m','from','fco','date'].forEach((i,k)=>{if(s[1][k]!=null)$(i).value=s[1][k]})}}catch(e){}
const boot=Stage.load(p=>{$('ld0').querySelector('span').textContent='はがきを配達しています '+Math.round(p*100)+'%'}).then(()=>{ready=true;pv()}).catch(()=>{$('ld0').querySelector('span').textContent='絵を読み込めませんでした。開き直してください。';return new Promise(()=>{})});
document.fonts&&document.fonts.ready.then(pv);
draw();
function route(){const h=location.hash.slice(1),c=h&&h!=='make'?dec(h):null;if(c)show(c,false);else if(h==='mihon')show(SAMPLE,false);else if($('stage').hidden||h==='make')edit()}
addEventListener('hashchange',route);route();}
