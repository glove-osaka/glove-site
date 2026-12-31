# 管理画面「営業台帳」タブ（make_keiyaku.py が読み込む）
LD_ADMIN_VIEW = '''<div data-view="leads" hidden>
<details class="howto"><summary>この画面の使い方（営業台帳）</summary><div><ol>
<li>大阪府の介護事業所をすべて載せた台帳です。元は厚生労働省「介護サービス情報の公表システム」の公開データです（年2回更新。出典を表示すれば自由に使えます）。</li>
<li><b>はじめて使うとき・半年ごと</b>：「公開データを取り込む」を押します。全部で20〜40分ほど、自動で何回かに分けて取り込みます。途中で画面を閉じてもかまいません。</li>
<li>地域・サービス・状態で絞り込むと、地図と一覧が変わります。地図の点の色は状態です（灰＝未接触、青＝案内済み、橙＝商談中、緑＝会員、薄灰＝対象外）。</li>
<li>一覧の「状態」を変えると、すぐ保存されます。電話した内容などは「メモ」に書いて「保存」。</li>
<li>案内状を送りたい先にチェックを付けて「選んだ先の案内状を作る」を押すと、1枚ずつ印刷できる案内状が開きます（郵送・FAX用）。印刷したら状態を「案内済み」にしてください。</li>
<li>電子契約で会員になった法人・事業所は、自動で「会員」になります。</li></ol></div></details>
<section class="card"><div class="todo-h"><h2>営業台帳（大阪府の介護事業所）</h2><button type="button" class="small-btn" id="ldImp">公開データを取り込む</button><button type="button" class="small-btn" id="ldReload">最新にする</button></div>
<p class="hint" id="ldState"></p><p class="hint" id="ldSum"></p><p class="err" id="ldErr" role="alert"></p>
<div class="filters"><label>市区町村 <select id="ldCity"><option value="">すべて</option></select></label><label>サービス <select id="ldSvc"><option value="">すべて</option></select></label><label>状態 <select id="ldSt"><option value="">すべて</option></select></label><label>さがす <input type="text" id="ldQ" placeholder="事業所名・法人名・住所・電話"></label><button type="button" class="small-btn fw-b" id="ldGo">絞り込む</button></div>
<div id="ldMap" style="height:440px;border:1px solid var(--line);border-radius:10px;margin:12px 0;background:#eef1f1"></div>
<p class="hint" id="ldHit"></p>
<p><button type="button" class="small-btn fw-b" id="ldLetters">選んだ先の案内状を作る</button> <label style="margin-left:8px"><input type="checkbox" id="ldAll"> 表示中をすべて選ぶ</label></p>
<div class="tbl"><table class="list"><thead><tr><th></th><th>事業所</th><th>サービス</th><th>所在地・連絡先</th><th>状態</th><th>メモ</th></tr></thead><tbody id="ldBody"><tr><td colspan="6">「営業台帳」を開くと読み込みます</td></tr></tbody></table></div>
<p class="fine">出典：厚生労働省「介護サービス情報の公表システム」オープンデータ（CC BY 4.0）を加工して作成</p>
</section>
</div>
'''
LD_ADMIN_JS = r'''
(function(){var LD=null,MAP=null,LAY=null,COL={'未接触':'#8a9497','案内済み':'#2f6fb5','商談中':'#d9822b','会員':'#2e8b57','対象外':'#c9cfd1'};
function leaf(){return new Promise(function(ok,ng){if(window.L)return ok();var c=document.createElement('link');c.rel='stylesheet';c.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(c);var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=ok;s.onerror=function(){ng(new Error('地図を読み込めませんでした（一覧は使えます）'))};document.head.appendChild(s)})}
function opt(id,list,keep){var el=$(id),v=el.value;el.innerHTML='<option value="">すべて</option>'+list.map(function(x){return'<option>'+esc(x)+'</option>'}).join('');if(keep)el.value=v}
function state(){api('admin.leadsState').then(function(r){var s=r.import;$('ldState').textContent=!s?'まだ取り込んでいません。「公開データを取り込む」を押してください。':s.done?'取込済み（'+dt(s.finished)+'・'+s.rows+'件'+(s.err?'・読めなかったデータ'+s.err+'件':'')+'）':'取り込み中… '+s.i+'／'+s.n+' 種類（'+s.rows+'件）。数分おきに自動で続きます。';if(s&&!s.done)setTimeout(state,60000)}).catch(function(){})}
function load(){$('ldErr').textContent='';$('ldHit').textContent='読み込み中…';api('admin.leads',{filter:{city:$('ldCity').value,svc:$('ldSvc').value,status:$('ldSt').value,q:$('ldQ').value}}).then(function(r){LD=r;
 if(!$('ldCity').options.length||$('ldCity').options.length<2)opt('ldCity',r.cities);if($('ldSvc').options.length<2)opt('ldSvc',r.svcs);if($('ldSt').options.length<2)opt('ldSt',r.statuses);
 $('ldSum').innerHTML='台帳 <b>'+r.total+'</b> 件　'+r.statuses.map(function(s){return'<span style="color:'+COL[s]+'">●</span>'+s+' '+(r.count[s]||0)}).join('　');
 $('ldHit').textContent='条件に合う事業所 '+r.hit+' 件（法人 '+r.corps+'）'+(r.hit>600?'。一覧は先頭600件を表示（さらに絞り込んでください）':'');
 draw();leaf().then(map).catch(function(e){$('ldMap').innerHTML='<p class="hint" style="padding:16px">'+esc(e.message)+'</p>'})}).catch(function(e){$('ldErr').textContent=e.message;$('ldHit').textContent=''})}
function map(){if(!MAP){MAP=L.map('ldMap',{preferCanvas:true}).setView([34.68,135.52],10);L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',{minZoom:5,maxZoom:18,attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>'}).addTo(MAP)}
 if(LAY)LAY.remove();LAY=L.layerGroup().addTo(MAP);var b=[];LD.points.forEach(function(p){L.circleMarker([p[0],p[1]],{radius:LD.points.length>1500?3:5,color:COL[p[2]]||'#888',fillColor:COL[p[2]]||'#888',fillOpacity:.8,weight:1}).bindTooltip(esc(p[3])+'（'+esc(p[2])+'）').on('click',function(){var tr=document.querySelector('#ldBody tr[data-k="'+p[4]+'"]');if(tr){tr.scrollIntoView({block:'center',behavior:'smooth'});tr.style.background='#fff6d8';setTimeout(function(){tr.style.background=''},2500)}}).addTo(LAY);b.push([p[0],p[1]])});
 if(b.length&&($('ldCity').value||$('ldQ').value||$('ldSvc').value||$('ldSt').value))MAP.fitBounds(b,{maxZoom:15,padding:[20,20]});setTimeout(function(){MAP.invalidateSize()},200)}
function draw(){$('ldBody').innerHTML=LD.list.length?LD.list.map(function(x){return'<tr data-k="'+esc(x.key)+'"><td><input type="checkbox" class="ldc" data-k="'+esc(x.key)+'"></td><td><b>'+esc(x.name)+'</b><br><small>'+esc(x.corp)+(x.cap&&x.cap!=='0'?'　定員'+esc(x.cap):'')+'</small>'+(x.url?'<br><small><a href="'+esc(x.url)+'" target="_blank" rel="noopener">ホームページ</a></small>':'')+'</td><td><small>'+esc(x.svc)+'</small></td><td><small>'+esc(x.addr)+'<br>電話 '+esc(x.tel)+(x.fax?'　FAX '+esc(x.fax):'')+'</small></td><td><select class="ldS" data-row="'+x.row+'" data-k="'+esc(x.key)+'" style="border-left:6px solid '+COL[x.status]+'">'+LD.statuses.map(function(s){return'<option'+(s===x.status?' selected':'')+'>'+s+'</option>'}).join('')+'</select>'+(x.updated?'<br><small>'+dt(x.updated)+' '+esc(x.by)+'</small>':'')+'</td><td><textarea class="ldM" rows="2" style="min-width:160px" data-row="'+x.row+'" data-k="'+esc(x.key)+'">'+esc(x.memo)+'</textarea><br><button type="button" class="small-btn" data-ldm="'+x.row+'">保存</button></td></tr>'}).join(''):'<tr><td colspan="6">'+(LD.total?'条件に合う事業所はありません':'まだ取り込んでいません')+'</td></tr>'}
function letters(){var ks=[].map.call(document.querySelectorAll('.ldc:checked'),function(c){return c.dataset.k});if(!ks.length){$('ldErr').textContent='案内状を作る先にチェックを付けてください';return}
 var T=LD.list.filter(function(x){return ks.indexOf(x.key)>=0}),d=new Date(),ds=d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日';
 var page=function(x){return'<section><p class="r">'+ds+'</p><p>'+esc(x.addr)+'</p><p class="to">'+esc(x.corp||'')+'<br>'+esc(x.name)+'<br>ご担当者様</p><p class="r">医療介護支援会<br>（運営 株式会社グローブ）<br>電話 0120-659-470<br>https://119cm.net</p><h1>医療介護支援会のご案内</h1><p>拝啓　時下ますますご清栄のこととお喜び申し上げます。</p><p>医療介護支援会は、大阪・関西の病院・介護事業所の皆さまの「困った」を、提携する専門家・企業とともに支える会員制の支援窓口です。</p><ul><li>経営・労務・補助金・研修・人材のご相談を、ひとつの窓口でお受けします</li><li>会員の事業所は、人材スカウト（無料）で有資格者をさがしてスカウトできます</li><li>事業所会員は月額5,500円から。創設会員（先着100社）は入会金を免除します</li></ul><p>詳しくは、ホームページ（119cm.net）をご覧いただくか、お電話でお気軽にお問い合わせください。</p><p class="r">敬具</p></section>'};
 var w=window.open('','_blank');if(!w){$('ldErr').textContent='新しい画面が開けませんでした。ブラウザでポップアップを許可してください。';return}
 w.document.write('<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>案内状（'+T.length+'件）</title><style>body{font-family:"BIZ UDPGothic","Yu Gothic",sans-serif;margin:0;color:#222}section{width:180mm;min-height:257mm;margin:0 auto;padding:20mm 15mm;box-sizing:border-box;page-break-after:always;font-size:11pt;line-height:1.8}h1{text-align:center;font-size:16pt;margin:24px 0}.r{text-align:right}.to{font-size:13pt;margin:18px 0}@media print{.bar{display:none}}.bar{position:sticky;top:0;background:#1f5e5b;color:#fff;padding:10px;text-align:center}.bar button{font-size:15px;padding:8px 18px}</style></head><body><div class="bar">'+T.length+'件の案内状です　<button onclick="print()">印刷する</button></div>'+T.map(page).join('')+'</body></html>');w.document.close()}
document.addEventListener('change',function(e){var t=e.target;if(t.id==='ldAll'){document.querySelectorAll('.ldc').forEach(function(c){c.checked=t.checked})}
 if(t.classList&&t.classList.contains('ldS')){t.disabled=true;api('admin.leadSet',{row:+t.dataset.row,key:t.dataset.k,status:t.value}).then(function(){t.disabled=false;t.style.borderLeftColor=COL[t.value]}).catch(function(x){t.disabled=false;$('ldErr').textContent=x.message})}});
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!b.closest('[data-view="leads"]'))return;
 if(b.id==='ldGo'||b.id==='ldReload')load();if(b.id==='ldLetters')letters();
 if(b.id==='ldImp'){if(!confirm('厚生労働省の公開データから、大阪府の介護事業所を取り込みますか？\n20〜40分ほどかかります（自動で続きます）。状態とメモはそのまま残ります。'))return;b.disabled=true;api('admin.leadsImport').then(function(){b.disabled=false;state()}).catch(function(x){b.disabled=false;$('ldErr').textContent=x.message})}
 if(b.dataset.ldm){var ta=document.querySelector('.ldM[data-row="'+b.dataset.ldm+'"]');b.disabled=true;api('admin.leadSet',{row:+ta.dataset.row,key:ta.dataset.k,memo:ta.value}).then(function(){b.disabled=false;b.textContent='保存しました';setTimeout(function(){b.textContent='保存'},1500)}).catch(function(x){b.disabled=false;$('ldErr').textContent=x.message})}});
$('ldQ').addEventListener('keydown',function(e){if(e.key==='Enter')load()});
document.querySelector('.tab[data-v="leads"]').addEventListener('click',function(){state();if(!LD)load();else setTimeout(function(){MAP&&MAP.invalidateSize()},200)});
})();
'''

# ---- 管理画面：空き照会の一覧 ----
AK_ADMIN_VIEW = '''<div data-view="aki" hidden>
<div class="card"><h2>空き即時照会板</h2><p class="hint">病院・ケアマネジャーなどからの空き照会と、会員施設の返事の数です。条件に合う会員施設がなかった照会（「候補なし」）は、支援会から照会元へ連絡してください。会員施設は、営業台帳の事業所と、電子契約の会社名が一致したものが照会の対象になります（台帳の取込が必要）。</p>
<p id="akMem" class="hint"></p><button type="button" class="small-btn" id="akLoad">読み込み直す</button> <a class="small-btn" href="../aki/index.html" target="_blank" rel="noopener">照会ページを開く</a>
<p class="err" id="akAdmErr" role="alert"></p>
<div class="tbl"><table class="list"><thead><tr><th>番号・日時</th><th>照会元</th><th>条件</th><th>状態</th><th>返事</th></tr></thead><tbody id="akBody"></tbody></table></div></div>
</div>'''
AK_ADMIN_JS = r'''
(function(){var done=false;
function load(){$('akAdmErr').textContent='';$('akBody').innerHTML='<tr><td colspan="5">読み込み中…</td></tr>';api('admin.akiList').then(function(r){done=true;
 $('akMem').textContent='照会を受け取れる会員施設：'+r.members+' 件';
 $('akBody').innerHTML=r.list.length?r.list.map(function(x){return'<tr><td>'+esc(x.id)+'<br><small>'+esc(dt(x.created))+'</small></td><td>'+esc(x.org)+'<br><small>'+esc(x.person)+'　'+esc(x.email)+(x.tel?'　'+esc(x.tel):'')+'</small></td><td><small>'+esc((x.kinds||[]).join('、'))+'<br>'+esc(x.areas)+(x.care?'／'+esc(x.care):'')+((x.med||[]).length?'<br>医療：'+esc(x.med.join('、')):'')+(x.note?'<br>補足：'+esc(x.note):'')+'</small></td><td>'+esc(x.status)+'</td><td>送付 '+x.sent+'<br>受入 <b>'+x.yes+'</b>／検討 '+x.maybe+'／難しい '+x.no+'</td></tr>'}).join(''):'<tr><td colspan="5">まだ照会はありません。</td></tr>'}).catch(function(e){$('akAdmErr').textContent=e.message;$('akBody').innerHTML=''})}
document.addEventListener('click',function(e){var b=e.target.closest('#akLoad');if(b)load()});
document.querySelector('.tab[data-v="aki"]').addEventListener('click',function(){if(!done)load()});
})();
'''
