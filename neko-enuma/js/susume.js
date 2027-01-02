/* お勧めする：終わりの所から開く。名前や手紙は入れず、作品のアドレスだけを送る */
'use strict';
{
const $=i=>document.getElementById(i),t=s=>NK.t(s),A=NK.audio,U=NK.CONFIG.PAGE_URL,BUN='24匹の猫が演じる、\n古代バビロニアの天地創造の物語。\nさわると動く、飛び出す絵本です。\n登録なしで、無料で読めます。';let moto=null,zen='';
const bun=()=>($('suT').value.trim()||t(BUN)),e=encodeURIComponent;
const upd=()=>{const b=bun();$('suL').href='https://line.me/R/share?text='+e(b+'\n'+U);$('suX').href='https://twitter.com/intent/tweet?text='+e(b)+'&url='+e(U);$('suF').href='https://www.facebook.com/sharer/sharer.php?u='+e(U);$('suM').href='mailto:?subject='+e(t('お勧めの絵本です'))+'&body='+e(b+'\n\n'+U);$('suS').textContent=''};
NK.susume=(m,x)=>{moto=m;const hj=x||t(BUN);$(m).hidden=true;if(!$('suT').value||$('suT').value===zen)zen=$('suT').value=hj;upd();A.sfx('paper');$('susume').scrollTop=0;$('susume').hidden=false};
$('suT').addEventListener('input',upd);$('suN').hidden=!navigator.share;
$('suN').onclick=async()=>{try{await navigator.share(NK.suFile?{title:t(NK.EP.title),text:bun()+'\n'+U,files:[NK.suFile]}:{title:t(NK.EP.title),text:bun(),url:U})}catch(x){if(x&&x.name!=='AbortError')$('suS').textContent=t('開けませんでした。ほかのボタンから送れます。')}};
$('suC').onclick=async()=>{const s=bun()+'\n'+U;let ok=true;try{await navigator.clipboard.writeText(s)}catch(x){const q=document.createElement('textarea');q.value=s;document.body.append(q);q.select();try{ok=document.execCommand('copy')}catch(_){ok=false}q.remove()}$('suS').textContent=t(ok?'コピーしました。貼り付けて送れます。':'コピーできませんでした。ほかのボタンから送れます。')};
$('suZ').onclick=()=>{A.sfx('tick',5);$('susume').hidden=true;if(moto)$(moto).hidden=false};
$('mS').onclick=()=>NK.susume('menu');$('sS').onclick=()=>NK.susume('shoend');
}
