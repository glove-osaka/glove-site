# 家じまい123：案内係「える」が答えに使うサイト本文の要約（知識）を作る
# 使い方：python3 tools/mk_eru_kb.py → api/eru_kb.txt を作り直す（サイト本文を直したら作り直す）
import re, html, glob, collections
PAGES = ['index.html', 'about/index.html', 'flow/index.html', 'faq/index.html', 'services/index.html'] + sorted(set(glob.glob('services/*.html')) - {'services/index.html'})
def text(p):
    s = open(p, encoding='utf-8').read()
    t = re.search(r'<title>(.*?)</title>', s, re.S); title = html.unescape(t.group(1)).split('｜')[0].strip() if t else p
    m = re.search(r'<main[^>]*>(.*?)</main>', s, re.S); s = m.group(1) if m else s
    s = re.sub(r'<(script|style|svg|nav|footer|form|button)[^>]*>.*?</\1>', '', s, flags=re.S)
    s = re.sub(r'<br\s*/?>', '\n', s); s = re.sub(r'</(p|h[1-6]|li|dt|dd|div|section|tr|summary)>', '\n', s)
    s = html.unescape(re.sub(r'<[^>]+>', '', s)); s = re.sub(r'[ \t\u3000]+', ' ', s)
    lines = [l.strip() for l in s.split('\n') if len(l.strip()) >= 6]
    return title, lines
data = [(p,) + text(p) for p in PAGES]
cnt = collections.Counter(l for _, _, ls in data for l in set(ls))
out = []
for p, title, ls in data:
    keep = []
    for l in ls:
        if cnt[l] >= 3: continue                    # どのページにもある定型の案内は省く
        if re.search(r'\d[\d,]*\s*円|万円', l): continue   # 料金の具体額は使わない（言わない決まり）
        if l not in keep: keep.append(l)
    url = 'https://iejimai123.jp/' + p.replace('index.html', '')
    out.append('■ %s（%s）\n%s' % (title, url, '\n'.join(keep)))
s = '\n\n'.join(out)
open('api/eru_kb.txt', 'w', encoding='utf-8').write(s)
print(len(s), '文字')
