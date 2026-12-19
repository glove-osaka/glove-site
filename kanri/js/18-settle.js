/* 管理画面：提携先ごとの月の精算（紹介料と取次手数料の差し引き）・紹介用URL・紹介実績の加算率 */
function stYm(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)}
function settleInit(o){
 var box=$('settleBox');if(!box)return;var now=new Date(),opts='';
 for(var i=0;i<13;i++){var d=new Date(now.getFullYear(),now.getMonth()-i,1),ym=stYm(d);opts+='<option value="'+ym+'"'+(i===1?' selected':'')+'>'+ym.replace('-','年')+'月</option>'}
 var url=(window.KEIYAKU_SITE_URL||'https://iejimai123.jp/')+'shokai/?p='+encodeURIComponent(o.id);
 var pb=null;try{pb=JSON.parse(o.payout_bank||'null')}catch(e){}
 var pbh='<p><b>取次手数料の振込先口座</b>（提携先が提携先ページで登録）<br>'+(pb&&pb.number?esc(pb.bank)+'　'+esc(pb.branch)+'　'+esc(pb.type)+'　<b>'+esc(pb.number)+'</b>　'+esc(pb.holder)+'<br><small>登録・変更：'+esc(pb.t||'')+'（変更の記録は下の「やりとりの記録」にあります）</small>':'<span class="err">まだ登録されていません（提携先が登録するまで、取次手数料の請求はできません）</span>')+'</p>';
 box.innerHTML=pbh+'<p><b>紹介用URL</b>（このURLから相談したお客様は、自動でこの提携先からの紹介になります）<br><code style="word-break:break-all">'+esc(url)+'</code>　<a href="'+esc((window.KEIYAKU_SITE_URL||'https://iejimai123.jp/')+'partner/card.html?p='+encodeURIComponent(o.id))+'" target="_blank" rel="noopener">紹介カードを開く</a></p>'+
  '<h4 style="margin:14px 0 6px">月の精算書</h4><div class="grid"><div class="fld"><label for="stYm">月</label><select id="stYm">'+opts+'</select></div></div>'+
  '<div class="btns"><button type="button" class="small-btn" id="stCalc">この月の精算を計算する</button></div><div id="stOut"></div>'+
  '<h4 style="margin:14px 0 6px">お客様への案内メールの1日の上限</h4><div class="grid"><div class="fld"><label for="gmMine">この提携先の上限（通）</label><input type="text" id="gmMine" inputmode="numeric"></div><div class="fld"><label for="gmAll">全体の決まり（通）</label><input type="text" id="gmAll" inputmode="numeric"></div></div><div class="btns"><button type="button" class="small-btn" id="gmSave">上限を保存</button></div>'+
  '<h4 style="margin:14px 0 6px">紹介実績に応じた率の加算（すべての提携先に共通）</h4><div id="stTier"><p class="hint">読み込み中…</p></div>';
 api('kanri.gmLimit',{partner_id:o.id}).then(function(r){$('gmMine').value=r.mine;$('gmAll').value=r.all}).catch(function(){});
 api('kanri.tiers',{}).then(function(r){stTierDraw(r.tiers||[])}).catch(function(e){$('stTier').innerHTML='<p class="err">'+esc(e.message)+'</p>'});
}
function stTierDraw(t){
 var rows=t.concat([{min:'',plus:''}]);
 $('stTier').innerHTML='<p class="hint">直近1年に紹介したお客様の数で、取次手数料の率を上乗せします。例：5件以上で＋2％。率は紹介を受けた時点のものが、その案件に記録されます。</p>'+
  '<table class="list"><thead><tr><th>紹介の件数（以上）</th><th>上乗せする率（％）</th></tr></thead><tbody>'+rows.map(function(x){return '<tr><td><input type="text" class="stMin" inputmode="numeric" value="'+esc(x.min)+'" aria-label="紹介の件数"></td><td><input type="text" class="stPlus" inputmode="decimal" value="'+esc(x.plus)+'" aria-label="上乗せする率"></td></tr>'}).join('')+'</tbody></table>'+
  '<p class="hint">行を消すときは、件数を空にして保存してください。</p><div class="btns"><button type="button" class="small-btn" id="stTierSave">加算の決まりを保存</button></div>';
}
function stDraw(r,o){
 var h='<div class="tbl"><table class="list"><thead><tr><th>向き</th><th>内容</th><th>金額</th></tr></thead><tbody>'+
  (r.fees||[]).map(function(x){return '<tr><td>提携先 → 家じまい</td><td>紹介手数料　請求書 '+esc(x.id)+'（'+esc(x.date)+'）'+(x.status?' <span class="tag">'+esc(x.status)+'</span>':'')+'</td><td>'+introYen(x.total)+'</td></tr>'}).join('')+
  (r.pays||[]).map(function(x){return '<tr><td>家じまい → 提携先</td><td>取次手数料　'+esc(x.case_name)+' 様　'+esc(x.name)+' <span class="tag'+(x.status==='支払い済み'?' done':'')+'">'+esc(x.status)+'</span></td><td>'+introYen(x.amount)+'（税別）</td></tr>'}).join('')+
  ((r.fees||[]).length+(r.pays||[]).length?'':'<tr><td colspan="3">この月は、紹介料も取次手数料もありません</td></tr>')+
  '</tbody></table></div><p>紹介手数料 合計 <b>'+introYen(r.fTot)+'</b>　取次手数料（請求済みの分）合計 <b>'+introYen(r.pTot)+'</b>（税込）　→　<b>'+(r.net>0?'提携先から '+introYen(r.net)+' を受け取る':r.net<0?'提携先へ '+introYen(-r.net)+' を支払う':'差し引き 0円')+'</b></p>'+
  '<div class="fld"><label for="stTo">送り先</label><input type="email" id="stTo" value="'+esc(r.to||'')+'"></div>'+
  '<div class="fld"><label for="stBody">メールの本文（直せます）</label><textarea id="stBody" rows="14">'+esc(r.text||'')+'</textarea></div>'+
  '<p class="err" id="stErr" role="alert"></p><div class="btns"><button type="button" class="btn" id="stSend" data-ym="'+esc(r.ym)+'">精算書をメールで送る</button></div>';
 $('stOut').innerHTML=h;
}
document.addEventListener('click',function(e){var b=e.target;if(!CUR||!CUR.row)return;
 if(b.id==='stCalc'){b.disabled=true;api('kanri.settle',{partner_id:CUR.row.id,ym:$('stYm').value}).then(function(r){stDraw(r)}).catch(function(x){$('stOut').innerHTML='<p class="err">'+esc(x.message)+'</p>'}).then(function(){b.disabled=false})}
 if(b.id==='stSend'){$('stErr').textContent='';var to=$('stTo').value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)){$('stErr').textContent='送り先のメールアドレスをご確認ください';return}
  if(!confirm(to+' へ、'+b.dataset.ym.replace('-','年')+'月分の精算書を送ります。よろしいですか？'))return;b.disabled=true;
  api('kanri.settleSend',{partner_id:CUR.row.id,ym:b.dataset.ym,to:to,body:$('stBody').value,confirmed:true}).then(function(){toast('精算書を送りました')}).catch(function(x){$('stErr').textContent=x.message;b.disabled=false})}
 if(b.id==='gmSave'){b.disabled=true;var pid=CUR.row.id,mi=$('gmMine').value.trim(),al=$('gmAll').value.trim();api('kanri.gmLimit',{set:true,n:al}).then(function(){return api('kanri.gmLimit',{set:true,partner_id:pid,n:mi})}).then(function(r){toast('上限を保存しました');$('gmMine').value=r.mine;$('gmAll').value=r.all}).catch(function(x){toast(x.message)}).then(function(){b.disabled=false})}
 if(b.id==='stTierSave'){var mins=document.querySelectorAll('.stMin'),pl=document.querySelectorAll('.stPlus'),t=[];
  for(var i=0;i<mins.length;i++){if(mins[i].value.trim())t.push({min:mins[i].value.trim(),plus:pl[i].value.trim()})}
  b.disabled=true;api('kanri.tiers',{set:true,tiers:t}).then(function(r){toast('加算の決まりを保存しました');stTierDraw(r.tiers||[])}).catch(function(x){toast(x.message);b.disabled=false})}
});
