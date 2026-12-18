<?php
// 運営：登録の申し込みの一覧と、承認・見送りの記録
require __DIR__.'/_lib.php';
post_only(); need('admin'); $b=body(); $a=$b['action']??'';
if($a==='list') out(['list'=>jload('join.json',['list'=>[]])['list']]);
if($a==='mark'){ $id=(string)($b['id']??''); $st=$b['st']??'';
  lockrun(function()use($id,$st){ $J=jload('join.json',['list'=>[]]); foreach($J['list'] as &$x) if($x['id']===$id){ $x['pending']=0; $x['done']=1; if($st==='ng') $x['rejected']=1; } unset($x); jstore('join.json',$J); }); out(['ok'=>true]); }
out(['error'=>'不明な操作'],400);
