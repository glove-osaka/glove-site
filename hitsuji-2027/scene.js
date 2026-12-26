// 動く年賀はがき：場面と動き
const Stage=(()=>{
const cv=document.getElementById('cv'),X0_=cv.getContext('2d');let X=X0_;
let W=0,H=0,D=1,I={},card=null,sc='',t=0,T=0,S={},bg=null,run=false,last=0,cb={},shake=0,flash=0;
const NAMES=[...Object.keys(META),'room','field','ground'];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,u)=>a+(b-a)*u,ez=u=>(u=clamp(u))*u*(3-2*u),out=u=>1-(1-clamp(u))**3,back=u=>{u=clamp(u);const c=1.9;return 1+(c+1)*(u-1)**3+c*(u-1)**2},seg=(a,b)=>clamp((t-a)/(b-a)),TAU=Math.PI*2;
const R=(i,k=0)=>{const v=Math.sin(i*127.1+k*311.7+1.7)*43758.5453;return v-Math.floor(v)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
let once={};const at=(k,time,fn)=>{if(t>=time&&!once[k]){once[k]=1;fn()}};
const go=n=>{sc=n;t=0;once={};cb.scene&&cb.scene(n)};
async function load(p){let n=0;await Promise.all(NAMES.map(k=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{I[k]=i;p&&p(++n/NAMES.length);r()};i.onerror=()=>j(new Error(k));i.src='a/'+k+'.webp'})));atlas()}
// ---- 小さな羊（群れ用） ----
const FP=['sit','sit','banzai','sit','jump','huh','sit','dance','sleep','sit','step','shock'],SZ=[16,32,64,128,256];let AT=[];
function atlas(){AT=SZ.map(s=>FP.map((n,j)=>{const q=FP.indexOf(n);if(q<j)return null;const [w,h]=META[n],m=Math.max(w,h),k=s*.92/m,c=mk(s*1.1,s*1.1),x=c.getContext('2d');x.fillStyle='rgba(8,30,8,.42)';x.beginPath();x.ellipse(s*.55,s*.97,s*.40,s*.11,0,0,TAU);x.fill();x.imageSmoothingQuality='high';let src=I[n],sw=w,sh=h;while(sw*.5>w*k){const d=mk(sw/2,sh/2);d.getContext('2d').drawImage(src,0,0,d.width,d.height);src=d;sw=d.width;sh=d.height}x.drawImage(src,s*.55-w*k/2,s*1.0-h*k,w*k,h*k);return c}));AT.forEach(a=>FP.forEach((n,j)=>{if(!a[j])a[j]=a[FP.indexOf(n)]}))}
function small(j,x,y,h){const px=h*D;let l=0;while(l<SZ.length-1&&SZ[l]<px*.95)l++;const s=h*1.1;X.drawImage(AT[l][j%FP.length],x-s/2,y-s*.91,s,s)}
// ---- 部品 ----
function spr(n,x,y,s,o={}){const[w,h,ax,ay]=META[n];X.save();X.translate(x,y);if(o.a!=null)X.globalAlpha*=clamp(o.a);if(o.rot){const c=(o.mid?h*s*.5:0);X.translate(0,-c);X.rotate(o.rot);X.translate(0,c)}X.scale(s*(o.sx||1)*(o.flip?-1:1),s*(o.sy||1));X.drawImage(I[n],-ax,-ay,w,h);X.restore()}
function bend(n,x,y,s,b,sy=1){const[w,h,ax,ay]=META[n],N=46;if(Math.abs(b)<1)return spr(n,x,y,s,{sy});for(let i=0;i<N;i++){const y0=Math.round(h*i/N),y1=Math.min(h,Math.round(h*(i+1)/N)+1),f=1-(y0+y1)/2/h;X.drawImage(I[n],0,y0,w,y1-y0,x-ax*s+b*f*f,y-(ay-y0)*s*sy,w*s,(y1-y0)*s*sy)}}
function shadow(x,y,w,a=.28){X.fillStyle=`rgba(30,14,0,${a})`;X.beginPath();X.ellipse(x,y,w,w*.17,0,0,TAU);X.fill()}
const lc=new Map;
function letter(ch,fs,style=0){const q=Math.round(fs*D*S.k||fs*D),key=ch+'|'+q+'|'+style;if(lc.has(key))return lc.get(key);const p=q*.32,c=mk(q+p*2,q*1.25+p*2),x=c.getContext('2d');x.font=q+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const cx=c.width/2,cy=c.height/2;
 const st=(w,col)=>{x.lineWidth=q*w;x.strokeStyle=col;x.strokeText(ch,cx,cy)};let g;
 if(style===0){st(.34,'#fffdf6');st(.19,'#8e1210');g=x.createLinearGradient(0,cy-q*.5,0,cy+q*.5);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#ffc53a');g.addColorStop(1,'#f0921a')}
 else{st(.30,'#fffdf6');g=['','#d8322c','#e58a12','#1b8f8a','#e04c86'][style]}
 x.fillStyle=g;x.fillText(ch,cx,cy);lc.set(key,c);return c}
function dl(ch,fs,x,y,rot=0,s=1,style=0){const c=letter(ch,fs,style),k=fs/Math.round(fs*D*S.k||fs*D);X.save();X.translate(x,y);X.rotate(rot);X.scale(s*k,s*k);X.drawImage(c,-c.width/2,-c.height/2);X.restore()}
// 画面いっぱいまでに収まる太い文字
function say(s,x,y,fs,o={}){X.save();X.font=fs+'px '+FF;const w=X.measureText(s).width,mw=o.mw||W*.92;if(w>mw){fs*=mw/w;X.font=fs+'px '+FF}X.translate(x,y);if(o.rot)X.rotate(o.rot);const k=o.s||1;X.scale(k,k);X.globalAlpha*=o.a==null?1:clamp(o.a);X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=fs*.26;X.strokeStyle=o.st||'#8e1210';X.strokeText(s,0,0);X.fillStyle=o.c||'#fffdf6';X.fillText(s,0,0);X.restore()}
function bubble(s,x,y,a=1,fs0){if(a<=0)return;const L=s.split('\n'),fs=fs0||clamp(Math.min(W,H)*.045,15,24);X.save();X.font=fs+'px '+FF;let w=Math.max(...L.map(l=>X.measureText(l).width))+fs*1.5;const h=L.length*fs*1.35+fs*.9;const cx=clamp(x,w/2+8,W-w/2-8),cy=Math.max(y-h/2-fs*.8,h/2+54);X.translate(cx,cy);const k=back(a);X.scale(k,k);X.fillStyle='#fff';X.strokeStyle='#3a2418';X.lineWidth=2.5;const tx=clamp(x-cx,-w*.36,w*.36),r=Math.min(h/2,fs*1.1);X.beginPath();X.moveTo(-w/2+r,-h/2);X.arcTo(w/2,-h/2,w/2,h/2,r);X.arcTo(w/2,h/2,-w/2,h/2,r);X.lineTo(tx+fs*.45,h/2);X.lineTo(tx+(x-cx)*.05,h/2+fs*.8);X.lineTo(tx-fs*.45,h/2);X.arcTo(-w/2,h/2,-w/2,-h/2,r);X.arcTo(-w/2,-h/2,w/2,-h/2,r);X.closePath();X.fill();X.stroke();X.fillStyle='#2b1a12';X.textAlign='center';X.textBaseline='middle';L.forEach((l,i)=>X.fillText(l,0,(i-(L.length-1)/2)*fs*1.35));X.restore()}
function burst(x,y,r,n=14,c='#fff',c2='#ffcf33'){for(const[k,q]of[[1,c2],[.72,c]]){X.fillStyle=q;X.beginPath();for(let i=0;i<n*2;i++){const a=i/n*Math.PI,m=r*k*(i%2?.55:.85+.25*R(i,3));X.lineTo(x+Math.cos(a)*m,y+Math.sin(a)*m)}X.closePath();X.fill()}}
let conf=[];function addConf(n,x,y,p=1){for(let i=0;i<n;i++)conf.push({x:x??Math.random()*W,y:y??-20-Math.random()*H*.6,vx:(Math.random()-.5)*(x==null?40:620*p),vy:x==null?60+Math.random()*60:-Math.random()*620*p,r:Math.random()*6,w:4+Math.random()*6,c:['#f3c23a','#d8322c','#fff6e0','#e98aa5'][i%4],l:7})}
function drawConf(dt){for(const p of conf){p.vy+=(70-p.vy)*dt*1.5+(p.vy<0?500*dt:0);p.vx*=1-dt;p.x+=p.vx*dt+Math.sin(T*2+p.r)*.5;p.y+=p.vy*dt;p.l-=dt;X.save();X.translate(p.x,p.y);X.rotate(p.r+T*2);X.scale(1,Math.cos(T*5+p.r*3));X.fillStyle=p.c;X.fillRect(-p.w/2,-p.w/3,p.w,p.w*.66);X.restore()}conf=conf.filter(p=>p.l>0&&p.y<H+20)}
// ---- 赤い敷物 ----
function mkBg(){bg=mk(W*D,H*D);const x=bg.getContext('2d');x.scale(D,D);const g=x.createRadialGradient(W/2,H*.42,20,W/2,H/2,Math.hypot(W,H)*.62);g.addColorStop(0,'#dd4a36');g.addColorStop(1,'#a01b1b');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,226,190,.16)';x.lineWidth=1.4;const r=34;for(let j=0;j*r*.5<H+r*2;j++)for(let i=-1;i*r*2<W+r*2;i++){const cx=i*r*2+(j%2)*r,cy=j*r*.5;for(const q of[1,.68,.36]){x.beginPath();x.arc(cx,cy+r,r*q,Math.PI*1.17,Math.PI*1.83);x.stroke()}}}
function size(){const w=cv.clientWidth||innerWidth,h=cv.clientHeight||innerHeight;if(w===W&&h===H)return;W=w;H=h;D=Math.min(2,window.devicePixelRatio||1);cv.width=W*D;cv.height=H*D;const cw=Math.min(W*.9,(H-150)*.75,600);S.k=cw/864;S.cx=W/2;S.cy=H/2-4;lc.clear();mkBg();if(card){layout();if(S.form)forms()}}
const cardT=(rot=0,dx=0,dy=0,sx=1,s=1)=>{X.translate(S.cx+dx,S.cy+dy);X.rotate(rot);X.scale(S.k*sx*s,S.k*s);X.translate(-432,-576)},toC=(x,y)=>[(x-S.cx)/S.k+432,(y-S.cy)/S.k+576],toS=(x,y)=>[(x-432)*S.k+S.cx,(y-576)*S.k+S.cy];
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cardShadow(){X.save();X.shadowColor='rgba(50,0,0,.5)';X.shadowBlur=36*D;X.shadowOffsetY=16*D;X.fillStyle='#fff';rr(X,0,0,864,1152,16);X.fill();X.restore()}
// ---- 宛名の面 ----
function vtext(x,s,cx,y0,y1,max,font){const c=chars(s);if(!c.length)return max;const fs=Math.min(max,(y1-y0)/c.length);x.font=fs+'px '+font;x.textAlign='center';x.textBaseline='middle';const st=(y1-y0-fs*c.length)>0?Math.min(fs*.12,(y1-y0-fs*c.length)/c.length):0;c.forEach((q,i)=>{const y=y0+fs*(i+.5)+st*i;if('ー〜～-－…'.includes(q)){x.save();x.translate(cx,y);x.rotate(Math.PI/2);x.fillText(q,0,0);x.restore()}else x.fillText(q,cx,y)});return fs}
const BR='"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif';
function back0(){X.save();rr(X,0,0,864,1152,16);X.clip();const g=X.createLinearGradient(0,0,864,1152);g.addColorStop(0,'#fffdf5');g.addColorStop(1,'#f5ecd9');X.fillStyle=g;X.fillRect(0,0,864,1152);X.strokeStyle='#d8322c';X.lineWidth=5;
 for(let i=0;i<7;i++){X.lineWidth=i<3?6:3.5;X.strokeRect(420+i*58+(i>2?10:0),66,46,64)}
 X.strokeStyle='#e06a5a';X.lineWidth=6;X.strokeRect(56,56,176,232);X.fillStyle='#d23a2e';X.fillRect(66,66,156,212);X.fillStyle='#e8584a';X.beginPath();X.arc(144,176,74,0,TAU);X.fill();X.fillStyle='#fff3d8';X.textAlign='center';X.textBaseline='middle';X.font='30px '+FF;X.fillText('ひつじ年',144,92);
 X.save();X.beginPath();X.rect(66,66,156,212);X.clip();const p=S.poke?'shock':(T%4.2>3?'huh':'sit');spr(p,144+(S.poke?Math.sin(T*50)*4:0),290,.235,{sy:1+.02*Math.sin(T*4)});X.restore();
 X.fillStyle='#d23a2e';X.font='54px '+BR;X.fillText('年',144,352);X.fillText('賀',144,410);X.fillStyle='#1d1713';
 const nm=(card.t||'あなた').replace(/[ 　]+/g,' ')+(card.h?' '+card.h:'');vtext(X,nm.replace(/ /g,'　'),470,205,900,118,BR);
 if(card.c)vtext(X,card.c,628,215,820,46,BR);if(card.f)vtext(X,card.f,150,560,930,54,BR);if(card.fc)vtext(X,card.fc,228,560,930,32,BR);
 X.strokeStyle='#d8b98c';X.lineWidth=3;X.beginPath();X.moveTo(40,1000);X.lineTo(824,1000);X.stroke();X.fillStyle='#8a5a34';X.font='34px '+FF;X.fillText('お年玉くじ　メェ組　２０２７番',432,1064);X.font='22px '+FF;X.fillText('※当たっても、もらえるのは羊の笑顔だけです',432,1108);X.restore()}
// ---- 絵の面 ----
function layout(){const x=X;S.title=[];const p=card.g.split('/').filter(Boolean),b=bestLines(p,800,230,x),fs=Math.min(b.fs,135)*.96;X.font=fs+'px '+FF;const y0=152-(b.l.length-1)*fs*.55;b.l.forEach((s,i)=>{const c=chars(s),w=c.map(q=>x.measureText(q).width),tw=w.reduce((a,v)=>a+v,0);let px=432-tw/2;c.forEach((q,j)=>{const cx=px+w[j]/2,u=(cx-432)/432;if(q.trim())S.title.push({ch:q,fs,x:cx,y:y0+i*fs*1.1+u*u*16,r:u*.07});px+=w[j]})});S.titleB=y0+(b.l.length-1)*fs*1.1+fs*.6;
 '2027'.split('').forEach((q,i)=>S.title.push({ch:q,fs:82,x:640+i*50,y:Math.max(S.titleB+52,322)+i*5,r:.09,st:i+1}))}
const SH=[432,815,.76],L0=[678,865],MO=[442,521];
function rope(ax,ay,bx,by,sag,th){const N=28,P=[];const mx=(ax+bx)/2,my=(ay+by)/2+sag;for(let i=0;i<=N;i++){const u=i/N,v=1-u;P.push([v*v*ax+2*u*v*mx+u*u*bx,v*v*ay+2*u*v*my+u*u*by,th*(.42+1.2*Math.pow(Math.abs(u-.5)*2,2.2))])}
 const a=Math.atan2(by-ay,bx-ax)+Math.PI/2,c=Math.cos(a),s=Math.sin(a);const path=k=>{X.beginPath();P.forEach((p,i)=>X[i?'lineTo':'moveTo'](p[0]+c*p[2]*k,p[1]+s*p[2]*k));for(let i=N;i>=0;i--){const p=P[i];X.lineTo(p[0]-c*p[2]*k,p[1]-s*p[2]*k)}X.closePath()};
 X.lineJoin='round';path(1);X.fillStyle='#cdbfa4';X.fill();path(.86);X.fillStyle='#f6efe1';X.fill();X.save();X.translate(-c*th*.22,-s*th*.22);path(.26);X.fillStyle='#fffdf8';X.fill();X.restore()}
function front(o={}){ // はがきの中（はみ出さない部分）
 X.save();rr(X,0,0,864,1152,16);X.clip();X.drawImage(I.room,0,0,864,1152);
 spr('craneg',300,380+Math.sin(T*1.3)*9,.5,{rot:Math.sin(T)*.08});spr('daruma',150,455+Math.sin(T*1.7)*12,.5,{rot:Math.sin(T*1.2)*.13,mid:1});spr('daruma2',738,640+Math.sin(T*1.5+2)*12,.44,{rot:Math.sin(T*1.1+1)*.13,mid:1});
 spr('cranew',95,760+Math.sin(T*1.1+3)*10,.5,{rot:Math.sin(T*.9)*.1});spr('craner',150,880+Math.sin(T*1.4+4)*10,.5,{rot:Math.sin(T)*.1});
 shadow(200,1092,170,.2);spr('kado',205,1105,.5);
 for(let i=0;i<26;i++){const y=(R(i)*1200+T*(26+R(i,2)*30))%1200-20;X.save();X.translate(R(i,1)*864+Math.sin(T+i)*14,y);X.rotate(T+i);X.scale(1,Math.cos(T*2+i));X.fillStyle='#eebd42';X.fillRect(-9,-6,18,12);X.restore()}
 if(o.sheep!==false){shadow(432,800,205,.26)}X.restore()}
function title(pop=99){S.title.forEach((l,i)=>{const u=(pop-i*.055)/.4;if(u<=0)return;const j=S.shk?Math.sin(T*55+i*2)*S.shk*5:0;dl(l.ch,l.fs,l.x+j,l.y+Math.sin(T*2.4+i*.6)*3,l.r,back(u),l.st||0)})}
function sub(n){const s='も'+'〜'.repeat(Math.max(1,n))+'っと伸びる一年に！';X.save();X.translate(700,Math.max(S.titleB+52,322)+66);X.rotate(.07);X.font='30px '+FF;const w=X.measureText(s).width;X.textAlign='right';const f=Math.min(1,700/w);X.scale(f,f);X.lineJoin='round';X.lineWidth=10;X.strokeStyle='#fffdf6';X.strokeText(s,130/f,0);X.fillStyle='#2b1a12';X.fillText(s,130/f,0);X.restore()}
// ---- 穴のあいた、はがき ----
function holed(rot,dx,dy){const q=S.hc;X.save();X.shadowColor='rgba(50,0,0,.5)';X.shadowBlur=26;X.shadowOffsetY=12;cardT(rot,dx,dy);X.drawImage(q,0,0,864,1152);X.restore()}
function mkHole(){const k=S.k*D,c=S.hc=mk(864*k,1152*k);const x=c.getContext('2d');x.scale(k,k);swap(x,()=>{front({sheep:false});const sil=(s,col)=>{const m=mk(520,657),y=m.getContext('2d');y.drawImage(I.shock,0,0,520,657);y.globalCompositeOperation='source-in';y.fillStyle=col;y.fillRect(0,0,520,657);x.save();x.translate(432,815-250);x.scale(.80*s,.80*s);x.drawImage(m,-260,-328);x.restore()};
 x.strokeStyle='#fffaf0';x.lineCap='round';for(let i=0;i<13;i++){const a=i/13*TAU+.2;let px=432+Math.cos(a)*190,py=560+Math.sin(a)*235;x.lineWidth=7;x.beginPath();x.moveTo(px,py);for(let j=0;j<3;j++){const b=a+(R(i,j)-.5)*1.1;px+=Math.cos(b)*34;py+=Math.sin(b)*34;x.lineTo(px,py)}x.stroke()}
 for(let i=0;i<16;i++){const a=i/16*TAU;x.save();x.translate(Math.cos(a)*11,Math.sin(a)*11);sil(1,'#fffaf0');x.restore()}
 x.globalCompositeOperation='destination-out';sil(1,'#000');x.globalCompositeOperation='source-over'})}
function swap(x,f){const o=X;setX(x);try{f()}finally{setX(o)}}
// ---- 草原 ----
function field(dawn){const c=(a,b)=>a.map((v,i)=>Math.round(lerp(v,b[i],dawn))),q=v=>`rgb(${v})`,g=X.createLinearGradient(0,0,0,H*.66);g.addColorStop(0,q(c([38,42,96],[70,142,214])));g.addColorStop(.45,q(c([112,86,150],[176,206,228])));g.addColorStop(.8,q(c([236,134,122],[255,214,150])));g.addColorStop(1,q(c([255,190,140],[255,240,205])));X.fillStyle=g;X.fillRect(-20,-20,W+40,H+40);
 for(let i=0;i<40;i++){X.fillStyle=`rgba(255,255,255,${(1-dawn*2)*.8*R(i,5)})`;if(dawn<.5)X.fillRect(R(i)*W,R(i,1)*H*.3,2,2)}
 const Zx=Math.max(W,H*1.2),Z=H*1.2,y=H*.64-.7*Z,px=W/2,py=y+.375*Z;if(dawn>0){const sy=lerp(py+Z*.09,py-Z*.03,out(dawn)),r=Z*.052;X.save();X.globalCompositeOperation='lighter';X.translate(px,sy);X.rotate(T*.05);for(let i=0;i<18;i++){X.rotate(TAU/18);const gg=X.createLinearGradient(0,0,Z*.7,0);gg.addColorStop(0,`rgba(255,226,150,${.34*dawn})`);gg.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=gg;X.beginPath();X.moveTo(0,0);X.lineTo(Z*.7,-Z*.045);X.lineTo(Z*.7,Z*.045);X.fill()}X.restore();const g2=X.createRadialGradient(px,sy,r*.3,px,sy,r*4);g2.addColorStop(0,`rgba(255,250,225,${dawn})`);g2.addColorStop(.25,`rgba(255,215,120,${.75*dawn})`);g2.addColorStop(1,'rgba(255,190,90,0)');X.fillStyle=g2;X.fillRect(px-r*4,sy-r*4,r*8,r*8);X.fillStyle='#fffbe8';X.beginPath();X.arc(px,sy,r,0,TAU);X.fill()}
 X.drawImage(I.field,W/2-Zx/2,y,Zx,Z);if(dawn<1){const n=X.createLinearGradient(0,H*.25,0,H*.8);n.addColorStop(0,'rgba(60,40,110,0)');n.addColorStop(1,`rgba(60,40,110,${.27*(1-dawn)})`);X.fillStyle=n;X.fillRect(-20,H*.25,W+40,H*.75+40)}}
const U=()=>Math.min(W*.9,H*.62); // 絵の基準の大きさ
// ---- 群れの文字 ----
function forms(){const w=W*.93,h=H*.70,oy=H*.115,ox=W*.035,nm=(card.t||'あなた').split(/[ 　]+/).filter(Boolean);if(card.h)nm.push(card.h);const a=formation(nm,w,h),b=formation(card.g.split('/').filter(Boolean),w,h,2027,11);for(const f of[a,b])f.p=f.p.map(p=>[p[0]+ox,p[1]+oy]);const o=(q,s)=>[...q.keys()].sort((i,j)=>q[i][0]*s+q[i][1]*.3-q[j][0]*s-q[j][1]*.3);const ia=o(a.p,1),ib=o(b.p,1);S.sh=ia.map((i,n)=>({a:a.p[i],b:b.p[ib[n]],j:R(n,9)*12|0,h:R(n,4),x:0,y:0}));S.form=1;S.da=a.d;S.db=b.d;
 let best=0,bd=1e9;a.p.forEach((p,i)=>{let c=0;for(let q=0;q<a.p.length;q+=6){const e=Math.hypot(a.p[q][0]-p[0],a.p[q][1]-p[1]);if(e<a.d*7)c++}const v=-c*100+Math.hypot(p[0]-W/2,p[1]-H/2)*.02;if(v<bd){bd=v;best=i}});S.c0=a.p[best]}
function flockDraw(m,z,cx,cy,amp){ // m:名前→あいさつ
 const g=W>H?W*1.15:H*1.15;X.save();X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy);X.drawImage(I.ground,W/2-g/2,H/2-g/2,g,g);if(z>1.6){X.globalAlpha=clamp((z-1.6)/2.5);const e=g/7;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const px=W/2-g/2+i*e,py=H/2-g/2+j*e;if(Math.abs(px+e/2-cx)<W/z/2+e&&Math.abs(py+e/2-cy)<H/z/2+e){X.save();X.translate(px+(i%2?e:0),py+(j%2?e:0));X.scale(i%2?-1:1,j%2?-1:1);X.drawImage(I.ground,0,0,e+.5,e+.5);X.restore()}}}X.restore();
 const h=lerp(S.da,S.db,ez(m))*2.35;for(const s of S.sh){const u=ez(clamp(m*1.5-s.h*.5));s.x=lerp(s.a[0],s.b[0],u);s.y=lerp(s.a[1],s.b[1],u);s.hop=(u>0&&u<1)?Math.abs(Math.sin(T*13+s.h*9))*.5:0}
 S.sh.sort((a,b)=>a.y-b.y);for(const s of S.sh){const x=(s.x-cx)*z+W/2,y=(s.y-cy)*z+H/2,hh=h*z;if(x<-hh||x>W+hh||y<-hh||y>H+hh*1.4)continue;let j=s.hop+Math.max(0,Math.sin(T*5+s.h*40)-.75)*amp;for(const r of S.rip){const d=Math.hypot(x-r.x,y-r.y),q=d-(T-r.t)*340;if(Math.abs(q)<46)j+=Math.cos(q/46*Math.PI/2)*1.6}if(S.wave!=null){const q=(s.x/W+s.y/H*.25)-S.wave;if(Math.abs(q)<.09)j+=Math.cos(q/.09*Math.PI/2)*1.5}small(s.j,x,y+hh*.42-j*hh*.8,hh)}}
// ---- 場面 ----
const SC={
addr(){X.drawImage(bg,0,0,W,H);const w=Math.sin(T*2.2)*.012+(t%3.2<.5?Math.sin(t*60)*.012:0),e=out(t/.8);X.save();cardT(w+(1-e)*.5,0,(1-e)*H,1,1);cardShadow();back0();X.restore();at('m',.1,()=>Snd.whoosh(.2))},
flip(){X.drawImage(bg,0,0,W,H);const u=ez(t/.75),c=Math.cos(u*Math.PI),up=1+Math.sin(u*Math.PI)*.1;X.save();cardT(0,0,-Math.sin(u*Math.PI)*20,Math.max(.01,Math.abs(c)),up);cardShadow();if(c>0)back0();else{front();sheepA(0);}X.fillStyle=`rgba(40,0,0,${(1-Math.abs(c))*.3})`;rr(X,0,0,864,1152,16);X.fill();X.restore();if(t>.75){S.L=[...L0];S.V=[0,0];S.idle=0;S.auto=0;S.tw=0;go('pull');Snd.fan();Snd.music('play');addConf(50,W/2,H*.4,.9)}},
pull(dt){X.drawImage(bg,0,0,W,H);S.idle+=dt;const L=S.L;
 if(S.drag){const g=[S.drag[0],S.drag[1]];L[0]+=(g[0]-L[0])*Math.min(1,dt*9);L[1]+=(g[1]-L[1])*Math.min(1,dt*9);S.V=[0,0]}
 else{if(S.idle>7&&t>8){S.auto+=dt*70}const u=S.auto,hx=L0[0]+u*.55+(S.auto?Math.sin(T*22)*3:0),hy=L0[1]+u*.62;for(let i=0;i<2;i++){S.V[0]+=((hx-L[0])*70-S.V[0]*7)*dt/2;S.V[1]+=((hy-L[1])*70-S.V[1]*7)*dt/2;L[0]+=S.V[0]*dt/2;L[1]+=S.V[1]*dt/2}}
 const [ax,ay]=toC(34,60),[bx,by]=toC(W-30,H-40);L[0]=clamp(L[0],ax,bx);L[1]=clamp(L[1],ay,by-60);
 const len=Math.hypot(L[0]-MO[0],L[1]-MO[1]),base=Math.hypot(L0[0]-MO[0],L0[1]-MO[1]),far=Math.max(...[[ax,ay],[ax,by-60],[bx,ay],[bx,by-60]].map(p=>Math.hypot(p[0]-MO[0],p[1]-MO[1]))),lim=Math.min(base+290,far*.93),st=clamp((len-base)/(lim-base));S.st=st;S.shk=st>.55?(st-.55)*2:0;
 if(st>.05){S.tick=(S.tick||0)-dt;if(S.tick<0&&Math.abs(len-(S.pl||0))>6){Snd.stretch(st);S.tick=.09}S.pl=len}
 const lean=clamp((L[0]-MO[0])/3.2,-150,150)*(.25+st),jx=S.shk?Math.sin(T*60)*S.shk*4:0;
 X.save();X.translate(jx,0);cardT();cardShadow();front();sheepA(lean,st);title(t);sub(1+Math.round(st*16));const mx=MO[0]+lean*.26,my=MO[1];
 const th=30*Math.sqrt(base/len)*(1-.35*st);rope(mx,my,L[0]+8,L[1]+6,(1-st)*30+Math.sin(T*3)*4*(1-st),th);
 const cxx=L[0]+67,cy=L[1]+180;shadow(cxx,Math.max(cy,1040)+4,70,.22);spr('chick',cxx+Math.sin(T*40)*st*4,cy,.5,{rot:-.05-st*.12*Math.sign(L[0]-MO[0]||1)+Math.sin(T*9)*.02});
 if(st>.25)for(let i=0;i<3;i++){const u=(T*1.6+i/3)%1;X.fillStyle=`rgba(120,190,235,${1-u})`;X.beginPath();X.ellipse(cxx-50+i*42+(i-1)*u*40,cy-262-u*50+u*u*60,6,10,(i-1)*.5,0,TAU);X.fill()}
 X.restore();const[bxx,byy]=toS(cxx,cy-262);if(t>1.6&&st<.2&&t%6<3)bubble('んぎぎ……のびるメェ',bxx,byy,Math.min(1,(t%6)*4));else if(st>.75)bubble('も、もう だめ〜！',bxx,byy,1);else if(st>.4)bubble('のび〜〜〜〜る！',bxx,byy,1);
 if(st>.12)say('のび '+(len*st*.0042+.1).toFixed(1)+'メートル',W/2,Math.min(H-40,S.cy+576*S.k+(H-S.cy-576*S.k)/2),clamp(W*.07,22,40),{rot:Math.sin(T*20)*.01*st});
 if(st>=.995){S.from=[...L];S.drag=null;go('snap');Snd.slide(1300,300,.2)}},
snap(dt){const X0=t<.2?t/.2:1;at('hit',.2,()=>{Snd.slap();Snd.music('');shake=16;flash=.8;S.ph=[];const p=(n,x,y,vx,vy,vr,s)=>S.ph.push({n,x,y,vx,vy,vr,s,r:0});p('mikan',428,298,60,-900,5,.76);p('bowl',432,740,-520,-760,-7,.76);p('fan',185,560,-620,-520,-9,.76);p('chick',560,700,420,-640,6,.5)});
 const boom=1.55;at('boom',boom,()=>{mkHole();Snd.crash();Snd.bleat(420,.4,.9);shake=24;flash=.9;S.lt=S.title.map((l,i)=>({...l,vx:(l.x-432)*2.2+(R(i)-.5)*300,vy:-300-R(i,1)*520,vr:(R(i,2)-.5)*9,ro:l.r}));addConf(70,W/2,H*.5,1.2)});
 X.drawImage(bg,0,0,W,H);
 if(t<boom){X.save();cardT();cardShadow();front();if(t<.2)sheepA(40*(1-X0),1);title();sub(8);if(t<.2){const x=lerp(S.from[0],MO[0]+20,X0*X0),y=lerp(S.from[1],MO[1],X0*X0);rope(MO[0],MO[1],x,y,-60*X0,20+20*X0);spr('chick',x+67,y+180,.5+.12*X0,{rot:-X0*1.4})}
  else{const q=t-.2,p=1+ez((t-.9)/.6)*.16,j=Math.sin(T*70)*(2+q*7);spr('shock',SH[0]+j,SH[1],SH[2]*p,{sy:q<.18?.8+q:1+Math.sin(T*30)*.02});splat(SH[0]+j,SH[1]-(815-MO[1]+38)*p,p,clamp(q*5));if(q<.3)burst(MO[0],MO[1],340*out(q*5)*(1-q*2))}X.restore();
  if(t>.75)bubble('む……むごご……っ！',S.cx,S.cy-190*S.k,seg(.75,1))}
 else{holed(Math.sin(t*30)*.02*Math.max(0,1-(t-boom)*2),0,0);const u=(t-boom)/.95;
  X.save();cardT();S.lt.forEach((l,i)=>{l.vy+=1500*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.ro+=l.vr*dt;if(l.y>1120&&l.vy>0&&Math.abs(l.x-432)<430&&!l.b){l.vy*=-.42;l.b=1;l.vr*=.5}dl(l.ch,l.fs,l.x,l.y,l.ro,1,l.st||0)});X.restore();
  if(u<1){const s=S.k*.76*(1+u*u*3.4),y=lerp(S.cy+239*S.k,S.cy+239*S.k-H*.25,u)+u*u*H*1.5;spr('shock',S.cx,y,s,{rot:u*5,mid:1})}
  if(t>2.6)say('……あ。',S.cx,S.cy,clamp(W*.1,30,60),{a:seg(2.6,2.8)*(1-seg(3.3,3.5))})}
 if(S.ph){X.save();cardT();S.ph.forEach(p=>{p.vy+=1900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.n==='chick'&&p.y>1090&&p.vy>0){p.y=1090;p.vy=0;p.vx*=.8;p.r=1.45;p.vr=0}if(!(p.n==='chick'&&t>boom+.8))spr(p.n,p.x,p.y,p.s,{rot:p.r,mid:1})});X.restore()}
 if(t>3.5)go('escape')},
escape(){X.drawImage(bg,0,0,W,H);const s=U()*.62/689,u=seg(.1,1.5),y=H*.93;
 at('a',.1,()=>Snd.bleat(400,.35,.8));if(t<3.1&&Math.floor(t*9)!==S.hf){S.hf=Math.floor(t*9);Snd.ka(.16)}
 const w=seg(1.7,2.9);if(w>0&&w<1){spr('run',lerp(W*1.1,-W*.1,w),S.cy+245*S.k-Math.abs(Math.sin(t*14))*18*S.k,S.k*.62,{flip:1,rot:Math.sin(t*14)*.09})}
 const p=seg(3.1,3.5),f=ez(seg(5.2,5.9));if(p>0&&t<5.2)spr('huh',S.cx+10*S.k,S.cy+lerp(820,345,back(p))*S.k,S.k*.88,{rot:Math.sin(T*3)*.03});
 at('b',3.1,()=>Snd.pop());at('c',5.2,()=>Snd.whoosh(.5));if(f<1)holed(f*f*.9+Math.sin(t*40)*.008*seg(4.8,5.1),f*60,f*f*H*1.3);
 if(u>0&&u<1){const x=lerp(-W*.35,W*1.35,u);shadow(x,y+4,s*230,.3);spr('run',x,y-Math.abs(Math.sin(t*13))*H*.035,s,{rot:Math.sin(t*13)*.1});for(let i=0;i<5;i++){const q=(t*2+i/5)%1;X.fillStyle=`rgba(255,235,210,${.5*(1-q)})`;X.beginPath();X.arc(x-s*(260+q*300),y-6-q*30*(i%2),s*(40+q*70),0,TAU);X.fill()}}
 if(t>3.7&&t<5.1)bubble('この穴……\nわたしが あけたの？',S.cx,S.cy-215*S.k,seg(3.7,3.95));
 if(t>=5.2){const a=t<6.5,z=seg(6.5,7.15);const yy=S.cy+345*S.k+z*z*H*1.1;spr(t<5.75?'huh':'shock',S.cx,yy,S.k*.88,{sy:t>6.3&&a?1.05:1+z*.15});if(t>5.85&&a)bubble('じめんが、ない。',S.cx,S.cy-215*S.k,seg(5.85,6.05));at('d',6.5,()=>Snd.slide(1500,200,.8))}
 if(t>7.15)go('count')},
count(dt){const fy=H*.80,u=U(),fs=clamp(W*.095,30,66);S.jumps=S.jumps||[];field(0);const ty=clamp(H*.15,84,150);
 const hs=u*.34,s=hs/700;at('dz',0,()=>{S.jumps=[];S.n=0;S.next=3.9;S.fly=null;S.str=[]});at('land',.45,()=>{shake=14;Snd.taiko(1);Snd.music('play')});
 // 主役の羊
 const mx=lerp(W/2,W*.19,ez(seg(2.1,2.9))),my=lerp(-hs,H*.95,seg(0,.45)),big=u*.40/700;const main=()=>{const rush=S.rush!=null;const p=t<1?'shock':t<2?'huh':rush?(S.done?'shock':'huh'):t%5<3?'sit':'banzai';shadow(mx,my+3,big*230,.3*seg(.2,.45));spr(p,mx+(rush?Math.sin(T*50)*3:0),my,big,{sx:t>.45&&t<.7?1.3:1,sy:t>.45&&t<.7?.7:1+Math.sin(T*4)*.012})};
 if(!S.broke){shadow(W/2,fy+2,u*.22,.25);spr('fence',W/2,fy,u*.42/454)}else{const q=T-S.broke;if(q<1.4)spr('fence',W/2+q*W*.35,fy-q*H*.8+q*q*H*.9,u*.42/454,{rot:q*9,mid:1})}
 // 1匹ずつ
 const J=[['jump','ひつじが いっぴき'],['dance','ひつじが にひき'],['sleep','寝てるのが さんびき'],['chick','……ひよこが いちわ？'],['run','ひつじが ごひき！']];
 if(S.rush==null&&t>S.next&&S.n<5){S.jumps.push({i:S.n,t0:T});S.n++;S.next=t+1.75;Snd.whoosh(.12)}
 if(S.rush==null&&S.n>=5&&t>S.next+.1){S.rush=T;S.cnt=5;Snd.music('rush')}
 for(const j of S.jumps){const q=(T-j.t0)/1.35;if(q>1||q<0)continue;const[n]=J[j.i],x=lerp(-hs,W+hs,q),a=Math.sin(clamp((q-.18)/.64)*Math.PI),k=n==='chick'?hs*.72/505:s;let y=fy-a*u*.42-(q<.18||q>.82?Math.abs(Math.sin(q*40))*10:0),r=n==='sleep'?q*TAU:n==='dance'?Math.sin(q*9)*.3:lerp(-.3,.35,q);if(j.i===4){y=fy-Math.abs(Math.sin(q*30))*12;r=.1;if(q>.42&&!S.broke){S.broke=T;Snd.crash();shake=14}}shadow(x,fy+3,hs*.3*(1-a*.4),.25);spr(n,x,y,k,{rot:r,mid:1});if(q>.45&&!j.s){j.s=1;[()=>Snd.bleat(330),()=>Snd.bleat(390),()=>Snd.snore(),()=>{Snd.osc('square',1500,2100,.09,.1);Snd.osc('square',1700,2300,.1,.1,Snd.ac&&Snd.ac.currentTime+.14)},()=>Snd.bleat(260,.5,.9)][j.i]();S.lab=J[j.i][1];S.labT=T}}
 // 一気に2027匹
 if(S.rush!=null){const q=(T-S.rush)/5.2;if(q<1)S.cnt=Math.round(5*Math.pow(2027/5,Math.pow(q,.85)));else if(!S.done){S.done=T;S.cnt=2027;shake=22;flash=.6;Snd.music('');Snd.fan();Snd.bleat(300,.5,1)}
  const want=Math.min(210,4+q*q*330);S.acc=(S.acc||0)+dt*want*.62;while(S.acc>1){S.acc--;const q=S.sn=(S.sn||0)+1;S.str.push({x:-.12-R(q,3)*.15,y:R(q,1),v:.55+R(q,2)*.5,j:q})}
  const L=S.str.filter(p=>p.x<1.2);S.str=L.concat();L.sort((a,b)=>a.y-b.y);let md=0;for(const p of L){p.x+=p.v*dt*(.8+q*.5);const y=H*(.66+p.y*.34),k=u*(.10+p.y*.18);if(!md&&p.y>.75){main();md=1}small(p.j,p.x*W,y+k*.4-Math.abs(Math.sin(T*9+p.j))*k*.45,k)}if(!md)main();
  if(!S.done){shake=Math.max(shake,q*7);say(S.cnt.toLocaleString()+'ひき',W/2,ty,fs*(1+q*.5),{rot:Math.sin(T*24)*.02*q})}
  else{const z=T-S.done;say('2,027ひき！',W/2,ty,fs*1.55,{s:1+Math.max(0,.5-z*2)});if(z>.5)bubble('かぞえすぎた……！',mx,my-big*700,seg2(z,.5,.7));if(z>1.9)wool(ez((z-1.9)/.8));if(z>2.75){S.rip=[];S.wave=null;forms();go('name')}}}
 else{main();if(t>.8&&t<2)bubble('いたた……ここは？',mx,my-big*740,seg(.8,1));if(t>2.2&&S.n===0||t>2.2&&T-(S.labT||0)>1.5&&S.n<2)say('いい初夢のために、羊を数えましょう',W/2,ty,fs*.62,{a:seg(2.2,2.5),mw:W*.9});if(S.lab&&T-S.labT<1.35)say(S.lab,W/2,ty,fs,{s:back((T-S.labT)*5)})}},
name(dt){const Z0=clamp(Math.min(W,H)*.30/(S.da*2.35),3,24),e=ez(seg(2.6,6.2)),z=Math.exp(Math.log(Z0)*(1-e)),w=(1-1/z)/(1-1/Z0),sw=Math.sin(t*.7)*18/z;flockDraw(0,z,lerp(W/2,S.c0[0],w)+sw,lerp(H/2,S.c0[1],w),e>.9?1:.5);S.rip=S.rip.filter(r=>T-r.t<3);
 at('m',.1,()=>{Snd.music('calm');Snd.bleat(300,.2)});at('b2',1,()=>Snd.bleat(400,.2));at('b3',1.7,()=>Snd.bleat(350,.2));at('w',2.6,()=>Snd.whoosh(.5));at('r',2.8,()=>{for(let i=0;i<26;i++)Snd.ac&&Snd.taiko(.12+i*.014,Snd.ac.currentTime+i*.125)});
 if(t<.7)wool(1-ez(t/.7),1);if(t>.6&&t<2.7){bubble('おしくらまんじゅうだメェ',W*.5,H*.38,seg(.6,.85));say('……みんなで、なにをしているの？',W/2,H-54,clamp(W*.05,17,28),{a:seg(1,1.3)})}
 for(let i=0;i<4;i++){const q=seg(2.7+i*.35,4.4+i*.35);if(q>0&&q<1)spr(['cranew','craner','craneg','cranew2'][i],lerp(-W*.3,W*1.3,i%2?1-q:q),H*(.2+.2*i)+Math.sin(q*5)*30,U()*.5/214*(1.7-q),{rot:Math.sin(T*6)*.15,mid:1})}
 at('f',6.1,()=>{Snd.fan();addConf(90);flash=.35});if(t>6.4)say('羊 2,027匹で、お名前を書きました',W/2,H-H*.075,clamp(W*.052,17,32),{a:seg(6.4,6.9)});
 if(t>7.4)S.wave=((t-7.4)%2.8)/1.6-.1;if(t>10.6){S.wave=null;go('greet');Snd.music('play')}},
greet(){const m=seg(0,2.3);flockDraw(m,1,W/2,H/2,1);S.rip=S.rip.filter(r=>T-r.t<3);if(t<2.2&&Math.floor(t*12)!==S.hf){S.hf=Math.floor(t*12);Snd.ka(.12)}at('f',2.3,()=>{Snd.fan();addConf(110);flash=.3});if(t>2.7&&t<5.8)S.wave=((t-2.7)%2)/1.5-.1;else S.wave=null;if(t>5.8)wool(ez((t-5.8)/.7));if(t>6.55){go('end')}},
end(dt){const d=out(t/4.5);field(.12+d*.88);at('m',.05,()=>Snd.music('calm'));at('l',S.quick?.1:3.6,()=>{cb.letter&&cb.letter();S.lt0=t});at('s',1.4,()=>{Snd.fan();addConf(90)});if(!S.quick&&t<4)say('初日の出',W/2,H*.56,clamp(W*.085,28,54),{a:seg(1.3,1.8)*(1-seg(3.3,3.7))});
 for(let i=0;i<26;i++){const x=R(i,21)*W,y=H*(.66+R(i,22)*.1),h=U()*.045*(1+R(i,22)*.8);small(i,x+Math.sin(T*.4+i)*8,y+h*.4-Math.max(0,Math.sin(T*4+i*2))*h*.3,h)}
 for(let i=0;i<2;i++){const q=((T*.045+i*.5)%1);spr(['cranew','craner'][i],lerp(-60,W+60,q),H*(.1+.09*i)+Math.sin(T*2+i)*8,U()*.12/214,{rot:Math.sin(T*3+i)*.12})}
 const b=S.box||{x:W/2,y:H-16,h:H*.24},p=S.pk,since=p?T-p.t:99;let n='bow',txt='',k=1,r=0,dy=0;if(!S.quick&&t<3.4)n=t<1.2?'huh':'banzai';else if(t<6)n='bow';else if(since<3.6){n=p.n;txt=p.s;if(n==='jump'||n==='banzai')dy=Math.abs(Math.sin(since*7))*b.h*.12;if(n==='dance'||n==='step')r=Math.sin(since*9)*.14;if(n==='shock')r=Math.sin(since*50)*.04*Math.max(0,1-since)}else if(t>18&&since>12){n='sleep';txt=T%5<2.6?'ぐう……数えすぎて、ねた':''}else n=T%7<4.5?'sit':'banzai';
 const[mw,mh]=META[n];k=b.h/760;if(mw*k>b.w)k=b.w/mw;shadow(b.x,b.y+2,k*250,.3);k*=back(Math.min(1,.35+t*1.4));spr(n,b.x,b.y-dy,k*(n==='sleep'?1.05:1),{rot:r,sy:1+Math.sin(T*3)*.012});if(n==='sleep'){const q=(T%3)/3,rr0=k*(20+q*95),bx=b.x+k*70,by=b.y-k*400;X.fillStyle='rgba(190,228,250,.6)';X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=2;X.beginPath();X.arc(bx+rr0*.7,by-rr0*.7,rr0,0,TAU);X.fill();X.stroke()}
 if(txt)bubble(txt,b.x,b.y-dy-mh*k,Math.min(1,since*6),clamp(b.h*.11,14,20));else if(t>6.5&&since>30&&t<20&&t%5<3)bubble('つついても、いいメェ',b.x,b.y-mh*k,Math.min(1,(t%5)*5),clamp(b.h*.11,14,20))}
};
const seg2=(v,a,b)=>clamp((v-a)/(b-a));
function sheepA(lean=0,st=0){bend('mochi',SH[0],SH[1],SH[2],lean,1+Math.sin(T*3)*.01-st*.03)}
function splat(x,y,p,u){const s=(1+Math.sin(T*20)*.03)*p*u;X.save();X.translate(x,y+38);X.scale(s,s);X.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=92+16*Math.sin(a*5+1)+10*Math.sin(a*3);X.lineTo(Math.cos(a)*r*1.12,Math.sin(a)*r*.84)}X.closePath();const g=X.createRadialGradient(-30,-30,10,0,0,120);g.addColorStop(0,'#fffefa');g.addColorStop(.7,'#f6efe1');g.addColorStop(1,'#d9ccb2');X.fillStyle=g;X.fill();X.strokeStyle='#cbbd9f';X.lineWidth=3;X.stroke();for(const[a,l]of[[-52,60],[4,92],[48,46]]){X.beginPath();X.moveTo(a-15,55);X.quadraticCurveTo(a-9,80+l,a,80+l);X.quadraticCurveTo(a+9,80+l,a+15,55);X.fillStyle='#f3ebdb';X.fill()}X.fillStyle='#fff';X.beginPath();X.ellipse(-38,-34,24,11,-.5,0,TAU);X.fill();X.restore()}
function wool(u,rev){if(u<=0)return;const n=9,m=Math.ceil(H/(W/n))+2,r=W/n;X.fillStyle='#f8f1e4';for(let j=-1;j<m;j++)for(let i=-1;i<=n;i++){const d=rev?0:(R(i+9,j+9)*.45);const q=clamp((u*1.5-d)/1);if(q<=0)continue;X.beginPath();X.arc((i+.5+(j%2)*.5)*r,(j+.5)*r,r*1.05*back(q),0,TAU);X.fillStyle=(i*3+j)%4?'#f8f1e4':'#efe5d2';X.fill()}}
function setX(x){X=x}
function step(dt){t+=dt;T+=dt;const f=SC[sc];X.setTransform(D,0,0,D,0,0);X.globalAlpha=1;X.clearRect(0,0,W,H);X.save();if(shake>.3){X.translate(Math.sin(T*71)*shake*.6,Math.cos(T*83)*shake*.6);shake*=Math.pow(.02,dt)}if(f)f(dt);X.restore();drawConf(dt);if(flash>.02){X.fillStyle=`rgba(255,255,255,${flash})`;X.fillRect(0,0,W,H);flash*=Math.pow(.002,dt)}Snd.tick()}
function loop(n){if(!run)return;const dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);requestAnimationFrame(loop)}
function start(c){card=c;conf=[];const keep={k:S.k,cx:S.cx,cy:S.cy};S={rip:[],...keep};W=0;size();T=0;shake=flash=0;go('addr');if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}}
const stop=()=>{run=false;Snd.music('')};
const toEnd=()=>{if(sc==='end')return;S.rip=[];S.quick=1;conf=[];flash=.4;shake=0;go('end')};
// ---- さわる ----
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
let down=null;
cv.addEventListener('pointerdown',e=>{Snd.start();const p=pos(e);down=p;if(sc==='pull'&&t>.6){S.idle=0;const c=toC(...p),d=Math.hypot(c[0]-S.L[0]-30,c[1]-S.L[1]-60),q=dseg(c,MO,S.L);if(d<230||q<90){S.off=[S.L[0]-c[0],S.L[1]-c[1]];S.drag=[...S.L];S.mv=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}}else S.tap=1}});
const dseg=(p,a,b)=>{const u=clamp(((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/((b[0]-a[0])**2+(b[1]-a[1])**2||1));return Math.hypot(p[0]-lerp(a[0],b[0],u),p[1]-lerp(a[1],b[1],u))};
cv.addEventListener('pointermove',e=>{if(sc==='pull'&&S.drag){const p=pos(e),c=toC(...p);S.drag=[c[0]+S.off[0],c[1]+S.off[1]];S.mv+=1;S.idle=0}});
const up=()=>{if(sc==='pull'&&S.drag){const tap=down&&S.mv<4;S.drag=null;if(tap)tug();else if(S.st>.15){Snd.boing();S.auto=0}}else if(sc==='pull'&&S.tap){S.tap=0;tug()}};
const tug=()=>{S.idle=0;S.auto+=110;S.V[0]+=500;S.V[1]+=560;Snd.boing(.25)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{if(sc==='pull')S.drag=null});
function tap(p){if(sc==='addr'&&t>.7){S.poke=1;Snd.pop();go('flip')}else if(sc==='count'&&S.rush==null&&t>2.6){S.next=Math.min(S.next,t+.05)}else if(sc==='name'||sc==='greet'){if(S.rip)S.rip.push({x:p[0],y:p[1],t:T});Snd.pop()}else if(sc==='end'&&S.lt0!=null)poke()}
const poke=()=>{const i=(S.pi=((S.pi??-1)+1)%POKES.length),q=POKES[i];S.pk={n:q[0],s:q[1],t:T};q[0]==='sleep'?Snd.snore():q[0]==='huh'?Snd.boing():Snd.bleat(300+i*22);if(q[0]==='banzai')addConf(60,S.box?S.box.x:W/2,H*.7,.8)};
cv.addEventListener('click',e=>tap(pos(e)));
const act=()=>{Snd.start();sc==='pull'?tug():tap([W/2,H/2])};
addEventListener('resize',()=>{if(run)size()});
return{load,start,stop,step,toEnd,act,poke,setBox:b=>S.box=b,on:o=>cb=o,get scene(){return sc},get S(){return S},get t(){return t},pause(){run=false},small,img:I,size}
})();
