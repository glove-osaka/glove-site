<?php
// ログイン：パスワードはサーバーで確かめます（ページの中には書きません）
require __DIR__.'/_lib.php';
post_only(); $b=body(); $a=$b['action']??'';
$A=jload('accounts.json',['users'=>[]]);
$hasAdmin=false; foreach($A['users'] as $x) if($x['role']==='admin'&&empty($x['off'])) $hasAdmin=true;
$idok=fn($s)=>is_string($s)&&preg_match('/^[a-z0-9_]{3,24}$/',$s);
if($a==='status'){
  $f=pdir().'config.php'; $why=''; $ready=is_file($f);
  if(!$ready) $why='設定ファイルが見つかりません';
  else { $c=require $f; $k=(string)($c['admin_key']??'');
    if(!is_array($c)) {$ready=false;$why='設定ファイルの形が崩れています';}
    elseif(strpos($k,'ここに')===0 || $k==='') {$ready=false;$why='運営キーがまだ「ここに運営キー」のままです';}
    elseif(mb_strlen($k)<8) {$ready=false;$why='運営キーが短すぎます（いま'.mb_strlen($k).'文字。8文字以上にしてください）';} }
  out(['ready'=>$ready,'why'=>$why,'setup'=>$ready&&!$hasAdmin,'me'=>me()]);
}
if($a==='setup'){ // 最初の運営アカウント：config.php の運営キーを知っている人だけが作れます
  if($hasAdmin) out(['error'=>'運営アカウントはすでにあります'],409);
  $ip=preg_replace('/[^0-9a-f:.]/i','',$_SERVER['REMOTE_ADDR']??'x'); $rf=sys_get_temp_dir().'/gbsetup_'.md5($ip.date('Ymd')); $n=(int)@file_get_contents($rf); if($n>=5) out(['error'=>'失敗が続いたため、明日またお試しください'],429);
  if(!admin_ok($b['key']??'')){ file_put_contents($rf,$n+1); out(['error'=>'運営キーが違います'],403); }
  $id=strtolower(trim((string)($b['id']??''))); $pw=(string)($b['password']??'');
  if(!$idok($id)) out(['error'=>'IDは半角の英小文字・数字・_ で3〜24文字にしてください'],400);
  if(mb_strlen($pw)<8) out(['error'=>'パスワードは8文字以上にしてください'],400);
  lockrun(function()use($id,$pw){ $A=jload('accounts.json',['users'=>[]]); $A['users'][$id]=['role'=>'admin','hash'=>password_hash($pw,PASSWORD_DEFAULT),'at'=>date('Y-m-d H:i')]; jstore('accounts.json',$A); });
  sess(); session_regenerate_id(true); $_SESSION['u']=$id; out(['ok'=>true,'me'=>me()]);
}
if($a==='login'){
  $ip=preg_replace('/[^0-9a-f:.]/i','',$_SERVER['REMOTE_ADDR']??'x'); $rf=sys_get_temp_dir().'/gblogin_'.md5($ip.floor(time()/900));
  $n=(int)@file_get_contents($rf); if($n>=8) out(['error'=>'失敗が続いたため、15分ほど待ってからお試しください'],429);
  $id=strtolower(trim((string)($b['id']??''))); $u=$A['users'][$id]??null;
  if(!$u||!empty($u['off'])||!password_verify((string)($b['password']??''),$u['hash'])){ file_put_contents($rf,$n+1); usleep(400000); out(['error'=>'IDかパスワードが違います'],401); }
  sess(); session_regenerate_id(true);
  $c=cfg(); if($u['role']==='partner' && ($c['partner_2fa']??true) && !empty($u['mail'])){ // パートナーはメールで届く確認コードも必要
    $code=(string)random_int(100000,999999); $_SESSION['pend']=['u'=>$id,'h'=>password_hash($code,PASSWORD_DEFAULT),'exp'=>time()+600,'n'=>0];
    mail_plain($u['mail'],'【GLOVE Business Bridge】ログインの確認コード',"確認コード：$code\n\n10分以内に、ログイン画面に入れてください。心当たりがない場合は、このメールを捨ててください。");
    audit($id,'コード送信'); $m=$u['mail']; $at=strpos($m,'@'); out(['code'=>true,'to'=>substr($m,0,min(2,max(1,$at-1))).'***'.substr($m,$at)]); }
  $_SESSION['u']=$id; audit($id,'ログイン'); out(['ok'=>true,'me'=>me()]);
}
if($a==='code'){ sess(); $p=$_SESSION['pend']??null; if(!$p||$p['exp']<time()) out(['error'=>'確認コードの期限が切れました。もう一度ログインしてください'],401);
  if(++$_SESSION['pend']['n']>5){ unset($_SESSION['pend']); out(['error'=>'まちがいが続いたため、もう一度ログインしてください'],429); }
  if(!password_verify(preg_replace('/\D/','',(string)($b['code']??'')),$p['h'])) out(['error'=>'確認コードが違います'],401);
  unset($_SESSION['pend']); session_regenerate_id(true); $_SESSION['u']=$p['u']; audit($p['u'],'ログイン（確認コード）'); out(['ok'=>true,'me'=>me()]); }
if($a==='logout'){ sess(); $_SESSION=[]; session_destroy(); out(['ok'=>true]); }
if($a==='me') out(['me'=>me()]);
if($a==='passwd'){ $m=need(); $u=$A['users'][$m['id']];
  if(!password_verify((string)($b['old']??''),$u['hash'])) out(['error'=>'今のパスワードが違います'],403);
  if(mb_strlen((string)($b['new']??''))<8) out(['error'=>'新しいパスワードは8文字以上にしてください'],400);
  lockrun(function()use($m,$b){ $A=jload('accounts.json',['users'=>[]]); $A['users'][$m['id']]['hash']=password_hash((string)$b['new'],PASSWORD_DEFAULT); unset($A['users'][$m['id']]['must']); jstore('accounts.json',$A); });
  out(['ok'=>true,'me'=>me()]);
}
// --- パートナーの代表者：自分の会員のIDと、自社の担当者（3人まで）を発行できる ---
$m=need(['admin','partner']);
if($m['role']==='partner'){
  if($m['staff']) out(['error'=>'担当者のIDでは発行できません。代表者のIDでお願いします'],403);
  $S=jload('state.json',[]);
  if($a==='issue'){ $role=$b['role']??'member';
    if($role==='member'){ $o=$S['orgs'][(string)($b['org']??'')]??null; if(!$o||($o['partner']??'')!==$m['pid']) out(['error'=>'担当の会員ではありません'],403); }
    elseif($role==='staff'){ $n=0; foreach($A['users'] as $x) if(($x['pid']??'')===$m['pid']&&!empty($x['staff'])&&empty($x['off'])) $n++; if($n>=3) out(['error'=>'担当者は3人までです'],400); $b['role']='partner'; $b['pid']=$m['pid']; $b['staff']=in_array($b['staff']??'',['view','edit'],true)?$b['staff']:'view'; }
    else out(['error'=>'この種類は発行できません'],403); }
  elseif($a==='list'){ $o=[]; foreach($A['users'] as $id=>$x) if(($x['pid']??'')===$m['pid']||(isset($x['org'])&&($S['orgs'][$x['org']]['partner']??'')===$m['pid'])){ unset($x['hash']); $o[$id]=$x; } out(['users'=>$o]); }
  elseif($a==='off'||$a==='on'){ $x=$A['users'][(string)($b['id']??'')]??null; if(!$x||($x['pid']??'')!==$m['pid']||empty($x['staff'])) out(['error'=>'止められるのは自社の担当者だけです'],403); }
  else out(['error'=>'この操作はできません'],403);
}
if($a==='list'){ $o=[]; foreach($A['users'] as $id=>$x){ unset($x['hash']); $o[$id]=$x; } out(['users'=>$o]); }
if($a==='issue'){ // 会員・パートナーのIDを発行。初回パスワードはこの1回だけ表示します
  $id=strtolower(trim((string)($b['id']??''))); $role=$b['role']??'member';
  if(!$idok($id)) out(['error'=>'IDは半角の英小文字・数字・_ で3〜24文字にしてください'],400);
  $role=$b['role']??$role; if(!in_array($role,['member','partner'],true)) out(['error'=>'種類が違います'],400);
  if(isset($A['users'][$id])) out(['error'=>'このIDはすでに使われています'],409);
  $pw=substr(strtr(base64_encode(random_bytes(12)),'+/=','xyz'),0,12);
  lockrun(function()use($id,$role,$b,$pw){ $A=jload('accounts.json',['users'=>[]]); $A['users'][$id]=['role'=>$role,'org'=>$role==='member'?(string)($b['org']??''):null,'pid'=>$role==='partner'?(string)($b['pid']??''):null,'staff'=>!empty($b['staff'])?(string)$b['staff']:null,'mail'=>filter_var($b['mail']??'',FILTER_VALIDATE_EMAIL)?:null,'by'=>$m['id'],'hash'=>password_hash($pw,PASSWORD_DEFAULT),'must'=>true,'at'=>date('Y-m-d H:i')]; jstore('accounts.json',$A); });
  audit($m['id'],'ID発行',"$id ($role)"); out(['ok'=>true,'id'=>$id,'password'=>$pw]);
}
if($a==='off'||$a==='on'){ $id=(string)($b['id']??''); if($id===$m['id']) out(['error'=>'自分は止められません'],400);
  lockrun(function()use($id,$a){ $A=jload('accounts.json',['users'=>[]]); if(isset($A['users'][$id])){ if($a==='off') $A['users'][$id]['off']=true; else unset($A['users'][$id]['off']); jstore('accounts.json',$A);} }); out(['ok'=>true]); }
out(['error'=>'不明な操作'],400);
