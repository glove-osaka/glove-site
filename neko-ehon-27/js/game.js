/* ゲーム『ひかりで さがせ、しんかい たんけん』：せんすいかんの あかりで、くらい うみの たからを みつける */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=2.6,XX=1.72,Y0=.45,Y1=4.15,RR=.66;let x,y,tg,IT,KU,kn,t1,mk,bi,hi,tz;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const iri=o=>{const g=new T.Group();g.add(o);return g},MK=[()=>iri(NK.B.shinju(.15,'#fff6f0')),()=>iri(NK.B.shinju(.15,'#ffc8d8')),()=>iri(NK.B.kai0()),()=>iri(NK.B.shinju(.15,'#c8e8ff')),()=>{const g=NK.B.tsuri();g.scale.setScalar(.72);const o=new T.Group();o.add(g);return o}];
NK.B.kai0=()=>{const g=new T.Group();for(let i=0;i<5;i++){const a=(i-2)*.34,q=NK.FD.tama(.08,i%2?'#fff0e0':'#ffb06a',1,g);q.scale.set(.6,2.0,.5);q.position.set(S(a)*.12,Co(a)*.12-.05,0);q.rotation.z=-a}return g};
const oku=()=>{let a=0,b=0;for(let k=0;k<40;k++){a=rnd(-XX+.1,XX-.1);b=rnd(Y0,Y1-.25);if(Math.hypot(a-x,b-y)>1.1&&!IT.some(q=>Math.hypot(a-q.x,b-q.y)<.8))break}const r=kn%7===6?4:kn%4,g=keep(MK[r]());kn++;const w=NK.glow('#fff0b8',.9,0);w.userData.keep=1;g.add(w);g.position.set(a,b,ZZ-.25);g.traverse(o=>o.castShadow=false);NK.B.G.add(g);IT.push({g,w,x:a,y:b,k:0,ph:rnd(6),t:0,kin:r===4})};
NK.gameS=()=>({x,y,IT,KU,to:(a,b)=>{tg=[a,b]}});
const HC2=['#ffe27a','#fff','#a8e8ff'];
NK.game=()=>NK.GM({sp:'tanken',shot:{x:0,y:2.28,z:ZZ,w:4.2,h:4.5,pitch:.03,yaw:0},time:50,music:'shinkai27',guide:'ゆびの ほうへ もぐるよ。\nあかりで てらして、\nうみの たからを みつけよう！',
 dan:[[0,'みならい せんすいし','きらっと ひかる ところを さがそう！'],[20,'うみの たんけんか','いい あかりだね！'],[45,'しんかい せんちょう','たからが ざくざく！'],[70,'たからさがし めいじん','うみの ことなら おまかせ！'],[95,'でんせつの しんかいおう','ひめさまも はくしゅ！']],
 init(g){IT=[];KU=[];kn=0;t1=0;bi=0;tz=1;x=0;y=2.6;tg=[0,2.6];mk=NK.B.sen();mk.scale.setScalar(.42);NK.B.G.add(mk);hi=NK.glow('#ffe8b0',2.5,.34);hi.userData.keep=1;NK.B.G.add(hi);for(let i=0;i<2;i++){const k=NK.B.kurage(i?'#c0a0f0':'#f0a0d0');keep(k);k.scale.setScalar(.95);k.gl.material.opacity=.25;k.m.emissiveIntensity=.35;k.q=[i?1.1:-1.1,i?1.3:3.4,i?-.28:.28,rnd(6)];NK.B.G.add(k);KU.push(k)}for(let i=0;i<5;i++)oku();this.step(0,g)},
 drag(px,py,m,g){if(m<2){const p=NK.unproject(px,py,ZZ);tg=[clamp(p.x,-XX,XX),clamp(p.y,Y0,Y1)]}},
 key(k,g){const d={ArrowLeft:[-.6,0],ArrowRight:[.6,0],ArrowUp:[0,.6],ArrowDown:[0,-.6]}[k];if(!d)return false;tg=[clamp(x+d[0],-XX,XX),clamp(y+d[1],Y0,Y1)];return true},
 step(dt,g){dt=Math.min(dt,.05);t1+=dt;const dx=tg[0]-x,dy=tg[1]-y,d=Math.hypot(dx,dy),sp=Math.min(2.7,d*5)*(bi>0?.35:1);if(d>.005){x+=dx/d*Math.min(d,sp*dt);y+=dy/d*Math.min(d,sp*dt)}bi=Math.max(0,bi-dt);
  const want=dx<-.12?-1:dx>.12?1:Math.sign(tz);tz+=clamp(want-tz,-dt*5,dt*5);mk.position.set(x,y-.36+.03*S(t1*2),ZZ);mk.rotation.set(0,(1-tz)*PI/2,clamp(dy*.25,-.3,.3)*Math.sign(tz||1));mk.pr.rotation.x+=dt*(3+sp*4);hi.position.set(x,y,ZZ+.1);hi.material.opacity=.30+.04*S(t1*3);const L=NK.B.lamp;L.color.set('#ffe0a0');L.position.set(x,y,ZZ+1.1);L.intensity=2.2;
  for(const k of KU){const q=k.q;q[0]+=q[2]*dt;if(Math.abs(q[0])>1.5)q[2]=-Math.sign(q[0])*Math.abs(q[2]);k.position.set(q[0],q[1]+.35*S(t1*.6+q[3]),ZZ-.05);if(!bi&&Math.hypot(k.position.x-x,k.position.y-y)<.50){bi=1.3;g.ren=0;NK.audio.sfx('zap');NK.H.burst(x,y,ZZ+.3,9,['#fff08a','#fff'],1.2);tg=[clamp(x+(x<q[0]?-.7:.7),-XX,XX),y]}}
  IT=IT.filter(q=>{q.t+=dt;const d2=Math.hypot(q.x-x,q.y-y),v=clamp((RR+.35-d2)/.5);q.g.visible=true;const a=Math.min(1,q.t*3);q.g.children.forEach(o=>{if(o!==q.w)o.visible=v>.02});q.w.material.opacity=Math.max(.34*v,a*.13*Math.pow(Math.max(0,S(q.t*1.7+q.ph)),6));q.g.children.forEach(o=>{if(o!==q.w)o.scale.setScalar((o.s0=o.s0||o.scale.x)*Math.max(.02,v))});q.g.rotation.y=.5*S(t1*1.5+q.ph);if(d2<RR&&!bi)q.k+=dt*(q.kin?2:3);else q.k=Math.max(0,q.k-dt);if(q.k>=1){const p=g.yoshi(q.kin?5:2);g.pop(q.x,q.y+.35,ZZ,'+'+p,p>2?'big':'');if(q.kin)NK.audio.sfx('chime');NK.H.burst(q.x,q.y,ZZ,q.kin?24:12,HC2,q.kin?2:1.3);NK.B.G.remove(q.g);return false}return true});while(IT.length<5)oku()},
 end(){NK.B.lamp.intensity=0}});
}
