<?php
/**
 * 京都太陽行政書士事務所 相談フォームの受付
 * ・相談内容（添付資料つき）を事務所のアドレスへ送る
 * ・お客様には受付の控えを送る
 * ・受付の控えを api/data/ に残す（外からは見られない）
 */
declare(strict_types=1);
date_default_timezone_set('Asia/Tokyo');
mb_language('Japanese');
mb_internal_encoding('UTF-8');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

/* ---------- 設定 ---------- */
const TO_ADDR     = 'info@kyotosun.com';          // 相談が届くアドレス
const FROM_ADDR   = 'no-reply@kyotosun.com';           // 送り主（このサーバーのドメイン）
const OFFICE_NAME = '京都太陽行政書士事務所';
const OFFICE_TEL  = '075-312-6647';
const MAX_FILES   = 3;
const MAX_BYTES   = 3 * 1024 * 1024;
const ALLOWED     = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/gif' => 'gif', 'application/pdf' => 'pdf'];
const RATE_MAX    = 5;      // 同じ相手から1時間に受け付ける件数
const DATA_DIR    = __DIR__ . '/data';

function out(int $code, array $o): void { http_response_code($code); echo json_encode($o, JSON_UNESCAPED_UNICODE); exit; }
function clean(string $s, int $max = 2000): string {
  $s = str_replace(["\r\n", "\r"], "\n", $s);
  $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
  return mb_substr(trim($s), 0, $max);
}
function oneLine(string $s, int $max = 200): string { return mb_substr(trim(preg_replace('/[\r\n\t]+/', ' ', $s) ?? ''), 0, $max); }
function hdr(string $s): string { return mb_encode_mimeheader(oneLine($s), 'UTF-8', 'B', "\r\n"); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['error' => '送信の方法が正しくありません']);

/* ---------- 迷惑送信の対策 ---------- */
if (!empty($_POST['website'])) out(200, ['ok' => true]);                   // 人には見えない欄に入力があれば機械とみなす
$elapsed = (int)($_POST['elapsed'] ?? 0);
if ($elapsed > 0 && $elapsed < 3) out(400, ['error' => '入力が早すぎます。もう一度お試しください']);
if (!is_dir(DATA_DIR)) @mkdir(DATA_DIR, 0700, true);
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$rateFile = DATA_DIR . '/rate.json';
$rate = is_file($rateFile) ? (json_decode((string)file_get_contents($rateFile), true) ?: []) : [];
$now = time(); $key = hash('sha256', $ip);
$rate = array_filter($rate, fn($ts) => is_array($ts) && count(array_filter($ts, fn($t) => $t > $now - 3600)) > 0);
$mine = array_values(array_filter($rate[$key] ?? [], fn($t) => $t > $now - 3600));
if (count($mine) >= RATE_MAX) out(429, ['error' => '短い時間に何度も送信されています。お電話でご連絡ください']);

/* ---------- 入力 ---------- */
$recRaw = $_POST['rec'] ?? '';
$rec = json_decode(is_string($recRaw) ? $recRaw : '', true);
if (!is_array($rec)) out(400, ['error' => '入力内容を読み取れませんでした']);
$type    = in_array($rec['type'] ?? '', ['企業', '個人'], true) ? $rec['type'] : '';
$topics  = array_slice(array_map(fn($t) => oneLine((string)$t, 60), (array)($rec['topics'] ?? [])), 0, 20);
$name    = oneLine((string)($rec['name'] ?? ''), 80);
$company = oneLine((string)($rec['company'] ?? ''), 120);
$tel     = oneLine((string)($rec['tel'] ?? ''), 30);
$mail    = oneLine((string)($rec['mail'] ?? ''), 200);
$timing  = oneLine((string)($rec['timing'] ?? ''), 60);
$how     = oneLine((string)($rec['how'] ?? ''), 60);
$contact = oneLine((string)($rec['contact'] ?? ''), 30);
$times   = array_slice(array_map(fn($t) => oneLine((string)$t, 40), (array)($rec['time'] ?? [])), 0, 6);
$msg     = clean((string)($rec['msg'] ?? ''), 4000);
$no      = preg_match('/^[KP]\d{6}-\d{4}$/', (string)($rec['no'] ?? '')) ? (string)$rec['no'] : (($type === '企業' ? 'K' : 'P') . date('ymd-Hi'));

if ($type === '' || !$topics || $name === '' || ($tel === '' && $mail === '')) out(400, ['error' => '必須の項目が足りません']);
if ($mail !== '' && !filter_var($mail, FILTER_VALIDATE_EMAIL)) out(400, ['error' => 'メールアドレスの形が正しくありません']);
if (($_POST['agree'] ?? '') !== '1') out(400, ['error' => '個人情報保護方針への同意が必要です']);

/* ---------- 添付資料 ---------- */
$atts = [];
if (!empty($_FILES['files']) && is_array($_FILES['files']['name'])) {
  $finfo = new finfo(FILEINFO_MIME_TYPE);
  $n = count($_FILES['files']['name']);
  for ($i = 0; $i < $n && count($atts) < MAX_FILES; $i++) {
    if ($_FILES['files']['error'][$i] !== UPLOAD_ERR_OK) continue;
    $tmp = $_FILES['files']['tmp_name'][$i];
    if (!is_uploaded_file($tmp) || filesize($tmp) > MAX_BYTES) continue;
    $mime = $finfo->file($tmp) ?: '';
    if (!isset(ALLOWED[$mime])) continue;
    $base = preg_replace('/[^\p{L}\p{N}._ -]/u', '_', basename((string)$_FILES['files']['name'][$i])) ?? 'file';
    $base = mb_substr(preg_replace('/\.[^.]*$/', '', $base) ?? 'file', 0, 60) . '.' . ALLOWED[$mime];
    $atts[] = ['name' => $base, 'mime' => $mime, 'data' => (string)file_get_contents($tmp)];
  }
}

/* ---------- メールを組み立てて送る ---------- */
function sendMail(string $to, string $subject, string $body, string $replyTo = '', array $atts = []): bool {
  $from = hdr(OFFICE_NAME . ' 受付') . ' <' . FROM_ADDR . '>';
  $headers = ['From: ' . $from, 'MIME-Version: 1.0'];
  if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
  $bodyEnc = chunk_split(base64_encode($body));
  if (!$atts) {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'Content-Transfer-Encoding: base64';
    $data = $bodyEnc;
  } else {
    $b = '=_kt_' . bin2hex(random_bytes(12));
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $b . '"';
    $data = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $bodyEnc;
    foreach ($atts as $a) {
      $fn = hdr($a['name']);
      $data .= "--$b\r\nContent-Type: {$a['mime']}; name=\"$fn\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$fn\"\r\n\r\n" . chunk_split(base64_encode($a['data']));
    }
    $data .= "--$b--\r\n";
  }
  return mail($to, hdr($subject), $data, implode("\r\n", $headers), '-f' . FROM_ADDR);
}

$lines = [
  '【新しいご相談】ホームページの相談フォームから届きました。',
  '',
  '受付番号　：' . $no,
  '受付日時　：' . date('Y-m-d H:i'),
  '区分　　　：' . $type . 'のご相談',
  'お名前　　：' . $name . ' 様',
];
if ($company !== '') $lines[] = '会社名　　：' . $company;
$lines[] = '電話　　　：' . ($tel ?: '（なし）');
$lines[] = 'メール　　：' . ($mail ?: '（なし）');
$lines[] = '相談の種類：' . implode('、', $topics);
$lines[] = '時期　　　：' . ($timing ?: '（未記入）');
$lines[] = '相談方法　：' . ($how ?: '（未記入）');
$lines[] = '連絡の希望：' . ($contact ?: '（未記入）') . ($times ? '（' . implode('、', $times) . '）' : '');
$lines[] = '添付資料　：' . ($atts ? implode('、', array_column($atts, 'name')) : 'なし');
$lines[] = '';
$lines[] = '―― ご相談の内容 ――';
$lines[] = $msg !== '' ? $msg : '（記入なし）';
$lines[] = '';
$lines[] = $mail !== '' ? 'このメールに返信すると、お客様あてに返信できます。' : 'メールアドレスの記入がないため、お電話でご連絡ください。';
$body = implode("\n", $lines);

$ok = sendMail(TO_ADDR, '【新しいご相談】' . $type . '　' . $name . ' 様（' . $no . '）', $body, $mail, $atts);
if (!$ok) out(500, ['error' => '送信できませんでした。お手数ですが、お電話でご連絡ください']);

if ($mail !== '') {
  $ack = $name . " 様\n\nこのたびは" . OFFICE_NAME . "にご相談いただき、誠にありがとうございます。\n下記の内容で受け付けました。内容を確認のうえ、2営業日以内にご連絡いたします。\n\n"
       . "受付番号　：$no\nご相談の種類：" . implode('、', $topics) . "\n\n"
       . "このメールは送信専用のアドレスから自動でお送りしています。\nご返信の際は " . TO_ADDR . " あてにお願いいたします。\nお急ぎの方はお電話（" . OFFICE_TEL . "／9:00〜18:00・暦通り）でご連絡ください。\n\n――――――――――――――――\n" . OFFICE_NAME . "\n電話 " . OFFICE_TEL . "\nメール " . TO_ADDR . "\n";
  sendMail($mail, '【' . OFFICE_NAME . '】ご相談を受け付けました（受付番号 ' . $no . '）', $ack, TO_ADDR);
}

/* ---------- 控えを残す ---------- */
$mine[] = $now; $rate[$key] = $mine;
@file_put_contents($rateFile, json_encode($rate), LOCK_EX);
/* 添付資料を、管理ページで見られるようにサーバー内（外から見えない場所）に保存 */
$saved = [];
if ($atts) {
  $dir = DATA_DIR . '/files/' . $no . '-' . bin2hex(random_bytes(3));
  if (@mkdir($dir, 0755, true)) {
    foreach ($atts as $i => $a) {
      $fn = ($i + 1) . '.' . ALLOWED[$a['mime']];
      if (@file_put_contents($dir . '/' . $fn, $a['data']) !== false) $saved[] = ['name' => $a['name'], 'key' => basename($dir) . '/' . $fn];
    }
  }
}
$log = ['no' => $no, 'at' => date('Y-m-d H:i'), 'type' => $type, 'topics' => $topics, 'name' => $name, 'company' => $company, 'tel' => $tel, 'mail' => $mail,
        'timing' => $timing, 'how' => $how, 'contact' => $contact, 'time' => $times, 'msg' => $msg, 'files' => $saved ?: array_column($atts, 'name'), 'status' => '未対応'];
@file_put_contents(DATA_DIR . '/inquiries.jsonl', json_encode($log, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

out(200, ['ok' => true, 'no' => $no]);
