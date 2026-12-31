/* 電子契約：通信と、設定前のお試し表示（この端末の中だけで動く見本） */
(function () {
var CASE_SEGS = [{"key": "kigyo", "name": "企業・事業者", "match": ["企業・事業者"], "route": "partner", "word": "ご相談", "steps": ["新規受付", "内容確認中", "ヒアリング・面談", "振分け済み", "提携先対応中", "提案・見積り中", "契約・導入の準備中", "完了", "見送り"], "need": ["振分け済み", "提携先対応中", "提案・見積り中", "契約・導入の準備中"], "mk": ["電話した", "メールした", "訪問・面談した", "課題を聞き取った", "提携先へ紹介した", "提携先と打ち合わせた", "提案書・見積りを送った", "補助金・制度の情報を送った", "会員制度を案内した", "人材スカウトを案内した", "先方の返事待ち", "提携先の返事待ち", "完了の連絡をした", "その他"], "note": "提携先へ会社の情報を渡す前に、先方の了承を取ってください。", "done": ["完了", "見送り"]}, {"key": "hataraku", "name": "医療・介護で働く方", "match": ["医療・介護で働く方"], "route": "partner", "word": "ご相談", "steps": ["新規受付", "内容確認中", "お話を伺っている", "専門家・窓口へつないだ", "継続して相談中", "完了", "見送り"], "need": ["専門家・窓口へつないだ"], "mk": ["電話した", "メールした", "面談した（オンライン含む）", "悩み・状況を聞き取った", "公的な相談窓口を案内した", "専門家（社労士・弁護士など）へつないだ", "求人・資格・研修の情報を送った", "人材スカウトを案内した", "ご本人の返事待ち", "完了の連絡をした", "その他"], "note": "お名前を伏せた相談もあります。勤務先へは、ご本人の同意なく連絡しないでください。", "done": ["完了", "見送り"]}, {"key": "honnin", "name": "利用者・ご本人", "match": ["利用者・ご本人"], "route": "partner", "word": "ご相談", "steps": ["新規受付", "内容確認中", "会員施設の確認", "状況の聞き取り", "振分け済み", "提携先対応中", "利用・手続きの準備中", "完了", "見送り"], "need": ["振分け済み", "提携先対応中", "利用・手続きの準備中"], "mk": ["電話した", "メールした", "面談・訪問した", "状況を聞き取った", "通っている病院・施設に確認した", "施設へ会員制度を案内した", "会員の病院・施設を紹介した", "地域包括支援センターなど公的窓口を案内した", "提携先へ紹介した", "資料・見積りを送った", "ご本人の返事待ち", "提携先の返事待ち", "完了の連絡をした", "その他"], "note": "通っている病院・施設が会員かを必ず確かめてください（会員でなければ「会員施設の確認」に記録）。提携先へ情報を渡す前に、ご本人の同意を取ってください。", "done": ["完了", "見送り"]}, {"key": "kazoku", "name": "ご家族", "match": ["ご家族"], "route": "partner", "word": "ご相談", "steps": ["新規受付", "内容確認中", "会員施設の確認", "状況の聞き取り", "振分け済み", "提携先対応中", "利用・手続きの準備中", "完了", "見送り"], "need": ["振分け済み", "提携先対応中", "利用・手続きの準備中"], "mk": ["電話した", "メールした", "面談・訪問した", "ご家族から状況を聞き取った", "ご本人の意向を確かめた", "ケアマネジャーと連絡をとった", "通っている病院・施設に確認した", "施設へ会員制度を案内した", "会員の病院・施設を紹介した", "地域包括支援センターなど公的窓口を案内した", "提携先へ紹介した", "資料・見積りを送った", "ご家族の返事待ち", "提携先の返事待ち", "完了の連絡をした", "その他"], "note": "ご本人が通っている病院・施設が会員かを必ず確かめてください（会員でなければ「会員施設の確認」に記録）。ご本人の情報を提携先へ渡すときは、ご本人（または代理の方）の同意を確かめてください。", "done": ["完了", "見送り"]}, {"key": "none", "name": "立場の選択なし", "match": ["分からない・近いものがない"], "route": "partner", "word": "ご相談", "steps": ["新規受付", "内容確認中", "振分け済み", "提携先対応中", "提案・見積り中", "完了", "見送り"], "need": ["振分け済み", "提携先対応中", "提案・見積り中"], "mk": ["電話した", "メールした", "面談した", "状況を聞き取った", "公的な窓口を案内した", "提携先へ紹介した", "見積り・資料を送った", "お客様の返事待ち", "提携先の返事待ち", "完了の連絡をした", "その他"], "note": "まずお話を伺い、どの種別の相談か確かめてから進めてください。", "done": ["完了", "見送り"]}, {"key": "teikei", "name": "提携・協業の申込み", "match": ["提携・協業の申し込み"], "route": "self", "word": "お申し込み", "steps": ["新規受付", "内容確認中", "面談日の調整中", "面談済み", "社内で検討中", "契約の手続き中", "提携開始", "見送り"], "done": ["提携開始", "見送り"], "need": [], "mk": ["電話した", "メールした", "面談日を決めた", "事務所（大阪市北区）で面談した", "オンラインで面談した", "先方を訪問した", "会社案内・資料を受け取った", "社内で検討した", "提携の契約書を送った", "先方の返事待ち", "結果を連絡した", "その他"], "note": "提携・協業の申込みは、提携先へは振り分けず当会で対応します。提携開始になったら「提携先一覧に登録する」を押してください。"}, {"key": "youbou", "name": "要望・ご意見", "match": ["要望・ご意見"], "route": "self", "word": "ご意見", "steps": ["新規受付", "内容確認中", "社内で検討中", "対応を決めた", "対応済み", "見送り"], "done": ["対応済み", "見送り"], "need": [], "mk": ["内容を社内で共有した", "電話した", "メールした", "サービス・サイトに反映した", "お礼・結果を連絡した", "その他"], "note": "要望・ご意見は当会で対応します。お返事が要らない方もいるので、連絡は内容を見て判断してください。"}, {"key": "kaiin", "name": "会員登録の申込み", "match": ["会員登録"], "route": "self", "word": "お申し込み", "steps": ["新規受付", "内容確認中", "契約書を送った", "入金待ち", "登録完了", "見送り"], "done": ["登録完了", "見送り"], "need": [], "mk": ["電話した", "メールした", "契約書を送った", "入金を確認した", "登録完了を連絡した", "その他"], "note": "契約書の状況と入金は「電子契約」の画面で確かめられます。"}];
var FIELD_LIST = ["経営・業務の改善", "採用・定着・研修", "補助金・助成金の情報", "共同購入・固定費の見直し", "専門家への相談", "事業承継・連携", "職場・働き方の相談", "資格・研修・キャリア", "福利厚生・暮らしの優待", "病院・施設・在宅サービスの相談先", "退院・入居前後の暮らしの準備", "医療費・介護費の制度", "家族の介護と仕事の両立", "お金の管理・成年後見", "買い物・移動などの生活支援", "引越し・住み替え・家財の整理", "終活・相続・遺品整理", "その他・まだ分からない", "提携・協業の申し込み", "要望・ご意見", "会員登録（事業所会員）", "会員登録（法人会員）", "会員登録（協賛会員）", "会員登録（個人会員（営業協力者））"];
var ROUTE_AUTO = {"経営・業務の改善": ["経営・管理の支援", "経営コンサルティング"], "採用・定着・研修": ["人材・採用・教育", "採用・人材サービス"], "補助金・助成金の情報": ["経営・管理の支援", "補助金・資金"], "共同購入・固定費の見直し": ["固定費の見直し", "契約の見直し"], "専門家への相談": ["経営・管理の支援", "士業・専門家"], "事業承継・連携": ["経営・管理の支援", "経営コンサルティング"], "職場・働き方の相談": ["経営・管理の支援", "士業・専門家"], "資格・研修・キャリア": ["働く方の福利厚生・キャリア", "キャリア"], "福利厚生・暮らしの優待": ["働く方の福利厚生・キャリア", "福利厚生"], "病院・施設・在宅サービスの相談先": ["医療・介護サービスの連携", "介護"], "退院・入居前後の暮らしの準備": ["医療・介護サービスの連携", "医療"], "医療費・介護費の制度": ["医療・介護サービスの連携", "介護"], "家族の介護と仕事の両立": ["医療・介護サービスの連携", "介護"], "お金の管理・成年後見": ["暮らし・生活の支援（利用者・ご家族向け）", "お金・法律"], "買い物・移動などの生活支援": ["暮らし・生活の支援（利用者・ご家族向け）", "生活サービス"], "引越し・住み替え・家財の整理": ["暮らし・生活の支援（利用者・ご家族向け）", "住まい"], "終活・相続・遺品整理": ["暮らし・生活の支援（利用者・ご家族向け）", "お金・法律"]};
var KIYAKU_TEXT = "医療介護支援会　会員規約（事業所・法人・協賛会員）\n\n第1条（目的と適用）\n1　この規約は、株式会社グローブ（以下「当社」）が運営する「医療介護支援会」（以下「本会」）の会員制サービスの利用条件を定めるものです。\n2　この規約は、事業所会員・法人会員・協賛会員（以下あわせて「会員」）に適用します。個人会員には「個人会員規約」を適用します。\n\n第2条（本会の性格）\n本会は、当社が提供する会員制のサービスです。中小企業等協同組合法その他の法令に基づく組合や社団ではなく、会員が本会の出資者や構成員となるものではありません。契約・会費・入退会・個人情報の管理は、当社が行います。\n\n第3条（会員の種類）\n1　事業所会員：病院・診療所・介護事業所・薬局など1つの事業所\n2　法人会員：複数の事業所を運営する法人\n3　協賛会員：医療・介護に関わる方へサービスを提供する企業で、当社の審査を通過したもの\n\n第4条（入会の申込みと契約の成立）\n1　入会を希望する方は、本会のウェブサイトから申し込み、当社が送る電子契約でこの規約を確認し、必要事項の記入と押印をして承認します。\n2　入会の契約は、申込者が電子契約で承認した時に成立します。\n3　当社は、申込者が次のいずれかに当たる場合、入会をお断りすることがあります。理由は開示しないことがあります。\n　(1) 申込内容に偽りや誤りがある\n　(2) 過去にこの規約に反して退会させられたことがある\n　(3) 反社会的勢力に当たる、または関わりがある\n　(4) その他、当社が会員とすることが適当でないと判断した\n\n第5条（会費）\n1　会費（税込）は次のとおりとします。年間払いは、いずれも月額の10か月分とします。\n　(1) 事業所会員：月額5,500円（職員5名まで）。職員が5名を超える場合は1名につき500円を加算\n　(2) 法人会員：1か所目5,500円、2か所目から1か所につき5,000円（いずれも職員5名まで）。5名を超える職員1名につき500円を加算\n　(3) 協賛会員：月額33,000円（年間払い330,000円）\n2　職員の数は、入会時と更新時に会員が申告した人数とします。契約期間中に事業所や職員が増えた場合は、会員は当社に速やかに知らせ、翌月分から変更後の会費とします。\n3　会費は、入会の翌月1日から発生します。入会した月の会費はかかりません。\n\n第6条（会費の支払い）\n1　会費は前払いとし、当社が指定する銀行口座への振込みで支払うものとします。振込手数料は会員の負担とします。\n2　当社は、毎月1日に翌月分の会費の請求書をメールで送ります。入会時は、入会の手続きが終わった時に請求書を送ります。\n3　月払いの会員は、毎月10日までに翌月分の会費を支払います。入会時は、入会日から7日以内に翌月分を支払います。\n4　年間払いの会員は、12か月分の会費を、入会時は入会日から7日以内に、更新時は新しい12か月が始まる月の前月10日までに支払います。\n5　支払日が金融機関の休業日の場合は、その前の営業日までに支払うものとします。\n\n第7条（入会金と創設会員）\n1　創設会員は、事業所会員・法人会員の数が合わせて100社に達するまでに入会した会員とします。\n2　入会金（税込）は、事業所会員5,500円、法人会員11,000円とし、初回の会費とあわせて支払います。協賛会員の入会金はありません。\n3　創設会員と、年間払いを選んだ会員の入会金は免除します。\n4　支払済みの入会金は返金しません。\n\n第8条（紹介特典）\n創設会員の募集期間中に、会員の紹介で事業所会員または法人会員が3社入会した場合、その会員の会費を1年分免除します。免除は、3社目の入会を確認した月の翌月分から適用します。年間払いで支払済みの会費がある場合は、次の更新時から免除します。\n\n第9条（契約期間と更新）\n1　契約期間は、会費が発生する月の1日から1年間とします。月払いの会員も同じです。\n2　期間が終わる1か月前までに会員または当社から解約の申し出がない場合、契約は同じ条件で1年間更新され、以後も同様とします。\n3　当社は、更新の2か月前までに、会員に更新日と解約の申し出の期限をメールで知らせます。\n\n第10条（解約）\n1　会員は、契約期間が終わる1か月前までに当社所定の方法で申し出ることで、期間の終了をもって解約できます。\n2　月払いの会員が契約期間の途中で解約する場合、契約期間の残りの月数分の会費を、解約日の属する月の末日までに支払うものとします。\n3　年間払いの会員が契約期間の途中で解約する場合、支払済みの会費は返金しません。\n4　第2項と第3項は、次条の場合には適用しません。\n\n第11条（効果が出なかった場合の途中解約）\n1　入会後、当社が提案する経費の削減などを会員が実施したにもかかわらず、会費が発生してから3か月の時点で、その効果の額が同じ期間に支払った会費の額を下回る場合、会員は残りの月数分の会費を支払うことなく解約できます。\n2　会員が当社の提案に同意しなかった場合、または同意した提案を実施しなかった場合は、前項を適用しません。\n3　効果の額は、会員が提出する請求書などの資料をもとに、当社と会員が確認して決めます。\n\n第12条（サービスの内容と範囲）\n1　当社は、会員に対し、本会のウェブサイトに示す支援（情報の提供、相談内容の整理、専門家・提携先へのおつなぎ、経費の見直しの提案など）を提供します。\n2　当社は、診断・治療などの医療の判断、法律・税務・労務の専門的な判断、補助金などの申請書類の作成、職業紹介、事業の売買の仲介は行いません。これらは、資格や許可を持つ専門家・提携先が担当します。\n3　当社は、患者・利用者の個人情報を受け取りません。会員は、当社への相談に患者・利用者を特定できる情報を含めないものとします。\n4　提携先が提供するサービスの契約は、会員と提携先の間で結ばれ、当社はその当事者になりません。\n5　当社は、提案や情報によって経費の削減や売上などの特定の結果が生じることを保証しません（第11条の途中解約を除きます）。\n\n第13条（手数料と紹介料の開示）\n1　当社は、会員が提携先のサービスを利用した場合に、提携先から手数料を受け取ることがあります。その場合は、提案の時にその旨を知らせます。\n2　当社は、弁護士・税理士・社会保険労務士・行政書士などの専門家から紹介料を受け取りません。\n3　当社は、会員を紹介した個人会員に、その会員の会費・手数料の一部を紹介料として支払います。紹介料は当社の受け取る会費・手数料から支払うもので、会員の会費に上乗せするものではありません。\n\n第14条（協賛会員の特則）\n1　協賛会員の入会には、当社の審査が必要です。\n2　協賛会員の紹介・掲載は、広告であることを明示して行います。当社は、他の会員に協賛会員の商品・サービスの購入を強いません。\n\n第15条（禁止事項）\n会員は、次の行為をしてはなりません。\n　(1) 他の会員・提携先・当社の信用を傷つける行為\n　(2) 本会で知った他の会員の情報を、その会員の同意なく営業や第三者への提供に使う行為\n　(3) 本会の名称を、当社の承諾なく宣伝に使う行為\n　(4) 法令や公序良俗に反する行為\n\n第16条（会費の滞納と退会）\n1　会費の支払いが期日から1か月以上遅れた場合、当社はサービスの提供を止めることがあります。\n2　会員がこの規約に重大な違反をし、当社が求めても改めない場合、当社は契約を解除できます。この場合、支払済みの会費は返金せず、未払いの会費はただちに支払うものとします。\n\n第17条（個人情報）\n当社は、会員の個人情報を、本会のウェブサイトに示す「個人情報の取り扱い」に従って取り扱います。会員の同意なく、提携先や個人会員に会員の情報を渡しません。\n\n第18条（反社会的勢力の排除）\n会員と当社は、自らとその役員が暴力団などの反社会的勢力でないこと、反社会的勢力と関わりを持たないことを確約します。相手がこれに反した場合、催告なく契約を解除できます。\n\n第19条（責任の範囲）\n当社は、本会のサービスに関して会員に生じた損害について、当社の故意または重大な過失による場合を除き、損害が生じた月の会費の額を上限として責任を負います。\n\n第20条（規約の変更）\n1　当社は、会員の利益になる場合、または変更の必要性・内容の相当性などに照らして合理的な場合に、この規約を変更できます。\n2　変更するときは、効力が生じる日の1か月前までに、変更の内容と効力が生じる日を、本会のウェブサイトとメールで知らせます。\n3　会費の値上げは、次の更新時から適用します。\n\n第21条（準拠法と管轄）\nこの規約は日本の法律に従います。この規約に関する紛争は、大阪地方裁判所を第一審の専属的合意管轄裁判所とします。";
var KOJIN_TEXT = "医療介護支援会　個人会員（営業協力者）規約\n\n第1条（目的）\nこの規約は、株式会社グローブ（以下「当社」）が運営する「医療介護支援会」（以下「本会」）に、事業所会員・法人会員を紹介する個人会員（営業協力者）と当社の間の条件を定めるものです。\n\n第2条（個人会員の位置づけ）\n1　個人会員の登録と継続に費用はかかりません。個人会員は、本会の支援サービスを利用できません。\n2　個人会員は、当社の従業員・代理人ではなく、当社に代わって契約を結ぶ権限もありません。\n3　個人会員に、紹介の件数・時間のノルマはありません。\n\n第3条（登録）\n1　登録を希望する方は、本会のウェブサイトから申し込み、当社が送る電子契約でこの規約を確認して承認します。\n2　紹介料の支払いを受けるには、本人確認書類の提出と、本人名義の振込口座の登録が必要です。\n3　18歳未満の方、反社会的勢力に当たる方、その他当社が不適当と判断した方は、登録できません。\n\n第4条（紹介の方法）\n1　個人会員は、紹介先の了解を得たうえで、当社所定の紹介コードまたは紹介の申込みで、紹介先を当社に知らせます。\n2　紹介先が入会の申込みで紹介者として個人会員を指定した場合に、その個人会員の紹介とします。同じ紹介先に複数の紹介があった場合は、紹介先が指定した方を優先します。\n3　個人会員は、本会のサービスの内容や費用を自分で説明して契約を結ばせてはならず、その説明は当社が行います。\n\n第5条（紹介料）\n1　当社は、個人会員の紹介で入会した事業所会員・法人会員（以下「紹介先」）について、次の紹介料を支払います。\n　(1) 会費の紹介料：紹介先から当社に入金された会費の20%\n　(2) 手数料の紹介料：紹介先が経費の削減などのサービスを利用して当社が受け取った手数料の20%。当社が紹介先へ還元した場合は、還元した額を差し引いた残りの20%\n2　紹介料は、紹介先からの入金を当社が確認したものだけを対象とします。\n3　紹介料は、毎月末日で締め、翌月15日までに計算して個人会員に知らせ、翌月末日に登録口座へ振り込みます。\n4　紹介先が会費の返金を受けた場合や、紹介が第7条に反していた場合は、その分の紹介料を支払いません。すでに支払った場合は、次回以降の紹介料から差し引くか、返していただきます。\n5　個人会員が別の個人会員を紹介しても、紹介料は支払いません。個人会員が紹介した個人会員の成果に応じた紹介料も支払いません。\n6　紹介料は、当社が受け取る会費・手数料の中から支払うもので、紹介先の会費に上乗せしません。当社は、紹介料の仕組みがあることを本会のウェブサイトと会員規約で紹介先に知らせます。\n7　紹介料に関する税金の申告は、個人会員が自分で行います。当社は、法令に従い支払の記録を作り、必要な場合は税務署に提出します。\n\n第6条（勤め先の紹介）\n個人会員が自分の勤め先や、自分が役員を務める法人を紹介する場合は、紹介料を受け取ることについて、その勤め先・法人の了解を得なければなりません。当社は、了解を得たことを確かめることがあります。\n\n第7条（禁止事項）\n個人会員は、紹介にあたり次の行為をしてはなりません。\n　(1) 「必ず得をする」「確実に経費が下がる」など、事実と違う説明や断定的な説明\n　(2) 断られた後の繰り返しの勧誘、威迫、心理的に追い込む勧誘\n　(3) 当社の従業員や代理人であるかのような名乗り、本会の名での契約や約束\n　(4) 紹介先に紹介料の一部を渡す約束や、金品の提供\n　(5) 紹介先の同意なく、その情報を当社や第三者に伝えること\n　(6) 患者・利用者の個人情報を扱うこと\n　(7) 本会の名称・画像を、当社の承諾なく広告に使うこと\n　(8) 法令や公序良俗に反する行為\n\n第8条（秘密の保持）\n個人会員は、紹介を通じて知った紹介先と当社の秘密を、登録を終えた後も第三者に漏らしてはなりません。\n\n第9条（登録の取消し）\n1　個人会員は、いつでも登録を取り消せます。取り消した月までに入金が確認された分の紹介料は支払います。\n2　当社は、個人会員がこの規約に反した場合、紹介料の支払いを止め、登録を取り消すことがあります。\n\n第10条（個人情報・反社会的勢力・規約の変更・管轄）\n個人情報の取り扱い、反社会的勢力の排除、規約の変更、準拠法と管轄は、会員規約の第17条・第18条・第20条・第21条と同じとします。";
var NDA_TEXT = "株式会社グローブ（以下「甲」という。）と [[party]]（以下「乙」という。）は、甲が運営する医療介護支援会でのご相談に関し、次のとおり秘密保持契約を結ぶ。\n\n第1条（秘密情報）\n本契約で秘密情報とは、ご相談の内容、乙の事業・経営・人事・取引に関する情報など、相談を通じて甲が知った一切の情報をいう。ただし、すでに公知の情報、甲が正当に第三者から得た情報は除く。\n\n第2条（秘密の保持）\n甲は、秘密情報を厳重に管理し、乙の事前の同意なく第三者に開示・漏えいしない。\n\n第3条（目的外の使用の禁止）\n甲は、秘密情報を、乙のご相談への対応の目的以外に使わない。\n\n第4条（専門家・提携先への開示）\n甲は、乙の同意を得た場合に限り、ご相談に必要な範囲で、秘密情報を専門家・提携先に開示できる。この場合、甲は開示先に本契約と同じ義務を守らせる。\n\n第5条（患者・利用者の情報）\n乙は、ご相談に患者・利用者を特定できる情報を含めない。誤って受け取った場合、甲はただちに乙に知らせ、廃棄する。\n\n第6条（返還・廃棄）\n甲は、ご相談が終わった後、乙から求めがあれば、秘密情報を返還または廃棄する。\n\n第7条（有効期間）\n本契約は締結の日から効力を持ち、ご相談が終わった後も3年間有効とする。\n\n第8条（準拠法と管轄）\n本契約は日本の法律に従う。本契約に関する紛争は、大阪地方裁判所を第一審の専属的合意管轄裁判所とする。";
var TEIKEI_TEXT = "株式会社グローブ（以下「甲」という。）と [[party]]（以下「乙」という。）は、甲が運営する医療介護支援会（以下「本会」）の会員に対し、乙がサービスを提供することに関し、次のとおり業務提携契約を結ぶ。\n\n第1条（目的）\n甲は、本会の会員の相談内容に応じて乙を紹介し、乙は会員に対して自らのサービスを提供する。\n\n第2条（契約の当事者）\n乙のサービスの契約は、乙と会員の間で結ばれ、甲はその当事者にならない。乙は、自らの責任でサービスを提供する。\n\n第3条（手数料）\n1　会員が乙のサービスを利用した場合、乙は甲に、別に定める手数料を支払う。手数料の条件は、末尾の「提携の条件」による。\n2　手数料を会員への請求額に上乗せしてはならない。\n\n第4条（適正な提供）\n乙は、法令・業界の規則を守り、会員に対し、事実と違う説明や断定的な説明、強引な勧誘をしない。\n\n第5条（秘密の保持と個人情報）\n1　甲と乙は、本契約を通じて知った相手方と会員の秘密を、第三者に漏らさない。本契約の終了後も同じとする。\n2　甲と乙は、会員の個人情報を、個人情報の保護に関する法律に従って取り扱い、紹介の目的以外に使わない。\n\n第6条（反社会的勢力の排除）\n甲と乙は、自らとその役員が反社会的勢力でないこと、反社会的勢力と関わりを持たないことを確約する。相手がこれに反した場合、催告なく本契約を解除できる。\n\n第7条（有効期間）\n本契約の有効期間は締結の日から1年間とし、期間が終わる1か月前までに申し出がなければ、同じ条件で1年間更新し、以後も同様とする。\n\n第8条（解除）\n甲または乙は、相手方が本契約に違反し、催告しても改めない場合、本契約を解除できる。\n\n第9条（準拠法と管轄）\n本契約は日本の法律に従う。本契約に関する紛争は、大阪地方裁判所を第一審の専属的合意管轄裁判所とする。";
/* ---- 共通：項目・ひな形・会費の計算・文面の組み立て（サイトのお試し表示と Apps Script で同じものを使う） ---- */
var ISSUER = { name: "株式会社グローブ", service: "医療介護支援会", rep: "代表取締役 藤原 重郎", addr: "〒544-0021 大阪府大阪市生野区勝山南2-2-7", tel: "0120-659-470", hours: "10:00〜19:00", invoice: "T1120001257469" };
var FIELDS = {
  company: { label: "事業所名・法人名", type: "text", ac: "organization" },
  address: { label: "所在地・ご住所", type: "text", ac: "street-address" },
  rep: { label: "代表者名", type: "text" },
  name: { label: "お名前（ご担当者名）", type: "text", ac: "name" },
  kana: { label: "ふりがな", type: "text" },
  title: { label: "役職", type: "text", ac: "organization-title" },
  phone: { label: "電話番号", type: "tel", ac: "tel" },
  birth: { label: "生年月日", type: "date", ac: "bday" },
  bank: { label: "紹介料の振込口座（銀行名・支店・種別・口座番号・名義）", type: "textarea" }
};
var TEMPLATES = [
  { key: "kaiin", title: "会員申込書（事業所・法人・協賛会員）", cond: true, fields: ["company", "address", "rep", "name", "phone"], required: ["company", "address", "rep", "name", "phone"], requireId: false, seal: "square", note: "", labels: { name: "ご担当者名", address: "所在地", company: "事業所名・法人名" } },
  { key: "kojin", title: "個人会員（営業協力者）登録書", cond: false, fields: ["name", "kana", "address", "phone", "birth", "bank"], required: ["name", "kana", "address", "phone", "birth", "bank"], requireId: true, adult: true, seal: "round", note: "特記事項", labels: { name: "お名前", address: "ご住所" } },
  { key: "nda", title: "秘密保持契約書（ご相談）", cond: false, fields: ["company", "name", "address", "phone"], required: ["name", "address", "phone"], requireId: false, seal: "round", note: "特記事項" },
  { key: "teikei", title: "業務提携契約書（提携先）", cond: false, fields: ["company", "rep", "name", "title", "address", "phone"], required: ["company", "rep", "address", "phone"], requireId: false, seal: "square", note: "その他の取り決め（任意）", tcond: true }
];
var MEMBER_LABEL = { jigyosho: "事業所会員", hojin: "法人会員", kyosan: "協賛会員" };
/* 入会金（税込）。創設会員と年間払いは免除。協賛会員はなし */
var ENTRY_FEE = { jigyosho: 5500, hojin: 11000, kyosan: 0 };
function memberTitle(type) { return (MEMBER_LABEL[type] || "会員") + " 申込書"; }
/* 会員申込書は「事業所会員」「法人会員」「協賛会員」の3種類に分ける（保存するときは kaiin として扱い、会員区分は固定） */
(function () { var b = TEMPLATES[0], add = ["jigyosho", "hojin", "kyosan"].map(function (m) { var o = {}; for (var k in b) o[k] = b[k]; o.key = "kaiin_" + m; o.base = "kaiin"; o.mtype = m; o.title = memberTitle(m); return o; }); b.hidden = true; TEMPLATES.splice.apply(TEMPLATES, [1, 0].concat(add)); })();
/* 業務提携契約書の「提携の条件」：選んだ・入れた内容から、契約書らしい文章を作る */
var TK_MODE = { sales: "売上（会員への請求額）の割合", profit: "純利益の割合", fixed: "成約1件ごとの定額", other: "その他（文章で決める）" };
var TK_TERM = { year: "紹介を受けた日から1年以内に成約した紹介案件を対象とする。", contract: "本契約の有効期間中に成約した紹介案件を対象とし、同じ会員からの継続・追加の依頼も含む。", once: "紹介を受けた会員ごとに、最初に成約した1件を対象とする。" };
var TK_CLOSE = ["月末", "10日", "15日", "20日", "25日"], TK_PAY = ["翌月末日", "翌月10日", "翌月15日", "翌月20日", "翌月25日", "翌々月末日"];
function normTeikei(c) {
  c = c || {};
  var num = function (x) { var n = parseFloat(String(x == null ? "" : x).replace(/[^0-9.]/g, "")); return isFinite(n) ? n : 0; };
  return { biz: String(c.biz || "").trim().slice(0, 120), mode: TK_MODE[c.mode] ? c.mode : "sales", rate: Math.max(0, Math.min(100, Math.round(num(c.rate) * 10) / 10)), amount: Math.max(0, Math.round(num(c.amount))),
    other: String(c.other || "").trim().slice(0, 300), term: TK_TERM[c.term] ? c.term : "year", close: TK_CLOSE.indexOf(c.close) >= 0 ? c.close : "月末", pay: TK_PAY.indexOf(c.pay) >= 0 ? c.pay : "翌月末日", fee: c.fee === "甲" ? "甲" : "乙", nofee: c.nofee === true || c.nofee === "true" };
}
function teikeiCheck(c) {
  var o = normTeikei(c);
  if (!o.biz) return "提携の条件の「紹介する業務」を入れてください";
  if (o.nofee) return "";
  if ((o.mode === "sales" || o.mode === "profit") && !(o.rate > 0)) return "手数料の割合（％）を入れてください";
  if (o.mode === "fixed" && !(o.amount > 0)) return "1件あたりの手数料（円）を入れてください";
  if (o.mode === "other" && !o.other) return "手数料の決め方を文章で入れてください";
  return "";
}
function teikeiText(c, note) {
  var o = normTeikei(c), L = [], n = 0, no = function () { n++; return n + "　"; };
  L.push(no() + "対象となる業務　甲が乙に紹介した会員（会員から紹介を受けた方を含む。）から、乙が受けた" + (o.biz || "［紹介する業務］") + "の依頼（以下「紹介案件」という。）を対象とする。");
  if (o.nofee) {
    L.push(no() + "紹介手数料　本契約による紹介について、乙は甲に手数料を支払わない。");
    if (note) L.push(no() + "その他　" + String(note).trim());
    return L.join("\n");
  }
  var fee = o.mode === "sales" ? "紹介案件の売上（会員への請求額。消費税を除く。）の" + o.rate + "％に当たる額（消費税別）" :
    o.mode === "profit" ? "紹介案件の純利益（売上から、仕入れ・外注費など、その案件に直接かかった費用を差し引いた額。消費税を除く。）の" + o.rate + "％に当たる額（消費税別）" :
    o.mode === "fixed" ? "紹介案件の成約1件につき" + yen(o.amount) + "（消費税別）" : "";
  L.push(no() + "紹介手数料　" + (o.mode === "other" ? o.other : "乙は甲に、" + fee + "を、紹介手数料として支払う。"));
  if (o.mode === "profit") L.push(no() + "純利益の明細　乙は、純利益の計算の根拠（売上と費用の明細）を、支払いのつど甲に示す。甲が求めたときは、その裏づけとなる資料を見せる。");
  L.push(no() + "対象となる期間　" + TK_TERM[o.term]);
  L.push(no() + "締めと支払い　紹介手数料は毎月" + o.close + "に締め、乙は" + o.pay + "までに、対象となる紹介案件と手数料の明細を添えて支払う。");
  L.push(no() + "支払方法　甲の指定する銀行口座への振込とし、振込手数料は" + o.fee + "の負担とする。");
  if (note) L.push(no() + "その他　" + String(note).trim());
  return L.join("\n");
}
function tplOf(key) { for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].key === key) return TEMPLATES[i]; return null; }
function fieldLabel(t, k) { return (t && t.labels && t.labels[k]) || FIELDS[k].label; }
/* 項目の並びをひな形の順にそろえ、必須の項目を必ず入れる */
function orderFields(t, arr) {
  arr = (arr || t.fields).filter(function (k) { return FIELDS[k]; });
  t.required.forEach(function (k) { if (arr.indexOf(k) < 0) arr.push(k); });
  var first = t.fields.filter(function (k) { return arr.indexOf(k) >= 0; });
  return first.concat(Object.keys(FIELDS).filter(function (k) { return arr.indexOf(k) >= 0 && first.indexOf(k) < 0; }));
}
function yen(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "円"; }
function monthlyFee(c) {
  var s = Math.max(1, parseInt(c.sites, 10) || 1), n = Math.max(0, parseInt(c.staff, 10) || 0);
  if (c.type === "jigyosho") return 5500 + Math.max(0, n - 5) * 500;
  if (c.type === "hojin") return 5500 + (s - 1) * 5000 + Math.max(0, n - 5 * s) * 500;
  if (c.type === "kyosan") return 33000;
  return 0;
}
function ymd(d) { return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日"; }
function nextFirst(from) { var d = from ? new Date(from) : new Date(); return new Date(d.getFullYear(), d.getMonth() + 1, 1); }
/* 契約の条件をそろえる（金額は必ずここで計算し直す） */
function normCond(c) {
  c = c || {};
  var o = { type: MEMBER_LABEL[c.type] ? c.type : "jigyosho", pay: c.pay === "year" ? "year" : "month", sites: Math.max(1, parseInt(c.sites, 10) || 1), staff: Math.max(0, parseInt(c.staff, 10) || 0), founder: c.founder !== false && c.founder !== "false", referrer: String(c.referrer || "").slice(0, 60), entryFee: String(c.entryFee || "").slice(0, 40) };
  if (o.type === "jigyosho") o.sites = 1;
  var st = c.start && /^\d{4}-\d{2}/.test(c.start) ? new Date(+c.start.slice(0, 4), +c.start.slice(5, 7) - 1, 1) : nextFirst();
  o.start = st.getFullYear() + "-" + ("0" + (st.getMonth() + 1)).slice(-2) + "-01";
  o.monthly = monthlyFee(o);
  o.fee1 = o.pay === "year" ? o.monthly * 10 : o.monthly;
  o.entry = o.founder || o.pay === "year" ? 0 : (ENTRY_FEE[o.type] || 0);
  o.entryNote = o.founder ? "創設会員のため免除" : o.pay === "year" ? "年間払いのため免除" : o.entry ? yen(o.entry) + "（税込・初回のみ）" : "なし";
  o.first = o.fee1 + o.entry;
  o.startText = ymd(st);
  o.endText = ymd(new Date(st.getFullYear() + 1, st.getMonth(), 0));
  o.dueText = "入会日（承認した日）から7日以内";
  return o;
}
function condText(c) {
  var o = normCond(c), L = [];
  L.push("　会員区分：" + MEMBER_LABEL[o.type] + (o.type === "kyosan" ? "" : "（事業所数 " + o.sites + "か所、職員数 " + o.staff + "名）"));
  L.push("　支払方法：" + (o.pay === "year" ? "年間払い（12か月分を10か月分の額で）" : "月払い") + "　銀行振込・前払い。振込手数料は申込者の負担");
  L.push("　月額会費（税込）：" + yen(o.monthly) + (o.pay === "year" ? "　→　年間払いの額（税込）：" + yen(o.monthly * 10) : ""));
  L.push("　初回のお振込み額（税込）：" + yen(o.first) + (o.entry ? "（会費 " + yen(o.fee1) + "＋入会金 " + yen(o.entry) + "）" : "") + "（" + o.dueText + "。入会した月の会費は無料）");
  L.push("　2回目以降：毎月1日に翌月分" + (o.pay === "year" ? "（年間払いは更新の前月1日に12か月分）" : "") + "の請求書をメールで送ります。お支払期限は毎月10日です");
  L.push("　会費の発生日：" + o.startText);
  L.push("　契約期間：" + o.startText + "〜" + o.endText + "（1年。期間が終わる1か月前までに申し出がなければ1年ごとに自動更新）");
  L.push("　入会金：" + o.entryNote);
  L.push("　紹介者：" + (o.referrer || "なし"));
  return L.join("\n");
}
/* 文面を組み立てる。[[項目]] は相手が記入する欄（画面では「記入欄」、PDFでは記入した内容になる） */
function buildBody(key, cond, note, party) {
  var t = tplOf(key), b = "";
  var who = party || "[[name]]";
  if (key === "kaiin" || /^kaiin_/.test(key)) {
    if (t && t.mtype) cond = Object.assign({}, cond || {}, { type: t.mtype });
    b = "医療介護支援会　" + memberTitle(normCond(cond).type) + "\n\n株式会社グローブ　御中\n\n申込者は、下に続く「医療介護支援会 会員規約」に同意し、次のとおり入会を申し込みます。\n\n1．申込者\n　事業所名・法人名：[[company]]\n　所在地：[[address]]\n　代表者名：[[rep]]\n　ご担当者名：[[name]]\n　電話番号：[[phone]]\n\n2．契約の内容\n" + condText(cond) +
      "\n\n3．特にご確認いただく事項\n　・契約期間は1年で、月払いも同じです。終了日の1か月前までに解約の申し出がない場合は、1年ごとに自動で更新されます。\n　・月払いで途中解約する場合は、残りの月数分の会費をお支払いいただきます。年間払いの途中解約は返金しません。\n　・会費が発生してから3か月の時点で、当社の提案を実施しても効果が会費を下回った場合は、会員規約第11条により途中解約できます。\n　・当社は、本会を紹介した個人会員に会費・手数料の一部を紹介料として支払うことがあります（会費に上乗せはありません）。\n\n――――――――――――――――――――\n\n" + KIYAKU_TEXT;
  } else if (key === "kojin") {
    b = "医療介護支援会　個人会員（営業協力者）登録書\n\n株式会社グローブ　御中\n\n私は、下に続く「医療介護支援会 個人会員（営業協力者）規約」に同意し、個人会員として登録を申し込みます。\n\n1．登録者\n　お名前：[[name]]（[[kana]]）\n　ご住所：[[address]]\n　電話番号：[[phone]]\n　生年月日：[[birth]]\n　紹介料の振込口座：[[bank]]\n\n2．確認事項\n　・個人会員の登録と継続に費用はかかりません。本会の支援サービスは利用できません。\n　・紹介料は、紹介先の会費の20%と、手数料の20%（紹介先へ還元した額を差し引いた残り）です。毎月末日締め、翌月15日までに計算し、翌月末日に振り込みます。\n　・個人会員を紹介しても紹介料はありません。\n　・紹介料の税金の申告は、ご自身で行っていただきます。\n\n――――――――――――――――――――\n\n" + KOJIN_TEXT;
  } else if (key === "nda") {
    b = "秘密保持契約書\n\n" + NDA_TEXT.replace("[[party]]", who);
  } else if (key === "teikei") {
    b = "業務提携契約書\n\n" + TEIKEI_TEXT.replace("[[party]]", who);
    if (cond && typeof cond === "object") {
      if (normTeikei(cond).nofee) b = b.replace(/第3条（手数料）[\s\S]*?(?=\n\n第4条)/, "第3条（手数料）\n本契約による紹介について、乙は甲に手数料を支払わない。乙は、会員への請求額を、本会の会員であることを理由に引き上げてはならない。");
      b += "\n\n提携の条件\n" + teikeiText(cond, note); note = "";
    }
  }
  if (note) b += "\n\n" + (t && t.note ? t.note : "特記事項") + "\n" + note;
  return b;
}

/* 英語のまま出るエラー（Googleの仕組み・ブラウザが出すもの）を日本語に直す */
function jaErr(m) {
  m = String(m == null ? "" : m).replace(/^(Error|Exception|TypeError|ReferenceError)\s*:\s*/i, "");
  if (!m) return "うまくいきませんでした。もう一度お試しください。";
  if (/[ぁ-んァ-ヶ一-龥]/.test(m)) return m;
  var L = [
    [/failed to fetch|networkerror|load failed|network request failed|err_internet|offline/i, "通信できませんでした。電波やインターネットの接続を確かめて、もう一度お試しください。"],
    [/too many|invoked too many|rate limit|quota|limit exceeded|bandwidth/i, "混み合っています。1分ほどおいて、もう一度お試しください。"],
    [/timed? ?out|time limit|maximum execution time|deadline/i, "時間がかかりすぎて止まりました。少しおいて、もう一度お試しください。"],
    [/lock/i, "ほかの操作と重なりました。少しおいて、もう一度お試しください。"],
    [/authoriz|permission|access denied|not have access|forbidden|unauthori[sz]ed|login required|sign in/i, "権限がないため実行できませんでした。いったんログアウトして入り直してください。直らないときは管理者に連絡してください。"],
    [/not found|no item with the given id|does not exist|cannot find|could not find|missing/i, "対象が見つかりませんでした。画面を読み込み直して、もう一度お試しください。"],
    [/request failed|returned code|address unavailable|dns|unexpected error while getting the method|bad gateway|service unavailable|503|502|500/i, "外部との通信に失敗しました。少しおいて、もう一度お試しください。"],
    [/server error|internal error|backend error|unexpected error|temporar/i, "Google側で一時的な問題が起きました。少しおいて、もう一度お試しください。"],
    [/json|unexpected token|syntax/i, "受け取ったデータを読めませんでした。画面を読み込み直して、もう一度お試しください。"],
    [/invalid|must be|required|cannot be|null|undefined|is not a function|cannot read/i, "処理の途中で問題が起きました。画面を読み込み直して、もう一度お試しください。続くときは管理者に連絡してください。"]
  ];
  for (var i = 0; i < L.length; i++) if (L[i][0].test(m)) return L[i][1];
  return "うまくいきませんでした。もう一度お試しください。続くときは管理者に連絡してください。";
}

  var URL_ = window.KEIYAKU_API_URL || "";
  var DEMO = !URL_ || /[?&]demo=1/.test(location.search);
  window.KEIYAKU_DEMO = DEMO;
  window.jaErr = jaErr;
  window.KEIYAKU_CORE = { TEMPLATES: TEMPLATES, FIELDS: FIELDS, normCond: normCond, buildBody: buildBody, yen: yen, MEMBER_LABEL: MEMBER_LABEL, teikeiText: teikeiText, teikeiCheck: teikeiCheck, normTeikei: normTeikei };
  function real(action, data) {
    var payload = Object.assign({ action: action }, data || {});
    if (action.indexOf("admin.") === 0) { try { payload.adminToken = sessionStorage.getItem("iryo-adm") || ""; } catch (e) { } }
    var body = JSON.stringify(payload);
    return fetch(URL_, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body, redirect: "follow" })
      .then(function (r) { return r.json(); }, function (e) { throw new Error(jaErr(e && e.message || e)); })
      .then(function (j) { if (!j.ok) { var er = new Error(jaErr(j.error || "うまくいきませんでした")); er.needLogin = !!j.needLogin; if (er.needLogin && window.onNeedLogin) window.onNeedLogin(); throw er; } return j; }, function (e) { if (e && e.needLogin) throw e; throw new Error(jaErr(e && e.message || e)); });
  }
  /* ---- お試し表示 ---- */
  var KEY = "iryo-keiyaku-demo";
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function store(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { } }
  function wait(v) { return new Promise(function (r) { setTimeout(function () { r(v); }, 300); }); }
  function sample() { return { id: "IKK-DEMO-0001", token: "sample", template: "kaiin", title: tplOf("kaiin").title, party_name: "見本 花子", party_company: "見本デイサービス", party_email: "sample@example.jp", status: "送付済み", fields: tplOf("kaiin").fields, required: tplOf("kaiin").required, requireId: false, prefill: { company: "見本デイサービス", name: "見本 花子" }, body: buildBody("kaiin", { type: "jigyosho", pay: "month", staff: 8, founder: true }, "", "見本デイサービス"), draft: "" }; }
  function demo(action, d) {
    d = d || {};
    var list = load();
    if (action === "admin.login") { if (!d.id || !d.pass) return Promise.reject(new Error("IDとパスワードを入れてください")); var me = /^staff|^tanto/i.test(d.id) ? { role: "staff", name: "見本 担当", id: d.id } : { role: "admin", name: "中嶋", id: d.id }; try { sessionStorage.setItem("iryo-demo-me", JSON.stringify(me)); } catch (e) { } return wait({ ok: true, adminToken: "demo", role: me.role, name: me.name }); }
    var ME = (function () { try { return JSON.parse(sessionStorage.getItem("iryo-demo-me") || "null"); } catch (e) { return null; } })() || { role: "admin", name: "中嶋", id: "demo" };
    var DPT = (function () { try { return JSON.parse(localStorage.getItem("iryo-demo-pt") || "null"); } catch (e) { return null; } })();
    function savePt(l) { try { localStorage.setItem("iryo-demo-pt", JSON.stringify(l)); } catch (e) { } return l; }
    var DEMO_PT = [{ name: "見本コンサルティング株式会社", a: "経営・管理の支援", b: "経営コンサルティング", c: "収支改善・コスト削減", note: "初回相談は無料", person: "見本 太郎", email: "consult@example.jp", tel: "06-3333-4444", area: "大阪府・兵庫県", by: "中嶋", state: "登録済み", since: "2026-11-10" }, { name: "見本社労士事務所", a: "経営・管理の支援", b: "士業・専門家", c: "社会保険労務士", note: "", by: "見本 担当", state: "登録済み", since: "2026-11-12" }, { name: "見本人材サービス", a: "人材・採用・教育", b: "採用・人材サービス", c: "有料職業紹介（人材紹介）", note: "相手が記入", by: "見本 担当", state: "確認待ち", since: "2026-11-14" }];
    var PTL = DPT || DEMO_PT;
    if (action === "admin.me") return wait({ ok: true, role: ME.role, name: ME.name, id: ME.id });
    if (ME.role === "staff" && ["admin.me", "admin.passwd", "admin.templates", "admin.preview", "admin.issue", "admin.list", "admin.get", "admin.resend", "admin.cancel", "admin.finalize", "admin.pdf", "admin.partnerAdd", "admin.partnersMine", "admin.partnerInvite"].indexOf(action) < 0) return Promise.reject(new Error("この操作は管理者だけができます"));
    if (action === "admin.passwd") return d.cur ? wait({ ok: true }) : Promise.reject(new Error("いまのパスワードが違います"));
    if (action === "admin.accList" || action === "admin.accSet") { var AC = (function () { try { return JSON.parse(localStorage.getItem("iryo-demo-acc") || "null"); } catch (e) { return null; } })() || [{ name: "見本 担当", id: "staff1", active: true, last: new Date().toISOString() }];
      if (action === "admin.accSet") { if (d.op === "add") AC.push({ name: d.name, id: d.id, active: true, last: "" }); if (d.op === "active") AC.forEach(function (x) { if (x.id === d.id) x.active = !!d.active; }); try { localStorage.setItem("iryo-demo-acc", JSON.stringify(AC)); } catch (e) { } }
      return wait({ ok: true, accounts: AC }); }
    if (action === "admin.partnersMine") return wait({ ok: true, partners: ME.role === "admin" ? PTL : PTL.filter(function (p) { return p.by === ME.name; }) });
    if (action === "admin.partnerAdd") { var r0 = d.row || {}; if (PTL.some(function (p) { return p.name === r0.name; })) return Promise.reject(new Error("「" + r0.name + "」はもう登録されています")); r0.by = ME.name; r0.state = "登録済み"; r0.since = new Date().toISOString().slice(0, 10); PTL.push(r0); savePt(PTL); return wait({ ok: true, partners: PTL.filter(function (p) { return p.by === ME.name; }) }); }
    if (action === "admin.partnerInvite") return wait({ ok: true });
    if (action === "admin.logout") return wait({ ok: true });
    if (action === "admin.akiList") return wait({ ok: true, members: 4, list: [{ id: "AK-DEMO-001", created: new Date().toISOString(), org: "見本病院 地域連携室", person: "見本 太郎", email: "renkei@example.jp", tel: "06-0000-9999", kinds: ["介護老人保健施設", "ショートステイ"], areas: "大阪府 堺市堺区", care: "要介護3", med: ["たんの吸引"], note: "", status: "照会中", sent: 2, yes: 1, maybe: 0, no: 1 }] });
    if (action === "admin.leadsState") return wait({ ok: true, import: { done: true, i: 33, n: 33, rows: 6, started: new Date().toISOString(), finished: new Date().toISOString(), err: 0 } });
    if (action === "admin.leadsImport") return wait({ ok: true, done: false, i: 1, n: 33, rows: 0 });
    if (action === "admin.leadSet") { var LDS = (function () { try { return JSON.parse(localStorage.getItem(KEY + "ld") || "{}"); } catch (e) { return {}; } })(); LDS[d.key] = Object.assign(LDS[d.key] || {}, d.status != null ? { status: d.status } : {}, d.memo != null ? { memo: d.memo } : {}); localStorage.setItem(KEY + "ld", JSON.stringify(LDS)); return wait({ ok: true }); }
    if (action === "admin.leads") {
      var LDS2 = (function () { try { return JSON.parse(localStorage.getItem(KEY + "ld") || "{}"); } catch (e) { return {}; } })(), F = d.filter || {}, ST = ["未接触", "案内済み", "商談中", "会員", "対象外"];
      var S = [["150-2770000001", "指定通所介護", "見本デイサービス 北", "株式会社見本ケア", "大阪市北区", "大阪府大阪市北区梅田1-1-1", 34.7025, 135.4959, "06-0000-0001", "会員"],
        ["110-2770000002", "指定訪問介護", "見本ヘルパーステーション", "株式会社見本ケア", "大阪市北区", "大阪府大阪市北区天満2-2-2", 34.6990, 135.5130, "06-0000-0002", "商談中"],
        ["430-2770000003", "指定居宅介護支援", "見本ケアプランセンター", "医療法人 見本会", "大阪市生野区", "大阪府大阪市生野区勝山南3-3-3", 34.6585, 135.5340, "06-0000-0003", "未接触"],
        ["510-2770000004", "介護老人福祉施設", "特別養護老人ホーム 見本の里", "社会福祉法人 見本福祉会", "堺市堺区", "大阪府堺市堺区南瓦町4-4", 34.5733, 135.4830, "072-000-0004", "案内済み"],
        ["130-2770000005", "指定訪問看護", "見本訪問看護ステーション", "合同会社 見本", "吹田市", "大阪府吹田市泉町5-5-5", 34.7615, 135.5160, "06-0000-0005", "未接触"],
        ["320-2770000006", "認知症対応型共同生活介護", "グループホーム 見本", "株式会社見本ライフ", "東大阪市", "大阪府東大阪市荒本北6-6", 34.6797, 135.6010, "06-0000-0006", "対象外"]];
      var all = S.map(function (x, i) { var o = LDS2[x[0]] || {}; return { row: i + 2, key: x[0], no: x[0].split("-")[1], svc: x[1], name: x[2], corp: x[3], city: x[4], addr: x[5], lat: x[6], lng: x[7], tel: x[8], fax: "", cap: "", url: "", seen: "", status: o.status || x[9], memo: o.memo || "", updated: "", by: "" }; });
      var cnt = {}; ST.forEach(function (s) { cnt[s] = all.filter(function (x) { return x.status === s; }).length; });
      var hit = all.filter(function (x) { return (!F.city || x.city === F.city) && (!F.svc || x.svc === F.svc) && (!F.status || x.status === F.status) && (!F.q || (x.name + x.corp + x.addr + x.tel).indexOf(F.q) >= 0); });
      return wait({ ok: true, total: all.length, count: cnt, hit: hit.length, list: hit, points: hit.map(function (h) { return [h.lat, h.lng, h.status, h.name, h.key]; }), cities: all.map(function (x) { return x.city; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(), svcs: all.map(function (x) { return x.svc; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(), statuses: ST, corps: 5 });
    }
    if (action.indexOf("admin.jinzai") === 0) return (window.JZ_DEMO ? Promise.resolve() : new Promise(function (ok, ng) { var sc = document.createElement("script"); sc.src = "../jinzai/demo.js"; sc.onload = ok; sc.onerror = function () { ng(new Error("見本を読み込めませんでした")); }; document.head.appendChild(sc); })).then(function () { return window.JZ_DEMO(action, d); });
    if (action === "admin.forgot") return wait({ ok: true });
    if (action === "admin.reset") return d.code && d.pass ? wait({ ok: true, id: "demo" }) : Promise.reject(new Error("確認コードとパスワードを入れてください"));
    if (action === "admin.templates") return wait({ ok: true, templates: TEMPLATES, fields: FIELDS });
    if (action === "admin.issue") {
      var t = tplOf(d.template), p = d.party || {}; if (t.base) d.cond = Object.assign({}, d.cond || {}, { type: t.mtype });
      if (!p.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email || "")) return Promise.reject(new Error("相手のお名前と、正しいメールアドレスを入れてください"));
      var f = orderFields(t, d.fields);
      var o = { id: "IKK-DEMO-" + (1001 + list.length), token: "demo" + Date.now(), case_no: d.caseNo || "", issuer: ME.name, template: t.base || t.key, title: t.base ? memberTitle(t.mtype) : t.title, party_name: p.name, party_company: p.company || "", party_email: p.email, status: "送付済み", created: new Date().toISOString(), draft: d.draft ? "yes" : "", fields: f, required: t.required, requireId: !!(d.requireId || t.requireId), prefill: d.prefill || {}, body: buildBody(t.key, d.cond, d.note, p.company || p.name), cond: t.cond ? normCond(d.cond) : t.tcond ? normTeikei(d.cond) : null, note: d.note || "" };
      if (d.replaces) list.forEach(function (x) { if (x.id === d.replaces) { x.status = "取り消し"; o.prev = x.id; if (!o.case_no) o.case_no = x.case_no || ""; } });
      list.unshift(o); store(list);
      return wait({ ok: true, id: o.id, url: location.href.replace(/admin\.html.*$/, "index.html") + "?t=" + o.token + "&demo=1" });
    }
    if (action === "admin.list") return wait({ ok: true, rows: ME.role === "admin" ? list : list.filter(function (x) { return x.issuer === ME.name; }) });
    if (action === "admin.cases") { var now = Date.now(), dd = function (h) { return new Date(now - h * 36e5).toISOString(); }; var rt = {}; FIELD_LIST.forEach(function (f) { rt[f] = ""; }); rt["経営・業務の改善"] = "見本コンサルティング株式会社"; rt["採用・定着・研修"] = "見本人材サービス、見本社労士事務所";
      return wait({ ok: true, routes: rt, staff: ["中嶋", "見本 担当"], partners: PTL, rows: [
        { no: "IKT-261101-1000TKY", ts: dd(5), label: "医療介護支援会：提携・協業の申し込み／提携企業として、会員へサービスを提供したい", name: "見本 三郎", company: "見本エネルギー株式会社", email: "saburo@example.jp", tel: "06-2222-3333", body: "【医療介護支援会 提携・協業の申し込み】\n分野 1：固定費の見直し ＞ エネルギー ＞ 電気\n地域 1：近畿 ＞ 大阪府 ＞ 全域", status: "新規受付", memo: "", fields: "提携・協業の申し込み、提携：固定費の見直し", partner: "", staff: "", updated: dd(5), contacted: "", next: "" },
        { no: "IKY-261101-1100YBO", ts: dd(8), label: "医療介護支援会：要望・ご意見／ほしい支援・サービスがある", name: "（名前なしの要望）", company: "", email: "", tel: "", body: "【医療介護支援会 要望・ご意見】\n内容：夜も受付してほしい", status: "新規受付", memo: "", fields: "要望・ご意見", partner: "", staff: "", updated: dd(8), contacted: "", next: "" },
        { no: "IK-261113-2210HNN", ts: dd(3), label: "医療介護支援会：利用者・ご本人／医療・介護サービスのこと", name: "見本 四郎", company: "", email: "shiro@example.jp", tel: "090-0000-1111", body: "【医療介護支援会 受付内容】\n立場：利用者・ご本人\n通っている病院・施設：クリニック・診療所／見本内科クリニック（大阪市北区）\n相談の内容 1：医療・介護サービスのこと ＞ 医療・介護サービスを探す ＞ 訪問診療", status: "内容確認中", memo: "", fields: "医療・介護サービスを探す", partner: "", staff: "中嶋", updated: dd(2), contacted: "", next: "", fac: "" },
        { no: "IK-261112-1600KZK", ts: dd(20), label: "医療介護支援会：ご家族／介護のこと", name: "見本 五月", company: "", email: "satsuki@example.jp", tel: "", body: "【医療介護支援会 受付内容】\n立場：ご家族\n通っている病院・施設：デイサービス・訪問介護などの事業所／見本デイサービス（大阪市淀川区）\n相談の内容 1：介護のこと ＞ 介護の困りごと ＞ 施設入居の相談", status: "新規受付", memo: "", fields: "介護の困りごと", partner: "", staff: "", updated: dd(20), contacted: "", next: "", fac: JSON.stringify({ m: "会員の病院・施設", kind: "デイサービス・訪問介護などの事業所", name: "見本デイサービス", addr: "大阪市淀川区", member: "見本デイサービス", auto: 1 }) },
        { no: "IK-261030-0912ABC", ts: dd(30), label: "医療介護支援会：企業・事業者／経営・運営のこと", name: "見本 一郎", company: "見本クリニック", email: "sample@example.jp", tel: "06-0000-0000", body: "【医療介護支援会 受付内容】\n立場：企業・事業者\n相談の内容 1：経営・運営のこと ＞ 経営・業務の改善 ＞ 収支を改善したい", status: "新規受付", memo: "", fields: "経営・業務の改善", partner: "見本コンサルティング株式会社", staff: "", updated: dd(30), contacted: "", next: "" },
        { no: "IKM-261029-1530XYZ", ts: dd(50), label: "医療介護支援会：会員登録／事業所会員", name: "見本 花子", company: "見本デイサービス", email: "hanako@example.jp", tel: "06-1111-2222", body: "【会員登録の申込み】\n会員の種類：事業所会員", status: "提携先対応中", memo: "電子契約 締結済み", fields: "会員登録（事業所会員）", partner: "", staff: "中嶋", updated: dd(200), contacted: dd(200), next: "" },
        { no: "IK-261020-1010QWE", ts: dd(240), label: "医療介護支援会：医療・介護で働く方／採用・定着・研修", name: "見本 次郎", company: "見本訪問看護", email: "jiro@example.jp", tel: "", body: "【受付内容】\n内容：採用・定着・研修", status: "完了", memo: "紹介済み", fields: "採用・定着・研修", partner: "見本人材サービス", staff: "中嶋", updated: dd(100), contacted: dd(100), next: "" }] }); }
    if (action === "admin.partnerSet") return wait({ ok: true, partners: savePt(d.rows) });
    if (action === "admin.log") { var nw = Date.now(), ag = function (h) { return new Date(nw - h * 36e5).toISOString(); }; return wait({ ok: true, rows: [
      { ts: ag(0.2), no: "IK-261113-2210HNN", kind: "更新", text: "状態：内容確認中 → 会員施設の確認\n会員施設の確認：会員の病院・施設（見本内科クリニック）", staff: "中嶋", actor: "中嶋", area: "案件" },
      { ts: ag(1), no: "IKK-DEMO-0001", kind: "入金を確認した（登録完了のメールを送信）", text: "事業所会員 申込書\n見本デイサービス 見本 花子", staff: "", actor: "見本 担当", area: "電子契約" },
      { ts: ag(3), no: "", kind: "提携先の登録・変更", text: "登録：見本コンサルティング株式会社", staff: "", actor: "中嶋", area: "設定" },
      { ts: ag(5), no: "IKT-261101-1000TKY", kind: "受付", text: "医療介護支援会：提携・協業の申し込み\n見本エネルギー株式会社 見本 三郎", staff: "", actor: "サイト", area: "受付" },
      { ts: ag(6), no: "", kind: "ログイン", text: "管理画面にログインしました", staff: "", actor: "", area: "ログイン" },
      { ts: ag(30), no: "IKK-DEMO-0001", kind: "相手が承認した（締結）", text: "事業所会員 申込書\n見本デイサービス 見本 花子", staff: "", actor: "相手", area: "電子契約" }] }); }
    if (action === "admin.forward") return wait({ ok: true, fwd: JSON.stringify([{ ts: new Date().toISOString(), name: d.partner }]) });
    if (action === "admin.staffSet") return wait({ ok: true, staff: d.list });
    if (action === "admin.caseSet" || action === "admin.report" || action === "admin.routeSet") return wait({ ok: true, routes: d.rows ? (function () { var o = {}; d.rows.forEach(function (r) { o[r.field] = r.partners; }); return o; })() : null });
    if (action === "admin.history") return wait({ ok: true, rows: [{ ts: new Date().toISOString(), kind: "受付", text: "サイトから受付", staff: "" }] });
    if (action === "client.pinv") return d.t ? wait({ ok: true, name: "見本ケア株式会社 ご担当者様", email: "care@example.jp" }) : Promise.reject(new Error("このリンクは使えません"));
    if (action === "client.pinvSubmit") { var rr = d.row || {}; if (!rr.name || !rr.a || !rr.b) return Promise.reject(new Error("名前と分類を入れてください")); rr.state = "確認待ち"; rr.by = "見本 担当"; PTL.push(rr); savePt(PTL); return wait({ ok: true }); }
    if (action === "client.apply") {
      var kj = d.type === "kojin", tp = tplOf(kj ? "kojin" : "kaiin");
      var oo = { id: "IKK-DEMO-" + (1001 + list.length), token: "demo" + Date.now(), template: tp.key, title: kj ? tp.title : memberTitle(d.type), party_name: d.name, party_company: kj ? "" : d.org, party_email: d.email, status: "送付済み", created: new Date().toISOString(), draft: "", fields: tp.fields.slice(), required: tp.required, requireId: tp.requireId, prefill: kj ? { name: d.name, address: d.address, phone: d.phone } : { company: d.org, address: d.address, rep: d.rep, name: d.name, phone: d.phone }, body: buildBody(tp.key, kj ? null : { type: d.type, pay: d.pay, sites: d.sites, staff: d.staff, referrer: d.referrer, founder: true }, "", kj ? d.name : d.org) };
      list.unshift(oo); store(list); return wait({ ok: true, token: oo.token });
    }
    if (action === "admin.resend") return wait({ ok: true });
    if (action === "admin.stop") { list.forEach(function (x) { if (x.id === d.id) x.stopped = new Date().toISOString(); }); store(list); return wait({ ok: true }); }
    if (action === "admin.paid") { list.forEach(function (x) { if (x.id === d.id) x.paid = new Date().toISOString(); }); store(list); return wait({ ok: true }); }
    if (action === "admin.get") { var g0 = list.filter(function (x) { return x.id === d.id; })[0]; if (!g0) return Promise.reject(new Error("見つかりません")); return wait({ ok: true, contract: { id: g0.id, template: g0.template, title: g0.title, draft: g0.draft === "yes", status: g0.status, party: { name: g0.party_name, company: g0.party_company, email: g0.party_email }, cond: g0.cond || null, note: g0.note || "", fields: g0.fields || [], prefill: g0.prefill || {}, requireId: !!g0.requireId, case_no: g0.case_no || "", feedback: g0.feedback || null } }); }
    if (action === "admin.finalize") { list.forEach(function (x) { if (x.id === d.id) { x.draft = ""; x.viewed = ""; x.status = "送付済み"; } }); store(list); return wait({ ok: true }); }
    if (action === "admin.cancel") { list.forEach(function (x) { if (x.id === d.id) x.status = "取り消し"; }); store(list); return wait({ ok: true }); }
    if (action === "admin.pdf" || action === "client.pdf") return Promise.reject(new Error("お試し表示では、契約書のPDFは作られません"));
    var c = list.filter(function (x) { return x.token === d.token; })[0] || sample();
    if (c.status === "取り消し") return Promise.reject(new Error("この契約書は取り消されました。"));
    if (action === "client.otp") return wait({ ok: true, demoCode: "123456" });
    if (action === "client.verify") return String(d.code) === "123456" ? wait({ ok: true, sess: "demo" }) : Promise.reject(new Error("認証コードが違います（お試し表示では 123456 です）。"));
    if (action === "client.get") {
      var t2 = tplOf(c.template) || tplOf("kaiin");
      if (d.sess !== "demo") return wait({ ok: true, needOtp: true, contract: { id: c.id, title: c.title, party_name: c.party_name, party_company: c.party_company, email: c.party_email.split("@")[0].slice(0, 2) + "***@" + c.party_email.split("@")[1], issuer: ISSUER } });
      return wait({ ok: true, contract: { id: c.id, title: c.title, status: c.status, draft: c.draft === "yes", feedback: c.feedback || null, party_name: c.party_name, party_company: c.party_company, body: c.body, fields: c.fields.map(function (k) { return { key: k, label: fieldLabel(t2, k), type: FIELDS[k].type, ac: FIELDS[k].ac || "", required: c.required.indexOf(k) >= 0, value: (c.prefill || {})[k] || "" }; }), requireId: !!c.requireId, adult: !!t2.adult, seal: t2.seal, issuer: ISSUER, signed: c.status === "締結済み" } });
    }
    if (action === "client.feedback") { if (d.res === "fix" && !String(d.comment || "").trim()) return Promise.reject(new Error("直してほしいところを書いてください")); var fb = { res: d.res, comment: d.comment || "", ts: new Date().toISOString() }; list.forEach(function (x) { if (x.token === d.token) { x.feedback = fb; x.viewed = x.viewed || fb.ts; } }); store(list); return wait({ ok: true, feedback: fb }); }
    if (action === "client.sign") { list.forEach(function (x) { if (x.token === d.token) { x.status = "締結済み"; x.signed = new Date().toISOString(); } }); store(list); return wait({ ok: true, demo: true }); }
    return Promise.reject(new Error("不明な操作です"));
  }
  window.keiyakuApi = function (action, data) { return DEMO ? demo(action, data) : real(action, data); };
})();
