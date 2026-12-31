# 家じまい123：AI検索（ChatGPT・Gemini・Perplexity など）向けの案内 /llms.txt を、サイトのページから作る
# 使い方：python3 tools/mk_llms.py （ページを足したら、もう一度実行して公開）
import re, os, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://iejimai123.jp/'

def meta(path):
    s = open(os.path.join(ROOT, path), encoding='utf8', errors='ignore').read()
    if re.search(r'name="robots"[^>]*noindex', s):
        return None
    t = re.search(r'<title>([^<]*)', s)
    d = re.search(r'<meta name="description" content="([^"]*)"', s)
    if not t:
        return None
    title = html.unescape(t.group(1)).split('｜')[0].strip()
    desc = html.unescape(d.group(1)).strip() if d else ''
    url = BASE + (path[:-10] if path.endswith('index.html') else path)
    return title, desc, url

def section(name, folder, limit=None):
    items = []
    d = os.path.join(ROOT, folder)
    if not os.path.isdir(d):
        return ''
    for f in sorted(os.listdir(d)):
        p = folder + '/' + f
        if f.endswith('.html') and f != 'index.html':
            m = meta(p)
            if m:
                items.append(m)
    idx = meta(folder + '/index.html') if os.path.isfile(os.path.join(d, 'index.html')) else None
    out = ['## ' + name]
    if idx:
        out.append('- [%s](%s): %s' % (idx[0], idx[2], idx[1]))
    for t, de, u in items[:limit] if limit else items:
        out.append('- [%s](%s): %s' % (t, u, de))
    return '\n'.join(out) + '\n'

def cards():
    out = ['## 無料のWEBカード・動く絵本（登録不要・LINEで送れる）']
    src = open(os.path.join(ROOT, 'tools/mk_cards.py'), encoding='utf8').read()
    for m in re.finditer(r"href='\.\./([a-z0-9-]+)/[^']*'.*?name='([^']*)'.*?desc='([^']*)'", src, re.S):
        d, name, desc = m.groups()
        p = d + '/index.html'
        if os.path.isfile(os.path.join(ROOT, p)) and meta(p):
            out.append('- [%s](%s%s/): %s' % (name, BASE, d, desc))
    return '\n'.join(out) + '\n'

top = """# 家じまい123（家じまい相談窓口）

> 実家じまい・家じまいの無料相談窓口です。家財整理・不用品買取、遺品整理、生前整理、空き家の管理、相続、施設への入居、身元保証まで、ひとつの窓口で相談できます。大阪を中心に関西全域・岐阜県・愛知県に対応しています。運営は株式会社グローブ（大阪府）。

家じまい123の立場
- 売り込みや契約の押しつけはしません。ご相談の内容に合わせて、適正な価格の業者をご紹介し、間に立ってサポートする無料の相談窓口です。
- 業者への改善のお願いや、お断りの連絡も代わりに行います。
- ご相談・お見積もりは無料です。ご依頼が決まった時に、業者との契約になります。

連絡先
- 相談フォーム（24時間受付）: https://iejimai123.jp/contact/
- 電話: 0120-659-470
- LINE: https://lin.ee/U8w26AP

"""

parts = [top]
for name, folder in [('サービス', 'services'), ('こんな時に（状況別のご案内）', 'situations'), ('よくあるご相談の流れ・実際の事例', 'cases'),
                     ('対応地域', 'area'), ('くわしい解説（コラム）', 'column')]:
    parts.append(section(name, folder))
basic = ['## 基本のページ']
for p in ['about/index.html', 'flow/index.html', 'faq/index.html', 'company/index.html', 'privacy/index.html', 'terms/index.html', 'tetsuzuki/index.html', 'omoide/index.html', 'ai/index.html', 'shokai-moto/index.html']:
    if os.path.isfile(os.path.join(ROOT, p)):
        m = meta(p)
        if m:
            basic.append('- [%s](%s): %s' % (m[0], m[2], m[1]))
parts.insert(1, '\n'.join(basic) + '\n')
parts.append(cards())
open(os.path.join(ROOT, 'llms.txt'), 'w', encoding='utf8').write('\n'.join(parts))
print('llms.txt', sum(p.count('\n- [') for p in parts), '件')
