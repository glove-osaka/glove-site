<?php
// AIの窓口：文面作成・作り直し・翻訳（glove-japan.com上で使う）
require __DIR__.'/_lib.php';
post_only(); $who=need(); // ログインした会員・パートナー・運営だけが使えます
$c=cfg(); $p=(string)(body()['prompt']??'');
if($p===''||mb_strlen($p)>12000) out(['error'=>'文章が長すぎます'],400);
$hasA=!empty($c['anthropic_key'])&&strpos($c['anthropic_key'],'ここに')!==0;
$hasG=!empty($c['gemini_key'])&&strpos($c['gemini_key'],'ここに')!==0;
if(!$hasA&&!$hasG) out(['error'=>'AIのキーがまだ設定されていません'],503);
// 使いすぎ防止：1人1日 ai_daily 回まで（初期値100回）
$rf=sys_get_temp_dir().'/gbai_'.md5($who['id'].date('Ymd'));
$n=(int)@file_get_contents($rf); if($n>=(int)($c['ai_daily']??100)) out(['error'=>'本日の利用回数の上限です'],429); file_put_contents($rf,$n+1);
if(!$hasA){ // Google の Gemini（無料の枠）で作る。上限に当たったときは画面側で手持ちのAIに切り替えます
  $model=$c['gemini_model']??'gemini-flash-latest';
  $ch=curl_init('https://generativelanguage.googleapis.com/v1beta/models/'.rawurlencode($model).':generateContent');
  curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>90,
   CURLOPT_HTTPHEADER=>['content-type: application/json','x-goog-api-key: '.$c['gemini_key']],
   CURLOPT_POSTFIELDS=>json_encode(['contents'=>[['role'=>'user','parts'=>[['text'=>$p]]]],'generationConfig'=>['maxOutputTokens'=>2000]],JSON_UNESCAPED_UNICODE)]);
  $r=curl_exec($ch); $code=curl_getinfo($ch,CURLINFO_HTTP_CODE); curl_close($ch); $j=json_decode((string)$r,true);
  $t=''; foreach(($j['candidates'][0]['content']['parts']??[]) as $pt) $t.=$pt['text']??'';
  if($code===429) out(['error'=>'無料の枠の上限に当たりました','hand'=>true],503);
  if($code!==200||$t==='') out(['error'=>'AIから返事がありませんでした（'.$code.'）','hand'=>true],503);
  out(['text'=>$t]); }
$ch=curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>90,
 CURLOPT_HTTPHEADER=>['content-type: application/json','x-api-key: '.$c['anthropic_key'],'anthropic-version: 2023-06-01'],
 CURLOPT_POSTFIELDS=>json_encode(['model'=>$c['model']??'claude-sonnet-5-5','max_tokens'=>2000,'messages'=>[['role'=>'user','content'=>$p]]],JSON_UNESCAPED_UNICODE)]);
$r=curl_exec($ch); $code=curl_getinfo($ch,CURLINFO_HTTP_CODE); curl_close($ch);
$j=json_decode((string)$r,true);
if($code!==200||empty($j['content'][0]['text'])) out(['error'=>'AIから返事がありませんでした（'.$code.'）'],502);
out(['text'=>$j['content'][0]['text']]);
