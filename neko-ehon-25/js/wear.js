/* 第25話の衣装：アルプスふうの 村びと・おおおとこ・やまの かみさま */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* ずぼんつり */
KI.tsuri=(c,o)=>{const{M,std,surf,tube,wrap}=NK.KH,m=std({color:o.a,roughness:.8,side:2});for(const e of[-1,1]){const L=[];for(let i=0;i<=8;i++)L.push(surf(e*(.34+.05*S(i/8*PI)),.92-i/8*.95,.095));tube(L,.034,m,c.out)}const q=surf(0,.46,.10);M(NK.box(.42,.07,.03),m,c.out,q.x,q.y,q.z,-.10);M(wrap(-PI,PI,-.88,-.08,.088,44,8,.05),m,c.out)};
/* はね つき ぼうし */
KI.yamabo=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.95});const s=M(new T.SphereGeometry(.34,28,14,0,PI*2,0,PI*.55),m,h,0,.40,-.07,-.10);s.scale.y=1.05;M(new T.CylinderGeometry(.50,.53,.04,36),m,h,0,.37,-.05,-.12);M(new T.TorusGeometry(.345,.035,8,32),std({color:o.b}),h,0,.425,-.06,PI/2-.12);const f=M(new T.SphereGeometry(.07,12,10),std({color:o.c||'#fff'}),h,.34,.60,-.06,-.1,0,-.35);f.scale.set(.5,2.6,.25)};
/* ひげ（おおおとこ） */
KI.hige=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,roughness:1});for(let i=0;i<9;i++){const a=(i-4)*.27,q=M(new T.SphereGeometry(.10,12,10),m,c.hat,S(a)*.40,-.34-.07*Co(a*1.3),Co(a)*.38);q.scale.y=1.35}};
KI.iwa=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<7;i++){const a=(i-3)*.42,l=[.16,.24,.32,.42,.32,.24,.16][i];M(new T.ConeGeometry(.12,l,5),std({color:i%2?'#9aa09a':'#b4bab0',roughness:1}),h,S(a)*.38,.40+l*.35,Co(a)*.28-.16,-.1,i,-S(a)*.4)}for(let i=0;i<5;i++)M(new T.SphereGeometry(.07,10,8),std({color:'#6aa04a'}),h,(i-2)*.16,.37,.30-.05*Math.abs(i-2)).scale.y=.6};
const Al=(a,t,pat='muji',b='#fff')=>[Fk(a,b,pat,'#fff8ea'),['tsuri',{a:t}]],Dr=(a,b,e='#fff',pat='ume')=>[Fk(a,b,pat,e,{f:.16,suso:e}),['kake',{a:e,b:a}]];
NK.WEAR={
  shiro:[...Dr('#5a8ad0','#fff','#fff8ea'),['eri',{a:'#ff8aa0',b:'#fff'}],['kazari',{k:'kan',c:['#ff8aa0','#ffe08a','#fff']}]],
  ushi:[Fk('#7a5a3a','#9a7a54','shima','#e8d0a0',{bel:'#3a2818',kin:1}),['mant',{a:'#4a6a4a',b:'#5a7a58',fuchi:'#e8dcc0',tome:'#f0c95a',y:-.6}],['hige',{a:'#4a3428'}],['yamabo',{a:'#5a4030',b:'#c8503a',c:'#f0e0c0'}]],
  mike:[...Dr('#d8605a','#ffd8d0'),['bou',{k:'zukin',a:'#d8605a',b:'#fff'}]],
  hachi:[...Al('#f4f0e4','#3a6a9a','kasuri','#c8d8e8'),['yamabo',{a:'#3a6a9a',b:'#f0c95a'}]],
  chatora:[...Al('#f8e0b0','#4a8a4a','ichimatsu','#fff'),['yamabo',{a:'#4a8a4a',b:'#e0603a'}]],
  boss:[...Al('#e8d8c8','#8a4a2a','shima','#c8a890'),['yamabo',{a:'#8a4a2a',b:'#f0c95a',c:'#6ab0e0'}]],
  kuro:[...Al('#d0d4e0','#3a3a4a','shima','#a8b0c8'),['yamabo',{a:'#3a3a4a',b:'#b09ae0',c:'#e0463a'}]],
  hyou:[...Al('#f4e8d0','#c87a2a','yabane','#e8c890'),['megane'],['boshi',{a:'#5a3a2a',b:'#f0c95a'}]],
  tare:[...Al('#fff4d8','#e07a5a','mame','#ffd0b0'),['bou',{k:'nitto',a:'#e07a5a',b:'#fff'}]],
  cream:[...Dr('#ffc890','#fff'),['kazari',{k:'ribon',a:'#ff8a6a',b:'#fff'}]],
  kemuri:[Fk('#7a8a7a','#a0b0a0','uroko','#d8e8c8',{f:.14}),['mant',{a:'#5a7a5a',b:'#78987a',pat:'uroko',fuchi:'#c8e0a8',tome:'#46b8a8'}],['iwa']],
  hai:[...Al('#e8e0d0','#6a5a4a','kasuri','#c8b898'),['megane'],['yamabo',{a:'#6a5a4a',b:'#c8503a',c:'#f0c95a'}]],
  sabi:[...Dr('#8a6a9a','#e0c8e8'),['megane'],['bou',{k:'zukin',a:'#8a6a9a',b:'#fff'}]],
  saba:[...Al('#e0e8f0','#4a5a6a','shima','#a8b8c8'),['bou',{k:'mugi',a:'#4a5a6a'}]],
  siam:[...Dr('#6ab8c8','#fff'),['kazari',{k:'ribon',a:'#3a9ab0',b:'#fff'}]],
  chashiro:[...Al('#fff','#d88a3a','ichimatsu','#ffe0b0'),['bou',{k:'nitto',a:'#fff',b:'#fff'}]],
  koge:[...Al('#f0d8b8','#5a3a5a','kasuri','#c8a0b8'),['yamabo',{a:'#5a3a5a',b:'#f0c95a',c:'#8ad0a0'}]],
  gin:[...Al('#e8ecf0','#5a7a8a','nami','#a8c8d8'),['yamabo',{a:'#5a7a8a',b:'#fff',c:'#e0605a'}]],
  abi:[...Dr('#e88a5a','#ffe0c8'),['kazari',{k:'kan',c:['#ff9a6a','#fff','#8ac86a']}]],
  usumike:[...Dr('#a8c87a','#f0ffd8'),['bou',{k:'bonnet',a:'#a8c87a',b:'#fff'}]],
  ginge:[...Al('#fff0e0','#3a8a8a','mame','#a8d8d0'),['bou',{k:'cas',a:'#3a8a8a',b:'#2a6a6a'}]],
  lilac:[...Dr('#c89ad8','#fff'),['kazari',{k:'kan',c:['#d8b0f0','#fff','#ffe08a']}]],
  kinme:[...Al('#f8ecd0','#a84a5a','shima','#f0b8c0'),['yamabo',{a:'#a84a5a',b:'#fff',c:'#f0c95a'}]],
  kijishiro:[...Al('#e8f0d8','#6a7a3a','kasuri','#b8c890'),['bou',{k:'mugi',a:'#6a7a3a'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
