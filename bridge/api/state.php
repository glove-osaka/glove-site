<?php
// 会員・案件・請求のデータをサーバーに保存します。立場ごとに見られる範囲を絞ります
require __DIR__.'/_lib.php';
post_only(); $m=need(); $b=body(); $a=$b['action']??'';

// 候補企業の台帳の元データ（非公開フォルダの cands.json）。運営が開いたとき本番の台帳に足します
function cands_src(){ return jload('cands.json',['orgs'=>[],'gl'=>[]]); }
function gl_of($o,$gl){ $n=mb_strtolower((string)($o['name']??'')); foreach($gl as $g){ $x=mb_strtolower((string)$g[0]); if($x!==''&&(strpos($n,$x)===0||strpos($n,$x)!==false)) return $g; } return null; }
// 社名の一部だけを見せる（頭の2文字＋会社の種類）
function mask_name($n){ $n=trim((string)$n); if($n==='') return '＊＊＊';
  $suf=''; if(preg_match('/(?:,?\s+)(Pty\.? Ltd\.?|Co\.?,? ?Ltd\.?|Ltd\.?|Limited|LLC|L\.L\.C\.?|Inc\.?|Corp\.?|Corporation|GmbH|AG|S\.A\.?|SA|SRL|S\.r\.l\.|B\.V\.|FZ-?LLC|FZE|FZCO|DMCC|PLC|LLP)\s*$/u',$n,$mm)){ $suf=$mm[1]; $n=trim(mb_substr($n,0,mb_strlen($n)-mb_strlen($mm[0]))); }
  $pre=preg_match('/^(株式会社|有限会社|合同会社|The\s+)/u',$n,$pm)?$pm[1]:''; if($pre) $n=mb_substr($n,mb_strlen($pre));
  return $pre.mb_substr($n,0,2).'＊＊＊'.($suf?' '.$suf:''); }
function cand_view($S){ $src=cands_src(); $gl=$src['gl']??[]; $L=[]; $y=(int)date('Y');
  foreach($S['orgs']??[] as $k=>$o){ if(!empty($o['member'])||!empty($o['optout'])||!empty($o['hide'])) continue;
    $g=gl_of($o,$gl); $f=(int)substr((string)($o['founded']??''),0,4);
    $L[]=['k'=>$k,'name'=>mask_name($o['name']??''),'country'=>$o['country']??'','role'=>$g[1]??($o['role']??''),'ind'=>$g[2]??($o['ind']??''),'biz'=>mb_substr((string)($g[3]??($o['biz']??'')),0,80),'age'=>$f>1800?($y-$f):null,'mail'=>(bool)preg_match('/@/',(string)($o['email']??''))]; }
  return $L; }
function view($S,$m){
  if($m['role']==='admin') return $S;
  $V=['rev'=>$S['rev']??0,'orgs'=>[],'cases'=>[],'msgs'=>[],'contracts'=>[],'charges'=>[],'partners'=>[],'pinv'=>[]];
  $mine=[]; // 自分（会員）または自国の会員（パートナー）
  foreach($S['orgs']??[] as $k=>$o){ if($m['role']==='member'?$k===$m['org']:(($o['partner']??'')===$m['pid'])) $mine[$k]=1; }
  $cs=[]; foreach($S['cases']??[] as $c){ if(isset($mine[$c['from']??''])||isset($mine[$c['to']??''])){ $V['cases'][]=$c; $cs[$c['id']]=1; } }
  $show=$mine; foreach($V['cases'] as $c){ foreach(['from','to'] as $f) if(!empty($c[$f])) $show[$c[$f]]=1; }
  foreach($S['orgs']??[] as $k=>$o){
    if(isset($mine[$k])) $V['orgs'][$k]=$o;
    elseif(isset($show[$k])||!empty($o['member'])) $V['orgs'][$k]=['name'=>!empty($o['member'])?($o['name']??''):mask_name($o['name']??''),'country'=>$o['country']??'','lang'=>$o['lang']??'en','member'=>!empty($o['member']),'verified'=>!empty($o['verified']),'biz'=>$o['biz']??($o['appeal']??'')];
  } // 候補企業の台帳（メールアドレスなど）は会員には見せません
  if($m['role']==='partner'){ $open=[]; foreach($V['cases'] as $i=>$c){ $own=$mine[$c['from']]??($mine[$c['to']]??null); $o=$S['orgs'][isset($mine[$c['from']])?$c['from']:$c['to']]??[];
      if(!empty($o['shareWithPartner'])) $open[$c['id']]=1; else { unset($V['cases'][$i]['prop']); $V['cases'][$i]['hidden']=true; } }
    $V['cases']=array_values($V['cases']); foreach($cs as $k=>$_) if(!isset($open[$k])) unset($cs[$k]); }
  foreach($S['msgs']??[] as $x) if(isset($cs[$x['cs']??''])) $V['msgs'][]=$x;
  foreach($S['contracts']??[] as $x) if(isset($cs[$x['cs']??''])) $V['contracts'][]=$x;
  foreach($S['charges']??[] as $x) if(isset($mine[$x['org']??''])) $V['charges'][]=$x;
  if($m['role']==='partner'){ if(isset($S['partners'][$m['pid']])) $V['partners'][$m['pid']]=$S['partners'][$m['pid']]; foreach($S['pinv']??[] as $x) if(($x['pid']??'')===$m['pid']) $V['pinv'][]=$x; }
  $V['cands']=cand_view($S);
  return $V;
}
if($a==='load'){
  if($m['role']==='admin'){ $src=cands_src(); $added=0;
    $r=lockrun(function()use($src,&$added){ $S=jload('state.json',null); if($S===null) return null; $S['orgs']=$S['orgs']??[];
      foreach(($src['orgs']??[]) as $k=>$o){ if(!isset($S['orgs'][$k])){ $S['orgs'][$k]=$o; $added++; } elseif(empty($S['orgs'][$k]['member'])&&empty($S['orgs'][$k]['email'])&&!empty($o['email'])){ $S['orgs'][$k]['email']=$o['email']; $added++; } }
      if($added){ $S['rev']=(int)($S['rev']??0)+1; jstore('state.json',$S); } return $S; });
    $S=$r!==null?$r:null; if($S===null) out(['state'=>null,'empty'=>true,'seed'=>$src['orgs']??[],'gl'=>$src['gl']??[]]);
    out(['state'=>$S,'empty'=>false,'gl'=>$src['gl']??[],'added'=>$added]); }
  $S=jload('state.json',null); out(['state'=>$S===null?null:view($S,$m),'empty'=>$S===null]); }
if($a==='save'){
  $C=$b['state']??null; if(!is_array($C)) out(['error'=>'データがありません'],400);
  if(strlen(json_encode($C))>20000000) out(['error'=>'データが大きすぎます'],413);
  if(($m['staff']??'')==='view') out(['error'=>'閲覧だけの担当者のIDです。変更は代表者か編集できる担当者が行います'],403);
  $r=lockrun(function()use($C,$m,$b){
    $S=jload('state.json',null);
    if($m['role']==='admin'){
      if($S!==null && (int)($b['rev']??-1)!==(int)($S['rev']??0)) return ['error'=>'ほかの画面で更新されています。読み込み直します','conflict'=>true];
      $C['rev']=(int)($S['rev']??0)+1; jstore('state.json',$C); audit($m['id'],'保存（運営）','rev '.$C['rev']); return ['ok'=>true,'rev'=>$C['rev']];
    }
    if($S===null) return ['error'=>'まだ準備中です'];
    $V=view($S,$m); $mineOrg=[]; foreach($V['orgs'] as $k=>$o) if($m['role']==='member'?$k===$m['org']:(($o['partner']??'')===$m['pid'])) $mineOrg[$k]=1;
    // 自社（自国の会員）の情報。プラン・実在確認などの運営の項目は変えさせない
    foreach(($C['orgs']??[]) as $k=>$o){ if(!is_array($o)) continue;
      if(isset($mineOrg[$k])){ $isT=!empty($S['orgs'][$k]['test']); $keep=$m['role']==='partner'?['member','partner','country','shareWithPartner','test']:($isT?['member','partner','verified','verifyNote','test']:['member','plan','partner','verified','verifyNote','country','test']); if($m['role']==='member'&&$isT){ if(!in_array($o['plan']??'free',['free','std','pro'],true)) $o['plan']='free'; $o['country']=mb_substr((string)($o['country']??''),0,40); } foreach($keep as $f) if(isset($S['orgs'][$k][$f])) $o[$f]=$S['orgs'][$k][$f]; $S['orgs'][$k]=$o; }
      elseif($m['role']==='partner' && !isset($S['orgs'][$k]) && preg_match('/^m\d+$/',$k)){ $o['partner']=$m['pid']; $o['member']=true; $o['country']=$S['partners'][$m['pid']]['country']??''; unset($o['verified']); $S['orgs'][$k]=$o; }
    }
    $idx=[]; foreach($S['cases'] as $i=>$c) $idx[$c['id']]=$i;
    $ok=[]; foreach(($C['cases']??[]) as $c){ if(!is_array($c)||empty($c['id'])) continue;
      if(isset($idx[$c['id']])){ $o=$S['cases'][$idx[$c['id']]]; if(!isset($mineOrg[$o['from']??''])&&!isset($mineOrg[$o['to']??''])) continue; $c['from']=$o['from']; $c['to']=$o['to']; $c['st']=((int)$o['st']===2&&(int)($c['st']??0)===3)?3:(int)$o['st']; $c['sends']=$o['sends']??[]; $S['cases'][$idx[$c['id']]]=$c; $ok[$c['id']]=1; }
      elseif(isset($mineOrg[$c['from']??''])){ $c['st']=0; $c['sends']=[]; array_unshift($S['cases'],$c); $ok[$c['id']]=1; $idx=[]; foreach($S['cases'] as $i=>$x) $idx[$x['id']]=$i; }
    }
    foreach($V['cases'] as $c) $ok[$c['id']]=1;
    $mi=[]; foreach($S['msgs'] as $i=>$x) $mi[(string)$x['id']]=$i;
    foreach(($C['msgs']??[]) as $x){ if(!is_array($x)||!isset($ok[$x['cs']??''])) continue; $k=(string)($x['id']??'');
      if(isset($mi[$k])){ $S['msgs'][$mi[$k]]['tr']=$x['tr']??[]; $S['msgs'][$mi[$k]]['read']=$x['read']??[]; }
      elseif(isset($mineOrg[$x['from']??''])){ $S['msgs'][]=$x; $mi[$k]=count($S['msgs'])-1; } }
    foreach($S['contracts'] as &$k){ if(!isset($ok[$k['cs']])) continue; foreach(($C['contracts']??[]) as $ck) if(($ck['id']??'')===$k['id']) foreach($mineOrg as $o=>$_) if(array_key_exists($o,$k['sign']??[]) && $k['sign'][$o]===null && !empty($ck['sign'][$o])) $k['sign'][$o]=$ck['sign'][$o]; } unset($k);
    foreach($S['contracts'] as $k){ $all=!empty($k['sign']); foreach(($k['sign']??[]) as $v) if(empty($v)) $all=false; if($all&&isset($idx[$k['cs']])&&$S['cases'][$idx[$k['cs']]]['st']<5){ $S['cases'][$idx[$k['cs']]]['st']=5; $S['cases'][$idx[$k['cs']]]['log'][]=['at'=>date('m/d H:i'),'t'=>'契約が成立しました（両社の署名を確認）']; } }
    $have=[]; foreach($S['charges']??[] as $x) $have[json_encode([$x['at']??'',$x['org']??'',$x['kind']??''])]=1;
    foreach(($C['charges']??[]) as $x){ if(!is_array($x)||!isset($mineOrg[$x['org']??''])) continue; $h=json_encode([$x['at']??'',$x['org']??'',$x['kind']??'']); if(!isset($have[$h])){ if(!empty($S['orgs'][$x['org']]['test'])){ $x['paid']=true; $x['test']=true; $x['amt']='0（テスト）'; } else { $x['paid']=false; unset($x['test']); } $S['charges'][]=$x; $have[$h]=1; } }
    if($m['role']==='partner'){ $pi=[]; foreach($S['pinv']??[] as $i=>$x) $pi[$x['id']]=$i;
      $mp=$C['partners'][$m['pid']]??null; if(is_array($mp)){ if(empty($S['partners'][$m['pid']]['signed'])&&!empty($mp['signed']['name'])){ $S['partners'][$m['pid']]['signed']=['name'=>mb_substr((string)$mp['signed']['name'],0,80),'at'=>date('Y-m-d H:i'),'by'=>$m['id']]; audit($m['id'],'パートナー契約に署名'); }
        if(empty($S['partners'][$m['pid']]['code'])) $S['partners'][$m['pid']]['code']=strtoupper(substr(bin2hex(random_bytes(4)),0,6)); }
      foreach(($C['pinv']??[]) as $x){ if(!is_array($x)||($x['pid']??'')!==$m['pid']) continue; $x['disc']=max(0,min(20,(int)($x['disc']??0))); if(isset($pi[$x['id']])) $S['pinv'][$pi[$x['id']]]=$x; else $S['pinv'][]=$x; } }
    $S['rev']=(int)($S['rev']??0)+1; jstore('state.json',$S); audit($m['id'],'保存（'.$m['role'].'）'); return ['ok'=>true,'rev'=>$S['rev']];
  });
  out($r,isset($r['error'])?(!empty($r['conflict'])?409:400):200);
}
out(['error'=>'不明な操作'],400);
