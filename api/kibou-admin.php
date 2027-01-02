<?php
/* 私立六猫学園「授業の希望」の管理（管理画面 /kanri/ の「授業の希望」から使う）
   ・管理画面にログインした「管理者」だけが使える。ログインが本物かは、管理画面と同じ仕組み（電子契約の受け口）に毎回たずねて確かめる
   ・お手紙は公開フォルダの外（公開フォルダの1つ上の neko-kibou）。kibou.php と同じ場所を読む
   ・お手紙はだれでも書ける文なので、ここでは文字のまま返すだけ。画面では必ず文字として出す */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8'); header('X-Content-Type-Options: nosniff'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex, nofollow');
function kotae(int $c, array $a) { http_response_code($c); echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') kotae(405, ['ok' => false, 'error' => '使えない呼び方です']);
$host = strtolower((string)parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST));
if (!preg_match('/^(www\.)?iejimai123\.jp$/', $host)) kotae(403, ['ok' => false, 'error' => '使えない場所からです']);
$d = json_decode((string)file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($d)) kotae(400, ['ok' => false, 'error' => '送られた内容が読めません']);
$sess = (string)($d['session'] ?? '');
if ($sess === '' || strlen($sess) > 300) kotae(401, ['ok' => false, 'relogin' => true, 'error' => 'もう一度ログインしてください']);

$dir = getenv('NEKO_KIBOU_DIR') ?: dirname(rtrim((string)$_SERVER['DOCUMENT_ROOT'], '/')) . '/neko-kibou';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) kotae(500, ['ok' => false, 'error' => 'お手紙の置き場所が作れません']);

/* ---- 管理者かどうかを確かめる（10分間は覚えておく。覚えるのは合言葉そのものではなく、元に戻せない形） ---- */
const GAS = 'https://script.google.com/macros/s/AKfycbx5NpX2EN5GF3uDzXnbRWjiORPYXa566MNJnR8cm7pC4MwJz9uUsYbkCAPiMCDELD9Z/exec';
function tazuneru(string $sess): ?array {
  $body = json_encode(['action' => 'admin.me', 'session' => $sess]);
  if (function_exists('curl_init')) {
    $c = curl_init(GAS);
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_HTTPHEADER => ['Content-Type: text/plain;charset=utf-8'],
      CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 5, CURLOPT_TIMEOUT => 25, CURLOPT_CONNECTTIMEOUT => 8]);
    $t = curl_exec($c); curl_close($c);
  } else {
    $t = @file_get_contents(GAS, false, stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: text/plain;charset=utf-8\r\n", 'content' => $body, 'timeout' => 25, 'follow_location' => 1, 'max_redirects' => 5]]));
  }
  if (!is_string($t) || $t === '') return null;
  $j = json_decode($t, true); return is_array($j) ? $j : null;
}
$ck = $dir . '/kanri-ok.json';
$key = hash('sha256', $sess);
$memo = is_file($ck) ? (json_decode((string)@file_get_contents($ck), true) ?: []) : [];
$now = time();
foreach ($memo as $k => $v) if (!is_int($v) || $v < $now) unset($memo[$k]);
if (!isset($memo[$key])) {
  $r = tazuneru($sess);
  if ($r === null) kotae(502, ['ok' => false, 'error' => 'ログインの確認ができませんでした。少し待って、もう一度お試しください']);
  if (empty($r['ok']) || ($r['me']['r'] ?? '') !== 'admin') kotae(401, ['ok' => false, 'relogin' => !empty($r['relogin']) || empty($r['ok']), 'error' => '管理者としてログインしてください']);
  $memo[$key] = $now + 600;
  @file_put_contents($ck, json_encode($memo), LOCK_EX); @chmod($ck, 0600);
}

/* ---- お手紙を読む・書きかえる ---- */
$JOTAI = ['mi', 'suru', 'natta', 'miokuri'];
function files(string $dir): array { $f = glob($dir . '/tegami-*.jsonl') ?: []; rsort($f); return $f; }
function yomu(string $f): array { $L = []; foreach (@file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $g) { $j = json_decode($g, true); if (is_array($j) && isset($j['id'])) $L[] = $j; } return $L; }
$do = (string)($d['do'] ?? 'list');
if ($do === 'list') {
  $all = []; foreach (files($dir) as $f) foreach (yomu($f) as $j) $all[] = $j;
  usort($all, fn($a, $b) => strcmp((string)($b['at'] ?? ''), (string)($a['at'] ?? '')));
  $soto = realpath($dir) !== false && strpos(realpath($dir) . '/', rtrim((string)realpath((string)$_SERVER['DOCUMENT_ROOT']), '/') . '/') !== 0;
  kotae(200, ['ok' => true, 'rows' => array_slice($all, 0, 2000), 'outside' => $soto, 'php81' => PHP_VERSION_ID >= 80100]);
}
if ($do === 'set' || $do === 'del') {
  $id = (string)($d['id'] ?? ''); $jt = (string)($d['jotai'] ?? '');
  if (!preg_match('/^\d{12}[0-9a-f]{4}$/', $id)) kotae(400, ['ok' => false, 'error' => 'お手紙が見つかりません']);
  if ($do === 'set' && !in_array($jt, $JOTAI, true)) kotae(400, ['ok' => false, 'error' => '状態がちがいます']);
  $f = $dir . '/tegami-20' . substr($id, 0, 2) . '-' . substr($id, 2, 2) . '.jsonl';
  if (!is_file($f)) kotae(404, ['ok' => false, 'error' => 'お手紙が見つかりません']);
  $h = fopen($f, 'c+'); if (!$h || !flock($h, LOCK_EX)) kotae(500, ['ok' => false, 'error' => '書きかえられませんでした']);
  $out = ''; $hit = false;
  foreach (preg_split('/\n/', (string)stream_get_contents($h)) as $g) {
    if ($g === '') continue; $j = json_decode($g, true);
    if (is_array($j) && ($j['id'] ?? '') === $id) { $hit = true; if ($do === 'del') continue; $j['jotai'] = $jt; $g = json_encode($j, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE); }
    $out .= $g . "\n";
  }
  if ($hit) { ftruncate($h, 0); rewind($h); fwrite($h, $out); fflush($h); }
  flock($h, LOCK_UN); fclose($h);
  if (!$hit) kotae(404, ['ok' => false, 'error' => 'お手紙が見つかりません']);
  kotae(200, ['ok' => true]);
}
kotae(400, ['ok' => false, 'error' => '使えない操作です']);
