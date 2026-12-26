# 代理店ページ（/dairiten/・/dairiten/teikei/・/dairiten/kokyaku/）を作る　2026-12-26
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
V = '20261226'
BRAND = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1D4A3D"/><path d="M14 31 32 16l18 15" fill="none" stroke="#F3EBDD" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 28v20h26V28" fill="none" stroke="#F3EBDD" stroke-width="4.5" stroke-linejoin="round"/><path d="M27 48V37h10v11" fill="none" stroke="#D6B278" stroke-width="4" stroke-linejoin="round"/></svg><b>家じまい123</b>'
CSS = '''
:root{--pine:#1D4A3D;--pine2:#2C6A57;--cream:#FBF6EC;--sand:#F1E6D2;--gold:#C99A45;--ink:#24312B;--soft:#5F6E66;--line:#06C755}
*{box-sizing:border-box;margin:0}
body{font-family:"BIZ UDPGothic","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;color:var(--ink);background:var(--cream);line-height:1.85;font-size:17px}
main{max-width:860px;margin:0 auto;padding:18px 18px 70px}
a{color:var(--pine2)}
.brand{display:flex;align-items:center;gap:10px;font-size:1.15rem;margin:4px 0 18px}.brand svg{width:40px;height:40px}.brand a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:10px}
h1{font-family:"BIZ UDPMincho",serif;font-size:1.8rem;line-height:1.45;color:var(--pine);margin:6px 0 12px}
h2{font-family:"BIZ UDPMincho",serif;font-size:1.3rem;color:var(--pine);margin:34px 0 12px;padding-left:12px;border-left:5px solid var(--gold)}
p{margin:0 0 12px}.hint{color:var(--soft);font-size:.92rem}.err{color:#B3261E;font-weight:700}
.tag{display:inline-block;background:var(--pine);color:#fff;border-radius:999px;padding:2px 14px;font-size:.88rem}
.card{background:#fff;border:1px solid #E4D9C3;border-radius:16px;padding:20px 18px;margin:14px 0}
.steps{counter-reset:s;list-style:none;padding:0}.steps li{counter-increment:s;position:relative;padding:12px 12px 12px 52px;background:#fff;border:1px solid #E4D9C3;border-radius:12px;margin:8px 0}
.steps li::before{content:counter(s);position:absolute;left:12px;top:12px;width:28px;height:28px;border-radius:50%;background:var(--pine);color:#fff;text-align:center;line-height:28px;font-weight:700}
ul.ul{padding-left:1.3em}ul.ul li{margin:4px 0}
.two{display:grid;gap:14px}@media(min-width:720px){.two{grid-template-columns:1fr 1fr}}
.go{display:block;text-decoration:none;color:inherit;background:#fff;border:2px solid var(--pine);border-radius:16px;padding:20px}.go b{font-size:1.2rem;color:var(--pine)}.go:hover{background:#F4F8F5}
.btn{display:inline-block;border:0;border-radius:12px;background:var(--pine);color:#fff;font:inherit;font-weight:700;padding:12px 22px;cursor:pointer;text-decoration:none;text-align:center}
.btn.o{background:#fff;color:var(--pine);border:2px solid var(--pine)}.btn.small{padding:8px 14px;font-size:.95rem}.btn.line{background:var(--line)}
.btn:disabled{opacity:.6}
.fld{margin:12px 0}.fld label{display:block;font-weight:700;margin-bottom:4px}
input[type=text],input[type=password],textarea{width:100%;font:inherit;padding:12px;border:1px solid #BFB39C;border-radius:10px;background:#fff}
.showpw{font-weight:400!important;font-size:.92rem;margin-top:6px}
.login{max-width:460px}
.who{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid #E4D9C3;border-radius:14px;padding:14px 16px;margin:8px 0 12px}
.rate{background:var(--sand);border-radius:12px;padding:12px 14px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:14px 0}
.tile{background:#fff;border:1px solid #E4D9C3;border-radius:14px;padding:12px}.tile span{display:block;font-size:.88rem;color:var(--soft)}.tile b{display:block;font-size:1.35rem;color:var(--pine)}.tile small{color:var(--soft);font-size:.8rem}
.tile.hl{border:2px solid var(--gold)}
.tbl{overflow-x:auto}table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;font-size:.95rem}th,td{border-bottom:1px solid #EEE4D2;padding:10px 8px;text-align:left;vertical-align:top}th{background:#F4EEDF;white-space:nowrap}
.st{display:inline-block;border-radius:999px;padding:0 10px;font-size:.82rem;background:#EEF2EF;border:1px solid #C9D6CE}.st.ok{background:#E6F4EA;border-color:#7FB894}.st.wait{background:#FFF6E3;border-color:#E2C27C}
.lk{background:#fff;border:1px solid #E4D9C3;border-radius:14px;padding:14px;margin:10px 0}.lkt input{margin:6px 0}.btns{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px}
.qr{margin-top:10px}.qr svg{width:220px;height:220px;background:#fff}
.note{background:#FFF6E3;border:1px solid #E2C27C;border-radius:12px;padding:10px 14px}
footer{text-align:center;color:var(--soft);font-size:.85rem;margin-top:40px}
'''

def page(path, title, desc, body, kind='', login=False):
    head = ('<!DOCTYPE html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            '<meta name="robots" content="noindex,follow">\n<title>%s｜家じまい123</title>\n<meta name="description" content="%s">\n'
            '<meta property="og:title" content="%s｜家じまい123">\n<meta property="og:description" content="%s">\n<meta property="og:image" content="https://iejimai123.jp/assets/ogp.jpg">\n'
            '<meta property="og:url" content="https://iejimai123.jp/%s">\n<link rel="icon" href="%sassets/favicon.svg" type="image/svg+xml">\n'
            '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&family=BIZ+UDPMincho:wght@700&display=swap">\n<style>%s</style>\n</head>\n') % (title, desc, title, desc, path, '../' * path.count('/'), CSS)
    up = '../' * path.count('/')
    top, rest = (body.split('</p>\n', 1) if login else (body, ''))
    if login: top += '</p>\n'
    html = head + '<body%s>\n<main>\n<div class="brand"><a href="%s">%s</a></div>\n%s\n' % ((' data-kind="%s"' % kind) if kind else '', up, BRAND, top)
    if login:
        html += ('<section class="card login" id="login" hidden>\n<h2 style="margin-top:0">代理店の方のログイン</h2>\n<p class="hint">家じまい123からお知らせした、代理店用のログインIDとパスワードを入れてください。</p>\n'
                 '<form id="loginForm" autocomplete="on">\n<div class="fld"><label for="lid">ログインID</label><input type="text" id="lid" autocomplete="username" autocapitalize="off" spellcheck="false" required></div>\n'
                 '<div class="fld"><label for="lpw">パスワード</label><input type="password" id="lpw" autocomplete="current-password" required>\n<label class="showpw"><input type="checkbox" id="lshow"> パスワードを表示する</label></div>\n'
                 '<p class="err" id="errL" role="alert"></p>\n<button class="btn" type="submit" id="lbtn">ログイン</button>\n</form>\n'
                 '<p class="hint">5回続けて間違えると、15分ほどログインできなくなります。IDやパスワードが分からないときは、info@iejimai123.jp までお知らせください。</p>\n</section>\n'
                 '<section id="dash" hidden><h2>あなたの成績</h2><div id="dashBody"></div></section>\n<div id="about">\n' + rest + '\n</div>\n')
    html += '<footer>家じまい123（運営：株式会社グローブ）</footer>\n</main>\n'
    if login:
        html += ('<script src="%skeiyaku/config.js"></script>\n<script src="%skeiyaku/api.js?v=%s"></script>\n<script src="%sjs/qr.js?v=20261219b"></script>\n<script src="%sdairiten/agent.js?v=%s"></script>\n') % (up, up, V, up, up, V)
    html += '</body>\n</html>\n'
    d = os.path.join(ROOT, path); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(html)

CONTACT = '<p>代理店になりたい方、内容についてのご質問は、<a href="mailto:info@iejimai123.jp">info@iejimai123.jp</a> か <a href="https://lin.ee/U8w26AP" target="_blank" rel="noopener">家じまい123のLINE</a> へお気軽にご連絡ください。お話をうかがったうえで、代理店契約（電子契約）とログインIDをお送りします。</p>'

page('dairiten/', '代理店のご案内', '家じまい123の代理店制度のご案内です。提携店を紹介する「提携店紹介代理店」と、お客様を紹介する「顧客紹介代理店」があります。',
     '<span class="tag">代理店のご案内</span>\n<h1>家じまい123を、<br>一緒に広げてください。</h1>\n'
     '<p>家じまい123は、実家の片付け・空き家・相続など「家じまい」のご相談を受け、専門の会社や士業におつなぎする窓口です。紹介していただいた方へ報酬をお支払いする、2つの代理店の制度があります。</p>\n'
     '<div class="two">\n<a class="go" href="teikei/"><b>提携店紹介代理店</b><br>片付け・不動産・工事・士業など、家じまい123の<strong>提携先になる会社</strong>を紹介する代理店です。<br><span class="hint">ご説明とログインはこちら →</span></a>\n'
     '<a class="go" href="kokyaku/"><b>顧客紹介代理店</b><br>家じまいでお困りの<strong>お客様</strong>（ご本人やご家族）を、家じまい123へ紹介する代理店です。<br><span class="hint">ご説明とログインはこちら →</span></a>\n</div>\n'
     '<h2>どちらも共通のこと</h2>\n<ul class="ul"><li>家じまい123と代理店契約（電子契約）を結びます。登録料・会費はかかりません。</li><li>あなた専用の紹介リンクとQRコードをお渡しします。そこから来た申し込み・ご相談は、自動であなたのご紹介として記録されます。</li><li>専用のログインIDとパスワードで、ご紹介の状況と報酬（見込み・確定・お支払い済み）をいつでも確かめられます。</li><li>報酬の決め方（率または定額）は、代理店ごとに契約で決めます。</li></ul>\n'
     '<h2>代理店になりたい方</h2>\n' + CONTACT)

page('dairiten/teikei/', '提携店紹介代理店', '家じまい123の提携先になる会社（片付け・遺品整理・不動産・工事・士業など）を紹介する代理店のご案内とログインページです。',
     '<span class="tag">提携店紹介代理店</span>\n<h1>提携先になる会社を紹介して、<br>報酬を受け取れます。</h1>\n'
     '<p>家じまい123には、片付け・遺品整理・不動産・リフォームや解体・見守りや身元保証・士業など、さまざまな分野のご相談が寄せられます。お知り合いの会社を提携先として紹介してください。紹介した会社が提携を始めると、あなたに報酬をお支払いします。</p>\n'
     '<h2>しくみ</h2>\n<ol class="steps"><li>家じまい123と代理店契約（電子契約）を結び、ログインIDとパスワードを受け取ります。</li><li>ログインすると、あなた専用の紹介リンクとQRコードが出ます。</li><li>会社にリンクを送るか、QRコードを見せて、提携先の登録をすすめます（登録は無料・面談なしでもできます）。</li><li>家じまい123が審査し、提携が始まると、あなたのご紹介として報酬が計上されます。</li></ol>\n'
     '<h2>報酬</h2>\n<p>報酬の決め方は、代理店ごとに契約で決めます。たとえば次のような形です。</p>\n<ul class="ul"><li><b>率で決める：</b>紹介した会社が家じまい123に払った紹介料（税抜）の〇％を、続けてお支払い</li><li><b>定額で決める：</b>紹介した会社が提携を始めたら、1社につき〇円</li></ul>\n'
     '<h2>ログインすると見られること</h2>\n<ul class="ul"><li>紹介した会社の一覧と、今の状況（申込中・提携中など）</li><li>報酬の見込み・確定した額・お支払い済みの額</li><li>あなた専用の紹介リンクとQRコード（LINEでそのまま送れます）</li></ul>\n'
     '<h2>お願いしていること</h2>\n<ul class="ul"><li>家じまい123の代わりに契約を結んだり、提携の条件や仕事の量を約束したりはできません。提携の可否は家じまい123が決めます。</li><li>事実と違う説明や、強引な勧誘はしないでください。</li></ul>\n'
     '<h2>代理店になりたい方</h2>\n' + CONTACT, kind='提携店紹介', login=True)

page('dairiten/kokyaku/', '顧客紹介代理店', '家じまいでお困りのお客様を、家じまい123へ紹介する代理店のご案内とログインページです。',
     '<span class="tag">顧客紹介代理店</span>\n<h1>家じまいでお困りの方を、<br>家じまい123へつないでください。</h1>\n'
     '<p>「実家の片付けをどこに頼めばいいか分からない」「空き家や相続のことを誰に相談すれば」——そんな方が身近にいたら、家じまい123をご紹介ください。ご相談は無料です。ご紹介のお客様の案件が進むと、あなたに報酬をお支払いします。</p>\n'
     '<h2>しくみ</h2>\n<ol class="steps"><li>家じまい123と代理店契約（電子契約）を結び、ログインIDとパスワードを受け取ります。</li><li>ログインすると、あなた専用の紹介リンクとQRコードが出ます。</li><li>お困りの方にリンクを送るか、QRコードを見せて、家じまい123への相談をすすめます。</li><li>家じまい123がご相談を受け、専門の会社や士業におつなぎします。案件が進むと、あなたのご紹介として報酬が計上されます。</li></ol>\n'
     '<h2>報酬</h2>\n<p>報酬の決め方は、代理店ごとに契約で決めます。たとえば次のような形です。</p>\n<ul class="ul"><li><b>率で決める：</b>ご紹介のお客様の案件で家じまい123に入った紹介料（税抜）の〇％</li><li><b>定額で決める：</b>ご紹介のお客様のご相談が完了したら、1件につき〇円</li></ul>\n'
     '<h2>ログインすると見られること</h2>\n<ul class="ul"><li>ご紹介のお客様の一覧と、今の進み具合（お名前は伏せて表示します）</li><li>報酬の見込み・確定した額・お支払い済みの額</li><li>あなた専用の紹介リンクとQRコード（LINEでそのまま送れます）</li></ul>\n'
     '<h2>お願いしていること</h2>\n<ul class="ul"><li>ご本人の意思でご相談いただくことが大切です。無理にすすめたり、費用や結果を約束したりしないでください。</li><li>お客様の個人情報は、ご本人の同意なく家じまい123に伝えないでください。ご相談はお客様ご自身から（リンクやQRコードから）していただきます。</li></ul>\n'
     '<h2>代理店になりたい方</h2>\n' + CONTACT, kind='顧客紹介', login=True)
print('ok')
