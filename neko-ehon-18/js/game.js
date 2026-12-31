/* ゲーム『くもの うえの かけっこ』：さわると ジャンプ。雲の切れ目をこえて、おもちと すずを あつめる */
'use strict';
{
const T=THREE,{clamp,rnd,mix}=NK,S=Math.sin,PI=Math.PI,ZZ=3.0,BX=-1.15,G=9.2;let Xn,y,vy,jun,L,P,ed,sp,itai,sud,bg,ot;
const keep=o=>{o.traverse(q=>q.userData.keep=1);return o};
const kumo=w=>{const g=new T.Group(),n=Math.max(3,Math.round(w/.34));for(let i=0;i<n;i++){const u=(i+.5)/n,m=NK.FD.tama(.25,i%2?'#ffffff':'#f0e8fa',.62,g);m.position.set((u-.5)*(w-.30),-.13-.02*S(i*2),.06*S(i*1.7))}const t=NK.me(NK.box(w-.12,.07,.42),'#fffaff',g,0,-.035,0);return keep(g)};
const suzu=()=>{const g=new T.Group(),m=NK.mt('#f0c95a',{metalness:.7,roughness:.25,envMap:NK.env});NK.FD.tama(.13,m,1,g);NK.me(new T.TorusGeometry(.132,.014,8,24),m,g,0,0,0,PI/2);NK.FD.tama(.03,'#3a2a1a',1,g).position.set(0,-.06,.115);g.add(NK.glow('#ffe27a',.8,.4));return keep(g)};
const mochi=()=>{const g=NK.B.kagami(.5);g.scale.setScalar(.62);return g};
/* つぎの雲を置く。切れ目は、かならず とびこえられる長さ */
const oku=()=>{const gap=P.length<2?0:rnd(.75,1.15+Math.min(.45,Xn*.006)),w=rnd(2.2,3.6),h=P.length<2?.75:clamp(ed.h+rnd(-.28,.28),.55,1.15),o=kumo(w),x=ed.x+gap+w/2;o.X=x;o.w=w;o.h=h;NK.B.G.add(o);P.push(o);if(gap){for(let i=0;i<3;i++){const u=(i+.5)/3,q=i===1?suzu():mochi();q.v=i===1?3:2;q.X=ed.x-.35+u*(gap+.7);q.Y=mix(ed.h,h,u)+.62+.42*S(u*PI);NK.B.G.add(q);L.push(q)}if(P.length%2){const q=mochi();q.v=1;q.X=x+.2;q.Y=h+.22;NK.B.G.add(q);L.push(q)}}ed={x:x+w/2,h}};
const yuka=x=>{for(const o of P)if(x>o.X-o.w/2-.10&&x<o.X+o.w/2+.10)return o.h;return null};
NK.gameS=()=>({x:Xn,y,vy,jun,nokori:(()=>{const o=P.find(o=>Xn>o.X-o.w/2-.1&&Xn<o.X+o.w/2+.1);return o?o.X+o.w/2-Xn:0})()});
const tobu=()=>{if(!ot&&jun<2&&itai<=0){vy=jun?3.6:4.15;jun++;NK.audio.sfx('boing',jun*3)}};
NK.game=()=>NK.GM({sp:'hinode',shot:{x:0,y:1.65,z:2.6,w:4.9,h:4.6,pitch:.13,yaw:0},time:45,music:'oshogatsu',guide:'がめんを さわると ジャンプ！\nくもから くもへ とびうつろう。\nくうちゅうで もう 1かい とべるよ。',
 dan:[[0,'かけっこ みならい','つぎは、もっと とおくへ！'],[60,'くもの さんぽねこ','かろやかな ジャンプ！'],[120,'げんきな はしりねこ','はつひのでに まにあいそう！'],[180,'くものり めいじん','ねずみも うしも びっくり！'],[240,'でんせつの 13ばんめ','ねこの としが、できちゃうかも！']],
 init(g){ot=null;Xn=0;y=.75;vy=0;jun=0;L=[];P=[];ed={x:-2.6,h:.75};sp=2.3;itai=0;sud=0;NK.B.ref.noboru(.62);NK.B.light(NK.B.LT.hinode1,.5);g.put('chatora',BX,ZZ,1.05,y,.50);const k=NK.cats.chatora;k.nuke=1;k.blob.visible=false;k.face('happy');for(let i=0;i<4;i++)oku();this.oki()},
 oki(){for(const o of P){const x=o.X-Xn+BX;o.position.set(x,o.h,ZZ);const s=clamp((3.25+o.w*0-Math.abs(x)+o.w/2)/.5);o.visible=x-o.w/2<3.1&&x+o.w/2>-3.2;/* 紙の外へ出さない */const e=Math.max(0,x+o.w/2-3.0,-3.0-(x-o.w/2));o.scale.x=Math.max(.05,1-e/o.w);if(e>0)o.position.x=x+(x>0?-e/2:e/2)}const k=NK.cats.chatora;k.root.position.set(BX,y,ZZ);k.root.visible=!(itai>0&&S(NK.time*30)>.2)||itai<=0},
 drag(x,yy,m){if(m===0)tobu()},
 key(k){if(k===' '||k==='Enter'||k==='ArrowUp'){tobu();return true}return false},
 step(dt,g){dt=Math.min(dt,.05);const k=NK.cats.chatora;if(g.left<=0)return;if(ot){/* おちたら、つぎの雲へ ふわりと もどる */ot.t=Math.min(1,ot.t+dt/.65);const u=ot.t,e=u*u*(3-2*u);{const u2=u*u,u3=u2*u,h0=2*u3-3*u2+1,h1=(u3-2*u2+u)*.65,h2=1-h0,h3=(u3-u2)*.65;Xn=h0*ot.x0+h1*sp+h2*ot.x1+h3*sp;y=h0*ot.y0+h1*ot.v+h2*ot.y1}k.pose({alz:1.4,arz:1.4});if(u>=1){ot=null;vy=0;jun=1}while(ed.x<Xn+6)oku();this.oki();for(const q of L)q.position.x=q.X-Xn+BX,NK.hashi(q,2.8,.4);return}sp=Math.min(3.3,sp+dt*.022);Xn+=sp*dt;const f=yuka(Xn);vy-=G*dt;const ny=y+vy*dt;if(f!==null&&vy<=0&&y>=f-.16&&ny<=f){if(jun)NK.audio.sfx('step');y=f;vy=0;jun=0;k.moving=sp}else{y=ny;k.moving=0;if(!jun&&(f===null||y>f+.1))jun=1}k.pose(jun?{alz:1.2,arz:1.2,lx:.5}:{alz:.12,arz:.12,lx:0});
  if(y<-.35){/* おちたら、つぎの雲の上へ もどる */const o=P.find(o=>o.X+o.w/2>Xn+.6);if(o){ot={t:0,v:vy,x0:Xn,y0:y,x1:Math.max(Xn,o.X-o.w/2+.35),y1:o.h+.35};g.ren=0;NK.audio.sfx('slip');NK.H.burst(BX,.4,ZZ+.2,12,['#fff','#e8e0ff'],1.6)}}
  while(ed.x<Xn+6)oku();P=P.filter(o=>{if(o.X+o.w/2-Xn+BX<-3.2){NK.B.G.remove(o);return false}return true});this.oki();
  L=L.filter(q=>{const x=q.X-Xn+BX;q.position.set(x,q.Y+.03*S(NK.time*3+q.X*3),ZZ);NK.hashi(q,2.8,.4);if(Math.hypot(x-BX,(q.Y-y-.42)*.8)<.52){const v=g.yoshi(q.v);g.pop(x,q.Y+.35,ZZ,'+'+v,v>3?'big':'');NK.H.burst(x,q.Y,ZZ+.2,6,HC2,1);NK.B.G.remove(q);return false}if(x<-3.1){g.ren=0;NK.B.G.remove(q);return false}return true})},
 end(){NK.cats.chatora.moving=0;NK.cats.chatora.root.visible=true}});
const HC2=['#ffe27a','#fff'];
}
