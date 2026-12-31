<?php
// 自動処理（Xサーバーの「Cron設定」で1時間ごとに実行）
//  1) 返事のない相手へ、初回から3日後・7日後・14日後に追いかけメール（最大3回）
//  2) 受信箱を見て、件名の [GB-案件番号] で返事を取り込む（配信停止の返事なら以後送らない）
require __DIR__.'/_lib.php';
if(PHP_SAPI!=='cli') out(['error'=>'サーバーの中からだけ動きます'],403); // アドレスに合言葉を含めない
$c=cfg(); $days=$c['followup_days']??[3,7,14];
$res=lockrun(function()use($c,$days){
  $d=load(); $did=[];
  // --- 2) 受信（POP3・SSL） ---
  $fp=@stream_socket_client('ssl://'.$c['pop_host'].':995',$en,$es,20);
  if($fp){
    $rd=function()use($fp){return fgets($fp,8192);};
    $cmd=function($s)use($fp,$rd){fwrite($fp,$s."\r\n");return $rd();};
    $rd(); $cmd('USER '.$c['pop_user']); $ok=$cmd('PASS '.$c['pop_pass']);
    if(strpos($ok,'+OK')===0){
      fwrite($fp,"UIDL\r\n"); $rd(); $list=[]; while(($l=$rd())!==false){ if(rtrim($l)==='.')break; [$n,$u]=explode(' ',trim($l),2); $list[$n]=$u; }
      foreach($list as $n=>$u){ if(in_array($u,$d['seen'],true)) continue;
        fwrite($fp,"RETR $n\r\n"); $rd(); $raw=''; while(($l=$rd())!==false){ if(rtrim($l,"\r\n")==='.')break; $raw.=(substr($l,0,2)==='..'?substr($l,1):$l); }
        $d['seen'][]=$u;
        [$head,$bodyraw]=array_pad(preg_split("/\r?\n\r?\n/",$raw,2),2,'');
        $head=preg_replace("/\r?\n[ \t]+/",' ',$head);
        preg_match('/^Subject:\s*(.*)$/mi',$head,$m); $subj=isset($m[1])?mb_decode_mimeheader(trim($m[1])):'';
        preg_match('/^From:\s*(.*)$/mi',$head,$m); $from=isset($m[1])?mb_decode_mimeheader(trim($m[1])):'';
        if(!preg_match('/\[GB-([A-Za-z0-9-]+)\]/',$subj,$t) || !isset($d['cases'][$t[1]])) continue;
        $id=$t[1]; $text=decode_body($head,$bodyraw);
        // 引用部分（> で始まる行と「On ... wrote:」以降）を落とす
        $text=preg_split('/\n(On .{5,200}wrote:|-----Original Message-----|.{0,40}\d{4}.{0,40}(wrote|書きました|写道)[:：])/u',$text)[0];
        $text=trim(implode("\n",array_filter(explode("\n",$text),fn($x)=>!preg_match('/^\s*>/',$x))));
        $d['cases'][$id]['replies'][]=['at'=>date('m/d H:i'),'from'=>$from,'body'=>mb_substr($text,0,8000)];
        $d['cases'][$id]['stopped']=true;
        if(preg_match('/unsubscribe|配信停止|stop|remove me|退订|수신거부/iu',$text)) $d['cases'][$id]['optout']=true;
        $did[]="$id 返事を取り込み";
      }
    } else $did[]='受信箱にログインできませんでした';
    $cmd('QUIT'); fclose($fp);
  } else $did[]='受信箱につながりませんでした';
  // --- 0) 予約していた初回メール（相手の国の朝に届くように） ---
  $lim=(int)($c['daily_limit']??20); $today=0; foreach($d['cases'] as $x) foreach($x['sends'] as $t) if(strpos($t,date('Y-m-d'))===0) $today++;
  foreach($d['cases'] as $id=>&$cs){
    if(empty($cs['queued'])||!empty($cs['sends'])||$cs['stopped']||$cs['optout']) continue;
    if(time()<(int)$cs['queued']) continue;
    if($today>=$lim){ $did[]="$id 本日の送信上限のため予約分を次回へ"; continue; }
    if(send_mail($cs['to'],$cs['subject'],$cs['body'],$id)){ $cs['sends'][]=date('Y-m-d H:i'); $today++; $did[]="$id 予約していた初回を送信"; } else $did[]="$id 予約分を送れませんでした（次回もう一度）";
  } unset($cs);
  // --- 1) 追いかけ ---
  foreach($d['cases'] as $id=>&$cs){
    if($cs['stopped']||$cs['optout']||!empty($cs['replies'])) continue;
    $k=count($cs['sends']); if($k===0||$k>count($days)) continue;
    $first=strtotime($cs['sends'][0]); if(time()<$first+$days[$k-1]*86400) continue;
    $intro=$cs['followups'][$k-1]??'We are following up on our previous email below.';
    $body=$intro."\n\n----------\n".$cs['body'];
    if(send_mail($cs['to'],'Re: '.$cs['subject'],$body,$id)){ $cs['sends'][]=date('Y-m-d H:i'); $did[]="$id 追いかけ{$k}回目"; }
  } unset($cs);
  $d['checked']=date('m/d H:i'); if($did) $d['log'][]=[date('Y-m-d H:i'),implode(' / ',$did)];
  $d['log']=array_slice($d['log'],-300); $d['seen']=array_slice($d['seen'],-3000);
  store($d); return $did;
});
function decode_body($head,$b){
  if(preg_match('/boundary="?([^";]+)"?/i',$head,$m)){
    foreach(explode('--'.$m[1],$b) as $part){ [$h,$x]=array_pad(preg_split("/\r?\n\r?\n/",ltrim($part),2),2,'');
      if(stripos($h,'text/plain')!==false) return decode_body($h,$x);
      if(stripos($h,'multipart/')!==false) return decode_body($h,$x); }
    foreach(explode('--'.$m[1],$b) as $part){ [$h,$x]=array_pad(preg_split("/\r?\n\r?\n/",ltrim($part),2),2,''); if(stripos($h,'text/html')!==false) return trim(html_entity_decode(strip_tags(decode_body($h,$x)))); }
    return '';
  }
  if(preg_match('/Content-Transfer-Encoding:\s*base64/i',$head)) $b=base64_decode($b);
  elseif(preg_match('/Content-Transfer-Encoding:\s*quoted-printable/i',$head)) $b=quoted_printable_decode($b);
  if(preg_match('/charset="?([^";\s]+)/i',$head,$m) && strtoupper($m[1])!=='UTF-8') $b=@mb_convert_encoding($b,'UTF-8',$m[1]);
  return str_replace("\r",'',$b);
}
out(['ok'=>true,'done'=>$res]);
