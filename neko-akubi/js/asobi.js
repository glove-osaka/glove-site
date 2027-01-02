/* 最後のゲーム：30秒の はや押し */
'use strict';
{
const $=i=>document.getElementById(i),X=NK.story;
X.asobi=async()=>{const H=X.H,J=H.J(),A=NK.audio,wait=NK.wait;await H.fade(true,.35);H.reset();X.scene='asobi';const C=await H.ba(J.asobiBa,()=>H.trio(J.asobiNeko)),e=C.kijitora;
 const box=$('asobi');let ten=0,nokori=30,ugoku=false,mon=null,ima=0,ren=0;const run=NK.run(),O=X.ASOBI();
 const kaku=()=>{$('at1').textContent=NK.t('のこり {n}秒',{n:Math.ceil(nokori)});$('at2').textContent=NK.t('{n}てん',{n:ten})};
 const dasu=()=>{mon=O(ten);$('ao').className=mon.masu?'masu':'';if(mon.h)$('aq').innerHTML=mon.h;else $('aq').textContent=mon.q;$('as').textContent=mon.s||'';$('as').hidden=!mon.s;const L=mon.o.map((s,i)=>[s,i===0]).sort(()=>Math.random()-.5);if(mon.narabi)L.sort((a,b)=>mon.narabi.indexOf(a[0])-mon.narabi.indexOf(b[0]));$('ao').replaceChildren(...L.map(([s,ok])=>{const b=document.createElement('button');b.type='button';b.textContent=s;if(ok)b.dataset.ok=1;b.onclick=()=>osu(b,ok);return b}))};
 const osu=(b,ok)=>{if(!ugoku||ima>0)return;A.unlock();b.className=ok?'maru':'batsu';ima=ok?.16:.6;if(ok){ten++;ren++;A.sfx('find');if(ten%5===0){for(const c in C){C[c].face('happy');C[c].hopUp(.24,.4)}A.sfx('chime')}}else{ren=0;if(!J.hikanai)ten=Math.max(0,ten-1);A.sfx('boing');e.face('shock');e.hopUp(.2,.3);wait(.9).then(()=>run===NK.run()&&e.face('normal'));for(const q of $('ao').children)if(q.dataset.ok)q.className='maru'}kaku()};
 box.hidden=false;$('amon').hidden=true;kaku();$('ax').onclick=()=>{X.kyoshitsu().then(()=>X.menu())};$('acard').hidden=false;await new Promise(r=>{$('ahaj').onclick=()=>run===NK.run()&&r()});$('acard').hidden=true;$('amon').hidden=false;dasu();A.sfx('whistle');ugoku=true;
 await NK.until(dt=>{nokori=Math.max(0,nokori-dt);if(ima>0){ima-=dt;if(ima<=0)dasu()}const s=Math.ceil(nokori);if(box.dataset.s!=s){box.dataset.s=s;kaku();if(s<=5&&s>0)A.sfx('tick',5-s)}return nokori<=0});
 ugoku=false;$('amon').hidden=true;A.sfx('bigbell');for(const c in C){C[c].face('happy');C[c].hopUp(.3,.45)}await wait(1.2);box.hidden=true;const best=X.best();if(ten>best)X.kiroku(ten);const na=J.dan.find(d=>ten>=d[0])[1];
 $('od').textContent=NK.t(na);$('ot').textContent=NK.t('{n}てん',{n:ten});$('ob').textContent=ten>best?NK.t('いちばん良い記録です！'):NK.t('いちばん良い記録は {n}てん',{n:best});$('ok').onclick=()=>NK.kyoyu({e:{u:NK.t(J.game),h:NK.t(na),l:[NK.t('{n}てん',{n:ten})]},t:NK.t(J.title),u:NK.CONFIG.PAGE_URL,r:NK.t(J.jiman,{a:NK.t(na),n:ten})});$('om').onclick=()=>X.asobi();$('oa').onclick=()=>{X.kyoshitsu().then(()=>X.menu())};$('owari').hidden=false;A.sfx('chime')};
}
