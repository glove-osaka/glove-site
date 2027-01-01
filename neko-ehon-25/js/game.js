/* ゲーム『ゆらゆら いしつみ』：ゆれる いしを、いい ところで おとして つむ */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=2.75,H0=.34,TY=3.35;let nn,L,cu,md,vy,t1,dy,ph,ta,yo;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o},CL=['#a8a298','#98a4b0','#b4a28e','#a0aa9c','#b0a0a8'];
const ishi=(n,w)=>{const g=new T.Group(),m=NK.mt(CL[n%5],{roughness:1}),b=NK.FD.tama(.5,m,1,g);b.scale.set(w,H0*1.08,.42);const k=NK.FD.tama(.5,NK.mt(['#bcb6ac','#acb8c4','#c8b6a2','#b4beb0','#c4b4bc'][n%5],{roughness:1}),1,g);k.scale.set(w*.62,H0*.50,.34);k.position.set(-w*.08,H0*.24,.06);/* かお */const e=NK.mt('#3a3230');for(const q of[-1,1])NK.FD.tama(.026,e,1.2,g).position.set(q*.085,.01,.205);if(n%3===0)for(const q of[-1,1])NK.FD.tama(.030,'#f0a0a0',.6,g).position.set(q*.15,-.035,.195);g.w=w;return keep(g)};
const haba=()=>mix(1.02,.70,clamp(L.length/16))*rnd(.94,1.06);
const tsugi=()=>{cu=ishi(nn++,haba());cu.position.set(0,TY,ZZ);cu.scale.setScalar(.01);NK.B.G.add(cu);md='yure';ph=rnd(6)};
NK.gameS=()=>({md,cu,top:L.length?L[L.length-1]:null});
const otosu=()=>{if(md!=='yure'||!(cu.k>.9))return;md='oti';vy=0;NK.audio.sfx('whoosh')};
const HC2=['#ffe27a','#fff','#a8e08a'];
NK.game=()=>NK.GM({sp:'tsumu',shot:{x:0,y:2.05,z:2.7,w:4.5,h:4.6,pitch:.08,yaw:0},time:50,music:'yamamura',guide:'いしが まんなかに きたら、\nさわって おとそう！\nたかく たかく つんでね。',
 dan:[[0,'ちいさな いっぽ','もういちど、いっこめから！'],[20,'いしつみ ねこ','だんだん たかく！'],[45,'おかの けんちくか','ゆれても へっちゃら！'],[75,'やまづくり めいじん','くもに とどきそう！'],[105,'でんせつの やまおう','おひさまも びっくり！']],
 init(g){L=[];nn=3;t1=0;dy=0;ta=0;yo=0;const b=ishi(2,1.35);b.position.set(0,H0/2,ZZ);b.X=0;b.Y=H0/2;NK.B.G.add(b);L.push(b);const k=g.put('shiro',-1.35,3.35,.35,0,.62);k.face('happy');tsugi();this.step(0,g)},
 drag(x,y,m,g){if(m===0)otosu()},key(k,g){if(k===' '||k==='Enter'||k==='ArrowDown'){otosu();return true}return false},
 step(dt,g){dt=Math.min(dt,.05);t1+=dt;const top=L[L.length-1],ny=top.Y+H0*.94;/* とうが 高く なったら、まわりごと 下げて 見せる */const wd=Math.max(0,ny-1.75);dy+=(wd-dy)*Math.min(1,dt*3);
  yo=.012*Math.min(8,L.length)*S(t1*1.25)*clamp(L.length/4);const sway=Y=>yo*Math.max(0,Y-.3)*.55;
  {const c=top.X*Math.min(1,dt*.35);for(const q of L)q.X-=c}
  for(const q of L){const y=q.Y-dy;q.position.set(q.X+sway(q.Y),y,ZZ);q.rotation.z=-yo*.35+(q.r||0);const k=clamp((y+.25)/.35);q.scale.setScalar(Math.max(.01,k))}
  if(md==='yure'){const a=1.28,w=1.5+Math.min(1.2,L.length*.07);cu.X=a*S(t1*w+ph);cu.Y=TY+dy;cu.position.set(cu.X,TY,ZZ);cu.rotation.z=-.10*Co(t1*w+ph);const s=Math.min(1,(cu.k=(cu.k||0)+dt*5));cu.scale.setScalar(Math.max(.01,s))}
  else if(md==='oti'){vy+=9*dt;cu.Y-=vy*dt;cu.rotation.z*=Math.max(0,1-dt*8);const tx=top.X+sway(top.Y);if(cu.Y<=ny){const d=cu.X-tx,hw=(cu.w+top.w)*.5*.50;if(Math.abs(d)<hw*.86){cu.Y=ny;cu.X=top.X+d;cu.r=clamp(d*.10,-.05,.05);const p=Math.abs(d)<.09,v=g.yoshi(p?5:3);g.pop(cu.X,cu.Y-dy+.5,ZZ,'+'+v,v>3?'big':'');NK.audio.sfx(p?'chime':'koto');NK.H.burst(cu.X,cu.Y-dy,ZZ+.25,p?16:8,HC2,p?1.8:1.1);/* ぴったりなら、とうが すこし まっすぐに もどる */if(p)cu.X=top.X+d*.3;L.push(cu);if(L.length>12){const o=L.shift();NK.B.G.remove(o)}md='ma';ta=.28}else{md='korogaru';cu.vx=Math.sign(d)*1.5;cu.vy=-vy*.25;g.ren=0;NK.audio.sfx('boing')}}cu.position.set(cu.X+(md==='ma'?sway(cu.Y):0),cu.Y-dy,ZZ)}
  else if(md==='korogaru'){cu.vy-=9*dt;cu.X+=cu.vx*dt;cu.Y+=cu.vy*dt;cu.rotation.z-=cu.vx*dt*3;const y=cu.Y-dy,k=clamp((y+.1)/.5);cu.position.set(cu.X,y,ZZ+.1);cu.scale.setScalar(Math.max(.01,k));if(y<-.05){NK.B.G.remove(cu);NK.audio.sfx('thud');tsugi();this.step(0,g)}}
  else if(md==='ma'){ta-=dt;if(ta<=0)tsugi()}},
 end(){}});
}
