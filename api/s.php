<?php
// 家じまい123：カードの短いリンク（https://iejimai123.jp/s/xxxxxxx）　2026-12-26
// ・POST { "u": "https://iejimai123.jp/カード/#c-…" } → { ok, url: "https://iejimai123.jp/s/xxxxxxx" }
// ・GET /s/xxxxxxx → 元のカードのアドレスへ移動（名前とメッセージは元のアドレスの # 以降にある）
// ・保管場所は公開フォルダの外。保管期間は作成から400日
declare(strict_types=1);
header('X-Robots-Tag: noindex, nofollow');

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
const LEN = 7;
const MAX_URL = 8000;
const MAX_IP_HR = 200;
const KEEP_DAYS = 400;
const CARDS = ['xmas', 'xmas-kuma', 'thanks-cat', 'nenmatsu-neko', 'nenga-neko', 'red-thread', 'koneko-nenga', 'kaiun-2027', 'sora-neko', 'tobira-neko', 'neko-tegami', 'birthday', 'neko-naisho', 'ushiromuki-neko', 'candle', 'ashiato-neko', 'itodenwa', 'neko-mamemaki', 'kinenshashin', 'mikan', 'hanbun-no-e', 'neko-choco', 'hitsuji-nenga', 'michi-neko', 'keito-hitsuji', 'hitsuji-2027', 'neko-hina', 'senaka-neko', 'hatsuhinode-2027', 'tobidasu-nenga', 'neko-haha', 'renshu-neko', 'yukidama-hitsuji', 'birthday-waltz', 'okurimono', 'neko-uragawa', 'neko-bijutsukan', 'otoshimono-neko', 'neko-hashi', 'neko-mirai', 'toshikoshi', 'toshikoshi-2026', 'kumori-mado', 'hoshi-nenga', 'oyasumi-machi', 'nidomiru', 'neko-eki', 'neko-tantei', 'neko-ehon', 'neko-ehon-2', 'neko-ehon-3', 'neko-ehon-4', 'neko-ehon-5', 'neko-ehon-6', 'neko-ehon-7', 'neko-ehon-8', 'neko-ehon-9', 'neko-ehon-10', 'neko-ehon-11', 'neko-ehon-12', 'neko-ehon-13', 'neko-ehon-14', 'neko-ehon-15', 'neko-ehon-16', 'neko-ehon-17', 'neko-ehon-18', 'neko-ehon-19', 'neko-ehon-20', 'neko-ehon-21', 'neko-ehon-22', 'neko-ehon-23', 'neko-ehon-24', 'neko-ehon-25', 'neko-ehon-26', 'neko-ehon-27', 'neko-ehon-28', 'neko-ehon-29', 'neko-ehon-30', 'neko-ehon-31', 'neko-ehon-32', 'neko-ehon-33', 'neko-ehon-34', 'neko-ehon-35', 'neko-ehon-36', 'neko-ehon-37', 'neko-ehon-38', 'neko-ehon-39', 'neko-ehon-40', 'neko-ehon-41', 'neko-ehon-42', 'neko-ehon-43', 'neko-ehon-44', 'neko-ehon-45', 'neko-ehon-46', 'neko-ehon-47', 'neko-ehon-48', 'neko-ehon-49', 'neko-juni', 'neko-juni2', 'neko-juni3', 'neko-juni4', 'neko-juni5', 'neko-uranai', 'neko-myoji', 'neko-zense', 'omochi', 'omoide', 'neko-himiko', 'neko-shikotei', 'neko-hangul', 'neko-london', 'neko-taishi', 'neko-taika', 'neko-daibutsu', 'neko-murasaki', 'neko-genji', 'neko-torisetsu', 'neko-mamori', 'neko-umaredoshi', 'neko-kojiki1', 'neko-shintoki', 'neko-kojiki', 'neko-sangoku', 'neko-kasa', 'neko-tobira', 'neko-hoshi', 'neko-udemae', 'neko-kagami', 'neko-enuma', 'neko-edda', 'neko-sensei', 'neko-takara', 'neko-sora', 'neko-kami', 'neko-hatoga', 'neko-eigo', 'neko-uchu', 'neko-hai', 'neko-akubi', 'neko-tantei-akari', 'neko-jibun', 'neko-genpei', 'neko-genko', 'neko-kojiki2'];

$dir = dirname(__DIR__, 2) . '/.card_links';
if (!is_dir($dir)) @mkdir($dir, 0700, true);

function page_gone(): void {
  http_response_code(404);
  header('Content-Type: text/html; charset=utf-8');
  echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>カードが見つかりません｜家じまい123</title>'
    . '<body style="font-family:sans-serif;padding:32px;line-height:1.8;color:#24312B;background:#FBF6EC"><h1 style="font-size:1.3rem">カードが見つかりませんでした</h1>'
    . '<p>リンクの期限が切れたか、リンクが途中で切れている可能性があります。</p><p><a href="https://iejimai123.jp/cards/">無料で使えるカードの一覧へ</a></p></body>';
  exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
  $c = (string)($_GET['c'] ?? '');
  if (!preg_match('/^[' . ALPHA . ']{' . LEN . '}$/', $c)) page_gone();
  $p = $dir . '/' . $c . '.json';
  if (!is_file($p)) page_gone();
  $r = json_decode((string)file_get_contents($p), true);
  if (!is_array($r) || empty($r['u']) || (time() - (int)($r['t'] ?? 0)) > KEEP_DAYS * 86400) page_gone();
  $u = (string)$r['u']; preg_match('#^https://iejimai123\.jp/([a-z0-9-]+)/#', $u, $mm); $card = $mm[1] ?? '';
  $og = ['t' => '家じまい123のカード', 'i' => 'https://iejimai123.jp/assets/ogp.jpg', 'd' => ''];
  $ix = dirname(__DIR__) . '/' . $card . '/index.html';
  if ($card !== '' && is_file($ix)) { $h = (string)file_get_contents($ix, false, null, 0, 200000);
    if (preg_match('/<meta property="og:image" content="([^"]+)"/', $h, $x)) $og['i'] = $x[1];
    if (preg_match('/<meta property="og:title" content="([^"]+)"/', $h, $x)) $og['t'] = html_entity_decode($x[1], ENT_QUOTES, 'UTF-8');
    if (preg_match('/<meta property="og:description" content="([^"]+)"/', $h, $x)) $og['d'] = html_entity_decode($x[1], ENT_QUOTES, 'UTF-8'); }
  $title = trim((string)($r['ti'] ?? '')) !== '' ? (string)$r['ti'] : $og['t'];
  $desc = trim((string)($r['ds'] ?? '')) !== '' ? (string)$r['ds'] : $og['d'];
  $e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
  header('Content-Type: text/html; charset=utf-8');
  header('Cache-Control: no-store');
  header('Referrer-Policy: no-referrer');
  echo '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">'
    . '<title>' . $e($title) . '</title><meta property="og:type" content="website"><meta property="og:site_name" content="家じまい123">'
    . '<meta property="og:title" content="' . $e($title) . '"><meta property="og:description" content="' . $e($desc) . '"><meta property="og:image" content="' . $e($og['i']) . '">'
    . '<meta property="og:url" content="https://iejimai123.jp/s/' . $e($c) . '"><meta name="twitter:card" content="summary_large_image">'
    . '<meta http-equiv="refresh" content="0;url=' . $e($u) . '"></head><body style="font-family:sans-serif;padding:32px;background:#FBF6EC;color:#24312B">'
    . '<p>カードを開いています…</p><p><a href="' . $e($u) . '">開かないときはこちら</a></p>'
    . '<script>location.replace(' . json_encode($u, JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ');</script></body></html>';
  exit;
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function out(array $a, int $code = 200): void { http_response_code($code); echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(['ok' => false, 'error' => 'method'], 405);
if (!is_dir($dir)) out(['ok' => false, 'error' => 'server'], 500);
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '' && $origin !== 'https://iejimai123.jp') out(['ok' => false, 'error' => 'origin'], 403);

$ipKey = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|cardlink'), 0, 24);
$rl = $dir . '/.rate_' . $ipKey; $now = time();
$hits = is_file($rl) ? array_filter(array_map('intval', file($rl, FILE_IGNORE_NEW_LINES)), fn($t) => $t > $now - 3600) : [];
if (count($hits) >= MAX_IP_HR) out(['ok' => false, 'error' => 'rate'], 429);
$hits[] = $now; file_put_contents($rl, implode("\n", $hits), LOCK_EX);

$raw = file_get_contents('php://input', false, null, 0, MAX_URL + 1024);
$j = json_decode((string)$raw, true);
$u = is_array($j) ? (string)($j['u'] ?? '') : '';
$txt = is_array($j) ? preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', '', (string)($j['t'] ?? '')) : '';
$lines = array_values(array_filter(array_map('trim', explode("\n", (string)$txt)), 'strlen'));
$ti = mb_substr($lines[0] ?? '', 0, 60); $ds = mb_substr(implode(' ', array_slice($lines, 1)), 0, 120);
if ($u === '' || strlen($u) > MAX_URL || preg_match('/[\s<>"\'\\\\]/', $u)) out(['ok' => false, 'error' => 'url'], 400);
if (!preg_match('#^https://iejimai123\.jp/([a-z0-9-]+)/(\?[^\#]*)?\#.+$#', $u, $m) || !in_array($m[1], CARDS, true)) out(['ok' => false, 'error' => 'url'], 400);

// 同じアドレスなら同じ短いリンクを返す
$hk = $dir . '/.h_' . substr(hash('sha256', $u . '|' . $ti . '|' . $ds), 0, 32);
if (is_file($hk)) { $c0 = trim((string)file_get_contents($hk)); if (preg_match('/^[' . ALPHA . ']{' . LEN . '}$/', $c0) && is_file($dir . '/' . $c0 . '.json')) out(['ok' => true, 'url' => 'https://iejimai123.jp/s/' . $c0]); }
for ($i = 0; $i < 8; $i++) {
  $c = ''; for ($k = 0; $k < LEN; $k++) $c .= ALPHA[random_int(0, strlen(ALPHA) - 1)];
  $p = $dir . '/' . $c . '.json';
  $fh = @fopen($p, 'x'); if ($fh === false) continue;
  fwrite($fh, json_encode(['u' => $u, 't' => $now, 'ti' => $ti, 'ds' => $ds], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)); fclose($fh);
  file_put_contents($hk, $c, LOCK_EX);
  out(['ok' => true, 'url' => 'https://iejimai123.jp/s/' . $c]);
}
out(['ok' => false, 'error' => 'server'], 500);
