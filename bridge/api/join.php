<?php
// トップページからの登録の申し込みを受け付け、運営へ知らせます
require __DIR__.'/_lib.php';
post_only(); $b=body();
if(!empty($b['website'])) out(['ok'=>true]); // ロボット対策（見えない欄）
$ip=preg_replace('/[^0-9a-f:.]/i','',$_SERVER['REMOTE_ADDR']??'x'); $rf=sys_get_temp_dir().'/gbjoin_'.md5($ip.date('Ymd'));
$n=(int)@file_get_contents($rf); if($n>=10) out(['error'=>'本日の申し込みの上限です'],429); file_put_contents($rf,$n+1);
$x=[]; foreach(['c','city','ind','name','d','mail','lang','from','web','reg'] as $k){ $v=$b[$k]??''; $x[$k]=is_array($v)?array_map(fn($s)=>mb_substr((string)$s,0,1000),$v):mb_substr(trim((string)$v),0,2000); }
$x['ref']=preg_replace('/[^A-Z0-9]/','',strtoupper((string)($b['ref']??''))); $x['ref']=substr($x['ref'],0,8);
$x['dir']=array_slice(array_map('strval',(array)($b['dir']??[])),0,5); $x['pur']=array_slice(array_map('strval',(array)($b['pur']??[])),0,5); $x['quick']=!empty($b['quick']);
if(!filter_var($x['mail'],FILTER_VALIDATE_EMAIL)) out(['error'=>'メールアドレスが正しくありません'],400);
if(empty($b['agree'])) out(['error'=>'利用規約への同意が必要です'],400);
$x['id']='j'.date('ymdHis').substr(md5(random_bytes(4)),0,4); $x['at']=date('Y-m-d H:i'); $x['pending']=1;
lockrun(function()use($x){ $J=jload('join.json',['list'=>[]]); $J['list'][]=$x; $J['list']=array_slice($J['list'],-2000); jstore('join.json',$J); });
$nm=is_array($x['name'])?($x['name']['ja']??($x['name']['en']??'')):$x['name'];
$c=cfg(); @mb_send_mail('info@glove-japan.com','【GLOVE Business Bridge】登録の申し込み：'.$nm,"会社名：$nm\n国：{$x['c']}\nメール：{$x['mail']}\n言葉：{$x['lang']}\n\n運営画面の「登録の申し込み」で確認してください。","From: {$c['from']}");
out(['ok'=>true,'id'=>$x['id']]);
