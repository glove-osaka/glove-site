<?php
/* 管理ページのログイン（IDとパスワード）
   ・ログインできる人とパスワードは、サーバーの中（data/users.json）にだけ、暗号化して保存する。GitHubには置かない
   ・ログインすると30日間有効の「通行証」をブラウザに渡す（ほかのページからは読めない形） */
const AUTH_USERS  = __DIR__.'/data/users.json';
const AUTH_TOKENS = __DIR__.'/data/tokens.json';
const AUTH_DAYS   = 30;
function auth_dir(){if(!is_dir(__DIR__.'/data'))@mkdir(__DIR__.'/data',0755,true);}
function auth_read($f){if(!is_file($f))return [];$j=json_decode((string)file_get_contents($f),true);return is_array($j)?$j:[];}
function auth_write($f,$a){auth_dir();return file_put_contents($f,json_encode($a,JSON_UNESCAPED_UNICODE),LOCK_EX)!==false;}
function auth_users(){return auth_read(AUTH_USERS);}
function auth_same_site(){
  $host=strtolower(preg_replace('/:\d+$/','',$_SERVER['HTTP_HOST']??''));
  $src=$_SERVER['HTTP_ORIGIN']??($_SERVER['HTTP_REFERER']??'');
  return $src!==''&&strtolower((string)parse_url($src,PHP_URL_HOST))===$host;
}
function auth_cookie($val,$exp){
  setcookie('kt_auth',$val,['expires'=>$exp,'path'=>'/','secure'=>!empty($_SERVER['HTTPS'])||($_SERVER['SERVER_PORT']??'')=='443','httponly'=>true,'samesite'=>'Strict']);
}
function auth_issue($uid){
  $t=bin2hex(random_bytes(32));$all=auth_read(AUTH_TOKENS);$now=time();
  foreach($all as $k=>$v){if(($v['exp']??0)<$now)unset($all[$k]);}
  $all[hash('sha256',$t)]=['uid'=>$uid,'exp'=>$now+AUTH_DAYS*86400];
  auth_write(AUTH_TOKENS,$all);auth_cookie($t,$now+AUTH_DAYS*86400);
}
function auth_current(){
  $t=$_COOKIE['kt_auth']??'';if(!$t)return null;
  $all=auth_read(AUTH_TOKENS);$r=$all[hash('sha256',$t)]??null;
  if(!$r||$r['exp']<time())return null;
  foreach(auth_users() as $u){if($u['id']===$r['uid'])return ['id'=>$u['id'],'name'=>$u['name']];}
  return null;
}
function auth_logout(){
  $t=$_COOKIE['kt_auth']??'';if($t){$all=auth_read(AUTH_TOKENS);unset($all[hash('sha256',$t)]);auth_write(AUTH_TOKENS,$all);}
  auth_cookie('',time()-3600);
}
