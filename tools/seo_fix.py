# 構造化データ・見出し・画像の説明・画像の大きな表示の許可を全ページに整える（何度実行しても同じ結果）
import re, json, glob, html
BASE = 'https://iejimai123.jp/'
SAME = ["https://www.instagram.com/iejimai123/", "https://www.youtube.com/channel/UCUnFPHKL9o5hwTrZxecG4ew", "https://x.com/iejimai123jp", "https://www.facebook.com/profile.php?id=61597303681041", "https://lin.ee/U8w26AP"]
HOURS = {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "10:00", "closes": "18:00"}
LOGO = {"@type": "ImageObject", "url": BASE + "assets/apple-touch-icon.png", "width": 180, "height": 180}
CONTACT = [{"@type": "ContactPoint", "telephone": "+81-120-659-470", "email": "info@iejimai123.jp", "contactType": "customer service", "areaServed": "JP", "availableLanguage": ["Japanese"], "hoursAvailable": HOURS}]
PARENT = {"@type": "Organization", "name": "株式会社グローブ", "url": "https://glove-japan.com/"}
ORG = {"@type": "Organization", "@id": BASE + "#org", "name": "家じまい123", "alternateName": ["家じまい相談窓口", "iejimai123"], "url": BASE, "logo": LOGO, "image": BASE + "assets/ogp.jpg",
       "telephone": "0120-659-470", "email": "info@iejimai123.jp", "address": {"@type": "PostalAddress", "addressRegion": "大阪府", "addressCountry": "JP"},
       "contactPoint": CONTACT, "sameAs": SAME, "parentOrganization": PARENT}
ALT = {'head-1.jpg': '障子越しに木の影が映る和室', 'head-2.jpg': '開いた障子の先に紅葉の庭が見える和室', 'head-3.jpg': 'やわらかな光が差す障子と畳の和室', 'garden-still.jpg': '縁側から見える紅葉の日本庭園'}
PAGE_TYPES = {'WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'FAQPage', 'ItemPage', 'Article', 'BlogPosting', 'WebApplication', 'ProfilePage', 'SearchResultsPage'}

def ptype(f):
    if f in ('about/index.html', 'company/index.html'): return 'AboutPage'
    if f == 'contact/index.html': return 'ContactPage'
    if f in ('area/index.html', 'cases/index.html', 'column/index.html', 'services/index.html', 'situations/index.html', 'partners/index.html', 'renkei/index.html'): return 'CollectionPage'
    return 'WebPage'

def types_in(s):
    out = set()
    for m in re.finditer(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', s, re.S):
        try: d = json.loads(m.group(1))
        except Exception: continue
        for it in (d.get('@graph', [d]) if isinstance(d, dict) else d):
            t = it.get('@type'); out |= set(t if isinstance(t, list) else [t])
    return out

n = {'h4': 0, 'alt': 0, 'robots': 0, 'ld': 0}
for f in sorted(glob.glob('**/*.html', recursive=True)):
    if f.startswith(('tests/', 'tools/', 'node_modules/')): continue
    s = open(f, encoding='utf-8').read(); o = s
    # 1. 見出し：ナビゲーションとフッターの h4 を見出しでない要素に
    i1 = s.find('<h1'); fi = s.find('<footer')
    def nav(part): return part.replace('<h4>', '<p class="nh">').replace('</h4>', '</p>')
    if i1 > 0: s = nav(s[:i1]) + s[i1:]
    fi = s.find('<footer')
    if fi > 0: s = s[:fi] + nav(s[fi:])
    s = s.replace('.dd-panel h4', '.dd-panel .nh').replace('.ft h4', '.ft .nh')
    if '.ft .nh{' in s and 'p.nh{' not in s: s = s.replace('.ft .nh{', 'p.nh{font-weight:700;margin:0}.ft .nh{', 1)
    if s != o: n['h4'] += 1
    # 2. 画像の説明（alt）
    def alt(m):
        tag = m.group(0); src = re.search(r'src="([^"]*)"', tag)
        k = src and src.group(1).split('/')[-1]
        if k in ALT and re.search(r'\balt=""', tag): n['alt'] += 1; return tag.replace('alt=""', 'alt="%s"' % ALT[k])
        return tag
    s = re.sub(r'<img\b[^>]*>', alt, s)
    rob = re.search(r'<meta name="robots" content="([^"]*)">', s)
    noindex = bool(rob and 'noindex' in rob.group(1))
    # 3. 画像を大きく表示してよい許可
    if not noindex and f != 'google43a00c325b764260.html':
        if not rob:
            s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="robots" content="max-image-preview:large">', 1); n['robots'] += 1
        elif 'max-image-preview' not in rob.group(1):
            s = s.replace(rob.group(0), '<meta name="robots" content="%s,max-image-preview:large">' % rob.group(1), 1); n['robots'] += 1
    # 4. ページの種類と運営者の構造化データ
    if not noindex and f not in ('google43a00c325b764260.html', '404.html') and 'id="ld-page"' not in s:
        title = re.search(r'<title>([^<]*)</title>', s); desc = re.search(r'<meta name="description" content="([^"]*)"', s)
        can = re.search(r'<link rel="canonical" href="([^"]*)"', s)
        url = can.group(1) if can else BASE + (f[:-10] if f.endswith('index.html') else f)
        g = []
        if not (types_in(s) & PAGE_TYPES) or f == 'index.html':
            wp = {"@type": ptype(f), "@id": url + "#webpage", "url": url, "name": html.unescape(title.group(1)) if title else '家じまい123', "inLanguage": "ja",
                  "isPartOf": {"@id": BASE + "#website"}, "publisher": {"@id": BASE + "#org"}}
            if desc: wp["description"] = html.unescape(desc.group(1))
            g.append(wp)
        if f != 'index.html': g.append(ORG)
        if g:
            js = json.dumps({"@context": "https://schema.org", "@graph": g}, ensure_ascii=False, separators=(',', ':'))
            s = s.replace('</head>', '<script type="application/ld+json" id="ld-page">' + js + '</script></head>', 1); n['ld'] += 1
    # 5. トップページ：運営者（LocalBusiness）と WebSite に足りない項目を足す
    if f == 'index.html':
        def fix(m):
            d = json.loads(m.group(1)); t = d.get('@type')
            if t == 'WebSite' and '@id' not in d:
                d['@id'] = BASE + '#website'; d['publisher'] = {"@id": BASE + "#org"}; d['inLanguage'] = 'ja'
            elif isinstance(t, list) and 'LocalBusiness' in t and '@id' not in d:
                d['@id'] = BASE + '#org'; d['logo'] = LOGO; d['contactPoint'] = CONTACT; d['parentOrganization'] = PARENT
            else: return m.group(0)
            return '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '</script>'
        s = re.sub(r'<script type="application/ld\+json">(.*?)</script>', fix, s, flags=re.S)
    if s != o: open(f, 'w', encoding='utf-8').write(s)
print(n)
