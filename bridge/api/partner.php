<?php
// 現地パートナーの応募を受け付けて、運営（info@glove-japan.com）へ知らせる
require __DIR__.'/_lib.php';
if($_SERVER['REQUEST_METHOD']!=='POST'||!same_site()) out(['error'=>'不可'],403);
$b=body(); foreach(['name','city','mail','work'] as $k){ $b[$k]=mb_substr(trim((string)($b[$k]??'')),0,2000); if($b[$k]==='') out(['error'=>(['name'=>'お名前・会社名','city'=>'地域','mail'=>'メールアドレス','work'=>'事業の内容'][$k]).'を入れてください'],400); }
if(!filter_var($b['mail'],FILTER_VALIDATE_EMAIL)) out(['error'=>'メールアドレスが正しくありません'],400);
lockrun(function()use($b){ $d=load(); $d['partners'][]=['at'=>date('Y-m-d H:i'),'lang'=>$b['lang']??'','name'=>$b['name'],'city'=>$b['city'],'mail'=>$b['mail'],'work'=>$b['work']]; store($d); });
$c=cfg(); @mb_send_mail('info@glove-japan.com','【GLOVE Business Bridge】現地パートナーの応募：'.$b['name'],"お名前・会社：{$b['name']}\n国・都市：{$b['city']}\nメール：{$b['mail']}\n言葉：".($b['lang']??'')."\n\n{$b['work']}","From: {$c['from']}");
out(['ok'=>true]);
