/* 猫のしぐさ（毎コマ） */
'use strict';
{
const PI=Math.PI,S=Math.sin,{clamp,mix}=NK;
/* ── 猫のしぐさ（毎コマ） ── */
const OT={alx:-1.42,arx:-1.42,alz:-.46,arz:-.46};
NK.SHIGUSA={
 ouen:(c,t)=>{const k=S(t*6+c.sj);c.P.alx=-2.3+k*.5;c.P.arx=-2.3-k*.5;c.P.alz=c.P.arz=.3;c.P.mouth=.25+.3*Math.max(0,S(t*6));c.tiltG.position.y=Math.abs(S(t*3+c.sj))*.06},
 banzai:(c,t)=>{const k=Math.max(0,S(t*2.4+c.sj));c.P.alx=c.P.arx=-1.2-1.6*k;c.P.alz=c.P.arz=.35;c.P.lid=1;c.P.smile=1;c.tiltG.position.y=k*.09},
 tobi:(c,t)=>{const k=Math.abs(S(t*4+c.sj));c.tiltG.position.y=k*.26;c.kick=k*.5;c.P.alx=c.P.arx=-.5-k;c.P.alz=c.P.arz=.4;c.P.smile=1},
 te:(c,t)=>{c.P.arx=-2.6;c.P.arz=.30+S(t*7+c.sj)*.28;c.P.smile=1;c.P.hr=S(t*2)*.08},
 keirei:(c,t)=>{c.P.arx=-2.35;c.P.arz=-.42;c.P.lid=.05},
 yubi:(c,t)=>{c.P.arx=-2.05+S(t*2)*.08;c.P.arz=.42;c.P.pup=.7},
 sora:(c,t)=>{c.P.hp=-.36+S(t*.8)*.05;c.P.pup=.7;c.P.mouth=.14},
 odoru:(c,t)=>{const k=S(t*3.4),q=S(t*6.8);c.P.alx=c.P.arx=-2.7;c.P.alz=.15+k*.5;c.P.arz=.15-k*.5;c.P.lz=k*.09;c.P.hr=-k*.13;c.P.smile=1;c.P.lid=1;c.tiltG.position.y=Math.abs(q)*.04},
 ojigi:(c,t)=>{const k=Math.max(0,S(t*1.1+c.sj*.3));c.P.lx=k*.34;c.P.hp=k*.3;c.P.lid=k>.4?1:0},
 sagasu:(c,t)=>{c.P.hy=S(t*1.5+c.sj)*.8;c.P.hp=.12+S(t*2.3)*.1;c.P.pup=.9;c.look=null},
 komaru:(c,t)=>{c.P.alx=c.P.arx=-2.2;c.P.alz=c.P.arz=-.3;c.P.hr=S(t*2)*.12;c.P.elf=.7},
 samui:(c,t)=>{Object.assign(c.P,{alx:-1.2,arx:-1.2,alz:-.5,arz:-.5});c.P.lz=S(t*28)*.012;c.P.elf=.5;c.P.lid=.4},
 mimi:(c,t)=>{c.P.alx=c.P.arx=-2.75;c.P.alz=c.P.arz=-.10;c.P.lid=.85;c.P.elf=.8;c.P.lx=S(t*3)*.03},
 yomu:(c,t)=>{c.P.hp=.18;c.P.arx=-1.9;c.P.arz=-.35},
 kagu:(c,t)=>{c.P.hp=-.22+S(t*2.2)*.06;c.P.lid=1;c.P.smile=1;c.P.lx=-.04},
 noru:(c,t)=>{c.P.arx=-2.05;c.P.arz=.42;c.P.mouth=.2+.2*Math.max(0,S(t*5));c.P.lz=S(t*3)*.05},
 mado:(c,t)=>{c.P.lz=S(t*2.6)*.035;c.tiltG.position.y=Math.abs(S(t*5.2))*.015;c.P.hy=S(t*.55+c.sj*1.3)*.55;c.P.ts=.25;c.P.tc=.5},
 inoru:(c,t)=>{Object.assign(c.P,OT);c.P.hp=.24;c.P.lid=1},
 /* 走る・歩く：横へ行って、また戻る */
 hashiru:(c,t)=>{ido(c,t,1.7,.14)},aruku:(c,t)=>{ido(c,t,.5,.03)}};
const ido=(c,t,sp,h)=>{const w=c.haba||1.5,q=(t*sp+c.sj)%(w*4),x=q<w*2?-w+q:w*3-q,d=q<w*2?1:-1,r=c.root;r.position.x=x;r.rotation.y+=(d*1.15-r.rotation.y)*.18;const k=S(t*sp*6.5);c.kick=Math.abs(k)*.6;c.tiltG.position.y=Math.abs(k)*h;c.P.alx=k*.9;c.P.arx=-k*.9;c.P.lx=sp>1?.12:.03;c.look=null;c.P.smile=1};
}
