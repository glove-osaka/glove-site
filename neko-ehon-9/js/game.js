/* ゲーム『けいと ころころ』：見本と同じ色の毛糸玉をさわって、布を織る */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait}=NK,F=NK.FD,mt=NK.mt,S=Math.sin,ZZ=3.25,CO=['#e8604a','#f2c14a','#5a9ad8','#6fb56a','#a07ad0'];let L,pool,sp,N,mih,mi,cnt,nuno,tot;
const kaeru=()=>{let q;do q=Math.floor(Math.random()*5);while(q===mi);mi=q;cnt=0;mih.children.forEach((o,i)=>o.visible=i===mi);mih.k=1;NK.audio.sfx('koto',mi*2)};
NK.gameS=()=>({L,mi});
NK.game=()=>NK.GM({sp:'yaneura',shot:{x:0,y:1.85,z:2.4,w:5.4,h:5.0,pitch:.14,yaw:0},time:40,music:'sora',guide:'うえの けいとと、おなじ いろの\nけいとだまを さわってね！\nいろは、とちゅうで かわるよ。',
 dan:[[0,'はたおり みならい','ひと いと ずつで、だいじょうぶ。'],[18,'けいと あつめ','いい いろの ぬのが、できて きたよ。'],[38,'はたおり しょくにん','とんとん、からり！ めいじんの おと。'],[62,'にじいろの おりて','まちじゅうが、カラフルに！'],[90,'でんせつの はたおりねこ','せかいじゅうを、あたためました。']],
 init(g){L=[];pool=CO.map(()=>[]);sp=.2;tot=0;mi=-1;mih=new T.Group();CO.forEach(c=>mih.add(NK.SK.keito(c,.36)));mih.position.set(0,4.0,2.6);NK.B.G.add(mih);nuno=NK.B.hata(CO);nuno.position.set(0,0,1.35);nuno.scale.setScalar(1.15);NK.B.G.add(nuno);[mih,nuno].forEach(o=>o.traverse(q=>q.userData.keep=1));N=['hachi','shiro','mike','kuro'];N.forEach((n,i)=>g.put(n,[-2.15,-1.35,1.35,2.15][i],[1.95,1.75,1.75,1.95][i],0,0,.70).face('happy'));kaeru()},
 drag(x,y,m,g){if(m!==0||g.left<=0)return;const A=NK.audio;let q=null,d=1;for(const o of L){const p=NK.project(o.position),e=Math.hypot(p.x-x,p.y-y)/46;if(e<d){d=e;q=o}}if(!q)return;const p=q.position;L.splice(L.indexOf(q),1);q.visible=false;pool[q.c].push(q);if(q.c===mi){const v=g.yoshi(1);tot++;cnt++;g.pop(p.x,p.y+.3,ZZ,'+'+v,v>1?'big':'');A.sfx('clack');NK.H.burst(p.x,p.y,ZZ+.2,8,[CO[q.c],'#fff']);nuno.ori((tot%16)/16);nuno.hi(tot%2);if(tot%16===0){g.ten+=5;g.pop(0,2.6,ZZ,NK.t('ぬのが できた！')+' +5','big');A.sfx('find');N.forEach((n,i)=>wait(i*.05).then(()=>NK.cats[n].hopUp(.35,.35)))}if(cnt>=5)kaeru()}else{g.ren=0;g.ten=Math.max(0,g.ten-1);A.sfx('gon');NK.cam.shake=.25;g.pop(p.x,p.y+.3,ZZ,NK.t('いろが ちがうよ！'),'bad')}},
 key(){return false},
 step(dt,g){const tt=1-g.left/g.time;mih.rotation.y+=dt*1.2;mih.k*=Math.exp(-3*dt);mih.scale.setScalar(1+.5*mih.k);sp-=dt;if(sp<=0&&g.left>1.4){const r=Math.floor(rnd(3)),c=Math.random()<.42?mi:Math.floor(rnd(5)),o=pool[c].pop()||NK.SK.keito(CO[c],.27);o.traverse(q=>q.userData.keep=1);o.c=c;o.r=r;o.dir=r%2?-1:1;o.visible=true;o.v=mix(1.15,2.0,tt)*rnd(.92,1.1);o.y0=[.75,1.75,2.75][r];o.ph=rnd(6);o.position.set(-o.dir*3.0,o.y0,ZZ);NK.B.G.add(o);L.push(o);sp=mix(.50,.27,tt)*rnd(.8,1.2)}
  L=L.filter(o=>{o.position.x+=o.dir*o.v*dt;o.position.y=o.y0+.10*Math.abs(S(NK.time*4+o.ph));o.rotation.z-=o.dir*o.v*dt*2.6;if(Math.abs(o.position.x)>3.05){o.visible=false;pool[o.c].push(o);return false}return true})},
 end(){L.forEach(o=>o.visible=false);mih.visible=false;nuno.ori(1);N.forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.4,.4)})}});
}
