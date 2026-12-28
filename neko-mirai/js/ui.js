/* 画面の文字・吹き出し・タップ判定・ヒント */
'use strict';
{
const $=id=>document.getElementById(id),U=NK.ui={$};let capT=0;
U.caption=(t,sub,up)=>{const c=$('cap');if(!t){c.classList.remove('on');return}c.replaceChildren();const a=document.createElement('p');a.textContent=t;c.append(a);if(sub){const b=document.createElement('span');b.textContent=sub;c.append(b)}c.classList.toggle('up',!!up);c.classList.add('on')};
/* 吹き出し：猫の頭に付いて動く */
let bub=null;U.say=(cat,text,o={})=>{const b=$('bub');b.firstElementChild.textContent=text;b.className='on '+(o.k||'');bub={cat,o};U.place();return b};U.hush=()=>{$('bub').className='';bub=null};
U.place=()=>{if(bub){const b=$('bub'),p=NK.project(bub.cat.headPos(bub.o.up||.68));if(bub.o.wy)p.y=NK.project(new THREE.Vector3(0,bub.o.wy,0)).y;const w=b.offsetWidth,h=b.offsetHeight;const sd=bub.o.wy&&innerWidth>innerHeight*1.2&&p.y-h-16<56,x=NK.clamp(sd?(p.x<innerWidth*.5-4?p.x-w-innerWidth*.12:p.x+innerWidth*.15):p.x-w/2,10,innerWidth-w-10),y0=NK.clamp(p.y-h-16,64,innerHeight*.72-h);let y=y0,xx=x;/* 横長で、上に置くと顔にかかる時は、顔の横へ */if(!bub.o.wy&&innerWidth>innerHeight&&p.y-h-16<64){const q=NK.project(bub.cat.headPos(0)),R=Math.abs(q.y-p.y)*1.15+22;xx=q.x+R+w<innerWidth-10?q.x+R:q.x-R-w;y=NK.clamp(q.y-h/2,60,innerHeight*.8-h)}if(bub.o.dx&&innerWidth>innerHeight)xx=NK.clamp(xx+bub.o.dx*w,10,innerWidth-w-10);b.style.transform=`translate(${xx}px,${y}px)`;b.style.setProperty('--t',NK.clamp(p.x-xx,22,w-22)+'px')}
  if(hint){const v=hint.pos(),p=v.sx!==undefined?{x:v.sx,y:v.sy}:NK.project(v);const r=$('ring');r.style.transform=`translate(${p.x}px,${p.y}px)`;const off=p.x<-10||p.x>innerWidth+10;r.classList.toggle('off',off)}};
let hint=null;U.hint=(pos,kind='tap')=>{hint=pos?{pos}:null;$('ring').className=pos?'on '+kind:''};
/* ── タップできる物 ── */
const picks=[];U.pick=o=>{picks.push(o);return()=>{const i=picks.indexOf(o);if(i>=0)picks.splice(i,1)}};U.clearPicks=()=>{for(let i=picks.length-1;i>=0;i--)if(!picks[i].keep)picks.splice(i,1)};
const cam=NK.cam;const hit=(x,y)=>{let best=null,bs=1;for(const p of picks){if(p.when&&!p.when())continue;const s=NK.project(p.pos());if(s.z>1)continue;const rp=Math.max(p.min||34,p.r*innerHeight/(2*Math.tan(NK.camera.fov*Math.PI/360)*(NK.camera.position.z-p.pos().z)));const d=Math.hypot(s.x-x,s.y-y)/rp/(p.pri||1);if(d<bs){bs=d;best=p}}return best};
let down=null;U.pan=null;U.drag=null;
U.slide=null;U.tapAny=null;U.hold=null;U.down=(x,y)=>{NK.audio.unlock();if(U.hold){down=null;U.hold(true);return}if(U.tapAny){down=null;U.tapAny(x,y);return}if(U.slide){down=null;U.slid=true;U.slide(x,y);return}down={x,y,x0:x,y0:y,t:performance.now(),moved:0,p:hit(x,y)};if(U.drag)down.drag=U.drag.start(x,y,down.p);else if(down.p&&down.p.drag){down.obj=down.p;down.p.drag(x,y,0)}};
U.move=(x,y)=>{if(U.slide){if(U.slid)U.slide(x,y);return}if(!down)return;const dx=x-down.x,dy=y-down.y;down.moved=Math.max(down.moved,Math.hypot(x-down.x0,y-down.y0));down.x=x;down.y=y;if(down.drag)U.drag&&U.drag.move(x-down.x0,y-down.y0);else if(down.obj)down.obj.drag(x,y,1);else if(U.pan)U.pan(dx)};
U.up=()=>{if(U.hold){U.hold(false);return}U.slid=false;if(!down)return;const d=down;down=null;if(d.drag&&U.drag){U.drag.end(d.moved<12,d.p);return}if(d.obj){d.obj.drag(d.x,d.y,2,d.moved);return}if(d.moved<14){if(d.p)d.p.on(d.x,d.y);else if(U.miss)U.miss(d.x,d.y)}};
U.bind=c=>{c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}U.down(e.clientX,e.clientY)});c.addEventListener('pointermove',e=>U.move(e.clientX,e.clientY));c.addEventListener('pointerup',U.up);c.addEventListener('pointercancel',U.up);c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});c.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&(e.target===document.body||e.target===c)&&U.act){e.preventDefault();NK.audio.unlock();U.act()}if(U.pan&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))U.pan(e.key==='ArrowLeft'?60:-60)})};
/* 一つの物がタップされるまで待つ。迷ったら光の輪で案内し、近くを押しても反応する */
U.waitTap=(pos,r,{hint:h=2.2,kind='tap',min=60,any=false}={})=>new Promise(res=>{const run=NK.run();let done=false;const fin=()=>{if(done||run!==NK.run())return;done=true;off();U.act=null;U.miss=null;U.hint(null);res()};const off=U.pick({pos,r,min,pri:1.4,on:fin});U.act=fin;let n=0;U.miss=()=>{n++;U.hint(pos,kind);if(any||n>=2)fin()};NK.wait(h).then(()=>{if(!done)U.hint(pos,kind)})});
U.show=(id,on=true)=>{$(id).hidden=!on};
}
