# 家じまい123：「手続きのしおり」(/tetsuzuki/) を、利用規約ページの外枠（ヘッダー・フッター）を使って作る
# 使い方：python3 tools/mk_tetsuzuki.py
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'terms/index.html'), encoding='utf8').read()

TITLE = '手続きのしおり（亡くなった後・施設入居・空き家）'
DESC = '日付を入れるだけで、亡くなった後の手続き（死亡届・年金・相続放棄・準確定申告・相続税・相続登記など）や、施設入居・空き家になった時にやることと期限を、時系列の一覧にします。カレンダーへの登録や印刷もできます。無料です。'

s = s.replace('<title>利用規約・免責事項｜家じまい123（家じまい相談窓口）</title>', '<title>%s｜家じまい123（家じまい相談窓口）</title>' % TITLE)
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, s, count=1)
s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, s, 1)
s = s.replace('<meta property="og:title" content="利用規約・免責事項｜家じまい123">', '<meta property="og:title" content="%s｜家じまい123">' % TITLE)
s = s.replace('https://iejimai123.jp/terms/', 'https://iejimai123.jp/tetsuzuki/')
s = s.replace('"name": "利用規約・免責事項"', '"name": "手続きのしおり"')
s = re.sub(r'("@type":"WebPage"[^}]*?"name":")[^"]*(")', r'\g<1>%s｜家じまい123\2' % TITLE, s, 1)

main = r'''<main id="main"><section class="ph"><picture><source srcset="../assets/head-1.webp" type="image/webp"><img class="bg" src="../assets/head-1.jpg" alt="障子越しに木の影が映る和室" fetchpriority="high" decoding="async"></picture><div class="wrap"><span class="emb lg"><svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="7" width="20" height="19" rx="2"/><path d="M6 12h20M11 4v5M21 4v5"/><path class="ac" d="M11 17l2 2 4-4"/></svg></span><div><nav aria-label="現在地"><ol class="crumbs"><li><a href="../">トップ</a></li><li aria-current="page">手続きのしおり</li></ol></nav><h1>手続きのしおり</h1><p>日付を入れるだけで、やることと期限を、順番に並べます。</p></div></div></section>
<div class="wrap doc" style="padding-block:48px 88px;max-width:900px">
<style>
.tz-box{background:#fff;border:1px solid #d9d6cc;border-radius:14px;padding:22px 20px;margin-bottom:28px}
.tz-box h2{margin:0 0 14px;font-size:1.2rem}
.tz-q{margin:0 0 18px}.tz-q>p{font-weight:700;margin:0 0 8px}
.tz-ch{display:flex;flex-wrap:wrap;gap:8px}
.tz-ch label{display:flex;align-items:center;gap:8px;border:2px solid #cfcabd;border-radius:12px;padding:10px 14px;min-height:48px;cursor:pointer;background:#fafaf6;font-size:1rem}
.tz-ch input{width:22px;height:22px;accent-color:#2f6b4f;margin:0}
.tz-ch label:has(input:checked){border-color:#2f6b4f;background:#eef6f0}
.tz-date{font-size:1.1rem;padding:10px 12px;border:2px solid #cfcabd;border-radius:10px;min-height:48px}
.tz-go{display:block;width:100%;min-height:56px;border:0;border-radius:14px;background:#2f6b4f;color:#fff;font-size:1.15rem;font-weight:700;cursor:pointer;margin-top:6px}
.tz-note{font-size:.92rem;color:#5b5b55;margin:10px 0 0}
#tz-out{display:none}
.tz-list{list-style:none;margin:0;padding:0}
.tz-item{border-left:6px solid #2f6b4f;background:#fff;border-radius:0 12px 12px 0;padding:14px 16px;margin:0 0 12px;box-shadow:0 1px 3px rgba(0,0,0,.06)}
.tz-item.past{border-left-color:#b3261e}.tz-item.soon{border-left-color:#c98a00}.tz-item.free{border-left-color:#8a8a80}
.tz-when{font-weight:700;font-size:1.05rem}.tz-when small{font-weight:400;color:#5b5b55;margin-left:6px}
.tz-what{font-size:1.1rem;font-weight:700;margin:4px 0}
.tz-where,.tz-tip{margin:2px 0;font-size:.98rem}
.tz-tip a{font-weight:700}
.tz-badge{display:inline-block;font-size:.82rem;font-weight:700;border-radius:999px;padding:2px 10px;margin-left:6px;vertical-align:2px}
.tz-badge.past{background:#fde8e6;color:#b3261e}.tz-badge.soon{background:#fff3d6;color:#8a5a00}
.tz-btns{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}
.tz-btns button,.tz-btns a{flex:1 1 200px;min-height:52px;border-radius:12px;border:2px solid #2f6b4f;background:#fff;color:#2f6b4f;font-size:1.02rem;font-weight:700;cursor:pointer;text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center}
.tz-btns .main{background:#2f6b4f;color:#fff}
@media print{header,footer,.cta-band,.ph,.tz-box,.tz-btns,#iej-share-btn,.no-print{display:none!important}#tz-out{display:block!important}.tz-item{break-inside:avoid;box-shadow:none;border:1px solid #999;border-left-width:6px}}
</style>
<form class="tz-box" id="tz-form" onsubmit="return false">
<h2>1. どんな時ですか</h2>
<div class="tz-q"><div class="tz-ch" role="radiogroup">
<label><input type="radio" name="kind" value="shibou" checked>家族が亡くなった</label>
<label><input type="radio" name="kind" value="nyukyo">親が施設に入る</label>
<label><input type="radio" name="kind" value="akiya">実家が空き家になった</label>
</div></div>
<h2 id="tz-dl">2. 亡くなった日</h2>
<div class="tz-q"><input type="date" id="tz-day" class="tz-date" aria-labelledby="tz-dl"><p class="tz-note" id="tz-dnote">分からなければ、今日の日付のままで大丈夫です。</p></div>
<div id="tz-opt-shibou">
<h2>3. あてはまるものに印をつけてください（分からなければ、そのままで）</h2>
<div class="tz-q"><div class="tz-ch">
<label><input type="checkbox" name="o" value="nenkin" checked>年金を受け取っていた</label>
<label><input type="checkbox" name="o" value="kokuho" checked>国民健康保険・後期高齢者医療だった</label>
<label><input type="checkbox" name="o" value="kaigo" checked>65歳以上（介護保険）</label>
<label><input type="checkbox" name="o" value="setai">世帯主で、ほかに家族が2人以上住んでいる</label>
<label><input type="checkbox" name="o" value="fudosan" checked>家や土地を持っていた</label>
<label><input type="checkbox" name="o" value="shotoku">年金以外の収入があった・確定申告をしていた</label>
<label><input type="checkbox" name="o" value="zaisan">財産が多めかもしれない（相続税の心配）</label>
<label><input type="checkbox" name="o" value="shakkin">借金があるかもしれない</label>
</div></div></div>
<button type="button" class="tz-go" id="tz-go">やることと期限を出す</button>

</form>
<section id="tz-out" aria-live="polite">
<h2 id="tz-h">やることと期限</h2>
<p class="tz-note" id="tz-sum"></p>
<ol class="tz-list" id="tz-list"></ol>
<div class="tz-btns no-print"><button type="button" id="tz-ics" class="main">カレンダーに入れる</button><button type="button" id="tz-print">印刷する・PDFにする</button><a href="../contact/">家じまい123に相談する（無料）</a></div>
<div class="tz-box" style="background:#f6f4ee"><h2 style="font-size:1.05rem">このしおりについて</h2>
<p class="tz-note">期限は、法律や各機関の案内にもとづく一般的な目安です。期限が土日・祝日・年末年始にあたる時は、次の開庁日になるものがあります。ご家族の状況によって、必要な手続きや期限が変わることがあります。くわしくは、市区町村の窓口・年金事務所・税務署・法務局・家庭裁判所、または専門家にご確認ください。</p>
<p class="tz-note">相続や実家の片付け、空き家のことで迷ったら、家じまい123の無料相談をご利用ください。必要に応じて、司法書士・税理士などの専門家や、適正な価格の業者をご紹介します。</p></div>
</section>
<script>
(function(){
var $=function(i){return document.getElementById(i)};
var day=$('tz-day');var t=new Date();day.value=t.toISOString().slice(0,10);
function kind(){return document.querySelector('input[name=kind]:checked').value}
function opt(v){var e=document.querySelector('input[name=o][value='+v+']');return e&&e.checked}
function sync(){var k=kind();$('tz-dl').textContent=k==='shibou'?'2. 亡くなった日':k==='nyukyo'?'2. 施設に入る日（予定日）':'2. 空き家になった日（相続した方は、亡くなった日）';$('tz-opt-shibou').style.display=k==='shibou'?'':'none';$('tz-dnote').textContent=k==='nyukyo'?'まだ決まっていなければ、だいたいの日で大丈夫です。':'分からなければ、今日の日付のままで大丈夫です。'}
document.querySelectorAll('input[name=kind]').forEach(function(r){r.addEventListener('change',sync)});sync();
function add(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function addM(d,n,nextDay){var x=new Date(d);var dd=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+n);var last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(dd,last));if(nextDay)x.setDate(x.getDate()+0);return x}
function addY(d,n){return addM(d,n*12)}
var W='日月火水木金土';
function fmt(d){return d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日（'+W[d.getDay()]+'）'}
function items(){
 var b=new Date(day.value+'T00:00:00');if(isNaN(b))b=new Date();var k=kind(),L=[];
 // when:日付 or null（期限なし・早めに）, rel:説明
 if(k==='shibou'){
  L.push({d:add(b,6),rel:'亡くなったことを知った日から7日以内',w:'死亡届を出す（火葬の許可をもらう）',p:'市区町村の役所（葬儀社が代わりに出すことも多いです）'});
  L.push({d:null,rel:'できるだけ早く',w:'遺言書があるか確かめる',p:'自宅・公証役場・法務局（自筆の遺言書の保管制度）',tip:'自筆の遺言書は、家庭裁判所での確認（検認）が必要な場合があります。勝手に開けないでください。'});
  if(opt('nenkin'))L.push({d:add(b,9),rel:'亡くなった日から10日以内（国民年金だけの方は14日以内）',w:'年金を止める届け出（年金受給権者死亡届）',p:'年金事務所・年金相談センター',tip:'日本年金機構にマイナンバーが登録されている方は、原則としてこの届け出は不要です。まだ受け取っていない年金（未支給年金）は、同じ用紙で請求できます。'});
  if(opt('kokuho'))L.push({d:add(b,13),rel:'亡くなった日から14日以内',w:'国民健康保険・後期高齢者医療の資格喪失の届け出、保険証の返却',p:'市区町村の役所'});
  if(opt('kaigo'))L.push({d:add(b,13),rel:'亡くなった日から14日以内',w:'介護保険の資格喪失の届け出、保険証の返却',p:'市区町村の役所'});
  if(opt('setai'))L.push({d:add(b,13),rel:'亡くなった日から14日以内',w:'世帯主の変更の届け出',p:'市区町村の役所'});
  L.push({d:null,rel:'早めに',w:'電気・ガス・水道・電話・携帯電話などの名義変更や解約',p:'各会社'});
  L.push({d:null,rel:'早めに',w:'相続する人（相続人）と、財産・借金を調べる',p:'戸籍は本籍地の役所。預金は各銀行',tip:'戸籍をまとめて取れる「広域交付」も使えます。'});
  L.push({d:addM(b,3),rel:'相続を知った日から3か月以内',w:'相続のしかたを決める（そのまま相続する・相続放棄・限定承認）',p:'家庭裁判所（相続放棄・限定承認をする場合）',tip:opt('shakkin')?'借金が多い時は、相続放棄を考えます。期限の延長を家庭裁判所に申し立てることもできます。早めに専門家へご相談ください。':'財産より借金が多い時は、相続放棄を考えます。'});
  if(opt('shotoku'))L.push({d:addM(b,4),rel:'相続を知った日の翌日から4か月以内',w:'亡くなった方の所得税の申告（準確定申告）',p:'税務署'});
  L.push({d:null,rel:'相続税の期限までに',w:'遺産の分け方を話し合う（遺産分割協議）',p:'相続人全員',tip:'話し合いが進まない時は、家じまい123にご相談ください。'});
  if(opt('zaisan'))L.push({d:addM(b,10),rel:'相続を知った日の翌日から10か月以内',w:'相続税の申告と納付',p:'税務署',tip:'財産が基礎控除（3,000万円＋600万円×相続人の数）を超える時に必要です。税理士にご相談ください。'});
  L.push({d:addY(b,2),rel:'亡くなった日の翌日から2年以内',w:'葬祭費・埋葬料の申請',p:'市区町村の役所（国民健康保険・後期高齢者医療）／勤め先の健康保険'});
  if(opt('fudosan')){L.push({d:addY(b,3),rel:'不動産を相続したことを知った日から3年以内',w:'家や土地の名義変更（相続登記）',p:'法務局',tip:'2024年4月から義務になりました。正当な理由なく行わないと、10万円以下の過料の対象になることがあります。分け方が決まらない時は「相続人申告登記」でも義務を果たせます。'});
   L.push({d:null,rel:'気持ちが落ち着いたら',w:'実家の片付け・空き家の管理・売るか残すかを考える',p:'家じまい123（無料相談）',tip:'<a href="../services/ihin.html">遺品整理</a>・<a href="../services/akiya.html">空き家の管理</a>・<a href="../services/fudosan.html">実家の売却</a>もご覧ください。'});
   var y=new Date(b);var lim=new Date(y.getFullYear()+3,11,31);L.push({d:lim,rel:'相続から3年目の年の12月31日まで',w:'空き家を売る時の税金の特例（最高3,000万円控除）が使える期限の目安',p:'税務署・税理士',tip:'一定の条件（昭和56年5月31日以前に建てた家など）があります。売る予定があれば、早めにご確認ください。'});}
  if(opt('nenkin'))L.push({d:addY(b,5),rel:'5年以内',w:'まだ受け取っていない年金（未支給年金）・遺族年金の請求',p:'年金事務所'});
 }else if(k==='nyukyo'){
  L.push({d:add(b,-60),rel:'入居の2か月前ごろ',w:'持っていく物・残す物・手放す物を分け始める',p:'ご家族',tip:'<a href="../services/hikkoshi.html">施設入居の準備</a>に、持っていける荷物の目安があります。'});
  L.push({d:add(b,-45),rel:'入居の1か月半前ごろ',w:'残った家財の片付けや買取の見積もりを取る',p:'家じまい123（適正な価格の業者をご紹介します）'});
  L.push({d:add(b,-30),rel:'入居の1か月前ごろ',w:'実家をどうするか決める（そのまま管理・貸す・売る）',p:'ご家族・家じまい123',tip:'<a href="../services/akiya.html">空き家の管理</a>・<a href="../services/fudosan.html">実家の売却</a>もご覧ください。'});
  L.push({d:add(b,-14),rel:'入居の2週間前ごろ',w:'郵便の転送届を出す',p:'郵便局（インターネットでも出せます）'});
  L.push({d:add(b,-7),rel:'入居の1週間前ごろ',w:'電気・ガス・水道・新聞などの停止や変更の連絡',p:'各会社',tip:'空き家にする場合、水道や電気を残すかどうかは、管理のしかたで決めます。'});
  L.push({d:add(b,13),rel:'住所を移した日から14日以内',w:'住所の変更（転出・転入・転居）の届け出',p:'市区町村の役所',tip:'施設に住民票を移すかどうかは、施設や役所にご相談ください。'});
  L.push({d:add(b,30),rel:'入居から1か月ごろ',w:'銀行・年金・保険などの住所変更',p:'各機関'});
  L.push({d:add(b,30),rel:'入居から1か月ごろ',w:'空き家になる家の火災保険の内容を確かめる',p:'保険会社',tip:'住む人がいなくなると、契約の内容が変わる場合があります。'});
 }else{
  L.push({d:add(b,7),rel:'1週間以内',w:'戸締まり・ガスの元栓・水道の確認、郵便物の転送',p:'ご家族・郵便局'});
  L.push({d:add(b,30),rel:'1か月以内',w:'火災保険の内容を確かめる（空き家でも使えるか）',p:'保険会社'});
  L.push({d:add(b,30),rel:'1か月以内',w:'見回りの方法を決める（月に1回は風通しと点検が目安）',p:'ご家族・家じまい123',tip:'遠方の方は、見回りと写真報告をご紹介できます。<a href="../services/akiya.html">空き家の管理</a>'});
  L.push({d:add(b,90),rel:'3か月以内',w:'残す・貸す・売る・解体を、家族で話し合う',p:'ご家族・家じまい123（無料相談）',tip:'<a href="../services/fudosan.html">実家の売却</a>に、比べ方をまとめています。'});
  L.push({d:null,rel:'毎年',w:'固定資産税の支払い（管理が悪いと、税金が上がる場合があります）',p:'市区町村'});
  L.push({d:addY(b,3),rel:'相続した場合：知った日から3年以内',w:'家や土地の名義変更（相続登記）',p:'法務局',tip:'2024年4月から義務になりました。'});
  var y=new Date(b);L.push({d:new Date(y.getFullYear()+3,11,31),rel:'相続した場合：3年目の年の12月31日まで',w:'空き家を売る時の税金の特例（最高3,000万円控除）が使える期限の目安',p:'税務署・税理士',tip:'一定の条件があります。売る予定があれば、早めにご確認ください。'});
 }
 return L;
}
var last=[];
$('tz-go').addEventListener('click',function(){
 var L=items();last=L;var now=new Date();now.setHours(0,0,0,0);
 var dated=L.filter(function(x){return x.d}).sort(function(a,b){return a.d-b.d}),free=L.filter(function(x){return !x.d});
 var html='';function row(x){var cls='',bd='';if(x.d){var dd=Math.round((x.d-now)/864e5);if(dd<0){cls='past';bd='<span class="tz-badge past">期限をすぎています</span>'}else if(dd<=14){cls='soon';bd='<span class="tz-badge soon">あと'+dd+'日</span>'}}else cls='free';
  return '<li class="tz-item '+cls+'"><div class="tz-when">'+(x.d?fmt(x.d)+'まで':x.rel)+bd+(x.d?'<small>'+x.rel+'</small>':'')+'</div><div class="tz-what">'+x.w+'</div><div class="tz-where">窓口：'+x.p+'</div>'+(x.tip?'<div class="tz-tip">'+x.tip+'</div>':'')+'</li>'}
 dated.forEach(function(x){html+=row(x)});free.forEach(function(x){html+=row(x)});
 $('tz-list').innerHTML=html;$('tz-sum').textContent='期限のある手続き '+dated.length+'件・期限のないもの '+free.length+'件。上から順に進めてください。';
 $('tz-out').style.display='block';$('tz-h').scrollIntoView({behavior:'smooth',block:'start'});
 try{if(window.gtag)gtag('event','tetsuzuki',{kind:kind()})}catch(e){}
});
$('tz-print').addEventListener('click',function(){window.print()});
$('tz-ics').addEventListener('click',function(){
 function d8(d){return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}
 function esc(s){return String(s).replace(/<[^>]+>/g,'').replace(/[\\,;]/g,function(c){return '\\'+c}).replace(/\n/g,' ')}
 var o=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//iejimai123//tetsuzuki//JA','CALSCALE:GREGORIAN'];var st=d8(new Date())+'T000000Z';
 last.filter(function(x){return x.d}).forEach(function(x,i){var e=new Date(x.d);e.setDate(e.getDate()+1);o.push('BEGIN:VEVENT','UID:tz'+i+'-'+d8(x.d)+'@iejimai123.jp','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+d8(x.d),'DTEND;VALUE=DATE:'+d8(e),'SUMMARY:'+esc('【期限】'+x.w),'DESCRIPTION:'+esc(x.rel+' ／ 窓口：'+x.p+(x.tip?' ／ '+x.tip:'')+' ／ 家じまい123 手続きのしおり https://iejimai123.jp/tetsuzuki/'),'BEGIN:VALARM','TRIGGER:-P3D','ACTION:DISPLAY','DESCRIPTION:'+esc('3日後が期限：'+x.w),'END:VALARM','END:VEVENT')});
 o.push('END:VCALENDAR');var b=new Blob([o.join('\r\n')],{type:'text/calendar'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='tetsuzuki.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
 try{if(window.gtag)gtag('event','tetsuzuki_ics',{kind:kind()})}catch(e){}
});
})();
</script>
</div></main>'''

i = s.find('<main'); j = s.find('</main>') + len('</main>')
s = s[:i] + main + s[j:]
os.makedirs(os.path.join(ROOT, 'tetsuzuki'), exist_ok=True)
open(os.path.join(ROOT, 'tetsuzuki/index.html'), 'w', encoding='utf8').write(s)
print('ok', len(s))
