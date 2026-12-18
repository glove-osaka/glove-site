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
function admin_ok($k){ $c=cfg(); return is_string($k) && strlen($c['admin_key'])>=8 && hash_equals($c['admin_key'],$k); }
function same_site(){ $o=$_SERVER['HTTP_ORIGIN']??($_SERVER['HTTP_REFERER']??''); return $o==='' || preg_match('#^https?://(www\.)?glove-japan\.com#',$o); }
function tag($id){ return '[GB-'.$id.']'; }
function send_mail($to,$subject,$body,$id){
  $c=cfg(); $sub=$subject; if(strpos($sub,tag($id))===false) $sub.=' '.tag($id);
  $from=mb_encode_mimeheader($c['from_name']).' <'.$c['from'].'>';
  $h="From: $from\r\nReply-To: {$c['from']}\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64";
  return mail($to, mb_encode_mimeheader($sub,'UTF-8'), chunk_split(base64_encode($body)), $h, '-f'.$c['from']);
}
// ===== ログインと会員データ（サーバー保存） =====
function pdir(){ return __DIR__.'/../../../bridge_private/'; }
function jload($n,$def){ $f=pdir().$n; if(!is_file($f)) return $def; $j=json_decode(file_get_contents($f),true); return is_array($j)?$j:$def; }
function jstore($n,$d){ $f=pdir().$n; $t=$f.'.tmp'; file_put_contents($t,json_encode($d,JSON_UNESCAPED_UNICODE),LOCK_EX); @chmod($t,0600); rename($t,$f); }
function sess(){ if(session_status()!==PHP_SESSION_ACTIVE){ session_name('gbsess'); session_set_cookie_params(['lifetime'=>0,'path'=>'/bridge/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']); session_start(); } }
function me(){ sess(); $u=$_SESSION['u']??null; if(!$u) return null; $A=jload('accounts.json',['users'=>[]]); $a=$A['users'][$u]??null; if(!$a||!empty($a['off'])) return null;
  if($a['role']==='partner'){ $S=jload('state.json',[]); $P=$S['partners'][$a['pid']??'']??null; if(!$P||!empty($P['ended'])) return null; } // 契約が終わったパートナーは入れない
  return ['id'=>$u,'role'=>$a['role'],'org'=>$a['org']??null,'pid'=>$a['pid']??null,'staff'=>$a['staff']??null,'must'=>!empty($a['must'])]; }
// 操作の記録（運営が後から確かめる）
function audit($who,$act,$detail=''){ $f=pdir().'audit.log'; if(is_file($f)&&filesize($f)>3000000) @rename($f,$f.'.old');
  @file_put_contents($f,json_encode(['at'=>date('Y-m-d H:i:s'),'who'=>$who,'act'=>$act,'d'=>mb_substr((string)$detail,0,300),'ip'=>$_SERVER['REMOTE_ADDR']??''],JSON_UNESCAPED_UNICODE)."\n",FILE_APPEND|LOCK_EX); @chmod($f,0600); }
function mail_plain($to,$sub,$body){ $c=cfg(); $from=mb_encode_mimeheader($c['from_name']??'GLOVE Business Bridge').' <'.($c['from']??'info@glove-japan.com').'>';
  return @mail($to,mb_encode_mimeheader($sub,'UTF-8'),chunk_split(base64_encode($body)),"From: $from\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64",'-f'.($c['from']??'info@glove-japan.com')); }
function need($roles=null){ $m=me(); if(!$m) out(['error'=>'ログインしてください','login'=>true],401); if($roles && !in_array($m['role'],(array)$roles,true)) out(['error'=>'この操作はできません'],403); return $m; }
function post_only(){ if($_SERVER['REQUEST_METHOD']!=='POST') out(['error'=>'POSTのみ'],405); if(!same_site()) out(['error'=>'このサイトからのみ使えます'],403); }
