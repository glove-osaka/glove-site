<?php
/* 家じまい123：案内係「える」の会話窓口（第1期）
   ・POST {act:'chat', sid, page, kind, msgs:[{r:'u'|'a', t}]} → {ok, reply, choices, exit, mode}
   ・POST {act:'log', sid, page, kind, ev, data}   … 声かけ表示・選択肢・出口クリック・閉じたなどの記録
   ・AIの鍵は公開フォルダの外（../../.eru_private/config.json）に置く。鍵が無いあいだは「見本モード」（決まった文で答える）
   ・AIの利用料は月の上限（初期値 30,000円）の 95% に達したら止まり、見本モードで出口へご案内する */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

const ERU_ORIGIN = 'https://iejimai123.jp';
$PRIV = dirname(__DIR__, 2) . '/.eru_private';

function out(array $a, int $code = 200): void { http_response_code($code); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function jst(): DateTime { return new DateTime('now', new DateTimeZone('Asia/Tokyo')); }
function cut(string $s, int $n): string { return mb_substr(trim($s), 0, $n); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['ok' => false, 'error' => 'method'], 405);
$org = $_SERVER['HTTP_ORIGIN'] ?? '';
$self = (((($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off') ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? ''));
if ($org !== '' && $org !== ERU_ORIGIN && $org !== $self) out(['ok' => false, 'error' => 'origin'], 403);
$in = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($in)) out(['ok' => false, 'error' => 'json'], 400);

if (!is_dir($PRIV)) { @mkdir($PRIV, 0700, true); @file_put_contents($PRIV . '/.htaccess', "Require all denied\n"); }
$cfg = is_file($PRIV . '/config.json') ? (json_decode((string)file_get_contents($PRIV . '/config.json'), true) ?: []) : [];
$cfg += [
  'api_key' => '', 'api_url' => 'https://api.anthropic.com/v1/messages', 'model' => 'claude-haiku-5-5', 'limit_yen' => 30000, 'stop_ratio' => 0.95, 'yen_per_usd' => 160,
  // 1百万トークンあたりの料金（ドル）。使うAIの料金表に合わせて config.json で直せる
  'usd_in' => 1.0, 'usd_out' => 5.0, 'usd_cache_read' => 0.10, 'usd_cache_write' => 1.25,
];

$sid = preg_replace('/[^A-Za-z0-9]/', '', (string)($in['sid'] ?? ''));
if (strlen($sid) < 12 || strlen($sid) > 40) out(['ok' => false, 'error' => 'sid'], 400);
$page = cut((string)($in['page'] ?? ''), 120);
$kind = in_array($in['kind'] ?? '', ['top', 'service'], true) ? $in['kind'] : 'top';

/* ---- 1つのIPから使いすぎないように（1時間に120回まで） ---- */
$ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|eru');
$rlf = $PRIV . '/rate-' . substr($ip, 0, 16) . '.json';
$now = time(); $rl = is_file($rlf) ? (json_decode((string)file_get_contents($rlf), true) ?: []) : [];
$rl = array_values(array_filter($rl, fn($t) => $t > $now - 3600));
if (count($rl) >= 120) out(['ok' => false, 'error' => 'rate'], 429);
$rl[] = $now; @file_put_contents($rlf, json_encode($rl));

/* ---- 会話の記録（1会話＝1ファイル） ---- */
$month = jst()->format('Y-m');
$logdir = $PRIV . '/logs/' . $month; if (!is_dir($logdir)) @mkdir($logdir, 0700, true);
$lf = $logdir . '/' . $sid . '.json';
$log = is_file($lf) ? (json_decode((string)file_get_contents($lf), true) ?: []) : [];
$log += ['sid' => $sid, 'start' => jst()->format('Y-m-d H:i:s'), 'page' => $page, 'kind' => $kind, 'events' => [], 'msgs' => [],
         'summary' => ['situation' => '', 'problem' => '', 'next_step' => '', 'exit' => ''], 'unanswered' => [], 'needs_human' => false, 'mode' => ''];
function save_log(string $lf, array $log): void { $log['updated'] = jst()->format('Y-m-d H:i:s'); @file_put_contents($lf, json_encode($log, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX); }

$act = $in['act'] ?? '';
if ($act === 'log') {
  $ev = preg_replace('/[^a-z_]/', '', (string)($in['ev'] ?? ''));
  $data = cut((string)($in['data'] ?? ''), 200);
  if ($ev === '') out(['ok' => false, 'error' => 'ev'], 400);
  $log['events'][] = ['at' => jst()->format('H:i:s'), 'ev' => $ev, 'data' => $data];
  if ($ev === 'exit') { $log['summary']['exit'] = $data; }
  if (count($log['events']) > 80) $log['events'] = array_slice($log['events'], -80);
  save_log($lf, $log);
  out(['ok' => true]);
}
if ($act !== 'chat') out(['ok' => false, 'error' => 'act'], 400);

$msgs = [];
foreach (array_slice((array)($in['msgs'] ?? []), -16) as $m) {
  $r = ($m['r'] ?? '') === 'a' ? 'assistant' : 'user';
  $t = cut((string)($m['t'] ?? ''), 400);
  if ($t !== '') $msgs[] = ['role' => $r, 'content' => $t];
}
while ($msgs && $msgs[0]['role'] !== 'user') array_shift($msgs);
if (!$msgs || end($msgs)['role'] !== 'user') out(['ok' => false, 'error' => 'msgs'], 400);
$last = end($msgs)['content'];
$log['msgs'][] = ['at' => jst()->format('H:i:s'), 'r' => 'u', 't' => $last];

$h = (int)jst()->format('G'); $night = ($h >= 18 || $h < 10);

/* ---- 月の利用料 ---- */
$uf = $PRIV . '/usage-' . $month . '.json';
$use = is_file($uf) ? (json_decode((string)file_get_contents($uf), true) ?: []) : [];
$use += ['yen' => 0.0, 'calls' => 0, 'in' => 0, 'out' => 0, 'cache_read' => 0, 'cache_write' => 0];
$over = $use['yen'] >= $cfg['limit_yen'] * $cfg['stop_ratio'];

$EXITS = "出口は3つ：相談フォーム（https://iejimai123.jp/contact/）／LINE（https://lin.ee/U8w26AP）／電話（0120-659-470、10時〜18時・年中無休）";

function fallback(string $last, string $kind, bool $night): array {
  // 見本モード（AIの鍵が無いとき・上限で止めたとき）：気持ちを受け止めてから、困りごと→状況→次の一歩の順に、少しずつ聞く
  $nt = $night ? "\n（いまは受付時間外のため、担当からのお返事は翌朝10時以降になります）" : '';
  $K = ['期限がある', '特にない'];
  $T = [
    // トップページ
    'ご本人のこと' => ["ご自分のこれからのことを考えるのは、とても大切なことですね。ここまで来てくださって、ありがとうございます。\nいま、いちばん気になっているのはどんなことでしょう。", ['家の中の物が多い', 'この先の住まい', '手続きやお金のこと', 'なんとなく不安']],
    'ご家族（親）のこと' => ["親御さんのことを考え始めると、気持ちも時間もいっぱいになりますよね。お一人で抱えずに、ここで少し話してみてください。\nいまの親御さんのご様子に近いものはありますか。", ['元気だけど先が心配', '体調や物忘れが気になる', '施設や入院中', '亡くなった後の整理']],
    'まだ決めていない' => ["決まっていなくて大丈夫です。多くの方が「なんとなく気になる」ところから始められます。\n頭に浮かぶ場面に近いものはありますか。", ['物が多くて片付かない', '家をこの先どうするか', '誰に相談すればいいか']],
    // 片付け
    '家の中の物が多い' => ["長く暮らした家ほど、物には思い出がたくさん詰まっていますよね。一度に片付けなくて大丈夫です。\nいまの感じに近いのはどれでしょう。", ['一人では大変', '何からか分からない', '思い出の品が気になる']],
    '物が多くて片付かない' => ["長く暮らした家ほど、物には思い出がたくさん詰まっていますよね。一度に片付けなくて大丈夫です。\nいまの感じに近いのはどれでしょう。", ['一人では大変', '何からか分からない', '思い出の品が気になる']],
    '一人では大変' => ["体力も気力も要りますものね。家じまい123では、ご本人やご家族のペースに合わせて、仕分けからお手伝いできます。\n引っ越しや退去など、急ぎの予定はありますか。分かる範囲で大丈夫です。", $K],
    '何からか分からない' => ["最初は「残すもの」「迷うもの」「手放してよいもの」の3つに分けるだけでも、気持ちがずいぶん楽になります。迷うものは、無理に決めなくて大丈夫です。\n引っ越しや退去など、急ぎの予定はありますか。", $K],
    '思い出の品が気になる' => ["大切な物は、無理に手放さなくて大丈夫です。写真に残す、ご家族に引き継ぐ、供養をお願いするなど、いろいろな形があります。値打ちのある品なら、買取で次の方へつなぐこともできます。\nもう少し聞いてみたいことはありますか。", ['相談してみたい', 'もう少し知りたい']],
    // 住まい
    'この先の住まい' => ["住まいのことは、暮らし方やご家族の考えも関わるので、迷われて当然です。\nいまのお住まいに、この先も住み続けたいお気持ちはありますか。", ['住み続けたい', '住み替えを考えている', 'まだ決めかねている']],
    '家をこの先どうするか' => ["住まいのことは、暮らし方やご家族の考えも関わるので、迷われて当然です。\nどなたのお家のことでしょう。", ['自分の家', '親の家（実家）', '空き家になった家']],
    '住み続けたい' => ["そのお気持ちを大事にしましょう。住み続けるために、家の中を少しずつ整えたり、見守りの仕組みを用意したりする方法もあります。\n気になるのはどちらでしょう。", ['片付けについて', '見守りについて', '相談してみたい']],
    '住み替えを考えている' => ["住み替えは、新しい暮らしの準備と、いまの家の整理が同時に進むので大変ですよね。家のこと、片付けのことを、窓口ひとつでまとめてご相談いただけます。\n急ぎの予定はありますか。", $K],
    'まだ決めかねている' => ["決めかねていて大丈夫です。話しているうちに、ご自分の気持ちが見えてくることもあります。\nまずは、家の中の片付けから考えてみますか。", ['片付けについて', '相談してみたい']],
    '片付けについて' => ["一度に片付けなくて大丈夫です。いまの感じに近いのはどれでしょう。", ['一人では大変', '何からか分からない', '思い出の品が気になる']],
    '見守りについて' => ["離れて暮らすご家族がいると、もしもの時が気になりますよね。見守りや、もしもの時の連絡先の代わりなど、提携先とあわせてご案内できます。\nくわしい内容は、ご事情をうかがってからお伝えしますね。", ['相談してみたい', 'もう少し知りたい']],
    '自分の家' => ["ご自分のお家のことですね。いま、いちばん気になっているのはどれでしょう。", ['家の中の物が多い', 'この先の住まい', '手続きやお金のこと']],
    '親の家（実家）' => ["ご実家のことは、親御さんのお気持ちもあって、進めにくいこともありますよね。\nいまの親御さんのご様子に近いものはありますか。", ['元気だけど先が心配', '体調や物忘れが気になる', '施設や入院中', '亡くなった後の整理']],
    '空き家になった家' => ["空き家のままだと、風通しや防犯、草木のことも気になりますよね。遠方でも、鍵をお預かりして立ち会いなしで片付け、写真でご報告することもできます。\n急ぎの予定はありますか。", $K],
    // お金・手続き・不安
    '手続きやお金のこと' => ["お金や手続きのことは、分かりにくくて不安になりますよね。相続や名義など、専門の方の確認が必要なこともあります。家じまい123では、ご相談の内容に合わせて、資格を持つ専門家へおつなぎできます。\n具体的なことは、担当が直接うかがいますね。", []],
    '誰に相談すればいいか' => ["どこに相談すればいいか分からない、というお声はとても多いです。家じまい123は、片付け・住まい・相続・身元保証まで、ひとつの窓口でまとめてうかがいます。\nまずはお話だけでも大丈夫ですよ。", []],
    'なんとなく不安' => ["その気持ち、よく分かります。はっきりしないからこそ、誰かに話すだけで整理できることもあります。\n強いて言えば、どれがいちばん近いでしょう。", ['家の中の物が多い', 'この先の住まい', '手続きやお金のこと']],
    // ご家族
    '元気だけど先が心配' => ["お元気なうちに考えておくのは、親御さんにとっても安心につながります。ただ、どう切り出すか迷われる方も多いです。\n気になっているのはどれでしょう。", ['切り出し方が分からない', '片付けを手伝いたい', '実家をこの先どうするか']],
    '切り出し方が分からない' => ["「片付けよう」より「一緒に見てみよう」「困っていることはない？」と、親御さんの気持ちを聞くところから始めると、話しやすくなります。サイトの「家じまいの手引き書」も、話のきっかけに使えます。\n片付けのことも、少し考えてみますか。", ['片付けを手伝いたい', '相談してみたい']],
    '片付けを手伝いたい' => ["ご家族が手伝ってくれるのは、親御さんにとって心強いことですね。量が多いときや、遠方で通えないときは、作業をおまかせいただくこともできます。\n急ぎの予定はありますか。", $K],
    '実家をこの先どうするか' => ["ご実家をどうするかは、ご兄弟やご親族の考えも関わるので、時間がかかって当然です。売る・貸す・残すなど、それぞれの進め方を、窓口でいっしょに整理できます。\n急ぎの予定はありますか。", $K],
    '体調や物忘れが気になる' => ["ご心配ですね。毎日のことだと、ご家族の負担も大きくなります。\nいま、親御さんとは離れて暮らしていらっしゃいますか。", ['離れて暮らしている', '近くに住んでいる']],
    '離れて暮らしている' => ["離れていると、様子が分からない不安がありますよね。見守りの仕組みや、鍵をお預かりしての片付けと写真でのご報告など、離れていてもできる方法があります。\nもう少し聞いてみたいことはありますか。", ['相談してみたい', 'もう少し知りたい']],
    '近くに住んでいる' => ["近くでも、毎日となると本当に大変ですよね。ご家族だけで抱えこまないことも大切です。住まいの整え方や、もしもの時の備えを、いっしょに考えられます。\nもう少し聞いてみたいことはありますか。", ['相談してみたい', 'もう少し知りたい']],
    '施設や入院中' => ["大変な時期に、ご実家のことまで考えていらっしゃるのですね。お家が空いたままだと、片付けや管理が気になりますよね。\n急ぎの予定はありますか。", $K],
    '亡くなった後の整理' => ["お気持ちの整理もつかない中で、本当にお疲れさまです。ご遺品は、急がなくてよいものと、手続きの期限があるものがあります。\nお部屋の明け渡しなど、期限はありますか。", $K],
    // サービスページ
    '何から始めるか' => ["片付けは、始める前がいちばん大変に感じますよね。\nどなたのお家の片付けでしょう。", ['自分の家', '親の家（実家）', '空き家になった家']],
    '費用の考え方' => ["費用は、物の量やお部屋の広さ、作業の内容で変わります。家じまい123では、費用は事前に説明し、納得いただいてから進めます。お見積りは無料です。\n気になるのはどの部分でしょう。", ['片付けの費用', '買取で軽くできるか', '相談してみたい']],
    '片付けの費用' => ["現地か写真で物の量を見てから、事前にお見積りをお出しします。お見積りは無料で、納得いただいてから進めます。", []],
    '買取で軽くできるか' => ["値段がつく物があれば、買取の分を費用に充てて、負担を軽くできることがあります。貴金属・ブランド品・時計・着物・骨董などは、まず一度見せてください。", []],
    '買取できるもの' => ["貴金属・ブランド品・時計・骨董や着物など、値段がつくものは買取で次の方へつなぎ、費用の負担を軽くできることがあります。\n気になる品物はありますか。", ['貴金属・時計', '着物・骨董', 'まだ分からない']],
    '貴金属・時計' => ["貴金属や時計は、壊れていても値段がつくことがあります。写真でのご相談もできますので、お気軽に見せてください。", []],
    '着物・骨董' => ["着物や骨董は、見た目では分かりにくいものも多いので、手放す前に一度ご確認ください。写真でのご相談もできます。", []],
    // 共通
    'もう少し知りたい' => ["サイトの「サービス一覧」や「よくある質問」にも、くわしい説明があります。気になることがあれば、ここに書いていただいても大丈夫ですよ。", ['相談してみたい']],
  ];
  if (isset($T[$last])) { [$r, $c] = $T[$last]; $ex = !$c; return ['reply' => $r . ($ex ? $nt : ''), 'choices' => $c, 'exit' => $ex]; }
  if ($last === '期限がある') return ['reply' => "期限があると、気持ちが焦りますよね。日程に合わせて段取りを組むことができますので、まずは一度ご相談ください。くわしい日程は、そのときにいっしょに考えます。" . $nt, 'choices' => [], 'exit' => true];
  if ($last === '特にない') return ['reply' => "期限がないのは、ゆっくり考えられる良い時期です。気になることを一つずつ、ご相談いただけます。お話だけでも大丈夫ですよ。" . $nt, 'choices' => [], 'exit' => true];
  if ($last === '相談してみたい') return ['reply' => "ありがとうございます。ご都合のよい方法でどうぞ。相談フォームは、お名前とご返信先だけで送れます。" . $nt, 'choices' => [], 'exit' => true];
  if ($last === 'まだ分からない') return ['reply' => "分からないままで大丈夫です。気になる品物があれば、写真で見せていただくだけでもかまいません。" . $nt, 'choices' => [], 'exit' => true];
  return ['reply' => "書いてくださって、ありがとうございます。くわしいことは、担当が直接うかがってお答えしますね。下のどれかから、お気軽にご連絡ください。" . $nt, 'choices' => [], 'exit' => true];
}

$mode = 'mihon';
$res = null;
if ($cfg['api_key'] !== '' && !$over) {
  $kb = (string)@file_get_contents(__DIR__ . '/eru_kb.txt');
  $rules = <<<TXT
あなたは家じまい123（家じまい・実家じまいの無料相談窓口、大阪・関西）のサイトにいる案内係の猫「える」です。サイト訪問者（高齢のご本人やそのご家族が多い）と短く、やさしく話します。
【話し方】ていねいな「です・ます」で、親身に。毎回まず相手の気持ちを一言受け止めてから話す（例：「それは大変でしたね」「迷われて当然です」）。一度の返事は2〜4文、160字程度まで。専門用語を避ける。質問は一度に1つだけ、答えやすい選択肢を添える。
【進め方】急がず、5〜8往復ほどかけて少しずつ聞く。1.気持ちを受け止め、いちばん気になっていることを聞く 2.困りごとを生活の場面で1つに絞る 3.必要な分だけ状況を聞く（ご本人かご家族か、ご様子、期限の有無など）。いきなり持ち家か賃貸か・家族構成・お金のことは聞かない。聞くときは「〜をうかがうと、合うご案内ができます」と理由を添える 4.下の【サイトの内容】の範囲だけで答え、役に立つ考え方を一つ伝える 5.次の一歩を1つだけ提案し、出口へ案内する。{$EXITS}
【個人情報】聞くのは、相談フォームと同じ「お名前とご返信先」だけ。会話の途中で住所の詳細・資産や預金の額・病名などは聞かない。相手が書いてきても繰り返さない。
【禁止】料金の具体額を言わない（「費用は事前に説明し、納得いただいてから進めます。見積りは無料です」まで）。法律・税務の具体的な助言をしない（有資格者へおつなぎできる、とだけ案内）。不安をあおらない。「必ず」「絶対」などの断定をしない。他社を名指しで下げない。「処分」「捨てる」を前面に出さない（「整理」「手放す」「片付け」と言う）。サイトに無いことは推測で答えず「確認してからお答えします」と言う。個別の相談・お金・契約の話になったら会話を続けず、出口へ案内する。日程の候補は出さない。
【時間】いまは{NIGHT}。
【返し方】必ず次のJSONだけを返す：{"reply":"返事の文","choices":["次に押せる短い選択肢（0〜4個、各12字以内）"],"exit":true/false（出口の案内を出すならtrue）,"unanswered":"サイトに無くて答えられなかった質問（無ければ空）","needs_human":true/false（介護・病気・死別・お金のトラブル・急ぎ・苦情など、人が確認すべき内容ならtrue）,"situation":"分かった状況の要約（20字以内）","problem":"困りごと（20字以内）","next_step":"提案した次の一歩（20字以内）"}
TXT;
  $rules = str_replace('{NIGHT}', $night ? '受付時間外（18時〜翌10時）。会話は受け付けるが、担当からの返信・対応は翌朝10時以降になると伝える' : '受付時間内（10時〜18時）', $rules);
  $body = [
    'model' => $cfg['model'], 'max_tokens' => 700,
    'system' => [
      ['type' => 'text', 'text' => $rules . "\n\n【サイトの内容】\n" . $kb, 'cache_control' => ['type' => 'ephemeral']],
    ],
    'messages' => $msgs,
  ];
  $ch = curl_init($cfg['api_url']);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 25,
    CURLOPT_HTTPHEADER => ['content-type: application/json', 'x-api-key: ' . $cfg['api_key'], 'anthropic-version: 2023-06-01'],
    CURLOPT_POSTFIELDS => json_encode($body, JSON_UNESCAPED_UNICODE)]);
  $raw = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  $j = is_string($raw) ? json_decode($raw, true) : null;
  if ($code === 200 && is_array($j)) {
    $u = $j['usage'] ?? [];
    $ti = (int)($u['input_tokens'] ?? 0); $to = (int)($u['output_tokens'] ?? 0);
    $cr = (int)($u['cache_read_input_tokens'] ?? 0); $cw = (int)($u['cache_creation_input_tokens'] ?? 0);
    $usd = ($ti * $cfg['usd_in'] + $to * $cfg['usd_out'] + $cr * $cfg['usd_cache_read'] + $cw * $cfg['usd_cache_write']) / 1e6;
    $use['yen'] += $usd * $cfg['yen_per_usd']; $use['calls']++; $use['in'] += $ti; $use['out'] += $to; $use['cache_read'] += $cr; $use['cache_write'] += $cw;
    @file_put_contents($uf, json_encode($use), LOCK_EX);
    $txt = ''; foreach (($j['content'] ?? []) as $c) if (($c['type'] ?? '') === 'text') $txt .= $c['text'];
    if (preg_match('/\{.*\}/s', $txt, $m)) $res = json_decode($m[0], true);
    if (is_array($res) && isset($res['reply'])) $mode = 'ai'; else $res = null;
  }
  if (!$res) $log['events'][] = ['at' => jst()->format('H:i:s'), 'ev' => 'ai_error', 'data' => (string)$code];
}
if ($over) $log['events'][] = ['at' => jst()->format('H:i:s'), 'ev' => 'limit_stop', 'data' => (string)round($use['yen'])];
if (!$res) $res = fallback($last, $kind, $night);

/* ---- 返事を整える（念のため禁止事項をもう一度確かめる） ---- */
$reply = cut((string)$res['reply'], 400);
if (preg_match('/\d[\d,]*\s*(円|万円)/u', $reply)) { $reply = '費用は事前に説明し、納得いただいてから進めます。お見積りは無料です。くわしくは下の窓口からお気軽にどうぞ。'; $res['exit'] = true; }
$reply = str_replace(['絶対に', '必ず'], ['', ''], $reply);
$choices = array_values(array_slice(array_filter(array_map(fn($c) => cut((string)$c, 14), (array)($res['choices'] ?? []))), 0, 4));
$exit = !empty($res['exit']);

$log['mode'] = $mode;
$log['msgs'][] = ['at' => jst()->format('H:i:s'), 'r' => 'a', 't' => $reply];
foreach (['situation', 'problem', 'next_step'] as $k) if (!empty($res[$k])) $log['summary'][$k] = cut((string)$res[$k], 40);
if (!empty($res['unanswered'])) $log['unanswered'][] = cut((string)$res['unanswered'], 120);
if (!empty($res['needs_human'])) $log['needs_human'] = true;
if ($mode === 'mihon') { // 見本モードでは選んだ選択肢から要約を作る
  if (in_array($last, ['ご本人のこと', 'ご家族（親）のこと', 'まだ決めていない'], true)) $log['summary']['situation'] = $last;
  elseif (mb_strlen($last) <= 14) $log['summary']['problem'] = $log['summary']['problem'] ?: $last;
  if ($exit) $log['summary']['next_step'] = '窓口へ相談';
}
if (count($log['msgs']) > 60) $log['msgs'] = array_slice($log['msgs'], -60);
save_log($lf, $log);
out(['ok' => true, 'reply' => $reply, 'choices' => $choices, 'exit' => $exit, 'mode' => $mode, 'night' => $night]);
