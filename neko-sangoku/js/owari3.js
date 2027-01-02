/* 遊び終わりの画面：「見る（遊ぶ）・送る・薦める」の3つ、次の称号までの点、賞状の画像、紙ふぶき、遊んだゲームの数 */
'use strict';
{NK.BASE=13000;
const $=i=>document.getElementById(i),kj=s=>NK.kj(s),t=(s,v)=>NK.t(kj(s),v),A=NK.audio;
/* ほかの言葉の訳（この画面の分だけ） */
const Y={
 en:{'すばやい！':'Quick!','ゆびを はなさないでね！':'Keep your finger down!','みる':'Watch','あそぶ':'Play','おくる':'Send','すすめる':'Recommend','もういちど':'Again','さいしょから':'From the start','LINE・メール・URL':'LINE, e-mail, link','SNSに とうこう':'Post on social media','あと {n}てんで「{t}」！':'{n} more points for "{t}"!','いちばん うえの しょうごう！':'The very top title!','しょうじょう':'Certificate','しょうじょうの がぞうを ほぞん':'Save the certificate','がぞうは、ながく おしても ほぞんできます。':'You can also press and hold the picture to save it.','あそんだ ゲーム {n}／{m}':'Games played: {n}/{m}','ぜんぶの ゲームを あそんだよ！':'You have played every game!','{n}てん':'{n} points','B':'I scored {n} points in "{g}", a game in the picture book "{w}"!\nMy title: {t}.\nHow many can you get?'},
 zh:{'すばやい！':'真快！','ゆびを はなさないでね！':'手指不要离开哦！','みる':'观看','あそぶ':'玩','おくる':'发送','すすめる':'推荐','もういちど':'再来一次','さいしょから':'从头开始','LINE・メール・URL':'LINE・邮件・链接','SNSに とうこう':'发到社交媒体','あと {n}てんで「{t}」！':'再得{n}分就是“{t}”！','いちばん うえの しょうごう！':'最高称号！','しょうじょう':'奖状','しょうじょうの がぞうを ほぞん':'保存奖状图片','がぞうは、ながく おしても ほぞんできます。':'长按图片也可以保存。','あそんだ ゲーム {n}／{m}':'玩过的游戏 {n}／{m}','ぜんぶの ゲームを あそんだよ！':'所有游戏都玩过了！','{n}てん':'{n}分','B':'我在绘本《{w}》的游戏“{g}”里得了{n}分！\n称号是“{t}”。\n你能得几分？'},
 ko:{'すばやい！':'빨라요!','ゆびを はなさないでね！':'손가락을 떼지 마세요!','みる':'보기','あそぶ':'놀기','おくる':'보내기','すすめる':'추천','もういちど':'한 번 더','さいしょから':'처음부터','LINE・メール・URL':'LINE・메일・링크','SNSに とうこう':'SNS에 올리기','あと {n}てんで「{t}」！':'{n}점만 더 얻으면 ‘{t}’!','いちばん うえの しょうごう！':'가장 높은 칭호!','しょうじょう':'상장','しょうじょうの がぞうを ほぞん':'상장 그림 저장','がぞうは、ながく おしても ほぞんできます。':'그림을 길게 눌러도 저장할 수 있어요.','あそんだ ゲーム {n}／{m}':'해 본 게임 {n}／{m}','ぜんぶの ゲームを あそんだよ！':'모든 게임을 해 봤어요!','{n}てん':'{n}점','B':'그림책 ‘{w}’의 게임 ‘{g}’에서 {n}점!\n칭호는 ‘{t}’.\n당신은 몇 점을 얻을까요?'},
 es:{'すばやい！':'¡Rápido!','ゆびを はなさないでね！':'¡No levantes el dedo!','みる':'Ver','あそぶ':'Jugar','おくる':'Enviar','すすめる':'Recomendar','もういちど':'Otra vez','さいしょから':'Desde el inicio','LINE・メール・URL':'LINE, correo, enlace','SNSに とうこう':'Publicar en redes','あと {n}てんで「{t}」！':'¡{n} puntos más para «{t}»!','いちばん うえの しょうごう！':'¡El título más alto!','しょうじょう':'Diploma','しょうじょうの がぞうを ほぞん':'Guardar el diploma','がぞうは、ながく おしても ほぞんできます。':'También puedes guardar la imagen manteniéndola pulsada.','あそんだ ゲーム {n}／{m}':'Juegos jugados: {n}/{m}','ぜんぶの ゲームを あそんだよ！':'¡Has jugado a todos los juegos!','{n}てん':'{n} puntos','B':'¡He hecho {n} puntos en «{g}», un juego del libro «{w}»!\nMi título: {t}.\n¿Cuántos haces tú?'},
 fr:{'すばやい！':'Rapide !','ゆびを はなさないでね！':'Ne lève pas le doigt !','みる':'Voir','あそぶ':'Jouer','おくる':'Envoyer','すすめる':'Conseiller','もういちど':'Encore','さいしょから':'Depuis le début','LINE・メール・URL':'LINE, e-mail, lien','SNSに とうこう':'Publier sur les réseaux','あと {n}てんで「{t}」！':'Encore {n} points pour « {t} » !','いちばん うえの しょうごう！':'Le titre le plus haut !','しょうじょう':'Diplôme','しょうじょうの がぞうを ほぞん':'Enregistrer le diplôme','がぞうは、ながく おしても ほぞんできます。':'Tu peux aussi appuyer longtemps sur l\'image pour l\'enregistrer.','あそんだ ゲーム {n}／{m}':'Jeux essayés : {n}/{m}','ぜんぶの ゲームを あそんだよ！':'Tu as joué à tous les jeux !','{n}てん':'{n} points','B':'{n} points à « {g} », un jeu du livre « {w} » !\nMon titre : {t}.\nEt toi, combien ?'}};
const sl=NK.setLang;NK.setLang=async k=>{await sl(k);const l=NK.lang;if(l!=='ja'&&NK.DIC[l]&&Y[l])Object.assign(NK.DIC[l].D,Y[l])};
/* おとな（漢字入り）の字を登録する */
for(const s of['みる§見る','あそぶ§遊ぶ','おくる§送る','すすめる§薦める','もういちど§もう一度','さいしょから§最初から','SNSに とうこう§SNSに投稿','がぞうは、ながく おしても ほぞんできます。§画像は、長く押しても保存できます。','しょうじょうの がぞうを ほぞん§賞状の画像を保存'])kj(s);
const B1='B§絵本『{w}』のゲーム「{g}」で{n}点！\n称号は「{t}」でした。\nあなたは何点取れますか？';
const bunG=v=>NK.lang==='ja'?B1.slice(2).replace(/\{(\w)\}/g,(m,k)=>v[k]):t(B1,v);
const shizuka=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 紙ふぶき */
const fubuki=(el,n=34)=>{el.querySelectorAll('.fbk').forEach(e=>e.remove());if(shizuka())return;const d=document.createElement('div');d.className='fbk';d.setAttribute('aria-hidden','true');const C=['#e0483a','#f0b83a','#4a9ad8','#6ab04a','#e87aa0','#fff6dc'];for(let i=0;i<n;i++){const e=document.createElement('i');e.style.cssText=`left:${(i*37)%100}%;background:${C[i%6]};animation-delay:${(i%9)*.13}s;animation-duration:${2+(i%5)*.35}s;--x:${(i%7-3)*16}px`;d.append(e)}el.append(d);setTimeout(()=>d.remove(),5200)};
/* 遊んだゲームの数 */
const best=n=>{try{return +localStorage.getItem('eh-best2-'+(NK.BASE+n))||0}catch(e){return 0}};
const kazu=()=>{const S=NK.HM.SH;let n=0,m=0;S.forEach((o,i)=>{if(!o)return;m++;if(best(i)>0)n++});return[n,m]};
/* 賞状：点と称号と猫たちの絵を、1枚の画像にする */
const e0=new Image();let blob=null,url='';e0.src='og.jpg';
const syoujou=async r=>{blob=null;const W=1080,c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=W;
 try{await document.fonts.ready;await e0.decode()}catch(e){}
 const F=NK.font(),ja=NK.lang==='ja',oku=(s,y,max,px,col)=>{g.fillStyle=col;let L=[s];for(;px>24;px-=4){g.font=`500 ${px}px ${F}`;if(g.measureText(s).width<=max)break;if(NK.hw(s)>9&&px<=72){const w=s.includes(' ')?s.split(' '):[...s],j=s.includes(' ')?' ':'';let a='',b='';for(const x of w){if(!b&&g.measureText(a+j+x).width<=max)a=a?a+j+x:x;else b=b?b+j+x:x}if(g.measureText(b).width<=max){L=[a,b];break}}}L.forEach((x,i)=>g.fillText(x,W/2,y+(i-(L.length-1)/2)*px*1.2))};
 g.fillStyle='#fff8e6';g.fillRect(0,0,W,W);g.strokeStyle='#d8a030';g.lineWidth=16;g.strokeRect(30,30,W-60,W-60);g.lineWidth=4;g.strokeRect(54,54,W-108,W-108);
 g.textAlign='center';g.textBaseline='middle';oku(t('しょうじょう§賞状'),140,800,ja?92:76,'#c0392b');oku(r.g,232,880,40,'#2a4a7a');oku(r.t,356,900,88,'#c0392b');oku(t('{n}てん§{n}点',{n:r.n}),510,800,104,'#35241c');
 if(e0.naturalWidth){const k=e0.naturalWidth/1200,h=340;g.save();g.beginPath();g.roundRect(84,600,W-168,h,22);g.clip();g.drawImage(e0,60*k,(630-340*1080/912)*k,1080*k,340*1080/912*k,84,600,912,h);g.restore()}
 oku(NK.t('劇団 猫まみれ')+'　'+NK.t(NK.EP.title),980,860,34,'#35241c');g.textAlign='center';
 return new Promise(ok=>c.toBlob(b=>{blob=b;ok(b)},'image/png'))};
/* 結果の画面：ゲームが終わるたびに呼ばれる */
let R=null;
NK.kekka=({ten,best:bb,d,dan,no})=>{const o=NK.HM.SH[no],tt=s=>NK.t(kj(s)),n=dan.find(q=>q[0]>ten),T=$('gtsugi');T.textContent=n?t('あと {n}てんで「{t}」！§あと{n}点で「{t}」！',{n:n[0]-ten,t:tt(n[1])}):t('いちばん うえの しょうごう！§一番上の称号！');
 const shin=ten>bb;$('gbest').classList.toggle('shin',shin);$('gkekka').classList.remove('deta');void $('gkekka').offsetWidth;$('gkekka').classList.add('deta');if(shin||!n){fubuki($('gkekka'));A.sfx('sparkle')}$('gkekka').scrollTop=0;
 R={n:ten,t:tt(d[1]),g:o?tt(o.G.n):''}};
$('gok').onclick=()=>{A.unlock();NK.card.openForm()};
const nasi=()=>{$('suP').hidden=true;NK.suFile=null};
$('gsu').onclick=async()=>{A.unlock();const r=R;nasi();NK.susume('gkekka',bunG({w:NK.t(NK.EP.title),g:r.g,n:r.n,t:r.t}));const b=await syoujou(r);if(!b||$('susume').hidden)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);$('suI').src=url;$('suI').alt=r.t+' '+r.n;$('suD').href=url;$('suP').hidden=false;try{const f=new File([b],'neko.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))NK.suFile=f}catch(e){}};
$('mS').onclick=()=>{nasi();NK.susume('menu')};
/* 最後の画面 */
new MutationObserver(()=>{const m=$('menu');if(m.hidden||m.dataset.d==='1'){if(m.hidden)m.dataset.d='';return}m.dataset.d='1';const[n,a]=kazu();$('mKazu').textContent=n===a?t('ぜんぶの ゲームを あそんだよ！§全部のゲームを遊んだよ！'):t('あそんだ ゲーム {n}／{m}§遊んだゲーム {n}／{m}',{n,m:a});fubuki(m)}).observe($('menu'),{attributes:true,attributeFilter:['hidden']});
/* もくじ：遊んだゲームに、点を出す */
new MutationObserver(()=>{[...$('mkL').querySelectorAll('.mkg')].forEach((b,i)=>{const n=best(i+1);if(n>0&&!b.dataset.b){b.dataset.b=1;const s=document.createElement('small');s.textContent='★ '+n;b.append(s)}})}).observe($('mkL'),{childList:true});
}
