/* ゲーム『かくれねこを さがせ』：ゆれた おちばを さわると、かくれた猫が とびだす */
'use strict';
{
const T=THREE,{clamp,rnd,wait,tween}=NK,S=Math.sin,PI=Math.PI;const XY=[[-1.62,2.0],[0,1.85],[1.62,2.0],[-1.15,3.35],[1.15,3.35]],CS=['mike','hachi','cream','kuro','shiro','boss','tare','saba'];let L,cd,run,kazu,tgt;
NK.gameS=()=>({L,tgt});
const hajime=(o,g)=>{const used=L.map(q=>q.n);let n;do n=CS[Math.floor(rnd(CS.length))];while(used.includes(n));o.n=n;o.md='yure';o.t=0;o.lim=Math.max(1.35,2.7-kazu*.035);o.oni=n==='saba';NK.audio.sfx('kusha')};
const hazure=o=>{o.md='kie';o.t=0;o.n=null;o.lim=.3};
const deta=(o,g)=>{o.md='deta';kazu++;const v=g.yoshi(o.oni?5:o.t<.7?4:3),k=NK.cats[o.n],[x,z]=o.p,r0=run;g.pop(x,1.25,z,'+'+v,v>4?'big':'');NK.audio.sfx('find');NK.H.burst(x,.6,z+.3,16,['#e8502f','#f0862f','#f2b83a','#fff'],2.2);k.at(x,z-.05,0,0);k.sc=.62;k.nuke=1;k.on=true;k.fold=1;k.face('happy');tween(.3,q=>k.fold=1-q,'back');tween(.3,q=>o.g.scale.setScalar(1.25*(1-.75*q))).then(async()=>{if(r0!==NK.run())return;k.hopUp(.3);await wait(.42);if(r0!==NK.run())return;await tween(.25,q=>k.fold=q);if(r0!==NK.run())return;k.on=false;await tween(.25,q=>o.g.scale.setScalar(1.25*(.25+.75*q)),'back');if(r0!==NK.run())return;o.n=null;o.md='yasumi'})};
NK.game=()=>NK.GM({sp:'momiji',shot:{x:0,y:1.45,z:2.6,w:5.2,h:4.6,pitch:.26,yaw:0},time:45,music:'nezumi',guide:'ゆれた おちばを\nすばやく さわって、\nかくれた ねこを みつけよう！',
 dan:[[0,'かくれんぼ みならい','かさかさ、どこかな？'],[40,'もみじの たんけんねこ','よく みつけたね！'],[80,'するどい めの ねこ','かくれても、すぐ わかる！'],[120,'かくれんぼ めいじん','てんぐも びっくりだ！'],[160,'でんせつの みやぶりねこ','みのを きても、おみとおし！']],
 init(g){run=NK.run();kazu=0;cd=.5;L=XY.map(p=>{const o={p,g:NK.B.ochiba(1.25),md:'yasumi',t:0,n:null};o.g.position.set(p[0],.02,p[1]);NK.B.G.add(o.g);return o})},
 drag(x,y,m,g){if(m!==0||g.left<=0)return;let b=null,bd=74;for(const o of L){const s=NK.project(new T.Vector3(o.p[0],.32,o.p[1])),d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;b=o}}if(!b)return;if(b.md==='yure')deta(b,g);else if(b.md==='yasumi'){g.ren=0;NK.audio.sfx('slip');NK.H.burst(b.p[0],.4,b.p[1]+.3,5,['#f0862f'],1.2)}},
 key(k,g){const i=+k-1;if(i>=0&&i<5){const o=L[i];if(o.md==='yure')deta(o,g);return true}return false},
 step(dt,g){cd-=dt;tgt=null;const n=L.filter(o=>o.md==='yure').length,mx=g.left<20?3:2;if(cd<=0&&n<mx&&g.left>1){const Y=L.filter(o=>o.md==='yasumi');if(Y.length){hajime(Y[Math.floor(rnd(Y.length))],g);cd=Math.max(.40,1.0-kazu*.012)}}for(const o of L){o.t+=dt;if(o.md==='yure'){tgt=tgt||o;o.g.rotation.z=.16*S(o.t*18);o.g.position.y=.02+.05*Math.abs(S(o.t*13));if(o.t>o.lim){g.ren=0;hazure(o)}}else{o.g.rotation.z*=.8;o.g.position.y=.02;if(o.md==='kie'&&o.t>o.lim)o.md='yasumi'}}},
 end(){}});
}
