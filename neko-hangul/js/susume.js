/* 人に すすめる：表紙・章の終わり・ゲームの結果・さいごの画面に出る。名前も手紙も入れず、この絵本を そのまま紹介する。
   LINE／メール／X／Facebook／ほかのアプリ／リンクのコピー／二次元コード（となりの人の スマホで読む）。押すまで、外へは何も送らない */
'use strict';
NK.QR=['11111110011111110010001111111','10000010100100010100101000001','10111010101000101011101011101','10111010110000111101101011101','10111010001111110011001011101','10000010010011100000001000001','11111110101010101010101111111','00000000110111000000000000000','10000010111100110100111001110','01111000011010101111000110110','11110110101110011110001110000','01111100101100111001010001000','10010111010001101000101100001','00001000101001110111101110011','11110111011001110100010001100','00101101101101100001011000101','01101011010100100111000001100','10111100110110011111001110111','11001010010011110101010011001','10110001000100101001010110000','10110010100000011100111110111','00000000110001010111100011000','11111110011111111011101011100','10000010001011011010100010001','10111010011111011001111111011','10111010001100011010100001101','10111010011100110010001111110','10000010010110110001001111101','11111110100101100100000000100'];
{
const $=i=>document.getElementById(i),q=s=>NK.kj(s),t=s=>NK.t(q(s)),U=NK.CONFIG.PAGE_URL,E=(n,c,x,o={})=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return Object.assign(e,o)};
const HITO=['おやこで たのしめます§親子で楽しめます','ねこたちが かわいいです§猫たちがかわいいです','べんきょうにも なります§勉強にもなります','ゲームが おもしろいです§ゲームが面白いです'];
let h=0,tokui='',gn=0;const box=E('section','ov');box.id='susume';box.hidden=true;box.setAttribute('role','dialog');document.getElementById('load').before(box);
const dai9=()=>NK.JK[NK.EP.title]||NK.EP.title;const bun=()=>NK.lang!=='ja'?(tokui?tokui+'\n':'')+'“'+NK.t(NK.EP.title)+'”\n'+NK.t('24匹の猫が演じる、\nさわって読む動く絵本です。')+'\n'+t(HITO[h]):(tokui?tokui+'\n':'')+'『'+dai9()+'』\n24匹の猫が演じる、さわって動く絵本です。'+NK.JK[q(HITO[h])]+'！\n無料で、登録もいりません。';
const dasu=k=>{tokui=k||'';const d=E('div'),L=[];d.append(E('h2','',t('ひとに すすめる§人にすすめる')));
 if(tokui)d.append(E('p','sus',tokui));
 d.append(E('p','',t('どんな ところが よかった？§どんなところが良かったですか？')));const g=E('div','susH');g.setAttribute('role','radiogroup');HITO.forEach((s,i)=>{const b=E('button','btn',t(s),{type:'button'});b.setAttribute('role','radio');b.setAttribute('aria-checked',i===h);b.onclick=()=>{h=i;NK.audio.sfx('tick',5);for(const[j,c]of[...g.children].entries())c.setAttribute('aria-checked',j===h);upd()};g.append(b)});d.append(g);
 const a=(c,x,f)=>{const e=E('a',c,x);e.target='_blank';e.rel='noopener';L.push([e,f]);d.append(e);return e},e9=encodeURIComponent;
 a('btn line',t('LINEで すすめる§LINEですすめる'),()=>'https://line.me/R/share?text='+e9(bun()+'\n'+U));
 if(navigator.share){const b=E('button','btn',t('ほかの アプリで すすめる§ほかのアプリですすめる'),{type:'button'});b.onclick=()=>navigator.share({title:dai9(),text:bun(),url:U}).catch(()=>{});d.append(b)}
 const m=a('btn',t('メールで すすめる§メールですすめる'),()=>'mailto:?subject='+e9(NK.lang!=='ja'?NK.t(NK.EP.title):'おすすめの絵本『'+dai9()+'』')+'&body='+e9(bun()+'\n\n'+U));m.removeAttribute('target');
 const r=E('div','sus2');d.append(r);for(const[x,f]of[['X',()=>'https://twitter.com/intent/tweet?text='+e9(bun())+'&url='+e9(U)],['Facebook',()=>'https://www.facebook.com/sharer/sharer.php?u='+e9(U)]]){const e=a('btn',x,f);r.append(e)}
 const c=E('button','btn',t('リンクを コピー§リンクをコピー'),{type:'button'}),st=E('p','');st.setAttribute('role','status');c.onclick=async()=>{let ok=true;const s=bun()+'\n'+U;try{await navigator.clipboard.writeText(s)}catch(_){const x=E('textarea','',s);x.value=s;d.append(x);x.select();try{ok=document.execCommand('copy')}catch(_){ok=false}x.remove()}st.textContent=ok?t('コピーしました。はりつけて おくれます。§コピーしました。貼り付けて送れます。'):t('コピー できませんでした。§コピーできませんでした。')+U};d.append(c,st);
 d.append(E('p','',t('となりの ひとには、これを よんで もらおう！§隣の人には、これを読み取ってもらえます。')));d.append(qr());
 if(location.hostname!==new URL(U).hostname)d.append(E('p','note',t('いまは かくにんようの がめんです。サイトに のせるまで、この リンクは ひらけません。§いまは確認用の画面です。サイトに載せるまで、このリンクは開けません。')));
 const x=E('button','pri',t('とじる§閉じる'),{type:'button'});x.onclick=()=>{NK.audio.sfx('tick',5);box.hidden=true};d.append(x);const upd=()=>L.forEach(([e,f])=>e.href=f());upd();box.replaceChildren(d);box.hidden=false;box.scrollTop=0;NK.audio.unlock();NK.audio.sfx('sparkle')};
const qr=()=>{const Q=NK.QR,n=Q.length,s=6,c=E('canvas','susQ');c.width=c.height=(n+8)*s;c.setAttribute('role','img');c.setAttribute('aria-label',U);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#1a1010';Q.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='1')g.fillRect((x+4)*s,(y+4)*s,s,s)}));return c};
NK.susume=dasu;
const btn=(id,s,f)=>{const b=E('button','btn',q(s).trim?q(s):s,{type:'button',id});b.setAttribute('data-i','');b.onclick=f;return b},S9='ひとに すすめる§人にすすめる';
const S2=NK.CONFIG.SUSUME===2;if(!S2){$('mk0').after(btn('sus1',S9,()=>dasu()));$('s4').before(btn('sus3',S9,()=>dasu()))}$('m2').after(btn('sus4',S2?'この えほんを おすすめ する§この絵本をお勧めする':S9,()=>dasu()));
const as=NK.HM.asobu;NK.HM.asobu=(n,...a)=>{gn=n;return as(n,...a)};
$('gowa').before(btn('sus5',S2?'けっかを きょうゆう する§結果を共有する':'この けっかを ともだちに おしえる§この結果を友だちに教える',()=>{const o=NK.HM.SH[gn];if(NK.lang!=='ja'){dasu(NK.t(NK.kj(o.G.n))+': '+$('gtok').textContent+' '+NK.t('てん')+' – '+$('gdan').textContent);return}dasu('ゲーム「'+NK.t(NK.kj(o.G.n))+'」で '+$('gtok').textContent+'点！　称号は「'+$('gdan').textContent+'」でした。')}));
}
