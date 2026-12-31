# 家じまい123：「思い出の品の台帳」(/omoide/) — 品物を一覧にし、家族で「のこす・ゆずる・手ばなす」を付け合い、形見分け表を作る
# 使い方：python3 tools/mk_omoide.py
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'terms/index.html'), encoding='utf8').read()

TITLE = '思い出の品の台帳（のこす・ゆずる・手ばなす）'
DESC = '実家の思い出の品を一覧にして、家族それぞれが「のこす・ゆずる・手ばなす」の印を付け合える無料の台帳です。LINEで家族に回して意見を集め、形見分けの表を作れます。登録はいりません。'
s = s.replace('<title>利用規約・免責事項｜家じまい123（家じまい相談窓口）</title>', '<title>%s｜家じまい123（家じまい相談窓口）</title>' % TITLE)
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, s, count=1)
s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, s, count=1)
s = s.replace('<meta property="og:title" content="利用規約・免責事項｜家じまい123">', '<meta property="og:title" content="思い出の品の台帳｜家じまい123">')
s = s.replace('https://iejimai123.jp/terms/', 'https://iejimai123.jp/omoide/')
s = s.replace('"name": "利用規約・免責事項"', '"name": "思い出の品の台帳"')
s = re.sub(r'("@type":"WebPage"[^}]*?"name":")[^"]*(")', r'\g<1>思い出の品の台帳｜家じまい123\2', s, count=1)

main = r'''<main id="main"><section class="ph"><picture><source srcset="../assets/head-3.webp" type="image/webp"><img class="bg" src="../assets/head-3.jpg" alt="やわらかな光が差す障子と畳の和室" fetchpriority="high" decoding="async"></picture><div class="wrap"><span class="emb lg"><svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="22" height="15" rx="2"/><path d="M9 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path class="ac" d="M12 18l3 3 5-6"/></svg></span><div><nav aria-label="現在地"><ol class="crumbs"><li><a href="../">トップ</a></li><li aria-current="page">思い出の品の台帳</li></ol></nav><h1>思い出の品の台帳</h1><p>のこす・ゆずる・手ばなすを、家族で決めていく台帳です。</p></div></div></section>
<div class="wrap doc" style="padding-block:40px 88px;max-width:960px">
<style>
.om-box{background:#fff;border:1px solid #d9d6cc;border-radius:14px;padding:20px;margin-bottom:22px}
.om-box h2{margin:0 0 10px;font-size:1.2rem}
.om-in{width:100%;box-sizing:border-box;font-size:1.05rem;padding:10px 12px;border:2px solid #cfcabd;border-radius:10px;min-height:48px;background:#fff}
.om-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px}
.om-btn{min-height:50px;border-radius:12px;border:2px solid #2f6b4f;background:#fff;color:#2f6b4f;font-size:1.02rem;font-weight:700;cursor:pointer;padding:0 16px}
.om-btn.main{background:#2f6b4f;color:#fff}.om-btn.line{background:#06C755;border-color:#06C755;color:#fff}
.om-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.om-btns>*{flex:1 1 200px}
.om-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.om-it{border:1px solid #d9d6cc;border-radius:14px;padding:14px;background:#fff;display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start}
.om-ph{width:76px;height:76px;border-radius:10px;background:#f1eee6;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:.8rem;color:#777;text-align:center;cursor:pointer;position:relative}
.om-ph img{width:100%;height:100%;object-fit:cover}.om-ph input{position:absolute;inset:0;opacity:0;cursor:pointer}
.om-nm{font-weight:700;font-size:1.1rem}.om-sub{color:#5b5b55;font-size:.92rem}
.om-ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.om-ch button{min-height:44px;border-radius:999px;border:2px solid #cfcabd;background:#fafaf6;padding:0 14px;font-size:1rem;cursor:pointer}
.om-ch button[aria-pressed=true]{border-color:#2f6b4f;background:#2f6b4f;color:#fff}
.om-ch button.k[aria-pressed=true]{background:#2f6b4f}.om-ch button.y[aria-pressed=true]{background:#8a5a00;border-color:#8a5a00}.om-ch button.t[aria-pressed=true]{background:#5b5b55;border-color:#5b5b55}
.om-to{margin-top:8px}
.om-votes{margin-top:8px;font-size:.92rem;color:#3d3d38}
.om-votes b{display:inline-block;margin-right:6px}
.om-tag{display:inline-block;border-radius:999px;padding:1px 9px;font-size:.82rem;font-weight:700;margin:2px 4px 2px 0}
.om-tag.k{background:#e3f0e8;color:#1f4a36}.om-tag.y{background:#fff1d6;color:#7a4f00}.om-tag.t{background:#ecebe7;color:#3d3d38}.om-tag.w{background:#fde8e6;color:#9a2018}
.om-del{background:none;border:0;color:#9a2018;font-size:.9rem;cursor:pointer;min-height:40px;padding:0 4px}
.om-msg{background:#eef6f0;border:2px solid #2f6b4f;border-radius:12px;padding:14px;margin-bottom:16px}
.om-note{font-size:.9rem;color:#5b5b55;margin:8px 0 0}
table.om-tb{width:100%;border-collapse:collapse;font-size:.98rem}.om-tb th,.om-tb td{border:1px solid #d9d6cc;padding:8px;text-align:left;vertical-align:top}.om-tb th{background:#f6f4ee}
@media (max-width:600px){.om-tb thead{display:none}.om-tb tr{display:grid;border:1px solid #d9d6cc;margin-bottom:8px}.om-tb td{border:0;padding:4px 8px}.om-tb td::before{content:attr(data-l)'：';font-weight:700}}
@media print{header,footer,.cta-band,.ph,.no-print,#iej-share-btn{display:none!important}.om-box{border:0;padding:0}#om-table{display:block!important}}
</style>
<div class="om-box no-print"><h2>使い方</h2><ol style="margin:0;padding-left:1.4em"><li>あなたの名前を入れ、思い出の品を足していきます（写真は、この端末の中だけに残ります）。</li><li>それぞれの品に「のこす（自分がもらう）」「ゆずる（だれかへ）」「手ばなす」の印を付けます。</li><li>「家族に回す」でLINEに送ると、家族も自分の印を付けて送り返せます。届いた印は、自動でまとまります。</li><li>最後に「形見分けの表」を出して、印刷や話し合いに使います。</li></ol>
<p class="om-note">品物の名前や印は、家族に送るリンクの中に入ります。リンクを知っている人は読めるので、住所や暗証番号などは書かないでください。</p></div>
<div id="om-got" class="om-msg no-print" hidden></div>
<div class="om-box no-print"><label for="om-me" style="font-weight:700">あなたの名前（家族の中での呼び名で大丈夫です）</label><input class="om-in" id="om-me" placeholder="例：長女 花子" maxlength="20" style="margin-top:6px"></div>
<div class="om-box no-print"><h2>品物を足す</h2>
<div class="om-row"><input class="om-in" id="om-n" placeholder="品物の名前（例：父のカメラ）" maxlength="40"><input class="om-in" id="om-p" placeholder="ある場所（例：2階の和室）" maxlength="20"><input class="om-in" id="om-m" placeholder="ひとこと（例：形見として大事にしたい）" maxlength="60"></div>
<div class="om-btns"><button type="button" class="om-btn main" id="om-add">この品を足す</button></div>
<p class="om-note">よくある品の例：<span id="om-eg"></span></p></div>
<div class="om-box"><h2 id="om-cnt">品物の一覧</h2><ul class="om-list" id="om-list"></ul><p class="om-note" id="om-empty">まだ品物がありません。上の「品物を足す」から入れてください。</p></div>
<div class="om-box no-print"><h2>家族と進める</h2><div class="om-btns"><button type="button" class="om-btn line" id="om-line">家族に回す（LINEで送る）</button><button type="button" class="om-btn" id="om-copy">リンクをコピー</button><button type="button" class="om-btn main" id="om-show">形見分けの表を出す</button></div><p class="om-note" id="om-st" role="status"></p></div>
<div class="om-box" id="om-table" hidden><h2>形見分けの表</h2><p class="om-note" id="om-tsum"></p><div id="om-tbw"></div><div class="om-btns no-print"><button type="button" class="om-btn" id="om-print">印刷する・PDFにする</button><a class="om-btn main" href="../contact/" style="display:flex;align-items:center;justify-content:center;text-decoration:none">手ばなす品の片付け・買取を相談する（無料）</a></div>
<p class="om-note">「手ばなす」と決めた品は、売れるものは買い取り、ほかは片付けや供養の業者を、家じまい123が適正な価格でご紹介します。</p></div>
<div class="om-box no-print"><p class="om-note">台帳の中身は、この端末に自動で残ります。別の端末で続けるときは、「リンクをコピー」で自分あてに送ってください。<button type="button" class="om-del" id="om-clear">この端末の台帳を消す</button></p></div>
<script>
(function(){
var $=function(i){return document.getElementById(i)},KEY='iej-omoide-v1',C={k:'のこす',y:'ゆずる',t:'手ばなす'};
var S={me:'',items:[]},P={};
function load(){try{var j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&Array.isArray(j.items))S=j}catch(e){}try{P=JSON.parse(localStorage.getItem(KEY+'-ph')||'{}')||{}}catch(e){P={}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function saveP(){try{localStorage.setItem(KEY+'-ph',JSON.stringify(P))}catch(e){$('om-st').textContent='写真が多く、この端末に残しきれませんでした。'}}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function cl(t,n){return Array.from(String(t||'').replace(/[\u0000-\u001f\u007f]/g,' ')).slice(0,n).join('').trim()}
function id(){return Math.random().toString(36).slice(2,8)}
function me(){return cl($('om-me').value,20)||'わたし'}
var EG=['アルバム・写真','着物','時計','カメラ','食器','掛け軸・絵','仏壇・位牌','手紙・日記','人形','本・レコード','アクセサリー','家具'];
$('om-eg').innerHTML=EG.map(function(e){return '<button type="button" class="om-del" style="color:#2f6b4f" data-eg="'+esc(e)+'">'+esc(e)+'</button>'}).join('、');
$('om-eg').addEventListener('click',function(e){var b=e.target.closest('[data-eg]');if(b){$('om-n').value=b.dataset.eg;$('om-p').focus()}});
function render(){var L=$('om-list');$('om-empty').hidden=S.items.length>0;$('om-cnt').textContent='品物の一覧（'+S.items.length+'点）';var m=me();
 L.innerHTML=S.items.map(function(it){var my=(it.v||{})[m]||[];var vs=Object.keys(it.v||{}).filter(function(k){return k!==m&&it.v[k]&&it.v[k][0]});
  return '<li class="om-it" data-id="'+it.i+'"><label class="om-ph">'+(P[it.i]?'<img alt="" src="'+P[it.i]+'">':'写真を<br>入れる')+'<input type="file" accept="image/*" data-ph="'+it.i+'" aria-label="'+esc(it.n)+'の写真"></label><div><div class="om-nm">'+esc(it.n)+'</div><div class="om-sub">'+esc([it.p,it.m].filter(Boolean).join('／'))+'</div>'+
  '<div class="om-ch" role="group" aria-label="'+esc(m)+'さんの印">'+['k','y','t'].map(function(c){return '<button type="button" class="'+c+'" data-c="'+c+'" aria-pressed="'+(my[0]===c)+'">'+C[c]+'</button>'}).join('')+'</div>'+
  (my[0]==='y'?'<input class="om-in om-to" data-to="'+it.i+'" placeholder="だれへ？（例：孫の太郎へ）" maxlength="20" value="'+esc(my[1]||'')+'">':'')+
  (vs.length?'<div class="om-votes">家族の印：'+vs.map(function(k){var x=it.v[k];return '<span class="om-tag '+x[0]+'">'+esc(k)+'：'+C[x[0]]+(x[1]?'（'+esc(x[1])+'）':'')+'</span>'}).join('')+'</div>':'')+
  '<button type="button" class="om-del" data-del="'+it.i+'">この品を消す</button></div></li>'}).join('')}
$('om-me').addEventListener('input',function(){S.me=cl(this.value,20);save();render()});
$('om-add').addEventListener('click',function(){var n=cl($('om-n').value,40);if(!n){$('om-n').focus();return}if(S.items.length>=150){$('om-st').textContent='品物は150点までです。';return}
 S.items.push({i:id(),n:n,p:cl($('om-p').value,20),m:cl($('om-m').value,60),v:{}});['om-n','om-p','om-m'].forEach(function(i){$(i).value=''});save();render();$('om-n').focus()});
$('om-n').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();$('om-add').click()}});
$('om-list').addEventListener('click',function(e){var li=e.target.closest('.om-it');if(!li)return;var it=S.items.filter(function(x){return x.i===li.dataset.id})[0];if(!it)return;
 var b=e.target.closest('[data-c]');if(b){it.v=it.v||{};var cur=it.v[me()]||[];it.v[me()]=cur[0]===b.dataset.c?['']:[b.dataset.c,cur[1]||''];if(!it.v[me()][0])delete it.v[me()];save();render();return}
 var d=e.target.closest('[data-del]');if(d){if(!confirmDel(it))return;S.items=S.items.filter(function(x){return x!==it});delete P[it.i];saveP();save();render()}});
function confirmDel(it){var b=document.querySelector('[data-del="'+it.i+'"]');if(b.dataset.sure){return true}b.dataset.sure=1;b.textContent='もう一度押すと消えます';setTimeout(function(){if(b.isConnected){delete b.dataset.sure;b.textContent='この品を消す'}},4000);return false}
$('om-list').addEventListener('input',function(e){var t=e.target.closest('[data-to]');if(!t)return;var it=S.items.filter(function(x){return x.i===t.dataset.to})[0];if(it&&it.v[me()]){it.v[me()][1]=cl(t.value,20);save()}});
$('om-list').addEventListener('change',function(e){var f=e.target.closest('[data-ph]');if(!f||!f.files[0])return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas'),z=160,s=Math.min(im.width,im.height);c.width=c.height=z;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,z,z);P[f.dataset.ph]=c.toDataURL('image/jpeg',.7);saveP();render()};im.src=r.result};r.readAsDataURL(f.files[0])});
function b64(u8){var s='';u8.forEach(function(x){s+=String.fromCharCode(x)});return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function ub64(s){var t=atob(s.replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(t,function(c){return c.charCodeAt(0)})}
async function pack(){var j=JSON.stringify([1,me(),S.items.map(function(it){return [it.i,it.n,it.p,it.m,it.v||{}]})]);var u=new TextEncoder().encode(j);
 if(window.CompressionStream){var buf=await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();return 'z'+b64(new Uint8Array(buf))}return 'j'+b64(u)}
async function unpack(h){var k=h[0],d=ub64(h.slice(1));if(k==='z'){if(!window.DecompressionStream)throw 0;d=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}return JSON.parse(new TextDecoder().decode(d))}
async function link(){return 'https://iejimai123.jp/omoide/#o-'+await pack()}
async function shortUrl(u){try{var r=await Promise.race([fetch('/api/s.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({u:u,t:'思い出の品の台帳'})}).then(function(r){return r.json()}),new Promise(function(res){setTimeout(function(){res(null)},2500)})]);if(r&&r.ok&&r.url)return r.url}catch(e){}return u}
$('om-line').addEventListener('click',async function(){if(!S.items.length){$('om-st').textContent='先に品物を足してください。';return}var w=window.open('about:blank','_blank');var u=await shortUrl(await link());var t=me()+'より\n実家の思い出の品の台帳です。それぞれの品に「のこす・ゆずる・手ばなす」の印を付けて、送り返してください。\n'+u;var h='https://line.me/R/share?text='+encodeURIComponent(t);if(w)w.location.href=h;else location.href=h;try{if(window.gtag)gtag('event','omoide_share')}catch(e){}});
$('om-copy').addEventListener('click',async function(){var u=await shortUrl(await link());try{await navigator.clipboard.writeText(u);$('om-st').textContent='リンクをコピーしました。'}catch(e){$('om-st').textContent='コピーできませんでした。このリンクをお使いください：'+u}});
function table(){var m={k:[],y:[],t:[],w:[]};S.items.forEach(function(it){var vs=it.v||{},ks=Object.keys(vs).filter(function(k){return vs[k]&&vs[k][0]});var cs=ks.map(function(k){return vs[k][0]});var u=cs.filter(function(c,i){return cs.indexOf(c)===i});var nk=cs.filter(function(c){return c==='k'}).length;var g=!ks.length?'w':(u.length>1||nk>1)?'w':u[0];m[g].push({it:it,ks:ks,vs:vs})});
 var row=function(x,g){return '<tr><td data-l="品物">'+esc(x.it.n)+(x.it.p?'<br><span class="om-sub">'+esc(x.it.p)+'</span>':'')+'</td><td data-l="家族の印">'+(x.ks.length?x.ks.map(function(k){var v=x.vs[k];return '<span class="om-tag '+v[0]+'">'+esc(k)+'：'+C[v[0]]+(v[1]?'（'+esc(v[1])+'）':'')+'</span>'}).join(''):'まだ印がありません')+'</td><td data-l="ひとこと">'+esc(x.it.m)+'</td></tr>'};
 var sec=function(g,ti){return m[g].length?'<h3 style="margin:16px 0 6px">'+ti+'（'+m[g].length+'点）</h3><table class="om-tb"><thead><tr><th>品物</th><th>家族の印</th><th>ひとこと</th></tr></thead><tbody>'+m[g].map(function(x){return row(x,g)}).join('')+'</tbody></table>':''};
 $('om-tbw').innerHTML=sec('w','話し合いが必要な品（印が分かれている・2人以上が「のこす」・まだ印がない）')+sec('k','のこす品')+sec('y','ゆずる品')+sec('t','手ばなす品');
 $('om-tsum').textContent='全'+S.items.length+'点。話し合いが必要 '+m.w.length+'点／のこす '+m.k.length+'点／ゆずる '+m.y.length+'点／手ばなす '+m.t.length+'点。';$('om-table').hidden=false}
$('om-show').addEventListener('click',function(){table();$('om-table').scrollIntoView({behavior:'smooth'})});
$('om-print').addEventListener('click',function(){window.print()});
$('om-clear').addEventListener('click',function(){var b=this;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='もう一度押すと、この端末の台帳がすべて消えます';setTimeout(function(){delete b.dataset.sure;b.textContent='この端末の台帳を消す'},4000);return}S={me:S.me,items:[]};P={};save();saveP();render();b.textContent='消しました'});
async function got(){var h=location.hash;if(!/^#o-[zj][A-Za-z0-9_-]{4,}$/.test(h))return;var g=$('om-got');try{var a=await unpack(h.slice(3));if(!Array.isArray(a)||a[0]!==1||!Array.isArray(a[2]))throw 0;
 var from=cl(a[1],20)||'家族',n=0,add=0;a[2].slice(0,150).forEach(function(r){if(!Array.isArray(r))return;var iid=cl(r[0],8).replace(/[^a-z0-9]/g,'')||id(),it=S.items.filter(function(x){return x.i===iid})[0];
  if(!it){it={i:iid,n:cl(r[1],40),p:cl(r[2],20),m:cl(r[3],60),v:{}};if(!it.n)return;S.items.push(it);add++}var v=r[4]&&typeof r[4]==='object'?r[4]:{};Object.keys(v).slice(0,12).forEach(function(k){var nm=cl(k,20),x=v[k];if(!nm||!Array.isArray(x)||!C[x[0]])return;if(nm===me()&&it.v[nm])return;it.v[nm]=[x[0],cl(x[1],20)];n++})});
 save();g.innerHTML='<b>'+esc(from)+'さんから台帳が届きました。</b><br>新しい品 '+add+'点、印 '+n+'件をまとめました。あなたの名前を入れて印を付け、「家族に回す」で送り返してください。';g.hidden=false;history.replaceState(null,'',location.pathname)}catch(e){g.innerHTML='<b>リンクが途中で切れているため、台帳を読み込めませんでした。</b><br>送った方に、もう一度送ってもらってください。';g.hidden=false}}
load();$('om-me').value=S.me||'';got().then(render);render();addEventListener('hashchange',function(){got().then(render)});
})();
</script>
</div></main>'''

i = s.find('<main'); j = s.find('</main>') + len('</main>')
s = s[:i] + main + s[j:]
os.makedirs(os.path.join(ROOT, 'omoide'), exist_ok=True)
open(os.path.join(ROOT, 'omoide/index.html'), 'w', encoding='utf8').write(s)
print('ok', len(s))
