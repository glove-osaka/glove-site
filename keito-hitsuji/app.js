const $=i=>document.getElementById(i),RED=[.80,.11,.13],CREAM='#fdf3e0';
const POSES=['kimono','sit','stand','walk','wave','jump','bow','run','wow','dance','sleep','shy'];
const FD='"Zen Maru Gothic","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif',FL='"Klee One","Hiragino Mincho ProN","Yu Mincho",serif';
let E,D={...DEF},mode='',view='knit',ready=null;
// ---- 送るデータ ⇔ 住所の末尾（英数字とハイフンだけ） ----
function pack(d){const r=RELS[d.r]||RELS[10],ti=r.t.indexOf(d.m),gi=GREETS.indexOf(d.g);const a=[d.r,ti>=0?ti:d.m,gi>=0?gi:d.g,d.to,d.h,d.f,d.c,d.x,d.v];let s='';for(const b of new TextEncoder().encode(JSON.stringify(a)))s+=String.fromCharCode(b);return'n-'+btoa(s).replace(/=+$/,'').replace(/-/g,'').replace(/\+/g,'-p').replace(/\//g,'-s')}
function unpack(h){try{h=h.replace(/^#/,'');if(!h.startsWith('n-'))return null;const s=atob(h.slice(2).replace(/-p/g,'+').replace(/-s/g,'/'));const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(s,c=>c.charCodeAt(0))));const r=RELS[a[0]]?a[0]:10,t=(v,n)=>String(v??'').slice(0,n);return{r,m:typeof a[1]==='number'?RELS[r].t[a[1]]||RELS[r].t[0]:t(a[1],200),g:typeof a[2]==='number'?GREETS[a[2]]||GREETS[2]:t(a[2],24),to:t(a[3],24),h:HON.includes(a[4])?a[4]:'様',f:t(a[5],24),c:t(a[6],40),x:t(a[7],60),v:a[8]?1:0}}catch(e){return null}}
const hon=d=>d.h==='（なし）'?'':d.h;
// ---- 素材づくり（文字をその場で絵にする） ----
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function chunk(s,n){const a=[...s];if(a.length<=n)return[s];const k=Math.ceil(a.length/n),q=Math.ceil(a.length/k),o=[];for(let i=0;i<a.length;i+=q)o.push(a.slice(i,i+q).join(''));return o}
const SHEEP=['..000....00...','.00000000000..','00000000000033','0000000000033133','.0000000000333.','.000000000000.','..00000000000..','...3..3.3..3...','...3..3.3..3...'];
const UME=['...000...','...000...','000.0.000','000040000','.0.444.0.','..00400..','.000.000.','.000.000.'];
function knitTex(d){const[c,x]=mk(COLS,ROWS);const C={0:CREAM,1:'#4a2a22',2:'#f3a0a4',3:'#5b3a30',4:'#eebf55',r:'#c8242b',d:'#a4161f',g:'#eebf55'};
 x.fillStyle=C.r;x.fillRect(0,0,COLS,ROWS);const dot=(X,Y,k)=>{x.fillStyle=C[k];x.fillRect(X,Y,1,1)};
 const pat=(p,X,Y)=>p.forEach((l,j)=>[...l].forEach((k,i)=>k!=='.'&&dot(X+i,Y+j,k)));
 const band=(Y,k,h=1)=>{x.fillStyle=C[k];x.fillRect(0,Y,COLS,h)};
 for(const Y of[0,141]){band(Y,'0',1);band(Y+2,'0',1)}
 for(const Y of[5,134])for(let i=0;i<COLS;i++){const z=Math.abs((i%8)-4);dot(i,Y+z,'0');dot(i,Y+((z+2)%5),(i%8===4)?'g':'r')}
 band(12,'g');band(26,'g');for(let i=0;i<4;i++)pat(SHEEP,4+i*21,15);
 band(118,'g');band(131,'g');for(let i=0;i<7;i++)pat(UME,3+i*12,121);
 for(let Y=30;Y<116;Y+=4)for(let i=(Y/2%4);i<COLS;i+=8)dot(i,Y,'d');
 // 名前：いちばん大きく入る並べ方を選ぶ
 const h=hon(d),nm=(d.to||'').trim(),ps=nm?nm.replace(/(株式会社|有限会社|合同会社)/g,' $1 ').trim().split(/[\s　]+/):['あなた'],hh=nm?h:'へ';let cand=[[ps.join('')+hh]];const W=()=>cand.length;if(ps.length>1){cand.push([...ps.slice(0,-1),ps.at(-1)+hh]);cand.push([...ps,hh].filter(Boolean))}else cand.push([ps[0],hh].filter(Boolean));const nw=W();for(const n of[4,5,6,8])cand.push([...ps.slice(0,-1),ps.at(-1)+hh].flatMap(l=>chunk(l,n)),chunk(ps.join('')+hh,n));
 let best=null;for(const[i,L]of cand.entries()){const m=Math.max(...L.map(l=>[...l].length)),s=Math.min(790/m,690/L.length/1.06,330);const q=s*(i<nw?1.7:(i-nw)%2?1:1.35);if(!best||q>best.q+1)best={s,L,q}}
 const Q=8,[b,y]=mk(COLS*Q,ROWS*Q);y.scale(Q*COLS/CW,Q*ROWS/CH);y.textAlign='center';y.textBaseline='middle';y.fillStyle='#000';y.font=`${best.s/CX>30?900:best.s/CX>19?700:500} ${best.s*.97}px ${FD}`;const cy=72.5*CY;best.L.forEach((l,i)=>y.fillText(l,CW/2,cy+(i-(best.L.length-1)/2)*best.s*1.06+best.s*.03,830));
 const px=y.getImageData(0,0,b.width,b.height).data;const on=(X,Y)=>{if(X<0||Y<0||X>=COLS||Y>=ROWS)return 0;let s=0;for(let j=0;j<Q;j++)for(let i=0;i<Q;i++)s+=px[((Y*Q+j)*b.width+X*Q+i)*4+3];return s/(Q*Q*255)};
 for(let Y=28;Y<117;Y++)for(let X=0;X<COLS;X++)if(on(X,Y)>.42)dot(X,Y,'0');else if(on(X-1,Y-1)>.42)dot(X,Y,'d');
 E.tex('knit',c,true)}
function washi(x,w,h,a,b){const g=x.createLinearGradient(0,0,w*.3,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h);let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<420;i++){x.strokeStyle=`rgba(${R()<.5?'255,255,255':'190,150,100'},${.08+R()*.14})`;x.lineWidth=.6+R();x.beginPath();const X=R()*w,Y=R()*h,t=R()*6.3,l=10+R()*34;x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(t)*l*.5+6,Y+Math.sin(t)*l*.5,X+Math.cos(t)*l,Y+Math.sin(t)*l);x.stroke()}}
function frontTex(d){const[c,x]=mk(CW,CH);washi(x,CW,CH,'#fffaf0','#f8ead2');x.strokeStyle='#d8392f';x.lineWidth=3;for(let i=0;i<7;i++)x.strokeRect(410+i*56+(i>2?14:0),60,44,60);
 x.fillStyle='#d8392f';x.textAlign='center';x.textBaseline='middle';x.font=`900 58px ${FD}`;x.fillText('年賀',128,214);x.lineWidth=4;x.strokeRect(50,54,156,112);x.font=`700 25px ${FD}`;x.fillText('ひつじ年',128,92);x.fillText('2027',128,128);
 const vert=(s,X,Y,H,mx,w)=>{const a=[...s];if(!a.length)return;const z=Math.min(mx,H/a.length/1.06);x.font=`${w} ${z}px ${FL}`;a.forEach((k,i)=>{x.save();x.translate(X,Y+z*(i*1.06+.5));if('ー－-〜~（）()'.includes(k))x.rotate(Math.PI/2);x.fillText(k,0,0);x.restore()})};
 x.fillStyle='#2f2420';const n=((d.to||'').trim()||'あなた').replace(/[\s　]+/g,'　')+'　'+(d.to?hon(d):'へ');vert(n.trim(),452,186,510,92,600);if(d.f)vert(d.f.replace(/[\s　]+/g,'　'),122,300,330,40,600);
 E.tex('front',c)}
let GL=[];
function greetTex(d){const ln=(d.g||GREETS[2]).trim().split(/[\s　]+/).flatMap(l=>chunk(l,7)).slice(0,5),m=Math.max(...ln.map(l=>[...l].length)),z=Math.min(570/m,258/ln.length,158);GL=[];const mkc=(k,s,X,Y,f)=>{const[c,x]=mk(256,256);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.font=`900 150px ${FD}`;x.translate(128,134);x.strokeStyle='#fff6df';x.lineWidth=44;x.strokeText(k,0,0);const g=x.createLinearGradient(0,-80,0,80);g.addColorStop(0,'#f3d17a');g.addColorStop(.5,'#c8923a');g.addColorStop(1,'#efca74');x.strokeStyle=g;x.lineWidth=27;x.strokeText(k,0,0);x.strokeStyle='#a9141c';x.lineWidth=9;x.strokeText(k,0,2);const q=x.createLinearGradient(0,-75,0,75);q.addColorStop(0,'#e8453f');q.addColorStop(1,'#c01822');x.fillStyle=q;x.fillText(k,0,0);x.globalAlpha=.35;x.fillStyle='#fff';x.save();x.beginPath();x.rect(-128,-90,256,62);x.clip();x.globalCompositeOperation='source-atop';x.globalAlpha=.12;x.fillText(k,0,-3);x.restore();const n='g'+GL.length;E.tex(n,c);GL.push({n,x:X,y:Y,s:s*256/150})};
 const H=ln.length*z*1.04;let Y=-322-H/2+z/2;for(const l of ln){const a=[...l];a.forEach((k,i)=>mkc(k,z*.95,(i-(a.length-1)/2)*z,Y));Y+=z*1.04}
 [...'2027'].forEach((k,i)=>mkc(k,84,(i-1.5)*56,Y-z/2+50))}
async function texts(d){try{const s=[d.to,hon(d),d.f,d.g,'あなたへ年賀ひつじ2027',d.m,d.c,d.x].join('');await Promise.race([Promise.all([document.fonts.load(`900 40px ${FD}`,s),document.fonts.load(`700 25px ${FD}`,'年賀ひつじ2027'),document.fonts.load(`600 40px ${FL}`,s)]),new Promise(r=>setTimeout(r,3500))])}catch(e){}if(E){knitTex(d);frontTex(d);greetTex(d)}}
function load(){return ready||=(async()=>{let n=0;const all=[...POSES,'plate'];await Promise.all(all.map(async k=>{const i=new Image();i.src=`assets/${k}.webp`;await i.decode();E.tex(k,i);$('ldb').style.width=(++n/all.length*100)+'%'}))})()}
// ---- 物語 ----
const S={};
function reset(){Object.assign(S,{ph:'arrive',t:0,T:0,p:0,vel:0,auto:false,grab:null,pom:[259,-330],rope:null,parts:[],tap:[0,0,9],tapT:9,jump:0,hop:[],cnt:0,cam:0,last:0,snd:0,pose:'sleep',spin:0,mx:0,my:0,tx:0,ty:0,let:0});$('letter').classList.remove('on');$('end').hidden=true;$('back').hidden=mode!=='try';$('skip').hidden=false;$('cnt').textContent='';hint('')}
function hint(s,act){const h=$('hint');h.hidden=!s;h.textContent=s;h.dataset.a=act||''}
function go(p){S.ph=p;S.t=0;
 if(p==='sleep'){hint('羊をそっと 起こしてください','tap');$('sr').textContent=`${D.to?D.to+hon(D):'あなた'}あての年賀状です。羊が眠っています。`}
 if(p==='wake'){hint('');Snd.go();Snd.boing();Snd.baa(.15,1.15)}
 if(p==='pull'){S.p=.2;hint('毛糸のはしを 引いてください','pull');$('sr').textContent=`${D.to?D.to+hon(D):'あなた'}、というお名前が編み上がりました。毛糸を引くとほどけます。`}
 if(p==='burst'){hint('');Snd.boing()}
 if(p==='end'){$('skip').hidden=true;$('end').hidden=false;S.pose='kimono';$('sr').textContent=`${D.g} ${D.m} ${D.f}`}}
const rnd=(a,b)=>a+Math.random()*(b-a),PINK=[[.95,.45,.52],[.98,.68,.72],[.87,.2,.28]],GOLD=[.88,.67,.24];
function burst(x,y,n,v,k){for(let i=0;i<n;i++){const a=rnd(0,6.28),q=rnd(.2,1)*v,g=k===2?2:Math.random()<.35?1:0;S.parts.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-(k===2?20:v*.35),s:k===2?rnd(26,70):rnd(9,22),a:1,r:rnd(0,6),vr:rnd(-4,4),c:g===2?[1,.97,.9]:g?GOLD:PINK[i%3],k:g,l:k===2?rnd(.4,.9):rnd(2.2,4.5),t:0})}}
function stepParts(dt){for(const p of S.parts){p.t+=dt;const f=Math.exp(-dt*(p.k===2?3:1.6));p.vx*=f;p.vy=p.vy*f+(p.k===2?-10:150)*dt;p.x+=(p.vx+(p.k===2?0:Math.sin(p.t*2+p.r)*26))*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.a=cl((p.l-p.t)*2)*(p.k===2?.8:1)}S.parts=S.parts.filter(p=>p.t<p.l);if(S.parts.length>240)S.parts.splice(0,S.parts.length-240)}
const PD=[1.05,.92,.82,.74,.66,.6,.55,.5,.48,.46,.44,.42],PT=PD.reduce((a,b)=>(a.push((a.at(-1)||0)+b),a),[]);
const HEAP=(()=>{const o=[];for(let i=0;i<1100;i++){const a=i*.13,q=i/1100;o.push([Math.sin(a*.31+.6)*(120+190*q)+Math.sin(a*1.7)*46,652-70*q*Math.random()**0*Math.abs(Math.cos(a*.31+.6))+Math.cos(a*1.1)*24])}return o})();
function rope(a,b,len,dt){const n=24,P=b||S.pom;if(!S.rope)S.rope=Array.from({length:n},(_,i)=>{const t=i/(n-1);return[mix(a[0],P[0],t),mix(a[1],P[1],t),mix(a[0],P[0],t),mix(a[1],P[1],t)]});const r=S.rope,g=1500*dt*dt;for(const p of r){const x=p[0],y=p[1];p[0]+=(p[0]-p[2])*.95;p[1]+=(p[1]-p[3])*.95+g;p[2]=x;p[3]=y}const l=len/(n-1);for(let k=0;k<22;k++){r[0][0]=a[0];r[0][1]=a[1];if(b){r[n-1][0]=b[0];r[n-1][1]=b[1]}for(let i=0;i<n-1;i++){const p=r[i],q=r[i+1],dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1,e=(d-l)/d*.5;p[0]+=dx*e;p[1]+=dy*e;q[0]-=dx*e;q[1]-=dy*e}}r[0][0]=a[0];r[0][1]=a[1];return r}
function layout(w,h,k){const L=w>h*.92;const a={s:Math.min(w*.88/CW,h/1900),x:w/2,y:0};a.y=Math.max(h*.545,0)*(a.s<h/1900)+(a.s>=h/1900?a.s*1050:0);let b;if(L){const s=Math.min((h-84)/CH,w*.45/CW);b={s,x:Math.max(w*.27,s*CW/2+24),y:h/2+4}}else{const s=Math.min(w*.84/CW,h*.475/CH);b={s,x:w/2,y:58+s*CH/2}}k=sm(0,1,k);return{L,b,x:mix(a.x,b.x,k),y:mix(a.y,b.y,k),s:mix(a.s,b.s,k)}}
function placeLetter(w,h,b,L){const e=$('letter'),hw=CW*b.s/2,hh=CH*b.s/2;const key=[w,h].join();if(e.dataset.k===key)return;e.dataset.k=key;let r;if(L){const l=b.x+hw+34,W=Math.min(w-l-24,560),H=Math.min(h-170,hh*1.5);r=[l,Math.max(56,h/2-H/2-20),W,H]}else{const W=Math.min(w-32,520),t=b.y+hh+36;r=[(w-W)/2,t,W,h-t-78]}e.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`;S.lr=r;fit($('lt'),r)}
function fit(x,r){const v=D.v,over=()=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1;let z=26;x.style.padding='0';x.classList.add('nw');do{x.style.fontSize=z+'px';z-=.5}while(z>=14&&over());if(over()){x.classList.remove('nw');z=18;do{x.style.fontSize=z+'px';z-=.5}while(z>=12&&over())}
 let q=0;for(const e of x.children)q+=v?e.offsetWidth:e.offsetHeight;const g=Math.max(0,((v?x.clientWidth:x.clientHeight)-q)/2-4);x.style[v?'paddingRight':'paddingTop']=g+'px'}
function runner(k){ // 編み中の位置
 let i=0;while(i<11&&k>PT[i])i++;const q=cl((k-(i?PT[i-1]:0))/PD[i]),f=mix(-14,COLS+2,q),dir=i%2?-1:1;return{i,q,f,dir,x:dir*(-CW/2+f*CX),y:CH/2-(i*12+12*sm(0,.12,q))*CY}}
function count(n){return n+({1:'ぴき',3:'びき',6:'ぴき',8:'ぴき',10:'ぴき'}[n]||'ひき')}
function tick(dt){
 const w=innerWidth,h=innerHeight,c=E.cam;E.size(w,h,Math.min(devicePixelRatio||1,w*h>9e5?1.5:2));S.t+=dt;S.T+=dt;const t=S.t,T=S.T,ph=S.ph;
 S.cam=cl(S.cam+(S.let?dt/1.1:0));const lay=layout(w,h,S.cam);Object.assign(c,lay);S.lay=lay;placeLetter(w,h,lay.b,lay.L);$('end').style.left=lay.L&&S.lr?S.lr[0]+'px':0;$('end').style.right=lay.L&&S.lr?(w-S.lr[0]-S.lr[2])+'px':0;
 S.mx+=(S.tx-S.mx)*Math.min(1,dt*5);S.my+=(S.ty-S.my)*Math.min(1,dt*5);const end=ph==='end'||ph==='burst';
 c.ry=S.mx*.16+Math.sin(T*.7)*(end?.075:.035);c.rx=-S.my*.10+Math.sin(T*.53+1)*(end?.045:.02);c.rz=0;
 if(ph==='arrive'){const k=back(t/1.1);c.y=mix(-CH*c.s,lay.y,k);c.rz=mix(.5,0,cl(k));c.rx+=mix(.9,0,sm(0,1.2,t));if(t>1.25)go('sleep')}
 if(ph==='pull'&&S.grab){c.ry+=cl((S.pom[0])/900,-1,1)*.06;c.rz=S.vel*.0006}
 // 編み地の状態
 let K=null,run=null;if(ph==='knit'){run=runner(t);K=[run.i*12,12,run.f,run.dir];if(t>=PT[11]){go('show');K=[ROWS,0,0,1];Snd.taiko(.5);Snd.bell()}}
 if(ph==='show')K=[ROWS,0,0,1];
 let at=null;if(ph==='pull'){
  if(S.auto)S.vel=Math.min(46,S.vel+40*dt);else S.vel*=Math.exp(-dt*(S.grab?5:2.4));if(S.p>82&&!S.auto){S.auto=true;hint('')}
  S.p=Math.min(ROWS,S.p+S.vel*dt);const r=Math.floor(S.p),fr=S.p-r,dir=r%2?-1:1,f=COLS*(1-fr);K=[ROWS-1-r,1,f,dir];at=[dir*(-CW/2+f*CX),CH/2-(ROWS-1-r+.7)*CY];
  if(S.p-S.snd>2.2){S.snd=S.p;Snd.tick();const n=Math.floor(S.p/8);if(n!==S.last){S.last=n;Snd.koto([62,64,66,69,71,74,76,78,81,83,86,88,90,93,95][n%15],.26)}}
  if(S.p>4)hint(S.auto?'':(S.vel<1.5&&!S.grab?'もっと 引いてください':''),'pull');
  if(S.p>=ROWS)go('burst')}
 const pic=ph==='show'||ph==='pull'||end;
 E.begin();
 E.rect(26,40,CW,CH,60,[.45,.13,.06,.34],1,-30);
 E.rect(0,0,CW+8,CH+8,2,[.93,.84,.7,1],1,-2);
 S.tapT+=dt;if(pic)E.art('plate',T,[S.tap[0],S.tap[1],S.tapT]);else E.spr('front',{x:0,y:0,w:CW,h:CH});
 // 最初の羊
 if(ph==='arrive'||ph==='sleep'){const b=Math.sin(T*2);E.sheep('sleep',40,520,.66,{sx:1+.012*b,sy:1-.018*b+.018});const z=(T%2.6)/2.6;for(let i=0;i<2;i++){const q=(z+i*.5)%1;E.spr('zz',{x:250+q*90+Math.sin(q*8)*14,y:200-q*150,w:60+q*50,h:60+q*50,a:Math.sin(q*3.14)*.9,z:20})}}
 if(ph==='wake'){let n='wow',x=40,y=520,s=.66,o={};if(t<.75){const j=Math.sin(cl(t/.45)*3.1416);y-=j*130;o={sy:1+.1*j-.12*Math.max(0,Math.sin((t-.45)*22))*(t>.45?Math.exp(-(t-.45)*9):0),lift:j*130}}else if(t<1.5){n='shy';o={r:Math.sin((t-.75)*14)*.03}}else{const q=cl((t-1.5)/.7);n='jump';x=mix(40,-xlim(),q);y=mix(520,CH/2-10,q)-Math.sin(q*3.14)*330;s=mix(.66,.42,q);o={r:-.15*Math.sin(q*3.1),flip:true,lift:120*Math.sin(q*3.1)}}E.sheep(n,x,y,s,{...o,z:30});if(t>1.45&&!S.w2){S.w2=1;Snd.boing()}if(t>2.2){S.w2=0;go('knit');S.i=-1}}
 // 毛糸玉
 const by=CH/2+70;let bx=-250,bk=0;
 if(ph==='wake'&&t>.9)bk=cl((t-.9)/.7);if(ph==='knit')bk=1;if(ph==='show')bk=1-cl(t/.3);
 // 編み地
 if(K&&K[0]+K[1]>0)E.knit(K,T);
 if(bk>0){const drop=ph==='wake'?bounce(bk):1,R=(ph==='knit'?mix(120,46,t/PT[11]):120)*(ph==='show'?bk:1),y=mix(-1100,by-R*.5,drop);if(ph==='knit'&&run){S.spin+=dt*(6+run.i);const X=run.dir*(-CW/2+cl(run.f+4,0,COLS)*CX);E.yarn(curve([[bx+R*.5,y-R*.6],[mix(bx,X,.35),by+36+Math.sin(T*9)*10],[mix(bx,X,.75),mix(by,run.y,.5)+60],[X,run.y+44]],12),4.6,RED,{z:12})}E.ball(bx,y,Math.max(1,R),S.spin,RED,20)}
 if(ph==='knit'&&run){if(run.i!==S.i){S.i=run.i;Snd.koto([62,64,66,69,71,74,76,78,81,83,86,90][run.i],.4);Snd.step();burst(run.x*.95,run.y,4,120,2)}const lim=xlim(),x=cl(run.x,-lim,lim),st=T*(13+run.i*.7),b=Math.abs(Math.sin(st));const s=Math.sin(st)>0;E.sheep(s||run.i>3?'run':'walk',x,run.y+6-b*34,.42,{flip:run.dir>0,r:Math.sin(st*2)*.07*run.dir,sy:1+.05*b,z:40,lift:b*30})}
 if(ph==='show'){const lx=xlim();if(t<1.5){const b=Math.abs(Math.sin(t*8));E.sheep(Math.sin(t*8)>0?'dance':'jump',mix(-lx*.9,0,sm(0,.5,t)),-CH/2+16-b*60,.4,{flip:Math.sin(t*8)<0,z:40,lift:b*60})}else E.sheep('bow',0,-CH/2+16,.4,{z:40,sy:1-.05*Math.sin(cl((t-1.5)/.8)*3.14)});if(t>.05&&!S.b1){S.b1=1;burst(0,-120,60,900);Snd.baa(.25,1.2)}if(t>2.4){S.b1=0;go('pull')}}
 if(ph==='pull'){const sh=S.vel>8;E.sheep(sh?'wow':'wave',-120+(sh?Math.sin(T*40)*3:0),-CH/2+16,.4,{z:40,r:sh?0:Math.sin(T*5)*.04});
  const k=Math.floor(cl((S.p-1)/(ROWS-8))*1000);if(k>4)E.yarn(HEAP.slice(0,k),4.4,RED,{z:30,crimp:3});
  let e=S.grab?S.grab:null;if(e){const d=Math.min(1,dt*22);S.pom[0]+=(e[0]-S.pom[0])*d;S.pom[1]+=(e[1]-S.pom[1])*d}else if(S.auto){S.pom[0]+=(Math.sin(T*3)*230-S.pom[0])*dt*4;S.pom[1]+=(560-S.pom[1])*dt*4}
  const dist=Math.hypot(S.pom[0]-at[0],S.pom[1]-at[1]),pin=S.grab||S.auto;const r=rope(at,pin?S.pom:null,pin?dist*1.05:230,Math.min(dt,.03));if(!pin){S.pom[0]=r[23][0];S.pom[1]=r[23][1]}
  if(k>4){const g=HEAP[k-1];E.yarn(curve([[S.pom[0],S.pom[1]],[mix(S.pom[0],g[0],.3)+Math.sin(T*7)*18,mix(S.pom[1],g[1],.5)+30],[g[0],g[1]]],14),4.4,RED,{z:32,crimp:3})}
  E.yarn(curve(r.map(p=>[p[0],p[1]]),4),4.8,RED,{z:34,crimp:2.6});
  if(!pin){const q=(T*.9)%1;E.spr('ring',{x:S.pom[0],y:S.pom[1],w:110+q*130,h:110+q*130,a:(1-q)*.9,z:36})}
  E.spr('pom',{x:S.pom[0]+6,y:S.pom[1]+9,w:92,h:92,sh:3,a:.35,z:36});E.spr('pom',{x:S.pom[0],y:S.pom[1],w:92,h:92,z:37,r:S.pom[0]*.004})}
 if(end){const B=ph==='burst'?t:9;
  if(ph==='burst'){const q=1-sm(0,.5,t);if(q>0)E.yarn(HEAP.slice(Math.floor((1-q)*1000)).map(p=>[p[0]*(.6+q*.4),p[1]-(1-q)*900]),4.4,RED,{z:30,crimp:3,a:cl(q*2)});
   if(t<.55){const q=t/.55;E.sheep('jump',mix(-120,-8,q),mix(-CH/2+16,417,q*q)-Math.sin(q*3.14)*150,mix(.4,.66,q),{z:70,r:-.1,lift:100*(1-q)})}
   if(t>.5&&!S.b2){S.b2=1;burst(-8,250,26,520,2);burst(-8,100,90,1500);Snd.puff();Snd.finale();Snd.baa(.35,1.05)}
   if(t>2.4&&!S.let){S.let=1;setTimeout(()=>$('letter').classList.add('on'),700)}if(t>3.4){S.b2=0;go('end')}}
  if(B>.55){const q=ph==='burst'?elast((t-.55)/1.1):1,j=S.jump?Math.max(0,Math.sin(cl((T-S.jump)/.45)*3.1416)):0,br=Math.sin(T*2.1);
   E.sheep('kimono',-8,417-j*60,.728,{z:55,shadow:.9,sx:(2-q)*.5+.5*q+(1-q)*.2,sy:q*(1+.01*br)+j*.04,bend:[.035*Math.sin(T*1.3),.006,T*1.3],fan:[.225,.635,.13*Math.sin(T*2.6)+.04,.022],lift:j*60})}
  GL.forEach((g,i)=>{const q=ph==='burst'?elast((t-.95-i*.075)/.9):1;if(q<=0)return;const f=Math.sin(T*1.6-i*.45)*3.5,o={x:g.x,y:g.y+f,w:g.s,h:g.s,z:46,sx:q,sy:q,r:(1-q)*.8};E.spr(g.n,{...o,x:o.x+7,y:o.y+11,z:20,sh:2.6,a:.4});E.spr(g.n,o)});
  // 手紙をつるす毛糸
  if(S.let&&S.lr){const k=sm(.35,1,S.cam),r=S.lr,L=lay.L;if(k>0){const q=(X,Y)=>E.toCard(X,Y);const ps=L?[[[CW/2-6,-150],q(r[0]+30,r[1]+30)],[[CW/2-6,190],q(r[0]+30,r[1]+r[3]-30)]]:[[[-CW*.3,CH/2-4],q(r[0]+r[2]*.2,r[1]+14)],[[CW*.3,CH/2-4],q(r[0]+r[2]*.8,r[1]+14)]];for(const[a,b]of ps){const m=[mix(a[0],b[0],.5)+(L?0:Math.sin(T)*5),mix(a[1],b[1],.5)+(L?34:8)];const cu=curve([a,m,b],16);E.yarn(cu.slice(0,Math.max(2,Math.ceil(cu.length*k))),6,RED,{z:0})}}}
  // 羊をかぞえる
  S.hop=S.hop.filter(o=>T-o.t<1.7);for(const o of S.hop){const q=(T-o.t)/1.7,lx=w/2/c.s+150;E.sheep(o.n%2?'jump':'run',mix(lx,-lx,q)*o.d*(o.n%2?-1:1),470-Math.sin(q*3.1416)*430,.36,{z:120,flip:o.n%2?o.d<0:o.d<0,r:mix(-.12,.12,q)*o.d,lift:200*Math.sin(q*3.14)})}
  if(ph==='end'&&Math.random()<dt*5)S.parts.push({x:rnd(-560,560),y:-720,vx:rnd(-20,20),vy:80,s:rnd(9,17),a:1,r:rnd(0,6),vr:rnd(-2,2),c:Math.random()<.3?GOLD:PINK[Math.floor(rnd(0,3))],k:0,l:9,t:0})}
 stepParts(dt);E.parts(S.parts)}
const xlim=()=>Math.min(CW/2+60,innerWidth/2/E.cam.s-172),bounce=t=>t<.55?(t/.55)**2:t<.8?1-.16*(1-((t-.675)/.125)**2):1-.05*(1-((t-.9)/.1)**2);
// ---- 進行 ----
let raf=0,lt=0;function loop(n){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(n-lt)/1000||.016);lt=n;if(!self.__test)frame(dt)}
function frame(dt){if(mode==='show'||mode==='try')tick(dt);else if(mode==='make')prev(dt)}
let pT=0;function prev(dt){const b=$('pv').getBoundingClientRect();if(b.bottom<0||b.top>innerHeight||!b.width||!E.T.kimono)return;pT+=dt;E.size(b.width,b.height,Math.min(2,devicePixelRatio||1));const c=E.cam;c.x=b.width/2;c.y=b.height/2;c.s=Math.min(b.width*.86/CW,b.height*.88/CH);c.ry=Math.sin(pT*.7)*.09;c.rx=Math.sin(pT*.5)*.04;c.rz=0;E.begin();E.rect(20,34,CW,CH,56,[.45,.13,.06,.34],1,-30);E.rect(0,0,CW+8,CH+8,2,[.93,.84,.7,1],1,-2);
 if(view==='knit')E.knit([ROWS,0,0,1],pT);else{E.art('plate',pT,[0,0,9]);E.sheep('kimono',-8,417,.728,{z:55,shadow:.9,bend:[.035*Math.sin(pT*1.3),.006,pT],fan:[.225,.635,.13*Math.sin(pT*2.6)+.04,.022]});GL.forEach((g,i)=>{const o={x:g.x,y:g.y+Math.sin(pT*1.6-i*.45)*3.5,w:g.s,h:g.s,z:46};E.spr(g.n,{...o,x:o.x+7,y:o.y+11,z:20,sh:2.6,a:.4});E.spr(g.n,o)})}}
function letter(){const a=$('lt');a.className=D.v?'v':'';$('letter').dataset.k='';$('lm').textContent=D.m;$('lf').textContent=D.f;$('lc').textContent=D.c;$('lx').textContent=D.x;$('ld').textContent=D.v?'二〇二七年 元旦':'2027年 元旦'}
async function show(d,m){D=d;mode=m;document.body.className='st';$('maker').hidden=true;$('stage').hidden=false;$('stage').prepend($('cv'));letter();$('ld0').hidden=false;if(!E){document.body.classList.add('nogl');$('ld0').hidden=true;$('letter').classList.add('on');$('end').hidden=false;$('letter').style.cssText='';$('lt').style.fontSize='17px';return}await Promise.all([load(),texts(d)]);$('ld0').hidden=true;reset();if(matchMedia('(prefers-reduced-motion:reduce)').matches)skip()}
function skip(){S.parts=[];S.let=1;S.cam=1;S.b1=S.b2=S.w2=0;$('letter').classList.add('on');hint('');go('end')}
function make(d){if(d)D=d;mode='make';document.body.className='';$('stage').hidden=true;$('maker').hidden=false;$('pv').prepend($('cv'));if(E)load();fill();scrollTo(0,0)}
// ---- つくる画面 ----
let touched=false,tm=0;const chips=(id,a,cur,fn)=>{const e=$(id);e.replaceChildren(...a.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-pressed',i===cur);b.onclick=()=>fn(i);return b}))};
function fill(){for(const k of['to','f','c','x','g','m'])if($(k).value!==D[k])$(k).value=D[k];$('h').value=D.h;chrome();redraw()}
function chrome(){const r=RELS[D.r];chips('rels',RELS.map(r=>r.n),D.r,i=>{const o=D.m,ed=touched&&!RELS.some(r=>r.t.includes(o));D.r=i;D.h=RELS[i].h;D.g=GREETS[RELS[i].g];if(!ed)D.m=RELS[i].t[0];$('keep').hidden=!ed;view='art';fill()});chips('greets',GREETS,GREETS.indexOf(D.g),i=>{D.g=GREETS[i];view='art';fill()});chips('tpls',r.t.map((_,i)=>`${r.n}の文例 ${i+1}`),r.t.indexOf(D.m),i=>{D.m=r.t[i];touched=false;$('keep').hidden=true;fill()});chips('dirs',['たて書き','よこ書き'],D.v?0:1,i=>{D.v=i?0:1;fill()});chips('vw',['編み上がり','年賀状'],view==='knit'?0:1,i=>{view=i?'art':'knit';chrome()});
 $('gn').hidden=!(r.up&&SHORT.includes(D.g));$('mc').textContent=`あと${200-[...D.m].length}文字`;const p=$('mp');p.className=D.v?'v':'';p.textContent=[D.m,'',D.v?'二〇二七年 元旦':'2027年 元旦',D.c,D.f||'あなたのお名前'].filter((s,i)=>s||i===1).join('\n');
 const u=link();$('line').href='https://line.me/R/share?text='+encodeURIComponent(`${D.to?D.to+hon(D)+'へ ':''}年賀状が届いています。羊を起こしてみてください\n${u}`);$('url').value=u;$('need').hidden=!!(D.to&&D.f)}
function redraw(){clearTimeout(tm);tm=setTimeout(()=>mode==='make'&&texts(D),180)}
const link=()=>(PAGE_URL||(/claude/.test(location.hostname)?PREVIEW_URL:location.href.split('#')[0]))+'#'+pack(D);
function init(){
 try{E=new Engine($('cv'))}catch(e){E=null;$('cv').remove();if(self.__test)console.error(e)}
 if(E){// 毛糸のぼんぼん、輪、ねむりの「す」
  let[c,x]=mk(192,192);let r=5;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<1500;i++){const a=R()*6.283,q=Math.sqrt(R())*78,l=16;const X=96+Math.cos(a)*q,Y=96+Math.sin(a)*q,k=(X+Y)/192-.5;x.strokeStyle=`hsl(${36+R()*6} ${60}% ${cl(97-k*24-R()*8,50,99)}%)`;x.lineWidth=2.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a+R()-.5)*l,Y+Math.sin(a+R()-.5)*l);x.stroke()}E.tex('pom',c);
  [c,x]=mk(128,128);x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.arc(64,64,56,0,7);x.stroke();E.tex('ring',c);
  [c,x]=mk(128,128);x.fillStyle='#c98d6a';x.font=`900 84px ${FD}`;x.textAlign='center';x.textBaseline='middle';x.fillText('z',64,60);E.tex('zz',c)}
 $('h').replaceChildren(...HON.map(s=>new Option(s,s)));
 for(const k of['to','f','c','x','g','m'])$(k).addEventListener('input',()=>{D[k]=$(k).value;if(k==='m')touched=true;if(k==='to')view='knit';if(k==='g')view='art';chrome();redraw();save()});
 $('h').addEventListener('change',()=>{D.h=$('h').value;view='knit';chrome();redraw();save()});$('f0').onsubmit=e=>e.preventDefault();$('f0').addEventListener('click',()=>save());
 $('demo').onclick=()=>{Snd.go();S.keep=D;show(D.to&&D.f?D:{...SAMPLE},'try');S.back=D};$('play').onclick=()=>{Snd.go();const k=D;show(D,'try');S.back=k};
 $('back').onclick=()=>make(S.back);$('skip').onclick=()=>{Snd.go();Snd.finale();skip()};$('again').onclick=()=>{Snd.go();reset()};$('reply').onclick=()=>{if(mode==='try')return make(S.back);const o=D;history.replaceState(null,'',location.pathname+location.search);make({...DEF,r:o.r===6||o.r===7?9:o.r===9?6:10,to:o.f,f:o.to,h:o.f?'さん':'さん'})};
 $('snd').onclick=()=>{Snd.go();Snd.set(!Snd.on);$('snd').textContent=Snd.on?'音あり':'音なし'};
 $('copy').onclick=async()=>{const m=$('msg');try{await navigator.clipboard.writeText(link());m.textContent='リンクをコピーしました。メールやメッセージに貼って送れます。'}catch(e){$('url').hidden=false;$('url').select();m.textContent='下のリンクを長押しして、コピーしてください。'}};
 $('hint').onclick=()=>{const a=$('hint').dataset.a;Snd.go();if(a==='tap')go('wake');if(a==='pull')S.auto=true};
 const cv=$('stage');let g=null;const pt=e=>E.toCard(e.clientX,e.clientY);
 cv.addEventListener('pointerdown',e=>{if(!E||e.target.closest('button,a,#letter'))return;Snd.go();const p=pt(e);if(S.ph==='sleep')return go('wake');if(S.ph==='pull'&&!S.auto){g={x:e.clientX,y:e.clientY,d:0};S.grab=p;try{cv.setPointerCapture(e.pointerId)}catch(_){}return}
  if(S.ph==='end'){S.tap=[p[0]+CW/2,p[1]+CH/2];S.tapT=0;burst(p[0],p[1],7,320);if(Math.abs(p[0]+8)<250&&p[1]>-140&&p[1]<430&&Math.abs(p[0])<CW/2){S.jump=S.T;S.cnt=S.cnt%10+1;S.hop.push({t:S.T,n:S.cnt,d:S.cnt%4<2?1:-1});Snd.boing();Snd.baa(.1,.95+S.cnt*.05);$('cnt').textContent='ひつじが '+count(S.cnt)+(S.cnt===10?'　よい初夢を':'')}else Snd.koto(74+[0,2,4,7,9,12][Math.floor(Math.random()*6)],.3)}});
 cv.addEventListener('pointermove',e=>{S.tx=cl(e.clientX/innerWidth*2-1,-1,1);S.ty=cl(e.clientY/innerHeight*2-1,-1,1);if(!g||S.ph!=='pull')return;const d=Math.hypot(e.clientX-g.x,e.clientY-g.y)/E.cam.s;g.d+=d;g.x=e.clientX;g.y=e.clientY;S.grab=pt(e);S.vel=Math.min(60,S.vel+d*.16)});
 const up=()=>{if(g){if(g.d<30)S.auto=true;S.grab=null;g=null}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{S.grab=null;g=null});
 const start=()=>{const d=unpack(location.hash);if(d)show(d,'show');else{let o=null;try{o=JSON.parse(localStorage.getItem('ito-nenga'))}catch(e){}make(o&&o.m!=null?{...DEF,...o}:null)}};addEventListener('hashchange',()=>{const d=unpack(location.hash);if(d)show(d,'show')});
 const hot=self.claude?.hot;hot?.snapshot?.(()=>({D}));if(hot?.ready)hot.ready(d=>{if(d?.D&&!location.hash)make(d.D);else start()});else start();
 raf=requestAnimationFrame(loop)}
function save(){try{localStorage.setItem('ito-nenga',JSON.stringify(D))}catch(e){}}
init();
