#!/usr/bin/env python3
"""無料で使えるカードの一覧ページ（cards/index.html）を作る。about/index.html の外枠を使う。何度実行しても同じ結果。
使い方：python3 -W ignore tools/mk_cards.py"""
import re, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
U = 'https://iejimai123.jp/cards/'
T = '大切な人に「ありがとう」を届ける無料カード｜動く年賀状・年末のあいさつ・赤い糸・猫とクマ｜家じまい123'
D = '家じまい123から、どなたでも無料で使えるカードです。猫やクマが動く、年賀状・年末・感謝・クリスマスのカード。名前とメッセージを入れて、LINEやメールで大切な人へ送れます。登録・ログインは不要です。'

# 季節：s=開始(月,日) e=終了(月,日)。おすすめの表示に使う
CARDS = [
 dict(id='kumori', ln=('ショート', '約35秒'), href='../kumori-mado/', make='../kumori-mado/', img='kumori', name='くもり窓のありがとう', kind='nenmatsu', tag='年末のごあいさつ', s=(12, 1), e=(12, 31),
      desc='年内に送る、年末のごあいさつです。くもった窓に相手のお名前が書かれ、指でふくとポニーが待っています。窓が開くと、感謝の言葉が灯りになって夜空へ昇ります。文例は14種類の相手別。だれでも名前を入れて送れます。',
      facts=['触れるのは2回', '文例は14種類の相手別', '開くとすぐ作る画面']),
 dict(id='toshi26', ln=('ショート', '約1分'), href='../toshikoshi-2026/#mihon', make='../toshikoshi-2026/#make', img='toshi26', name='年越しのごあいさつ', kind='nenmatsu', tag='年末のごあいさつ', s=(12, 1), e=(1, 1),
      desc='除夜の鐘を、ひとつ ついてみてください。名前と文面を入れて、年越しのごあいさつを送れます。',
      facts=['鐘をついて始まる', '名前と文面を入れて送れる', '曲あり']),
 dict(id='hoshinenga', ln=('ショート', '約45秒'), href='../hoshi-nenga/', make='../hoshi-nenga/', img='hoshinenga', name='小さな星の年賀状', kind='nenmatsu', tag='年賀状・お正月', s=(1, 1), e=(1, 15),
      desc='大きな2026の中に、小さな星がひとつ。ポニーが春夏秋冬を歩き、除夜の鐘のあと、羊へたすきを渡します。たすきには相手のお名前。文例は14種類の相手別。だれでも名前を入れて送れます。',
      facts=['触れるのは2回', '文例は14種類の相手別', '開くとすぐ作る画面']),
 dict(id='toshikoshi', ln=('ショート', '約30秒'), href='../toshikoshi/#mihon', make='../toshikoshi/#make', img='toshikoshi', name='年を越す挨拶状', kind='nenmatsu', tag='年末のご挨拶・年賀状', s=(12, 1), e=(1, 15),
      desc='鐘をつくと、午年の白馬が春夏秋冬を駆けぬけ、一年のお礼を届けます。年が明けてから開くと、羊が年を受け取り、初日の出と新年のご挨拶に変わる、二度楽しめる挨拶状です。送る相手に合わせた文例つきです。',
      facts=['年内と年明けで2度楽しめる', '相手に合わせた文例つき', 'お返しも送れる']),
 dict(id='sora', ln=('ミドル', '約1分半'), href='../sora-neko/', make='../sora-neko/#make', img='sora', name='空からの、さいごの配達', kind='nenmatsu', tag='年末のあいさつ', s=(12, 26), e=(12, 31),
      desc='雲の上の小さな郵便局で働く猫のえるちゃんが、今年さいごの手紙を届けに飛び立ちます。光をあつめ、風に飛ばされた手紙を追いかけて。最後にえるちゃんをなでると、手紙の言葉がよみがえります。',
      facts=['指で操作して進む', '名前と文章を入れて送れる', '音あり']),
 dict(id='nenmatsu', ln=('ショート', '約40秒'), href='../nenmatsu-neko/', make='../nenmatsu-neko/#make', img='nenmatsu', name='あかりをはこぶ猫', kind='nenmatsu', tag='年末のあいさつ', s=(12, 26), e=(12, 31),
      desc='ちょうちんに灯りをともすと、猫が春夏秋冬の景色を歩いていきます。除夜の鐘のあと、灯籠が夜空で「ありがとう」の文字に。一年のお礼を伝えるカードです。',
      facts=['タップ3回で便りまで', '曲あり']),
 dict(id='tobira', ln=('ショート', '約45秒'), href='../tobira-neko/', make='../tobira-neko/#make', img='tobira', name='一枚のカードから 2027（猫の年賀状）', kind='nenmatsu', tag='年賀状', s=(1, 1), e=(1, 15),
      desc='カードにふれると猫が動き出し、扉の向こうに富士山が現れます。',
      facts=['宛名と文章を入れて送れる', '音あり']),
 dict(id='koneko', ln=('ショート', '約40秒'), href='../koneko-nenga/', make='../koneko-nenga/#make', img='koneko', name='年賀状から、子猫が出てきた', kind='nenmatsu', tag='年賀状', s=(1, 1), e=(1, 15),
      desc='書きかけの年賀状から子猫が飛び出して、いたずらの足あとが梅の花に。最後は鏡もちの上にちょこんと座って、年賀状が完成します。はがきの画像で保存・印刷もできます。',
      facts=['タップ3回で便りまで', 'はがきで印刷できる', '寒中見舞いにも', '曲あり']),
 dict(id='nenga', ln=('ショート', '約40秒'), href='../nenga-neko/', make='../nenga-neko/#make', img='nenga', name='ひつじ雲と子猫', kind='nenmatsu', tag='お正月のあいさつ', s=(1, 1), e=(1, 15),
      desc='子猫が子羊に乗って、元日の空を旅します。大きな筆で「賀正」と書いて、肉球のはんこをぽん。喪中の方へ送れる寒中見舞いの形も選べます。',
      facts=['タップ3回で便りまで', '寒中見舞いにも', '曲あり']),
 dict(id='hagaki', ln=('ショート', '約30秒'), href='../hitsuji-nenga/#mihon', make='../hitsuji-nenga/#make', img='hagaki', name='はがきが名前になる年賀状', kind='nenmatsu', tag='年賀状・お正月', s=(1, 1), e=(1, 15),
      desc='はがきの中の羊が、頭突きではがきを砕きます。破片が相手のお名前になり、最後はお手紙に。送る相手に合わせた文例つきです。',
      facts=['はがきに2回触れるだけ', '相手に合わせた文例つき', 'お返しも送れる']),
 dict(id='tobidasu', ln=('ショート', '約35秒'), href='../tobidasu-nenga/#mihon', make='../tobidasu-nenga/#make', img='tobidasu', name='町が飛び出す年賀状', kind='nenmatsu', tag='年賀状・お正月', s=(1, 1), e=(1, 15),
      desc='水引をほどくと、雪の町が立体で立ち上がります。羊がともした灯りが相手のお名前になり、初日の出とともにお手紙が届きます。送る相手に合わせた文例つきです。',
      facts=['触れるのは2回', '相手に合わせた文例つき', 'お返しも送れる']),
 dict(id='h2027', ln=('ミドル', '約1分'), href='../hitsuji-2027/#mihon', make='../hitsuji-2027/#make', img='h2027', name='羊2027匹の年賀はがき', kind='nenmatsu', tag='年賀状', s=(1, 1), e=(1, 15),
      desc='おもちを引っぱると、羊がはがきを突き破って大脱走。数えるうちに2027匹に増え、空から見ると相手のお名前に。笑える年賀はがきです。文例は16種類の相手に48通り。',
      facts=['おもちを引っぱって進む', '文例は16種類の相手に48通り', 'お返しも作れる']),
 dict(id='hatsuhi', ln=('ミドル', '約1分'), href='../hatsuhinode-2027/#mihon', make='../hatsuhinode-2027/#make', img='hatsuhi27', name='初日の出の正体', kind='nenmatsu', tag='年賀状', s=(1, 1), e=(1, 15),
      desc='静かな雪山から、初日の出が昇ります。……よく見ると、何かがおかしい。最後に笑える年賀状です。文例は16種類の相手に48通り。',
      facts=['見るだけで進む', '文例は16種類の相手に48通り', 'お返しも作れる']),
 dict(id='omochi', ln=('ショート', '約50秒'), href='../omochi/', make='../omochi/#make', img='omochi', name='空飛ぶお餅と初日の出', kind='nenmatsu', tag='年賀状・お正月', s=(1, 1), e=(1, 15),
      desc='お餅をあおぐと、ふくらんで、ふくらんで……。猫と子グマのお正月カード。',
      facts=['ふれるのは4回', '文例は6種類', '曲あり']),
 dict(id='mochinenga', ln=('ショート', '約30秒'), href='../mochi-nenga/', make='../mochi-nenga/#make', img='mochinenga', name='ふくらみすぎた、お餅', kind='nenmatsu', tag='年賀状・お正月', s=(1, 1), e=(1, 15),
      desc='雪の夜の神社で、着物姿の猫・クマ・犬がお餅つき。3回ついてみてください。……あれ、お餅の様子が何かおかしい。だれでも名前を入れて送れます。',
      facts=['タップは3回だけ', '猫・クマ・犬・みんなから選べる', '曲あり']),
 dict(id='yukidama', ln=('ショート', '約30秒'), href='../yukidama-hitsuji/', make='../yukidama-hitsuji/', img='yukidama', name='雪玉の中の年賀状', kind='nenmatsu', tag='年賀状・お正月', s=(1, 1), e=(1, 15),
      desc='眠る羊のそばの雪玉をゆらすと、羊の夢の村へ。家々に灯りがともり、夜空の雪が相手のお名前になります。文例は14種類の相手別。だれでも名前を入れて送れます。',
      facts=['触れるのは2回', '文例は14種類の相手別', '開くとすぐ作る画面']),
 dict(id='kaiun', ln=('ミドル', '約1分・操作で前後'), href='../kaiun-2027/', make='../kaiun-2027/#make', img='kaiun', name='開運 ― 2027', kind='nenmatsu', tag='年賀状', s=(1, 1), e=(1, 15),
      desc='光にふれると、新しい一年が目を覚まします。扉を開き、初日の出を昇らせ、最後は開運おみくじ。猫にふれると動きます。',
      facts=['開運おみくじ付き', '名前と一言を入れて送れる']),
 dict(id='mamemaki', ln=('ミドル', '約1分25秒'), href='../neko-mamemaki/', make='../neko-mamemaki/#make', img='mamemaki', name='泣き虫おにと、6匹の豆まき', kind='event', tag='イベント・節分', s=(1, 10), e=(2, 3),
      desc='節分の夜、障子にうつる大きな鬼の影。豆をまくと、いたのは泣き虫の小さな子おにでした。名前を入れて送れる、節分の動くカードです。',
      facts=['タップは3回だけ', '名前を入れて送れる', '曲あり・ミニゲーム付き']),
 dict(id='hina', ln=('ミドル', '約1分25秒'), href='../neko-hina/', make='../neko-hina/#make', img='hina', name='ひとりぼっちの、おひなさま', kind='event', tag='イベント・ひな祭り', s=(2, 10), e=(3, 3),
      desc='古い蔵の箱に、おひなさまがひとり。3回タップするだけの、ひな祭りの動くカードです。',
      facts=['タップは3回だけ', '名前を入れて送れる', '曲あり']),
 dict(id='choco', ln=('ミドル', '約1分10秒'), href='../neko-choco/', make='../neko-choco/#make', img='choco', name='このチョコ、だれの？', kind='event', tag='イベント・バレンタイン', s=(1, 20), e=(2, 14),
      desc='名前のない赤い箱は、だれのチョコ？　照れ屋の黒猫が「ありがとう」を届けるまでのお話。恋人だけでなく、家族や友だち、お世話になった方にも送れるバレンタインの動くカードです。',
      facts=['タップは3回だけ', '名前と文面を入れて送れる', '曲あり・ミニゲーム付き']),
 dict(id='haha', ln=('ミドル', '約1分20秒'), href='../neko-haha/', make='../neko-haha/#make', img='haha', name='止まった製造所と、ひみつの部品', kind='event', tag='イベント・母の日', s=(4, 25), e=(5, 15),
      desc='毎日をひとりで回していた、小さなハートの部品。3回タップするだけの、母の日の動くカードです。',
      facts=['タップは3回だけ', '名前を入れて送れる', '曲あり']),
 dict(id='redthread', ln=('ロング', '約1分40秒'), href='../red-thread/', make='../red-thread/#make', img='redthread', name='一本の赤い糸', kind='nenmatsu', tag='ご縁への感謝', s=None, e=None,
      desc='猫とクマをつなぐ、一本の赤い糸。画面の糸を指で引くと、ふたりのご縁の物語が進み、最後は糸が「ありがとう」の文字を描きます。年明けからは新年のあいさつに変わります。',
      facts=['糸を指で引いて進む', '年明けは新年の文に', '曲あり']),
 dict(id='ushiro', ln=('ミドル', '約1分'), href='../ushiromuki-neko/', make='../ushiromuki-neko/#make', img='ushiro', name='うしろ向きの猫', kind='itsudemo', tag='いつでも・文面を選べる', s=None, e=None,
      desc='すねている子猫を、そっとつついてみてください。春夏秋冬の景色と歌のあとに、手紙が届きます。猫の色と文面を選んで、だれでも送れます。',
      facts=['猫の色を選べる', '年末・新年・誕生日などの文面', '曲あり']),
 dict(id='hanbun', ln=('ミドル', '約1分'), href='../hanbun-no-e/', make='../hanbun-no-e/#make', img='hanbun', name='半分だけの絵', kind='itsudemo', tag='いつでも・文面を選べる', s=None, e=None,
      desc='右半分が真っ白な絵を、指でぬってみてください。待っていた子猫のとなりに、もう一匹が現れて、手紙が届きます。2匹の猫の色と文面を選んで、だれでも送れます。',
      facts=['2匹の猫の色を選べる', '指でぬって進む', '曲あり']),
 dict(id='michi', ln=('ミドル', '約1分'), href='../michi-neko/', make='../michi-neko/#make', img='michi', name='道をまちがえた猫', kind='itsudemo', tag='いつでも・文面を選べる', s=None, e=None,
      desc='手紙をとどける子猫に、道を教えてあげてください。何度も道をまちがえたあと、地図をひらくと、まちがえた理由が分かります。猫の色と文面を選んで、だれでも送れます。',
      facts=['猫の色を選べる', '指で道を教えて進む', '曲あり']),
 dict(id='senaka', ln=('ミドル', '約1分'), href='../senaka-neko/', make='../senaka-neko/#make', img='senaka', name='小さくなる背中', kind='itsudemo', tag='いつでも・文面を選べる', s=None, e=None,
      desc='出かけていく子猫を、よびとめてみてください。何度もふり返りながら遠ざかった背中は、最後に、あなたの家のドアへ帰ってきます。猫の色と文面を選んで、だれでも送れます。',
      facts=['猫の色を選べる', '指でよびとめて進む', '曲あり']),
 dict(id='otoshimono', ln=('ミドル', '約1分'), href='../otoshimono-neko/', make='../otoshimono-neko/#make', img='otoshimono', name='ねこの落とし物屋', kind='itsudemo', tag='いつでも・はげまし', s=None, e=None,
      desc='子猫の落とし物屋が、「わらい声」「ひるね」「ひと休み」を返してくれます。最後にあずかり証をひらくと、とどけてくれた人の名前が分かります。疲れている人、がんばっている人へ。猫の色と文面を選んで、だれでも送れます。',
      facts=['猫の色を選べる', 'あずかり証に名前が出る', '曲あり']),
 dict(id='oyasumi', ln=('ミドル', '約1分'), href='../oyasumi-machi/', make='../oyasumi-machi/#make', img='oyasumi', name='おやすみ、町', kind='nenmatsu', tag='年末のごあいさつ', s=(12, 1), e=(12, 31),
      desc='年末のごあいさつのカードです。子猫といっしょに町の明かりを一つずつ消すと、この一年の春夏秋冬が浮かびます。最後に残した窓に、送り主の名前が見えます。猫の色と文面を選んで、だれでも送れます。',
      facts=['猫の色を選べる', '窓に送り主の名前が出る', '曲あり']),
 dict(id='renshu', ln=('ミドル', '約1分'), href='../renshu-neko/', make='../renshu-neko/#make', img='renshu', name='練習する猫', kind='oiwai', tag='お祝い・誕生日・合格・結婚', s=None, e=None,
      desc='幕のうらで、お祝いのことばを練習する子猫を、そっとのぞいてみてください。拍手で幕が開くと、100回目の本番で、ひとことだけ伝えてくれます。誕生日、合格、結婚などに。猫の色と文面を選んで、だれでも送れます。',
      facts=['猫の色を選べる', 'たたいて拍手で進む', '曲あり']),
 dict(id='ashiato', ln=('ショート', '約50秒'), href='../ashiato-neko/', make='../ashiato-neko/#make', img='ashiato', name='足あとのありがとう', kind='itsudemo', tag='お礼・ありがとう', s=None, e=None,
      desc='猫の足あとが、感謝の気持ちを届けます。扉の向こうで一日が過ぎ、夜空に「ありがとう」が灯ります。景色は5つから選べます',
      facts=['景色を5つから選べる', '「ありがとう」を返せる', '曲あり']),
 dict(id='itodenwa', ln=('ショート', '約50秒'), href='../itodenwa/', make='../itodenwa/#make', img='itodenwa', name='赤い糸電話', kind='itsudemo', tag='いつでも・離れた人へ', s=None, e=None,
      desc='「すき」と言ったのに、届いたのはお寿司。離れた人へ、あなたの言葉を届けるカードです。',
      facts=['届ける言葉を選べる', '名前を入れて送れる', '曲あり']),
 dict(id='mikan', ln=('ショート', '約50秒'), href='../mikan/', make='../mikan/#make', img='mikan', name='最後のみかん', kind='itsudemo', tag='お礼・冬のごあいさつ', s=None, e=None,
      desc='お礼や夫婦・家族、冬のごあいさつに。最後の一つを取り合う、猫とクマのこたつのお話。',
      facts=['お礼・夫婦・家族・冬のごあいさつ', '名前とメッセージを入れて送れる', '曲あり']),
 dict(id='mirai', ln=('ロング', 'じっくり遊ぶ物語'), href='../neko-mirai/', make='../neko-mirai/#make', img='mirai', name='未来から届いた、一通の手紙。', kind='itsudemo', tag='お礼・お祝い・記念日・応援', s=None, e=None,
      desc='10年後の消印の手紙が届きました。6匹の猫と謎を解いて、あなたあての言葉を受け取る物語。全10章、結末は7つ。',
      facts=['途中でやめても続きから', '手紙だけなら、すぐ読める', '曲と動画あり']),
 dict(id='ehon1', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon/', make='../neko-ehon/#make', img='ehon1', name='ねこの動くえほん 第1話『金のさかなと、ちいさなうそ』', kind='itsudemo', tag='仲直り・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='さわると動く、飛び出す絵本。12匹のねこが、「ごめんなさい」と言う勇気のお話をお届けします。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', '13の言葉']),
 dict(id='ehon2', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-2/', make='../neko-ehon-2/#make', img='ehon2', name='ねこの動くえほん 第2話『ゆきみちと、いつつのかさ』', kind='itsudemo', tag='分け合う・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='北風と太陽、うさぎとかめ、かさじぞうが、ひとつのお話になりました。分け合うあたたかさを届ける、飛び出す絵本。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon3', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-3/', make='../neko-ehon-3/#make', img='ehon3', name='ねこの動くえほん 第3話『おにの しまの、まめの き』', kind='itsudemo', tag='友だち・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='雲の上で泣いていた鬼と、12匹のねこが友だちになるお話。桃太郎、ジャックと豆の木、美女と野獣が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon4', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-4/', make='../neko-ehon-4/#make', img='ehon4', name='ねこの動くえほん 第4話『ろっぴきの おんがくたい』', kind='itsudemo', tag='はげまし・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='苦手なことがあるから、いっしょに奏でられる。ブレーメンの音楽隊、大きなかぶ、三びきのこぶたが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon5', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-5/', make='../neko-ehon-5/#make', img='ehon5', name='ねこの動くえほん 第5話『はるを まつ、ちいさな たね』', kind='itsudemo', tag='応援・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='いちばん遅い芽が、いちばん大きな花の木に。アリとキリギリス、花咲かじいさん、みにくいアヒルの子が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon6', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-6/', make='../neko-ehon-6/#make', img='ehon6', name='ねこの動くえほん 第6話『かぐやねこと、ほしの ふね』', kind='itsudemo', tag='見送り・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='月から来た小さなねこを、星の舟で送りとどけるお話。かぐや姫、星の銀貨、ピーター・パンが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon7', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-7/', make='../neko-ehon-7/#make', img='ehon7', name='ねこの動くえほん 第7話『うみの そこの、わすれもの』', kind='itsudemo', tag='約束・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='楽しくて、つい忘れてしまった約束のお話。浦島太郎、人魚姫、ヘンゼルとグレーテルが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon8', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-8/', make='../neko-ehon-8/#make', img='ehon8', name='ねこの動くえほん 第8話『ちいさな ねこと、ねむれない りゅう』', kind='itsudemo', tag='思いやり・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='いちばん小さなねこが、眠れない竜に「どうしたの？」とたずねるお話。一寸法師、眠れる森の美女、ライオンとねずみが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon9', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-9/', make='../neko-ehon-9/#make', img='ehon9', name='ねこの動くえほん 第9話『しろねこの、ひみつの はたおり』', kind='itsudemo', tag='思いやり・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='雪の町で、みんなのためにこっそり織った贈り物のお話。鶴の恩返し、こびとの靴屋、幸福な王子が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon10', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-10/', make='../neko-ehon-10/#make', img='ehon10', name='ねこの動くえほん 第10話『はだかの おうさまと、いっぽんの わら』', kind='itsudemo', tag='しあわせ・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='一本のわらから王様になったねこが、幸せの青い鳥に出会うお話。わらしべ長者、はだかの王様、青い鳥が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon11', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-11/', make='../neko-ehon-11/#make', img='ehon11', name='ねこの動くえほん 第11話『こおりの こころと、おひさまの たね』', kind='itsudemo', tag='仲直り・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='「ごめんね」と「いいよ」が、氷の心をとかすお話。さるかに合戦、赤ずきん、雪の女王が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon12', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-12/', make='../neko-ehon-12/#make', img='ehon12', name='ねこの動くえほん 第12話『とまった とけいと、あべこべの くに』', kind='itsudemo', tag='決断・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='「あとで」が口ぐせのねこが、止まった時計を動かしに行くお話。不思議の国のアリス、シンデレラ、三年寝太郎が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon13', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-13/', make='../neko-ehon-13/#make', img='ehon13', name='ねこの動くえほん 第13話『きょじんの くにの、ながぐつねこ』', kind='itsudemo', tag='すごい人・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='世界で一番すごい人を探して、巨人の国を旅するお話。長靴をはいた猫、ガリバー旅行記、ねずみの嫁入りが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon14', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-14/', make='../neko-ehon-14/#make', img='ehon14', name='ねこの動くえほん 第14話『ピラミッドと、きんいろの つづら』', kind='itsudemo', tag='ほんとうの豊かさ・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='さわる物がみんな金になったねこが、本当の豊かさに気づくお話。アリババ、舌切り雀、ミダス王が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='myoji', ln=('ミドル', ''), href='../neko-myoji/', make='../neko-myoji/#make', img='myoji', name='猫の苗字帳', kind='itsudemo', tag='苗字のはじまり・いつでも', s=None, e=None, bp='調べる', bs='送る',
      desc='苗字を入れると、名前のはじまりが分かります。日本に何人いるか、どんな家だったか、縁の深い神様まで、先祖の姿になった猫が案内します。家族や友だちの苗字とくらべることもできます。',
      facts=['苗字を入れるだけ', '家族の苗字とくらべられる', '名前を入れて送れる']),
 dict(id='ehon15', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-15/', make='../neko-ehon-15/#make', img='ehon15', name='ねこの動くえほん 第15話『ほしの きしゃと、いろの ちがう ねこ』', kind='itsudemo', tag='自分らしさ・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='星をめぐる汽車で旅をする黒猫が、自分の色の大切さに気づくお話。銀河鉄道の夜、オズの魔法使い、七夕が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon16', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-16/', make='../neko-ehon-16/#make', img='ehon16', name='ねこの動くえほん 第16話『わらわない サーカス』', kind='itsudemo', tag='笑顔・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='笑わなくなったサーカスに、本当の笑顔がもどるまでのお話。ピノキオ、ぶんぶく茶釜、ハーメルンの笛吹きが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon17', ln=('ロング', '約7分・13の言葉で読める'), href='../neko-ehon-17/', make='../neko-ehon-17/#make', img='ehon17', name='ねこの動くえほん 第17話『あらしの うみと、たからの ちず』', kind='itsudemo', tag='勇気・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='こわがりのねこが船長になり、一歩ずつ宝の島をめざすお話。宝島、シンドバッドの冒険、西遊記が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon18', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-18/', make='../neko-ehon-18/#make', img='ehon18', name='ねこの動くえほん 第18話『ねこの いない じゅうにし』', kind='itsudemo', tag='お正月・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='十二支に入れなかったねこたちが、ねこだけの役目をもらう、お正月のお話。十二支のはじまり、いなばの白うさぎ、ねずみのすもうが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon19', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-19/', make='../neko-ehon-19/#make', img='ehon19', name='ねこの動くえほん 第19話『きえる みのと、わらう てんぐ』', kind='itsudemo', tag='ごめんなさい・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='姿が消えるみのでいたずらをしたねこが、「ごめんなさい」を言うまでのお話。天狗のかくれみの、こぶとりじいさん、おむすびころりんが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon20', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-20/', make='../neko-ehon-20/#make', img='ehon20', name='ねこの動くえほん 第20話『ゆきの もりの、おおきな てぶくろ』', kind='itsudemo', tag='冬・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='雪の森に落ちた大きな手ぶくろへ、みんなが「どうぞ」と集まるお話。てぶくろ、火の鳥、ラプンツェルが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='himiko', ln=('ロング', '全10章・ゲーム10本'), href='../neko-himiko/', make='../neko-himiko/#make', img='himiko', name='ひみこ ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、さわって読む歴史絵本。遊んでいる気分のまま、楽しく歴史の勉強ができます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全10章・ゲーム10本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '遊びながら歴史の勉強', '各章に3問クイズとゲーム']),
 dict(id='zense', ln=('ミドル', ''), href='../neko-zense/', make='../neko-zense/#make', img='zense', name='前世の、忘れもの', kind='itsudemo', tag='前世の仕事・いつでも', s=None, e=None, bp='調べる', bs='送る',
      desc='生年月日と3つの質問に答えると、猫が前世の仕事と忘れものを届けてくれます。昔の日本に本当にあった24の仕事が登場。家族や友だちとの「ふたりの前世」も調べられます。',
      facts=['生年月日と3つの質問', 'ふたりの前世も分かる', '名前を入れて送れる']),
 dict(id='uranai', ln=('ロング', '生まれた日の猫占い'), href='../neko-uranai/', make='../neko-uranai/#make', img='uranai', name='占猫術（せんびょうじゅつ）', kind='itsudemo', tag='生まれた日の猫占い', s=None, e=None, bp='占う', bs='送る',
      desc='24匹の中に1匹だけ、あなたを待っている猫がいます。生まれた日で分かる、猫の占い。一年、十二か月、今日の運勢と、助言つき。',
      facts=['生まれた日の猫占い', '今日の運勢と助言', 'ミニゲーム付き']),
 dict(id='juni1', ln=('ロング', '長編・全5話'), href='../neko-juni/', make='../neko-juni/#make', img='juni1', name='十二匹と、化け猫の宿（全5話）', kind='itsudemo', tag='謎解き・全5話の長編', s=None, e=None, bp='第一夜から読む', bs='送る',
      chap=[('第一夜', '../neko-juni/'), ('第二夜', '../neko-juni2/'), ('第三夜', '../neko-juni3/'), ('第四夜', '../neko-juni4/'), ('最終話', '../neko-juni5/')],
      desc='大雪の夜、古い宿に集まった12匹の猫。夜ごと1匹が消えて、屏風の絵になります。化け猫は、だれ。話し合いで見破る、全5話の物語です。第一夜から順にどうぞ。続きの話は、下のボタンから選べます。',
      facts=['全5話の物語', '謎解きつき', 'みんなに送るも選べる']),
 dict(id='tantei', ln=('ロング', '約7分'), href='../neko-tantei/', make='../neko-tantei/#make', img='tantei', name='6匹の探偵団 第1話『消えた、大きな鯛』', kind='itsudemo', tag='感謝・いつでも', s=None, e=None,
      desc='大きな鯛が、消えました。犯人は、6匹の猫の中にいます。話を聞き、虫めがねで調べて、うそを見破ってください。宙に舞った小物を指で回すと、犯人の姿と、送り主のお名前が浮かび上がります。',
      facts=['謎解きつき', 'みんなに送るも選べる', '曲あり']),
 dict(id='eki', ln=('ロング', '約7分（手紙だけなら、すぐ読める）'), href='../neko-eki/', make='../neko-eki/#make', img='eki', name='一日だけ、開く駅', kind='itsudemo', tag='お礼・仲直り・卒業・年末年始のあいさつ', s=None, e=None,
      desc='言えなかった言葉が、列車に乗りに来る駅。6匹の猫と切符を集めると、夜空にあなたの名前が浮かびます。ミニゲーム付き。',
      facts=['途中でやめても続きから', '手紙だけなら、すぐ読める', 'みんなに送るも選べる']),
 dict(id='hashi', ln=('ミドル', '約1分20秒'), href='../neko-hashi/', make='../neko-hashi/#make', img='hashi', name='昼の3匹と、夜の3匹', kind='itsudemo', tag='いつでも・二人で完成', s=None, e=None,
      desc='二人で完成させるカード。あなたが橋を半分かけて、のこりの半分は、受け取った人がかけます。',
      facts=['お返事で橋がつながる', '名前と文面を入れて送れる', '曲あり']),
 dict(id='bijutsukan', ln=('ミドル', '約1分20秒'), href='../neko-bijutsukan/', make='../neko-bijutsukan/#make', img='bijutsukan', name='夜の美術館と、動いてはいけない6匹', kind='itsudemo', tag='お礼・お誕生日・卒業・退職・長寿のお祝い', s=None, e=None,
      desc='まっくらな美術館を、懐中電灯で照らしてみてください。だれかが、置物のふりをしています。',
      facts=['一年中使える', '名前と文面を入れて送れる', '曲あり']),
 dict(id='uragawa', ln=('ミドル', '約1分20秒'), href='../neko-uragawa/', make='../neko-uragawa/#make', img='uragawa', name='ただいま、うらがわで準備中', kind='itsudemo', tag='お礼・お誕生日・お祝い・お父さんへ・応援', s=None, e=None,
      desc='画面のはしをめくると、うらがわで猫たちが準備中。散らばった文字を、指で集めてあげてください。',
      facts=['一年中使える', '名前と文面を入れて送れる', '曲あり']),
 dict(id='thanks', ln=('ミドル', '約1分15秒'), href='../thanks-cat/', make='../thanks-cat/#make', img='thanks', name='ねこのありがとうカード', kind='itsudemo', tag='感謝・いつでも', s=None, e=None,
      desc='ねこたちの工場を動かして、「ありがとう」の手紙を届ける動くカードです。1月1日からは新年版に切り替わります。家族へ、友人へ、お世話になった方へ。',
      facts=['ねこを選べる', 'メッセージの見本あり', '曲あり']),
 dict(id='tegami', ln=('ミドル', '約1分20秒'), href='../neko-tegami/', make='../neko-tegami/#make', img='tegami', name='とどかなかった手紙', kind='itsudemo', tag='感謝・いつでも', s=None, e=None,
      desc='ねこのありがとう製造所の6匹が、宛名の読めない古い手紙を雪の夜に届けに行く物語。屋根の上で塔になって、風にさらわれた手紙をつかまえます。手紙のあとは、ミニゲーム「雪の夜の配達」でも遊べます。',
      facts=['タップ3回で手紙まで', 'ミニゲーム付き', '名前と文章を入れて送れる', '曲あり']),
 dict(id='nidomiru', ln=('ミドル', '約1分半'), href='../nidomiru/', make='../nidomiru/#make', img='nidomiru', name='二度、見てください', kind='itsudemo', tag='いつでも', s=None, e=None,
      desc='一度目は、いたずら。二度目は――。',
      facts=['猫と子グマのお話', '名前とメッセージを入れて送れる', '曲あり']),
 dict(id='okurimono', ln=('ショート', '約50秒'), href='../okurimono/', make='../okurimono/#make', img='okurimono', name='大きすぎる贈り物', kind='oiwai', tag='お祝い・誕生日・出産・開店・新築', s=None, e=None,
      desc='お誕生日・出産・開店・新築のお祝いに。開けても開けても箱、最後に花があふれる贈り物。',
      facts=['猫とクマのお話', '名前とメッセージを入れて送れる', '曲あり']),
 dict(id='kinen', ln=('ショート', '約50秒'), href='../kinenshashin/', make='../kinenshashin/#make', img='kinen', name='失敗だらけの記念写真', kind='oiwai', tag='お祝い', s=None, e=None,
      desc='結婚・卒業・成人・入学のお祝いに。撮るたびに失敗する、猫とクマの記念写真。',
      facts=['結婚・卒業・成人・入学', '名前とメッセージを入れて送れる', '曲あり']),
 dict(id='naisho', ln=('ミドル', '約1分20秒'), href='../neko-naisho/', make='../neko-naisho/#make', img='naisho', name='ないしょの6匹', kind='birthday', tag='誕生日', s=None, e=None,
      desc='6匹の猫が、何かをないしょで準備中。明かりがつくと、あなたの誕生日会。ケーキに名前が入る、動く誕生日カードです。',
      facts=['タップは3回だけ', '名前を入れて送れる', '曲あり・ミニゲーム付き']),
 dict(id='candle', ln=('ミドル', '約1分'), href='../candle/', make='../candle/#make', img='candle', name='消えないろうそく', kind='birthday', tag='誕生日', s=None, e=None,
      desc='吹いても吹いても、消えないろうそく。猫と子グマが贈る、お誕生日のカードです。',
      facts=['さわるのは3回', '名前が夜空に浮かぶ', '曲あり']),
 dict(id='bwaltz', ln=('ミドル', '約1分'), href='../birthday-waltz/', make='../birthday-waltz/#make', img='bwaltz', name='オルゴールの舞踏会', kind='birthday', tag='誕生日', s=None, e=None,
      desc='ねじを回すと、猫・クマ・犬の舞踏会へ。名前を入れて無料で送れる誕生日カードです。',
      facts=['ねじを回して始まる', '名前を入れて送れる', '曲あり']),
 dict(id='birthday', ln=('ショート', '約20秒'), href='../birthday/', make='../birthday/#make', img='birthday', name='ひみつの誕生日会', kind='birthday', tag='誕生日', s=None, e=None,
      desc='ろうそくを吹き消すと、猫・クマ・犬が勢ぞろい。名前を入れて無料で送れる誕生日カードです',
      facts=['猫・クマ・犬から選べる', '名前を入れて送れる', '曲あり']),
 dict(id='xmas', ln=('ショート', ''), href='../xmas/', make='../xmas/#make', img='xmas', name='猫のクリスマスカード', kind='xmas', tag='クリスマス', s=(12, 1), e=(12, 25),
      desc='星をタップすると、猫たちのクリスマスが始まります。名前とメッセージを入れて送れます。',
      facts=['星をタップして始まる', '曲あり']),
 dict(id='kuma', ln=('ショート', ''), href='../xmas-kuma/', make='../xmas-kuma/#make', img='kuma', name='子グマのクリスマスカード', kind='xmas', tag='クリスマス', s=(12, 1), e=(12, 25),
      desc='子グマたちの街に、クリスマスの明かりが灯ります。名前とメッセージを入れて送れます。',
      facts=['星をタップして始まる', '曲あり']),
]
FILTERS = [('all', 'すべて'), ('nenmatsu', '年末・お正月'), ('itsudemo', '感謝・いつでも'), ('birthday', '誕生日'), ('oiwai', 'お祝い'), ('event', 'イベント'), ('xmas', 'クリスマス')]
SCENES = [('親へ', '離れて暮らす両親に、一年の「ありがとう」を。電話の前に送るのもおすすめです。'),
          ('家族・きょうだいへ', '照れくさくて言えないことも、カードなら素直に伝えられます。'),
          ('お世話になった方へ', 'ご近所の方、ケアマネジャーさん、恩師へ。短いひと言でも気持ちは届きます。'),
          ('友人・仕事の仲間へ', '年末のごあいさつや、助けてもらったお礼に。')]
FAQ = [('本当に無料ですか？', 'はい。どなたでも無料で、何回でも使えます。お金がかかることはありません。'),
       ('登録やアプリは必要ですか？', 'いりません。送る人も受け取る人も、スマホやパソコンのブラウザで開くだけです。'),
       ('入れた名前やメッセージは、だれが見られますか？', '名前とメッセージは、送るリンクの中に入ります。リンクを知っている人は内容を見られるので、住所や電話番号は書かないでください。'),
       ('音が出ません。', '画面を一度タップすると曲が流れる作りです。iPhoneはマナーモードだと音が出ないことがあります。音量と、カード右上の音のボタンもお確かめください。'),
       ('LINEで送るにはどうすればよいですか？', 'カードを作ったあとに出る「LINEで送る」を押すと、送る相手を選べます。リンクをコピーして、メールやメッセージに貼ることもできます。')]

E = lambda s: s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def card_li(c, pre=''):
    c = dict(c, href=pre + c['href'], make=(pre + c['make']) if c['make'] else c['make'])
    if c['make']:
        btn = '<a class="p" href="%s" data-card="%s">%s</a><a class="s" href="%s" data-card="%s">%s</a>' % (c['href'], c['id'], c.get('bp', '見る'), c['make'], c['id'], c.get('bs', '作って送る'))
    else:
        btn = '<a class="p" href="%s" data-card="%s">見る・カードを作る</a>' % (c['href'], c['id'])
    season = (' data-s="%d-%d" data-e="%d-%d"' % (c['s'] + c['e']) if c['s'] else '') + ' data-sr="%s"' % SERIES_OF.get(c['id'], 'hoka')
    facts = ''.join('<li>%s</li>' % E(f) for f in c['facts'])
    if c.get('chap'):
        btn = '<div class="fc-ch" role="group" aria-label="話を選ぶ">' + ''.join('<a href="%s%s" data-card="%s">%s</a>' % (pre, h, c['id'], E(n)) for n, h in c['chap']) + '</div>' + btn
    return ('<li class="fc" data-kind="%s" data-len="%s" id="c-%s"%s><a class="fc-img" href="%s" tabindex="-1" aria-hidden="true"><picture><source srcset="%simg/%s.webp" type="image/webp"><img src="%simg/%s.jpg" alt="" width="720" height="378" loading="lazy" decoding="async"></picture></a>'
            '<div class="fc-b"><div class="fc-top"><span class="fc-t">%s</span><span class="fc-now" hidden>今のおすすめ</span><span class="fc-len %s">%s</span></div><h3>%s</h3><p>%s</p><ul class="fc-f">%s</ul><div class="fc-btn">%s</div></div></li>') % (
        c['kind'], {'ショート':'s','ミドル':'m','ロング':'l'}[c['ln'][0]], c['id'], season, c['href'], pre, c['img'], pre, c['img'], E(c['tag']), {'ショート':'s','ミドル':'m','ロング':'l'}[c['ln'][0]], '見る時間：' + c['ln'][0] + ('（%s）' % c['ln'][1] if c['ln'][1] else ''), E(c['name']), E(c['desc']), facts, btn)

CSS = '''<style>
.cd-hero .lead2{margin-top:14px;font-size:1.08rem;line-height:1.95}
.cd-pts{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0;padding:0;list-style:none}
.cd-pts li{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:5px 14px;font-weight:700;font-size:.95rem}
.cd-fl{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}
.cd-fl button{font:inherit;font-weight:700;padding:9px 16px;border-radius:99px;border:1.5px solid var(--pine);background:var(--surface);color:var(--pine);cursor:pointer;min-height:44px}
.cd-fl button[aria-pressed="true"]{background:var(--pine);color:var(--on-pine)}
.fcl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:22px}
.fc{background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .2s}
.fc.now{border:2px solid var(--gold-bright);box-shadow:0 6px 24px rgba(138,98,28,.16)}
.fc[hidden]{display:none}
.fc-ch{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-bottom:10px}.fc-ch a{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;border:1.5px solid var(--pine);color:var(--pine);font-weight:700;font-size:.88rem;text-decoration:none;background:var(--surface);word-break:keep-all;text-align:center;padding:2px}
.fc-img{display:block;aspect-ratio:720/378;background:#1D2B26;overflow:hidden}.fc-img img{display:block;width:100%;height:100%;object-fit:cover}
.fc-b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.fc-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.fc-t{font-size:.85rem;font-weight:700;color:var(--gold);background:var(--gold-soft);border-radius:99px;padding:2px 12px}
.fc-len{font-size:.85rem;font-weight:700;border-radius:99px;padding:2px 10px;border:1.5px solid}.fc-len.s{color:#2E6B4F;border-color:#2E6B4F}.fc-len.m{color:#8A5A12;border-color:#8A5A12}.fc-len.l{color:#8E2F2F;border-color:#8E2F2F}
.cd-fl2{margin-top:-12px}.cd-fl2 button{font-size:.92rem;padding:7px 14px;min-height:40px}
.cd-lg{display:flex;flex-wrap:wrap;gap:8px 14px;margin:-8px 0 18px;font-size:.92rem;color:var(--muted)}
.fc-now{font-size:.85rem;font-weight:700;color:#fff;background:var(--gold);border-radius:99px;padding:2px 12px}
.fc h3{margin:0;font-size:1.25rem}
.fc p{margin:0;color:var(--muted)}
.fc-f{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px;flex:1;align-content:flex-start}
.fc-f li{font-size:.85rem;color:var(--muted);border:1px solid var(--line);border-radius:8px;padding:2px 8px}
.fc-btn{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.fc-btn a{flex:1 1 130px;text-align:center;padding:11px 12px;border-radius:12px;font-weight:700;text-decoration:none;border:1.5px solid var(--pine);min-height:44px;display:flex;align-items:center;justify-content:center}
.fc-btn a.p{background:var(--pine);color:var(--on-pine)}
.fc-btn a.s{color:var(--pine)}
.cd-sc{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}
.cd-sc li{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px}
.cd-sc b{display:block;font-size:1.1rem;margin-bottom:6px;color:var(--pine)}
.cd-sc span{color:var(--muted)}
.cd-st{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;counter-reset:st}
.cd-st li{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px 18px 18px 64px;position:relative;counter-increment:st}
.cd-st li::before{content:counter(st);position:absolute;left:18px;top:16px;width:34px;height:34px;border-radius:50%;background:var(--pine);color:var(--on-pine);display:grid;place-items:center;font-weight:700}
.cd-st b{display:block;margin-bottom:4px}
.cd-st span{color:var(--muted)}
.cd-ok{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.cd-ok li{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;font-weight:700}
.cd-ok li::before{content:"✓ ";color:var(--pine)}
.cd-share{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.cd-share a,.cd-share button{font:inherit;font-weight:700;padding:11px 18px;border-radius:12px;border:1.5px solid var(--pine);background:var(--surface);color:var(--pine);text-decoration:none;cursor:pointer;min-height:44px}
.cd-share .ln{background:#06C755;border-color:#06C755;color:#fff}
.cd-next{background:var(--gold-soft);border-radius:16px;padding:24px 22px}
.cd-next h2{margin:0 0 8px;font-size:1.4rem}
.cd-next p{margin:0 0 14px;color:var(--muted)}
.cd-next a{display:inline-flex;align-items:center;min-height:44px;padding:10px 18px;border-radius:12px;background:var(--pine);color:var(--on-pine);font-weight:700;text-decoration:none;margin:0 8px 8px 0}
.cd-next a.s{background:transparent;color:var(--pine);border:1.5px solid var(--pine)}
.cd-sec{padding-block:56px}
.cd-sec .sec-h{margin-bottom:26px}
</style>'''

JS = '''<script>
(function(){
  var now=new Date(),md=(now.getMonth()+1)*100+now.getDate(),first=null,hit=[];
  function v(s){var a=s.split('-');return +a[0]*100+ +a[1]}
  document.querySelectorAll('.fc[data-s]').forEach(function(li){
    if(md>=v(li.dataset.s)&&md<=v(li.dataset.e)){li.classList.add('now');li.querySelector('.fc-now').hidden=false;hit.push(li);if(!first)first=li}
  });
  for(var i=hit.length-1;i>=0;i--)hit[i].parentNode.insertBefore(hit[i],hit[i].parentNode.firstChild);
  var K='all',Lq='all',Sr='all';
  function apply(){document.querySelectorAll('.fc').forEach(function(li){var a=(K==='all'||li.dataset.kind===K||(K==='nenmatsu'&&li.id==='c-thanks')),b=(Lq==='all'||li.dataset.len===Lq),c=(Sr==='all'||li.dataset.sr===Sr);li.hidden=!(a&&b&&c)})}
  document.querySelectorAll('.cd-fl button[data-k]').forEach(function(b,_,all){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-k]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});K=b.dataset.k;apply()})});
  document.querySelectorAll('.cd-fl button[data-l]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-l]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});Lq=b.dataset.l;apply()})});
  document.querySelectorAll('.cd-fl button[data-sr]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-sr]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});Sr=b.dataset.sr;apply()})});
  var cp=document.getElementById('cd-copy');
  if(cp)cp.addEventListener('click',function(){var u='https://iejimai123.jp/cards/';
    function ok(){cp.textContent='コピーしました';setTimeout(function(){cp.textContent='このページのリンクをコピー'},2000)}
    if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('このリンクをコピーしてください',u)});else prompt('このリンクをコピーしてください',u)});
  document.querySelectorAll('a[data-card]').forEach(function(a){a.addEventListener('click',function(){try{gtag('event','card_open',{card:a.dataset.card,how:a.className==='s'?'make':'view'})}catch(e){}})});
})();
</script>'''

SERIES = [('all', 'シリーズ：すべて'), ('neko6', '6匹の猫'), ('kuma', '猫と子グマ'), ('ribbon', 'リボンの子猫'), ('tobira', '扉の猫'), ('hitsuji', '羊の年賀状'), ('shogatsu', '猫のお正月'), ('party', '動物たちのパーティー'), ('ehon', 'ねこの動くえほん'), ('hoka', 'そのほか')]
SERIES_OF = {'thanks': 'neko6', 'tegami': 'neko6', 'naisho': 'neko6', 'mamemaki': 'neko6', 'choco': 'neko6', 'hina': 'neko6', 'haha': 'neko6', 'uragawa': 'neko6', 'bijutsukan': 'neko6', 'hashi': 'neko6', 'mirai': 'neko6', 'eki': 'neko6', 'tantei': 'neko6', 'ehon1': 'ehon', 'ehon2': 'ehon', 'ehon3': 'ehon', 'ehon4': 'ehon', 'ehon5': 'ehon', 'ehon6': 'ehon', 'ehon7': 'ehon', 'ehon8': 'ehon', 'ehon9': 'ehon', 'ehon10': 'ehon', 'ehon11': 'ehon', 'ehon12': 'ehon', 'ehon13': 'ehon', 'ehon14': 'ehon', 'ehon15': 'ehon', 'ehon16': 'ehon', 'ehon17': 'ehon', 'ehon18': 'ehon', 'ehon19': 'ehon', 'ehon20': 'ehon', 'himiko': 'ehon', 'uranai': 'neko6', 'myoji': 'neko6', 'zense': 'neko6', 'juni1': 'neko6',
             'redthread': 'kuma', 'candle': 'kuma', 'itodenwa': 'kuma', 'kinen': 'kuma', 'okurimono': 'kuma', 'nidomiru': 'kuma', 'mikan': 'kuma',
             'tobira': 'tobira', 'ashiato': 'tobira', 'ushiro': 'ribbon', 'hanbun': 'ribbon', 'michi': 'ribbon', 'senaka': 'ribbon', 'renshu': 'ribbon', 'otoshimono': 'ribbon',
             'hagaki': 'hitsuji', 'tobidasu': 'hitsuji', 'yukidama': 'hitsuji', 'h2027': 'hitsuji', 'toshikoshi': 'hitsuji', 'kumori': 'hitsuji', 'toshi26': 'hitsuji', 'hoshinenga': 'hitsuji', 'oyasumi': 'ribbon', 'hatsuhi': 'hitsuji',
             'kuma': 'party', 'xmas': 'party', 'birthday': 'party', 'bwaltz': 'party', 'nenmatsu': 'shogatsu', 'koneko': 'shogatsu', 'nenga': 'shogatsu', 'mochinenga': 'shogatsu', 'omochi': 'kuma'}

GAME = ['juni1', 'tantei', 'mirai', 'eki', 'uranai', 'myoji', 'zense', 'hashi', 'bijutsukan', 'nidomiru']
JIBUN = ['uranai', 'myoji', 'zense']
N6S = [('jibun', '自分を知るシリーズ', '生まれた日や苗字、前世から、自分のことが分かる', 'ひとりで楽しめて、家族や友だちとくらべることもできます。', ['uranai', 'myoji', 'zense']),
       ('nazo', '謎解きシリーズ', '受け取った人が謎を解く', '『十二匹と、化け猫の宿』は全5話です。第一夜から順にお楽しみください。', ['juni1', 'tantei']),
       ('message', 'メッセージシリーズ', 'お礼・誕生日・記念日に、物語で気持ちを届ける', '最後に、あなたの手紙が届きます。', ['thanks', 'tegami', 'naisho', 'uragawa', 'mirai', 'eki', 'bijutsukan', 'hashi']),
       ('gyoji', '季節の行事シリーズ', '節分・ひな祭り・バレンタイン・母の日に', '行事の時期には「今のおすすめ」の印が付きます。', ['mamemaki', 'hina', 'choco', 'haha']),
       ('ehon', '動く絵本シリーズ', 'さわると動く、飛び出す絵本（全20話）', '昔話や童話をもとにしたお話です。ひらがなだけ・漢字入りを選べ、13の言葉で読めます。最後にミニゲームもあります。', ['ehon%d' % n for n in range(1, 21)]),
       ('manabu', '学習シリーズ', '遊んでいる気分のまま、勉強ができる', '第1弾は社会（歴史）。劇団猫まみれの『ひみこ ものがたり』です。お話のあとに3問のクイズと楽しいゲームが付いています。', ['himiko'])]
NEKO6_MSG = ['thanks', 'tegami', 'naisho', 'uragawa', 'haha', 'choco', 'hina', 'mamemaki']
BY = {c['id']: c for c in CARDS}

def group(name):
    if name == 'neko6':
        g = [c for c in CARDS if SERIES_OF.get(c['id']) in ('neko6', 'ehon')]
        return sorted(g, key=lambda c: (NEKO6_MSG + GAME).index(c['id']) if c['id'] in NEKO6_MSG + GAME else 99)
    if name == 'asobu':
        return [BY[i] for i in GAME if i in BY]
    if name == 'ehon':
        return sorted([c for c in CARDS if SERIES_OF.get(c['id']) == 'ehon'], key=lambda c: int(c['id'][4:]) if c['id'][4:].isdigit() else 999)
    if name == 'manabu':
        return [BY[i] for s in MANABU for i in s[3] if i in BY]
    if name == 'message':
        return [c for c in CARDS if SERIES_OF.get(c['id']) not in ('neko6', 'ehon')]

MANABU = [('shakai', '社会', '歴史を、24匹の猫のお芝居で', ['himiko'])]
CATS = [
    ('neko6', '6匹の猫シリーズ', '6匹の猫が主役の、物語のあるカード。自分を知る・謎解き・メッセージ・季節の行事・動く絵本・学習の6シリーズ。家じまい123のいちばんの人気シリーズです。', 'thanks', '6匹の猫が主役の、物語のあるカードです。「自分を知る」「謎解き」「メッセージ」「季節の行事」「動く絵本」「学習」の6つのシリーズで、6匹の個性あふれるお話を楽しめます。'),
    ('asobu', '遊べる・謎解き', '謎を解く、選んで進める、二人で完成させる。遊びながら気持ちを届けるカード。', 'juni1', '謎解きや、選んで進める物語、ミニゲームなど、遊ぶ楽しさが大きいカードを集めました。じっくり遊べるものが多いので、時間のある時にどうぞ。'),
    ('ehon', 'ねこの動くえほん', 'さわると動く、飛び出す絵本。昔話をもとにした全20話と、猫が演じる歴史絵本『ひみこ ものがたり』。', 'ehon1', 'さわると動く、飛び出す絵本です。昔話や童話をもとにした、12匹のねこのお話。ひらがなだけ・漢字入りを選べ、13の言葉で読めます。最後にミニゲームもあります。'),
    ('manabu', '学習シリーズ', '遊んでいる気分のまま、勉強ができる。お話のあとにクイズとゲーム付き。まずは社会（歴史）から。', 'himiko', '遊んでいる気分のまま、楽しく勉強ができるシリーズです。お話を読んだあとに、3問のクイズと楽しいゲームで、覚えたことを確かめられます。第1弾は社会（歴史）の『ひみこ ものがたり』です。'),
    ('message', 'メッセージカード', '年賀状、年末のあいさつ、誕生日、お祝い、クリスマス。短くて送りやすいカード。', 'redthread', '年賀状や年末のごあいさつ、誕生日、お祝い、クリスマスなど、季節や行事に合わせて送れるカードです。短く見られるものが多く、たくさんの人へ送るのにも向いています。'),
]
SUBCSS = '''<style>
.ct-nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:8px;margin:0 0 24px}
.ct-nav a{flex-direction:column;line-height:1.35;text-align:center;font-weight:700;padding:10px 8px;word-break:keep-all;border-radius:12px;border:1.5px solid var(--pine);color:var(--pine);text-decoration:none;min-height:48px;display:flex;align-items:center;justify-content:center;background:var(--surface)}
.ct-nav a[aria-current="page"]{background:var(--pine);color:var(--on-pine)}
.ct-nav a small{display:block;font-weight:400;font-size:.85rem}
.hb-main{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:0;background:#1D2B26;border-radius:20px;overflow:hidden;color:#fff;text-decoration:none;box-shadow:0 10px 30px rgba(0,0,0,.12)}
.hb-main img{display:block;width:100%;height:100%;object-fit:cover;aspect-ratio:720/378}
.hb-main .tx{padding:26px 24px;display:flex;flex-direction:column;gap:10px;justify-content:center}
.hb-main .tg{align-self:flex-start;background:var(--gold-bright);color:#2a1d05;font-weight:700;border-radius:99px;padding:3px 14px;font-size:.9rem}
.hb-main h3{margin:0;font-size:1.7rem;color:#fff}.hb-main p{margin:0;color:#e9efe9;line-height:1.85}
.hb-main .go{align-self:flex-start;margin-top:6px;background:#fff;color:#1D2B26;font-weight:700;border-radius:12px;padding:12px 20px}
.hb-pick{list-style:none;margin:16px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.hb-pick a{display:block;background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden;text-decoration:none;color:inherit}
.hb-pick img{display:block;width:100%;height:auto;aspect-ratio:720/378;object-fit:cover}
.hb-pick b{display:block;padding:10px 12px;font-size:.98rem;line-height:1.5}
.hb-tiles{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}
.hb-tiles a{display:flex;flex-direction:column;height:100%;background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;text-decoration:none;color:inherit}
.hb-tiles img{display:block;width:100%;height:auto;aspect-ratio:720/378;object-fit:cover}
.hb-tiles .tx{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.hb-tiles h3{margin:0;font-size:1.3rem;color:var(--pine)}.hb-tiles p{margin:0;color:var(--muted);flex:1}
.hb-tiles .go{align-self:flex-start;background:var(--pine);color:var(--on-pine);font-weight:700;border-radius:12px;padding:10px 16px}
.hb-n{font-size:.9rem;font-weight:700;color:var(--gold)}
.ct-h3{margin:34px 0 14px;font-size:1.35rem;color:var(--pine);scroll-margin-top:80px}\n.n6j a.jump{font-weight:700;padding:9px 16px;border-radius:99px;border:1.5px solid var(--pine);background:var(--surface);color:var(--pine);text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
.ct-h3 small{display:block;font-size:.92rem;color:var(--muted);font-weight:400;margin-top:4px}
.n6j{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:0 0 10px}.n6j a.jump{justify-content:center;text-align:center;border-radius:12px;flex-direction:column;word-break:keep-all;font-size:.95rem;line-height:1.35;padding:8px 6px}.n6j a.jump small{font-weight:400;font-size:.82rem}
@media (max-width:720px){.hb-main{grid-template-columns:1fr}.hb-main h3{font-size:1.45rem}}
</style>'''

def nav(cur, pre):
    items = [('', 'カードの入口', None)] + [(k, n, len(group(k))) for k, n, *_ in CATS]
    return '<nav class="ct-nav" aria-label="カードの種類">' + ''.join('<a href="%s"%s>%s%s</a>' % ('../' + (k + '/' if k else ''), ' aria-current="page"' if k == cur else '', E(n), '<small>%d作</small>' % cnt if cnt else '') for k, n, cnt in items) + '</nav>'

def shell(path, title, desc, og_img, crumb_name, depth):
    s = open('about/index.html', encoding='utf-8').read()
    url = 'https://iejimai123.jp/' + path
    s = re.sub(r'<title>[^<]*</title>', '<title>%s</title>' % title, s, count=1)
    for k, v in [('<meta name="description" content="', desc), ('<meta property="og:description" content="', desc), ('<meta property="og:title" content="', title), ('<meta property="og:image" content="', og_img)]:
        s = re.sub('(' + re.escape(k) + ')[^"]*', lambda m, v=v: m.group(1) + v, s, count=1)
    s = s.replace('https://iejimai123.jp/about/#webpage', url + '#webpage').replace('https://iejimai123.jp/about/', url)
    def fix_ld(m):
        o = json.loads(m.group(2))
        if o.get('@type') == 'BreadcrumbList':
            el = o['itemListElement'][:1] + [{"@type": "ListItem", "position": 2, "name": "無料で使えるカード", "item": U}]
            if depth == 2: el.append({"@type": "ListItem", "position": 3, "name": crumb_name, "item": url})
            o['itemListElement'] = el
        if '@graph' in o:
            for n in o['@graph']:
                if n.get('@id', '').endswith('#webpage'): n.update({'@type': 'CollectionPage', 'name': title, 'description': desc, 'url': url})
        return m.group(1) + json.dumps(o, ensure_ascii=False) + '</script>'
    s = re.sub(r'(<script type="application/ld\+json"[^>]*>)(.*?)</script>', fix_ld, s, flags=re.S)
    s = re.sub(r'(<a [^>]*?) aria-current="page"([^>]*>窓口について)', r'\1\2', s)
    if depth == 2:
        s = re.sub(r'((?:href|src|srcset)=")\.\./', r'\1../../', s)
        s = re.sub(r'(srcset="[^"]*?, )\.\./', r'\1../../', s)
    return s

def hero(h1, lead, crumbs, depth):
    up = '../' * depth
    cr = '<li><a href="%s">トップ</a></li>' % up + ''.join('<li><a href="%s">%s</a></li>' % (h, E(n)) if h else '<li aria-current="page">%s</li>' % E(n) for n, h in crumbs)
    return ('<section class="ph cd-hero"><picture><source srcset="%sassets/head-3.webp" type="image/webp"><img class="bg" src="%sassets/head-3.jpg" alt="やわらかな光が差す障子と畳の和室" fetchpriority="high" decoding="async"></picture><div class="wrap"><div>'
            '<nav aria-label="現在地"><ol class="crumbs">%s</ol></nav><h1>%s</h1><p class="lead2">%s</p>'
            '<ul class="cd-pts"><li>無料</li><li>登録・ログイン不要</li><li>LINE・メールで送れる</li></ul></div></div></section>') % (up, up, cr, E(h1), E(lead))

def steps_faq(pre_cards):
    steps = ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>送り方は3つの手順だけ</h2></div><ol class="cd-st">'
             '<li><b>カードを選ぶ</b><span>送りたいカードの「作って送る」を押します。</span></li>'
             '<li><b>名前とメッセージを入れる</b><span>名前は入れなくても送れます。見本の文から選ぶこともできます。</span></li>'
             '<li><b>LINE・メールで送る</b><span>「LINEで送る」を押して相手を選ぶだけ。受け取った人は、開くだけでカードが始まります。</span></li></ol></div></section>')
    faq = ('<section class="sec cd-sec"><div class="wrap"><div class="sec-h"><h2>よくある質問</h2></div><div class="faq-list">'
           + ''.join('<details class="blk"><summary><h3 style="font-size:1.05rem;margin:0;display:inline">%s</h3></summary><div class="blk-b"><p>%s</p></div></details>' % (E(q), E(a)) for q, a in FAQ) + '</div></div></section>')
    return steps + faq

def write(path, s, main):
    s = re.sub(r'<main id="main">.*?</main>', lambda m: main, s, count=1, flags=re.S)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(s)

PAGEJS = '''<script>
(function(){
  var now=new Date(),md=(now.getMonth()+1)*100+now.getDate();function v(s){var a=s.split('-');return +a[0]*100+ +a[1]}
  var hit=[];document.querySelectorAll('.fc[data-s]').forEach(function(li){if(md>=v(li.dataset.s)&&md<=v(li.dataset.e)){li.classList.add('now');li.querySelector('.fc-now').hidden=false;hit.push(li)}});
  if(document.body.dataset.reorder==='1')for(var i=hit.length-1;i>=0;i--)hit[i].parentNode.insertBefore(hit[i],hit[i].parentNode.firstChild);
  var pk=document.getElementById('hb-now');if(pk){var L=[].slice.call(pk.querySelectorAll(':scope>li'));var n=0;L.forEach(function(li){var ok=md>=v(li.dataset.s)&&md<=v(li.dataset.e);li.hidden=!(ok&&n<6);if(ok)n++});if(!n){L.forEach(function(li,i){li.hidden=i>=6||!li.dataset.ever})}}
  var K='all',Lq='all';function apply(){document.querySelectorAll('.fcl .fc').forEach(function(li){var a=(K==='all'||li.dataset.kind===K),b=(Lq==='all'||li.dataset.len===Lq);li.hidden=!(a&&b)})}
  document.querySelectorAll('.cd-fl button[data-k]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-k]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});K=b.dataset.k;apply()})});
  document.querySelectorAll('.cd-fl button[data-l]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-l]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});Lq=b.dataset.l;apply()})});
  var cp=document.getElementById('cd-copy');
  if(cp)cp.addEventListener('click',function(){var u=location.href.split('#')[0];function ok(){cp.textContent='コピーしました';setTimeout(function(){cp.textContent='このページのリンクをコピー'},2000)}
    if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('このリンクをコピーしてください',u)});else prompt('このリンクをコピーしてください',u)});
  document.querySelectorAll('a[data-card]').forEach(function(a){a.addEventListener('click',function(){try{gtag('event','card_open',{card:a.dataset.card,how:a.className==='s'?'make':'view'})}catch(e){}})});
})();
</script>'''

def share_block(url, txt):
    import urllib.parse
    return ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>このページを紹介する</h2><p>ご家族やお友だちにも、気軽に教えてあげてください。</p></div>'
            '<div class="cd-share"><a class="ln" href="https://line.me/R/share?text=%s" target="_blank" rel="noopener">LINEで紹介する</a><button type="button" id="cd-copy">このページのリンクをコピー</button></div></div></section>') % urllib.parse.quote(txt + ' ' + url)

def bridge(up):
    return ('<section class="sec cd-sec"><div class="wrap"><div class="cd-next"><h2>「ありがとう」を伝えたら、家のことも少しだけ</h2><p>年末年始は、家族が集まる数少ない機会です。実家のこと、これからの住まいのことを話すきっかけに、家族で品物の行き先を決める台帳や、無料の手引き書をお使いください。</p>'
            '<a href="{u}omoide/">思い出の品の台帳（無料）</a><a class="s" href="{u}tebiki/">家じまいの手引き書</a><a class="s" href="{u}tetsuzuki/">手続きのしおり</a><a class="s" href="{u}column/iejimai.html">家じまいとは</a></div></div></section>').format(u=up)

def build_hub():
    s = shell('cards/', T, D, 'https://iejimai123.jp/thanks-cat/og.jpg', '', 1)
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
    s = s.replace('</head>', '<script type="application/ld+json" id="ld-faq">%s</script>\n</head>' % json.dumps(faq_ld, ensure_ascii=False), 1)
    h = hero('大切な人に、気持ちを届けるカード', '猫やクマが動くカードと、さわって読む動く絵本。どなたでも無料で、名前とメッセージを入れて送れます。下の入口から、目的に合うものを選んでください。', [('無料で使えるカード', None)], 1)
    n6 = group('neko6'); k6, n6name, n6short, n6img, n6long = CATS[0]
    main6 = ('<section class="sec cd-sec" id="cards"><div class="wrap"><div class="sec-h"><h2>カードを選ぶ</h2><p>まずは種類を選んでください。</p></div>'
             '<a class="hb-main" href="neko6/"><picture><source srcset="img/thanks.webp" type="image/webp"><img src="img/thanks.jpg" alt="" width="720" height="378" loading="lazy"></picture>'
             '<span class="tx"><span class="tg">いちばん人気</span><h3>%s</h3><p>%s</p><span class="hb-n" style="color:#f3d58a">全%d作</span><span class="go">6匹の猫シリーズを見る</span></span></a>'
             '<ul class="hb-pick">%s</ul>') % (E(n6name), E(n6short), len(n6), ''.join('<li><a href="%s" data-card="%s"><picture><source srcset="img/%s.webp" type="image/webp"><img src="img/%s.jpg" alt="" width="720" height="378" loading="lazy"></picture><b>%s</b></a></li>' % (BY[i]['href'], i, BY[i]['img'], BY[i]['img'], E(BY[i]['name'])) for i in ['thanks', 'mirai', 'eki', 'juni1'] if i in BY))
    tiles = '<ul class="hb-tiles">' + ''.join('<li><a href="%s/"><picture><source srcset="img/%s.webp" type="image/webp"><img src="img/%s.jpg" alt="" width="720" height="378" loading="lazy"></picture><span class="tx"><h3>%s</h3><span class="hb-n">全%d作</span><p>%s</p><span class="go">%sを見る</span></span></a></li>' % (k, BY[img]['img'], BY[img]['img'], E(n), len(group(k)), E(sh), E(n)) for k, n, sh, img, _ in CATS[1:]) + '</ul></div></section>'
    seas = [c for c in CARDS if c['s']]
    now = ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>今の季節のおすすめ</h2><p>今の時期に送りやすいカードです。</p></div><ul class="fcl" id="hb-now">'
           + ''.join(card_li(c).replace('<li class="fc"', '<li class="fc" data-ever="1"', 1) for c in seas) + '</ul></div></section>')
    main = '<main id="main">' + h + CSS + SUBCSS + main6 + tiles + now + steps_faq('') + share_block(U, '大切な人に気持ちを届ける無料カード') + bridge('../') + PAGEJS + '</main>'
    write('cards/index.html', s, main)

def build_sub(k):
    _, name, short, img, long = [x for x in CATS if x[0] == k][0]
    lst = group(k); url = U + k + '/'
    title = '%s｜無料で使えるカード｜家じまい123' % name
    s = shell('cards/%s/' % k, title, long, 'https://iejimai123.jp/cards/img/%s.jpg' % BY[img]['img'], name, 2)
    h = hero(name, long, [('無料で使えるカード', '../'), (name, None)], 2)
    body = '<section class="sec cd-sec" id="cards"><div class="wrap">' + nav(k, '../')
    if k == 'neko6':
        ids = [c['id'] for c in lst]; inn = sum((x[4] for x in N6S), [])
        assert sorted(ids) == sorted(inn), set(ids) ^ set(inn)
        body += '<nav class="n6j" aria-label="シリーズへ移動">' + ''.join('<a class="jump" href="#%s">%s<small>%d作</small></a>' % (a, E(b), len(m)) for a, b, _, _, m in N6S) + '</nav>'
        for a, b, sm, note, m in N6S:
            body += '<h2 class="ct-h3" id="%s">%s<small>%s（%d作）</small></h2><p class="cd-lg">%s</p><ul class="fcl">' % (a, E(b), E(sm), len(m), E(note)) + ''.join(card_li(BY[x], '../') for x in m) + '</ul>'
    elif k == 'message':
        body += ('<div class="cd-fl" role="group" aria-label="行事で絞り込む">' + ''.join('<button type="button" data-k="%s" aria-pressed="%s">%s</button>' % (kk, 'true' if kk == 'all' else 'false', n) for kk, n in FILTERS) + '</div>'
                 '<div class="cd-fl cd-fl2" role="group" aria-label="見る時間で絞り込む"><button type="button" data-l="all" aria-pressed="true">見る時間：すべて</button><button type="button" data-l="s" aria-pressed="false">ショート</button><button type="button" data-l="m" aria-pressed="false">ミドル</button><button type="button" data-l="l" aria-pressed="false">ロング</button></div>'
                 '<p class="cd-lg"><span><b class="fc-len s">ショート</b> 1分未満</span><span><b class="fc-len m">ミドル</b> 1分〜1分半</span><span><b class="fc-len l">ロング</b> 1分半より長い</span></p><ul class="fcl">' + ''.join(card_li(c, '../') for c in lst) + '</ul>')
    elif k == 'ehon':
        body += '<p class="cd-lg">どの話からでも読めます。「読む」で絵本を開き、「送る」で名前とメッセージを入れて届けられます。</p><ul class="fcl">' + ''.join(card_li(c, '../') for c in lst if c['id'] != 'himiko') + '</ul>'
        if 'himiko' in BY:
            body += '<h2 class="ct-h3" id="rekishi">猫の歴史絵本<small>（全10章で1作）</small></h2><p class="cd-lg">劇団猫まみれの24匹の猫が演じる、歴史のお話です。遊んでいる気分のまま歴史の勉強ができ、どの章も最後に3問のクイズと楽しいゲームが付いています。もくじから、どの章からでも読めます。</p><ul class="fcl">' + card_li(BY['himiko'], '../') + '</ul>'
    elif k == 'manabu':
        body += '<nav class="n6j" aria-label="教科へ移動">' + ''.join('<a class="jump" href="#%s">%s<small>%d作</small></a>' % (a, E(b), len(ids)) for a, b, _, ids in MANABU) + '</nav>'
        for a, b, sm, ids in MANABU:
            body += '<h2 class="ct-h3" id="%s">%s<small>%s（%d作）</small></h2><ul class="fcl">' % (a, E(b), E(sm), len(ids)) + ''.join(card_li(BY[x], '../') for x in ids) + '</ul>'
    else:
        body += '<p class="cd-lg">遊ぶ時間が長めのカードです。『十二匹と、化け猫の宿』は第一夜から順にどうぞ。</p><ul class="fcl">' + ''.join(card_li(c, '../') for c in lst) + '</ul>'
    body += '</div></section>'
    main = '<main id="main">' + h + CSS + SUBCSS + body + steps_faq('../') + share_block(url, name + '（無料）') + bridge('../../') + PAGEJS + '</main>'
    if k == 'message': s = s.replace('<body', '<body data-reorder="1"', 1)
    write('cards/%s/index.html' % k, s, main)

def build_all():
    build_hub()
    for k, *_ in CATS: build_sub(k)

if __name__ == '__main__':
    build_all(); print('cards/index.html + 4')
