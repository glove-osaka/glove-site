/* ゲーム『ゆめの しゃぼんだま』：黒い夢の玉をわって、きいろい「いい夢」は残す */
'use strict';
{
const T=THREE,{clamp,rnd,mix,wait}=NK,F=NK.FD,mt=NK.mt,S=Math.sin,ZZ=3.0;let L,pool,sp,N;
const kao=(g,c,e,y)=>{for(const q of[-1,1]){const o=F.tama(.045,mt(c,{emissive:e,emissiveIntensity:.8}),y,g);o.position.set(q*.13,.05,.36);if(y<1)o.rotation.z=q*-.5}};
const mk=k=>{const g=new T.Group(),r=k==='kin'?.44:.38,m=new T.MeshStandardMaterial({color:{kuro:'#3a2f5a',mura:'#7a4ab0',kin:'#ffe27a'}[k],roughness:.12,transparent:true,opacity:k==='kin'?.55:.85,emissive:k==='kin'?'#ffb020':'#000',emissiveIntensity:.3}),o=new T.Mesh(new T.SphereGeometry(r,24,18),m);g.add(o);if(k==='kin'){for(const q of[-1,1]){const s=NK.me(new T.TorusGeometry(.055,.014,6,14,Math.PI),'#8a5a1a',g,q*.14,.03,r-.02);}g.add(NK.glow('#ffe27a',1.3,.4))}else kao(g,'#ff9a8a','#ff5a5a',.6);const w=new T.Mesh(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.8}));w.position.set(-r*.4,r*.45,r*.75);g.add(w);g.traverse(q=>q.userData.keep=1);return g};
NK.gameS=()=>L;
NK.game=()=>NK.GM({sp:'yume',shot:{x:0,y:2.0,z:2.4,w:5.4,h:5.1,pitch:.10,yaw:0},time:40,music:'sora',guide:'くろい ゆめを さわって、\nぱちんと わってね。\nきいろい いい ゆめは、わらないで！',
 dan:[[0,'ゆめの みならい','いい ゆめ、みられそうだね。'],[20,'しゃぼんだま はかせ','りゅうの いびきが、きこえるよ。'],[42,'ゆめの おまわりさん','こわい ゆめが、にげて いきます！'],[66,'ねむりの まもりがみ','まちじゅうが、すやすや。'],[92,'でんせつの ゆめまもりねこ','ひゃくねんぶん、いい ゆめを ありがとう！']],
 init(g){L=[];pool={};sp=.3;const r=NK.B.ref.ryu;r.position.set(0,0,1.5);r.rotation.y=0;r.me9(1);r.nemu=1;r.mabataki=false;N=['hachi','chashiro','mike','shiro'];N.forEach((n,i)=>g.put(n,[-2.1,-1.15,1.25,2.1][i],2.5,0,0,n==='chashiro'?.52:.70).face('happy'))},
 drag(x,y,m,g){if(m!==0||g.left<=0)return;const A=NK.audio;let q=null,d=1;for(const o of L){const p=NK.project(o.position),r=NK.project(o.position.clone().add(new T.Vector3(.5,0,0))),e=Math.hypot(p.x-x,p.y-y)/Math.max(34,Math.abs(r.x-p.x)*1.15);if(e<d){d=e;q=o}}if(!q)return;const p=q.position;L.splice(L.indexOf(q),1);q.visible=false;pool[q.kd].push(q);if(q.kd==='kin'){g.ren=0;g.ten=Math.max(0,g.ten-3);A.sfx('gon');NK.cam.shake=.3;g.pop(p.x,p.y,ZZ,NK.t('あっ、いい ゆめ！'),'bad')}else{const v=g.yoshi(q.kd==='mura'?3:1);g.pop(p.x,p.y,ZZ,'+'+v,v>1?'big':'');A.sfx('pop');NK.H.burst(p.x,p.y,ZZ+.2,8,['#ffc4d8','#bfe8f8','#ffe6a8','#fff']);if(g.ren%6===0)N.forEach((n,i)=>wait(i*.05).then(()=>NK.cats[n].hopUp(.35,.35)))}},
 key(){return false},
 step(dt,g){const tt=1-g.left/g.time;sp-=dt;if(sp<=0&&g.left>1.6){const r=Math.random(),k=r<.24?'kin':r<.38?'mura':'kuro',o=(pool[k]=pool[k]||[]).pop()||mk(k);o.kd=k;o.visible=true;o.x0=rnd(-2.2,2.2);o.ph=rnd(6);o.v=mix(.95,1.65,tt)*(k==='mura'?1.35:k==='kin'?.85:1)*rnd(.9,1.15);o.position.set(o.x0,-.3,ZZ);NK.B.G.add(o);L.push(o);sp=mix(.78,.38,tt)*rnd(.75,1.25)}
  L=L.filter(o=>{o.position.y+=o.v*dt;o.position.x=clamp(o.x0+S(NK.time*1.4+o.ph)*.22,-2.35,2.35);o.rotation.z=.12*S(NK.time*2+o.ph);if(o.position.y>4.9){o.visible=false;pool[o.kd].push(o);if(o.kd==='kin'){g.ten+=1;g.pop(o.position.x,4.1,ZZ,'+1','')}else g.ren=0;return false}return true})},
 end(){L.forEach(o=>o.visible=false);N.forEach(n=>{NK.cats[n].face('happy');NK.cats[n].hopUp(.4,.4)})}});
}
