/* 手紙の表示・手紙を作る画面・共有 */
'use strict';
{
const $=id=>document.getElementById(id),C=NK.card={},LIM={s:20,r:20,m:300},AT=NK.YOU,YB=['さん','\u3000様','ちゃん','くん',''];let id=0,touch=false,made=false,did=false;
/* 文字として扱い、制御文字は取り除く。画面へは必ず textContent で入れる */
const clean=(s,n)=>[...String(s??'').replace(/\r\n?/g,'\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'')].slice(0,n).join(''),line=(s,n)=>clean(s,n).replace(/\n/g,' ').trim();
/* ── 短いリンク ──  よく使う字ほど短くつめる。この表は、送ったリンクを読むために使うので、変えないこと */
const TB=[..."\nい、。たてましなとすでのっにくもあうかれがりはんこおだ日らきをさるへえつ大け ちよそわごせ思どめ言気人ねばょ話好時年一切手紙ゃ「」会見笑出事間心度夫伝感何今母謝生父後じげ分丈当ざ新10自ひ元やゆず聞ほ毎少顔返本祝ス所覚ふろぁぃぅぇぉゅぎぐぜぞぢづびぶべぼぱぴぷぺぽぬみむーアイウエオカキクケコサシセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンッャュョガギグゲゴザジズゼゾダデドバビブベボパピプペポ　！？…・23456789子美恵太郎山田中村井小林木藤佐高橋伊渡辺加松清水口斉池原岡森石川和裕健二三智明久幸博真由紀香奈優翔花陽菜結愛直樹浩正記念助空前頃楽体場過仲歩誕婚卒業入学同理急長葉迷昔来宝物変友頼々礼願職働休舞門st朝次強食考声無帰道困守面向照地方多忘連絡浮持世進力支仕客様未届応援私僕俺君行飲家族晩夜昼春夏"],IX=new Map(TB.map((c,i)=>[c,i])),A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const W=()=>{let b='';return{n:(v,k)=>{b+=v.toString(2).padStart(k,'0')},t(s){for(const c of s){const i=IX.get(c),u=c.codePointAt(0);if(i<15)b+='0'+(i+1).toString(2).padStart(4,'0');else if(i<47)b+='10'+(i-15).toString(2).padStart(5,'0');else if(i<111)b+='110'+(i-47).toString(2).padStart(6,'0');else if(i!==undefined)b+='1110'+(i-111).toString(2).padStart(8,'0');else if(u<65536)b+='11110'+u.toString(2).padStart(16,'0');else b+='11111'+(u-65536).toString(2).padStart(20,'0')}b+='00000'},out(){b=b.replace(/(00000)+$/,'');while(b.length%6||b.length<18)b+='0';return b.replace(/.{6}/g,x=>A64[parseInt(x,2)])}}};
const R=s=>{let b='';for(const c of s){const i=A64.indexOf(c);if(i<0)throw 0;b+=i.toString(2).padStart(6,'0')}let p=0;const n=k=>{const v=parseInt(b.slice(p,p+k).padEnd(k,'0'),2);p+=k;return v};return{n,t(){let o='';while(p<b.length){if(!n(1)){const v=n(4);if(!v)break;o+=TB[v-1]}else if(!n(1))o+=TB[15+n(5)];else if(!n(1))o+=TB[47+n(6)];else if(!n(1))o+=TB[111+n(8)];else if(!n(1))o+=String.fromCharCode(n(16));else o+=String.fromCodePoint(Math.min(1114111,65536+n(20)))}return o}}};
const int=(v,n,d)=>Number.isInteger(+v)&&+v>=0&&+v<n?+v:d;
/* t用件 v文章の番号（2=自分で書いた） k送り主の前世の番号（選んだ時だけ） h呼び方 w1=みんなに送る r相手の名前 s自分の名前 a書きたし m自分で書いた文章 */
const norm=o=>{const w=o.w?1:0,m=clean(o.m,LIM.m).trim();let t=int(o.t,AT.length,0),v=int(o.v,3,0);if(v===2&&!m)v=0;if(w&&v<2&&!AT[t].p)t=0;return{t,v,h:int(o.h,YB.length,0),w,r:w?'':line(o.r,LIM.r),s:line(o.s,LIM.s),a:clean(o.a,LIM.m).trim(),m:v===2?m:'',k:/^(\d|1\d|2[0-3])$/.test(line(o.k,2))?line(o.k,2):''}};
const pack=C.pack=d=>{const w=W();w.n(d.t,6);w.n(d.v,2);w.n(d.h,3);w.n(d.w,1);w.t(d.r);w.t(d.s);w.t(d.a);w.t(d.m);w.t(d.k);return w.out()},unpack=C.unpack=x=>{const r=R(x),d={t:r.n(6),v:r.n(2),h:r.n(3),w:r.n(1)};d.r=r.t();d.s=r.t();d.a=r.t();d.m=r.t();d.k=r.t();return norm(d)};
C.data=norm({});C.made=false;C.sig='';
/* 呼び方。名前の終わりに敬称があれば、足さない */
const yobi=(r,h)=>/(様|さま|さん|ちゃん|くん|君|先生|殿|たん|ママ|パパ)$/.test(r)?r:r+YB[h];C.honor=s=>yobi(s,C.data.h);
C.minna=()=>C.made&&!!C.data.w;C.from=()=>C.data.s||(C.made?NK.CONFIG.WATASHI:NK.CONFIG.FROM);
/* 配役の種。同じカードなら、だれが開いても同じ配役になる */
C.seed=()=>{let h=7;for(const x of C.sig||'')h=(h*31+x.charCodeAt(0))>>>0;return C.made?h%2147483000:0};
C.read=()=>{const m=location.hash.match(/^#2([\w-]{3,4000})$/);if(m)try{C.data=unpack(m[1]);C.made=true;let h=5381;for(const c of m[1])h=(h*33^c.charCodeAt(0))>>>0;C.sig=h.toString(36)}catch(e){C.data=norm({})}};
/* 文：定型文か自由な文章＋書きたし */
const bun=C.bun=(d,na)=>{const nm=d.r?yobi(d.r,d.h).replace(/\s/g,''):NK.CONFIG.ANATA,L=d.w&&AT[d.t].p||AT[d.t].m;return[d.v===2?d.m:L[d.v],na?'':d.a].filter(Boolean).join('\n\n').replace(/\{r\}/g,()=>nm)},midashi=d=>d.v===2?'':AT[d.t].h;
const fill=p=>{const d=C.data;p.replaceChildren();const add=(k,t)=>{const e=document.createElement('p');e.className=k+' wait';e.textContent=t;p.append(e)},ls=s=>{for(const l of s.split('\n'))add(l?'l':'l sp',l||'\u3000')},to=d.r?yobi(d.r,d.h)+(d.h===1&&!/(さん|ちゃん|くん|君)$/.test(d.r)?'':'へ'):C.minna()?'みなさまへ':'前世の忘れものを 受け取った、あなたへ';add('to',to);add('big',NK.BIG);
  if(C.made){ls(NK.MAE);add('sep','＊　＊　＊');const h=midashi(d);if(h)add('mid',h);ls(bun(d));add('from',C.from()+'より');add('ps',NK.LAST+'\n\n'+NK.PS)}else{ls(NK.STD);add('from',C.from());add('ps',NK.PS)}return to};
/* 手紙：便せんが下から上がり、1行ずつ 文字が出る。読み終わると f を呼ぶ */
C.tegami=async(f,label)=>{const me=++id,ok=()=>me===id,L=$('letter'),W=NK.wait,sfx=NK.audio.sfx,b=$('pbox');touch=false;fill($('paper'));$('lgo').textContent=label||'つづきを見る';$('lgo').onclick=()=>{if(!ok())return;id++;L.hidden=true;sfx('paper');f()};L.className='';L.hidden=false;b.scrollTop=0;sfx('paper');await W(.06);L.className='on';await W(1.0);
  for(const e of [...$('paper').children]){if(!ok())return;const h=k=>e.classList.contains(k);if(h('ps')||h('mid')){await W(h('ps')?1.1:.5);sfx('chime')}e.classList.remove('wait');const over=e.offsetTop+e.offsetHeight-b.clientHeight*.80;if(over>b.scrollTop&&!touch)b.scrollTo({top:over,behavior:NK.calm?'auto':'smooth'});await W(h('sp')?.16:h('big')||h('mid')?.9:.6)}};
/* ── 作る画面 ── */
let D={t:0,v:0,h:0,w:0};
const form=()=>norm({...D,k:$('neko1').checked&&NK.story.id>=0?String(NK.story.id):'',r:D.w?'':$('fr').value,s:$('fs').value,a:$('fa').value,m:$('fm').value}),link=d=>NK.CONFIG.PAGE_URL+'#2'+pack(d);
const msg=d=>(d.w?'みなさまへ\n':d.r?yobi(d.r,d.h).replace('\u3000','')+'へ\n':'')+'「前世の、忘れもの」を見つけました。\n猫が、前世の仕事と忘れものを調べてくれます。\n'+(d.k?'わたしの前世は「'+NK.MAE_DATA[+d.k].n+'」でした。ふたりの関係も出ます。':d.w?'みなさまの前世は、何でしょうか。':'前世は、何の仕事だったかな？')+(d.s?'\n（'+d.s+'より）':'');
const upd=()=>{const d=form(),u=link(d),ji=D.v===2,q={...d,v:ji?0:D.v};$('bbt').textContent=bun(q,1);$('bh').textContent=midashi(q);$('bbox').hidden=ji;$('tei').textContent=ji?'自由に直せます。このまま送れます。':'定型文です。このまま送れます。直しても送れます。';$('jbox').hidden=!ji;$('md1').setAttribute('aria-checked',!ji);$('md2').setAttribute('aria-checked',ji);for(const[a,b]of[['cnt','fm'],['cna','fa']])$(a).textContent=[...$(b).value].length+' / '+LIM.m;
  for(const[a,v]of[['types',d.t]])for(const b of $(a).children)b.setAttribute('aria-checked',+b.dataset.i===v);for(const b of $('types').children)b.hidden=!!D.w&&!AT[b.dataset.i].p;$('fh').value=D.h;$('wd1').setAttribute('aria-checked',!D.w);$('wd2').setAttribute('aria-checked',!!D.w);$('aite').hidden=!!D.w;$('minna').hidden=!D.w;$('namaeE').textContent=D.w?'入れなくても送れます':'なくても送れます';$('fs').placeholder='なければ「ないしょ」';if(d.s)$('fse').textContent='';
  $('matome').textContent=(d.w?'みなさま':d.r?yobi(d.r,d.h).replace('\u3000',''):NK.CONFIG.ANATA)+'へ　'+(d.s||'ないしょ')+'より';$('url').value=u;const ln='https://line.me/R/share?text='+encodeURIComponent(msg(d)+'\n'+u),ml='mailto:?subject='+encodeURIComponent('「前世の、忘れもの」のおさそい')+'&body='+encodeURIComponent(msg(d)+'\n\n'+u);for(const i of['bline','bline2'])$(i).href=ln;for(const i of['bmail','bmail2'])$(i).href=ml;$('st').textContent='';
  try{sessionStorage.setItem('mae-form',JSON.stringify({...D,r:$('fr').value,s:$('fs').value,a:$('fa').value,m:$('fm').value}))}catch(e){}};
const need=()=>true;
C.openForm=()=>{$('form').hidden=false;$('nekoB').hidden=!(NK.story.id>=0);$('form').scrollTop=0;if(!made){made=true;let v={};try{v=JSON.parse(sessionStorage.getItem('mae-form')||'{}')||{}}catch(e){}D={w:v.w?1:0,t:int(v.t,AT.length,0),v:int(v.v,3,0),h:int(v.h,YB.length,0)};for(const[a,b]of[['fr','r'],['fs','s'],['fa','a'],['fm','m']])$(a).value=typeof v[b]==='string'?v[b]:''}upd()};
/* 部品がそろったら、手紙を見るボタンを使えるようにする */
C.ready=()=>{for(const i of['bmi','bmi2','btry'])$(i).disabled=false};
C.init=()=>{if(did)return;did=true;C.read();const chip=(box,L,f)=>L.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.i=i;b.textContent=q.n;b.onclick=()=>{f(i);upd()};box.append(b)});
 const wd=w=>()=>{if(D.v===2&&$('fm').value===jibun.t)D.v=0;/* 直していない定型文は、送り方に合わせて入れかえる */D.w=w;if(w&&!AT[D.t].p)D.t=0;$('fse').textContent='';upd()};$('wd1').onclick=wd(0);$('wd2').onclick=wd(1);chip($('types'),AT,i=>{D.t=i;if(D.v<2)D.v=0});$('fh').onchange=()=>{D.h=+$('fh').value};
 $('bka').onclick=()=>{D.v=D.v?0:1;upd()};const jibun=t=>{if(t!==undefined&&(!$('fm').value.trim()||$('fm').value===jibun.t)){$('fm').value=t;jibun.t=t}D.v=2;upd();$('fm').focus()};$('bnao').onclick=()=>jibun(bun({...form(),v:D.v},1));$('md1').onclick=()=>{if(D.v===2)D.v=0;upd()};$('md2').onclick=()=>jibun();
 $('form').addEventListener('input',upd);$('form').addEventListener('change',upd);$('form').addEventListener('submit',e=>e.preventDefault());$('fx').onclick=()=>$('form').hidden=true;for(const i of['bline','bline2','bmail','bmail2'])$(i).onclick=e=>{if(!need())e.preventDefault()};
 $('bcopy').onclick=async()=>{if(!need())return;const u=$('url');let ok=true;try{await navigator.clipboard.writeText(u.value)}catch(e){u.focus();u.select();u.setSelectionRange(0,9999);try{ok=document.execCommand('copy')}catch(_){ok=false}}$('st').textContent=ok?'リンクをコピーしました。貼り付けて送れます。':'コピーできませんでした。下のリンクを長押しして、コピーしてください。'};
 if(navigator.share)$('bshare').onclick=async()=>{if(!need())return;try{await navigator.share({title:'前世の、忘れもの',text:msg(form()),url:$('url').value})}catch(e){if(e.name!=='AbortError')$('st').textContent='共有を開けませんでした。「リンクをコピー」をお使いください。'}};else $('bshare').hidden=true;
 const go=f=>()=>{if(!need())return;C.data=form();C.made=true;$('form').hidden=true;NK.audio.unlock();f()};$('btry').onclick=go(()=>{NK.story.yonda=0;NK.story.start()});$('bmi').onclick=$('bmi2').onclick=go(()=>C.tegami(()=>C.openForm(),'作る画面に もどる'));
 $('koko').hidden=location.hostname===new URL(NK.CONFIG.PAGE_URL).hostname;$('pbox').addEventListener('pointerdown',()=>touch=true);addEventListener('hashchange',()=>location.reload())};
}
