/* 第31話から先で共通の道具：景色・立体・紙の飛び出す絵・物語のみじかい書き方・24匹の服 */
'use strict';
{
const T=THREE,{mix,rnd,clamp,wait,tween,until}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,B=NK.B,K=B.kit,F=NK.FD,Q=NK.SK,H=NK.H,me=NK.me,mt=NK.mt,{poly,curve,circ,cloud,rr}=B.sh,{cut,hill,sky,stars,tsuki,ground,PX,PY}=B.draw;
const D=NK.DG={};
/* ── 立体 ── 色の頭：*光る　!金属　~すける　^ざらざら */
const C0={};const iro=c=>{if(typeof c!=='string')return c;if(C0[c])return C0[c];const h=c[0],k='*!~^'.includes(h)?c.slice(1):c;const m=h==='*'?mt(k,{emissive:k,emissiveIntensity:.6}):h==='!'?mt(k,{metalness:.7,roughness:.3,envMap:NK.env}):h==='~'?mt(k,{transparent:true,opacity:.55,roughness:.1,envMap:NK.env}):mt(k,{roughness:h==='^'?1:.8});return C0[c]=m};D.iro=iro;
const MO=D.MO=(L,g=new T.Group())=>{for(const a of L){const[k,c,...v]=a,m=iro(c);let o;
 if(k==='b'){const[w,h,d,x,y,z,a1,a2,a3]=v;o=me(NK.box(w,h,d),m,g,x,y,z,a1,a2,a3)}
 else if(k==='c'){const[r1,r2,h,x,y,z,a1,a2,a3]=v;o=me(new T.CylinderGeometry(r1,r2,h,22),m,g,x,y,z,a1,a2,a3)}
 else if(k==='k'){const[r,h,x,y,z,a1,a2,a3]=v;o=me(new T.ConeGeometry(r,h,16),m,g,x,y,z,a1,a2,a3)}
 else if(k==='s'){const[r,x,y,z,sx=1,sy=1,sz=1,a3=0]=v;o=me(new T.SphereGeometry(r,20,14),m,g,x,y,z,0,0,a3);o.scale.set(sx,sy,sz)}
 else if(k==='t'){const[R,r,x,y,z,a1,a2,a3,arc]=v;o=me(new T.TorusGeometry(R,r,10,30,arc||PI*2),m,g,x,y,z,a1,a2,a3)}
 else if(k==='g'){o=NK.glow(c,...v.slice(0,1),v[4]??.6);o.position.set(v[1],v[2],v[3]);g.add(o)}}
 g.traverse(o=>{o.userData.keep=1;if(o.material&&o.material.emissiveIntensity&&o.material.emissive&&o.material.emissive.getHex())o.castShadow=false});return g};
/* 置く（ページをめくる時にたたむ） */
D.oku=(G,g,x,z,s=1,y=0,ry=0)=>{g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;g.userData.tata=1;G.add(g);return g};
/* 紙の飛び出す絵 */
D.PO=(G,x,z,L,o={})=>B.pop(G,x,z,o,p=>L.forEach(([k,c,...v],i)=>{if(k==='r'){const[w,h,r=.02,a=0,b=0,d=i*.012]=v;p.add(rr(w,h,r),c,a,b,d)}else if(k==='o'){const[r,a=0,b=0,d=i*.012,q=1]=v;p.add(circ(r,q),c,a,b,d)}else if(k==='p'){const[P,a=0,b=0,d=i*.012]=v;p.add(poly(P),c,a,b,d)}else if(k==='u'){const[P,a=0,b=0,d=i*.012]=v;p.add(curve(P),c,a,b,d)}}));
/* よく使う物 */
D.ki=(c=['#4a9a4a','#62b458','#7ac668'],m='#8a5c38')=>MO([['c',m,.09,.14,.9,0,.45,0],['s',c[0],.46,0,1.18,0,1.1,.9,1],['s',c[1],.34,-.30,1.02,.14],['s',c[1],.36,.30,1.06,.10],['s',c[2],.32,.04,1.50,.06]]);
D.iwa=(c='#8a8a94',c2='#a4a4ae')=>MO([['s',c,.40,0,.18,0,1.2,.75,.9],['s',c2,.26,.30,.12,.16,1.1,.8,.9],['s',c2,.22,-.30,.10,.14,1.1,.8,1]]);
D.kusa=(c='#5aa84a')=>MO([['k',c,.06,.34,-.10,.17,0,0,0,.25],['k',c,.07,.44,0,.22,0],['k',c,.06,.34,.10,.17,0,0,0,-.25]]);
D.hana=(c='#f07a9a',s='#4a9a4a')=>{const L=[['c',s,.018,.022,.42,0,.21,0],['s','#ffd24a',.06,0,.46,.03]];for(let i=0;i<5;i++)L.push(['s',c,.065,.10*S(i*1.257),.46+.10*Co(i*1.257),0,1,1,.5]);return MO(L)};
D.tourou=(c='*ffcf7a')=>MO([['b','#4a3a34',.05,1.3,.05,0,.65,0],['s','*#ffb84a',.20,0,1.36,0,1,1.15,1],['b','#4a3a34',.20,.04,.20,0,1.60,0],['g','#ffb84a',1.3,0,1.36,.1,.5]]);
D.hako=(a,b)=>Q.tsutsumi(a,b);
D.hon=(c='#c8503a')=>MO([['b',c,.50,.08,.36,0,.04,0],['b','#fff8ea',.46,.06,.34,.02,.045,.01]]);
D.tsubo=(c='#c87a4a')=>MO([['s',c,.28,0,.28,0,1,1,1],['c',c,.14,.17,.18,0,.56,0],['t',c,.16,.035,0,.65,0,PI/2],['c',c,.16,.20,.06,0,.03,0]]);
/* ── 景色 ── far の絵は、後ろから順に描く */
const E={hoshi:(g,n=90,h=.7)=>stars(g,n,PY*h),tsuki:(g,x,y,r,c)=>tsuki(g,PX*x,PY*y,r,c),hi:(g,x,y,r,c='#fff0b0')=>{for(let i=5;i>0;i--){g.globalAlpha=.10;g.fillStyle=c;g.beginPath();g.arc(PX*x,PY*y,r*(1+i*.3),0,7);g.fill()}g.globalAlpha=1;cut(g,c,q=>q.arc(PX*x,PY*y,r,0,7),16,.12)},kumo:(g,x,y,s,c='#fff')=>F.kumoE(g,x,y,s,c),oka:(g,c,y,a=12,n=1.5,ph=1)=>hill(g,c,PY*y,a,n,ph),
 yama:(g,x,h,c,yuki,w=.72)=>{const a=PX*x,b=PY*.88,H0=PY*h;cut(g,c,q=>{q.moveTo(a-H0*w,b);q.lineTo(a-H0*.16,b-H0*.86);q.lineTo(a,b-H0);q.lineTo(a+H0*.18,b-H0*.84);q.lineTo(a+H0*w,b)},14,.25);if(yuki){g.fillStyle=yuki;g.beginPath();g.moveTo(a,b-H0);g.lineTo(a-H0*.16,b-H0*.86);g.lineTo(a-H0*.25,b-H0*.70);g.lineTo(a-H0*.10,b-H0*.76);g.lineTo(a,b-H0*.64);g.lineTo(a+H0*.11,b-H0*.76);g.lineTo(a+H0*.26,b-H0*.68);g.lineTo(a+H0*.18,b-H0*.84);g.fill()}},
 mori:(g,cs,y,h0=90,h1=170,n=15)=>F.moriE(g,cs,PY*y,h0,h1,n),machi:(g,cs,y,h0=90,h1=190,lit=0,yn='#a8604a')=>{for(let i=0;i<12;i++){const x=i*90-20,h=rnd(h0,h1),w=rnd(66,88);cut(g,cs[i%cs.length],q=>{q.rect(x,PY*y-h,w,h+50)},8,.16);if(yn)cut(g,yn,q=>{q.moveTo(x-7,PY*y-h);q.lineTo(x+w/2,PY*y-h-44);q.lineTo(x+w+7,PY*y-h)},6,.16);g.fillStyle=lit?'#ffdf90':'rgba(60,70,100,.35)';for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h/46);b++)g.fillRect(x+14+a*(w-44),PY*y-h+16+b*44,16,22)}},
 umi:(g,c,y,c2='rgba(255,255,255,.35)')=>{g.fillStyle=c;g.fillRect(0,PY*y,PX,PY);g.strokeStyle=c2;g.lineWidth=4;for(let i=0;i<9;i++){g.beginPath();for(let x=0;x<=PX;x+=14)g.lineTo(x,PY*y+22+i*30+5*S(x*.03+i*2));g.stroke()}},
 rect:(g,c,x,y,w,h,r=4)=>cut(g,c,q=>q.roundRect(PX*x,PY*y,PX*w,PY*h,r),10,.2),tama:(g,c,x,y,r)=>cut(g,c,q=>q.arc(PX*x,PY*y,r,0,7),10,.2),san:(g,c,P)=>cut(g,c,q=>P.forEach(([x,y],i)=>i?q.lineTo(PX*x,PY*y):q.moveTo(PX*x,PY*y)),10,.2),sen:(g,c,w,P)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(PX*x,PY*y):g.moveTo(PX*x,PY*y));g.stroke()},
 shima:(g,c,n=14,w=.4,a=.3)=>{g.globalAlpha=a;g.fillStyle=c;for(let i=0;i<n;i++)g.fillRect(i*PX/n,0,PX/n*w,PY);g.globalAlpha=1},iwa:(g,c,n=26)=>{for(let i=0;i<n;i++){g.globalAlpha=rnd(.12,.3);g.fillStyle=i%2?'#000':c;g.beginPath();g.ellipse(rnd(PX),rnd(PY),rnd(30,110),rnd(20,60),rnd(3),0,7);g.fill()}g.globalAlpha=1},
 mado:(g,x,y,w,h,c=['#8ad0f4','#dff4fc'],f='#8a5c38')=>{const X=PX*x,Y=PY*y,W=PX*w,Hh=PY*h;cut(g,f,q=>q.roundRect(X-12,Y-12,W+24,Hh+24,8),10,.3);const q=g.createLinearGradient(0,Y,0,Y+Hh);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.fillRect(X,Y,W,Hh);g.fillStyle=f;g.fillRect(X+W/2-4,Y,8,Hh);g.fillRect(X,Y+Hh/2-4,W,8)},
 tana:(g,x,y,w,n=3,cs=['#c8503a','#3f7a9a','#e0b048','#5c8a54'])=>{for(let r=0;r<n;r++){const Y=PY*(y+r*.13);g.fillStyle='#7a5230';g.fillRect(PX*x,Y,PX*w,10);for(let i=0;i<w*34;i++){const h=rnd(40,66);g.fillStyle=cs[(i*3+r)%cs.length];g.fillRect(PX*x+6+i*30,Y-h,22,h)}}},
 taki:(g,x,y,w,h)=>{const q=g.createLinearGradient(0,PY*y,0,PY*(y+h));q.addColorStop(0,'#dff4fc');q.addColorStop(1,'#8ad0ec');g.fillStyle=q;g.fillRect(PX*x,PY*y,PX*w,PY*h);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=5;for(let i=0;i<9;i++){g.beginPath();g.moveTo(PX*(x+w*i/8),PY*y);g.lineTo(PX*(x+w*i/8)+rnd(-8,8),PY*(y+h));g.stroke()}},
 take:(g,cs,n=16)=>{for(let i=0;i<n;i++){const x=rnd(PX),w=rnd(14,26);g.fillStyle=cs[i%cs.length];g.fillRect(x,0,w,PY);g.fillStyle='rgba(0,0,0,.18)';for(let y=rnd(60);y<PY;y+=rnd(80,110))g.fillRect(x-2,y,w+4,5)}},
 hata:(g,cs,y=.08)=>{for(let i=0;i<15;i++){const x=i*PX/14,yy=PY*y+22*S(i/14*PI*3);g.fillStyle=cs[i%cs.length];g.beginPath();g.moveTo(x-22,yy);g.lineTo(x+22,yy);g.lineTo(x,yy+44);g.fill()}},niji:(g,x,y,r)=>['#f07a7a','#f0b45a','#f4e46a','#7ac87a','#6ab4e4','#9a8ae0'].forEach((c,i)=>{g.globalAlpha=.75;g.strokeStyle=c;g.lineWidth=17;g.beginPath();g.arc(PX*x,PY*y,r-i*17,PI,PI*2);g.stroke();g.globalAlpha=1})};
const Y={shima:(g,c,n,w,a)=>E.shima(g,c,n,w,a),iwa:(g,c,n)=>E.iwa(g,c,n),tsuchi:(g,a,b)=>ground(g,a,b,40),hana:(g,cs,n=46)=>F.hanaG(g,cs,n,7),ishi:(g,c='#8a745a')=>{for(let y=0;y<11;y++)for(let x=0;x<16;x++){g.globalAlpha=.32;g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.roundRect(x*66+(y%2)*33-20,y*72+5,60,64,14);g.stroke()}g.globalAlpha=1},ita:(g,c='#6a4428')=>{g.globalAlpha=.4;g.fillStyle=c;for(let i=0;i<9;i++){g.fillRect(0,i*PY/8,PX,4);for(let k=0;k<3;k++)g.fillRect(rnd(PX),i*PY/8,4,PY/8)}g.globalAlpha=1},nami:(g,c='rgba(255,255,255,.4)',n=14)=>{g.strokeStyle=c;g.lineWidth=5;for(let i=0;i<n;i++){g.beginPath();for(let x=0;x<=PX;x+=14)g.lineTo(x,i*PY/n+9*S(x*.02+i*1.7));g.stroke()}},taru:(g,c,n=10)=>{g.globalAlpha=.5;g.fillStyle=c;const w=PX/n;for(let y=0;y<PY/w;y++)for(let x=0;x<n;x++)if((x+y)%2)g.fillRect(x*w,y*w,w,w);g.globalAlpha=1},juu:(g,a,b)=>{g.fillStyle=a;g.beginPath();g.ellipse(PX/2,PY*.55,PX*.42,PY*.36,0,0,7);g.fill();g.strokeStyle=b;g.lineWidth=14;g.beginPath();g.ellipse(PX/2,PY*.55,PX*.39,PY*.33,0,0,7);g.stroke()}};
D.KEI=(n,o)=>{B.spreads[n]={light:o.l||'hiru',back:g=>{sky(g,o.sky);for(const[k,...v]of o.far||[])E[k](g,...v)},floor:g=>{for(const[k,...v]of o.yuka||[['tsuchi','#84c464','#a4d880']])Y[k](g,...v)},build:(G,R)=>{for(const[k,...v]of o.oku||[])OK[k](G,...v);if(o.mau)R.mau=F.mau(G,...o.mau);o.b&&o.b(G,R)}}};
const OK=D.OK={ki:(G,x,z,s,c,m)=>D.oku(G,D.ki(c,m),x,z,s),iwa:(G,x,z,s,c,c2)=>D.oku(G,D.iwa(c,c2),x,z,s),kusa:(G,x,z,s,c)=>D.oku(G,D.kusa(c),x,z,s),hana:(G,x,z,s,c)=>D.oku(G,D.hana(c),x,z,s),ie:(G,x,z,s,c,o={})=>Q.ie(G,x,z,s,c,{yuki:0,...o}),matsu:(G,x,z,s,c=['#3f7a5a','#4f8c68','#62a07a'],d=.05)=>K.pine(G,x,z,s,c,{d}),yashi:(G,x,z,s)=>Q.yashi(G,x,z,s),kumo:(G,x,y,z,s,c)=>F.kumo(G,x,y,z,s,.1,c),gasu:(G,x,z,s)=>Q.gasu(G,x,z,s).tomosu(1),tou:(G,x,z,s)=>D.oku(G,D.tourou(),x,z,s),mo:(G,L,x,z,s=1,y=0,ry=0)=>D.oku(G,MO(L),x,z,s,y,ry),po:(G,x,z,L,o)=>D.PO(G,x,z,L,o),dan:(G,c,nu)=>B.dan3(G,c,nu),dome:(G,x,z,s,c)=>Q.dome(G,x,z,s,c)};
Object.assign(B.LT,{gogo:{h:'#fff6e4',hg:'#c8b48c',hi:.94,k:'#ffecc4',ki:1.45,bg:'#8a6a44'},aozora:{h:'#f0faff',hg:'#c0ccb0',hi:.94,k:'#fff4d8',ki:1.45,bg:'#5a94b8'},yuu:{h:'#ffdcc0',hg:'#a87a7a',hi:.88,k:'#ffc890',ki:1.35,bg:'#8a4a4a',tb:.9},tsukiyo:{h:'#b8c0ec',hg:'#50507c',hi:.74,k:'#c4ccf8',ki:.66,bg:'#1c1e3c',mi:.5,tb:.5},hora:{h:'#b8b4d4',hg:'#504a64',hi:.70,k:'#d0c8ec',ki:.62,bg:'#1c1828',mi:.3,tb:.5},mizu:{h:'#c4ecfc',hg:'#5a8ab4',hi:.90,k:'#dff6ff',ki:.95,bg:'#1e5478',mi:.3},akari:{h:'#ffe4bc',hg:'#8a6448',hi:.78,k:'#ffd8a0',ki:1.10,bg:'#3a2418',tb:.7},yukibi:{h:'#f2f6ff',hg:'#b0b8cc',hi:.90,k:'#fff8ec',ki:1.1,bg:'#5c6e8c'},moya:{h:'#dce4ec',hg:'#8c94a0',hi:.86,k:'#f0ece0',ki:.80,bg:'#4c545e'},yami:{h:'#8088b8',hg:'#343452',hi:.60,k:'#98a0d4',ki:.44,bg:'#0e0e20',mi:.3,tb:.4},kin:{h:'#fff0cc',hg:'#d8a860',hi:.96,k:'#ffe4a4',ki:1.5,bg:'#a8743a'}});
/* ── 光の色を、場面の途中で変える時：B.light(B.LT.名,秒) ── */
/* ── 物語のみじかい書き方 ── */
const{wait:w,clamp:cl}=NK;
D.SU=()=>{const{put,stand,enter,say,read,guide,hop,add,burst,splash,fly,osu,V,sfx,hiku,harau,hitotsu}=H;const c=()=>H.c,U=()=>H.U;
 const kao=(L,f)=>[].concat(L).forEach(n=>c()[n].face(f)),pyon=(L,h=.3)=>[].concat(L).forEach((n,i)=>wait(i*.05).then(()=>hop(n,h)));
 /* せりふ：'名 顔!' の ! は大きい声 */
 const Y=(who,tx)=>{const[n,f='happy']=who.split(' '),k=f.endsWith('!');return say(n,tx,{f:k?f.slice(0,-1):f,...(k?{k:'big'}:{})})};
 const kuru=async(...L)=>{for(const[n,x,z,y=0,s=.80,h=0]of L)put(n,x,z,y,h,s);await stand(L.map(a=>a[0]))};
 const ugoku=(n,x,z,d=.8,h=0,y=0)=>{const k=c()[n],a=k.root.position.clone();k.nuke=1;return tween(d,(v,u)=>{const e=u*u*(3-2*u);k.root.position.set(mix(a.x,x,e),mix(a.y,y,e)+h*S(u*PI)*S(u*PI),mix(a.z,z,e))},'lin').then(()=>{k.nuke=0})};
 /* しかけ：おす・ひく・はらう・さわる */
 const OSU=(tx,p,sec,f,s)=>{guide(tx);return osu(()=>V(...p),sec,f,s)};
 const HIKU=(tx,p,d,f,o)=>{guide(tx);return hiku(()=>V(...p),d,f,{sp:.6,...o})};
 const HARAU=(tx,p,d,n,f)=>{guide(tx);return harau(()=>V(...p),d,n,f)};
 const TAP=(tx,p,r=92)=>{guide(tx);return U().pick([{pos:()=>V(...p),r}],{d:.3})};
 const TAPS=(tx,L,f,o)=>hitotsu(L.map((p,i)=>({i,p,pos:()=>typeof p==='function'?p():p.isObject3D?p.getWorldPosition(new T.Vector3()).add(V(0,p.ty||.2,0)):V(...p)})),tx,(q,n)=>f(q.p.isObject3D?q.p:q,n),o);
 const ERABU=async(q,a,b)=>{const r=await U().choice(NK.t(q),[NK.t(a),NK.t(b)]);H.M.tome=r===0;H.save();return r===0};
 const nobi=(o,s1,d=.8)=>{const s0=o.scale.x;return tween(d,v=>o.scale.setScalar(Math.max(.01,mix(s0,s1,v))),'back')};
 const yuku=(o,x,y,z,d=1,h=0)=>{const a=o.position.clone();return tween(d,(v,u)=>{const e=u*u*(3-2*u);o.position.set(mix(a.x,x,e),mix(a.y,y,e)+h*4*u*(1-u),mix(a.z,z,e))},'lin')};
 const fx=f=>B.fx.push(f),mo=(L,x,y,z,s=1,ry=0)=>{const g=MO(L);g.rotation.y=ry;g.scale.setScalar(s);return add(g,x,y,z)};
 const kirari=(x,y,z,n=20,cs=['#ffe27a','#fff','#8ad0f0'],sp=1.9)=>{sfx('chime');burst(x,y,z,n,cs,sp)};
 /* みんなが あつまる おいわい */
 const MINNA=async(sp,tx,who,a,b,f2)=>{const N=f2.N,al=N.flat();await enter(sp,H.nara24(N));al.forEach(n=>{c()[n].face('happy');c()[n].look=NK.camera.position});await read(tx);if(who)await Y(...who);if(a)await Y(...a);pyon(al,.2);await H.wakeru(al,s=>{const g=f2.mk(s);g.scale.setScalar((s>.9?.95:s>.5?.74:.36)*(f2.s||1));return g},[0,.04,4.70],{t1:f2.t1,t2:f2.t2});al.forEach(n=>c()[n].act='');await read(b)};
 const OSHIE=async(ya,no,nashi)=>{await enter('oshie',[['hai',0,2.7]]);const t=NK.t,v={na:H.na()};await H.takara(H.M.tome===true?t(ya,v):H.M.tome===false?t(no,v):t(nashi))};
 return{kao,pyon,Y,kuru,ugoku,OSU,HIKU,HARAU,TAP,TAPS,ERABU,nobi,yuku,fx,mo,kirari,MINNA,OSHIE,put,stand,enter,say,read,guide,hop,add,burst,splash,fly,V,sfx,NAG:async tx=>{if(NK.card.made)await read(tx,{na:H.na()})}}};
D.N24=m=>{/* m=まえの列6匹 */const r=['hai','gin','kemuri','ushi','hyou','ginge','koge','kijishiro','chashiro','sabi','saba','siam','cream','abi','usumike','lilac','kinme','tare','boss','shiro','kuro','chatora','mike','hachi'].filter(n=>!m.includes(n));return[r.slice(0,6),r.slice(6,12),r.slice(12,18),m]};
/* ── ケーキなど、分ける食べ物 ── */
D.keeki=(a,b,top)=>s=>{const L=[['c','#f4f0e8',.56,.52,.04,0,.02,0],['c',a,.42,.44,.26,0,.17,0],['c',b,.425,.425,.06,0,.31,0]];for(let i=0;i<9;i++)L.push(['s',b,.055,.38*S(i*.698),.34,.38*Co(i*.698)]);return MO([...L,...top])};
/* ── 24匹の服 ── th={iro:[[a,b,eri]…],bou:[…],ao:[上に着る物…]}　主役は m に書く */
const fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];D.fk=fk;
D.YOFUKU=(th,m)=>{const A='boss,chatora,kuro,shiro,mike,hachi,sabi,siam,saba,hai,chashiro,koge,cream,abi,usumike,gin,hyou,ginge,lilac,kemuri,kijishiro,kinme,ushi,tare'.split(','),pt=['muji','shima','kasuri','ichimatsu','mame','ume'],W={};A.forEach((n,i)=>{if(m[n]){W[n]=m[n];return}const q=th.iro[i%th.iro.length],L=[fk(q[0],q[1],pt[(i*5+1)%6],q[2]||'#fff',{f:[.05,.10,.13][i%3],...(i%2?{btn:q[2]||'#fff'}:{})})],a=(th.ao||[])[i%((th.ao||[]).length||1)],b=th.bou[(i*3+1)%th.bou.length];if(a)L.push(typeof a[1]==='function'?[a[0],a[1](q)]:a);if(b)L.push(typeof b[1]==='function'?[b[0],b[1](q)]:b);W[n]=L});NK.WEAR=W;NK.wearAll=()=>{for(const k in W)NK.wear(NK.cats[k],W[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)}};
const b_=(k,x={})=>['bou',q=>({k,a:q[0],b:q[1],...x})];D.bo=b_;D.rib=(x=0)=>['kazari',q=>({k:'ribon',a:q[0],b:q[1],x})];D.man=(f,t)=>['mant',q=>({a:q[0],b:q[1],fuchi:f||'#fff4e0',tome:t||'#f0c95a',y:-.55})];
}
{/* 表紙の もよう・曲・たからものの部屋 */
const K=NK.audio.kyoku,D=NK.DG,F=NK.FD;
D.moyo=e=>(g,w,h)=>{g.fillStyle=g.strokeStyle;for(let y=0;y<8;y++)for(let x=0;x<10;x++){g.save();g.translate(x*145+(y%2)*72,y*128+30);g.scale(.52,.52);(x+y)%2||!e[1]?e[0](g,0,0):e[1](g,0,0);g.restore()}};
D.heya=(cs,es,o)=>{NK.B.spreads.oshie=NK.SK.oshie(cs,es.map(k=>typeof k==='string'?F.E[k]:k),o||{})};
const k=(n,b,t,M,C,d)=>K(n,{b,k:t,M,C:C.split('|'),...(d?{d:1}:{})});
k('hashiru',.20,329.6,'0 . 4 7 12 . 7 4 5 . 9 12 17 . 12 9 7 . 11 14 7 . 5 2 0 4 7 4 0 . . . 9 . 7 9 12 . 9 7 5 . 9 5 2 . 5 9 7 5 4 2 7 . 5 4 0 . 7 . 12 . . .','0 4 7|0 4 7|5 9 12|5 9 12|7 11 14|7 11 14|0 4 7|0 4 7|9 12 16|9 12 16|5 9 12|2 5 9|7 11 14|7 11 14|0 4 7|0 7 12',1);
k('nazo',.33,220,'0 . 3 . 7 6 . 3 0 . . . 2 . 3 . 5 . 8 . 7 5 . 2 -1 . . . 0 . . . 0 3 7 . 10 . 8 7 5 . 3 2 . . . . 8 . 7 5 3 . 2 -1 0 . . . . . . .','0 3 7|0 3 7|7 11 14|7 11 14|5 8 12|5 8 12|7 11 14|0 3 7|0 3 7|3 7 10|5 8 12|7 11 14|5 8 12|7 11 14|0 3 7|0 7 12',1);
k('yurayura',.44,293.7,'7 . . 9 . . 12 . . 11 . . 9 . 7 . 5 . . 7 . . 9 . . 7 . . . . . . 7 . . 9 . . 12 . . 14 . . 16 . 14 . 12 . 9 . 7 . 5 . 4 . 2 . 0 . . .','0 4 7|5 9 12|7 11 14|0 4 7|5 9 12|2 5 9|7 11 14|7 11 14|0 4 7|5 9 12|9 12 16|4 7 11|5 9 12|0 4 7|7 11 14|0 7 12');
k('okashi',.24,349.2,'0 2 4 . 4 . 2 4 5 . 4 2 0 . . . 7 9 11 . 11 . 9 11 12 . 11 9 7 . . . 12 . 11 . 9 . 7 . 5 7 9 7 5 . 4 . 2 . 4 . 5 . 2 . 0 . 7 . 0 . . .','0 4 7|0 4 7|5 9 12|0 4 7|7 11 14|7 11 14|0 4 7|7 11 14|5 9 12|0 4 7|5 9 12|2 5 9|7 11 14|7 11 14|0 4 7|0 7 12',1);
k('shizuka',.56,261.6,'0 . 4 . 7 . . . 9 . 7 . 4 . . . 5 . 4 . 2 . 0 . 2 . . . . . . . 4 . 7 . 11 . 9 . 7 . . . 5 . 4 . 2 . 4 . 0 . . . . . . .','0 4 7|4 7 11|5 9 12|0 4 7|5 9 12|2 5 9|7 11 14|7 11 14|9 12 16|5 9 12|0 4 7|2 5 9|7 11 14|0 7 12');
k('dojo',.25,220,'0 . 0 3 5 . 7 . 10 . 7 5 3 . 0 . 5 . 5 7 10 . 12 . 10 7 5 . 7 . . . 12 . 12 10 7 . 10 . 7 5 3 . 5 . 3 . 0 . 3 . 5 7 5 3 0 . . . 0 . . .','0 7 12|0 7 12|3 7 10|0 7 12|5 10 12|5 10 12|3 7 10|7 10 14|0 7 12|3 7 10|5 10 12|0 7 12|3 7 10|5 10 12|0 7 12|0 7 12',1);
}
