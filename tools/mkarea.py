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
  near=['nara-shi', 'kashiba', 'yamatokoriyama']),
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
  near=['kashihara', 'yamatokoriyama', 'nara-shi']),
 dict(slug='kusatsu', name='草津市', pref='shiga-ken',
  desc='草津市の遺品整理・実家の片付け・空き家を、無料の窓口でまとめて相談できます。草津市の粗大ごみ（収集日の7日前までに予約）とクリーンセンターへの持ち込み、空き家の相談窓口も紹介します。',
  point=['草津市では、縦・横・高さのいずれかが50センチメートルを超えるもの、または10キログラムを超えるものが粗大ごみです。収集は地区ごとに月2回で、収集日の7日前までに予約が必要です。7日前を過ぎると追加の申込みはできません。',
         '一時的に出るごみを、市の一般廃棄物収集運搬許可業者に依頼して収集運搬してもらう「ごみ出しの特例制度」もあります（「家庭廃棄物確認依頼書」の提出が必要）。'],
  gomi=['粗大ごみコールセンター（077-561-2300）。受付は平日8時30分〜17時15分', '草津市LINE公式アカウントからも予約できます（2026年9月1日から）', '手数料は、3辺の合計が2.5メートル以下800円、2.5メートル超1,500円。収集日の朝8時までに出します（立ち会い不要）'],
  many=['クリーンセンター（草津市馬場町1200番地25）への持ち込みは予約制です（電話077-516-4030、LINE・インターネットでも予約可）', '持ち込みの手数料は、1回200kg未満なら10kgあたり110円、200kg以上なら10kgあたり210円'],
  akiya='滋賀県の「県内の空き家相談窓口」によると、草津市では建築政策課（077-561-1502）が空き家全般の相談を受け付けています。また「草津市空き家情報バンク」もあります。',
  src=[('https://www.city.kusatsu.shiga.jp/kurashi/gomirecycle/gominodashikata/sodaimoshikomi.html', '草津市「粗大ごみの出し方」'), ('https://www.city.kusatsu.shiga.jp/kurashi/gomirecycle/gominodashikata/gaikokugohyoki.files/dashikata_JPN.pdf', '草津市「草津市のごみの出し方」'), ('https://www.city.kusatsu.shiga.jp/kurashi/gomirecycle/gominodashikata/gomidashishien.html', '草津市「ごみ出しの特例制度について」'), ('https://www.pref.shiga.lg.jp/rc00/760.html', '滋賀県「県内の空き家相談窓口」')],
  near=['otsu-shi']),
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
