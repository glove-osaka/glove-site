/* 管理画面：提携先から紹介された案件（紹介元・独占業務・取次手数料） */
var SVC_ALL=['家財整理・不用品買取','生前整理','遺品整理','毎月の支出の見直し','引越し・施設入居','次の住まい探し','退去・住まいの整理','空き家管理','不動産の売却・活用','自宅を活かした資金づくり','修繕・建替え・解体','相続・遺言','各種手続き','業者選び・連絡調整','ご家族への支援','将来への備え','その他のご相談','身元保証・身元引受','見守り・緊急連絡先代行','死後事務の手配','終活・生活支援'];
function introYen(n){return (Number(n)||0).toLocaleString('ja-JP')+'円'}
function introInit(o,it){
 var box=$('introBox');if(!box)return;var ex=it.exclusive||[];
 var h='<p><b>紹介元：</b>'+esc(it.name)+'　<b>取次手数料の率：</b>'+(it.rate?esc(it.rate)+'％':'<span class="err">未設定（業務提携契約書の紹介手数料の率）</span>')+'</p>'+
  '<div class="note"><b>独占業務</b>（このお客様には家じまい123から提案せず、ほかの会社へも取り次ぎません。貴金属・ブランド品・時計などの買取は買取大吉で受けられます）<br>'+(ex.length?ex.map(function(s){return '<span class="tag">'+esc(s)+'</span>'}).join(' '):'なし')+
  (isAdm()?'<details style="margin-top:8px"><summary>独占業務を直す</summary><div style="margin:8px 0">'+SVC_ALL.map(function(s){return '<label style="display:inline-block;margin:3px 12px 3px 0"><input type="checkbox" class="ixSvc" value="'+esc(s)+'"'+(ex.indexOf(s)>=0?' checked':'')+'> '+esc(s)+'</label>'}).join('')+'</div><button type="button" class="small-btn" id="ixSave">独占業務を保存</button></details>':'')+'</div>'+ixReqHtml(o,ex)+
  (isAdm()?'<h4 style="margin:14px 0 6px">取次手数料（紹介元へ支払う分）</h4><div id="ixCalc"><p class="hint">読み込み中…</p></div>':'');
 box.innerHTML=h;
 if(isAdm())introCalc(o.id);
}
function ixReqHtml(o,ex){
 var l=[];try{l=JSON.parse(o.excl_req||'[]')||[]}catch(e){}
 var h=l.length?'<p style="margin-top:10px"><b>独占業務の例外（紹介元への了承のお願い）</b></p><ul class="ul">'+l.map(function(x){return '<li>'+esc(x.t||'')+'　「'+esc(x.service)+'」　<span class="tag'+(x.status==='了承'?' done':'')+'">'+esc(x.status)+'</span><br><small>理由：'+esc(x.reason)+'</small></li>'}).join('')+'</ul>':'';
 if(isAdm()&&ex.length)h+='<details style="margin-top:8px"><summary>独占業務をほかの会社へ回したいとき（紹介元に了承をお願いする）</summary><p class="hint">紹介元が「了承」を押したときだけ、その業務を独占業務から外します。お断りなら、これまでどおり紹介元だけで対応します。</p>'+
  '<div class="grid"><div class="fld"><label for="ixAskSvc">業務</label><select id="ixAskSvc">'+ex.map(function(s){return '<option>'+esc(s)+'</option>'}).join('')+'</select></div><div class="fld"><label for="ixAskWhy">理由（紹介元に伝わります）</label><input type="text" id="ixAskWhy" maxlength="500" placeholder="例：お客様が急いでいて、貴社の予定が合わないため"></div></div>'+
  '<p class="err" id="ixAskErr" role="alert"></p><button type="button" class="small-btn" id="ixAsk">紹介元に了承をお願いする</button></details>';
 return h;
}
function introCalc(cid){
 api('kanri.introCalc',{case_id:cid}).then(function(r){
  var inc=r.income||[];
  var h='<p class="hint">このお客様で家じまい123に入った収益 × 率 ＝ 取次手数料です。紹介料（ほかの提携先からの入金）は自動で並びます。買取の利益や自社で対応した分は、下に書き足してください。</p>'+
   '<div class="fld" style="max-width:220px"><label for="ixRate">率（％）</label><input type="text" id="ixRate" inputmode="decimal" value="'+esc(r.rate||'')+'"></div>'+
   '<div class="tbl"><table class="list"><thead><tr><th></th><th>収益の内容</th><th>家じまいの収益</th><th>取次手数料</th></tr></thead><tbody id="ixRows">'+
   inc.map(function(x,i){return '<tr><td><input type="checkbox" class="ixPick" data-i="'+i+'"'+(x.done?' disabled':' checked')+'></td><td>'+esc(x.name)+(x.done?' <span class="tag done">計上済み</span>':'')+(x.paid?'':' <small>（紹介料はまだ入金前）</small>')+'</td><td>'+introYen(x.base)+'</td><td class="ixFee" data-b="'+x.base+'"></td></tr>'}).join('')+
   '</tbody></table></div>'+
   '<div class="grid"><div class="fld"><label for="ixKind">書き足す収益の種類</label><select id="ixKind"><option>買取の利益</option><option>自社で対応した分</option><option>その他の収益</option></select></div><div class="fld"><label for="ixName">内容</label><input type="text" id="ixName" maxlength="120" placeholder="例：貴金属の買取（12/20）"></div><div class="fld"><label for="ixBase">家じまいの収益（円）</label><input type="text" id="ixBase" inputmode="numeric"></div></div>'+
   '<p class="err" id="ixErr" role="alert"></p><div class="btns"><button type="button" class="btn" id="ixAdd">取次手数料を計上する</button></div>'+
   '<h4 style="margin:14px 0 6px">計上した取次手数料</h4>'+((r.payouts||[]).length?'<ul class="ul">'+r.payouts.map(function(p){return '<li>'+esc(p.name)+'　'+introYen(p.base)+' × '+esc(p.rate)+'％ ＝ <b>'+introYen(p.amount)+'</b>　<span class="tag'+(p.status==='支払い済み'?' done':'')+'">'+esc(p.status)+'</span>'+(p.status==='未払い'?' <small>（提携先がまだ請求していません）</small>':'')+(p.status==='未払い'||p.status==='請求済み'?' <button type="button" class="small-btn" data-ixpaid="'+esc(p.id)+'">支払い済みにする</button> <button type="button" class="small-btn o" data-ixcancel="'+esc(p.id)+'">取り消す</button>':'')+'</li>'}).join('')+'</ul>':'<p class="hint">まだありません</p>');
  $('ixCalc').innerHTML=h;
  function fees(){var rt=Number(String($('ixRate').value).replace(/[％%\s]/g,''))||0;[].forEach.call(document.querySelectorAll('.ixFee'),function(td){td.textContent=introYen(Math.floor(Number(td.dataset.b)*rt/100))})}
  fees();$('ixRate').oninput=fees;
  $('ixAdd').onclick=function(){var b=this;$('ixErr').textContent='';
   var items=[].slice.call(document.querySelectorAll('.ixPick:checked')).map(function(c){var x=inc[+c.dataset.i];return {src:x.src,name:x.name,base:x.base,kind:'紹介料'}});
   var nm=$('ixName').value.trim(),bs=$('ixBase').value.trim();if(nm||bs){if(!nm||!/^[0-9,，]+$/.test(bs)){$('ixErr').textContent='書き足す収益は、内容と金額（数字）を入れてください';return}items.push({name:$('ixKind').value+'：'+nm,base:bs,kind:$('ixKind').value})}
   if(!items.length){$('ixErr').textContent='計上する収益を選ぶか、書き足してください';return}
   var tot=0,rt=Number(String($('ixRate').value).replace(/[％%\s]/g,''))||0;items.forEach(function(x){tot+=Math.floor(Number(String(x.base).replace(/[,，]/g,''))*rt/100)});
   if(!confirm('取次手数料を '+items.length+' 件、合計 '+introYen(tot)+' 計上しますか？（紹介元の提携先ページにも表示されます）'))return;
   b.disabled=true;api('kanri.payoutAdd',{case_id:cid,rate:$('ixRate').value,items:items}).then(function(){toast('取次手数料を計上しました');introCalc(cid)}).catch(function(x){$('ixErr').textContent=x.message;b.disabled=false})};
 }).catch(function(e){$('ixCalc').innerHTML='<p class="err">'+esc(e.message)+'</p>'});
}
document.addEventListener('click',function(e){var b=e.target;
 if(b.id==='ixAsk'&&CUR&&CUR.row){$('ixAskErr').textContent='';var why=$('ixAskWhy').value.trim();if(!why){$('ixAskErr').textContent='理由を書いてください';return}
  if(!confirm('紹介元に「'+$('ixAskSvc').value+'」をほかの会社へ回す了承をお願いします（メールが届きます）。よろしいですか？'))return;b.disabled=true;
  api('kanri.exclAsk',{case_id:CUR.row.id,service:$('ixAskSvc').value,reason:why}).then(function(){toast('紹介元に了承をお願いしました');openEd(CUR.t,CUR.row.id)}).catch(function(x){$('ixAskErr').textContent=x.message;b.disabled=false})}
 if(b.id==='ixSave'&&CUR&&CUR.row){var ex=[].slice.call(document.querySelectorAll('.ixSvc:checked')).map(function(x){return x.value});b.disabled=true;
  api('kanri.introSet',{case_id:CUR.row.id,exclusive:ex}).then(function(){toast('独占業務を保存しました');openEd(CUR.t,CUR.row.id)}).catch(function(x){toast(x.message);b.disabled=false})}
 var pid=b.dataset&&(b.dataset.ixpaid||b.dataset.ixcancel);
 if(pid&&CUR&&CUR.row){var st=b.dataset.ixpaid?'支払い済み':'取り消し';if(!confirm('この取次手数料を「'+st+'」にしますか？'))return;b.disabled=true;
  api('kanri.payoutMark',{id:pid,status:st}).then(function(){toast(st+'にしました');introCalc(CUR.row.id)}).catch(function(x){toast(x.message);b.disabled=false})}
});
