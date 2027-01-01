/* ゲーム『つるの ぶらんこジャンプ』：つるが前へ ふれた時に さわると、つぎの つるへ とびうつる */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,Co=Math.cos,PI=Math.PI,ZZ=2.9,TOP=4.05,LE=2.05,GAP=2.35,BX=-.85;let L,i0,ph,cam,md,j,F2,w0;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const th=(v,t)=>.50*S(t*v.w+v.p);
const saki=(v,t)=>{const a=th(v,t);return[v.X+S(a)*LE,TOP-Co(a)*LE,a]};
const oku=()=>{const n=L.length?L[L.length-1].n+1:0,v={n,X:n*GAP,w:rnd(2.0,2.4)+Math.min(.5,n*.02),p:rnd(6)};v.g=keep(NK.B.tsuru(LE+.05));v.g.position.y=TOP;NK.B.G.add(v.g);L.push(v);if(n>0)for(let k=0;k<2;k++){const q=NK.B.kudamono(.5);q.scale.setScalar(.55);const u=(k+1)/3;q.X=(n-1)*GAP+GAP*u;q.Y=2.35+.55*S(u*PI);q.n=n;q.kin=n%6===0;if(q.kin)q.add(NK.glow('#ffe27a',1.3,.6));keep(q);NK.B.G.add(q);F2.push(q)}};
NK.gameS=()=>({md,a:md==='mochi'?th(L.find(v=>v.n===i0),ph):0,da:md==='mochi'?Co(ph*L.find(v=>v.n===i0).w+L.find(v=>v.n===i0).p):0});
const tobu=g=>{if(md!=='mochi')return;const v=L.find(q=>q.n===i0),a=th(v,ph),s=saki(v,ph);NK.audio.sfx('whoosh');/* 前へ ふれている時だけ とどく */if(a>.14){md='tobi';j={t:0,d:.72,x:s[0],y:s[1],ok:1,sug:a>.36}}else{md='tobi';j={t:0,d:.95,x:s[0],y:s[1],ok:0}}};
const HC2=['#ffe27a','#fff','#a8e08a'];
NK.game=()=>NK.GM({sp:'iriguchi',shot:{x:0,y:2.15,z:2.6,w:4.7,h:4.7,pitch:.06,yaw:0},time:45,music:'jungle',guide:'つるが みぎへ おおきく ふれた ときに、\nさわって ジャンプ！\nつぎの つるへ とびうつろう。',
 dan:[[0,'つるの みならい','みぎへ ふれた ときが チャンス！'],[50,'ジャングルの さんぽねこ','その ちょうし！'],[100,'みがるな とびねこ','さるも びっくりだ！'],[150,'つるわたり めいじん','とまらない ジャンプ！'],[200,'でんせつの ジャングルおう','もりじゅうが はくしゅ！']],
 init(g){L=[];F2=[];i0=0;ph=0;cam=0;md='mochi';for(let i=0;i<4;i++)oku();g.put('mike',0,ZZ,.9,0,.56);const k=NK.cats.mike;k.kikiS(1);k.nuke=1;k.blob.visible=false;k.face('happy');w0=saki(L[0],0)[2]*.7;this.step(0,g)},
 oki(){for(const v of L){const a=th(v,ph),x=v.X-cam+BX;v.g.position.set(x,TOP,ZZ-.10);v.g.rotation.z=a;v.g.visible=Math.abs(x)<3.0;const e=clamp((3.0-Math.abs(x))/.35);v.g.scale.set(Math.max(.01,e),1,Math.max(.01,e))}for(const q of F2){q.position.set(q.X-cam+BX,q.Y+.04*S(NK.time*3+q.X),ZZ);NK.hashi(q,2.8,.4)}},
 drag(x,y,m,g){if(m===0)tobu(g)},key(k,g){if(k===' '||k==='Enter'||k==='ArrowRight'){tobu(g);return true}return false},
 step(dt,g){dt=Math.min(dt,.05);ph+=dt;const k=NK.cats.mike;let x,y,r=0;if(md==='mochi'){const v=L.find(q=>q.n===i0),s=saki(v,ph);x=s[0];y=s[1];r=s[2]*.7;k.pose({alx:-2.7,arx:-2.7,alz:.05,arz:.05})}else{j.t=Math.min(j.d,j.t+dt);const u=j.t/j.d,e=u;if(j.ok){const s=saki(L.find(q=>q.n===i0+1),ph);x=mix(j.x,s[0],e);y=mix(j.y,s[1],e)+.55*S(u*PI);r=mix(.35,s[2]*.7,u);if(u>=1){i0++;md='mochi';const v=g.yoshi(j.sug?5:3);g.pop(x-cam+BX,y+1.0,ZZ,'+'+v,j.sug?'big':'');NK.audio.sfx('step');NK.H.burst(x-cam+BX,y+.6,ZZ+.2,10,HC2,1.3);while(L[L.length-1].n<i0+3)oku()}}else{/* とどかない時は、下まで おちてから、もとの つるへ ふわりと もどる */const v=L.find(q=>q.n===i0),s=saki(v,ph);if(u<.5){const q=u*2;x=mix(j.x,j.x+.5,q);y=j.y-1.55*q*q}else{const q=(u-.5)*2,w=q*q*(3-2*q);x=mix(j.x+.5,s[0],w);y=mix(j.y-1.55,s[1],w)}r=0;if(!j.s&&u>.45){j.s=1;g.ren=0;NK.audio.sfx('boing');NK.H.burst(x-cam+BX,.3,ZZ+.2,12,['#6ab04a','#fff'],1.5)}if(u>=1)md='mochi'}k.pose({alx:-2.2,arx:-2.2,alz:.4,arz:.4})}
  cam+=(i0*GAP+(md==='tobi'&&j.ok?GAP*.5*(j.t/j.d):0)-cam)*Math.min(1,dt*3.2);w0+=(r-w0)*Math.min(1,dt*12);k.root.position.set(x-cam+BX,y-.62,ZZ);k.root.rotation.z=w0;this.oki();
  F2=F2.filter(q=>{if(Math.hypot(q.X-x,q.Y-y-.05)<.55){const v=g.yoshi(q.kin?4:1);g.pop(q.position.x,q.Y+.4,ZZ,'+'+v,v>3?'big':'');NK.H.burst(q.position.x,q.Y,ZZ+.2,6,HC2,1);NK.B.G.remove(q);return false}if(q.X-cam+BX<-3.1){NK.B.G.remove(q);return false}return true});L=L.filter(v=>{if(v.X-cam+BX<-3.1&&v.n<i0){NK.B.G.remove(v.g);return false}return true})},
 end(){const k=NK.cats.mike;k.root.rotation.z=0}});
}
