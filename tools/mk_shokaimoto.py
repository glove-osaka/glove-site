# 家じまい123：「紹介元の方へ」(/shokai-moto/) — ケアマネジャー・葬儀社・病院・士業などが、ご本人の同意のうえで代わりに相談を申し込むページ
# 使い方：python3 tools/mk_shokaimoto.py
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'terms/index.html'), encoding='utf8').read()

TITLE = '紹介元の方へ（ケアマネジャー・葬儀社・病院・士業の方）'
DESC = 'ケアマネジャー、地域包括支援センター、葬儀社、病院の相談員、士業の方へ。ご本人やご家族の同意を得て、実家の片付け・空き家・相続・施設入居のご相談を、3分の入力で家じまい123へおつなぎいただけます。ご相談は無料です。'

s = s.replace('<title>利用規約・免責事項｜家じまい123（家じまい相談窓口）</title>', '<title>%s｜家じまい123（家じまい相談窓口）</title>' % TITLE)
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, s, count=1)
s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, s, count=1)
s = s.replace('<meta property="og:title" content="利用規約・免責事項｜家じまい123">', '<meta property="og:title" content="紹介元の方へ｜家じまい123">')
s = s.replace('https://iejimai123.jp/terms/', 'https://iejimai123.jp/shokai-moto/')
s = s.replace('"name": "利用規約・免責事項"', '"name": "紹介元の方へ"')
s = re.sub(r'("@type":"WebPage"[^}]*?"name":")[^"]*(")', r'\g<1>紹介元の方へ｜家じまい123\2', s, count=1)

CATS = [('家財・持ち物の整理', ['家財整理・不用品買取', '生前整理', '遺品整理']),
        ('暮らし・住み替え', ['引越し・施設入居', '次の住まい探し', '退去・住まいの整理', '毎月の支出の見直し']),
        ('住まい・不動産', ['空き家管理', '不動産の売却・活用', '修繕・建替え・解体']),
        ('相続・各種手続き', ['相続・遺言', '各種手続き']),
        ('シニアライフサポート', ['身元保証・身元引受', '見守り・緊急連絡先代行', '死後事務の手配', '終活・生活支援'])]
cats_html = ''.join('<fieldset class="sm-cat"><legend>%s</legend><div class="sm-ch">%s</div></fieldset>' % (
    c, ''.join('<label><input type="checkbox" name="svc" value="%s" data-cat="%s">%s</label>' % (v, c, v) for v in vs)) for c, vs in CATS)

main = r'''<main id="main"><section class="ph"><picture><source srcset="../assets/head-2.webp" type="image/webp"><img class="bg" src="../assets/head-2.jpg" alt="開いた障子の先に紅葉の庭が見える和室" fetchpriority="high" decoding="async"></picture><div class="wrap"><span class="emb lg"><svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="4"/><circle cx="22" cy="13" r="3.5"/><path d="M4 26c1-5 4-8 7-8s6 3 7 8"/><path class="ac" d="M18 21c1-2 2.5-3 4-3 3 0 5 3 6 7"/></svg></span><div><nav aria-label="現在地"><ol class="crumbs"><li><a href="../">トップ</a></li><li aria-current="page">紹介元の方へ</li></ol></nav><h1>紹介元の方へ</h1><p>ケアマネジャー・地域包括支援センター・葬儀社・病院の相談員・士業の方へ。</p></div></div></section>
<div class="wrap doc" style="padding-block:48px 88px;max-width:900px">
<style>
.sm-box{background:#fff;border:1px solid #d9d6cc;border-radius:14px;padding:22px 20px;margin-bottom:24px}
.sm-box h2{margin:0 0 12px;font-size:1.2rem}
.sm-steps{list-style:none;margin:0;padding:0;display:grid;gap:10px;counter-reset:s}
.sm-steps li{counter-increment:s;display:flex;gap:12px;align-items:flex-start}
.sm-steps li::before{content:counter(s);flex:none;width:32px;height:32px;border-radius:50%;background:#2f6b4f;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center}
.sm-f label.t{display:block;font-weight:700;margin:16px 0 6px}
.sm-f input[type=text],.sm-f input[type=tel],.sm-f input[type=email],.sm-f select,.sm-f textarea{width:100%;box-sizing:border-box;font-size:1.05rem;padding:10px 12px;border:2px solid #cfcabd;border-radius:10px;min-height:48px;background:#fff}
.sm-f textarea{min-height:96px}
.sm-cat{border:0;margin:10px 0 0;padding:0}.sm-cat legend{font-weight:700;font-size:.98rem;margin-bottom:6px;color:#3d3d38}
.sm-ch{display:flex;flex-wrap:wrap;gap:8px}
.sm-ch label{display:flex;align-items:center;gap:8px;border:2px solid #cfcabd;border-radius:12px;padding:8px 12px;min-height:46px;cursor:pointer;background:#fafaf6}
.sm-ch input{width:22px;height:22px;accent-color:#2f6b4f;margin:0}
.sm-ch label:has(input:checked){border-color:#2f6b4f;background:#eef6f0}
.sm-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0 16px}
.sm-agree{display:flex;gap:10px;align-items:flex-start;border:2px solid #c98a00;background:#fff8e6;border-radius:12px;padding:14px;margin-top:18px;cursor:pointer}
.sm-agree input{width:24px;height:24px;flex:none;margin:2px 0 0;accent-color:#2f6b4f}
.sm-go{display:block;width:100%;min-height:56px;border:0;border-radius:14px;background:#2f6b4f;color:#fff;font-size:1.15rem;font-weight:700;cursor:pointer;margin-top:18px}
.sm-go:disabled{opacity:.6}
.sm-note{font-size:.92rem;color:#5b5b55;margin:8px 0 0}
.sm-err{color:#b3261e;font-weight:700;margin-top:10px}
.sm-ok{background:#eef6f0;border:2px solid #2f6b4f;border-radius:14px;padding:18px;margin-top:16px}
.sm-req{display:inline-block;font-size:.78rem;background:#b3261e;color:#fff;border-radius:6px;padding:1px 6px;margin-left:6px;vertical-align:2px}
@media print{header,footer,.cta-band,.ph,#sm-form-box,#iej-share-btn,.no-print{display:none!important}.sm-box{break-inside:avoid;border:1px solid #999}}
</style>
<div class="sm-box"><h2>こんな時に、ご紹介ください</h2>
<ul><li>施設への入居や退院が決まり、実家の片付けや空き家が心配なご家族がいる</li><li>おひとりで亡くなった方の遺品整理や、家の後始末を相談された</li><li>相続した実家をどうするか、ご家族が決めかねている</li><li>身元保証や見守り、亡くなった後の手続きを頼める先がないと言われた</li></ul>
<p class="sm-note">家じまい123は、ご相談をうかがい、内容に合う専門の会社や士業へおつなぎする無料の相談窓口です。高い見積もりや不誠実な対応があれば、ご本人に代わって見直しをお願いします。売り込みはしません。</p></div>
<div class="sm-box"><h2>ご紹介の流れ</h2><ol class="sm-steps">
<li><span><b>ご本人かご家族に、家じまい123へ連絡先を伝えてよいか、同意をいただきます。</b><br><span class="sm-note">同意がない場合は、<a href="../shokai/">ご相談の方法の案内ページ</a>をお伝えください。ご本人から直接ご相談いただけます。</span></span></li>
<li><span><b>下のフォームに、分かる範囲で入力して送ります（3分ほど）。</b></span></li>
<li><span><b>家じまい123から、ご本人かご家族へ連絡します。</b><br><span class="sm-note">受付は10:00〜18:00です。夜間・休日のご紹介は、翌日以降のご連絡になります。</span></span></li>
<li><span><b>進み具合は、ご希望があれば紹介元の方へもお知らせします。</b><br><span class="sm-note">ご本人の同意の範囲でお伝えします。家じまい123の顧客紹介代理店の方は、<a href="../dairiten/kokyaku/">代理店のページ</a>でいつでも確かめられます。</span></span></li>
</ol></div>
<div class="sm-box" id="sm-form-box"><h2>ご紹介のフォーム</h2>
<form class="sm-f" id="sm-f" novalidate>
<h3 style="margin:6px 0 0;font-size:1.05rem">1. 紹介元の方</h3>
<div class="sm-two">
<div><label class="t" for="r_org">事業所・会社のお名前<span class="sm-req">必須</span></label><input type="text" id="r_org" autocomplete="organization" placeholder="例：〇〇居宅介護支援事業所"></div>
<div><label class="t" for="r_role">お立場</label><select id="r_role"><option value="">選んでください</option><option>ケアマネジャー</option><option>地域包括支援センター</option><option>病院・施設の相談員</option><option>葬儀社</option><option>士業（司法書士・税理士・弁護士・行政書士など）</option><option>不動産会社</option><option>その他</option></select></div>
<div><label class="t" for="r_name">ご担当者のお名前<span class="sm-req">必須</span></label><input type="text" id="r_name" autocomplete="name"></div>
<div><label class="t" for="r_tel">ご担当者の電話番号<span class="sm-req">必須</span></label><input type="tel" id="r_tel" autocomplete="tel" inputmode="tel"></div>
<div><label class="t" for="r_mail">ご担当者のメール</label><input type="email" id="r_mail" autocomplete="email" inputmode="email"></div>
<div><label class="t" for="r_back">進み具合のお知らせ</label><select id="r_back"><option>ほしい（ご本人の同意の範囲で）</option><option>いらない</option></select></div>
</div>
<h3 style="margin:22px 0 0;font-size:1.05rem">2. ご相談される方（ご本人かご家族）</h3>
<div class="sm-two">
<div><label class="t" for="c_name">お名前<span class="sm-req">必須</span></label><input type="text" id="c_name" placeholder="例：山田 花子"></div>
<div><label class="t" for="c_rel">ご本人から見たご関係</label><select id="c_rel"><option value="">選んでください</option><option>本人</option><option>子</option><option>配偶者</option><option>きょうだい</option><option>その他の親族</option><option>その他</option></select></div>
<div><label class="t" for="c_tel">電話番号</label><input type="tel" id="c_tel" inputmode="tel"></div>
<div><label class="t" for="c_mail">メール</label><input type="email" id="c_mail" inputmode="email"></div>
<div><label class="t" for="c_how">ご連絡の方法</label><select id="c_how"><option>電話で話したい</option><option>携帯のショートメール</option><option>メール</option><option>紹介元を通して連絡してほしい</option></select></div>
<div><label class="t" for="c_area">住まいの場所（市区町村まで）</label><input type="text" id="c_area" placeholder="例：大阪市生野区"></div>
</div>
<p class="sm-note">電話番号かメールのどちらかを入れてください。「紹介元を通して連絡してほしい」を選んだ場合は、なくても大丈夫です。</p>
<h3 style="margin:22px 0 0;font-size:1.05rem">3. ご相談の内容（分かる範囲で）</h3>
''' + cats_html + r'''
<div class="sm-two">
<div><label class="t" for="c_when">時期</label><select id="c_when"><option value="">選んでください</option><option>すぐに（1か月以内）</option><option>3か月以内</option><option>半年以内</option><option>時期は決まっていない</option></select></div>
<div><label class="t" for="c_ptype">対象の住まい</label><select id="c_ptype"><option value="">選んでください</option><option>一戸建て（持ち家）</option><option>マンション（持ち家）</option><option>賃貸住宅</option><option>施設・その他</option><option>住まいは関係しない</option></select></div>
</div>
<label class="t" for="c_memo">状況・気がかりなこと</label><textarea id="c_memo" placeholder="例：来月、特養に入所予定。実家（一戸建て）は空き家になる。長男は遠方に住んでいる。"></textarea>
<p class="sm-note">病名など、ご相談に必要のない詳しい情報は書かなくて大丈夫です。</p>
<label class="sm-agree" for="agree"><input type="checkbox" id="agree"><span><b>ご本人またはご家族から、家じまい123へ連絡先とご相談の内容を伝えることについて、同意をいただきました。</b><br><span class="sm-note">あわせて、<a href="../privacy/" target="_blank" rel="noopener">個人情報の取り扱い</a>（別の画面で開きます）をご確認ください。</span></span></label>
<input type="hidden" id="ag" value="">
<button type="submit" class="sm-go" id="sm-send">この内容で紹介する</button>
<p class="sm-err" id="sm-err" role="alert" hidden></p>
</form>
<div class="sm-ok" id="sm-ok" hidden><b>ご紹介を受け付けました。ありがとうございます。</b><p class="sm-note">家じまい123から、ご相談される方へご連絡します。お急ぎの場合は、0120-659-470（10:00〜18:00）へお電話ください。</p><p><button type="button" class="btn o small" id="sm-again">続けて別の方を紹介する</button></p></div>
</div>
<div class="sm-box no-print"><h2>事業所で配れる案内</h2><p>このページを印刷すると、説明と流れだけのA4の案内になります（フォームは印刷されません）。</p><p><button type="button" class="btn o small" id="sm-print">このページを印刷する</button></p>
<p class="sm-note">継続してご紹介いただける事業所の方には、紹介専用のリンクとQRコードが使える「顧客紹介代理店」もあります。<a href="../dairiten/kokyaku/">くわしくはこちら</a></p></div>
<script>
(function(){
var URL_="https://script.google.com/macros/s/AKfycbzspTPRrI0F1xU8fej0KCgmqFCzeHlI8IPk5K40d5onV6YMPvLQ9bQPwfaEBJpAtcs2/exec";
var $=function(i){return document.getElementById(i)},f=$('sm-f'),err=$('sm-err'),btn=$('sm-send');
var m=location.search.match(/[?&]ag=([0-9a-f]{8})/);if(m)$('ag').value=m[1];else{try{var s=localStorage.getItem('iej-ag');if(s&&/^[0-9a-f]{8}$/.test(s))$('ag').value=s}catch(e){}}
if(m){try{localStorage.setItem('iej-ag',m[1])}catch(e){}}
function v(i){return ($(i).value||'').trim()}
function bad(msg,i){err.textContent=msg;err.hidden=false;if(i)$(i).focus();return false}
function check(){err.hidden=true;
 if(!v('r_org'))return bad('事業所・会社のお名前を入れてください。','r_org');
 if(!v('r_name'))return bad('ご担当者のお名前を入れてください。','r_name');
 if(!/[0-9０-９]{2,}/.test(v('r_tel')))return bad('ご担当者の電話番号を入れてください。','r_tel');
 if(!v('c_name'))return bad('ご相談される方のお名前を入れてください。','c_name');
 if(v('c_how')!=='紹介元を通して連絡してほしい'&&!v('c_tel')&&!v('c_mail'))return bad('ご相談される方の電話番号かメールを入れてください。','c_tel');
 if(!$('agree').checked)return bad('ご本人またはご家族の同意をいただいてから、同意の欄に印を付けてください。','agree');
 return true}
f.addEventListener('submit',function(e){e.preventDefault();if(!check())return;btn.disabled=true;btn.textContent='送信しています…';
 var svc=[].slice.call(f.querySelectorAll('input[name=svc]:checked')),cats=[];svc.forEach(function(x){if(cats.indexOf(x.dataset.cat)<0)cats.push(x.dataset.cat)});
 var ref='【紹介元からのご紹介】\n紹介元：'+v('r_org')+(v('r_role')?'（'+v('r_role')+'）':'')+'\n担当：'+v('r_name')+'\n紹介元の電話：'+v('r_tel')+(v('r_mail')?'\n紹介元のメール：'+v('r_mail'):'')+'\n進み具合のお知らせ：'+v('r_back')+'\n同意：ご本人またはご家族の同意あり（紹介元が確認）'+($('ag').value?'\n代理店コード：'+$('ag').value:'');
 var rows=[['分野',cats.length?cats.join('、'):'何から始めればよいか分からない'],['内容',svc.map(function(x){return x.value}).join('、')],['お悩み',''],['時期',v('c_when')],['住まい',v('c_ptype')],['場所',v('c_area')],['ご関係',v('c_rel')],['自由記入',(v('c_memo')?v('c_memo')+'\n\n':'')+ref],['お名前',v('c_name')],['電話',v('c_tel')],['メール',v('c_mail')],['連絡方法',v('c_how')]];
 var d=new URLSearchParams();rows.forEach(function(r){d.append(r[0],r[1]||'')});
 fetch(URL_,{method:'POST',body:d}).then(function(r){return r.text()}).then(function(t){if(String(t).trim()!=='ok')throw 0;
  try{if(window.gtag)gtag('event','generate_lead',{form:'shokai_moto'})}catch(x){}
  f.hidden=true;$('sm-ok').hidden=false;$('sm-ok').scrollIntoView({behavior:'smooth',block:'center'})}).catch(function(){btn.disabled=false;btn.textContent='この内容で紹介する';bad('送信できませんでした。時間をおいてもう一度お試しいただくか、0120-659-470（10:00〜18:00）へお電話ください。')})});
$('sm-again').addEventListener('click',function(){['c_name','c_tel','c_mail','c_area','c_memo'].forEach(function(i){$(i).value=''});['c_rel','c_when','c_ptype'].forEach(function(i){$(i).selectedIndex=0});f.querySelectorAll('input[name=svc]').forEach(function(x){x.checked=false});$('agree').checked=false;btn.disabled=false;btn.textContent='この内容で紹介する';$('sm-ok').hidden=true;f.hidden=false;$('c_name').focus()});
$('sm-print').addEventListener('click',function(){window.print()});
})();
</script>
</div></main>'''

i = s.find('<main'); j = s.find('</main>') + len('</main>')
s = s[:i] + main + s[j:]
os.makedirs(os.path.join(ROOT, 'shokai-moto'), exist_ok=True)
open(os.path.join(ROOT, 'shokai-moto/index.html'), 'w', encoding='utf8').write(s)
print('ok', len(s))
