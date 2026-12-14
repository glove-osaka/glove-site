/* 管理画面：紹介料の請求書（家じまい123 → 提携先） */
var FEE={pid:'',rate:''};
function feeYen(n){return '¥'+Number(n||0).toLocaleString('ja-JP')}
function feeYmd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function feeLS(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}}
function feeInit(o){FEE.pid=o.id;FEE.p=o;var b=$('feeBox');if(!b)return;
 var t=new Date(),f=new Date(t.getFullYear(),t.getMonth()-1,1),e=new Date(t.getFullYear(),t.getMonth(),0),due=new Date(t.getFullYear(),t.getMonth()+1,0);
 b.innerHTML='<p class="hint">業務提携契約にもとづく紹介手数料の請求書をつくり、PDFで保存したり、提携先へメールで送ったりできます。</p><div id="feeList"><p class="hint">読み込み中…</p></div>'+
 '<button type="button" class="small-btn gold" id="feeNew">＋ 紹介料の請求書をつくる</button>'+
 '<div id="feeForm" hidden style="margin-top:14px">'+
 '<div class="grid"><div class="fld"><label for="feeFrom">対象の期間（はじめ）</label><input type="date" id="feeFrom" value="'+feeYmd(f)+'"></div><div class="fld"><label for="feeTo">対象の期間（おわり）</label><input type="date" id="feeTo" value="'+feeYmd(e)+'"></div></div>'+
 '<button type="button" class="small-btn" id="feeLoad">この期間の売上を読み込む</button><p class="hint">提携先が提携先ページで作った、お客様あての請求書（税抜の金額）を読み込みます。提携先ページを使っていない売上は「＋ 行を足す」で手で入れてください。</p>'+
 '<p class="hint" id="feeRateNote"></p>'+
 '<div class="tbl-wrap"><table class="list" id="feeTbl"><thead><tr><th>請求</th><th>内容</th><th>売上（税抜・円）</th><th>率（％）</th><th>紹介手数料</th></tr></thead><tbody id="feeLines"></tbody></table></div>'+
 '<button type="button" class="small-btn" id="feeAdd">＋ 行を足す</button>'+
 '<p id="feeSum" style="font-weight:700;margin:12px 0"></p>'+
 '<div class="grid"><div class="fld"><label for="feeSubj">件名</label><input type="text" id="feeSubj" value="紹介手数料"></div><div class="fld"><label for="feeIssue">請求日</label><input type="date" id="feeIssue" value="'+feeYmd(t)+'"></div><div class="fld"><label for="feeDue">お支払期限</label><input type="date" id="feeDue" value="'+feeYmd(due)+'"></div></div>'+
 '<div class="fld"><label for="feeBank">振込先（銀行名・支店名・口座の種類・口座番号・名義）</label><textarea id="feeBank" rows="2" placeholder="例：〇〇銀行　〇〇支店　普通　1234567　カ）〇〇"></textarea><p class="hint">一度入れると、この端末に覚えて次回から自動で入ります。</p></div>'+
 '<div class="fld"><label for="feeReg">登録番号（インボイス。ある場合）</label><input type="text" id="feeReg" placeholder="T と13けたの数字" autocapitalize="characters"></div>'+
 '<div class="fld"><label for="feeNote">備考</label><textarea id="feeNote" rows="2"></textarea></div>'+
 '<p class="err" id="feeErr" role="alert"></p><div class="btns"><button type="button" class="btn" id="feeMake">請求書をつくる</button><button type="button" class="btn o" id="feeMakeSend">つくって、送るメールを確認する</button></div></div>';
 $('feeBank').value=feeLS('ij-fee-bank');$('feeReg').value=feeLS('ij-fee-reg');
 $('feeBank').addEventListener('input',function(){feeLS('ij-fee-bank',this.value.trim())});$('feeReg').addEventListener('input',function(){feeLS('ij-fee-reg',this.value.trim())});
 $('feeNew').onclick=function(){$('feeForm').hidden=!$('feeForm').hidden;if(!$('feeForm').hidden&&!$('feeLines').children.length)feeLoad()};
 $('feeLoad').onclick=feeLoad;$('feeAdd').onclick=function(){feeRow({name:'',sales:'',rate:FEE.rate,on:true});feeSum()};
 $('feeLines').addEventListener('input',feeSum);$('feeLines').addEventListener('change',feeSum);
 $('feeMake').onclick=function(){feeMake(false)};$('feeMakeSend').onclick=function(){feeMake(true)};
 feeListLoad()}
function feeRow(x){var tr=document.createElement('tr');if(x.src)tr.dataset.src=x.src;
 tr.innerHTML='<td><input type="checkbox" class="fee-on"'+(x.on?' checked':'')+(x.billed?' disabled':'')+' aria-label="この行を請求する"></td><td><input type="text" class="fee-name" value="'+esc(x.name)+'" placeholder="例：〇〇様　遺品整理（12月5日）">'+(x.billed?'<small>請求済み（'+esc(x.billed)+'）</small>':'')+'</td><td><input type="text" class="fee-sales" inputmode="numeric" value="'+esc(x.sales)+'" style="width:8em"></td><td><input type="text" class="fee-rate" inputmode="decimal" value="'+esc(x.rate)+'" style="width:4em"></td><td class="fee-fee"></td>';
 $('feeLines').appendChild(tr)}
function feeNum(s){s=String(s||'').replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/[,，円％%\s]/g,'');return s===''?NaN:Number(s)}
function feeItems(){return [].map.call($('feeLines').children,function(tr){var q=function(c){return tr.querySelector(c)};return{on:q('.fee-on').checked&&!q('.fee-on').disabled,src:tr.dataset.src||'',name:q('.fee-name').value.trim(),sales:feeNum(q('.fee-sales').value),rate:feeNum(q('.fee-rate').value),td:q('.fee-fee')}})}
function feeSum(){var s=0;feeItems().forEach(function(x){var f=(x.sales>=0&&x.rate>0)?Math.floor(x.sales*x.rate/100):NaN;x.td.textContent=isNaN(f)?'—':feeYen(f);if(x.on&&!isNaN(f))s+=f});var tax=Math.floor(s*0.1);$('feeSum').textContent='小計（税抜）'+feeYen(s)+'　消費税（10%）'+feeYen(tax)+'　合計（税込）'+feeYen(s+tax)}
function feeLoad(){$('feeErr').textContent='';$('feeLoad').disabled=true;
 api('kanri.feeDraft',{partner_id:FEE.pid,from:$('feeFrom').value,to:$('feeTo').value}).then(function(r){FEE.rate=r.rate||'';
  $('feeRateNote').textContent=r.rate?'業務提携契約書（締結済み）の紹介手数料の率：'+r.rate+'％':'締結済みの業務提携契約書が見つからないため、率は手で入れてください。';
  if(!$('feeBank').value&&r.bank)$('feeBank').value=r.bank;if(!$('feeReg').value&&r.reg_no)$('feeReg').value=r.reg_no;
  $('feeLines').innerHTML='';r.lines.forEach(function(x){feeRow({src:x.src,name:x.name,sales:x.sales,rate:FEE.rate,on:!x.billed,billed:x.billed})});
  if(!r.lines.length){feeRow({name:'',sales:'',rate:FEE.rate,on:true});toast('この期間の売上（提携先ページの請求書）はありません。手で入れてください')}
  feeSum()}).catch(function(e){$('feeErr').textContent=e.message}).then(function(){$('feeLoad').disabled=false})}
function feeMake(send){var it=feeItems().filter(function(x){return x.on&&x.name});$('feeErr').textContent='';
 if(!it.length){$('feeErr').textContent='請求する行に印を付け、内容を入れてください。';return}
 if(it.some(function(x){return isNaN(x.sales)||x.sales<0})){$('feeErr').textContent='売上の金額を数字で入れてください。';return}
 if(it.some(function(x){return !(x.rate>0&&x.rate<=100)})){$('feeErr').textContent='率（％）を、0より大きく100以下の数字で入れてください。';return}
  var bs=[$('feeMake'),$('feeMakeSend')];bs.forEach(function(b){b.disabled=true});
 var per=$('feeFrom').value&&$('feeTo').value?$('feeFrom').value.replace(/-/g,'/')+'〜'+$('feeTo').value.replace(/-/g,'/')+' 分':'';
 api('kanri.feeIssue',{partner_id:FEE.pid,items:it.map(function(x){return{src:x.src,name:x.name,sales:x.sales,rate:x.rate}}),subject:$('feeSubj').value,period:per,issue_date:$('feeIssue').value,due_date:$('feeDue').value,bank:$('feeBank').value.trim(),reg_no:$('feeReg').value.trim(),note:$('feeNote').value.trim()})
 .then(function(r){toast('請求書をつくりました（'+r.id+'・合計 '+feeYen(r.total)+'）');$('feeForm').hidden=true;$('feeLines').innerHTML='';$('feeNote').value='';feeListLoad();if(send)feeMailDlg(r.id)})
 .catch(function(e){$('feeErr').textContent=e.message}).then(function(){bs.forEach(function(b){b.disabled=false})})}
/* 送る前にメールの中身を確かめて直せる。送ったメールも見られる */
function feeMailDlg(id,viewOnly){var d=$('feeMailDlg');if(!d){d=document.createElement('dialog');d.id='feeMailDlg';d.className='rep';document.body.appendChild(d)}
 d.innerHTML='<h2>'+(viewOnly?'送ったメール':'送るメールの確認')+'（'+esc(id)+'）</h2><div id="fmBody"><p class="hint">読み込み中…</p></div><p class="err" id="fmErr" role="alert"></p><div class="rep-btns">'+(viewOnly?'':'<button type="button" class="small-btn gold" id="fmSend">この内容で送る</button>')+'<button type="button" class="small-btn" id="fmClose">閉じる</button></div>';
 try{d.showModal()}catch(e){d.setAttribute('open','')}
 var close=function(){try{d.close()}catch(e){d.removeAttribute('open')}};$('fmClose').onclick=close;
 api('kanri.feeMail',{id:id}).then(function(r){var m=r.mail;
  var sent=(r.sent||[]).slice().reverse().map(function(x){return '<details'+(viewOnly?' open':'')+'><summary>'+esc(x.t)+'　'+esc((x.mail&&x.mail.to)||'')+'</summary><p class="hint">件名：'+esc(x.mail.subject)+'</p><pre class="kdoc">'+esc(x.mail.body)+'</pre></details>'}).join('');
  $('fmBody').innerHTML=viewOnly?(sent||'<p class="hint">まだ送っていません。</p>'):'<p class="hint">あて先：<b>'+esc(m.to||'（メールアドレスがありません）')+'</b>　添付：請求書のPDF</p><div class="fld"><label for="fmSubj">件名</label><input type="text" id="fmSubj"></div><div class="fld"><label for="fmText">本文（直せます）</label><textarea id="fmText" class="kdoc" rows="14"></textarea></div>'+(sent?'<h3>これまでに送ったメール</h3>'+sent:'');
  if(!viewOnly){$('fmSubj').value=m.subject;$('fmText').value=m.body;
   $('fmSend').onclick=function(){var b=this;if(!m.to){$('fmErr').textContent='提携先のメールアドレスがありません。提携先の記録に入れてから送ってください。';return}if(!$('fmText').value.trim()){$('fmErr').textContent='本文が空です';return}
    b.disabled=true;$('fmErr').textContent='';api('kanri.feeSend',{id:id,subject:$('fmSubj').value,body:$('fmText').value}).then(function(){toast('送りました');close();feeListLoad()}).catch(function(x){$('fmErr').textContent=x.message;b.disabled=false})}}
 }).catch(function(x){$('fmErr').textContent=x.message})}
function feeListLoad(){api('kanri.feeList',{partner_id:FEE.pid}).then(function(r){var b=$('feeList');if(!b)return;
 b.innerHTML=r.rows.length?'<table class="list"><thead><tr><th>請求番号・請求日</th><th>件名</th><th>合計（税込）</th><th>状態</th><th></th></tr></thead><tbody>'+r.rows.map(function(x){return '<tr><td>'+esc(x.id)+'<br><small>'+esc(x.issue_date)+(x.due_date?'（期限 '+esc(x.due_date)+'）':'')+'</small></td><td>'+esc(x.subject)+(x.period?'<br><small>'+esc(x.period)+'</small>':'')+'</td><td>'+feeYen(x.total)+'</td><td><span class="tag'+(x.status==='入金済み'?' done':x.status==='取り消し'?' cancel':'')+'">'+esc(x.status)+'</span></td><td><button type="button" class="small-btn" data-feepdf="'+esc(x.id)+'">PDF</button>'+(x.status!=='取り消し'?'<button type="button" class="small-btn" data-feesend="'+esc(x.id)+'">メールで送る</button>':'')+(Number(x.mails)?'<button type="button" class="small-btn" data-feemails="'+esc(x.id)+'">送ったメール（'+esc(x.mails)+'）</button>':'')+(x.status!=='入金済み'&&x.status!=='取り消し'?'<button type="button" class="small-btn" data-feepaid="'+esc(x.id)+'">入金済みにする</button><button type="button" class="small-btn warn" data-feecancel="'+esc(x.id)+'">取り消す</button>':'')+'</td></tr>'}).join('')+'</tbody></table>':'<p class="hint">まだ紹介料の請求書はありません。</p>'}).catch(function(e){var b=$('feeList');if(b)b.innerHTML='<p class="err">'+esc(e.message)+'</p>'})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-feepdf],[data-feesend],[data-feepaid],[data-feecancel],[data-feemails]');if(!b)return;
 if(b.dataset.feepdf){b.disabled=true;api('kanri.feePdf',{id:b.dataset.feepdf}).then(function(r){var bin=atob(r.pdf),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);var u=URL.createObjectURL(new Blob([a],{type:'application/pdf'}));var l=document.createElement('a');l.href=u;l.download=r.filename;document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(u);l.remove()},2000)}).catch(function(x){toast(x.message)}).then(function(){b.disabled=false});return}
 if(b.dataset.feesend){feeMailDlg(b.dataset.feesend);return}
 if(b.dataset.feemails){feeMailDlg(b.dataset.feemails,true);return}
 if(b.dataset.feepaid){if(!confirm('入金を確かめましたか？「入金済み」にします。'))return;api('kanri.feeMark',{id:b.dataset.feepaid,status:'入金済み'}).then(function(){toast('入金済みにしました');feeListLoad()}).catch(function(x){toast(x.message)});return}
 if(b.dataset.feecancel){if(!confirm('この請求書を取り消します。取り消した行は、もう一度請求できるようになります。よろしいですか？'))return;api('kanri.feeMark',{id:b.dataset.feecancel,status:'取り消し'}).then(function(){toast('取り消しました');feeListLoad()}).catch(function(x){toast(x.message)})}});
