/* 遊び終わりの3つ：見る・送る・薦める（ゲームの結果と、さいごの画面だけに出る）。
   送る＝LINE・メール・リンク／薦める＝X・Facebook・Threads・LINE・自慢の絵。押すまで、外へは何も送らない */
'use strict';
NK.QR=['11111110010100100111001111111','10000010101011000011101000001','10111010010000010011001011101','10111010001101000010001011101','10111010111101001011101011101','10000010001000110111001000001','11111110101010101010101111111','00000000001000010111000000000','10101010001010001100000010010','11010100111011010000111001001','10110111001100100110110110111','11111000101011101110000110010','00111110000100111101111001011','11100101100000100000111001001','11011010101011000100101001011','11100101101000001110100111010','01000011101100011111111001011','00100100111011001000011001101','10101010100100100000000110011','01001000110101100110000001010','10111010111100111100111110000','00000000101010101000100010111','11111110011001000011101011011','10000010011000010101100011011','10111010110010011100111110001','10111010011011001001110110111','10111010110101100010110111001','10000010000011011110110000010','11111110110011011100111000011'];
{
const $=i=>document.getElementById(i),q=s=>NK.kj(s),U=NK.CONFIG.PAGE_URL,E=(n,c,x,o={})=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return Object.assign(e,o)},e9=encodeURIComponent,X=NK.story;
/* この画面だけの言葉：英・中・韓・西・仏・葡 */
const GO=['en','zh','ko','es','fr','pt'],J={
miru:['みる§見る','Watch','观看','보기','Ver','Regarder','Ver'],miru2:['もういちど さいしょから§もう一度 最初から','From the start','从头再看','처음부터 다시','Desde el principio','Depuis le début','Desde o início'],
aso:['あそぶ§遊ぶ','Play','再玩','놀기','Jugar','Jouer','Jogar'],aso2:['もういちど ちょうせん§もう一度 挑戦','Try again','再挑战一次','다시 도전','Otra vez','Encore une fois','Outra vez'],
oku:['おくる§送る','Send','发送','보내기','Enviar','Envoyer','Enviar'],oku2:['LINE・メール・URL','LINE, email, link','LINE、邮件、链接','LINE·메일·링크','LINE, correo, enlace','LINE, e-mail, lien','LINE, e-mail, link'],
sus:['すすめる§薦める','Share','推荐','추천','Recomendar','Partager','Indicar'],sus2:['SNSに のせる§SNSに載せる','On social media','发到社交平台','SNS에 올리기','En redes sociales','Sur les réseaux','Nas redes sociais'],
okuT:['けっかを おくる§結果を送る','Send your result','发送成绩','결과 보내기','Enviar tu resultado','Envoyer ton résultat','Enviar seu resultado'],
susT:['みんなに すすめる§みんなに薦める','Share with everyone','推荐给大家','모두에게 추천하기','Recomendar a todos','Partager avec tous','Indicar para todos'],
nai:['おくる ないよう§送る内容','What will be sent','发送内容','보낼 내용','Lo que se enviará','Ce qui sera envoyé','O que será enviado'],nai2:['のせる ないよう§載せる内容','What will be posted','发布内容','올릴 내용','Lo que se publicará','Ce qui sera publié','O que será publicado'],
e:['この えを のせる・ほぞんする§この絵を載せる・保存する','Post or save this picture','发布或保存这张图','이 그림 올리기·저장하기','Publicar o guardar esta imagen','Publier ou enregistrer cette image','Publicar ou salvar esta imagem'],
e2:['インスタグラムなどには、この えを つかってね。§インスタグラムなどには、この絵をお使いください。','Use this picture for Instagram and more.','发到 Instagram 等平台时，请用这张图。','인스타그램 등에는 이 그림을 써 주세요.','Usa esta imagen en Instagram y otras redes.','Utilise cette image pour Instagram et d’autres réseaux.','Use esta imagem no Instagram e em outras redes.'],
tsu:['つぎの しょうごうまで、あと {n}てん！§次の称号まで、あと{n}点！','{n} more points to the next title!','距离下一个称号还差 {n} 分！','다음 칭호까지 {n}점!','¡{n} puntos más para el próximo título!','Plus que {n} points pour le prochain titre !','Faltam {n} pontos para o próximo título!'],
ue:['いちばん うえの しょうごう！　おみごと！§最高の称号です！　お見事！','The highest title! Magnificent!','最高称号！太棒了！','최고의 칭호! 훌륭해요!','¡El título más alto! ¡Magnífico!','Le plus haut titre ! Magnifique !','O título mais alto! Magnífico!'],
ma:['あそんだ ゲーム {a}／{b}§遊んだゲーム {a}／{b}','Games played {a}/{b}','玩过的游戏 {a}／{b}','해 본 게임 {a}/{b}','Juegos jugados {a}/{b}','Jeux essayés {a}/{b}','Jogos jogados {a}/{b}'],
mb:['さいこうの しょうごう {c}こ§最高の称号 {c}個','Top titles {c}','最高称号 {c} 个','최고의 칭호 {c}개','Títulos máximos {c}','Titres suprêmes {c}','Títulos máximos {c}'],
mz:['ぜんぶ さいこう！　ざちょうも びっくり！§全部で最高の称号！　座長もびっくり！','Top title in every game! Even the troupe leader is amazed!','全部获得最高称号！连团长都惊呆了！','모두 최고의 칭호! 단장도 깜짝 놀랐어요!','¡Título máximo en todo! ¡Hasta el director está asombrado!','Titre suprême partout ! Même le chef de troupe est ébahi !','Título máximo em tudo! Até o chefe da trupe ficou espantado!'],
app:['あっぱれ！','Bravo!','太棒了！','참 잘했어요!','¡Bravo!','Bravo !','Bravo!'],ten:['てん§点','points','分','점','puntos','points','pontos'],yon:['よんで みて！§ぜひ、ご覧ください！','Come and see!','快来看看吧！','꼭 보러 오세요!','¡Ven a verlo!','Viens voir !','Venha ver!']};
const T=(k,v)=>{const a=J[k];let s=NK.lang==='ja'?q(a[0]):a[1+GO.indexOf(NK.lang)]||a[1];if(NK.lang==='ja'){const[x,y]=a[0].split('§');s=NK.yomi==='k'?y||x:x}return v?s.replace(/\{(\w)\}/g,(m,c)=>v[c]):s},t=s=>NK.t(q(s));
const HITO=['おやこで たのしめます§親子で楽しめます','ねこたちが かわいいです§猫たちがかわいいです','べんきょうにも なります§勉強にもなります','ゲームが おもしろいです§ゲームが面白いです'];
/* 絵のしるし：見る・送る・薦める */
const SV={miru:'<path d="M4 12c9-5 17-4 20 1 3-5 11-6 20-1v25c-9-4-17-3-20 1-3-4-11-5-20-1z" fill="#fff"/><path d="M20 17l11 7.500-11 7.500z" fill="currentColor"/>',oku:'<path d="M4 23L44 6 32 42 21 30z" fill="#fff"/><path d="M21 30L44 6 17 27v13l6-8" fill="#fff" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/>',sus:'<path d="M5 19h9L34 8v32L14 29H5z" fill="#fff"/><path d="M12 30l4 11h6l-4-10z" fill="#fff"/><path d="M39 16c4 4 4 12 0 16" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><path d="M23 29c-5-4-7-6-7-9a3.600 3.600 0 0 1 7-1 3.600 3.600 0 0 1 7 1c0 3-2 5-7 9z" fill="currentColor"/>'};
const mitsu=(ids,L)=>{const d=E('div','mitsu');d.setAttribute('role','group');L.forEach(([k,sv,a,b,f],i)=>{const e=E('button','m3b '+k,'',{type:'button',id:ids[i]});e.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+SV[sv]+'</svg>';const x=E('b'),y=E('small');e.append(x,y);e.kaku=()=>{x.textContent=T(a);y.textContent=T(b)};e.onclick=()=>{NK.audio.unlock();f()};d.append(e)});d.kaku=()=>{for(const e of d.children)e.kaku()};return d};
/* ── 送る・薦める の画面 ── */
let h=0,tokui='',kek=null,hyo=null;const box=E('section','ov');box.id='susume';box.hidden=true;box.setAttribute('role','dialog');$('load').before(box);
const sc=NK.B.setCover;NK.B.setCover=c=>{hyo=c;return sc(c)};
const dai9=()=>NK.JK[NK.EP.title]||NK.EP.title;
const bun=ok=>{const s=tokui?tokui+'\n':'';if(NK.lang!=='ja')return s+'“'+NK.t(NK.EP.title)+'”\n'+NK.t('24匹の猫が演じる、\nさわって読む動く絵本です。')+(ok?'':'\n'+t(HITO[h]));return s+'『'+dai9()+'』\n24匹の猫が演じる、さわって動く絵本です。'+(ok?'':NK.JK[q(HITO[h])]+'！')+'\n無料で、登録もいりません。'};
/* 自慢の絵：表紙の絵・点・称号・二次元コードを1枚にする */
const maru=(g,x,y,w,hh,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,hh,r);g.fill()};
const jiman=()=>{const c=E('canvas','jiman'),W=1080,g=c.getContext('2d'),ft=(n,w=500)=>g.font=`${NK.lang==='ja'?w:700} ${n}px ${NK.font()}`,ire=(s,x,y,w,n,co)=>{ft(n);while(n>22&&g.measureText(s).width>w)ft(--n);g.fillStyle=co;g.fillText(s,x,y)};c.width=W;c.height=1080;
 g.fillStyle='#8f2a1e';g.fillRect(0,0,W,W);g.save();g.translate(W/2,330);for(let i=0;i<32;i+=2){g.fillStyle='rgba(255,214,120,.20)';g.beginPath();g.moveTo(0,0);g.arc(0,0,1100,i*Math.PI/16,(i+1)*Math.PI/16);g.fill()}g.restore();
 if(hyo){const hh=610,w=Math.min(960,hh*hyo.width/hyo.height),h9=w*hyo.height/hyo.width,x=(W-w)/2,y=48+(hh-h9)/2;g.save();g.beginPath();g.roundRect(x,y,w,h9,26);g.clip();g.drawImage(hyo,x,y,w,h9);g.restore();g.strokeStyle='#f2cf82';g.lineWidth=10;g.beginPath();g.roundRect(x,y,w,h9,26);g.stroke()}
 maru(g,50,690,980,340,34,'#fff8e8');g.strokeStyle='#c9992f';g.lineWidth=5;g.beginPath();g.roundRect(66,706,948,308,24);g.stroke();g.textAlign='center';g.textBaseline='middle';const cx=390;
 if(kek){ire(kek.mei,cx,752,590,36,'#5b3a28');ire(kek.dan,cx,826,590,66,'#b3321f');ire(kek.ten+' '+T('ten'),cx,906,590,62,'#24507c');ire(kek.top?T('app'):T('yon'),cx,970,590,36,'#5b3a28')}else{ire(NK.t(NK.EP.title),cx,780,590,60,'#b3321f');NK.t('24匹の猫が演じる、\nさわって読む動く絵本です。').split('\n').forEach((s,i)=>ire(s,cx,856+i*46,590,34,'#5b3a28'));ire(T('yon'),cx,966,590,40,'#24507c')}
 const Q=NK.QR,s=Math.floor(270/(Q.length+4)),z=s*(Q.length+4),x0=985-z,y0=860-z/2;g.fillStyle='#fff';g.fillRect(x0,y0,z,z);g.fillStyle='#1a1010';Q.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='1')g.fillRect(x0+(x+2)*s,y0+(y+2)*s,s,s)}));c.setAttribute('role','img');c.setAttribute('aria-label',bun().replace(/\n/g,' '));return c};
const dasu=(k,okuru,kk)=>{tokui=k||'';kek=kk||null;const d=E('div'),L=[],st=E('p','');st.setAttribute('role','status');
 d.append(E('h2','',T(okuru?'okuT':'susT')));
 const a=(p,c,x,f)=>{const e=E('a',c,x);e.target='_blank';e.rel='noopener';L.push([e,f]);p.append(e);return e},hoka=p=>{if(!navigator.share)return;const b=E('button','btn',t('ほかの アプリで すすめる§ほかのアプリですすめる'),{type:'button'});b.onclick=()=>navigator.share({title:dai9(),text:bun(okuru),url:U}).catch(()=>{});p.append(b)};
 const nai=E('div','nai');nai.append(E('small','',T(okuru?'nai':'nai2')));const nb=E('p','sus');nai.append(nb);
 if(okuru){d.append(nai);a(d,'btn line',t('LINEで すすめる§LINEですすめる').replace(/すすめる/,()=>NK.yomi==='k'?'送る':'おくる'),()=>'https://line.me/R/share?text='+e9(bun(1)+'\n'+U));
  a(d,'btn',t('メールで すすめる§メールですすめる').replace(/すすめる/,()=>NK.yomi==='k'?'送る':'おくる'),()=>'mailto:?subject='+e9(NK.lang!=='ja'?NK.t(NK.EP.title):'動く絵本『'+dai9()+'』')+'&body='+e9(bun(1)+'\n\n'+U)).removeAttribute('target');
  const c=E('button','btn',t('リンクを コピー§リンクをコピー'),{type:'button'});c.onclick=async()=>{let ok=true;const s=bun(1)+'\n'+U;try{await navigator.clipboard.writeText(s)}catch(_){const x=E('textarea','',s);x.value=s;d.append(x);x.select();try{ok=document.execCommand('copy')}catch(_){ok=false}x.remove()}st.textContent=ok?t('コピーしました。はりつけて おくれます。§コピーしました。貼り付けて送れます。'):t('コピー できませんでした。§コピーできませんでした。')+U};d.append(c,st)}
 else{const ji=E('div','jiwa');const e=jiman();ji.append(e);d.append(ji);
  const r=E('div','sus2');d.append(r);a(r,'btn sx','X',()=>'https://twitter.com/intent/tweet?text='+e9(bun())+'&url='+e9(U));a(r,'btn sf','Facebook',()=>'https://www.facebook.com/sharer/sharer.php?u='+e9(U));a(r,'btn sx','Threads',()=>'https://www.threads.net/intent/post?text='+e9(bun()+'\n'+U));a(r,'btn line','LINE',()=>'https://line.me/R/share?text='+e9(bun()+'\n'+U));
  const b=E('button','btn',T('e'),{type:'button'});b.onclick=()=>e.toBlob(async z=>{if(!z)return;const f=new File([z],'neko-ehon.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:bun()+'\n'+U});return}}catch(x){if(x.name==='AbortError')return}const l=E('a','','',{href:URL.createObjectURL(z),download:'neko-ehon.png'});d.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),9000)},'image/png');d.append(b,E('p','note',T('e2')));hoka(d);
  d.append(E('p','',t('どんな ところが よかった？§どんなところが良かったですか？')));const g=E('div','susH');g.setAttribute('role','radiogroup');HITO.forEach((s,i)=>{const b=E('button','btn',t(s),{type:'button'});b.setAttribute('role','radio');b.setAttribute('aria-checked',i===h);b.onclick=()=>{h=i;NK.audio.sfx('tick',5);for(const[j,c]of[...g.children].entries())c.setAttribute('aria-checked',j===h);upd()};g.append(b)});d.append(g,nai)}
 d.append(E('p','',t('となりの ひとには、これを よんで もらおう！§隣の人には、これを読み取ってもらえます。')),qr());
 if(location.hostname!==new URL(U).hostname)d.append(E('p','note',t('いまは かくにんようの がめんです。サイトに のせるまで、この リンクは ひらけません。§いまは確認用の画面です。サイトに載せるまで、このリンクは開けません。')));
 const x=E('button','pri',t('とじる§閉じる'),{type:'button'});x.onclick=()=>{NK.audio.sfx('tick',5);box.hidden=true};d.append(x);const upd=()=>{nb.textContent=bun(okuru)+'\n'+U;L.forEach(([e,f])=>e.href=f())};upd();box.replaceChildren(d);box.hidden=false;box.scrollTop=0;NK.audio.unlock();NK.audio.sfx('sparkle')};
const qr=()=>{const Q=NK.QR,n=Q.length,s=6,c=E('canvas','susQ');c.width=c.height=(n+8)*s;c.setAttribute('role','img');c.setAttribute('aria-label',U);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#1a1010';Q.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='1')g.fillRect((x+4)*s,(y+4)*s,s,s)}));return c};
NK.susume=dasu;
/* 紙ふぶき：良い結果と、読みおわりに舞う（動きを減らす設定では出さない） */
const fubuki=(o,n)=>{o.querySelector('.fubu')?.remove();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const f=E('i','fubu'),C=['#e8b33a','#c33b2a','#2f6fa8','#5b9a52','#f08fa5','#fff3cf'];f.setAttribute('aria-hidden','true');for(let i=0;i<n;i++){const s=E('s');s.style.cssText=`left:${(i*61.8)%100}%;background:${C[i%6]};animation-delay:${(i*.37%1.4).toFixed(2)}s;animation-duration:${(2.6+i*.53%1.6).toFixed(2)}s;--x:${(i*47%120)-60}px;${i%3?'':'border-radius:50%'}`;f.append(s)}o.append(f);setTimeout(()=>f.remove(),6200)};
/* ── ゲームの結果 ── */
const KY='eh-sho'+NK.EP.no,yomu=()=>{try{return JSON.parse(localStorage.getItem(KY)||'{}')||{}}catch(e){return{}}};
const ato=E('p','ato');$('gbest').after(ato);let ima=null;
const kekka=()=>{const o=NK.HM.SH[ima.n],m=NK.t(q(o.G.n)),d=$('gdan').textContent;return[NK.lang!=='ja'?m+': '+ima.ten+' '+NK.t('てん')+' – '+d:'ゲーム「'+m+'」で '+ima.ten+'点！　称号は「'+d+'」でした。',{mei:m,dan:d,ten:ima.ten,top:ima.top}]};
const gm=mitsu(['gaso','goku','sus5'],[['miru','miru','aso','aso2',()=>$('gmou').click()],['oku','oku','oku','oku2',()=>{const[s,k]=kekka();dasu(s,1,k)}],['sus','sus','sus','sus2',()=>{const[s,k]=kekka();dasu(s,0,k)}]]);$('gmou').before(gm);$('gmou').hidden=true;
NK.kekka=r=>{const tsu=r.dan.find(x=>x[0]>r.ten),top=!tsu;ima={n:NK.GNO,ten:r.ten,top};const Y=yomu(),a=Y[ima.n]||[0,0];Y[ima.n]=[Math.max(a[0],r.ten),a[1]||+top];try{localStorage.setItem(KY,JSON.stringify(Y))}catch(e){}ato.textContent=top?T('ue'):T('tsu',{n:tsu[0]-r.ten});ato.classList.toggle('top',top);gm.kaku();if(top||r.ten>r.best){fubuki($('gkekka'),top?44:24);NK.audio.sfx('sparkle')}else $('gkekka').querySelector('.fubu')?.remove()};
/* ── さいごの画面 ── */
const mm=mitsu(['mmi','mok','sus4'],[['miru','miru','miru','miru2',()=>$('m3').click()],['oku','oku','oku','oku2',()=>$('m2').click()],['sus','sus','sus','sus2',()=>dasu()]]),ki=E('div','kiroku');
$('m4').before(ki,mm);$('m4').className='btn';$('m2').hidden=$('m3').hidden=true;
const kiroku=()=>{const S=NK.HM.SH.map((o,n)=>o.G?n:-1).filter(n=>n>=0),Y=yomu(),a=S.filter(n=>Y[n]).length,c=S.filter(n=>Y[n]&&Y[n][1]).length,b=S.length,p=E('p'),r=E('i'),u=E('u');for(const s of[T('ma',{a,b}),T('mb',{c})])p.append(E('span','',s));u.style.width=100*a/b+'%';r.append(u);ki.replaceChildren(p,r);if(c===b)ki.append(E('p','ato top',T('mz')));mm.kaku()};
const m0=X.menu0;X.menu0=()=>{m0();kiroku();fubuki($('menu'),40)};
/* 一覧の「薦める」から来た時（住所の最後が #susume）は、薦める画面を開いて始める */
if(location.hash==='#susume'){const i=setInterval(()=>{if($('load').classList.contains('out')){clearInterval(i);dasu()}},200)}
}
