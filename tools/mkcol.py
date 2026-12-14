#!/usr/bin/env python3
"""実際の事例をもとにした解説記事（column/<slug>.html）を作る。column/iejimai.html を型に使う。"""
import re, json, html, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
E = lambda s: html.escape(str(s), quote=True)
DATE = '2026-12-15'

def tbl(head, rows):
    return '<div style="overflow-x:auto"><table class="tbl"><thead><tr>' + ''.join('<th>%s</th>' % h for h in head) + '</tr></thead><tbody>' + ''.join('<tr><td style="white-space:nowrap;font-weight:700">' + r[0] + '</td>' + ''.join('<td>%s</td>' % x for x in r[1:]) + '</tr>' for r in rows) + '</tbody></table></div>'
def ul(xs): return '<ul class="dots">' + ''.join('<li>%s</li>' % x for x in xs) + '</ul>'
def steps(xs): return '<ol class="s123-mini">' + ''.join('<li><b>%d　%s</b>%s</li>' % (i + 1, a, b) for i, (a, b) in enumerate(xs)) + '</ol>'
def case(slug, t, note): return '<li><a href="../cases/%s.html">%s</a>　%s</li>' % (slug, t, note)

COLS = [
 dict(slug='jikka-jimai-enpo', tag='進め方',
  title='遠方に住んでいても実家じまいはできる｜帰省2回で進める方法と費用【実例あり】｜家じまい123',
  h1='遠方からの実家じまい｜帰省2回で進める方法と注意点',
  desc='東京や名古屋など遠方に住んでいても、実家じまいは進められます。鍵を預けて立ち会いなしで片付け、写真とLINEで報告を受け、売却まで一つの窓口で。帰省を2回にする段取り、探してほしい物の伝え方、費用の目安、業者選びの注意点を、東大阪市・橿原市の実際の事例とあわせて解説します。',
  lead='「仕事があって何度も帰れない」「帰るたびに思い出の品で手が止まる」。遠方に住むご家族の実家じまいは、段取りを決めれば帰省2回ほどで進められます。実際にお受けした事例とあわせて、進め方と注意点をまとめました。',
  secs=[
   ('遠方からでも実家じまいができる理由', '<p>今は、鍵を預けて立ち会いなしで作業し、写真やLINEで報告を受ける進め方が広く使われています。ご家族が現地に行くのは、<b>最初の打ち合わせ</b>と<b>最後の確認</b>の2回だけにできます。大切なのは、次の3つを最初に決めておくことです。</p>' + ul(['探してほしい物（権利証・通帳・印鑑・保険証券・アルバムなど）', '残す物を決める方法（写真で確かめて、LINEで返事をする など）', '家の行き先（売る・貸す・管理する・解体する）の見通し'])),
   ('帰省2回で進める段取り', steps([('1回目の帰省：現地で打ち合わせ', '業者と現地を見て、作業の範囲と見積りを確かめます。探してほしい物を伝え、鍵を預けます。不動産会社にも同じ日に見てもらうと、「荷物を空にすれば、解体せずに売れるか」が早く分かります。'),
       ('作業中：写真で報告を受けて選ぶ', '見つかった通帳や写真、思い出の品を、その都度写真で送ってもらい、残す物を選びます。重要な書類は郵送で返してもらいます。'),
       ('供養と買取', '仏壇は閉眼供養とお焚き上げを手配し、価値のある物は処分の前に査定して買取に回します。'),
       ('2回目の帰省：最後の確認と引き渡し', '空になった家を確かめ、不動産会社へ引き渡します。売却や管理の手続きに進みます。')])),
   ('費用の目安と抑え方', '<p>費用は家財の量・建物の条件・庭や物置の有無で大きく変わります。実際の事例では、次のとおりでした。</p>' + tbl(['事例', '家', '費用', '買取額', '実質のご負担'], [['東大阪市', '木造4DK・庭あり・仏壇あり', '約48万円', '約9万円', '約39万円'], ['橿原市', '木造5DK・物置あり・仏壇あり', '約58万円', '約16万円', '約42万円']]) + '<p>費用を抑えるには、<b>処分の前に買取の査定を受けること</b>と、<b>解体の前に「そのまま売れるか」を確かめること</b>が効きます。橿原市の事例では、先に売却の見通しを立てたことで、100万円以上かかる予定だった解体費をかけずに済みました。</p><p>くわしくは「<a href="jikka-jimai-hiyou.html">実家じまいの費用</a>」をご覧ください。</p>'),
   ('遠方からだからこそ気をつけたいこと', ul(['<b>写真での報告の約束</b>：何を、いつ、どの方法で報告してもらうかを、最初に決めておきます。', '<b>見積りは書面で</b>：追加料金がかかる条件を、作業の前に確かめます（<a href="ihin-seiri-gyosha.html">遺品整理業者の選び方</a>）。', '<b>空き家の放置に注意</b>：空き家のまま置くと、固定資産税・管理・防犯の負担が続きます（<a href="akiya-zei.html">空き家の固定資産税</a>）。', '<b>名義の確認</b>：売るには相続登記が必要です。2024年4月から義務になっています（<a href="souzoku-touki.html">相続登記の義務化</a>）。'])),
   ('実際の事例', '<ul class="dots">' + case('2026-08-higashiosaka-jikka', '東大阪市｜遠方からの実家じまい（4DK一戸建ての片付け・仏壇供養・売却）', '東京在住・帰省2回') + case('2024-10-kashihara-akiya', '橿原市｜3年空き家だった実家の片付け・供養・解体せずに売却', '名古屋在住・帰省2回') + '</ul>'),
  ],
  faq=[('遠方に住んでいて、立ち会えなくても大丈夫ですか？', '最初の打ち合わせのときに鍵を預ければ、作業は立ち会いなしで進められます。見つかった物は写真で報告を受け、残す物を選べます。'),
       ('実家じまいには、何回くらい帰省が必要ですか？', '段取りを決めれば、最初の打ち合わせと最後の確認の2回ほどで進められることが多いです。'),
       ('仏壇はどうすればよいですか？', '閉眼供養（魂抜き）をしてから、お焚き上げなどで手放すのが一般的です。お寺との調整も含めて手配できます。'),
       ('実家は解体しないと売れませんか？', '家財を空にすれば、建物つきのまま売れることもあります。解体の前に不動産会社に見てもらい、見通しを確かめるのがおすすめです。')],
  src=[('https://www.moj.go.jp/MINJI/minji05_00565', '法務省「相続登記の申請義務化について」'), ('https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000138.html', '国土交通省「空家等対策の推進に関する特別措置法」')]),

 dict(slug='ihin-seiri-souzokunin', tag='相続・手続き',
  title='相続人が複数いる遺品整理｜親族ともめないための進め方と順番【実例あり】｜家じまい123',
  h1='相続人が複数いる遺品整理｜親族ともめないための進め方',
  desc='相続人が複数いる遺品整理は、勝手に処分すると親族のもめごとや、相続放棄ができなくなるおそれがあります。遺産分割の合意までは処分しない、貴重品を探してリストにする、1点ごとの査定書を全員に共有する、合意後に形見分けと片付け。京都市の実際の事例とあわせて、順番と注意点を解説します。',
  lead='「勝手に処分したら、あとで親族ともめそう」「良い物だけ誰かが持っていったと疑われたくない」。相続人が複数いる遺品整理は、順番を守ることで、もめごとを防げます。実際にお受けした事例とあわせて解説します。',
  secs=[
   ('なぜ、もめやすいのか', ul(['遺品の中には、預金通帳・貴金属・美術品など、<b>相続財産</b>にあたる物が含まれる。', '遠方の相続人は現場を見られず、「何があったか」が分からない。', '先に処分すると、元に戻せない。']) + '<p>また、相続人が遺品（相続財産）を処分すると、相続を受け入れたとみなされ、<b>相続放棄ができなくなる</b>おそれがあります。相続放棄は、原則として相続の開始を知った時から3か月以内に家庭裁判所へ申し立てます。放棄を考えている方は、処分の前に専門家へご相談ください。</p>'),
   ('もめないための4つの順番', steps([('合意の前は「処分しない」', '遺産分割の話し合いがまとまるまでは、物を処分しません。やるのは、貴重品を探すことと、今ある物を記録することだけです。'),
       ('貴重品を探して、リストにする', '通帳・契約書・権利証・貴金属などを探し、写真付きのリストにします。'),
       ('1点ごとの査定書を、全員に同じように共有する', '価値のある物は1点ずつ査定し、写真付きの査定書を相続人全員に同じように共有します。遠方の相続人も、同じ材料で話し合えます。'),
       ('合意のあとに、形見分け・買取・片付け', '話し合いがまとまったら、形見分けの品を各ご自宅へ送り、残りを買取・片付けに回します。')])),
   ('士業と片付けを、同じ順番で進める', '<p>遺産分割協議書の作成や相続登記は、行政書士・司法書士などの専門家の仕事です。片付けの業者と別々に進めると、「協議が終わるまで片付けを待つ」「片付けを急いで協議がもめる」といったずれが起きます。窓口が両方の順番をそろえると、待ち時間のむだを減らせます。</p><p>手続きの期限は「<a href="souzoku-kigen.html">親が亡くなった後の手続きと期限一覧</a>」にまとめています。</p>'),
   ('費用と買取の実例', tbl(['事例', '内容', '費用', '買取額', '結果'], [['京都市中京区', '分譲マンション3LDK・相続人複数', '約34万円', '約38万円', '持ち出しなし（約4万円を相続財産に）'], ['京都市伏見区', '閉店した時計・眼鏡店つき住宅・兄弟3人', '約46万円', '約74万円', '持ち出しなし（約28万円を相続財産に）']]) + '<p>貴金属や店の在庫など、価値のある物が多いと、買取額が費用を上回ることもあります。</p>'),
   ('実際の事例', '<ul class="dots">' + case('2026-06-kyoto-souzoku', '京都市中京区｜相続人が複数いる分譲マンション3LDKの遺品整理', '行政書士と連携・査定書を全員に共有') + case('2025-11-fushimi-tenpo', '京都市伏見区｜閉店した時計・眼鏡店つき住宅の片付けと在庫の査定', '兄弟3人・写真付き査定書') + '</ul>'),
  ],
  faq=[('相続人の1人が勝手に遺品を処分してもよいですか？', '遺品には相続財産が含まれるため、相続人全員の合意の前に処分すると、もめごとの原因になります。合意までは記録と保管にとどめるのが安全です。'),
       ('遺品を処分すると、相続放棄できなくなりますか？', '相続財産を処分すると、相続を受け入れたとみなされ、相続放棄ができなくなるおそれがあります。放棄を考えている場合は、処分の前に専門家へ相談してください。'),
       ('遠方の相続人にも、遺品の中身を分かってもらう方法は？', '写真付きのリストと、1点ごとの査定書を全員に同じように共有する方法があります。'),
       ('遺品整理の費用は、誰が払いますか？', '決まりはありませんが、相続財産から払う、相続分に応じて分けるなど、相続人の間で話し合って決めます。買取額を費用に充てることもできます。')],
  src=[('https://www.courts.go.jp/kanazawa/vc-files/kanazawa/2024/kaji/3-03-05-1souzokuhouki.pdf', '裁判所「相続放棄の申述」'), ('https://www.moj.go.jp/MINJI/minji05_00565', '法務省「相続登記の申請義務化について」')]),

 dict(slug='oya-katazuke-kyohi', tag='進め方',
  title='親が片付けを嫌がるときの進め方｜「勝手に捨てるな」で口論になる前に【実例あり】｜家じまい123',
  h1='親が片付けを嫌がるとき｜口論にならない進め方',
  desc='一人暮らしの親の家が物であふれて転倒や火事が心配なのに、親は「勝手に捨てるな」と片付けを嫌がる。そんなときは、全部ではなく通り道から始める、捨てずに「次の人に使ってもらう」方法を示す、第三者に入ってもらう、近所に配慮するのが近道です。堺市・大阪市生野区の実際の事例とあわせて解説します。',
  lead='「片付けようとすると怒られる」「家族だと5分で口論になる」。親が片付けを嫌がるのには、理由があります。無理に進めず、親の気持ちを守りながら安全を取り戻す方法を、実際にお受けした事例とあわせてまとめました。',
  secs=[
   ('親が片付けを嫌がる、よくある理由', ul(['大切な物を、勝手に全部捨てられるのではという不安', '亡くなった配偶者の物など、思い出が詰まっている', '近所に知られたくない、業者のトラックを停められたくない', '「まだ自分でできる」という気持ち、子どもに指図されたくない気持ち'])),
   ('口論にならない進め方', steps([('全部ではなく、通り道から', '玄関・廊下・寝室・トイレなど、転倒や火事に関わる場所だけに範囲をしぼります。思い入れのある部屋は後回しにします。'),
       ('「捨てる」ではなく「次の人に使ってもらう」', '価値のある物は買取に回すなど、ゴミにしない方法を示すと、気持ちが動きやすくなります。'),
       ('本人の目の前で、1点ずつ相談する', '勝手に捨てないことが信頼につながります。迷う物は残します。'),
       ('近所に配慮して、少しずつ', '目立たない車や服装で、少人数・短時間で、日を分けて進めます。'),
       ('散らかりにくい置き方に変える', 'よく使う物だけを手の届く位置に置き直すと、また散らかりにくくなります。')])),
   ('家族だけで抱え込まない', '<p>家族だとつい感情的になる話も、第三者が入ると落ち着いて進みやすくなります。親を説得できていない段階でも、ご家族だけのご相談をお受けしています。体の衰えや物忘れが気になるときは、地域包括支援センターやケアマネジャーにも相談しておくと、見守りや介護のサービスにつながります。</p>'),
   ('費用の実例', tbl(['事例', '範囲', '費用', '買取額', '実質のご負担'], [['堺市北区', '2LDKのうち通り道と2部屋・水回り清掃', '約26万円', '約3万5,000円', '約22万5,000円'], ['大阪市生野区', '長屋3Kの1階の通り道・水回り清掃', '約19万円', '約3万8,000円', '約15万2,000円']]) + '<p>家全体ではなく、安全に関わる場所からしぼって進めると、費用も抑えられます。</p>'),
   ('実際の事例', '<ul class="dots">' + case('2026-11-sakai-katazuke', '堺市北区｜一人暮らしの父の家の片付け（近所に知られずに段階的に）', '平日2回に分けて実施') + case('2025-06-ikuno-nagaya', '大阪市生野区｜一人暮らしの父の長屋（3K）の「全部捨てない」片付け', '私服・社名なしの車で訪問') + '</ul>'),
  ],
  faq=[('親が片付けを拒否しています。無理に進めてもよいですか？', '無理に進めると、信頼を失って余計に進まなくなることがあります。通り道など安全に関わる場所から、本人の同意を得ながら少しずつ進めるのがおすすめです。'),
       ('親を説得できていなくても相談できますか？', 'はい。ご家族だけのご相談からお受けしています。説得の進め方も一緒に考えます。'),
       ('近所に知られずに片付けられますか？', '目立たない車や服装、少人数、日を分けた作業など、近所に配慮した進め方ができます。'),
       ('片付けのあと、また散らかってしまわないか心配です。', 'よく使う物を手の届く位置に置き直すなど、散らかりにくい配置にします。見守りのサービスと組み合わせる方法もあります。')],
  src=[('https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/', '厚生労働省「地域包括ケアシステム」')]),
]

def make(c):
    src = open('column/iejimai.html', encoding='utf-8').read()
    url = 'https://iejimai123.jp/column/%s.html' % c['slug']
    s = src
    s = re.sub(r'<title>.*?</title>', lambda m: '<title>%s</title>' % E(c['title']), s, count=1)
    for k in ('name="description"', 'property="og:description"'):
        s = re.sub(r'(<meta %s content=")[^"]*' % k, lambda m: m.group(1) + E(c['desc']), s, count=1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + E(c['title']), s, count=1)
    s = s.replace('https://iejimai123.jp/column/iejimai.html', url)
    s = s.replace('<li aria-current="page">家じまいとは｜意味・進め方・始める時期と相談先</li>', '<li aria-current="page">%s</li>' % E(c['h1']), 1)
    s = s.replace('<span class="num">基礎知識</span>', '<span class="num">%s</span>' % E(c['tag']), 1)
    s = re.sub(r'<h1>家じまいとは｜意味・進め方・始める時期と相談先</h1><p>[^<]*', lambda m: '<h1>%s</h1><p>%s' % (E(c['h1']), E(c['lead'])), s, count=1)
    s = re.sub(r'<p class="art-meta">[^<]*</p>', '<p class="art-meta">更新日：2026年12月15日　作成：家じまい123（運営：株式会社グローブ）</p>', s, count=1)
    secs = c['secs'] + [('よくある質問', '<div class="faq-list">' + ''.join('<details class="blk"><summary><h3 style="font-size:1.05rem;margin:0;display:inline">%s</h3></summary><div class="blk-b"><p>%s</p></div></details>' % (E(q), E(a)) for q, a in c['faq']) + '</div>')]
    S = ['<section class="art-sec" id="s%d"><h2>%s</h2>%s</section>' % (i + 1, h, b) for i, (h, b) in enumerate(secs)]
    toc = '<nav class="art-toc" aria-label="この記事の目次"><p>この記事の目次</p><ol>' + ''.join('<li><a href="#s%d">%s</a></li>' % (i + 1, h) for i, (h, _) in enumerate(secs)) + '</ol></nav>'
    cta = re.search(r'<aside class="cta-in">.*?</aside>', src, re.S).group(0)
    srcs = '<section class="art-src"><h2>参考にした公的な情報</h2><ul>' + ''.join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (u, E(t)) for u, t in c['src']) + '</ul><p class="fine">2026年12月15日時点の情報です。制度は変わることがあります。</p></section>'
    body = toc + ''.join(S[:2]) + cta + ''.join(S[2:]) + srcs
    a = s.find('<nav class="art-toc"'); b = s.find('<section class="art-src">'); e = s.find('</section>', b) + len('</section>')
    s = s[:a] + body + s[e:]
    art = {"@context": "https://schema.org", "@type": "Article", "headline": c['h1'], "description": c['desc'], "inLanguage": "ja", "datePublished": DATE, "dateModified": DATE, "image": "https://iejimai123.jp/assets/ogp.jpg", "mainEntityOfPage": url,
           "author": {"@type": "Organization", "name": "家じまい123", "url": "https://iejimai123.jp/"}, "publisher": {"@type": "Organization", "name": "家じまい123（運営：株式会社グローブ）", "url": "https://iejimai123.jp/"}}
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "トップ", "item": "https://iejimai123.jp/"}, {"@type": "ListItem", "position": 2, "name": "家じまいの基礎知識", "item": "https://iejimai123.jp/column/"}, {"@type": "ListItem", "position": 3, "name": c['h1'], "item": url}]}
    fq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in c['faq']]}
    for x in re.findall(r'<script type="application/ld\+json">.*?</script>', s, re.S): s = s.replace(x, '', 1)
    s = s.replace('</head>', ''.join('<script type="application/ld+json">%s</script>' % json.dumps(o, ensure_ascii=False) for o in (art, bc, fq)) + '</head>', 1)
    assert s.count('<h1>') == 1
    open('column/%s.html' % c['slug'], 'w', encoding='utf-8').write(s)
    return url

def index_and_links(urls):
    f = 'column/index.html'; s = open(f, encoding='utf-8').read()
    s = re.sub(r'<!--case-cols-->.*?<!--/case-cols-->', '', s, flags=re.S)
    cards = ''.join('<a href="../column/%s.html"><span class="tag">%s</span><b>%s</b><span class="fine">%s…</span></a>' % (c['slug'], E(c['tag']), E(c['h1']), E(c['desc'][:60])) for c in COLS)
    blk = '<!--case-cols--><section class="col-cat"><h2>実際の事例から</h2><div class="arts">' + cards + '</div></section><!--/case-cols-->'
    i = s.find('<section class="col-cat">'); s = s[:i] + blk + s[i:]
    open(f, 'w', encoding='utf-8').write(s)
    m = open('sitemap.xml', encoding='utf-8').read()
    for u in urls:
        if u not in m: m = m.replace('</urlset>', '<url><loc>%s</loc><lastmod>%s</lastmod></url>\n</urlset>' % (u, DATE))
    open('sitemap.xml', 'w', encoding='utf-8').write(m)

if __name__ == '__main__':
    us = [make(c) for c in COLS]; index_and_links(us); print('\n'.join(us))
