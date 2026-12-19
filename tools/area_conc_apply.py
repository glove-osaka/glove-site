import re,glob,html,sys
sys.path.insert(0,'tools');from area_conc import C
E=lambda s:html.escape(s,quote=False)
done=0;miss=[]
for f in sorted(glob.glob('area/*.html')):
    k=f[5:-5]
    if k=='index':continue
    if k not in C: miss.append(k);continue
    s=open(f,encoding='utf-8').read()
    if 'id="ketsuron"' in s: continue
    src=re.search(r'<section class="art-src">(.*?)</section>',s,re.S)
    links=re.findall(r'<a href="(http[^"]+)"[^>]*>([^<]+)</a>',src.group(1)) if src else []
    dt=re.search(r'(\d{4}年\d{1,2}月\d{1,2}日)時点',s)
    case='id="real-case"' in s
    k1,k2=C[k]
    if links:
        u,t=links[0]
        k3='受付方法・料金・期限は変わることがあります。最新の内容は<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>などの公式案内でご確認ください'+('（このページは'+dt.group(1)+'時点の内容です）' if dt else '')+'。'
    else:
        k3='市町村ごとの決まりは、下の「市ごとのご案内」から各市のページへ進み、それぞれの公式案内へのリンクでご確認ください。'
    if case: k3+='この地域の<a href="#real-case">実際の事例</a>もご覧いただけます。'
    box=('<section class="art-sec" id="ketsuron"><h2>この地域の結論</h2><dl class="sum">'
         '<div><dt>片付け・ごみ</dt><dd>'+E(k1)+'</dd></div><div><dt>空き家</dt><dd>'+E(k2)+'</dd></div><div><dt>確かめること</dt><dd>'+k3+'</dd></div></dl></section>\n')
    m=re.search(r'<div class="wrap art"[^>]*>\n?',s)
    if not m: miss.append(k+'(枠なし)');continue
    s=s[:m.end()]+box+s[m.end():]
    open(f,'w',encoding='utf-8').write(s);done+=1
print('入れた',done,'足りない',miss)
