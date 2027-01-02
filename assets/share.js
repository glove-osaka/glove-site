/* 家じまい123：各カードに（2026-12-30 改：置き場所をカードごとに決め、ほかのボタンと重なったら自動でよける）「このカードを紹介する」（X・Facebook・Threads・LINE・スマホの共有・リンクのコピー）を付ける 2026-12-30
   ・共有するのはカードの紹介ページ（/カード名/）だけ。受け取った手紙の中身（#以降）は共有しない
   ・作る画面を開いている間（下に「LINEで送る」が出ている間）はかくす */
(function () {
  if (window.__iejShare) return; window.__iejShare = 1;
  var D = document, dir = (location.pathname.split('/')[1] || ''); if (!dir) return;
  var base = location.origin + '/' + dir + '/';
  var MSG = ["ashiato-neko", "birthday", "birthday-waltz", "candle", "hanbun-no-e", "hatsuhinode-2027", "hitsuji-2027", "hitsuji-nenga", "hoshi-nenga", "itodenwa", "kaiun-2027", "kinenshashin", "koneko-nenga", "kumori-mado", "michi-neko", "mikan", "mochi-nenga", "neko-choco", "neko-haha", "neko-hashi", "neko-hina", "neko-mamemaki", "neko-naisho", "neko-tegami", "neko-uragawa", "nenga-neko", "nenmatsu-neko", "nidomiru", "okurimono", "omochi", "otoshimono-neko", "oyasumi-machi", "red-thread", "renshu-neko", "senaka-neko", "sora-neko", "thanks-cat", "tobidasu-nenga", "tobira-neko", "toshikoshi", "toshikoshi-2026", "ushiromuki-neko", "xmas", "xmas-kuma", "yukidama-hitsuji"], NAME = {"kumori-mado": "くもり窓のありがとう", "toshikoshi-2026": "年越しのごあいさつ", "hoshi-nenga": "小さな星の年賀状", "toshikoshi": "年を越す挨拶状", "sora-neko": "空からの、さいごの配達", "nenmatsu-neko": "あかりをはこぶ猫", "tobira-neko": "一枚のカードから 2027（猫の年賀状）", "koneko-nenga": "年賀状から、子猫が出てきた", "nenga-neko": "ひつじ雲と子猫", "hitsuji-nenga": "はがきが名前になる年賀状", "tobidasu-nenga": "町が飛び出す年賀状", "hitsuji-2027": "羊2027匹の年賀はがき", "hatsuhinode-2027": "初日の出の正体", "omochi": "空飛ぶお餅と初日の出", "mochi-nenga": "ふくらみすぎた、お餅", "yukidama-hitsuji": "雪玉の中の年賀状", "kaiun-2027": "開運 ― 2027", "neko-mamemaki": "泣き虫おにと、6匹の豆まき", "neko-hina": "ひとりぼっちの、おひなさま", "neko-choco": "このチョコ、だれの？", "neko-haha": "止まった製造所と、ひみつの部品", "red-thread": "一本の赤い糸", "ushiromuki-neko": "うしろ向きの猫", "hanbun-no-e": "半分だけの絵", "michi-neko": "道をまちがえた猫", "senaka-neko": "小さくなる背中", "otoshimono-neko": "ねこの落とし物屋", "oyasumi-machi": "おやすみ、町", "renshu-neko": "練習する猫", "ashiato-neko": "足あとのありがとう", "itodenwa": "赤い糸電話", "mikan": "最後のみかん", "neko-mirai": "未来から届いた、一通の手紙。", "neko-ehon": "ねこの動くえほん 第1話『金のさかなと、ちいさなうそ』", "neko-ehon-2": "ねこの動くえほん 第2話『ゆきみちと、いつつのかさ』", "neko-ehon-3": "ねこの動くえほん 第3話『おにの しまの、まめの き』", "neko-ehon-4": "ねこの動くえほん 第4話『ろっぴきの おんがくたい』", "neko-ehon-5": "ねこの動くえほん 第5話『はるを まつ、ちいさな たね』", "neko-ehon-6": "ねこの動くえほん 第6話『かぐやねこと、ほしの ふね』", "neko-ehon-7": "ねこの動くえほん 第7話『うみの そこの、わすれもの』", "neko-ehon-8": "ねこの動くえほん 第8話『ちいさな ねこと、ねむれない りゅう』", "neko-ehon-9": "ねこの動くえほん 第9話『しろねこの、ひみつの はたおり』", "neko-ehon-10": "ねこの動くえほん 第10話『はだかの おうさまと、いっぽんの わら』", "neko-ehon-11": "ねこの動くえほん 第11話『こおりの こころと、おひさまの たね』", "neko-ehon-12": "ねこの動くえほん 第12話『とまった とけいと、あべこべの くに』", "neko-ehon-13": "ねこの動くえほん 第13話『きょじんの くにの、ながぐつねこ』", "neko-ehon-14": "ねこの動くえほん 第14話『ピラミッドと、きんいろの つづら』", "neko-jibun": "いま、いちばん確かめたいわたし", "neko-myoji": "猫の苗字帳", "neko-ehon-15": "ねこの動くえほん 第15話『ほしの きしゃと、いろの ちがう ねこ』", "neko-ehon-16": "ねこの動くえほん 第16話『わらわない サーカス』", "neko-ehon-17": "ねこの動くえほん 第17話『あらしの うみと、たからの ちず』", "neko-ehon-18": "ねこの動くえほん 第18話『ねこの いない じゅうにし』", "neko-ehon-19": "ねこの動くえほん 第19話『きえる みのと、わらう てんぐ』", "neko-ehon-20": "ねこの動くえほん 第20話『ゆきの もりの、おおきな てぶくろ』", "neko-ehon-21": "ねこの動くえほん 第21話『ジャングルの ききみみずきん』", "neko-ehon-22": "ねこの動くえほん 第22話『いしに ささった つるぎ』", "neko-ehon-23": "ねこの動くえほん 第23話『よなかの おもちゃやさん』", "neko-ehon-24": "ねこの動くえほん 第24話『りゅうの めと、まほうの ふで』", "neko-ehon-25": "ねこの動くえほん 第25話『やまを うごかした ねこ』", "neko-ehon-26": "ねこの動くえほん 第26話『きりの おばけホテル』", "neko-ehon-27": "ねこの動くえほん 第27話『しんかいの ふしぎな はこ』", "neko-ehon-28": "ねこの動くえほん 第28話『もりの へんてこ レストラン』", "neko-ehon-29": "ねこの動くえほん 第29話『ききゅうで せかい いっしゅう』", "neko-ehon-30": "ねこの動くえほん 第30話『きえた おはなしと、24ひきの ねこ』", "neko-ehon-31": "ねこの動くえほん 第31話『いそげ！ ゆうびんねこ』", "neko-ehon-32": "ねこの動くえほん 第32話『しずくと、いしの もん』", "neko-ehon-33": "ねこの動くえほん 第33話『いどの なかの カエルねこ』", "neko-ehon-34": "ねこの動くえほん 第34話『わらいを なくした おひめさま』", "neko-ehon-35": "ねこの動くえほん 第35話『めいたんていと、きえた ケーキ』", "neko-ehon-36": "ねこの動くえほん 第36話『かがみの みずうみ』", "neko-ehon-37": "ねこの動くえほん 第37話『ガラクタやまの たからもの』", "neko-ehon-38": "ねこの動くえほん 第38話『つきへ いった ねこ』", "neko-ehon-39": "ねこの動くえほん 第39話『たけばやしの ちいさな でし』", "neko-ehon-40": "ねこの動くえほん 第40話『おうさまの みみの ひみつ』", "neko-ehon-41": "ねこの動くえほん 第41話『ゆきだるまと、いちにちだけの ともだち』", "neko-ehon-42": "ねこの動くえほん 第42話『まほうがっこうの でし』", "neko-ehon-43": "ねこの動くえほん 第43話『にがい くすりと、あまい ことば』", "neko-ehon-44": "ねこの動くえほん 第44話『そうげんの しろい うま』", "neko-ehon-45": "ねこの動くえほん 第45話『むじんとうの ひみつきち』", "neko-ehon-46": "ねこの動くえほん 第46話『ゾウって どんな いきもの？』", "neko-ehon-47": "ねこの動くえほん 第47話『みどりの もりの ちいさな ゆみ』", "neko-ehon-48": "ねこの動くえほん 第48話『ひとしずくの だいぼうけん』", "neko-ehon-49": "ねこの動くえほん 第49話『たいようが かくれた ひ』", "neko-himiko": "ひみこ ものがたり", "neko-shikotei": "しこうてい ものがたり", "neko-hangul": "ハングル ものがたり", "neko-london": "ロンドン大火 ものがたり", "neko-torisetsu": "猫が書く、あなたの取扱説明書（ねこトリ）", "neko-taishi": "しょうとくたいし ものがたり", "neko-taika": "たいかの かいしん", "neko-mamori": "わたしを守る、三つの光", "neko-daibutsu": "ならの だいぶつ", "neko-murasaki": "むらさきしきぶ ものがたり", "neko-genji": "げんじものがたり", "neko-genpei": "げんぺい ものがたり", "neko-genko": "げんこう ものがたり", "neko-kojiki": "古事記　神さまの物語", "neko-shintoki": "しんとうき（ギリシャの神々の はじまり）", "neko-sensei": "つづきは、また明日。", "neko-sora": "1時間目『空は、なんで 青いの？』", "neko-takara": "1時間目『宝って、なに？』", "neko-kami": "1時間目『紙を 42回 折ると、月に 届く？』", "neko-hatoga": "1時間目『「は」と「が」で、話が 変わる』", "neko-eigo": "1時間目『英語だと 思ったら、ちがった 言葉』", "neko-uchu": "1時間目『宇宙で、おしっこは どうする？』", "neko-hai": "1時間目『「はい」で 首を 横に ふる 国がある』", "neko-akubi": "1時間目『なぜ、あくびは うつる？』", "neko-enuma": "エヌマ・エリシュ（バビロニアの せかいの はじまり）", "neko-edda": "エッダ（ほくおうの かみがみの ものがたり）", "neko-sangoku": "三国遺事（さんごくいじ）", "neko-kazoku": "家族の中の、わたしの席", "neko-ashiato": "わたしが残した、足あと", "neko-genki": "わたしの元気、どこにある", "neko-kasa": "雨の日の、わたしの傘", "neko-tobira": "ふたつの扉と、わたし", "neko-hoshi": "夜空の、つながり星図", "neko-udemae": "わたしの、腕前帳", "neko-kagami": "鏡に うつらない、わたし", "neko-umaredoshi": "生まれた年の、猫の町", "neko-zense": "前世の、忘れもの", "neko-uranai": "占猫術（せんびょうじゅつ）", "neko-juni": "十二匹と、化け猫の宿（全5話）", "neko-tantei": "6匹の探偵団 第1話『消えた、大きな鯛』", "neko-eki": "一日だけ、開く駅", "neko-hashi": "昼の3匹と、夜の3匹", "neko-bijutsukan": "夜の美術館と、動いてはいけない6匹", "neko-uragawa": "ただいま、うらがわで準備中", "thanks-cat": "ねこのありがとうカード", "neko-tegami": "とどかなかった手紙", "nidomiru": "二度、見てください", "okurimono": "大きすぎる贈り物", "kinenshashin": "失敗だらけの記念写真", "neko-naisho": "ないしょの6匹", "candle": "消えないろうそく", "birthday-waltz": "オルゴールの舞踏会", "birthday": "ひみつの誕生日会", "xmas": "猫のクリスマスカード", "xmas-kuma": "子グマのクリスマスカード"}; /* mk_cards.py が自動で書く */
  function og(p) { var e = D.querySelector('meta[property="og:' + p + '"]'); return e ? (e.getAttribute('content') || '').replace(/\s+/g, ' ').trim() : ''; }
  // 題名：メッセージカードは今までどおりページの題名。ほかは og:title（受け取る人向けの「〜が届きました」の時だけ、作品名）
  function dtitle() { return (D.title || '').replace(/\s*[｜|].*$/, '').trim(); }
  function title() {
    if (MSG.indexOf(dir) >= 0) return dtitle() || NAME[dir] || '家じまい123のWEBカード';
    var t = og('title'); if (!t || /(とどき|届き|とどい|届い)(まし|てい)/.test(t)) t = NAME[dir] || t;
    return t || dtitle() || '家じまい123のWEBカード';
  }
  function url(src) { return base + '?utm_source=' + src + '&utm_medium=social&utm_campaign=card_share'; }
  // 紹介の文：メッセージカードは今までの文。ほかは、その作品の紹介の一文（og:description）
  function text() {
    var d = og('description');
    if (MSG.indexOf(dir) >= 0 || !d) return '普段は言えない「ありがとう」や「ごめんね」を、動くカードで届けられます。\n『' + title() + '』';
    if (d.length > 110) d = d.slice(0, 109) + '…';
    var ti = title(), core = ti.replace(/^.*『(.+)』.*$/, '$1');
    if (d.indexOf(core) >= 0) return d; // 紹介の一文に題名が入っている時は、題名を重ねない
    return d + '\n' + (/『/.test(ti) ? ti : '『' + ti + '』');
  }
  function track(n) { try { if (window.gtag) gtag('event', 'card_share', { card: dir, network: n }); } catch (e) { } }
  var css = D.createElement('style');
  css.textContent = '#iej-share-btn{position:fixed;right:calc(env(safe-area-inset-right,0px) + 10px);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:2147482990;height:40px;padding:0 14px 0 11px;border-radius:20px;border:1px solid rgba(255,255,255,.35);background:rgba(20,20,20,.62);color:#fff;font:700 13px/40px sans-serif;letter-spacing:.04em;display:flex;align-items:center;gap:6px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:0 3px 12px rgba(0,0,0,.3);-webkit-tap-highlight-color:transparent}'
    + '#iej-share-btn svg{width:17px;height:17px}'
    + '#iej-share{position:fixed;inset:0;z-index:2147483100;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45)}'
    + '#iej-share.on{display:flex}'
    + '#iej-share .pn{width:min(100%,460px);box-sizing:border-box;background:#fff;color:#222;border-radius:18px 18px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px);font:15px/1.6 sans-serif;text-align:left}'
    + '#iej-share h2{margin:0 0 4px;font-size:17px}#iej-share p{margin:0 0 12px;font-size:12.5px;color:#555}'
    + '#iej-share .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'
    + '#iej-share .gr a,#iej-share .gr button{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:12px;border:0;font:700 14px/1.2 sans-serif;color:#fff;text-decoration:none;cursor:pointer;text-align:center;padding:4px}'
    + '#iej-share .x{background:#000}#iej-share .fb{background:#1877F2}#iej-share .th{background:#101010}#iej-share .ln{background:#06C755}#iej-share .ot{background:#5b6470}#iej-share .cp{background:#1f7a4d}'
    + '#iej-share p.br{margin:12px 0 0;font-size:13px;line-height:1.7;color:#333}#iej-share p.br a{color:#1f6b45;font-weight:700}#iej-share .cl{display:block;width:100%;margin-top:12px;min-height:46px;border-radius:12px;border:1px solid #ccc;background:#f4f4f4;color:#222;font:700 15px sans-serif;cursor:pointer}';
  // 置き場所：tl＝左上 tr＝右上 br＝右下 bl＝左下 tc＝上の中央。全カードの各場面で、ほかのボタンと重ならない所を調べて決めた（2026-12-30）
  var PL = { tl: 'top:calc(env(safe-area-inset-top,0px) + 10px);left:calc(env(safe-area-inset-left,0px) + 10px);right:auto;bottom:auto;transform:none',
    tr: 'top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);left:auto;bottom:auto;transform:none',
    br: 'bottom:calc(env(safe-area-inset-bottom,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);top:auto;left:auto;transform:none',
    bl: 'bottom:calc(env(safe-area-inset-bottom,0px) + 10px);left:calc(env(safe-area-inset-left,0px) + 10px);top:auto;right:auto;transform:none',
    tc: 'top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;right:auto;bottom:auto;transform:translateX(-50%)' };
  var POS = {"omochi": "bl", "neko-ehon": "tl", "neko-ehon-2": "tl", "neko-ehon-3": "tl", "neko-ehon-4": "tl", "neko-ehon-5": "tl", "neko-ehon-6": "tl", "neko-ehon-7": "tl", "neko-ehon-8": "tl", "neko-ehon-9": "tl", "neko-ehon-10": "tl", "neko-ehon-11": "tl", "neko-ehon-12": "tl", "neko-ehon-13": "tl", "neko-ehon-14": "tl", "neko-ehon-15": "tl", "neko-ehon-16": "tl", "neko-ehon-17": "tl", "neko-ehon-18": "tl", "neko-ehon-19": "tl", "neko-ehon-20": "tl", "neko-ehon-21": "tl", "neko-ehon-22": "tl", "neko-ehon-23": "tl", "neko-ehon-24": "tl", "neko-ehon-25": "tl", "neko-ehon-26": "tl", "neko-ehon-27": "tl", "neko-ehon-28": "tl", "neko-ehon-29": "tl", "neko-ehon-30": "tl", "neko-ehon-31": "tl", "neko-ehon-32": "tl", "neko-ehon-33": "tl", "neko-ehon-34": "tl", "neko-ehon-35": "tl", "neko-ehon-36": "tl", "neko-ehon-37": "tl", "neko-ehon-38": "tl", "neko-ehon-39": "tl", "neko-ehon-40": "tl", "neko-ehon-41": "tl", "neko-ehon-42": "tl", "neko-ehon-43": "tl", "neko-ehon-44": "tl", "neko-ehon-45": "tl", "neko-ehon-46": "tl", "neko-ehon-47": "tl", "neko-ehon-48": "tl", "neko-ehon-49": "tl", "neko-himiko": "tl", "neko-shikotei": "tl", "neko-hangul": "tl", "neko-london": "tl", "neko-taishi": "tl", "neko-taika": "tl", "neko-daibutsu": "tl", "neko-murasaki": "tl", "neko-genji": "tl", "neko-kojiki1": "tl", "neko-shintoki": "tl", "neko-kojiki": "tl", "neko-enuma": "tl", "neko-edda": "tl", "neko-sangoku": "tl", "neko-genpei": "tl", "neko-genko": "tl", "neko-kojiki2": "tl", "ashiato-neko": "bl", "birthday": "tl", "birthday-waltz": "tl", "candle": "br", "hanbun-no-e": "tl", "hatsuhinode-2027": "br", "hitsuji-2027": "br", "hitsuji-nenga": "br", "hoshi-nenga": "tl", "itodenwa": "br", "kaiun-2027": "tl", "keito-hitsuji": "tl", "kinenshashin": "br", "koneko-nenga": "br", "kumori-mado": "tl", "michi-neko": "tl", "mikan": "br", "neko-bijutsukan": "br", "neko-choco": "br", "neko-eki": "tl", "neko-haha": "br", "neko-hashi": "br", "neko-hina": "br", "neko-mamemaki": "br", "neko-mirai": "tl", "neko-naisho": "br", "neko-tegami": "br", "neko-uragawa": "br", "nenga-neko": "br", "nenmatsu-neko": "br", "nidomiru": "br", "okurimono": "br", "otoshimono-neko": "tl", "oyasumi-machi": "tl", "red-thread": "br", "renshu-neko": "tl", "senaka-neko": "tl", "sora-neko": "bl", "thanks-cat": "br", "tobidasu-nenga": "br", "tobira-neko": "bl", "toshikoshi": "tl", "toshikoshi-2026": "br", "ushiromuki-neko": "tl", "xmas": "tl", "xmas-kuma": "tl", "yukidama-hitsuji": "tl"};
  var HIDE = { 'neko-ehon': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-2': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-3': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-4': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-5': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-6': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-7': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-8': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-9': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-10': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-11': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-12': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-13': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-14': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-15': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-16': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-17': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-18': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-19': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-20': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-21': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-22': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-23': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-24': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-25': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-26': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-27': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-28': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-29': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-30': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-31': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-32': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-33': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-34': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-35': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-36': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-37': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-38': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-39': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-40': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-41': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-42': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-43': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-44': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-45': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-46': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-47': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-48': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-ehon-49': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-himiko': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-shikotei': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-hangul': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-london': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-taishi': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-taika': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-daibutsu': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-murasaki': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-genji': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-kojiki1': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-shintoki': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-kojiki': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-enuma': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-edda': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-sangoku': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-genpei': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-genko': /(^|\s)(yomu|asobi)(\s|$)/, 'neko-kojiki2': /(^|\s)(yomu|asobi)(\s|$)/ };
  var first = POS[dir] || 'tl', ORDER = [first].concat(['tl', 'tr', 'br', 'bl', 'tc'].filter(function (k) { return k !== first; })), cur = '';
  D.head.appendChild(css);
  var b = D.createElement('button'); b.type = 'button'; b.id = 'iej-share-btn'; b.setAttribute('aria-label', 'このカードを紹介する');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/></svg>紹介する';
  var sh = D.createElement('div'); sh.id = 'iej-share'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', 'このカードを紹介する');
  sh.innerHTML = '<div class="pn"><h2>このカードを紹介する</h2><p>カードの紹介ページを共有します。受け取った手紙の中身やお名前は共有されません。</p><div class="gr">'
    + '<a class="x" data-n="x" target="_blank" rel="noopener">X</a>'
    + '<a class="fb" data-n="facebook" target="_blank" rel="noopener">Facebook</a>'
    + '<a class="th" data-n="threads" target="_blank" rel="noopener">Threads</a>'
    + '<a class="ln" data-n="line" target="_blank" rel="noopener">LINE</a>'
    + '<button type="button" class="ot" data-n="native">そのほか<br>（インスタ等）</button>'
    + '<button type="button" class="cp" data-n="copy">リンクを<br>コピー</button>'
    + '</div><p class="br">家族が集まるときに：<a href="/omoide/" target="_blank" rel="noopener">思い出の品の台帳</a>・<a href="/tetsuzuki/" target="_blank" rel="noopener">手続きのしおり</a>（どちらも無料）</p><button type="button" class="cl">閉じる</button></div>';
  function fill() {
    var t = text();
    sh.querySelector('.x').href = 'https://x.com/intent/post?text=' + encodeURIComponent(t + '\n#WEBカード') + '&url=' + encodeURIComponent(url('x'));
    sh.querySelector('.fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url('facebook'));
    sh.querySelector('.th').href = 'https://www.threads.net/intent/post?text=' + encodeURIComponent(t + '\n' + url('threads'));
    sh.querySelector('.ln').href = 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(url('line_share')) + '&text=' + encodeURIComponent(t);
  }
  function open() { fill(); sh.classList.add('on'); track('open'); }
  function close() { sh.classList.remove('on'); }
  b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
  sh.addEventListener('click', function (e) {
    if (e.target === sh || e.target.classList.contains('cl')) { close(); return; }
    var a = e.target.closest('[data-n]'); if (!a) return;
    var n = a.dataset.n; track(n);
    if (n === 'native') {
      e.preventDefault();
      if (navigator.share) navigator.share({ title: title(), text: text(), url: url('native') }).catch(function () { });
      else { n = 'copy'; }
    }
    if (n === 'copy') {
      e.preventDefault();
      var u = url('copy'), done = function () { a.innerHTML = 'コピー<br>しました'; setTimeout(function () { a.innerHTML = 'リンクを<br>コピー'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(done, function () { prompt('このリンクをコピーしてください', u); });
      else prompt('このリンクをコピーしてください', u);
    }
  });
  // 作る画面（下の「LINEで送る」）が出ている間はかくす
  function place(k) { cur = k; b.style.cssText = PL[k] + ';display:flex'; }
  // ボタンの下に、押せるもの（カードのボタンなど）があるか。画面いっぱいの「タップで開く」は数えない
  function covered() {
    var r = b.getBoundingClientRect(); if (!r.width) return false;
    var vw = innerWidth, vh = innerHeight, pts = [[r.left + 3, r.top + 3], [r.right - 3, r.top + 3], [r.left + 3, r.bottom - 3], [r.right - 3, r.bottom - 3], [(r.left + r.right) / 2, (r.top + r.bottom) / 2]];
    b.style.visibility = 'hidden';
    var hit = pts.some(function (p) {
      var e = D.elementFromPoint(p[0], p[1]); if (!e || sh.contains(e)) return false;
      var t = e.closest('button,a,input,select,textarea,label,[role=button],[onclick]');
      return t && !(t.offsetWidth >= vw * 0.9 && t.offsetHeight >= vh * 0.8);
    });
    b.style.visibility = ''; return hit;
  }
  function sync() {
    if (sh.classList.contains('on')) return;
    var bar = D.getElementById('iej-linebar'); var busy = bar && getComputedStyle(bar).display !== 'none' && bar.getClientRects().length > 0;
    // 物語やゲームの間はかくすカード（表紙の画面だけに出す）
    if (!busy && HIDE[dir] && HIDE[dir].test(D.body.className)) busy = true;
    if (busy) { b.style.display = 'none'; return; }
    if (!cur || b.style.display === 'none') place(cur || first);
    if (!covered()) return;
    // 重なったら、空いている角へ移す。どこも空いていなければ、いったんかくす
    for (var i = 0; i < ORDER.length; i++) { place(ORDER[i]); if (!covered()) return; }
    b.style.display = 'none';
  }
  function start() { D.body.appendChild(b); D.body.appendChild(sh); place(first); sync(); setInterval(sync, 500); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
