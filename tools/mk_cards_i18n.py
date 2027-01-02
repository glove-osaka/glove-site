"""カード一覧の外国語ページ（/cards/<言葉>/）を作る。訳は tools/i18n/<言葉>.json（前もって訳したもの）"""
import os, json, re, html, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, 'tools')
import mk_cards as M
E = html.escape
ORDER = ['en', 'zh', 'ko', 'vi', 'pt', 'es']
LN = {'ja': '日本語', 'en': 'English', 'zh': '简体中文', 'ko': '한국어', 'vi': 'Tiếng Việt', 'pt': 'Português', 'es': 'Español'}
HL = {'ja': 'ja', 'en': 'en', 'zh': 'zh-Hans', 'ko': 'ko', 'vi': 'vi', 'pt': 'pt', 'es': 'es'}
EHON_OK = {'en', 'zh', 'ko', 'vi', 'pt', 'es'}  # 動く絵本が読める言葉（絵本の lang フォルダーにある物）
def have(): return [l for l in ORDER if os.path.exists('tools/i18n/%s.json' % l)]
def dirof(c): return c['href'].replace('../', '').split('/')[0]
def readable(c, l):
    d = dirof(c)
    # その言葉の訳ファイル（lang/<言葉>.js）がある作品は「その言葉で読める」
    return os.path.exists('%s/lang/%s.js' % (d, l)) or os.path.exists('%s/js/lang/%s.js' % (d, l))
def langbar(cur, pre):
    L = ['ja'] + have()
    return '<nav class="i18-bar" aria-label="Language / 言語"><span aria-hidden="true">🌐</span>' + ''.join(
        '<a href="%s" hreflang="%s" lang="%s"%s>%s</a>' % ((pre or './') + ('' if l == 'ja' else l + '/') if l == 'ja' else pre + l + '/', HL[l], HL[l], ' aria-current="true"' if l == cur else '', LN[l]) for l in L) + '</nav>'
def alt_links(pre):
    L = ['ja'] + have()
    return ''.join('<link rel="alternate" hreflang="%s" href="https://iejimai123.jp/cards/%s">' % (HL[l], '' if l == 'ja' else l + '/') for l in L) + '<link rel="alternate" hreflang="x-default" href="https://iejimai123.jp/cards/">'
CSS = '''<style>
.i18-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:18px 0 0}
.i18-bar a{display:inline-flex;align-items:center;min-height:40px;padding:0 13px;border-radius:99px;border:1px solid rgba(255,255,255,.45);color:#fff;text-decoration:none;font-weight:700;font-size:.92rem;background:rgba(255,255,255,.08)}
.i18-bar a[aria-current]{background:#fff;color:var(--pine,#0F2B23)}
.i18-note{background:#FFF7E0;border:1px solid #E8D08A;border-radius:12px;padding:12px 16px;margin:0 0 22px;line-height:1.7}
.i18-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 26px;padding:0;list-style:none}
.i18-nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid var(--pine,#0F2B23);color:var(--pine,#0F2B23);font-weight:700;text-decoration:none;background:#fff}
.i18-sec{margin:0 0 40px}.i18-sec h2{margin:0 0 4px}.i18-sec>p{margin:0 0 16px;color:#555}
.i18-l{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}
.i18-c{background:#fff;border:1px solid #ddd;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.i18-c img{width:100%;aspect-ratio:720/378;object-fit:cover;display:block;background:#eee}
.i18-c .b{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px;flex:1}
.i18-c h3{margin:0;font-size:1.05rem;line-height:1.4}.i18-c p{margin:0;font-size:.95rem;line-height:1.6;color:#333;flex:1}
.i18-c .bg{align-self:flex-start;font-size:.8rem;font-weight:700;border-radius:99px;padding:3px 10px;background:#eee;color:#555}
.i18-c .bg.ok{background:#E5F3E8;color:#1F6234}
.i18-c .bt{display:flex;gap:8px}.i18-c .bt a{flex:1;display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;font-weight:700;text-decoration:none;background:var(--pine,#0F2B23);color:#fff}
.i18-c .bt a.s{background:#fff;color:var(--pine,#0F2B23);border:1.5px solid var(--pine,#0F2B23)}
.i18-c .sh{min-height:44px;border-radius:10px;border:1px solid #ccc;background:#fff;color:#333;font:inherit;font-weight:700;cursor:pointer}
#i18-sh{position:fixed;inset:0;z-index:2147483100;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45)}#i18-sh.on{display:flex}
#i18-sh .pn{width:min(100%,460px);background:#fff;border-radius:18px 18px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px)}
#i18-sh h2{margin:0 0 10px;font-size:1.05rem}#i18-sh .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#i18-sh .gr a,#i18-sh .gr button{display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:12px;border:0;color:#fff;font:700 14px sans-serif;text-decoration:none;cursor:pointer}
#i18-sh .x{background:#000}#i18-sh .fb{background:#1877F2}#i18-sh .th{background:#101010}#i18-sh .ln{background:#06C755}#i18-sh .wa{background:#25D366}#i18-sh .cp{background:#1f7a4d}
#i18-sh .cl{display:block;width:100%;margin-top:12px;min-height:46px;border-radius:12px;border:1px solid #ccc;background:#f4f4f4;font:700 15px sans-serif;cursor:pointer}
</style>'''
def build(l):
    D = json.load(open('tools/i18n/%s.json' % l, encoding='utf8'))
    t = open('cards/index.html', encoding='utf8').read()
    i, j = t.index('<main'), t.index('</main>') + 7
    head, foot = t[:i], t[j:]
    mst = ''.join(re.findall(r'<style>.*?</style>', t[i:j], flags=re.S))  # 日本語の一覧と同じ見た目にする
    fix = lambda s: re.sub(r'(href|src|srcset)="\.\./', r'\1="../../', s)
    head, foot = fix(head), fix(foot)
    head = head.replace('<html lang="ja">', '<html lang="%s">' % HL[l])
    head = re.sub(r'<title>.*?</title>', '<title>%s</title>' % E(D['title']), head, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % E(D['desc']), head, count=1)
    head = head.replace('<link rel="canonical" href="https://iejimai123.jp/cards/">', '<link rel="canonical" href="https://iejimai123.jp/cards/%s/">' % l + alt_links(''))
    head = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + E(D['title']), head)
    head = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + E(D['desc']), head)
    head = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + 'https://iejimai123.jp/cards/%s/' % l, head)
    head = re.sub(r'<script type="application/ld\+json">.*?</script>', '', head, flags=re.S)
    secs, nav = [], []
    for k, *_ in M.MID:
        L = [c for c in M.in_mid(k) if c['id'] in D['cards']]
        if not L: continue
        n, d = D['mid'][k]; nav.append('<li><a href="#%s">%s</a></li>' % (k, E(n)))
        li = []
        for c in L:
            nm, ln = D['cards'][c['id']]; dr = dirof(c); ok = readable(c, l)
            img = c.get('img', c['id'])
            mk = c.get('make')
            li.append('<li class="i18-c"><picture><source srcset="../../cards/img/%s.webp" type="image/webp"><img src="../../cards/img/%s.jpg" alt="" loading="lazy" width="720" height="378"></picture><div class="b"><span class="bg%s">%s</span><h3 lang="%s">%s</h3><p>%s</p><div class="bt"><a href="../../%s/">%s</a>%s</div><button type="button" class="sh" data-u="https://iejimai123.jp/%s/" data-t="%s">%s</button></div></li>' % (
                img, img, ' ok' if ok else '', E(D['badge_yes'] if ok else D['badge_no']), HL[l], E(nm), E(ln), dr, E(D['open']),
                ('<a class="s" href="%s">%s</a>' % (E(mk.replace('../', '../../')), E(D['send']))) if mk else '', dr, E(nm + ' — ' + ln), E(D['share'])))
        secs.append('<section class="i18-sec" id="%s"><h2>%s</h2><p>%s</p><ul class="i18-l">%s</ul></section>' % (k, E(n), E(d), ''.join(li)))
    hero = '<main id="main" lang="%s"><section class="ph cd-hero"><picture><source srcset="../../assets/head-3.webp" type="image/webp"><img class="bg" src="../../assets/head-3.jpg" alt="" fetchpriority="high" decoding="async"></picture><div class="wrap"><div><nav aria-label="breadcrumb"><ol class="crumbs"><li><a href="../../">iejimai123</a></li><li aria-current="page">%s</li></ol></nav><h1>%s</h1><p class="lead2">%s</p><ul class="cd-pts">%s</ul>%s</div></div></section>' % (
        HL[l], E(D['crumb']), E(D['h1']), E(D['lead']), ''.join('<li>%s</li>' % E(p) for p in D['pts']), langbar(l, '../'))
    body = '<section class="sec"><div class="wrap"><p class="i18-note">%s</p><ul class="i18-nav">%s</ul>%s</div></section>' % (E(D['note']), ''.join(nav), ''.join(secs))
    js = '''<div id="i18-sh" role="dialog" aria-modal="true"><div class="pn"><h2></h2><div class="gr"><a class="x" target="_blank" rel="noopener">X</a><a class="fb" target="_blank" rel="noopener">Facebook</a><a class="th" target="_blank" rel="noopener">Threads</a><a class="ln" target="_blank" rel="noopener">LINE</a><a class="wa" target="_blank" rel="noopener">WhatsApp</a><button type="button" class="cp">%s</button></div><button type="button" class="cl">%s</button></div></div>
<script>(function(){var s=document.getElementById('i18-sh'),q=function(c){return s.querySelector(c)},u='',t='';document.addEventListener('click',function(e){var b=e.target.closest('.i18-c .sh');if(!b)return;u=b.dataset.u+'?utm_source=share&utm_medium=social&utm_campaign=card_share_%s';t=b.dataset.t;q('h2').textContent=b.textContent+'：'+t.split(' — ')[0];var E=encodeURIComponent;q('.x').href='https://x.com/intent/post?text='+E(t)+'&url='+E(u);q('.fb').href='https://www.facebook.com/sharer/sharer.php?u='+E(u);q('.th').href='https://www.threads.net/intent/post?text='+E(t+'\\n'+u);q('.ln').href='https://line.me/R/share?text='+E(t+'\\n'+u);q('.wa').href='https://wa.me/?text='+E(t+'\\n'+u);s.classList.add('on');try{gtag('event','card_share_list',{lang:'%s'})}catch(x){}});q('.cp').onclick=function(){try{navigator.clipboard.writeText(t+'\\n'+u);q('.cp').textContent='✓'}catch(x){}};q('.cl').onclick=function(){s.classList.remove('on')};document.addEventListener('click',function(e){var a=e.target.closest('.i18-c .bt a');if(a&&/neko-ehon/.test(a.getAttribute('href'))){try{localStorage.setItem('eh-lang','%s')}catch(x){}}},true);s.onclick=function(e){if(e.target===s)s.classList.remove('on')}})();</script>''' % (E(D.get('copy', 'Copy link')), E(D.get('close', 'Close')), l, l, l)
    os.makedirs('cards/' + l, exist_ok=True)
    open('cards/%s/index.html' % l, 'w', encoding='utf8').write(head.replace('</head>', mst + CSS + '</head>') + hero + body + js + '</main>' + foot)
    return len(secs)
BARCSS = '<style>' + CSS.split('<style>')[1].split('.i18-note')[0] + '</style>'
def add_bars():
    """日本語のカード一覧（入口・種類・シリーズ・特集）の見出しの中に、言葉の切り替えを付ける"""
    n = 0
    for r, ds, fs in os.walk('cards'):
        if r == 'cards': ds[:] = [d for d in ds if d not in ORDER]
        if 'index.html' not in fs: continue
        p = os.path.join(r, 'index.html'); t = open(p, encoding='utf8').read()
        if 'class="ph' not in t or 'i18-bar' in t: continue
        k = t.index('class="ph'); e = t.index('</div></div></section>', k)
        pre = '' if r == 'cards' else '../'
        t = t[:e] + langbar('ja', pre) + t[e:]
        t = t.replace('</head>', BARCSS + ('' if r != 'cards' else alt_links('')) + '</head>', 1)
        open(p, 'w', encoding='utf8').write(t); n += 1
    return n
def run():
    for l in have(): build(l)
    return add_bars()
if __name__ == '__main__':
    print(run())
