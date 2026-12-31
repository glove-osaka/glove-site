<?php
/* 家じまい123：AI道具（/ai/）の窓口　2026-12-31
   ・POST {act, ...} → {ok, r:{…}}
     act='ryou'    写真で物の量の目安（写真1〜4枚）
     act='yomu'    見積書の読み解き（写真1〜3枚）
     act='kaigi'   家族会議の整理（2〜6人の考え）
     act='koe'     思い出の声の記録（話した文を、思い出帳に整える）
   ・AIの鍵と月の上限は「える」と同じ（../../.eru_private/config.json）。利用料も「える」と合わせて数え、上限の95%で止まる
   ・写真と文章は、結果を返すためだけに使い、このサーバーには記録しない（回数と利用料だけ数える） */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

const ORIGIN = 'https://iejimai123.jp';
$PRIV = dirname(__DIR__, 2) . '/.eru_private';

function out(array $a, int $code = 200): void { http_response_code($code); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function jst(): DateTime { return new DateTime('now', new DateTimeZone('Asia/Tokyo')); }
function cut(string $s, int $n): string { return mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? ''), 0, $n); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(['ok' => false, 'error' => 'method'], 405);
$org = $_SERVER['HTTP_ORIGIN'] ?? '';
$self = (((($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off') ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? ''));
if ($org !== '' && $org !== ORIGIN && $org !== $self) out(['ok' => false, 'error' => 'origin'], 403);
$raw = (string)file_get_contents('php://input', false, null, 0, 6_000_000);
$in = json_decode($raw, true);
if (!is_array($in)) out(['ok' => false, 'error' => 'json'], 400);
$act = (string)($in['act'] ?? '');
if (!in_array($act, ['ryou', 'yomu', 'kaigi', 'koe'], true)) out(['ok' => false, 'error' => 'act'], 400);

if (!is_dir($PRIV)) { @mkdir($PRIV, 0700, true); @file_put_contents($PRIV . '/.htaccess', "Require all denied\n"); }
$cfg = is_file($PRIV . '/config.json') ? (json_decode((string)file_get_contents($PRIV . '/config.json'), true) ?: []) : [];
$cfg += ['api_key' => '', 'api_url' => 'https://api.anthropic.com/v1/messages', 'model' => 'claude-haiku-5-5', 'limit_yen' => 15000, 'stop_ratio' => 0.95, 'yen_per_usd' => 160,
         'usd_in' => 1.0, 'usd_out' => 5.0, 'usd_cache_read' => 0.10, 'usd_cache_write' => 1.25, 'ai_tools' => true];
if (empty($cfg['ai_tools'])) out(['ok' => false, 'error' => 'off']);

/* ---- 1つの接続元から使いすぎないように（1時間に15回、1日に40回まで） ---- */
$ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|ai');
$rlf = $PRIV . '/airate-' . substr($ip, 0, 16) . '.json';
$now = time(); $rl = is_file($rlf) ? (json_decode((string)file_get_contents($rlf), true) ?: []) : [];
$rl = array_values(array_filter($rl, fn($t) => is_int($t) && $t > $now - 86400));
if (count(array_filter($rl, fn($t) => $t > $now - 3600)) >= 15 || count($rl) >= 40) out(['ok' => false, 'error' => 'rate'], 429);

/* ---- 月の利用料（「える」と共通） ---- */
$month = jst()->format('Y-m');
$uf = $PRIV . '/usage-' . $month . '.json';
$use = is_file($uf) ? (json_decode((string)file_get_contents($uf), true) ?: []) : [];
$use += ['yen' => 0.0, 'calls' => 0, 'in' => 0, 'out' => 0, 'cache_read' => 0, 'cache_write' => 0, 'tools' => []];
if ($cfg['api_key'] === '' || $use['yen'] >= $cfg['limit_yen'] * $cfg['stop_ratio']) out(['ok' => false, 'error' => 'stop']);

/* ---- 写真（JPEG・PNG・WebP、1枚 1.5MB まで） ---- */
function imgs(array $in, int $max): array {
  $o = [];
  foreach (array_slice((array)($in['imgs'] ?? []), 0, $max) as $d) {
    if (!is_string($d) || !preg_match('#^data:(image/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$#', $d, $m)) continue;
    if (strlen($m[2]) > 2_000_000) continue;
    $o[] = ['type' => 'image', 'source' => ['type' => 'base64', 'media_type' => $m[1], 'data' => $m[2]]];
  }
  return $o;
}

$COMMON = "あなたは、家じまい・実家じまいの無料相談窓口「家じまい123」（大阪・関西。運営：株式会社グローブ）のAI道具です。使う人は高齢のご本人やそのご家族が多いです。やさしい「です・ます」で、専門用語を避け、短く書きます。"
  . "家じまい123は、売り込みをせず、適正な価格の業者・専門家を紹介して間に立つ窓口です。"
  . "【禁止】料金や相場の具体的な金額を言わない（写真の見積書に書かれた金額をそのまま読み上げるのはよい）。法律・税務の具体的な判断をしない。業者を名指しで悪く言わない。不安をあおらない。断定しない（「目安です」「〜の可能性があります」）。病名や個人を特定する情報を書き出さない。"
  . "【返し方】指示されたJSONだけを返す。";

$content = []; $sys = ''; $maxTok = 900;
if ($act === 'ryou') {
  $im = imgs($in, 4); if (!$im) out(['ok' => false, 'error' => 'img'], 400);
  $note = cut((string)($in['note'] ?? ''), 200);
  $sys = $COMMON . "\n写真に写った部屋の、片付けの物の量の目安を出します。金額は出しません。写っていない所は分からないと書きます。"
    . "\nJSON：{\"ryou\":\"少なめ|ふつう|多め|とても多め\",\"hito\":\"作業する人数の目安（例：2〜3人）\",\"hi\":\"作業日数の目安（例：半日〜1日）\",\"mono\":[\"写っている主な物（5〜10個、短く）\"],\"kaitori\":[\"買取の対象になりそうな物の種類（無ければ空）\"],\"chui\":[\"作業の前に気をつける点（大きな家具の搬出、2階、通路など。3つまで）\"],\"hitokoto\":\"やさしい一言（60字まで）\"}";
  $content = array_merge($im, [['type' => 'text', 'text' => '部屋の写真です。' . ($note !== '' ? "補足：$note" : '') . '　片付けの量の目安をお願いします。']]);
} elseif ($act === 'yomu') {
  $im = imgs($in, 3); if (!$im) out(['ok' => false, 'error' => 'img'], 400);
  $sys = $COMMON . "\n片付け・遺品整理・解体・引越しなどの見積書の写真を読み取り、分かりやすく整理します。値段が高い・安いの判断や、相場の金額は言いません。見積書として読めない写真のときは yometa を false にします。項目は12個まで。"
    . "\nJSON：{\"yometa\":true,\"koumoku\":[{\"na\":\"項目名\",\"kin\":\"書かれた金額（無ければ空）\",\"setsumei\":\"どんな作業か一言\"}],\"gokei\":\"書かれた合計（無ければ空）\",\"nuke\":[\"書かれていない・はっきりしない点（追加料金の条件、作業日、処分費、リサイクル料、搬出の条件、キャンセル料、支払い方法、会社の連絡先・許可番号など。あてはまるものだけ）\"],\"kiku\":[\"業者に確かめるとよい質問（3〜5個）\"],\"hitokoto\":\"やさしい一言（60字まで）\"}";
  $content = array_merge($im, [['type' => 'text', 'text' => '業者から受け取った見積書です。読み取って整理してください。']]);
  $maxTok = 1800;
} elseif ($act === 'kaigi') {
  $p = [];
  foreach (array_slice((array)($in['people'] ?? []), 0, 6) as $x) {
    $n = cut((string)($x['n'] ?? ''), 20); $t = cut((string)($x['t'] ?? ''), 600);
    if ($n !== '' && $t !== '') $p[] = "【{$n}】{$t}";
  }
  if (count($p) < 2) out(['ok' => false, 'error' => 'people'], 400);
  $theme = cut((string)($in['theme'] ?? ''), 80);
  $sys = $COMMON . "\n家族それぞれの考えを読み、話し合いを進めやすく整理します。だれが正しいかは決めません。どの人の気持ちも尊重して書きます。"
    . "\nJSON：{\"onaji\":[\"みんなが同じ考えの点（2〜4個）\"],\"chigau\":[{\"ten\":\"考えが分かれている点\",\"sorezore\":\"だれがどう考えているか短く\"}],\"kimochi\":[\"それぞれが大事にしている気持ち（名前：気持ち）\"],\"junban\":[\"話し合う順番の案（3〜5段階。決めやすいことから）\"],\"tsugi\":\"次の一歩（1つ、80字まで）\",\"senmonka\":\"専門家に聞くとよい点（無ければ空）\"}";
  $content = [['type' => 'text', 'text' => ($theme !== '' ? "話し合うこと：{$theme}\n" : '') . implode("\n", $p)]];
} else { // koe
  $t = cut((string)($in['text'] ?? ''), 4000); if (mb_strlen($t) < 20) out(['ok' => false, 'error' => 'text'], 400);
  $who = cut((string)($in['who'] ?? ''), 20);
  $sys = $COMMON . "\n話し言葉の文字起こしを、家族に残す思い出の文章に整えます。話した人の言葉づかいと気持ちをできるだけ残し、事実を足したり作ったりしません。聞き取りの間違いらしい所は、文脈から自然に直し、分からない所は「（聞き取れず）」とします。"
    . "\nJSON：{\"daimei\":\"思い出の題名（20字まで）\",\"bashou\":\"話に出てきた部屋・場所（無ければ空）\",\"honbun\":\"整えた本文（話した人の一人称のまま。段落は改行2つ）\",\"kotoba\":[\"心に残る言葉（話した人の言葉そのまま、3つまで）\"],\"shitsumon\":[\"次に聞いてみるとよいこと（2〜3個）\"]}";
  $content = [['type' => 'text', 'text' => ($who !== '' ? "話した人：{$who}\n" : '') . "文字起こし：\n" . $t]];
  $maxTok = 1600;
}

$rl[] = $now; @file_put_contents($rlf, json_encode($rl));
$body = ['model' => $cfg['model'], 'max_tokens' => $maxTok, 'system' => $sys, 'messages' => [['role' => 'user', 'content' => $content]]];
$ch = curl_init($cfg['api_url']);
curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 50,
  CURLOPT_HTTPHEADER => ['content-type: application/json', 'x-api-key: ' . $cfg['api_key'], 'anthropic-version: 2023-06-01'],
  CURLOPT_POSTFIELDS => json_encode($body, JSON_UNESCAPED_UNICODE)]);
$resp = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
$j = is_string($resp) ? json_decode($resp, true) : null;
if ($code !== 200 || !is_array($j)) out(['ok' => false, 'error' => 'ai', 'code' => $code]);
$u = $j['usage'] ?? [];
$ti = (int)($u['input_tokens'] ?? 0); $to = (int)($u['output_tokens'] ?? 0);
$usd = ($ti * $cfg['usd_in'] + $to * $cfg['usd_out']) / 1e6;
$fp = fopen($uf, 'c+'); if ($fp) { flock($fp, LOCK_EX); $cur = json_decode((string)stream_get_contents($fp), true) ?: []; $cur += ['yen' => 0.0, 'calls' => 0, 'in' => 0, 'out' => 0, 'cache_read' => 0, 'cache_write' => 0, 'tools' => []];
  $cur['yen'] += $usd * $cfg['yen_per_usd']; $cur['calls']++; $cur['in'] += $ti; $cur['out'] += $to; $cur['tools'][$act] = (int)($cur['tools'][$act] ?? 0) + 1;
  ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($cur)); flock($fp, LOCK_UN); fclose($fp); }
$txt = ''; foreach (($j['content'] ?? []) as $c) if (($c['type'] ?? '') === 'text') $txt .= $c['text'];
$txt = preg_replace('/^```(?:json)?\s*|\s*```$/m', '', trim($txt));
$res = preg_match('/\{.*\}/s', $txt, $m) ? json_decode($m[0], true) : null;
if (!is_array($res) && isset($m[0])) $res = json_decode(preg_replace('/,\s*([}\]])/', '$1', $m[0]), true);
if (!is_array($res)) out(['ok' => false, 'error' => 'parse']);

/* ---- 念のため：見積書以外で金額が出たら消す ---- */
if ($act !== 'yomu') { array_walk_recursive($res, function (&$v) { if (is_string($v)) $v = preg_replace('/[0-9０-９][0-9０-９,，]*\s*(円|万円)/u', '（金額は事前にご説明します）', $v); }); }
array_walk_recursive($res, function (&$v) { if (is_string($v)) $v = mb_substr($v, 0, 3000); });
out(['ok' => true, 'r' => $res]);
