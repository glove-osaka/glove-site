/* ゲーム『かいがら みちしるべ』：光った順番をおぼえて、貝がらを押す */
'use strict';
{
const T=THREE,{clamp,wait}=NK,S=Math.sin,CO=[['#f7a9c0','#fff0f4'],['#ffd257','#fff6d8'],['#7fd4c4','#e8fbf4'],['#c8a4f0','#f6ecff'],['#ff9a7a','#ffe8dc']],PS=[[-1.75,1.55],[-.95,2.75],[0,1.35],[.95,2.75],[1.75,1.55]],ZZ=3.0,TN=[0,2,4,6,7];let L,seq,md,tm,ix,len,N;
const hikaru=(i,v=1)=>{const o=L[i];o.k=v;NK.audio.sfx('ting',TN[i]);NK.audio.sfx('koto',[0,2,4,5,7][i])};
const atara=()=>{let p=-1;seq=[];for(let i=0;i<len;i++){let q;do q=Math.floor(Math.random()*5);while(q===p);seq.push(q);p=q}md='mise';tm=.7;ix=0};
const osu=(i,g)=>{if(md!=='osu')return;hikaru(i);if(i===seq[ix]){ix++;const v=g.yoshi(1);g.pop(PS[i][0],PS[i][1]+.45,ZZ,'+'+v,v>1?'big':'');if(ix>=len){g.ten+=len;g.pop(0,3.5,ZZ,NK.t('せいかい！')+' +'+len,'big');NK.audio.sfx('find');N.forEach((n,j)=>wait(j*.05).then(()=>NK.cats[n].hopUp(.35,.35)));len=Math.min(7,len+1);md='yasumi';tm=.8}}else{g.ren=0;NK.audio.sfx('gon');NK.cam.shake=.3;g.pop(PS[i][0],PS[i][1]+.45,ZZ,NK.t('おしい！'),'bad');len=Math.max(2,len-1);md='yasumi';tm=1.0;N.forEach(n=>NK.cats[n].face('shock'));wait(.8).then(()=>N.forEach(n=>NK.cats[n].face('happy')))}};
NK.gameS=()=>({md,next:seq&&seq[ix],PS,ZZ});
NK.game=()=>NK.GM({sp:'ryugu',shot:{x:0,y:1.85,z:2.4,w:5.4,h:5.0,pitch:.14,yaw:0},time:50,music:'hatsu',guide:'かいがらが ひかる じゅんばんを\nおぼえて、おなじ じゅんばんに\nさわってね。',
 dan:[[0,'みちしるべ みならい','ゆっくり おぼえれば、だいじょうぶ。'],[18,'かいがら ひろい','くらげたちが、てを たたいて います。'],[38,'うみの あんないにん','まいごに なっても、もう あんしん！'],[62,'りゅうぐうの ものしり','おとひめさまも、びっくり！'],[90,'でんせつの みちしるべねこ','うみじゅうの かいが、ひかりました。']],
 init(g){L=PS.map(([x,y],i)=>{const o=NK.B.kai(...CO[i],0);o.scale.setScalar(1.75);o.position.set(x,y,ZZ);o.k=0;NK.B.G.add(o);return o});N=['siam','koge','chashiro','hai','mike','chatora'];N.forEach((n,i)=>g.put(n,(i-2.5)*.96,i%2?1.75:2.05,0,0,n==='chashiro'?.6:.68).face('happy'));len=2;seq=null;md='yasumi';tm=.4},
 drag(x,y,m,g){if(m!==0||g.left<=0)return;let b=-1,d=70;PS.forEach(([a,c],i)=>{const p=NK.project(new T.Vector3(a,c,ZZ)),e=Math.hypot(p.x-x,p.y-y);if(e<d){d=e;b=i}});if(b>=0)osu(b,g)},
 key(k,g){const i='12345'.indexOf(k);if(i<0)return false;osu(i,g);return true},
 step(dt,g){tm-=dt;if(md==='yasumi'&&tm<=0)atara();else if(md==='mise'&&tm<=0){if(ix<len){hikaru(seq[ix]);ix++;tm=Math.max(.36,.60-.03*len)}else{md='osu';ix=0}}L.forEach((o,i)=>{o.k*=Math.exp(-(md==='mise'?4.5:6)*dt);o.tomosu(.06+1.0*o.k+(md==='osu'?.10+.06*S(NK.time*5+i):0));o.scale.setScalar(1.75*(1+.22*o.k));o.rotation.z=.06*S(NK.time*1.6+i)})},
 end(){L.forEach(o=>o.visible=false);N.forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.4,.4)})}});
}
