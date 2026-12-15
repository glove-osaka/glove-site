#!/usr/bin/env python3
"""印刷用の無料資料のページ（column/muryou-shiryou.html）。PDFは node tools/mkpdf.js で作る。"""
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mkcol
from mkcol import ul
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
mkcol.DATE = '2026-12-15'
D = [('jikka-jimai-checklist.pdf', '実家じまいチェックリスト', '始める前の準備から、片付け・家の行き先・手続き・終わった後まで、5段階のやることの一覧です。', 'jikka-jimai-checklist.html', '実家じまいのチェックリスト完全版'),
     ('kazoku-kaigi-sheet.pdf', '家族会議シート', '代表者・費用の分け方・家の行き先など、最初に決めておきたいことを書き込めるシートです。', 'jikka-jimai-kyoudai.html', '兄弟ともめないための話し合い方'),
     ('akiya-kanri-checklist.pdf', '空き家管理チェックリスト', '換気・通水・郵便物・雨漏りなど、見回りのたびに日付を書いて確かめられる表です。', 'akiya-houchi-10nen.html', '空き家を10年放置するとどうなる？'),
     ('gyosha-erabi-checklist.pdf', '片付け業者選びのチェックリスト', '高額請求などのトラブルを防ぐために、頼む前と当日に確かめることの一覧です。', 'fuyouhin-kougaku-seikyu.html', '高額請求を防ぐ方法')]
body = ''.join('<div style="margin:0 0 18px;padding:16px 18px;border:2px solid var(--line);border-radius:12px;background:var(--surface)"><h3 style="margin:0 0 6px;font-size:1.1rem">%s（PDF・A4）</h3><p style="margin:0 0 10px">%s</p><p style="margin:0"><a class="btn btn-g" href="../dl/%s" target="_blank" rel="noopener">印刷用PDFを開く</a></p><p style="margin:10px 0 0"><a href="%s">くわしい解説：%s</a></p></div>' % (t, d, f, a, at) for f, t, d, a, at in D)
C = dict(slug='muryou-shiryou', tag='無料資料',
 title='家じまいの無料資料（印刷用PDF）｜実家じまいチェックリスト・家族会議シート・空き家管理表｜家じまい123',
 h1='家じまいの無料資料（印刷用PDF）',
 desc='実家じまいチェックリスト、家族会議シート、空き家管理チェックリスト、片付け業者選びのチェックリストを、印刷用PDFで無料配布しています。登録は不要です。',
 lead='家じまいを進めるときに役立つ資料を、印刷用のPDFで無料でお配りしています。登録は不要です。ご家族で印刷して、書き込みながらお使いください。',
 secs=[('無料でダウンロードできる資料', body),
       ('資料の使い方', ul(['チェックリストは、ご家族で印刷して担当と期限を書き込むと、分担がはっきりします。', '家族会議シートは、話し合いの場で書き込み、全員で控えを持ってください。', 'もっとくわしく整理したい方は、<a href="../tebiki/">家じまいの手引き書</a>（無料のデジタルエンディングノート）もお使いいただけます。', '何から始めればよいか分からない方は、<a href="shindan.html">30秒でわかる無料診断</a>をお試しください。']))],
 faq=[('資料は無料ですか？', 'はい。登録も不要で、どなたでも無料でお使いいただけます。'), ('資料を配ってもよいですか？', 'ご家族や知人の方にお渡しいただくのは自由です。内容を書き換えての配布はご遠慮ください。')],
 src=[('https://www.moj.go.jp/MINJI/minji05_00565', '法務省「相続登記の申請義務化について」')])

def pdflinks():
    """関係する記事に、資料のPDFへの案内を入れる（mkcol2 / mkcol3 を実行したあとに、このファイルを最後に実行する）"""
    m = {'jikka-jimai-checklist': 'jikka-jimai-checklist.pdf', 'jikka-jimai-kyoudai': 'kazoku-kaigi-sheet.pdf', 'akiya-houchi-10nen': 'akiya-kanri-checklist.pdf', 'fuyouhin-kougaku-seikyu': 'gyosha-erabi-checklist.pdf'}
    for slug, pdf in m.items():
        f = 'column/%s.html' % slug; s = open(f, encoding='utf-8').read()
        s = re.sub(r'<p class="note-box dl-note".*?</p>', '', s, flags=re.S)
        i = s.find('<section class="art-src">')
        s = s[:i] + '<p class="note-box dl-note" style="margin:24px 0">この記事の内容を、印刷して書き込める資料にしました（無料・登録不要）。<a href="../dl/%s" target="_blank" rel="noopener">印刷用PDFを開く</a>　<a href="muryou-shiryou.html">ほかの無料資料</a></p>' % pdf + s[i:]
        open(f, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    pdflinks()
    u = mkcol.make(C)
    p = 'column/muryou-shiryou.html'; s = open(p, encoding='utf-8').read()
    s = re.sub(r'<nav class="art-toc".*?</nav>', '', s, count=1, flags=re.S); open(p, 'w', encoding='utf-8').write(s)
    m = open('sitemap.xml', encoding='utf-8').read()
    if u not in m: open('sitemap.xml', 'w', encoding='utf-8').write(m.replace('</urlset>', '<url><loc>%s</loc><lastmod>2026-12-15</lastmod></url>\n</urlset>' % u))
    print(u)
