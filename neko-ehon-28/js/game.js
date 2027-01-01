/* ゲーム『ちゅうもんどおりに、おりょうり』：上の ちゅうもんと 同じ じゅんに、ざいりょうを ピザへ のせる */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZA=3.95,ZP=2.35,ZO=1.0;let PZ,CH,ZI,n,no,md,tm,FL,er,fu;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o},BX=i=>[(i%3-1)*1.12,ZA-.36+(i/3|0)*.72];
const DX=m=>m<5?.90:m<6?.74:.62;
const chumon=()=>{if(CH)NK.B.G.remove(CH.g);const m=Math.min(6,3+(no/3|0)),g=new T.Group(),L=[];let p=-1;for(let i=0;i<m;i++){let k;do k=Math.floor(rnd(6));while(k===p);p=k;const o=NK.B.zai(k);const w=new T.Group();w.add(o);o.rotation.x=.55;w.position.set((i-(m-1)/2)*DX(m),0,0);w.s=m<5?1.55:m<6?1.35:1.18;w.scale.setScalar(.01);g.add(w);L.push({k,o:w,t:-i*.10,ok:0})}NK.me(NK.box(3.9,.04,.82),'#fff6e0',g,0,-.02,.02);NK.me(NK.box(4.0,.03,.92),'#c8683a',g,0,-.035,.02);keep(g);g.position.set(0,.05,ZO);NK.B.G.add(g);CH={g,L};n=0};
const pizza=()=>{const g=NK.B.piza(1,1);g.scale.setScalar(1.55);g.position.set(2.6,.0,ZP);NK.B.G.add(g);PZ=g;g.T=[];md='kuru';tm=0};
NK.gameS=()=>({md,n,want:CH&&CH.L[n]?CH.L[n].k:-1,pos:i=>BX(i)});
const HC2=['#ffe27a','#fff','#ffb0a0'];
NK.game=()=>NK.GM({sp:'chori',shot:{x:0,y:.35,z:2.68,w:4.0,h:4.5,pitch:.98,yaw:0},time:50,music:'gochisou',guide:'うえの ちゅうもんと おなじ じゅんに、\nしたの ざいりょうを さわって、\nピザを つくろう！',
 dan:[[0,'みならい コック','ひだりから じゅんばんに！'],[20,'もりの コックさん','いい においが してきた！'],[50,'レストランの りょうりちょう','ちゅうもん ぴったり！'],[85,'ピザづくり めいじん','くまさんも おどろいた！'],[120,'でんせつの コックおう','もりじゅうから ちゅうもんだ！']],
 init(g){no=0;FL=[];CH=null;er=0;ZI=[];for(let i=0;i<6;i++){const[x,z]=BX(i),b=new T.Group();NK.me(new T.CylinderGeometry(.42,.36,.07,30),'#fffaf0',b,0,.035,0);NK.me(new T.TorusGeometry(.42,.022,8,34),['#e0604a','#f0c04a','#b87a4a','#5aa84a','#5aa0d8','#f0a0b0'][i],b,0,.07,0,PI/2);const o=NK.B.zai(i);o.position.y=.07;o.scale.setScalar(1.35);b.add(o);b.o=o;b.h=0;b.position.set(x,0,z);keep(b);NK.B.G.add(b);ZI.push(b)}chumon();pizza();PZ.position.x=0;md='tsukuru';const c=g.put('tare',-1.74,2.75,.5,0,.44);c.face('happy');const d=g.put('chatora',1.74,2.75,-.5,0,.48);d.face('happy');this.step(0,g)},
 osu(i,g){if(md!=='tsukuru')return;const w=CH.L[n];if(!w)return;const b=ZI[i];b.h=1;if(w.k!==i){g.ren=0;er=.5;NK.audio.sfx('boing');NK.cats.chatora.face('shock');return}w.ok=1;n++;NK.audio.sfx('pop');const o=NK.B.zai(i),a=b.position,j=PZ.T.length,t=j*2.4,r=j?.13+.028*j:0;PZ.T.push(o);o.scale.setScalar(1.2);NK.B.G.add(o);FL.push({o,u:0,a:[a.x,.3,a.z],b:[Co(t)*r*1.55,.22,ZP+S(t)*r*1.4],p:PZ});const v=g.yoshi(1);g.pop(a.x,.8,a.z,'+'+v,v>1?'big':'');NK.cats.chatora.face('happy');if(n===CH.L.length){md='dekita';tm=0}},
 drag(x,y,m,g){if(m!==0)return;let b=-1,d=62;for(let i=0;i<6;i++){const[a,z]=BX(i),p=NK.project(new T.Vector3(a,.2,z)),q=Math.hypot(p.x-x,p.y-y);if(q<d){d=q;b=i}}if(b>=0)this.osu(b,g)},
 key(k,g){const i='123456'.indexOf(k);if(i<0||k==='')return false;this.osu(i,g);return true},
 step(dt,g){dt=Math.min(dt,.05);er=Math.max(0,er-dt);CH.L.forEach((q,i)=>{q.t+=dt*3;const k=clamp(q.t),now=i===n&&md==='tsukuru';q.o.scale.setScalar(Math.max(.01,q.o.s*k*(q.ok?.62:now?1.18+.06*S(NK.time*5):.92)));q.o.position.y=now?.10+.05*Math.abs(S(NK.time*4)):0;q.o.position.x=(i-(CH.L.length-1)/2)*DX(CH.L.length)+(now&&er>0?.05*S(er*22)*er*2:0)});
  for(const b of ZI){b.h=Math.max(0,b.h-dt*4);b.o.position.y=.07+.22*S(b.h*PI)}
  FL=FL.filter(f=>{f.u=Math.min(1,f.u+dt*3.4);const e=f.u*f.u*(3-2*f.u);f.o.position.set(mix(f.a[0],f.b[0],e),mix(f.a[1],f.b[1],e)+.9*S(f.u*PI),mix(f.a[2],f.b[2],e));f.o.scale.setScalar(mix(1.2,.86,e));if(f.u>=1){const s=f.p.scale.x;f.p.add(f.o);f.o.position.set((f.b[0])/s,f.b[1]/s-.02,(f.b[2]-ZP)/s);f.o.scale.setScalar(.86/s);NK.audio.sfx('soft');return false}return true});
  if(md==='dekita'){tm+=dt;if(tm>.45&&!FL.length){const v=CH.L.length*2;g.ten+=v;g.pop(0,1.1,ZP,'+'+v,'big');NK.audio.sfx('chime');NK.H.burst(0,.5,ZP,26,HC2,2);md='deru';tm=0;NK.H.hop('tare',.25)}}
  else if(md==='deru'){tm+=dt;const u=clamp(tm/.55);PZ.position.x=-3.6*u*u;PZ.scale.setScalar(1.55*Math.max(.01,1-NK.smooth(.55,1,u)));if(u>=1){NK.B.G.remove(PZ);no++;chumon();pizza();PZ.scale.setScalar(.01)}}
  else if(md==='kuru'){tm+=dt;const u=clamp(tm/.45),e=1-Math.pow(1-u,3);PZ.position.x=2.2*(1-e);PZ.scale.setScalar(Math.max(.01,1.55*NK.smooth(0,.6,u)));if(u>=1)md='tsukuru'}},
 end(){}});
}
