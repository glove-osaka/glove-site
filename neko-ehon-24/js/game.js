/* ゲーム『いろぬり ぺったん』：ゆびの ほうへ はしって、ゆかの タイルに いろを ぬる。ぜんぶ ぬると 絵が できる */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,NX=5,NZ=6,W=.68,X0=-W*2,Z0=1.25;let x,z,tg,TL,no,fin,bd,br,pv,sz;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const IR=[['#f0605a','#ffdcd4'],['#e8a030','#fff0c0'],['#3fa868','#d8f4d8'],['#4a9ae0','#d4ecff'],['#9a6ad8','#ecdcff']];
/* 絵の型：1の ところは こい色 */
const KT=['010101111111111111110111000100', '100011101111111101011111101110', '001000111011111011101111100100', '010101101100100110110111000100', '001000010011111011100101010001'];
const ban=g=>{TL.forEach(q=>NK.B.G.remove(q));TL=[];const k=KT[no%KT.length];for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const m=new T.MeshStandardMaterial({color:'#f4ead8',roughness:.9}),q=NK.me(NK.box(W-.05,.06,W*.80-.05),m);q.position.set(X0+i*W,.03,Z0+j*W*.80);q.userData.keep=1;q.ok=0;q.k=0;q.t=(i+j)*-.04;q.co=IR[no%IR.length][k[j*NX+i]==='1'?0:1];NK.B.G.add(q);TL.push(q)}fin=0};
NK.gameS=()=>({x,z,TL,fin,to:(a,b)=>{tg=[a,b]}});
const HC2=['#ffe27a','#fff','#ff9ab0'];
NK.game=()=>NK.GM({sp:'gamen',shot:{x:0,y:.35,z:2.75,w:4.3,h:4.6,pitch:.86,yaw:0},time:45,music:'suito',guide:'ゆびの ほうへ はしるよ。\nタイルに いろを ぬって、\nえを かんせい させよう！',
 dan:[[0,'ふでの みならい','ぐるっと まわって ぬろう！'],[80,'まちかどの えかき','きれいな いろだね！'],[160,'みやこの えかき','うでが あがって きた！'],[240,'いろぬり めいじん','まちじゅうが カラフル！'],[330,'でんせつの えかきおう','りゅうも うっとり！']],
 init(g){TL=[];no=0;pv=0;sz=0;ban(g);x=0;z=3.4;tg=[0,3.4];const c=g.put('chatora',x,z,0,.06,.46);c.nuke=1;c.face('happy');br=NK.B.fude(.9);br.rotation.x=.5;NK.B.G.add(br);this.step(0,g)},
 drag(px,py,m,g){if(m<2){const r=NK.project(new T.Vector3(0,.1,1.1)),q=NK.project(new T.Vector3(0,.1,4.3)),u=clamp((py-r.y)/(q.y-r.y),0,1),zz=mix(1.1,4.3,u),a=NK.project(new T.Vector3(-1,.1,zz)).x,b=NK.project(new T.Vector3(1,.1,zz)).x;tg=[clamp((px-a)/(b-a)*2-1,-1.5,1.5),clamp(zz,1.2,4.1)]}},
 key(k,g){const d={ArrowLeft:[-.7,0],ArrowRight:[.7,0],ArrowUp:[0,-.6],ArrowDown:[0,.6]}[k];if(!d)return false;tg=[clamp(x+d[0],-1.5,1.5),clamp(z+d[1],1.2,4.1)];return true},
 step(dt,g){dt=Math.min(dt,.05);const c=NK.cats.chatora,dx=tg[0]-x,dz=tg[1]-z,d=Math.hypot(dx,dz),v=Math.min(3.0,d*9);sz+=(v-sz)*Math.min(1,dt*10);if(d>.02){x+=dx/d*Math.min(d,sz*dt);z+=dz/d*Math.min(d,sz*dt)}c.root.position.set(x,.06+.05*Math.abs(S(NK.time*11))*clamp(sz/2),z);if(d>.15){const w=Math.atan2(dx,dz);let r=((w-pv+PI)%(2*PI)+2*PI)%(2*PI)-PI;pv+=r*Math.min(1,dt*9)}c.root.rotation.y=pv;br.position.set(x+S(pv)*.34+Co(pv)*.16,.16,z+Co(pv)*.34-S(pv)*.16);br.rotation.set(.5*Co(pv),0,-.5*S(pv));
  let n=0;for(const q of TL){if(!fin&&!q.ok&&dt&&Math.abs(q.position.x-x)<W*.62&&Math.abs(q.position.z-z)<W*.52){q.ok=1;const p=g.yoshi(1);if(p>1)g.pop(q.position.x,.5,q.position.z,'+'+p,'big');NK.H.burst(q.position.x,.15,q.position.z,4,[q.co,'#fff'],.8)}q.k+=((q.ok?1:0)-q.k)*Math.min(1,dt*10);q.material.color.set('#f4ead8').lerp(new T.Color(q.co),q.k);q.position.y=.03+(fin?.10*Math.max(0,S(clamp((fin-(q.position.x+2+q.position.z)*.06)/.4)*PI)):0);n+=q.ok}
  if(!fin&&n===TL.length){fin=.001;g.ten+=12;g.pop(0,1.2,2.6,'+12','big');NK.audio.sfx('chime');NK.H.burst(0,.6,2.6,34,HC2,2.6)}if(fin){fin+=dt;if(fin>1.3){no++;ban(g);NK.audio.sfx('paper')}}},
 end(){}});
}
