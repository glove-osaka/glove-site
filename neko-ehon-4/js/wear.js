/* 第4話の衣装：ろば・いぬ・ねこ・にわとり・ぶた・おおかみ・町のみんな */
'use strict';
{
const FU=(a,b,pat,obi,himo,eri)=>['kimono',{a,b,pat,obi,himo,...(eri?{eri}:{})}];
NK.WEAR={
  boss:[FU('#6a7a94','#dfe6f0','kasuri','#c8772f','#ffe9a0'),['zukin2',{k:'roba',a:'#9a918c',b:'#f0c9b8'}],['eri',{a:'#d9a13a',b:'#8a5a1c'}]],
  hachi:[FU('#4f9ac0','#e6f4fb','ichimatsu','#e2502c','#fff'),['zukin2',{k:'inu',a:'#e8c79a',b:'#8a5a34'}]],
  kuro:[FU('#3a3560','#a99ae0','mame','#d9b24a','#fff'),['eri',{a:'#e0465e',b:'#8f1f34'}],['kazari',{k:'ribon',a:'#e0465e',x:.2}]],
  chatora:[FU('#fff3dc','#f0a24a','nami','#d8382e','#ffe9a0','#d8382e'),['zukin2',{k:'tori',a:'#fffaf0',b:'#e23b2e'}],['shippo',{c:['#e2502c','#f2c14a','#3f9a63']}]],
  shiro:[FU('#f7b8c8','#fff4f4','ume','#d8577a','#ffe9a0'),['zukin2',{k:'buta',a:'#f7b4c0',b:'#ee8aa0'}]],
  mike:[FU('#b8d88a','#5f8f4a','yabane','#c8662f','#ffe9a0'),['zukin2',{k:'buta',a:'#f4c0a8',b:'#e8937a'}]],
  saba:[FU('#5a6480','#8d98b8','shima','#c8372f','#fff'),['zukin2',{k:'ookami',a:'#8a93a8',b:'#e6e9f0'}],['shippo',{n:1,c:['#8a93a8']}]],
  sabi:[FU('#a86a5a','#f0d0c0','kasuri','#5a3a4a','#ffe9a0'),['kazari',{k:'zukin',a:'#fff6e6',b:'#e08a7a',pat:'mame'}],['kake',{a:'#fff5e2',b:'#a86a5a',ji:'蕪'}]],
  siam:[FU('#5a3f8a','#c8b0f0','nami','#e9c25a','#fff','#e9c25a'),['haori',{a:'#2f2a5a',b:'#5a4f9a',pat:'muji',eri:'#e9c25a'}],['kazari',{k:'shiruku'}]],
  hai:[FU('#3c4a5c','#5a6c84','shima','#c9b27a','#fff'),['haori',{a:'#8d9a5e',b:'#a8b478',pat:'kasuri',eri:'#4c5630'}],['megane']],
  chashiro:[FU('#f2d06a','#fff8dc','mame','#a8482f','#fff'),['zukin2',{k:'nezumi',a:'#c9c2c8',b:'#f7b4c0'}]],
  koge:[FU('#7ab8d8','#eaf8ff','uroko','#e0b04a','#fff'),['zukin2',{k:'kotori',a:'#6fb4e0'}],['hane',{a:'#8fcaf0'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
}
