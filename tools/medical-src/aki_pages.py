
# ---- 空き即時照会板（/aki/）。build.py から exec で読み込む ----
AK_CARE = ["要支援1・2", "要介護1", "要介護2", "要介護3", "要介護4", "要介護5", "申請中・未申請", "わからない"]
AK_WHEN = ["すぐ（1週間以内）", "2週間以内", "1か月以内", "退院日が決まったら", "相談して決めたい"]
AK_BUDGET = ["月10万円まで", "月15万円まで", "月20万円まで", "月25万円まで", "月25万円より上でも可", "生活保護", "相談したい"]

def build_aki():
    import json as _j, re as _re, shutil as _sh, hashlib as _h
    here = os.path.dirname(os.path.abspath(__file__))
    out = os.path.join(OUT, "aki"); os.makedirs(out, exist_ok=True)
    src = open(os.path.join(here, "aki_gas.js"), encoding="utf-8").read()
    kinds = list(_j.loads("{" + _re.search(r"var AK_KINDS = \{(.*?)\n\};", src, _re.S).group(1).replace("\n", "") + "}").keys())
    med = _j.loads(_re.search(r"var AK_MED = (\[.*?\]);", src).group(1))
    _sh.copy(os.path.join(here, "aki", "aki.js"), os.path.join(out, "aki.js"))
    demo = "(function(){\n" + "\n".join(open(os.path.join(here, f), encoding="utf-8").read() for f in ("jinzai/demo_shim.js", "jinzai_gas.js", "jinzai/demo_tail.js", "aki_gas.js", "aki/demo_tail.js")) + "\n})();\n"
    open(os.path.join(out, "demo.js"), "w", encoding="utf-8").write(demo)
    ver = _h.md5("".join(open(os.path.join(p_), encoding="utf-8").read() for p_ in (os.path.join(out, "aki.js"), os.path.join(out, "demo.js"), os.path.join(OUT, "jinzai", "common.js"), os.path.join(OUT, "jinzai", "zones.js"))).encode()).hexdigest()[:8]
    consts = "<script>window.JZ_V=" + _j.dumps(ver) + ";window.AKC=" + _j.dumps({"kinds": kinds, "med": med}, ensure_ascii=False) + ";</script>"
    js = (JZ_CSS + "<style>.ak-ans{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:14px 0}.ak-ans .btn{min-height:64px;font-size:1.08rem}</style>" + consts
          + f'<script src="../keiyaku/config.js"></script><script src="../jinzai/zones.js?v={ver}"></script><script src="../jinzai/common.js?v={ver}"></script><script src="aki.js?v={ver}"></script>')
    sel = lambda i, l, ph_: f'<select id="{i}"><option value="">{E(ph_)}</option>' + "".join(f"<option>{E(x)}</option>" for x in l) + "</select>"
    note = '<p class="fine" style="margin-top:14px">支援会は、照会を会員施設へ取り次ぐ「場」を用意しているだけです。施設を選んだり薦めたりはせず、紹介料も受け取りません。入所・利用の決定は、照会元と施設との間で行ってください。</p>'

    # ---- 照会する ----
    body = ph("空き即時照会板", "退院が近い方の受け入れ先を、会員の介護施設・事業所へ一度に問い合わせます。施設はメールのボタンで返事をし、結果は1つの画面にまとまります。照会は無料です。", [("空き即時照会板", None)], "head-5.jpg", "search") + f'''
<section class="sec"><div class="wrap" style="max-width:980px">
<div class="grid g3" style="margin-bottom:30px">
<div class="card"><h2 class="jz-h2">1回の入力で一斉に</h2><p>施設の種類・地域・医療的なことを選ぶと、条件に合う会員施設へまとめて照会が届きます。1件ずつ電話をかける手間がなくなります。</p></div>
<div class="card"><h2 class="jz-h2">返事は1つの画面に</h2><p>「受け入れられる」「検討する」と返した施設は、電話番号つきで上に並びます。返事が来るたびにメールでもお知らせします。</p></div>
<div class="card"><h2 class="jz-h2">個人が分かる情報は不要</h2><p>ご本人のお名前・生年月日などは入れません。詳しいことは、返事をくれた施設と直接お話しください。</p></div>
</div>
<div class="card" id="akForm">
<h2 class="jz-h2">照会する（約3分）</h2>
<p class="hint">病院の退院調整のご担当者、ケアマネジャー、地域包括支援センターの方などがお使いになれます。</p>
<div class="grid g2" style="gap:0 20px">
<div class="fld"><label for="aOrg">病院・事業所名 <span class="req">※必須</span></label><input type="text" id="aOrg" maxlength="80" autocomplete="organization" placeholder="例：○○病院 地域連携室"></div>
<div class="fld"><label for="aPerson">ご担当者のお名前 <span class="req">※必須</span></label><input type="text" id="aPerson" maxlength="40" autocomplete="name" placeholder="例：山田 花子"></div>
<div class="fld"><label for="aEmail">メールアドレス <span class="req">※必須</span></label><input type="email" id="aEmail" maxlength="120" autocomplete="email" inputmode="email" placeholder="例：renkei@example.jp"></div>
<div class="fld"><label for="aTel">電話番号（施設からの連絡用）</label><input type="tel" id="aTel" maxlength="20" autocomplete="tel" inputmode="tel" placeholder="例：06-1234-5678"></div>
</div>
<fieldset class="fld" style="border:0;padding:0"><legend style="font-weight:700;margin-bottom:8px">さがしている施設・サービス <span class="req">※必須</span>（いくつでも）</legend><div class="jz-ck" id="aKinds"></div></fieldset>
<div class="fld"><span style="font-weight:700;display:block;margin-bottom:8px">地域 <span class="req">※必須</span></span><p class="hint">いまは大阪府内の会員施設が対象です。「大阪市（全区）」のように広く選ぶこともできます。</p><div id="aZones"></div></div>
<div class="grid g2" style="gap:0 20px">
<div class="fld"><label for="aCare">要介護度など</label>{sel("aCare", AK_CARE, "選んでください")}</div>
<div class="fld"><label for="aWhen">希望の時期</label>{sel("aWhen", AK_WHEN, "選んでください")}</div>
<div class="fld"><label for="aSex">性別</label>{sel("aSex", ["女性", "男性", "答えない"], "選んでください")}</div>
<div class="fld"><label for="aBudget">費用の目安（月あたり）</label>{sel("aBudget", AK_BUDGET, "選んでください")}</div>
</div>
<fieldset class="fld" style="border:0;padding:0"><legend style="font-weight:700;margin-bottom:8px">医療的なこと（あてはまるもの）</legend><div class="jz-ck" id="aMed"></div></fieldset>
<div class="fld"><label for="aNote">補足（任意）</label><textarea id="aNote" maxlength="600" placeholder="例：車いすを使用。ご家族は週末に面会を希望。"></textarea></div>
<label style="display:flex;gap:10px;align-items:flex-start;margin:6px 0 18px"><input type="checkbox" id="aAg" style="width:22px;height:22px;flex-shrink:0"><span>ご本人のお名前・生年月日・住所など、個人が分かることは書いていません。照会の内容は、条件に合う会員施設に届きます。</span></label>
<button type="button" class="btn btn-p" id="aSend">照会を送る</button>
<p class="err" id="aErr" role="alert" hidden></p>
</div>
<div class="card" id="akDone" hidden><h2 class="jz-h2">受け付けました</h2><p class="jz-ok" id="akDoneMsg"></p><p id="akDoneMsg2"></p><p class="fine">メールが届かないときは、迷惑メールのフォルダもご確認ください。</p></div>
{note}
<div class="card" style="margin-top:24px"><h2 class="jz-h2">会員の施設・事業所の方へ</h2><p>会員になると、条件に合う照会がメールで届きます。返事はボタンを押すだけです。<a href="../member/apply.html">会員登録の申込み</a></p></div>
</div></section>'''
    page("aki/index.html", "空き即時照会板（無料）", "退院が近い方の受け入れ先を、大阪府内の会員の介護施設・事業所へ一度に照会。施設はボタンで返事をし、結果は1つの画面にまとまります。", "<main id=\"main\">" + body + "</main>", extra_js=js)

    # ---- 結果を見る ----
    body = ph("照会の結果", "照会した施設からの返事が、ここにまとまります。", [("空き即時照会板", "aki/index.html"), ("照会の結果", None)], "head-5.jpg", "search") + f'''
<section class="sec"><div class="wrap" style="max-width:980px">
<p class="err" id="akErr" role="alert" hidden></p>
<div id="akRes" hidden>
<div class="card jz-card"><h2 class="jz-h2">照会の内容</h2><div id="akReq"></div></div>
<div class="jz-bar"><p id="akSum" style="margin:0;font-size:1.08rem"></p><span><button type="button" class="small-btn" id="akReload">最新の返事を読み込む</button> <button type="button" class="small-btn" id="akClose" hidden>照会を終わりにする</button></span></div>
<div id="akList"></div>
{note}
</div>
</div></section>'''
    page("aki/kekka.html", "空き照会の結果", "空き即時照会板で照会した結果の画面です。", "<main id=\"main\">" + body + "</main>", extra_js=js)

    # ---- 施設の返事 ----
    body = ph("空き照会への返事", "受け入れられるかどうかを、ボタンで選んでください。", [("空き即時照会板", "aki/index.html"), ("返事をする", None)], "head-5.jpg", "search") + f'''
<section class="sec"><div class="wrap" style="max-width:980px">
<p class="err" id="akAErr" role="alert" hidden></p>
<div id="akAns" hidden>
<div class="card jz-card"><span class="eyebrow">照会先</span><h2 class="jz-h2" id="akFac"></h2><div id="akReq2"></div></div>
<div class="card jz-card"><h2 class="jz-h2">返事を選ぶ</h2>
<div class="fld"><label for="akC">ひとこと（任意）</label><textarea id="akC" maxlength="300" placeholder="例：2月上旬に1床空きます。一度ご相談ください。"></textarea></div>
<div class="ak-ans"><button type="button" class="btn" data-a="yes">受け入れられる</button><button type="button" class="btn" data-a="maybe">検討する（相談したい）</button><button type="button" class="btn" data-a="no">今回は難しい</button></div>
<p class="fine" id="akNow"></p>
<p class="fine">「受け入れられる」「検討する」を選ぶと、照会元の連絡先が表示され、照会元にも貴施設の連絡先が届きます。</p>
<p class="jz-ok" id="akAOk" hidden></p>
<div id="akCon"></div>
</div>
{note}
</div>
</div></section>'''
    page("aki/kaito.html", "空き照会への返事", "会員施設が空き照会に返事をする画面です。", "<main id=\"main\">" + body + "</main>", extra_js=js)
    for f_ in ("aki/kekka.html", "aki/kaito.html"):
        pth = os.path.join(OUT, f_); t_ = open(pth, encoding="utf-8").read()
        open(pth, "w", encoding="utf-8").write(t_.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"', 1))
