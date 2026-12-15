#!/usr/bin/env python3
"""30秒の家じまい診断（column/shindan.html）を作る。料金は表示しない（根拠のない数字を出さないため）。
使い方：python3 -W ignore tools/mkshindan.py"""
import re, os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mkcol
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
mkcol.DATE = '2026-12-15'

def title_of(path):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
    return re.sub(r'<[^>]+>', '', m.group(1)).strip()

W = {
 'nyukyo': dict(label='親が施設に入ることになった',
   todo=['入居日から逆算して、片付けの期限を決める', '新しい部屋に持っていく物を、本人と一緒に選ぶ', '家を売る・貸す・残すのどれにするか考える', '施設に、身元保証人が必要かを確かめる'],
   svc=['kazai', 'taikyo', 'fudosan', 'mihoshou'], col=['shisetsu-nyukyo', 'nimotsu-sonomama-baikyaku', 'ninchisho-oya-baikyaku'], case=['2026-10-ikuno-taikyo', '2024-03-amagasaki-danchi']),
 'akiya': dict(label='実家が空き家になっている',
   todo=['換気・通水・郵便物の確認など、最低限の管理を続ける', '売る・貸す・管理するを、査定額と維持費で比べる', '相続した空き家の税金の特例（3,000万円控除）の期限を確かめる', '解体する場合は、市区町村の補助制度を確かめる'],
   svc=['akiya', 'fudosan', 'shuzen'], col=['akiya-baikyaku-chintai-kanri', 'akiya-3000man', 'iejimai-hojokin'], case=['2024-10-kashihara-akiya']),
 'nakunatta': dict(label='親が亡くなった',
   todo=['遺言書・通帳・権利証などの重要書類を探す', '相続人で、代表者と費用の分け方を話し合う', '相続放棄を考えるなら、片付けの前に専門家へ相談する（原則3か月以内）', '不動産を相続したら、3年以内に相続登記をする'],
   svc=['ihin', 'tetsuzuki', 'souzoku'], col=['oya-nakunatta-katazuke-itsukara', 'souzoku-kigen', 'ihin-seiri-souzokunin'], case=['2026-06-kyoto-souzoku', '2025-11-fushimi-tenpo']),
 'nimotsu': dict(label='実家の荷物が多すぎる',
   todo=['「いつまでに」「どこまで」を先に決める', '重要書類と思い出の品を先に分ける', '処分の前に、売れる物を査定する', '自分でやる部分と、頼む部分を分ける'],
   svc=['kazai', 'seizen', 'gyosha'], col=['jikka-katazuke-susumanai', 'sutenai-mono', 'jikka-jimai-hiyou'], case=['2026-11-sakai-katazuke', '2025-06-ikuno-nagaya']),
 'jibun': dict(label='自分の終活を始めたい',
   todo=['小さな場所から、持ち物を少しずつ減らす', 'お金と書類の置き場所を一覧にする', '家をどうしたいか、希望を書いておく', '頼れる人がいない場合は、身元保証や任意後見を調べる'],
   svc=['seizen', 'shukatsu', 'sonae', 'mihoshou'], col=['seizen-seiri-nansai', 'ohitorisama-iejimai', 'yougo'], case=['2026-09-toyonaka-sumikae', '2026-07-otsu-sumikae']),
 'souzoku': dict(label='相続について相談したい',
   todo=['相続人が誰かを確かめる', '遺産の分け方を、相続人全員で話し合う', '相続登記・相続税が必要かを専門家に確かめる', '家を売るか残すかを、同じ資料を見て決める'],
   svc=['souzoku', 'tetsuzuki', 'fudosan'], col=['souzoku-touki', 'jikka-jimai-kyoudai', 'ihin-seiri-souzokunin'], case=['2026-06-kyoto-souzoku']),
 'wakaranai': dict(label='何から始めればいいか分からない',
   todo=['困っていることを、そのまま書き出す', '期限（退去日・入居日など）があるかを確かめる', '家族の中で、誰が決めるかを話し合う', '窓口に相談して、順番を一緒に決める'],
   svc=['kazai', 'kazoku', 'sonota'], col=['iejimai', 'iejimai-soudansaki', 'jikka-jimai-checklist'], case=['2026-08-higashiosaka-jikka']),
}
HOUSE = {'mochiie': '持ち家（一戸建て・マンション）', 'chintai': '賃貸住宅', 'shisetsu': '施設・病院に入っている', 'fumei': 'まだ分からない'}
WHEN = {'isogi': '1か月以内', 'suukagetsu': '数か月以内', 'mada': 'まだ決まっていない'}

def data():
    d = {}
    for k, v in W.items():
        d[k] = dict(label=v['label'], todo=v['todo'],
                    svc=[['../services/%s.html' % x, title_of('services/%s.html' % x)] for x in v['svc']],
                    col=[['%s.html' % x, title_of('column/%s.html' % x)] for x in v['col']],
                    case=[['../cases/%s.html' % x, title_of('cases/%s.html' % x)] for x in v['case']])
    return d

def widget():
    opt = lambda name, k, t, typ: '<label class="sd-o"><input type="%s" name="%s" value="%s"><span>%s</span></label>' % (typ, name, k, t)
    h = ('<div id="sd" class="sd">'
         '<fieldset class="sd-q"><legend>1　いま、どのようなお悩みですか（いくつでも）</legend>' + ''.join(opt('w', k, v['label'], 'checkbox') for k, v in W.items()) + '</fieldset>'
         '<fieldset class="sd-q"><legend>2　お悩みの家は</legend>' + ''.join(opt('h', k, v, 'radio') for k, v in HOUSE.items()) + '</fieldset>'
         '<fieldset class="sd-q"><legend>3　いつまでに進めたいですか</legend>' + ''.join(opt('t', k, v, 'radio') for k, v in WHEN.items()) + '</fieldset>'
         '<p><button type="button" class="btn btn-g" id="sdGo">結果を見る</button></p><p class="err2" id="sdErr" role="alert" hidden>1つ目の質問から、お悩みを1つ以上選んでください。</p>'
         '<div id="sdOut" class="sd-out" tabindex="-1" hidden></div></div>')
    css = ('<style>.sd-q{border:2px solid var(--line);border-radius:12px;padding:14px 16px 8px;margin:0 0 16px;background:var(--surface)}.sd-q legend{font-weight:700;padding:0 6px}'
           '.sd-o{display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid var(--line);cursor:pointer;font-size:1.02rem}.sd-o:last-child{border-bottom:0}.sd-o input{width:22px;height:22px;flex:none}'
           '.sd-out{margin-top:20px;padding:18px 20px;border:2px solid var(--pine);border-radius:12px;background:var(--surface)}.sd-out h3{margin:18px 0 8px;font-size:1.1rem}.sd-out h3:first-child{margin-top:0}.sd-out ol,.sd-out ul{padding-left:1.4em;line-height:1.9}.sd-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}</style>')
    js = ('<script>(function(){var D=%s,H=%s,T=%s;function E(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c]})}'
          'function L(a){return "<ul>"+a.map(function(x){return "<li><a href=\\""+x[0]+"\\">"+E(x[1])+"</a></li>"}).join("")+"</ul>"}'
          'function U(a){var s={},o=[];a.forEach(function(x){if(!s[x[0]]){s[x[0]]=1;o.push(x)}});return o}'
          'document.getElementById("sdGo").addEventListener("click",function(){var w=[].slice.call(document.querySelectorAll("#sd input[name=w]:checked")).map(function(i){return i.value});'
          'var err=document.getElementById("sdErr");if(!w.length){err.hidden=false;return}err.hidden=true;'
          'var h=(document.querySelector("#sd input[name=h]:checked")||{}).value,t=(document.querySelector("#sd input[name=t]:checked")||{}).value;'
          'var todo=[],svc=[],col=[],cs=[];w.forEach(function(k){var d=D[k];todo=todo.concat(d.todo);svc=svc.concat(d.svc);col=col.concat(d.col);cs=cs.concat(d.case)});'
          'if(h==="chintai"){todo.unshift("賃貸は、解約して明け渡すまで家賃がかかります。管理会社に解約の予告期間を確かめる");svc.unshift(["../services/taikyo.html","退去・住まいの整理"])}'
          'if(h==="shisetsu"){svc.push(["../services/mihoshou.html","身元保証・身元引受"])}'
          'todo=todo.filter(function(x,i){return todo.indexOf(x)===i}).slice(0,6);svc=U(svc).slice(0,5);col=U(col).slice(0,5);cs=U(cs).slice(0,3);'
          'var note=t==="isogi"?"<p><b>1か月以内に進めたい場合</b>は、相談フォームの「困りごとを、そのまま書いてください」の欄に「急ぎ」と書いていただくと、優先して確認します。</p>":"";'
          'var q="?from=shindan&w="+encodeURIComponent(w.join(","))+(h?"&h="+h:"")+(t?"&t="+t:"");'
          'var o=document.getElementById("sdOut");o.innerHTML="<h3>まず、やること</h3><ol>"+todo.map(function(x){return "<li>"+E(x)+"</li>"}).join("")+"</ol>"+note+'
          '"<h3>関係するサービス</h3>"+L(svc)+"<h3>くわしい解説記事</h3>"+L(col)+(cs.length?"<h3>似たご相談の実例</h3>"+L(cs):"")+'
          '"<h3>この結果をもとに、無料で相談する</h3><p>窓口が、順番と必要な手配を一緒に整理します。入力は約1分、お名前とご返信先だけで送れます。</p>"+'
          '"<div class=\\"sd-cta\\"><a class=\\"btn btn-g\\" href=\\"../contact/"+q+"\\">かんたん相談フォーム</a><a class=\\"btn btn-line\\" href=\\"https://lin.ee/U8w26AP\\" target=\\"_blank\\" rel=\\"noopener\\">LINEで相談する</a></div>";'
          'o.hidden=false;o.focus();o.scrollIntoView({behavior:"smooth",block:"start"});try{if(window.gtag)gtag("event","shindan_result",{items:w.join(",")})}catch(e){}})})();</script>') % (json.dumps(data(), ensure_ascii=False), json.dumps(HOUSE, ensure_ascii=False), json.dumps(WHEN, ensure_ascii=False))
    return css + h + js

C = dict(slug='shindan', tag='無料診断',
 title='30秒でわかる家じまい無料診断｜実家の片付け・空き家・相続・施設入居で、まずやること｜家じまい123',
 h1='30秒でわかる家じまい無料診断',
 desc='3つの質問に答えるだけで、実家の片付け・空き家・相続・施設入居などのお悩みについて、まずやることと関係するサービス、くわしい解説記事、似たご相談の実例がわかります。登録不要・無料。',
 lead='3つの質問に答えるだけで、「まずやること」と、関係するサービス・解説記事・似たご相談の実例をご案内します。登録は不要で、入力した内容はどこにも送られません。',
 secs=[('診断をはじめる', widget()),
       ('この診断について', '<p>この診断は、家じまい123がお受けしてきたご相談の内容をもとに、まずやることの目安をお示しするものです。費用の金額は表示しません（家財の量や建物の条件で大きく変わるため、根拠のない金額をお示ししないためです）。費用は、実際の事例のページや、無料のお見積りでご確認ください。</p><p>もっとくわしく整理したい方は、<a href="../tebiki/">家じまいの手引き書</a>（無料のデジタルエンディングノート）もお使いいただけます。</p>')],
 faq=[('診断の内容は、家じまい123に送られますか？', 'いいえ。診断で選んだ内容は、お使いの端末の中だけで使われ、どこにも送られません。結果から相談フォームに進んだ場合だけ、選んだお悩みの種類が窓口に伝わります。'),
      ('診断の結果で費用はわかりますか？', '費用は家財の量や建物の条件で大きく変わるため、診断では表示していません。実際の事例のページで、かかった費用・買取額・実質のご負担をご覧いただけます。')],
 src=[('https://www.moj.go.jp/MINJI/minji05_00565', '法務省「相続登記の申請義務化について」'), ('https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_13/index.html', '裁判所「相続の放棄の申述」')])

if __name__ == '__main__':
    u = mkcol.make(C)
    p = 'column/shindan.html'; s = open(p, encoding='utf-8').read()
    s = re.sub(r'<nav class="art-toc".*?</nav>', '', s, count=1, flags=re.S)
    open(p, 'w', encoding='utf-8').write(s)
    m = open('sitemap.xml', encoding='utf-8').read()
    if u not in m: open('sitemap.xml', 'w', encoding='utf-8').write(m.replace('</urlset>', '<url><loc>%s</loc><lastmod>2026-12-15</lastmod></url>\n</urlset>' % u))
    print(u)
