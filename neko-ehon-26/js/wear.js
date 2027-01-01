/* 第26話の衣装：旅の ねこ・ホテルの 人・やまの おばあさん・おばけたち */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],Ct=(a,b,pat,e,k)=>[Fk(a,b,pat,'#fff8ea',{btn:k||'#f0c95a',f:.07}),['eri',{a:e,b:'#fff'}]];
/* おばけの しろい ぬの：顔を 出して、すそは ひらひら */
KI.obake=(c,o)=>{const{M,std,wrap}=NK.KH,m=std({color:o.a||'#f6f4ff',roughness:.85,side:2,emissive:o.a||'#f6f4ff',emissiveIntensity:.18});M(wrap(-PI,PI,-.80,.92,.10,48,16,.16),m,c.out);for(let i=0;i<14;i++){const a=i/14*PI*2;const q=M(new T.SphereGeometry(.115,12,10),m,c.out,S(a)*.60,.10+.03*(i%2),Co(a)*.60);q.scale.y=1.25}const s=M(new T.SphereGeometry(.53,34,18,0,PI*2,0,PI*.50),m,c.hat,0,.02,-.07,-.42);s.scale.set(1.12,1.12,1.10);M(new T.SphereGeometry(.13,14,12),m,c.hat,0,.60,-.22).scale.y=1.5;for(const e of[-1,1]){const q=M(new T.ConeGeometry(.13,.26,4),m,c.hat,e*.30,.54,-.06,.1,0,-e*.28);q.scale.z=.6}if(o.r){for(const e of[-1,1]){const l=M(new T.SphereGeometry(.10,14,10),std({color:o.r}),c.out,e*.11,.95,.36,0,0,e*.4);l.scale.set(1.15,.75,.5)}M(new T.SphereGeometry(.045,10,8),std({color:'#fff'}),c.out,0,.95,.41)}};
/* ボーイさんの ぼうし */
KI.boi=(c,o)=>{const{M,std}=NK.KH,h=c.hat;M(new T.CylinderGeometry(.25,.27,.22,26),std({color:o.a,roughness:.8}),h,.06,.52,-.05,-.08,0,-.14);M(new T.TorusGeometry(.262,.025,8,28),std({color:o.b}),h,.045,.44,-.045,PI/2-.08,.14,0);M(new T.SphereGeometry(.035,10,8),std({color:o.b}),h,.08,.65,-.06)};
/* りょこうかばん（ななめがけ） */
KI.kaban=(c,o)=>{const{M,std,surf,tube}=NK.KH,m=std({color:o.a,roughness:.75});const L=[];for(let i=0;i<=8;i++)L.push(surf(-.75+.19*i,.90-i*.16,.115));tube(L,.026,m,c.out);const p=surf(.80,-.38,.13);M(NK.box(.27,.22,.12),m,c.out,p.x,p.y,p.z,0,.8);M(NK.box(.28,.09,.13),std({color:o.b}),c.out,p.x,p.y+.07,p.z,0,.8)};
NK.WEAR={
  hachi:[...Ct('#6a9ac0','#a8cce0','ichimatsu','#f0c95a'),['kaban',{a:'#8a5a34',b:'#a8733e'}],['bou',{k:'cas',a:'#6a9ac0',b:'#4a7aa0'}]],
  mike:[...Ct('#c8605a','#f0b0a8','kasuri','#fff0d0'),['kaban',{a:'#a8733e',b:'#c8935c'}],['bou',{k:'beret',a:'#c8605a'}]],
  kuro:[Fk('#5a5a7a','#7a7a9a','shima','#d8d8f0',{btn:'#c8c8e0'}),['mant',{a:'#4a4a6a',b:'#62628a',fuchi:'#a8a8d0',tome:'#f0c95a',y:-.5}],['bou',{k:'topp',a:'#3a3a54',b:'#8a8ac0'}]],
  boss:[...Ct('#a8683a','#d09a60','shima','#4a8a6a'),['kaban',{a:'#5a4a34',b:'#7a6448'}],['bou',{k:'cas',a:'#a8683a',b:'#8a5028'}]],
  chatora:[...Ct('#5a9a6a','#a0cca8','mame','#f0a03a'),['bou',{k:'nitto',a:'#5a9a6a',b:'#fff'}]],
  shiro:[...Ct('#b08ac8','#e0c8f0','ume','#fff'),['bou',{k:'bonnet',a:'#b08ac8',b:'#fff'}]],
  sabi:[Fk('#7a5a4a','#9a7a64','kasuri','#e8d8c0',{f:.13}),['zukin',{a:'#8a6a9a',b:'#c8b0d8',pat:'ichimatsu'}],['megane'],['bou',{k:'zukin',a:'#6a4a5a',b:'#c8b0a0'}]],
  cream:[['obake',{r:'#ff9ab8'}]],
  gin:[Fk('#34405a','#4a5878','shima','#fff',{btn:'#f0c95a'}),['vest',{a:'#8a2f3a',b:'#a84a54'}],['kazari',{k:'shiruku',a:'#2a3048',b:'#8a2f3a'}]],
  hai:[Fk('#6a6070','#8a8090','kasuri','#fff',{btn:'#f0c95a'}),['mant',{a:'#4a4054',b:'#685c74',fuchi:'#d8c8a8',tome:'#f0c95a',y:-.55}],['megane'],['bou',{k:'cas',a:'#6a6070',b:'#4a4054'}]],
  koge:[Fk('#a83a44','#c85a60','muji','#f0c95a',{btn:'#f0c95a'}),['boi',{a:'#a83a44',b:'#f0c95a'}]],
  hyou:[Fk('#a83a44','#c85a60','muji','#f0c95a',{btn:'#f0c95a'}),['boi',{a:'#a83a44',b:'#f0c95a'}]],
  siam:[Fk('#3a4058','#545c7a','muji','#fff',{f:.14}),['kake',{a:'#fff',b:'#3a4058'}],['bou',{k:'bonnet',a:'#fff',b:'#fff'}]],
  chashiro:[Fk('#fff','#f0e8e0','shima','#e07a3a',{btn:'#e07a3a'}),['eri',{a:'#e07a3a',b:'#fff'}],['bou',{k:'nitto',a:'#fff',b:'#fff'}]],
  saba:[...Ct('#7a8a9a','#a8b4c0','shima','#c8503a'),['bou',{k:'cas',a:'#7a8a9a',b:'#5a6a7a'}]],
  abi:[['obake',{a:'#ffe8d8',r:'#f0a03a'}]],
  usumike:[['obake',{a:'#e8f4ff',r:'#6ab0e0'}]],
  lilac:[['obake',{a:'#f0e4ff',r:'#a87ad0'}]],
  ginge:[...Ct('#d8883a','#f4c080','ichimatsu','#5a8ab0'),['bou',{k:'beret',a:'#5a8ab0'}]],
  kemuri:[...Ct('#4a6a6a','#78a0a0','kasuri','#f0d8a0'),['bou',{k:'nitto',a:'#4a6a6a',b:'#f0d8a0'}]],
  kinme:[...Ct('#e8a8b8','#fff','mame','#8ac0d8'),['kazari',{k:'ribon',a:'#e0607a',b:'#fff'}]],
  kijishiro:[...Ct('#8a9a5a','#c0cc90','shima','#fff'),['bou',{k:'mugi',a:'#8a9a5a'}]],
  ushi:[Fk('#3a4058','#545c7a','muji','#fff',{btn:'#f0c95a'}),['kake',{a:'#fff',b:'#3a4058'}],['bou',{k:'nitto',a:'#fff',b:'#fff'}]],
  tare:[...Ct('#8ac0a0','#d0ecd8','mame','#f08a6a'),['bou',{k:'nitto',a:'#f08a6a',b:'#fff'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
