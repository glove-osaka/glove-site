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
 dict(id='ehon21', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-21/', make='../neko-ehon-21/#make', img='ehon21', name='ねこの動くえほん 第21話『ジャングルの ききみみずきん』', kind='itsudemo', tag='なかなおり・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='動物の声が聞こえるずきんで、ジャングルのけんかのわけを聞いて回るお話。ききみみずきん、ジャングル・ブック、クモのアナンシが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon22', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-22/', make='../neko-ehon-22/#make', img='ehon22', name='ねこの動くえほん 第22話『いしに ささった つるぎ』', kind='itsudemo', tag='ゆうき・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='だれにも抜けない剣に、お城の町のねこたちがいどむお話。アーサー王の剣、金太郎、アラジンと魔法のランプが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon23', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-23/', make='../neko-ehon-23/#make', img='ehon23', name='ねこの動くえほん 第23話『よなかの おもちゃやさん』', kind='itsudemo', tag='クリスマス・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='真夜中のおもちゃ屋で、古いおもちゃと新しいおもちゃが出会うお話。くるみ割り人形、すずの兵隊、ざしきわらしが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon24', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-24/', make='../neko-ehon-24/#make', img='ehon24', name='ねこの動くえほん 第24話『りゅうの めと、まほうの ふで』', kind='itsudemo', tag='絵・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='絵をかくのが大好きな茶トラが、ふしぎな筆をひろうお話。画竜点睛、猫を描いた少年、ピグマリオンが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon25', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-25/', make='../neko-ehon-25/#make', img='ehon25', name='ねこの動くえほん 第25話『やまを うごかした ねこ』', kind='itsudemo', tag='こつこつ・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='日の当たらない村の白猫が、山の石をひとつずつ運ぶお話。愚公移山、だいだらぼっち、わがままな大男が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon26', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-26/', make='../neko-ehon-26/#make', img='ehon26', name='ねこの動くえほん 第26話『きりの おばけホテル』', kind='itsudemo', tag='おばけ・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='霧の丘の古いホテルに、6匹のねこが泊まりに行くお話。三枚のお札、こわいもの知らずの若者、カンタヴィルの幽霊が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon27', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-27/', make='../neko-ehon-27/#make', img='ehon27', name='ねこの動くえほん 第27話『しんかいの ふしぎな はこ』', kind='itsudemo', tag='海・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='何でも知ってるつもりのハチワレが、深い海でなくした釣り針をさがすお話。海底二万里、海幸彦・山幸彦、パンドラの箱が、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon28', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-28/', make='../neko-ehon-28/#make', img='ehon28', name='ねこの動くえほん 第28話『もりの へんてこ レストラン』', kind='itsudemo', tag='森・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='森で見つけたレストランの、へんてこな注文のお話。注文の多い料理店、三びきのくま、おおかみと七ひきのこやぎが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon29', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-29/', make='../neko-ehon-29/#make', img='ehon29', name='ねこの動くえほん 第29話『ききゅうで せかい いっしゅう』', kind='itsudemo', tag='冒険・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='黒キジ船長が、気球で八十日の世界一周に出るお話。八十日間世界一周、ドン・キホーテ、イカロスが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='ehon30', ln=('ロング', '13の言葉で読める'), href='../neko-ehon-30/', make='../neko-ehon-30/#make', img='ehon30', name='ねこの動くえほん 第30話『きえた おはなしと、24ひきの ねこ』', kind='itsudemo', tag='記念作・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='世界じゅうの本から、文字が消えた！ 24匹の猫が、本の船でこれまでのお話の世界をめぐる、27ページの記念作。八犬伝、千夜一夜物語、オデュッセイアが、ひとつになった飛び出す絵本です。ひらがなと漢字入りを選べ、13の言葉で読めます。',
      facts=['さわると動く', 'ひらがな・漢字入り', 'ミニゲーム付き']),
 dict(id='himiko', ln=('ロング', '全10章・ゲーム10本'), href='../neko-himiko/', make='../neko-himiko/#make', img='himiko', name='ひみこ ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、さわって読む歴史絵本。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全10章・ゲーム10本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '各章に3問クイズとゲーム', '7つの言葉で読める']),
 dict(id='shikotei', ln=('ロング', '全10章・ゲーム10本'), href='../neko-shikotei/', make='../neko-shikotei/#make', img='shikotei', name='しこうてい ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、中国の初めての皇帝の物語。さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全10章・ゲーム10本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '歴史のお芝居', '7つの言葉で読める']),
 dict(id='hangul', ln=('ロング', '全10章・ゲーム10本'), href='../neko-hangul/', make='../neko-hangul/#make', img='hangul', name='ハングル ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、誰でも読める文字「ハングル」を作った王様の物語。さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全10章・ゲーム10本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '歴史のお芝居', '7つの言葉で読める']),
 dict(id='london', ln=('ロング', '全6章・ゲーム6本'), href='../neko-london/', make='../neko-london/#make', img='london', name='ロンドン大火 ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、1666年にロンドンの町を焼いた大きな火事の物語。さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全6章・ゲーム6本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '歴史のお芝居', '7つの言葉で読める']),
 dict(id='torisetsu', ln=('ロング', 'かんたん 約4分／本格 約10分'), href='../neko-torisetsu/', make=None, img='torisetsu', name='猫が書く、あなたの取扱説明書（ねこトリ）', kind='itsudemo', tag='性格診断・いつでも', s=None, e=None, bp='調べてみる', bs='LINEで送る', send='猫があなたの取扱説明書を書いてくれる、無料の性格診断「ねこトリ」。あなたは何猫？　やってみて！',
      desc='質問に答えると、猫があなたの取扱説明書を書いてくれます。あなたは何猫で、どんな職業？　24種の猫と24の職業、あわせて576通り。性格、強み、恋愛、相性、天敵までわかります。',
      facts=['登録なし・無料', '友だちとの相性', 'ミニゲームつき', '曲あり']),
 dict(id='taishi', ln=('ロング', '全10章・ゲーム10本'), href='../neko-taishi/', make='../neko-taishi/#make', img='taishi', name='しょうとくたいし ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、冠位十二階・十七条の憲法・遣隋使・法隆寺の聖徳太子の物語。さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全10章・ゲーム10本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '歴史のお芝居', '7つの言葉で読める']),
 dict(id='taika', ln=('ロング', '全6章・ゲーム6本'), href='../neko-taika/', make='../neko-taika/#make', img='taika', name='たいかの かいしん', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、中大兄皇子と中臣鎌足の大化の改新（645年）の物語。さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全6章・ゲーム6本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '歴史のお芝居', '7つの言葉で読める']),
 dict(id='mamori', ln=('ミドル', '約4分'), href='../neko-mamori/', make=None, img='mamori-20270102', name='わたしを守る、三つの光', kind='itsudemo', tag='守り神・いつでも', s=None, e=None, bp='調べてみる', bs='LINEで送る', send='生まれた土地と干支から、自分を守ってくれる神様と仏様がわかる「わたしを守る、三つの光」。無料です。やってみて！',
      desc='あなたを守る神様、仏様は、だれ？　生まれた土地、生まれ年の干支、いまの心から、三つの守りを調べます。神様の姿をした猫が現れて、お守りをくれます。お参りの作法と、毎日のおみくじつき。',
      facts=['登録なし・無料', '友だちとの重なり', 'ミニゲームつき', '曲あり']),
 dict(id='daibutsu', ln=('ロング', '全6章・ゲーム6本'), href='../neko-daibutsu/', make='../neko-daibutsu/#make', img='daibutsu', name='ならの だいぶつ', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、聖武天皇と行基、大勢の人が造った奈良の大仏（743〜752年）の物語。さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全6章・ゲーム6本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '各章に3問クイズとゲーム', '7つの言葉で読める']),
 dict(id='murasaki', ln=('ロング', '全8章・ゲーム8本'), href='../neko-murasaki/', make='../neko-murasaki/#make', img='murasaki', name='むらさきしきぶ ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='劇団猫まみれの24匹の猫が演じる、『源氏物語』を書いた紫式部と、平安時代の宮中（1008年ごろ）の物語。 さわって読む歴史絵本です。猫たちの歴史のお芝居を、観て楽しめます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全8章・ゲーム8本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '歴史のお芝居', '7つの言葉で読める']),
 dict(id='genji', ln=('ロング', '全30章・4幕・ゲーム30本'), href='../neko-genji/', make='../neko-genji/#make', img='genji', name='げんじものがたり', kind='itsudemo', tag='古典・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='千年前に紫式部が書いた『源氏物語』を、劇団猫まみれの24匹の猫が演じます。光源氏の誕生から宇治の物語まで、さわって読む大作です。遊んでいる気分のまま、古典の世界にふれられます。どの章も、最後に3問のクイズと楽しいゲームが付いています（全30章・4幕、ゲーム30本）。ひらがなだけ・漢字入りを選べます。',
      facts=['劇団猫まみれ', '遊びながら古典にふれる', '7つの言葉で読める']),
 dict(id='genpei', ln=('ロング', '全31章・ゲーム31本'), href='../neko-genpei/', make='../neko-genpei/#make', img='genpei-20270102', name='げんぺい ものがたり', kind='itsudemo', tag='歴史・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='牛若丸と弁慶、扇の的、壇ノ浦、そして鎌倉幕府。源氏と平氏の物語を、24匹の猫が演じる、さわって読む動く絵本。全31章、ゲーム31本つき',
      facts=['劇団猫まみれ', '各章3問クイズ＋ゲーム', '7つの言葉で読める']),
 dict(id='kojiki2', ln=('ロング', '全7章・ゲーム7本'), href='../neko-kojiki2/', make='../neko-kojiki2/#make', img='kojiki2', name='よみのくに ものがたり（古事記 第2話）', kind='itsudemo', tag='神話・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='日本でいちばん古い本『古事記』の、神さまの物語。亡くなった妻に会うため、イザナギは黄泉の国へ向かいます。「のぞかないで」の約束、山ぶどうとたけのこ、桃の神さまが出てきます。24匹の猫が演じる、さわって読む動く絵本。古事記シリーズ第2話、全7章、ゲーム7本つき',
      facts=['劇団猫まみれ', '古事記シリーズ第2話', '6つの言葉で読める']),
 dict(id='shintoki', ln=('ロング', '全6幕36章・ゲームつき'), href='../neko-shintoki/', make='../neko-shintoki/#make', img='shintoki', name='しんとうき（ギリシャの神々の はじまり）', kind='itsudemo', tag='神話・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='2700年前の詩『神統記』を、24匹の猫が演じます。さわると動く、飛び出す絵本。クイズとゲームつき。',
      facts=['劇団猫まみれ', '海外の神様の話シリーズ第1作', '6つの言葉で読める']),
 dict(id='sensei', ln=('ロング', '全7章・ゲームつき'), href='../neko-sensei/', make='../neko-sensei/#make', img='sensei', name='つづきは、また明日。', kind='itsudemo', tag='開校のお話・いつでも', s=None, e=None, bp='読む', bs='送る', grp='gakuen', kamoku='理科',
      desc='「空は、なんで青いの？」という手紙に、だれも答えられない6匹の猫。古い学校で、自分たちの学校を開きます。全7章と、手紙くばりのゲームつき。',
      facts=['私立六猫学園', '開校のお話', '7つの言葉で読める']),
 dict(id='enuma', ln=('ロング', '全5幕25章・ゲームつき'), href='../neko-enuma/', make='../neko-enuma/#make', img='enuma', name='エヌマ・エリシュ（バビロニアの せかいの はじまり）', kind='itsudemo', tag='神話・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='3000年ほど前から伝わる天地創造の詩を、24匹の猫が演じます。さわると動く、飛び出す絵本。クイズとゲームつき。',
      facts=['劇団猫まみれ', '海外の神様の話シリーズ第2作', '6つの言葉で読める']),
 dict(id='edda', ln=('ロング', '全5幕40章・ゲームつき'), href='../neko-edda/', make='../neko-edda/#make', img='edda', name='エッダ（ほくおうの かみがみの ものがたり）', kind='itsudemo', tag='神話・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='800年ほど前の本に残る北欧の神々の物語を、24匹の猫が演じます。さわると動く、飛び出す絵本。クイズとゲームつき。',
      facts=['劇団猫まみれ', '海外の神様の話シリーズ第3作', '6つの言葉で読める']),
 dict(id='kojiki1', ln=('ロング', '全6章・ゲーム6本'), href='../neko-kojiki1/', make='../neko-kojiki1/#make', img='kojiki1', name='くにうみ ものがたり（古事記 第1話）', kind='itsudemo', tag='神話・いつでも', s=None, e=None, bp='読む', bs='送る',
      desc='日本でいちばん古い本『古事記』の、神さまの物語。矛で海をかきまぜると島ができ、日本の国が生まれます。24匹の猫が演じる、さわって読む動く絵本。古事記シリーズ第1話、全6章、ゲーム6本つき',
      facts=['劇団猫まみれ', '古事記シリーズ第1話', '6つの言葉で読める']),
 dict(id='kazoku', ln=('ミドル', '約5分'), href='../neko-kazoku/', make=None, img='kazoku', name='家族の中の、わたしの席', kind='itsudemo', tag='自分を知る・いつでも', s=None, e=None, bp='調べてみる',
      desc='家族の中で、あなたはどんな役目の人？　13の質問に答えると、猫たちの食卓に、あなたの席が現れます。もう届いている事も見つかります。家族にも3つだけ聞いて、答えを重ねられます。離れた家族、亡くなった家族、ペットも選べます。',
      facts=['登録なし・無料', '家族にも聞ける', 'ミニゲームつき', '曲あり']),
 dict(id='n-ashiato', ln=('ロング', '約5分'), href='../neko-ashiato/', make='../neko-ashiato/#make', img='n-ashiato', name='わたしが残した、足あと', kind='itsudemo', tag='自分を知る・いつでも', s=None, e=None, bp='見る', bs='送る',
      desc='自分がした親切は、自分では忘れていくもの。雪の夜に光る足あとをたどり、12の質問に答えると、あなたの親切の形が見つかります。最後に、足あとが花に変わります。受け取った人に、3つだけ聞くこともできます。',
      facts=['登録なし・無料', '友だちにも聞ける', 'ミニゲームつき', '曲あり']),
 dict(id='n-genki', ln=('ロング', '約6分'), href='../neko-genki/', make='../neko-genki/#make', img='n-genki', name='わたしの元気、どこにある', kind='itsudemo', tag='自分を知る・いつでも', s=None, e=None, bp='見る', bs='送る',
      desc='「元気？」と聞かれると、ちょっと困る日に。朝から夜までの1日を猫と歩き、15の質問に答えると、あなたの元気の木に灯りがともります。体重や回数は聞きません。点数も、病気の判定もありません。',
      facts=['登録なし・無料', '家族にも聞ける', 'ミニゲームつき', '曲あり']),
 dict(id='umaredoshi', ln=('ミドル', '約4分'), href='../neko-umaredoshi/', make='../neko-umaredoshi/#make', img='umaredoshi-20270102', name='生まれた年の、猫の町', kind='itsudemo', tag='なつかしい・いつでも', s=None, e=None, bp='乗ってみる', bs='作って送る',
      desc='あなたが生まれた年は、どんな町でしたか？　猫の電車で、その年へ会いに行けます。なつかしい物や歌、その時にできた名所をめぐって、いまの町まで帰ってきます。家族や友だちの年とも、光の道でつながります。',
      facts=['登録なし・無料', 'なつかしい話', 'ミニゲームつき', '曲あり']),
 dict(id='zense', ln=('ミドル', ''), href='../neko-zense/', make='../neko-zense/#make', img='zense-20270102', name='前世の、忘れもの', kind='itsudemo', tag='前世の仕事・いつでも', s=None, e=None, bp='調べる', bs='送る',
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

# 一覧のカードには、どの作品にも「見る・送る・薦める」の3つをそろえる（MAの決まり 2027-01-02）
#  見る＝作品を開く／送る＝作品の作る画面（#make）。作る画面がない作品は、LINE・メール・リンクの小さな画面
#  薦める＝作品に薦める画面（#susume）がある時はそこへ。ない時は、一覧の「薦める」画面（各SNS）を、その作品のアドレスで開く
import glob as _glob
def _dir(c): return c['href'].replace('../', '').split('/')[0]
_SU = {}
def has_susume(c):
    d = _dir(c)
    if d not in _SU:
        t = ''
        for f in _glob.glob(os.path.join(ROOT if 'ROOT' in globals() else '.', d, '**', '*.js'), recursive=True) + [os.path.join(ROOT if 'ROOT' in globals() else '.', d, 'index.html')]:
            try: t += open(f, encoding='utf-8', errors='ignore').read()
            except OSError: pass
        _SU[d] = "'#susume'" in t or '"#susume"' in t
    return _SU[d]
IC_MI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>'
IC_OK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6.5L20.5 7"/></svg>'
IC_SU = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 10v4h3l8 5V5L6 10z"/><path d="M17.5 9a4 4 0 0 1 0 6M20 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
def card_li(c, pre=''):
    c = dict(c, href=pre + c['href'], make=(pre + c['make']) if c['make'] else c['make'])
    d = _dir(c); U = 'https://iejimai123.jp/' + d + '/'
    da = ' data-u="%s" data-t="%s" data-d="%s"' % (E(U), E(c['name']), E(c['desc']))
    mi = '<a class="b3 mi" href="%s" data-card="%s" data-how="view">%s<span>見る</span></a>' % (c['href'], c['id'], IC_MI)
    if c['make']:
        ok = '<a class="b3 ok" href="%s" data-card="%s" data-how="make">%s<span>送る</span></a>' % (c['make'], c['id'], IC_OK)
    else:
        ok = '<button type="button" class="b3 ok" data-card="%s" data-how="send" data-send="1"%s%s>%s<span>送る</span></button>' % (c['id'], da, (' data-st="%s"' % E(c['send'])) if c.get('send') else '', IC_OK)
    if has_susume(c):
        su = '<a class="b3 su" href="%s#susume" data-card="%s" data-how="susume">%s<span>薦める</span></a>' % (c['href'], c['id'], IC_SU)
    else:
        su = '<button type="button" class="b3 su" data-card="%s" data-how="susume" data-susu="1"%s>%s<span>薦める</span></button>' % (c['id'], da, IC_SU)
    btn = mi + ok + su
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
.fc-btn .b3{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:58px;padding:7px 4px;border-radius:12px;border:0;font:inherit;font-weight:700;font-size:.95rem;color:#fff;text-decoration:none;cursor:pointer;line-height:1.2}.fc-btn .b3 svg{width:22px;height:22px}.fc-btn .b3.mi{background:#C8412E}.fc-btn .b3.ok{background:#0F8F4E}.fc-btn .b3.su{background:#2A68C8}.fc-btn .b3:focus-visible{outline:3px solid #222;outline-offset:2px}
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
  document.querySelectorAll('a[data-card]').forEach(function(a){a.addEventListener('click',function(){try{gtag('event','card_open',{card:a.dataset.card,how:a.dataset.how||(a.className==='s'?'make':'view')})}catch(e){}})});
})();
</script>'''

SER = [  # key, 名前, 短い説明, 代表の絵, 長い説明
    ('neko6', '6匹の猫', '家じまい123のいちばん人気。6匹の猫が主役の、物語のあるカードと絵本。', 'thanks', '6匹の猫が主役のシリーズです。メッセージカード、猫探偵（謎解き）、猫のお告げ（占い・自分探し）、動く猫絵本、歴史猫劇場、神話猫劇場、私立六猫学園まで、6匹の個性あふれるお話を楽しめます。'),
    ('kuma', '猫と熊', '猫と子グマのふたりが、笑いとぬくもりを届ける。', 'redthread', '猫と子グマのふたりが主役のカードです。ご縁への感謝、誕生日、お祝い、お正月など、くすっと笑えて、あたたかい気持ちになれるお話を集めました。'),
    ('karakuri', '猫と動物のからくり人形', '猫・クマ・犬が、からくり人形のように動き出す。', 'bwaltz', '猫・クマ・犬たちが、オルゴールやからくり人形のように動き出すカードです。誕生日やクリスマス、お正月のお祝いにどうぞ。'),
    ('omoshiro', 'おもしろ動物', '最後にくすっと笑える、動物たちのカード。', 'h2027', '見ているうちに、思わず笑ってしまう動物たちのカードです。年賀状やごあいさつを、楽しく届けたい時にどうぞ。'),
    ('kawaii', 'かわいい動物', '子猫や子羊、ポニーたちの、やさしいカード。', 'ushiro', '子猫や子羊、ポニーなど、かわいい動物たちが出てくるカードです。気持ちをそっと届けたい時にどうぞ。'),
    ('kakkoii', 'かっこいい動物', '駆けぬける白馬、立ち上がる町。凛とした一枚。', 'toshikoshi', '白馬や羊が、凛とした景色の中を駆けぬけるカードです。改まったごあいさつにも向いています。'),
    ('jissha', '実写風', '本物のような景色の中で、猫が動く。', 'tobira', '本物のような景色や質感の中で、猫たちが動くカードです。'),
    ('sonota', 'その他', 'おみくじや除夜の鐘など、そのほかのカード。', 'kaiun', 'どのシリーズにも入らない、そのほかのカードです。'),
]
MID = [  # key, 名前, 短い説明, 印, 背景色, 文字色, 長い説明
    ('message', 'メッセージカード', 'お礼・年賀状・誕生日・お祝いに。名前と言葉を入れて送る。', '✉', '#FBE9E4', '#9A3B22', 'お礼、年賀状、年末のごあいさつ、誕生日、お祝い、クリスマスなど、名前とメッセージを入れて送れるカードです。行事や見る時間、シリーズで絞り込めます。'),
    ('nazo', '猫探偵（謎解き）', '猫たちと手がかりを集めて、謎を解く。最後に、あなたへの言葉が待っています。', '🔍', '#E7EAF6', '#2E3A7A', '6匹の猫たちと手がかりを集めて、謎解きをしながら進むカードです。最後に、あなたへの言葉が待っています。じっくり遊べるものが多いので、時間のある時にどうぞ。'),
    ('jibun', '猫のお告げ（占い・自分探し）', '生まれた日、苗字、前世、性格。猫たちが、あなたのことを、そっと言い当てます。', '🔮', '#F2E6F4', '#6A2C78', '生まれた日や苗字、前世、性格から、猫たちがあなたのことをそっと言い当てる、占い・自分探しのカードです。ひとりで楽しめて、家族や友だちとくらべることもできます。'),
    ('ehon', '動く猫絵本', '昔話や名作をもとにした、1話約7分のお話。さわると動く、飛び出す絵本。13の言葉で読める。', '📖', '#FFF1DE', '#8A4B00', '昔話や名作をもとにした、1話約7分のお話です。さわると動く、飛び出す絵本で、ひらがなだけ・漢字入りを選べ、13の言葉で読めます。最後にミニゲームもあります。'),
    ('manabu', '歴史猫劇場', '24匹の猫が演じる、本当にあった話と名作のお芝居。さわって動く、飛び出すお芝居です。', '🎭', '#E5F3E8', '#1F6234', '24匹の猫の劇団「猫まみれ」が演じる、本当にあった話と名作のお芝居です。さわって動く、飛び出すお芝居（歴史の絵本）で、どの章も最後に3問のクイズと楽しいゲームが付いています。今は、日本の歴史の『ひみこ ものがたり』『しょうとくたいし ものがたり』『たいかの かいしん』『ならの だいぶつ』『むらさきしきぶ ものがたり』『げんぺい ものがたり』、外国の歴史の『しこうてい ものがたり』『ハングル ものがたり』『ロンドン大火 ものがたり』、名作の『げんじものがたり』があります。'),
    ('shinwa', '神話猫劇場', '24匹の猫が演じる、日本と世界の神さまのお芝居。さわって動く、飛び出すお芝居です。', '⛩', '#F6EEDC', '#6B4A12', '24匹の猫の劇団「猫まみれ」が演じる、日本と世界の神話のお芝居です。さわって動く、飛び出すお芝居で、日本でいちばん古い本『古事記』のシリーズと、ギリシャ・バビロニア・北欧の「海外の神様の話シリーズ」を、順に載せています。'),
    ('gakuen', '私立六猫学園', '先生は6匹の猫。いっしょに調べる、遊びながら学べる学校。', '🏫', '#E8EEF8', '#2A4C86', '先生は、6匹の猫。知らない事ばかりなので、いっしょに調べます。小学校から大学までの勉強を、遊びながら学べる学校です。'),
]
_S = {
    'neko6': ['thanks', 'tegami', 'naisho', 'uragawa', 'hashi', 'mamemaki', 'hina', 'choco', 'haha', 'juni1', 'tantei', 'mirai', 'eki', 'bijutsukan', 'uranai', 'myoji', 'zense', 'torisetsu', 'mamori', 'umaredoshi', 'kazoku', 'n-ashiato', 'n-genki'] + ['ehon%d' % n for n in range(1, 31)] + ['himiko', 'shikotei', 'hangul', 'london', 'taishi', 'taika', 'daibutsu', 'murasaki', 'genji', 'genpei', 'sensei', 'kojiki1', 'kojiki2', 'shintoki', 'enuma', 'edda'],
    'kuma': ['redthread', 'itodenwa', 'mikan', 'nidomiru', 'okurimono', 'kinen', 'candle', 'omochi'],
    'karakuri': ['bwaltz', 'birthday', 'xmas', 'kuma', 'mochinenga'],
    'omoshiro': ['h2027', 'hatsuhi', 'hagaki'],
    'kawaii': ['ushiro', 'hanbun', 'michi', 'senaka', 'otoshimono', 'renshu', 'oyasumi', 'koneko', 'nenga', 'kumori', 'hoshinenga', 'yukidama', 'sora', 'nenmatsu'],
    'kakkoii': ['toshikoshi', 'tobidasu'],
    'jissha': ['tobira', 'ashiato'],
    'sonota': ['kaiun', 'toshi26'],
}
SERIES_OF = {i: k for k, L in _S.items() for i in L}
ORDER = {i: n for n, i in enumerate(sum(_S.values(), []))}
MID_OF = dict({i: 'nazo' for i in ['juni1', 'tantei', 'mirai', 'eki', 'bijutsukan']}, **{i: 'jibun' for i in ['uranai', 'myoji', 'zense', 'torisetsu', 'mamori', 'umaredoshi', 'kazoku', 'n-ashiato', 'n-genki']}, **{'ehon%d' % n: 'ehon' for n in range(1, 31)}, himiko='manabu', shikotei='manabu', hangul='manabu', london='manabu', taishi='manabu', taika='manabu', daibutsu='manabu', murasaki='manabu', genji='manabu', kojiki1='shinwa', kojiki2='shinwa', shintoki='shinwa', enuma='shinwa', edda='shinwa', genpei='manabu', sensei='gakuen')
SNAME = {k: n for k, n, *_ in SER}
MNAME = {k: n for k, n, *_ in MID}
BY = {c['id']: c for c in CARDS}
_miss = [c['id'] for c in CARDS if c['id'] not in SERIES_OF]
assert not _miss, _miss
assert len(SERIES_OF) == len(CARDS), set(SERIES_OF) - set(BY)

def mid_of(i): return MID_OF.get(i, 'message')
def in_series(k): return sorted([c for c in CARDS if SERIES_OF[c['id']] == k], key=lambda c: ORDER[c['id']])
def in_mid(k): return sorted([c for c in CARDS if mid_of(c['id']) == k], key=lambda c: ([s for s, *_ in SER].index(SERIES_OF[c['id']]), ORDER[c['id']]))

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
  var K='all',Lq='all',Sr='all';function apply(){var n=0;document.querySelectorAll('.fcl .fc').forEach(function(li){var a=(K==='all'||li.dataset.kind===K),b=(Lq==='all'||li.dataset.len===Lq),c=(Sr==='all'||li.dataset.sr===Sr);li.hidden=!(a&&b&&c);if(!li.hidden)n++});var z=document.getElementById('cd-none');if(z)z.hidden=n>0}
  document.querySelectorAll('.cd-fl button[data-sr]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-sr]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});Sr=b.dataset.sr;apply()})});
  document.querySelectorAll('.cd-fl button[data-k]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-k]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});K=b.dataset.k;apply()})});
  document.querySelectorAll('.cd-fl button[data-l]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.cd-fl button[data-l]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});Lq=b.dataset.l;apply()})});
  var cp=document.getElementById('cd-copy');
  if(cp)cp.addEventListener('click',function(){var u=location.href.split('#')[0];function ok(){cp.textContent='コピーしました';setTimeout(function(){cp.textContent='このページのリンクをコピー'},2000)}
    if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('このリンクをコピーしてください',u)});else prompt('このリンクをコピーしてください',u)});
  document.querySelectorAll('a[data-card]').forEach(function(a){a.addEventListener('click',function(){try{gtag('event','card_open',{card:a.dataset.card,how:a.dataset.how||(a.className==='s'?'make':'view')})}catch(e){}})});
  /* 一覧の「送る」「薦める」（作品に専用の画面がない時に使う小さな画面）。名前やメッセージは扱わない。計測には作品名とSNS名だけ */
  (function(){
    var D=document,q=encodeURIComponent;function gt(c,n,k){try{gtag('event','card_share',{card:c,network:n,kind:k})}catch(e){}}
    var st=D.createElement('style');st.textContent='#l3{position:fixed;inset:0;z-index:2147483100;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45)}#l3.on{display:flex}#l3 .pn{width:min(100%,480px);max-height:92vh;overflow:auto;box-sizing:border-box;background:#fff;color:#222;border-radius:18px 18px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px);font:15px/1.6 sans-serif}#l3 h2{margin:0 0 4px;font-size:17px}#l3 .pv{margin:0 0 12px;padding:10px 12px;border-radius:10px;background:#f5f5f2;font-size:13.5px;white-space:pre-wrap;overflow-wrap:anywhere}#l3 .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#l3 .gr a,#l3 .gr button{display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:12px;border:0;font:700 14px/1.2 sans-serif;color:#fff;text-decoration:none;cursor:pointer;text-align:center;padding:4px}#l3 .ln{background:#06C755}#l3 .ml{background:#5b6470}#l3 .cp{background:#1f7a4d}#l3 .x{background:#000}#l3 .fb{background:#1877F2}#l3 .th{background:#101010}#l3 .ig{background:#C13584}#l3 .tt{background:#111}#l3 .wa{background:#25D366}#l3 .pi{background:#E60023}#l3 .rd{background:#FF4500}#l3 .tg{background:#229ED9}#l3 .bs{background:#1185FE}#l3 .wb{background:#E6162D}#l3 .wc{background:#07C160}#l3 .kk{background:#FEE500;color:#191919!important}#l3 .ot{background:#444}#l3 .more{display:block;width:100%;margin:10px 0 0;min-height:44px;border-radius:12px;border:1.5px solid #2A68C8;background:#fff;color:#2A68C8;font:700 14px sans-serif;cursor:pointer}#l3 .im{margin:12px 0 0;padding:12px;border-radius:12px;background:#f5f5f2;font-size:13px}#l3 .im img{display:block;width:100%;border-radius:8px;margin:0 0 8px}#l3 .im a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:10px;background:#2A68C8;color:#fff;font-weight:700;text-decoration:none;margin-right:6px}#l3 .ms{min-height:1.4em;margin:8px 0 0;font-size:13px;color:#1f6b45}#l3 .cl{display:block;width:100%;margin-top:12px;min-height:46px;border-radius:12px;border:1px solid #ccc;background:#f4f4f4;color:#222;font:700 15px sans-serif;cursor:pointer}';D.head.appendChild(st);
    var sh=D.createElement('div');sh.id='l3';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');D.body.appendChild(sh);var back=null;
    function close(){sh.classList.remove('on');sh.innerHTML='';if(back)try{back.focus({preventScroll:true})}catch(e){}}
    sh.addEventListener('click',function(e){if(e.target===sh)close()});D.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('on'))close()});
    function el(t,c,x){var n=D.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
    function link(c,txt,h,card,n,k){var a=el('a',c,txt);a.href=h;if(!/^mailto:/.test(h)){a.target='_blank';a.rel='noopener'}a.addEventListener('click',function(){gt(card,n,k)});return a}
    function copy(s,ms){function ng(){ms.textContent='コピーできませんでした。上の文を長押しして選んでください。'}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(function(){ms.textContent='コピーしました。'},ng);else ng()}
    function open(b,kind){
      back=b;var card=b.dataset.card,U=b.dataset.u,T=b.dataset.t,Dd=b.dataset.d||'',pn=el('div','pn'),ms=el('p','ms');ms.setAttribute('role','status');
      function u(src){return U+'?utm_source='+src+'&utm_medium=social&utm_campaign='+(kind==='send'?'list_send':'list_susume')}
      var txt=kind==='send'?(b.dataset.st||('『'+T+'』を見つけたので、送ります。'))+'\\n':('『'+T+'』\\n'+(Dd.length>90?Dd.slice(0,89)+'…':Dd)+'\\n');
      sh.setAttribute('aria-label',kind==='send'?'この作品を送る':'この作品を薦める');
      pn.appendChild(el('h2','',kind==='send'?'この作品を送る':'この作品を薦める'));pn.appendChild(el('p','pv',txt+u('preview').split('?')[0]));
      var g=el('div','gr');pn.appendChild(g);
      if(kind==='send'){
        g.appendChild(link('ln','LINEで送る','https://line.me/R/share?text='+q(txt+u('line')),card,'line','send'));
        g.appendChild(link('ml','メールで送る','mailto:?subject='+q('『'+T+'』')+'&body='+q(txt+'\\n'+u('mail')),card,'mail','send'));
        var c=el('button','cp','リンクをコピー');c.type='button';c.onclick=function(){gt(card,'copy','send');copy(txt+u('copy'),ms)};g.appendChild(c);
      }else{
        var og=U+'og.jpg',IMG={ig:'Instagram',tt:'TikTok',wc:'微信',kk:'KakaoTalk'};
        var A={ln:['LINE',function(){return 'https://line.me/R/share?text='+q(txt+u('line'))}],x:['X',function(){return 'https://x.com/intent/post?text='+q(txt)+'&url='+q(u('x'))}],fb:['Facebook',function(){return 'https://www.facebook.com/sharer/sharer.php?u='+q(u('facebook'))}],th:['Threads',function(){return 'https://www.threads.net/intent/post?text='+q(txt+u('threads'))}],
          wa:['WhatsApp',function(){return 'https://wa.me/?text='+q(txt+u('whatsapp'))}],pi:['Pinterest',function(){return 'https://www.pinterest.com/pin/create/button/?url='+q(u('pinterest'))+'&media='+q(og)+'&description='+q(txt)}],rd:['Reddit',function(){return 'https://www.reddit.com/submit?url='+q(u('reddit'))+'&title='+q(T)}],tg:['Telegram',function(){return 'https://t.me/share/url?url='+q(u('telegram'))+'&text='+q(txt)}],bs:['Bluesky',function(){return 'https://bsky.app/intent/compose?text='+q(txt+u('bluesky'))}],wb:['微博 Weibo',function(){return 'https://service.weibo.com/share/share.php?url='+q(u('weibo'))+'&title='+q(txt)+'&pic='+q(og)}]};
        var box=el('div','im');box.hidden=true;
        function img(k){box.innerHTML='';box.hidden=false;gt(card,k,'susume');var im=el('img');im.src=og;im.alt='';box.appendChild(im);
          box.appendChild(el('p','',IMG[k]+'は、文だけでは投稿できません。絵を保存して、文をコピーしてから、'+IMG[k]+'で投稿してください。'));
          var s=el('a','','絵を保存');s.href=og;s.setAttribute('download',card+'.jpg');s.target='_blank';s.rel='noopener';box.appendChild(s);
          var cc=el('a','','文をコピー');cc.href='#';cc.onclick=function(e){e.preventDefault();copy(txt+u(k),ms)};box.appendChild(cc);
          if(navigator.canShare){var sb=el('a','','そのまま共有');sb.href='#';sb.onclick=function(e){e.preventDefault();fetch(og).then(function(r){return r.blob()}).then(function(bl){var f=new File([bl],card+'.jpg',{type:'image/jpeg'});var d={files:[f],text:txt+u(k)};if(navigator.canShare(d))return navigator.share(d);return navigator.share({title:T,text:txt,url:u(k)})}).catch(function(){})};box.appendChild(sb)}}
        function add(to,k){if(IMG[k]){var bb=el('button',k,IMG[k]);bb.type='button';bb.onclick=function(){img(k)};to.appendChild(bb)}else to.appendChild(link(k,A[k][0],A[k][1](),card,k,'susume'))}
        ['ln','ig','x','fb','th'].forEach(function(k){add(g,k)});var cp=el('button','cp','文をコピー');cp.type='button';cp.onclick=function(){gt(card,'copy','susume');copy(txt+u('copy'),ms)};g.appendChild(cp);
        var g2=el('div','gr');g2.hidden=true;g2.style.marginTop='8px';['tt','wa','pi','rd','tg','bs','wb','wc','kk'].forEach(function(k){add(g2,k)});
        if(navigator.share){var ot=el('button','ot','そのほか');ot.type='button';ot.onclick=function(){gt(card,'native','susume');navigator.share({title:T,text:txt,url:u('share')}).catch(function(){})};g2.appendChild(ot)}
        var mo=el('button','more','ほかのSNSも見る');mo.type='button';mo.onclick=function(){g2.hidden=false;mo.hidden=true};pn.appendChild(mo);pn.appendChild(g2);pn.appendChild(box);
        pn.appendChild(el('p','',''));pn.lastChild.style.cssText='margin:8px 0 0;font-size:12px;color:#666';pn.lastChild.textContent='Facebookは文が入りません。「文をコピー」してから貼り付けてください。';
      }
      pn.appendChild(ms);var x=el('button','cl','閉じる');x.type='button';x.onclick=close;pn.appendChild(x);sh.innerHTML='';sh.appendChild(pn);sh.classList.add('on');x.focus({preventScroll:true});
    }
    D.addEventListener('click',function(e){var b=e.target.closest('button[data-send],button[data-susu]');if(!b)return;open(b,b.dataset.send?'send':'susume')});
  })();

})();
</script>'''

def share_block(url, txt):
    import urllib.parse
    return ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>このページを紹介する</h2><p>ご家族やお友だちにも、気軽に教えてあげてください。</p></div>'
            '<div class="cd-share"><a class="ln" href="https://line.me/R/share?text=%s" target="_blank" rel="noopener">LINEで紹介する</a><button type="button" id="cd-copy">このページのリンクをコピー</button></div></div></section>') % urllib.parse.quote(txt + ' ' + url)

def bridge(up):
    return ('<section class="sec cd-sec"><div class="wrap"><div class="cd-next"><h2>「ありがとう」を伝えたら、家のことも少しだけ</h2><p>年末年始は、家族が集まる数少ない機会です。実家のこと、これからの住まいのことを話すきっかけに、家族で品物の行き先を決める台帳や、無料の手引き書をお使いください。</p>'
            '<a href="{u}omoide/">思い出の品の台帳（無料）</a><a class="s" href="{u}tebiki/">家じまいの手引き書</a><a class="s" href="{u}tetsuzuki/">手続きのしおり</a><a class="s" href="{u}column/iejimai.html">家じまいとは</a></div></div></section>').format(u=up)

SUBCSS2 = '''<style>
.yomi{display:block;font-size:.62em;font-weight:400;letter-spacing:.08em;opacity:.85;margin-top:2px}
.grp-h{display:block;background:#fff;border:1.5px solid #D9E6DD;border-radius:16px;padding:14px 18px;margin:18px 0 14px}
.grp-h.has-img{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:0;padding:0;overflow:hidden}
.grp-h.has-img img{display:block;width:100%;height:100%;object-fit:cover;aspect-ratio:720/378}
.grp-h.has-img .tx{padding:14px 18px}
.grp-h h3{margin:0 0 6px;font-size:1.2rem;line-height:1.45}.grp-h h3 small{font-size:.8rem;font-weight:400;margin-left:4px}
.grp-h p{margin:0 0 6px;line-height:1.8}.grp-h .n{font-weight:700;color:var(--pine)}
@media (max-width:640px){.grp-h.has-img{grid-template-columns:1fr}}
.gk-mini{align-self:start}.gk-off{opacity:.6}.gk-off .p.off{flex:1;width:100%;display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;background:#ddd;color:#555;font-weight:700;cursor:not-allowed}
.gk-km-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.gk-km-nav a{padding:6px 14px;border-radius:99px;border:1.5px solid var(--pine);color:var(--pine);font-weight:700;text-decoration:none}
.sel-h{display:flex;align-items:baseline;gap:10px;margin:0 0 10px;font-size:1rem;color:var(--pine);font-weight:700}
.sel-h small{color:var(--muted);font-weight:400;font-size:.85rem}
.ct-nav2{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:0 0 18px}
.ct-nav2 a{display:flex;align-items:center;gap:8px;min-height:52px;padding:6px 10px 6px 6px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink,#222);text-decoration:none;font-weight:700;font-size:.88rem;line-height:1.3;word-break:normal;overflow-wrap:anywhere;min-width:0}
.ct-nav2 a>span{min-width:0}
.ct-nav2 a img{width:46px;height:28px;object-fit:cover;border-radius:6px;flex:none}
.ct-nav2 a small{display:block;font-weight:400;font-size:.78rem;color:var(--muted)}
.ct-nav2 a[aria-current="page"]{border-color:var(--pine);background:var(--pine);color:var(--on-pine)}.ct-nav2 a[aria-current="page"] small{color:var(--on-pine)}
.ct-nav2.mid a{padding-left:10px}.ct-nav2.mid a .ic{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex:none}
.ct-top{display:inline-block;margin:0 0 14px;font-weight:700;color:var(--pine)}
.mid-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr));gap:12px}
.mid-tiles a{display:flex;flex-direction:column;gap:6px;height:100%;box-sizing:border-box;padding:18px 16px;border-radius:16px;text-decoration:none;border:1.5px solid transparent}
.mid-tiles a:hover{border-color:currentColor}
.mid-tiles .ic{font-size:1.8rem;line-height:1}.mid-tiles b{font-size:1.15rem}.mid-tiles span{font-size:.9rem;line-height:1.6;color:#333}.mid-tiles em{font-style:normal;font-weight:700;font-size:.85rem}
.ser-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.ser-tiles a{display:flex;flex-direction:column;height:100%;background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;text-decoration:none;color:inherit}
.ser-tiles img{display:block;width:100%;height:auto;aspect-ratio:720/378;object-fit:cover}
.ser-tiles .tx{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px;flex:1}
.ser-tiles b{font-size:1.1rem;color:var(--pine)}.ser-tiles span{font-size:.88rem;color:var(--muted);line-height:1.6;flex:1}.ser-tiles em{font-style:normal;font-weight:700;font-size:.85rem;color:var(--gold)}
.ser-tiles li.big{grid-column:1/-1}.ser-tiles li.big a{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);background:#1D2B26;color:#fff}.ser-tiles li.big img{height:100%}.ser-tiles li.big .tx{padding:22px;justify-content:center}.ser-tiles li.big b{color:#fff;font-size:1.5rem}.ser-tiles li.big span{color:#e9efe9;flex:none;font-size:1rem}.ser-tiles li.big em{color:#f3d58a}
.ser-tiles li.big .tg{align-self:flex-start;background:var(--gold-bright);color:#2a1d05;font-weight:700;border-radius:99px;padding:2px 12px;font-size:.85rem}
.hb-sec{margin:0 0 34px}
.fc-cls{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.fc-cls a{font-size:.78rem;font-weight:700;padding:2px 10px;border-radius:99px;text-decoration:none;border:1px solid var(--line);color:var(--muted);background:#fff}
.sec-tag{display:inline-flex;align-items:center;gap:6px;padding:3px 12px;border-radius:99px;font-size:.9rem;font-weight:700;margin-right:6px;vertical-align:middle}
@media (max-width:720px){.mid-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.mid-tiles a{padding:14px 12px}.mid-tiles b{font-size:1.02rem}.mid-tiles span{font-size:.84rem}.ser-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ser-tiles .tx{padding:10px}.ser-tiles b{font-size:.98rem}.ser-tiles span{font-size:.8rem}.ser-tiles li.big a{grid-template-columns:1fr}.ser-tiles li.big b{font-size:1.3rem}.ct-nav2{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>'''

def nav2(cur, pre):
    s = '<a class="ct-top" href="%s">← カードの入口へ</a>' % (pre or './')
    s += '<p class="sel-h">種類で選ぶ<small>何を送りたいかで探す</small></p><nav class="ct-nav2 mid" aria-label="種類で選ぶ">' + ''.join(
        '<a href="%s%s/"%s><span class="ic" style="background:%s;color:%s" aria-hidden="true">%s</span><span>%s<small>%d作</small></span></a>' % (pre, k, ' aria-current="page"' if k == cur else '', bg, fg, ic, E(n), len(in_mid(k))) for k, n, _, ic, bg, fg, _ in MID) + '</nav>'
    s += '<p class="sel-h">シリーズで選ぶ<small>出てくる動物や絵の感じで探す</small></p><nav class="ct-nav2" aria-label="シリーズで選ぶ">' + ''.join(
        '<a href="%s%s/"%s><img src="%simg/%s.jpg" alt="" width="56" height="30" loading="lazy"><span>%s<small>%d作</small></span></a>' % (pre, k, ' aria-current="page"' if k == cur else '', pre, BY[img]['img'], E(n), len(in_series(k))) for k, n, _, img, _ in SER) + '</nav>'
    return s

KAMOKU = ['日本史', '世界史', '日本文学', '世界文学', '国語', '算数・数学', '理科', '社会', '英語', '宇宙・科学', '法律・経済', '医療・健康', '世界の文化', 'その他 専門知識']
def grp_head(k, name, kana, desc, n, img, pre):
    pic = ('<picture><source srcset="%simg/%s.webp" type="image/webp"><img src="%simg/%s.jpg" alt="" width="720" height="378" loading="lazy" decoding="async"></picture>' % (pre, img, pre, img)) if img else ''
    return '<div class="grp-h%s" id="g-%s">%s<div class="tx"><h3>%s<small>（%s）</small></h3><p>%s</p><span class="n">%d作</span></div></div>' % (' has-img' if img else '', k, pic, E(name), E(kana), E(desc), n)
def gakuen_block(G, pre):
    """私立六猫学園：科目ごとに分けて出す（作品がない科目は出さない）。そのあとに「授業の希望を出す」と「つぎの授業（準備中）」"""
    out = grp_head('gakuen', '私立六猫学園', 'しりつ ろくねこがくえん', '先生は、6匹の猫。知らない事ばかりなので、いっしょに調べます。小学校から大学までの勉強を、遊びながら学べる学校です。', len(G), 'gakuen', pre)
    have = [k for k in KAMOKU if any(c.get('kamoku') == k for c in G)]
    if len(have) > 1:
        out += '<p class="gk-km-nav">' + ''.join('<a href="#km-%d">%s</a>' % (KAMOKU.index(k), E(k)) for k in have) + '</p>'
    out += '<ul class="fcl gk-l">'
    for k in have:
        out += ''.join(li2(c, pre).replace('<li class="fc"', '<li class="fc" data-kamoku="%s"' % E(k), 1) for c in G if c.get('kamoku') == k)
    hk = pre + '../neko-sensei/#kibou'
    out += ('<li class="fc gk-mini" id="c-gakuen-kibou"><div class="fc-b"><div class="fc-top"><span class="fc-t">私立六猫学園</span></div><h3>授業の希望を 出す</h3>'
            '<p>知りたい事を、お手紙に書いてください。猫たちが調べて、授業にします。</p><div class="fc-btn"><a class="p" href="%s" data-card="sensei">お手紙を書く</a></div></div></li>' % hk)
    out += ('<li class="fc gk-mini gk-off" id="c-gakuen-next" aria-disabled="true"><div class="fc-b"><div class="fc-top"><span class="fc-t">つぎの授業・社会</span><span class="fc-len">準備中</span></div><h3>にほんの たからもの</h3>'
            '<p>つぎの授業は、ただいま準備中です。できあがったら、ここに出ます。</p><div class="fc-btn"><span class="p off">準備中</span></div></div></li>')
    return out + '</ul>'

def li2(c, pre):
    sk, mk = SERIES_OF[c['id']], mid_of(c['id'])
    m = [x for x in MID if x[0] == mk][0]
    mh = 'kimochi' if (mk == 'message' and sk != 'neko6') else mk
    chips = '<div class="fc-cls"><a href="%s%s/" style="background:%s;color:%s;border-color:transparent">%s %s</a><a href="%s%s/">%s</a></div>' % (pre, mh, m[4], m[5], m[3], E(m[1]), pre, sk, E(SNAME[sk]))
    li = card_li(c, '../' if pre else '')
    return li.replace('<div class="fc-b">', '<div class="fc-b">' + chips, 1)

YOMI = {'manabu': 'れきし ねこ げきじょう', 'nazo': 'ねこ たんてい', 'ehon': 'うごく ねこ えほん', 'shinwa': 'しんわ ねこ げきじょう', 'jibun': 'ねこの おつげ'}
def yomi(k): return '<small class="yomi">%s</small>' % E(YOMI[k]) if k in YOMI else ''
def mid_tiles(pre):
    return '<ul class="mid-tiles">' + ''.join('<li><a href="%s%s/" style="background:%s;color:%s"><span class="ic" aria-hidden="true">%s</span><b>%s%s</b><span>%s</span><em>%d作を見る →</em></a></li>' % (pre, k, bg, fg, ic, E(n), yomi(k), E(sh), len(in_mid(k))) for k, n, sh, ic, bg, fg, _ in MID) + '</ul>'

def ser_tiles(pre):
    out = []
    for n_, (k, n, sh, img, _) in enumerate(SER):
        tg = '<span class="tg">いちばん人気</span>' if k == 'neko6' else ''
        out.append('<li%s><a href="%s%s/"><picture><source srcset="%simg/%s.webp" type="image/webp"><img src="%simg/%s.jpg" alt="" width="720" height="378" loading="lazy"></picture><span class="tx">%s<b>%s</b><span>%s</span><em>%d作を見る →</em></span></a></li>' % (' class="big"' if k == 'neko6' else '', pre, k, pre, BY[img]['img'], pre, BY[img]['img'], tg, E(n), E(sh), len(in_series(k))))
    return '<ul class="ser-tiles">' + ''.join(out) + '</ul>'

KIMOCHI_NAME = '大切な人に、気持ちを届けるカード'
def mid_tiles6(pre):
    """6匹の猫シリーズのページ用：6匹の猫の作品だけを数え、種類のページの「6匹の猫」の所へ"""
    out = []
    for k, n, sh, ic, bg, fg, _ in MID:
        m = [c for c in in_mid(k) if SERIES_OF[c['id']] == 'neko6']
        if not m: continue
        out.append('<li><a href="%s%s/%s" style="background:%s;color:%s"><span class="ic" aria-hidden="true">%s</span><b>%s%s</b><span>%s</span><em>%d作を見る →</em></a></li>' % (pre, k, '' if k == 'message' else '#neko6', bg, fg, ic, E(n), yomi(k), E(sh), len(m)))
    return '<ul class="mid-tiles">' + ''.join(out) + '</ul>'

def xlink(href, img, name, txt):
    """おたがいのページへの案内（1か所だけ）"""
    return ('<div class="hb-sec"><a class="x-pg" href="%s"><picture><source srcset="%s.webp" type="image/webp"><img src="%s.jpg" alt="" width="720" height="378" loading="lazy"></picture>'
            '<span><b>%s</b><span>%s</span><em>ページを見る →</em></span></a></div>') % (href, img, img, E(name), E(txt))
XCSS = '<style>.x-pg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);border-radius:18px;overflow:hidden;background:#1D2B26;color:#fff;text-decoration:none}.x-pg img{display:block;width:100%;height:100%;object-fit:cover}.x-pg>span{padding:16px 18px;display:flex;flex-direction:column;gap:6px}.x-pg b{font-size:1.2rem}.x-pg em{font-style:normal;font-weight:700;color:#F3D37A}@media(max-width:640px){.x-pg{grid-template-columns:1fr}}</style>'

def build_hub():
    # 2027-01-02 MAの決定：/cards/ は「6匹の猫シリーズ」の専用ページ。ほかのシリーズは /cards/kimochi/（大切な人に、気持ちを届けるカード）
    T6 = '6匹の猫シリーズ｜動くカード・猫探偵（謎解き）・猫のお告げ（占い）・動く猫絵本・歴史猫劇場・神話猫劇場・私立六猫学園｜家じまい123'
    D6 = '6匹の猫が出てくる、無料の動くカード・猫探偵（謎解き）・猫のお告げ（占い）・動く猫絵本・歴史猫劇場・神話猫劇場（歴史や神話の絵本）・私立六猫学園。登録なしで、名前とメッセージを入れてLINEやメールで送れます。'
    s = shell('cards/', T6, D6, 'https://iejimai123.jp/thanks-cat/og.jpg', '', 1)
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
    s = s.replace('</head>', '<script type="application/ld+json" id="ld-faq">%s</script>\n</head>' % json.dumps(faq_ld, ensure_ascii=False), 1)
    L6 = in_series('neko6')
    h = hero('6匹の猫シリーズ', '6匹の猫が出てくる、動くカード、猫探偵（謎解き）、猫のお告げ（占い）、動く猫絵本、歴史猫劇場、神話猫劇場、私立六猫学園。どなたでも無料で遊べて、LINEやメールで送れます。', [('6匹の猫シリーズ', None)], 1)
    body = ('<section class="sec cd-sec" id="cards"><div class="wrap">'
            '<div class="hb-sec"><div class="sec-h"><h2>種類で選ぶ</h2><p>何を送りたいか、何をして遊びたいかで選べます。</p></div>' + mid_tiles6('') + '</div>'
            '<div class="hb-sec"><div class="sec-h"><h2>特集から選ぶ</h2></div><nav class="n6j">' + ''.join('<a class="jump" href="%s/">%s</a>' % (t['k'], E(t['name'])) for t in TOKU) + '<a class="jump" href="neko6/">6匹の猫の作品をすべて見る（%d作）</a></nav></div>' % len(L6)
            + xlink('kimochi/', 'img/' + BY['redthread']['img'], KIMOCHI_NAME, '猫と子グマ、からくり人形、かわいい動物など、ほかのシリーズのカードはこちら。年賀状やお礼、お祝いに。') + '</div></section>')
    seas = [c for c in L6 if c['s']]
    now = ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>今の季節のおすすめ</h2><p>今の時期に送りやすいカードです。</p></div><ul class="fcl" id="hb-now">'
           + ''.join(li2(c, '').replace('<li class="fc"', '<li class="fc" data-ever="1"', 1) for c in seas) + '</ul></div></section>')
    main = '<main id="main">' + h + CSS + SUBCSS + SUBCSS2 + XCSS + body + now + steps_faq('') + share_block(U, '6匹の猫シリーズ（無料の動くカードと絵本）') + bridge('../') + PAGEJS + '</main>'
    write('cards/index.html', s, main)

def build_kimochi():
    k = 'kimochi'; url = U + k + '/'
    title = '大切な人に「ありがとう」を届ける無料カード｜動く年賀状・お礼・お祝い・猫とクマ｜家じまい123'
    s = shell('cards/%s/' % k, title, D, 'https://iejimai123.jp/cards/img/%s.jpg' % BY['redthread']['img'], KIMOCHI_NAME, 2)
    h = hero(KIMOCHI_NAME, '猫とクマが動くカード、からくり人形、かわいい動物、おもしろ動物。お礼、年賀状、誕生日、お祝いに。どなたでも無料で、名前とメッセージを入れて送れます。', [('6匹の猫シリーズ', '../'), (KIMOCHI_NAME, None)], 2)
    out = []
    for k2, n, sh, img, _ in SER:
        if k2 == 'neko6': continue
        out.append('<li><a href="../%s/"><picture><source srcset="../img/%s.webp" type="image/webp"><img src="../img/%s.jpg" alt="" width="720" height="378" loading="lazy"></picture><span class="tx"><b>%s</b><span>%s</span><em>%d作を見る →</em></span></a></li>' % (k2, BY[img]['img'], BY[img]['img'], E(n), E(sh), len(in_series(k2))))
    ML = [c for c in in_mid('message') if SERIES_OF[c['id']] != 'neko6'] + [c for c in in_mid('message') if SERIES_OF[c['id']] == 'neko6']
    others = [c for c in CARDS if SERIES_OF[c['id']] != 'neko6']
    seas = [c for c in others if c['s']]
    body = ('<section class="sec cd-sec" id="cards"><div class="wrap">'
            '<div class="hb-sec"><div class="sec-h"><h2>シリーズで選ぶ</h2><p>出てくる動物や、絵の感じで選べます。</p></div><ul class="ser-tiles">' + ''.join(out) + '</ul></div>'
            '<div class="hb-sec" id="msg"><div class="sec-h"><h2>メッセージカード</h2><p>お礼・年賀状・誕生日・お祝いに。6匹の猫シリーズのカードも、ここから送れます。</p></div>' + msg_filters(ML) + '<ul class="fcl">' + ''.join(li2(c, '../') for c in ML) + '</ul></div>'
            + xlink('../', '../img/' + BY['thanks']['img'], '6匹の猫シリーズ', '猫探偵（謎解き）、猫のお告げ（占い）、動く猫絵本、歴史猫劇場、神話猫劇場、私立六猫学園など、6匹の猫の作品はこちら。').replace('srcset="../img', 'srcset="../img') + '</div></section>')
    now = '' and ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>今の季節のおすすめ</h2><p>今の時期に送りやすいカードです。</p></div><ul class="fcl" id="hb-now">'
           + ''.join(li2(c, '../').replace('<li class="fc"', '<li class="fc" data-ever="1"', 1) for c in seas) + '</ul></div></section>') if seas else ''
    main = '<main id="main">' + h + CSS + SUBCSS + SUBCSS2 + XCSS + body + now + steps_faq('../') + share_block(url, KIMOCHI_NAME + '（無料）') + bridge('../../') + PAGEJS + '</main>'
    write('cards/%s/index.html' % k, s, main)

def page(k, name, long, img, sections, extra=''):
    url = U + k + '/'
    title = '%s｜無料で使えるカード｜家じまい123' % name
    s = shell('cards/%s/' % k, title, long, 'https://iejimai123.jp/cards/img/%s.jpg' % BY[img]['img'], name, 2)
    h = hero(name, long, [(KIMOCHI_NAME, '../kimochi/') if k in SNAME and k != 'neko6' else ('6匹の猫シリーズ', '../'), (name, None)], 2)
    if k in YOMI: h = h.replace('<h1>%s</h1>' % E(name), '<h1>%s%s</h1>' % (E(name), yomi(k)), 1)
    body = '<section class="sec cd-sec" id="cards"><div class="wrap">' + nav2(k, '../') + extra
    secs = [x for x in sections if x[3]]
    if len(secs) > 1:
        body += '<p class="sel-h" style="margin-top:8px">このページの中</p><nav class="n6j" aria-label="ページ内で移動">' + ''.join('<a class="jump" href="#%s">%s<small>%d作</small></a>' % (a, E(b), len(L)) for a, b, _, L in secs) + '</nav>'
    for a, b, tag, L in secs:
        G = [c for c in L if c.get('grp') == 'gakuen']
        if not G:
            body += '<h2 class="ct-h3" id="%s">%s%s<small>%d作</small></h2><ul class="fcl">' % (a, tag, E(b), len(L)) + ''.join(li2(c, '../') for c in L) + '</ul>'
            continue
        R = [c for c in L if c not in G]
        body += '<h2 class="ct-h3" id="%s">%s%s<small>%d作</small></h2>' % (a, tag, E(b), len(L))
        if R: body += grp_head('gekidan', '劇団 猫まみれ', 'げきだん ねこまみれ', '24匹の猫の劇団が演じる、さわって読む絵本。どの章も、最後に3問のクイズと楽しいゲームが付いています。', len(R), None, '../') + '<ul class="fcl">' + ''.join(li2(c, '../') for c in R) + '</ul>'
        body += gakuen_block(G, '../')
    body += '</div></section>'
    main = '<main id="main">' + h + CSS + SUBCSS + SUBCSS2 + body + steps_faq('../') + share_block(url, name + '（無料）') + bridge('../../') + PAGEJS + '</main>'
    if k == 'message': s = s.replace('<body', '<body data-reorder="1"', 1)
    write('cards/%s/index.html' % k, s, main)

def build_series(k):
    _, name, sh, img, long = [x for x in SER if x[0] == k][0]
    L = in_series(k)
    secs = [(mk, mn, '<span class="sec-tag" style="background:%s;color:%s">%s</span>' % (bg, fg, ic), [c for c in L if mid_of(c['id']) == mk]) for mk, mn, _, ic, bg, fg, _ in MID]
    page(k, name + (' シリーズ' if not name.endswith('シリーズ') else ''), long, img, secs)

def msg_filters(L):
    sers = [(sk, sn) for sk, sn, *_ in SER if any(SERIES_OF[c['id']] == sk for c in L)]
    return ('<p class="sel-h">しぼりこむ</p><div class="cd-fl" role="group" aria-label="行事で絞り込む">' + ''.join('<button type="button" data-k="%s" aria-pressed="%s">%s</button>' % (kk, 'true' if kk == 'all' else 'false', n) for kk, n in FILTERS) + '</div>'
            + (('<div class="cd-fl" role="group" aria-label="シリーズで絞り込む"><button type="button" data-sr="all" aria-pressed="true">シリーズ：すべて</button>' + ''.join('<button type="button" data-sr="%s" aria-pressed="false">%s</button>' % (sk, E(sn)) for sk, sn in sers) + '</div>') if len(sers) > 1 else '')
            + '<div class="cd-fl cd-fl2" role="group" aria-label="見る時間で絞り込む"><button type="button" data-l="all" aria-pressed="true">見る時間：すべて</button><button type="button" data-l="s" aria-pressed="false">ショート</button><button type="button" data-l="m" aria-pressed="false">ミドル</button><button type="button" data-l="l" aria-pressed="false">ロング</button></div>'
            '<p class="cd-lg"><span><b class="fc-len s">ショート</b> 1分未満</span><span><b class="fc-len m">ミドル</b> 1分〜1分半</span><span><b class="fc-len l">ロング</b> 1分半より長い</span></p><p class="cd-lg" id="cd-none" hidden>当てはまるカードがありません。しぼりこみを変えてください。</p>')
def build_mid(k):
    _, name, sh, ic, bg, fg, long = [x for x in MID if x[0] == k][0]
    L = in_mid(k)
    img = L[0]['id']
    if k == 'message':
        L = [c for c in L if SERIES_OF[c['id']] == 'neko6']  # 2027-01-02：6匹の猫のメッセージカードだけ。ほかのシリーズは「大切な人に〜」へ
        extra = ('<p class="sel-h">ほかのシリーズ（猫と熊・からくり人形・かわいい動物など）のメッセージカードは、<a href="../kimochi/">' + E(KIMOCHI_NAME) + '</a>にあります。</p>' + msg_filters(L))
        secs = [('all', 'すべてのメッセージカード', '', L)]
        page(k, '6匹の猫のメッセージカード', long, 'thanks', secs, extra)
        return
    if False:
        extra = ('<p class="sel-h">しぼりこむ</p><div class="cd-fl" role="group" aria-label="行事で絞り込む">' + ''.join('<button type="button" data-k="%s" aria-pressed="%s">%s</button>' % (kk, 'true' if kk == 'all' else 'false', n) for kk, n in FILTERS) + '</div>'
                 '<div class="cd-fl" role="group" aria-label="シリーズで絞り込む"><button type="button" data-sr="all" aria-pressed="true">シリーズ：すべて</button>' + ''.join('<button type="button" data-sr="%s" aria-pressed="false">%s</button>' % (sk, E(sn)) for sk, sn, *_ in SER if any(SERIES_OF[c['id']] == sk for c in L)) + '</div>'
                 '<div class="cd-fl cd-fl2" role="group" aria-label="見る時間で絞り込む"><button type="button" data-l="all" aria-pressed="true">見る時間：すべて</button><button type="button" data-l="s" aria-pressed="false">ショート</button><button type="button" data-l="m" aria-pressed="false">ミドル</button><button type="button" data-l="l" aria-pressed="false">ロング</button></div>'
                 '<p class="cd-lg"><span><b class="fc-len s">ショート</b> 1分未満</span><span><b class="fc-len m">ミドル</b> 1分〜1分半</span><span><b class="fc-len l">ロング</b> 1分半より長い</span></p><p class="cd-lg" id="cd-none" hidden>当てはまるカードがありません。しぼりこみを変えてください。</p>')
        secs = [('all', '%d作' % len(L) and 'すべてのメッセージカード', '', L)]
        page(k, name, long, 'thanks', secs, extra)
        return
    secs = [(sk, sn + 'シリーズ' if sk != 'sonota' else sn, '', [c for c in L if SERIES_OF[c['id']] == sk]) for sk, sn, *_ in SER]
    page(k, name, long, img if k != 'nazo' else 'juni1', secs)

def build_redirect(old, new):
    s = ('<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>移動しました｜家じまい123</title><meta name="robots" content="noindex">'
         '<link rel="canonical" href="https://iejimai123.jp/cards/%s/"><meta http-equiv="refresh" content="0;url=../%s/">'
         '<script>location.replace("../%s/"+location.hash)</script></head><body><p><a href="../%s/">新しいページへ移動しました</a></p></body></html>') % (new, new, new, new)
    os.makedirs('cards/' + old, exist_ok=True); open('cards/%s/index.html' % old, 'w', encoding='utf-8').write(s)


# ── 特集ページ（検索で探す人向けの入口） ──
import re as _re
TOKU = [
 dict(k='nengajo', name='無料で送れる、動く年賀状', img='kaiun',
  title='無料で送れる動く年賀状・寒中見舞い（LINEで送れる）｜家じまい123',
  desc='登録なし・無料で使える、猫や羊が動く年賀状と新年のごあいさつカードの一覧です。名前とひと言を入れて、LINEやメールで送れます。年賀状を出しそびれた相手や、寒中見舞いにも。',
  lead='登録なし・無料。名前とひと言を入れて、LINEで送るだけ。出しそびれた相手への新年のあいさつや、寒中見舞いにも使えます。',
  body=['紙の年賀状を出さなくなった方でも、新年のごあいさつは届けたいものです。ここにある動くカードは、スマホだけで作れて、LINEやメールでそのまま送れます。',
        '宛名を入れずに「みんなに送る」を選べば、同じカードを何人にでも送れます。受け取った人は、開くだけで猫や羊が動き出します。',
        '1月7日を過ぎたら寒中見舞い（立春の前日まで）として送るのが一般的です。カードのひと言を「寒中お見舞い申し上げます」に変えて使ってください。'],
  pick=lambda c: c['kind'] == 'nenmatsu' or '年賀' in c['name'],
  faq=[('本当に無料ですか？', 'はい。登録もログインも要らず、何通送っても無料です。'),
       ('相手の名前を入れないと送れませんか？', '入れなくても送れます。「みんなに送る」を選ぶと、誰に送っても失礼のない文になります。'),
       ('1月7日を過ぎても使えますか？', 'はい。寒中見舞いとして、ひと言を書き換えて使えます。')]),
 dict(k='shindan', name='無料の性格診断・猫占い', img='torisetsu',
  title='無料の性格診断・猫占い（生年月日・苗字・前世・守り神）｜家じまい123',
  desc='登録なし・無料で遊べる、猫の性格診断と占いの一覧です。あなたは何猫？　生まれた日の猫占い、苗字のふしぎ、前世の仕事、守ってくれる神様と仏様まで。結果は友だちと比べられます。',
  lead='あなたは何猫？　生年月日・苗字・いまの気持ちから、6匹の猫が調べてくれます。登録なし・無料。結果は友だちや家族と比べられます。',
  body=['ここにある診断と占いは、どれも登録なし・無料で、スマホだけで遊べます。質問に答えるだけで、数分で結果が出ます。',
        '結果は「わたし、サビケンだった」「イズモ・フドウ・テンジン」のように短い言葉で言い合えるのが特長です。友だちや家族にリンクを送ると、相性や重なりも分かります。',
        '占いや診断は楽しみのためのものです。大事なことを決める時は、結果だけで決めないようにしてください。'],
  pick=lambda c: mid_of(c['id']) == 'jibun',
  faq=[('何歳から遊べますか？', '文字が読めれば遊べます。漢字が難しい時は、おうちの方と一緒にどうぞ。'),
       ('どれくらい時間がかかりますか？', 'どれも数分から10分ほどです。かんたんな方を選べば、もっと短く終わるものもあります。'),
       ('友だちと比べるには？', '結果の画面の「送る」ボタンからLINEで送ると、相手も遊んだ時に、ふたりの相性や重なりが出ます。')]),
 dict(k='rekishi', name='子どもと楽しむ、猫の歴史絵本', img='himiko',
  title='無料で読める子ども向け歴史絵本（クイズ・ゲーム付き）｜家じまい123',
  desc='卑弥呼、聖徳太子、大化の改新、奈良の大仏、紫式部と源氏物語、始皇帝、ハングル、ロンドン大火。24匹の猫が演じる、さわって読む歴史絵本です。各章の最後に3問のクイズとゲーム付き。登録なし・無料。',
  lead='24匹の猫の劇団「猫まみれ」が演じる、さわって読む歴史絵本です。どの章も最後に3問のクイズと楽しいゲーム。観ているうちに、歴史のお芝居を楽しめます。',
  body=['ひらがなだけ・漢字入りを選べるので、小学校低学年から大人まで楽しめます。章ごとに区切られているので、1日1章ずつ読むこともできます。',
        'クイズは、その章で出てきた人物やできごとから出ます。まちがえても、正しい答えと「ほんとうの歴史」の説明が出るので、復習になります。',
        'おうちでの学習、学童や放課後の時間、おじいちゃん・おばあちゃんとの会話のきっかけにも。登録なし・無料で、何度でも読めます。'],
  pick=lambda c: mid_of(c['id']) == 'manabu' and c.get('grp') != 'gakuen',
  faq=[('何年生向けですか？', 'ひらがなだけにすれば小学校低学年から読めます。漢字入りにすると、高学年から大人向けの文になります。'),
       ('授業や学童で使ってもいいですか？', 'はい、無料でお使いいただけます。画面を大きく映して、みんなでクイズに答えるのもおすすめです。'),
       ('どの順番で読めばいいですか？', '時代の順なら、卑弥呼 → 聖徳太子 → 大化の改新 → 奈良の大仏 → 紫式部（源氏物語）です。始皇帝・ハングル・ロンドン大火は外国の歴史です。')]),
 dict(k='gyoji', name='節分・バレンタイン・ひな祭り・母の日のカード', img='mamemaki',
  title='節分・バレンタイン・ひな祭り・母の日に送れる無料カード｜家じまい123',
  desc='節分の豆まき、バレンタイン、ひな祭り、母の日に送れる、6匹の猫が動く無料のカードです。名前とひと言を入れて、LINEやメールで送れます。登録なし。',
  lead='季節の行事に合わせて、6匹の猫が動くカードを送れます。節分の豆まき、バレンタイン、ひな祭り、母の日。登録なし・無料。',
  body=['行事の日は、ふだん連絡しない相手にも声をかけやすい日です。カードなら、照れくさいひと言も気軽に送れます。',
        '節分は2月3日ごろ、バレンタインは2月14日、ひな祭りは3月3日、母の日は5月の第2日曜日です。少し前に送っておくと、当日の話題になります。',
        '名前を入れずに「みんなに送る」を選べば、家族や友だちのグループにもそのまま送れます。'],
  pick=lambda c: c['id'] in ('mamemaki', 'choco', 'hina', 'haha'),
  faq=[('行事の日を過ぎても送れますか？', 'はい。カードはいつでも使えます。'),
       ('グループLINEに送れますか？', 'はい。「みんなに送る」を選ぶと、グループに送っても自然な文になります。')]),
dict(k='nekozuki', name='猫好きのための、猫が動く無料カード', img='thanks',
  title='猫好きのための無料カード・猫の絵本・猫の診断（LINEで送れる）｜家じまい123',
  desc='猫が主役の、動くカード・絵本・謎解き・性格診断を集めました。6匹の猫、子猫、猫とクマ、24匹の猫の劇団まで。登録なし・無料で、LINEやメールで送れます。',
  lead='6匹の猫、子猫、猫とクマ、24匹の猫の劇団まで。猫が主役の動くカード・絵本・謎解き・診断を集めました。登録なし・無料です。',
  body=['家じまい123の無料の作品は、ほとんどに猫が出てきます。立体の猫たちが、お礼や季節のあいさつを届けたり、絵本のお話を演じたり、あなたの性格を調べたりします。',
        '猫好きの友だちへのお礼や誕生日には、猫のカードがいちばん喜ばれます。名前を入れなくても送れるので、猫好きのグループLINEにもそのまま送れます。',
        '自分で遊ぶなら、猫の性格診断「ねこトリ」や、猫たちが演じる歴史絵本もおすすめです。'],
  pick=lambda c: SERIES_OF[c['id']] in ('neko6', 'kuma', 'karakuri') or bool(_re.search('猫|ねこ|ネコ', c['name'] + c['desc'])),
  faq=[('どの作品に猫が出ますか？', 'このページにある作品すべてに、猫が出てきます。'),
       ('猫好きの友だちに、まとめて送れますか？', 'はい。「みんなに送る」を選ぶと、グループLINEにも自然な文で送れます。'),
       ('自分ひとりでも遊べますか？', 'はい。絵本・謎解き・診断は、送らずにひとりでも遊べます。')]),
 dict(k='doubutsu', name='動物好きのための、動く動物カード', img='redthread',
  title='動物好きのための無料カード（クマ・羊・犬・馬・ポニー）LINEで送れる｜家じまい123',
  desc='子グマ、羊、犬、白馬、ポニーなど、動物たちが動く無料のカードを集めました。かわいい動物、おもしろ動物、かっこいい動物から選べます。登録なし・無料で、LINEやメールで送れます。',
  lead='子グマ、羊、犬、白馬、ポニー。かわいい・おもしろい・かっこいい動物たちが動くカードです。登録なし・無料で、LINEやメールで送れます。',
  body=['家じまい123には、猫のほかにも、いろいろな動物が出てくるカードがあります。子グマと猫のふたり組、オルゴールのように踊る動物たち、雲のような羊、雪の中を駆ける白馬などです。',
        '「かわいい動物」「おもしろ動物」「かっこいい動物」のシリーズに分けているので、送る相手や気分に合わせて選べます。',
        '動物好きの家族や友だちへのお礼、誕生日、季節のあいさつにどうぞ。'],
  pick=lambda c: SERIES_OF[c['id']] in ('kuma', 'karakuri', 'omoshiro', 'kawaii', 'kakkoii') or bool(_re.search('クマ|くま|羊|ひつじ|犬|いぬ|馬|ポニー|うさぎ|動物', c['name'] + c['desc'])),
  faq=[('どんな動物が出ますか？', '子グマ、羊、犬、白馬、ポニー、うさぎなどです。猫と一緒に出てくる作品もあります。'),
       ('名前を入れないと送れませんか？', '入れなくても送れます。「みんなに送る」を選ぶと、誰に送っても失礼のない文になります。')]),
]

def build_toku(t):
    L = [c for c in CARDS if t['pick'](c)]
    url = U + t['k'] + '/'
    s = shell('cards/%s/' % t['k'], t['title'], t['desc'], 'https://iejimai123.jp/cards/img/%s.jpg' % BY[t['img']]['img'], t['name'], 2)
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in t['faq']]}
    il = {"@context": "https://schema.org", "@type": "ItemList", "name": t['name'], "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": c['name'], "url": 'https://iejimai123.jp/' + c['href'].replace('../', '')} for i, c in enumerate(L)]}
    s = s.replace('</head>', '<script type="application/ld+json">%s</script><script type="application/ld+json">%s</script>\n</head>' % (json.dumps(faq_ld, ensure_ascii=False), json.dumps(il, ensure_ascii=False)), 1)
    h = hero(t['name'], t['lead'], [('無料で使えるカード', '../'), (t['name'], None)], 2)
    body = ('<section class="sec cd-sec" id="cards"><div class="wrap"><div class="cd-intro" style="max-width:820px;margin:0 0 26px">' + ''.join('<p>%s</p>' % E(x) for x in t['body']) + '</div>'
            '<h2 class="ct-h3">%s<small>%d作</small></h2><ul class="fcl">' % (E(t['name']), len(L)) + ''.join(li2(c, '../') for c in L) + '</ul>'
            '<p class="sel-h" style="margin-top:30px">ほかの特集</p><nav class="n6j">' + ''.join('<a class="jump" href="../%s/">%s</a>' % (o['k'], E(o['name'])) for o in TOKU if o['k'] != t['k']) + '</nav>'
            + nav2(None, '../') + '</div></section>')
    faq = ('<section class="sec band cd-sec"><div class="wrap"><div class="sec-h"><h2>よくある質問</h2></div><div class="faq-list">'
           + ''.join('<details class="blk"><summary><h3 style="font-size:1.05rem;margin:0;display:inline">%s</h3></summary><div class="blk-b"><p>%s</p></div></details>' % (E(q), E(a)) for q, a in t['faq']) + '</div></div></section>')
    main = '<main id="main">' + h + CSS + SUBCSS + SUBCSS2 + body + faq + share_block(url, t['name'] + '（無料）') + bridge('../../') + PAGEJS + '</main>'
    write('cards/%s/index.html' % t['k'], s, main)

def build_all():
    build_hub()
    build_kimochi()
    for k, *_ in SER: build_series(k)
    for k, *_ in MID: build_mid(k)
    build_redirect('asobu', 'nazo')
    for t in TOKU: build_toku(t)

def sync_share():
    """assets/share.js の「メッセージカードの一覧」と「作品名」を、この一覧から自動で書きかえる（紹介の文を作品に合わせるため）"""
    import json as _j
    sp = os.path.join(ROOT, 'assets', 'share.js') if 'ROOT' in globals() else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'share.js')
    t = open(sp, encoding='utf8').read()
    dn = lambda c: c['href'].replace('../', '').split('/')[0]
    msg = sorted({dn(c) for c in CARDS if mid_of(c['id']) == 'message'})
    name = {dn(c): c['name'] for c in CARDS}
    line = '  var MSG = ' + _j.dumps(msg, ensure_ascii=False) + ', NAME = ' + _j.dumps(name, ensure_ascii=False) + '; /* mk_cards.py が自動で書く */'
    import re as _r
    t2 = _r.sub(r'^  var MSG = .*$', lambda _: line, t, count=1, flags=_r.M)
    assert t2 != t or line in t, 'share.js に MSG の行がない'
    open(sp, 'w', encoding='utf8').write(t2)

if __name__ == '__main__':
    build_all(); sync_share()
    import mk_cards_i18n; print('外国語の一覧', mk_cards_i18n.have(), '切り替え', mk_cards_i18n.run(), 'ページ'); print('cards: hub + %d series + %d mid + 1 redirect' % (len(SER), len(MID)))
