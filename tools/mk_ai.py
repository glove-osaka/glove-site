# 家じまい123：「家じまいのAI道具」(/ai/) — 写真で量の目安・見積書の読み解き・家族会議の整理・思い出の声の記録
# 使い方：python3 tools/mk_ai.py
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'terms/index.html'), encoding='utf8').read()

TITLE = '家じまいのAI道具（無料）'
DESC = '家じまい123の無料のAI道具です。部屋の写真で片付けの量の目安、業者の見積書の読み解き、家族の考えの整理、親の思い出話の記録ができます。登録はいりません。金額の判断はせず、目安としてお使いください。'
s = s.replace('<title>利用規約・免責事項｜家じまい123（家じまい相談窓口）</title>', '<title>%s｜家じまい123（家じまい相談窓口）</title>' % TITLE)
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, s, count=1)
s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, s, count=1)
s = s.replace('<meta property="og:title" content="利用規約・免責事項｜家じまい123">', '<meta property="og:title" content="家じまいのAI道具｜家じまい123">')
s = s.replace('https://iejimai123.jp/terms/', 'https://iejimai123.jp/ai/')
s = s.replace('"name": "利用規約・免責事項"', '"name": "家じまいのAI道具"')
s = re.sub(r'("@type":"WebPage"[^}]*?"name":")[^"]*(")', r'\g<1>家じまいのAI道具｜家じまい123\2', s, count=1)

main = r'''<main id="main"><section class="ph"><picture><source srcset="../assets/head-1.webp" type="image/webp"><img class="bg" src="../assets/head-1.jpg" alt="障子越しに木の影が映る和室" fetchpriority="high" decoding="async"></picture><div class="wrap"><span class="emb lg"><svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="9" width="20" height="16" rx="4"/><path d="M16 4v5M11 16h.01M21 16h.01"/><path class="ac" d="M12 20c2.5 2 5.5 2 8 0"/></svg></span><div><nav aria-label="現在地"><ol class="crumbs"><li><a href="../">トップ</a></li><li aria-current="page">家じまいのAI道具</li></ol></nav><h1>家じまいのAI道具</h1><p>写真や文章から、AIが目安と整理をお手伝いします。無料・登録不要です。</p></div></div></section>
<div class="wrap doc" style="padding-block:40px 88px;max-width:900px">
<style>
.ai-tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;margin-bottom:20px}
.ai-tabs button{min-height:64px;border-radius:14px;border:2px solid #cfcabd;background:#fff;font-size:1.02rem;font-weight:700;cursor:pointer;padding:8px 10px;line-height:1.35;color:#24312b}
.ai-tabs button[aria-selected=true]{border-color:#2f6b4f;background:#2f6b4f;color:#fff}
.ai-tabs small{display:block;font-weight:400;font-size:.82rem;opacity:.85}
.ai-p{background:#fff;border:1px solid #d9d6cc;border-radius:14px;padding:20px}
.ai-p h2{margin:0 0 8px;font-size:1.25rem}
.ai-in{width:100%;box-sizing:border-box;font-size:1.05rem;padding:10px 12px;border:2px solid #cfcabd;border-radius:10px;min-height:48px;background:#fff}
textarea.ai-in{min-height:110px}
.ai-file{display:flex;align-items:center;justify-content:center;min-height:72px;border:2px dashed #2f6b4f;border-radius:14px;background:#f4faf6;font-weight:700;color:#1f4a36;cursor:pointer;position:relative;text-align:center;padding:8px}
.ai-file input{position:absolute;inset:0;opacity:0;cursor:pointer}
.ai-th{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.ai-th img{width:84px;height:84px;object-fit:cover;border-radius:10px;border:1px solid #ccc}
.ai-go{display:block;width:100%;min-height:56px;border:0;border-radius:14px;background:#2f6b4f;color:#fff;font-size:1.12rem;font-weight:700;cursor:pointer;margin-top:14px}
.ai-go:disabled{opacity:.55;cursor:wait}
.ai-btn{min-height:48px;border-radius:12px;border:2px solid #2f6b4f;background:#fff;color:#2f6b4f;font-weight:700;font-size:1rem;cursor:pointer;padding:0 14px}
.ai-note{font-size:.9rem;color:#5b5b55;margin:8px 0 0}
.ai-out{margin-top:16px;border:2px solid #2f6b4f;border-radius:14px;padding:16px;background:#f6fbf8}
.ai-out h3{margin:12px 0 4px;font-size:1.05rem}.ai-out h3:first-child{margin-top:0}
.ai-out ul{margin:0;padding-left:1.3em}.ai-big{font-size:1.25rem;font-weight:700}
.ai-err{color:#9a2018;font-weight:700;margin-top:10px}
.ai-ppl{display:grid;gap:10px}.ai-pp{border:1px solid #d9d6cc;border-radius:12px;padding:10px;background:#fafaf6}
.ai-tb{width:100%;border-collapse:collapse;font-size:.96rem}.ai-tb th,.ai-tb td{border:1px solid #d9d6cc;padding:6px 8px;text-align:left;vertical-align:top}.ai-tb th{background:#eef6f0}
.ai-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.ai-cta a{flex:1 1 200px;min-height:50px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:#2f6b4f;color:#fff;font-weight:700;text-decoration:none;text-align:center;padding:6px}
.ai-cta a.s{background:#fff;color:#2f6b4f;border:2px solid #2f6b4f}
.ai-rec{min-height:56px;border-radius:999px;border:0;background:#b3261e;color:#fff;font-weight:700;font-size:1.05rem;padding:0 22px;cursor:pointer}
.ai-rec[aria-pressed=true]{background:#5b5b55}
@media print{header,footer,.cta-band,.ph,.ai-tabs,.ai-form,.no-print,#iej-share-btn{display:none!important}.ai-p{border:0}}
</style>
<div class="ai-tabs" role="tablist" aria-label="AI道具を選ぶ">
<button type="button" role="tab" id="t-ryou" aria-controls="p-ryou" aria-selected="true">写真で量の目安<small>部屋の写真から</small></button>
<button type="button" role="tab" id="t-yomu" aria-controls="p-yomu" aria-selected="false">見積書の読み解き<small>ほかで取った見積書を</small></button>
<button type="button" role="tab" id="t-kaigi" aria-controls="p-kaigi" aria-selected="false">家族会議の整理<small>みんなの考えをまとめる</small></button>
<button type="button" role="tab" id="t-koe" aria-controls="p-koe" aria-selected="false">思い出の声の記録<small>親の話を文章に</small></button>
</div>

<section class="ai-p" id="p-ryou" role="tabpanel" aria-labelledby="t-ryou">
<h2>写真で、片付けの量の目安</h2><p>片付けたい部屋の写真を1〜4枚選ぶと、物の量と、作業する人数・日数の目安を出します。金額は出しません。</p>
<div class="ai-form"><label class="ai-file">写真を選ぶ（4枚まで）<input type="file" accept="image/*" multiple id="ryou-f"></label><div class="ai-th" id="ryou-th"></div>
<label class="ai-note" for="ryou-n" style="display:block;margin-top:12px;font-weight:700;color:#24312b">補足（なくても大丈夫です）</label><input class="ai-in" id="ryou-n" maxlength="200" placeholder="例：一戸建ての2階、6畳。ほかに4部屋あります。">
<button type="button" class="ai-go" id="ryou-go">目安を出す</button></div><div id="ryou-o"></div></section>

<section class="ai-p" id="p-yomu" role="tabpanel" aria-labelledby="t-yomu" hidden>
<h2>見積書の読み解き</h2><p>業者からもらった見積書の写真を選ぶと、項目を分かりやすく並べ、書かれていない点や、確かめるとよい質問を出します。高い・安いの判断はしません。</p>
<div class="ai-form"><label class="ai-file">見積書の写真を選ぶ（3枚まで）<input type="file" accept="image/*" multiple id="yomu-f"></label><div class="ai-th" id="yomu-th"></div>
<p class="ai-note">お名前や住所が写っている所は、紙を折るか、隠してから撮ってください。</p>
<button type="button" class="ai-go" id="yomu-go">読み解く</button></div><div id="yomu-o"></div></section>

<section class="ai-p" id="p-kaigi" role="tabpanel" aria-labelledby="t-kaigi" hidden>
<h2>家族会議の整理</h2><p>家族それぞれの考えを入れると、同じ点・分かれている点・話し合う順番を整理します。だれが正しいかは決めません。</p>
<div class="ai-form"><label for="kaigi-th" style="font-weight:700">話し合うこと</label><input class="ai-in" id="kaigi-th" maxlength="80" placeholder="例：母が施設に入ったあとの実家をどうするか">
<div class="ai-ppl" id="kaigi-pp" style="margin-top:12px"></div><p><button type="button" class="ai-btn" id="kaigi-add">家族を足す</button></p>
<p class="ai-note">それぞれの家族に、自分の考えを書いてもらって送ってもらい、ここに貼り付ける使い方もできます。</p>
<button type="button" class="ai-go" id="kaigi-go">整理する</button></div><div id="kaigi-o"></div></section>

<section class="ai-p" id="p-koe" role="tabpanel" aria-labelledby="t-koe" hidden>
<h2>思い出の声の記録</h2><p>親御さんに、家や品物の思い出を話してもらいます。話した言葉を文字にして、AIが読みやすい思い出の文章に整えます。</p>
<div class="ai-form"><label for="koe-who" style="font-weight:700">話す人</label><input class="ai-in" id="koe-who" maxlength="20" placeholder="例：母">
<p class="ai-note">話のきっかけの例：「この家を建てた時のこと」「いちばん思い出のある部屋」「この品物をもらった時のこと」</p>
<p style="margin-top:10px"><button type="button" class="ai-rec" id="koe-rec" aria-pressed="false">● 話す（声を文字にする）</button></p>
<p class="ai-note" id="koe-rs">声を文字にする機能は、お使いのブラウザのものを使います。使えない時は、下に文字で入れてください。</p>
<label for="koe-t" style="font-weight:700;display:block;margin-top:10px">話した内容</label><textarea class="ai-in" id="koe-t" maxlength="4000" placeholder="ここに文字が入ります。手で入れても大丈夫です。"></textarea>
<button type="button" class="ai-go" id="koe-go">思い出の文章に整える</button></div><div id="koe-o"></div></section>

<div class="ai-p no-print" style="margin-top:20px;background:#f6f4ee"><h2 style="font-size:1.05rem">この道具について</h2>
<p class="ai-note">写真と文章は、結果を出すために、AI（米国Anthropic社のClaude）で読み取ります。AIの答えは目安です。まちがうこともあるので、大事なことは家じまい123や専門家にご確認ください。お名前・住所・お金の額など、必要のない個人の情報は入れないでください。1つの端末から使える回数には、1日の上限があります。</p>
<div class="ai-cta"><a href="../contact/">家じまい123に相談する（無料）</a><a class="s" href="https://lin.ee/U8w26AP" target="_blank" rel="noopener">LINEで相談する</a></div></div>
<script>
(function(){
var $=function(i){return document.getElementById(i)},API='/api/ai.php';
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function li(a){a=Array.isArray(a)?a.filter(Boolean):[];return a.length?'<ul>'+a.map(function(x){return '<li>'+esc(typeof x==='string'?x:JSON.stringify(x))+'</li>'}).join('')+'</ul>':'<p class="ai-note">特にありません。</p>'}
var tabs=['ryou','yomu','kaigi','koe'];
function sel(k){tabs.forEach(function(t){$('t-'+t).setAttribute('aria-selected',String(t===k));$('p-'+t).hidden=t!==k});try{history.replaceState(null,'','#'+k)}catch(e){}}
tabs.forEach(function(t){$('t-'+t).addEventListener('click',function(){sel(t)})});
var h=(location.hash||'').slice(1);if(tabs.indexOf(h)>=0)sel(h);
var ERR={stop:'ただいまAIの道具がお休み中です。相談フォームかLINEから、お気軽にご相談ください。',rate:'今日はこの端末で使える回数の上限になりました。明日またお使いいただくか、相談フォームからご相談ください。',img:'写真を読み込めませんでした。別の写真でお試しください。',people:'2人以上の考えを入れてください。',text:'話した内容をもう少し入れてください（20文字以上）。'};
function err(o,code){$(o).innerHTML='<p class="ai-err">'+esc(ERR[code]||'うまくいきませんでした。時間をおいてもう一度お試しください。')+'</p><div class="ai-cta"><a href="../contact/">相談フォームを開く</a></div>'}
function call(body,o,btn,label,draw){var b=$(btn);b.disabled=true;b.textContent='AIが考えています…（30秒ほど）';$(o).innerHTML='';
 return Promise.race([fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json()}),new Promise(function(res){setTimeout(function(){res({ok:false,error:'time'})},60000)})])
 .then(function(j){if(!j||!j.ok)return err(o,j&&j.error);$(o).innerHTML='<div class="ai-out">'+draw(j.r||{})+'<p class="ai-note">AIの答えは目安です。</p><div class="ai-cta no-print"><a href="../contact/">この内容で相談する（無料）</a><button type="button" class="ai-btn" onclick="print()">印刷する</button></div></div>';try{if(window.gtag)gtag('event','ai_tool',{tool:body.act})}catch(e){}$(o).scrollIntoView({behavior:'smooth',block:'start'})})
 .catch(function(){err(o,'')}).then(function(){b.disabled=false;b.textContent=label})}
var PH={ryou:[],yomu:[]};
function shrink(file){return new Promise(function(res,rej){var r=new FileReader();r.onerror=rej;r.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var m=1280,w=im.width,h=im.height,s=Math.min(1,m/Math.max(w,h));var c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)})}
function pick(k,max){$(k+'-f').addEventListener('change',function(){var fs=[].slice.call(this.files||[]).slice(0,max);Promise.all(fs.map(shrink)).then(function(a){PH[k]=a;$(k+'-th').innerHTML=a.map(function(d,i){return '<img alt="選んだ写真 '+(i+1)+'" src="'+d+'">'}).join('')}).catch(function(){err(k+'-o','img')})})}
pick('ryou',4);pick('yomu',3);
$('ryou-go').addEventListener('click',function(){if(!PH.ryou.length){err('ryou-o','img');return}call({act:'ryou',imgs:PH.ryou,note:$('ryou-n').value},'ryou-o','ryou-go','目安を出す',function(r){
 return '<h3>物の量</h3><p class="ai-big">'+esc(r.ryou||'')+'</p><h3>作業の目安</h3><p>'+esc(r.hito||'')+'・'+esc(r.hi||'')+'</p><h3>写っている主な物</h3>'+li(r.mono)+'<h3>買取の対象になりそうな物</h3>'+li(r.kaitori)+'<h3>気をつける点</h3>'+li(r.chui)+(r.hitokoto?'<p style="margin-top:10px">'+esc(r.hitokoto)+'</p>':'')})});
$('yomu-go').addEventListener('click',function(){if(!PH.yomu.length){err('yomu-o','img');return}call({act:'yomu',imgs:PH.yomu},'yomu-o','yomu-go','読み解く',function(r){
 if(r.yometa===false)return '<p>見積書として読み取れませんでした。明るい所で、紙全体がまっすぐ写るように撮ってください。</p>';
 var k=Array.isArray(r.koumoku)?r.koumoku:[];return '<h3>書かれている項目</h3>'+(k.length?'<table class="ai-tb"><thead><tr><th>項目</th><th>書かれた金額</th><th>どんな作業か</th></tr></thead><tbody>'+k.map(function(x){return '<tr><td>'+esc(x.na)+'</td><td>'+esc(x.kin)+'</td><td>'+esc(x.setsumei)+'</td></tr>'}).join('')+'</tbody></table>':'<p class="ai-note">読み取れませんでした。</p>')+(r.gokei?'<p style="margin-top:8px"><b>書かれた合計：</b>'+esc(r.gokei)+'</p>':'')+'<h3>書かれていない・はっきりしない点</h3>'+li(r.nuke)+'<h3>業者に確かめるとよい質問</h3>'+li(r.kiku)+(r.hitokoto?'<p style="margin-top:10px">'+esc(r.hitokoto)+'</p>':'')+'<p class="ai-note">家じまい123では、ほかの業者の見積もりと比べることもできます。</p>'})});
function addP(n,t){var d=document.createElement('div');d.className='ai-pp';var i=$('kaigi-pp').children.length+1;d.innerHTML='<input class="ai-in" maxlength="20" placeholder="名前（例：長男）" aria-label="'+i+'人目の名前"><textarea class="ai-in" maxlength="600" style="margin-top:6px" placeholder="この人の考え・気持ち" aria-label="'+i+'人目の考え"></textarea>';$('kaigi-pp').appendChild(d);if(n)d.querySelector('input').value=n;if(t)d.querySelector('textarea').value=t}
addP();addP();$('kaigi-add').addEventListener('click',function(){if($('kaigi-pp').children.length<6)addP();else this.disabled=true});
$('kaigi-go').addEventListener('click',function(){var p=[].slice.call($('kaigi-pp').children).map(function(d){return {n:d.querySelector('input').value,t:d.querySelector('textarea').value}}).filter(function(x){return x.n.trim()&&x.t.trim()});if(p.length<2){err('kaigi-o','people');return}
 call({act:'kaigi',theme:$('kaigi-th').value,people:p},'kaigi-o','kaigi-go','整理する',function(r){var c=Array.isArray(r.chigau)?r.chigau:[];
 return '<h3>みんなが同じ考えの点</h3>'+li(r.onaji)+'<h3>考えが分かれている点</h3>'+(c.length?'<ul>'+c.map(function(x){return '<li><b>'+esc(x.ten)+'</b><br>'+esc(x.sorezore)+'</li>'}).join('')+'</ul>':'<p class="ai-note">特にありません。</p>')+'<h3>それぞれが大事にしている気持ち</h3>'+li(r.kimochi)+'<h3>話し合う順番の案</h3>'+(Array.isArray(r.junban)?'<ol>'+r.junban.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>':'')+'<h3>次の一歩</h3><p>'+esc(r.tsugi||'')+'</p>'+(r.senmonka?'<h3>専門家に聞くとよい点</h3><p>'+esc(r.senmonka)+'</p>':'')+'<p class="ai-note">家じまい123は、家族の話し合いに入って、間を取り持つこともできます。</p>'})});
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null,on=false;
if(!SR){$('koe-rec').hidden=true;$('koe-rs').textContent='このブラウザでは声を文字にする機能が使えません。話した内容を下に文字で入れてください（スマホのキーボードのマイクも使えます）。'}
$('koe-rec').addEventListener('click',function(){var b=this;if(on){rec&&rec.stop();return}try{rec=new SR();rec.lang='ja-JP';rec.continuous=true;rec.interimResults=false;var base=$('koe-t').value;
 rec.onresult=function(e){var t='';for(var i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)t+=e.results[i][0].transcript;if(t){base=(base?base+'\n':'')+t;$('koe-t').value=base.slice(0,4000)}};
 rec.onend=function(){on=false;b.setAttribute('aria-pressed','false');b.textContent='● 話す（声を文字にする）'};rec.onerror=function(){$('koe-rs').textContent='声を聞き取れませんでした。マイクの許可を確かめるか、文字で入れてください。'};
 rec.start();on=true;b.setAttribute('aria-pressed','true');b.textContent='■ 止める'}catch(x){$('koe-rs').textContent='声を文字にする機能を使えませんでした。文字で入れてください。'}});
$('koe-go').addEventListener('click',function(){var t=$('koe-t').value.trim();if(t.length<20){err('koe-o','text');return}call({act:'koe',who:$('koe-who').value,text:t},'koe-o','koe-go','思い出の文章に整える',function(r){
 return '<h3>'+esc(r.daimei||'思い出')+'</h3>'+(r.bashou?'<p class="ai-note">場所：'+esc(r.bashou)+'</p>':'')+'<div style="white-space:pre-line;line-height:1.9">'+esc(r.honbun||'')+'</div><h3>心に残る言葉</h3>'+li(r.kotoba)+'<h3>次に聞いてみるとよいこと</h3>'+li(r.shitsumon)+'<p class="ai-note">「印刷する」でPDFにして、家族で分けて残せます。思い出の品は「<a href="../omoide/">思い出の品の台帳</a>」にも残せます。</p>'})});
})();
</script>
</div></main>'''

i = s.find('<main'); j = s.find('</main>') + len('</main>')
s = s[:i] + main + s[j:]
os.makedirs(os.path.join(ROOT, 'ai'), exist_ok=True)
open(os.path.join(ROOT, 'ai/index.html'), 'w', encoding='utf8').write(s)
print('ok', len(s))
