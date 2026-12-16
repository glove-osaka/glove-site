<?php
// GLOVE Business Bridge：サーバー側の共通処理
// 秘密の設定は公開フォルダの外（glove-japan.com/bridge_private/config.php）に置きます
mb_language('uni'); mb_internal_encoding('UTF-8');
date_default_timezone_set('Asia/Tokyo');
function cfg(){ static $c=null; if($c===null){ $f=__DIR__.'/../../../bridge_private/config.php'; if(!is_file($f)) out(['error'=>'サーバーの設定ファイルがまだありません'],503); $c=require $f; } return $c; }
function out($a,$code=200){ http_response_code($code); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); echo json_encode($a,JSON_UNESCAPED_UNICODE); exit; }
function body(){ $j=json_decode(file_get_contents('php://input'),true); return is_array($j)?$j:[]; }
function dataf(){ return __DIR__.'/../../../bridge_private/mail_data.json'; }
function load(){ $f=dataf(); if(!is_file($f)) return ['cases'=>[],'seen'=>[],'log'=>[]]; $j=json_decode(file_get_contents($f),true); return is_array($j)?$j:['cases'=>[],'seen'=>[],'log'=>[]]; }
function store($d){ $f=dataf(); $t=$f.'.tmp'; file_put_contents($t,json_encode($d,JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT),LOCK_EX); rename($t,$f); }
function lockrun($fn){ $h=fopen(__DIR__.'/../../../bridge_private/.lock','c'); flock($h,LOCK_EX); try{ return $fn(); } finally { flock($h,LOCK_UN); fclose($h); } }
function admin_ok($k){ $c=cfg(); return is_string($k) && strlen($c['admin_key'])>=12 && hash_equals($c['admin_key'],$k); }
function same_site(){ $o=$_SERVER['HTTP_ORIGIN']??($_SERVER['HTTP_REFERER']??''); return $o==='' || preg_match('#^https?://(www\.)?glove-japan\.com#',$o); }
function tag($id){ return '[GB-'.$id.']'; }
function send_mail($to,$subject,$body,$id){
  $c=cfg(); $sub=$subject; if(strpos($sub,tag($id))===false) $sub.=' '.tag($id);
  $from=mb_encode_mimeheader($c['from_name']).' <'.$c['from'].'>';
  $h="From: $from\r\nReply-To: {$c['from']}\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64";
  return mail($to, mb_encode_mimeheader($sub,'UTF-8'), chunk_split(base64_encode($body)), $h, '-f'.$c['from']);
}
