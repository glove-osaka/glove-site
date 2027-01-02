/* 最後のゲーム『いそげ！ 手紙くばり』 手紙を、担当の先生へ渡す。60秒 */
'use strict';
{
const $=i=>document.getElementById(i),X=NK.story;
const KA=[['hachi','社会'],['mike','国語'],['kijitora','理科'],['shiro','算数'],['chatora','その他'],['kuro','英語']];
/* [だれから, 手紙] */
const Q={
shiro:[['小学2年生','九九の 7の段で、いつも かんでしまいます'],['小学6年生','円の面積は、どうやって 出すの？'],['小学6年生','分数の わり算が、わかりません'],['中学1年生','マイナス×マイナスは、なぜ プラス？'],['高校2年生','対数って、なにに 使うの？'],['大学1年生','行列の 計算で、目がまわります'],['買い物中の人','3割引きの、さらに 2割引きって いくら？']],
mike:[['小学1年生','ひらがなの「あ」が、うまく 書けません'],['小学5年生','「は」と「が」は、どう ちがうの？'],['小学6年生','読書感想文が、1行も 書けません'],['中学2年生','枕草子の「をかし」って、なに？'],['高校1年生','古文の「けり」が、わかりません'],['大学4年生','夏目漱石の 卒業論文を 書いています'],['ご近所の人','俳句の 季語を、教えてください']],
hachi:[['小学4年生','都道府県の 名前が、おぼえられません'],['小学6年生','卑弥呼って、どんな人？'],['中学2年生','江戸幕府は、なぜ 長く つづいたの？'],['中学3年生','選挙は、なぜ 大切なの？'],['高校2年生','フランス革命は、なぜ 起きたの？'],['大学1年生','憲法の 授業が、むずかしいです'],['旅行中の人','国宝は、だれが 決めるの？']],
kijitora:[['小学3年生','さなぎの 中は、どうなっているの？'],['小学6年生','月の形は、なぜ 変わるの？'],['中学2年生','電流と 電圧は、どう ちがうの？'],['中学3年生','イオンって、なに？'],['高校1年生','遺伝子って、どんな しくみ？'],['大学2年生','量子力学で、ねむれません'],['散歩中の人','虹は、どうして できるの？']],
kuro:[['小学5年生','アルファベットの bとdを、まちがえます'],['小学6年生','「サンキュー」の つづりは？'],['中学1年生','ひとりの時に付く sって、なに？'],['中学2年生','過去形が、おぼえられません'],['高校1年生','関係代名詞で、まいごです'],['大学3年生','英語の 論文が、読めません'],['空港にいる人','外国で、英語で 道を 聞きたいです']],
chatora:[['小学1年生','きゅうしょくの おかわりは、できますか'],['小学4年生','地震の時は、どこに かくれるの？'],['中学1年生','マット運動の 前転が、こわいです'],['中学2年生','合唱で、高い声が 出ません'],['高校2年生','卵焼きが、いつも こげます'],['大学1年生','はじめての ひとり暮らしです'],['社会人1年生','名刺の 渡し方を、教えてください']]};
/* まちがえて渡した時の、珍回答 */
const CH={shiro:['まず、机を\nまっすぐに しましょう','答えは、3.14です。\n……たぶん','その字、\n1ミリ ずれています'],mike:['うう……\n涙で、読めません','いい お手紙……\n（答えは、わかりません）','続きが、\n気になります！'],hachi:['それは 大昔、\n恐竜の ころに……','話せば 長くなるが、\nよいか？','3時間ほど、\nもらえるか'],kijitora:['し、知らん！\n……けど、調べる！','気合いや！！','わからん！\n（いばっています）'],kuro:['オー、イエス。\n……ブルー','アイ・アム・\nくろねこ','その質問、\nかっこいいね'],chatora:['おなかが\nすいてるんだね','とりあえず、\n牛乳を どうぞ','ぼくの 給食、\n半分 あげるね']};
const DAN=[[18,'伝説の 郵便ねこ'],[13,'手紙くばり名人'],[8,'手紙くばり係'],[4,'手紙くばり見習い'],[0,'手紙で ひるね係']];
X.game=async()=>{const H=X.H,U=NK.ui,A=NK.audio,wait=NK.wait;await H.fade(true,.35);H.reset();X.scene='game';await H.ba('kaidan',()=>{const c=H.oku(['hachi','mike','chatora'],['shiro','kijitora','kuro']);if(!H.yoko())for(const k in c){/* 札が足もとに入るよう、少し上げる */const q=c[k];q.root.position.y=q.hy=q.gy=q.hy+(q.ura?.95:.24)}},.4);
 const C=NK.cats,box=$('game'),fu=$('gfu');fu.replaceChildren();const B={};box.hidden=false;let ten=0,nokori=60,tome=true,ima=null,ok=false;const hk={};
 for(const[k,t]of KA){const b=document.createElement('button');b.type='button';const s=document.createElement('span'),m=document.createElement('small');s.textContent=NK.t(t);m.textContent=NK.t(X.NEKO[k][0]);b.append(s,m);b.onclick=()=>watasu(k);fu.append(b);B[k]=b}
 const oki=()=>{for(const k in B){const c=C[k],p=NK.project(new THREE.Vector3(c.hx,c.hy,c.root.position.z));B[k].style.transform=`translate(${p.x}px,${p.y+4}px) translateX(-50%)`}};NK.each(()=>{oki()});oki();
 for(const[k]of KA)U.pick({pos:()=>C[k].headPos(-.35),r:C[k].hs*.75,min:44,on:()=>watasu(k)});
 const kaku=()=>{$('gt').textContent=NK.t('のこり {n}秒',{n:Math.ceil(nokori)});$('gs').textContent=NK.t('{n}通',{n:ten})};kaku();
 $('gd').textContent=NK.t('手紙くばり');$('gq').textContent=NK.t('手紙を 読んで、\n担当の 先生を 押してください');$('gcard').className='';$('gx').onclick=()=>{X.kyoshitsu().then(()=>X.menu())};$('ghaj').hidden=false;const run=NK.run();await new Promise(r=>{$('ghaj').onclick=()=>run===NK.run()&&r()});$('ghaj').hidden=true;A.sfx('whistle');
 let yama=[];const hiku=()=>{if(!yama.length){for(const k in Q)Q[k].forEach(q=>yama.push([k,...q]));for(let i=yama.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[yama[i],yama[j]]=[yama[j],yama[i]]}}let q=yama.pop();if(ima&&q[0]===ima[0]&&yama.length){const r=yama.findIndex(z=>z[0]!==ima[0]);if(r>=0){const z=yama[r];yama[r]=q;q=z}}ima=q;$('gd').textContent=NK.t('{n}より',{n:NK.t(q[1])});$('gq').textContent=NK.t(q[2]);$('gq').dataset.k=q[0];const c=$('gcard');c.className='';void c.offsetWidth;c.className='de';A.sfx('paper');ok=true;tome=false};
 const watasu=async k=>{if(!ok||box.hidden)return;ok=false;const c=C[k];if(k===ima[0]){ten++;kaku();A.sfx('find');c.face('happy');c.hopUp(.16,.3);const p=c.headPos(0);NK.F.spark(p.x,p.y,p.z+.5,12,{sp:1.8,g:2,life:.8});$('gcard').className='yo';await wait(.38);c.face('normal');if(nokori>0)hiku()}
  else{tome=true;A.sfx('boing');c.face('shock');const L=CH[k],n=hk[k]=((hk[k]??-1)+1)%L.length,y=0;B[ima[0]].classList.add('koko');$('gcard').className='ng';/* 珍回答は、手紙のカードの中に出す（札や顔にかからない） */$('gd').textContent=NK.t(X.NEKO[k][0]);$('gq').textContent='「'.slice(0,NK.gaikoku()?0:1)+NK.t(L[n])+'」'.slice(0,NK.gaikoku()?0:1);c.hopUp(.14,.3);A.sfx('meow',X.NEKO[k][1],.3);await wait(2.1);U.hush();B[ima[0]].classList.remove('koko');c.face('normal');hiku()}};
 hiku();await NK.until(dt=>{if(!tome){nokori=Math.max(0,nokori-dt);const t=Math.ceil(nokori);if($('gt').dataset.t!=t){$('gt').dataset.t=t;kaku();if(t<=5&&t>0)A.sfx('tick',5-t)}}return nokori<=0});
 ok=false;A.sfx('bigbell');for(const k in C)C[k].face('happy');await wait(1);box.hidden=true;U.hush();let best=0;try{best=+localStorage.getItem('ns-best')||0;if(ten>best)localStorage.setItem('ns-best',ten)}catch(e){}
 const na=DAN.find(d=>ten>=d[0])[1];$('od').textContent=NK.t(na);$('ot').textContent=ten;$('ob').textContent=ten>best?NK.t('いちばん良い記録です！'):NK.t('いちばん良い記録は {n}通',{n:best});$('ok').onclick=()=>NK.kyoyu({e:{u:NK.t('いそげ！ 手紙くばり'),h:NK.t(na),l:[NK.t('{n}通 とどけました！',{n:ten})]},t:NK.t('私立六猫学園'),u:NK.CONFIG.PAGE_URL,r:NK.t('わたしは「{a}」だった！\n60秒で、{n}通の手紙を 先生に届けました。\nあなたは、何通 届けられますか？\n『私立六猫学園』',{a:NK.t(na).replace(NK.gaikoku()?'':' ',''),n:ten})});$('om').onclick=()=>X.game();$('oa').onclick=()=>{X.kyoshitsu().then(()=>X.menu())};$('owari').hidden=false;A.sfx('chime')};
X.Q=Q;
}
