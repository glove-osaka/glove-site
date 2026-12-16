<?php
// AIの窓口：文面作成・作り直し・翻訳（glove-japan.com上で使う）
require __DIR__.'/_lib.php';
if($_SERVER['REQUEST_METHOD']!=='POST') out(['error'=>'POSTのみ'],405);
if(!same_site()) out(['error'=>'このサイトからのみ使えます'],403);
$c=cfg(); $p=(string)(body()['prompt']??'');
if($p===''||mb_strlen($p)>12000) out(['error'=>'文章が長すぎます'],400);
if(empty($c['anthropic_key'])||strpos($c['anthropic_key'],'ここに')===0) out(['error'=>'AIのキーがまだ設定されていません'],503);
// 使いすぎ防止：1つの接続元から1日200回まで
$ip=preg_replace('/[^0-9a-f:.]/i','',$_SERVER['REMOTE_ADDR']??'x'); $rf=sys_get_temp_dir().'/gbai_'.md5($ip.date('Ymd'));
$n=(int)@file_get_contents($rf); if($n>=200) out(['error'=>'本日の利用回数の上限です'],429); file_put_contents($rf,$n+1);
$ch=curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>90,
 CURLOPT_HTTPHEADER=>['content-type: application/json','x-api-key: '.$c['anthropic_key'],'anthropic-version: 2023-06-01'],
 CURLOPT_POSTFIELDS=>json_encode(['model'=>$c['model']??'claude-sonnet-5-5','max_tokens'=>2000,'messages'=>[['role'=>'user','content'=>$p]]],JSON_UNESCAPED_UNICODE)]);
$r=curl_exec($ch); $code=curl_getinfo($ch,CURLINFO_HTTP_CODE); curl_close($ch);
$j=json_decode((string)$r,true);
if($code!==200||empty($j['content'][0]['text'])) out(['error'=>'AIから返事がありませんでした（'.$code.'）'],502);
out(['text'=>$j['content'][0]['text']]);
