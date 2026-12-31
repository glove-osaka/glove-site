/* ゲーム『なみのり せんちょう』：下り坂で押して勢いをつけ、上り坂ではなしてジャンプ。空の魚をあつめる */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait,tween}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=2.95,BX=-.95,G=7.2;let Xn,y,vx,vy,ku,on,L,fu,W,W2,kt,hi,tsugi,bs,sora;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const Hh=x=>.80+.40*S(x*1.30)+.13*S(x*.57+1),Dh=x=>.52*Co(x*1.30)+.0741*Co(x*.57+1);
const sakana=c=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,roughness:.35});const b=NK.me(new T.SphereGeometry(.15,18,12),m,g);b.scale.set(1.35,.85,.45);const t=NK.me(new T.ConeGeometry(.11,.16,4),m,g,-.25,0,0,0,0,-PI/2);t.scale.z=.35;NK.me(new T.SphereGeometry(.022,8,6),'#1c1820',g,.11,.03,.062);g.add(NK.glow(c,.75,.35));return g};
const CS=['#ffd257','#ff8a9a','#6ad0f0','#a8e07a'];
/* 魚は、波のてっぺんのすこし先に、弓なりに並ぶ */
const oku=()=>{const o=Math.ceil((tsugi*1.30-PI/2)/(2*PI)),x=(PI/2+o*2*PI)/1.30;for(let i=0;i<4;i++){const u=(i+.5)/4,q=keep(sakana(CS[(o+i)%4]));q.X=x+.30+u*1.7;q.Y=Hh(x)+.50+.38*S(u*PI);NK.B.G.add(q);L.push(q)}tsugi=x+.5};
const oki=k=>{fu.position.set(BX,y-.05,ZZ);fu.rotation.z=kt;k.root.position.set(BX-.33*Co(kt)-.16*S(kt),y-.05+.16*Co(kt)-.33*S(kt),ZZ);k.root.rotation.z=kt};
NK.gameS=()=>({x:Xn,y,vx,vy,ku,D:Dh(Xn+.35),n:L.length});
NK.game=()=>NK.GM({sp:'umi',shot:{x:0,y:1.90,z:2.6,w:4.9,h:4.7,pitch:.13,yaw:0},time:45,music:'funa',guide:'くだりなみで おすと、はやい！\nのぼりなみで はなして、\nそらの さかなを とろう！',
 dan:[[0,'みならい すいふ','なみと、なかよく なろう！'],[30,'げんきな すいふ','いい ジャンプ だったよ！'],[65,'なみのり めいじん','うみの うえを とんでるね！'],[100,'だいせんちょう','あらしも、へっちゃら！'],[135,'でんせつの うみの おう','せかいの はてまで、いけるね！']],
 init(g){Xn=0;y=Hh(0);vx=1.9;vy=0;ku=0;on=0;kt=0;L=[];hi=0;tsugi=2;bs=0;const R=NK.B.ref;R.w.forEach((w,i)=>{if(i)w.g.visible=false});W=NK.B.nami(NK.B.G,ZZ-.12,0,0,1,'#1f8cbc',0);W.g.userData.keep=1;W.f=x=>Hh(Xn+x-BX);W2=NK.B.nami(NK.B.G,ZZ+.75,.30,.07,1.9,'#17709e',0);W2.g.userData.keep=1;W2.f=x=>.34+.09*S((Xn*1.5+x)*1.7)+.04*S((Xn*1.5+x)*2.9);
  fu=keep(new T.Group());{const f=NK.B.fune();f.scale.setScalar(.34);f.position.set(-.04,.0,0);fu.add(f);f.hoage(1)}NK.B.G.add(fu);g.put('hachi',BX,ZZ,.5,1.0,.42);const k=NK.cats.hachi;k.nuke=1;k.blob.visible=false;k.face('happy');oku();oki(k)},
 drag(x,yy,m){on=m===2?0:1},
 key(k){if(k===' '||k==='Enter'||k==='ArrowDown'){on=1;clearTimeout(bs);bs=setTimeout(()=>on=0,220);return true}return false},
 step(dt,g){dt=Math.min(dt,.05);if(g.left<=0)on=0;const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){const gg=G*(on?2.1:1);if(!ku){const d=Dh(Xn),c=1/Math.hypot(1,d);let v=vx/c;v+=-gg*d*c*h*.62;v-=(v-2.2)*.22*h;v=clamp(v,1.5,5.2);vx=v*c;vy=vx*d;const nx=Xn+vx*h,ny=y+vy*h-.5*G*h*h*(on?2.1:.9);Xn=nx;const hh=Hh(nx);if(ny>hh+.0006&&!on&&d>-.1){ku=1;y=ny;vy-=G*.9*h;hi=0}else y=hh}else{vy-=(on?2.1:.9)*G*h;Xn+=vx*h;y+=vy*h;hi=Math.max(hi,y-Hh(Xn));const hh=Hh(Xn);if(y<=hh){y=hh;ku=0;const d=Dh(Xn),c=1/Math.hypot(1,d);vx=clamp((vx+vy*d)*c*c,1.5,5.2);if(hi>.22){NK.audio.sfx('splash');NK.H.burst(BX,y+.1,ZZ+.2,12,['#fff','#c8f0ff'],1.8)}}}}
  const tk=ku?clamp(vy*.13,-.45,.45):Math.atan(Dh(Xn))*.75;kt+=(tk-kt)*Math.min(1,dt*9);const k=NK.cats.hachi;oki(k);k.face(ku?'happy':'normal');
  while(tsugi<Xn+6)oku();L=L.filter(q=>{const x=q.X-Xn+BX;q.position.set(x,q.Y+.04*S(NK.time*3+q.X*3),ZZ);NK.hashi(q,2.8,.4);if(g.left>0&&Math.hypot(x-BX,(q.Y-y-.45)*.85)<.58){const v=g.yoshi(2);g.pop(x,q.Y+.35,ZZ,'+'+v,v>2?'big':'');NK.audio.sfx('ting',g.ren%12);NK.H.burst(x,q.Y,ZZ+.2,6,['#ffe27a','#fff'],1);NK.B.G.remove(q);return false}if(x<-3.2){g.ren=0;NK.B.G.remove(q);return false}return true})},
 end(){on=0}});
}
