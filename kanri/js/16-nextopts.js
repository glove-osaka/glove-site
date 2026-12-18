/* 提携・協業の申し込み：「次にやること」を選ぶ（進み具合ごとの選択肢・自由に書く・管理者は選択肢を編集） */
var NX_FREE='__free';
function nxList(st){var a=OPTS&&OPTS.applyNext&&OPTS.applyNext[st];return (a&&a.length?a:(NX_APPLY[st]||[])).slice()}
function nxOptions(st,v){var l=nxList(st),inL=l.indexOf(v)>=0;
 return '<option value="">（選んでください）</option>'+l.map(function(x){return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'<option value="'+NX_FREE+'"'+(v&&!inL?' selected':'')+'>自由に書く…</option>'}
function nxField(st,v){var inL=!v||nxList(st).indexOf(v)>=0;
 return '<div class="fld"><label for="wNextSel">次にやること <small>（進み具合に合わせて選べます）</small></label><select id="wNextSel">'+nxOptions(st,v)+'</select>'+
  '<input type="text" id="wNext" value="'+esc(v)+'" placeholder="自由に書き込みます" maxlength="120"'+(inL?' hidden':'')+' style="margin-top:6px">'+
  (isAdm()?'<button type="button" class="lnk" id="nxEdit" style="margin-top:4px">選択肢を編集する（追加・削除・並べ替え）</button>':'')+'</div>'}
document.addEventListener('change',function(e){var t=e.target;
 if(t.id==='wNextSel'){var f=$('wNext');if(t.value===NX_FREE){f.hidden=false;if(nxList(($('wSt')||{}).value).indexOf(f.value)>=0)f.value='';f.focus()}else{f.hidden=true;f.value=t.value}}
 if(t.id==='wSt'&&$('wNextSel')){var cur=$('wNext').value,old=t.dataset.prev||'';var keepFree=cur&&nxList(old).indexOf(cur)<0&&!$('wNext').hidden;
  var nv=keepFree?cur:(nxList(t.value)[0]||'');$('wNextSel').innerHTML=nxOptions(t.value,nv);$('wNext').value=nv;$('wNext').hidden=!keepFree;t.dataset.prev=t.value;
  if(!keepFree&&nv)toast('「次にやること」を「'+nv+'」にしました（変えられます）')}
});
document.addEventListener('focusin',function(e){if(e.target.id==='wSt')e.target.dataset.prev=e.target.value});
/* 選択肢の編集（管理者だけ） */
(function(){
 var d=document.createElement('dialog');d.id='nxDlg';d.className='rep';
 d.innerHTML='<h2>「次にやること」の選択肢</h2><p class="note">進み具合ごとに選択肢を決められます。上ほど先に出ます。変えた内容は、すべての担当者の画面に反映されます。</p>'+
  '<div class="fld"><label for="nxSt">進み具合</label><select id="nxSt"></select></div><ol id="nxRows" style="padding-left:1.4em"></ol>'+
  '<div class="grid"><div class="fld"><label for="nxNew">選択肢を追加</label><input type="text" id="nxNew" maxlength="80" placeholder="例：面談のお礼のメールを送る"></div><div class="fld" style="align-self:end"><button type="button" class="small-btn" id="nxAdd">＋ 追加</button></div></div>'+
  '<p class="err" id="nxErr" role="alert"></p><div class="btns"><button type="button" class="btn" id="nxSave">保存する</button><button type="button" class="btn o" id="nxReset">はじめの内容に戻す</button><button type="button" class="btn o" id="nxClose">閉じる</button></div>';
 document.body.appendChild(d);
 var L=[],dirty=false;
 function draw(){$('nxRows').innerHTML=L.length?L.map(function(x,i){return '<li style="margin:4px 0"><input type="text" value="'+esc(x)+'" data-nxi="'+i+'" maxlength="80" style="width:60%"> <button type="button" class="small-btn" data-nxup="'+i+'"'+(i?'':' disabled')+' aria-label="上へ">↑</button> <button type="button" class="small-btn" data-nxdn="'+i+'"'+(i<L.length-1?'':' disabled')+' aria-label="下へ">↓</button> <button type="button" class="small-btn" data-nxdel="'+i+'" aria-label="削除">削除</button></li>'}).join(''):'<li class="hint">選択肢がありません（「自由に書く」だけになります）</li>'}
 function load(st){L=nxList(st);dirty=false;draw();$('nxErr').textContent=''}
 window.openNxEdit=function(st){$('nxSt').innerHTML=(OPTS.applyStatus&&OPTS.applyStatus.length?OPTS.applyStatus:ASTEPS.concat(['見送り'])).map(function(x){return '<option'+(x===st?' selected':'')+'>'+esc(x)+'</option>'}).join('');load($('nxSt').value);try{d.showModal()}catch(e){d.setAttribute('open','')}};
 $('nxSt').addEventListener('change',function(){if(dirty&&!confirm('保存していない変更があります。捨てて切りかえますか？')){return}load(this.value)});
 d.addEventListener('input',function(e){var i=e.target.dataset.nxi;if(i!=null){L[+i]=e.target.value;dirty=true}});
 d.addEventListener('click',function(e){var b=e.target,i;
  if((i=b.dataset.nxup)!=null){i=+i;L.splice(i-1,0,L.splice(i,1)[0]);dirty=true;draw()}
  else if((i=b.dataset.nxdn)!=null){i=+i;L.splice(i+1,0,L.splice(i,1)[0]);dirty=true;draw()}
  else if((i=b.dataset.nxdel)!=null){L.splice(+i,1);dirty=true;draw()}
  else if(b.id==='nxAdd'){var v=$('nxNew').value.trim();if(!v)return;if(L.indexOf(v)>=0){$('nxErr').textContent='同じ選択肢がもうあります';return}L.push(v);$('nxNew').value='';dirty=true;draw()}
  else if(b.id==='nxClose'){if(dirty&&!confirm('保存していない変更があります。閉じますか？'))return;try{d.close()}catch(x){d.removeAttribute('open')}}
  else if(b.id==='nxSave'||b.id==='nxReset'){if(b.id==='nxReset'&&!confirm('この進み具合の選択肢を、はじめの内容に戻しますか？'))return;b.disabled=true;
   api('kanri.nextOpts',{status:$('nxSt').value,items:L.map(function(x){return x.trim()}).filter(String),reset:b.id==='nxReset'}).then(function(r){OPTS.applyNext=r.applyNext||{};load($('nxSt').value);toast('選択肢を保存しました');
    var ws=$('wSt');if(ws&&$('wNextSel')){var v=$('wNext').value;$('wNextSel').innerHTML=nxOptions(ws.value,v);if(nxList(ws.value).indexOf(v)<0&&v){$('wNextSel').value=NX_FREE;$('wNext').hidden=false}}})
   .catch(function(x){$('nxErr').textContent=x.message}).then(function(){b.disabled=false})}
 });
 $('nxNew').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();$('nxAdd').click()}});
 document.addEventListener('click',function(e){if(e.target.id==='nxEdit')openNxEdit(($('wSt')||{}).value||'新規申込')});
})();
