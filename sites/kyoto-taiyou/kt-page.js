/* 京都太陽行政書士事務所 各ページ共通の動き（2026-12-19 1ページ版から各ページ版へ） */
(function(){
  var drawer=document.getElementById('kt-drawer');
  var burger=document.getElementById('kt-burger');
  function closeDrawer(){drawer.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');}
  var toTop=document.getElementById('kt-totop');
  window.addEventListener('scroll',function(){toTop.classList.toggle('is-on',window.scrollY>600);},{passive:true});
  toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  burger.addEventListener('click',function(){drawer.classList.add('is-open');drawer.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');});
  drawer.querySelectorAll('[data-close],nav a').forEach(function(el){el.addEventListener('click',closeDrawer);});
  var TOPICS={
    '企業':['人が辞めない対策','事業承継・M&A','財務改善','補助金の申請','契約書・内容証明','許認可（経審・産廃など）','会社設立・変更','外国人の雇用・在留資格','社員向けセミナー','社長の終活','その他'],
    '個人':['終活に関する相談','遺言・相続','任意後見・家族信託','空き家・自宅の管理や売却','施設への入居','墓じまい・死後の手続き','契約書・内容証明','女性の起業','在留資格','詐欺被害の防止','その他']
  };
  var form=document.getElementById('kt-form'),rest=document.getElementById('kt-rest'),topics=document.getElementById('kt-topics');
  var err=document.getElementById('kt-err'),confirmBox=document.getElementById('kt-confirm'),done=document.getElementById('kt-done');
  var files=[],fileInput=document.getElementById('kt-files'),fileList=document.getElementById('kt-filelist');
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  /* ---- お悩みのチェック → 問い合わせフォームへ引き継ぐ ---- */
  document.querySelectorAll('.kt-worries li').forEach(function(li){
    li.setAttribute('role','checkbox');li.setAttribute('aria-checked','false');li.tabIndex=0;
    function tg(){var on=!li.classList.contains('is-on');li.classList.toggle('is-on',on);li.setAttribute('aria-checked',on?'true':'false');
      var ul=li.parentNode,n=ul.querySelectorAll('li.is-on').length,b=ul.parentNode.querySelector('[data-worry-go]');
      if(b)b.textContent=n?'チェックした'+n+'件で問い合わせる':'チェックした内容で問い合わせる';}
    li.addEventListener('click',tg);
    li.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();tg();}});
  });
  /* 選んだ内容は、お問い合わせページへ移っても引き継ぐ（このタブの中だけに一時保存） */
  var PRE_KEY='kt-pre';
  document.querySelectorAll('[data-worry-go]').forEach(function(b){b.addEventListener('click',function(){
    var ul=b.closest('.kt-wrap').querySelector('.kt-worries'),on=[].slice.call(ul.querySelectorAll('li.is-on'));
    var PRE={type:b.dataset.worryGo,items:on.map(function(li){return li.textContent;}),topics:on.reduce(function(a,li){return a.concat((li.dataset.topics||'').split('|'));},[])};
    try{sessionStorage.setItem(PRE_KEY,JSON.stringify(PRE));}catch(e){}
    if(form)applyPre();else location.href='/contact/';
  });});
  function applyPre(){
    if(!form)return;var p=null;
    try{p=JSON.parse(sessionStorage.getItem(PRE_KEY)||'null');sessionStorage.removeItem(PRE_KEY);}catch(e){}
    if(!p)return;
    var r=form.querySelector('input[name="type"][value="'+p.type+'"]');
    if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));}
    topics.querySelectorAll('input[name="topic"]').forEach(function(c){if(p.topics.indexOf(c.value)>-1)c.checked=true;});
    var m=document.getElementById('kt-msg');
    if(m&&p.items.length&&!m.value.trim())m.value='【気になっていること】\n'+p.items.map(function(t){return '・'+t;}).join('\n')+'\n\n';
  }

  document.querySelectorAll('[data-jump]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.jump);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});});
  /* ---- 相談フォーム（お問い合わせページだけ） ---- */
  if(form){
  form.querySelectorAll('input[name="type"]').forEach(function(r){r.addEventListener('change',function(){
    var list=TOPICS[r.value];
    topics.innerHTML=list.map(function(t,i){return '<label><input type="checkbox" name="topic" value="'+esc(t)+'" id="kt-tp'+i+'"><span>'+esc(t)+'</span></label>';}).join('');
    document.getElementById('kt-company-wrap').hidden=(r.value!=='企業');
    rest.hidden=false;
  });});


  function drawFiles(){
    fileList.innerHTML=files.map(function(f,i){return '<li><span>'+esc(f.name)+'（'+Math.ceil(f.size/1024)+'KB）</span><button type="button" data-i="'+i+'">外す</button></li>';}).join('');
  }
  fileInput.addEventListener('change',function(){
    var msg='';
    Array.prototype.forEach.call(fileInput.files,function(f){
      if(!/\.(jpe?g|png|gif|pdf)$/i.test(f.name)){msg='写真（jpg・png・gif）かPDFを選んでください。';return;}
      if(f.size>3*1024*1024){msg='「'+f.name+'」は3MBを超えています。';return;}
      if(files.length>=3){msg='添付は3点までです。';return;}
      files.push(f);
    });
    fileInput.value='';drawFiles();
    err.textContent=msg;err.classList.toggle('is-on',!!msg);
  });
  fileList.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;files.splice(+b.dataset.i,1);drawFiles();});
  function val(n){var el=form.querySelector('[name="'+n+'"]:checked');return el?el.value:'';}
  function vals(n){return Array.prototype.map.call(form.querySelectorAll('[name="'+n+'"]:checked'),function(e){return e.value;});}
  var data=null;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var el=form.elements,msg='';
    if(!val('type'))msg='企業か個人かを選んでください。';
    else if(!vals('topic').length)msg='ご相談の種類を1つ以上選んでください。';
    else if(!el['name'].value.trim())msg='お名前をご記入ください。';
    else if(!el['tel'].value.trim()&&!el['mail'].value.trim())msg='お電話番号かメールアドレスのどちらかをご記入ください。';
    else if(!el['agree'].checked)msg='個人情報保護方針への同意にチェックを入れてください。';
    err.textContent=msg;err.classList.toggle('is-on',!!msg);
    if(msg){err.scrollIntoView({block:'center'});return;}
    var type=val('type');
    data=[['ご相談の区分',type+'のご相談'],['ご相談の種類',vals('topic').join('、')],['ご相談の時期',val('timing')],['ご希望の相談方法',val('how')],['お名前',el['name'].value.trim()]];
    if(type==='企業')data.push(['会社名',el['company'].value.trim()]);
    data.push(['お電話番号',el['tel'].value.trim()],['メールアドレス',el['mail'].value.trim()],['ご連絡の希望',val('contact')],['つながりやすい時間帯',vals('time').join('、')],['ご相談の内容',el['msg'].value.trim()],['添付資料',files.map(function(f){return f.name;}).join('、')]);
    document.getElementById('kt-confirm-list').innerHTML=data.map(function(d){return '<dt>'+esc(d[0])+'</dt><dd>'+(d[1]?esc(d[1]):'（なし）')+'</dd>';}).join('');
    form.hidden=true;confirmBox.hidden=false;confirmBox.scrollIntoView({block:'start'});
  });
  document.getElementById('kt-back').addEventListener('click',function(){confirmBox.hidden=true;form.hidden=false;});
  document.getElementById('kt-send').addEventListener('click',function(){
    var d=new Date(),p=function(n){return ('0'+n).slice(-2);};
    var no=(val('type')==='企業'?'K':'P')+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes());
    document.getElementById('kt-no').textContent=no;
    var el2=form.elements;
    if(window.ktSaveInquiry)window.ktSaveInquiry({no:no,at:d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()),type:val('type'),topics:vals('topic'),timing:val('timing'),how:val('how'),name:el2['name'].value.trim(),company:val('type')==='企業'?el2['company'].value.trim():'',tel:el2['tel'].value.trim(),mail:el2['mail'].value.trim(),contact:val('contact'),time:vals('time'),msg:el2['msg'].value.trim(),files:files.map(function(f){return f.name;}),status:'未対応',next:'',memo:''},files).catch(function(e){var el3=document.getElementById('kt-done');if(el3){var h=el3.querySelector('h3');if(h)h.textContent='送信できませんでした';el3.insertAdjacentHTML('afterbegin','<p class="kt-err is-on" style="display:block">'+((e&&e.message)?e.message:'送信に失敗しました。お手数ですが、お電話でご連絡ください')+'（電話 075-312-6647）</p>');}});
    /* 送信先（受付台帳・通知メール）は公開先が決まったらここで接続する */
    confirmBox.hidden=true;done.hidden=false;done.scrollIntoView({block:'start'});
  });
  applyPre();
  }
  /* ===== ブログ ===== */
  var POSTS=[{"d": "2026.08.28", "t": "生糸が中国産しか無くなる未来、中国が輸出を止めれば着物や帯は作れなくなる", "u": "https://kyoto-taiyou.com/%e7%94%9f%e7%b3%b8%e3%81%8c%e4%b8%ad%e5%9b%bd%e7%94%a3%e3%81%97%e3%81%8b%e7%84%a1%e3%81%8f%e3%81%aa%e3%82%8b%e6%9c%aa%e6%9d%a5%e3%80%81%e4%b8%ad%e5%9b%bd%e3%81%8c%e8%bc%b8%e5%87%ba%e3%82%92%e6%ad%a2/", "c": "コラム"}, {"d": "2026.05.28", "t": "2026年5月から、融資は「事業性評価融資」に移行していきます。", "u": "https://kyoto-taiyou.com/2026%e5%b9%b45%e6%9c%88%e3%81%8b%e3%82%89%e3%80%81%e8%9e%8d%e8%b3%87%e3%81%af%e3%80%8c%e4%ba%8b%e6%a5%ad%e6%80%a7%e8%a9%95%e4%be%a1%e8%9e%8d%e8%b3%87%e3%80%8d%e3%81%ab%e7%a7%bb%e8%a1%8c%e3%81%97/", "c": "経営・財務"}, {"d": "2026.04.30", "t": "廃業を考える前に、家族より会社に尽くした人への事業承継も考えてください", "u": "https://kyoto-taiyou.com/%e5%bb%83%e6%a5%ad%e3%82%92%e8%80%83%e3%81%88%e3%82%8b%e5%89%8d%e3%81%ab%e3%80%81%e5%ae%b6%e6%97%8f%e3%82%88%e3%82%8a%e4%bc%9a%e7%a4%be%e3%81%ab%e5%b0%bd%e3%81%8f%e3%81%97%e3%81%9f%e4%ba%ba%e3%81%b8/", "c": "事業承継"}, {"d": "2026.03.28", "t": "奥山を原生林に戻すことが、回り回って未来の子供達を守ることになる。全ては繋がっている", "u": "https://kyoto-taiyou.com/%e9%87%91%e6%ac%b2%e3%81%8b%e3%82%89%e8%87%aa%e5%88%86%e4%b8%96%e4%bb%a3%e3%81%a7%e9%a3%9f%e3%81%84%e5%b0%bd%e3%81%8f%e3%81%99%e3%81%ae%e3%81%a7%e3%81%aa%e3%81%8f%e3%80%81%e5%ad%90%e4%be%9b%e9%81%94/", "c": "コラム"}, {"d": "2026.03.01", "t": "黒字倒産、黒字廃業が50％、事業承継は内部昇格が身内承継を超えた。M&Aで外国に売り渡している企業も。さて、どうされますか？", "u": "https://kyoto-taiyou.com/%e9%bb%92%e5%ad%97%e5%80%92%e7%94%a3%e3%80%81%e9%bb%92%e5%ad%97%e5%bb%83%e6%a5%ad%e3%81%8c50%ef%bc%85%e3%80%81%e4%ba%8b%e6%a5%ad%e6%89%bf%e7%b6%99%e3%81%af%e5%86%85%e9%83%a8%e6%98%87%e6%a0%bc%e3%81%8c/", "c": "事業承継"}, {"d": "2026.03.01", "t": "市場縮小と副業解禁で、SNSは自分の商品を売りたい人で溢れている。その中で生き残る戦略は？", "u": "https://kyoto-taiyou.com/%e5%b8%82%e5%a0%b4%e7%b8%ae%e5%b0%8f%e3%81%a8%e5%89%af%e6%a5%ad%e8%a7%a3%e7%a6%81%e3%81%a7%e3%80%81sns%e3%81%af%e8%87%aa%e5%88%86%e3%81%ae%e5%95%86%e5%93%81%e3%82%92%e5%a3%b2%e3%82%8a%e3%81%9f/", "c": "経営・財務"}, {"d": "2026.01.22", "t": "今は経営者のあなたも新人の頃は理不尽と戦っていたはず。今の社員も同じです", "u": "https://kyoto-taiyou.com/%e4%bb%8a%e3%81%af%e7%b5%8c%e5%96%b6%e8%80%85%e3%81%ae%e3%81%82%e3%81%aa%e3%81%9f%e3%82%82%e6%96%b0%e4%ba%ba%e3%81%ae%e9%a0%83%e3%81%af%e7%90%86%e4%b8%8d%e5%b0%bd%e3%81%a8%e6%88%a6%e3%81%a3%e3%81%a6/", "c": "人材・定着"}, {"d": "2026.01.22", "t": "年計売上高が横ばいになったら次の手立てを考える時期です", "u": "https://kyoto-taiyou.com/%e5%b9%b4%e6%ac%a1%e5%a3%b2%e4%b8%8a%e9%ab%98%e3%81%8c%e6%a8%aa%e3%81%b0%e3%81%84%e3%81%ab%e3%81%aa%e3%81%a3%e3%81%9f%e3%82%89%e6%ac%a1%e3%81%ae%e6%89%8b%e7%ab%8b%e3%81%a6%e3%82%92%e8%80%83%e3%81%88/", "c": "経営・財務"}, {"d": "2025.12.09", "t": "社長の能力は利益剰余金で、人格は資本の項目で分かる", "u": "https://kyoto-taiyou.com/%e7%a4%be%e9%95%b7%e3%81%ae%e8%83%bd%e5%8a%9b%e3%81%af%e5%88%a9%e7%9b%8a%e5%89%b0%e4%bd%99%e9%87%91%e3%81%a7%e3%80%81%e4%ba%ba%e6%a0%bc%e3%81%af%e8%b3%87%e6%9c%ac%e3%81%ae%e9%a0%85%e7%9b%ae%e3%81%a7/", "c": "経営・財務"}, {"d": "2025.12.08", "t": "終活は、ご自身だけでなく離れた親のケアとしても必要。そんな終活の色々。", "u": "https://kyoto-taiyou.com/%e7%b5%82%e6%b4%bb%e3%81%af%e3%80%81%e3%81%94%e8%87%aa%e8%ba%ab%e3%81%a0%e3%81%91%e3%81%a7%e3%81%aa%e3%81%8f%e9%9b%a2%e3%82%8c%e3%81%9f%e8%a6%aa%e3%81%ae%e3%82%b1%e3%82%a2%e3%81%a8%e3%81%97%e3%81%a6/", "c": "終活・相続"}, {"d": "2025.11.23", "t": "売上低迷で販売職の正社員が余ったら、解雇すべき？それとも最初から販売職は非正規にするべき？", "u": "https://kyoto-taiyou.com/%e5%a3%b2%e4%b8%8a%e4%bd%8e%e8%bf%b7%e3%81%a7%e8%b2%a9%e5%a3%b2%e8%81%b7%e3%81%ae%e6%ad%a3%e7%a4%be%e5%93%a1%e3%81%8c%e4%bd%99%e3%81%a3%e3%81%9f%e3%82%89%e3%80%81%e8%a7%a3%e9%9b%87%e3%81%99%e3%81%b9/", "c": "人材・定着"}, {"d": "2025.10.12", "t": "製造業の生命線は、技術＝社員です", "u": "https://kyoto-taiyou.com/%e8%a3%bd%e9%80%a0%e6%a5%ad%e3%81%ae%e7%94%9f%e5%91%bd%e7%b7%9a%e3%81%af%e3%80%81%e6%8a%80%e8%a1%93%e7%a4%be%e5%93%a1%e3%81%a7%e3%81%99%e3%80%82/", "c": "人材・定着"}, {"d": "2025.09.29", "t": "社長さんへの問いかけ② 社員の心は離れていませんか？", "u": "https://kyoto-taiyou.com/%e7%a4%be%e9%95%b7%e3%81%95%e3%82%93%e3%81%b8%e3%81%ae%e5%95%8f%e3%81%84%e3%81%8b%e3%81%91%e2%91%a1-%e7%a4%be%e5%93%a1%e3%81%ae%e5%bf%83%e3%81%af%e9%9b%a2%e3%82%8c%e3%81%a6%e3%81%84%e3%81%be%e3%81%9b/", "c": "人材・定着"}, {"d": "2025.09.25", "t": "社長さんへの問いかけ① 起業時に立てた理念は何ですか？", "u": "https://kyoto-taiyou.com/%e7%a4%be%e9%95%b7%e3%81%95%e3%82%93%e3%81%b8%e3%81%ae%e5%95%8f%e3%81%84%e3%81%8b%e3%81%91%e2%91%a0/", "c": "起業"}, {"d": "2025.09.20", "t": "法定後見制度が改正されます", "u": "https://kyoto-taiyou.com/%e6%b3%95%e5%ae%9a%e5%be%8c%e8%a6%8b%e5%88%b6%e5%ba%a6%e3%81%8c%e6%94%b9%e6%ad%a3%e3%81%95%e3%82%8c%e3%81%be%e3%81%99/", "c": "終活・相続"}, {"d": "2025.07.11", "t": "京大総長が参列した父の葬儀、私も父のように生きたいと思う", "u": "https://kyoto-taiyou.com/%e4%ba%ac%e5%a4%a7%e7%b7%8f%e9%95%b7%e3%81%8c%e5%8f%82%e5%88%97%e3%81%97%e3%81%9f%e7%88%b6%e3%81%ae%e8%91%ac%e5%84%80%e7%a7%81%e3%82%82%e7%88%b6%e3%81%ae%e3%82%88%e3%81%86%e3%81%ab%e7%94%9f/", "c": "終活・相続"}, {"d": "2025.07.11", "t": "公務員がした処分に納得いかない時、「審査請求＝もう一回やり直して貰う」ことが出来ます", "u": "https://kyoto-taiyou.com/%e5%85%ac%e5%8b%99%e5%93%a1%e3%81%8c%e3%81%97%e3%81%9f%e5%87%a6%e5%88%86%e3%81%ab%e7%b4%8d%e5%be%97%e3%81%84%e3%81%8b%e3%81%aa%e3%81%84%e6%99%82%e3%80%81%e3%80%8c%e5%af%a9%e6%9f%bb%e8%ab%8b%e6%b1%82/", "c": "法律・手続き"}, {"d": "2025.07.11", "t": "成果が出るには時間差がある。あと少しの所に来ているかもしれないのに諦めないで。", "u": "https://kyoto-taiyou.com/%e6%88%90%e6%9e%9c%e3%81%8c%e5%87%ba%e3%82%8b%e3%81%ab%e3%81%af%e6%99%82%e9%96%93%e5%b7%ae%e3%81%8c%e3%81%82%e3%82%8b%e3%80%82%e3%81%82%e3%81%a8%e5%b0%91%e3%81%97%e3%81%ae%e6%89%80%e3%81%ab%e6%9d%a5/", "c": "コラム"}, {"d": "2025.07.11", "t": "「治に居て乱を忘れず」、「人は死して名を遺す」下請け、取引先も守ってこそ男です！", "u": "https://kyoto-taiyou.com/%e3%80%8c%e6%b2%bb%e3%81%ab%e5%b1%85%e3%81%a6%e4%b9%b1%e3%82%92%e5%bf%98%e3%82%8c%e3%81%9a%e3%80%8d%e3%80%81%e3%80%8c%e4%ba%ba%e3%81%af%e6%ad%bb%e3%81%97%e3%81%a6%e5%90%8d%e3%82%92%e9%81%ba%e3%81%99/", "c": "コラム"}, {"d": "2025.07.11", "t": "税理士は過去の税金を計算する人、社長は現在の数字を把握し未来を作る人。過去の人に未来を丸投げしていませんか？", "u": "https://kyoto-taiyou.com/%e7%a8%8e%e7%90%86%e5%a3%ab%e3%81%af%e9%81%8e%e5%8e%bb%e3%81%ae%e7%a8%8e%e9%87%91%e3%82%92%e8%a8%88%e7%ae%97%e3%81%99%e3%82%8b%e4%ba%ba%e3%80%81%e7%a4%be%e9%95%b7%e3%81%af%e7%8f%be%e5%9c%a8%e3%81%ae/", "c": "経営・財務"}, {"d": "2025.07.11", "t": "会社の現金が枯渇している時に、社長が絶対してはいけないこと5選", "u": "https://kyoto-taiyou.com/%e4%bc%9a%e7%a4%be%e3%81%ae%e7%8f%be%e9%87%91%e3%81%8c%e6%9e%af%e6%b8%87%e3%81%97%e3%81%a6%e3%81%84%e3%82%8b%e6%99%82%e3%81%ab%e3%80%81%e7%a4%be%e9%95%b7%e3%81%8c%e7%b5%b6%e5%af%be%e3%81%97%e3%81%a6/", "c": "経営・財務"}, {"d": "2025.07.11", "t": "「人は本音を言わない」は、自分を知る物差しになる", "u": "https://kyoto-taiyou.com/%e3%80%8c%e4%ba%ba%e3%81%af%e6%9c%ac%e9%9f%b3%e3%82%92%e8%a8%80%e3%82%8f%e3%81%aa%e3%81%84%e3%80%8d%e3%81%af%e3%80%81%e8%87%aa%e5%88%86%e3%82%92%e7%9f%a5%e3%82%8b%e7%89%a9%e5%b7%ae%e3%81%97%e3%81%ab/", "c": "人材・定着"}, {"d": "2025.05.14", "t": "危機に強いキャッシュフロー戦略", "u": "https://kyoto-taiyou.com/blog/", "c": "経営・財務"}, {"d": "2024.02.27", "t": "書式集通りの契約では裁判に勝てない。オリジナルの契約書だけが、あなたの事業を守る理由", "u": "https://kyoto-taiyou.com/blog-2/", "c": "法律・手続き"}, {"d": "2024.01.19", "t": "被災を乗り越えるために必要な法的知識と制度", "u": "https://kyoto-taiyou.com/%e8%a2%ab%e7%81%bd%e3%82%92%e4%b9%97%e3%82%8a%e8%b6%8a%e3%81%88%e3%82%8b%e3%81%9f%e3%82%81%e3%81%ab%e5%bf%85%e8%a6%81%e3%81%aa%e6%b3%95%e7%9a%84%e7%9f%a5%e8%ad%98%e3%81%a8%e5%88%b6%e5%ba%a6/", "c": "法律・手続き"}, {"d": "2023.12.18", "t": "著作権を侵害された時の対策3つと登録の勧め", "u": "https://kyoto-taiyou.com/%e8%91%97%e4%bd%9c%e6%a8%a9%e3%82%92%e4%be%b5%e5%ae%b3%e3%81%95%e3%82%8c%e3%81%9f%e6%99%82%e3%81%ae%e5%af%be%e7%ad%963%e3%81%a4%e3%81%a8%e7%99%bb%e9%8c%b2%e3%81%ae%e5%8b%a7%e3%82%81/", "c": "法律・手続き"}, {"d": "2023.12.18", "t": "個人起業家がサラリーマンと同レベルの安心を得る方法10個", "u": "https://kyoto-taiyou.com/%e5%80%8b%e4%ba%ba%e8%b5%b7%e6%a5%ad%e5%ae%b6%e3%81%8c%e3%82%b5%e3%83%a9%e3%83%aa%e3%83%bc%e3%83%9e%e3%83%b3%e3%81%a8%e5%90%8c%e3%83%ac%e3%83%99%e3%83%ab%e3%81%ae%e5%ae%89%e5%bf%83%e3%82%92%e5%be%97/", "c": "起業"}, {"d": "2023.12.02", "t": "お馴染みのお店の変化、それでも私はその店に行く", "u": "https://kyoto-taiyou.com/%e3%81%8a%e9%a6%b4%e6%9f%93%e3%81%bf%e3%81%ae%e3%81%8a%e5%ba%97%e3%81%ae%e5%a4%89%e5%8c%96%e3%80%81%e3%81%9d%e3%82%8c%e3%81%a7%e3%82%82%e7%a7%81%e3%81%af%e3%81%9d%e3%81%ae%e5%ba%97%e3%81%ab%e8%a1%8c/", "c": "コラム"}, {"d": "2023.10.14", "t": "転機の乗り切り方", "u": "https://kyoto-taiyou.com/__trashed-4/", "c": "起業"}, {"d": "2023.10.06", "t": "エンディングノートは不安払拭には役立たない", "u": "https://kyoto-taiyou.com/%e3%82%a8%e3%83%b3%e3%83%87%e3%82%a3%e3%83%b3%e3%82%b0%e3%83%8e%e3%83%bc%e3%83%88%e3%81%af%e7%9b%b8%e7%b6%9a%e4%ba%ba%e3%81%8c%e6%a5%bd%e3%81%99%e3%82%8b%e3%81%9f%e3%82%81%e3%81%ae%e3%82%82%e3%81%ae/", "c": "終活・相続"}];
  var CATS=['すべて'];POSTS.forEach(function(p){if(CATS.indexOf(p.c)<0)CATS.push(p.c);});
  function item(p){return '<li><a href="'+esc(p.u)+'" target="_blank" rel="noopener"><span class="kt-meta">'+esc(p.d)+'<em>'+esc(p.c)+'</em></span><b>'+esc(p.t)+'</b></a></li>';}
  var bh=document.getElementById('kt-blog-home');if(bh)bh.innerHTML=POSTS.slice(0,4).map(item).join('');
  var bq=document.getElementById('kt-blog-q'),bc=document.getElementById('kt-blog-cats'),bl=document.getElementById('kt-bloglist'),bn=document.getElementById('kt-blog-count');
  if(bl){
  bc.innerHTML=CATS.map(function(c,i){return '<label><input type="radio" name="bcat" value="'+esc(c)+'" id="kt-bc'+i+'"'+(i?'':' checked')+'><span>'+esc(c)+'</span></label>';}).join('');
  function drawBlog(){
    var q=bq.value.trim(),c=(bc.querySelector('input:checked')||{}).value||'すべて';
    var r=POSTS.filter(function(p){return (c==='すべて'||p.c===c)&&(!q||p.t.indexOf(q)>-1);});
    bl.innerHTML=r.map(item).join('')||'<li class="kt-note">該当する記事がありません。</li>';
    bn.textContent=r.length+'件の記事';
  }
  bq.addEventListener('input',drawBlog);bc.addEventListener('change',drawBlog);drawBlog();
  }

  /* ===== 目次 ===== */
  document.querySelectorAll('[data-jump]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById(a.getAttribute('data-jump'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});});
  /* ===== サイトの表示（データは共通部品から） ===== */
  function br(t){return esc(t).replace(/\n/g,'<br>');}
  function renderInfo(){var i=KT.site('info');document.querySelectorAll('[data-info]').forEach(function(el){el.textContent=i[el.getAttribute('data-info')]||'';});document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.setAttribute('href','tel:'+i.tel.replace(/[^0-9+]/g,''));});}
  var LCLS={'相談会':'kt-label-s','ご案内':'kt-label-g','重要':'kt-label-r'};
  function newsLi(n){return '<li><time datetime="'+esc(n.d)+'">'+esc(String(n.d).replace(/-/g,'.'))+'</time><span><span class="kt-label '+(LCLS[n.l]||'')+'">'+esc(n.l)+'</span>'+esc(n.t)+'</span></li>';}
  function renderNews(){var list=KT.site('news');var h=document.getElementById('kt-news-home'),pg=document.getElementById('kt-news-page');if(h)h.innerHTML=list.slice(0,4).map(newsLi).join('');if(pg)pg.innerHTML=list.map(newsLi).join('')||'<li><span>現在お知らせはありません。</span></li>';}
  function feeRow(r,withNote){return '<tr><th scope="row">'+esc(r.n)+(withNote&&r.note?'<small>'+esc(r.note)+'</small>':'')+'</th><td>'+esc(r.p)+(r.ps?'<small>'+esc(r.ps)+'</small>':'')+'</td></tr>';}
  function renderFees(){var f=KT.site('fees');[['kt-fee-biz','biz',true],['kt-fee-per','per',true],['kt-fee-all-biz','biz',false],['kt-fee-all-per','per',false]].forEach(function(x){var el=document.getElementById(x[0]);if(el)el.innerHTML=f[x[1]].map(function(r){return feeRow(r,x[2]);}).join('');});}
  function renderTerms(){var c=KT.site('terms'),list=c.pay.slice();if(String(c.payOther||'').trim())list.push(c.payOther.trim());document.querySelectorAll('[data-set]').forEach(function(el){var k=el.getAttribute('data-set');if(k==='payList')el.innerHTML=list.length?esc(list.join('、')):'お問い合わせください';else if(k==='payChips')el.innerHTML=list.map(function(x){return '<span class="kt-chip kt-chip-main">'+esc(x)+'</span>';}).join('');else el.innerHTML=br(c[k]||'');});}
  function renderSite(){renderInfo();renderNews();renderFees();renderTerms();}
  renderSite();KT.pullSite().then(function(ok){if(ok)renderSite();});
  window.ktSaveInquiry=function(rec,fileObjs){return KT.submitInquiry(rec,fileObjs);};
})();
