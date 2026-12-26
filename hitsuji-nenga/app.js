{
const $=i=>document.getElementById(i),stage=$('stage'),maker=$('maker');
const snd=new Snd();let N=null,ready=null,run=false,preview=false,cur=null,last=0,received=null;
const claudeHost=/claude/.test(location.hostname);
const pageUrl=()=>PAGE_URL&&(claudeHost||!/^https?:/.test(location.protocol))?PAGE_URL:location.href.split('#')[0];
const linkOf=d=>pageUrl()+'#'+encodeCard(d);

// ── 年賀状を見る ──
function fit(){if(N){const r=stage.getBoundingClientRect();if(r.width){N.resize(r.width,r.height);place()}}}
function place(){if(!N||!N.L)return;const h=N.phh/2,L=N.L;$('who').style.top=Math.max(56,h*(1-L.cy-L.ch/2)-48)+'px';const t=$('tips').style;if(L.over){t.left='18px';t.right='';t.top=h*(1-L.fy-L.fs*.36)-24+'px'}else{t.left=(L.fx/N.W+.5)*N.pw-84+'px';t.top=Math.max(64,h*(1-L.fy-L.fs*.72)-72)+'px'}$('hint').style.top=Math.min(N.phh-44,h*(1-L.cy+L.ch/2)+18)+'px'}
function hint(s){$('hint').textContent=s;$('hint').classList.toggle('on',!!s)}
function loop(t){if(!run)return;requestAnimationFrame(loop);if(window.__manual)return;const d=Math.min(.05,(t-last)/1000||.016);last=t;N.step(d);N.render()}
async function show(d,isPrev,isDemo){
  cur=d;preview=!!isPrev;maker.hidden=true;stage.hidden=false;scrollTo(0,0);$('ld').classList.remove('off');$('end').hidden=$('tips').hidden=true;$('omi').hidden=true;$('skip').hidden=true;$('back').hidden=!isPrev;hint('');$('who').textContent='';$('sr').textContent='';
  $('home').hidden=true;$('back').textContent=isDemo?'年賀状を作る':'編集に戻る';$('reply').textContent=isDemo?'年賀状を作る':isPrev?'編集に戻る':'お返しを送る';
  try{
    if(!N){N=new Nenga($('cv'),snd);ready=N.load(p=>$('ld').style.setProperty('--p',p*100+'%'))}
    await Promise.all([ready,loadFonts(d)]);
  }catch(e){console.error(e);N=null;return plain(d)}
  if(cur!==d)return;
  Object.assign(N.on,{idle(){const n=(d.to||'').trim();$('who').textContent=n?n+(d.hon?' '+d.hon:'')+' へ':'あなたへ';hint('はがきに、そっと触れてください');$('end').hidden=$('tips').hidden=true;$('home').hidden=true;$('skip').hidden=true},
    notice(){hint('');setTimeout(()=>N.state==='notice'&&hint('羊が気づきました。もう一度どうぞ'),1300)},charge(){hint('');$('who').textContent=''},
    show(){$('skip').hidden=false},letter(){hint('');$('who').textContent='';$('skip').hidden=true;$('end').hidden=$('tips').hidden=false;$('home').hidden=preview&&!$('back').hidden&&N.pw<360;$('sr').textContent=[d.g,d.co,(d.to||'')+(d.hon||''),d.m,d.d,d.fco,d.from,d.ex].filter(Boolean).join('。')}});
  N.d=d;N.cp=N.cr=null;fit();N.go('idle');N.th=[];window.__card=N;
  if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}
  $('ld').classList.add('off');
}
// 立体表示ができない機種では、手紙だけを見せる
function plain(d){const c=$('cv');const n=document.createElement('canvas');n.id='cv';n.style.cssText='object-fit:contain;background:#17132f;padding:56px 12px 80px';c.replaceWith(n);drawLetter(d,n);$('ld').classList.add('off');$('end').hidden=false;$('again').hidden=true}
let omiT;function omikuji(){const f=FORTUNES[Math.random()*FORTUNES.length|0],o=$('omi');o.hidden=true;void o.offsetWidth;o.children[0].textContent=f[0];o.children[1].textContent=f[1];setTimeout(()=>{o.hidden=false;snd.play('pop')},420);clearTimeout(omiT);omiT=setTimeout(()=>o.hidden=true,5200)}
stage.addEventListener('pointermove',e=>{if(N&&N.pw){N.tx=(e.clientX/N.pw-.5)*2;N.ty=(e.clientY/N.phh-.5)*2}});
stage.addEventListener('click',e=>{if(!N||!N.L||e.target.closest('button'))return;snd.start();if(!$('omi').hidden){$('omi').hidden=true;return}if(N.tap(e.clientX,e.clientY)==='sheep'){N.bow();omikuji()}});
addEventListener('keydown',e=>{if(!stage.hidden&&(e.key==='Enter'||e.key===' ')&&e.target===document.body){e.preventDefault();snd.start();N&&N.tap(-1,-1)}});
$('snd').onclick=()=>{const v=!snd.on;snd.set(v);$('snd').textContent=v?'音 入':'音 切';$('snd').setAttribute('aria-pressed',v)};
$('skip').onclick=()=>N.skip();$('again').onclick=()=>{$('omi').hidden=true;N.cp=N.cr=null;snd.music('quiet');N.go('idle')};
$('back').onclick=()=>openMaker();$('reply').onclick=()=>{if(!preview&&received){S.to=received.from||'';S.co=received.fco||'';S.from=received.to||'';S.fco=received.co||'';S.hon='様';fill()}openMaker()};
document.addEventListener('visibilitychange',()=>snd.hush(document.hidden));
addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,120)});

// ── 作る ──
const S={rel:'client',to:'',hon:'様',co:'',g:'',m:'',d:DATES[0],from:'',fco:'',ex:'',v:1};let touched=false;
const F=['to','hon','co','g','m','from','fco','ex'];
const rel=()=>RELS.find(r=>r.id===S.rel)||RELS[0];
const chips=(id,a,on,cb)=>{const b=$(id);b.replaceChildren(...a.map(x=>{const e=document.createElement('button');e.type='button';e.textContent=x.n;e.setAttribute('aria-pressed',!!on(x));e.onclick=()=>{cb(x);fill()};return e}))};
function pickRel(r){const own=S.m&&!RELS.some(q=>q.m.some(m=>m[1]===S.m));S.rel=r.id;S.hon=r.hon;S.g=r.g;if(!own)S.m=r.m[0][1];say(own?'書き換えた文面はそのまま残しています。文例のボタンを押すと入れ替わります。':'')}
function say(t){$('msg').textContent=t||''}
function fill(){
  for(const k of F)if($(k).value!==S[k])$(k).value=S[k];
  chips('rels',RELS,r=>r.id===S.rel,pickRel);chips('greets',GREETS.map(g=>({n:g.t})),g=>g.n===S.g,g=>S.g=g.n);chips('tpls',rel().m.map(m=>({n:m[0],m:m[1]})),x=>x.m===S.m,x=>{S.m=x.m;say('')});
  chips('dates',DATES.map(d=>({n:d||'入れない',d})),x=>x.d===S.d,x=>S.d=x.d);chips('dirs',[{n:'たて書き',v:1},{n:'よこ書き',v:0}],x=>x.v===S.v,x=>S.v=x.v);upd()}
let pt;function upd(){
  $('onc').hidden=S.hon!=='御中';$('to').placeholder=S.hon==='御中'?'株式会社 山田商店':'山田 花子';$('mc').textContent=`${S.m.length}／200文字`;$('gnote').hidden=!(rel().formal&&GREETS.some(g=>g.short&&g.t===S.g));
  $('line').href='https://line.me/R/share?text='+encodeURIComponent((S.to?S.to+(S.hon||'')+'へ\n':'')+'年賀状をお届けします。はがきに、そっと触れてみてください。\n'+linkOf(card()));
  try{localStorage.setItem('nenga2027',JSON.stringify(S))}catch(e){}
  clearTimeout(pt);pt=setTimeout(()=>{const d=card(),f=()=>{$('vnote').hidden=!drawLetter(d,$('pv')).auto};f();loadFonts(d).then(f)},140)}
const card=()=>{const d={};for(const k of KEYS)d[k]=S[k];for(const k of['to','co','g','from','fco','ex'])d[k]=d[k].trim();d.m=d.m.replace(/\s+$/,'');return d};
$('hon').append(...HONS.map(h=>new Option(h||'なし',h)));
for(const k of F)$(k).addEventListener('input',()=>{S[k]=$(k).value;k==='g'||k==='m'?(clearTimeout(fill.t),fill.t=setTimeout(fill,250),upd()):upd()});
$('f').addEventListener('submit',e=>e.preventDefault());
function openMaker(){if(location.hash==='#mihon')history.replaceState(null,'','#make');run=false;snd.music('stop');cur=null;stage.hidden=true;maker.hidden=false;fill()}
const need=()=>false;
$('play').onclick=()=>{snd.start();snd.music('quiet');show(card(),true)};$('demo').onclick=()=>{snd.start();snd.music('quiet');show({...SAMPLE},true,true)};
$('line').onclick=e=>{if(need())e.preventDefault()};
$('copy').onclick=async()=>{if(need())return;const u=linkOf(card());$('url').value=u;try{await navigator.clipboard.writeText(u);say('リンクをコピーしました。メールやメッセージに貼り付けて送れます。')}catch(e){$('url').hidden=false;$('url').select();say('下のリンクを長押ししてコピーしてください。')}};
function route(){const d=decodeCard(location.hash);if(d){received=d;show(d)}else if(location.hash==='#mihon')show({...SAMPLE},true,true);else if(stage.hidden||!preview)openMaker()}
try{Object.assign(S,JSON.parse(localStorage.getItem('nenga2027')||'{}'))}catch(e){}
if(!S.m)pickRel(RELS[0]);
addEventListener('hashchange',route);route();
}
