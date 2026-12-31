/* ゲーム『てぶくろ キャッチ』：手ぶくろを左右に動かして、ふってくる動物を うけとめる */
'use strict';
{
const T=THREE,{clamp,rnd,mix,tween}=NK,S=Math.sin,PI=Math.PI,ZZ=3.1;let te,tx,L,cd,n,kori;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const IR=[['#6ab04a','#f0ffd0','kaeru'],['#a8a8b4','#f4b8c0','mimi'],['#fffaf4','#f4a8b8','usa'],['#e08a3a','#fff4e0','san'],['#6a4a34','#e8c8a0','mimi'],['#f0e0c0','#5a4030','san']];
/* ころころした動物 */
const doubutsu=i=>{const[a,b,k]=IR[i],g=new T.Group(),F=NK.FD,m=NK.mt(a,{roughness:1}),w=NK.mt(b,{roughness:1});F.tama(.21,m,.95,g);const u=F.tama(.11,w,.8,g);u.position.set(0,-.05,.13);for(const e of[-1,1]){F.tama(.026,'#1c1616',1.1,g).position.set(e*.075,.05,.19);if(k==='kaeru')F.tama(.07,m,1,g).position.set(e*.11,.19,.05);if(k==='mimi')F.tama(.075,m,1,g).position.set(e*.15,.17,0);if(k==='usa'){const q=F.tama(.055,m,2.6,g);q.position.set(e*.08,.30,0)}if(k==='san'){const q=NK.me(new T.ConeGeometry(.07,.16,4),m,g,e*.12,.23,0);q.scale.z=.6}}F.tama(.022,'#3a2420',.8,g).position.set(0,-.01,.235);return keep(g)};
const tsurara=()=>{const m=new T.MeshStandardMaterial({color:'#a8d8ff',roughness:.08,transparent:true,opacity:.88,envMap:NK.env,emissive:'#4a90d8',emissiveIntensity:.35}),g=new T.Group();NK.me(new T.ConeGeometry(.12,.55,8),m,g,0,0,0,PI);NK.me(new T.ConeGeometry(.07,.36,8),m,g,.12,.08,0,PI);return keep(g)};
NK.gameS=()=>({L,x:te.position.x});
NK.game=()=>NK.GM({sp:'kaeri',shot:{x:0,y:1.75,z:2.7,w:4.7,h:4.7,pitch:.14,yaw:0},time:45,music:'yukibare',guide:'てぶくろを うごかして、\nふってくる どうぶつを\nうけとめよう！ つららは よけてね。',
 dan:[[0,'てぶくろ みならい','ふんわり うけとめよう！'],[45,'ふかふか てぶくろ','あったかいね！'],[90,'もりの にんきもの','みんな、おおよろこび！'],[130,'キャッチ めいじん','ひとりも おとさない！'],[165,'でんせつの まほうの てぶくろ','もりじゅうが はいっちゃうね！']],
 init(g){L=[];cd=.4;n=0;kori=0;tx=0;NK.B.ref.to.forEach(o=>o.tomosu(1));NK.B.light(NK.B.LT.atataka,.5);te=keep(new T.Group());const t=NK.B.tebu();t.scale.setScalar(.38);te.add(t);te.t=t;te.position.set(0,.42,ZZ);NK.B.G.add(te);g.put('saba',-1.95,2.45,.4,0,.72);g.put('hachi',1.95,2.45,-.4,0,.66);['saba','hachi'].forEach(k=>NK.cats[k].face('happy'))},
 drag(x,y,m,g){if(m===2)return;const a=NK.project(new T.Vector3(-1,.8,ZZ)).x,b=NK.project(new T.Vector3(1,.8,ZZ)).x;tx=clamp((x-(a+b)/2)/((b-a)/2),-1.75,1.75)},
 key(k){if(k==='ArrowLeft'){tx=Math.max(-1.75,tx-.45);return true}if(k==='ArrowRight'){tx=Math.min(1.75,tx+.45);return true}return false},
 step(dt,g){dt=Math.min(dt,.05);kori=Math.max(0,kori-dt);const p=te.position,o=p.x;p.x+=clamp((tx-p.x)*Math.min(1,dt*11),-5.5*dt,5.5*dt)*(kori>0?.25:1);te.rotation.z+=(clamp((o-p.x)/Math.max(dt,.001)*.05,-.22,.22)-te.rotation.z)*Math.min(1,dt*9);const q=1+.10*Math.max(0,S(Math.min(1,(te.pu=Math.max(0,(te.pu||0)-dt*3.2)))*PI));te.scale.set(q,2-q,q);
  cd-=dt;if(cd<=0&&g.left>1.6){const r=Math.random(),k=n>5&&r<.17?2:r>.90?1:0,m=k===2?tsurara():k===1?keep(NK.B.hane(.95)):doubutsu(n%IR.length);m.k=k;m.vx=0;m.position.set(clamp((L.length?L[L.length-1].position.x:0)+rnd(-1.7,1.7),-1.7,1.7),4.3,ZZ);m.v=(k===2?1.75:1.25)+Math.min(.75,n*.014);m.ph=rnd(6);m.s0=m.scale.x;m.scale.setScalar(.01);NK.B.G.add(m);L.push(m);n++;cd=Math.max(.62,1.12-n*.010)}
  L=L.filter(m=>{const y0=m.position.y;m.position.y-=m.v*dt;m.ph+=dt;if(m.k!==2)m.rotation.z=.25*S(m.ph*3);m.scale.setScalar(m.s0*Math.min(1,(4.3-m.position.y)*4+.05));if(y0>.95&&m.position.y<=.95&&Math.abs(m.position.x-p.x)<.62){if(m.k===2){g.ren=0;kori=1.1;NK.audio.sfx('snap');NK.H.burst(p.x,1.1,ZZ+.2,14,['#a8d8ff','#fff'],1.8);['saba','hachi'].forEach(c=>NK.cats[c].face('shock'));NK.wait(.8).then(()=>['saba','hachi'].forEach(c=>NK.cats[c].face('happy')))}else{const v=g.yoshi(m.k===1?6:3);te.pu=1;g.pop(p.x,1.6,ZZ,'+'+v,v>4?'big':'');NK.audio.sfx('mochi');NK.H.burst(p.x,1.1,ZZ+.2,10,['#ffe27a','#fff'],1.5)}NK.B.G.remove(m);return false}if(m.position.y<.16){if(m.k!==2)g.ren=0;NK.audio.sfx(m.k===2?'snap':'snow');NK.H.burst(m.position.x,.2,ZZ+.1,8,['#fff','#d8e8ff'],1.3);NK.B.G.remove(m);return false}return true})},
 end(){L.forEach(m=>NK.B.G.remove(m));L=[]}});
}
