{
const $=i=>document.getElementById(i),stage=$('stage'),maker=$('maker');
const snd=new Snd();let N=null,ready=null,run=false,preview=false,cur=null,last=0,received=null;
const claudeHost=/claude/.test(location.hostname);
const pageUrl=()=>PAGE_URL&&(claudeHost||!/^https?:/.test(location.protocol))?PAGE_URL:location.href.split('#')[0];
const linkOf=d=>pageUrl()+'#'+encodeCard(d);

// ── 年賀状を見る ──
function fit(){if(N){const r=stage.getBoundingClientRect();if(r.width){N.resize(r.width,r.height);place()}}}
function place(){if(!N||!N.L)return;const h=N.phh/2,L=N.L;$('who').style.top=Math.max(58,h*(1-(L.by+L.bs*1.24))-46)+'px';$('hint').style.top=Math.min(N.phh-40,h*(1-L.by)+22)+'px';$('sea').style.top=h*(1-(L.dy-L.ds*.62))+4+'px';const t=$('tips').style;if(L.over){t.left='14px';t.right='38%';t.textAlign='left';t.bottom=(N.isAfter?Math.max(76,h*(L.fy+1+L.fs*.30)-34):74)+'px'}else{t.left='calc(50% + 160px)';t.right='0';t.textAlign='center';t.bottom='10px'}}
function hint(s){$('hint').textContent=s;$('hint').classList.toggle('on',!!s)}
function loop(t){if(!run)return;requestAnimationFrame(loop);if(window.__manual)return;const d=Math.min(.05,(t-last)/1000||.016);last=t;N.step(d);N.render()}
function sea(v){const e=$('sea');e.classList.remove('on');if(v){e.textContent=v;e.className=v.length>1?'long':'';void e.offsetWidth;e.classList.add('on')}}
// 新年までの残り時間
const left=()=>{let m=Math.max(0,Math.ceil((NEWYEAR-Date.now())/6e4));const d=m/1440|0,h=m%1440/60|0;m%=60;return d?`あと${d}日と${h}時間`:h?`あと${h}時間${m}分`:`あと${m}分`};
function tick(){if(!N||stage.hidden)return;if(N.state==='idle')$('who').textContent=N.isAfter?'新しい年になりました':'新年まで '+(N.force===false&&Date.now()>=NEWYEAR?'あと少し':left());
  if(N.state==='letter')$('tips').innerHTML=N.isAfter?'<span>羊に触れると運勢、</span><span>手紙に触れると裏の絵</span>':`<span>新年まで ${left()}</span><br><span>年明けに羊へ替わります</span>`}
setInterval(tick,15000);
async function show(d,isPrev,isDemo,force){
  cur=d;preview=!!isPrev;maker.hidden=true;stage.hidden=false;scrollTo(0,0);$('ld').classList.remove('off');$('end').hidden=$('tips').hidden=true;$('omi').hidden=true;$('skip').hidden=true;$('back').hidden=!isPrev;hint('');$('who').textContent='';$('sr').textContent='';
  $('home').hidden=true;$('back').textContent=isDemo?'挨拶状を作る':'編集に戻る';$('reply').textContent=isDemo?'挨拶状を作る':isPrev?'編集に戻る':'お返しを送る';
  try{
    if(!N){N=new Toshikoshi($('cv'),snd);ready=N.load(p=>$('ld').style.setProperty('--p',p*100+'%'))}
    await Promise.all([ready,loadFonts(d)]);
  }catch(e){console.error(e);N=null;return plain(d)}
  if(cur!==d)return;
  Object.assign(N.on,{idle(){sea('');hint('鐘に、そっと触れてください');$('end').hidden=$('tips').hidden=true;$('home').hidden=true;$('skip').hidden=true;tick()},
    show(){hint('');$('who').textContent='';$('end').hidden=$('tips').hidden=true;$('skip').hidden=false},season(v){sea(v)},thanks(){sea(N.isAfter?'昨年は、ありがとう':'一年間、ありがとう');setTimeout(()=>sea(''),3000)},
    letter(){hint('');sea('');$('who').textContent='';$('skip').hidden=true;$('end').hidden=$('tips').hidden=false;$('home').hidden=preview&&N.pw<400;tick();const c=N.d;$('sr').textContent=[c.g,c.co,(c.to||'')+(c.hon||''),c.m,c.d,c.fco,c.from,c.ex].filter(Boolean).join('。')}});
  N.force=force==null?null:force;N.src=N.d=d;fit();N.go('idle');N.th=[];window.__card=N;
  if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}
  $('ld').classList.add('off');
}
// 立体表示ができない機種では、手紙だけを見せる
function plain(d){const c=$('cv');const n=document.createElement('canvas');n.id='cv';n.style.cssText='object-fit:contain;background:#17132f;padding:56px 12px 80px';c.replaceWith(n);drawLetter(d,n);$('ld').classList.add('off');$('end').hidden=false;$('again').hidden=true}
let omiT;function omikuji(){const f=N.isAfter?FORTUNES[Math.random()*FORTUNES.length|0]:['感謝','一年間おつかれさまでした。来年の運勢は、年が明けてからのお楽しみです'],o=$('omi');o.hidden=true;void o.offsetWidth;o.children[0].textContent=f[0];o.children[1].textContent=f[1];setTimeout(()=>{o.hidden=false;snd.play('pop')},420);clearTimeout(omiT);omiT=setTimeout(()=>o.hidden=true,5200)}
stage.addEventListener('pointermove',e=>{if(N&&N.pw){N.tx=(e.clientX/N.pw-.5)*2;N.ty=(e.clientY/N.phh-.5)*2}});
stage.addEventListener('click',e=>{if(!N||!N.L||e.target.closest('button'))return;snd.start();if(!$('omi').hidden){$('omi').hidden=true;return}if(N.tap(e.clientX,e.clientY)==='sheep'){N.bow();omikuji()}});
addEventListener('keydown',e=>{if(!stage.hidden&&(e.key==='Enter'||e.key===' ')&&e.target===document.body){e.preventDefault();snd.start();N&&N.tap(-1,-1)}});
$('snd').onclick=()=>{const v=!snd.on;snd.set(v);$('snd').textContent=v?'音 入':'音 切';$('snd').setAttribute('aria-pressed',v)};
$('skip').onclick=()=>N.skip();$('again').onclick=()=>{$('omi').hidden=true;snd.music('stop');N.go('idle')};
$('back').onclick=()=>openMaker();$('reply').onclick=()=>{if(!preview&&received){S.to=received.from||'';S.co=received.fco||'';S.from=received.to||'';S.fco=received.co||'';S.hon='様';fill()}openMaker()};
document.addEventListener('visibilitychange',()=>snd.hush(document.hidden));
addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,120)});

// ── 作る ──
const S={rel:'client',to:'',hon:'様',co:'',g:'',m:'',g2:'',m2:'',from:'',fco:'',ex:'',v:1};let side=0;
const F=['to','hon','co','g','m','g2','m2','from','fco','ex'];
const rel=()=>RELS.find(r=>r.id===S.rel)||RELS[0],preM=id=>PRE[id].slice(1);
const chips=(id,a,on,cb)=>{const b=$(id);b.replaceChildren(...a.map(x=>{const e=document.createElement('button');e.type='button';e.textContent=x.n;e.setAttribute('aria-pressed',!!on(x));e.onclick=()=>{cb(x);fill()};return e}))};
function pickRel(r){const o1=S.m&&!RELS.some(q=>preM(q.id).some(m=>m[1]===S.m)),o2=S.m2&&!RELS.some(q=>q.m.some(m=>m[1]===S.m2));S.rel=r.id;S.hon=r.hon;S.g=PRE[r.id][0];S.g2=r.g;if(!o1)S.m=PRE[r.id][1][1];if(!o2)S.m2=r.m[0][1];say(o1||o2?'書き換えた文面はそのまま残しています。文例のボタンを押すと入れ替わります。':'')}
function say(t){$('msg').textContent=t||''}
function fill(){
  for(const k of F)if($(k).value!==S[k])$(k).value=S[k];
  chips('rels',RELS,r=>r.id===S.rel,pickRel);chips('greets',PREG.map(g=>({n:g})),g=>g.n===S.g,g=>{S.g=g.n;side=0});chips('tpls',preM(S.rel).map(m=>({n:m[0],m:m[1]})),x=>x.m===S.m,x=>{S.m=x.m;side=0;say('')});
  chips('greets2',GREETS.map(g=>({n:g.t})),g=>g.n===S.g2,g=>{S.g2=g.n;side=1});chips('tpls2',rel().m.map(m=>({n:m[0],m:m[1]})),x=>x.m===S.m2,x=>{S.m2=x.m;side=1;say('')});
  chips('dirs',[{n:'たて書き',v:1},{n:'よこ書き',v:0}],x=>x.v===S.v,x=>S.v=x.v);upd()}
let pt;function upd(){
  $('onc').hidden=S.hon!=='御中';$('to').placeholder=S.hon==='御中'?'株式会社 山田商店':'山田 花子';$('mc').textContent=`${S.m.length}／200文字`;$('mc2').textContent=`${S.m2.length}／200文字`;$('gnote').hidden=!(rel().formal&&GREETS.some(g=>g.short&&g.t===S.g2));
  chips('sides',[{n:'年内に開いた時',v:0},{n:'年明けに開いた時',v:1}],x=>x.v===side,x=>side=x.v);$('play').textContent=side?'年明けの動きを確かめる':'年内の動きを確かめる';
  $('line').href='https://line.me/R/share?text='+encodeURIComponent((S.to?S.to+(S.hon||'')+'へ\n':'')+'年越しのご挨拶をお届けします。鐘に触れてみてください。年が明けてからもう一度開くと、羊年のご挨拶に変わります。\n'+linkOf(card()));
  try{localStorage.setItem('toshikoshi2027',JSON.stringify(S))}catch(e){}
  clearTimeout(pt);pt=setTimeout(()=>{const c=card(),d={...c,g:side?c.g2:c.g,m:side?c.m2:c.m,d:side?'令和九年 元旦':'令和八年 師走'},f=()=>{$('vnote').hidden=!drawLetter(d,$('pv')).auto};f();loadFonts(c).then(f)},140)}
const card=()=>{const d={};for(const k of KEYS)d[k]=S[k];for(const k of['to','co','g','g2','from','fco','ex'])d[k]=d[k].trim();for(const k of['m','m2'])d[k]=d[k].replace(/\s+$/,'');return d};
$('hon').append(...HONS.map(h=>new Option(h||'なし',h)));
for(const k of F)$(k).addEventListener('input',()=>{S[k]=$(k).value;if(k==='g'||k==='m')side=0;if(k==='g2'||k==='m2')side=1;/^[gm]/.test(k)?(clearTimeout(fill.t),fill.t=setTimeout(fill,250),upd()):upd()});
$('f').addEventListener('submit',e=>e.preventDefault());
function openMaker(){if(location.hash==='#mihon')history.replaceState(null,'','#make');run=false;snd.music('stop');cur=null;stage.hidden=true;maker.hidden=false;fill()}
const need=()=>{if(!S.from.trim()){say('あなたのお名前を入れると送れます。');$('from').focus();return true}};
$('play').onclick=()=>{snd.start();show(card(),true,false,!!side)};$('demo').onclick=()=>{snd.start();show({...SAMPLE},true,true,false)};$('demo2').onclick=()=>{snd.start();show({...SAMPLE},true,true,true)};
$('line').onclick=e=>{if(need())e.preventDefault()};
$('copy').onclick=async()=>{if(need())return;const u=linkOf(card());$('url').value=u;try{await navigator.clipboard.writeText(u);say('リンクをコピーしました。メールやメッセージに貼り付けて送れます。')}catch(e){$('url').hidden=false;$('url').select();say('下のリンクを長押ししてコピーしてください。')}};
function route(){const d=decodeCard(location.hash);if(d){received=d;show(d)}else if(location.hash==='#mihon')show({...SAMPLE},true,true);else if(stage.hidden||!preview)openMaker()}
try{Object.assign(S,JSON.parse(localStorage.getItem('toshikoshi2027')||'{}'))}catch(e){}
if(!S.m)pickRel(RELS[0]);
addEventListener('hashchange',route);route();
}
