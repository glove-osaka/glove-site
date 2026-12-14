<?php
/* 管理ページ用：フォームから届いた相談の一覧と添付資料（ログインした人だけ） */
require __DIR__.'/_auth.php';
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function out($a,$code=200){header('Content-Type: application/json; charset=utf-8');http_response_code($code);echo json_encode($a,JSON_UNESCAPED_UNICODE);exit;}
if(!auth_current())out(['error'=>'ログインしてください','code'=>'auth'],401);
$DATA=__DIR__.'/data';

/* 添付資料を開く */
if(isset($_GET['file'])){
  $k=(string)$_GET['file'];
  if(!preg_match('/^[KP]\d{6}-\d{4}-[0-9a-f]{6}\/\d{1,2}\.(jpg|png|gif|pdf)$/',$k))out(['error'=>'ファイルが見つかりません'],404);
  $path=$DATA.'/files/'.$k;
  if(!is_file($path))out(['error'=>'ファイルが見つかりません'],404);
  $types=['jpg'=>'image/jpeg','png'=>'image/png','gif'=>'image/gif','pdf'=>'application/pdf'];
  $ext=pathinfo($path,PATHINFO_EXTENSION);
  header('Content-Type: '.$types[$ext]);
  header('Content-Length: '.filesize($path));
  header('Content-Disposition: inline; filename="'.basename($path).'"');
  readfile($path);exit;
}

/* 一覧（新しい順） */
$list=[];
$f=$DATA.'/inquiries.jsonl';
if(is_file($f)){
  foreach(file($f,FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES) as $line){$r=json_decode($line,true);if(is_array($r)&&!empty($r['no']))$list[]=$r;}
}
out(['items'=>array_reverse($list)]);
