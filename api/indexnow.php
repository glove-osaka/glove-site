<?php
/* 家じまい123：サイトマップの全ページを IndexNow（Bing など）へ知らせる。合言葉つきで呼んだ時だけ動く */
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
if (!hash_equals('0aedfb35a1721e9834aa56a4', (string)($_GET['t'] ?? ''))) { http_response_code(403); echo '{"ok":false}'; exit; }
$key = '963addafc729cddc635b1c5ffd4d4131';
$xml = @file_get_contents(__DIR__ . '/../sitemap.xml');
preg_match_all('#<loc>([^<]+)</loc>#', (string)$xml, $m);
$urls = array_values(array_unique($m[1]));
if (!empty($_GET['u'])) { $urls = array_values(array_filter($urls, fn($x) => strpos($x, (string)$_GET['u']) !== false)); }
$body = json_encode(['host' => 'iejimai123.jp', 'key' => $key, 'keyLocation' => 'https://iejimai123.jp/' . $key . '.txt', 'urlList' => $urls], JSON_UNESCAPED_SLASHES);
$out = [];
foreach (['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'] as $ep) {
  $ch = curl_init($ep);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_HTTPHEADER => ['Content-Type: application/json; charset=utf-8'], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20]);
  $r = curl_exec($ch); $out[$ep] = ['code' => curl_getinfo($ch, CURLINFO_HTTP_CODE), 'body' => substr((string)$r, 0, 200)]; curl_close($ch);
}
echo json_encode(['ok' => true, 'count' => count($urls), 'result' => $out], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
