<?php
/* サイトの内容（お知らせ・料金・連絡先・支払い条件）をサーバーに保存し、公開ページに反映する
   GET  : 誰でも読める（公開ページが表示に使う）
   POST : 管理画面から保存（合言葉が必要）
   合言葉はGitHubには置かない。最初に保存した人が決めた合言葉を、サーバーの中（data/pass.json）にだけ暗号化して保存する。
   忘れたときは、エックスサーバーのファイル管理で data/pass.json を消すと、次の保存で決め直せる。 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
const PASS_FILE = __DIR__.'/data/pass.json';
const KEYS = ['info','news','fees','terms'];
const FILE = __DIR__.'/data/site.json';
const FAIL = __DIR__.'/data/fail.json';
function out($a,$code=200){http_response_code($code);echo json_encode($a,JSON_UNESCAPED_UNICODE);exit;}
function readAll(){if(!is_file(FILE))return new stdClass();$j=json_decode((string)file_get_contents(FILE),true);return is_array($j)?$j:new stdClass();}
if($_SERVER['REQUEST_METHOD']==='GET')out(readAll());
if($_SERVER['REQUEST_METHOD']!=='POST')out(['error'=>'使えない方法です'],405);
if(!is_dir(__DIR__.'/data'))@mkdir(__DIR__.'/data',0755,true);
/* 合言葉の打ち間違いが続いたら、しばらく受け付けない */
$ip=hash('sha256',($_SERVER['REMOTE_ADDR']??'').'kt');
$f=is_file(FAIL)?(json_decode((string)file_get_contents(FAIL),true)?:[]):[];
$now=time();foreach($f as $k=>$v){if($v['t']<$now-900)unset($f[$k]);}
if(isset($f[$ip])&&$f[$ip]['n']>=8)out(['error'=>'合言葉の間違いが続いたため、15分ほどお待ちください','code'=>'lock'],429);
$in=json_decode((string)file_get_contents('php://input'),true);
if(!is_array($in))out(['error'=>'内容を読み取れませんでした'],400);
$pass=(string)($in['pass']??'');
if(!is_file(PASS_FILE)){
  if(mb_strlen($pass)<8)out(['error'=>'合言葉は8文字以上で決めてください','code'=>'auth'],403);
  file_put_contents(PASS_FILE,json_encode(['h'=>password_hash($pass,PASSWORD_DEFAULT)]),LOCK_EX);
}
$ph=json_decode((string)file_get_contents(PASS_FILE),true)['h']??'';
if(!password_verify($pass,$ph)){
  $f[$ip]=['n'=>($f[$ip]['n']??0)+1,'t'=>$now];file_put_contents(FAIL,json_encode($f),LOCK_EX);
  out(['error'=>'合言葉が違います','code'=>'auth'],403);
}
if(($in['action']??'')==='check')out(['ok'=>true]);
$key=(string)($in['key']??'');
if(!in_array($key,KEYS,true))out(['error'=>'保存できない項目です'],400);
$val=$in['val']??null;
if($val!==null&&!is_array($val))out(['error'=>'内容の形式が正しくありません'],400);
$enc=json_encode($val,JSON_UNESCAPED_UNICODE);
if(strlen($enc)>300000)out(['error'=>'内容が大きすぎます'],400);
$all=(array)readAll();
if($val===null)unset($all[$key]);else $all[$key]=$val;
if(is_file(FILE))@copy(FILE,__DIR__.'/data/site.bak.json');
if(file_put_contents(FILE,json_encode($all,JSON_UNESCAPED_UNICODE),LOCK_EX)===false)out(['error'=>'サーバーに書き込めませんでした'],500);
out(['ok'=>true]);
