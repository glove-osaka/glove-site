#!/usr/bin/env python3
"""地域ページ（area/<slug>.html）を作る。area/toyonaka.html を型に使う。
内容はすべて自治体・府県の公式ページで確かめた事実だけを書く（2026年12月15日確認）。
使い方：python3 -W ignore tools/mkarea.py のあと、実際の事例の欄を付け直すため python3 -W ignore tools/mkcase.py を実行する"""
import re, os, html, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
E = lambda s: html.escape(str(s), quote=True)
PREF = {'osaka-fu': '大阪府', 'hyogo-ken': '兵庫県', 'nara-ken': '奈良県', 'shiga-ken': '滋賀県'}
S_OSAKA = ('https://www.pref.osaka.lg.jp/o130160/jumachi/osaka_akiya/soudan1.html', '大阪府「市町村の相談窓口」（空家）')
S_HYOGO = ('https://web.pref.hyogo.lg.jp/ks26/documents/06_tayorou.pdf', '兵庫県「空き家を何とかしたい。頼ろう。」（相談窓口一覧）')
S_HYOGO_M = ('https://web.pref.hyogo.lg.jp/ks26/machi-saisei/sato-akiya/documents/r8shityoutanntoumadoguti.pdf', '兵庫県「市町空き家担当窓口」（令和8年3月31日時点）')
HYOGO_AKIYA = '兵庫県全域の空き家の無料総合相談窓口として「ひょうご空き家対策フォーラム」（078-325-1021、平日9時〜17時）があります。'

def ul(xs): return '<ul class="dots">' + ''.join('<li>%s</li>' % x for x in xs) + '</ul>'

C = [
 dict(slug='kadoma', name='門真市', pref='osaka-fu',
  desc='門真市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。門真市の粗大ごみの申込み（1回5点まで）と、引越しなどで6点以上出す「臨時ごみ」の出し方も紹介します。',
  point=['門真市の粗大ごみは、1回に申し込めるのが5点までです。引越しなどで1回に6点以上出す場合は「臨時ごみ」の扱いになり、インターネットでは申し込めず、電話での申込みになります。',
         '申込みは収集日の3か月前から2日前まで（土日を除く）で、1日の収集件数に上限があります。退去や売却の日程が決まったら、早めに予約しておくと安心です。'],
  gomi=['粗大ごみ受付センター（06-6292-7030 または 072-884-7030）で受け付けています', 'インターネット受付もありますが、初めて申し込む方や、前回から氏名・住所・電話番号が変わった方は電話での申込みが必要です', '処理券（300円・600円）を購入して貼り、収集日の朝9時までに出します'],
  many=['1回に6点以上出す場合や引越しのときは「臨時ごみ」として粗大ごみ受付センターへ電話で申し込みます', '申込み（変更・追加も同様）は、収集日の3か月前から2日前まで（土日を除く）'],
  akiya='大阪府の「市町村の相談窓口」によると、門真市では、所有している空家についてはまちづくり部都市政策課（06-6902-6238）、老朽化による損壊・倒壊のおそれがあるものはまちづくり部建築指導課（06-6902-6341）が相談を受け付けています。',
  src=[('https://www.city.kadoma.osaka.jp/kurashi/gomi/9/5/22406.html', '門真市「粗大ごみの電話申込みについて」'), ('https://www.sodai.city.kadoma.osaka.jp/eco/view/kadoma/top.html', '門真市「粗大ごみインターネット受付」'), S_OSAKA],
  near=['moriguchi', 'daito', 'neyagawa', 'osaka-shi']),
 dict(slug='izumi', name='和泉市', pref='osaka-fu',
  desc='和泉市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。和泉市の粗大ごみの申込み（通話無料の受付センター・1回6点まで）と、引越しなどで多く出るごみの出し方も紹介します。',
  point=['和泉市の粗大ごみは、1回につき6点までの申込制です。手数料は品物や大きさで300円〜1,500円の5段階に分かれ、300円の処理券を必要な枚数だけ貼って出します。',
         '申込みの日時によっては収集日まで時間がかかることがあるため、退去や売却の日程に合わせて早めに申し込みます。量が多い場合は、市の収集と片付け業者の使い分けをご提案します。'],
  gomi=['粗大ごみ受付センター（0800-300-5374・通話無料、携帯電話などからは0725-45-3570）。受付は月〜金曜の9時〜15時（祝日・年末年始を除く）', 'インターネットからも申し込めます', '手数料は300円・600円・900円・1,200円・1,500円の5段階。収集日の朝6時までに出します（立ち会いは不要）'],
  many=['市の広報（2021年3月号）では、引越しや大掃除などに伴う臨時的なごみ・多量のごみは、地域の収集業者に直接申し込むよう案内されています', '車で泉北クリーンセンターへ直接運ぶ方法もあります（事前に申請書が必要）'],
  akiya='大阪府の「市町村の相談窓口」によると、和泉市では、空家に関することは都市デザイン部建築住宅室（0725-99-8190）が相談を受け付けています。',
  src=[('https://www.city.osaka-izumi.lg.jp/kakukano/sangyoubu/seikatukan/gyoumu/sodaigomi/sk_sodai.html', '和泉市「粗大ごみ収集（有料収集）」'), ('https://www.city.osaka-izumi.lg.jp/material/files/group/10/kohoizumi21-03.pdf', '和泉市「広報いずみ」2021年3月号'), S_OSAKA],
  near=['sakai', 'kishiwada', 'izumiotsu', 'takaishi']),
 dict(slug='habikino', name='羽曳野市', pref='osaka-fu',
  desc='羽曳野市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。引越し・片付けで出た「臨時収集ごみ」の申込先や、柏羽藤クリーンセンターへの持ち込みも紹介します。',
  point=['羽曳野市では、引越し・大掃除・片付けなどで出たごみは「臨時収集ごみ（有料）」として、羽曳野市環境衛生事業協同組合が受け付けています。',
         '「もえる大きなごみ」は2か月に1回（奇数月）の収集日が地域ごとに決まっています。片付けの日程と収集日が合わないときは、臨時収集や持ち込み、片付け業者の利用を組み合わせます。'],
  gomi=['「もえる大きなごみ」は2か月に1回（奇数月）、地域ごとに決まった日に収集されます（収集日は市の「ごみの収集日程」で確認できます）'],
  many=['引越し・大掃除・片付けなどで出たごみ：羽曳野市環境衛生事業協同組合（0120-01-9953 または 072-955-5255）へ申し込みます（有料）', '柏羽藤クリーンセンター（柏原市円明町666）へ直接運ぶこともでき、市の案内では処分料金は10キログラムあたり150円です'],
  akiya='大阪府の「市町村の相談窓口」によると、羽曳野市では、都市開発部建築住宅課住宅政策推進室（072-947-3705）が空家の相談窓口になっています。',
  src=[('https://www.city.habikino.lg.jp/material/files/group/90/251236.pdf', '羽曳野市「広報はびきの」2025年12月号（臨時収集ごみ）'), ('https://www.city.habikino.lg.jp/soshiki/shiminjinken/kankyouhozen/seikan_eisei_gomi/17537.html', '羽曳野市「段ボールごみの出し方について」（一度に大量に出す場合）'), ('https://www.city.habikino.lg.jp/soshiki/shiminjinken/kankyouhozen/seikan_eisei_gomi/864.html', '羽曳野市「ごみの収集日程について」'), S_OSAKA],
  near=['fujiidera', 'matsubara', 'tondabayashi', 'osakasayama']),
 dict(slug='ashiya', name='芦屋市', pref='hyogo-ken',
  desc='芦屋市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。芦屋市の粗大ごみ予約と、引越しなどで出る「一時多量ごみ」の申込み・立ち会いの条件も紹介します。',
  point=['芦屋市の「一時多量ごみ」（引越しなどで一時的に多く出るごみ）は、収集車が通り抜けられる場所までごみを出し、立ち会うことが条件です。市は家の中からの運び出しは行っていません。',
         '家から出せない場合は、シルバー人材センター（0797-32-1414）などに運び出しを頼むか、市の許可業者に家の中からの収集を依頼する方法が案内されています。高齢のご家族だけでは難しいときは、運び出しから手配します。'],
  gomi=['粗大ごみ予約センター（0797-22-2166）。受付は祝日を含む月〜金曜の9時〜16時。収集希望日当日の受付はできません', '処理券は1枚300円。収集日の朝8時30分までに、予約時に決めた場所（敷地の外）に出します', '引越しシーズンなどは予約から収集まで日数がかかるため、早めの申込みが案内されています'],
  many=['「一時多量ごみ」は収集事業課（0797-22-2155）へ、収集希望日の前業務日までに電話で予約します（有料）', '環境処理センターへ直接持ち込むこともできます（予約0797-32-5375。10kgまで無料、10kgを超え100kgまで1,080円、以降100kgごとに1,080円）'],
  akiya=HYOGO_AKIYA + '兵庫県の「市町空き家担当窓口」の一覧では、芦屋市の担当は都市政策部都市戦略室建築住宅課とされています。',
  src=[('https://www.city.ashiya.lg.jp/kankyoushori/sodai.html', '芦屋市「粗大ごみ収集までの流れ」'), ('https://www.city.ashiya.lg.jp/kankyoushori/taryougomi.html', '芦屋市「引っ越しごみ等の一時多量ごみや植木剪定ごみ（有料）」'), ('https://www.city.ashiya.lg.jp/info/kankyoushori/moving-gomi.html', '芦屋市「引越しなどで多量にごみがある場合」'), ('https://www.city.ashiya.lg.jp/kankyoushori/mochikomi/index.html', '芦屋市「ごみの直接持ち込みについて（予約制）」'), S_HYOGO, S_HYOGO_M],
  near=['kobe-shi', 'nishinomiya', 'amagasaki']),
 dict(slug='itami', name='伊丹市', pref='hyogo-ken',
  desc='伊丹市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。伊丹市の粗大ごみ（1回5点まで・24時間ネット受付）と、引越しの「臨時ごみ」、豊中市伊丹市クリーンランドへの持ち込みも紹介します。',
  point=['伊丹市の粗大ごみは1回の申込みで5点までです。収集員は建物の中に入れないため、建物の外の収集車が横づけできる場所まで出す必要があります。一時に多量に出る場合や運び出しが難しい場合は、粗大ごみ受付センターへの相談が案内されています。',
         'ごみは、豊中市と伊丹市が共同で運営する「豊中市伊丹市クリーンランド」へ持ち込むこともできます（有料・前日までに予約）。'],
  gomi=['粗大ごみ受付センター（072-769-5380）。受付は月〜金曜（祝日含む・年末年始除く）の8時30分〜17時30分', 'インターネットでの申込みは24時間365日受付', '1世帯1日1回、1回の申込みで5点まで。手数料は品目別の料金表で確認します'],
  many=['引越しなどで一時的に大量に出るごみは「臨時ごみ」になります', '豊中市伊丹市クリーンランドへの持ち込み（有料・前日までに予約。予約専用電話072-782-3641）'],
  akiya=HYOGO_AKIYA,
  src=[('https://www.city.itami.lg.jp/SOSIKI/SHIMIN/KANKYOC/GOMI_BUNBETU_DASIKATA/1470619330123.html', '伊丹市「粗大ごみの申込み方法について」'), ('https://www.city.itami.lg.jp/SOSIKI/SHIMIN/KANKYOC/GOMI_BUNBETU_DASIKATA/katei_gomi/38273.html', '伊丹市「燃やすごみの出し方」（臨時ごみ）'), ('https://www.city.itami.lg.jp/SOSIKI/SHIMIN/KANKYOC/GOMI_BUNBETU_DASIKATA/mochikomi/index.html', '伊丹市「豊中市伊丹市クリーンランド持ち込みについて」'), S_HYOGO],
  near=['amagasaki', 'nishinomiya', 'takarazuka', 'toyonaka']),
 dict(slug='takarazuka', name='宝塚市', pref='hyogo-ken',
  desc='宝塚市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。宝塚市の粗大ごみの予約（土日祝も電話受付）と、引越しで出た大量のごみの持ち込み・許可業者の使い方も紹介します。',
  point=['宝塚市では、一番長い部分が30センチメートルを超えるもの、または5キログラム以上のものが粗大ごみです。市による収集も持ち込みも予約数に上限があり、年末・お盆・祝日、3月の引越しシーズンは予約が集中します。',
         '引越しや大掃除で大量のごみを一度に処分するとき、2メートルを超える物や敷地から持ち出せない物は、市の一般廃棄物収集運搬許可業者が収集できることがあると案内されています。'],
  gomi=['予約・受付センター（0797-87-3363）。受付は9時〜17時、年末年始を除き土日祝も受付', 'インターネット予約は24時間365日', '市の収集は処理希望日の前日正午まで、持ち込みは前日の午後5時までに申込み'],
  many=['引越しなどで一時的に大量に出る場合は、電話で事前予約をしてクリーンセンターに持ち込めます（予約受付センター0797-87-3363）', '持ち込めない量・運び出せない物は、市の一般廃棄物収集運搬許可業者へ依頼します'],
  akiya=HYOGO_AKIYA + '兵庫県の「市町空き家担当窓口」の一覧では、宝塚市の担当は都市整備部住まいづくり推進課とされています。',
  src=[('https://www.city.takarazuka.hyogo.jp/cleancenter/household_garbage/1002040.html', '宝塚市「粗大ごみの収集・持ち込み方法」'), ('https://www.city.takarazuka.hyogo.jp/cleancenter/household_garbage/index.html', '宝塚市「ごみの分別・収集」'), ('https://www.city.takarazuka.hyogo.jp/faq/5000002/5000008/5000066/5001439.html', '宝塚市「引っ越しで出た大量のごみを持ち込みたいのですが」'), S_HYOGO, S_HYOGO_M],
  near=['nishinomiya', 'itami', 'ikeda', 'kawanishi']),
 dict(slug='ikoma', name='生駒市', pref='nara-ken', gomi_label='大型ごみ（粗大ごみ）',
  desc='生駒市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。生駒市の大型ごみ（月1回10点まで）の申込みと、清掃リレーセンターへの持ち込みも紹介します。',
  point=['生駒市では「粗大ごみ」ではなく「大型ごみ」と呼び、申込みによる収集です。1世帯につき月に1回、10点までで、収集日の指定はできません。家全体の片付けでは、市の収集だけでは期限に間に合わないことが多くなります。',
         'インターネットで申し込むには、初回だけ電話での登録が必要です。実家が空き家で遠方から手配する場合は、早めに電話登録を済ませておくと便利です。'],
  gomi=['大型ごみ受付センター（0743-85-5374）。受付は月〜土曜の8時〜16時（祝日・年末年始を除く）', 'インターネット受付は24時間（初回のみ電話での申込みが必要）', '月に1回10点まで。収集日の朝8時までに出します（立ち会いは不要）'],
  many=['生駒市清掃リレーセンター（生駒市東生駒1丁目583、0743-73-6807）へ直接持ち込めます。受付は月〜土曜（祝日・年末年始を除く）の9時〜11時15分、13時〜15時30分', 'トラックで大量に持ち込む場合は、事前に連絡するよう案内されています。有料のごみは指定袋に入れるか大型ごみ処理券を貼って持ち込みます'],
  akiya='',
  src=[('https://www.city.ikoma.lg.jp/0000001285.html', '生駒市「大型ごみ・燃えないごみ」'), ('https://www.city.ikoma.lg.jp/0000032031.html', '生駒市「大型ごみのインターネット受付」'), ('https://www.city.ikoma.lg.jp/cmsfiles/contents/0000001/1356/gaidobukku.pdf', '生駒市「ごみ減量ガイドブック」（持ち込み）')],
  near=['nara-shi', 'yamatokoriyama', 'higashiosaka', 'shijonawate']),
 dict(slug='kashihara', name='橿原市', pref='nara-ken',
  desc='橿原市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。遺品整理や引越しで出た家庭ごみを自宅近くで収集する橿原市の「一時多量ごみ収集」（有料・予約制）も紹介します。',
  point=['橿原市には、引越し・遺品整理・大掃除などで一時的に多量に出た家庭ごみを、自宅の近くで収集する「一時多量ごみ収集」（有料・完全予約制）があります。収集希望日の2か月前から予約でき、当日は立ち会いが必要です。',
         '市は家の中から収集場所までの運び出しは行いません。遠方にお住まいで立ち会いが難しい場合は、代理人の立ち会い（委任状が必要）や、運び出しまで含めた片付けの手配をご提案します。'],
  gomi=['粗大ごみ（市指定ごみ袋の大に入らないもの）は、地区ごとの月1回の収集日の朝7時30分までに所定の場所に出します', 'リサイクル館かしはら（橿原市東竹田町1-1）へ直接持ち込むこともできます', '70歳以上の方のみの世帯などを対象に、粗大ごみの「リクエスト収集」（無料・要依頼。0744-28-5337）があります'],
  many=['一時多量ごみ収集：リサイクル館（資源循環課）0744-29-8086へ電話で予約します（収集希望日の2か月前から）', '可燃ごみ・不燃物・粗大ごみ・カン・ビン・古紙類・有害物が対象。家電リサイクル対象品などは収集できません', '代理人が立ち会う場合は、ごみを出す方からの委任状が必要です'],
  akiya='',
  src=[('https://www.city.kashihara.nara.jp/living_scene/gomi_risaikuru/2/15945.html', '橿原市「一時多量ごみ収集」'), ('https://www.city.kashihara.nara.jp/living_scene/gomi_risaikuru/1/6422.html', '橿原市「粗大ごみ」'), ('https://www.city.kashihara.nara.jp/kenko_fukushi/koreishafukushi_kaigo/12465.html', '橿原市「粗大ごみのリクエスト収集」')],
  near=['nara-shi', 'kashiba', 'yamatokoriyama', 'yamatotakada', 'sakurai', 'tenri']),
 dict(slug='yamatokoriyama', name='大和郡山市', pref='nara-ken',
  desc='大和郡山市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。大和郡山市の粗大ごみ（年3回）と、引越しなどの一時的多量ごみを清掃センターへ持ち込む方法・許可業者への依頼も紹介します。',
  point=['大和郡山市の粗大ごみの収集は年3回で、自治会ごとに収集日が決まっています。引越しなどの一時的多量ごみは市では収集しないため、清掃センターへの持ち込みか、市の許可を受けた一般廃棄物処理業者への依頼になります。',
         '清掃センターへ代理人が持ち込む場合は、排出者本人からの委任状などが必要で、代理人は原則として親族に限られます。排出者本人が亡くなっている場合は、清掃センターへ直接問い合わせるよう案内されています。遺品整理では、この点を最初に確認します。'],
  gomi=['粗大ごみは年3回、自治会ごとに決められた日に収集されます（収集日は各自治会長に確認）', '収集日当日の朝7時30分までに決められた集積場所へ出します'],
  many=['清掃センター（大和郡山市九条町11-2、0743-53-3463）へ持ち込めます。100キログラムまでは無料、超えると10キログラムにつき136円。搬入できる車両は全長5メートル以内', '許可業者に収集運搬を依頼する場合は「家庭ごみの受入依頼書」が必要です'],
  akiya='',
  src=[('https://www.city.yamatokoriyama.lg.jp/soshiki/cleancenter/gomi_recycle/26/1374.html', '大和郡山市「ごみの収集・分別」'), ('https://www.city.yamatokoriyama.lg.jp/soshiki/cleancenter/gomi_recycle/26/1391.html', '大和郡山市「清掃センターへの家庭ごみの持ち込みについて」'), ('https://www.city.yamatokoriyama.lg.jp/soshiki/cleancenter/gomi_recycle/25/1401.html', '大和郡山市「一般廃棄物収集運搬業及び処分業許可業者の連絡先」')],
  near=['nara-shi', 'ikoma', 'kashihara']),
 dict(slug='kashiba', name='香芝市', pref='nara-ken',
  desc='香芝市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。香芝市の粗大・不燃ごみのリクエスト収集（月1回6点まで）と、美濃園への自己搬入の手続きも紹介します。',
  point=['香芝市の粗大ごみ・燃えないごみは「リクエスト受付センター」への申込制で、1世帯につき月1回、合計6点までです。収集日の月を申込月として扱うため、月の後半に申し込むときは注意が必要です。',
         '引越しを予定している場合、引越し日以降の収集は案内できないとされています。家の明け渡しが決まったら、早めに申し込むか、美濃園への自己搬入・片付け業者の利用を組み合わせます。'],
  gomi=['リクエスト受付センター（0745-77-1199）。受付は9時〜16時（土日・祝日・年末年始を除く）', '1世帯につき月1回、合計6点まで'],
  many=['多量のごみは、焼却場の美濃園（香芝市尼寺615）へ持ち込めます。事前に香芝市役所1階の廃棄物対策課簡易窓口で「自己搬入廃棄物搬入指示・証明書」の発行を受けます', '搬入は月〜金曜の13時30分〜16時30分。100kgまでは無料、100kgを超えると10kgごとに123円'],
  akiya='',
  src=[('https://www.city.kashiba.lg.jp/soshiki/13/6193.html', '香芝市「粗大・不燃ごみの収集について」'), ('https://www.city.kashiba.lg.jp/soshiki/13/5043.html', '香芝市「家庭用ごみ自己搬入の申請方法について」')],
  near=['kashihara', 'yamatotakada', 'yamatokoriyama', 'nara-shi']),
 dict(slug='kusatsu', name='草津市', pref='shiga-ken',
  desc='草津市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。草津市の粗大ごみ（収集日の7日前までに予約）とクリーンセンターへの持ち込み、空き家の相談窓口も紹介します。',
  point=['草津市では、縦・横・高さのいずれかが50センチメートルを超えるもの、または10キログラムを超えるものが粗大ごみです。収集は地区ごとに月2回で、収集日の7日前までに予約が必要です。7日前を過ぎると追加の申込みはできません。',
         '一時的に出るごみを、市の一般廃棄物収集運搬許可業者に依頼して収集運搬してもらう「ごみ出しの特例制度」もあります（「家庭廃棄物確認依頼書」の提出が必要）。'],
  gomi=['粗大ごみコールセンター（077-561-2300）。受付は平日8時30分〜17時15分', '草津市LINE公式アカウントからも予約できます（2026年9月1日から）', '手数料は、3辺の合計が2.5メートル以下800円、2.5メートル超1,500円。収集日の朝8時までに出します（立ち会い不要）'],
  many=['クリーンセンター（草津市馬場町1200番地25）への持ち込みは予約制です（電話077-516-4030、LINE・インターネットでも予約可）', '持ち込みの手数料は、1回200kg未満なら10kgあたり110円、200kg以上なら10kgあたり210円'],
  akiya='滋賀県の「県内の空き家相談窓口」によると、草津市では建築政策課（077-561-1502）が空き家全般の相談を受け付けています。また「草津市空き家情報バンク」もあります。',
  src=[('https://www.city.kusatsu.shiga.jp/kurashi/gomirecycle/gominodashikata/sodaimoshikomi.html', '草津市「粗大ごみの出し方」'), ('https://www.city.kusatsu.shiga.jp/kurashi/gomirecycle/gominodashikata/gaikokugohyoki.files/dashikata_JPN.pdf', '草津市「草津市のごみの出し方」'), ('https://www.city.kusatsu.shiga.jp/kurashi/gomirecycle/gominodashikata/gomidashishien.html', '草津市「ごみ出しの特例制度について」'), ('https://www.pref.shiga.lg.jp/rc00/760.html', '滋賀県「県内の空き家相談窓口」')],
  near=['otsu-shi', 'moriyama', 'ritto', 'hikone']),
 dict(slug='kakogawa', name='加古川市', pref='hyogo-ken',
  desc='加古川市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。加古川市の粗大ごみ戸別有料収集（1回5点まで・長さで300円〜900円）と、エコクリーンピアはりまへの持ち込みも紹介します。',
  point=['加古川市の粗大ごみは、自宅敷地内の道路沿いなどで集める戸別有料収集です。一度に出せるのは収集日1日につき1世帯1回、5点までです。家全体の片付けでは、市の収集だけで終えるには何回にも分けて申し込む必要があります。',
         '手数料は一番長い辺の長さで決まり、市の条例では1点300円（90センチメートル未満）、600円、900円（180センチメートル超）です。申し込む前に長さを測り、収集希望日を2つか3つ用意しておくと手続きが早く進みます。'],
  gomi=['粗大ごみ受付センター（079-426-5374）。受付は月〜金曜（祝日を含む）の9時〜17時。インターネット・ファックス（079-421-3553）でも申し込めます', '収集日1日につき1世帯1回、5点まで。処理券は1枚300円', '収集日の朝8時までに、予約で決めた場所に処理券を貼って出します（立ち会いは不要）'],
  many=['エコクリーンピアはりま（079-448-5260）へ直接持ち込めます。受入れは月〜土曜（祝日を含む）の8時30分〜16時', '45リットルの袋に入らないものは、分解して小さくする・戸別有料収集を申し込む・直接搬入する、のいずれかで処分します'],
  akiya=HYOGO_AKIYA,
  src=[('https://www.city.kakogawa.lg.jp/soshikikarasagasu/kankyobu/kankyodaiichika/sodai/1480576362267.html', '加古川市「粗大ごみ戸別有料収集」'), ('https://www.city.kakogawa.lg.jp/section/reiki_int/reiki_honbun/k312RG00000453.html', '加古川市「廃棄物の処理及び清掃に関する条例」'), ('https://www.city.kakogawa.lg.jp/material/files/group/92/kankyo2.pdf', '加古川市「ごみ・資源物収集日程表」'), ('https://www.city.kakogawa.lg.jp/soshikikarasagasu/kankyobu/kankyodaiichika/gominodashikata_shushu/1413371559837.html', '加古川市「「資源物」と「ごみ」の出し方」'), S_HYOGO],
  near=['himeji', 'akashi', 'kobe-shi']),
 dict(slug='kawanishi', name='川西市', pref='hyogo-ken', gomi_label='大型ごみ（粗大ごみ）',
  desc='川西市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。川西市の大型ごみ（1回5点まで）と、引越しで使える「臨時ごみ」（2トン車1台分12,000円）、国崎クリーンセンターへの持ち込みも紹介します。',
  point=['川西市では、一番長い辺が40センチメートル以上のごみを「大型ごみ」として、予約のうえ有料で収集しています。1回の収集で5点までで、収集員は敷地の中に入れないため、2トン車が横付けできる道路に面した場所まで出す必要があります。',
         '6点以上をまとめて出したいときは「臨時ごみ」を使えます。2トンダンプ車1台分につき12,000円で、収集当日は依頼した方（本人または親族など）の立ち会いと、現金での支払いが必要です。遠方にお住まいで立ち会えないときは、日程の調整から一緒に考えます。'],
  gomi=['大型ごみ受付窓口（072-764-5379）。受付は月〜金曜（祝日を含む）の8時30分〜16時。インターネット・ファックスでも予約できます', '収集希望日の1か月前から予約でき、変更・キャンセルは収集の4営業日前の16時まで', '1回の収集で5点まで。予約後に大型ごみ処理券を購入して貼ります'],
  many=['臨時ごみ（有料・予約制）：電話のみで受付。毎月1日から翌月末までの予約ができ、収集は月〜金曜（祝日可）の午後', '国崎クリーンセンターへ直接搬入もできます（有料・事前予約が必要。072-744-7280）', '家の中から運び出せない場合は、川西市シルバー人材センター（072-758-6234）がごみ出しを行っています（有料）'],
  akiya=HYOGO_AKIYA,
  src=[('https://www.city.kawanishi.hyogo.jp/kurashi/gomi_kankyo/gomi/1001346/1001350.html', '川西市「大型ごみの予約から収集までの流れ」'), ('https://www.city.kawanishi.hyogo.jp/faq/1004844/1004845/1009992.html', '川西市「大型ごみはどうやって出せばいいんですか？」'), ('https://www.city.kawanishi.hyogo.jp/kurashi/gomi_kankyo/gomi/1001353.html', '川西市「臨時ごみ（有料・予約制）」'), ('https://www.city.kawanishi.hyogo.jp/kurashi/gomi_kankyo/gomi/1001346/1001351.html', '川西市「大型ごみのその他の排出方法について」'), S_HYOGO],
  near=['ikeda', 'itami', 'takarazuka', 'toyono']),
 dict(slug='sanda', name='三田市', pref='hyogo-ken',
  desc='三田市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。三田市の粗大ごみ収集（電話予約・立ち会いが必要）と、クリーンセンターへの持ち込み（10キログラムごとに90円）も紹介します。',
  point=['三田市の粗大ごみは、指定袋に入らない大きさのものが対象で、電話で申し込むと家まで収集に来ます。収集の際は立ち会いが必要で、収集車が入れるところ（自宅の駐車スペースなど）まで出しておきます。',
         '市のページでは、粗大ごみの収集は予約が多く、2週間程度待つ状況と案内されています。退去や売却の日程が決まっている場合は、早めの予約か、クリーンセンターへの持ち込み・片付け業者の利用を組み合わせます。'],
  gomi=['粗大ごみ受付（079-559-1212）。受付は月〜土曜（祝日を含む）の8時45分〜16時30分', '手数料は品目ごとに決まっています', '収集の際は立ち会いが必要です'],
  many=['クリーンセンターへ直接持ち込めます（有料・前日までに予約。予約は079-559-1212）', '持ち込みの手数料は10キログラムまでごとに90円です'],
  akiya=HYOGO_AKIYA,
  src=[('https://www.city.sanda.lg.jp/soshiki/43/gyomu/gomi/katei_gomi/bunbetsu/272.html', '三田市「粗大ごみの出し方」'), ('https://www.city.sanda.lg.jp/soshiki/43/gyomu/gomi/katei_gomi/bunbetsu/275.html', '三田市「ごみの出し方・分別方法」'), ('https://www.city.sanda.lg.jp/material/files/group/44/5-49-50-yasikicyou-nenkan-r7.pdf', '三田市「家庭ごみカレンダー」（持ち込み手数料）'), S_HYOGO],
  near=['kobe-shi', 'takarazuka', 'nishinomiya']),
 dict(slug='tenri', name='天理市', pref='nara-ken',
  desc='天理市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。天理市の粗大ごみ「リクエスト収集」と、引越しなどの一時多量ごみの持ち込み予約（前日まで）も紹介します。',
  point=['天理市の粗大ごみは、電話で申し込む「リクエスト収集」か、自分で持ち込む方法のどちらかです。単体で45リットルの袋に入らないもの、袋が重さで破れてしまうものが粗大ごみになります。',
         '引越しなどで出る「一時多量ごみ」は市では収集しておらず、持ち込みを利用するよう案内されています。持ち込みは事前予約制で、搬入する前日までに予約が必要です（当日予約はできません）。'],
  gomi=['リクエスト収集の申込み：0743-85-7555（平日のみ・9時〜17時）'],
  many=['一時多量ごみ（引越し等で出るごみ）は持ち込みを利用します', '持ち込み予約：インターネット、または持ち込み受付専用ダイヤル（0743-85-4890、平日のみ9時〜16時45分）。搬入希望日の前日までに予約し、当日は免許証などを持参します'],
  akiya='',
  src=[('https://www.city.tenri.nara.jp/kakuka/kankyoukeizaibu/kankyou_cleancenter_gyoumuka/situmon/1403502859033.html', '天理市「粗大ごみの出し方を教えてください。」'), ('https://www.city.tenri.nara.jp/kakuka/kankyoukeizaibu/kankyou_cleancenter_gyoumuka/situmon/1403486295689.html', '天理市「ごみの持ち込み方法を教えてください。」'), ('https://www.city.tenri.nara.jp/material/files/group/57/pamphlet-jap.pdf', '天理市「資源を大切にして正しく分別をしましょう！」'), ('https://city.tenri.nara.jp/material/files/group/57/yoyaku.pdf', '天理市「ごみの持ち込み予約について」')],
  near=['nara-shi', 'yamatokoriyama', 'kashihara', 'sakurai']),
 dict(slug='yamatotakada', name='大和高田市', pref='nara-ken',
  desc='大和高田市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。大和高田市の粗大ごみ（月1回5点まで・処理券1枚300円）と、遺品整理などの一時的多量ごみの出し方も紹介します。',
  point=['大和高田市の粗大ごみは、月1回5点まで（タンスや自転車など大きな物ばかりの場合は3点まで）の申込制です。申し込んだ後の追加や変更はできません。家全体の片付けでは、市の収集だけでは何か月もかかることになります。',
         '引越し・大掃除・家の片付け・遺品整理などで一時的に出る多量のごみは、市では収集できません。自分でクリーンセンターへ持ち込むか、市の許可を受けた一般廃棄物収集運搬業者に依頼します。'],
  gomi=['美化推進課（0745-53-5383）へ電話で申し込みます。受付は9時〜15時30分（土日・年末年始を除く）', '月1回5点まで（大きな物ばかりの場合は3点まで）', '粗大ごみ処理券（1枚300円）の必要枚数を確認して購入し、名前を書いて貼り、収集日に指定の場所に出します'],
  many=['一時的多量ごみは、クリーンセンターへの持ち込みか、市の許可業者への依頼になります', '持ち込みの際は、指定ごみ袋や粗大ごみ処理券は使いません（使っても返金されません）', '奈良県一般廃棄物事業協同組合でも相談を受け付けています'],
  akiya='',
  src=[('https://www.city.yamatotakada.nara.jp/soshikikarasagasu/cleancenter/gomi_kankyo_pet/5/1404.html', '大和高田市「粗大ごみの収集」'), ('https://www.city.yamatotakada.nara.jp/soshikikarasagasu/cleancenter/gomi_kankyo_pet/5/1400.html', '大和高田市「ごみの出し方」'), ('https://www.city.yamatotakada.nara.jp/soshikikarasagasu/cleancenter/gomi_kankyo_pet/5/1407.html', '大和高田市「引越し・大掃除・遺品整理等などによる一時的多量ごみ」')],
  near=['kashihara', 'kashiba', 'yamatokoriyama']),
 dict(slug='sakurai', name='桜井市', pref='nara-ken',
  desc='桜井市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。桜井市の粗大ごみ電話リクエスト（2か月に1回・4点以内）と、引越しなどの一時多量ごみの持ち込み（10キログラムにつき160円）も紹介します。',
  point=['桜井市の粗大ごみは電話リクエストによる個別収集で、1回4点以内、2か月に1回の申込みです。家全体の片付けを市の収集だけで進めるのは、現実的には難しくなります。',
         '引越しなどの一時多量ごみは、原則として自分でごみ処理施設へ持ち込み、持ち込めない場合は市の許可業者に委託するよう案内されています。'],
  gomi=['ごみ110番（0744-46-3030）へ電話で申し込みます', '1回4点以内、2か月に1回の申込み', '粗大ごみ収集利用券（100円・200円・300円）を品目ごとの料金分貼って出します'],
  many=['自分で持ち込める日時：月〜金曜の8時40分〜11時30分、13時〜16時', '指定袋・粗大ごみ収集利用券を使って持ち込む場合はほかに料金はかからず、使わない場合は10キログラムにつき160円', '自分で持ち込めない場合は、市の一般廃棄物運搬許可業者に委託します'],
  akiya='',
  src=[('https://www.city.sakurai.lg.jp/sosiki/kankyoubu/gominowakekatadashikata/1394007456923.html', '桜井市「ごみの出し方」'), ('https://www.city.sakurai.lg.jp/sosiki/kankyoubu/gominowakekatadashikata/1394008168107.html', '桜井市「粗大ごみ処理手数料表」'), ('https://www.city.sakurai.lg.jp/sosiki/kankyoubu/gominowakekatadashikata/1394064973459.html', '桜井市「臨時ごみ・その他ごみの出し方」')],
  near=['kashihara', 'tenri', 'nara-shi']),
 dict(slug='moriyama', name='守山市', pref='shiga-ken',
  desc='守山市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。守山市の粗大ごみ戸別収集（電話・LINEで予約）と、環境センターへの持ち込み、空き家の相談窓口も紹介します。',
  point=['守山市の粗大ごみは、予約制の戸別収集か、市のごみ処理施設（環境センター）への持ち込みの2通りです。出せる大きさは2メートル×1メートル×1メートルまでなので、申し込む前に幅・奥行き・高さを測っておきます。',
         '令和7年度から、守山市公式LINEで粗大ごみ戸別収集の申請ができるようになりました。遠方にお住まいのご家族が、実家の片付けの手配をする場合にも使いやすい方法です。'],
  gomi=['粗大ごみ受付センター（077-584-5286）。受付は8時30分〜17時（土日祝・年末年始を除く）', '収集日の2営業日前までに予約します。守山市公式LINEからも申請できます', '粗大ごみ処理券に氏名を書いて貼り、収集日の朝8時までに事前に決めた場所に出します'],
  many=['環境センターへ直接持ち込むこともできます', '量が多いときは、戸別収集と持ち込み、片付け業者の利用を組み合わせます'],
  akiya='滋賀県の「県内の空き家相談窓口」によると、守山市では、空き家の適正管理は建築課（077-582-1139）、空き家の利活用は企画政策課（077-582-1162）が相談を受け付けています。',
  src=[('https://www.city.moriyama.lg.jp/kurashitetsuzuki/gomi/1001605/1001613/1001639.html', '守山市「粗大ごみの戸別収集」'), ('https://www.city.moriyama.lg.jp/faq/kurashitetsuzuki/1007217/1007536.html', '守山市「粗大ごみの収集について知りたい」'), ('https://www.city.moriyama.lg.jp/kurashitetsuzuki/gomi/1001605/1001613/1011184.html', '守山市「LINEによる粗大ごみ戸別収集の受付」'), ('https://www.city.moriyama.lg.jp/_res/projects/default_project/_page_/001/011/483/bunnbetu.pdf', '守山市「ごみの分け方・出し方」'), ('https://www.pref.shiga.lg.jp/rc00/760.html', '滋賀県「県内の空き家相談窓口」')],
  near=['kusatsu', 'ritto', 'otsu-shi']),
 dict(slug='ritto', name='栗東市', pref='shiga-ken',
  desc='栗東市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。栗東市の粗大ごみ（指定ごみシールで月1回）と、引越しなどで多く出るごみの環境センターへの搬入も紹介します。',
  point=['栗東市の粗大ごみは、市指定のごみシールに氏名を書いて貼り、月1回の粗大ごみの収集日に集積場へ出します。概ね20キログラムを超えるもの・一人で運べないもの（タンス、ベッド、食器棚など）は「大型家具等用シール」、それ以外の指定袋に入らないものは「その他の粗大ごみ用シール」を使います。',
         '集積場まで運び出すのが難しい大きな家具が多いときや、収集日まで待てないときは、環境センターへの搬入や片付け業者の利用を組み合わせます。'],
  gomi=['月1回、粗大ごみの収集日に集積場へ出します（収集日はごみ収集カレンダーで確認します）', '大型家具等用シール（1枚500円）、その他の粗大ごみ用シール（1枚150円）', '収集日の当日、朝8時までに出します'],
  many=['引越しなどで多くのごみが出るときは、分別したごみを環境センターへ直接搬入できます', '家庭から出るごみの搬入手数料は10キログラムあたり100円。指定ごみ袋やシールを使ったごみの搬入では手数料はかかりません'],
  akiya='滋賀県の「県内の空き家相談窓口」によると、栗東市では住宅課（077-551-0347）が空き家全般の相談を受け付けています。',
  src=[('https://www.city.ritto.lg.jp/material/files/group/33/gominobunbetuguidebookR7.pdf', '栗東市「ごみの分別ガイドブック」（令和7年度）'), ('http://www.city.ritto.lg.jp/reiki/reiki_honbun/k010RG00000351.html', '栗東市「廃棄物の処理及び清掃に関する条例施行規則」'), ('https://www.city.ritto.lg.jp/material/files/group/33/gomisyorikihonkeikaku-honpen.pdf', '栗東市「一般廃棄物（ごみ）処理基本計画」'), ('https://www.city.ritto.lg.jp/soshiki/kankyokeizai/kankyo/kankyosenter/oshirase/7687.html', '栗東市「環境センターへのごみの自己搬入について」'), ('https://www.pref.shiga.lg.jp/rc00/760.html', '滋賀県「県内の空き家相談窓口」')],
  near=['kusatsu', 'moriyama', 'otsu-shi']),
 dict(slug='hikone', name='彦根市', pref='shiga-ken',
  desc='彦根市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。彦根市の粗大ごみ戸別収集（1回5点まで・LINEで24時間申込み）と、清掃センターへの持ち込み、空き家の相談窓口も紹介します。',
  point=['彦根市の粗大ごみは集積所には出せず、戸別収集か清掃センターへの持ち込みになります。戸別収集は1回5点までで、収集日はお住まいの小学校区で決まり、申し込みから1週間後以降の収集です。',
         '市の広報では、収集まで1週間から2週間程度かかるとされています。5点を超える場合は日を変えて申し込む必要があるため、家全体の片付けでは持ち込みや片付け業者の利用を組み合わせます。'],
  gomi=['電話（清掃センター 0749-22-2734）、または彦根市公式LINEで24時間申し込めます', '1回5点まで。収集日は小学校区ごとに決まり、時間指定はできません（立ち会いは不要）', '本受付の後に粗大ごみ処理券を購入して貼り、収集日の朝8時30分までに指定場所に出します'],
  many=['清掃センターへ直接持ち込むこともできます（粗大ごみの受入れは有料）', '量が多いときは、戸別収集と持ち込み、片付け業者の利用を組み合わせます'],
  akiya='滋賀県の「県内の空き家相談窓口」によると、彦根市では住宅課（0749-30-6123）が空き家全般の相談を受け付けています。',
  src=[('https://www.city.hikone.lg.jp/kakuka/seiso/gomibunbetu/3455.html', '彦根市「粗大ごみはご自宅まで収集にお伺いします」'), ('https://www.city.hikone.lg.jp/kakuka/seiso/gomibunbetu/11914.html', '彦根市「粗大ごみ・小型家電」'), ('https://www.city.hikone.lg.jp/material/files/group/1/202411_5.pdf', '彦根市「広報ひこね」2024年11月号'), ('https://www.pref.shiga.lg.jp/rc00/760.html', '滋賀県「県内の空き家相談窓口」')],
  near=['moriyama', 'kusatsu', 'otsu-shi']),
]

def names():
    n = {}
    for f in os.listdir('area'):
        if f.endswith('.html') and f != 'index.html':
            m = re.search(r'<li aria-current="page">([^<]+)</li>', open('area/' + f, encoding='utf-8').read())
            if m: n[f[:-5]] = m.group(1)
    for c in C: n[c['slug']] = c['name']
    return n

def make(c, N):
    t = open('area/toyonaka.html', encoding='utf-8').read()
    nm, sl, pf, pn = c['name'], c['slug'], c['pref'], PREF[c['pref']]
    a = t.find('<section class="art-sec" id="real-case">'); b = t.find('<section class="art-sec">', a)
    t = t[:a] + t[b:]
    a = t.find('<section class="art-sec"><h2>豊中市で実家じまいを進めるときのポイント</h2>'); b = t.find('<aside class="cta-in">')
    secs = '<section class="art-sec"><h2>%sで実家じまいを進めるときのポイント</h2>%s</section>' % (nm, ''.join('<p>%s</p>' % E(p) for p in c['point']))
    secs += '<section class="art-sec"><h2>%sの%sの出し方</h2>%s</section>' % (nm, c.get('gomi_label', '粗大ごみ'), ul([E(x) for x in c['gomi']]))
    secs += '<section class="art-sec"><h2>引越し・片付けで多量に出るとき（%s）</h2>%s<p>量が多いときや、家の中からの運び出しが難しいときは、市の収集と片付け業者の使い分けをご提案します。</p></section>' % (nm, ul([E(x) for x in c['many']]))
    if c['akiya']:
        secs += '<section class="art-sec"><h2>%sの空き家の相談先</h2><p>%s家じまい123では、見回り、片付け、売却・活用まで、実務面をまとめてお手伝いします。</p></section>' % (nm, E(c['akiya']))
    else:
        secs += '<section class="art-sec"><h2>%sで空き家になった実家のこと</h2><p>空き家の管理や売却の進め方は、<a href="../column/akiya-baikyaku-chintai-kanri.html">空き家は売却・賃貸・管理のどれがよいか</a>にまとめています。自治体の補助制度の探し方は<a href="../column/iejimai-hojokin.html">家じまいで利用できる補助金・助成金の探し方</a>をご覧ください。家じまい123では、見回り、片付け、売却・活用まで、実務面をまとめてお手伝いします。</p></section>' % nm
    nb = [x for x in c['near'] if x in N and os.path.exists('area/%s.html' % x) or any(x == d['slug'] for d in C)]
    secs += '<section class="art-sec"><h2>近くの地域</h2><p>' + '　'.join('<a href="%s.html">%sの家じまい</a>' % (x, N[x]) for x in nb if x in N) + '　<a href="%s.html">%sのページへ</a></p></section>' % (pf, pn)
    t = t[:a] + secs + t[b:]
    a = t.find('<section class="art-src">'); b = t.find('</section>', a) + len('</section>')
    src = '<section class="art-src"><h2>参考にした公的な情報</h2><ul>' + ''.join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (u, E(x)) for u, x in c['src']) + '</ul><p class="fine">2026年12月15日時点で確認した内容です。料金や受付方法は変わることがあります。最新の情報は各機関にご確認ください。</p></section>'
    t = t[:a] + src + t[b:]
    t = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + E(c['desc']), t, count=1)
    t = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + E(c['desc']), t, count=1)
    t = t.replace('<a href="../area/osaka-fu.html">大阪府</a>', '<a href="../area/%s.html">%s</a>' % (pf, pn))
    t = t.replace('"name": "大阪府", "item": "https://iejimai123.jp/area/osaka-fu.html"', '"name": "%s", "item": "https://iejimai123.jp/area/%s.html"' % (pn, pf))
    t = t.replace('toyonaka.html', sl + '.html').replace('豊中市', nm)
    assert '豊中' not in t and t.count('<h1>') == 1, sl
    open('area/%s.html' % sl, 'w', encoding='utf-8').write(t)
    return 'https://iejimai123.jp/area/%s.html' % sl

def links():
    for pf in PREF:
        f = 'area/%s.html' % pf; s = open(f, encoding='utf-8').read()
        add = ''.join('<a href="%s.html"><b>%s</b><span class="fine">粗大ごみ・引越しごみ・空き家の相談先</span></a>' % (c['slug'], c['name']) for c in C if c['pref'] == pf and ('href="%s.html"' % c['slug']) not in s)
        if add:
            i = s.find('<section class="art-sec"><h2>市ごとのご案内</h2>'); j = s.find('</div></section>', i)
            s = s[:j] + add + s[j:]; open(f, 'w', encoding='utf-8').write(s)
    f = 'area/index.html'; s = open(f, encoding='utf-8').read()
    for c in C:
        if 'href="%s.html"' % c['slug'] in s: continue
        anchor = {'osaka-fu': 'href="sakai.html">堺市</a>', 'hyogo-ken': 'href="kobe-shi.html"', 'nara-ken': 'href="nara-shi.html"', 'shiga-ken': 'href="otsu-shi.html"'}[c['pref']]
        i = s.find(anchor)
        if i < 0: print('no anchor', c['slug']); continue
        j = s.find('</p>', i)
        s = s[:j] + ' <a class="more" href="%s.html">%s</a>' % (c['slug'], c['name']) + s[j:]
    open(f, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    N = names(); us = [make(c, N) for c in C]; links()
    m = open('sitemap.xml', encoding='utf-8').read()
    for u in us:
        if u not in m: m = m.replace('</urlset>', '<url><loc>%s</loc><lastmod>2026-12-15</lastmod></url>\n</urlset>' % u)
    open('sitemap.xml', 'w', encoding='utf-8').write(m); print('\n'.join(us))
