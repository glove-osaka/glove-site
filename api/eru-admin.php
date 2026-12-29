<?php
/* 家じまい123：案内係「える」の管理（会話の一覧・表計算用の書き出し・利用料・AIの鍵の設定）
   ・最初の1回だけ「設定用の番号」で、管理の合言葉とAIの鍵を登録する
   ・登録したものは公開フォルダの外（../../.eru_private/config.json）に保存し、画面には表示しない */
declare(strict_types=1);
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
const SETUP_HASH = 'd3eefde2103218c151c6e134f20c47373cf6ce27292e939b5ca0fb08c901042b';
$PRIV = dirname(__DIR__, 2) . '/.eru_private';
if (!is_dir($PRIV)) { @mkdir($PRIV, 0700, true); @file_put_contents($PRIV . '/.htaccess', "Require all denied\n"); }
$CF = $PRIV . '/config.json';
$cfg = is_file($CF) ? (json_decode((string)file_get_contents($CF), true) ?: []) : [];
session_name('eruadm'); session_set_cookie_params(['httponly' => true, 'secure' => true, 'samesite' => 'Strict', 'path' => '/api/']); session_start();
function h($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function jst(): DateTime { return new DateTime('now', new DateTimeZone('Asia/Tokyo')); }
function save_cfg(string $CF, array $cfg): void { file_put_contents($CF, json_encode($cfg, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX); @chmod($CF, 0600); }
$msg = '';
$csrf = $_SESSION['csrf'] ?? ($_SESSION['csrf'] = bin2hex(random_bytes(16)));
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if ($post && !hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) { http_response_code(400); exit('やり直してください'); }

/* ---- 初回の設定 ---- */
if (empty($cfg['admin_hash'])) {
  if ($post && ($_POST['do'] ?? '') === 'setup') {
    $code = strtoupper(preg_replace('/\s+/u', '', mb_convert_kana((string)($_POST['code'] ?? ''), 'as')));
    $pw = (string)($_POST['pw'] ?? '');
    if (!hash_equals(SETUP_HASH, hash('sha256', $code))) $msg = '設定用の番号がちがいます。';
    elseif (mb_strlen($pw) < 8) $msg = '合言葉は8文字以上にしてください。';
    else {
      $cfg['admin_hash'] = password_hash($pw, PASSWORD_DEFAULT);
      $k = trim((string)($_POST['key'] ?? '')); if ($k !== '') $cfg['api_key'] = $k;
      save_cfg($CF, $cfg); $_SESSION['ok'] = 1; header('Location: eru-admin.php'); exit;
    }
  }
  page_head('える 管理：はじめの設定');
  echo '<p>最初の1回だけ、設定用の番号で登録します。</p>' . ($msg ? '<p class="ng">' . h($msg) . '</p>' : '') .
    '<form method="post"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="do" value="setup">' .
    '<label>設定用の番号<input name="code" autocomplete="off" required></label>' .
    '<label>これから使う管理の合言葉（8文字以上）<input name="pw" type="password" autocomplete="new-password" required></label>' .
    '<label>AIの鍵（あとからでも登録できます）<input name="key" type="password" autocomplete="off"></label>' .
    '<button>登録する</button></form>';
  page_foot(); exit;
}

/* ---- ログイン ---- */
if (empty($_SESSION['ok'])) {
  if ($post && ($_POST['do'] ?? '') === 'login') {
    if (password_verify((string)($_POST['pw'] ?? ''), $cfg['admin_hash'])) { session_regenerate_id(true); $_SESSION['ok'] = 1; header('Location: eru-admin.php'); exit; }
    usleep(800000); $msg = '合言葉がちがいます。';
  }
  page_head('える 管理');
  echo ($msg ? '<p class="ng">' . h($msg) . '</p>' : '') . '<form method="post"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="do" value="login">' .
    '<label>管理の合言葉<input name="pw" type="password" autocomplete="current-password" required></label><button>ひらく</button></form>';
  page_foot(); exit;
}

/* ---- 設定の変更 ---- */
if ($post && ($_POST['do'] ?? '') === 'cfg') {
  $k = trim((string)($_POST['key'] ?? '')); if ($k !== '') $cfg['api_key'] = $k;
  if (!empty($_POST['delkey'])) $cfg['api_key'] = '';
  $lim = (int)($_POST['limit'] ?? 0); if ($lim >= 1000 && $lim <= 30000) $cfg['limit_yen'] = $lim;
  save_cfg($CF, $cfg); $msg = '保存しました。';
}
if (($_GET['do'] ?? '') === 'logout') { $_SESSION = []; session_destroy(); header('Location: eru-admin.php'); exit; }

/* ---- 会話を読む ---- */
$month = preg_match('/^\d{4}-\d{2}$/', (string)($_GET['m'] ?? '')) ? $_GET['m'] : jst()->format('Y-m');
$rows = [];
foreach (glob($PRIV . '/logs/' . $month . '/*.json') ?: [] as $f) { $l = json_decode((string)file_get_contents($f), true); if (is_array($l)) $rows[] = $l; }
usort($rows, fn($a, $b) => strcmp($b['start'] ?? '', $a['start'] ?? ''));
$only = $_GET['only'] ?? '';
if ($only === 'human') $rows = array_values(array_filter($rows, fn($l) => !empty($l['needs_human'])));
if ($only === 'unanswered') $rows = array_values(array_filter($rows, fn($l) => !empty($l['unanswered'])));
function talk(array $l): string { $s = []; foreach ($l['msgs'] ?? [] as $m) $s[] = ($m['r'] === 'u' ? 'お客様：' : 'える：') . $m['t']; return implode("\n", $s); }
function evs(array $l): string { return implode(' / ', array_map(fn($e) => $e['at'] . ' ' . $e['ev'] . ($e['data'] !== '' ? '(' . $e['data'] . ')' : ''), $l['events'] ?? [])); }

if (($_GET['do'] ?? '') === 'csv') {
  header('Content-Type: text/csv; charset=UTF-8');
  header('Content-Disposition: attachment; filename="eru-' . $month . ($only ? '-' . $only : '') . '.csv"');
  $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
  fputcsv($o, ['開始日時', '最終更新', '入ったページ', 'ページの種類', '状況', '困りごと', '提案した次の一歩', '進んだ出口', '人が確認', '答えられなかった質問', 'AI/見本', '操作の記録', '会話全文']);
  foreach ($rows as $l) fputcsv($o, [$l['start'] ?? '', $l['updated'] ?? '', $l['page'] ?? '', $l['kind'] ?? '', $l['summary']['situation'] ?? '', $l['summary']['problem'] ?? '', $l['summary']['next_step'] ?? '', $l['summary']['exit'] ?? '', !empty($l['needs_human']) ? '要確認' : '', implode(' / ', $l['unanswered'] ?? []), ($l['mode'] ?? '') === 'ai' ? 'AI' : '見本', evs($l), talk($l)]);
  fclose($o); exit;
}

$use = is_file($PRIV . '/usage-' . $month . '.json') ? (json_decode((string)file_get_contents($PRIV . '/usage-' . $month . '.json'), true) ?: []) : [];
$lim = (int)($cfg['limit_yen'] ?? 15000);
page_head('える 管理');
echo ($msg ? '<p class="okm">' . h($msg) . '</p>' : '');
echo '<div class="box"><b>今月（' . h($month) . '）</b>　会話 ' . count(glob($PRIV . '/logs/' . $month . '/*.json') ?: []) . ' 件　／　AIの利用料 約 ' . number_format((float)($use['yen'] ?? 0)) . ' 円（上限 ' . number_format($lim) . ' 円、95%で停止）　／　AI：' . (!empty($cfg['api_key']) ? '<span class="okm">鍵あり</span>' : '<span class="ng">鍵なし（見本モードで動作中）</span>') . '</div>';
echo '<p class="nav"><a href="?m=' . h($month) . '">すべて</a> ｜ <a href="?m=' . h($month) . '&only=human">人が確認</a> ｜ <a href="?m=' . h($month) . '&only=unanswered">答えられなかった質問</a> ｜ <a class="btn" href="?do=csv&m=' . h($month) . '&only=' . h($only) . '">表計算用に書き出す（CSV）</a> ｜ <a href="?do=logout">閉じる</a></p>';
echo '<table><tr><th>開始</th><th>ページ</th><th>状況</th><th>困りごと</th><th>次の一歩</th><th>出口</th><th>印</th><th>会話</th></tr>';
foreach ($rows as $l) {
  $mark = (!empty($l['needs_human']) ? '<span class="ng">人が確認</span> ' : '') . (!empty($l['unanswered']) ? '<span class="q">未回答あり</span>' : '');
  echo '<tr><td>' . h($l['start'] ?? '') . '</td><td>' . h($l['page'] ?? '') . '</td><td>' . h($l['summary']['situation'] ?? '') . '</td><td>' . h($l['summary']['problem'] ?? '') . '</td><td>' . h($l['summary']['next_step'] ?? '') . '</td><td>' . h($l['summary']['exit'] ?? '') . '</td><td>' . $mark . '</td><td><details><summary>見る</summary><pre>' . h(talk($l)) . "\n\n" . h(implode("\n", $l['unanswered'] ?? [])) . '</pre></details></td></tr>';
}
echo '</table>';
echo '<h2>設定</h2><form method="post"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="do" value="cfg">' .
  '<label>AIの鍵を登録・入れ替える（表示はしません）<input name="key" type="password" autocomplete="off"></label>' .
  '<label><input type="checkbox" name="delkey" value="1" style="width:auto"> AIの鍵を消して見本モードに戻す</label>' .
  '<label>月の上限（円・1,000〜30,000）<input name="limit" type="number" min="1000" max="30000" value="' . $lim . '"></label><button>保存する</button></form>';
page_foot();

function page_head(string $t): void { echo '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . h($t) . '</title><style>body{font-family:system-ui,sans-serif;max-width:1100px;margin:20px auto;padding:0 14px;color:#222;line-height:1.6}label{display:block;margin:12px 0}input{display:block;width:100%;max-width:420px;padding:10px;font-size:16px;margin-top:4px}button,.btn{background:#2b4a3e;color:#fff;border:0;border-radius:8px;padding:10px 18px;font-size:16px;text-decoration:none;display:inline-block}table{border-collapse:collapse;width:100%;font-size:14px}td,th{border:1px solid #ccc;padding:6px;vertical-align:top}th{background:#f3efe6}pre{white-space:pre-wrap;margin:0}.ng{color:#b00020;font-weight:700}.okm{color:#1b6e3a;font-weight:700}.q{color:#8A621C;font-weight:700}.box{background:#f7f4ec;padding:12px;border-radius:8px}</style></head><body><h1>' . h($t) . '</h1>'; }
function page_foot(): void { echo '</body></html>'; }
