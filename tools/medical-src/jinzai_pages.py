# 人材スカウトのページ（build.py の中で読み込む。page・ph・E・SITE・ic などは build.py のものを使う）
JZ_QUALS = ["医師", "歯科医師", "薬剤師", "看護師", "准看護師", "保健師", "助産師", "理学療法士", "作業療法士", "言語聴覚士",
            "介護福祉士", "実務者研修", "初任者研修", "ケアマネジャー", "社会福祉士", "精神保健福祉士", "管理栄養士・栄養士", "調理",
            "医療事務", "介護事務", "生活相談員", "看護助手・介護助手", "送迎ドライバー", "施設管理・設備", "無資格（未経験歓迎）"]
JZ_STYLES = ["常勤", "非常勤（パート）", "夜勤のみ", "単発・スポット", "扶養内", "ブランクあり", "復職したい"]
JZ_EXP = ["未経験", "1年未満", "1〜3年", "3〜5年", "5〜10年", "10年以上"]
JZ_START = ["すぐに", "1か月以内", "3か月以内", "半年以内", "良い条件があれば"]
JZ_TODOKE = "届出の準備中"   # 届出をしたら「特定募集情報等提供事業 届出済み（受理番号 ○○）」に直す

JZ_CSS = """<style>
.jz-h2{font-size:1.35rem;margin:0 0 8px}
.jz-ok{color:#0E5A3A;background:#E6F4EC;border-radius:8px;padding:12px 16px;font-size:1.02rem;margin-top:16px;font-weight:700}
.err[hidden],.jz-ok[hidden]{display:none}
.jz-ck{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
.jz-ck label{display:flex;gap:10px;align-items:center;border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;min-height:52px;cursor:pointer;background:var(--surface)}
.jz-ck label:has(input:checked){border-color:var(--pine);background:var(--pine-soft)}
.jz-ck input{width:22px!important;height:22px!important;flex-shrink:0}
.jz-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px;border-bottom:2px solid var(--line)}
.jz-tabs button{border:0;background:none;font:inherit;font-weight:700;font-size:1.05rem;padding:12px 16px;min-height:52px;cursor:pointer;color:var(--muted);border-bottom:4px solid transparent;margin-bottom:-2px}
.jz-tabs button.on{color:var(--pine);border-bottom-color:var(--pine)}
.jz-bar{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;margin-bottom:18px}
.jz-card{margin-bottom:16px;padding:22px}
.jz-top{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:10px}.jz-top small{margin-left:auto;color:var(--muted)}
.jz-tag{display:inline-block;font-size:.85rem;font-weight:700;border-radius:6px;padding:3px 10px;background:#EEF0F0;color:#3A4A4C}
.jz-tag.ok{background:#E6F4EC;color:#0E5A3A}.jz-tag.new{background:var(--gold-soft);color:#6B4A00}.jz-tag.warn{background:#FBEAE6;color:#9A2B1F}
.jz-badge{display:inline-block;font-size:.85rem;font-weight:700;border-radius:99px;padding:3px 12px;background:var(--pine);color:#fff}
.jz-badge::before{content:"✓ "}
.jz-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.jz-chips span{background:var(--pine-soft);color:var(--pine);font-weight:700;border-radius:99px;padding:3px 12px;font-size:.92rem}
.jz-dl{display:grid;grid-template-columns:7.5em 1fr;gap:6px 12px;margin:0 0 12px}.jz-dl dt{color:var(--muted);font-weight:700}.jz-dl dd{margin:0}
.jz-ap>summary{list-style:none;cursor:pointer;display:inline-flex}.jz-ap>summary::-webkit-details-marker{display:none}.jz-ap[open]>summary{opacity:.6}
.jz-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;align-items:end;margin-bottom:18px}
.jz-f select{width:100%}.jz-f label.c{display:flex;gap:8px;align-items:center;min-height:52px}
.jz-closed-bar{background:#FBEAE6;color:#7A2418;font-weight:700;padding:14px 18px;border-radius:12px;margin-bottom:22px}
.zr{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr)) minmax(0,1.3fr) auto;gap:8px;align-items:center;margin-bottom:8px}.zr .zn{font-size:.85rem;font-weight:700;color:var(--muted);white-space:nowrap}.zr select,.zr input{width:100%;min-width:0}
@media (max-width:760px){.zr{grid-template-columns:1fr 1fr}.zr .zn{grid-column:1/-1}.jz-dl{grid-template-columns:1fr}.jz-dl dt{margin-top:6px}}
</style>"""

JZ_RULES_W = [
    "登録・利用は無料です。支援会がお金を受け取ることも、会員企業からお金を受け取って特定の方を推薦することもありません。",
    "支援会は、求人と求職の情報を載せる場を用意しているだけです。職業紹介（あっせん）・面接の取り持ち・採用の判断はしません。",
    "会員企業には、お名前・連絡先・自己PRに書いた連絡先を伏せて見せます。お名前と連絡先が伝わるのは、あなたがスカウトを「受ける」を押したときと、求人に「話を聞きたい」を送ったときだけです。",
    "「見せたくない勤務先」に書いた会社・法人には、あなたの登録が表示されません。今の勤務先や、同じ法人の事業所を書いてください。",
    "登録内容は正確に書いてください。持っていない資格を書くことはできません。資格証の写真を送ると、支援会が確認して「資格確認済み」と表示します。",
    "6か月ごとに「まだ探していますか」のメールが届きます。返事がないときは、自動で非公開にします。",
    "労働条件や採用の判断は、会員企業とあなたが直接決めます。困ったこと・不適切なスカウトは、支援会（" + SITE["mail"] + "）にお知らせください。",
    "いつでも非公開・退会ができます。退会すると、登録内容と資格証の写真を消します。",
]
JZ_RULES_C = [
    "スカウト・求人票の掲載は無料です。会員（事業所・法人・協賛会員）だけが使えます。個人会員は使えません。",
    "支援会は情報を載せる場を用意しているだけです。職業紹介・面接の取り持ちはしません。採用の判断・労働条件の決定は、貴社とご本人で直接行ってください。",
    "求人票には、実際の労働条件を正確に書いてください。うその条件、誤解を招く表示はできません（職業安定法の「的確な表示」）。",
    "性別・年齢・国籍などを理由にした差別的な募集はできません（法令で認められた場合を除く）。",
    "受け取った登録者の情報は、採用のためだけに使い、ほかの目的に使ったり、外部に渡したりしないでください。",
    "スカウトは1社につき毎月" + "30" + "件まで、同じ方へは1回だけです。断られた方へ、別の方法で連絡し続けることはできません。",
    "採用が決まったら、画面の「採用が決まった」で支援会にお知らせください（料金は発生しません）。",
    "約束を守らない場合、支援会は利用を止めることがあります。",
]

def build_jinzai():
    import json as _j, re as _re, shutil as _sh
    here = os.path.dirname(os.path.abspath(__file__))
    out = os.path.join(OUT, "jinzai"); os.makedirs(out, exist_ok=True)
    # 共通の部品・地域の選択・見本
    zsrc = open(os.path.join(here, "make_keiyaku.py"), encoding="utf-8").read()
    zjs = _re.search(r'ZONE_JS = r"""<script>(.*?)</script>', zsrc, _re.S).group(1)
    import data as _d
    open(os.path.join(out, "zones.js"), "w", encoding="utf-8").write("window.ZONE_TREE=" + _j.dumps(_d.zone_tree(), ensure_ascii=False, separators=(",", ":")) + ";\n" + zjs)
    for f in ("common.js", "touroku.js", "kigyo.js"):
        _sh.copy(os.path.join(here, "jinzai", f), os.path.join(out, f))
    demo = "(function(){\n" + open(os.path.join(here, "jinzai", "demo_shim.js"), encoding="utf-8").read() + "\n" + open(os.path.join(here, "jinzai_gas.js"), encoding="utf-8").read() + "\n" + open(os.path.join(here, "jinzai", "demo_tail.js"), encoding="utf-8").read() + "\n})();\n"
    open(os.path.join(out, "demo.js"), "w", encoding="utf-8").write(demo)
    import hashlib as _h
    ver = _h.md5("".join(open(os.path.join(out, f), encoding="utf-8").read() for f in ("zones.js", "common.js", "touroku.js", "kigyo.js", "demo.js")).encode()).hexdigest()[:8]
    consts = "<script>window.JZ_V=" + _j.dumps(ver) + ";window.JZC=" + _j.dumps({"quals": JZ_QUALS, "styles": JZ_STYLES, "exp": JZ_EXP, "start": JZ_START}, ensure_ascii=False) + ";</script>"
    def scripts(page_js):
        return (JZ_CSS + consts + f'<script src="../keiyaku/config.js"></script><script src="zones.js?v={ver}"></script><script src="common.js?v={ver}"></script>'
                + (f'<script src="{page_js}?v={ver}"></script>' if page_js else ""))
    closed = '<p class="jz-closed-bar" id="jzClosed" hidden>人材スカウトは、受付開始の準備中です。登録・スカウトは、開始のお知らせまでお待ちください。</p>'
    li = lambda l: "<ol>" + "".join(f"<li>{E(x)}</li>" for x in l) + "</ol>"

    # ---- 説明ページ ----
    body = ph("人材スカウト（無料）", "医療・介護の資格を持つ方、働きたい方が登録し、会員の病院・介護事業所からスカウトを受けたり、求人に自分から声をかけたりできます。登録も利用も無料です。", [("人材スカウト", None)], "head-5.jpg", "users") + f'''
<section class="sec"><div class="wrap" style="max-width:980px">
{closed}
<div class="grid g3" style="margin-bottom:34px">
<div class="card"><h2 class="jz-h2">名前を伏せて登録</h2><p>会員企業に見えるのは、資格・経験・希望の条件だけ。お名前と連絡先は、あなたが「受ける」を押した相手にだけ伝わります。</p></div>
<div class="card"><h2 class="jz-h2">今の職場には見せない</h2><p>「見せたくない勤務先」に書いた法人・事業所には、登録そのものが表示されません。</p></div>
<div class="card"><h2 class="jz-h2">費用は一切なし</h2><p>働く方も会員企業も無料です。支援会は場を用意するだけで、紹介料・成功報酬は受け取りません。</p></div>
</div>
<div class="grid g2" style="gap:24px;margin-bottom:34px">
<div class="card"><span class="eyebrow">働く方・働きたい方</span><h2 class="jz-h2">登録からの流れ</h2><ol class="flow f4" style="margin:14px 0 20px"><li><div><b>メールアドレスで登録</b><p>パスワードは要りません。資格・働き方・地域を選びます（約5分）。</p></div></li><li><div><b>スカウトを待つ・求人をさがす</b><p>届いたスカウトはメールでお知らせします。</p></div></li><li><div><b>受ける・断るを選ぶ</b><p>受けた相手にだけ、お名前と連絡先が伝わります。</p></div></li><li><div><b>直接やりとり</b><p>見学・面接・条件の相談は、先方と直接行います。</p></div></li></ol><a class="btn btn-p" href="touroku.html">登録する・ログイン</a></div>
<div class="card"><span class="eyebrow">会員の病院・介護事業所</span><h2 class="jz-h2">スカウトの流れ</h2><ol class="flow f4" style="margin:14px 0 20px"><li><div><b>会員のメールアドレスでログイン</b><p>事業所・法人・協賛会員が使えます。</p></div></li><li><div><b>人材をさがす</b><p>職種・地域・働き方・資格確認済みで絞り込めます。</p></div></li><li><div><b>スカウトを送る</b><p>毎月30件まで。求人票を付けて送れます。</p></div></li><li><div><b>受けてもらえたら連絡先が届く</b><p>ここからは直接ご連絡ください。</p></div></li></ol><a class="btn btn-p" href="kigyo.html">会員企業のログイン</a> <a class="btn btn-o" href="../member/index.html">会員制度を見る</a></div>
</div>
<div class="grid g2" style="gap:24px">
<div class="card doc" id="rules-w"><h2>働く方のご利用の約束</h2>{li(JZ_RULES_W)}</div>
<div class="card doc" id="rules-c"><h2>求人票を出すとき・スカウトを送るときの約束（会員企業）</h2>{li(JZ_RULES_C)}</div>
</div>
<div class="card doc" style="margin-top:24px"><h2>運営について</h2><table class="info"><tbody>
<tr><th>運営</th><td>{E(SITE["company"])}（{E(SITE["name"])}）</td></tr>
<tr><th>事業の区分</th><td>求人・求職の情報を載せる場の提供（職業安定法の「特定募集情報等提供事業」）。職業紹介（あっせん）は行いません。</td></tr>
<tr><th>届出</th><td>{E(JZ_TODOKE)}</td></tr>
<tr><th>料金</th><td>無料（働く方・会員企業とも）</td></tr>
<tr><th>苦情・相談の窓口</th><td>{E(SITE["company"])}　人材スカウト担当　<a href="mailto:{SITE["mail"]}">{SITE["mail"]}</a>　または <a href="../contact/index.html">相談フォーム</a></td></tr>
<tr><th>個人情報</th><td><a href="../privacy/index.html#jinzai">個人情報の取り扱い（人材スカウト）</a></td></tr>
</tbody></table></div>
</div></section>'''
    page("jinzai/index.html", "人材スカウト（無料）", "医師・看護師・介護士などの有資格者と、医療・介護で働きたい方が無料で登録。名前を伏せたまま、会員の病院・介護事業所からスカウトを受けられます。", "<main id=\"main\">" + body + "</main>", cur="", extra_js=JZ_CSS + consts + '<script src="../keiyaku/config.js"></script><script src="common.js?v=' + ver + '"></script>')

    # ---- 働く方の画面 ----
    bl = "".join(f'<input type="text" id="pBl{i}" maxlength="80" placeholder="{p}" style="margin-bottom:8px">' for i, p in enumerate(["例：社会福祉法人○○会", "例：○○デイサービス", "例：○○病院"]))
    body = ph("人材スカウト　登録・マイページ", "登録・内容の変更・届いたスカウトの確認・求人さがしができます。", [("人材スカウト", "jinzai/index.html"), ("登録・マイページ", None)], "head-5.jpg", "users") + f'''
<section class="sec"><div class="wrap" style="max-width:900px">
{closed}
<div class="card" id="loginBox"></div>
<div id="app" hidden>
<div class="jz-bar"><span id="who"></span><button type="button" class="small-btn" id="logout">ログアウト</button></div>
<p class="err" id="appErr" role="alert" hidden></p>
<nav class="jz-tabs" id="tabBar" role="tablist" hidden><button type="button" role="tab" data-t="sc">届いたスカウト</button><button type="button" role="tab" data-t="jb">求人をさがす</button><button type="button" role="tab" data-t="pf">登録内容</button></nav>
<div data-tv="sc" hidden><p class="err" id="scErr" role="alert" hidden></p><div id="scList"></div></div>
<div data-tv="jb" hidden><div class="jz-f"><select id="fQ" aria-label="職種・資格"></select><select id="fP" aria-label="都道府県"></select><select id="fS" aria-label="働き方"></select><button type="button" class="btn btn-p" id="fGo">さがす</button></div><p class="err" id="jbErr" role="alert" hidden></p><div id="jbList"></div></div>
<div data-tv="pf" hidden><div class="card">
<h2 class="jz-h2" id="newHead">人材スカウトに登録する</h2>
<p class="hint"><span class="req">※必須</span> の欄は必ず入れてください。会員企業に見えるのは、職種・資格、経験、働き方、地域、希望の給与、働き始め、ひとことだけです。</p>
<div class="fld"><label for="pName">お名前 <span class="req">※必須</span></label><p class="hint" style="margin:0 0 6px">会員企業には見えません。スカウトを受けたときだけ伝わります。</p><input type="text" id="pName" maxlength="40" autocomplete="name"></div>
<div class="fld"><label for="pPhone">電話番号（任意）</label><input type="tel" id="pPhone" maxlength="20" autocomplete="tel"></div>
<fieldset class="fld" style="border:0;padding:0"><legend style="font-weight:700;margin-bottom:8px">職種・資格 <span class="req">※必須</span>（8つまで）</legend><div class="jz-ck" id="pQuals"></div><p class="fine" style="margin-top:8px">持っている資格と、働きたい職種を選びます。持っていない資格は選ばないでください。</p></fieldset>
<div class="fld"><label for="pLic">資格証の写真（任意・おすすめ）</label><p class="hint" style="margin:0 0 6px">送ると支援会が確認し、「資格確認済み」と表示します。写真は会員企業には見せません。</p><input type="file" id="pLic" accept="image/*"><p id="licState" style="margin-top:8px"></p></div>
<div class="grid g2" style="gap:0 20px"><div class="fld"><label for="pExp">経験年数</label><select id="pExp"></select></div><div class="fld"><label for="pStart">働き始められる時期</label><select id="pStart"></select></div></div>
<fieldset class="fld" style="border:0;padding:0"><legend style="font-weight:700;margin-bottom:8px">希望の働き方（いくつでも）</legend><div class="jz-ck" id="pStyles"></div></fieldset>
<div class="fld"><span style="font-weight:700;display:block;margin-bottom:8px">働きたい地域 <span class="req">※必須</span>（5つまで）</span><div id="pZones"></div></div>
<div class="fld"><label for="pWage">希望の給与（任意）</label><input type="text" id="pWage" maxlength="60" placeholder="例：月給28万円以上、時給1,300円以上"></div>
<div class="fld"><label for="pPr">ひとこと・経験（任意）</label><p class="hint" style="margin:0 0 6px">お名前・勤務先の名前・連絡先は書かないでください（メールアドレスと電話番号は自動で伏せます）。</p><textarea id="pPr" maxlength="600" placeholder="例：急性期病棟で7年。訪問看護に興味があります。"></textarea></div>
<div class="fld"><span style="font-weight:700;display:block;margin-bottom:6px">見せたくない勤務先（任意・3つまで）</span><p class="hint" style="margin:0 0 6px">ここに書いた会社・法人・事業所には、あなたの登録が表示されません。今の勤務先と、その法人名の両方を書くと確実です。</p>{bl}</div>
<fieldset class="fld" style="border:0;padding:0"><legend style="font-weight:700;margin-bottom:8px">会員企業に見せる</legend><div class="opts radio-opts"><label><input type="radio" name="pub" value="公開" checked><span>見せる（スカウトを受ける）</span></label><label><input type="radio" name="pub" value="非公開"><span>いまは見せない（お休み）</span></label></div></fieldset>
<div id="agreeBox"><label class="agree" style="display:flex;gap:10px;align-items:flex-start;margin:10px 0"><input type="checkbox" id="ag1" style="width:24px;height:24px;flex-shrink:0"><span><a href="index.html#rules-w" target="_blank" rel="noopener">ご利用の約束</a>を読みました。支援会は職業紹介をせず、会員企業と直接やりとりすることを理解しました。</span></label>
<label class="agree" style="display:flex;gap:10px;align-items:flex-start;margin:10px 0 20px"><input type="checkbox" id="ag2" style="width:24px;height:24px;flex-shrink:0"><span><a href="../privacy/index.html#jinzai" target="_blank" rel="noopener">個人情報の取り扱い</a>に同意します。スカウトを受けたとき・求人に声をかけたときに、相手にお名前と連絡先が伝わることに同意します。</span></label></div>
<button type="button" class="btn btn-p" id="pSave">この内容で登録する</button>
<p class="err" id="pfErr" role="alert" hidden></p>
</div>
<div class="card" id="leaveBox" hidden style="margin-top:20px"><h2 class="jz-h2">退会</h2><p class="fine">登録内容と資格証の写真を消し、会員企業から見えなくなります。お休みしたいだけなら、上の「いまは見せない」を選んでください。</p><button type="button" class="small-btn" id="leave">退会する</button></div>
</div>
</div>
</div></section>'''
    page("jinzai/touroku.html", "人材スカウト　登録・マイページ", "人材スカウトへの登録、届いたスカウトの確認、求人さがし。メールアドレスだけで、パスワードなしで使えます。", "<main id=\"main\">" + body + "</main>", extra_js=scripts("touroku.js"))

    # ---- 会員企業の画面 ----
    body = ph("人材スカウト　会員企業の画面", "名前を伏せた登録者をさがしてスカウトを送ったり、求人票を出したりできます。会員（事業所・法人・協賛）は無料です。", [("人材スカウト", "jinzai/index.html"), ("会員企業の画面", None)], "head-1.jpg", "building") + f'''
<section class="sec"><div class="wrap" style="max-width:980px">
{closed}
<div class="card" id="loginBox"></div>
<p class="fine" style="margin-top:14px">会員登録がまだの方は、<a href="../member/apply.html">会員登録の申込み</a>からお申し込みください。</p>
<div id="app" hidden>
<div class="jz-bar"><span id="who"></span><span class="jz-tag new" id="left"></span><button type="button" class="small-btn" id="logout">ログアウト</button></div>
<p class="err" id="appErr" role="alert" hidden></p>
<nav class="jz-tabs" role="tablist"><button type="button" role="tab" data-t="sr">人材をさがす</button><button type="button" role="tab" data-t="st">送ったスカウト・届いた声</button><button type="button" role="tab" data-t="jb">求人票</button><button type="button" role="tab" data-t="rp">支援会への連絡</button></nav>
<div data-tv="sr" hidden><div class="jz-f"><select id="fQ" aria-label="職種・資格"></select><select id="fP" aria-label="都道府県"></select><select id="fS" aria-label="働き方"></select><label class="c"><input type="checkbox" id="fL" style="width:22px;height:22px">資格確認済みだけ</label><button type="button" class="btn btn-p" id="fGo">さがす</button></div><p class="fine" id="srCount"></p><p class="err" id="srErr" role="alert" hidden></p><div id="srList"></div></div>
<div data-tv="st" hidden><p class="err" id="stErr" role="alert" hidden></p><div id="stList"></div></div>
<div data-tv="jb" hidden><p class="err" id="jbErr" role="alert" hidden></p><div id="jbList"></div>
<div class="card"><h2 class="jz-h2">求人票を作る・直す</h2><p class="hint">登録者が見て「話を聞きたい」を送れます。実際の条件を、正確に書いてください。</p>
<div class="fld"><label for="jT">求人のタイトル <span class="req">※必須</span></label><input type="text" id="jT" maxlength="60" placeholder="例：デイサービスの介護職（週3日〜）"></div>
<div class="grid g2" style="gap:0 20px"><div class="fld"><label for="jQ">募集する職種・資格 <span class="req">※必須</span></label><select id="jQ"></select></div><div class="fld"><label for="jS">働き方 <span class="req">※必須</span></label><select id="jS"></select></div></div>
<div class="fld"><label for="jA">勤務地 <span class="req">※必須</span></label><input type="text" id="jA" maxlength="120" placeholder="例：大阪府 大阪市北区（JR天満駅 徒歩5分）"></div>
<div class="fld"><label for="jW">給与 <span class="req">※必須</span></label><input type="text" id="jW" maxlength="120" placeholder="例：時給1,250〜1,400円（資格手当あり）"></div>
<div class="grid g2" style="gap:0 20px"><div class="fld"><label for="jH">勤務時間 <span class="req">※必須</span></label><input type="text" id="jH" maxlength="120" placeholder="例：9:00〜17:00（休憩60分）"></div><div class="fld"><label for="jD">休日 <span class="req">※必須</span></label><input type="text" id="jD" maxlength="120" placeholder="例：日曜・シフト制（月9日）"></div></div>
<div class="fld"><label for="jB">仕事の内容・そのほかの条件</label><textarea id="jB" maxlength="1500" placeholder="例：入浴・食事・送迎の介助。社会保険あり。交通費支給（月2万円まで）。"></textarea></div>
<label style="display:flex;gap:10px;align-items:center;margin:6px 0"><input type="checkbox" id="jPub" checked style="width:22px;height:22px">登録者に見せる（公開）</label>
<label style="display:flex;gap:10px;align-items:flex-start;margin:6px 0 18px"><input type="checkbox" id="ag" style="width:22px;height:22px;flex-shrink:0"><span><a href="index.html#rules-c" target="_blank" rel="noopener">求人票を出すときの約束</a>を読み、内容が正確であることを確かめました。</span></label>
<button type="button" class="btn btn-p" id="jSave">この内容で作る</button> <button type="button" class="small-btn" id="jCancel" hidden>やめる</button>
<p class="err" id="jErr" role="alert" hidden></p></div></div>
<div data-tv="rp" hidden><div class="card"><h2 class="jz-h2">支援会への連絡</h2><p class="hint">不適切な登録・困ったことなどをお知らせください。</p>
<div class="fld"><label for="rpT">対象の番号（任意）</label><input type="text" id="rpT" maxlength="40" placeholder="例：JZ-261219-001"></div>
<div class="fld"><label for="rpB">内容 <span class="req">※必須</span></label><textarea id="rpB" maxlength="600"></textarea></div>
<button type="button" class="btn btn-p" id="rpSend">送る</button><p class="err" id="rpErr" role="alert" hidden></p></div></div>
</div>
</div></section>'''
    page("jinzai/kigyo.html", "人材スカウト　会員企業の画面", "会員の病院・介護事業所が、名前を伏せた有資格者をさがしてスカウトを送ったり、求人票を出したりする画面です。", "<main id=\"main\">" + body + "</main>", extra_js=scripts("kigyo.js"))
