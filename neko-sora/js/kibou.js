/* 授業の希望を出す（お手紙）。送り先は NK.CONFIG.KIBOU。名前・住所などは集めない
   確認用の画面では送らず、その事を画面に出す。#kibou を付けて開くと、この画面が最初に出る */
'use strict';
{
const $=i=>document.getElementById(i),KA=[['','おまかせ',''],['nihonshi','日本史','hachi'],['sekaishi','世界史','hachi'],['nihonbun','日本文学','mike'],['sekaibun','世界文学','mike'],['kokugo','国語','mike'],['sansu','算数・数学','shiro'],['rika','理科','kijitora'],['shakai','社会','hachi'],['eigo','英語','kuro'],['uchu','宇宙・科学','kijitora'],['horitsu','法律・経済','shiro'],['iryo','医療・健康','chatora'],['bunka','世界の文化','kuro'],['sonota','その他 専門知識','chatora']],NA={'shiro': 'しろ', 'mike': 'ぶち', 'hachi': 'イブ', 'kijitora': 'える', 'kuro': 'くろ', 'chatora': 'とら'},
HE={shiro:'すみずみまで、\nきちんと 調べます',mike:'いい お手紙……\nもう 泣いています',hachi:'調べるのである。\n話は、長くなるのである',kijitora:'わからん！\n……けど、調べたるで！',kuro:'まかせて。\n辞書を 3冊 持ってきたからさ',chatora:'とどいたよ！\nみんなで 会議に かけるね'};
let sel='',dasu=0,moto=null;const hon=()=>/(^|\.)iejimai123\.jp$/.test(location.hostname);
/* 電話番号・メール・アドレスが入っていたら、出す前に止める */
const kojin=s=>/[\w.+-]+[@＠][\w-]+\.|https?:|www\./i.test(s)||/\d{9,}/.test(s.normalize('NFKC').replace(/[-－ー―‐\s()]/g,''));
const ba=()=>{const d=$('kbs');d.textContent='';for(const[k,t,n]of KA){const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked',k===sel);b.textContent=NK.t(t);if(n){const s=document.createElement('small');s.textContent=NK.t(NA[n]);b.append(s)}b.onclick=()=>{sel=k;[...d.children].forEach(c=>c.setAttribute('aria-checked',c===b));$('kbw').hidden=k!=='iryo'&&k!=='horitsu'};d.append(b)}};
const kazu=()=>{$('kbc').textContent=[...$('kbq').value].length+' / 200'};
NK.kibou=()=>{moto=document.activeElement;ba();kazu();$('kbe').textContent='';$('kbw').hidden=sel!=='iryo'&&sel!=='horitsu';$('kbf').hidden=false;$('kbk').hidden=true;$('kibou').hidden=false;$('kibou').firstElementChild.scrollTop=0};
const toji=()=>{$('kibou').hidden=true;moto&&moto.focus&&moto.focus({preventScroll:true})};
const todoita=()=>{const k=(KA.find(a=>a[0]===sel)||[])[2]||'chatora';$('kbi').src='pic/s-'+k+'.webp';$('kbi').alt=NK.t(NA[k]);$('kbt').textContent=NK.t(HE[k]);$('kbm').hidden=hon();$('kbf').hidden=true;$('kbk').hidden=false;$('kibou').firstElementChild.scrollTop=0;NK.audio&&NK.audio.sfx&&NK.audio.sfx('seal');$('kbq').value='';$('kby').focus({preventScroll:true})};
$('kbo').onclick=async()=>{if(dasu)return;const q=$('kbq').value.trim(),n=$('kbn').value.trim(),e=s=>$('kbe').textContent=NK.t(s);if([...q].length<2){e('知りたい事を、書いてください。');$('kbq').focus();return}if(kojin(q+' '+n)){e('電話番号や メールアドレスは、消してから 出してください。');return}
 if(!hon()){todoita();return}
 dasu=1;$('kbo').disabled=true;e('とどけています……');const c=new AbortController(),tm=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(NK.CONFIG.KIBOU,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,s:sel,n,l:NK.lang,h:$('kbh').value}),signal:c.signal}),j=await r.json().catch(()=>null);if(j&&j.ok){try{window.gtag&&gtag('event','lesson_request',{card:'neko-sensei',subject:sel||'omakase'})}catch(_){}todoita()}else e(r.status===429?'今日は、たくさん とどきました。また明日、出してください。':'今は、とどけられませんでした。もう一度、押してください。')}
 catch(_){e('今は、とどけられませんでした。もう一度、押してください。')}clearTimeout(tm);dasu=0;$('kbo').disabled=false};
$('kbq').oninput=kazu;$('kbx').onclick=$('kby').onclick=toji;$('kbz').onclick=()=>NK.kibou();$('m6').onclick=()=>NK.kibou();addEventListener('keydown',e=>{if(!$('kibou').hidden){e.stopPropagation();if(e.key==='Escape')toji()}},true);
}
