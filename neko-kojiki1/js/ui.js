/* 文字の欄・吹き出し・触る仕掛け */
'use strict';
{
const $=id=>document.getElementById(id),U=NK.ui={$};let bub=null,hint=null,next=null,t0=0;
const show=U.show=(id,on=true)=>{$(id).hidden=!on};
/* 欄に入りきるまで、字を小さくする */
const fit=(p,box)=>{p.style.fontSize='';let f=parseFloat(getComputedStyle(p).fontSize);const st=getComputedStyle(box),w=box.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight),h=box.clientHeight-parseFloat(st.paddingTop)-parseFloat(st.paddingBottom)+6;while(f>13&&(p.scrollWidth>w+1||p.offsetHeight>h)){f-=.5;p.style.fontSize=f+'px'}};
/* ── 「つぎへ」を待つ ── */
const wait=()=>new Promise(r=>{t0=NK.time;$('txt').classList.add('go');next=()=>{next=null;$('txt').classList.remove('go');r()}});
U.advance=()=>{if(!next||NK.time-t0<.32)return false;NK.audio.sfx('tick',4);next();return true};
/* 地の文 */
U.read=async(t,o={})=>{U.hush();U.set(t);if(o.go)return;await wait()};
U.set=(t,k='')=>{const p=$('narr');p.className=k;p.textContent=t;$('txt').hidden=false;fit(p,$('txt'));void p.offsetWidth;p.classList.add('on')};
/* 仕掛けの案内 */
U.guide=t=>{U.hush();U.set(t,'guide')};
/* せりふ：猫の頭について動く */
U.bubble=(cat,name,t,o={})=>{const b=$('bub');$('bubN').textContent=name;$('bubT').textContent=t;b.className='on '+(o.k||'');{const e=$('bubT'),mw=Math.min(370,innerWidth-20);e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize);while(f>14&&(b.offsetWidth>mw||e.scrollWidth>e.clientWidth+1||b.offsetHeight>innerHeight*.24)){f-=.5;e.style.fontSize=f+'px'}}bub={cat,o};U.place(1)};
U.say=async(cat,name,t,o={})=>{if($('txt').hidden)U.set('');U.bubble(cat,name,t,o);$('txt').classList.add('quiet');await wait();U.hush()};
U.hush=()=>{$('bub').className='';bub=null;$('txt').classList.remove('quiet')};
U.place=f=>{if(bub){const b=$('bub'),p=U.nare(bub,NK.project(bub.cat.headPos(bub.o.up??.80)),f,16),w=b.offsetWidth,h=b.offsetHeight,x=NK.clamp(p.x-w/2,10,innerWidth-w-10),y=NK.clamp(p.y-h-12,62,innerHeight-NK.pad.bottom-h-6);b.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;b.style.setProperty('--t',Math.round(NK.clamp(p.x-x,26,w-26))+'px')}
  if(hint){const p=U.nare(hint,NK.project(hint.pos()),0,5),r=$('ring');r.style.transform=`translate(${Math.round(p.x)}px,${Math.round(p.y)}px)`}};
/* 小さな揺れには付いていかず、大きく動いた時だけ、なめらかに追う */
U.nare=(o,p,f,m)=>{const q=o.q;if(!q||f){o.q={x:p.x,y:p.y,on:0,t:NK.time};return o.q}const dt=Math.min(.1,Math.max(0,NK.time-q.t));q.t=NK.time;const d=Math.hypot(p.x-q.x,p.y-q.y);if(d>m)q.on=1;if(q.on){const k=1-Math.exp(-10*dt);q.x+=(p.x-q.x)*k;q.y+=(p.y-q.y)*k;if(d<1.2)q.on=0}return q};
U.hint=(pos,k='tap')=>{hint=pos?{pos}:null;$('ring').className=pos?'on '+k:''};
/* ── 触る ── */
let picks=[],down=null;U.drag=null;U.act=null;U.busy=()=>picks.length||U.drag;
const near=(x,y)=>{let b=null,m=1;for(const p of picks){const s=NK.project(p.pos()),d=Math.hypot(s.x-x,s.y-y)/(p.r||64);if(d<m){m=d;b=p}}return b};
U.down=(x,y)=>{NK.audio.unlock();down={x,y,x0:x,y0:y,m:0};if(U.drag)U.drag(x,y,0,0,0)};
U.move=(x,y)=>{if(!down)return;down.m=Math.max(down.m,Math.hypot(x-down.x0,y-down.y0));if(U.drag)U.drag(x,y,1,x-down.x,y-down.y);down.x=x;down.y=y};
U.up=()=>{const d=down;down=null;if(!d)return;if(U.drag){U.drag(d.x,d.y,2,0,0);return}if(d.m>26)return;if(picks.length){const p=near(d.x,d.y);if(p)p.on();else U.miss&&U.miss();return}U.advance()};
/* いくつかの物のうち、どれかが押されるまで待つ */
U.pick=(L,o={})=>new Promise(res=>{let n=0;const fin=i=>{picks=[];U.act=U.miss=null;U.hint(null);res(i)};picks=L.map((q,i)=>({pos:q.pos,r:q.r||o.r||78,on:()=>fin(i)}));const h=()=>U.hint(L[Math.min(o.h||0,L.length-1)].pos);U.act=()=>fin(0);U.miss=()=>{h();if(L.length===1&&++n>=2)fin(0)};const run=NK.run();NK.wait(o.d??.5).then(()=>{if(picks.length&&run===NK.run())h()})});
U.clear=()=>{picks=[];U.drag=U.act=U.miss=null;next=null;down=null;U.hint(null);U.hush();$('txt').classList.remove('go');for(const i of['choice','oshie','letter','menu','ghud','gkekka','mokuji','shoend'])show(i,false);show('txt',false)};
/* 二つから選ぶ */
U.choice=(q,L)=>new Promise(r=>{U.hush();U.set(q,'guide');const b=$('choice');b.replaceChildren();L.forEach((t,i)=>{const e=document.createElement('button');e.type='button';e.textContent=t;e.onclick=()=>{NK.audio.sfx('pop');b.hidden=true;r(i)};b.append(e)});b.hidden=false});
U.bind=c=>{const T=c;T.addEventListener('pointerdown',e=>{e.preventDefault();try{T.setPointerCapture(e.pointerId)}catch(_){}U.down(e.clientX,e.clientY)});T.addEventListener('pointermove',e=>U.move(e.clientX,e.clientY));T.addEventListener('pointerup',U.up);T.addEventListener('pointercancel',()=>{if(U.drag&&down)U.drag(down.x,down.y,2,0,0);down=null});T.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});T.addEventListener('contextmenu',e=>e.preventDefault());
  $('txt').addEventListener('click',()=>{NK.audio.unlock();U.advance()});
  addEventListener('keydown',e=>{if(!['Enter',' ','ArrowRight'].includes(e.key)||(e.target!==document.body&&e.target!==c)||!$('form').hidden)return;e.preventDefault();NK.audio.unlock();if(U.act)U.act();else U.advance()})};
}
