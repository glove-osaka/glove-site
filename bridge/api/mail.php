<?php
// メールの窓口：初回メールの送信予約、状況と届いた返事の取得
require __DIR__.'/_lib.php';
$b=body(); $who=me(); if(!($who&&$who['role']==='admin') && !admin_ok($b['key']??'')) out(['error'=>'運営としてログインしてください'],403);
$a=$b['action']??'';
if($a==='ping'){ cfg(); out(['ok'=>true,'limit'=>(int)(cfg()['daily_limit']??20),'from'=>cfg()['from'],'days'=>cfg()['followup_days']??[3,7,14]]); }
if($a==='send'){
  foreach(['case','to','subject','body'] as $k) if(empty($b[$k])) out(['error'=>(['case'=>'相談','to'=>'送り先','subject'=>'件名','body'=>'本文'][$k]).'がありません'],400);
  if(!filter_var($b['to'],FILTER_VALIDATE_EMAIL)) out(['error'=>'宛先のアドレスが正しくありません'],400);
  $id=preg_replace('/[^A-Za-z0-9-]/','',$b['case']);
  $r=lockrun(function()use($b,$id){ $d=load();
    if(isset($d['cases'][$id]) && !empty($d['cases'][$id]['sends'])) return ['error'=>'この案件はすでに送信済みです'];
    $at=(int)($b['at']??0);
    if($at>time()+120){ if($at>time()+10*86400) return ['error'=>'予約は10日先までです'];
      $d['cases'][$id]=['to'=>$b['to'],'subject'=>$b['subject'],'body'=>$b['body'],'followups'=>array_values($b['followups']??[]),'sends'=>[],'queued'=>$at,'replies'=>[],'stopped'=>false,'optout'=>false];
      $d['log'][]=[date('Y-m-d H:i'),"$id 初回を予約 ".date('m/d H:i',$at)." → {$b['to']}"]; store($d); return ['ok'=>true,'queued'=>date('m/d H:i',$at)]; }
    $today=0; foreach($d['cases'] as $x) foreach($x['sends'] as $t) if(strpos($t,date('Y-m-d'))===0) $today++;
    $lim=(int)(cfg()['daily_limit']??20); if($today>=$lim) return ['error'=>"本日の送信上限（{$lim}通）に達しました。迷惑メール扱いを防ぐため、明日送ります"];
    if(!send_mail($b['to'],$b['subject'],$b['body'],$id)) return ['error'=>'メールを送れませんでした'];
    $d['cases'][$id]=['to'=>$b['to'],'subject'=>$b['subject'],'body'=>$b['body'],'followups'=>array_values($b['followups']??[]),'sends'=>[date('Y-m-d H:i')],'replies'=>[],'stopped'=>false,'optout'=>false];
    $d['log'][]=[date('Y-m-d H:i'),"$id 初回送信 → {$b['to']}"]; store($d); return ['ok'=>true,'at'=>date('m/d H:i')]; });
  out($r,isset($r['error'])?500:200);
}
if($a==='stop'){ $id=preg_replace('/[^A-Za-z0-9-]/','',$b['case']??''); lockrun(function()use($id){ $d=load(); if(isset($d['cases'][$id])){$d['cases'][$id]['stopped']=true; store($d);} }); out(['ok'=>true]); }
if($a==='status'){ $d=load(); $o=[]; foreach($d['cases'] as $id=>$c) $o[$id]=['queued'=>$c['queued']??0,'sends'=>$c['sends'],'replies'=>$c['replies'],'stopped'=>$c['stopped'],'optout'=>$c['optout']]; out(['cases'=>$o,'checked'=>$d['checked']??'']); }
out(['error'=>'不明な操作'],400);
