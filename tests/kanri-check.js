// 管理画面の自動確認：本物の裏側を使わず、決まった見本データで全タブ・1件画面を開き、
// ① 画面のエラーがないか ② 見本データに混ぜた「危ない文字」で命令が動かないか を確かめる
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'..'));const ROLE=process.argv[4]||'admin';const OUT=process.argv[3]||'';
const X='危<img src=x onerror="window.__xss=1">"\'<script>window.__xss=2</script>';
const T='2026-11-10T10:00:00.000Z';
const base=(over)=>Object.assign({created:T,updated:T,log:'[]',checks:'[]'},over);
const cs=['name','relation','phone','email','address','area','housing','timing','fields','services','worries','detail','staff','next_action','memo','source','contact_pref','case_name','partner_name','service','amount','person','kind','categories','meeting','meet_dates','registered_by','role','login_id','note','pg1','pg2','pg3','pg_note','license','title','party_name','party_email','party_company'];
const row=(id,o)=>{const r=base({id});cs.forEach(k=>r[k]=X+k);return Object.assign(r,o)};
const rows={
 case:[row('C-2',{status:'完了',name:'テスト花子',email:'c@example.com'}),row('C-1',{status:'新規',excl_req:JSON.stringify([{id:'X1',service:X,reason:X,status:'了承待ち',t:X}]),cat1:'家財・持ち物の整理',cat2:'遺品整理',cat3:X,next_date:'2026-11-20',idle_days:3,alerts:[{lv:'red',t:X}],suggest:[{service:X,partners:[{id:'P-1',name:X}]}]}),row('C-2',{status:'対応中'})],
 ref:[row('R-1',{case_id:'C-1',partner_id:'P-1',status:'進行中',date:'2026-11-11',sent_at:T,cat2:'遺品整理',pg_updated:T})],
 partner:[row('P-1',{kind:'協力企業',apply_status:'提携開始',payout_bank:JSON.stringify({bank:X,branch:X,type:'普通',number:'1234567',holder:X,t:X}),active:'取引中',categories:'作業・サービスの提供＞片付け＞遺品整理：'+X,meet_date:'2026-11-12'}),row('P-2',{kind:'協力企業',apply_status:'新規申込',active:''})],
 staff:[row('S-1',{active:'在籍',role:X})],
};
const opts={caseStatus:['新規','連絡済み','対応中','完了','見送り'],refStatus:['進行中','完了'],applyStatus:['新規申込','連絡済み','面談日調整中','面談予定','面談済み・確認中','契約書送付済み','提携開始','見送り'],staff:[X]};
const con={id:'K-1',title:X,status:'締結済み',party_name:X,party_email:'a@example.com',created:T,signed:T,link:'partner:P-1',draft:'',terms:'{}'};
function answer(a,d){switch(a){
 case 'admin.me':return ROLE==='staff'?{me:{r:'staff',n:X,id:'s1'},perms:['case','ref','contract','partner']}:{me:{r:'admin',n:X,id:'nakajima'}};
 case 'admin.templates':return{templates:[{key:'teikei',title:X,defaultFields:['name'],requireId:false,items:false}],fields:{name:{label:X,type:'text',required:true}},names:[{key:'iejimai',label:X,company:X,shop:X}]};
 case 'admin.list':return{rows:[con]};
 case 'kanri.dash':return{counts:{newCase:1,newApply:1,red:1,open:2,refOpen:1,pendingPartner:1,members:1,waiting:1,signedMonth:1,noStaff:1,unrouted:1,claimWait:1},opts,newest:[{name:X}],alerts:[{level:'red',status:'対応中',name:X}],apps:[{level:'yellow',apply_status:'面談予定',name:X}],stages:[{status:X,n:2}],astages:[{status:X,n:1}]};
 case 'kanri.list':return{rows:rows[d.table]||[],opts};
 case 'kanri.get':{const r=(rows[d.table]||[]).find(x=>x.id===d.id)||rows[d.table][0];return{row:r,refs:rows.ref,contracts:[con],partners:rows.partner,builtins:[],opts,files:[],notes:[],intro:d.table==='case'?{partner_id:'P-1',name:X,rate:'10',exclusive:['遺品整理',X]}:undefined}}
 case 'kanri.audit':return{rows:[{at:'2026-11-18 10:00',who:X,what:X,target:X,detail:X}]};
 case 'kanri.customers':return{rows:[{name:X,phone:X,email:X,area:X,relation:X,staff:X,last:T,open:1,signed:1,cats:[X],cases:[Object.assign({},rows.case[0])],contracts:[con]}]};
 case 'staff.home':return{me:{n:X},perms:['case','ref','contract','partner'],applyUrl:'https://iejimai123.jp/kyoryoku/?ref=x',contracts:{draft:1,waiting:1,signed:1},partners:[Object.assign({},rows.partner[1],{next_date:'2026-11-01',refs:1,refsOpen:1,source:X})],sent:[{t:'2026-11-18',company:X,to:X,person:X}]};
 case 'kanri.price':return{saved:true,updated:'2026-12-16 10:00',items:[{name:X,unit:X,price:3000,tax:'税込',note:X,avg:2500,avgN:2}],hist:[{t:'2026-12-16 10:00',who:X,what:X+'\n金額：a → b'}],touch:[{t:'2026-12-16 10:00:00',act:X,target:X,res:X}]};
 case 'kanri.applyMail.draft':return{to:'a@example.com',subject:'【家じまい123】'+X,body:X+' 様\n12月22日（火）14時はいかがでしょうか。。\n'+X,ai:true,purposes:[X]};
 case 'kanri.applyMail.check':return{issues:[{before:'。。',after:'。',reason:X,by:'しくみ'},{before:'12月22日（火）',after:'12月22日（火）',reason:X,by:'AI'}],ai:true,note:X};
 case 'kanri.applyMail.send':return{apply_status:'連絡済み'};
 case 'kanri.zoomDefault':return{};
 case 'kanri.introCalc':return{rate:'10',partner:X,exclusive:[X],income:[{src:'fee:F1:I1',name:X,base:50000,paid:true,done:''}],payouts:[{id:'TP-1',name:X,base:1000,rate:10,amount:100,status:'未払い'}]};
 case 'kanri.payoutAdd':return{ids:['TP-2']};
 case 'kanri.payoutMark':return{};
 case 'kanri.introSet':return{};
 case 'kanri.exclAsk':return{};
 case 'kanri.tiers':return{tiers:d.set?d.tiers:[{min:5,plus:2},{min:10,plus:5}]};
 case 'kanri.settle':return{ym:d.ym,fees:[{id:'FEE-1',date:'2026-11-30',total:11000,status:X}],pays:[{id:'TP-1',date:'2026-11-20',name:X,case_name:X,amount:5000,status:'未払い'}],fTot:11000,pSub:5000,pTax:500,pTot:5500,net:5500,text:X+'\n本文',to:'p@example.com'};
 case 'kanri.settleSend':return{};
 case 'kanri.backup':return d.info?{last:'2026-12-18 10:00',by:X}:{name:'bk.xlsx',b64:'UEsDBA==',last:'2026-12-20 01:00'};
 case 'kanri.gmLimit':return{all:20,mine:d.set?Number(d.n):20};
 case 'kanri.scores':return{list:[{id:'P-1',name:X,intro:3,ref:5,won:2,lost:1,open:2,rate:67,speed:1.5,score:93}]};
 case 'kanri.acct':return{csv:'日付,借方\r\n2026-11-01,売掛金',n:1};
 case 'kanri.monthly':return{body:X+'のまとめ'};
 case 'kanri.offset':return d.run?{net:1000}:{feeT:10000,payT:11000,net:1000,fees:['F'],claims:['TC-1']};
 case 'kanri.claims':return{list:[{id:'TC-1',date:'2026-12-01',n:2,sub:10000,total:11000,status:'請求済み',partner_id:'P-1',partner_name:X,bank:{bank:X,branch:X,type:'普通',number:'1234567',holder:X}}]};
 case 'kanri.claimPaid':return{total:11000};
 case 'kanri.custNote':return{cust_note:JSON.stringify(d.cust)};
 case 'kanri.lineInfo':return{hasToken:false,botName:'',hookUrl:d.makeKey?'https://script.google.com/macros/s/X/exec?lw=abc':''};
 case 'kanri.docs':return{list:d.set?d.list:[{t:'チラシ',url:'https://example.com/a.pdf',note:'',cat:'チラシ'}]};
 case 'kanri.pgLink':return{url:d.stop?'':'https://iejimai123.jp/susumi/?t='+'a'.repeat(40)};
 case 'kanri.matome':return d.save?{matome:Object.assign({},d.matome,{at:'2026-12-20'}),url:'https://iejimai123.jp/susumi/?t='+'a'.repeat(40)}:{matome:{},draft:[{svc:'家財整理・不用品買取',amount:200000,tax:'ex'}],url:''};
 case 'kanri.review':return{url:'https://g.page/r/TEST/review',to:'c@example.com',subject:'【家じまい123】ご相談のお礼とクチコミのお願い',body:'様\n▼ご投稿はこちら\nhttps://g.page/r/TEST/review',sent:''};
 case 'kanri.reviewSend':return{sent:X};
 case 'kanri.reviewMark':return{sent:X};
 case 'kanri.nextOpts':return{applyNext:{[d.status]:d.reset?undefined:d.items}};
 case 'kanri.refx':return{ref:Object.assign({},rows.ref[0],{pg:[],files:[],invoices:[]})};
 case 'kanri.agents':return{list:[{id:'AG-1',kind:'顧客紹介',name:X,rate_type:'率',rate:'10',active:'有効',count:1,estimate:100,fixed:200,paid:100,unpaid:100,has_pass:true,login_id:'ag1',links:[{label:X,url:'https://iejimai123.jp/?ag=abcdef12'}]}]};
 case 'kanri.agentView':return{agent:{id:'AG-1',kind:'顧客紹介',name:X,person:X,phone:X,email:X,address:X,rate_type:'率',rate:'10',rate_note:X,active:'有効',code:'abcdef12',login_id:'ag1',has_pass:true,bank:X,memo:X,last_login:T,links:[{label:X,url:'https://iejimai123.jp/?ag=abcdef12'}]},calc:{items:[{type:'case',id:'C-1',name:X,created:T,status:X,lines:[{what:X,base:1000,amount:100,fixed:false}]}],estimate:100,fixed:0,paid:0,unpaid:0,pays:[{id:'AP-1',ym:'2026-12',amount:100,paid_at:T,memo:X}],count:1,active:1}};
 default:return{};
}}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){s.writeHead(404);s.end();return}const h={'Content-Type':types[path.extname(f)]||'application/octet-stream'};if(p.startsWith('/kanri/')&&fs.existsSync(path.join(ROOT,'kanri/.htaccess'))){const m=fs.readFileSync(path.join(ROOT,'kanri/.htaccess'),'utf8').match(/Content-Security-Policy "([^"]+)"/);if(m)h['Content-Security-Policy']=m[1].replace(' upgrade-insecure-requests','').replace(/connect-src [^;]+/,'$& http://127.0.0.1:*')}s.writeHead(200,h);fs.createReadStream(f).pipe(s)});
(async()=>{await new Promise(r=>srv.listen(0,r));const port=srv.address().port;
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:900}});const pg=await ctx.newPage();
 const errs=[],calls=[];let probing=false;pg.on('pageerror',e=>errs.push('画面のエラー：'+e.message));pg.on('console',m=>{if(probing)return;if(/Content Security Policy|Refused/.test(m.text()))errs.push('守りの設定で止められた：'+m.text().slice(0,160));if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push('記録：'+m.text())});
 await pg.route(/script\.google(usercontent)?\.com/,async r=>{let d={};try{d=JSON.parse(r.request().postData()||'{}')}catch(e){}calls.push(d.action);(global.SENT=global.SENT||[]).push({a:d.action,r:d});await r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(Object.assign({ok:true},answer(d.action,d)))})});
 await pg.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.fulfill({status:200,body:''}));
 await ctx.addInitScript(()=>{try{sessionStorage.setItem('ij-admin-session','test');localStorage.setItem('ij-help-admin','1');localStorage.setItem('ij-help-staff','1')}catch(e){}});
 await pg.goto(`http://127.0.0.1:${port}/kanri/`);await pg.waitForTimeout(800);
 const snap={};
 const tabs=ROLE==='staff'?['home','keiyaku','acct']:['dash','case','ref','apply','partner','agent','staff','keiyaku','cust','log','acct'];for(const v of tabs){
  const btn=await pg.$(`[data-v="${v}"]`);if(!btn||!(await btn.isVisible())){errs.push('タブが見えない：'+v);continue}
  await btn.click();await pg.waitForTimeout(400);
  snap[v]=await pg.evaluate(v=>{const e=document.getElementById('v-'+v);return e?e.innerText.replace(/\s+/g,' ').slice(0,4000):'(なし)'},v);
  if(v==='agent'){const r=await pg.$('#agRows tr.click');if(r){await r.click();await pg.waitForTimeout(400);snap['agent:1件']=await pg.evaluate(()=>document.getElementById('agBody').innerText.replace(/\s+/g,' ').slice(0,4000));await pg.keyboard.press('Escape');await pg.waitForTimeout(200)}else errs.push('代理店に行がない')}
  if(v==='cust'){const r=await pg.$('#custRows tr.click');if(r){await r.click();await pg.waitForTimeout(300);snap['cust:1件']=await pg.evaluate(()=>document.getElementById('v-cust').innerText.replace(/\s+/g,' ').slice(0,4000))}else errs.push('お客様リストに行がない')}
  const er=await pg.evaluate(()=>[...document.querySelectorAll('.err')].filter(e=>e.offsetParent&&e.textContent.trim()).map(e=>e.textContent.trim().slice(0,80)));if(er.length)errs.push(v+'：画面にエラー表示：'+er.join(' / '));
  if(['case','ref','apply','partner','staff'].includes(v)){const r=await pg.$(`[data-list="${v}"] tbody .row`);if(r){await r.click();await pg.waitForTimeout(500);snap[v+':1件']=await pg.evaluate(v=>{const e=document.querySelector('[data-ed="'+v+'"]');return e?e.innerText.replace(/\s+/g,' ').slice(0,6000):''},v);const c=await pg.$(`[data-close="${v}"]`);if(c&&await c.isVisible())await c.click();}else errs.push('一覧に行がない：'+v)}
 }
 if(ROLE!=='staff'){try{
  await pg.click('[data-v="apply"]');await pg.waitForTimeout(300);const r=await pg.$('[data-list="apply"] tbody .row');await r.click();await pg.waitForTimeout(500);
  pg.on('dialog',d=>d.accept());
  await pg.click('#eApplyMail');await pg.waitForTimeout(500);
  const body=await pg.inputValue('#amBody');if(!body.includes('いかがでしょうか'))errs.push('メール：下書きが入らない');
  if(!(await pg.isVisible('#amRegen')))errs.push('メール：作り直すボタンが出ない');
  await pg.click('#amChk');await pg.waitForTimeout(400);const fx=await pg.$('[data-amfix]');if(!fx)errs.push('メール：直すボタンがない');else{await fx.click();if((await pg.inputValue('#amBody')).includes('。。'))errs.push('メール：直すボタンが効かない')}
  await pg.fill('#amTo','a@example.com');await pg.click('#amNext');await pg.waitForTimeout(500);if(!(await pg.isVisible('#amStep2')))errs.push('メール：確認画面が出ない');
  snap['メール確認']=await pg.evaluate(()=>document.getElementById('amStep2').innerText.slice(0,1500));
  await pg.click('#amBack');if(!(await pg.isVisible('#amStep1')))errs.push('メール：戻れない');
  await pg.click('#amNext');await pg.waitForTimeout(400);await pg.click('#amSend');await pg.waitForTimeout(600);
  if(!calls.includes('kanri.applyMail.send'))errs.push('メール：送信が呼ばれない');
 }catch(e){errs.push('メールの確認で失敗：'+e.message)}}
 if(ROLE==='admin'){try{
  await pg.click('[data-v="partner"]');await pg.waitForTimeout(300);
  const rows=await pg.$$('[data-list="partner"] tbody .row');let found=false;
  for(const r of rows){await r.click();await pg.waitForTimeout(400);if(await pg.$('#ptMail')){found=true;break}await pg.keyboard.press('Escape');await pg.waitForTimeout(200)}
  if(!found)errs.push('提携お知らせ：ボタンが見つからない');else{
   await pg.click('#ptMail');await pg.waitForTimeout(500);
   if((await pg.inputValue('#amPur')).indexOf('提携開始')<0)errs.push('提携お知らせ：用件が選ばれていない');
   if(!(await pg.isVisible('#amSep')))errs.push('提携お知らせ：別メールの印が出ない');
   await pg.fill('#amTo','a@example.com');await pg.click('#amNext');await pg.waitForTimeout(400);
   if(!(await pg.isVisible('#amCPw')))errs.push('提携お知らせ：2通目の説明が出ない');
   snap['提携お知らせ確認']=await pg.evaluate(()=>document.getElementById('amStep2').innerText.slice(0,600));
   await pg.click('#amSend');await pg.waitForTimeout(500);
   const last=(global.SENT||[]).filter(x=>x.a==='kanri.applyMail.send').pop();if(!last||!last.r.sepPass)errs.push('提携お知らせ：別メールの指定が送られない');
  }
 }catch(e){errs.push('提携お知らせの確認で失敗：'+e.message)}}
 if(ROLE==='admin'){try{
  await pg.keyboard.press('Escape');await pg.click('[data-v="apply"]');await pg.waitForTimeout(300);await (await pg.$('[data-list="apply"] tbody .row')).click();await pg.waitForTimeout(500);
  const n=await pg.$$eval('#wNextSel option',o=>o.length);if(n<5)errs.push('次にやること：選択肢が少ない '+n);
  await pg.selectOption('#wNextSel','__free');if(!(await pg.isVisible('#wNext')))errs.push('次にやること：自由記入欄が出ない');
  await pg.fill('#wNext','てすと');await pg.selectOption('#wNextSel',{index:2});if(await pg.isVisible('#wNext'))errs.push('次にやること：自由記入欄が消えない');
  const v1=await pg.inputValue('#wNext');await pg.focus('#wSt');await pg.selectOption('#wSt','面談済み・確認中');await pg.waitForTimeout(200);
  const v2=await pg.inputValue('#wNext');if(v1===v2||v2!=='許可・登録証の写しを受け取る')errs.push('次にやること：進み具合に連動しない '+v2);
  await pg.click('#nxEdit');await pg.waitForTimeout(200);if(!(await pg.isVisible('#nxDlg')))errs.push('次にやること：編集画面が出ない');
  const c0=await pg.$$eval('#nxRows li',l=>l.length);await pg.fill('#nxNew','新しい項目');await pg.click('#nxAdd');
  const c1=await pg.$$eval('#nxRows li',l=>l.length);if(c1!==c0+1)errs.push('次にやること：追加できない');
  await pg.click('[data-nxup="'+(c1-1)+'"]');const sec=await pg.$eval('[data-nxi="'+(c1-2)+'"]',e=>e.value);if(sec!=='新しい項目')errs.push('次にやること：並べ替えできない');
  await pg.click('[data-nxdel="0"]');await pg.click('#nxSave');await pg.waitForTimeout(400);
  const last=(global.SENT||[]).filter(x=>x.a==='kanri.nextOpts').pop();if(!last||last.r.items.indexOf('新しい項目')<0)errs.push('次にやること：保存されない');
  const opts=await pg.$$eval('#wNextSel option',o=>o.map(x=>x.textContent));if(opts.indexOf('新しい項目')<0)errs.push('次にやること：保存後に反映されない');
  await pg.click('#nxClose');
 }catch(e){errs.push('次にやることの確認で失敗：'+e.message)}}
 if(ROLE==='admin'){try{
  await pg.keyboard.press('Escape');await pg.click('[data-v="case"]');await pg.waitForTimeout(300);await (await pg.$('[data-list="case"] tbody .row')).click();await pg.waitForTimeout(800);
  if(!(await pg.$('#introBox')))errs.push('紹介：案件に紹介の欄がない');
  await pg.waitForSelector('#ixAdd',{timeout:3000});const fee=await pg.$eval('.ixFee',e=>e.textContent);if(fee!=='5,000円')errs.push('紹介：手数料の計算が違う '+fee);
  await pg.click('#ixAdd');await pg.waitForTimeout(400);
  const last=(global.SENT||[]).filter(x=>x.a==='kanri.payoutAdd').pop();if(!last||last.r.items.length!==1)errs.push('紹介：計上が送られない');
  snap['紹介の欄']=await pg.$eval('#introBox',e=>e.innerText.slice(0,500));
  await pg.evaluate(()=>document.getElementById('ixAsk').closest('details').open=true);await pg.fill('#ixAskWhy','お客様が急いでいるため');await pg.click('#ixAsk');await pg.waitForTimeout(400);
  const ea=(global.SENT||[]).filter(x=>x.a==='kanri.exclAsk').pop();if(!ea||ea.r.service!=='遺品整理')errs.push('紹介：了承のお願いが送られない');
  await pg.keyboard.press('Escape');await pg.click('[data-v="partner"]');await pg.waitForTimeout(300);await (await pg.$('[data-list="partner"] tbody .row')).click();await pg.waitForTimeout(800);
  await pg.waitForSelector('#stCalc',{timeout:3000});await pg.click('#stCalc');await pg.waitForTimeout(400);
  const net=await pg.$eval('#stOut',e=>e.innerText);if(net.indexOf('5,500円')<0)errs.push('精算：差し引きが出ない');if((await pg.$eval('#settleBox',e=>e.innerText)).indexOf('1234567')<0)errs.push('口座：管理画面に出ない');
  await pg.click('#stSend');await pg.waitForTimeout(400);
  const ss=(global.SENT||[]).filter(x=>x.a==='kanri.settleSend').pop();if(!ss||!ss.r.confirmed||ss.r.to!=='p@example.com')errs.push('精算：送信が送られない');
  await pg.click('#stTierSave');await pg.waitForTimeout(300);const ts=(global.SENT||[]).filter(x=>x.a==='kanri.tiers'&&x.r.set).pop();if(!ts||ts.r.tiers.length!==2)errs.push('加算：保存が送られない');
  await pg.keyboard.press('Escape');await pg.evaluate(()=>openEd('case','C-2'));await pg.waitForTimeout(800);
  await pg.waitForSelector('#rvOpen',{timeout:3000,state:'attached'});await pg.evaluate(()=>{let e=document.getElementById('rvOpen');while(e){if(e.tagName==='DETAILS')e.open=true;if(e.hidden)e.hidden=false;e=e.parentElement}});await pg.click('#rvOpen');await pg.waitForTimeout(200);
  await pg.fill('#rvBody',(await pg.$eval('#rvBody',e=>e.value))+'\n高評価をお願いします');await pg.click('#rvNext');
  if(!(await pg.$eval('#rvErr',e=>e.textContent)).includes('高評価'))errs.push('口コミ：禁止の言葉を止めない');
  await pg.fill('#rvBody',(await pg.$eval('#rvBody',e=>e.value)).replace('\n高評価をお願いします',''));await pg.click('#rvNext');await pg.waitForTimeout(200);
  await pg.click('#rvSend');await pg.waitForTimeout(500);
  const rv=(global.SENT||[]).filter(x=>x.a==='kanri.reviewSend').pop();if(!rv||!rv.r.confirmed||rv.r.to!=='c@example.com')errs.push('口コミ：送信が送られない');
  await pg.evaluate(()=>{let e=document.getElementById('cnSaveA');while(e){if(e.tagName==='DETAILS')e.open=true;if(e.hidden)e.hidden=false;e=e.parentElement}});
  await pg.selectOption('#cnDecA','お子さま');await pg.fill('#cnPersA','ていねいな説明が好き');await pg.click('#cnSaveA');await pg.waitForTimeout(300);
  const cn=(global.SENT||[]).filter(x=>x.a==='kanri.custNote').pop();if(!cn||cn.r.cust.dec!=='お子さま')errs.push('注意点：保存が送られない');
  await pg.evaluate(()=>{let e=document.getElementById('sgBox');while(e){if(e.tagName==='DETAILS')e.open=true;if(e.hidden)e.hidden=false;e=e.parentElement}});
  await pg.click('[data-sg="make"]');await pg.waitForTimeout(300);if(!(await pg.$eval('#sgBox',e=>e.innerText)).includes('susumi/?t='))errs.push('進み具合：URLが出ない');
  await pg.click('[data-sg="mt"]');await pg.waitForTimeout(300);if(!(await pg.$eval('#sgTot',e=>e.textContent)).includes('220,000円'))errs.push('まとめ見積り：合計が出ない');
  await pg.click('[data-sg="add"]');await pg.fill('#sgMt .sg-row:nth-child(2) .sg-svc','不動産の売却');await pg.fill('#sgMt .sg-row:nth-child(2) .sg-amt','33000');await pg.selectOption('#sgMt .sg-row:nth-child(2) .sg-tax','in');await pg.waitForTimeout(100);
  if(!(await pg.$eval('#sgTot',e=>e.textContent)).includes('253,000円'))errs.push('まとめ見積り：行を足した合計が違う');
  await pg.click('[data-sg="pub"]');await pg.waitForTimeout(300);const mt=(global.SENT||[]).filter(x=>x.a==='kanri.matome'&&x.r.save).pop();if(!mt||!mt.r.matome.pub||mt.r.matome.items.length!==2)errs.push('まとめ見積り：公開が送られない');
  if(!(await pg.$eval('#sgBox',e=>e.innerText)).includes('お客様のページに出ています'))errs.push('まとめ見積り：公開の表示が出ない');
  await pg.keyboard.press('Escape');await pg.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());window.openClaims()});await pg.waitForTimeout(500);
  await pg.click('[data-clpaid="TC-1"]');await pg.waitForTimeout(400);
  const cp=(global.SENT||[]).filter(x=>x.a==='kanri.claimPaid').pop();if(!cp||!cp.r.confirmed||cp.r.claim_id!=='TC-1')errs.push('請求：支払い済みが送られない');
  await pg.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  await pg.evaluate(()=>{window.go&&go('dash')});await pg.waitForTimeout(2200);
  if(await pg.$('#acBar')){await pg.waitForTimeout(1600);if(await pg.$('#dcOpen')){await pg.click('#dcOpen');await pg.waitForTimeout(400);await pg.click('#dcAdd');await pg.fill('#dcRows .dc-row:nth-child(2) .dc-t','パンフ');await pg.fill('#dcRows .dc-row:nth-child(2) .dc-u','http://x');await pg.click('#dcSave');await pg.waitForTimeout(200);if(!(await pg.$eval('#dcErr',e=>e.textContent)).includes('https'))errs.push('資料室：httpを止めない');await pg.fill('#dcRows .dc-row:nth-child(2) .dc-u','https://example.com/b');await pg.click('#dcSave');await pg.waitForTimeout(300);const dc=(global.SENT||[]).filter(x=>x.a==='kanri.docs'&&x.r.set).pop();if(!dc||dc.r.list.length!==2)errs.push('資料室：保存が送られない');}else errs.push('資料室：ボタンが出ない');
   }
  if(await pg.$('#acBar')){await pg.click('#acSc');await pg.waitForTimeout(400);snap['成績']=await pg.$eval('#acBody',e=>e.innerText.slice(0,300));await pg.click('#acClose');
   await pg.click('#acOff');await pg.waitForTimeout(1500);snap['相殺']=await pg.$eval('#acBody',e=>e.innerText.slice(0,300));await pg.click('[data-offgo]');await pg.waitForTimeout(400);const of=(global.SENT||[]).filter(x=>x.a==='kanri.offset'&&x.r.run).pop();if(!of||!of.r.confirmed)errs.push('相殺：精算が送られない');await pg.click('#acClose');
   await pg.click('#acCsv');await pg.click('#acCsvGo');await pg.waitForTimeout(300);await pg.click('#acClose');}else if(ROLE==='admin')errs.push('経理の道具が出ない');
  if(ROLE==='admin'){await pg.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('dash')});await pg.waitForTimeout(2000);if(!(await pg.$('#v-dash .bk-go')))errs.push('控え：ボタンが出ない');else{await pg.click('#v-dash .bk-go');await pg.waitForTimeout(400);const bk=(global.SENT||[]).filter(x=>x.a==='kanri.backup'&&!x.r.info).pop();if(!bk)errs.push('控え：ダウンロードが呼ばれない');snap['控え']=await pg.$eval('#v-dash .bk-box',e=>e.innerText.slice(0,200));}}
  snap['口コミの欄']=await pg.$eval('#rvBox',e=>e.innerText.slice(0,400));
  snap['精算の欄']=await pg.$eval('#settleBox',e=>e.innerText.slice(0,800));
 }catch(e){errs.push('紹介の確認で失敗：'+e.message)}}
 probing=true;const inl=await pg.evaluate(async()=>{const e=document.createElement('script');e.textContent='window.__inl=1';document.body.appendChild(e);await new Promise(r=>setTimeout(r,100));return !!window.__inl});await pg.waitForTimeout(200);probing=false;if(inl)errs.push('混ぜ込んだ命令が動く状態です（守りの設定が効いていない）');
 const xss=await pg.evaluate(()=>window.__xss);if(xss)errs.push('危ない文字で命令が動いた（'+xss+'）');
 const bad=await pg.evaluate(()=>{const o=[];for(const k of ['open','close','print','alert','fetch','setTimeout','addEventListener','confirm','focus','scroll','stop','find'])if(typeof window[k]!=='function')o.push(k);return o});if(bad.length)errs.push('ブラウザの機能が上書きされた：'+bad.join(','));
 if(OUT)fs.writeFileSync(OUT,JSON.stringify(snap,null,1));
 console.log(JSON.stringify({呼んだ操作:[...new Set(calls)].length,エラー:errs},null,1));
 await b.close();srv.close();process.exit(errs.length?1:0)})();
