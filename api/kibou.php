<?php
/* 私立六猫学園「授業の希望を出す」の受け取り口
   置く場所：/api/kibou.php
   ためる場所：公開フォルダの外（公開フォルダの1つ上の neko-kibou）。外から直接は見られない
   お手紙には、送った人の番地（IP）を残さない。1日の回数を数えるためだけに、元に戻せない形で当日分だけ使う */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');header('X-Content-Type-Options: nosniff');header('Cache-Control: no-store');
function kotae(int $c, array $a): never { http_response_code($c); echo json_encode($a); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') kotae(405, ['ok'=>false]);
$host = strtolower((string)parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST));
if (!preg_match('/^(www\.)?iejimai123\.jp$/', $host)) kotae(403, ['ok'=>false]);
$raw = (string)file_get_contents('php://input', false, null, 0, 6000);
$d = json_decode($raw, true); if (!is_array($d)) kotae(400, ['ok'=>false]);
foreach (['q','s','n','l','h'] as $k) if (isset($d[$k]) && !is_string($d[$k])) kotae(400, ['ok'=>false]);
if (($d['h'] ?? '') !== '') kotae(200, ['ok'=>true]); /* 人には見えない欄。機械が書いた時は、受け取ったふりをする */
function seiri(string $s): string { $s = preg_replace('/[\x{0000}-\x{0009}\x{000B}-\x{001F}\x{007F}\x{200B}-\x{200F}\x{202A}-\x{202E}\x{2066}-\x{2069}]/u', '', $s); return $s === null ? '' : trim($s); }
$q = seiri($d['q'] ?? ''); $n = seiri($d['n'] ?? ''); $s = $d['s'] ?? ''; $l = $d['l'] ?? 'ja';
$len = mb_strlen($q, 'UTF-8');
if ($len < 2 || $len > 200 || mb_strlen($n, 'UTF-8') > 10) kotae(400, ['ok'=>false]);
if (!in_array($s, ['','nihonshi','sekaishi','nihonbun','sekaibun','kokugo','sansu','rika','shakai','eigo','uchu','horitsu','iryo','bunka','sonota'], true) || !in_array($l, ['ja','k','en','zh','ko','es','fr'], true)) kotae(400, ['ok'=>false]);
$m = preg_replace('/[-－ー―‐\s()（）]/u', '', mb_convert_kana($q.' '.$n, 'as', 'UTF-8'));
if (preg_match('/[\w.+-]+@[\w-]+\.|https?:|www\.|\d{9,}/iu', (string)$m)) kotae(400, ['ok'=>false]);
$dir = getenv('NEKO_KIBOU_DIR') ?: dirname(rtrim((string)$_SERVER['DOCUMENT_ROOT'], '/')).'/neko-kibou';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) kotae(500, ['ok'=>false]);
$t = new DateTimeImmutable('now', new DateTimeZone('Asia/Tokyo')); $hi = $t->format('Y-m-d');
/* 1人 1日5通、全体で 1日300通まで */
$f = @fopen($dir.'/kaisu.json', 'c+'); if (!$f || !flock($f, LOCK_EX)) kotae(500, ['ok'=>false]);
$c = json_decode((string)stream_get_contents($f), true);
if (!is_array($c) || ($c['d'] ?? '') !== $hi) $c = ['d'=>$hi, 'k'=>bin2hex(random_bytes(16)), 'n'=>0, 'p'=>[]];
$p = substr(hash_hmac('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? ''), $c['k']), 0, 20);
if ($c['n'] >= 300 || ($c['p'][$p] ?? 0) >= 5) kotae(429, ['ok'=>false]);
$gyo = json_encode(['id'=>$t->format('ymdHis').bin2hex(random_bytes(2)), 'at'=>$t->format(DATE_ATOM), 'kamoku'=>$s, 'q'=>$q, 'pen'=>$n, 'lang'=>$l, 'jotai'=>'mi'], JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE)."\n";
if (@file_put_contents($dir.'/tegami-'.$t->format('Y-m').'.jsonl', $gyo, FILE_APPEND|LOCK_EX) === false) kotae(500, ['ok'=>false]);
$c['n']++; $c['p'][$p] = ($c['p'][$p] ?? 0) + 1; ftruncate($f, 0); rewind($f); fwrite($f, json_encode($c)); fflush($f); flock($f, LOCK_UN);
kotae(200, ['ok'=>true]);
