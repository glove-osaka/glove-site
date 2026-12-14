#!/usr/bin/env python3
"""実際の相談事例ページを作る（cases/<slug>.html）。
使い方：CASES に1件ずつ足して実行 → cases/ にページができ、一覧（cases/index.html）の「実際の事例」も作り直す。
お客様が特定される情報（名前・番地・建物名）は入れない。お客様の言葉は掲載の了解があるものだけ。"""
import re, json, html, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
E = lambda s: html.escape(str(s), quote=True)

CASES = [
 dict(
  slug='2026-10-ikuno-taikyo', date='2026-12-15', month='2026年10月', area='大阪市生野区',
  short='施設入居に伴う賃貸2DKの退去片付けと買取',
  title='【実例】大阪市生野区｜施設入居に伴う賃貸2DKの退去片付けと買取（約3週間）｜家じまい123',
  desc='大阪市生野区の実際のご相談事例です。80代のお母さまが入院後そのまま介護付き有料老人ホームへ入居することになり、賃貸マンション（2DK）の退去期限が約1か月後に。貴金属などを処分前に査定・買取し、片付け・配送・明け渡しまで約3週間で完了。費用約22万円から買取額約14万5千円を差し引き、実質のご負担は約7万5千円でした。',
  who='長女さま（50代・大阪市阿倍野区在住）', person='お母さま（80代）', status='入院後、そのまま介護付き有料老人ホームへ入居予定',
  house='賃貸マンション（2DK）', trigger='入居先の施設の相談員さまからのご紹介', period='約3週間（実作業は1日）',
  cost='約22万円（2DKの分別・搬出・簡易清掃、施設への配送費を含む）', buy='約14万5,000円', net='約7万5,000円',
  trouble=['賃貸マンションの退去期限が、約1か月後に迫っていた。', 'お仕事とお母さまの入居手続きで、片付けの時間が取れなかった。', 'お母さまが大切にしていた指輪や着物を、そのままゴミとして処分したくなかった。'],
  steps=[('現地の確認と仕分けのご相談', '現地を確認し、家財を「施設へ持っていく」「ご家族が保管する」「査定・買取」「処分」の4つに分けるご相談をしました。'),
         ('査定と買取', '貴金属・腕時計・ブランドバッグ・一部の和装小物を査定し、買い取りました。'),
         ('施設への配送の手配', '施設へ運ぶ家財（小型のチェスト・衣類・思い出の品）の配送を手配しました。'),
         ('片付けと明け渡し', '残った家財の分別・搬出・簡易清掃を行い、管理会社さまの立ち会いのもとで引き渡しました。')],
  roles='買取、片付け、運送（小口の引越し）、介護の連携（施設の相談員さま）',
  result=['翌月分の家賃がかかる前に、期日どおりに退去が完了しました。', '古い貴金属などの買取により、持ち出しの費用を6割以上抑えられました。'],
  voice='急な退去で途方に暮れていましたが、母の大切な品を丁寧に査定してもらえたうえ、費用も想像よりずっと抑えられてホッとしました。',
  voice_by='長女さま（50代）',
  points=[('退去期限から逆算して、最初に日程を決める', '賃貸の退去は、期限を1日過ぎると翌月分の家賃がかかることがあります。作業日と管理会社の立ち会い日を先に押さえました。', '../services/taikyo.html', '賃貸の退去・明け渡しの片付け'),
          ('処分する前に、価値のある物を査定する', '指輪や時計など、古い・壊れていると思われる物にも値段がつくことがあります。買取額を片付けの費用に充てられました。', '../services/kazai.html', '家財整理・不用品の出張買取'),
          ('施設へ持っていく物を、先に選ぶ', '施設の部屋は広さが限られます。持っていく物を先に決めてから、残りを片付けました。', '../services/hikkoshi.html', '高齢者の引越し・施設入居の準備')],
  tags=[('../services/taikyo.html', '退去・住まいの整理'), ('../services/kazai.html', '家財整理・不用品買取'), ('../services/hikkoshi.html', '引越し・施設入居'), ('../services/sagashi.html', '老人ホーム・施設の探し方'), ('../area/osaka-shi.html', '大阪市の家じまい')],
 ),
 dict(
  slug='2026-08-higashiosaka-jikka', date='2026-12-15', month='2026年8月〜10月', area='東大阪市',
  short='遠方からの実家じまい（4DK一戸建ての片付け・仏壇供養・売却）',
  title='【実例】東大阪市｜遠方からの実家じまい 4DK一戸建ての片付け・仏壇供養・売却（帰省2回）｜家じまい123',
  desc='東大阪市の実際のご相談事例です。東京在住の長男さまから、亡くなったお父さまの築42年・木造4DKの実家じまいのご相談。鍵をお預かりして立ち会いなしで片付け、見つかった通帳や写真はLINEで都度報告、仏壇の供養、買取、不動産会社への引き渡しと売却まで約2か月半。帰省は2回だけでした。',
  who='長男さま（60代・東京都世田谷区在住）', person='お父さま（90代）', status='他界。一人暮らしだった',
  house='築42年・木造一戸建て（4DK）', trigger='インターネット検索（「東大阪 実家じまい 遠方」）', period='約2か月半（片付けの作業は4日間）',
  cost='約48万円（4DKと庭周りの撤去、仏壇の供養費を含む）', buy='約9万円', net='約39万円',
  trouble=['東京に住んでいて仕事もあり、大阪へ何度も帰省できなかった。', '家の中に40年分の家財・仏壇・庭の鉢植えが残っていた。', '不動産会社から「荷物を空にしないと売り出しにくい」と言われていた。'],
  steps=[('初回の立ち会いと鍵のお預かり', '初回だけ帰省していただいて現地で立ち会い、鍵をお預かりしました。探してほしい物（権利証・通帳・印鑑・アルバム）を共有しました。'),
         ('見つかった物をその都度報告', '仕分けの途中で見つかった通帳・保険証券・写真は、その都度LINEで画像を送ってご報告し、重要な書類は郵送でお返ししました。'),
         ('買取と仏壇の供養', 'カメラ・骨董品・使っていない贈答品・切手を査定して買い取り、仏壇の閉眼供養とお焚き上げを手配しました。'),
         ('撤去と売却', '家財一式と庭周りの残置物を撤去したあと、連携する不動産会社へ引き渡し、売却の契約まで進めました。')],
  roles='買取、片付け、供養の手配、不動産',
  result=['ご相談者の帰省は、初回と最後の確認の2回だけで完了しました。', '重要な書類をなくさずに済みました。', '空き家のまま置いておくことによる固定資産税や防犯の心配を抱える前に、売却まで終えられました。'],
  voice='東京にいながら毎日写真で進捗を送ってくれたので安心感がありました。仏壇の供養から不動産の引き渡しまで窓口が一つで本当に助かりました。',
  voice_by='長男さま（60代）',
  points=[('鍵を預けて、立ち会いなしで進める', '遠方のご家族は、最初の1回だけ立ち会えば、あとは写真とLINEで状況を確かめられます。', '../services/ihin.html', '遺品整理'),
          ('探してほしい物を先に伝える', '権利証・通帳・印鑑・アルバムなど、探してほしい物を最初に共有しておくと、片付けの途中で見落としにくくなります。', '../column/sutenai-mono.html', '実家の片付けで売れるもの・捨ててはいけないもの'),
          ('空き家にする前に売却まで決める', '空き家のまま置くと、固定資産税・管理・防犯の負担が続きます。片付けと売却を一続きで進めました。', '../services/fudosan.html', '実家の売却・空き家の活用')],
  tags=[('../services/ihin.html', '遺品整理'), ('../services/kazai.html', '家財整理・不用品買取'), ('../services/fudosan.html', '不動産の売却・活用'), ('../services/akiya.html', '空き家管理'), ('../area/higashiosaka.html', '東大阪市の家じまい')],
 ),
 dict(
  slug='2026-06-kyoto-souzoku', date='2026-12-15', month='2026年6月〜9月', area='京都市中京区',
  short='相続人が複数いる分譲マンション3LDKの遺品整理（士業と連携）',
  title='【実例】京都市中京区｜相続人が複数いる3LDKの遺品整理と査定書づくり（士業と連携）｜家じまい123',
  desc='京都市中京区の実際のご相談事例です。配偶者もお子さまもいない80代女性が亡くなり、相続人が複数。行政書士と連携し、遺産分割の合意までは処分せずに貴重品の探索とリスト化だけを行い、1点ごとの査定書を親族全員に共有。協議の成立後に形見分けの発送・片付け・清掃まで。買取額が費用を上回り、約4万円を相続財産に加えられました。',
  who='甥・姪のみなさま（50代・大阪府吹田市在住）', person='80代女性', status='他界。配偶者・お子さまはいない',
  house='分譲マンション（3LDK）', trigger='行政書士事務所からのご紹介', period='約3か月半（遺産分割の話し合いを待つ期間を含む）',
  cost='約34万円（3LDK・リスト作成の補助・発送の手配・片付け・清掃を含む）', buy='約38万円', net='持ち出しなし（買取額で費用をまかない、残りの約4万円を相続財産に加えた）',
  trouble=['相続人が複数いて、勝手に荷物を処分すると、後で親族のもめごとになりそうで手を付けられなかった。', '口座の解約や相続の手続きも同時に進める必要があった。', '誰に、どこから頼めばよいか分からなかった。'],
  steps=[('合意の前は「処分しない」で進める', '行政書士と連携し、相続人全員の合意ができるまでは何も処分せず、貴重品を探してリストにまとめることだけを行いました。'),
         ('1点ごとの査定書をつくる', '宝飾品・貴金属・美術品について1点ごとの査定書を作り、親族全員に共有する資料としてお渡ししました。'),
         ('形見分けの発送', '遺産分割の話し合いがまとまったあと、希望のあった形見分けの品を梱包し、それぞれの親族のお宅へ発送しました。'),
         ('片付けと清掃', '残った物の撤去とハウスクリーニングを行い、売却や引き渡しができる状態に整えました。')],
  roles='士業（行政書士・司法書士）、買取、片付け、ハウスクリーニング',
  result=['第三者が写真と査定書を残しながら進めたことで、親族の間の疑いやもめごとがなく、手続きと片付けを同時に終えられました。', '買取額が費用を上回り、持ち出しはありませんでした。'],
  voice='明細付きの査定書があったおかげで、遠方の親族にも透明性をもって説明できました。気持ちよく全員で納得できたのが一番です。',
  voice_by='相続人のみなさま（50代）',
  points=[('相続人の合意の前に、物を処分しない', '合意の前に処分すると、親族のもめごとや、相続放棄ができなくなるおそれがあります。最初は探索と記録だけにとどめました。', '../services/souzoku.html', '相続・遺言の相談'),
          ('1点ごとの査定書で「見える化」する', '何がいくらなのかを書面で共有すると、遠方の親族も納得しやすくなります。', '../services/kazai.html', '家財整理・不用品の出張買取'),
          ('士業と片付けを同じ窓口で進める', '相続の手続きと片付けの順番を窓口がそろえたことで、待ち時間のむだを減らせました。', '../services/ihin.html', '遺品整理')],
  tags=[('../services/souzoku.html', '相続・遺言'), ('../services/ihin.html', '遺品整理'), ('../services/kazai.html', '家財整理・不用品買取'), ('../services/tetsuzuki.html', '各種手続き'), ('../area/kyoto-shi.html', '京都市の家じまい')],
 ),
 dict(
  slug='2026-09-toyonaka-sumikae', date='2026-12-15', month='2026年9月', area='豊中市',
  short='一戸建て4LDKから駅近マンションへの住み替えと生前整理・買取',
  title='【実例】豊中市｜一戸建て4LDKから駅近マンションへの住み替え 生前整理と買取で引越し代をまかなう｜家じまい123',
  desc='豊中市の実際のご相談事例です。70代のご夫婦が一戸建て4LDKから駅近のマンション2LDKへ住み替え。新居の間取り図を見ながら持っていく物を選び、腕時計・ブランド品・金製品・オーディオを相場の根拠を説明して買取。大型家具の撤去と旧居の清掃まで約1か月。買取額約42万円が費用約18万円を上回り、差額を引越し費用に充てられました。',
  who='ご本人のご夫婦（70代・豊中市在住）', person='ご夫婦（70代）', status='おふたりとも自立。一戸建てから駅近のマンション2LDKへ住み替え',
  house='一戸建て（4LDK）', trigger='地域のチラシを見てのお電話', period='約1か月（実作業は1日）',
  cost='約18万円（大型家具・物置の残置物の撤去）', buy='約42万円', net='持ち出しなし（差し引き約24万円を引越し費用に充てた）',
  trouble=['子どもたちに、将来の片付けの負担を残したくなかった。', '新居には今の半分ほどしか荷物が入らない。', '長年集めた時計・バッグ・オーディオや大型家具を整理したいが、押し買いのような業者が不安だった。'],
  steps=[('新居の間取り図で持っていく物を選ぶ', '新居の間取り図を見ながら、持っていく家具・家電と手放す物を、ご夫婦と一緒に選びました。'),
         ('根拠を説明しながら買取', '腕時計・ブランド品・金製品・オーディオ機器を、相場の根拠を説明しながら、明細付きで買い取りました。'),
         ('引越しの日に合わせて撤去', '引越し業者の作業日に合わせて、大型家具の搬出・撤去の日程をまとめて調整しました。'),
         ('引越しの翌日に残りの回収と清掃', '引越しの翌日に、照明・カーテン・物置の中身などの残置物を回収し、旧居を清掃しました。')],
  roles='買取、引越し、片付け、不動産',
  result=['納得のいく査定額で手放せたことで、引越し代の大半をまかなえました。', '階段のない安全なマンションへ、体の負担を抑えて住み替えができました。'],
  voice='強引な買い取りは一切なく、『これは残されたほうがいいですよ』と親身に言ってくれたのが信頼できました。新居のカーテン代まで賄えて大満足です。',
  voice_by='ご夫婦（70代）',
  points=[('新居の間取りから、持っていく量を決める', '先に新居に入る量を決めると、残す物・手放す物を迷わず選べます。', '../services/seizen.html', '生前整理'),
          ('買取は、根拠と明細を確かめる', '相場の根拠と明細の説明があれば、納得して手放せます。残したほうがよい物は無理に買い取りません。自宅での買取は8日間のクーリング・オフもあります。', '../services/kazai.html', '家財整理・不用品の出張買取'),
          ('引越しと撤去の日程を一つにまとめる', '引越しの日に合わせて撤去と清掃を組むと、作業日を減らせます。', '../services/hikkoshi.html', '高齢者の引越し・施設入居の準備')],
  tags=[('../services/seizen.html', '生前整理'), ('../services/kazai.html', '家財整理・不用品買取'), ('../services/hikkoshi.html', '引越し・施設入居'), ('../services/fudosan.html', '不動産の売却・活用'), ('../area/toyonaka.html', '豊中市の家じまい')],
 ),
 dict(
  slug='2026-11-sakai-katazuke', date='2026-12-15', month='2026年11月', area='堺市北区',
  short='一人暮らしの父の家の片付け（近所に知られずに段階的に）',
  title='【実例】堺市北区｜一人暮らしの父の家の片付け 近所に知られず生活動線を取り戻す｜家じまい123',
  desc='堺市北区の実際のご相談事例です。一人暮らしの70代のお父さまの家で、新聞や段ボール・衣類が腰の高さまで積み上がり、転倒や火災が心配に。全部の撤去を迫らず「玄関・廊下・寝室だけ」の段階プランで、無地のトラック・少人数・平日に分けて実施。ご本人の同意を得ながら仕分けし、キッチン・浴室も清掃。約2週間で完了しました。',
  who='次女さま（40代・大阪市中央区在住）', person='お父さま（70代）', status='一人暮らし。足腰が弱って片付けが難しくなり、家の中の通り道が狭くなっていた',
  house='2LDK', trigger='ホームページの問い合わせフォーム（無料相談）', period='約2週間（1週間あけて実作業2日間）',
  cost='約26万円（2LDKのうち通り道と2部屋の集中整理、水回りの清掃）', buy='約3万5,000円', net='約22万5,000円',
  trouble=['新聞・通販の段ボール・衣類が腰の高さまで積み上がり、転倒や火災が心配だった。', 'ご本人は「近所に知られたくない」「勝手に全部捨てられるのでは」と不安が強かった。', '家族だけで話すと、口論になってしまっていた。'],
  steps=[('全部を片付けない段階プラン', '初回のご相談では全部の撤去を迫らず、ご本人の安心を優先して「玄関・廊下・寝室だけ」から始める段階プランをご提案しました。'),
         ('ご近所に配慮した作業', '無地のトラック・目立ちにくい服装・少人数で、平日の2回に分けて作業しました。'),
         ('ご本人の同意を得ながら仕分けと買取', 'ご本人の同意を得ながら仕分けし、未開封の日用品・贈答品・古いお酒・記念硬貨を買い取りました。'),
         ('清掃と散らかりにくい収納', '通り道を確保したあと、キッチンと浴室を簡易清掃し、また散らかりにくいシンプルな収納の配置に変えました。')],
  roles='片付け、買取、ハウスクリーニング',
  result=['ご近所に気付かれることなく、安全に歩ける場所と清潔な水回りを取り戻しました。', 'ご本人の警戒心もほどけ、「次は押入れもお願いしたい」と前向きな変化が生まれました。'],
  voice='家族だと喧嘩になって進まなかったのに、スタッフさんが父の話を否定せず聞いてくれたのが大きかったです。見違えるほど明るくなり、安心して帰れました。',
  voice_by='次女さま（40代）',
  points=[('全部ではなく、通り道から始める', 'いきなり全部を片付けようとすると、ご本人の抵抗が強くなります。安全に関わる場所から、少しずつ進めました。', '../services/seizen.html', '生前整理'),
          ('ご本人の同意を得ながら仕分ける', '勝手に捨てないことが信頼につながります。価値のある物は買取に回しました。', '../services/kazai.html', '家財整理・不用品の出張買取'),
          ('家族だけで抱え込まない', '家族だと感情的になりやすい話も、第三者が入ると進みやすくなります。', '../services/kazoku.html', 'ご家族への支援')],
  tags=[('../services/kazai.html', '家財整理・不用品買取'), ('../services/seizen.html', '生前整理'), ('../services/kazoku.html', 'ご家族への支援'), ('../services/mimamori.html', '見守り・緊急連絡先代行'), ('../area/sakai.html', '堺市の家じまい')],
 ),
 dict(
  slug='2024-03-amagasaki-danchi', date='2026-12-15', month='2024年3月', area='兵庫県尼崎市',
  short='施設入居に伴う賃貸団地3DK（エレベーターなし3階）の退去片付け',
  title='【実例】尼崎市｜施設入居に伴う賃貸団地3DKの退去片付け 現金8万円を発見・返却｜家じまい123',
  desc='兵庫県尼崎市の実際のご相談事例です。80代のお母さまが転倒・入院のあと介護施設へ入居することになり、エレベーターのない3階の賃貸団地3DKを3週間後に退去。管理事務所の退去条件を確かめて日程を組み、着物の間から見つかった現金8万円や通帳をその場で返却。買取と片付け・設備撤去・清掃まで約2週間半、追加請求なしで引き渡しました。',
  who='長女さま（50代・神戸市垂水区在住・フルタイム勤務）', person='お母さま（80代）', status='転倒による入院のあと、そのまま介護施設への入居が決まった',
  house='賃貸団地（3DK・エレベーターなしの3階）', trigger='担当のケアマネジャーさまからのご紹介', period='約2週間半（実作業2日）',
  cost='約24万円（3DK・階段での搬出・設備の撤去・簡易清掃・施設への配送を含む）', buy='約11万5,000円', net='約12万5,000円（別に、見つかった現金8万円をお返し）',
  trouble=['月末の退去期限まで、あと3週間しかなかった。', 'お仕事と入居の手続きで時間がなく、エアコンや給湯設備など団地の原状回復のルールも分からなかった。', 'お母さまが大切にしていた着物やミシンを、時間に追われてゴミとして捨ててしまうのがつらかった。'],
  steps=[('退去条件を確かめて日程を組む', '管理事務所の退去条件を確かめたうえで、期限から逆算した日程を作りました。'),
         ('お母さまと一緒に持っていく物を決める', '作業の前に室内を撮影し、面会のときにお母さまと一緒に「施設へ持っていく品」「娘さまが残す品」を写真で確かめました。'),
         ('見つかった現金と通帳をその場で返却', '仕分けの途中、着物の間から見つかった封筒入りの現金（8万円）や通帳を記録し、その場で確実にお返ししました。'),
         ('査定と買取、写真の保管', '古い金の指輪・帯留め・使っていないテレホンカード・一部の着物を査定して買い取り、写真はアルバム用に選んで保管しました。'),
         ('配送・撤去・清掃と引き渡し', '施設へ運ぶ小型のタンスや衣類を配送したあと、設備の撤去・残置物の搬出・簡易清掃を行い、追加の請求なしで引き渡しました。')],
  roles='介護の連携（ケアマネジャーさま）、買取、片付け、設備の撤去、小口の配送',
  result=['翌月分の家賃がかかる前に、期日どおりに退去できました。', 'お母さまご自身も「自分の意思で選ぶ」時間を持てたことで、納得して施設での新しい生活を始められました。'],
  voice='急なことで焦ってばかりでしたが、『捨てる前に一度お母様にお写真を見せましょう』と言ってくださったのが本当にうれしかったです。見落としていた現金まで丁寧に出していただき、心から信頼できました。',
  voice_by='長女さま（50代）',
  points=[('団地・賃貸は、先に退去条件を確かめる', 'エアコンや給湯設備の扱いなど、団地には独自の原状回復のルールがあります。先に確かめると追加の請求を防げます。', '../services/taikyo.html', '賃貸の退去・明け渡しの片付け'),
          ('ご本人に写真で選んでもらう', '施設に入るご本人も、写真を見ながら持っていく物を選べます。納得して新しい生活を始める助けになります。', '../services/hikkoshi.html', '高齢者の引越し・施設入居の準備'),
          ('片付けの中から貴重品を探す', '着物や本の間、引き出しの奥から現金や通帳が見つかることがあります。見つけた物は記録してお返しします。', '../services/kazai.html', '家財整理・不用品の出張買取')],
  tags=[('../services/taikyo.html', '退去・住まいの整理'), ('../services/hikkoshi.html', '引越し・施設入居'), ('../services/kazai.html', '家財整理・不用品買取'), ('../services/sagashi.html', '老人ホーム・施設の探し方'), ('../area/amagasaki.html', '尼崎市の家じまい')],
 )
]

def page(c):
    src = open('column/iejimai.html', encoding='utf-8').read()
    url = 'https://iejimai123.jp/cases/%s.html' % c['slug']
    h1 = '%s｜%sの事例' % (c['area'], c['short'])
    s = src
    s = re.sub(r'<title>.*?</title>', '<title>%s</title>' % E(c['title']), s, 1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + E(c['desc']), s, 1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + E(c['title']), s, 1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + E(c['desc']), s, 1)
    s = s.replace('https://iejimai123.jp/column/iejimai.html', url)
    s = s.replace('<li><a href="../column/index.html">家じまいの基礎知識</a></li>', '<li><a href="index.html">相談事例</a></li>', 1)
    s = s.replace('<li aria-current="page">家じまいとは｜意味・進め方・始める時期と相談先</li>', '<li aria-current="page">%s</li>' % E(h1), 1)
    s = s.replace('<span class="num">基礎知識</span>', '<span class="num">実際の事例</span>', 1)
    s = re.sub(r'<h1>家じまいとは｜意味・進め方・始める時期と相談先</h1><p>[^<]*', lambda m: '<h1>%s</h1><p>%s（%s）に実際にお受けしたご相談です。ご本人・ご家族の了解をいただき、お名前など個人が分かる情報を除いて掲載しています。' % (E(h1), E(c['area']), E(c['month'])), s, 1)
    s = re.sub(r'<p class="art-meta">[^<]*</p>', '<p class="art-meta">掲載日：%s　作成：家じまい123（運営：株式会社グローブ）</p>' % E(jdate(c['date'])), s, 1)
    def sec(i, h, b): return '<section class="art-sec" id="s%d"><h2>%s</h2>%s</section>' % (i, h, b)
    rows = [('時期', c['month']), ('地域', c['area']), ('ご相談者', c['who']), ('ご本人', c['person'] + '・' + c['status']), ('お住まい', c['house']),
            ('きっかけ', c['trigger']), ('期間', c['period']), ('費用', c['cost']), ('買取額', c['buy']), ('実質のご負担', c['net'])]
    tbl = '<div style="overflow-x:auto"><table class="tbl"><tbody>' + ''.join('<tr><th style="white-space:nowrap;text-align:left">%s</th><td>%s</td></tr>' % (E(a), E(b)) for a, b in rows if b) + '</tbody></table></div>'
    toc = ['この事例のあらまし', 'ご相談の内容', '窓口が行ったこと', '費用と買取', '結果', 'お客様の声', 'この事例のポイント']
    S = [sec(1, toc[0], tbl),
         sec(2, toc[1], '<ul class="dots">' + ''.join('<li>%s</li>' % E(x) for x in c['trouble']) + '</ul><p>%sで、ご相談をいただきました。</p>' % E(c['trigger'])),
         sec(3, toc[2], '<ol class="s123-mini">' + ''.join('<li><b>%d　%s</b>%s</li>' % (i + 1, E(a), E(b)) for i, (a, b) in enumerate(c['steps'])) + '</ol><p class="fine">関わった業種：%s</p>' % E(c['roles'])),
         sec(4, toc[3], '<div style="overflow-x:auto"><table class="tbl"><tbody><tr><th style="text-align:left">片付けなどの費用</th><td>%s</td></tr><tr><th style="text-align:left">買取額</th><td>%s</td></tr><tr><th style="text-align:left">実質のご負担</th><td><b>%s</b></td></tr></tbody></table></div><p class="fine">金額はおおよその額です。費用は、家財の量・建物の条件・作業の内容によって変わります。</p>' % (E(c['cost']), E(c['buy']), E(c['net']))),
         sec(5, toc[4], '<ul class="dots">' + ''.join('<li>%s</li>' % E(x) for x in c['result']) + '</ul>'),
         sec(6, toc[5], '<blockquote class="voice" style="margin:0;padding:16px 20px;border-left:6px solid var(--gold,#C99A4B);background:var(--surface);border-radius:8px"><p style="margin:0 0 6px">「%s」</p><p class="fine" style="margin:0">― %s（掲載の了解をいただいています）</p></blockquote>' % (E(c['voice']), E(c['voice_by'])) if c.get('voice') else '<p>（掲載なし）</p>'),
         sec(7, toc[6], ''.join('<h3>%s</h3><p>%s　詳しくは「<a href="%s">%s</a>」をご覧ください。</p>' % (E(a), E(b), u, E(t)) for a, b, u, t in c['points'])),
         ]
    cta = re.search(r'<aside class="cta-in">.*?</aside>', src, re.S).group(0)
    tagh = '<section class="art-sec"><h2>関係するサービス</h2><p>' + '、'.join('<a href="%s">%s</a>' % (u, E(t)) for u, t in c['tags']) + '</p><p><a href="index.html">ほかの相談事例を見る</a></p></section>'
    tocnav = '<nav class="art-toc" aria-label="この事例の目次"><p>この事例の目次</p><ol>' + ''.join('<li><a href="#s%d">%s</a></li>' % (i + 1, t) for i, t in enumerate(toc)) + '</ol></nav>'
    body = tocnav + ''.join(S[:3]) + cta + ''.join(S[3:]) + tagh
    a = s.find('<nav class="art-toc"'); b = s.find('<section class="art-src">'); e = s.find('</section>', b) + len('</section>')
    s = s[:a] + body + s[e:]
    art = {"@context": "https://schema.org", "@type": "Article", "headline": h1, "description": c['desc'], "inLanguage": "ja", "datePublished": c['date'], "dateModified": c['date'],
           "image": "https://iejimai123.jp/assets/ogp.jpg", "mainEntityOfPage": url, "about": c['short'], "contentLocation": {"@type": "Place", "name": c['area']},
           "author": {"@type": "Organization", "name": "家じまい123", "url": "https://iejimai123.jp/"}, "publisher": {"@type": "Organization", "name": "家じまい123（運営：株式会社グローブ）", "url": "https://iejimai123.jp/"}}
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "トップ", "item": "https://iejimai123.jp/"},
          {"@type": "ListItem", "position": 2, "name": "相談事例", "item": "https://iejimai123.jp/cases/"}, {"@type": "ListItem", "position": 3, "name": h1, "item": url}]}
    lds = re.findall(r'<script type="application/ld\+json">.*?</script>', s, re.S)
    for x in lds: s = s.replace(x, '', 1)
    s = s.replace('</head>', ''.join('<script type="application/ld+json">%s</script>' % json.dumps(o, ensure_ascii=False) for o in (art, bc)) + '</head>', 1)
    assert s.count('<h1>') == 1
    open('cases/%s.html' % c['slug'], 'w', encoding='utf-8').write(s)
    return url

def jdate(d): y, m, dd = d.split('-'); return '%d年%d月%d日' % (int(y), int(m), int(dd))

def index():
    f = 'cases/index.html'; s = open(f, encoding='utf-8').read()
    cards = ''.join('<li><a href="%s.html"><b>%s｜%s</b><span>%s・%s・期間 %s・実質のご負担 %s</span></a></li>' % (c['slug'], E(c['area']), E(c['short']), E(c['month']), E(c['who']), E(c['period']), E(c['net'])) for c in sorted(CASES, key=lambda c: c['slug'], reverse=True))
    blk = ('<!--real-cases--><section class="real-cases" style="margin-bottom:40px"><h2>実際の事例</h2><p>実際にお受けしたご相談です。ご本人・ご家族の了解をいただき、お名前など個人が分かる情報を除いて掲載しています。</p>'
           '<ul class="rc-list">' + cards + '</ul></section><style>.rc-list{list-style:none;padding:0;margin:0;display:grid;gap:12px}.rc-list a{display:block;padding:16px 18px;border:2px solid var(--line);border-left:6px solid var(--gold,#C99A4B);border-radius:12px;background:var(--surface);color:inherit;text-decoration:none}.rc-list a:hover{border-color:var(--pine)}.rc-list b{display:block;font-size:1.08rem;color:var(--pine);margin-bottom:4px}.rc-list span{font-size:.92rem;color:var(--muted)}</style><!--/real-cases-->')
    s = re.sub(r'<!--real-cases-->.*?<!--/real-cases-->', '', s, flags=re.S)
    old = '<p class="note-box" style="margin-bottom:26px">ここに載せているのは、お手伝いの流れを分かりやすくお伝えするための「想定の事例」です。実在のご相談や、実績の数字を示すものではありません。</p>'
    new = '<p class="note-box" style="margin-bottom:26px">「よくあるご相談の例」は、お手伝いの流れを分かりやすくお伝えするための「想定の事例」です。実在のご相談や、実績の数字を示すものではありません。</p>'
    if old in s: s = s.replace(old, new, 1)
    a = s.find('<p class="note-box" style="margin-bottom:26px">「よくあるご相談の例」')
    s = s[:a] + blk + s[a:]
    if '<h2 class="ex-h">よくあるご相談の例（想定の事例）</h2>' not in s:
        s = s.replace('<p class="acc-hint">', '<h2 class="ex-h">よくあるご相談の例（想定の事例）</h2><p class="acc-hint">', 1)
    open(f, 'w', encoding='utf-8').write(s)

def sitemap(urls):
    f = 'sitemap.xml'; s = open(f, encoding='utf-8').read()
    for u in urls:
        if u not in s:
            s = s.replace('</urlset>', '<url><loc>%s</loc><lastmod>2026-12-15</lastmod></url>\n</urlset>' % u)
    s = re.sub(r'(<loc>https://iejimai123\.jp/cases/</loc>\s*<lastmod>)[^<]*', r'\g<1>2026-12-15', s)
    open(f, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    us = [page(c) for c in CASES]; index(); sitemap(us); print('\n'.join(us))

def links():
    """関係するサービス・地域のページに「実際の事例」の欄を作り直す"""
    pages = {}
    for c in CASES:
        for u, _ in c['tags']:
            pages.setdefault(u.replace('../', ''), []).append(c)
    for f, cs in pages.items():
        if not os.path.exists(f): continue
        s = open(f, encoding='utf-8').read()
        s = re.sub(r'<section class="art-sec" id="real-case">.*?</section>\n?', '', s, flags=re.S)
        blk = ('<section class="art-sec" id="real-case"><h2>実際の事例</h2><ul class="dots">' +
               ''.join('<li><a href="../cases/%s.html">%s｜%s</a>（%s・期間 %s）</li>' % (c['slug'], E(c['area']), E(c['short']), E(c['month']), E(c['period'])) for c in cs) +
               '</ul><p><a href="../cases/index.html">ほかの相談事例を見る</a></p></section>\n')
        i = s.find('<section class="art-sec" id="area')
        if i < 0: i = s.find('<section class="art-sec')
        if i < 0: i = s.find('<details class="blk"')
        if i < 0: print('skip', f); continue
        s = s[:i] + blk + s[i:]
        open(f, 'w', encoding='utf-8').write(s); print('link', f, len(cs))

links()
