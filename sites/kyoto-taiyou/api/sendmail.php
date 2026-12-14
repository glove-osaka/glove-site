<?php
/* 管理ページから、事務所のアドレス（info@kyotosun.com）でメールを送る（ログインした人だけ）
   送ったメールの控えは、同じアドレスにも届く（送信済みの記録として残る） */
require __DIR__.'/_auth.php';
date_default_timezone_set('Asia/Tokyo');
mb_language('Japanese');mb_internal_encoding('UTF-8');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
const OFFICE_ADDR = 'info@kyotosun.com';
const OFFICE_NAME = '京都太陽行政書士事務所';
const SEND_MAX    = 50;   // 1時間に送れる数
function out($a,$code=200){http_response_code($code);echo json_encode($a,JSON_UNESCAPED_UNICODE);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST')out(['error'=>'使えない方法です'],405);
if(!auth_same_site())out(['error'=>'管理ページから送ってください'],403);
$me=auth_current();if(!$me)out(['error'=>'ログインし直してください','code'=>'auth'],401);
$in=json_decode((string)file_get_contents('php://input'),true);if(!is_array($in))out(['error'=>'内容を読み取れませんでした'],400);
$to=trim((string)($in['to']??''));
$subject=trim(preg_replace('/[\r\n]+/',' ',(string)($in['subject']??'')));
$body=str_replace(["\r\n","\r"],"\n",(string)($in['body']??''));
if(!filter_var($to,FILTER_VALIDATE_EMAIL))out(['error'=>'宛先のメールアドレスが正しくありません'],400);
if($subject==='')out(['error'=>'件名を入れてください'],400);
if(trim($body)==='')out(['error'=>'本文を入れてください'],400);
if(mb_strlen($subject)>200||mb_strlen($body)>20000)out(['error'=>'件名か本文が長すぎます'],400);
/* 送りすぎ防止 */
$cf=__DIR__.'/data/send-count.json';$c=auth_read($cf);$now=time();
$mine=array_values(array_filter((array)($c[$me['id']]??[]),function($t)use($now){return $t>$now-3600;}));
if(count($mine)>=SEND_MAX)out(['error'=>'1時間に送れる数を超えました。しばらくしてからお送りください'],429);
$h=function($s){return mb_encode_mimeheader($s,'UTF-8','B',"\r\n");};
$headers=implode("\r\n",[
  'From: '.$h(OFFICE_NAME).' <'.OFFICE_ADDR.'>',
  'Reply-To: '.OFFICE_ADDR,
  'Bcc: '.OFFICE_ADDR,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: base64',
  'Date: '.date('r'),
  'Message-ID: <'.bin2hex(random_bytes(12)).'@kyotosun.com>',
]);
$ok=mail($to,$h($subject),chunk_split(base64_encode(str_replace("\n","\r\n",$body))),$headers,'-f'.OFFICE_ADDR);
if(!$ok)out(['error'=>'サーバーから送れませんでした。時間をおいて、もう一度お試しください'],500);
$mine[]=$now;$c[$me['id']]=$mine;auth_write($cf,$c);
@file_put_contents(__DIR__.'/data/sent.jsonl',json_encode(['at'=>date('Y-m-d H:i'),'by'=>$me['name'],'to'=>$to,'subject'=>$subject],JSON_UNESCAPED_UNICODE)."\n",FILE_APPEND|LOCK_EX);
out(['ok'=>true]);
