/* 手紙・送る画面・リンク */
'use strict';
{
const t=NK.t,$=id=>document.getElementById(id),C=NK.card={},LIM={s:20,r:20,m:300},AT=NK.YOU,YB=['さん','\u3000様','ちゃん','くん',''];let made=false;
/* 文字として扱い、制御文字は取り除く。画面へは必ず textContent で入れる */
const clean=(s,n)=>[...String(s??'').replace(/\r\n?/g,'\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'')].slice(0,n).join(''),line=(s,n)=>clean(s,n).replace(/\n/g,' ').trim();
/* ── 短いリンク ──  よく使う字ほど短くつめる。この表は、送ったリンクを読むために使うので、変えないこと */
const TB=[..."\nい、。たてましなとすでのっにくもあうかれがりはんこおだ日らきをさるへえつ大け ちよそわごせ思どめ言気人ねばょ話好時年一切手紙ゃ「」会見笑出事間心度夫伝感何今母謝生父後じげ分丈当ざ新10自ひ元やゆず聞ほ毎少顔返本祝ス所覚ふろぁぃぅぇぉゅぎぐぜぞぢづびぶべぼぱぴぷぺぽぬみむーアイウエオカキクケコサシセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンッャュョガギグゲゴザジズゼゾダデドバビブベボパピプペポ　！？…・23456789子美恵太郎山田中村井小林木藤佐高橋伊渡辺加松清水口斉池原岡森石川和裕健二三智明久幸博真由紀香奈優翔花陽菜結愛直樹浩正記念助空前頃楽体場過仲歩誕婚卒業入学同理急長葉迷昔来宝物変友頼々礼願職働休舞門st朝次強食考声無帰道困守面向照地方多忘連絡浮持世進力支仕客様未届応援私僕俺君行飲家族晩夜昼春夏"],IX=new Map(TB.map((c,i)=>[c,i])),A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const W=()=>{let b='';return{n:(v,k)=>{b+=v.toString(2).padStart(k,'0')},t(s){for(const c of s){const i=IX.get(c),u=c.codePointAt(0);if(i<15)b+='0'+(i+1).toString(2).padStart(4,'0');else if(i<47)b+='10'+(i-15).toString(2).padStart(5,'0');else if(i<111)b+='110'+(i-47).toString(2).padStart(6,'0');else if(i!==undefined)b+='1110'+(i-111).toString(2).padStart(8,'0');else if(u<65536)b+='11110'+u.toString(2).padStart(16,'0');else b+='11111'+(u-65536).toString(2).padStart(20,'0')}b+='00000'},out(){b=b.replace(/(00000)+$/,'');while(b.length%6||b.length<18)b+='0';return b.replace(/.{6}/g,x=>A64[parseInt(x,2)])}}};
const R=s=>{let b='';for(const c of s){const i=A64.indexOf(c);if(i<0)throw 0;b+=i.toString(2).padStart(6,'0')}let p=0;const n=k=>{const v=parseInt(b.slice(p,p+k).padEnd(k,'0'),2);p+=k;return v};return{n,t(){let o='';while(p<b.length){if(!n(1)){const v=n(4);if(!v)break;o+=TB[v-1]}else if(!n(1))o+=TB[15+n(5)];else if(!n(1))o+=TB[47+n(6)];else if(!n(1))o+=TB[111+n(8)];else if(!n(1))o+=String.fromCharCode(n(16));else o+=String.fromCodePoint(Math.min(1114111,65536+n(20)))}return o}}};
const int=(v,n,d)=>Number.isInteger(+v)&&+v>=0&&+v<n?+v:d;
/* t用件 v（2=自分で書いた） h呼び方 w1=みんなに送る r相手 s自分 a書きたし m自分の文章。並びは、ほかのカードと同じ */
const norm=o=>{const w=o.w?1:0,m=clean(o.m,LIM.m).trim();let t=int(o.t,AT.length,0),v=+o.v===2&&m?2:0;if(w&&!v&&!AT[t].p)t=3;return{t,v,h:int(o.h,YB.length,0),w,r:w?'':line(o.r,LIM.r),s:line(o.s,LIM.s),a:'',m:v===2?m:''}};
const pack=C.pack=d=>{const w=W();w.n(d.t,6);w.n(d.v,2);w.n(0,4);w.n(d.h,3);w.n(d.w,1);w.t(d.r);w.t(d.s);w.t(d.a);w.t(d.m);return w.out()},unpack=C.unpack=x=>{const r=R(x),d={t:r.n(6),v:r.n(2),o:r.n(4),h:r.n(3),w:r.n(1)};d.r=r.t();d.s=r.t();d.a=r.t();d.m=r.t();return norm(d)};
C.data=norm({});C.made=false;C.sig='';
const yobi=(r,h)=>NK.lang!=='ja'?r:/(様|さま|さん|ちゃん|くん|君|先生|殿|たん|ママ|パパ|組)$/.test(r)?r:r+YB[h];C.honor=s=>yobi(s,C.data.h);
C.minna=()=>C.made&&!!C.data.w;
C.read=()=>{const m=location.hash.match(/^#2([\w-]{3,4000})$/);if(m)try{C.data=unpack(m[1]);C.made=true;let h=5381;for(const c of m[1])h=(h*33^c.charCodeAt(0))>>>0;C.sig=h.toString(36)}catch(e){C.data=norm({})}};
const bun=d=>{const nm=d.r?(NK.lang==='ja'?yobi(d.r,d.h).replace(/\s/g,''):d.r):t('あなた');return(d.v===2?d.m:t(d.w&&AT[d.t].p||AT[d.t].m)).replace(/\{r\}/g,()=>nm)};
const ate=d=>t('{na}へ',{na:d.r?yobi(d.r,d.h):d.w?t('みなさま'):t('あなた')}),yori=d=>t('{na}より',{na:d.s||t('ないしょ')});
/* 物語のあとに出る手紙 */
C.letter=()=>new Promise(r=>{const d=C.data;$('ltT').textContent=ate(d);let b=bun(d);if(!d.v&&(NK.lang==='ja'||AT[d.t].m.startsWith('{r}へ')))b=b.replace(NK.lang==='ja'?/^[^\n]*へ\n\n/:/^[^\n]*\n\n/,'');$('ltB').textContent=b;$('ltF').textContent=yori(d);NK.audio.sfx('paper');$('letter').scrollTop=0;$('letter').hidden=false;$('ltOK').onclick=()=>{NK.audio.sfx('tick',5);$('letter').hidden=true;r()}});
/* ── 作る画面 ── */
let D={t:0,v:0,h:0,w:0},auto='';
const form=()=>norm({...D,v:$('fm').value.trim()===bun(norm({...D,v:0,r:$('fr').value})).trim()?0:2,r:D.w?'':$('fr').value,s:$('fs').value,m:$('fm').value}),link=d=>NK.CONFIG.PAGE_URL+'#2'+pack(d);
const msg=d=>(d.w||d.r?ate(d)+'\n':'')+t('24匹の猫が演じる、\nさわって読む動く絵本です。')+'\n'+t(NK.EP.title)+(d.s?'\n'+yori(d):'');
/* 直していない定型文は、名前や用件に合わせて入れかえる */
const fillT=()=>{const t=bun(norm({...D,v:0,r:D.w?'':$('fr').value}));if(!$('fm').value.trim()||$('fm').value===auto){$('fm').value=t;auto=t}};
const upd=()=>{fillT();const d=form(),u=link(d);for(const b of $('types').children){b.setAttribute('aria-checked',+b.dataset.i===D.t);b.hidden=!!D.w&&!AT[b.dataset.i].p}$('fh').value=D.h;$('wd1').setAttribute('aria-checked',!D.w);$('wd2').setAttribute('aria-checked',!!D.w);$('aite').hidden=!!D.w;$('minna').hidden=!D.w;$('cnt').textContent=[...$('fm').value].length+' / '+LIM.m;$('modosu').hidden=$('fm').value===auto;
  $('matome').textContent=ate(d)+'　／　'+yori(d);$('url').value=u;$('bline').href='https://line.me/R/share?text='+encodeURIComponent(msg(d)+'\n'+u);$('bmail').href='mailto:?subject='+encodeURIComponent(t('えほんが とどきました'))+'&body='+encodeURIComponent(msg(d)+'\n\n'+u);$('st').textContent='';
  try{sessionStorage.setItem('eh-form',JSON.stringify({...D,r:$('fr').value,s:$('fs').value,m:$('fm').value===auto?'':$('fm').value}))}catch(e){}};
C.kotoba=()=>{for(const b of $('types').children)b.textContent=t(AT[b.dataset.i].n);if(made)upd()};
C.openForm=()=>{$('form').hidden=false;$('form').scrollTop=0;if(!made){made=true;let v={};try{v=JSON.parse(sessionStorage.getItem('eh-form')||'{}')||{}}catch(e){}D={w:v.w?1:0,t:int(v.t,AT.length,0),v:0,h:int(v.h,YB.length,0)};for(const[a,b]of[['fr','r'],['fs','s'],['fm','m']])$(a).value=typeof v[b]==='string'?v[b]:''}upd()};
C.init=()=>{C.read();AT.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.i=i;b.textContent=t(q.n);b.onclick=()=>{D.t=i;upd()};$('types').append(b)});
 const wd=w=>()=>{D.w=w;if(w&&!AT[D.t].p)D.t=3;upd()};$('wd1').onclick=wd(0);$('wd2').onclick=wd(1);$('fh').oninput=$('fh').onchange=()=>{D.h=+$('fh').value;upd()};$('modosu').onclick=()=>{$('fm').value='';upd()};
 $('form').addEventListener('input',e=>{if(e.target.id!=='url'){if(e.target.id==='fm'&&!$('fm').value){$('cnt').textContent='0 / '+LIM.m;return}upd()}});$('form').addEventListener('submit',e=>e.preventDefault());$('fx').onclick=()=>$('form').hidden=true;
 $('bcopy').onclick=async()=>{const u=$('url');let ok=true;try{await navigator.clipboard.writeText(u.value)}catch(e){u.focus();u.select();u.setSelectionRange(0,9999);try{ok=document.execCommand('copy')}catch(_){ok=false}}$('st').textContent=ok?t('リンクをコピーしました。貼り付けて送れます。'):t('コピーできませんでした。下のリンクを長押しして、コピーしてください。')};
 $('btry').onclick=()=>{C.data=form();C.made=true;C.sig='try';$('form').hidden=true;NK.audio.unlock();NK.story.cover()};
 $('koko').hidden=location.hostname===new URL(NK.CONFIG.PAGE_URL).hostname;addEventListener('hashchange',()=>location.reload())};
}
