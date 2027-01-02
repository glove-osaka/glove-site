/* 授業の希望を出す（お手紙）。送り先は NK.CONFIG.KIBOU。名前・住所などは集めない
   確認用の画面では送らず、その事を画面に出す。#kibou を付けて開くと、この画面が最初に出る */
'use strict';
{
const $=i=>document.getElementById(i),KA=[['','おまかせ',''],['shiro','算数・数学','しろ'],['mike','国語・文学','ぶち'],['hachi','社会・文化','イブ'],['kijitora','理科・科学','える'],['kuro','英語・外来語','くろ'],['chatora','その他','とら']],
HE={shiro:'すみずみまで、\nきちんと 調べます',mike:'いい お手紙……\nもう 泣いています',hachi:'調べるのである。\n話は、長くなるのである',kijitora:'わからん！\n……けど、調べたるで！',kuro:'まかせて。\n辞書を 3冊 持ってきたからさ',chatora:'とどいたよ！\nみんなで 会議に かけるね'};
let sel='',dasu=0,moto=null;const hon=()=>/(^|\.)iejimai123\.jp$/.test(location.hostname);
/* 電話番号・メール・アドレスが入っていたら、出す前に止める */
const kojin=s=>/[\w.+-]+[@＠][\w-]+\.|https?:|www\./i.test(s)||/\d{9,}/.test(s.normalize('NFKC').replace(/[-－ー―‐\s()]/g,''));
const ba=()=>{const d=$('kbs');d.textContent='';for(const[k,t,n]of KA){const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked',k===sel);b.textContent=NK.t(t);if(n){const s=document.createElement('small');s.textContent=NK.t(n);b.append(s)}b.onclick=()=>{sel=k;[...d.children].forEach(c=>c.setAttribute('aria-checked',c===b))};d.append(b)}};
const kazu=()=>{$('kbc').textContent=[...$('kbq').value].length+' / 200'};
NK.kibou=()=>{moto=document.activeElement;ba();kazu();$('kbe').textContent='';$('kbf').hidden=false;$('kbk').hidden=true;$('kibou').hidden=false;$('kibou').firstElementChild.scrollTop=0};
const toji=()=>{$('kibou').hidden=true;moto&&moto.focus&&moto.focus({preventScroll:true})};
const todoita=()=>{const k=sel||'chatora';$('kbi').src='pic/s-'+k+'.webp';$('kbi').alt=NK.t(KA.find(a=>a[0]===k)[2]);$('kbt').textContent=NK.t(HE[k]);$('kbm').hidden=hon();$('kbf').hidden=true;$('kbk').hidden=false;$('kibou').firstElementChild.scrollTop=0;NK.audio&&NK.audio.sfx&&NK.audio.sfx('seal');$('kbq').value='';$('kby').focus({preventScroll:true})};
$('kbo').onclick=async()=>{if(dasu)return;const q=$('kbq').value.trim(),n=$('kbn').value.trim(),e=s=>$('kbe').textContent=NK.t(s);if([...q].length<2){e('知りたい事を、書いてください。');$('kbq').focus();return}if(kojin(q+' '+n)){e('電話番号や メールアドレスは、消してから 出してください。');return}
 if(!hon()){todoita();return}
 dasu=1;$('kbo').disabled=true;e('とどけています……');const c=new AbortController(),tm=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(NK.CONFIG.KIBOU,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,s:sel,n,l:NK.lang,h:$('kbh').value}),signal:c.signal}),j=await r.json().catch(()=>null);if(j&&j.ok){try{window.gtag&&gtag('event','lesson_request',{card:'neko-sensei',subject:sel||'omakase'})}catch(_){}todoita()}else e(r.status===429?'今日は、たくさん とどきました。また明日、出してください。':'今は、とどけられませんでした。もう一度、押してください。')}
 catch(_){e('今は、とどけられませんでした。もう一度、押してください。')}clearTimeout(tm);dasu=0;$('kbo').disabled=false};
$('kbq').oninput=kazu;$('kbx').onclick=$('kby').onclick=toji;$('kbz').onclick=()=>NK.kibou();$('m6').onclick=()=>NK.kibou();addEventListener('keydown',e=>{if(!$('kibou').hidden){e.stopPropagation();if(e.key==='Escape')toji()}},true);
}
