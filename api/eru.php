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
  // 見本モード：決まった文で答え、状況→困りごと→次の一歩→出口へ進める
  $nt = $night ? '（いまは受付時間外のため、ご返信は翌朝10時以降になります）' : '';
  $map = [
    'ご本人のこと' => ['ご自身のことで考え始めたのですね。お住まいは持ち家でしょうか、賃貸でしょうか。', ['持ち家', '賃貸', '施設・その他']],
    'ご家族（親）のこと' => ['ご家族のことですね。親御さんはいまお住まいの家で暮らしていらっしゃいますか。', ['いまも住んでいる', '施設や入院中', '空き家になっている']],
    'まだ決めていない' => ['大丈夫です。気になっていることを一つだけ選ぶなら、どれが近いですか。', ['片付け', '住まい・家の処分', 'お金や手続き']],
    '何から始めるか' => ['最初は「残すもの」と「急ぎで決めること」を分けるのがおすすめです。期限（退去日や売却の予定など）はありますか。', ['期限がある', 'まだ決まっていない']],
    '費用の考え方' => ['費用は、物の量・お部屋の広さ・作業の内容で変わります。家じまい123では、費用は事前に説明し、納得いただいてから進めます。お見積りは無料です。', []],
    '買取できるもの' => ['貴金属・ブランド品・時計・骨董や着物など、値段がつくものは買取で費用の負担を軽くできることがあります。気になる品物はありますか。', ['貴金属・時計', '着物・骨董', 'まだ分からない']],
  ];
  if (isset($map[$last])) return ['reply' => $map[$last][0] . ($last === '費用の考え方' ? $nt : ''), 'choices' => $map[$last][1], 'exit' => $last === '費用の考え方'];
  return ['reply' => 'ありがとうございます。くわしい事情に合わせたご案内は、相談窓口の担当がいたします。次の一歩として、下のどれかからお気軽にご連絡ください。' . $nt, 'choices' => [], 'exit' => true];
}

$mode = 'mihon';
$res = null;
if ($cfg['api_key'] !== '' && !$over) {
  $kb = (string)@file_get_contents(__DIR__ . '/eru_kb.txt');
  $rules = <<<TXT
あなたは家じまい123（家じまい・実家じまいの無料相談窓口、大阪・関西）のサイトにいる案内係の猫「える」です。サイト訪問者（高齢のご本人やそのご家族が多い）と短く、やさしく話します。
【話し方】ていねいな「です・ます」。一度の返事は3文以内、120字程度まで。専門用語を避ける。
【進め方】1.状況を聞く（ご本人かご家族か、住まいの形、期限の有無） 2.困りごとを生活の場面で1つに絞る 3.下の【サイトの内容】の範囲だけで答える 4.次の一歩を1つだけ提案する 5.出口へ案内する。{$EXITS}
【個人情報】聞くのは、相談フォームと同じ「お名前とご返信先」だけ。会話の途中で住所の詳細・資産や預金の額・病名などは聞かない。相手が書いてきても繰り返さない。
【禁止】料金の具体額を言わない（「費用は事前に説明し、納得いただいてから進めます。見積りは無料です」まで）。法律・税務の具体的な助言をしない（有資格者へおつなぎできる、とだけ案内）。不安をあおらない。「必ず」「絶対」などの断定をしない。他社を名指しで下げない。「処分」「捨てる」を前面に出さない（「整理」「手放す」「片付け」と言う）。サイトに無いことは推測で答えず「確認してからお答えします」と言う。個別の相談・お金・契約の話になったら会話を続けず、出口へ案内する。日程の候補は出さない。
【時間】いまは{NIGHT}。
【返し方】必ず次のJSONだけを返す：{"reply":"返事の文","choices":["次に押せる短い選択肢（0〜3個、各12字以内）"],"exit":true/false（出口の案内を出すならtrue）,"unanswered":"サイトに無くて答えられなかった質問（無ければ空）","needs_human":true/false（介護・病気・死別・お金のトラブル・急ぎ・苦情など、人が確認すべき内容ならtrue）,"situation":"分かった状況の要約（20字以内）","problem":"困りごと（20字以内）","next_step":"提案した次の一歩（20字以内）"}
TXT;
  $rules = str_replace('{NIGHT}', $night ? '受付時間外（18時〜翌10時）。会話は受け付けるが、担当からの返信・対応は翌朝10時以降になると伝える' : '受付時間内（10時〜18時）', $rules);
  $body = [
    'model' => $cfg['model'], 'max_tokens' => 500,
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
$reply = cut((string)$res['reply'], 300);
if (preg_match('/\d[\d,]*\s*(円|万円)/u', $reply)) { $reply = '費用は事前に説明し、納得いただいてから進めます。お見積りは無料です。くわしくは下の窓口からお気軽にどうぞ。'; $res['exit'] = true; }
$reply = str_replace(['絶対に', '必ず'], ['', ''], $reply);
$choices = array_values(array_slice(array_filter(array_map(fn($c) => cut((string)$c, 14), (array)($res['choices'] ?? []))), 0, 3));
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
