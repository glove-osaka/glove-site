<?php
/* 管理ページのログイン窓口 */
require __DIR__.'/_auth.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function out($a,$code=200){http_response_code($code);echo json_encode($a,JSON_UNESCAPED_UNICODE);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST')out(['error'=>'使えない方法です'],405);
if(!auth_same_site())out(['error'=>'管理ページから操作してください'],403);
$in=json_decode((string)file_get_contents('php://input'),true);if(!is_array($in))$in=[];
$act=(string)($in['action']??'');
$users=auth_users();
function valid_id($s){return (bool)preg_match('/^[A-Za-z0-9_.\-]{3,30}$/',$s);}
function valid_pw($s){return mb_strlen($s)>=8&&mb_strlen($s)<=100;}

/* 打ち間違いが続いたら15分止める */
const FAILS=__DIR__.'/data/login-fail.json';
function fail_check(){$ip=hash('sha256',($_SERVER['REMOTE_ADDR']??'').'kt');$f=auth_read(FAILS);$n=time();$a=array_values(array_filter((array)($f[$ip]??[]),function($t)use($n){return $t>$n-900;}));if(count($a)>=10)out(['error'=>'間違いが続いたため、15分ほどお待ちください'],429);return [$ip,$f,$a];}
function fail_add($c){[$ip,$f,$a]=$c;$a[]=time();$f[$ip]=$a;auth_write(FAILS,$f);}

if($act==='status')out(['setup'=>!$users,'user'=>auth_current()]);

if($act==='setup'){
  if($users)out(['error'=>'すでに登録が済んでいます'],403);
  $id=trim((string)($in['id']??''));$name=trim((string)($in['name']??''));$pw=(string)($in['pass']??'');
  if(!valid_id($id))out(['error'=>'IDは半角英数字3〜30文字で決めてください'],400);
  if($name==='')out(['error'=>'お名前を入れてください'],400);
  if(!valid_pw($pw))out(['error'=>'パスワードは8文字以上で決めてください'],400);
  auth_write(AUTH_USERS,[['id'=>$id,'name'=>$name,'hash'=>password_hash($pw,PASSWORD_DEFAULT)]]);
  auth_issue($id);out(['ok'=>true,'user'=>['id'=>$id,'name'=>$name]]);
}

if($act==='login'){
  $c=fail_check();
  $id=trim((string)($in['id']??''));$pw=(string)($in['pass']??'');
  foreach($users as $u){if(hash_equals($u['id'],$id)&&password_verify($pw,$u['hash'])){auth_issue($u['id']);out(['ok'=>true,'user'=>['id'=>$u['id'],'name'=>$u['name']]]);}}
  fail_add($c);out(['error'=>'IDかパスワードが違います'],403);
}

if($act==='logout'){auth_logout();out(['ok'=>true]);}

/* ここから先はログインした人だけ */
$me=auth_current();if(!$me)out(['error'=>'ログインしてください','code'=>'auth'],401);

if($act==='users')out(['users'=>array_map(function($u){return ['id'=>$u['id'],'name'=>$u['name']];},$users)]);

if($act==='addUser'){
  $id=trim((string)($in['id']??''));$name=trim((string)($in['name']??''));$pw=(string)($in['pass']??'');
  if(!valid_id($id))out(['error'=>'IDは半角英数字3〜30文字で決めてください'],400);
  if($name==='')out(['error'=>'お名前を入れてください'],400);
  if(!valid_pw($pw))out(['error'=>'パスワードは8文字以上で決めてください'],400);
  foreach($users as $u){if($u['id']===$id)out(['error'=>'そのIDはすでに使われています'],400);}
  $users[]=['id'=>$id,'name'=>$name,'hash'=>password_hash($pw,PASSWORD_DEFAULT)];auth_write(AUTH_USERS,$users);out(['ok'=>true]);
}

if($act==='delUser'){
  $id=(string)($in['id']??'');if($id===$me['id'])out(['error'=>'ご自分は消せません'],400);
  $users=array_values(array_filter($users,function($u)use($id){return $u['id']!==$id;}));auth_write(AUTH_USERS,$users);
  $t=auth_read(AUTH_TOKENS);foreach($t as $k=>$v){if($v['uid']===$id)unset($t[$k]);}auth_write(AUTH_TOKENS,$t);
  out(['ok'=>true]);
}

if($act==='changePass'){
  $old=(string)($in['old']??'');$new=(string)($in['pass']??'');
  if(!valid_pw($new))out(['error'=>'新しいパスワードは8文字以上にしてください'],400);
  foreach($users as $i=>$u){if($u['id']===$me['id']){
    if(!password_verify($old,$u['hash']))out(['error'=>'今のパスワードが違います'],403);
    $users[$i]['hash']=password_hash($new,PASSWORD_DEFAULT);auth_write(AUTH_USERS,$users);out(['ok'=>true]);
  }}
}
out(['error'=>'使えない操作です'],400);
