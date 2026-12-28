const $=i=>document.getElementById(i),SPIN=['front','fr','right','br','back','bl','left','fl'].map(k=>'pony_'+k),POSES=[...SPIN,'pony_low','pony_w1','pony_w2'];
for(const k of POSES)FOOT[k]=545/576;
const FD='"Zen Maru Gothic","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif',FL='"Klee One","Hiragino Mincho ProN","Yu Mincho",serif';
let W=null,D={...DEF},mode='',view='name',ready=null;
// ---- 送るデータ ⇔ 住所の末尾（英数字とハイフンだけ） ----
function pack(d){const r=RELS[d.r]||RELS[10],ti=r.t.indexOf(d.m),gi=GREETS.indexOf(d.g);const a=[d.r,ti>=0?ti:d.m,gi>=0?gi:d.g,d.to,d.h,d.f,d.c,d.x,d.v];let s='';for(const b of new TextEncoder().encode(JSON.stringify(a)))s+=String.fromCharCode(b);return'm-'+btoa(s).replace(/=+$/,'').replace(/-/g,'').replace(/\+/g,'-p').replace(/\//g,'-s')}
function unpack(h){try{h=h.replace(/^#/,'');if(!h.startsWith('m-'))return null;const s=atob(h.slice(2).replace(/-p/g,'+').replace(/-s/g,'/'));const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(s,c=>c.charCodeAt(0))));const r=RELS[a[0]]?a[0]:10,t=(v,n)=>String(v??'').slice(0,n);return{r,m:typeof a[1]==='number'?RELS[r].t[a[1]]||RELS[r].t[0]:t(a[1],200),g:typeof a[2]==='number'?GREETS[a[2]]||GREETS[2]:t(a[2],24),to:t(a[3],24),h:HON.includes(a[4])?a[4]:'様',f:t(a[5],24),c:t(a[6],40),x:t(a[7],60),v:a[8]?1:0}}catch(e){return null}}
const hon=d=>d.h==='（なし）'?'':d.h;

const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function chunk(s,n){const a=[...s];if(a.length<=n)return[s];const k=Math.ceil(a.length/n),q=Math.ceil(a.length/k),o=[];for(let i=0;i<a.length;i+=q)o.push(a.slice(i,i+q).join(''));return o}

const A={},PZ=-3.6;
function cast(){A.po=W.sheep(W.s,'pony_front',8.4);A.po.position.set(0,gy(0,PZ),PZ)}
// ---- あいさつの灯り、お名前の灯り ----
let GL=[],NL=null;
function greetTex(d){for(const g of GL){W.lan.remove(g.m);g.m.userData.t.dispose()}GL=[];const ln=(d.g||GREETS[2]).trim().split(/[\s　]+/).flatMap(l=>chunk(l,8)).slice(0,4),m=Math.max(...ln.map(l=>[...l].length)),z=Math.min(23/m,11.5/ln.length/1.14,4.3);let Y=14.4-z*.57;for(const l of ln){const a=[...l];a.forEach((k,i)=>{const g=W.lantern(k,z/2.3);g.visible=false;GL.push({m:g,x:(i-(a.length-1)/2)*z,y:Y,s:z/2.3})});Y-=z*1.14}}
function parts(d){const h=hon(d),nm=(d.to||'').trim();return{ps:nm?nm.replace(/(株式会社|有限会社|合同会社)/g,' $1 ').trim().split(/[\s　]+/):['あなた'],hh:nm?h:'へ'}}
function nameTex(d){const{ps,hh}=parts(d),all=ps.join('　')+(hh.length>1?'　':'')+hh;let ln=[all];if([...all].length>9){ln=[];let cur='';for(const p of[...ps.slice(0,-1),ps.at(-1)+hh])for(const q of chunk(p,8)){if([...(cur+q)].length>8&&cur){ln.push(cur);cur=q}else cur=cur?cur+'　'+q:q}ln.push(cur)}
 const n=Math.max(4,...ln.map(l=>[...l].length)),q=140,w=(n+2.1)*q,hg=(ln.length*1.14+1.5)*q,k=Math.min(1,1700/w);if(NL){W.lan.remove(NL);NL.userData.t.dispose()}const t=W.canvas(w*k|0,hg*k|0,x=>{x.scale(k,k);const g=x.createLinearGradient(0,0,0,hg);g.addColorStop(0,'#ff9c48');g.addColorStop(.5,'#ffd488');g.addColorStop(1,'#fff0b8');x.fillStyle=g;x.beginPath();x.roundRect(8,26,w-16,hg-52,hg*.42);x.fill();x.strokeStyle='rgba(190,80,20,.20)';x.lineWidth=4;for(let y=70;y<hg-60;y+=34){x.beginPath();x.moveTo(12,y);x.lineTo(w-12,y);x.stroke()}x.fillStyle='#8f1d2c';for(const y of[2,hg-44]){x.beginPath();x.roundRect(w*.2,y,w*.6,42,14);x.fill()}x.textAlign='center';x.textBaseline='middle';x.font=`900 ${q*.95}px ${FD}`;x.lineJoin='round';ln.forEach((l,i)=>{const y=hg/2+(i-(ln.length-1)/2)*q*1.14+q*.04;x.strokeStyle='rgba(255,248,220,.95)';x.lineWidth=16;x.strokeText(l,w/2,y);x.fillStyle='#8f1420';x.fillText(l,w/2,y)})});
 const H=Math.min(10.6*hg/w,5.4),wd=H*w/hg;NL=new T3.Group();NL.userData={t,h:H};const p=new T3.Mesh(new T3.PlaneGeometry(wd,H),new T3.MeshBasicMaterial({map:t,transparent:true}));p.position.z=.5;NL.add(p);const g=W.glow(NL,0,0,-.6,1,0xff9a40,.6);g.scale.set(wd*1.9,H*2.6,1);NL.visible=false;W.lan.add(NL)}
async function texts(d){try{const s=[d.to,hon(d),d.f,d.g,'あなたへz',d.m,d.c,d.x].join('');await Promise.race([Promise.all([document.fonts.load(`900 40px ${FD}`,s),document.fonts.load(`700 40px ${FD}`,s),document.fonts.load(`600 40px ${FL}`,s)]),new Promise(r=>setTimeout(r,3500))])}catch(e){}if(!W)return;greetTex(d);nameTex(d);S.fk='';S.mk=''}
function load(){return ready||=(async()=>{await W.load(POSES,v=>{$('ldb').style.width=v*100+'%'});cast()})()}
const S={},ease=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const lerpQ=(a,b,t)=>({p:a.p.map((v,i)=>mix(v,b.p[i],t)),l:a.l.map((v,i)=>mix(v,b.l[i],t)),f:mix(a.f,b.f,t),ox:mix(a.ox||0,b.ox||0,t),oy:mix(a.oy||0,b.oy||0,t)});
function fq(w,h,X,Y,f,c,tilt,rx=.5,ry=.5,rw=1,rh=1){const t=Math.tan(f*Math.PI/360),d=Math.max(Y/(2*t*rh),X/(2*t*w/h*rw));return{p:[c[0],c[1]+d*tilt,d],l:[c[0],c[1],0],f,ox:(.5-rx)*w,oy:(.5-ry)*h}}
function cams(w,h){const L=w>h*.92,P=!L;return{L,room:P?fq(w,h,11.9,21.6,34,[0,.35],.0,.5,.475,1,.99):fq(w,h,24,16.6,34,[0,.35],.0),in:{p:[0,.4,1.2],l:[0,-.6,-8],f:52},near:P?fq(w,h,12.4,22,44,[0,1.4],.03,.5,.47):fq(w,h,20,17.5,44,[0,.6],.03),end:L?fq(w,h,29,30,36,[0,6],.0,.275,.5,.5,.95):fq(w,h,25.5,30,36,[0,6.1],.0,.5,.32,.98,.515)}}
// ---- くもり窓に書くお名前 ----
function plan(d){const{ps,hh}=parts(d),gw=W.gw,gh=W.gh,rw=gw*.88,rh=gh*(W.wL?.56:.44);const c=[[ps.join('')+hh],[...ps.slice(0,-1),ps.at(-1)+hh],[...ps,hh].filter(Boolean)];for(const n of[4,5,6,8])c.push([...ps.slice(0,-1),ps.at(-1)+hh].flatMap(l=>chunk(l,n)));let b=null;for(const L of c){const m=Math.max(...L.map(l=>[...l].length)),s=Math.min(rw/m,rh/L.length/1.1,W.wL?3.4:3);if(!b||s>b.s*1.02)b={s,L}}const cy=gh/2-.35-rh/2,o=[];b.L.forEach((l,j)=>[...l].forEach((k,i,a)=>o.push({k,x:(i-(a.length-1)/2)*b.s,y:cy-(j-(b.L.length-1)/2)*b.s*1.1,s:b.s})));return o}
function dab(c,x,y,r){const q=W.fx,k=W.fogC.width/W.gw,X=v=>(v+W.gw/2)*k,Y=v=>(W.gh/2-v)*k;q.save();q.beginPath();q.arc(X(x),Y(y),r*k,0,7);q.clip();q.font=`${c.s*k>110?700:500} ${c.s*k*.94}px ${FD}`;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#000';q.strokeStyle='rgba(0,0,0,.55)';q.lineWidth=c.s*k*.022;q.fillText(c.k,X(c.x),Y(c.y)+c.s*k*.04);q.strokeText(c.k,X(c.x),Y(c.y)+c.s*k*.04);q.restore();W.fogT.needsUpdate=true}
function drips(){S.dr=[];for(const c of S.pl)for(let i=0;i<2;i++)if(Math.random()<Math.min(.75,3.6/S.pl.length))S.dr.push({x:c.x+(Math.random()-.5)*c.s*.7,y:c.y-c.s*(.2+.25*Math.random()),v:0,w:Math.random()*2.5,l:.5+Math.random()*2.6,r:c.s*(.02+.016*Math.random())})}
function drip(dt){for(const d of S.dr||[]){d.w-=dt;if(d.w>0||d.l<=0)continue;d.v+=((Math.sin(S.T*2+d.x*9)>-.2?1.1:.12)-d.v)*Math.min(1,dt*3);const s=d.v*dt;d.y-=s;d.l-=s;d.x+=Math.sin(d.y*5+d.x)*.004;W.wipe(d.x,d.y,d.r*2.1,.8)}}
// ---- 進行 ----
function outside(v){W.lan.visible=v;for(const g of W.far2)g.visible=v}
function reset(){Object.assign(S,{ph:'idle',t:0,T:S.T||0,mx:0,my:0,tx:0,ty:0,let:0,drag:null,dr:[],hop:-9,auto:false,at:0,cl:0,ci:-1,room:true,rel:[]});S.cell=new Set();$('letter').classList.remove('on');$('end').hidden=true;$('back').hidden=mode!=='try';$('skip').hidden=false;$('cnt').textContent='';$('fl').style.opacity=0;W.window(cams(innerWidth,innerHeight).L);W.fogReset();W.sash.rotation.y=0;W.star.visible=false;outside(false);if(NL)NL.visible=false;for(const g of GL)g.m.visible=false;A.po.position.x=0;A.po.visible=false;hint('窓を とんとん してください','knock');const n=(D.to||'あなた')+(D.to?hon(D):'');$('sr').textContent=`${n}あての、年末のごあいさつです。くもった窓の外に、だれかいるようです。`}
function hint(s,act){const h=$('hint');h.hidden=!s;h.textContent=s;h.dataset.a=act||''}
function go(p){S.ph=p;S.t=0;const n=(D.to||'あなた')+(D.to?hon(D):'');
 if(p==='knock'){hint('');Snd.knock()}
 if(p==='write'){S.pl=plan(D);S.ci=-1;W.star.visible=true}
 if(p==='wait'){W.star.visible=false;drips();hint('ゆびで くもりを ふいてください','wipe');$('sr').textContent=`くもった窓に、${n}、と書かれました。`}
 if(p==='clear'){hint('');S.drag=null}
 if(p==='open'){Snd.open()}
 if(p==='near'){S.room=false;outside(true);NL.visible=true;Snd.rise();$('sr').textContent=`窓が開き、ポニーが、${n}、と書かれた灯りを空へ放ちます。`}
 if(p==='out')Snd.finale();
 if(p==='end'){$('skip').hidden=true;$('end').hidden=false;$('sr').textContent=`${D.g} ${D.m} ${D.f}`}}
function fitLetter(w,h,L){const e=$('letter'),key=[w,h].join();if(e.dataset.k===key)return;e.dataset.k=key;let r;if(L){const l=w*.55,X=Math.min(w-l-24,560),H=Math.min(h-150,430);r=[l,Math.max(56,h/2-H/2-24),X,H]}else{const X=Math.min(w-32,520),t=h*.585;r=[(w-X)/2,t,X,h-t-78]}e.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`;$('cnt').style.cssText=`top:${r[1]-46}px;left:${r[0]+r[2]/2}px`;fit($('lt'),r);$('end').style.left=L?r[0]+'px':0;$('end').style.right=L?w-r[0]-r[2]+'px':0}
function fit(x,r){const v=D.v,over=()=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1;let z=26;x.style.padding='0';x.classList.add('nw');do{x.style.fontSize=z+'px';z-=.5}while(z>=14&&over());if(over()){x.classList.remove('nw');z=18;do{x.style.fontSize=z+'px';z-=.5}while(z>=12&&over())}
 let q=0;for(const e of x.children)q+=v?e.offsetWidth:e.offsetHeight;const g=Math.max(0,((v?x.clientWidth:x.clientHeight)-q)/2-4);x.style[v?'paddingRight':'paddingTop']=g+'px'}


function onGlass(px,py){const v=new T3.Vector3(px/innerWidth*2-1,1-py/innerHeight*2,.5).unproject(W.cam),c=W.cam.position,k=(.17-c.z)/(v.z-c.z);return[c.x+(v.x-c.x)*k,c.y+(v.y-c.y)*k]}
function clean(x,y,r){W.wipe(x,y,r);const N=W.wL?26:15,M=W.wL?15:19;for(let i=0;i<N;i++)for(let j=0;j<M;j++){const X=((i+.5)/N-.5)*W.gw,Y=((j+.5)/M-.5)*W.gh;if((X-x)**2+(Y-y)**2<r*r*.8)S.cell.add(i*100+j)}S.cl=S.cell.size/(N*M)}
function spark(x,y,n){for(let i=0;i<n;i++){const s=W.sp.find(p=>!p.visible);if(!s)return;s.visible=true;const a=Math.random()*6.28;s.position.set(x,y,.6);s.userData={vx:Math.cos(a)*2,vy:Math.sin(a)*2+.8,t:0};s.scale.setScalar(.35+Math.random()*.5)}}
function sparks(dt){for(const s of W.sp)if(s.visible){const u=s.userData;u.t+=dt;s.position.x+=u.vx*dt;s.position.y+=u.vy*dt;u.vy-=2.4*dt;s.material.opacity=1-u.t/.8;if(u.t>.8)s.visible=false}}
function pony(T,dt,C){const o=A.po.userData.o,ph=S.ph,t=S.t;let p='pony_front',y=0,sq=.012*Math.sin(T*3);if(ph==='knock'){const k=elast((t-.75)/1);A.po.visible=t>.75;y=(1-Math.min(1,k))*-7;if(k>1)y=(k-1)*3}
 if(ph==='write'&&S.pl){const c=S.pl[Math.max(0,S.ci)];p=c?(c.x<-W.gw*.16?'pony_fl':c.x>W.gw*.16?'pony_fr':'pony_low'):'pony_low'}
 if(ph==='wait'){const m=S.drag;p=m?(m.gx<-1.2?'pony_fl':m.gx>1.2?'pony_fr':'pony_front'):['pony_front','pony_fl','pony_front','pony_fr'][Math.floor(T*.8)%4]}
 const j=(s,d)=>cl((T-s)/d);let z=0;if(ph==='clear'||ph==='open'||S.pv){y=Math.abs(Math.sin(T*6))*.8;p=['pony_w1','pony_front','pony_w2','pony_front'][Math.floor(T*6)%4]}
 if(ph==='near'){z=cl((t-.5)/1.1);if(z<=0||z>=1){p=t>1.4?'pony_low':'pony_front';z=0}}
 if(ph==='out'||ph==='end'||ph==='pvart'){z=j(S.hop,1.0);if(z<=0||z>=1){z=0;p=Math.sin(T*.55)>.35?'pony_low':['pony_w1','pony_front','pony_w2','pony_front'][Math.floor(T*3)%4]}}
 if(z>0&&z<1){p=SPIN[Math.floor(z*8)%8];y=Math.sin(z*3.1416)*2.3}W.set(o,p);o.position.y=y;const gs=ph==='pvart'||ph==='end'?1.5:ph==='out'?mix(1,1.5,ease(t/2.4)):1;A.po.scale.setScalar(gs);o.scale.set(1-sq,1+sq,1);o.userData.sh.material.opacity=.42*cl(1-Math.abs(y)*.3)}
function lights(T,dt,u,near){ // u：外へ引き始めてからの秒数
 const k=near?0:ease(cl(u/2.4)),h=NL.userData.h,a=near?elast((S.t-.8)/1.5):1,s2=Math.min(1.15,4.2/h);NL.visible=a>0;NL.position.set(Math.sin(T*.8)*.18*(1+k),mix(near?mix(-2,5.6,ease((S.t-.8)/1.8)):5.6,17.3,k)+Math.sin(T*1.1)*.18,mix(-1.6,-6,k));NL.scale.setScalar(Math.max(.001,a)*mix(near||1?(S.nar?.92:1):1,s2,k));NL.rotation.z=Math.sin(T*.9)*.025;
 GL.forEach((g,i)=>{const e=ease((u-.5-(i*37%GL.length)*.085)/2.3);g.m.visible=!near&&u>.5;g.m.position.set(mix(g.x*.4+Math.sin(i*2.1)*7,g.x,e)+Math.sin(T*.8+i*1.7)*.09,mix(-7,g.y,e)+Math.sin(T*1.2+i)*.14,mix(-22,-6,e));g.m.rotation.set(0,Math.sin(T*.7+i)*.12,Math.sin(T*.9+i*1.3)*.045);g.m.scale.setScalar(g.s*mix(.4,1,e))});
 for(const f of W.far2){const d=f.userData;d.r+=dt*.028*d.v;if(d.r>1)d.r-=1;const v=near?0:sm(0,2,u);f.position.set(d.x+Math.sin(T*.4+d.x)*1.2,-6+d.r*52,d.z);f.scale.set(2.3,2.7,1);f.material.opacity=v*.95*Math.min(1,d.r*9)*(1-d.r*.6)}
 for(const r of S.rel||[]){r.t+=dt;r.g.position.y+=dt*3.4;r.g.position.x+=Math.sin(T*1.4+r.t)*dt*.7;r.g.material.opacity=cl(4.5-r.t)}S.rel=(S.rel||[]).filter(r=>r.t<4.5||(W.s.remove(r.g),0))}
function snow(dt){W.moon.position.x=S.nar&&mode!=='make'?15:26;const P=W.P,T=S.T;for(let i=0;i<W.np;i++){const j=i*3;P[j]+=Math.sin(T*.9+i)*.5*dt;P[j+1]-=(1.5+(i%7)*.18)*dt;if(P[j+1]<-7){P[j+1]=27;P[j]=(Math.random()-.5)*50}}W.sg.attributes.position.needsUpdate=true}
function steam(T){for(const s of W.stm){const q=(T*.28+s.userData.i/3)%1;s.position.set(W.cup[0]+Math.sin(q*6+s.userData.i)*.18,W.cup[1]+q*2.1,W.cup[2]);s.scale.setScalar(.6+q*1.2);s.material.opacity=Math.sin(q*3.14)*.33}}
function tick(dt){const w=innerWidth,h=innerHeight;S.w=w;S.h=h;W.size(w,h,Math.min(devicePixelRatio||1,w*h>9e5?1.5:2));S.t+=dt;S.T+=dt;const T=S.T,t=S.t,C=cams(w,h);S.nar=!C.L;if(W.wL!==C.L&&S.room){W.window(C.L);W.fogReset();if(S.ph==='write'||S.ph==='wait')go('write')}W.skyU.uT.value=W.gu.uT.value=T;fitLetter(w,h,C.L);S.mx+=(S.tx-S.mx)*Math.min(1,dt*4);S.my+=(S.ty-S.my)*Math.min(1,dt*4);let q=C.room,ph=S.ph;
 if(ph==='idle'){const k=sm(0,1.8,t);q={...q,p:[q.p[0],q.p[1]+(1-k)*2,q.p[2]*(1.22-.22*k)]}}
 if(ph==='knock'&&t>1.9){go('write');ph='write'}
 if(ph==='write'){const n=S.pl.length,ch=Math.min(.5,4.6/n),i=Math.floor(S.t/ch);if(i>=n){if(S.t>n*ch+.15){go('wait');ph='wait'}}else{if(i!==S.ci){S.ci=i;Snd.box([74,78,81,83,86,88,90,93][i%8],.3)}const c=S.pl[i];for(let k=0;k<4;k++){const f=cl(((S.t-dt*(k/4))%ch)/ch),x=c.x+Math.sin(f*19)*c.s*.36,y=c.y+c.s*(.5-f*1.05);dab(c,x,y,c.s*.34);if(!k){W.star.position.set(x+.1,y-.1,.7);W.star.material.rotation=T*3;if(Math.random()<.35)spark(x,y,1)}}if((S.t%ch)/ch>.9)dab(c,c.x,c.y,c.s)}}
 if(ph==='wait'){drip(dt);if(S.auto){S.at+=dt;const f=S.at/2.2;clean(Math.sin(f*17)*W.gw*.42,W.gh*(.5-f),1.35);if(f>1)S.cl=1}if(S.cl>.5&&S.t>.8){go('clear');ph='clear'}}
 if(ph==='clear'){const f=S.t/.85;for(let k=0;k<3;k++){const g=cl(f-k*.012);for(let y=-.5;y<=.5;y+=.1)W.wipe(W.gw*(g*1.24-.62)+y*1.5,y*W.gh,1.1)}if(Math.random()<.6)spark(W.gw*(f-.5),(Math.random()-.5)*W.gh,1);if(f>=1.15){W.fx.fillStyle='#000';W.fx.fillRect(0,0,9999,9999);W.fogT.needsUpdate=true;go('open');ph='open'}}
 if(ph==='open'){W.sash.rotation.y=ease(S.t/1.7)*1.95;q=lerpQ(C.room,C.in,ease((S.t-.55)/2.1));$('fl').style.opacity=sm(2.0,2.5,S.t);if(S.t>2.6){go('near');ph='near'}}
 let near=false,u=0;if(ph==='near'){near=true;$('fl').style.opacity=1-sm(0,.8,S.t);q=lerpQ({...C.near,p:[C.near.p[0],C.near.p[1]-1,C.near.p[2]*.72]},C.near,sm(0,1.6,S.t));if(S.t>4.6){go('out');ph='out';near=false}}
 if(ph==='out'||ph==='end'){u=ph==='end'?99:S.t;q=lerpQ(C.near,C.end,ease(u/2.5));if(u>2.8&&!S.let){S.let=1;$('letter').classList.add('on')}if(ph==='out'&&u>4.3)go('end')}
 pony(T,dt,C);if(!S.room)lights(T,dt,u,near);else{steam(T);sparks(dt)}snow(dt);const px=S.room?(ph==='wait'?.0:.35):.9;q={...q,p:[q.p[0]+S.mx*px+Math.sin(T*.6)*px*.25,q.p[1]-S.my*px*.4,q.p[2]]};W.look(q);W.renderAll(S.room)}
let lt=0;function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-lt)/1000||.016);lt=n;if(!self.__test)frame(dt)}
function frame(dt){if(!W)return;if((mode==='show'||mode==='try')&&S.ph)tick(dt);else if(mode==='make')prev(dt)}
function prev(dt){const b=$('pv').getBoundingClientRect();if(b.bottom<0||b.top>innerHeight||!b.width||!A.po||!NL)return;S.T=(S.T||0)+dt;const T=S.T,w=b.width,h=b.height,nm=view==='name';S.nar=true;W.size(w,h,Math.min(2,devicePixelRatio||1));W.window(false);W.sash.rotation.y=0;W.star.visible=false;W.skyU.uT.value=W.gu.uT.value=T;A.po.visible=true;outside(!nm);if(nm&&S.fk!=='ok'){S.fk='ok';W.fogReset();S.pl=plan(D);for(const c of S.pl)dab(c,c.x,c.y,c.s)}S.ph=nm?'write':'pvart';S.ci=-1;S.pv=false;pony(T,dt);if(nm)steam(T);else lights(T,dt,99,false);snow(dt);W.look(nm?fq(w,h,11.6,17,34,[0,0],0):fq(w,h,25.5,30,36,[0,6.1],0,.5,.5,.98,.98));W.renderAll(nm)}
function letter(){const a=$('lt');a.className=D.v?'v':'';$('letter').dataset.k='';$('lm').textContent=D.m;$('lf').textContent=D.f;$('lc').textContent=D.c;$('lx').textContent=D.x;$('ld').textContent=D.v?'二〇二六年 歳末':'2026年 歳末'}
async function show(d,m){D=d;mode=m;S.ph='';document.body.className='st';$('maker').hidden=true;$('stage').hidden=false;letter();$('ld0').hidden=false;if(!W){document.body.classList.add('nogl');$('ld0').hidden=true;$('letter').classList.add('on');$('end').hidden=false;$('letter').style.cssText='';$('lt').style.fontSize='17px';return}$('stage').prepend($('cv'));await Promise.all([load(),texts(d)]);$('ld0').hidden=true;reset();if(matchMedia('(prefers-reduced-motion:reduce)').matches)skip()}
function skip(){S.let=1;S.room=false;hint('');outside(true);NL.visible=true;A.po.visible=true;$('fl').style.opacity=0;$('letter').classList.add('on');go('end')}
function make(d){if(d)D=d;mode='make';document.body.className='';$('stage').hidden=true;$('maker').hidden=false;if(W){$('pv').prepend($('cv'));load()}fill();scrollTo(0,0)}
// ---- つくる画面 ----
let touched=false,tm=0;const chips=(id,a,cur,fn)=>{const e=$(id);e.replaceChildren(...a.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-pressed',i===cur);b.onclick=()=>fn(i);return b}))};
function fill(){for(const k of['to','f','c','x','g','m'])if($(k).value!==D[k])$(k).value=D[k];$('h').value=D.h;chrome();redraw()}
function chrome(){const r=RELS[D.r];chips('rels',RELS.map(r=>r.n),D.r,i=>{const o=D.m,ed=touched&&!RELS.some(r=>r.t.includes(o));D.r=i;D.h=RELS[i].h;D.g=GREETS[RELS[i].g];if(!ed)D.m=RELS[i].t[0];$('keep').hidden=!ed;view='art';fill()});chips('greets',GREETS,GREETS.indexOf(D.g),i=>{D.g=GREETS[i];view='art';fill()});chips('tpls',r.t.map((_,i)=>`${r.n}の文例 ${i+1}`),r.t.indexOf(D.m),i=>{D.m=r.t[i];touched=false;$('keep').hidden=true;fill()});chips('dirs',['たて書き','よこ書き'],D.v?0:1,i=>{D.v=i?0:1;fill()});chips('vw',['窓のお名前','挨拶状'],view==='name'?0:1,i=>{view=i?'art':'name';chrome()});
 $('gn').hidden=!(r.up&&SHORT.includes(D.g));$('mc').textContent=`あと${200-[...D.m].length}文字`;const p=$('mp');p.className=D.v?'v':'';p.textContent=[D.m,'',D.v?'二〇二六年 歳末':'2026年 歳末',D.c,D.f||'あなたのお名前'].filter((s,i)=>s||i===1).join('\n');
 const u=link();$('line').href='https://line.me/R/share?text='+encodeURIComponent(`${D.to?D.to+hon(D)+'へ ':''}年末のごあいさつが届いています。くもった窓を、とんとんしてみてください\n${u}`);$('url').value=u;$('need').hidden=!!(D.to&&D.f)}
function redraw(){clearTimeout(tm);tm=setTimeout(()=>mode==='make'&&texts(D),180)}
const link=()=>(PAGE_URL||(/claude/.test(location.hostname)?PREVIEW_URL:location.href.split('#')[0]))+'#'+pack(D);

function init(){try{W=new Mado($('cv'));W.window(false);W.fogReset()}catch(e){W=null;$('cv').remove();if(self.__test)console.error(e)}
 $('h').replaceChildren(...HON.map(s=>new Option(s,s)));
 for(const k of['to','f','c','x','g','m'])$(k).addEventListener('input',()=>{D[k]=$(k).value;if(k==='m')touched=true;if(k==='to')view='name';if(k==='g')view='art';chrome();redraw();save()});
 $('h').addEventListener('change',()=>{D.h=$('h').value;view='name';chrome();redraw();save()});$('f0').onsubmit=e=>e.preventDefault();$('f0').addEventListener('click',()=>save());
 $('demo').onclick=()=>{Snd.go();S.back=D;show(D.to&&D.f?D:{...SAMPLE},'try')};$('play').onclick=()=>{Snd.go();S.back=D;show(D,'try')};
 $('back').onclick=()=>make(S.back);$('skip').onclick=()=>{Snd.go();Snd.finale();skip()};$('again').onclick=()=>{Snd.go();reset()};$('reply').onclick=()=>{if(mode==='try')return make(S.back);const o=D;history.replaceState(null,'',location.pathname+location.search);make({...DEF,r:o.r===6||o.r===7?9:o.r===9?6:10,to:o.f,f:o.to,h:'さん'})};
 $('snd').onclick=()=>{Snd.go();Snd.set(!Snd.on);$('snd').textContent=Snd.on?'音あり':'音なし'};
 $('copy').onclick=async()=>{const m=$('msg');try{await navigator.clipboard.writeText(link());m.textContent='リンクをコピーしました。メールやメッセージに貼って送れます。'}catch(e){$('url').hidden=false;$('url').select();m.textContent='下のリンクを長押しして、コピーしてください。'}};
 $('hint').onclick=()=>{const a=$('hint').dataset.a;Snd.go();if(a==='knock')go('knock');if(a==='wipe'){S.auto=true;S.at=0;hint('');Snd.squeak()}};
 const st=$('stage'),rub=e=>{const g=S.drag;if(!g)return;const p=onGlass(e.clientX,e.clientY),dx=p[0]-g.gx,dy=p[1]-g.gy,l=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(l/.45));for(let i=1;i<=n;i++)clean(g.gx+dx*i/n,g.gy+dy*i/n,W.wL?1.35:1.12);g.gx=p[0];g.gy=p[1];g.d+=l;if(g.d>g.n){g.n=g.d+3.2;Snd.squeak();spark(p[0],p[1],2)}if(S.cl>.18)hint('')};
 st.addEventListener('pointerdown',e=>{if(!W||e.target.closest('button,a,#letter'))return;Snd.go();if(S.ph==='idle'&&S.t>.5)go('knock');else if(S.ph==='wait'){const p=onGlass(e.clientX,e.clientY);S.drag={gx:p[0],gy:p[1],d:0,n:.6};try{st.setPointerCapture(e.pointerId)}catch(_){}rub(e)}else if(S.ph==='end'){const v=new T3.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),r=new T3.Raycaster();r.setFromCamera(v,W.cam);if(r.intersectObject(A.po.userData.o).some(q=>Math.abs(q.uv.x-.5)<.36)){S.hop=S.T;Snd.boing();$('cnt').textContent='よいお年を！'}else{const p=new T3.Vector3(v.x,v.y,.5).unproject(W.cam).sub(W.cam.position).normalize(),k=(-8-W.cam.position.z)/p.z,g=W.glow(W.s,W.cam.position.x+p.x*k,W.cam.position.y+p.y*k,-8,2.6,0xffa850,1);S.rel.push({g,t:0});Snd.box([81,83,86,88,90,93][Math.random()*6|0],.32)}}});
 st.addEventListener('pointermove',e=>{S.tx=cl(e.clientX/innerWidth*2-1,-1,1);S.ty=cl(e.clientY/innerHeight*2-1,-1,1);if(S.ph==='wait')rub(e)});const up=()=>{S.drag=null};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 const start=()=>{const d=unpack(location.hash);if(d)show(d,'show');else{let o=null;try{o=JSON.parse(localStorage.getItem('mado-nenmatsu'))}catch(e){}make(o&&o.m!=null?{...DEF,...o}:null)}};addEventListener('hashchange',()=>{const d=unpack(location.hash);if(d)show(d,'show')});
 const hot=self.claude?.hot;hot?.snapshot?.(()=>({D}));if(hot?.ready)hot.ready(d=>{if(d?.D&&!location.hash)make(d.D);else start()});else start();requestAnimationFrame(loop)}
function save(){try{localStorage.setItem('mado-nenmatsu',JSON.stringify(D))}catch(e){}}
init();

