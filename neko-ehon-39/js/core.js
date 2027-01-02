/* 物語の土台：猫の出し入れ・せりふ・光・しおり（どの話でも共通） */
'use strict';
{
const T=THREE,{wait,tween,until,each,shot,mix,clamp,rnd}=NK,PI=Math.PI,S=Math.sin,V=(x,y,z)=>new T.Vector3(x,y,z);
const t=NK.t,X=NK.story={i:-1},B=NK.B,$=i=>document.getElementById(i);let U,A,c;const sfx=(...a)=>A.sfx(...a),CS=.90;
const NM=X.NM={boss:'くろキジ',chatora:'ちゃトラ',kuro:'くろねこ',shiro:'しろねこ',mike:'みけ',hachi:'ハチワレ',sabi:'サビねこ',siam:'シャム',saba:'サバトラ',hai:'はいいろ',chashiro:'ちゃしろ',koge:'こげちゃ'};
const VO={boss:.80,chatora:.92,kuro:.72,shiro:1.2,mike:1.05,hachi:1.42,sabi:.62,siam:1.26,saba:.76,hai:.9,chashiro:.98,koge:1.12};
const M=X.M={tome:null};
X.setup=()=>{U=NK.ui;A=NK.audio;c=NK.cats};
/* 受け取る人の呼び方 */
const na=X.na=()=>{const d=NK.card.data;return d.r?NK.card.honor(d.r).replace(/\s/g,''):NK.card.minna()?t('みんな'):t('あなた')};

/* ── 猫をならべる・立たせる・たたむ ── */
const all=()=>Object.values(c);
const calm=()=>all().forEach(k=>{k.act='';k.look=null;k.moving=0;k.moveId=(k.moveId||0)+1;k.pose(null).face('normal').snap();k.rate=12;k.on=false;k.kick=0;k.fold=0;k.sc=CS;k.blob.visible=true;k.root.rotation.set(0,0,0);k.tiltG.rotation.set(0,0,0);k.tiltG.position.set(0,0,0);if(k.mochi){k.sqG.remove(k.mochi);k.mochi=null}if(k.hikari){k.root.remove(k.hikari);k.hikari=null}});
const put=(n,x,z,yaw=0,y=0,s=CS)=>{const k=c[n];k.at(x,z,yaw,y);k.sc=s;k.fold=1;k.on=true;return k};
const stand=(L,d=.10)=>Promise.all(L.map((n,i)=>wait(i*d).then(()=>{sfx('pop');const k=c[n];return tween(.55,q=>k.fold=1-q,'back')})));
/* 毎コマ：たたみ具合を形にする */
X.after=()=>{for(const k of all()){if(!k.on){k.root.visible=false;continue}const f=k.fold||0,s=k.sc||CS;k.root.rotation.x=f*PI/2;k.root.scale.set(s,s,s*Math.max(.05,1-.95*clamp(f)));k.root.visible=f<.995}};
B.onFold=q=>{for(const k of all())if(k.on){k.fold=Math.max(k.fold||0,q);k.root.rotation.y*=1-q}};
/* ページを開く */
const HIKI={x:0,y:1.75,z:1.6,w:6.2,h:5.4,pitch:.36,yaw:0};
const enter=async(sp,L)=>{U.clear();const first=B.cur===null;all().forEach(k=>{k.look=null;k.act='';k.moveId=(k.moveId||0)+1;k.moving=0});A.music(NK.EP.music[sp]);shot(HIKI,first?1.9:1.1);if(first)await B.open(sp);else await B.turn(sp);calm();L.forEach(a=>put(...a));const p=B.rise();await wait(.35);stand(L.map(a=>a[0]));await p};
/* 話す：口を動かして、「つぎへ」を待つ */
const say=async(n,tx,o={})=>{const k=c[n],b=t(tx,o.v);if(o.f)k.face(o.f);if(o.m!==0)sfx('meow',o.p||VO[n],o.d||.38,o.q?'q':'meow');let go=true;const end=NK.time+Math.min(2.6,tx.length*.09+.3);const st=each(()=>{k.P.mouth=go&&NK.time<end?.12+.45*Math.abs(S(NK.time*15)):0;return !go});await U.say(k,t(NM[n]),b,o);go=false;k.P.mouth=0};
const read=(s,v)=>U.read(t(s,v)),guide=(s,v)=>U.guide(t(s,v));
const lookAll=(L,v)=>L.forEach(n=>c[n].look=v);
const hop=(n,h=.35,d=.36)=>c[n].hopUp(h,d);
const add=(o,x,y,z)=>{o.position.set(x,y,z);o.traverse(m=>m.userData.keep=1);B.G.add(o);return o};

/* ── 光・しぶき・星 ── */
const burst=(x,y,z,n=16,cols=['#ffe08a','#fff6d8'],sp=1.7,g=2.4)=>{const L=[];for(let i=0;i<n;i++){const s=NK.glow(cols[i%cols.length],rnd(.16,.36),1);s.position.set(x,y,z);const a=rnd(6.28),b=rnd(-.3,1.2);s.v=V(Math.cos(a)*sp*rnd(.4,1),b*sp+.6,S(a)*sp*rnd(.3,.8));B.G.add(s);L.push(s)}let t=0;const id=NK.run();each(dt=>{t+=dt;for(const s of L){s.v.y-=g*dt;s.position.addScaledVector(s.v,dt);s.material.opacity=Math.max(0,1-t/1.1)}if(t>1.1){L.forEach(s=>B.G.remove(s));return true}})};
const splash=(x,z,big=1)=>{sfx('splash');const m=new T.MeshStandardMaterial({color:'#bfeaf6',roughness:.1,transparent:true,opacity:.9}),q=new T.SphereGeometry(.06,8,6),L=[];for(let i=0;i<22;i++){const o=new T.Mesh(q,m);o.position.set(x,.05,z);const a=rnd(6.28);o.v=V(Math.cos(a)*rnd(.3,1.3)*big,rnd(1.6,3.4)*big,S(a)*rnd(.2,.8)*big);o.scale.setScalar(rnd(.5,1.4));B.G.add(o);L.push(o)}const R=[0,.18,.36].map(d=>{const r=new T.Mesh(new T.RingGeometry(.90,1,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthWrite:false}));r.position.set(x,.03,z);r.d=d;B.G.add(r);return r});let t=0;each(dt=>{t+=dt;for(const o of L){o.v.y-=7.5*dt;o.position.addScaledVector(o.v,dt);if(o.position.y<0)o.visible=false}for(const r of R){const k=clamp((t-r.d)/1.2);r.scale.setScalar(.1+k*1.3*big);r.material.opacity=k>0?(1-k)*.7:0}if(t>1.8){[...L,...R].forEach(o=>B.G.remove(o));return true}})};
/* 物を弧を描いて動かす */
const fly=(o,x,y,z,h=1,d=.7,spin=0)=>{const a=o.position.clone(),r=o.rotation.z;return tween(d,(k,t)=>{o.position.set(mix(a.x,x,t),mix(a.y,y,t)+h*4*t*(1-t),mix(a.z,z,t));o.rotation.z=r+spin*t},'lin')};
/* 茶トラが、にぼしを胸にかかえる */
const kakaeru=(k,f)=>{k.sqG.add(f);f.position.set(0,.70,.56);f.rotation.set(.1,0,.12);k.mochi=f;k.pose({alx:-1.35,arx:-1.35,alz:-.32,arz:-.32})};
const oyako=(k,x,z,y=0)=>{/* ひなどり三羽 */return[-.34,0,.34].map((d,i)=>{const h=B.hina();add(h,x+d,y,z+(i===1?.12:0));h.scale.setScalar(.01);wait(.5+i*.12).then(()=>tween(.4,q=>h.scale.setScalar(1.12*q+.01),'back'));B.fx.push((dt,t)=>{h.rotation.z=S(t*(X.furu?26:3)+i)*(X.furu?.07:.05);h.position.y=y+Math.abs(S(t*3.2+i*1.1))*(X.furu?.01:.05)});return h})};

X.P=[];const P=X.P;
const show=(i,on=true)=>{$(i).hidden=!on};
/* ── しおり ── */
const save=()=>{try{localStorage.setItem('eh'+NK.EP.no,JSON.stringify({i:X.i,t:M.tome,g:NK.card.sig}))}catch(e){}};
X.shiori=()=>{try{const o=JSON.parse(localStorage.getItem('eh'+NK.EP.no)||'null');if(o&&o.i>0&&o.i<P.length&&(o.g||'')===(NK.card.sig||'')){if(typeof o.t==='boolean')M.tome=o.t;return o.i}}catch(e){}return 0};
/* ページ i から読む */
X.go=async i=>{NK.newRun();const run=NK.run();A.duck(1);NK.cam.shake=0;U.clear();X.game=null;show('title',false);show('mokujiB');document.body.classList.remove('asobi');document.body.classList.add('yomu');for(;i<P.length;i++){X.i=i;save();$('nom').textContent=`${i+1}／${P.length}`;await P[i].f();if(run!==NK.run())return}};
X.menu=()=>{NK.newRun();A.duck(1);U.clear();X.i=0;save();show('menu');sfx('chime')};
/* ── 表紙 ── */
X.cover=()=>{NK.newRun();U.clear();calm();B.close();A.music('mura');document.body.classList.remove('yomu','asobi');show('mokujiB',false);B.light({...B.LT.hiru,bg:'#4a2c1c'},0);shot({x:0,y:0,z:2.55,w:7.6,h:6.6,pitch:1.18,yaw:0},0);show('title');const n=X.shiori();$('tT').textContent=NK.card.made?t('{na}に、えほんが とどきました',{na:na()}):'';show('tT',NK.card.made);show('tsuzuki',n>0)};
/* ── 長く押す仕掛け：f(進みぐあい0〜1) ── */
const osu=async(pos,sec,f,r=150)=>{let on=0,v=0;U.hint(pos,'hold');U.drag=(x,y,m)=>{if(m<2){const p=NK.project(pos());on=!r||Math.hypot(p.x-x,p.y-y)<r?1:0}else on=0};U.act=()=>{on=2;wait(sec+.3).then(()=>on=0)};await until(dt=>{v=clamp(v+(on?dt/sec:-dt*.35));$('ring').style.setProperty('--p',v);$('ring').classList.toggle('osu',!!on);f(v,on);return v>=1});U.drag=U.act=null;U.hint(null);$('ring').style.setProperty('--p',0)};
NK.H={X,B,M,CS,HIKI,NM,na,put,stand,calm,all,enter,say,read,guide,lookAll,hop,add,burst,splash,fly,osu,show,V,save,sfx,get c(){return c},get U(){return U},get A(){return A}};
}
