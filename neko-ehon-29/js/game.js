/* ゲーム『ふわふわ ききゅう』：おして いる あいだ のぼり、はなすと おりる。ほしを あつめて、かみなりぐもを よける */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=2.5,BX=-.95,Y0=.62,Y1=3.35;let y,vy,on,K,IT,KM,KE,t1,nx,ng,it,ke,hn,no;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const hoshi=big=>{const g=new T.Group(),s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=(i%2?.085:.19)*(big?1.35:1);i?s.lineTo(Co(a)*r,S(a)*r):s.moveTo(Co(a)*r,S(a)*r)}const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1}),NK.mt(big?'#ff8ab0':'#ffd24a',{emissive:big?'#c83a70':'#e09010',emissiveIntensity:.45}));g.add(o);return keep(g)};
/* 下を ながれる まち・木・ふうしゃ */
const shita=i=>{const g=new T.Group(),me=NK.me;if(i%3===0){me(new T.CylinderGeometry(.06,.08,.3,8),'#7a5030',g,0,.15,0);NK.FD.tama(.30,'#5aa85a',1,g).position.y=.5;NK.FD.tama(.20,'#74c070',1,g).position.set(.14,.66,.05)}else if(i%3===1){me(NK.box(.5,.4,.4),['#ffe8d0','#d8ecf4'][i%2],g,0,.2,0);const r=me(new T.ConeGeometry(.42,.34,4),['#e0604a','#4a8ab0'][i%2],g,0,.57,0);r.rotation.y=PI/4}else{me(new T.CylinderGeometry(.14,.22,.62,16),'#fff4e4',g,0,.31,0);NK.FD.tama(.16,'#c8503a',1,g).position.y=.62;const h=g.h=new T.Group();h.position.set(0,.62,.22);for(let k=0;k<4;k++){const p=new T.Group();p.rotation.z=k*PI/2;me(NK.box(.09,.36,.02),'#fff',p,.02,.20,0);h.add(p)}g.add(h)}return keep(g)};
NK.gameS=()=>({y,vy,IT,KM,osu:v=>{on=v}});
const HC2=['#ffe27a','#fff','#8ad0f0'];
NK.game=()=>NK.GM({sp:'sorag',shot:{x:0,y:2.28,z:ZZ,w:4.2,h:4.6,pitch:.03,yaw:0},time:50,music:'sorahe',guide:'おして いる あいだ、ふわっと のぼるよ。\nほしを あつめて、\nかみなりぐもを よけよう！',
 dan:[[0,'みならい パイロット','ちょんちょん おすのが こつ！'],[25,'ふわふわ パイロット','かぜに のって きた！'],[55,'そらの せんちょう','せかいが みえて きた！'],[90,'ききゅう めいじん','くもも みちを あける！'],[130,'でんせつの ぼうけんおう','せかい いっしゅう たっせい！']],
 init(g){y=1.7;vy=0;on=0;IT=[];KM=[];KE=[];t1=0;nx=.3;ng=3.4;it=0;hn=0;no=0;ke=0;K=NK.B.kikyu();K.patch(0,1);K.scale.setScalar(.36);NK.B.G.add(K);for(let i=0;i<5;i++){const q=shita(i);q.position.set(-2.4+i*1.25,0,1.3+.25*(i%2));NK.B.G.add(q);KE.push(q)}for(const[n,x]of[['boss',-.30],['hachi',.30]]){const k=g.put(n,BX+x*.36*1.4,ZZ,0,0,.25);k.nuke=1;k.blob.visible=false;k.fold=0;k.face('happy');k.ox=x*.36*1.4}this.step(0,g)},
 drag(px,py,m,g){on=m<2?1:0},
 key(k,g){if(k===' '||k==='ArrowUp'){on=1;it=.16;return true}return false},
 step(dt,g){dt=Math.min(dt,.05);t1+=dt;if(it>0){it-=dt;if(it<=0)on=0}hn=Math.max(0,hn-dt);const sp=(1.25+Math.min(.6,t1*.014))*(hn>0?.5:1);vy+=((on?1.75:-1.45)-vy)*Math.min(1,dt*4.2);y+=vy*dt;if(y<Y0){y=Y0;vy=Math.max(0,vy)}if(y>Y1){y=Y1;vy=Math.min(0,vy)}K.position.set(BX,y-.55,ZZ);K.rotation.z=-.05*clamp(vy,-1.5,1.5);K.hi(on?1:.35);for(const n of['boss','hachi']){const k=NK.cats[n];k.root.position.set(BX+k.ox,y-.55+.045,ZZ)}
  for(const q of KE){q.position.x-=sp*.55*dt;if(q.position.x<-3.1)q.position.x+=6.25;if(q.h)q.h.rotation.z-=dt*1.5;NK.hashi(q,2.3,.6)}
  nx-=dt*sp;if(nx<=0){/* ほしの ならび：なみの かたち・まっすぐ・やま */const n=4+Math.floor(rnd(3)),b=rnd(.9,2.7),f=Math.floor(rnd(3));for(let i=0;i<n;i++){const big=i===n-1&&no%3===2,o=hoshi(big),yy=clamp(f===0?b+.55*S(i*1.1):f===1?b:b+(i-n/2)*.28,1.0,3.5);o.position.set(2.6+i*.50,yy,ZZ);o.big=big;o.scale.setScalar(1);NK.B.G.add(o);IT.push(o)}no++;nx=2.9+n*.28}
  ng-=dt*sp;if(ng<=0){const k=NK.B.kamigumo(.80);k.position.set(2.7,0,ZZ-.05);k.y0=rnd(.9,3.1);k.ph=rnd(6);NK.B.G.add(k);KM.push(k);ng=rnd(2.6,3.8)-Math.min(.9,t1*.02)}
  const mv=(o)=>{o.position.x-=sp*dt;NK.hashi(o,2.0,.5)};
  IT=IT.filter(o=>{mv(o);o.rotation.y=.6*S(t1*3+o.position.x);if(Math.hypot(o.position.x-BX,(o.position.y-(y+.45))*.72)<.46){const v=g.yoshi(o.big?5:1);g.pop(o.position.x,o.position.y+.3,ZZ,'+'+v,v>1?'big':'');NK.H.burst(o.position.x,o.position.y,ZZ,o.big?20:8,HC2,o.big?1.9:1.1);NK.B.G.remove(o);return false}if(o.position.x<-2.55){NK.B.G.remove(o);return false}return true});
  KM=KM.filter(k=>{k.position.x-=sp*dt;k.position.y=k.y0+.28*S(t1*1.2+k.ph);NK.hashi(k,2.0,.5);k.k.visible=S(t1*7+k.ph)>-.2;if(!hn&&Math.hypot(k.position.x-BX,(k.position.y-(y+.42))*.80)<.56){hn=1.5;g.ren=0;ke++;NK.audio.sfx('zap');NK.H.burst(BX,y+.6,ZZ+.3,14,['#fff08a','#fff'],1.6);if(ke<5)K.patch(ke%5,1);for(const n of['boss','hachi'])NK.cats[n].face('shock');NK.wait(1.1).then(()=>{for(const n of['boss','hachi'])NK.cats[n].face('happy')})}if(k.position.x<-2.55){NK.B.G.remove(k);return false}return true})},
 end(){}});
}
