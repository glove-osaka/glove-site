<?php
/* サイトの内容（お知らせ・料金・連絡先・支払い条件）をサーバーに保存し、公開ページに反映する
   GET  : 誰でも読める（公開ページが表示に使う）
   POST : 管理ページから保存（合言葉なし。同じサイトからの保存だけ受け付ける） */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
const KEYS = ['info','news','fees','terms'];
const FILE = __DIR__.'/data/site.json';
const FAIL = __DIR__.'/data/save-count.json';
function out($a,$code=200){http_response_code($code);echo json_encode($a,JSON_UNESCAPED_UNICODE);exit;}
function readAll(){if(!is_file(FILE))return new stdClass();$j=json_decode((string)file_get_contents(FILE),true);return is_array($j)?$j:new stdClass();}
if($_SERVER['REQUEST_METHOD']==='GET')out(readAll());
if($_SERVER['REQUEST_METHOD']!=='POST')out(['error'=>'使えない方法です'],405);
if(!is_dir(__DIR__.'/data'))@mkdir(__DIR__.'/data',0755,true);
/* 合言葉なし。ほかのサイトからの書き換えを防ぐため、同じサイト（管理ページ）からの保存だけ受け付ける */
$host=strtolower(preg_replace('/:\d+$/','',$_SERVER['HTTP_HOST']??''));
$src=$_SERVER['HTTP_ORIGIN']??($_SERVER['HTTP_REFERER']??'');
if($src===''||strtolower((string)parse_url($src,PHP_URL_HOST))!==$host)out(['error'=>'管理ページから保存してください'],403);
/* 短い時間に大量の保存が来たら止める（1時間に60回まで） */
$ip=hash('sha256',($_SERVER['REMOTE_ADDR']??'').'kt');
$f=is_file(FAIL)?(json_decode((string)file_get_contents(FAIL),true)?:[]):[];
$now=time();foreach($f as $k=>$v){$f[$k]=array_values(array_filter((array)$v,function($t)use($now){return $t>$now-3600;}));if(!$f[$k])unset($f[$k]);}
if(count($f[$ip]??[])>=60)out(['error'=>'保存が多すぎます。しばらくしてからお試しください'],429);
$f[$ip][]=$now;file_put_contents(FAIL,json_encode($f),LOCK_EX);
$in=json_decode((string)file_get_contents('php://input'),true);
if(!is_array($in))out(['error'=>'内容を読み取れませんでした'],400);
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
