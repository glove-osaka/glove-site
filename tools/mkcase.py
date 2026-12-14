#!/usr/bin/env python3
"""実際の相談事例ページを作る（cases/<slug>.html）。
使い方：CASES に1件ずつ足して実行 → cases/ にページができ、一覧（cases/index.html）の「実際の事例」も作り直す。
お客様が特定される情報（名前・番地・建物名）は入れない。お客様の言葉は掲載の了解があるものだけ。"""
import re, json, html, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
E = lambda s: html.escape(str(s), quote=True)

CASES = [
 dict(
  slug='2026-10-ikuno-taikyo', date='2026-12-15', month='2026年10月', area='大阪市生野区',
  short='施設入居に伴う賃貸2DKの退去片付けと買取',
  title='【実例】大阪市生野区｜施設入居に伴う賃貸2DKの退去片付けと買取（約3週間）｜家じまい123',
  desc='大阪市生野区の実際のご相談事例です。80代のお母さまが入院後そのまま介護付き有料老人ホームへ入居することになり、賃貸マンション（2DK）の退去期限が約1か月後に。貴金属などを処分前に査定・買取し、片付け・配送・明け渡しまで約3週間で完了。費用約22万円から買取額約14万5千円を差し引き、実質のご負担は約7万5千円でした。',
  who='長女さま（50代・大阪市阿倍野区在住）', person='お母さま（80代）', status='入院後、そのまま介護付き有料老人ホームへ入居予定',
  house='賃貸マンション（2DK）', trigger='入居先の施設の相談員さまからのご紹介', period='約3週間（実作業は1日）',
  cost='約22万円（2DKの分別・搬出・簡易清掃、施設への配送費を含む）', buy='約14万5,000円', net='約7万5,000円',
  trouble=['賃貸マンションの退去期限が、約1か月後に迫っていた。', 'お仕事とお母さまの入居手続きで、片付けの時間が取れなかった。', 'お母さまが大切にしていた指輪や着物を、そのままゴミとして処分したくなかった。'],
  steps=[('現地の確認と仕分けのご相談', '現地を確認し、家財を「施設へ持っていく」「ご家族が保管する」「査定・買取」「処分」の4つに分けるご相談をしました。'),
         ('査定と買取', '貴金属・腕時計・ブランドバッグ・一部の和装小物を査定し、買い取りました。'),
         ('施設への配送の手配', '施設へ運ぶ家財（小型のチェスト・衣類・思い出の品）の配送を手配しました。'),
         ('片付けと明け渡し', '残った家財の分別・搬出・簡易清掃を行い、管理会社さまの立ち会いのもとで引き渡しました。')],
  roles='買取、片付け、運送（小口の引越し）、介護の連携（施設の相談員さま）',
  result=['翌月分の家賃がかかる前に、期日どおりに退去が完了しました。', '古い貴金属などの買取により、持ち出しの費用を6割以上抑えられました。'],
  voice='急な退去で途方に暮れていましたが、母の大切な品を丁寧に査定してもらえたうえ、費用も想像よりずっと抑えられてホッとしました。',
  voice_by='長女さま（50代）',
  points=[('退去期限から逆算して、最初に日程を決める', '賃貸の退去は、期限を1日過ぎると翌月分の家賃がかかることがあります。作業日と管理会社の立ち会い日を先に押さえました。', '../services/taikyo.html', '賃貸の退去・明け渡しの片付け'),
          ('処分する前に、価値のある物を査定する', '指輪や時計など、古い・壊れていると思われる物にも値段がつくことがあります。買取額を片付けの費用に充てられました。', '../services/kazai.html', '家財整理・不用品の出張買取'),
          ('施設へ持っていく物を、先に選ぶ', '施設の部屋は広さが限られます。持っていく物を先に決めてから、残りを片付けました。', '../services/hikkoshi.html', '高齢者の引越し・施設入居の準備')],
  tags=[('../services/taikyo.html', '退去・住まいの整理'), ('../services/kazai.html', '家財整理・不用品買取'), ('../services/hikkoshi.html', '引越し・施設入居'), ('../services/sagashi.html', '老人ホーム・施設の探し方'), ('../area/osaka-shi.html', '大阪市の家じまい')],
 ),
]

def page(c):
    src = open('column/iejimai.html', encoding='utf-8').read()
    url = 'https://iejimai123.jp/cases/%s.html' % c['slug']
    h1 = '%s｜%sの事例' % (c['area'], c['short'])
    s = src
    s = re.sub(r'<title>.*?</title>', '<title>%s</title>' % E(c['title']), s, 1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + E(c['desc']), s, 1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + E(c['title']), s, 1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + E(c['desc']), s, 1)
    s = s.replace('https://iejimai123.jp/column/iejimai.html', url)
    s = s.replace('<li><a href="../column/index.html">家じまいの基礎知識</a></li>', '<li><a href="index.html">相談事例</a></li>', 1)
    s = s.replace('<li aria-current="page">家じまいとは｜意味・進め方・始める時期と相談先</li>', '<li aria-current="page">%s</li>' % E(h1), 1)
    s = s.replace('<span class="num">基礎知識</span>', '<span class="num">実際の事例</span>', 1)
    s = re.sub(r'<h1>家じまいとは｜意味・進め方・始める時期と相談先</h1><p>[^<]*', lambda m: '<h1>%s</h1><p>%s（%s）に実際にお受けしたご相談です。ご本人・ご家族の了解をいただき、お名前など個人が分かる情報を除いて掲載しています。' % (E(h1), E(c['area']), E(c['month'])), s, 1)
    s = re.sub(r'<p class="art-meta">[^<]*</p>', '<p class="art-meta">掲載日：%s　作成：家じまい123（運営：株式会社グローブ）</p>' % E(jdate(c['date'])), s, 1)
    def sec(i, h, b): return '<section class="art-sec" id="s%d"><h2>%s</h2>%s</section>' % (i, h, b)
    rows = [('時期', c['month']), ('地域', c['area']), ('ご相談者', c['who']), ('ご本人', c['person'] + '・' + c['status']), ('お住まい', c['house']),
            ('きっかけ', c['trigger']), ('期間', c['period']), ('費用', c['cost']), ('買取額', c['buy']), ('実質のご負担', c['net'])]
    tbl = '<div style="overflow-x:auto"><table class="tbl"><tbody>' + ''.join('<tr><th style="white-space:nowrap;text-align:left">%s</th><td>%s</td></tr>' % (E(a), E(b)) for a, b in rows if b) + '</tbody></table></div>'
    toc = ['この事例のあらまし', 'ご相談の内容', '窓口が行ったこと', '費用と買取', '結果', 'お客様の声', 'この事例のポイント']
    S = [sec(1, toc[0], tbl),
         sec(2, toc[1], '<ul class="dots">' + ''.join('<li>%s</li>' % E(x) for x in c['trouble']) + '</ul><p>%sで、ご相談をいただきました。</p>' % E(c['trigger'])),
         sec(3, toc[2], '<ol class="s123-mini">' + ''.join('<li><b>%d　%s</b>%s</li>' % (i + 1, E(a), E(b)) for i, (a, b) in enumerate(c['steps'])) + '</ol><p class="fine">関わった業種：%s</p>' % E(c['roles'])),
         sec(4, toc[3], '<div style="overflow-x:auto"><table class="tbl"><tbody><tr><th style="text-align:left">片付けなどの費用</th><td>%s</td></tr><tr><th style="text-align:left">買取額</th><td>%s</td></tr><tr><th style="text-align:left">実質のご負担</th><td><b>%s</b></td></tr></tbody></table></div><p class="fine">金額はおおよその額です。費用は、家財の量・建物の条件・作業の内容によって変わります。</p>' % (E(c['cost']), E(c['buy']), E(c['net']))),
         sec(5, toc[4], '<ul class="dots">' + ''.join('<li>%s</li>' % E(x) for x in c['result']) + '</ul>'),
         sec(6, toc[5], '<blockquote class="voice" style="margin:0;padding:16px 20px;border-left:6px solid var(--gold,#C99A4B);background:var(--surface);border-radius:8px"><p style="margin:0 0 6px">「%s」</p><p class="fine" style="margin:0">― %s（掲載の了解をいただいています）</p></blockquote>' % (E(c['voice']), E(c['voice_by'])) if c.get('voice') else '<p>（掲載なし）</p>'),
         sec(7, toc[6], ''.join('<h3>%s</h3><p>%s　詳しくは「<a href="%s">%s</a>」をご覧ください。</p>' % (E(a), E(b), u, E(t)) for a, b, u, t in c['points'])),
         ]
    cta = re.search(r'<aside class="cta-in">.*?</aside>', src, re.S).group(0)
    tagh = '<section class="art-sec"><h2>関係するサービス</h2><p>' + '、'.join('<a href="%s">%s</a>' % (u, E(t)) for u, t in c['tags']) + '</p><p><a href="index.html">ほかの相談事例を見る</a></p></section>'
    tocnav = '<nav class="art-toc" aria-label="この事例の目次"><p>この事例の目次</p><ol>' + ''.join('<li><a href="#s%d">%s</a></li>' % (i + 1, t) for i, t in enumerate(toc)) + '</ol></nav>'
    body = tocnav + ''.join(S[:3]) + cta + ''.join(S[3:]) + tagh
    a = s.find('<nav class="art-toc"'); b = s.find('<section class="art-src">'); e = s.find('</section>', b) + len('</section>')
    s = s[:a] + body + s[e:]
    art = {"@context": "https://schema.org", "@type": "Article", "headline": h1, "description": c['desc'], "inLanguage": "ja", "datePublished": c['date'], "dateModified": c['date'],
           "image": "https://iejimai123.jp/assets/ogp.jpg", "mainEntityOfPage": url, "about": c['short'], "contentLocation": {"@type": "Place", "name": c['area']},
           "author": {"@type": "Organization", "name": "家じまい123", "url": "https://iejimai123.jp/"}, "publisher": {"@type": "Organization", "name": "家じまい123（運営：株式会社グローブ）", "url": "https://iejimai123.jp/"}}
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "トップ", "item": "https://iejimai123.jp/"},
          {"@type": "ListItem", "position": 2, "name": "相談事例", "item": "https://iejimai123.jp/cases/"}, {"@type": "ListItem", "position": 3, "name": h1, "item": url}]}
    lds = re.findall(r'<script type="application/ld\+json">.*?</script>', s, re.S)
    for x in lds: s = s.replace(x, '', 1)
    s = s.replace('</head>', ''.join('<script type="application/ld+json">%s</script>' % json.dumps(o, ensure_ascii=False) for o in (art, bc)) + '</head>', 1)
    assert s.count('<h1>') == 1
    open('cases/%s.html' % c['slug'], 'w', encoding='utf-8').write(s)
    return url

def jdate(d): y, m, dd = d.split('-'); return '%d年%d月%d日' % (int(y), int(m), int(dd))

def index():
    f = 'cases/index.html'; s = open(f, encoding='utf-8').read()
    cards = ''.join('<li><a href="%s.html"><b>%s｜%s</b><span>%s・%s・期間 %s・実質のご負担 %s</span></a></li>' % (c['slug'], E(c['area']), E(c['short']), E(c['month']), E(c['who']), E(c['period']), E(c['net'])) for c in CASES)
    blk = ('<!--real-cases--><section class="real-cases" style="margin-bottom:40px"><h2>実際の事例</h2><p>実際にお受けしたご相談です。ご本人・ご家族の了解をいただき、お名前など個人が分かる情報を除いて掲載しています。</p>'
           '<ul class="rc-list">' + cards + '</ul></section><style>.rc-list{list-style:none;padding:0;margin:0;display:grid;gap:12px}.rc-list a{display:block;padding:16px 18px;border:2px solid var(--line);border-left:6px solid var(--gold,#C99A4B);border-radius:12px;background:var(--surface);color:inherit;text-decoration:none}.rc-list a:hover{border-color:var(--pine)}.rc-list b{display:block;font-size:1.08rem;color:var(--pine);margin-bottom:4px}.rc-list span{font-size:.92rem;color:var(--muted)}</style><!--/real-cases-->')
    s = re.sub(r'<!--real-cases-->.*?<!--/real-cases-->', '', s, flags=re.S)
    old = '<p class="note-box" style="margin-bottom:26px">ここに載せているのは、お手伝いの流れを分かりやすくお伝えするための「想定の事例」です。実在のご相談や、実績の数字を示すものではありません。</p>'
    new = '<p class="note-box" style="margin-bottom:26px">「よくあるご相談の例」は、お手伝いの流れを分かりやすくお伝えするための「想定の事例」です。実在のご相談や、実績の数字を示すものではありません。</p>'
    if old in s: s = s.replace(old, new, 1)
    a = s.find('<p class="note-box" style="margin-bottom:26px">「よくあるご相談の例」')
    s = s[:a] + blk + s[a:]
    if '<h2 class="ex-h">よくあるご相談の例（想定の事例）</h2>' not in s:
        s = s.replace('<p class="acc-hint">', '<h2 class="ex-h">よくあるご相談の例（想定の事例）</h2><p class="acc-hint">', 1)
    open(f, 'w', encoding='utf-8').write(s)

def sitemap(urls):
    f = 'sitemap.xml'; s = open(f, encoding='utf-8').read()
    for u in urls:
        if u not in s:
            s = s.replace('</urlset>', '<url><loc>%s</loc><lastmod>2026-12-15</lastmod></url>\n</urlset>' % u)
    s = re.sub(r'(<loc>https://iejimai123\.jp/cases/</loc>\s*<lastmod>)[^<]*', r'\g<1>2026-12-15', s)
    open(f, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    us = [page(c) for c in CASES]; index(); sitemap(us); print('\n'.join(us))
