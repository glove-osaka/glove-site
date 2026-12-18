<?php
// 運営：登録の申し込みの一覧と、承認・見送りの記録
require __DIR__.'/_lib.php';
post_only(); $m=need(['admin','partner']); $b=body(); $a=$b['action']??'';
$code=null; if($m['role']==='partner'){ $S=jload('state.json',[]); $code=$S['partners'][$m['pid']]['code']??'#'; if(($m['staff']??'')==='view'&&$a!=='list') out(['error'=>'閲覧だけの担当者です'],403); }
$mine=fn($x)=>$code===null||(($x['ref']??'')===$code);
if($a==='list') out(['list'=>array_values(array_filter(jload('join.json',['list'=>[]])['list'],$mine))]);
if($a==='mark'){ $id=(string)($b['id']??''); $st=$b['st']??'';
  lockrun(function()use($id,$st,$mine){ $J=jload('join.json',['list'=>[]]); foreach($J['list'] as &$x) if($x['id']===$id&&$mine($x)){ $x['pending']=0; $x['done']=1; if($st==='ng') $x['rejected']=1; } unset($x); jstore('join.json',$J); }); audit($m['id'],'申し込み '.($st==='ng'?'見送り':'承認'),$id); out(['ok'=>true]); }
out(['error'=>'不明な操作'],400);
